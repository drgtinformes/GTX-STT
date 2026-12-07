/**
 * LECTOR DE ETIQUETA DE LA ORDEN (Claude con visión)
 * ------------------------------------------------------------
 * Algunas órdenes traen pegada una etiqueta/timbre con los datos del paciente:
 *     Nombre · RUN · FN · Rx. (estudio) · Dr(a).: (quien solicita) · fecha
 * Este módulo busca esa etiqueta entre las imágenes de la orden y devuelve el Dr(a). y la fecha
 * (más nombre, FN y Rx por si se necesitan). Si ninguna imagen trae etiqueta, devuelve null.
 *
 * Usa la clave de Anthropic de ⚙ Configuración (localStorage "anthropic_api_key").
 * Modelo económico por defecto (leer texto impreso es fácil); se puede cambiar con
 *   localStorage.setItem('gtx_etiqueta_modelo', 'claude-sonnet-5-5')
 *
 * leerOrden(files): lee la ORDEN COMPLETA (no solo la etiqueta) pegada en el tablero y devuelve los datos
 *   del examen: paciente, edad o fecha de nacimiento, Dr(a)., fecha, estudio(s), antecedentes y motivo.
 *   Modelo por defecto Sonnet (las órdenes suelen venir escritas a mano); se cambia con
 *   localStorage.setItem('gtx_orden_modelo', 'claude-opus-5-5')
 *
 * API: window.GTXEtiqueta = { leer(files), leerOrden(files), formatearFecha(dia, mes, anio), ultima }
 */
(function () {
    'use strict';
    const MODELO_DEFECTO = 'claude-haiku-5-5';
    const MODELOS_OK = ['claude-haiku-5-5', 'claude-sonnet-5-5', 'claude-opus-5-5'];
    const MODEL_KEY = 'gtx_etiqueta_modelo';
    const POR_CONSULTA = 8;      // imágenes por consulta
    const MAX_CONSULTAS = 3;     // hasta 24 imágenes por orden; se corta apenas aparece la etiqueta
    const MAX_LADO = 1500;       // px del lado mayor (el texto del timbre es pequeño)
    const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    let ultima = null;
    // "Dr. (a): X", "Dr(a).: X", "Dra. X", "(a): X" -> "X"
    const LIMPIA_DR = /^\s*(?:dr\.?\s*\(a\)\.?|(?:dra?|doctora?)\b\.?|\(a\)\.?)\s*(?:\(a\)\.?)?\s*:?\s*/i;

    const modelo = () => {
        try { const m = localStorage.getItem(MODEL_KEY); if (MODELOS_OK.includes(m)) return m; } catch (e) { /* noop */ }
        return MODELO_DEFECTO;
    };

    const PROMPT = `Recibirás las imágenes adjuntas a UNA orden de examen radiológico dental (escaneos de la orden, fotos, radiografías). Busca ENTRE ellas una ETIQUETA, TIMBRE o SELLO ADHESIVO con los datos de la orden. Suele verse así:
    Nombre completo del paciente
    RUN.: 12.345.678-9
    FN.: 01-02-1990            (fecha de nacimiento)
    Rx. <estudio solicitado>
    Dr.(a).: <nombre del profesional que solicita>
    <Mes>, <día> de <año>      (p. ej. "Octubre, 20 de 2026")

REGLAS:
- Ignora las radiografías propiamente tales. Solo importa el texto de la etiqueta.
- Transcribe EXACTAMENTE lo que se lee. NO inventes, NO completes y NO corrijas nombres. Si un campo no se lee con seguridad, déjalo vacío (o 0 en los números).
- Algunas imágenes pueden ser AMPLIACIONES (recortes) de la página anterior: úsalas para leer el texto pequeño del timbre.
- "doctor": lo que diga el campo Dr.(a). / Dr. (a): de la etiqueta, SIN "Dr.", "Dra." ni "Dr(a).". Transcríbelo TAL CUAL aunque sea corto, una sola palabra, abreviado o parezca incompleto (p. ej. "Radi", "J. Soto"). Déjalo vacío SOLO si el campo está en blanco o es ilegible. Respeta tildes tal como se ven. No lo reemplaces por un nombre escrito a mano en otra parte del formulario.
- "dia", "mes" (1 a 12) y "anio" (4 dígitos): la fecha propia de la etiqueta (la última línea del timbre). NO uses la fecha de nacimiento (FN) ni fechas escritas a mano en otras partes del formulario.
- "encontrada": true solo si realmente hay una etiqueta/timbre con datos de la orden en alguna imagen. "n": número de esa imagen (si no la hay, 0).
- "confianza": 0 a 1 sobre la lectura del doctor y la fecha.`;

    const SCHEMA = {
        type: 'object',
        properties: {
            encontrada: { type: 'boolean' },
            n: { type: 'integer' },
            paciente: { type: 'string' },
            run: { type: 'string' },
            fn: { type: 'string' },
            rx: { type: 'string' },
            doctor: { type: 'string' },
            dia: { type: 'integer' },
            mes: { type: 'integer' },
            anio: { type: 'integer' },
            confianza: { type: 'number' },
        },
        required: ['encontrada', 'n', 'paciente', 'run', 'fn', 'rx', 'doctor', 'dia', 'mes', 'anio', 'confianza'],
        additionalProperties: false,
    };

    function formatearFecha(dia, mes, anio) {
        dia = Number(dia); mes = Number(mes); anio = Number(anio);
        if (!(dia >= 1 && dia <= 31 && mes >= 1 && mes <= 12 && anio >= 2000 && anio <= 2100)) return '';
        const d = new Date(anio, mes - 1, dia);
        if (d.getMonth() !== mes - 1 || d.getDate() !== dia) return '';   // p. ej. 31 de febrero
        return `${dia} de ${MESES[mes - 1]} del ${anio}`;
    }

    // ---------- PDF -> imágenes (pdf.js, carga diferida; la misma versión que usa el tablero) ----------
    const PDFJS_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
    const PDF_PAGINAS = 2;       // la orden/etiqueta casi siempre está en las primeras páginas (cada una va con 4 ampliaciones)
    const esPdf = (f) => !!f && (/pdf/i.test(f.type || '') || /\.pdf$/i.test(f.name || ''));
    let _pdfjsP = null;
    function cargarPdfJs() {
        if (window.pdfjsLib) {
            if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_BASE + 'pdf.worker.min.js';
            return Promise.resolve(window.pdfjsLib);
        }
        if (_pdfjsP) return _pdfjsP;
        _pdfjsP = new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = PDFJS_BASE + 'pdf.min.js';
            s.onload = () => {
                if (!window.pdfjsLib) { _pdfjsP = null; return reject(new Error('el lector de PDF no se inicializó')); }
                window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_BASE + 'pdf.worker.min.js';
                resolve(window.pdfjsLib);
            };
            s.onerror = () => { _pdfjsP = null; reject(new Error('no se pudo cargar el lector de PDF (¿sin conexión?)')); };
            document.head.appendChild(s);
        });
        return _pdfjsP;
    }
    /** Canvas -> JPEG (blob). */
    const canvasAJpeg = (c, q) => new Promise(r => c.toBlob(r, 'image/jpeg', q || 0.9));
    /** Copia una región del canvas origen a un JPEG con lado mayor ≤ MAX_LADO. */
    async function recorte(src, x, y, w, h) {
        const k = Math.min(1, MAX_LADO / Math.max(w, h));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
        c.getContext('2d').drawImage(src, x, y, w, h, 0, 0, c.width, c.height);
        const b = await canvasAJpeg(c, 0.9);
        c.width = c.height = 0;
        return b;
    }
    /**
     * Primeras páginas del PDF como JPEG. Por cada página: la página completa y 4 ampliaciones (cuadrantes
     * con traslape). La etiqueta suele ocupar un rincón pequeño de una hoja escaneada y, con la página
     * entera reducida a MAX_LADO, el texto del timbre (p. ej. el Dr(a).) queda ilegible.
     * [] si no se puede leer.
     */
    async function pdfAImagenes(file) {
        const out = [];
        let doc;
        try {
            const pdfjs = await cargarPdfJs();
            doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
            const n = Math.min(doc.numPages, PDF_PAGINAS);
            for (let p = 1; p <= n; p++) {
                const page = await doc.getPage(p);
                const v1 = page.getViewport({ scale: 1 });
                const vp = page.getViewport({ scale: Math.min(6, (2 * MAX_LADO) / Math.max(v1.width, v1.height)) });
                const c = document.createElement('canvas');
                c.width = Math.max(1, Math.round(vp.width)); c.height = Math.max(1, Math.round(vp.height));
                const g = c.getContext('2d');
                g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
                await page.render({ canvasContext: g, viewport: vp }).promise;
                page.cleanup();
                const W = c.width, H = c.height;
                const pagina = await recorte(c, 0, 0, W, H);
                if (pagina) out.push(pagina);
                const tw = Math.round(W * 0.56), th = Math.round(H * 0.56);
                for (const [x, y] of [[0, 0], [W - tw, 0], [0, H - th], [W - tw, H - th]]) {
                    const b = await recorte(c, x, y, tw, th);
                    if (b) out.push(b);
                }
                c.width = c.height = 0;
            }
        } catch (e) {
            console.warn('Etiqueta: no se pudo leer el PDF', file && file.name, e);
        } finally { if (doc) doc.destroy(); }
        return out;
    }
    /**
     * Prepara los archivos para la consulta: los PDF se convierten en imágenes de sus páginas y van
     * PRIMERO (si la orden viene en PDF, ahí está la etiqueta); luego las fotos, reducidas.
     */
    async function prepararImagenes(files, max) {
        const lista = (files || []).filter(Boolean);
        const imgs = [];
        for (const f of lista.filter(esPdf)) {
            for (const b of await pdfAImagenes(f)) { if (imgs.length < max) imgs.push(b); }
        }
        for (const f of lista.filter(f => !esPdf(f))) {
            if (imgs.length >= max) break;
            const b = await reducir(f);
            if (b) imgs.push(b);
        }
        return imgs;
    }

    /** Reduce la imagen a JPEG (lado mayor MAX_LADO). null si el navegador no puede decodificarla. */
    async function reducir(file) {
        let bmp;
        try { bmp = await createImageBitmap(file); } catch (e) { return null; }
        try {
            if (bmp.width < 150 || bmp.height < 150) return null;
            const k = Math.min(1, MAX_LADO / Math.max(bmp.width, bmp.height));
            const c = document.createElement('canvas');
            c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
            c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
            return await new Promise(res => c.toBlob(res, 'image/jpeg', 0.85));
        } finally { if (bmp.close) bmp.close(); }
    }
    const blobToB64 = (blob) => new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result).split(',')[1]);
        r.onerror = () => reject(r.error);
        r.readAsDataURL(blob);
    });

    function extraerJSON(t) {
        const s = String(t || '');
        const i = s.indexOf('{'), j = s.lastIndexOf('}');
        if (i < 0 || j <= i) return null;
        try { return JSON.parse(s.slice(i, j + 1)); } catch (e) { return null; }
    }
    const esperar = (ms) => new Promise(r => setTimeout(r, ms));

    /** Una llamada a la API. Devuelve { data } o lanza Error (con .reintentable si vale la pena repetir). */
    async function llamar(apiKey, content, maxTokens, cfg) {
        cfg = cfg || { model: modelo(), system: PROMPT, schema: SCHEMA };
        const ctrl = new AbortController();
        const to = setTimeout(() => ctrl.abort(), 90000);
        let resp;
        try {
            resp = await fetch('https://api.anthropic.com/v1/messages', {
                method: 'POST',
                signal: ctrl.signal,
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01',
                    'anthropic-dangerous-direct-browser-access': 'true',
                },
                body: JSON.stringify({
                    model: cfg.model,
                    max_tokens: maxTokens,
                    system: cfg.system,
                    output_config: { format: { type: 'json_schema', schema: cfg.schema } },
                    messages: [{ role: 'user', content }],
                }),
            });
        } catch (e) {
            const err = new Error(e.name === 'AbortError' ? 'la consulta tardó demasiado' : (e.message || 'sin conexión'));
            err.reintentable = true;
            throw err;
        } finally { clearTimeout(to); }
        if (!resp.ok) {
            let msg = 'HTTP ' + resp.status;
            try { const e = await resp.json(); ultima = { status: resp.status, error: e }; msg = (e.error && e.error.message) || msg; } catch (e) { /* noop */ }
            const saturado = resp.status === 429 || resp.status >= 500 || /overloaded|rate/i.test(msg);
            if (/x-api-key|authentication|401/i.test(msg)) msg = 'clave de Anthropic inválida o revocada';
            else if (/credit|billing|balance/i.test(msg)) msg = 'sin saldo en la cuenta de Anthropic';
            else if (saturado) msg = 'Anthropic está saturado, intenta en un momento';
            const err = new Error(msg);
            err.reintentable = saturado;
            throw err;
        }
        return resp.json();
    }

    /**
     * Consulta un grupo de imágenes. Reintenta una vez si la respuesta llega cortada (max_tokens),
     * vacía o sin JSON válido, o si Anthropic está saturado / hubo un corte de red.
     */
    async function consultar(imgs, cfg, pregunta) {
        const apiKey = (() => { try { return localStorage.getItem('anthropic_api_key'); } catch (e) { return null; } })();
        if (!apiKey) throw new Error('falta la clave de Anthropic (⚙ Configuración)');
        const content = [];
        for (let k = 0; k < imgs.length; k++) {
            content.push({ type: 'text', text: `Imagen ${k + 1}:` });
            content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: await blobToB64(imgs[k]) } });
        }
        content.push({ type: 'text', text: pregunta || 'Busca la etiqueta de la orden y devuelve el JSON.' });

        const INTENTOS = [1024, 2048];   // max_tokens por intento
        let ultimoError = null;
        for (let a = 0; a < INTENTOS.length; a++) {
            if (a > 0) await esperar(1500);
            let data;
            try { data = await llamar(apiKey, content, INTENTOS[a], cfg); }
            catch (e) { ultimoError = e; if (e.reintentable) continue; throw e; }
            ultima = { stop_reason: data.stop_reason, content: data.content, usage: data.usage };
            if (data.stop_reason === 'refusal') throw new Error('el modelo declinó leer las imágenes');
            const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
            let r = null;
            try { r = JSON.parse(text); } catch (e) { r = extraerJSON(text); }
            if (r && typeof r === 'object') return r;
            console.warn('Etiqueta: respuesta sin JSON válido (intento ' + (a + 1) + ')', { stop_reason: data.stop_reason, text });
            ultimoError = new Error(data.stop_reason === 'max_tokens'
                ? 'la respuesta del modelo llegó cortada'
                : (text.trim() ? 'la respuesta del modelo no trae JSON válido' : 'el modelo devolvió una respuesta vacía'));
        }
        throw ultimoError || new Error('no se pudo leer la orden');
    }

    /**
     * @param {File[]} files imágenes y/o PDF de la orden (de cada PDF se leen sus primeras páginas)
     * @returns {Promise<null | {doctor:string, fecha:string, paciente:string, fn:string, rx:string, confianza:number}>}
     *          null si ninguna imagen trae etiqueta con doctor o fecha legibles.
     */
    async function leer(files) {
        const imgs = await prepararImagenes(files, POR_CONSULTA * MAX_CONSULTAS);
        let fallo = null;
        for (let i = 0, q = 0; i < imgs.length && q < MAX_CONSULTAS; i += POR_CONSULTA, q++) {
            let r;
            try { r = await consultar(imgs.slice(i, i + POR_CONSULTA)); }
            catch (e) {
                if (/clave|saldo/.test(e.message || '')) throw e;   // no tiene sentido seguir con los demás grupos
                fallo = e; continue;                                 // probar el siguiente grupo de imágenes
            }
            if (!r || !r.encontrada) continue;
            let doctor = String(r.doctor || '').replace(LIMPIA_DR, '').replace(/\s+/g, ' ').trim();
            // Etiqueta encontrada pero sin Dr(a).: se repite la lectura de ese grupo con Sonnet (lee mejor el texto chico)
            if (!doctor && modelo() === 'claude-haiku-5-5') {
                try {
                    const r2 = await consultar(imgs.slice(i, i + POR_CONSULTA), { model: 'claude-sonnet-5-5', system: PROMPT, schema: SCHEMA },
                        'Busca la etiqueta de la orden y devuelve el JSON. Fíjate especialmente en el campo Dr.(a). del timbre.');
                    const d2 = r2 && r2.encontrada ? String(r2.doctor || '').replace(LIMPIA_DR, '').replace(/\s+/g, ' ').trim() : '';
                    if (d2) { doctor = d2; if (!formatearFecha(r.dia, r.mes, r.anio)) { r.dia = r2.dia; r.mes = r2.mes; r.anio = r2.anio; } }
                } catch (e) { console.warn('Etiqueta: reintento con Sonnet falló', e); }
            }
            const fecha = formatearFecha(r.dia, r.mes, r.anio);
            if (!doctor && !fecha) continue;
            return {
                doctor, fecha,
                paciente: String(r.paciente || '').trim(), fn: String(r.fn || '').trim(), rx: String(r.rx || '').trim(),
                confianza: Math.max(0, Math.min(1, Number(r.confianza) || 0)),
            };
        }
        // Si algún grupo falló no se puede afirmar que no haya etiqueta: se informa el error
        // (así la orden NO queda marcada como leída y se puede reintentar con "Insertar datos").
        if (fallo) throw fallo;
        return null;
    }

    // ---------- Orden completa (botón "Datos examen" del tablero) ----------
    const ORDEN_MODELO_DEFECTO = 'claude-sonnet-5-5';
    const ORDEN_MODEL_KEY = 'gtx_orden_modelo';
    const modeloOrden = () => {
        try { const m = localStorage.getItem(ORDEN_MODEL_KEY); if (MODELOS_OK.includes(m)) return m; } catch (e) { /* noop */ }
        return ORDEN_MODELO_DEFECTO;
    };

    const PROMPT_ORDEN = `Recibirás una o más imágenes de UNA orden de examen radiológico dental (formulario de solicitud, receta, pantallazo de un correo o de un sistema clínico, o una etiqueta/timbre adhesivo). Puede estar impresa o escrita a mano. Extrae los datos del examen solicitado.

CAMPOS:
- "paciente": nombre completo del paciente, con los nombres primero y luego los apellidos (si viene "APELLIDOS, NOMBRES", reordénalo). No corrijas ni completes la ortografía.
- "edad": SOLO si la orden trae la edad escrita (p. ej. "34 años", "8 años 6 meses"). Si no aparece, "".
- "fn_dia", "fn_mes", "fn_anio": fecha de NACIMIENTO del paciente si aparece (FN, F. nac., fecha de nacimiento). Año con 4 dígitos. Si no aparece, 0.
- "doctor": nombre del profesional que SOLICITA el examen, SIN "Dr.", "Dra." ni "Dr(a).". Si hay etiqueta/timbre con campo Dr.(a)., usa ese texto TAL CUAL aunque sea corto o abreviado. Si no se lee, "".
- "dia", "mes", "anio": fecha de la orden / de emisión / del timbre (NO la fecha de nacimiento). Si no hay, 0.
- "estudios": lista de los exámenes solicitados. Si el formulario tiene casillas, considera SOLO las marcadas. Usa estos nombres cuando correspondan:
    "Radiografía Panorámica", "Radiografía Bite-Wing Bilateral", "Set Total" (periapicales de toda la boca),
    "Radiografía Periapical de diente X.X" (dientes en notación FDI con punto, p. ej. 3.6; uno por pieza o "de dientes 1.1 y 2.1"),
    "Telerradiografía Lateral de Cráneo", "Telerradiografía Frontal", "Radiografía Oclusal",
    "Tomografía Computarizada Cone-Beam – Estudio para <diente X.X / Maxilar Superior / Maxilar Inferior / Bimaxilar / ATM>",
    "Estudio de ATM". Si es otro examen, escríbelo como aparece.
- "antecedentes": antecedentes clínicos / diagnóstico presuntivo / historia, tal como vienen (breve). Si no hay, "".
- "motivo": lo que el profesional quiere saber / evaluar (motivo de la solicitud, "descartar…", "evaluar…"). Si no hay, "".
- "run": RUN/RUT del paciente si aparece; si no, "".
- "encontrada": true solo si las imágenes realmente corresponden a una orden o solicitud con datos del paciente o del examen.
- "confianza": 0 a 1, sobre la lectura en general.

REGLAS:
- Transcribe lo que se lee. NO inventes datos. Si un campo no se lee con seguridad, déjalo vacío (o 0).
- Algunas imágenes pueden ser AMPLIACIONES (recortes) de la página anterior: úsalas para leer el texto pequeño.
- Ignora las radiografías propiamente tales: solo importa el texto de la orden.`;

    const SCHEMA_ORDEN = {
        type: 'object',
        properties: {
            encontrada: { type: 'boolean' },
            paciente: { type: 'string' },
            run: { type: 'string' },
            edad: { type: 'string' },
            fn_dia: { type: 'integer' }, fn_mes: { type: 'integer' }, fn_anio: { type: 'integer' },
            doctor: { type: 'string' },
            dia: { type: 'integer' }, mes: { type: 'integer' }, anio: { type: 'integer' },
            estudios: { type: 'array', items: { type: 'string' } },
            antecedentes: { type: 'string' },
            motivo: { type: 'string' },
            confianza: { type: 'number' },
        },
        required: ['encontrada', 'paciente', 'run', 'edad', 'fn_dia', 'fn_mes', 'fn_anio', 'doctor', 'dia', 'mes', 'anio', 'estudios', 'antecedentes', 'motivo', 'confianza'],
        additionalProperties: false,
    };

    /** dd/mm/aaaa válido (fecha de nacimiento entre 1900 y hoy) o ''. */
    function fechaNacimiento(dia, mes, anio) {
        dia = Number(dia); mes = Number(mes); anio = Number(anio);
        if (!(dia >= 1 && dia <= 31 && mes >= 1 && mes <= 12 && anio >= 1900)) return '';
        const d = new Date(anio, mes - 1, dia);
        if (d.getMonth() !== mes - 1 || d.getDate() !== dia || d > new Date()) return '';
        return `${String(dia).padStart(2, '0')}/${String(mes).padStart(2, '0')}/${anio}`;
    }

    const limpio = (t) => String(t || '').replace(/\s+/g, ' ').trim().replace(/[.;,:]+$/, '').trim();

    /**
     * Lee la orden completa (máx. 8 imágenes, todas en una sola consulta).
     * @param {Blob[]} files
     * @returns {Promise<null | {paciente, run, edad, fn, doctor, fecha, estudio, antecedentes, motivo, confianza}>}
     *          null si las imágenes no parecen una orden o no traen ningún dato útil.
     */
    async function leerOrden(files) {
        const imgs = await prepararImagenes(files, POR_CONSULTA);
        if (!imgs.length) throw new Error('no se pudo abrir la imagen de la orden');
        const r = await consultar(imgs, { model: modeloOrden(), system: PROMPT_ORDEN, schema: SCHEMA_ORDEN },
            'Extrae los datos del examen de esta orden y devuelve el JSON.');
        if (!r || !r.encontrada) return null;
        const out = {
            paciente: limpio(r.paciente),
            run: limpio(r.run),
            edad: /\d/.test(r.edad || '') ? limpio(r.edad) : '',
            fn: fechaNacimiento(r.fn_dia, r.fn_mes, r.fn_anio),
            doctor: limpio(String(r.doctor || '').replace(LIMPIA_DR, '')),
            fecha: formatearFecha(r.dia, r.mes, r.anio),
            estudio: [...new Set((Array.isArray(r.estudios) ? r.estudios : []).map(limpio).filter(Boolean))].join(' y '),
            antecedentes: limpio(r.antecedentes),
            motivo: limpio(r.motivo),
            confianza: Math.max(0, Math.min(1, Number(r.confianza) || 0)),
        };
        if (!out.paciente && !out.doctor && !out.fecha && !out.estudio && !out.edad && !out.fn) return null;
        return out;
    }

    window.GTXEtiqueta = { leer, leerOrden, formatearFecha, get ultima() { return ultima; } };
})();
