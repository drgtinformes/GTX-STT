/**
 * BANDEJA DE ÓRDENES PENDIENTES (Gmail)
 * ------------------------------------------------------------
 * - Lista los correos recientes con adjuntos que todavía no respondes.
 * - "Abrir" una orden: baja sus imágenes al tablero (uno por orden), deja la orden
 *   activa (el botón Gmail responde directo a ESE hilo, sin buscar por nombre) y
 *   selecciona la plantilla que usaste la última vez con ese remitente.
 * - Al enviar, recuerda remitente → plantilla y saca la orden de pendientes.
 * - Talca (SMED, contacto@smed.cl): la fecha del informe es la de hoy (día en que se confecciona);
 *   de la etiqueta de la orden solo se toma el Dr(a)., nunca su fecha.
 * - Ovalle: al abrir la orden escribe en el dictado los datos que vienen en el correo (asunto Y cuerpo):
 *   nombre del paciente, edad (o fecha de nacimiento), tipo de estudio y, como fecha del informe,
 *   la fecha de envío del correo.
 *
 * Depende de gmail-integration.js (authenticateGmail, loadGmailToken, gapi) y
 * de workstation.js (GTXWorkstation.openBoard).
 */
(function () {
    'use strict';

    const QUERY_KEY = 'gtx_orders_query';
    const ACTIVE_KEY = 'gtx_active_order';
    const SENDER_TPL_KEY = 'gtx_sender_templates';
    const SENDERS_KEY = 'gtx_orders_senders';   // { newDefault: bool, list: { email: { name, show } } }
    const DEFAULT_QUERY = 'in:inbox -from:me has:attachment newer_than:7d -category:promotions -category:social';
    const IMG_EXT = /\.(jpe?g|png|gif|bmp|webp|avif)$/i;
    const UNSUPPORTED_EXT = /\.(tiff?|dcm|dicom)$/i;

    const safeGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* noop */ } };
    const safeDel = (k) => { try { localStorage.removeItem(k); } catch (e) { /* noop */ } };
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    let myEmail = '';
    let orders = [];          // última lista
    let active = null;        // { threadId, subject, from, fromEmail, patient }
    try { active = JSON.parse(safeGet(ACTIVE_KEY) || 'null'); } catch (e) { active = null; }

    // ---------- Utilidades Gmail ----------
    const hdr = (msg, name) => {
        const h = ((msg.payload && msg.payload.headers) || []).find(x => x.name.toLowerCase() === name.toLowerCase());
        return h ? h.value : '';
    };
    const emailOf = (from) => { const m = /<([^>]+)>/.exec(from || ''); return (m ? m[1] : (from || '')).trim().toLowerCase(); };
    const nameOf = (from) => {
        const m = /^\s*"?([^"<]+?)"?\s*</.exec(from || '');
        return (m ? m[1] : emailOf(from)).trim();
    };

    function walkParts(part, out) {
        if (!part) return out;
        if (part.parts && part.parts.length) part.parts.forEach(p => walkParts(p, out));
        // Adjuntos con nombre, o imágenes sin nombre (frecuente en correos reenviados)
        if (part.body && part.body.attachmentId && (part.filename || /^image\//i.test(part.mimeType || ''))) out.push(part);
        return out;
    }

    function isInlineDecoration(part) {
        // Solo se descartan logos/íconos de firma: muy pequeños, o PNG/GIF chicos incrustados.
        // Las radiografías (JPG) de 20–60 KB, aunque vengan incrustadas al reenviar, SÍ se bajan.
        const size = (part.body && part.body.size) || 0;
        const headers = part.headers || [];
        const cid = headers.some(h => h.name.toLowerCase() === 'content-id');
        const inline = headers.some(h => h.name.toLowerCase() === 'content-disposition' && /inline/i.test(h.value));
        const pngGif = /image\/(png|gif)/i.test(part.mimeType || '') || /\.(png|gif)$/i.test(part.filename || '');
        if (size && size < 6000) return true;
        if ((cid || inline) && pngGif && size < 25000) return true;
        return false;
    }

    function classifyAttachments(messages) {
        const images = [], unsupported = [], others = [], skipped = [], pdfs = [];
        const seen = new Set();
        for (const msg of messages) {
            if (myEmail && emailOf(hdr(msg, 'From')) === myEmail) continue; // adjuntos míos (informes) no
            for (const p of walkParts(msg.payload, [])) {
                const fname = p.filename || '';
                // El mismo archivo repetido en varios mensajes del hilo (reenvíos) se baja una vez
                const sig = fname.toLowerCase() + '|' + ((p.body && p.body.size) || 0);
                if (fname && seen.has(sig)) continue;
                seen.add(sig);
                const isImg = (p.mimeType || '').startsWith('image/') || IMG_EXT.test(fname);
                if (UNSUPPORTED_EXT.test(fname) || /tiff|dicom/i.test(p.mimeType || '')) unsupported.push({ msg, part: p });
                else if (isImg && isInlineDecoration(p)) skipped.push({ msg, part: p });
                else if (isImg) images.push({ msg, part: p });
                else {
                    others.push({ msg, part: p });
                    if (/pdf/i.test(p.mimeType || '') || /\.pdf$/i.test(fname)) pdfs.push({ msg, part: p });
                }
            }
        }
        return { images, unsupported, others, skipped, pdfs };
    }

    const _decoder = document.createElement('textarea');
    function cleanSnippet(s) {
        _decoder.innerHTML = s;
        return _decoder.value
            .replace(/-{3,}\s*(forwarded message|mensaje reenviado)\s*-{3,}/ig, '')
            .replace(/^\s*(de|from):\s*[^<]*<[^>]*>\s*/i, '')
            .trim();
    }

    // ---------- Edad y fecha desde el correo (Ovalle) ----------
    // Ovalle a veces escribe la edad del paciente en el texto del correo, y la fecha del informe
    // es la del envío del correo. Se leen al cargar la bandeja y se insertan al abrir la orden.
    const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

    function b64urlTexto(data) {
        try {
            const bin = atob(String(data || '').replace(/-/g, '+').replace(/_/g, '/'));
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            return new TextDecoder('utf-8').decode(bytes);
        } catch (e) { return ''; }
    }
    function htmlATexto(html) {
        _decoder.innerHTML = String(html || '')
            .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
            .replace(/<br\s*\/?>|<\/(p|div|tr|li|h\d)>/gi, '\n')
            .replace(/<[^>]+>/g, ' ');
        return _decoder.value;
    }
    /** Texto del cuerpo de un mensaje (text/plain; si no hay, text/html sin etiquetas). Sin líneas citadas ni URLs. */
    function textoMensaje(msg) {
        const plain = [], html = [];
        (function walk(part) {
            if (!part) return;
            if (part.parts && part.parts.length) { part.parts.forEach(walk); return; }
            if (part.filename) return;   // adjuntos no
            const data = part.body && part.body.data;
            if (!data) return;
            if (/^text\/plain/i.test(part.mimeType || '')) plain.push(b64urlTexto(data));
            else if (/^text\/html/i.test(part.mimeType || '')) html.push(htmlATexto(b64urlTexto(data)));
        })(msg && msg.payload);
        const t = plain.length ? plain.join('\n') : html.join('\n');
        return t.split(/\r?\n/).filter(l => !/^\s*>/.test(l)).join('\n')
            .replace(/https?:\/\/\S+/g, ' ')
            .normalize('NFC');
    }

    /** "34 años" · "8 años, 05 meses" · "10 meses" (mismo formato que la edad calculada desde la fecha de nacimiento). */
    function formatoEdad(anos, meses) {
        anos = Number(anos) || 0; meses = meses == null || meses === '' ? null : Number(meses);
        if (anos < 0 || anos > 110 || (meses != null && (meses < 0 || meses > 11))) return '';
        const mm = meses != null ? String(meses).padStart(2, '0') + (meses === 1 ? ' mes' : ' meses') : '';
        if (!anos) return mm;
        const aa = `${anos} ${anos === 1 ? 'año' : 'años'}`;
        return mm ? `${aa}, ${mm}` : aa;
    }

    /**
     * Busca la edad del paciente en el texto del correo. Devuelve "34 años", "8 años, 05 meses" o ''.
     * 1º "Edad: 34" / "edad 34 años" / "Edad: 8a 5m". 2º "34 años" suelto (descarta "hace 2 años",
     * "2 años de evolución", etc.); si aparecen edades distintas, no adivina.
     */
    function extraerEdad(texto) {
        const t = String(texto || '').replace(/[ \t ]+/g, ' ');
        const ANOS = '(?:a(?:ñ|n)os?|a\\.?)';
        const MESES = '(?:m(?:eses|es)?\\.?)';
        // 1º con etiqueta "edad"
        let m = new RegExp(`\\bedad(?:\\s+(?:del?\\s+)?(?:paciente|pcte\\.?))?\\s*[:=\\-–]?\\s*(\\d{1,3})\\s*(${ANOS}|${MESES})?(?:\\s*(?:y|,)?\\s*(\\d{1,2})\\s*${MESES}(?![a-z]))?`, 'i').exec(t);
        if (m) {
            const unidad = (m[2] || '').toLowerCase();
            if (/^m/.test(unidad)) return formatoEdad(0, m[1]);
            const r = formatoEdad(m[1], m[3]);
            if (r) return r;
        }
        // 2º "34 años" sin etiqueta
        const NO_ANTES = /(hace|desde|durante|por|hasta|cada|[uú]ltimos?|m[aá]s\s+de|menos\s+de|casi|aprox\.?|garant[ií]a|plazo|antig[uü]edad|tiene\s+hace)\s*$/i;
        const NO_DESPUES = /^\s*(de\s+(evoluci|antig|tratamiento|uso|duraci|control|garant|experiencia)|atr[aá]s|aprox|m[aá]s)/i;
        const re = /(\d{1,3})\s*(?:a(?:ñ|n)os|año)\b(?:\s*(?:y|,)?\s*(\d{1,2})\s*mes(?:es)?\b)?/gi;
        const vistas = new Set();
        while ((m = re.exec(t))) {
            const antes = t.slice(Math.max(0, m.index - 25), m.index);
            const despues = t.slice(m.index + m[0].length, m.index + m[0].length + 25);
            if (NO_ANTES.test(antes) || NO_DESPUES.test(despues)) continue;
            const r = formatoEdad(m[1], m[2]);
            if (r) vistas.add(r);
        }
        return vistas.size === 1 ? [...vistas][0] : '';
    }

    /** Fecha de nacimiento escrita en el correo ("Fecha de nacimiento: 14/03/2010", "F. Nac. 14-03-10", "FN: …") → "14/03/2010" o ''. */
    function extraerNacimiento(texto, refMs) {
        const m = /(?:fecha\s+(?:de\s+)?nacimiento|f\.?\s*(?:de\s+)?nac(?:imiento)?\.?|\bfn\.?)\s*[:\-–]?\s*(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/i.exec(String(texto || ''));
        if (!m) return '';
        const d = +m[1], mo = +m[2];
        let y = +m[3];
        const ref = new Date(refMs || Date.now());
        if (m[3].length === 2) y += (2000 + y > ref.getFullYear() ? 1900 : 2000);
        const f = new Date(y, mo - 1, d);
        if (f.getMonth() !== mo - 1 || f.getDate() !== d || f > ref || y < ref.getFullYear() - 110) return '';
        return `${String(d).padStart(2, '0')}/${String(mo).padStart(2, '0')}/${y}`;
    }

    /** Corta el texto en la despedida / firma ("Saludos", "Atte.", "--") para no leer los servicios de la firma. */
    function sinFirma(texto) {
        const lineas = String(texto || '').split(/\r?\n/);
        const i = lineas.findIndex(l => /^\s*(--\s*$|_{4,}|saludos\b|saludos\s+cordiales|atte\.?\b|atentamente\b|cordialmente\b|muchas\s+gracias\b|enviado\s+desde\b)/i.test(l));
        return (i >= 0 ? lineas.slice(0, i) : lineas).join('\n');
    }

    /**
     * Nombre del paciente escrito en el cuerpo del correo: "Paciente: Juan Pérez Soto", "Nombre: …",
     * "Pcte. …", "Sr(a). …", "adjunto rx del paciente JUAN PÉREZ, 34 años". '' si no hay uno claro.
     * Cada palabra del nombre debe ir con mayúscula (para no tomar frases del texto).
     */
    function extraerPaciente(texto) {
        const t = String(texto || '').replace(/[ \t ]+/g, ' ');
        const CORTE = /\s*(?:[,;:.()\[\]<>|\/\d]|\s[-–—]\s|\b(?:rut|run|edad|fecha|f\.?\s?n\.?|fn|nacid[oa]|naci[oó]|rx|cbct|tipo|ex[aá]men(?:es)?|estudios?|solicit\w*|dr|dra|doctora?|tratante|a[ñn]os?|meses|tel[eé]fono|fono|correo|email|para|por|con|que|quien|se|le|les|adjunt\w*|env[ií]\w*|informe|favor|gracias|saludos)\b)/i;
        const CONECT = /^(de|del|la|las|los|y|e|van|von|da|dos|di)$/i;
        const RE = /(?:^|[^\p{L}])(nombre\s+(?:del?\s+)?paciente|paciente|pcte\.?|pac\.|nombre|sr\(a\)\.?|sra\.|sr\.|srta\.|señor(?:a|\(a\))?)\s*[:=\-–]?\s*/giu;
        const prioridad = (lbl) => /nombre|paciente|pcte|pac\./i.test(lbl) ? 2 : 1;
        let mejor = '', mejorP = 0, m;
        while ((m = RE.exec(t))) {
            let resto = t.slice(m.index + m[0].length, m.index + m[0].length + 90).split(/\r?\n/)[0];
            const c = resto.search(CORTE);
            if (c >= 0) resto = resto.slice(0, c);
            const w = resto.trim().split(/\s+/).filter(Boolean);
            while (w.length && CONECT.test(w[w.length - 1])) w.pop();
            const nombres = w.filter(x => !CONECT.test(x));
            if (nombres.length < 2 || w.length > 7) continue;
            if (!w.every(x => CONECT.test(x) || /^\p{Lu}[\p{L}'´’-]*$/u.test(x))) continue;
            const nombre = titleCase(w.join(' '));
            if (/diego|garc[ií]a[\s-]*tello|radiolog/i.test(nombre)) continue;
            const pr = prioridad(m[1]);
            if (pr > mejorP) { mejor = nombre; mejorP = pr; }
            if (pr === 2) break;
        }
        return mejor;
    }

    /**
     * Completa el nombre que viene en el asunto (p. ej. "Juan Pérez", solo el primer apellido) con el que
     * aparece en el texto del correo ("… del paciente JUAN PÉREZ SOTO, 34 años" → "Juan Pérez Soto").
     * Busca en el cuerpo las secuencias de palabras con mayúscula que contienen TODAS las palabras del
     * nombre del asunto y se queda con la más larga (máx. 6 palabras). Si no encuentra nada mejor, devuelve ''.
     */
    const _sinTilde = (w) => String(w || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const NO_NOMBRE = new Set(('paciente pacientes pcte pac nombre nombres apellido apellidos sr sra srta srs señor señora don doña dr dra doctor doctora '
        + 'hola estimado estimada estimados buenas buenos dias tardes noches saludos atte gracias adjunto adjunta adjuntos envio envia enviamos favor '
        + 'rut run edad fecha nacimiento fn rx cbct tac cone beam radiografia radiografias panoramica panoramicas panorex bite wing bitewing periapical periapicales '
        + 'tele telerradiografia teleradiografia lateral frontal craneo atm oclusal carpal set total estudio estudios examen examenes orden informe imagenes '
        + 'radiologia dental ovalle centro clinica para por con que quien se le les el los las un una del al y e o u en es su sus mas años meses '
        + 'lunes martes miercoles jueves viernes sabado domingo enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre').split(' '));
    function completarNombre(base, texto) {
        const bw = String(base || '').split(/\s+/).map(_sinTilde).filter(w => w && !/^(de|del|la|las|los|y)$/.test(w));
        if (!bw.length) return '';
        const toks = [...String(texto || '').matchAll(/\p{L}[\p{L}'´’-]*|\n|[^\p{L}\s]/gu)].map(m => m[0]);
        const esNombre = (t) => /^\p{Lu}[\p{L}'´’-]*$/u.test(t) && t.length >= 2 && !NO_NOMBRE.has(_sinTilde(t));
        const esConector = (t) => /^(de|del|la|las|los|y)$/i.test(t);
        let mejor = null;
        for (let i = 0; i < toks.length; i++) {
            if (!esNombre(toks[i])) continue;
            // secuencia máxima de palabras con mayúscula (con "de", "del", "la"… entre ellas)
            let j = i;
            while (j + 1 < toks.length && (esNombre(toks[j + 1]) || (esConector(toks[j + 1]) && j + 2 < toks.length && esNombre(toks[j + 2])))) j++;
            const run = toks.slice(i, j + 1);
            i = j;
            const norm = run.map(_sinTilde);
            const nNombres = run.filter(t => !esConector(t)).length;
            if (nNombres <= bw.length || nNombres > 6) continue;
            if (!bw.every(w => norm.includes(w))) continue;
            if (!mejor || nNombres > mejor.n) mejor = { run, n: nNombres };
        }
        if (!mejor) return '';
        // Si el asunto trae la tilde y el cuerpo no ("Pérez" / "PEREZ"), se conserva la tilde
        const orig = new Map(String(base).split(/\s+/).filter(Boolean).map(w => [_sinTilde(w), w]));
        const conTilde = (w) => /[áéíóúüñÁÉÍÓÚÜÑ]/.test(w || '');
        return titleCase(mejor.run.map(t => { const o = orig.get(_sinTilde(t)); return o && conTilde(o) && !conTilde(t) ? o : t; }).join(' '));
    }

    /** Asunto original de un correo reenviado ("Asunto: …" / "Subject: …" dentro del cuerpo). */
    function asuntosReenviados(texto) {
        const out = [];
        const re = /^\s*(?:asunto|subject)\s*:\s*(.+)$/gim;
        let m;
        while ((m = re.exec(String(texto || '')))) out.push(m[1].trim());
        return out;
    }

    /**
     * Tipo de estudio pedido en el correo (asunto + cuerpo sin firma). Devuelve p. ej.
     * "Radiografía Panorámica y Radiografía Bite-Wing" o '' si no se menciona ninguno.
     * Los números de diente se copian tal como vienen (no se cambia la nomenclatura).
     */
    function extraerEstudio(texto) {
        const n = String(texto || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
            // "se sugiere complementar con…" no es el estudio pedido
            .replace(/\b(?:suger|sugier|recomend|recomiend|complement|aconsej)[a-z]*[^.;\n]{0,160}/g, ' ');
        const out = [];
        if (/cone[\s-]?beam|\bcbct\b|tomografia|\bscanner\b|\btac\b/.test(n)) out.push('Tomografía Computarizada Cone-Beam');
        if (/panoramic|panorex|\bopg\b|ortopantomograf|\bpano\b/.test(n)) out.push('Radiografía Panorámica');
        if (/bite[\s-]?wings?|bitewings?|baitwing|aleta\s+de\s+mordida|\bbtw\b/.test(n)) out.push('Radiografía Bite-Wing' + (/bilateral|\bbw\s*x?\s*2\b|bite[\s-]?wings?\s+(?:x\s*)?2\b/.test(n) ? ' Bilateral' : ''));
        if (/set\s+(?:periapical\s+)?total|(?:periapicales?|retroalveolares?)\s+totale?s?|status\s+(?:radiografico|periapical)|full\s*mouth/.test(n)) out.push('Set Total');
        else {
            const m = /(?:periapical(?:es)?|retroalveolar(?:es)?)\s+(?:de\s+|del\s+)?(?:los\s+|las\s+|la\s+|el\s+)?(?:dientes?|piezas?|pzas?\.?|d\.)\s*((?:\d{1,2}(?:[.,]\d)?)(?:\s*(?:,|y|e|-|\/)\s*\d{1,2}(?:[.,]\d)?)*)/.exec(n);
            if (m) {
                const ds = m[1].split(/\s*(?:,|y|e|-|\/)\s*/).filter(Boolean).map(d => d.replace(',', '.'));
                out.push(`Radiografía Periapical ${ds.length > 1 ? 'Dientes' : 'Diente'} ${ds.length > 1 ? ds.slice(0, -1).join(', ') + ' y ' + ds[ds.length - 1] : ds[0]}`);
            } else if (/periapical|retroalveolar/.test(n)) out.push('Radiografía Periapical');
        }
        if (/tele\s*rr?adiografia|telerx|cefalometri|\btele\b/.test(n)) out.push('Telerradiografía' + (/frontal|postero\s*anterior|\bpa\b/.test(n) ? ' Frontal' : ' Lateral') + ' de Cráneo');
        if (/\batm\b|articulaci(?:o|on)n?\s+temporo\s*-?\s*mandibular/.test(n)) out.push('Radiografía de ATM');
        if (/\boclusal(?:es)?\b/.test(n)) out.push('Radiografía Oclusal');
        if (/carpal|carpograma|edad\s+osea/.test(n)) out.push('Radiografía Carpal');
        if (!out.length) return '';
        return out.length === 1 ? out[0] : out.slice(0, -1).join(', ') + ' y ' + out[out.length - 1];
    }

    /** "9 de noviembre del 2026" (hora local) */
    function fechaLarga(ms) {
        const d = new Date(Number(ms));
        if (isNaN(d)) return '';
        return `${d.getDate()} de ${MESES_ES[d.getMonth()]} del ${d.getFullYear()}`;
    }

    /**
     * Datos de un hilo (solo mensajes recibidos), leídos del asunto Y del cuerpo de los correos:
     * edad / fecha de nacimiento, nombre del paciente, tipo de estudio, fecha de envío y si el texto menciona Ovalle.
     */
    function datosDelCorreo(incoming, subject) {
        const conImg = incoming.find(mm => classifyAttachments([mm]).images.length) || incoming[0];
        const fechaEnvio = Number(conImg && conImg.internalDate) || 0;
        let edad = '', fechaNac = '', paciente = '', estudio = '', pacienteAsunto = '', mencionaOvalle = false, completo = '';
        const pacSubj = guessPatient(subject);
        for (const mm of [...incoming].reverse()) {          // el más reciente manda (puede corregir al anterior)
            const cuerpo = textoMensaje(mm);
            const t = (subject || '') + '\n' + cuerpo;
            if (!edad) edad = extraerEdad(t);
            if (!fechaNac) fechaNac = extraerNacimiento(t, fechaEnvio);
            if (!paciente) paciente = extraerPaciente(cuerpo);
            if (!pacienteAsunto) pacienteAsunto = asuntosReenviados(cuerpo).map(guessPatient).find(Boolean) || '';
            const c = completarNombre(pacSubj || pacienteAsunto || paciente, (subject || '') + '\n' + cuerpo);
            if (c && (!completo || c.split(' ').length > completo.split(' ').length)) completo = c;
            if (!estudio) estudio = extraerEstudio((hdr(mm, 'Subject') || subject || '') + '\n' + sinFirma(cuerpo));
            if (/ovalle/i.test(cuerpo)) mencionaOvalle = true;
        }
        // Nombre: el del asunto completado con el cuerpo (2º apellido) > el escrito con etiqueta ("Paciente: …") > el del asunto reenviado
        const base = pacSubj || pacienteAsunto;
        const contiene = (largo, corto) => { const L = largo.split(' ').map(_sinTilde); return corto.split(' ').map(_sinTilde).every(w => L.includes(w)); };
        let nombre = completo || paciente || pacienteAsunto;
        if (completo && paciente && contiene(paciente, completo) && paciente.split(' ').length > completo.split(' ').length) nombre = paciente;
        if (!completo && paciente && base && !contiene(paciente, base) && contiene(base, paciente)) nombre = base;   // la etiqueta trae menos que el asunto
        return { edad, fechaNac: edad ? '' : fechaNac, fechaEnvio, paciente: nombre, estudio, mencionaOvalle };
    }

    /** ¿La orden es de Ovalle? (remitente/asunto, o la plantilla que se usó con ese remitente) */
    function esOvalle(o, usarPlantillaActual) {
        if (!o) return false;
        if (o.ovalle || o.mencionaOvalle) return true;
        if (/ovalle/i.test([o.fromName, o.fromEmail, o.subject].join(' '))) return true;
        if (!usarPlantillaActual) return false;
        const sel = document.getElementById('template-select');
        const opt = sel && sel.selectedOptions && sel.selectedOptions[0];
        return !!(opt && /ovalle/i.test(opt.textContent || ''));
    }

    /**
     * ¿La orden es de Talca (SMED, contacto@smed.cl)? En Talca la fecha del informe es la del día en que
     * se confecciona (hoy), nunca la de la etiqueta de la orden. usarPlantillaActual=true también mira la plantilla elegida.
     */
    function esTalca(o, usarPlantillaActual) {
        if (o && /@smed\.cl\b|\bsmed\b|talca/i.test([o.fromName, o.fromEmail, o.subject].join(' '))) return true;
        if (!usarPlantillaActual) return false;
        const sel = document.getElementById('template-select');
        const opt = sel && sel.selectedOptions && sel.selectedOptions[0];
        return !!(opt && /talca/i.test((opt.textContent || '') + ' ' + (opt.value || '')));
    }

    /** Intenta sacar el nombre del paciente desde el asunto. */
    const titleCase = (t) => t.toLowerCase()
        .replace(/(^|[\s'´’-])(\p{L})/gu, (m, a, c) => a + c.toUpperCase())
        .replace(/\s(De|Del|La|Las|Los|Y)(?=\s)/g, (m, w) => ' ' + w.toLowerCase());

    function guessPatient(subject) {
        const base = String(subject || '').replace(/^\s*((re|rv|fw|fwd|reenviar|reenviado|enc)\s*:\s*)+/i, '');
        // 1º: el asunto viene por segmentos separados por guiones: "CENTRO - NOMBRE APELLIDOS - RX…"
        const segs = base.split(/\s*[-–—|]\s*/).map(x => x.trim()).filter(Boolean);
        const NOISE = /\b(rx|cbct|tac|pano|panor|btw|bite|total|periapical|tele|cefal|atm|dr|dra|orden|informe|examen|estudio|urgente|control)\b/i;
        const nameLike = segs.filter(seg => {
            if (/\d/.test(seg) || NOISE.test(seg) || /[.:]/.test(seg)) return false;
            const w = seg.split(/\s+/).filter(Boolean);
            return w.length >= 2 && w.length <= 6 && w.every(x => /^[\p{L}'´’]+$/u.test(x));
        });
        if (nameLike.length) {
            nameLike.sort((a, b) => b.split(/\s+/).length - a.split(/\s+/).length);
            return titleCase(nameLike[0]);
        }
        let s = base;
        s = s.replace(/\b\d{1,2}\.?\d{3}\.?\d{3}\s*-\s*[\dkK]\b/g, ' ');
        const STOP = /\b(orden(es)?|solicitud(es)?|ex[aá]men(es)?|estudios?|informes?|pacientes?|pcte|pac|sr|sra|srta|dra?|doctor[a]?|cbct|cone|beam|rx|radiograf[ií]as?|panor[aá]mic[ao]s?|panorex|periapical(es)?|bite|wing|bitewings?|teler+adiograf[ií]as?|cefalom[eé]tric[ao]s?|atm|tac|scanner|im[aá]gen(es)?|adjunt[oa]s?|urgente|para|de|del|la|las|los|el|y|con|por|favor|pdf|jpg|nuev[oa]|control|maxilar|mand[ií]bula|ap|lat|derivaci[oó]n|consulta|env[ií]o|pieza|piezas|diente|dientes)\b/gi;
        s = s.replace(/\d+/g, ' ').replace(STOP, ' ').replace(/[^\p{L}\s'-]/gu, ' ').replace(/\s+/g, ' ').trim();
        const words = s.split(' ').filter(w => w.length >= 2);
        if (words.length < 2 || words.length > 5) return '';
        return words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    }

    function relTime(ms) {
        const d = new Date(ms), now = new Date();
        const sameDay = d.toDateString() === now.toDateString();
        const hhmm = d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
        if (sameDay) return 'Hoy ' + hhmm;
        const y = new Date(now); y.setDate(now.getDate() - 1);
        if (d.toDateString() === y.toDateString()) return 'Ayer ' + hhmm;
        return d.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit' }) + ' ' + hhmm;
    }

    async function ensureAuth(interactive) {
        if (typeof gapi === 'undefined' || !gapi.client || !gapi.client.gmail) {
            throw new Error('Google todavía no termina de cargar. Espera unos segundos y vuelve a intentar.');
        }
        if (!interactive && !loadGmailToken()) return false;
        await authenticateGmail();
        if (!myEmail) {
            try {
                const p = await gapi.client.gmail.users.getProfile({ userId: 'me' });
                myEmail = (p.result.emailAddress || '').toLowerCase();
            } catch (err) {
                if (typeof _handleGmailApiError === 'function') _handleGmailApiError(err);
                throw err;
            }
        }
        if (typeof lastGmailSearchInfo !== 'undefined') lastGmailSearchInfo.account = myEmail;
        return true;
    }

    // ---------- Cargar órdenes ----------
    async function fetchOrders() {
        const q = safeGet(QUERY_KEY) || DEFAULT_QUERY;
        let resp;
        try {
            resp = await gapi.client.gmail.users.threads.list({ userId: 'me', q, maxResults: 40 });
        } catch (err) {
            if (typeof _handleGmailApiError === 'function') _handleGmailApiError(err);
            throw err;
        }
        const ids = (resp.result.threads || []).map(t => t.id);
        const out = [];
        // de a 6 en paralelo
        for (let i = 0; i < ids.length; i += 6) {
            const chunk = await Promise.all(ids.slice(i, i + 6).map(id =>
                gapi.client.gmail.users.threads.get({ userId: 'me', id }).then(r => r.result).catch(() => null)));
            for (const t of chunk) {
                if (!t || !t.messages || !t.messages.length) continue;
                const msgs = t.messages;
                const last = msgs[msgs.length - 1];
                const incoming = msgs.filter(m => emailOf(hdr(m, 'From')) !== myEmail);
                if (!incoming.length) continue;
                const lastIn = incoming[incoming.length - 1];
                const answered = emailOf(hdr(last, 'From')) === myEmail;
                const att = classifyAttachments(msgs);
                const subject = hdr(lastIn, 'Subject') || '(sin asunto)';
                const dc = datosDelCorreo(incoming, hdr(incoming[0], 'Subject') || subject);
                const pacAsunto = guessPatient(subject);
                const deOvalle = dc.mencionaOvalle || esOvalle({ fromName: nameOf(hdr(lastIn, 'From')), fromEmail: emailOf(hdr(lastIn, 'From')), subject });
                out.push({
                    threadId: t.id,
                    subject,
                    from: hdr(lastIn, 'From'),
                    fromEmail: emailOf(hdr(lastIn, 'From')),
                    fromName: nameOf(hdr(lastIn, 'From')),
                    date: Number(lastIn.internalDate) || Date.now(),
                    snippet: cleanSnippet(lastIn.snippet || ''),
                    // Ovalle: el nombre escrito en el cuerpo ("Paciente: …") manda sobre el que se adivina del asunto
                    patient: (deOvalle && dc.paciente) || pacAsunto || dc.paciente,
                    pacienteCorreo: dc.paciente,
                    estudio: dc.estudio,
                    mencionaOvalle: dc.mencionaOvalle,
                    edad: dc.edad,
                    fechaNac: dc.fechaNac,
                    fechaEnvio: dc.fechaEnvio,
                    nImages: att.images.length,
                    nPdfs: att.pdfs.length,
                    nUnsupported: att.unsupported.length,
                    attDetail: [
                        ...att.images.map(x => '✓ ' + (x.part.filename || 'imagen sin nombre') + ' (' + Math.round(((x.part.body && x.part.body.size) || 0) / 1024) + ' KB)'),
                        ...att.skipped.map(x => '✗ ' + (x.part.filename || 'imagen sin nombre') + ' (' + Math.round(((x.part.body && x.part.body.size) || 0) / 1024) + ' KB, parece logo)'),
                        ...att.unsupported.map(x => '⚠ ' + x.part.filename + ' (formato no compatible)'),
                        ...att.others.map(x => '· ' + x.part.filename),
                    ].join('\n'),
                    answered,
                    // ¿Parte de un lote? (varios pacientes + Excel, o "PARTE n DE m")
                    _lote: window.GTXLotes ? window.GTXLotes.esLote(subject, att.others.map(x => x.part.filename)) : null,
                });
            }
        }
        const merged = agruparLotes(out);
        merged.sort((a, b) => b.date - a.date);
        return merged;
    }

    /** Une en una sola fila las partes de un mismo lote (mismo remitente y asunto sin "_PARTE n DE m"). */
    function agruparLotes(list) {
        const L = window.GTXLotes;
        if (!L) return list;
        const lotes = new Map();
        const res = [];
        for (const o of list) {
            if (!o._lote) { res.push(o); continue; }
            const key = L.clave(o.fromEmail, o._lote.base);
            let b = lotes.get(key);
            if (!b) {
                b = {
                    batch: true, loteKey: key, threadId: 'lote:' + key, threadIds: [], partesSet: new Set(), total: 1,
                    subject: o._lote.base, from: o.from, fromEmail: o.fromEmail, fromName: o.fromName,
                    date: o.date, snippet: '', patient: '', nImages: 0, nUnsupported: 0, attDetail: '', hasSheet: false, answered: false,
                };
                lotes.set(key, b);
                res.push(b);
            }
            b.threadIds.push(o.threadId);
            if (o._lote.parte) b.partesSet.add(o._lote.parte);
            b.total = Math.max(b.total, o._lote.total || 1);
            b.date = Math.max(b.date, o.date);
            b.nImages += o.nImages;
            b.nUnsupported += o.nUnsupported;
            b.hasSheet = b.hasSheet || o._lote.hasSheet;
        }
        for (const b of lotes.values()) {
            b.partes = [...b.partesSet].sort((x, y) => x - y);
            delete b.partesSet;
            b.faltan = [];
            if (b.total > 1) for (let i = 1; i <= b.total; i++) if (!b.partes.includes(i)) b.faltan.push(i);
            b.answered = L.enviado(b.loteKey);
            b.snippet = (b.total > 1 ? `Partes recibidas: ${b.partes.length} de ${b.total}` : '1 correo')
                + (b.faltan.length ? ` · FALTA la parte ${b.faltan.join(', ')}` : '')
                + (b.hasSheet ? ' · con Excel' : ' · sin Excel');
            b.attDetail = `${b.nImages} imágenes en ${b.threadIds.length} correo(s)`;
        }
        return res;
    }

    async function downloadImages(threadId) {
        const t = (await gapi.client.gmail.users.threads.get({ userId: 'me', id: threadId })).result;
        const att = classifyAttachments(t.messages || []);
        const files = [];
        const pdfSet = new Set(att.pdfs);
        for (const entry of [...att.images, ...att.pdfs]) {
            const { msg, part } = entry;
            try {
                const r = await gapi.client.gmail.users.messages.attachments.get({ userId: 'me', messageId: msg.id, id: part.body.attachmentId });
                const b64 = r.result.data.replace(/-/g, '+').replace(/_/g, '/');
                const bin = atob(b64);
                const bytes = new Uint8Array(bin.length);
                for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                let type = pdfSet.has(entry) ? 'application/pdf' : (part.mimeType && part.mimeType.startsWith('image/') ? part.mimeType : '');
                if (!type) {
                    const ext = ((part.filename || '').split('.').pop() || '').toLowerCase();
                    type = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', bmp: 'image/bmp', webp: 'image/webp', avif: 'image/avif' }[ext] || 'image/jpeg';
                }
                const name = part.filename || `imagen-${files.length + 1}.${(type.split('/')[1] || 'jpg').replace('jpeg', 'jpg')}`;
                files.push(new File([bytes], name, { type }));
            } catch (e) {
                console.error('No se pudo bajar el adjunto', part.filename, e);
            }
        }
        if (att.unsupported.length) {
            toast(`${att.unsupported.length} adjunto(s) en formato no compatible con el navegador (TIFF/DICOM): ${att.unsupported.map(x => x.part.filename).join(', ')}`, 'warn', 8000);
        }
        return files;
    }

    // ---------- Remitentes visibles ----------
    function loadSenders() {
        try {
            const v = JSON.parse(safeGet(SENDERS_KEY) || 'null');
            if (v && v.list) return { newDefault: v.newDefault !== false, list: v.list };
        } catch (e) { /* noop */ }
        return { newDefault: true, list: {} };
    }
    function saveSenders(v) { safeSet(SENDERS_KEY, JSON.stringify(v)); }
    /** Agrega a la lista los remitentes nuevos (visibles u ocultos según la preferencia). */
    function registerSenders(list) {
        const v = loadSenders();
        let changed = false;
        for (const o of list) {
            if (!o.fromEmail) continue;
            const e = v.list[o.fromEmail];
            if (!e) { v.list[o.fromEmail] = { name: o.fromName, show: v.newDefault }; changed = true; }
            else if (o.fromName && e.name !== o.fromName) { e.name = o.fromName; changed = true; }
        }
        if (changed) saveSenders(v);
    }
    function isShown(o) {
        const v = loadSenders();
        const e = v.list[o.fromEmail];
        return e ? e.show !== false : v.newDefault;
    }
    function setSenderShown(email, show) {
        const v = loadSenders();
        if (!v.list[email]) v.list[email] = { name: email, show };
        v.list[email].show = show;
        saveSenders(v);
    }
    const visibleOrders = () => orders.filter(isShown);

    // ---------- Orden activa ----------
    function setActive(o) {
        active = o ? {
            threadId: o.threadId, subject: o.subject, from: o.from, fromEmail: o.fromEmail, fromName: o.fromName, patient: o.patient,
            edad: o.edad || '', fechaNac: o.fechaNac || '', fechaEnvio: o.fechaEnvio || 0, ovalle: !!o.ovalle,
            estudio: o.estudio || '', pacienteCorreo: o.pacienteCorreo || '', mencionaOvalle: !!o.mencionaOvalle,
        } : null;
        if (active) safeSet(ACTIVE_KEY, JSON.stringify(active)); else safeDel(ACTIVE_KEY);
        renderChip();
    }

    // ---------- Etiqueta de la orden (Dr(a). y fecha leídos con visión) ----------
    // Algunas órdenes traen un timbre con nombre / RUN / FN / Rx / Dr(a). / fecha. Al abrir la orden se lee
    // en segundo plano (etiqueta.js) y el Dr(a). y la fecha se anteponen al dictado, como el nombre del paciente.
    const ETQ_KEY = 'gtx_etiquetas';   // { threadId: { doctor, fecha } } (últimas 40 órdenes)
    let etiquetas = {};
    try { etiquetas = JSON.parse(safeGet(ETQ_KEY) || '{}') || {}; } catch (e) { etiquetas = {}; }
    const sinEtiqueta = new Set();     // órdenes ya leídas sin etiqueta (solo esta sesión)
    const leyendoEtq = new Set();

    function guardarEtiqueta(threadId, e) {
        etiquetas[threadId] = { doctor: e.doctor || '', fecha: e.fecha || '' };
        const ks = Object.keys(etiquetas);
        if (ks.length > 40) ks.slice(0, ks.length - 40).forEach(k => delete etiquetas[k]);
        safeSet(ETQ_KEY, JSON.stringify(etiquetas));
    }

    /** Antepone "Dr(a). X. Fecha: D de mes del AAAA." al dictado (después de "Paciente: …" si está). forzar=true ignora lo ya dictado. */
    function insertarEtiqueta(threadId, forzar) {
        const e = etiquetas[threadId];
        const ta = document.getElementById('transcription');
        if (!e || !ta) return false;
        const v = ta.value;
        const partes = [];
        if (e.doctor && !v.includes(e.doctor) && (forzar || !/\b(dr\(a\)|dra?|doctora?)\b/i.test(v))) partes.push(`Dr(a). ${e.doctor}.`);
        // En Ovalle la fecha del informe es la del envío del correo, y en Talca (SMED) la de hoy
        // (main.js pone la fecha actual cuando no se dicta ninguna): en ambos casos NO se usa la de la etiqueta
        const fechaEtq = (esOvalle(active) && active.fechaEnvio) || esTalca(active, true) ? '' : e.fecha;
        if (fechaEtq && !v.includes(fechaEtq) && (forzar || !/\bfecha\b(?!\s+de\s+nac)/i.test(v))) partes.push(`Fecha: ${fechaEtq}.`);
        if (!partes.length) return false;
        const pref = active && active.patient ? `Paciente: ${active.patient}. ` : '';
        const idx = pref && v.startsWith(pref) ? pref.length : 0;
        ta.value = v.slice(0, idx) + partes.join(' ') + ' ' + v.slice(idx);
        ta.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
    }

    /**
     * Ovalle: escribe "Paciente: …." (si no está), "Edad: …." (o "Fecha de nacimiento: …." si solo viene esa),
     * "Fecha: <envío del correo>." y el tipo de estudio pedido en el correo, al inicio del dictado
     * (después de "Paciente: …." si ya está). forzar=true ignora lo ya dictado. Devuelve lo insertado ('' si nada).
     */
    function insertarDatosCorreo(forzar) {
        const ta = document.getElementById('transcription');
        if (!active || !ta || !esOvalle(active, forzar)) return '';
        let v = ta.value;
        const insertado = [];
        // Nombre del paciente (del asunto o del cuerpo del correo) como primera línea
        const pref = active.patient ? `Paciente: ${active.patient}.` : '';
        if (pref && !v.toLowerCase().includes(active.patient.toLowerCase()) && (forzar || !/^\s*(paciente|sr\(a\)|sra?\.)/i.test(v))) {
            v = pref + ' ' + v;
            insertado.push(pref);
        }
        const partes = [];
        const yaEdad = /\bedad\b|\b\d{1,3}\s*(años|año|meses)\b|nacimiento|\bnacid[oa]\b/i.test(v);
        if (active.edad) {
            if (!v.includes(active.edad) && (forzar || !yaEdad)) partes.push(`Edad: ${active.edad}.`);
        } else if (active.fechaNac && !v.includes(active.fechaNac) && (forzar || !yaEdad)) {
            partes.push(`Fecha de nacimiento: ${active.fechaNac}.`);   // main.js la convierte en edad
        }
        const fecha = active.fechaEnvio ? fechaLarga(active.fechaEnvio) : '';
        if (fecha && !v.includes(fecha) && (forzar || !/\bfecha\b(?!\s+de\s+nac)/i.test(v))) partes.push(`Fecha: ${fecha}.`);
        // Tipo de estudio pedido en el correo (solo si todavía no se dictó ningún estudio)
        const yaEstudio = /tipo\s+de\s+estudio|panor[aá]mic|bite[\s-]?wing|periapical|cone[\s-]?beam|cbct|tomograf|tele\s*rr?adiograf|set\s+total|\batm\b|oclusal|carpal/i.test(v);
        if (active.estudio && !v.includes(active.estudio) && (forzar || !yaEstudio)) partes.push(`${active.estudio}.`);
        if (partes.length) {
            const idx = pref && v.includes(pref) ? v.indexOf(pref) + pref.length : 0;
            const txt = partes.join(' ');
            v = v.slice(0, idx) + (idx ? ' ' : '') + txt + (idx ? '' : ' ') + v.slice(idx);
            insertado.push(txt);
        }
        if (!insertado.length) return '';
        ta.value = v;
        ta.dispatchEvent(new Event('input', { bubbles: true }));
        return insertado.join(' ');
    }

    // ---------- Datos del examen leídos de una orden pegada en el tablero (botón "Datos examen") ----------
    /**
     * Escribe al inicio del dictado (después de "Paciente: …." si ya está) los datos leídos de la orden:
     * Paciente, Edad (o Fecha de nacimiento), Dr(a)., Fecha, Antecedentes, Motivo y estudio(s).
     * No repite lo que ya está dictado. Fecha: Ovalle = envío del correo de la orden activa; Talca = hoy (no se escribe).
     * @returns {{insertado:string[], omitido:string[]}}
     */
    function insertarDatosExamen(d) {
        const ta = document.getElementById('transcription');
        const out = { insertado: [], omitido: [] };
        if (!d || !ta) return out;
        let v = ta.value;
        const norm = (t) => _sinTilde(t).replace(/\s+/g, ' ');
        const yaEsta = (t) => !!t && norm(v).includes(norm(t));

        // Nombre del paciente (primera línea)
        const nombre = d.paciente ? titleCase(d.paciente) : '';
        let pref = '';
        if (nombre) {
            if (yaEsta(nombre)) { /* ya dictado */ }
            else if (/^\s*(paciente|sr\(a\)|sra?\.)/i.test(v)) out.omitido.push(`nombre "${nombre}" (el dictado ya tiene paciente)`);
            else { pref = `Paciente: ${nombre}.`; v = pref + (v.trim() ? ' ' + v.replace(/^\s+/, '') : ''); out.insertado.push(pref); }
        }
        const partes = [];
        // Edad (o fecha de nacimiento: main.js la convierte en edad a la fecha del informe)
        const yaEdad = /\bedad\b|\b\d{1,3}\s*(años|año|meses)\b|nacimiento|\bnacid[oa]\b/i.test(v);
        if (d.edad || d.fn) {
            if (yaEdad) out.omitido.push('edad (ya dictada)');
            else partes.push(d.edad ? `Edad: ${d.edad}.` : `Fecha de nacimiento: ${d.fn}.`);
        }
        // Dr(a).
        if (d.doctor && !yaEsta(d.doctor)) {
            if (/\b(dr\(a\)|dra?|doctora?)\b/i.test(v)) out.omitido.push(`Dr(a). ${d.doctor} (ya hay doctor en el dictado)`);
            else partes.push(`Dr(a). ${d.doctor}.`);
        }
        // Fecha del informe
        const yaFecha = /\bfecha\b(?!\s+de\s+nac)/i.test(v);
        let fecha = d.fecha;
        if (esTalca(active, true)) { if (fecha) out.omitido.push('fecha de la orden (en Talca va la de hoy)'); fecha = ''; }
        else if (esOvalle(active || {}, true)) {
            if (active && active.fechaEnvio) fecha = fechaLarga(active.fechaEnvio);
            else { if (fecha) out.omitido.push('fecha de la orden (en Ovalle va la del envío del correo)'); fecha = ''; }
        }
        if (fecha && !yaEsta(fecha)) {
            if (yaFecha) out.omitido.push('fecha (ya dictada)');
            else partes.push(`Fecha: ${fecha}.`);
        }
        // Antecedentes y motivo (van a ANT. CLÍNICOS y QUE DESEA SABER)
        if (d.antecedentes && !yaEsta(d.antecedentes)) {
            if (/\bantecedentes?\b|ant\.\s*cl/i.test(v)) out.omitido.push('antecedentes (ya dictados)');
            else partes.push(`Antecedentes: ${d.antecedentes}.`);
        }
        if (d.motivo && !yaEsta(d.motivo)) {
            if (/\bmotivo\b|desea\s+saber/i.test(v)) out.omitido.push('motivo (ya dictado)');
            else partes.push(`Motivo: ${d.motivo}.`);
        }
        // Estudio(s) solicitado(s)
        const yaEstudio = /tipo\s+de\s+estudio|panor[aá]mic|bite[\s-]?wing|periapical|cone[\s-]?beam|cbct|tomograf|tele\s*rr?adiograf|set\s+total|\batm\b|oclusal|carpal/i.test(v);
        if (d.estudio && !yaEsta(d.estudio)) {
            if (yaEstudio) out.omitido.push(`estudio "${d.estudio}" (ya dictado)`);
            else partes.push(`${d.estudio}.`);
        }
        if (partes.length) {
            const txt = partes.join(' ');
            const m = v.match(/^\s*(?:paciente\s*:?|sr\(a\)\.?|sra?\.)\s*[^.\n]*\.\s*/i);
            const idx = m ? m[0].length : 0;
            v = v.slice(0, idx) + (idx && !/\s$/.test(v.slice(0, idx)) ? ' ' : '') + txt + (v.slice(idx).trim() ? ' ' : '') + v.slice(idx);
            out.insertado.push(txt);
        }
        if (out.insertado.length) {
            ta.value = v;
            ta.dispatchEvent(new Event('input', { bubbles: true }));
        }
        return out;
    }

    /** Espera a que no se esté dictando (para no pisar el texto que llega del motor de voz). Máx. ~5 min. */
    function esperarSinDictado() {
        const dictando = () => { try { return typeof isRecording !== 'undefined' && !!isRecording; } catch (e) { return false; } };
        return new Promise((resolve) => {
            let n = 0;
            const tick = () => { if (!dictando() || ++n > 200) resolve(); else setTimeout(tick, 1500); };
            tick();
        });
    }

    /** Aplica datos ya leídos (p. ej. desde el tablero desacoplado). Devuelve el mensaje para el usuario. */
    async function aplicarDatosExamen(d) {
        if (!d) return 'No se encontraron datos de examen en la imagen. Selecciona la imagen de la orden e intenta de nuevo.';
        const dictando = (() => { try { return typeof isRecording !== 'undefined' && !!isRecording; } catch (e) { return false; } })();
        if (dictando) toast('Datos de la orden leídos: se agregarán al dictado cuando pauses/detengas la grabación.', 'info', 5000);
        await esperarSinDictado();
        const r = insertarDatosExamen(d);
        const extra = d.run ? ` · RUN ${d.run}` : '';
        let msg = r.insertado.length ? 'Agregado al dictado: ' + r.insertado.join(' ') : 'Los datos de la orden ya estaban en el dictado.';
        if (r.omitido.length) msg += ' · No se agregó: ' + r.omitido.join('; ');
        if (d.confianza && d.confianza < 0.6) msg += ' · ⚠ Lectura poco segura: revisa los datos.';
        toast(msg + extra, r.insertado.length ? 'ok' : 'info', 9000);
        return msg;
    }

    /** Lee la orden en las imágenes dadas (Claude con visión) y escribe los datos en el dictado. */
    async function datosExamenDesdeImagenes(files) {
        if (!window.GTXEtiqueta || !window.GTXEtiqueta.leerOrden) throw new Error('no está cargado el lector de órdenes (etiqueta.js)');
        const d = await window.GTXEtiqueta.leerOrden(files);
        return aplicarDatosExamen(d);
    }

    /** Inserta cuando no se está dictando (para no pisar el texto que va llegando del motor de voz). */
    function cuandoNoSeDicte(threadId, fn) {
        let intentos = 0;
        const dictando = () => { try { return typeof isRecording !== 'undefined' && !!isRecording; } catch (e) { return false; } };
        const tick = () => {
            if (!active || active.threadId !== threadId) return;
            if (dictando()) { if (++intentos < 200) setTimeout(tick, 1500); return; }
            fn();
        };
        tick();
    }

    /** forzar=true vuelve a leer aunque ya haya etiqueta guardada (p. ej. porque quedó sin Dr(a).). */
    async function leerEtiquetaOrden(threadId, files, forzar) {
        if (!window.GTXEtiqueta || !files || !files.length) return;
        if (leyendoEtq.has(threadId)) return;
        try {
            if (!etiquetas[threadId] || forzar) {
                if (sinEtiqueta.has(threadId) && !forzar) return;
                leyendoEtq.add(threadId);
                const prev = etiquetas[threadId] || null;   // relectura: no perder lo que ya se había leído
                const e = await window.GTXEtiqueta.leer(files);
                if (!e && !prev) { sinEtiqueta.add(threadId); if (forzar) toast('No encontré etiqueta con Dr(a). y fecha en la orden.', 'info', 5000); return; }
                guardarEtiqueta(threadId, { doctor: (e && e.doctor) || (prev && prev.doctor) || '', fecha: (e && e.fecha) || (prev && prev.fecha) || '' });
                if (!etiquetas[threadId].doctor) toast('Leí la fecha de la orden, pero no el Dr(a). Puedes reintentar con "Insertar Dr(a). y fecha".', 'warn', 7000);
                const g = etiquetas[threadId];
                if (active && active.threadId === threadId) {
                    renderChip();
                    toast(`Etiqueta leída: ${[g.doctor ? 'Dr(a). ' + g.doctor : '', g.fecha].filter(Boolean).join(' · ')}`, 'ok', 5000);
                }
            }
            if (active && active.threadId === threadId) insertarEtiqueta(threadId, !!forzar);
        } catch (err) {
            console.warn('Etiqueta de la orden:', err);
            if (!/falta la clave/i.test(String(err && err.message))) toast('No se pudo leer la etiqueta de la orden: ' + (err.message || err), 'warn', 6000);
        } finally { leyendoEtq.delete(threadId); }
    }

    /** Baja las imágenes de la orden y, en segundo plano, lee su etiqueta. */
    async function bajarImagenes(threadId) {
        const files = await downloadImages(threadId);
        // La etiqueta se lee de las fotos y de los PDF (órdenes escaneadas en PDF)
        leerEtiquetaOrden(threadId, files.filter(f => /^image\//i.test(f.type || '') || /pdf/i.test(f.type || '')));
        return files;
    }

    function senderTemplates() {
        try { return JSON.parse(safeGet(SENDER_TPL_KEY) || '{}') || {}; } catch (e) { return {}; }
    }

    function applySenderTemplate(fromEmail) {
        const tplId = senderTemplates()[fromEmail];
        const sel = document.getElementById('template-select');
        if (!tplId || !sel) return false;
        if (![...sel.options].some(o => o.value === tplId)) return false;
        if (sel.value !== tplId) {
            sel.value = tplId;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        return true;
    }

    async function openOrder(o) {
        if (o.batch) {
            closeModal();
            if (window.GTXLotes) window.GTXLotes.abrir(o);
            return;
        }
        if (window.GTXLotes && window.GTXLotes.activo) window.GTXLotes.salir();
        const usedTpl = applySenderTemplate(o.fromEmail);
        const ov = esOvalle(o, usedTpl);
        // Ovalle: el nombre escrito en el cuerpo del correo manda sobre el adivinado del asunto
        setActive({ ...o, ovalle: ov, patient: (ov && o.pacienteCorreo) || o.patient });
        closeModal();
        if (active.ovalle && (active.patient || active.edad || active.fechaNac || active.fechaEnvio || active.estudio)) {
            const tid = active.threadId;
            cuandoNoSeDicte(tid, () => {
                const txt = insertarDatosCorreo(false);
                if (txt) toast('Datos del correo agregados al dictado: ' + txt, 'ok', 5000);
            });
        }
        const label = (o.patient || o.subject) + ' — ' + o.fromName;
        if (window.GTXWorkstation) {
            toast('Abriendo orden y bajando imágenes…', 'info', 2500);
            try {
                const n = await window.GTXWorkstation.openBoard('order:' + o.threadId, label, () => bajarImagenes(o.threadId));
                if (n) toast(`${n} imagen(es) cargadas en el tablero${usedTpl ? ' · plantilla del remitente seleccionada' : ''}`, 'ok');
                else if (usedTpl) toast('Plantilla del remitente seleccionada', 'ok');
            } catch (e) {
                console.error(e);
                toast('No se pudieron bajar las imágenes: ' + (e.message || e), 'error', 7000);
            }
        }
    }

    /** Hilo completo de la orden activa (para responder). null si no hay orden activa. */
    async function getActiveThread() {
        if (!active) return null;
        await ensureAuth(true);
        try {
            const r = await gapi.client.gmail.users.threads.get({ userId: 'me', id: active.threadId });
            return r.result;
        } catch (err) {
            if (typeof _handleGmailApiError === 'function') _handleGmailApiError(err);
            throw err;
        }
    }

    /** Llamar después de enviar el informe por Gmail. */
    function onSent(thread, templateId) {
        try {
            const msgs = (thread && thread.messages) || [];
            const incoming = msgs.filter(m => emailOf(hdr(m, 'From')) !== myEmail);
            const sender = incoming.length ? emailOf(hdr(incoming[incoming.length - 1], 'From')) : (active && active.fromEmail);
            if (sender && templateId) {
                const map = senderTemplates();
                map[sender] = templateId;
                safeSet(SENDER_TPL_KEY, JSON.stringify(map));
            }
        } catch (e) { console.warn(e); }
        if (active && thread && thread.id === active.threadId) {
            orders = orders.map(o => o.threadId === active.threadId ? { ...o, answered: true } : o);
            setActive(null);
            updateBadge();
        }
    }

    // ---------- UI ----------
    let modal, listEl, statusEl, showAnsweredEl, queryEl, chipEl, badgeEl, btnEl, sendersEl;

    function buildUI() {
        // Botón en el encabezado
        const configBtn = document.getElementById('config-btn');
        btnEl = document.createElement('button');
        btnEl.id = 'orders-btn';
        btnEl.className = 'icon-btn gtx-pill-btn';
        btnEl.title = 'Órdenes pendientes (correos sin responder)';
        btnEl.innerHTML = '<i data-lucide="inbox"></i><span>Órdenes</span><b class="orders-badge" hidden>0</b>';
        configBtn.parentNode.insertBefore(btnEl, document.getElementById('canvas-btn') || configBtn);
        badgeEl = btnEl.querySelector('.orders-badge');
        btnEl.addEventListener('click', () => openModal());

        // Modal
        modal = document.createElement('div');
        modal.id = 'orders-modal';
        modal.className = 'modal hidden';
        modal.innerHTML = `
            <div class="modal-content glass-panel orders-modal-content">
                <div class="modal-header">
                    <h2>Órdenes pendientes</h2>
                    <div style="display:flex;gap:8px;align-items:center">
                        <button class="btn secondary-btn orders-refresh" title="Actualizar"><i data-lucide="refresh-cw"></i> Actualizar</button>
                        <button class="icon-btn orders-close"><i data-lucide="x"></i></button>
                    </div>
                </div>
                <div class="modal-body">
                    <div class="orders-status"></div>
                    <div class="orders-list"></div>
                    <div class="orders-footer">
                        <label class="orders-check"><input type="checkbox" class="orders-show-answered"> Mostrar también las ya respondidas</label>
                        <details class="orders-senders">
                            <summary>Remitentes <span class="senders-count"></span></summary>
                            <p class="small-text">Marca los remitentes cuyos correos son órdenes para informar. Los desmarcados no aparecen en la lista ni en el contador.</p>
                            <div class="senders-list"></div>
                            <div class="senders-actions">
                                <label class="orders-check"><input type="checkbox" class="senders-new"> Mostrar automáticamente remitentes nuevos</label>
                                <span style="flex:1"></span>
                                <button class="btn secondary-btn" data-senders="all">Marcar todos</button>
                                <button class="btn secondary-btn" data-senders="none">Desmarcar todos</button>
                            </div>
                        </details>
                        <details class="orders-advanced">
                            <summary>Búsqueda avanzada</summary>
                            <p class="small-text">Filtro de Gmail usado para listar las órdenes:</p>
                            <div style="display:flex;gap:8px">
                                <input type="text" class="orders-query" style="flex:1">
                                <button class="btn secondary-btn orders-query-reset" title="Volver al filtro por defecto">Restablecer</button>
                            </div>
                        </details>
                    </div>
                </div>
            </div>`;
        document.body.appendChild(modal);
        listEl = modal.querySelector('.orders-list');
        statusEl = modal.querySelector('.orders-status');
        showAnsweredEl = modal.querySelector('.orders-show-answered');
        queryEl = modal.querySelector('.orders-query');
        sendersEl = modal.querySelector('.orders-senders');
        const afterSendersChange = () => { renderStatus(); renderList(); renderSenders(); updateBadge(); };
        sendersEl.addEventListener('change', (e) => {
            const cb = e.target.closest('[data-sender]');
            if (cb) { setSenderShown(cb.dataset.sender, cb.checked); afterSendersChange(); return; }
            if (e.target.classList.contains('senders-new')) {
                const v = loadSenders(); v.newDefault = e.target.checked; saveSenders(v); renderSenders();
            }
        });
        sendersEl.addEventListener('click', (e) => {
            const b = e.target.closest('[data-senders]');
            if (!b) return;
            e.preventDefault();
            const v = loadSenders();
            Object.values(v.list).forEach(x => { x.show = b.dataset.senders === 'all'; });
            saveSenders(v);
            afterSendersChange();
        });
        queryEl.value = safeGet(QUERY_KEY) || DEFAULT_QUERY;
        modal.querySelector('.orders-close').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
        modal.querySelector('.orders-refresh').addEventListener('click', () => refresh(true));
        showAnsweredEl.addEventListener('change', renderList);
        queryEl.addEventListener('change', () => { safeSet(QUERY_KEY, queryEl.value.trim() || DEFAULT_QUERY); refresh(true); });
        modal.querySelector('.orders-query-reset').addEventListener('click', () => { queryEl.value = DEFAULT_QUERY; safeDel(QUERY_KEY); refresh(true); });
        listEl.addEventListener('click', (e) => {
            const h = e.target.closest('[data-hide]');
            if (h) {
                const email = h.dataset.hide;
                const o = orders.find(x => x.fromEmail === email);
                setSenderShown(email, false);
                renderStatus(); renderList(); renderSenders(); updateBadge();
                toast(`Ocultos los correos de ${o ? o.fromName : email}. Puedes volver a mostrarlos en "Remitentes".`, 'info', 6000);
                return;
            }
            const b = e.target.closest('[data-open]');
            if (!b) return;
            const o = orders.find(x => x.threadId === b.dataset.open);
            if (o) openOrder(o);
        });

        // Chip de orden activa (sobre el área de dictado)
        chipEl = document.createElement('div');
        chipEl.id = 'active-order-chip';
        chipEl.hidden = true;
        const panel = document.querySelector('main.glass-panel');
        panel.insertBefore(chipEl, panel.firstChild);
        chipEl.addEventListener('click', (e) => {
            const act = e.target.closest('[data-chip]');
            if (!act) return;
            if (act.dataset.chip === 'close') {
                setActive(null);
                if (window.GTXWorkstation && window.GTXWorkstation.mode !== 'off') window.GTXWorkstation.openBoard('default', '');
            } else if (act.dataset.chip === 'name' && active && active.patient) {
                const ta = document.getElementById('transcription');
                if (ta && !ta.value.includes(active.patient)) {
                    ta.value = `Paciente: ${active.patient}. ` + ta.value;
                    ta.dispatchEvent(new Event('input', { bubbles: true }));
                }
            } else if (act.dataset.chip === 'board' && active && window.GTXWorkstation) {
                window.GTXWorkstation.openBoard('order:' + active.threadId, (active.patient || active.subject) + ' — ' + active.fromName, () => bajarImagenes(active.threadId));
            } else if (act.dataset.chip === 'correo' && active) {
                if (!insertarDatosCorreo(true)) toast('Los datos del correo ya están en el dictado.', 'info', 3000);
            } else if (act.dataset.chip === 'etq' && active) {
                const etq = etiquetas[active.threadId];
                if (etq && !etq.doctor) {   // quedó sin Dr(a).: volver a leer la orden (fotos y PDF)
                    const tid = active.threadId;
                    toast('Volviendo a leer la orden (Dr(a). y fecha)…', 'info', 3000);
                    downloadImages(tid)
                        .then(fs => leerEtiquetaOrden(tid, fs.filter(f => /^image\//i.test(f.type || '') || /pdf/i.test(f.type || '')), true))
                        .catch(err => toast('No se pudo bajar la orden: ' + (err.message || err), 'warn', 6000));
                } else if (!insertarEtiqueta(active.threadId, true)) toast(esTalca(active, true) ? 'El Dr(a). ya está en el dictado (en Talca la fecha es la de hoy).' : 'El Dr(a). y la fecha ya están en el dictado.', 'info', 3000);
            }
        });
        renderChip();
        if (window.lucide) window.lucide.createIcons();
    }

    function renderChip() {
        if (!chipEl) return;
        if (!active) { chipEl.hidden = true; chipEl.innerHTML = ''; return; }
        chipEl.hidden = false;
        chipEl.innerHTML = `
            <i data-lucide="mail-open"></i>
            <div class="chip-text">
                <div class="chip-title">${esc(active.patient || active.subject)}${active.edad ? ' · ' + esc(active.edad) : ''}${active.estudio ? ' · ' + esc(active.estudio) : ''}</div>
                <div class="chip-sub">${esc(active.fromName)} · ${esc(active.subject)}</div>
            </div>
            ${active.patient ? '<button data-chip="name" title="Escribir el nombre del paciente al inicio del dictado">Insertar nombre</button>' : ''}
            ${esOvalle(active, true) && (active.edad || active.fechaNac || active.fechaEnvio || active.estudio) ? `<button data-chip="correo" title="Escribir al inicio del dictado los datos del correo: ${esc([active.patient ? 'paciente' : '', active.edad || active.fechaNac ? 'edad' : '', active.fechaEnvio ? 'fecha de envío' : '', active.estudio ? 'estudio (' + active.estudio + ')' : ''].filter(Boolean).join(', '))}">Insertar datos del correo</button>` : ''}
            ${etiquetas[active.threadId] && (etiquetas[active.threadId].doctor || etiquetas[active.threadId].fecha) ? '<button data-chip="etq" title="Escribir al inicio del dictado el Dr(a). y la fecha leídos de la etiqueta de la orden">Insertar Dr(a). y fecha</button>' : ''}
            <button data-chip="board" title="Ver las imágenes de esta orden en el tablero"><i data-lucide="layout-panel-left"></i></button>
            <button data-chip="close" title="Cerrar esta orden (el botón Gmail volverá a buscar por nombre)"><i data-lucide="x"></i></button>`;
        if (window.lucide) window.lucide.createIcons({ root: chipEl });
    }

    function renderList() {
        const show = showAnsweredEl.checked;
        const list = visibleOrders().filter(o => show || !o.answered);
        if (!list.length) {
            listEl.innerHTML = `<div class="orders-empty">${orders.length ? 'No hay órdenes pendientes de los remitentes seleccionados 🎉' : 'Sin correos que coincidan con el filtro.'}</div>`;
            return;
        }
        listEl.innerHTML = list.map(o => o.batch ? `
            <div class="order-row lote ${o.answered ? 'answered' : ''}" style="border-color:rgba(168,85,247,.45)">
                <div class="order-main">
                    <div class="order-top">
                        <span class="order-patient">📦 Lote · ${esc(o.subject)}</span>
                        <span class="order-date">${esc(relTime(o.date))}</span>
                        <button class="order-hide" data-hide="${esc(o.fromEmail)}" title="No mostrar más correos de ${esc(o.fromName)} (${esc(o.fromEmail)})"><i data-lucide="eye-off"></i></button>
                    </div>
                    <div class="order-from">${esc(o.fromName)} · varios pacientes</div>
                    <div class="order-snippet" ${o.faltan && o.faltan.length ? 'style="color:#fbbf24"' : ''}>${esc(o.snippet)}</div>
                </div>
                <div class="order-side">
                    <span class="order-imgs" title="${esc(o.attDetail)}">${o.nImages} img</span>
                    ${o.answered ? '<span class="order-done">Enviado</span>' : ''}
                    <button class="btn primary-btn" data-open="${esc(o.threadId)}">Abrir lote</button>
                </div>
            </div>` : `
            <div class="order-row ${o.answered ? 'answered' : ''} ${active && active.threadId === o.threadId ? 'is-active' : ''}">
                <div class="order-main">
                    <div class="order-top">
                        <span class="order-patient">${esc(o.patient || o.subject)}</span>
                        <span class="order-date">${esc(relTime(o.date))}</span>
                        <button class="order-hide" data-hide="${esc(o.fromEmail)}" title="No mostrar más correos de ${esc(o.fromName)} (${esc(o.fromEmail)})"><i data-lucide="eye-off"></i></button>
                    </div>
                    <div class="order-from">${esc(o.fromName)}${o.patient ? ' · ' + esc(o.subject) : ''}</div>
                    <div class="order-snippet">${esc(o.snippet)}</div>
                </div>
                <div class="order-side">
                    <span class="order-imgs" title="${esc(o.attDetail || 'Imágenes adjuntas')}">${o.nImages} img${o.nPdfs ? ` · ${o.nPdfs} PDF` : ''}${o.nUnsupported ? ` <em title="Formato no compatible">+${o.nUnsupported}</em>` : ''}</span>
                    ${o.answered ? '<span class="order-done">Respondida</span>' : ''}
                    <button class="btn primary-btn" data-open="${esc(o.threadId)}">Abrir</button>
                </div>
            </div>`).join('');
        if (window.lucide) window.lucide.createIcons({ root: listEl });
    }

    function renderStatus() {
        if (!statusEl) return;
        const n = visibleOrders().filter(o => !o.answered).length;
        const hidden = orders.filter(o => !o.answered && !isShown(o)).length;
        statusEl.textContent = `${n} pendiente(s) · cuenta ${myEmail}` + (hidden ? ` · ${hidden} oculta(s) por remitente` : '');
    }

    function renderSenders() {
        if (!sendersEl) return;
        const v = loadSenders();
        const counts = {};
        orders.forEach(o => { counts[o.fromEmail] = (counts[o.fromEmail] || 0) + 1; });
        const emails = Object.keys(v.list).sort((a, b) => (counts[b] || 0) - (counts[a] || 0) || a.localeCompare(b));
        sendersEl.querySelector('.senders-count').textContent = `${emails.filter(e => v.list[e].show !== false).length} de ${emails.length} visibles`;
        sendersEl.querySelector('.senders-new').checked = v.newDefault;
        sendersEl.querySelector('.senders-list').innerHTML = emails.length ? emails.map(e => `
            <label class="sender-row">
                <input type="checkbox" data-sender="${esc(e)}" ${v.list[e].show !== false ? 'checked' : ''}>
                <span class="sender-name">${esc(v.list[e].name || e)}</span>
                <span class="sender-email">${esc(e)}</span>
                <span class="sender-n">${counts[e] ? counts[e] + ' correo(s)' : ''}</span>
            </label>`).join('') : '<p class="small-text">Aún no hay remitentes. Presiona Actualizar.</p>';
    }

    function updateBadge() {
        if (!badgeEl) return;
        const n = visibleOrders().filter(o => !o.answered).length;
        badgeEl.textContent = n;
        badgeEl.hidden = n === 0;
    }

    let loading = false;
    async function refresh(interactive) {
        if (loading) return;
        loading = true;
        if (statusEl) statusEl.textContent = 'Buscando órdenes…';
        try {
            const ok = await ensureAuth(interactive);
            if (!ok) { if (statusEl) statusEl.textContent = 'Inicia sesión en Gmail para ver las órdenes.'; return; }
            orders = await fetchOrders();
            registerSenders(orders);
            renderStatus();
            renderList();
            renderSenders();
            updateBadge();
        } catch (e) {
            console.error('Órdenes:', e);
            if (statusEl) statusEl.textContent = 'Error: ' + (e.message || e.details || 'no se pudo leer Gmail');
        } finally {
            loading = false;
        }
    }

    function openModal() {
        modal.classList.remove('hidden');
        renderList();
        refresh(true);
    }
    function closeModal() { modal.classList.add('hidden'); }

    // ---------- Avisos no bloqueantes ----------
    let toastBox = null;
    function toast(msg, kind = 'info', ms = 4000) {
        if (!toastBox) {
            toastBox = document.createElement('div');
            toastBox.id = 'gtx-toasts';
            document.body.appendChild(toastBox);
        }
        const t = document.createElement('div');
        t.className = 'gtx-toast ' + kind;
        t.textContent = msg;
        toastBox.appendChild(t);
        setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, ms);
    }
    window.GTXToast = toast;

    // ---------- Inicio ----------
    buildUI();
    // Contador en segundo plano, solo si ya hay sesión de Gmail (nunca abre ventanas de login)
    function backgroundRefresh() { if (loadGmailToken && loadGmailToken()) refresh(false); }
    document.addEventListener('gmailReady', () => setTimeout(backgroundRefresh, 1500));
    setInterval(backgroundRefresh, 5 * 60 * 1000);

    window.GTXOrders = {
        get active() { return active; },
        getActiveThread,
        onSent,
        clearActive: () => setActive(null),
        refresh,
        openOrder,
        datosExamenDesdeImagenes,
        aplicarDatosExamen,
        _insertarDatosExamen: insertarDatosExamen,
        _guessPatient: guessPatient,
        _extraerEdad: extraerEdad,
        _extraerNacimiento: extraerNacimiento,
        _senders: loadSenders,
        _classify: classifyAttachments,
    };
})();
