// Migración (oct-2026): Claude Haiku 4.5 fue reemplazado por Haiku 5.5 (más capaz y ~10× más barato)
try { if (localStorage.getItem('formatter_model') === 'claude-haiku-4-5') localStorage.setItem('formatter_model', 'claude-haiku-5-5'); } catch (e) { /* noop */ }

// Diccionario por defecto (Expandido V2)
const defaultCorrectionsDict = {
    // === ANATOMÍA GENERAL ===
    "radio lucido": "radiolúcido",
    "radio lúcido": "radiolúcido",
    "radio paco": "radiopaco",
    "radio opaco": "radiopaco",
    "ápise": "ápice",
    "peri ápice": "periápice",
    "peri apical": "periapical",
    
    // === SENOS Y ESTRUCTURAS ===
    "seno maxilar": "seno maxilar",
    "piso de seno": "piso de seno",
    "piso de ceno": "piso de seno",
    "ceno maxilar": "seno maxilar",
    "tabique nasal": "tabique nasal",
    "fosa nasal": "fosa nasal",
    
    // === REABSORCIONES ===
    "reabsorción osea": "reabsorción ósea",
    "reabsorcion osea": "reabsorción ósea",
    "reabsorción alveolar": "reabsorción alveolar",
    "reabsorción radicular": "reabsorción radicular",
    "reabsorción ósea horizontal": "reabsorción ósea horizontal",
    "reabsorción ósea vertical": "reabsorción ósea vertical",
    
    // === CARIES ===
    "caria": "caries",
    "lesión carios": "lesión cariosa",
    "lesión cariosa distal": "lesión cariosa distal",
    "caries proximal": "caries proximal",
    "caries oclusal": "caries oclusal",
    "caries cervical": "caries cervical",
    
    // === ENDODONCIA ===
    "endodoncia": "endodoncia",
    "tratamiento de conducto": "tratamiento de conducto",
    "obturación del conducto": "obturación del conducto",
    "sobreobturación": "sobreobturación",
    "subobturación": "subobturación",
    
    // === PERIODONTITIS / PERIAPICAL ===
    "periodontitis apical": "periodontitis apical",
    "lesión periapical": "lesión periapical",
    "granuloma periapical": "granuloma periapical",
    "absceso periapical": "absceso periapical",
    "bolsa periodontal": "bolsa periodontal",
    "apicalmente engrosado": "apical levemente engrosado",
    "apical mente engrosado": "apical levemente engrosado",
    "pérdida ósea marginal": "pérdida ósea marginal",
    
    // === IMPLANTES ===
    "implante": "implante",
    "oseointegración": "oseointegración",
    "pérdida ósea periimplantaria": "pérdida ósea periimplantaria",
    "mucosite": "mucosite",
    "periimplantitis": "periimplantitis",
    "plataforma del implante": "plataforma del implante",
    
    // === MEDICAMENTOS / MATERIALES ===
    "gutapercha": "gutapercha",
    "amalgama": "amalgama",
    "resina": "resina",
    "vidrio ionómero": "vidrio ionómero",
    "hipoclorito de sodio": "hipoclorito de sodio",
    
    // === ANOMALÍAS DEL DESARROLLO ===
    "supernumerario": "supernumerario",
    "diente supernumerario": "diente supernumerario",
    "mesiodens": "mesiodens",
    "impactado": "impactado",
    "retenido": "retenido",
    "ectópico": "ectópico",
    "transposición dentaria": "transposición dentaria",
    
    // === ANOMALÍAS ÓSEAS ===
    "osteo litico": "osteolítico",
    "osteolítico": "osteolítico",
    "osteolitico": "osteolítico",
    "osteoblástico": "osteoblástico",
    "esclerótica": "esclerótica",
    "esclerose": "esclerosis",
    "esclerosis ósea": "esclerosis ósea",
    "condensación ósea": "condensación ósea",
    
    // === LESIONES ===
    "quiste": "quiste",
    "quiste radicular": "quiste radicular",
    "quiste de erupción": "quiste de erupción",
    "queratoquiste": "queratoquiste",
    "ameloblastoma": "ameloblastoma",
    "fibroma": "fibroma",
    "lesión ósea": "lesión ósea",
    "lesión mixta": "lesión mixta",
    "lesión radiolúcida": "lesión radiolúcida",
    "lesión radiopaca": "lesión radiopaca",
    
    // === OCLUSIÓN ===
    "apiñamiento": "apiñamiento",
    "diastema": "diastema",
    "sobremordida": "sobremordida",
    "mordida cruzada": "mordida cruzada",
    "atrición": "atrición",
    "abrasión": "abrasión",
    "erosión dentaria": "erosión dentaria",
    
    // === MODALIDADES ===
    "panoramica": "panorámica",
    "periapical": "periapical",
    "bite wing": "bite-wing",
    "bitewings": "bite-wing",
    "cone beam": "cone beam",
    "con bien": "cone beam",
    "con bim": "cone beam",
    "tomografía": "tomografía",
    "resonancia magnética": "resonancia magnética",
    "set total": "Set Total",
    "se total": "Set Total",
    "ser total": "Set Total",
    "cet total": "Set Total",
    "ce total": "Set Total",
    "setotal": "Set Total",
    "se-total": "Set Total",
    
    // === ANATOMÍA TEMPORO-MANDIBULAR ===
    "articulación temporo-mandibular": "articulación temporo-mandibular",
    "ATM": "ATM",
    "cóndilo mandibular": "cóndilo mandibular",
    "rama mandibular": "rama mandibular",
    "rama ascendente": "rama ascendente",
    "cuerpo mandibular": "cuerpo mandibular",
    "rama horizontal": "rama horizontal",
    "sínfisis": "sínfisis",
    "gonion": "gonion",
    "articulación": "articulación",
    
    // === PIEZAS DENTALES (Foliación) ===
    "pieza dos seis": "pieza 2.6",
    "pieza dos punto seis": "pieza 2.6",
    
    // === CORTICALES ===
    "corticales": "corticales",
    "cortical bucal": "cortical bucal",
    "cortical lingual": "cortical lingual",
    "cortical vestibular": "cortical vestibular",
    "cortical alveolar": "cortical alveolar",
};

let correctionsDict = { ...defaultCorrectionsDict };

// === Guardado del diccionario con VERSIONES (beta oct-2026) ===
// Cada vez que el diccionario cambia, la versión anterior se guarda (últimas 20) para
// poder volver atrás desde el modal del Diccionario si algo se "envenena".
function guardarDiccionario(motivo) {
    try {
        // Sin diccionario guardado aún, la versión "anterior" es el diccionario por defecto
        const prev = localStorage.getItem('custom_dict') || JSON.stringify(defaultCorrectionsDict);
        const next = JSON.stringify(correctionsDict);
        if (prev !== next) {
            let vers = [];
            try { vers = JSON.parse(localStorage.getItem('custom_dict_versions') || '[]') || []; } catch (e) { vers = []; }
            let n = 0;
            try { n = Object.keys(JSON.parse(prev)).length; } catch (e) {}
            vers.unshift({ ts: Date.now(), motivo: motivo || 'cambio', n, dict: prev });
            localStorage.setItem('custom_dict_versions', JSON.stringify(vers.slice(0, 20)));
        }
        localStorage.setItem('custom_dict', next);
    } catch (e) {
        console.error('No se pudo guardar el diccionario', e);
    }
}

/** Modelo Gemini rápido y vigente (según la lista que devuelve la API), para tareas cortas. */
function modeloGeminiRapido() {
    try {
        const c = JSON.parse(localStorage.getItem('gemini_models_cache') || 'null');
        const names = ((c && c.data && c.data.models) || []).map(m => String(m.name || '').replace(/^models\//, ''));
        for (const pref of ['gemini-3.5-flash', 'gemini-3-flash', 'gemini-2.5-flash', 'gemini-flash-latest']) {
            const hit = names.find(n => n === pref) || names.find(n => n.startsWith(pref + '-') && !/preview|exp|lite|image|tts|audio|live/.test(n));
            if (hit) return hit;
        }
    } catch (e) { /* noop */ }
    return 'gemini-flash-latest';
}

// Cargar y FUSIONAR diccionario desde localStorage si existe
const savedDict = localStorage.getItem('custom_dict');
if (savedDict) {
    try {
        const userDict = JSON.parse(savedDict);
        // La fusión permite que los nuevos términos por defecto aparezcan 
        // junto a los que el usuario ya haya guardado.
        correctionsDict = { ...defaultCorrectionsDict, ...userDict };
    } catch (e) {
        console.error("Error al leer el diccionario", e);
    }
}

// === Saneamiento del diccionario (oct-2026) ===
// Entradas que venían en el diccionario por defecto y que se guardaron en localStorage
// junto con el diccionario del usuario. Cambiaban el número gramatical o expandían texto:
//   "implantes" -> "implante"  => "Control implante de oseointegración rehabilitados"
//   "tratamiento de conductos" -> "...conducto" => la IA singularizaba "conductos" por parecido
//   "periodontitis" -> "periodontitis apical" => "periodontitis apical apical"
// Se eliminan del diccionario guardado SOLO si conservan ese valor exacto.
const ENTRADAS_DICCIONARIO_RETIRADAS = {
    "implantes": "implante",
    "tratamiento de conductos": "tratamiento de conducto",
    "periodontitis": "periodontitis apical"
};
(function sanearDiccionarioGuardado() {
    let cambiado = false;
    for (const [k, v] of Object.entries(ENTRADAS_DICCIONARIO_RETIRADAS)) {
        if (correctionsDict[k] === v) { delete correctionsDict[k]; cambiado = true; }
    }
    if (cambiado && savedDict) {
        guardarDiccionario('saneamiento automático');
    }
})();

function _normDict(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}
function _escRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// Una regla del diccionario es PELIGROSA (no se aplica ni se manda a la IA) si:
//  - el origen es muy corto ("a", "y", "de"...): reemplazarlo rompe frases enteras;
//  - solo cambia singular/plural ("implantes" -> "implante", "conductos" -> "conducto");
//  - el destino contiene al origen ("periodontitis" -> "periodontitis apical"): se duplica.
function esReglaDiccionarioSegura(wrong, right) {
    const w = _normDict(wrong), r = _normDict(right);
    if (!w || !r || w === r) return true;
    if (w.replace(/\s/g, '').length < 3) return false;
    const pw = w.split(' '), pr = r.split(' ');
    if (pw.length === pr.length) {
        const soloNumero = pw.every((a, i) => {
            const b = pr[i];
            return a === b || a === b + 's' || a === b + 'es' || b === a + 's' || b === a + 'es';
        });
        if (soloNumero) return false;
    }
    if (new RegExp('(^|\\s)' + _escRe(w) + '(\\s|$)').test(r)) return false;
    return true;
}

// Bloque del prompt con el vocabulario del usuario. Antes decía "(o variaciones fonéticas
// parecidas)" y "Prioridad Máxima": la IA lo usaba como licencia para cambiar palabras
// parecidas (conductos->conducto, ortográfica->vertical, "coma..."->"Cavidad o base").
// Ahora: coincidencia EXACTA, sin tocar el resto de la frase, y las entradas idénticas
// (ej. "ortográfica": "ortográfica") se mandan como TÉRMINOS PROTEGIDOS.
function construirReglasDiccionario() {
    const reemplazos = [], protegidos = [];
    for (const [wrong, right] of Object.entries(correctionsDict)) {
        const w = String(wrong || '').trim(), r = String(right || '').trim();
        if (!w || !r) continue;
        if (w.toLowerCase() === r.toLowerCase()) {
            if (!(wrong in defaultCorrectionsDict)) protegidos.push(r);
            continue;
        }
        if (!esReglaDiccionarioSegura(w, r)) continue;
        reemplazos.push(`- "${w}" → "${r}"`);
    }
    let out = '';
    if (reemplazos.length) {
        out += "\n\n### VOCABULARIO PERSONALIZADO DEL USUARIO (corrección de errores de transcripción):\n";
        out += "Aplica cada corrección SOLO cuando en el dictado aparezca EXACTAMENTE la palabra o frase de la izquierda (palabra completa). NO la apliques por parecido fonético ni a palabras distintas. NUNCA la uses como motivo para cambiar el singular/plural, agregar o quitar palabras en el resto de la frase.\n";
        out += reemplazos.join('\n');
    }
    if (protegidos.length) {
        out += "\n\n### TÉRMINOS PROTEGIDOS DEL USUARIO (PRIORIDAD MÁXIMA):\n";
        out += "Estas palabras son correctas y deliberadas. Si aparecen en el dictado, transcríbelas EXACTAMENTE iguales; está PROHIBIDO reemplazarlas por otra palabra más habitual: ";
        out += protegidos.map(p => `"${p}"`).join(', ') + '.';
    }
    return out;
}

let correctionsMeta = {};
const savedMeta = localStorage.getItem('custom_dict_meta');
if (savedMeta) {
    try {
        correctionsMeta = JSON.parse(savedMeta);
    } catch (e) {
        console.error("Error al leer la metadata del diccionario", e);
    }
}


// Prompt de sistema del formateador (antes estaba duplicado para Claude y para Gemini)
function construirPromptSistema(textToProcess) {
    let basePrompt = typeof SYSTEM_PROMPT !== 'undefined' ? SYSTEM_PROMPT : 'Eres un formateador estricto.';
    
    basePrompt += construirReglasDiccionario(); // vocabulario del usuario (filtrado: sin cambios de singular/plural ni "variaciones fonéticas") + términos protegidos

    // Inyectar la fecha real del sistema para que el modelo NO la invente
    const _hoy = new Date();
    const _meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
    const _fechaHoy = `${_hoy.getDate()} de ${_meses[_hoy.getMonth()]} del ${_hoy.getFullYear()}`;
    basePrompt += `\n\n### DATO DEL SISTEMA — FECHA ACTUAL (PRIORIDAD MÁXIMA):\nLa fecha de hoy es: ${_fechaHoy}.\nREGLA DE FECHA: Si el dictado NO menciona ninguna fecha, escribe EXACTAMENTE "${_fechaHoy}" en la línea de fecha del encabezado. Está ESTRICTAMENTE PROHIBIDO inventar otra fecha o copiar las fechas de los ejemplos del prompt (como "18 de marzo del 2026"). Si el dictado SÍ menciona una fecha, usa la dictada.`;
    basePrompt += instruccionNomenclatura(textToProcess) + INSTRUCCION_CAMBIOS; // Bloqueo de nomenclatura dictada + registro de cambios (se extrae y muestra en el recuadro)

    return basePrompt;
}

// === GESTOR DE PLANTILLAS ===
class TemplateManager {
    constructor() {
        this.defaults = {
            'QVA': { name: 'Centro Radiológico QVA', base64: templatesBase64.QVA, isDefault: true },
            // Sucursal Quillota: misma hoja que QVA. "3D" = Cone Beam con el bloque técnico del
            // equipo Planmeca (ver PLANTILLAS_CON_BLOQUE_CBCT); "2D" = estudios sin CBCT.
            'QUILLOTA_3D': { name: 'QUILLOTA 3D', base64: templatesBase64.QVA, isDefault: true },
            'QUILLOTA_2D': { name: 'QUILLOTA 2D', base64: templatesBase64.QVA, isDefault: true },
            'TALCA': { name: 'Centro Radiológico TALCA', base64: templatesBase64.TALCA, isDefault: true },
            'PLANTILLA_MP': { name: 'PLANTILLA MP', base64: templatesBase64.PLANTILLA_MP, isDefault: true },
            'CENTALIS': { name: 'Centro Radiológico CENTALIS', base64: templatesBase64.CENTALIS, isDefault: true },
            'HMS': { name: 'Centro Radiológico HMS', base64: templatesBase64.HMS, isDefault: true }
        };
        this.templates = this.loadTemplates();
    }

    loadTemplates() {
        let saved = {};
        try {
            const raw = localStorage.getItem('user_templates');
            if (raw) saved = JSON.parse(raw);
        } catch (e) { console.warn('Error cargando plantillas:', e); }
        
        const merged = { ...this.defaults };
        Object.keys(saved).forEach(id => {
            if (merged[id]) {
                // Sobreescribir default con la versión personalizada
                merged[id] = { ...merged[id], ...saved[id], isModified: true };
            } else {
                // Nueva plantilla de usuario
                merged[id] = { ...saved[id], isDefault: false };
            }
        });
        return merged;
    }

    saveTemplates() {
        const toSave = {};
        Object.keys(this.templates).forEach(id => {
            const current = this.templates[id];
            const def = this.defaults[id];
            
            if (!def) {
                // Es una plantilla nueva creada por el usuario
                toSave[id] = current;
            } else {
                // Es un default. Solo guardamos si ha sido modificado (nombre o archivo)
                if (current.name !== def.name || current.base64 !== def.base64) {
                    const { isDefault, isModified, ...rest } = current;
                    toSave[id] = rest;
                }
            }
        });
        localStorage.setItem('user_templates', JSON.stringify(toSave));
    }

    async addTemplate(name, docxFile) {
        const base64 = await this.fileToBase64(docxFile);
        const id = Date.now().toString();
        this.templates[id] = {
            name: name.replace('.docx', ''),
            base64: base64,
            uploadedAt: new Date().toISOString(),
            isDefault: false
        };
        this.saveTemplates();
        return { success: true, id: id };
    }

    async updateTemplateFile(id, docxFile) {
        if (!this.templates[id]) return false;
        const base64 = await this.fileToBase64(docxFile);
        this.templates[id].base64 = base64;
        if (this.defaults[id]) this.templates[id].isModified = true;
        this.saveTemplates();
        return true;
    }

    renameTemplate(id, newName) {
        if (!this.templates[id]) return false;
        this.templates[id].name = newName;
        if (this.defaults[id]) this.templates[id].isModified = true;
        this.saveTemplates();
        return true;
    }

    deleteTemplate(id) {
        if (!this.templates[id]) return false;
        if (this.defaults[id]) {
            // Restaurar: volvemos al valor por defecto hardcodeado
            this.templates[id] = { ...this.defaults[id] };
        } else {
            // Eliminar permanente si no es default
            delete this.templates[id];
        }
        this.saveTemplates();
        return true;
    }

    fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const arrayBuffer = e.target.result;
                const base64 = btoa(new Uint8Array(arrayBuffer)
                    .reduce((data, byte) => data + String.fromCharCode(byte), ''));
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
        });
    }

    getTemplate(id) { return this.templates[id]; }
    getAllTemplates() { return this.templates; }
}

const templateManager = new TemplateManager();

// === GESTOR DE COSTOS REALTIME WHISPER ===
class RealtimeCostManager {
    constructor() {
        this.ratePerMinute = 0.017;
        this.loadStats();
    }

    loadStats() {
        const today = new Date().toDateString();
        let saved = {};
        try {
            const stored = localStorage.getItem('realtime_cost_stats');
            if (stored) {
                saved = JSON.parse(stored) || {};
            }
        } catch (e) {
            console.error("Error parsing realtime_cost_stats:", e);
        }
        
        if (!saved || typeof saved !== 'object' || saved.date !== today) {
            this.stats = {
                date: today,
                dailyCost: 0,
                lastSessionCost: 0
            };
            this.saveStats();
        } else {
            this.stats = {
                date: today,
                dailyCost: Number(saved.dailyCost) || 0,
                lastSessionCost: Number(saved.lastSessionCost) || 0
            };
        }
        this.updateUI(0, false);
    }

    saveStats() {
        localStorage.setItem('realtime_cost_stats', JSON.stringify(this.stats));
    }

    recordSession(durationSeconds) {
        const cost = (durationSeconds / 60) * this.ratePerMinute;
        this.stats.lastSessionCost = cost;
        this.stats.dailyCost += cost;
        this.saveStats();
        this.updateUI(0, false);
    }

    updateUI(currentElapsedSeconds = 0, isRecording = false) {
        const container = document.getElementById('realtime-cost-container');
        const lastSessionEl = document.getElementById('last-session-cost');
        const elapsedTimeEl = document.getElementById('realtime-elapsed-time');
        const dailyCostEl = document.getElementById('daily-cost');
        const engineSelect = document.getElementById('engine-select');

        if (!container) return;

        // Solo mostrar si el motor seleccionado es Realtime Whisper
        if (engineSelect && engineSelect.value === 'realtime-whisper') {
            container.classList.remove('hidden');
        } else {
            container.classList.add('hidden');
        }

        const lastSessionVal = Number(this.stats ? this.stats.lastSessionCost : 0) || 0;
        const dailyCostVal = Number(this.stats ? this.stats.dailyCost : 0) || 0;

        if (lastSessionEl) {
            if (isRecording) {
                const currentCost = (currentElapsedSeconds / 60) * this.ratePerMinute;
                lastSessionEl.innerText = `$${currentCost.toFixed(4)}`;
            } else {
                lastSessionEl.innerText = `$${lastSessionVal.toFixed(4)}`;
            }
        }

        if (elapsedTimeEl) {
            const minutes = Math.floor(currentElapsedSeconds / 60).toString().padStart(2, '0');
            const seconds = Math.floor(currentElapsedSeconds % 60).toString().padStart(2, '0');
            elapsedTimeEl.innerText = `${minutes}:${seconds}`;
        }

        if (dailyCostEl) {
            if (isRecording) {
                const currentCost = (currentElapsedSeconds / 60) * this.ratePerMinute;
                dailyCostEl.innerText = `$${(dailyCostVal + currentCost).toFixed(4)}`;
            } else {
                dailyCostEl.innerText = `$${dailyCostVal.toFixed(4)}`;
            }
        }
    }
}

const realtimeCostManager = new RealtimeCostManager();

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
    alert("Tu navegador no soporta la API de Reconocimiento de Voz. Por favor, utiliza Google Chrome o Microsoft Edge.");
}

const recognition = new SpeechRecognition();
recognition.lang = 'es-CL'; // Español de Chile. Cambiar a 'es-ES' o 'es-MX' si es necesario.
recognition.continuous = true; // Sigue grabando aunque haya pausas
recognition.interimResults = true; // Muestra resultados mientras se habla

// --- AUTO-GUARDADO (Autosave) ---
const AUTOSAVE_KEY = 'dictation_autosave';

window.addEventListener('DOMContentLoaded', () => {
    const savedText = localStorage.getItem(AUTOSAVE_KEY);
    if (savedText) {
        const transcriptionArea = document.getElementById('transcription');
        if (transcriptionArea) {
            transcriptionArea.value = savedText;
            finalTranscript = savedText;
            lastSystemText = savedText;
        }
    }

    // Restaurar y gestionar selección de motor
    const engineSelect = document.getElementById('engine-select');
    if (engineSelect) {
        const savedEngine = localStorage.getItem('selected_engine');
        if (savedEngine) {
            engineSelect.value = savedEngine;
        }
        
        // Inicializar UI del costo
        if (typeof realtimeCostManager !== 'undefined') {
            realtimeCostManager.updateUI(0, false);
        }
        
        engineSelect.addEventListener('change', () => {
            localStorage.setItem('selected_engine', engineSelect.value);
            if (typeof realtimeCostManager !== 'undefined') {
                realtimeCostManager.updateUI(0, false);
            }
        });
    }
});

// --- ATAJOS DE TECLADO GLOBALES (Hotkeys) ---
document.addEventListener('keydown', (e) => {
    // F2 para Iniciar/Detener Dictado
    if (e.key === 'F2') {
        e.preventDefault(); 
        toggleRecording();
    }
    // F3 para Pausar/Reanudar (Realtime Whisper)
    if (e.key === 'F3') {
        e.preventDefault();
        if (typeof togglePauseRealtime === 'function') togglePauseRealtime();
    }
});

// Elementos del DOM
const recordBtn = document.getElementById('record-btn');
const recordText = document.getElementById('record-text');
const statusText = document.getElementById('status-text');
const recordingPulse = document.getElementById('recording-pulse');
const transcriptionArea = document.getElementById('transcription');
const copyBtn = document.getElementById('copy-btn');
const downloadBtn = document.getElementById('download-btn');
const clearBtn = document.getElementById('clear-btn');
const pauseBtn = document.getElementById('pause-btn');

// Elementos de la IA y Modal
const configBtn = document.getElementById('config-btn');
const configModal = document.getElementById('config-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const apiKeyInput = document.getElementById('api-key-input');
const saveKeyBtn = document.getElementById('save-key-btn');
const aiProcessBtn = document.getElementById('ai-process-btn');

// Elementos Historial
const historyBtn = document.getElementById('history-btn');
const historyModal = document.getElementById('history-modal');
const closeHistoryBtn = document.getElementById('close-history-btn');
const historyListContainer = document.getElementById('history-list-container');


let isRecording = false;
let isRealtimePaused = false;
let finalTranscript = '';
let lastDictatedText = ''; // Track engine text before manual edits
let lastSystemText = ''; // Rastrear el último texto puesto por el sistema (antes de las correcciones del usuario)
let _transcripcionCruda = ''; // texto del STT antes de "Procesar con IA" (recuadro de comparación)
let _ultimoInformeIA = '';     // último informe entregado por la IA
let learnDebounceTimer = null; // Temporizador para el guardado asíncrono


// Función para reemplazar términos según el diccionario
function applyCorrections(text) {
    let correctedText = text;
    
    // 1. Reemplazos de diccionario estándar
    for (const [wrong, right] of Object.entries(correctionsDict)) {
        if (!esReglaDiccionarioSegura(wrong, right)) continue; // no singulariza/pluraliza ni duplica texto
        const regex = new RegExp(`\\b${_escRe(wrong)}\\b`, 'gi');
        correctedText = correctedText.replace(regex, right);
    }
    
    // 2. NUEVO: Convertir comas en puntos seguidos para términos que suelen iniciar oraciones en informes dentales
    // Esto ayuda a corregir el exceso de comas de Whisper
    const periodTerms = [
        "Cámara", "Cámaras", "Conducto", "Conductos", "Periápice", "Periápices", "Raíz", "Raíces", 
        "Corona", "Coronas", "Se sugiere", "Caries", "Restaurado", "Restaurada", "Restauraciones", 
        "Restauración", "Área", "Áreas", "Espacio", "Espacios", "Mucosa", "Mucosas", "Senos", 
        "Cóndilo", "Cóndilos", "Rama", "Ramas", "Apiñamiento", "Atrición", "Aplanamiento"
    ];

    periodTerms.forEach(term => {
        // Busca ", [término]" (case insensitive) y lo cambia por ". [Término]"
        const regex = new RegExp(`,\\s+(${term})`, 'gi');
        correctedText = correctedText.replace(regex, (match, p1) => `. ${p1.charAt(0).toUpperCase() + p1.slice(1)}`);
    });
    
    // 3. Auto-capitalización de la primera letra después de un punto o inicio de línea
    correctedText = correctedText.replace(/(^\s*|[.!?]\s+)([a-zñáéíóú])/g, function(match, separator, letter) {
        return separator + letter.toUpperCase();
    });

    // Especial para nombres de pacientes (primera línea siempre con mayúsculas iniciales)
    if (transcriptionArea.value.length === 0) {
        correctedText = correctedText.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }

    return correctedText;
}

// Eventos de Reconocimiento
recognition.onstart = () => {
    isRecording = true;
    recordBtn.classList.add('recording');
    recordText.innerText = 'Detener Dictado (F2)';
    statusText.innerText = 'Escuchando...';
    recordingPulse.classList.remove('hidden');
};

recognition.onend = () => {
    if (isRecording) {
        // Reiniciamos si se detuvo automáticamente pero el usuario no ha presionado detener
        try {
            recognition.start();
        } catch(e) {}
    } else {
        recordBtn.classList.remove('recording');
        recordText.innerText = 'Iniciar Dictado (F2)';
        statusText.innerText = 'Listo';
        recordingPulse.classList.add('hidden');
    }
};

recognition.onerror = (event) => {
    console.error("Error de reconocimiento:", event.error);
    if (event.error === 'not-allowed') {
        isRecording = false;
        alert("Debes permitir el acceso al micrófono en el navegador.");
    }
};

recognition.onresult = (event) => {
    let interimTranscript = '';
    
    // Leemos el texto actual del textarea por si el usuario editó a mano
    finalTranscript = transcriptionArea.value;

    let newFinal = '';

    for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
            newFinal += event.results[i][0].transcript;
        } else {
            interimTranscript += event.results[i][0].transcript;
        }
    }

    if (newFinal) {
        // Aplicamos correcciones al texto final
        let corrected = applyCorrections(newFinal.trim());
        
        // Agregar espacio si es necesario
        if (finalTranscript.length > 0 && !finalTranscript.endsWith(' ') && !finalTranscript.endsWith('\n')) {
            finalTranscript += ' ';
        }
        
        // Mantener la primera letra en mayúscula si es el comienzo
        if (finalTranscript.length === 0 || finalTranscript.endsWith('. ') || finalTranscript.endsWith('\n')) {
            corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
        }
        
        finalTranscript += corrected + ' ';
        transcriptionArea.value = finalTranscript;
        lastDictatedText = finalTranscript;
        lastSystemText = finalTranscript;
        localStorage.setItem(AUTOSAVE_KEY, finalTranscript);
    }
    
    // Opcional: mostrar texto intermedio
    // Aquí solo actualizamos el scroll
    transcriptionArea.scrollTop = transcriptionArea.scrollHeight;
};

// Control de botones
let mediaRecorder;
let audioChunks = [];
let whisperStream = null;
let realtimeWs = null;
let audioContext = null;
let audioProcessor = null;
let realtimeStream = null;
let currentRealtimeDraft = "";
let realtimeStartTime = null;
let realtimeCostInterval = null;
const engineSelect = document.getElementById('engine-select');

// Contexto libre para los modelos OpenAI (gpt-transcribe / gpt-live-transcribe).
// Los términos concretos ya no van aquí: se mandan aparte como `keywords`.
function buildWhisperPrompt() {
    return 'Dictado de un informe imagenológico de radiología maxilofacial y dental '
        + '(panorámica, CBCT, periapical, bite-wing, telerradiografía, ATM) en español de Chile. '
        + 'Notación dental FDI (ej. pieza 1.6, 3.8). Ejemplo: Pieza 1.6 restaurada. Caries distal. Periápices normales.';
}

// Keywords para OpenAI: mismos términos que Deepgram/Soniox, sin caracteres prohibidos (< > saltos de línea).
function buildOpenAIKeywords() {
    return buildDeepgramKeyterms()
        .map(t => t.replace(/[<>\r\n]/g, ' ').trim())
        .filter(Boolean);
}

async function startWhisperRecording() {
    try {
        if (!whisperStream) {
            whisperStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        mediaRecorder = new MediaRecorder(whisperStream);
        audioChunks = [];

        mediaRecorder.ondataavailable = e => {
            if (e.data.size > 0) audioChunks.push(e.data);
        };

        mediaRecorder.onstart = () => {
            isRecording = true;
            recordBtn.classList.add('recording');
            recordText.innerText = 'Detener GPT-Transcribe (F2)';
            statusText.innerText = 'Grabando (GPT-Transcribe)...';
            recordingPulse.classList.remove('hidden');
        };

        mediaRecorder.onstop = async () => {
            isRecording = false;
            recordBtn.classList.remove('recording');
            recordText.innerText = 'Transcribiendo...';
            statusText.innerText = 'Procesando con GPT-Transcribe...';
            recordingPulse.classList.add('hidden');
            
            const openaiKey = localStorage.getItem('openai_api_key');
            if (!openaiKey) {
                alert('No se ha configurado la API Key de OpenAI. Ve a configuración.');
                recordText.innerText = 'Iniciar Dictado (F2)';
                statusText.innerText = 'Listo';
                return;
            }

            const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });

            // gpt-transcribe (reemplaza a whisper-1): acepta contexto libre (prompt)
            // + lista de términos literales (keywords) para el vocabulario clínico.
            const buildForm = (model, withKeywords) => {
                const fd = new FormData();
                fd.append('file', audioBlob, 'audio.webm');
                fd.append('model', model);
                fd.append('language', 'es');
                fd.append('response_format', 'json');
                fd.append('prompt', buildWhisperPrompt());
                if (withKeywords) buildOpenAIKeywords().forEach(k => fd.append('keywords[]', k));
                return fd;
            };
            const sendTranscription = (fd) => fetch('https://api.openai.com/v1/audio/transcriptions', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${openaiKey}` },
                body: fd
            });

            try {
                let response = await sendTranscription(buildForm('gpt-transcribe', true));

                // Red de seguridad: si la API rechaza las keywords, reintenta sin ellas;
                // si la cuenta aún no tiene gpt-transcribe, cae a gpt-4o-transcribe.
                if (response.status === 400 || response.status === 404) {
                    const errData = await response.clone().json().catch(() => ({}));
                    const msg = (errData.error && errData.error.message) || '';
                    if (/keyword/i.test(msg)) {
                        console.warn('gpt-transcribe rechazó keywords; reintento sin ellas:', msg);
                        response = await sendTranscription(buildForm('gpt-transcribe', false));
                    } else if (/model/i.test(msg)) {
                        console.warn('gpt-transcribe no disponible; uso gpt-4o-transcribe:', msg);
                        response = await sendTranscription(buildForm('gpt-4o-transcribe', false));
                    }
                }

                if (!response.ok) {
                    const errData = await response.json().catch(() => ({}));
                    throw new Error(errData.error?.message || 'Error en la API de OpenAI');
                }

                const data = await response.json();
                let transcribedText = data.text || '';
                
                if (transcribedText) {
                    // Aplicamos los diccionarios locales
                    let corrected = applyCorrections(transcribedText.trim());
                    
                    if (finalTranscript.length > 0 && !finalTranscript.endsWith(' ') && !finalTranscript.endsWith('\n')) {
                        finalTranscript += ' ';
                    }
                    if (finalTranscript.length === 0 || finalTranscript.endsWith('. ') || finalTranscript.endsWith('\n')) {
                        corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
                    }
                    
                    finalTranscript += corrected + ' ';
                    transcriptionArea.value = finalTranscript;
                    lastDictatedText = finalTranscript;
                    lastSystemText = finalTranscript;
                    localStorage.setItem(AUTOSAVE_KEY, finalTranscript);
                    transcriptionArea.scrollTop = transcriptionArea.scrollHeight;
                    revisarComandoVoz();
                }
            } catch (error) {
                console.error("Error en GPT-Transcribe:", error);
                alert("Error con GPT-Transcribe: " + error.message);
            } finally {
                recordText.innerText = 'Iniciar Dictado (F2)';
                statusText.innerText = 'Listo';
            }
        };

        mediaRecorder.start();
    } catch (e) {
        console.error("No se pudo iniciar el micrófono para Whisper:", e);
        alert("Error al acceder al micrófono.");
    }
}

function toggleRecording() {
    const isWhisper = engineSelect && engineSelect.value === 'whisper';
    const isRealtimeWhisper = engineSelect && engineSelect.value === 'realtime-whisper';
    const isDeepgram = engineSelect && engineSelect.value === 'deepgram';
    const isSoniox = engineSelect && engineSelect.value === 'soniox';
    const isSpeechmatics = engineSelect && (engineSelect.value === 'speechmatics' || engineSelect.value === 'speechmatics-oak');
    const isAssemblyAI = engineSelect && engineSelect.value === 'assemblyai';
    const isGeminiLive = engineSelect && engineSelect.value === 'gemini-live';
    const isElevenLabs = engineSelect && engineSelect.value === 'elevenlabs';

    if (isRecording) {
        if (isWhisper && mediaRecorder && mediaRecorder.state !== 'inactive') {
            mediaRecorder.stop();
        } else if (isRealtimeWhisper) {
            stopRealtimeWhisperRecording();
        } else if (isDeepgram) {
            stopDeepgramRecording();
        } else if (isSoniox) {
            stopSonioxRecording();
        } else if (isSpeechmatics) {
            stopSpeechmaticsRecording();
        } else if (isAssemblyAI) {
            stopAssemblyAIRecording();
        } else if (isGeminiLive) {
            stopGeminiLiveRecording();
        } else if (isElevenLabs) {
            stopElevenLabsRecording();
        } else if (!isWhisper && !isRealtimeWhisper && !isDeepgram && !isSoniox && !isSpeechmatics) {
            isRecording = false;
            recognition.stop();
        }
        if (pauseBtn) pauseBtn.classList.add('hidden');
        isRealtimePaused = false;
        if (pauseBtn) {
            pauseBtn.innerHTML = '<span class="icon"><i data-lucide="pause"></i></span>';
            pauseBtn.style.backgroundColor = '';
            pauseBtn.style.borderColor = '';
        }
    } else {
        if (isWhisper) {
            startWhisperRecording();
        } else if (isRealtimeWhisper) {
            startRealtimeWhisperRecording();
            if (pauseBtn) {
                pauseBtn.classList.remove('hidden');
                lucide.createIcons();
            }
        } else if (isDeepgram) {
            startDeepgramRecording();
        } else if (isSoniox) {
            startSonioxRecording();
        } else if (isSpeechmatics) {
            startSpeechmaticsRecording();
        } else if (isAssemblyAI) {
            startAssemblyAIRecording();
        } else if (isGeminiLive) {
            startGeminiLiveRecording();
        } else if (isElevenLabs) {
            startElevenLabsRecording();
        } else {
            try {
                recognition.start();
            } catch (e) {
                console.error("No se pudo iniciar reconocimiento nativo:", e);
            }
        }
    }
}

// Funciones para el motor OpenAI en tiempo real (gpt-live-transcribe).
// El value del selector sigue siendo 'realtime-whisper' para no romper la preferencia guardada.
const OPENAI_LIVE_DELAY = 'medium';
let liveSessionFallbackUsed = false;

function base64EncodeAudio(float32Array) {
    const arrayBuffer = new ArrayBuffer(float32Array.length * 2);
    const view = new DataView(arrayBuffer);
    for (let i = 0; i < float32Array.length; i++) {
        let s = Math.max(-1, Math.min(1, float32Array[i]));
        view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    let binary = '';
    const bytes = new Uint8Array(arrayBuffer);
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
}

// Configuración de sesión. full=false es la versión mínima de respaldo (sin
// prompt/keywords/delay) por si la API rechazara alguno de esos campos.
function buildLiveTranscribeSession(full) {
    const transcription = full
        ? { model: "gpt-live-transcribe", languages: ["es"], prompt: buildWhisperPrompt(), keywords: buildOpenAIKeywords(), delay: OPENAI_LIVE_DELAY }
        : { model: "gpt-live-transcribe", language: "es" };
    return {
        type: "session.update",
        session: {
            type: "transcription",
            audio: {
                input: {
                    format: { type: "audio/pcm", rate: 24000 },
                    // gpt-live-transcribe reemplaza a gpt-realtime-whisper (legado).
                    transcription,
                    // Este modelo no acepta VAD del servidor: los turnos los cierra
                    // nuestro detector de silencios local (commit manual).
                    turn_detection: null
                }
            }
        }
    };
}

async function startRealtimeWhisperRecording() {
    const openaiKey = localStorage.getItem('openai_api_key');
    if (!openaiKey) {
        alert('No se ha configurado la API Key de OpenAI. Ve a configuración.');
        return;
    }

    try {
        if (!realtimeStream) {
            realtimeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        
        const url = "wss://api.openai.com/v1/realtime?intent=transcription";
        realtimeWs = new WebSocket(url, [
            "realtime",
            "openai-insecure-api-key." + openaiKey
        ]);

        realtimeWs.onopen = () => {
            console.log("WebSocket Realtime conectado.");
            isRecording = true;
            recordBtn.classList.add('recording');
            recordText.innerText = 'Detener GPT Live (F2)';
            statusText.innerText = 'Grabando (Tiempo Real)...';
            recordingPulse.classList.remove('hidden');
            currentRealtimeDraft = "";
            liveSessionFallbackUsed = false;

            // --- INICIAR TIMER Y COSTO REALTIME ---
            realtimeStartTime = Date.now();
            if (typeof realtimeCostManager !== 'undefined') {
                realtimeCostManager.updateUI(0, true);
                if (realtimeCostInterval) clearInterval(realtimeCostInterval);
                realtimeCostInterval = setInterval(() => {
                    const elapsed = (Date.now() - realtimeStartTime) / 1000;
                    realtimeCostManager.updateUI(elapsed, true);
                }, 500);
            }

            realtimeWs.send(JSON.stringify(buildLiveTranscribeSession(true)));

            audioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 24000 });
            const source = audioContext.createMediaStreamSource(realtimeStream);
            audioProcessor = audioContext.createScriptProcessor(4096, 1, 1);
            
            source.connect(audioProcessor);
            audioProcessor.connect(audioContext.destination);

            let silenceStart = Date.now();
            let hasSpoken = false;
            const SILENCE_THRESHOLD = 0.01;
            const SILENCE_DURATION_MS = 1000;

            audioProcessor.onaudioprocess = (e) => {
                if (!isRecording || realtimeWs.readyState !== WebSocket.OPEN) return;
                if (isRealtimePaused) return;
                const inputData = e.inputBuffer.getChannelData(0);
                
                // VAD Local (Detector de Silencios)
                let sum = 0.0;
                for (let i = 0; i < inputData.length; i++) {
                    sum += inputData[i] * inputData[i];
                }
                let rms = Math.sqrt(sum / inputData.length);

                if (rms > SILENCE_THRESHOLD) {
                    silenceStart = Date.now();
                    hasSpoken = true;
                } else {
                    if (hasSpoken && Date.now() - silenceStart > SILENCE_DURATION_MS) {
                        realtimeWs.send(JSON.stringify({ type: "input_audio_buffer.commit" }));
                        hasSpoken = false;
                        silenceStart = Date.now();
                    }
                }

                const base64Audio = base64EncodeAudio(inputData);
                realtimeWs.send(JSON.stringify({
                    type: "input_audio_buffer.append",
                    audio: base64Audio
                }));
            };
        };

        realtimeWs.onmessage = (message) => {
            const event = JSON.parse(message.data);
            if (event.type === "conversation.item.input_audio_transcription.delta") {
                if (event.delta) {
                    currentRealtimeDraft += event.delta;
                    transcriptionArea.value = finalTranscript + (finalTranscript.length > 0 && !finalTranscript.endsWith(' ') && !finalTranscript.endsWith('\n') ? " " : "") + currentRealtimeDraft;
                    transcriptionArea.scrollTop = transcriptionArea.scrollHeight;
                    revisarComandoVoz();
                }
            } else if (event.type === "conversation.item.input_audio_transcription.completed") {
                if (event.transcript) {
                    let corrected = applyCorrections(event.transcript.trim());
                    if (finalTranscript.length > 0 && !finalTranscript.endsWith(' ') && !finalTranscript.endsWith('\n')) {
                        finalTranscript += ' ';
                    }
                    if (finalTranscript.length === 0 || finalTranscript.endsWith('. ') || finalTranscript.endsWith('\n')) {
                        corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
                    }
                    finalTranscript += corrected + ' ';
                    currentRealtimeDraft = "";
                    transcriptionArea.value = finalTranscript;
                    lastDictatedText = finalTranscript;
                    lastSystemText = finalTranscript;
                    localStorage.setItem(AUTOSAVE_KEY, finalTranscript);
                    transcriptionArea.scrollTop = transcriptionArea.scrollHeight;
                    revisarComandoVoz();
                }
            } else if (event.type === "error") {
                console.error("Error Realtime API:", event.error);
                const errMsg = (event.error && (event.error.message || event.error.param)) || '';
                // Si rechaza un campo opcional de la sesión, reintenta con la config mínima (una vez).
                if (!liveSessionFallbackUsed && /keyword|delay|languages|prompt/i.test(errMsg)
                    && realtimeWs && realtimeWs.readyState === WebSocket.OPEN) {
                    liveSessionFallbackUsed = true;
                    console.warn('gpt-live-transcribe rechazó un campo; uso configuración mínima.');
                    realtimeWs.send(JSON.stringify(buildLiveTranscribeSession(false)));
                    return;
                }
                if (isRecording) {
                    alert("Error de OpenAI: " + event.error.message);
                    stopRealtimeWhisperRecording(true);
                }
            }
        };

        // Solo este socket puede detener la sesión (evita que un cierre tardío
        // de una sesión anterior corte un dictado nuevo).
        const thisWs = realtimeWs;
        realtimeWs.onerror = (err) => {
            console.error("WebSocket Error:", err);
            if (isRecording && realtimeWs === thisWs) stopRealtimeWhisperRecording(true);
        };

        realtimeWs.onclose = () => {
            console.log("WebSocket Realtime cerrado.");
            if (isRecording && realtimeWs === thisWs) stopRealtimeWhisperRecording(true);
        };

    } catch (e) {
        console.error("No se pudo iniciar el micrófono para Whisper Realtime:", e);
        alert("Error al acceder al micrófono.");
    }
}

function stopRealtimeWhisperRecording(immediate = false) {
    if (!isRecording) return;
    
    isRecording = false;
    recordBtn.classList.remove('recording');
    recordText.innerText = 'Iniciar Dictado (F2)';
    statusText.innerText = immediate ? 'Error o cerrado' : 'Finalizando transcripción...';
    recordingPulse.classList.add('hidden');

    // --- DETENER TIMER Y GUARDAR COSTO REALTIME ---
    if (realtimeCostInterval) {
        clearInterval(realtimeCostInterval);
        realtimeCostInterval = null;
    }
    if (realtimeStartTime && typeof realtimeCostManager !== 'undefined') {
        const elapsed = (Date.now() - realtimeStartTime) / 1000;
        realtimeCostManager.recordSession(elapsed);
        realtimeStartTime = null;
    }

    if (audioProcessor) {
        audioProcessor.disconnect();
        audioProcessor = null;
    }
    if (audioContext && audioContext.state !== 'closed') {
        audioContext.close();
        audioContext = null;
    }
    
    if (realtimeWs && realtimeWs.readyState === WebSocket.OPEN) {
        if (!immediate) {
            realtimeWs.send(JSON.stringify({ type: "input_audio_buffer.commit" }));
            const wsToClose = realtimeWs;
            setTimeout(() => {
                if (wsToClose) wsToClose.close();
                statusText.innerText = 'Listo';
            }, 3000); // Esperar a que llegue el último .completed (gpt-live-transcribe con delay 'medium' tarda ~1-2 s)
        } else {
            realtimeWs.close();
            statusText.innerText = 'Listo';
        }
    } else {
        statusText.innerText = 'Listo';
    }
}

// =========================================================================
// === MOTOR DEEPGRAM NOVA-3 (Español + Keyterm médico maxilofacial) =======
// =========================================================================
// nova-3-medical es SOLO inglés, por eso usamos nova-3 general en 'es' y
// compensamos el vocabulario médico con keyterm prompting (tu diccionario).
let deepgramWs = null;
let deepgramAudioContext = null;
let deepgramProcessor = null;
let deepgramStream = null;
let deepgramSource = null;
let deepgramKeepAlive = null;

// === VOCABULARIO SUGERIDO A LOS MOTORES DE VOZ (oct-2026) ====================
// Lista de términos que se le entrega a cada motor AL EMPEZAR el dictado para que,
// ante un sonido ambiguo, prefiera el término clínico (no reemplaza nada a la fuerza;
// eso lo hace applyCorrections después). Se escriben TAL COMO deben salir (tildes,
// mayúsculas en siglas): los motores copian el casing del término sugerido.
// Orden de prioridad: 1) núcleo clínico, 2) términos protegidos del usuario,
// 3) destinos de reglas SEGURAS del diccionario. Cada motor recibe el tope que admite.
const STT_TERMINOS_BASE = [
    // Núcleo (los que más se confunden con palabras comunes van primero)
    "agenesia", "atrición", "apiñamiento", "basilar", "reabsorción radicular", "reabsorción ósea",
    "periápice", "periapical", "radiolúcido", "radiopaco", "radiolucidez", "radiopacidad",
    "lámina dura", "ligamento periodontal", "furca", "lesión periapical", "periodontitis apical",
    "quiste dentígero", "quiste radicular", "odontoma", "hipercementosis", "osteítis condensante",
    "dilaceración radicular", "taurodontismo", "supernumerario", "mesiodens", "germen dentario",
    "rizogénesis", "estadio de Nolla", "erupción", "retenido", "tercer molar",
    // Anatomía
    "cóndilo mandibular", "cóndilo", "apófisis coronoides", "apófisis estiloides", "eminencia articular",
    "cavidad glenoidea", "conducto dentario inferior", "agujero mentoniano", "canal incisivo",
    "espina nasal anterior", "seno maxilar", "piso de seno", "neumatización", "engrosamiento mucoso",
    "tabique nasal", "fosa nasal", "cornete", "tuberosidad del maxilar", "reborde alveolar",
    "cresta ósea", "cortical ósea", "hueso trabecular", "rama mandibular", "sínfisis mandibular",
    "hueso hioides", "vértebras cervicales",
    // Tratamientos y hallazgos
    "obturación endodóntica", "tratamiento de conductos", "perno muñón", "implante oseointegrado",
    "hiperostosis", "osteofito", "esclerosis subcondral", "remodelación condilar", "abfracción",
    // Estudios y siglas
    "CBCT", "ATM", "FOV", "vóxel", "telerradiografía", "panorámica", "bite-wing", "Cone Beam"
];
// Compatibilidad: algunos módulos/notas antiguas usan este nombre.
const DEEPGRAM_BASE_KEYTERMS = STT_TERMINOS_BASE;

function _sttTerminoValido(t) {
    return t.length >= 3 && t.length <= 40 && /[a-záéíóúñ]/i.test(t)
        && !/\d/.test(t)                      // nada de "pieza 2.6": los números no se sugieren
        && t.split(/\s+/).length <= 4;
}

/**
 * Términos para los motores de voz, sin duplicados (ignorando mayúsculas/tildes) y con tope.
 * Del diccionario solo entran: términos PROTEGIDOS (entrada idéntica, ej. "ortográfica")
 * y destinos de reglas que pasan esReglaDiccionarioSegura (mismo filtro que usa la IA),
 * para que una regla vieja o dudosa no le "sugiera" palabras equivocadas al motor.
 */
function buildSttTerms(limite = 80) {
    const vistos = new Set(), out = [];
    const add = (t) => {
        t = String(t || '').trim().replace(/\s+/g, ' ');
        if (!_sttTerminoValido(t)) return;
        const k = _normDict(t);
        if (vistos.has(k)) return;
        vistos.add(k); out.push(t);
    };
    STT_TERMINOS_BASE.forEach(add);
    if (typeof correctionsDict === 'object' && correctionsDict) {
        const protegidos = [], reglas = [];
        for (const [wrong, right] of Object.entries(correctionsDict)) {
            if (typeof right !== 'string' || typeof wrong !== 'string') continue;
            if (_normDict(wrong) === _normDict(right)) { protegidos.push(right); continue; }
            if (esReglaDiccionarioSegura(wrong, right)) reglas.push(right);
        }
        protegidos.forEach(add);
        reglas.forEach(add);
    }
    return out.slice(0, limite);
}

// Nombre histórico (Deepgram / OpenAI / comparador): 80 términos, bajo el tope de 500 tokens de Deepgram.
function buildDeepgramKeyterms() {
    return buildSttTerms(80);
}

// Float32 [-1,1] -> PCM 16-bit little-endian (linear16 que espera Deepgram).
function floatTo16BitPCM(float32Array) {
    const buffer = new ArrayBuffer(float32Array.length * 2);
    const view = new DataView(buffer);
    for (let i = 0; i < float32Array.length; i++) {
        let s = Math.max(-1, Math.min(1, float32Array[i]));
        view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    return buffer;
}

// Lee la URL de un proxy (Cloudflare Worker) desde Configuración y la normaliza:
// sin "https://" el navegador la trataría como ruta relativa de GitHub Pages
// (que responde 405 al POST), y un espacio o salto de línea pegado la rompe.
function getProxyUrl(storageKey) {
    let u = (localStorage.getItem(storageKey) || '').trim().replace(/\s+/g, '');
    if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u.replace(/^\/+/, '');
    return u;
}

// Si en el campo del proxy se pegó otra cosa (típicamente la API key), avisa claro.
function assertProxyUrl(nombre, u) {
    const host = u.replace(/^https?:\/\//i, '').split('/')[0];
    if (!host.includes('.')) {
        throw new Error('La "URL del proxy ' + nombre + '" no es una dirección web (parece una API key). '
            + 'Ahí va la URL del Worker, ej. https://' + nombre.toLowerCase() + '-token.tuusuario.workers.dev. '
            + 'La API key va como secret DENTRO del Worker en Cloudflare, no en la app.');
    }
}

// Mensaje claro cuando el proxy falla: muestra a qué URL se llamó.
function proxyError(nombre, resp, url) {
    let pista = 'Revisa la URL y el secret.';
    if (resp.status === 405 || resp.status === 404) pista = 'Esa URL no parece ser el Worker: ábrela en el navegador; debería mostrar un JSON.';
    else if (resp.status === 500) pista = 'Revisa que el secret esté creado en el Worker.';
    else if (resp.status === 502) pista = 'El Worker llegó al proveedor pero la API key fue rechazada.';
    return new Error('El proxy ' + nombre + ' respondió ' + resp.status + ' (' + url + '). ' + pista);
}

// Token para conectar: 1) proxy (token efímero, seguro); 2) API key directa (solo pruebas).
async function getDeepgramToken() {
    const proxyUrl = getProxyUrl('deepgram_proxy_url');
    if (proxyUrl) {
        assertProxyUrl('Deepgram', proxyUrl);
        const resp = await fetch(proxyUrl, { method: 'POST' });
        if (!resp.ok) throw proxyError('Deepgram', resp, proxyUrl);
        const data = await resp.json();
        if (!data.access_token) throw new Error('El proxy no devolvió access_token.');
        return data.access_token;
    }
    const directKey = (localStorage.getItem('deepgram_api_key') || '').trim();
    if (directKey) return directKey; // modo prueba: clave directa (menos seguro en GitHub Pages)
    throw new Error('Configura la URL del proxy Deepgram (o una API key) en Configuración.');
}

async function startDeepgramRecording() {
    let token;
    try {
        token = await getDeepgramToken();
    } catch (e) {
        alert(e.message);
        return;
    }

    try {
        if (!deepgramStream) {
            deepgramStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }

        const SAMPLE_RATE = 16000;
        const keyterms = buildDeepgramKeyterms()
            .map(t => 'keyterm=' + encodeURIComponent(t))
            .join('&');

        const url = 'wss://api.deepgram.com/v1/listen'
            + '?model=nova-3'
            + '&language=es'
            + '&smart_format=true'
            + '&interim_results=true'
            + '&encoding=linear16'
            + '&sample_rate=' + SAMPLE_RATE
            + (keyterms ? '&' + keyterms : '');

        // Auth en navegador: subprotocolo ['token', <token>] (no se pueden mandar headers).
        deepgramWs = new WebSocket(url, ['token', token]);
        const wsSesion = deepgramWs;

        deepgramWs.onopen = () => {
            isRecording = true;
            recordBtn.classList.add('recording');
            recordText.innerText = 'Detener Deepgram (F2)';
            statusText.innerText = 'Grabando (Deepgram Nova-3)...';
            recordingPulse.classList.remove('hidden');

            deepgramAudioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SAMPLE_RATE });
            deepgramSource = deepgramAudioContext.createMediaStreamSource(deepgramStream);
            deepgramProcessor = deepgramAudioContext.createScriptProcessor(4096, 1, 1);
            deepgramSource.connect(deepgramProcessor);
            deepgramProcessor.connect(deepgramAudioContext.destination);

            deepgramProcessor.onaudioprocess = (e) => {
                if (!isRecording || !deepgramWs || deepgramWs.readyState !== WebSocket.OPEN) return;
                const input = e.inputBuffer.getChannelData(0);
                deepgramWs.send(floatTo16BitPCM(input));
            };

            // KeepAlive: evita cierre por inactividad en silencios largos.
            if (deepgramKeepAlive) clearInterval(deepgramKeepAlive);
            deepgramKeepAlive = setInterval(() => {
                if (deepgramWs && deepgramWs.readyState === WebSocket.OPEN) {
                    deepgramWs.send(JSON.stringify({ type: 'KeepAlive' }));
                }
            }, 8000);
        };

        deepgramWs.onmessage = (message) => {
            let data;
            try { data = JSON.parse(message.data); } catch (_) { return; }
            if (data.type && data.type !== 'Results') return; // ignora Metadata/otros
            const alt = data.channel && data.channel.alternatives && data.channel.alternatives[0];
            if (!alt) return;
            const text = alt.transcript || '';

            if (!data.is_final) {
                // Vista previa (interino): se muestra sin comprometer aún.
                transcriptionArea.value = finalTranscript
                    + (finalTranscript.length > 0 && !finalTranscript.endsWith(' ') && !finalTranscript.endsWith('\n') ? ' ' : '')
                    + text;
                transcriptionArea.scrollTop = transcriptionArea.scrollHeight;
                revisarComandoVoz();
                return;
            }

            if (text.trim()) {
                let corrected = applyCorrections(text.trim());
                if (finalTranscript.length > 0 && !finalTranscript.endsWith(' ') && !finalTranscript.endsWith('\n')) {
                    finalTranscript += ' ';
                }
                if (finalTranscript.length === 0 || finalTranscript.endsWith('. ') || finalTranscript.endsWith('\n')) {
                    corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
                }
                finalTranscript += corrected + ' ';
                transcriptionArea.value = finalTranscript;
                lastDictatedText = finalTranscript;
                lastSystemText = finalTranscript;
                localStorage.setItem(AUTOSAVE_KEY, finalTranscript);
                transcriptionArea.scrollTop = transcriptionArea.scrollHeight;
                revisarComandoVoz();
            }
        };

        // Solo el socket vigente puede detener la sesión: el cierre tardío de un dictado
        // anterior no debe cortar el que recién empezó.
        deepgramWs.onerror = (err) => {
            if (wsSesion !== deepgramWs) return;
            console.error('Deepgram WebSocket error:', err);
            if (isRecording) {
                alert('Error de conexión con Deepgram. Revisa el proxy/clave y tu saldo.');
                stopDeepgramRecording(true);
            }
        };

        deepgramWs.onclose = (ev) => {
            console.log('Deepgram WebSocket cerrado.', ev.code, ev.reason || '');
            if (wsSesion !== deepgramWs) return;
            if (isRecording) stopDeepgramRecording(true);
        };

    } catch (e) {
        console.error('No se pudo iniciar Deepgram:', e);
        alert('Error al acceder al micrófono o iniciar Deepgram.');
    }
}

function stopDeepgramRecording(immediate = false) {
    if (!isRecording) return;
    isRecording = false;
    recordBtn.classList.remove('recording');
    recordText.innerText = 'Iniciar Dictado (F2)';
    statusText.innerText = immediate ? 'Error o cerrado' : 'Finalizando...';
    recordingPulse.classList.add('hidden');

    if (deepgramKeepAlive) { clearInterval(deepgramKeepAlive); deepgramKeepAlive = null; }
    if (deepgramProcessor) { deepgramProcessor.disconnect(); deepgramProcessor = null; }
    if (deepgramSource) { deepgramSource.disconnect(); deepgramSource = null; }
    if (deepgramAudioContext && deepgramAudioContext.state !== 'closed') {
        deepgramAudioContext.close(); deepgramAudioContext = null;
    }

    if (deepgramWs && deepgramWs.readyState === WebSocket.OPEN) {
        if (!immediate) {
            // CloseStream: Deepgram vacía el buffer y manda el último final antes de cerrar.
            try { deepgramWs.send(JSON.stringify({ type: 'CloseStream' })); } catch (_) {}
            // Se cierra ESTE socket, no el vigente: si ya empezaste otro dictado, no se toca.
            const wsCerrar = deepgramWs;
            setTimeout(() => { wsCerrar.close(); if (!isRecording) statusText.innerText = 'Listo'; }, 1200);
        } else {
            deepgramWs.close(); statusText.innerText = 'Listo';
        }
    } else {
        statusText.innerText = 'Listo';
    }
}

// =========================================================================
// === COMANDO DE VOZ "DETENER Y PROCESAR" (dic-2026) ======================
// =========================================================================
// Al terminar el dictado con esa frase: se detiene la grabación, se espera el texto final
// del motor, se borra el comando del cuadro y se lanza "Procesar con IA".
// Solo cuenta si la frase queda AL FINAL del texto y nada la sigue durante la espera.
// Con GPT-Transcribe (no es en vivo) el texto llega recién al presionar F2: ahí solo procesa.
const COMANDO_VOZ_RE = /(^|[\s.,;:])(?:detener|det[eé]n|detenga|detente)(?:\s+(?:el\s+)?dictado)?[\s.,;]+(?:y|e|i)[\s,]+proces(?:ar|a|e)[\s.,;!…]*$/i;
// Versión tolerante: solo para borrar el comando ya reconocido si el texto final lo escribió distinto.
const COMANDO_VOZ_LIMPIEZA_RE = /(^|[\s.,;:])det[eé]n\S*[^\n]{0,15}?\sproces\S*[\s.,;!…]*$/i;
const COMANDO_VOZ_ESPERA_MS = 400;
const comandoVoz = { timer: null, activo: false };

function _quitarComandoVoz(s) {
    const t = String(s || '');
    const re = COMANDO_VOZ_RE.test(t) ? COMANDO_VOZ_RE : COMANDO_VOZ_LIMPIEZA_RE;
    return re.test(t) ? t.replace(re, '$1').replace(/[\s,;:]+$/, '') : t;
}

// Borra el comando del cuadro y de las copias internas. lastSystemText se limpia por separado
// para que el aprendizaje de correcciones no tome el borrado como una edición del usuario.
function _limpiarComandoVozDelCuadro() {
    const antes = transcriptionArea.value;
    const limpio = _quitarComandoVoz(antes);
    if (limpio === antes) return false;
    transcriptionArea.value = limpio;
    finalTranscript = limpio;
    lastDictatedText = limpio;
    lastSystemText = _quitarComandoVoz(lastSystemText);
    localStorage.setItem(AUTOSAVE_KEY, limpio);
    return true;
}

// La llama cada motor después de escribir en el cuadro.
function revisarComandoVoz() {
    if (comandoVoz.activo) return;
    if (!COMANDO_VOZ_RE.test(transcriptionArea.value)) {
        if (comandoVoz.timer) { clearTimeout(comandoVoz.timer); comandoVoz.timer = null; }
        return;
    }
    if (comandoVoz.timer) return;
    comandoVoz.timer = setTimeout(() => {
        comandoVoz.timer = null;
        if (COMANDO_VOZ_RE.test(transcriptionArea.value)) ejecutarComandoVoz();
    }, COMANDO_VOZ_ESPERA_MS);
}

function ejecutarComandoVoz() {
    comandoVoz.activo = true;
    if (isRecording) toggleRecording();
    const inicio = Date.now();
    const reloj = setInterval(() => {
        // Se volvió a dictar antes de terminar: se borra la frase y no se procesa.
        if (isRecording) {
            clearInterval(reloj);
            _limpiarComandoVozDelCuadro();
            if (vivo.pintado === null) vivoIniciar(transcriptionArea.value); // la sesión nueva partió con la frase en su base
            comandoVoz.activo = false;
            return;
        }
        // 'Listo' = el motor ya entregó su último texto y cerró (máx. ~5 s según el motor).
        if (statusText.innerText.trim() !== 'Listo' && Date.now() - inicio < 8000) return;
        clearInterval(reloj);
        comandoVoz.activo = false;
        if (!_limpiarComandoVozDelCuadro()) {
            statusText.innerText = 'Dictado detenido: revisa el final del texto y procesa';
            return;
        }
        if (!transcriptionArea.value.trim() || aiProcessBtn.disabled) return;
        aiProcessBtn.click();
    }, 150);
}

// =========================================================================
// === EDICIÓN MANUAL DURANTE EL DICTADO EN VIVO (Soniox / Speechmatics) ===
// =========================================================================
// Estos motores reescriben el cuadro completo en cada mensaje (base + finales + provisional),
// así que una corrección hecha a mano mientras se grababa se perdía en el mensaje siguiente.
// Ahora, si el cuadro cambió desde la última vez que lo pintó el motor, la versión editada
// pasa a ser la nueva base y el dictado continúa a continuación, sin detener la grabación.
const vivo = { base: '', sysBase: '', pintado: null, cola: '', comprometido: '', saltar: 0, sysAsignado: null };

const _vivoSep = (s) => (s.length > 0 && !s.endsWith(' ') && !s.endsWith('\n')) ? ' ' : '';
const _vivoUnir = (a, b) => b ? a + _vivoSep(a) + b : a;
const _vivoContar = (s) => (String(s || '').match(/\S+/g) || []).length;
function _vivoQuitarPalabras(s, n) {
    if (n <= 0) return s;
    const re = /\S+/g;
    let m, k = 0, fin = 0;
    while (k < n && (m = re.exec(s))) { fin = m.index + m[0].length; k++; }
    return k < n ? '' : s.slice(fin);
}

function vivoIniciar(base) {
    vivo.base = base; vivo.sysBase = base; vivo.pintado = null; vivo.cola = '';
    vivo.comprometido = ''; vivo.saltar = 0; vivo.sysAsignado = null;
}

// Llamar al recibir cada mensaje, ANTES de sumar los tokens nuevos.
// Devuelve true si el usuario editó el cuadro: el llamador debe reiniciar su acumulado final.
function vivoAbsorberEdicion() {
    if (vivo.pintado === null || transcriptionArea.value === vivo.pintado) return false;
    let v = transcriptionArea.value;
    // Si el aprendizaje automático ya sincronizó lastSystemText, las ediciones anteriores
    // ya se aprendieron: la base del sistema pasa a ser la del usuario.
    const aprendido = vivo.sysAsignado !== null && lastSystemText !== vivo.sysAsignado;
    if (aprendido) vivo.sysBase = vivo.base;
    vivo.sysBase = _vivoUnir(vivo.sysBase, vivo.comprometido);
    if (vivo.cola && v.endsWith(vivo.cola)) {
        // Editó solo texto ya confirmado: la parte provisional se quita y volverá como final.
        v = v.slice(0, v.length - vivo.cola.length);
        vivo.saltar = 0;
    } else if (vivo.cola) {
        // Corrigió la parte provisional (o escribió después de ella): se respeta su versión
        // y se descartan las próximas palabras finales equivalentes para no duplicarlas.
        vivo.saltar = _vivoContar(vivo.cola);
        vivo.sysBase = _vivoUnir(vivo.sysBase, vivo.cola.trim());
    } else {
        vivo.saltar = 0;
    }
    vivo.base = v;
    if (aprendido && lastSystemText === transcriptionArea.value.trim()) vivo.sysBase = v;
    vivo.comprometido = '';
    vivo.cola = '';
    return true;
}

// Pinta base + finales + provisional sin mover el cursor si el usuario está editando más arriba.
// Devuelve el acumulado final (posiblemente recortado) para que el llamador lo guarde.
function vivoPintar(acumFinal, interimTxt) {
    let acum = acumFinal || '', interim = interimTxt || '', mostrarFinal = true;
    if (vivo.saltar) {
        const n = _vivoContar(acum);
        if (n >= vivo.saltar) { acum = _vivoQuitarPalabras(acum, vivo.saltar); vivo.saltar = 0; }
        else { interim = _vivoQuitarPalabras(interim, vivo.saltar - n); mostrarFinal = false; }
    }
    const committed = mostrarFinal ? applyCorrections(acum.trim()) : '';
    finalTranscript = _vivoUnir(vivo.base, committed);
    const it = interim.trim();
    const cola = it ? _vivoSep(finalTranscript) + it : '';
    const nuevo = finalTranscript + cola;

    const ta = transcriptionArea;
    if (ta.value !== nuevo) {
        const foco = document.activeElement === ta;
        const s = ta.selectionStart, e = ta.selectionEnd, top = ta.scrollTop;
        const editandoArriba = foco && e < ta.value.length - vivo.cola.length;
        ta.value = nuevo;
        if (editandoArriba) { ta.setSelectionRange(s, e); ta.scrollTop = top; }
        else ta.scrollTop = ta.scrollHeight;
    }
    vivo.pintado = nuevo;
    vivo.cola = cola;
    vivo.comprometido = committed;

    lastDictatedText = finalTranscript;
    lastSystemText = _vivoUnir(vivo.sysBase, committed);
    vivo.sysAsignado = lastSystemText;
    localStorage.setItem(AUTOSAVE_KEY, finalTranscript);
    revisarComandoVoz();
    return acum;
}

// =========================================================================
// === MOTOR SONIOX (Español / Multilingüe, streaming en tiempo real) ======
// =========================================================================
// Soniox autentica con la key en el PRIMER mensaje JSON (no por header/subprotocolo).
// Reutiliza floatTo16BitPCM() y buildDeepgramKeyterms() del motor Deepgram.
let sonioxWs = null;
let sonioxAudioContext = null;
let sonioxProcessor = null;
let sonioxStream = null;
let sonioxSource = null;
let sonioxBaseTranscript = '';
let sonioxSessionFinal = '';
// Modelos Soniox. v6 (3-nov-2026) usa la misma API que v5: solo cambia el nombre.
// Si el servidor rechaza v6 (cuenta/región sin habilitar), se vuelve a v5 sola.
const SONIOX_RT_MODEL = 'stt-rt-v6';
const SONIOX_RT_FALLBACK = 'stt-rt-v5';
const SONIOX_ASYNC_MODEL = 'stt-async-v6';
const SONIOX_ASYNC_FALLBACK = 'stt-async-v5';
let sonioxModeloRt = SONIOX_RT_MODEL;

// Token para conectar: proxy (temporary key, seguro) o key directa (solo pruebas).
// Contexto de Soniox (máx. 8.000 tokens): 'general' describe el dominio (lo que más pesa
// junto con 'terms'), 'text' da un ejemplo de cómo suena y se escribe el dictado, y 'terms'
// lleva el vocabulario clínico (hasta 250, muy por debajo del tope).
function buildSonioxContext() {
    return {
        general: [
            { key: 'domain', value: 'Radiología maxilofacial y dental' },
            { key: 'topic', value: 'Dictado de informe imagenológico: panorámica, CBCT (Cone Beam), periapicales, bite-wing, telerradiografía, ATM' },
            { key: 'language', value: 'Español de Chile, terminología odontológica y radiológica' },
            { key: 'notation', value: 'Piezas dentales en notación FDI escritas como 1.6, 3.8, 5.5 (se dictan "uno punto seis")' },
            { key: 'speaker', value: 'Radiólogo maxilofacial dictando hallazgos' }
        ],
        text: 'Ejemplo de dictado: Pieza 3.8 incluida en posición mesioangulada, en relación con el conducto dentario inferior. '
            + 'Reabsorción ósea horizontal leve generalizada. Lesión periapical radiolúcida en pieza 4.6 con tratamiento de conductos. '
            + 'Senos maxilares neumatizados, con engrosamiento mucoso basal en el seno maxilar derecho. Agenesia de piezas 1.2 y 2.2. '
            + 'Cóndilos mandibulares de morfología conservada.',
        terms: buildSttTerms(250)
    };
}

// Quita las marcas de control de Soniox (<end>, <fin>) que no son texto dictado.
function limpiarMarcasSoniox(txt) {
    if (!txt || txt.indexOf('<') === -1) return txt;
    return txt.replace(/\s*<\/?\s*(end|fin)\s*>/gi, '').replace(/ {2,}/g, ' ');
}

async function getSonioxToken() {
    const proxyUrl = getProxyUrl('soniox_proxy_url');
    if (proxyUrl) {
        assertProxyUrl('Soniox', proxyUrl);
        const resp = await fetch(proxyUrl, { method: 'POST' });
        if (!resp.ok) throw proxyError('Soniox', resp, proxyUrl);
        const data = await resp.json();
        if (!data.api_key) throw new Error('El proxy no devolvió api_key.');
        return data.api_key;
    }
    const directKey = (localStorage.getItem('soniox_api_key') || '').trim();
    if (directKey) return directKey; // modo prueba: clave directa (menos seguro en GitHub Pages)
    throw new Error('Configura la URL del proxy Soniox (o una API key) en Configuración.');
}

async function startSonioxRecording() {
    let token;
    try {
        token = await getSonioxToken();
    } catch (e) {
        alert(e.message);
        return;
    }

    try {
        if (!sonioxStream) {
            sonioxStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }

        const SAMPLE_RATE = 16000;
        sonioxWs = new WebSocket('wss://stt-rt.soniox.com/transcribe-websocket');
        sonioxWs.binaryType = 'arraybuffer';
        const wsSesion = sonioxWs;

        sonioxWs.onopen = () => {
            isRecording = true;
            recordBtn.classList.add('recording');
            recordText.innerText = 'Detener Soniox (F2)';
            statusText.innerText = 'Grabando (Soniox)...';
            recordingPulse.classList.remove('hidden');

            // Lo ya escrito se conserva; Soniox añade a partir de aquí.
            sonioxBaseTranscript = transcriptionArea.value || finalTranscript || '';
            sonioxSessionFinal = '';
            vivoIniciar(sonioxBaseTranscript);

            // Configuración: DEBE ser el primer mensaje y de tipo texto.
            sonioxWs.send(JSON.stringify({
                api_key: token,
                model: sonioxModeloRt,
                audio_format: 's16le',
                num_channels: 1,
                sample_rate: SAMPLE_RATE,
                language_hints: ['es'],
                enable_endpoint_detection: true,
                context: buildSonioxContext()
            }));

            sonioxAudioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SAMPLE_RATE });
            sonioxSource = sonioxAudioContext.createMediaStreamSource(sonioxStream);
            sonioxProcessor = sonioxAudioContext.createScriptProcessor(4096, 1, 1);
            sonioxSource.connect(sonioxProcessor);
            sonioxProcessor.connect(sonioxAudioContext.destination);

            sonioxProcessor.onaudioprocess = (e) => {
                if (!isRecording || !sonioxWs || sonioxWs.readyState !== WebSocket.OPEN) return;
                sonioxWs.send(floatTo16BitPCM(e.inputBuffer.getChannelData(0)));
            };
        };

        sonioxWs.onmessage = (message) => {
            if (wsSesion !== sonioxWs) return;   // socket de un intento anterior
            let data;
            try { data = JSON.parse(message.data); } catch (_) { return; }
            if (data.error_code) {
                console.error('Soniox error:', data.error_code, data.error_message);
                // v6 rechazado (modelo no disponible) → reintenta con v5 sin molestar.
                if (sonioxModeloRt !== SONIOX_RT_FALLBACK && /model/i.test(data.error_message || '')) {
                    console.warn('Soniox: ' + sonioxModeloRt + ' no disponible, se usa ' + SONIOX_RT_FALLBACK);
                    sonioxModeloRt = SONIOX_RT_FALLBACK;
                    stopSonioxRecording(true);
                    startSonioxRecording();
                    return;
                }
                if (isRecording) { alert('Error de Soniox: ' + data.error_message); stopSonioxRecording(true); }
                return;
            }

            // Si corregiste a mano mientras grababa, tu versión pasa a ser la base.
            if (vivoAbsorberEdicion()) sonioxSessionFinal = '';

            const tokens = data.tokens || [];
            let interim = '';
            for (const tk of tokens) {
                if (!tk.text) continue;
                // Soniox envía marcas especiales: <end> (fin de frase, por enable_endpoint_detection)
                // y <fin> (fin de finalización manual). No son texto dictado.
                if (tk.text === '<end>' || tk.text === '<fin>') continue;
                if (tk.is_final) sonioxSessionFinal += tk.text;   // token confirmado
                else interim += tk.text;                          // hipótesis provisional
            }
            // Por si la marca llega pegada a otro texto o partida en varios tokens
            sonioxSessionFinal = limpiarMarcasSoniox(sonioxSessionFinal);
            interim = limpiarMarcasSoniox(interim);

            // Comprometido = base (con tus ediciones) + acumulado final corregido; luego el interino.
            sonioxSessionFinal = vivoPintar(sonioxSessionFinal, interim);
        };

        sonioxWs.onerror = (err) => {
            if (wsSesion !== sonioxWs) return;
            console.error('Soniox WebSocket error:', err);
            if (isRecording) {
                alert('Error de conexión con Soniox. Revisa el proxy/clave y tu saldo.');
                stopSonioxRecording(true);
            }
        };

        sonioxWs.onclose = (ev) => {
            console.log('Soniox WebSocket cerrado.', ev.code, ev.reason || '');
            if (wsSesion !== sonioxWs) return;
            if (isRecording) stopSonioxRecording(true);
        };

    } catch (e) {
        console.error('No se pudo iniciar Soniox:', e);
        alert('Error al acceder al micrófono o iniciar Soniox.');
    }
}

function stopSonioxRecording(immediate = false) {
    if (!isRecording) return;
    isRecording = false;
    recordBtn.classList.remove('recording');
    recordText.innerText = 'Iniciar Dictado (F2)';
    statusText.innerText = immediate ? 'Error o cerrado' : 'Finalizando...';
    recordingPulse.classList.add('hidden');

    if (sonioxProcessor) { sonioxProcessor.disconnect(); sonioxProcessor = null; }
    if (sonioxSource) { sonioxSource.disconnect(); sonioxSource = null; }
    if (sonioxAudioContext && sonioxAudioContext.state !== 'closed') {
        sonioxAudioContext.close(); sonioxAudioContext = null;
    }

    if (sonioxWs && sonioxWs.readyState === WebSocket.OPEN) {
        if (!immediate) {
            // Frame vacío = fin de stream; Soniox envía 'finished' y cierra.
            try { sonioxWs.send(new ArrayBuffer(0)); } catch (_) {}
            // Se cierra ESTE socket, no el vigente: si ya empezaste otro dictado, no se toca.
            const wsCerrar = sonioxWs;
            setTimeout(() => { wsCerrar.close(); if (!isRecording) statusText.innerText = 'Listo'; }, 1200);
        } else {
            sonioxWs.close(); statusText.innerText = 'Listo';
        }
    } else {
        statusText.innerText = 'Listo';
    }
}

// =========================================================================
// === MOTOR ELEVENLABS (Scribe v3 Live · Español, tiempo real) ============
// =========================================================================
// Auth en navegador: token de un solo uso (?token=...) emitido por
// elevenlabs-token-worker.js (la API key vive solo en Cloudflare).
// Audio: PCM 16 kHz en base64 dentro de JSON 'input_audio_chunk'.
// Cortes por silencio (commit_strategy=vad): llegan 'partial_transcript' (provisional)
// y 'committed_transcript' (definitivo por segmento).
const ELEVEN_WS_URL = 'wss://api.elevenlabs.io/v1/speech-to-text/realtime';
const ELEVEN_MODEL = 'scribe_v3_live';
const ELEVEN_MODEL_FALLBACK = 'scribe_v2_realtime';
let elevenModelo = ELEVEN_MODEL;
let elevenSinKeyterms = false;   // si el servidor rechaza keyterms, no se vuelven a mandar
let elevenWs = null;
let elevenAudioContext = null;
let elevenProcessor = null;
let elevenStream = null;
let elevenSource = null;
let elevenBaseTranscript = '';
let elevenSessionFinal = '';
let elevenSesionIniciada = false;

async function getElevenLabsToken() {
    const proxyUrl = getProxyUrl('elevenlabs_proxy_url');
    if (!proxyUrl) throw new Error('Configura la URL del proxy ElevenLabs en Configuración (despliega elevenlabs-token-worker.js en Cloudflare).');
    assertProxyUrl('ElevenLabs', proxyUrl);
    const resp = await fetch(proxyUrl, { method: 'POST' });
    if (!resp.ok) throw proxyError('ElevenLabs', resp, proxyUrl);
    const data = await resp.json();
    if (!data.token) throw new Error('El proxy no devolvió token.');
    return data.token;
}

// Keyterms de ElevenLabs: máx. 100 términos y 1.000 caracteres en total.
function buildElevenLabsKeyterms() {
    const out = [];
    let total = 0;
    for (const t of buildSttTerms(100)) {
        if (out.length >= 100 || total + t.length > 1000) break;
        out.push(t);
        total += t.length;
    }
    return out;
}

function elevenUrl(token) {
    const p = new URLSearchParams();
    p.set('model_id', elevenModelo);
    p.set('token', token);
    p.set('language_code', 'es');
    p.set('audio_format', 'pcm_16000');
    p.set('commit_strategy', 'vad');
    if (!elevenSinKeyterms) buildElevenLabsKeyterms().forEach(t => p.append('keyterms', t));
    return ELEVEN_WS_URL + '?' + p.toString();
}

// Une un segmento definitivo al acumulado con un espacio si hace falta.
function elevenUnir(acum, seg) {
    const s = (seg || '').trim();
    if (!s) return acum;
    return acum ? acum + (/\s$/.test(acum) ? '' : ' ') + s : s;
}

async function startElevenLabsRecording() {
    let token;
    try {
        token = await getElevenLabsToken();
    } catch (e) {
        alert(e.message);
        return;
    }

    try {
        if (!elevenStream) {
            elevenStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }

        const SAMPLE_RATE = 16000;
        elevenSesionIniciada = false;
        elevenWs = new WebSocket(elevenUrl(token));
        const wsSesion = elevenWs;

        elevenWs.onopen = () => {
            isRecording = true;
            recordBtn.classList.add('recording');
            recordText.innerText = 'Detener ElevenLabs (F2)';
            statusText.innerText = 'Grabando (ElevenLabs)...';
            recordingPulse.classList.remove('hidden');

            // Lo ya escrito se conserva; ElevenLabs añade a partir de aquí.
            elevenBaseTranscript = transcriptionArea.value || finalTranscript || '';
            elevenSessionFinal = '';
            vivoIniciar(elevenBaseTranscript);

            elevenAudioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SAMPLE_RATE });
            elevenSource = elevenAudioContext.createMediaStreamSource(elevenStream);
            elevenProcessor = elevenAudioContext.createScriptProcessor(4096, 1, 1);
            elevenSource.connect(elevenProcessor);
            elevenProcessor.connect(elevenAudioContext.destination);

            elevenProcessor.onaudioprocess = (e) => {
                if (!isRecording || !elevenWs || elevenWs.readyState !== WebSocket.OPEN) return;
                elevenWs.send(JSON.stringify({
                    message_type: 'input_audio_chunk',
                    audio_base_64: base64EncodeAudio(e.inputBuffer.getChannelData(0)),
                    commit: false,
                    sample_rate: SAMPLE_RATE
                }));
            };
        };

        elevenWs.onmessage = (message) => {
            if (wsSesion !== elevenWs) return;   // socket de un intento anterior
            let data;
            try { data = JSON.parse(message.data); } catch (_) { return; }
            const tipo = data.message_type || '';

            if (tipo === 'session_started') { elevenSesionIniciada = true; return; }

            // Errores: scribeAuthError, scribeQuotaExceededError, scribeInvalidRequestError, etc.
            if (/error/i.test(tipo) || tipo === 'rate_limited') {
                const msg = data.error || data.message || data.detail || tipo;
                console.error('ElevenLabs error:', tipo, msg);
                // Rechazo de la conexión antes de empezar: reintenta sin keyterms, luego con v2.
                if (!elevenSesionIniciada && /invalid|input/i.test(tipo)) {
                    if (!elevenSinKeyterms) {
                        console.warn('ElevenLabs: se reintenta sin keyterms.');
                        elevenSinKeyterms = true;
                        stopElevenLabsRecording(true);
                        setTimeout(startElevenLabsRecording, 500);
                        return;
                    }
                    if (elevenModelo !== ELEVEN_MODEL_FALLBACK) {
                        console.warn('ElevenLabs: ' + elevenModelo + ' rechazado, se usa ' + ELEVEN_MODEL_FALLBACK);
                        elevenModelo = ELEVEN_MODEL_FALLBACK;
                        stopElevenLabsRecording(true);
                        setTimeout(startElevenLabsRecording, 500);
                        return;
                    }
                }
                if (isRecording) { alert('Error de ElevenLabs: ' + msg); stopElevenLabsRecording(true); }
                return;
            }

            if (tipo !== 'partial_transcript' && tipo !== 'committed_transcript') return;

            // Si corregiste a mano mientras grababa, tu versión pasa a ser la base.
            if (vivoAbsorberEdicion()) elevenSessionFinal = '';

            let interim = '';
            if (tipo === 'committed_transcript') elevenSessionFinal = elevenUnir(elevenSessionFinal, data.text);
            else interim = data.text || '';

            elevenSessionFinal = vivoPintar(elevenSessionFinal, interim);
        };

        elevenWs.onerror = (err) => {
            if (wsSesion !== elevenWs) return;
            console.error('ElevenLabs WebSocket error:', err);
            // Conexión rechazada antes de empezar (p. ej. keyterms no aceptados): reintenta sin ellos.
            if (!elevenSesionIniciada && !elevenSinKeyterms) {
                console.warn('ElevenLabs: conexión rechazada, se reintenta sin keyterms.');
                elevenSinKeyterms = true;
                stopElevenLabsRecording(true);
                setTimeout(startElevenLabsRecording, 500);
                return;
            }
            if (isRecording) {
                alert('Error de conexión con ElevenLabs. Revisa el proxy y tu saldo.');
                stopElevenLabsRecording(true);
            }
        };

        elevenWs.onclose = (ev) => {
            console.log('ElevenLabs WebSocket cerrado.', ev.code, ev.reason || '');
            if (wsSesion !== elevenWs) return;
            if (isRecording) {
                if (ev.reason) alert('ElevenLabs cerró la sesión: ' + ev.reason);
                stopElevenLabsRecording(true);
            }
        };

    } catch (e) {
        console.error('No se pudo iniciar ElevenLabs:', e);
        alert('Error al acceder al micrófono o iniciar ElevenLabs.');
    }
}

function stopElevenLabsRecording(immediate = false) {
    if (!isRecording) {
        // Reintento interno antes de abrir la sesión: solo cierra el socket.
        if (immediate && elevenWs) { const w = elevenWs; elevenWs = null; try { w.close(); } catch (_) {} }
        return;
    }
    isRecording = false;
    recordBtn.classList.remove('recording');
    recordText.innerText = 'Iniciar Dictado (F2)';
    statusText.innerText = immediate ? 'Error o cerrado' : 'Finalizando...';
    recordingPulse.classList.add('hidden');

    if (elevenProcessor) { elevenProcessor.disconnect(); elevenProcessor = null; }
    if (elevenSource) { elevenSource.disconnect(); elevenSource = null; }
    if (elevenAudioContext && elevenAudioContext.state !== 'closed') {
        elevenAudioContext.close(); elevenAudioContext = null;
    }

    const w = elevenWs;
    if (w && w.readyState === WebSocket.OPEN) {
        if (!immediate) {
            // Fuerza el corte del último segmento y espera su texto definitivo.
            try {
                w.send(JSON.stringify({ message_type: 'input_audio_chunk', audio_base_64: '', commit: true, sample_rate: 16000 }));
            } catch (_) {}
            setTimeout(() => {
                if (elevenWs === w) elevenWs = null;
                try { w.close(); } catch (_) {}
                statusText.innerText = 'Listo';
            }, 1500);
        } else {
            if (elevenWs === w) elevenWs = null;
            w.close(); statusText.innerText = 'Listo';
        }
    } else {
        statusText.innerText = 'Listo';
    }
}

// =========================================================================
// === MOTOR SPEECHMATICS (Enhanced Medical · Español, tiempo real) ========
// =========================================================================
// Único proveedor con modelo MÉDICO en español en tiempo real (domain: medical).
// Auth en navegador: key temporal (JWT) en la URL (?jwt=...), emitida por
// speechmatics-token-worker.js. Reutiliza floatTo16BitPCM() y buildDeepgramKeyterms().
const SPEECHMATICS_WS_URL = 'wss://eu.rt.speechmatics.com/v2';
let smWs = null;
let smAudioContext = null;
let smProcessor = null;
let smStream = null;
let smSource = null;
let smSeqNo = 0;
let smStarted = false;       // true tras 'RecognitionStarted'
let smPendingAudio = [];     // audio captado antes de que el servidor esté listo
let smBaseTranscript = '';
let smSessionFinal = '';
let smStopTimer = null;
let smPrimerError = '';     // error del 1er intento (se muestra si el reintento también falla)
let smRetryTimer = null;     // reintento programado (se cancela si el usuario vuelve a pulsar F2)

async function getSpeechmaticsToken() {
    const proxyUrl = getProxyUrl('speechmatics_proxy_url');
    if (!proxyUrl) throw new Error('Configura la URL del proxy Speechmatics en Configuración (despliega speechmatics-token-worker.js en Cloudflare).');
    assertProxyUrl('Speechmatics', proxyUrl);
    const resp = await fetch(proxyUrl, { method: 'POST' });
    if (!resp.ok) throw proxyError('Speechmatics', resp, proxyUrl);
    const data = await resp.json();
    if (!data.jwt) throw new Error('El proxy no devolvió jwt.');
    return data.jwt;
}

// Diccionario propio (additional_vocab) a partir de los mismos términos que Deepgram/Soniox.
function buildSpeechmaticsVocab() {
    return buildSttTerms(150).map(t => ({ content: t }));
}

// Oak-1 (oct-2026): modelo médico multilingüe nuevo. Va con language 'multi' y AÚN no acepta
// diccionario propio (additional_vocab). Se elige con la opción "Speechmatics Oak-1" del selector.
function smEsOak() {
    return !!(engineSelect && engineSelect.value === 'speechmatics-oak');
}
function smNombre() { return smEsOak() ? 'Speechmatics Oak-1' : 'Speechmatics Medical'; }

async function startSpeechmaticsRecording(useVocab = true, intentoCuota = 0) {
    if (smRetryTimer) { clearTimeout(smRetryTimer); smRetryTimer = null; }
    if (useVocab && intentoCuota === 0) smPrimerError = '';
    let token;
    try {
        token = await getSpeechmaticsToken();
    } catch (e) {
        alert(e.message);
        return;
    }

    try {
        if (!smStream) {
            smStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }

        const SAMPLE_RATE = 16000;
        const ws = new WebSocket(SPEECHMATICS_WS_URL + '?jwt=' + encodeURIComponent(token));
        smWs = ws;
        ws.binaryType = 'arraybuffer';

        ws.onopen = () => {
            isRecording = true;
            recordBtn.classList.add('recording');
            recordText.innerText = 'Detener Speechmatics (F2)';
            statusText.innerText = 'Conectando (' + smNombre() + ')...';
            recordingPulse.classList.remove('hidden');

            smBaseTranscript = transcriptionArea.value || finalTranscript || '';
            smSessionFinal = '';
            vivoIniciar(smBaseTranscript);
            smSeqNo = 0;
            smStarted = false;
            smPendingAudio = [];

            const transcriptionConfig = {
                language: 'es',
                domain: 'medical',            // modelo médico
                operating_point: 'enhanced',  // el modelo médico es la variante Enhanced
                enable_partials: true,
                max_delay: 3                  // 0.7–4 s: más alto = final más preciso
            };
            if (useVocab && !smEsOak()) transcriptionConfig.additional_vocab = buildSpeechmaticsVocab();
            if (smEsOak()) {
                // Oak-1: sin domain ni diccionario. Según la doc, los modelos multilingües nuevos
                // (Melia/Oak) en tiempo real aceptan partials pero NO max_delay/max_delay_mode:
                // mandar max_delay hacía fallar el 1er intento y quedaba la config mínima, sin
                // partials (el texto aparecía solo en bloques finales → más lento).
                // En el reintento (useVocab=false) va la configuración mínima.
                for (const k of Object.keys(transcriptionConfig)) delete transcriptionConfig[k];
                transcriptionConfig.model = 'oak-1';
                transcriptionConfig.language = 'multi';
                if (useVocab) transcriptionConfig.enable_partials = true;
            }

            ws.send(JSON.stringify({
                message: 'StartRecognition',
                audio_format: { type: 'raw', encoding: 'pcm_s16le', sample_rate: SAMPLE_RATE },
                transcription_config: transcriptionConfig
            }));

            smAudioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SAMPLE_RATE });
            smSource = smAudioContext.createMediaStreamSource(smStream);
            smProcessor = smAudioContext.createScriptProcessor(4096, 1, 1);
            smSource.connect(smProcessor);
            smProcessor.connect(smAudioContext.destination);

            smProcessor.onaudioprocess = (e) => {
                if (!isRecording || smWs !== ws || ws.readyState !== WebSocket.OPEN) return;
                const pcm = floatTo16BitPCM(e.inputBuffer.getChannelData(0));
                if (!smStarted) { smPendingAudio.push(pcm); return; } // se envía al confirmar el inicio
                ws.send(pcm);
                smSeqNo++;
            };
        };

        ws.onmessage = (message) => {
            let data;
            try { data = JSON.parse(message.data); } catch (_) { return; }

            switch (data.message) {
                case 'RecognitionStarted':
                    smStarted = true;
                    statusText.innerText = 'Grabando (' + smNombre() + ')...';
                    smPendingAudio.forEach(buf => { ws.send(buf); smSeqNo++; });
                    smPendingAudio = [];
                    return;

                case 'AddPartialTranscript':
                case 'AddTranscript': {
                    // Si corregiste a mano mientras grababa, tu versión pasa a ser la base.
                    if (vivoAbsorberEdicion()) smSessionFinal = '';
                    const text = (data.metadata && data.metadata.transcript) || '';
                    if (data.message === 'AddTranscript') smSessionFinal += text;

                    const interim = data.message === 'AddPartialTranscript' ? text.trim() : '';
                    smSessionFinal = vivoPintar(smSessionFinal, interim);
                    return;
                }

                case 'EndOfTranscript':
                    if (smStopTimer) { clearTimeout(smStopTimer); smStopTimer = null; }
                    try { ws.close(); } catch (_) {}
                    statusText.innerText = 'Listo';
                    return;

                case 'Warning':
                    console.warn('Speechmatics warning:', data.type, data.reason);
                    return;

                case 'Error': {
                    console.error('Speechmatics error:', data.type, data.reason);
                    const motivo = (data.type || 'error') + (data.reason ? ': ' + data.reason : '');
                    const esCuota = data.type === 'quota_exceeded' || /quota/i.test(data.reason || '');
                    // Si el diccionario propio (o partials/max_delay en Oak-1) no fuera compatible,
                    // reintenta UNA vez con configuración mínima, antes de empezar a transcribir.
                    // Nunca ante un error de cuota: reintentar abre otra sesión y empeora el límite
                    // de sesiones simultáneas (antes este reintento tapaba el error real).
                    if (useVocab && !smStarted && smWs === ws && !esCuota) {
                        smPrimerError = motivo;
                        console.warn('Speechmatics: reintento con configuración mínima tras →', motivo);
                        ws.onclose = null;
                        ws.onerror = null;
                        stopSpeechmaticsRecording(true);
                        statusText.innerText = 'Reintentando (' + smNombre() + ')...';
                        // Espera a que el servidor libere la sesión anterior antes de abrir otra.
                        smRetryTimer = setTimeout(() => { smRetryTimer = null; startSpeechmaticsRecording(false); }, 1500);
                        return;
                    }
                    // Cuota de sesiones simultáneas (cuenta gratuita: 2). Speechmatics tarda unos
                    // segundos en dar por cerrada una sesión anterior (dictado recién terminado o un
                    // intento fallido): esperar y reintentar con la MISMA config, hasta 3 veces.
                    if (esCuota && !smStarted && smWs === ws && intentoCuota < 3) {
                        const espera = 2000 * (intentoCuota + 1); // 2 s, 4 s, 6 s
                        console.warn('Speechmatics: cuota de sesiones, reintento ' + (intentoCuota + 1) + '/3 en ' + espera / 1000 + ' s.');
                        ws.onclose = null;
                        ws.onerror = null;
                        stopSpeechmaticsRecording(true);
                        statusText.innerText = 'Speechmatics ocupado, reintentando en ' + espera / 1000 + ' s...';
                        smRetryTimer = setTimeout(() => { smRetryTimer = null; startSpeechmaticsRecording(useVocab, intentoCuota + 1); }, espera);
                        return;
                    }
                    if (isRecording && smWs === ws) {
                        let msg = 'Error de ' + smNombre() + ': ' + (data.reason || data.type);
                        if (smPrimerError) msg += '\n(1er intento: ' + smPrimerError + ')';
                        if (esCuota) {
                            msg += '\n\nSpeechmatics todavía cuenta como abiertas sesiones anteriores (la cuenta '
                                + 'gratuita permite 2 a la vez). Espera unos segundos y vuelve a intentar, y cierra '
                                + 'otras pestañas que estén dictando.';
                        }
                        alert(msg);
                        stopSpeechmaticsRecording(true);
                    }
                    return;
                }
            }
        };

        ws.onerror = (err) => {
            console.error('Speechmatics WebSocket error:', err);
            if (isRecording && smWs === ws) {
                alert('Error de conexión con Speechmatics. Revisa el proxy y tu saldo.');
                stopSpeechmaticsRecording(true);
            }
        };

        ws.onclose = (ev) => {
            console.log('Speechmatics WebSocket cerrado.', ev.code, ev.reason || '');
            if (isRecording && smWs === ws) stopSpeechmaticsRecording(true);
        };

    } catch (e) {
        console.error('No se pudo iniciar Speechmatics:', e);
        alert('Error al acceder al micrófono o iniciar Speechmatics.');
    }
}

function stopSpeechmaticsRecording(immediate = false) {
    if (!isRecording) return;
    isRecording = false;
    recordBtn.classList.remove('recording');
    recordText.innerText = 'Iniciar Dictado (F2)';
    statusText.innerText = immediate ? 'Error o cerrado' : 'Finalizando...';
    recordingPulse.classList.add('hidden');

    if (smProcessor) { smProcessor.disconnect(); smProcessor = null; }
    if (smSource) { smSource.disconnect(); smSource = null; }
    if (smAudioContext && smAudioContext.state !== 'closed') {
        smAudioContext.close(); smAudioContext = null;
    }

    const ws = smWs;
    if (ws && ws.readyState === WebSocket.OPEN) {
        if (!immediate && smStarted) {
            // EndOfStream: Speechmatics entrega lo pendiente y responde 'EndOfTranscript'.
            try { ws.send(JSON.stringify({ message: 'EndOfStream', last_seq_no: smSeqNo })); } catch (_) {}
            if (smStopTimer) clearTimeout(smStopTimer);
            smStopTimer = setTimeout(() => { try { ws.close(); } catch (_) {} statusText.innerText = 'Listo'; }, 5000);
        } else {
            ws.close(); statusText.innerText = 'Listo';
        }
    } else {
        statusText.innerText = 'Listo';
    }
}

// =========================================================================
// === MOTOR ASSEMBLYAI (Universal-3.6 Pro Realtime · Modo médico) =========
// =========================================================================
// Modelo general + domain "medical-v1" (modo médico en EN/ES/DE/FR, +US$0,15/h).
// Auth en navegador: token temporal de un solo uso en la URL (?token=...), emitido por
// assemblyai-token-worker.js. Envía PCM 16 kHz en binario (cada trozo de 50–1000 ms).
// Mensajes: 'Begin' → 'Turn' (transcript del turno en curso; end_of_turn = turno cerrado)
// → 'Termination'. Para cerrar se manda {type:'Terminate'}.
const AAI_WS_URL = 'wss://streaming.assemblyai.com/v3/ws';
const AAI_MODEL = 'universal-3-6-pro';
const AAI_PROMPT = 'Dictado médico en español de Chile de un radiólogo maxilofacial (informe de panorámica, CBCT, '
    + 'periapicales, ATM). Transcribe literalmente, con terminología odontológica y radiológica. '
    + 'Los números de pieza dental van en notación FDI con punto: 1.6, 3.8, 5.5.';
let aaiWs = null;
let aaiAudioContext = null;
let aaiProcessor = null;
let aaiStream = null;
let aaiSource = null;
let aaiStarted = false;
let aaiPendingAudio = [];
let aaiSessionFinal = '';
let aaiPendiente = null;          // turno cerrado aún sin formato: { order, text }
let aaiComprometidos = new Set(); // turn_order ya agregados al texto
let aaiStopTimer = null;

async function getAssemblyAIToken() {
    const proxyUrl = getProxyUrl('assemblyai_proxy_url');
    if (!proxyUrl) throw new Error('Configura la URL del proxy AssemblyAI en Configuración (despliega assemblyai-token-worker.js en Cloudflare).');
    assertProxyUrl('AssemblyAI', proxyUrl);
    const resp = await fetch(proxyUrl, { method: 'POST' });
    if (!resp.ok) throw proxyError('AssemblyAI', resp, proxyUrl);
    const data = await resp.json();
    if (!data.token) throw new Error('El proxy no devolvió token.');
    return data.token;
}

// nivel 0 = completo (modo médico + términos + prompt); 1 = sin prompt (beta); 2 = solo modo médico.
function buildAssemblyAIUrl(token, nivel) {
    const p = new URLSearchParams();
    p.set('speech_model', AAI_MODEL);
    p.set('sample_rate', '16000');
    p.set('encoding', 'pcm_s16le');
    p.set('domain', 'medical-v1');
    if (nivel <= 1) {
        // Máx. 100 términos de hasta 50 caracteres.
        const terms = buildSttTerms(100).filter(t => t.length <= 50);
        p.set('keyterms_prompt', JSON.stringify(terms));
    }
    if (nivel === 0) p.set('prompt', AAI_PROMPT);
    p.set('token', token);
    return AAI_WS_URL + '?' + p.toString();
}

function _aaiComprometer(order, text) {
    if (aaiComprometidos.has(order)) return;
    aaiComprometidos.add(order);
    const t = String(text || '').trim();
    if (!t) return;
    aaiSessionFinal += (aaiSessionFinal && !/\s$/.test(aaiSessionFinal) ? ' ' : '') + t;
}

async function startAssemblyAIRecording(nivel = 0) {
    let token;
    try {
        token = await getAssemblyAIToken();
    } catch (e) {
        alert(e.message);
        return;
    }

    try {
        if (!aaiStream) {
            aaiStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }

        const SAMPLE_RATE = 16000;
        const ws = new WebSocket(buildAssemblyAIUrl(token, nivel));
        aaiWs = ws;
        ws.binaryType = 'arraybuffer';
        let abierto = false;

        ws.onopen = () => {
            abierto = true;
            isRecording = true;
            recordBtn.classList.add('recording');
            recordText.innerText = 'Detener AssemblyAI (F2)';
            statusText.innerText = 'Conectando (AssemblyAI Medical)...';
            recordingPulse.classList.remove('hidden');

            // En un reintento se conserva lo ya pintado (la base sigue siendo el cuadro actual).
            const base = transcriptionArea.value || finalTranscript || '';
            vivoIniciar(base);
            aaiSessionFinal = '';
            aaiPendiente = null;
            aaiComprometidos = new Set();
            aaiStarted = false;
            aaiPendingAudio = [];

            aaiAudioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SAMPLE_RATE });
            aaiSource = aaiAudioContext.createMediaStreamSource(aaiStream);
            aaiProcessor = aaiAudioContext.createScriptProcessor(4096, 1, 1); // 256 ms por trozo
            aaiSource.connect(aaiProcessor);
            aaiProcessor.connect(aaiAudioContext.destination);

            aaiProcessor.onaudioprocess = (e) => {
                if (!isRecording || aaiWs !== ws || ws.readyState !== WebSocket.OPEN) return;
                const pcm = floatTo16BitPCM(e.inputBuffer.getChannelData(0));
                if (!aaiStarted) { aaiPendingAudio.push(pcm); return; } // se envía al recibir 'Begin'
                ws.send(pcm);
            };
        };

        ws.onmessage = (message) => {
            let data;
            try { data = JSON.parse(message.data); } catch (_) { return; }

            if (data.type === 'Begin') {
                aaiStarted = true;
                statusText.innerText = 'Grabando (AssemblyAI Medical)...';
                aaiPendingAudio.forEach(buf => { try { ws.send(buf); } catch (_) {} });
                aaiPendingAudio = [];
                return;
            }

            if (data.type === 'Turn') {
                // Si corregiste a mano mientras grababa, tu versión pasa a ser la base.
                if (vivoAbsorberEdicion()) { aaiSessionFinal = ''; aaiPendiente = null; }
                // Empezó otro turno y el anterior quedó cerrado sin versión formateada: se agrega tal cual.
                if (aaiPendiente && aaiPendiente.order !== data.turn_order) {
                    _aaiComprometer(aaiPendiente.order, aaiPendiente.text);
                    aaiPendiente = null;
                }
                const t = String(data.transcript || '').trim();
                let interim = '';
                if (data.end_of_turn && data.turn_is_formatted) {
                    if (aaiPendiente && aaiPendiente.order === data.turn_order) aaiPendiente = null;
                    _aaiComprometer(data.turn_order, t);
                } else if (data.end_of_turn) {
                    aaiPendiente = { order: data.turn_order, text: t }; // puede llegar su versión formateada
                    interim = t;
                } else if (!aaiComprometidos.has(data.turn_order)) {
                    interim = t;
                }
                aaiSessionFinal = vivoPintar(aaiSessionFinal, interim);
                return;
            }

            if (data.type === 'Termination') {
                if (vivoAbsorberEdicion()) aaiSessionFinal = '';
                if (aaiPendiente) { _aaiComprometer(aaiPendiente.order, aaiPendiente.text); aaiPendiente = null; }
                aaiSessionFinal = vivoPintar(aaiSessionFinal, '');
                if (aaiStopTimer) { clearTimeout(aaiStopTimer); aaiStopTimer = null; }
                try { ws.close(); } catch (_) {}
                statusText.innerText = 'Listo';
                return;
            }

            if (data.error) {
                console.error('AssemblyAI error:', data.error);
            }
        };

        ws.onerror = (err) => {
            console.error('AssemblyAI WebSocket error:', err);
        };

        ws.onclose = (ev) => {
            console.log('AssemblyAI WebSocket cerrado.', ev.code, ev.reason || '');
            if (aaiWs !== ws) return;
            // Rechazó la configuración antes de empezar: reintenta con menos opciones
            // (el prompt está en beta; los términos podrían no aceptarse con el modo médico).
            if (!aaiStarted && ev.code !== 1000 && nivel < 2 && (isRecording || !abierto)) {
                console.warn('AssemblyAI: reintento con configuración más simple (nivel ' + (nivel + 1) + '). Motivo:', ev.code, ev.reason);
                stopAssemblyAIRecording(true);
                startAssemblyAIRecording(nivel + 1);
                return;
            }
            if (!abierto && !aaiStarted) {
                alert('No se pudo conectar con AssemblyAI (' + ev.code + (ev.reason ? ': ' + ev.reason : '') + '). Revisa el proxy, la API key y tu saldo.');
                return;
            }
            if (isRecording) {
                if (ev.code !== 1000) alert('AssemblyAI cerró la conexión (' + ev.code + (ev.reason ? ': ' + ev.reason : '') + '). Revisa el proxy y tu saldo.');
                if (aaiPendiente) { _aaiComprometer(aaiPendiente.order, aaiPendiente.text); aaiPendiente = null; aaiSessionFinal = vivoPintar(aaiSessionFinal, ''); }
                stopAssemblyAIRecording(true);
            }
        };

    } catch (e) {
        console.error('No se pudo iniciar AssemblyAI:', e);
        alert('Error al acceder al micrófono o iniciar AssemblyAI.');
    }
}

function stopAssemblyAIRecording(immediate = false) {
    if (!isRecording) return;
    isRecording = false;
    recordBtn.classList.remove('recording');
    recordText.innerText = 'Iniciar Dictado (F2)';
    statusText.innerText = immediate ? 'Error o cerrado' : 'Finalizando...';
    recordingPulse.classList.add('hidden');

    if (aaiProcessor) { aaiProcessor.disconnect(); aaiProcessor = null; }
    if (aaiSource) { aaiSource.disconnect(); aaiSource = null; }
    if (aaiAudioContext && aaiAudioContext.state !== 'closed') {
        aaiAudioContext.close(); aaiAudioContext = null;
    }

    const ws = aaiWs;
    if (ws && ws.readyState === WebSocket.OPEN) {
        if (!immediate && aaiStarted) {
            // Terminate: AssemblyAI entrega el último turno y responde 'Termination'.
            // (La sesión se cobra mientras esté abierta, por eso se cierra apenas termina.)
            try { ws.send(JSON.stringify({ type: 'Terminate' })); } catch (_) {}
            if (aaiStopTimer) clearTimeout(aaiStopTimer);
            aaiStopTimer = setTimeout(() => { try { ws.close(); } catch (_) {} statusText.innerText = 'Listo'; }, 5000);
        } else {
            try { ws.close(); } catch (_) {}
            statusText.innerText = 'Listo';
        }
    } else {
        statusText.innerText = 'Listo';
    }
}

// =========================================================================
// === MOTOR GEMINI 3.5 TRANSCRIBE LIVE (Live API · español latino) ========
// =========================================================================
// Usa la misma API key de Gemini del formateador (Configuración). Live API por WebSocket:
// 1) setup (modelo + idioma es-419 + vocabulario propio) → 'setupComplete';
// 2) audio PCM 16 kHz en base64 (realtimeInput.audio);
// 3) llegan 'interimInputTranscription' (provisional) e 'inputTranscription' (final).
// Cada sesión dura máx. 10 min: a los 9 min se abre otra sesión sin cortar el dictado.
const GEMINI_LIVE_URL = 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';
const GEMINI_LIVE_MODEL = 'models/gemini-3.5-transcribe-live';
const GEMINI_LIVE_ROTAR_MS = 9 * 60 * 1000;
let gemWs = null;
let gemAudioContext = null;
let gemProcessor = null;
let gemStream = null;
let gemSource = null;
let gemReady = false;
let gemPendingAudio = [];
let gemSessionFinal = '';
let gemInterim = '';
let gemRotarTimer = null;
let gemConVocab = true;

function _pcmToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let bin = '';
    const CH = 0x8000;
    for (let i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    return btoa(bin);
}

// Une un fragmento final al acumulado. Los finales suelen ser frases completas (empiezan con
// mayúscula o espacio); si llegara un trozo que continúa una palabra, se pega sin espacio.
function _gemUnir(acum, frag) {
    if (!frag) return acum;
    if (!acum || /\s$/.test(acum) || /^\s/.test(frag)) return acum + frag;
    if (/[.,;:!?)]$/.test(acum) || /^[A-ZÁÉÍÓÚÑ0-9¿¡(]/.test(frag)) return acum + ' ' + frag;
    return acum + frag;
}

function _gemSetup() {
    const cfg = { languageCodes: ['es-419'], mode: 'VERBATIM' };
    if (gemConVocab) cfg.customVocabulary = buildSttTerms(100); // óptimo ≤100 según Google
    return {
        setup: {
            model: GEMINI_LIVE_MODEL,
            generationConfig: { responseModalities: ['TEXT'] },
            inputAudioTranscription: cfg
        }
    };
}

// Abre una sesión Live. 'rotacion' = reemplaza a una sesión que está por vencer (no reinicia el texto).
function _gemAbrirSesion(apiKey, rotacion) {
    const ws = new WebSocket(GEMINI_LIVE_URL + '?key=' + encodeURIComponent(apiKey));
    const anterior = gemWs;
    gemWs = ws;
    gemReady = false;
    let listo = false;

    ws.onopen = () => {
        try { ws.send(JSON.stringify(_gemSetup())); } catch (_) {}
    };

    ws.onmessage = async (event) => {
        let raw = event.data;
        if (raw instanceof Blob) raw = await raw.text();
        else if (raw instanceof ArrayBuffer) raw = new TextDecoder().decode(raw);
        let data;
        try { data = JSON.parse(raw); } catch (_) { return; }

        if (data.setupComplete) {
            listo = true;
            if (gemWs === ws) {
                gemReady = true;
                statusText.innerText = 'Grabando (Gemini Transcribe Live)...';
                gemPendingAudio.forEach(b64 => { try { ws.send(JSON.stringify({ realtimeInput: { audio: { data: b64, mimeType: 'audio/pcm;rate=16000' } } })); } catch (_) {} });
                gemPendingAudio = [];
                // Sesión anterior (rotación): que entregue lo pendiente y se cierre.
                if (anterior && anterior.readyState === WebSocket.OPEN) {
                    try { anterior.send(JSON.stringify({ realtimeInput: { audioStreamEnd: true } })); } catch (_) {}
                    setTimeout(() => { try { anterior.close(); } catch (_) {} }, 4000);
                }
                if (gemRotarTimer) clearTimeout(gemRotarTimer);
                gemRotarTimer = setTimeout(() => { if (isRecording && gemWs === ws) _gemAbrirSesion(apiKey, true); }, GEMINI_LIVE_ROTAR_MS);
            }
            return;
        }

        if (data.goAway) {
            // El servidor avisa que cerrará la sesión pronto: se abre otra de inmediato.
            if (isRecording && gemWs === ws) _gemAbrirSesion(apiKey, true);
            return;
        }

        const sc = data.serverContent;
        if (!sc) return;
        if (vivoAbsorberEdicion()) { gemSessionFinal = ''; gemInterim = ''; }
        if (sc.inputTranscription && typeof sc.inputTranscription.text === 'string') {
            gemSessionFinal = _gemUnir(gemSessionFinal, sc.inputTranscription.text);
            gemInterim = '';
        }
        if (sc.interimInputTranscription && typeof sc.interimInputTranscription.text === 'string' && gemWs === ws) {
            gemInterim = sc.interimInputTranscription.text;
        }
        gemSessionFinal = vivoPintar(gemSessionFinal, gemInterim);
    };

    ws.onerror = (err) => {
        console.error('Gemini Live WebSocket error:', err);
    };

    ws.onclose = (ev) => {
        console.log('Gemini Live WebSocket cerrado.', ev.code, ev.reason || '');
        if (gemWs !== ws) return; // era una sesión anterior (rotación)
        if (!listo && isRecording) {
            // Rechazó el setup: reintento único sin vocabulario propio.
            if (gemConVocab && !rotacion) {
                console.warn('Gemini Live: reintento sin customVocabulary. Motivo:', ev.code, ev.reason);
                gemConVocab = false;
                _gemAbrirSesion(apiKey, false);
                return;
            }
            alert('Gemini Live rechazó la conexión (' + ev.code + (ev.reason ? ': ' + ev.reason : '') + '). Revisa tu API key de Gemini y que el modelo esté disponible para tu cuenta.');
            stopGeminiLiveRecording(true);
            return;
        }
        if (isRecording) {
            // La sesión se cortó a mitad del dictado (red o límite): se abre otra y se sigue.
            console.warn('Gemini Live: sesión cerrada durante el dictado, reabriendo.');
            if (gemInterim) { gemSessionFinal = _gemUnir(gemSessionFinal, gemInterim); gemInterim = ''; gemSessionFinal = vivoPintar(gemSessionFinal, ''); }
            _gemAbrirSesion(apiKey, true);
        }
    };
}

async function startGeminiLiveRecording() {
    const apiKey = (localStorage.getItem('gemini_api_key') || '').trim();
    if (!apiKey) { alert('Configura tu API Key de Gemini en Configuración.'); return; }

    try {
        if (!gemStream) {
            gemStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        const SAMPLE_RATE = 16000;

        isRecording = true;
        recordBtn.classList.add('recording');
        recordText.innerText = 'Detener Gemini (F2)';
        statusText.innerText = 'Conectando (Gemini Transcribe Live)...';
        recordingPulse.classList.remove('hidden');

        vivoIniciar(transcriptionArea.value || finalTranscript || '');
        gemSessionFinal = '';
        gemInterim = '';
        gemPendingAudio = [];
        gemConVocab = true;

        gemAudioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SAMPLE_RATE });
        gemSource = gemAudioContext.createMediaStreamSource(gemStream);
        gemProcessor = gemAudioContext.createScriptProcessor(2048, 1, 1); // 128 ms por trozo (~100 ms recomendado)
        gemSource.connect(gemProcessor);
        gemProcessor.connect(gemAudioContext.destination);
        gemProcessor.onaudioprocess = (e) => {
            if (!isRecording) return;
            const b64 = _pcmToBase64(floatTo16BitPCM(e.inputBuffer.getChannelData(0)));
            const ws = gemWs;
            if (!ws || !gemReady || ws.readyState !== WebSocket.OPEN) {
                gemPendingAudio.push(b64);
                if (gemPendingAudio.length > 400) gemPendingAudio.shift(); // máx. ~50 s en espera
                return;
            }
            try { ws.send(JSON.stringify({ realtimeInput: { audio: { data: b64, mimeType: 'audio/pcm;rate=16000' } } })); } catch (_) {}
        };

        _gemAbrirSesion(apiKey, false);
    } catch (e) {
        console.error('No se pudo iniciar Gemini Live:', e);
        alert('Error al acceder al micrófono o iniciar Gemini Live.');
        stopGeminiLiveRecording(true);
    }
}

function stopGeminiLiveRecording(immediate = false) {
    if (!isRecording) return;
    isRecording = false;
    recordBtn.classList.remove('recording');
    recordText.innerText = 'Iniciar Dictado (F2)';
    statusText.innerText = immediate ? 'Error o cerrado' : 'Finalizando...';
    recordingPulse.classList.add('hidden');
    if (gemRotarTimer) { clearTimeout(gemRotarTimer); gemRotarTimer = null; }

    if (gemProcessor) { gemProcessor.disconnect(); gemProcessor = null; }
    if (gemSource) { gemSource.disconnect(); gemSource = null; }
    if (gemAudioContext && gemAudioContext.state !== 'closed') {
        gemAudioContext.close(); gemAudioContext = null;
    }
    gemPendingAudio = [];

    const ws = gemWs;
    if (ws && ws.readyState === WebSocket.OPEN && !immediate && gemReady) {
        // Fin del audio: Gemini entrega la transcripción final pendiente; luego se cierra.
        try { ws.send(JSON.stringify({ realtimeInput: { audioStreamEnd: true } })); } catch (_) {}
        setTimeout(() => {
            if (vivoAbsorberEdicion()) { gemSessionFinal = ''; gemInterim = ''; }
            if (gemInterim) { gemSessionFinal = _gemUnir(gemSessionFinal, gemInterim); gemInterim = ''; gemSessionFinal = vivoPintar(gemSessionFinal, ''); }
            try { ws.close(); } catch (_) {}
            statusText.innerText = 'Listo';
        }, 2500);
    } else {
        if (ws) { try { ws.close(); } catch (_) {} }
        statusText.innerText = 'Listo';
    }
}

// === SUBIR AUDIO PARA TRANSCRIBIR (Soniox async vía Worker proxy) =========
// Botón dedicado: sube un archivo de audio; el Worker lo transcribe con la API
// asíncrona de Soniox (server-side, sin exponer la key) y AGREGA el texto al
// informe actual, igual que el dictado en vivo.
const uploadAudioBtn = document.getElementById('upload-audio-btn');
const audioFileInput = document.getElementById('audio-file-input');

if (uploadAudioBtn && audioFileInput) {
    uploadAudioBtn.addEventListener('click', () => {
        if (isRecording) { alert('Detén el dictado antes de subir un audio.'); return; }
        audioFileInput.click();
    });
    audioFileInput.addEventListener('change', async () => {
        const file = audioFileInput.files && audioFileInput.files[0];
        if (file) await transcribeUploadedAudio(file);
        audioFileInput.value = ''; // permite volver a subir el mismo archivo
    });
}

async function transcribeUploadedAudio(file) {
    const proxyUrl = getProxyUrl('soniox_proxy_url');
    if (!proxyUrl) {
        alert('Configura la URL del proxy Soniox en Configuración para transcribir archivos.');
        return;
    }
    if (file.size > 100 * 1024 * 1024) {
        alert('El archivo supera 100 MB. Usa un audio más corto o comprimido.');
        return;
    }

    const prevRecordText = recordText ? recordText.innerText : '';
    if (uploadAudioBtn) uploadAudioBtn.disabled = true;
    if (recordBtn) recordBtn.disabled = true;
    if (statusText) statusText.innerText = 'Transcribiendo archivo (Soniox)...';
    if (recordText) recordText.innerText = 'Transcribiendo archivo...';

    try {
        // v6 primero; si el servidor no lo acepta, se repite con v5.
        let data = null;
        for (const modelo of [SONIOX_ASYNC_MODEL, SONIOX_ASYNC_FALLBACK]) {
            const form = new FormData();
            form.append('file', file, file.name || 'audio');
            form.append('model', modelo);
            form.append('language_hints', JSON.stringify(['es']));
            form.append('context', JSON.stringify(buildSonioxContext()));

            const resp = await fetch(proxyUrl, { method: 'POST', body: form });
            if (resp.ok) { data = await resp.json(); break; }
            let msg = 'El proxy respondió ' + resp.status;
            try { const e = await resp.json(); if (e && e.error) msg = e.error + (e.detail ? ' — ' + e.detail : ''); } catch (_) {}
            if (modelo !== SONIOX_ASYNC_FALLBACK && /model/i.test(msg)) {
                console.warn('Soniox: ' + modelo + ' no disponible para archivos, se usa ' + SONIOX_ASYNC_FALLBACK);
                continue;
            }
            throw new Error(msg);
        }

        let text = (data.text || '').trim();
        if (!text) { alert('No se obtuvo texto de la transcripción del archivo.'); return; }

        text = applyCorrections(text);

        const base = transcriptionArea.value || finalTranscript || '';
        const sep = (base.length > 0 && !base.endsWith(' ') && !base.endsWith('\n')) ? ' ' : '';
        if (base.length === 0 || base.endsWith('\n') || base.endsWith('. ')) {
            text = text.charAt(0).toUpperCase() + text.slice(1);
        }
        finalTranscript = base + (text ? sep + text : '');
        transcriptionArea.value = finalTranscript;
        lastDictatedText = finalTranscript;
        lastSystemText = finalTranscript;
        localStorage.setItem(AUTOSAVE_KEY, finalTranscript);
        transcriptionArea.scrollTop = transcriptionArea.scrollHeight;
    } catch (err) {
        console.error('Error transcribiendo archivo:', err);
        alert('Error al transcribir el archivo: ' + err.message);
    } finally {
        if (uploadAudioBtn) uploadAudioBtn.disabled = false;
        if (recordBtn) recordBtn.disabled = false;
        if (statusText) statusText.innerText = 'Listo';
        if (recordText) recordText.innerText = prevRecordText || 'Iniciar Dictado (F2)';
    }
}

recordBtn.addEventListener('click', toggleRecording);

if (pauseBtn) {
    pauseBtn.addEventListener('click', togglePauseRealtime);
}

function togglePauseRealtime() {
    if (!isRecording || engineSelect.value !== 'realtime-whisper') return;
    
    isRealtimePaused = !isRealtimePaused;
    
    if (isRealtimePaused) {
        pauseBtn.innerHTML = '<span class="icon"><i data-lucide="play"></i></span>';
        pauseBtn.style.backgroundColor = 'rgba(245, 158, 11, 0.2)';
        pauseBtn.style.borderColor = '#f59e0b';
        statusText.innerText = 'Pausado (No consume tokens)...';
        recordingPulse.classList.add('hidden');
    } else {
        pauseBtn.innerHTML = '<span class="icon"><i data-lucide="pause"></i></span>';
        pauseBtn.style.backgroundColor = '';
        pauseBtn.style.borderColor = '';
        statusText.innerText = 'Grabando (Tiempo Real)...';
        recordingPulse.classList.remove('hidden');
    }
    lucide.createIcons();
}

copyBtn.addEventListener('click', () => {
    triggerCorrectionCheck(); // Comprobar aprendizaje de forma consolidada antes de copiar
    transcriptionArea.select();
    document.execCommand('copy');
    
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i data-lucide="check"></i> Copiado!';
    lucide.createIcons();
    setTimeout(() => {
        copyBtn.innerHTML = originalText;
    }, 2000);
});

downloadBtn.addEventListener('click', () => {
    const text = transcriptionArea.value;
    if (!text.trim()) {
        alert("No hay texto para descargar.");
        return;
    }

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    
    const now = new Date();
    const dateStr = `${now.getFullYear()}${(now.getMonth()+1).toString().padStart(2,'0')}${now.getDate().toString().padStart(2,'0')}_${now.getHours().toString().padStart(2,'0')}${now.getMinutes().toString().padStart(2,'0')}`;
    a.download = `informe_dictado_${dateStr}.txt`;
    
    document.body.appendChild(a);
    a.click();
    
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Guardar texto al escribir manualmente y disparar aprendizaje con debounce
transcriptionArea.addEventListener('input', () => {
    finalTranscript = transcriptionArea.value;
    localStorage.setItem(AUTOSAVE_KEY, transcriptionArea.value);

    if (learnDebounceTimer) {
        clearTimeout(learnDebounceTimer);
    }
    
    learnDebounceTimer = setTimeout(() => {
        triggerCorrectionCheck();
    }, 4000);
});

// Comprobar aprendizaje de forma inmediata al perder el foco
transcriptionArea.addEventListener('blur', () => {
    triggerCorrectionCheck();
});

clearBtn.addEventListener('click', () => {
    if (confirm("¿Estás seguro de que deseas borrar todo el texto? Esta acción no se puede deshacer.")) {
        transcriptionArea.value = '';
        finalTranscript = '';
        lastSystemText = '';
        localStorage.removeItem(AUTOSAVE_KEY);
        ocultarPanelCambios();
    }
});

// === Limpieza automática tras guardar en Word o enviar por Gmail ===
// El informe final queda en el historial (reemplaza la versión formateada del mismo
// paciente si es reciente) y se ofrece "Deshacer" por unos segundos, por si después
// de guardar el Word también quieres enviarlo por Gmail.
function limpiarTrasExportar(origen) {
    const texto = transcriptionArea.value;
    if (!texto.trim() || isRecording) return;

    try {
        const primera = (texto.split('\n').find(l => l.trim()) || '').trim();
        const ultimo = dictationHistory[0];
        const reciente = ultimo && (Date.now() - Number(ultimo.id)) < 3 * 60 * 60 * 1000;
        if (reciente && ultimo.patientName === primera) {
            if (ultimo.text !== texto) {
                ultimo.text = texto;
                localStorage.setItem('dictationHistory', JSON.stringify(dictationHistory));
            }
        } else {
            saveToHistory(texto);
        }
    } catch (e) { console.warn('Historial:', e); }

    transcriptionArea.value = '';
    finalTranscript = '';
    lastSystemText = '';
    lastDictatedText = '';
    localStorage.removeItem(AUTOSAVE_KEY);
    if (typeof ocultarPanelCambios === 'function') ocultarPanelCambios();

    let box = document.getElementById('gtx-toasts');
    if (!box) { box = document.createElement('div'); box.id = 'gtx-toasts'; document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'gtx-toast ok';
    t.style.cssText = 'display:flex;align-items:center;gap:12px';
    t.innerHTML = `<span>${origen}: cuadro de texto limpio.</span>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Deshacer';
    btn.style.cssText = 'margin-left:auto;padding:4px 10px;border-radius:6px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:inherit;font:inherit;cursor:pointer';
    const cerrar = () => { t.classList.add('out'); setTimeout(() => t.remove(), 300); };
    btn.addEventListener('click', () => {
        if (transcriptionArea.value.trim()) {
            if (!confirm('El cuadro ya tiene texto nuevo. ¿Reemplazarlo por el informe anterior?')) return;
        }
        transcriptionArea.value = texto;
        finalTranscript = texto;
        lastSystemText = texto;
        localStorage.setItem(AUTOSAVE_KEY, texto);
        transcriptionArea.focus();
        cerrar();
    });
    t.appendChild(btn);
    box.appendChild(t);
    setTimeout(cerrar, 15000);
}

// === Lógica de Configuración y Modal ===
const openaiKeyInput = document.getElementById('openai-key-input');
const anthropicKeyInput = document.getElementById('anthropic-key-input');
const zaiKeyInput = document.getElementById('zai-key-input');
const deepseekKeyInput = document.getElementById('deepseek-key-input');
const deepgramProxyInput = document.getElementById('deepgram-proxy-input');
const deepgramKeyInput = document.getElementById('deepgram-key-input');
const sonioxProxyInput = document.getElementById('soniox-proxy-input');
const sonioxKeyInput = document.getElementById('soniox-key-input');
const speechmaticsProxyInput = document.getElementById('speechmatics-proxy-input');
const elevenlabsProxyInput = document.getElementById('elevenlabs-proxy-input');
const assemblyaiProxyInput = document.getElementById('assemblyai-proxy-input');
const formatterModelSelect = document.getElementById('formatter-model-select');

// Cargar API Keys si existen
const savedApiKey = localStorage.getItem('gemini_api_key');
const savedOpenAIKey = localStorage.getItem('openai_api_key');
const savedAnthropicKey = localStorage.getItem('anthropic_api_key');
const savedZaiKey = localStorage.getItem('zai_api_key');
const savedDeepseekKey = localStorage.getItem('deepseek_api_key');
// Migración: el valor del selector pasó de 'claude-4.7-opus' a 'claude-opus-4-8' (mismo destino, nombre claro)
if (localStorage.getItem('formatter_model') === 'claude-4.7-opus') localStorage.setItem('formatter_model', 'claude-opus-4-8');
const savedFormatterModel = localStorage.getItem('formatter_model') || 'auto';

if (savedApiKey && apiKeyInput) apiKeyInput.value = savedApiKey;
if (savedOpenAIKey && openaiKeyInput) openaiKeyInput.value = savedOpenAIKey;
if (savedAnthropicKey && anthropicKeyInput) anthropicKeyInput.value = savedAnthropicKey;
if (savedZaiKey && zaiKeyInput) zaiKeyInput.value = savedZaiKey;
if (savedDeepseekKey && deepseekKeyInput) deepseekKeyInput.value = savedDeepseekKey;
const savedDeepgramProxy = localStorage.getItem('deepgram_proxy_url');
const savedDeepgramKey = localStorage.getItem('deepgram_api_key');
if (savedDeepgramProxy && deepgramProxyInput) deepgramProxyInput.value = savedDeepgramProxy;
if (savedDeepgramKey && deepgramKeyInput) deepgramKeyInput.value = savedDeepgramKey;
const savedSonioxProxy = localStorage.getItem('soniox_proxy_url');
const savedSonioxKey = localStorage.getItem('soniox_api_key');
if (savedSonioxProxy && sonioxProxyInput) sonioxProxyInput.value = savedSonioxProxy;
if (savedSonioxKey && sonioxKeyInput) sonioxKeyInput.value = savedSonioxKey;
const savedSpeechmaticsProxy = localStorage.getItem('speechmatics_proxy_url');
if (savedSpeechmaticsProxy && speechmaticsProxyInput) speechmaticsProxyInput.value = savedSpeechmaticsProxy;
const savedElevenlabsProxy = localStorage.getItem('elevenlabs_proxy_url');
if (savedElevenlabsProxy && elevenlabsProxyInput) elevenlabsProxyInput.value = savedElevenlabsProxy;
const savedAssemblyaiProxy = localStorage.getItem('assemblyai_proxy_url');
if (savedAssemblyaiProxy && assemblyaiProxyInput) assemblyaiProxyInput.value = savedAssemblyaiProxy;
if (savedFormatterModel && formatterModelSelect) formatterModelSelect.value = savedFormatterModel;

// Hace que el botón "Procesar con IA" muestre el modelo realmente seleccionado (Claude o Gemini).
function actualizarBotonIA() {
    if (!aiProcessBtn) return;
    const fm = localStorage.getItem('formatter_model') || 'auto';
    const NOMBRES_MODELO = { 'claude-opus-4-8': 'Claude Opus 4.8', 'claude-sonnet-5': 'Claude Sonnet 5', 'claude-sonnet-4-6': 'Claude Sonnet 4.6', 'claude-haiku-5-5': 'Claude Haiku 5.5', 'gpt-4o-mini': 'GPT-4o mini', 'glm-5.2': 'GLM-5.2', 'deepseek-v4-flash': 'DeepSeek Flash' };
    const nombre = NOMBRES_MODELO[fm] || (fm.startsWith('claude') ? 'Claude' : 'Gemini');
    aiProcessBtn.innerHTML = `<span class="icon"><i data-lucide="sparkles"></i></span> Procesar con IA (${nombre})`;
    if (window.lucide && lucide.createIcons) lucide.createIcons();
}
actualizarBotonIA();
actualizarContadorUI();

configBtn.addEventListener('click', () => {
    configModal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
    configModal.classList.add('hidden');
});

saveKeyBtn.addEventListener('click', () => {
    const geminiKey = apiKeyInput.value.trim();
    const openaiKey = openaiKeyInput ? openaiKeyInput.value.trim() : '';
    const anthropicKey = anthropicKeyInput ? anthropicKeyInput.value.trim() : '';
    const zaiKey = zaiKeyInput ? zaiKeyInput.value.trim() : '';
    const deepseekKey = deepseekKeyInput ? deepseekKeyInput.value.trim() : '';
    const formatterModel = formatterModelSelect ? formatterModelSelect.value : 'auto';

    localStorage.setItem('gemini_api_key', geminiKey);
    localStorage.setItem('openai_api_key', openaiKey);
    localStorage.setItem('anthropic_api_key', anthropicKey);
    localStorage.setItem('zai_api_key', zaiKey);
    localStorage.setItem('deepseek_api_key', deepseekKey);
    localStorage.setItem('deepgram_proxy_url', deepgramProxyInput ? deepgramProxyInput.value.trim() : '');
    localStorage.setItem('deepgram_api_key', deepgramKeyInput ? deepgramKeyInput.value.trim() : '');
    localStorage.setItem('soniox_proxy_url', sonioxProxyInput ? sonioxProxyInput.value.trim() : '');
    localStorage.setItem('soniox_api_key', sonioxKeyInput ? sonioxKeyInput.value.trim() : '');
    localStorage.setItem('speechmatics_proxy_url', speechmaticsProxyInput ? speechmaticsProxyInput.value.trim() : '');
    localStorage.setItem('elevenlabs_proxy_url', elevenlabsProxyInput ? elevenlabsProxyInput.value.trim() : '');
    localStorage.setItem('assemblyai_proxy_url', assemblyaiProxyInput ? assemblyaiProxyInput.value.trim() : '');
    localStorage.setItem('formatter_model', formatterModel);
    actualizarBotonIA();
    
    alert('Configuración guardada exitosamente.');
    configModal.classList.add('hidden');
});

// Cierra modal si se hace clic fuera del contenido
window.addEventListener('click', (e) => {
    if (e.target === configModal) {
        configModal.classList.add('hidden');
    }
    if (e.target === document.getElementById('dict-modal')) {
        document.getElementById('dict-modal').classList.add('hidden');
    }
    if (e.target === historyModal) {
        historyModal.classList.add('hidden');
    }
});

// === Lógica de Diccionario Interactivo ===
const dictBtn = document.getElementById('dict-btn');
const dictModal = document.getElementById('dict-modal');
const closeDictBtn = document.getElementById('close-dict-btn');
const dictListBody = document.getElementById('dict-list-body');
const dictWrongInput = document.getElementById('dict-wrong');
const dictRightInput = document.getElementById('dict-right');
const addDictBtn = document.getElementById('add-dict-btn');

function renderDict() {
    dictListBody.innerHTML = '';
    for (const [wrong, right] of Object.entries(correctionsDict)) {
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid var(--glass-border)';
        
        // Comprobar si es un término aprendido automáticamente
        const meta = correctionsMeta[wrong];
        const badge = (meta && meta.auto) 
            ? `<span class="auto-badge" style="font-size: 0.7rem; background: rgba(168, 85, 247, 0.15); color: #c084fc; padding: 2px 6px; border-radius: 10px; margin-left: 6px; border: 1px solid rgba(168, 85, 247, 0.3);" title="Aprendido automáticamente de tus correcciones">Auto</span>` 
            : '';
            
        tr.innerHTML = `
            <td style="padding: 8px; display: flex; align-items: center; gap: 4px;">${wrong}${badge}</td>
            <td style="padding: 8px;">${right}</td>
            <td style="padding: 8px; text-align: center;">
                <button class="icon-btn delete-word-btn" data-word="${wrong}" style="font-size: 1rem; color: #ef4444;" title="Eliminar"><i data-lucide="trash-2"></i></button>
            </td>
        `;
        dictListBody.appendChild(tr);
    }
    
    lucide.createIcons();

    // Agregar eventos de eliminar
    document.querySelectorAll('.delete-word-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const wordToRemove = e.currentTarget.getAttribute('data-word');
            delete correctionsDict[wordToRemove];
            delete correctionsMeta[wordToRemove];
            guardarDiccionario('eliminado: ' + wordToRemove);
            localStorage.setItem('custom_dict_meta', JSON.stringify(correctionsMeta));
            renderDict();
        });
    });
}

dictBtn.addEventListener('click', () => {
    renderDict();
    dictModal.classList.remove('hidden');
});

closeDictBtn.addEventListener('click', () => {
    dictModal.classList.add('hidden');
});

addDictBtn.addEventListener('click', () => {
    const wrong = dictWrongInput.value.trim().toLowerCase();
    const right = dictRightInput.value.trim();

    if (!wrong || !right) {
        alert('Por favor llena ambos campos.');
        return;
    }

    correctionsDict[wrong] = right;
    delete correctionsMeta[wrong]; // Quitar marca automática si el usuario lo define a mano
    guardarDiccionario('agregado: ' + wrong);
    localStorage.setItem('custom_dict_meta', JSON.stringify(correctionsMeta));
    
    dictWrongInput.value = '';
    dictRightInput.value = '';
    renderDict();
});

const exportDictBtn = document.getElementById('export-dict-btn');
const importDictBtn = document.getElementById('import-dict-btn');
const importFile = document.getElementById('import-file');

exportDictBtn.addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(correctionsDict));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "diccionario_radiologico.json");
    dlAnchorElem.click();
});

importDictBtn.addEventListener('click', () => {
    importFile.click();
});

importFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            const importedDict = JSON.parse(event.target.result);
            correctionsDict = { ...correctionsDict, ...importedDict };
            guardarDiccionario('importación de archivo');
            renderDict();
            alert("Diccionario importado y fusionado correctamente.");
        } catch (error) {
            alert("El archivo no es un diccionario válido.");
        }
    };
    reader.readAsText(file);
    importFile.value = ''; // Reset input
});

// === Lógica de Historial ===
let dictationHistory = JSON.parse(localStorage.getItem('dictationHistory')) || [];

function saveToHistory(text) {
    if (!text.trim()) return;
    
    // Obtener la primera línea como nombre del paciente (o usar "Paciente sin nombre")
    const lines = text.split('\n').filter(l => l.trim() !== '');
    const patientName = lines.length > 0 ? lines[0].trim() : "Paciente sin nombre";
    
    const now = new Date();
    const dateStr = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth()+1).toString().padStart(2, '0')}/${now.getFullYear()} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    const historyItem = {
        id: Date.now().toString(),
        date: dateStr,
        patientName: patientName,
        text: text
    };
    
    dictationHistory.unshift(historyItem);
    
    // Limitar a los últimos 50 informes
    if (dictationHistory.length > 50) {
        dictationHistory = dictationHistory.slice(0, 50);
    }
    
    localStorage.setItem('dictationHistory', JSON.stringify(dictationHistory));
}

function renderHistory() {
    historyListContainer.innerHTML = '';
    
    if (dictationHistory.length === 0) {
        historyListContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 20px;">No hay informes guardados aún.</p>';
        return;
    }
    
    dictationHistory.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.style.background = 'rgba(15, 23, 42, 0.6)';
        itemDiv.style.border = '1px solid var(--glass-border)';
        itemDiv.style.borderRadius = '8px';
        itemDiv.style.padding = '12px';
        itemDiv.style.display = 'flex';
        itemDiv.style.justifyContent = 'space-between';
        itemDiv.style.alignItems = 'center';
        itemDiv.style.gap = '10px';
        
        const infoDiv = document.createElement('div');
        infoDiv.innerHTML = `
            <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 4px;">${item.patientName}</div>
            <div style="font-size: 0.8rem; color: var(--text-secondary);"><i data-lucide="clock" style="width: 12px; height: 12px; display: inline-block; vertical-align: text-top;"></i> ${item.date}</div>
        `;
        
        const actionsDiv = document.createElement('div');
        actionsDiv.style.display = 'flex';
        actionsDiv.style.gap = '5px';
        
        const restoreBtn = document.createElement('button');
        restoreBtn.className = 'btn primary-btn';
        restoreBtn.style.padding = '6px 10px';
        restoreBtn.style.fontSize = '0.8rem';
        restoreBtn.innerHTML = '<i data-lucide="arrow-up-circle"></i> Restaurar';
        restoreBtn.title = "Cargar al editor principal";
        restoreBtn.onclick = () => {
            transcriptionArea.value = item.text;
            finalTranscript = item.text;
            lastSystemText = item.text;
            historyModal.classList.add('hidden');
        };
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn danger-btn';
        deleteBtn.style.padding = '6px 10px';
        deleteBtn.style.fontSize = '0.8rem';
        deleteBtn.innerHTML = '<i data-lucide="trash-2"></i>';
        deleteBtn.onclick = () => {
            dictationHistory = dictationHistory.filter(h => h.id !== item.id);
            localStorage.setItem('dictationHistory', JSON.stringify(dictationHistory));
            renderHistory();
        };
        
        actionsDiv.appendChild(restoreBtn);
        actionsDiv.appendChild(deleteBtn);
        
        itemDiv.appendChild(infoDiv);
        itemDiv.appendChild(actionsDiv);
        
        historyListContainer.appendChild(itemDiv);
    });
    
    lucide.createIcons();
}

historyBtn.addEventListener('click', () => {
    renderHistory();
    historyModal.classList.remove('hidden');
});

closeHistoryBtn.addEventListener('click', () => {
    historyModal.classList.add('hidden');
});


// === DeepSeek: llamada en streaming con detección de cola y timeout ===
// DeepSeek responde HTTP 200 al instante y, si el modelo está saturado, deja la petición EN COLA
// enviando solo keep-alives (hasta 10 min) sin empezar a generar. Con una llamada normal (stream:false)
// el botón quedaba en "Procesando..." indefinidamente. En streaming sabemos cuándo empieza la inferencia:
// si no llega ningún dato real en `esperaInicioMs`, se corta con code 'DEEPSEEK_COLA'.
async function llamarDeepSeek(model, messages, deepseekKey, { esperaInicioMs = 12000, esperaTotalMs = 120000 } = {}) {
    const ctrl = new AbortController();
    let motivo = null;
    const tInicio = setTimeout(() => { motivo = 'cola'; ctrl.abort(); }, esperaInicioMs);
    const tTotal = setTimeout(() => { if (!motivo) motivo = 'total'; ctrl.abort(); }, esperaTotalMs);
    const enviar = (sinThinking) => fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${deepseekKey}`
        },
        body: JSON.stringify({
            model,
            temperature: 0.2,
            max_tokens: 4096,
            stream: true,
            messages,
            // thinking: disabled -> respuesta directa, más rápida y determinista para el formateo estricto.
            ...(sinThinking ? { thinking: { type: "disabled" } } : {})
        }),
        signal: ctrl.signal
    });

    try {
        let response = await enviar(true);
        // Si esta versión de la API no acepta el parámetro "thinking", se reintenta sin él.
        if (response.status === 400) response = await enviar(false);

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            const errDetail = (errData.error && errData.error.message) ? errData.error.message : `HTTP ${response.status}`;
            throw new Error(errDetail);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '', content = '', finishReason = null;

        const procesarLinea = (linea) => {
            if (!linea.startsWith('data:')) return; // líneas vacías y comentarios ": keep-alive" (petición en cola)
            const dato = linea.slice(5).trim();
            if (!dato || dato === '[DONE]') return;
            clearTimeout(tInicio); // llegó un dato real: la inferencia ya empezó
            let evento;
            try { evento = JSON.parse(dato); } catch (_) { return; }
            if (evento.error) throw new Error(evento.error.message || 'Error de DeepSeek durante la generación.');
            const choice = evento.choices && evento.choices[0];
            if (!choice) return;
            // delta.reasoning_content (razonamiento) se ignora: solo interesa el informe.
            if (choice.delta && typeof choice.delta.content === 'string') content += choice.delta.content;
            if (choice.finish_reason) finishReason = choice.finish_reason;
        };

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            let corte;
            while ((corte = buffer.indexOf('\n')) >= 0) {
                const linea = buffer.slice(0, corte).trim();
                buffer = buffer.slice(corte + 1);
                procesarLinea(linea);
            }
        }
        procesarLinea(buffer.trim());
        return { content, finishReason };
    } catch (e) {
        if (motivo === 'cola') {
            const err = new Error(`DeepSeek dejó la petición en cola (${model} saturado): no empezó a generar en ${Math.round(esperaInicioMs / 1000)} s.`);
            err.code = 'DEEPSEEK_COLA';
            throw err;
        }
        if (motivo === 'total') {
            const err = new Error(`DeepSeek (${model}) tardó más de ${Math.round(esperaTotalMs / 1000)} s en completar la respuesta.`);
            err.code = 'DEEPSEEK_TIMEOUT';
            throw err;
        }
        throw e;
    } finally {
        clearTimeout(tInicio);
        clearTimeout(tTotal);
    }
}

// === Lógica de Procesamiento con IA (Google Gemini) ===
aiProcessBtn.addEventListener('click', async () => {
    triggerCorrectionCheck(); // No bloqueante: el aprendizaje corre en 2º plano (ya se dispara en input/blur). El await previo retrasaba CADA procesado.
    const textoCrudo = transcriptionArea.value.trim(); // lo que entregó el STT (o lo que había en el cuadro), antes de cualquier limpieza
    const textToProcess = prepararDictadoParaIA(textoCrudo); // puntuación dictada ("coma", "punto y coma") -> signos; rangos cortados por el STT
    const formatterModel = localStorage.getItem('formatter_model') || 'auto';

    if (!textToProcess) {
        alert('No hay texto para procesar. Por favor dicta algo primero.');
        return;
    }
    // Si se vuelve a procesar el mismo informe que entregó la IA (sin cambios), se conserva la transcripción original previa.
    if (!(_ultimoInformeIA && textoCrudo === _ultimoInformeIA.trim() && _transcripcionCruda)) {
        _transcripcionCruda = textoCrudo;
    }
    ocultarPanelCambios(); // el recuadro de cambios anterior ya no aplica

    if (formatterModel.startsWith('claude')) {
        const anthropicKey = localStorage.getItem('anthropic_api_key');
        if (!anthropicKey) {
            alert('Debes configurar tu API Key de Anthropic primero haciendo clic en el icono de configuración (engranaje).');
            configModal.classList.remove('hidden');
            return;
        }

        const originalBtnText = aiProcessBtn.innerHTML;
        aiProcessBtn.innerHTML = '<span class="pulse" style="display:inline-block; margin-right:8px;"></span> Procesando...';
        aiProcessBtn.disabled = true;

        try {
            function buildDynamicSystemPrompt() { return construirPromptSistema(textToProcess); }

            // Prompt caching: el prompt estable (SYSTEM_PROMPT) va en un bloque cacheable
            // (se paga ~10% al reusarlo); la parte dinámica (correcciones + fecha) va aparte
            // para no invalidar la caché cuando cambia.
            const _sysFull = buildDynamicSystemPrompt();
            const _sysBase = (typeof SYSTEM_PROMPT !== 'undefined' ? SYSTEM_PROMPT : 'Eres un formateador estricto.');
            const _sysExtra = _sysFull.startsWith(_sysBase) ? _sysFull.slice(_sysBase.length) : '';
            const _systemBlocks = [{ type: "text", text: _sysBase, cache_control: { type: "ephemeral", ttl: "1h" } }];
            if (_sysExtra.trim()) _systemBlocks.push({ type: "text", text: _sysExtra });

            const payload = {
                model: formatterModel,
                max_tokens: 4096,
                system: _systemBlocks,
                messages: [
                    {
                        role: "user",
                        content: `DICTADO DEL USUARIO A FORMATEAR (Aplica tus reglas estrictamente, sin saludos ni formato markdown):\n\n${textToProcess}`
                    }
                ]
            };

            const response = await fetch('https://api.anthropic.com/v1/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': anthropicKey,
                    'anthropic-version': '2023-06-01',
                    'anthropic-dangerous-direct-browser-access': 'true'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                const errDetail = errData.error?.message || `HTTP ${response.status}`;
                throw new Error(errDetail);
            }

            const responseData = await response.json();

            // Diagnóstico de prompt caching (abre la consola con F12 -> pestaña Console):
            // cuando funciona, a partir del 2º informe verás "cache leida" ~13000 y "entrada nueva" baja.
            const _u = responseData.usage || {};
            console.log(`[Claude cache] entrada nueva: ${_u.input_tokens || 0} | cache escrita: ${_u.cache_creation_input_tokens || 0} | cache leida: ${_u.cache_read_input_tokens || 0} | salida: ${_u.output_tokens || 0}`);

            if (responseData.content && responseData.content.length > 0 && responseData.content[0].text) {
                let resultText = responseData.content[0].text;
                const _cambiosIA = extraerCambiosIA(resultText); // separa el bloque <<<CAMBIOS>>> del informe
                resultText = _cambiosIA.informe;
                resultText = postProcesarInforme(resultText, textToProcess); // Set Total + CBCT + saltos + redes de seguridad (rangos, nomenclatura, bite-wing)
                transcriptionArea.value = resultText;
                finalTranscript = resultText;
                lastSystemText = resultText;
                saveToHistory(resultText);

                // Red de seguridad: avisar si la IA omitió algún diente del dictado
                avisarDientesOmitidos(textToProcess, resultText);
                mostrarPanelCambios(_cambiosIA.cambios, textToProcess, resultText);
                incrementarContadorInformes();
            } else {
                throw new Error("No se pudo obtener respuesta de Claude.");
            }
        } catch (error) {
            console.error("Error al procesar con Claude:", error);
            if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError') || error.message.includes('CORS')) {
                alert(`Error de red al conectar con Anthropic. Esto suele deberse a restricciones de CORS del navegador para llamadas directas a APIs externas.\n\nSolución: Instala y activa una extensión de CORS bypass (ej: 'Allow CORS: Access-Control-Allow-Origin') en tu navegador o configura un proxy local.`);
            } else {
                alert(`Ocurrió un error con Claude: ${error.message}`);
            }
        } finally {
            aiProcessBtn.innerHTML = originalBtnText;
            aiProcessBtn.disabled = false;
        }
        return;
    }

    // === Rama GPT-4o mini (OpenAI) ===
    if (formatterModel === 'gpt-4o-mini') {
        const openaiKey = localStorage.getItem('openai_api_key');
        if (!openaiKey) {
            alert('Debes configurar tu API Key de OpenAI primero haciendo clic en el icono de configuración (engranaje).');
            configModal.classList.remove('hidden');
            return;
        }

        const originalBtnText = aiProcessBtn.innerHTML;
        aiProcessBtn.innerHTML = '<span class="pulse" style="display:inline-block; margin-right:8px;"></span> Procesando...';
        aiProcessBtn.disabled = true;

        try {
            let systemPrompt = typeof SYSTEM_PROMPT !== 'undefined' ? SYSTEM_PROMPT : 'Eres un formateador estricto.';
            systemPrompt += construirReglasDiccionario(); // vocabulario del usuario (filtrado: sin cambios de singular/plural ni "variaciones fonéticas") + términos protegidos
            const _hoy = new Date();
            const _meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
            const _fechaHoy = `${_hoy.getDate()} de ${_meses[_hoy.getMonth()]} del ${_hoy.getFullYear()}`;
            systemPrompt += `\n\n### DATO DEL SISTEMA — FECHA ACTUAL (PRIORIDAD MÁXIMA):\nLa fecha de hoy es: ${_fechaHoy}.\nREGLA DE FECHA: Si el dictado NO menciona ninguna fecha, escribe EXACTAMENTE "${_fechaHoy}" en la línea de fecha del encabezado. Está ESTRICTAMENTE PROHIBIDO inventar otra fecha o copiar las fechas de los ejemplos del prompt (como "18 de marzo del 2026"). Si el dictado SÍ menciona una fecha, usa la dictada.`;
            systemPrompt += instruccionNomenclatura(textToProcess) + INSTRUCCION_CAMBIOS; // Bloqueo de nomenclatura dictada + registro de cambios (se extrae y muestra en el recuadro)

            const payload = {
                model: "gpt-4o-mini",
                temperature: 0.2,
                max_tokens: 4096,
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: `DICTADO DEL USUARIO A FORMATEAR (Aplica tus reglas estrictamente, sin saludos ni formato markdown):\n\n${textToProcess}` }
                ]
            };

            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${openaiKey}`
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                const errDetail = (errData.error && errData.error.message) ? errData.error.message : `HTTP ${response.status}`;
                throw new Error(errDetail);
            }

            const responseData = await response.json();
            const resultRaw = (responseData.choices && responseData.choices[0] && responseData.choices[0].message) ? responseData.choices[0].message.content : '';
            if (resultRaw && resultRaw.trim()) {
                let resultText = resultRaw;
                const _cambiosIA = extraerCambiosIA(resultText); // separa el bloque <<<CAMBIOS>>> del informe
                resultText = _cambiosIA.informe;
                resultText = postProcesarInforme(resultText, textToProcess); // Set Total + CBCT + saltos + redes de seguridad (rangos, nomenclatura, bite-wing)
                transcriptionArea.value = resultText;
                finalTranscript = resultText;
                lastSystemText = resultText;
                saveToHistory(resultText);
                avisarDientesOmitidos(textToProcess, resultText);
                mostrarPanelCambios(_cambiosIA.cambios, textToProcess, resultText);
                incrementarContadorInformes();
            } else {
                throw new Error("OpenAI (GPT-4o mini) no devolvió ningún contenido.");
            }
        } catch (error) {
            console.error("Error al procesar con GPT-4o mini:", error);
            if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError') || error.message.includes('CORS')) {
                alert(`Error de red al conectar con OpenAI. Puede deberse a restricciones de CORS del navegador.\n\nSi persiste, procesa a través de un proxy/servidor local en lugar de llamar directo desde el navegador.`);
            } else {
                alert(`Ocurrió un error con GPT-4o mini: ${error.message}`);
            }
        } finally {
            aiProcessBtn.innerHTML = originalBtnText;
            aiProcessBtn.disabled = false;
        }
        return;
    }

    // === Rama DeepSeek Flash (endpoint compatible con OpenAI; fallback a V4 Pro si Flash está en cola) ===
    if (formatterModel === 'deepseek-v4-flash') {
        const deepseekKey = localStorage.getItem('deepseek_api_key');
        if (!deepseekKey) {
            alert('Debes configurar tu API Key de DeepSeek primero haciendo clic en el icono de configuración (engranaje).');
            configModal.classList.remove('hidden');
            return;
        }

        const originalBtnText = aiProcessBtn.innerHTML;
        aiProcessBtn.innerHTML = '<span class="pulse" style="display:inline-block; margin-right:8px;"></span> Procesando...';
        aiProcessBtn.disabled = true;

        try {
            let systemPrompt = typeof SYSTEM_PROMPT !== 'undefined' ? SYSTEM_PROMPT : 'Eres un formateador estricto.';
            systemPrompt += construirReglasDiccionario(); // vocabulario del usuario (filtrado: sin cambios de singular/plural ni "variaciones fonéticas") + términos protegidos
            const _hoy = new Date();
            const _meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
            const _fechaHoy = `${_hoy.getDate()} de ${_meses[_hoy.getMonth()]} del ${_hoy.getFullYear()}`;
            systemPrompt += `\n\n### DATO DEL SISTEMA — FECHA ACTUAL (PRIORIDAD MÁXIMA):\nLa fecha de hoy es: ${_fechaHoy}.\nREGLA DE FECHA: Si el dictado NO menciona ninguna fecha, escribe EXACTAMENTE "${_fechaHoy}" en la línea de fecha del encabezado. Está ESTRICTAMENTE PROHIBIDO inventar otra fecha o copiar las fechas de los ejemplos del prompt (como "18 de marzo del 2026"). Si el dictado SÍ menciona una fecha, usa la dictada.`;
            systemPrompt += instruccionNomenclatura(textToProcess) + INSTRUCCION_CAMBIOS; // Bloqueo de nomenclatura dictada + registro de cambios (se extrae y muestra en el recuadro)

            const mensajes = [
                { role: "system", content: systemPrompt },
                { role: "user", content: `DICTADO DEL USUARIO A FORMATEAR (Aplica tus reglas estrictamente, sin saludos ni formato markdown):\n\n${textToProcess}` }
            ];

            // "deepseek-flash" es el ID vigente (V4.1 Flash); "deepseek-v4-flash" quedó como alias temporal.
            let resultRaw = '';
            try {
                ({ content: resultRaw } = await llamarDeepSeek('deepseek-flash', mensajes, deepseekKey));
            } catch (errFlash) {
                if (errFlash.code !== 'DEEPSEEK_COLA') throw errFlash;
                // FALLBACK: Flash saturado (petición en cola) -> mismo informe con V4 Pro, misma API key.
                console.info('[fallback] DeepSeek Flash en cola (saturado) -> procesando con DeepSeek V4 Pro.');
                aiProcessBtn.innerHTML = '<span class="pulse" style="display:inline-block; margin-right:8px;"></span> Flash saturado -> V4 Pro...';
                try {
                    ({ content: resultRaw } = await llamarDeepSeek('deepseek-v4-pro', mensajes, deepseekKey, { esperaInicioMs: 30000 }));
                } catch (errPro) {
                    if (errPro.code !== 'DEEPSEEK_COLA') throw errPro;
                    throw new Error('DeepSeek está saturado en este momento (Flash y V4 Pro dejaron la petición en cola). Tu dictado sigue intacto: reintenta en unos minutos o elige otro modelo en Configuración (engranaje).');
                }
            }
            // Salvaguarda: si el modelo devolviera el razonamiento embebido, se elimina el bloque <think>...</think>.
            if (resultRaw) resultRaw = resultRaw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
            if (resultRaw && resultRaw.trim()) {
                let resultText = resultRaw;
                const _cambiosIA = extraerCambiosIA(resultText); // separa el bloque <<<CAMBIOS>>> del informe
                resultText = _cambiosIA.informe;
                resultText = postProcesarInforme(resultText, textToProcess); // Set Total + CBCT + saltos + redes de seguridad (rangos, nomenclatura, bite-wing)
                transcriptionArea.value = resultText;
                finalTranscript = resultText;
                lastSystemText = resultText;
                saveToHistory(resultText);
                avisarDientesOmitidos(textToProcess, resultText);
                mostrarPanelCambios(_cambiosIA.cambios, textToProcess, resultText);
                incrementarContadorInformes();
            } else {
                throw new Error("DeepSeek no devolvió ningún contenido.");
            }
        } catch (error) {
            console.error("Error al procesar con DeepSeek:", error);
            if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError') || error.message.includes('CORS')) {
                alert(`Error de red al conectar con DeepSeek. Puede deberse a restricciones de CORS del navegador.\n\nSi persiste, procesa a través de un proxy/servidor local en lugar de llamar directo desde el navegador.`);
            } else {
                alert(`Ocurrió un error con DeepSeek: ${error.message}`);
            }
        } finally {
            aiProcessBtn.innerHTML = originalBtnText;
            aiProcessBtn.disabled = false;
        }
        return;
    }

    // === Rama GLM-5.2 (Z.AI, endpoint compatible con OpenAI) ===
    if (formatterModel === 'glm-5.2') {
        const zaiKey = localStorage.getItem('zai_api_key');
        if (!zaiKey) {
            alert('Debes configurar tu API Key de Z.AI primero haciendo clic en el icono de configuración (engranaje).');
            configModal.classList.remove('hidden');
            return;
        }

        const originalBtnText = aiProcessBtn.innerHTML;
        aiProcessBtn.innerHTML = '<span class="pulse" style="display:inline-block; margin-right:8px;"></span> Procesando...';
        aiProcessBtn.disabled = true;

        try {
            let systemPrompt = typeof SYSTEM_PROMPT !== 'undefined' ? SYSTEM_PROMPT : 'Eres un formateador estricto.';
            systemPrompt += construirReglasDiccionario(); // vocabulario del usuario (filtrado: sin cambios de singular/plural ni "variaciones fonéticas") + términos protegidos
            const _hoy = new Date();
            const _meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
            const _fechaHoy = `${_hoy.getDate()} de ${_meses[_hoy.getMonth()]} del ${_hoy.getFullYear()}`;
            systemPrompt += `\n\n### DATO DEL SISTEMA — FECHA ACTUAL (PRIORIDAD MÁXIMA):\nLa fecha de hoy es: ${_fechaHoy}.\nREGLA DE FECHA: Si el dictado NO menciona ninguna fecha, escribe EXACTAMENTE "${_fechaHoy}" en la línea de fecha del encabezado. Está ESTRICTAMENTE PROHIBIDO inventar otra fecha o copiar las fechas de los ejemplos del prompt (como "18 de marzo del 2026"). Si el dictado SÍ menciona una fecha, usa la dictada.`;
            systemPrompt += instruccionNomenclatura(textToProcess) + INSTRUCCION_CAMBIOS; // Bloqueo de nomenclatura dictada + registro de cambios (se extrae y muestra en el recuadro)

            // thinking: disabled -> respuesta directa, más rápida y determinista para el formateo estricto.
            const payload = {
                model: "glm-5.2",
                temperature: 0.2,
                max_tokens: 4096,
                thinking: { type: "disabled" },
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: `DICTADO DEL USUARIO A FORMATEAR (Aplica tus reglas estrictamente, sin saludos ni formato markdown):\n\n${textToProcess}` }
                ]
            };

            const response = await fetch('https://api.z.ai/api/paas/v4/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${zaiKey}`
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                const errDetail = (errData.error && errData.error.message) ? errData.error.message : `HTTP ${response.status}`;
                throw new Error(errDetail);
            }

            const responseData = await response.json();
            let resultRaw = (responseData.choices && responseData.choices[0] && responseData.choices[0].message) ? responseData.choices[0].message.content : '';
            // Salvaguarda: si el modelo devolviera el razonamiento embebido, se elimina el bloque <think>...</think>.
            if (resultRaw) resultRaw = resultRaw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
            if (resultRaw && resultRaw.trim()) {
                let resultText = resultRaw;
                const _cambiosIA = extraerCambiosIA(resultText); // separa el bloque <<<CAMBIOS>>> del informe
                resultText = _cambiosIA.informe;
                resultText = postProcesarInforme(resultText, textToProcess); // Set Total + CBCT + saltos + redes de seguridad (rangos, nomenclatura, bite-wing)
                transcriptionArea.value = resultText;
                finalTranscript = resultText;
                lastSystemText = resultText;
                saveToHistory(resultText);
                avisarDientesOmitidos(textToProcess, resultText);
                mostrarPanelCambios(_cambiosIA.cambios, textToProcess, resultText);
                incrementarContadorInformes();
            } else {
                throw new Error("Z.AI (GLM-5.2) no devolvió ningún contenido.");
            }
        } catch (error) {
            console.error("Error al procesar con GLM-5.2:", error);
            if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError') || error.message.includes('CORS')) {
                alert(`Error de red al conectar con Z.AI. Puede deberse a restricciones de CORS del navegador.\n\nSi persiste, procesa a través de un proxy/servidor local en lugar de llamar directo desde el navegador.`);
            } else {
                alert(`Ocurrió un error con GLM-5.2: ${error.message}`);
            }
        } finally {
            aiProcessBtn.innerHTML = originalBtnText;
            aiProcessBtn.disabled = false;
        }
        return;
    }

    const apiKey = localStorage.getItem('gemini_api_key');
    if (!apiKey) {
        alert('Debes configurar tu API Key de Gemini primero haciendo clic en el icono de configuración (engranaje).');
        configModal.classList.remove('hidden');
        return;
    }

    const originalBtnText = aiProcessBtn.innerHTML;
    aiProcessBtn.innerHTML = '<span class="pulse" style="display:inline-block; margin-right:8px;"></span> Procesando...';
    aiProcessBtn.disabled = true;

    try {
        // 1. Obtener la lista de modelos disponibles para esta API Key
        let validModels = [];
        try {
            // Lista de modelos cacheada 24h en localStorage (antes se pedía a Google en CADA clic)
            let listData = null;
            try {
                const _c = JSON.parse(localStorage.getItem('gemini_models_cache') || 'null');
                if (_c && _c.ts && (Date.now() - _c.ts) < 86400000 && _c.data) listData = _c.data;
            } catch (e) {}
            if (!listData) {
                const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
                if (listRes.ok) {
                    listData = await listRes.json();
                    try { localStorage.setItem('gemini_models_cache', JSON.stringify({ ts: Date.now(), data: listData })); } catch (e) {}
                }
            }
            if (listData && listData.models) {
                let availableModels = listData.models.filter(m => m.supportedGenerationMethods.includes('generateContent'));
                // Excluir modelos que NO son de texto o están descontinuados (evita caer en p.ej. gemini-robotics-er-1.5-preview)
                const MODELOS_EXCLUIDOS = ['computer-use','robotics','embedding','aqa','imagen','veo','tts','vision','thinking','learnlm','gemma'];
                availableModels = availableModels.filter(m => !MODELOS_EXCLUIDOS.some(x => m.name.toLowerCase().includes(x)));

                const priorityOrder = [];
                if (formatterModel !== 'auto' && formatterModel.startsWith('gemini-')) {
                    priorityOrder.push(formatterModel);
                }
                const defaultPriority = [
                    'gemini-3.5-flash',
                    'gemini-3-flash',
                    'gemini-flash-latest',
                    'gemini-2.5-flash',
                    'gemini-2.0-flash',
                    'gemini-2.5-flash-lite'
                ];
                defaultPriority.forEach(pName => {
                    if (!priorityOrder.includes(pName)) {
                        priorityOrder.push(pName);
                    }
                });

                priorityOrder.forEach(pName => {
                    const found = availableModels.find(m => m.name.endsWith(pName));
                    if (found) validModels.push(found);
                });

                availableModels.forEach(m => {
                    const isModern = m.name.includes('gemini-3') || m.name.includes('2.5') || m.name.includes('2.0') || m.name.includes('1.5');
                    if (isModern && !validModels.find(vm => vm.name === m.name)) {
                        validModels.push(m);
                    }
                });
            }
        } catch (listErr) {
            console.warn("No se pudo obtener la lista de modelos de Gemini dinámicamente en formateador. Usando defaults.", listErr);
        }

        if (validModels.length === 0) {
            const fallbackModels = ['gemini-3.5-flash', 'gemini-3-flash', 'gemini-2.5-flash'];
            fallbackModels.forEach(mName => {
                validModels.push({ name: `models/${mName}` });
            });
        }

        // Función para armar el prompt de sistema dinámico incluyendo las correcciones
        function buildDynamicSystemPrompt() { return construirPromptSistema(textToProcess); }

        const payload = {
            systemInstruction: {
                parts: [{ text: buildDynamicSystemPrompt() }]
            },
            contents: [
                {
                    role: "user",
                    parts: [{ text: `DICTADO DEL USUARIO A FORMATEAR (Aplica tus reglas estrictamente, sin saludos ni formato markdown):\n\n${textToProcess}` }]
                }
            ],
            generationConfig: { temperature: 0.2 } // Temperatura baja pero no cero para evitar bucles de repetición
        };

        let successResponse = null;
        let lastErrorMsg = "";

        // 3. Probar como máximo 3 modelos (antes recorría TODA la lista) con timeout por intento
        for (const model of validModels.slice(0, 3)) {
            const modelName = model.name.replace('models/', '');
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

            const _ctrl = new AbortController();
            const _to = setTimeout(() => _ctrl.abort(), 30000); // corta intentos colgados a los 30s
            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    signal: _ctrl.signal
                });
                clearTimeout(_to);

                if (response.ok) {
                    successResponse = await response.json();
                    break; // ¡Funcionó! Salimos del bucle.
                } else {
                    const errData = await response.json();
                    lastErrorMsg = errData.error?.message || "Error desconocido";
                    // Si es error de cuota (429) o no soportado, intentamos el siguiente
                    continue;
                }
            } catch (err) {
                clearTimeout(_to);
                lastErrorMsg = err.name === 'AbortError' ? 'Tiempo de espera agotado (30s)' : err.message;
            }
        }

        if (!successResponse) {
            const _esCuota = /quota|limit|exhaust|rate|429|resource_exhausted/i.test(lastErrorMsg);
            // FALLBACK: si se agotó la cuota gratis de Gemini y hay clave de Anthropic,
            // procesamos este informe con Claude Haiku sin interrumpir al usuario.
            if (_esCuota && localStorage.getItem('anthropic_api_key')) {
                console.info('[fallback] Cuota de Gemini agotada -> procesando con Claude Haiku 5.5.');
                aiProcessBtn.innerHTML = '<span class="pulse" style="display:inline-block; margin-right:8px;"></span> Cuota Gemini agotada -> Haiku...';
                const _ok = await procesarConClaudeFallback(textToProcess, 'claude-haiku-5-5');
                if (_ok) return; // listo vía fallback (el finally restaura el botón)
                throw new Error('Se agotó la cuota de Gemini y el fallback a Haiku no devolvió contenido. Revisa tu clave de Anthropic.');
            }
            if (_esCuota) {
                throw new Error(`Has agotado el límite de uso gratuito por ahora. Configura tu clave de Anthropic para el fallback automático a Haiku, o espera 1-2 minutos. (Error: ${lastErrorMsg})`);
            }
            throw new Error(`Los modelos disponibles en tu cuenta gratuita están restringidos o sin cuota. Error: ${lastErrorMsg}`);
        }

        if (successResponse.candidates && successResponse.candidates.length > 0) {
            let resultText = successResponse.candidates[0].content.parts[0].text;
            const _cambiosIA = extraerCambiosIA(resultText); // separa el bloque <<<CAMBIOS>>> del informe
            resultText = _cambiosIA.informe;
            resultText = postProcesarInforme(resultText, textToProcess); // Set Total + CBCT + saltos + redes de seguridad (rangos, nomenclatura, bite-wing)
            transcriptionArea.value = resultText;
            finalTranscript = resultText;
            lastSystemText = resultText;
            
            // Guardar en el historial
            saveToHistory(resultText);
            
            // Red de seguridad: avisar si la IA omitió algún diente del dictado
            avisarDientesOmitidos(textToProcess, resultText);
            mostrarPanelCambios(_cambiosIA.cambios, textToProcess, resultText);
            incrementarContadorInformes();

        } else {
            throw new Error("No se pudo obtener respuesta de la IA.");
        }
        
    } catch (error) {
        console.error("Error al procesar con IA:", error);
        alert(`Ocurrió un error: ${error.message}`);
    } finally {
        aiProcessBtn.innerHTML = originalBtnText;
        aiProcessBtn.disabled = false;
    }
});

// === FALLBACK automático Gemini -> Claude ===
// Cuando Gemini gratis agota su cuota, procesamos ESE informe con Claude (Haiku por
// defecto), reusando el mismo system prompt + caché de 1h + post-proceso de la rama
// Claude. Devuelve true si tuvo éxito; lanza error si la llamada a Anthropic falla.
async function procesarConClaudeFallback(textToProcess, modelo) {
    const anthropicKey = localStorage.getItem('anthropic_api_key');
    if (!anthropicKey) return false;

    const basePrompt = (typeof SYSTEM_PROMPT !== 'undefined' ? SYSTEM_PROMPT : 'Eres un formateador estricto.');
    let extra = "";
    extra += construirReglasDiccionario(); // vocabulario del usuario (filtrado: sin cambios de singular/plural ni "variaciones fonéticas") + términos protegidos
    const _hoy = new Date();
    const _meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
    const _fechaHoy = `${_hoy.getDate()} de ${_meses[_hoy.getMonth()]} del ${_hoy.getFullYear()}`;
    extra += `\n\n### DATO DEL SISTEMA — FECHA ACTUAL (PRIORIDAD MÁXIMA):\nLa fecha de hoy es: ${_fechaHoy}.\nREGLA DE FECHA: Si el dictado NO menciona ninguna fecha, escribe EXACTAMENTE "${_fechaHoy}" en la línea de fecha del encabezado. Está ESTRICTAMENTE PROHIBIDO inventar otra fecha o copiar las fechas de los ejemplos del prompt (como "18 de marzo del 2026"). Si el dictado SÍ menciona una fecha, usa la dictada.`;
    extra += instruccionNomenclatura(textToProcess) + INSTRUCCION_CAMBIOS; // Bloqueo de nomenclatura dictada + registro de cambios (se extrae y muestra en el recuadro)

    const _systemBlocks = [{ type: "text", text: basePrompt, cache_control: { type: "ephemeral", ttl: "1h" } }];
    if (extra.trim()) _systemBlocks.push({ type: "text", text: extra });

    const payload = {
        model: modelo,
        max_tokens: 4096,
        system: _systemBlocks,
        messages: [{ role: "user", content: `DICTADO DEL USUARIO A FORMATEAR (Aplica tus reglas estrictamente, sin saludos ni formato markdown):\n\n${textToProcess}` }]
    };

    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': anthropicKey,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify(payload)
    });
    if (!response.ok) {
        const e = await response.json().catch(() => ({}));
        throw new Error(e.error?.message || `HTTP ${response.status}`);
    }
    const data = await response.json();
    if (data.content && data.content.length > 0 && data.content[0].text) {
        let resultText = data.content[0].text;
        const _cambiosIA = extraerCambiosIA(resultText); // separa el bloque <<<CAMBIOS>>> del informe
        resultText = _cambiosIA.informe;
        resultText = postProcesarInforme(resultText, textToProcess); // Set Total + CBCT + saltos + redes de seguridad (rangos, nomenclatura, bite-wing)
        transcriptionArea.value = resultText;
        finalTranscript = resultText;
        lastSystemText = resultText;
        saveToHistory(resultText);
        avisarDientesOmitidos(textToProcess, resultText);
        mostrarPanelCambios(_cambiosIA.cambios, textToProcess, resultText);
        incrementarContadorInformes();
        return true;
    }
    return false;
}

// === Recuadro "Cambios realizados por la IA" ===
// Se le pide al modelo que, DESPUÉS del informe, agregue un bloque entre
// <<<CAMBIOS>>> y <<<FIN_CAMBIOS>>> enumerando lo que cambió respecto del dictado.
// Ese bloque se separa del informe por código (nunca llega al textarea, al Word
// ni al historial) y se muestra en el recuadro #ai-changes-panel.
const INSTRUCCION_CAMBIOS = `

### REGISTRO DE CAMBIOS (OBLIGATORIO — VA DESPUÉS DEL INFORME Y SE ELIMINA AUTOMÁTICAMENTE):
Cuando termines el informe COMPLETO, agrega al final una línea que diga exactamente <<<CAMBIOS>>>, luego enumera cada modificación de CONTENIDO que hiciste respecto del dictado original (una por línea, cada línea empezando con "- "), y cierra con una línea que diga exactamente <<<FIN_CAMBIOS>>>.
Registra: palabras o términos corregidos (formato: "dictado" → "escrito"), cualquier número de diente que haya quedado distinto al dictado (recuerda: está PROHIBIDO cambiar la nomenclatura dictada, p. ej. pasar "Diente 8" a "Diente 1.1"), texto dictado que omitiste o no incluiste, texto que agregaste y que no estaba dictado, frases movidas a otra sección.
NO registres: mayúsculas, puntuación, saltos de línea, encabezados/estructura de la plantilla, ni campos del encabezado completados con su valor por defecto (fecha actual, "Dr(a). Tratante", "Sin antecedentes entregados").
Sé breve y concreto (máximo 25 líneas). Si no hubo cambios de contenido escribe solo "- Sin cambios de contenido".
Este bloque NO es parte del informe: jamás lo mezcles dentro del texto del informe ni lo pongas antes de él.`;

// === Bloqueo de nomenclatura dental dictada ===
// Algunos modelos, de vez en cuando, "traducen" los dientes dictados como enteros
// (sistema Nacional/Universal 1-32: "diente 8") a FDI con punto ("1.1"). Aquí se detecta
// por código en qué formato vienen los dientes del dictado para (1) recordárselo al
// modelo con los números concretos y (2) avisar en el recuadro si igual los cambió.
// Es conservador: ante cualquier señal de dientes dictados con punto, no hace nada.
function detectarNomenclaturaDictado(dictado) {
    const res = { enteros: [], soloEnteros: false };
    const t = dictado || '';
    if (!t) return res;
    const num = '(?:\\d|un|uno|dos|tres|cuatro|cinco|seis|siete|ocho)';
    const hayDecimal = /\b[1-8]\.[1-8]\b/.test(t)
        || new RegExp('\\b' + num + '\\s+punto\\s+' + num + '\\b', 'i').test(t);
    const ambiguo = /\b(?:dientes?|piezas?)\s+\d\s+\d\b/i.test(t); // "diente 1 6": no se sabe si es 16 o 1.6
    const vistos = new Set();
    const reLista = /\b(?:dientes?|piezas?)\s+(\d{1,2}(?:\s*(?:,|-|y|e|al)\s*\d{1,2})*)(?![\d.,]*\d)/gi;
    let mm;
    while ((mm = reLista.exec(t)) !== null) {
        (mm[1].match(/\d{1,2}/g) || []).forEach(n => {
            const v = parseInt(n, 10);
            if (v >= 1 && v <= 85) vistos.add(String(v));
        });
    }
    res.enteros = [...vistos];
    res.soloEnteros = res.enteros.length > 0 && !hayDecimal && !ambiguo;
    return res;
}

// Bloque dinámico para el prompt (va en la parte NO cacheada, junto a la fecha).
function instruccionNomenclatura(dictado) {
    try {
        const d = detectarNomenclaturaDictado(dictado);
        if (!d.soloEnteros) return '';
        const lista = d.enteros.slice(0, 40).join(', ');
        const ej = d.enteros[0];
        return `\n\n### DATO DEL SISTEMA — NOMENCLATURA DENTAL DE ESTE DICTADO (PRIORIDAD MÁXIMA):\nEn este dictado los dientes vienen como números ENTEROS, sin punto decimal (detectados: ${lista}). Escríbelos en el informe EXACTAMENTE con esos mismos números (ej. "Diente ${ej}:"), incluido el TIPO DE ESTUDIO. Está TERMINANTEMENTE PROHIBIDO convertirlos, traducirlos o "reinterpretarlos" a FDI con punto (X.X): en este informe NO debe aparecer ningún diente escrito con formato X.X.`;
    } catch (e) {
        console.warn('No se pudo detectar la nomenclatura del dictado:', e);
        return '';
    }
}

function extraerCambiosIA(texto) {
    const res = { informe: texto || '', cambios: null };
    if (!texto) return res;
    const re = /<<<\s*CAMBIOS\s*>>>([\s\S]*?)(?:<<<\s*FIN_CAMBIOS\s*>>>|$)/i;
    const m = texto.match(re);
    if (!m) return res; // el modelo no devolvió el bloque: el informe queda igual
    res.informe = texto.replace(re, '').replace(/<<<\s*FIN_CAMBIOS\s*>>>/gi, '').trim();
    res.cambios = m[1]
        .split(/\r?\n/)
        .map(l => l.replace(/^\s*(?:[-*•·]|\d+[.)])\s*/, '').trim())
        .filter(l => l && !/^`{3}/.test(l));
    return res;
}

function ocultarPanelCambios() {
    const panel = document.getElementById('ai-changes-panel');
    if (panel) panel.classList.add('hidden');
    ocultarTranscripcionCruda();
}

// === Recuadro "Transcripción original (sin procesar)" ===
// Muestra bajo el informe lo que transcribió el motor STT antes de pasar por la IA,
// para comparar lo que se escucha con lo que se transcribió y con lo que dejó la IA.
function ocultarTranscripcionCruda() {
    const p = document.getElementById('raw-transcript-panel');
    if (p) p.classList.add('hidden');
}

function mostrarTranscripcionCruda(informe) {
    _ultimoInformeIA = informe || '';
    const p = document.getElementById('raw-transcript-panel');
    const t = document.getElementById('raw-transcript-text');
    if (!p || !t || !_transcripcionCruda) return;
    t.textContent = _transcripcionCruda; // textContent: nunca se interpreta como HTML
    p.classList.remove('hidden');
}

document.getElementById('raw-transcript-close')?.addEventListener('click', ocultarTranscripcionCruda);
document.getElementById('raw-transcript-toggle')?.addEventListener('click', () => {
    document.getElementById('raw-transcript-panel')?.classList.toggle('collapsed');
});
document.getElementById('raw-transcript-copy')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
        await navigator.clipboard.writeText(_transcripcionCruda || '');
        btn.style.color = '#4ade80';
        setTimeout(() => { btn.style.color = ''; }, 1200);
    } catch (err) { console.warn('No se pudo copiar la transcripción original:', err); }
});

function mostrarPanelCambios(cambios, dictado, informe) {
    if (window.GTXRevisorIA) window.GTXRevisorIA.prefetch(dictado);
    mostrarTranscripcionCruda(informe);
    const panel = document.getElementById('ai-changes-panel');
    const lista = document.getElementById('ai-changes-list');
    const titulo = document.getElementById('ai-changes-title');
    if (!panel || !lista) return;
    try {
        lista.innerHTML = '';
        const items = [];

        // 1) Verificación por código (no depende del modelo): dientes del dictado ausentes en el informe
        const re = /\b[1-8]\.[1-8]\b/g;
        const enInf = new Set((informe || '').match(re) || []);
        const faltan = [...new Set((dictado || '').match(re) || [])].filter(d => !enInf.has(d)).sort();
        if (faltan.length) items.push({ tipo: 'alerta', texto: 'Dientes dictados que NO aparecen en el informe: ' + faltan.join(', ') });

        // 1b) Verificación por código: el dictado venía en números enteros y el informe trae dientes X.X
        const nomen = detectarNomenclaturaDictado(dictado);
        if (nomen.soloEnteros) {
            const fdiEnInforme = [...enInf].sort();
            if (fdiEnInforme.length) items.push({ tipo: 'alerta', texto: 'CAMBIO DE NOMENCLATURA: dictaste los dientes como números enteros (' + nomen.enteros.join(', ') + ') y el informe los trae en FDI con punto (' + fdiEnInforme.join(', ') + '). Corrígelos o vuelve a procesar el dictado.' });
        }

        // 1c) Correcciones automáticas hechas por código (rangos, nomenclatura, bite-wing)
        (_avisosPostProceso || []).forEach(t => items.push({ tipo: 'cambio', texto: '[Corregido automáticamente] ' + t }));

        // 1d) Verificaciones por código: hallazgos negativos omitidos y estudios faltantes en TIPO DE ESTUDIO
        verificarContenidoDictado(dictado, informe).forEach(t => items.push({ tipo: 'alerta', texto: t }));

        // 2) Lista que reporta la IA
        if (cambios === null) {
            items.push({ tipo: 'info', texto: 'El modelo no entregó la lista de cambios en este procesamiento.' });
        } else {
            const reales = cambios.filter(c => !/^sin cambios/i.test(c));
            if (!reales.length) items.push({ tipo: 'ok', texto: 'Sin cambios de contenido respecto del dictado.' });
            reales.forEach(c => items.push({ tipo: /omit|no incluid|elimin|agregu|añad|invent/i.test(c) ? 'alerta' : 'cambio', texto: c }));
        }

        items.forEach(it => {
            const li = document.createElement('li');
            li.className = 'ai-change-' + it.tipo;
            li.textContent = it.texto; // textContent: nunca se interpreta como HTML
            lista.appendChild(li);
        });
        const nCambios = items.filter(i => i.tipo === 'cambio' || i.tipo === 'alerta').length;
        if (titulo) titulo.textContent = nCambios ? `Cambios realizados por la IA (${nCambios})` : 'Cambios realizados por la IA';
        panel.classList.remove('hidden');
    } catch (e) {
        console.warn('No se pudo mostrar el recuadro de cambios:', e);
    }
}

document.getElementById('ai-changes-close')?.addEventListener('click', () => document.getElementById('ai-changes-panel')?.classList.add('hidden'));

// === Lógica de Generación de Archivo Word (.docx) ===

// Red de seguridad determinista: detecta dientes (formato FDI X.X) presentes en el
// dictado que la IA omitió en el informe, y avisa al usuario para que los revise.
function avisarDientesOmitidos(dictado, informe) {
    try {
        const re = /\b[1-8]\.[1-8]\b/g;
        const enDictado = new Set((dictado || '').match(re) || []);
        const enInforme = new Set((informe || '').match(re) || []);
        const faltantes = [...enDictado].filter(d => !enInforme.has(d)).sort();
        if (faltantes.length === 0) return;

        // Los temporales (primer dígito 5-8) son el caso crítico: Haiku tiende a
        // "normalizarlos" a su diente permanente (ej. 7.5 -> 3.5). Se destacan aparte.
        const temporales = faltantes.filter(d => /^[5-8]\./.test(d));
        let msg = "⚠️ POSIBLE OMISIÓN DE DIENTES\n\n" +
                  "Estos dientes estaban en el dictado pero NO aparecen en el informe generado:\n\n" +
                  faltantes.join(",  ");
        if (temporales.length > 0) {
            msg += "\n\n🦷 OJO con el/los diente(s) TEMPORAL(ES) " + temporales.join(", ") +
                   ": revisa que la IA no los haya cambiado por su permanente (ej. 7.5 → 3.5). " +
                   "Deben aparecer tal cual los dictaste.";
        }
        msg += "\n\nRevisa el informe o vuelve a procesar.";
        alert(msg);
    } catch (e) {
        console.warn("No se pudo verificar omisión de dientes:", e);
    }
}

// ===== Contador de informes procesados (diario y mensual, guardado en localStorage) =====
function _fechaClavesContador() {
    const d = new Date();
    const dia = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { dia, mes: dia.slice(0, 7) };
}
function _leerContadorInformes() {
    let c;
    try { c = JSON.parse(localStorage.getItem('contador_informes') || '{}'); } catch (e) { c = {}; }
    const { dia, mes } = _fechaClavesContador();
    if (c.dia !== dia) { c.dia = dia; c.nDia = 0; }   // cambió el día -> reinicia el conteo diario
    if (c.mes !== mes) { c.mes = mes; c.nMes = 0; }   // cambió el mes -> reinicia el conteo mensual
    return c;
}
function actualizarContadorUI() {
    const c = _leerContadorInformes();
    localStorage.setItem('contador_informes', JSON.stringify(c));
    const ed = document.getElementById('cont-dia');
    const em = document.getElementById('cont-mes');
    if (ed) ed.textContent = c.nDia || 0;
    if (em) em.textContent = c.nMes || 0;
}
function incrementarContadorInformes() {
    const c = _leerContadorInformes();
    c.nDia = (c.nDia || 0) + 1;
    c.nMes = (c.nMes || 0) + 1;
    localStorage.setItem('contador_informes', JSON.stringify(c));
    actualizarContadorUI();
}

// Función para decodificar base64 a ArrayBuffer
function base64ToArrayBuffer(base64) {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
}

// === Lógica para Generar Word (.docx) ===
const generateWordBtn = document.getElementById('generate-word-btn');
const templateSelect = document.getElementById('template-select');

// Elementos del Gestor de Plantillas
const manageTemplatesBtn = document.getElementById('manage-templates-btn');
const templateModal = document.getElementById('template-modal');
const closeTemplateBtn = document.getElementById('close-template-btn');
const uploadTemplateBtn = document.getElementById('upload-template-btn');
const templateFileInput = document.getElementById('template-file-input');
const templateListBody = document.getElementById('template-list-body');

function updateTemplateUI() {
    // Actualizar Select
    const currentVal = templateSelect.value;
    templateSelect.innerHTML = '';
    const templates = templateManager.getAllTemplates();
    
    Object.entries(templates).forEach(([id, data]) => {
        const option = document.createElement('option');
        option.value = id;
        option.textContent = data.name + (data.isModified ? ' (Modificada)' : '');
        templateSelect.appendChild(option);
    });
    if (currentVal && templates[currentVal]) {
        templateSelect.value = currentVal;
    }

    // Actualizar Lista en Modal
    templateListBody.innerHTML = '';
    Object.entries(templates).forEach(([id, data]) => {
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid var(--glass-border)';
        tr.innerHTML = `
            <td style="padding: 8px;">
                <span id="name-text-${id}">${data.name}</span>
                ${data.isDefault ? `<span style="font-size: 0.7rem; opacity: 0.6; margin-left: 5px;">${data.isModified ? '(Modificada)' : '(Protegida)'}</span>` : ''}
            </td>
            <td style="padding: 8px; text-align: center; display: flex; gap: 8px; justify-content: center;">
                <button class="icon-btn download-template-btn" data-id="${id}" title="Descargar .docx" style="color: #34d399;"><i data-lucide="download"></i></button>
                <button class="icon-btn rename-template-btn" data-id="${id}" title="Renombrar" style="color: #60a5fa;"><i data-lucide="edit-2"></i></button>
                <button class="icon-btn update-file-btn" data-id="${id}" title="Actualizar Archivo" style="color: #a78bfa;"><i data-lucide="upload"></i></button>
                ${data.isDefault ? 
                    (data.isModified ? `<button class="icon-btn delete-template-btn" data-id="${id}" title="Restaurar Original" style="color: #fbbf24;"><i data-lucide="rotate-ccw"></i></button>` : '') 
                    : `<button class="icon-btn delete-template-btn" data-id="${id}" title="Eliminar" style="color: #ef4444;"><i data-lucide="trash-2"></i></button>`
                }
            </td>
        `;
        templateListBody.appendChild(tr);
    });
    
    lucide.createIcons();

    // Eventos de Descargar
    document.querySelectorAll('.download-template-btn').forEach(btn => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-id');
            const template = templateManager.getTemplate(id);
            if (!template || !template.base64) {
                alert('No se encontró el archivo de esta plantilla para descargar.');
                return;
            }
            try {
                const arrayBuffer = base64ToArrayBuffer(template.base64);
                const blob = new Blob([arrayBuffer], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                const safeName = (template.name || 'plantilla').replace(/[^a-z0-9áéíóúñ _-]/gi, '').trim() || 'plantilla';
                a.download = `${safeName}.docx`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            } catch (err) {
                alert('Error al descargar la plantilla: ' + err.message);
            }
        };
    });

    // Eventos de Renombrar
    document.querySelectorAll('.rename-template-btn').forEach(btn => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-id');
            const template = templateManager.getTemplate(id);
            const newName = prompt('Nuevo nombre para la plantilla:', template.name);
            if (newName && newName.trim()) {
                templateManager.renameTemplate(id, newName.trim());
                updateTemplateUI();
            }
        };
    });

    // Eventos de Actualizar Archivo
    const replaceInput = document.getElementById('replace-template-input');
    let currentReplaceId = null;

    document.querySelectorAll('.update-file-btn').forEach(btn => {
        btn.onclick = () => {
            currentReplaceId = btn.getAttribute('data-id');
            replaceInput.click();
        };
    });

    replaceInput.onchange = async (e) => {
        if (!currentReplaceId || !e.target.files[0]) return;
        try {
            await templateManager.updateTemplateFile(currentReplaceId, e.target.files[0]);
            alert('Archivo actualizado correctamente.');
            updateTemplateUI();
        } catch (err) {
            alert('Error al actualizar archivo: ' + err.message);
        }
        replaceInput.value = '';
        currentReplaceId = null;
    };

    // Eventos de Eliminar/Restaurar
    document.querySelectorAll('.delete-template-btn').forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            const id = e.currentTarget.getAttribute('data-id');
            const template = templateManager.getTemplate(id);
            const action = template.isDefault ? 'restaurar la versión original de' : 'eliminar';
            
            if (confirm(`¿Estás seguro de ${action} "${template.name}"?`)) {
                templateManager.deleteTemplate(id);
                updateTemplateUI();
            }
        };
    });

    if (typeof togglePdfButton === 'function') togglePdfButton();
}

if (manageTemplatesBtn) {
    manageTemplatesBtn.onclick = () => {
        updateTemplateUI();
        templateModal.classList.remove('hidden');
    };
}

if (closeTemplateBtn) closeTemplateBtn.onclick = () => templateModal.classList.add('hidden');
if (uploadTemplateBtn) uploadTemplateBtn.onclick = () => templateFileInput.click();

if (templateFileInput) {
    templateFileInput.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        try {
            await templateManager.addTemplate(file.name, file);
            updateTemplateUI();
            alert('Plantilla subida con éxito.');
        } catch (err) {
            alert('Error al subir plantilla: ' + err.message);
        }
        templateFileInput.value = '';
    };
}

// === Lógica de Generación de Documentos ===
const generatePdfBtn = document.getElementById('generate-pdf-btn');

function togglePdfButton() {
    const templateId = templateSelect.value;
    const templateData = templateManager.getTemplate(templateId);
    if (templateData && templateData.name.toUpperCase().includes("PLANTILLA MP")) {
        generatePdfBtn.style.display = 'flex';
    } else {
        generatePdfBtn.style.display = 'none';
    }
}

templateSelect.addEventListener('change', togglePdfButton);

// Función común para ajustar encabezados si el estudio es Set Total y no Panorámica
function adjustHeadersForSetTotal(text) {
    if (!text) return text;
    const estudioMatch = text.match(/TIPO\s+DE\s+ESTUDIO\s*:\s*([^\n\r]+)/i);
    if (estudioMatch && estudioMatch[1]) {
        const estudio = estudioMatch[1].toLowerCase();
        if (estudio.includes("set total") && !estudio.includes("panorámica") && !estudio.includes("panoramica")) {
            text = text.replace(/^\s*maxilar\s*:/gmi, "ARCADA SUPERIOR:");
            text = text.replace(/^\s*(mandíbula|mandibula)\s*:/gmi, "ARCADA INFERIOR:");
        }
    }
    return text;
}

// === Bloque de parámetros técnicos CBCT (solo plantilla QUILLOTA 3D) ===
// Los valores (Planmeca Romexis, FOV 80x80x50, etc.) son del equipo de la sucursal
// Quillota, así que el bloque SOLO va en los Cone Beam con plantilla QUILLOTA 3D.
// - Plantilla QUILLOTA 3D: se fuerza el bloque estándar justo después de TIPO DE ESTUDIO
//   (el modelo a veces lo omite o pone "Sin especificar").
// - Cualquier otra plantilla: se ELIMINA el bloque aunque el modelo lo haya escrito
//   (el prompt trae el bloque en sus ejemplos y el modelo tiende a copiarlo).
// Se re-aplica al cambiar de plantilla con un informe ya generado en el editor.
//
// Si cambian los valores del equipo (FOV, vóxel, etc.), edítalos aquí:
const CBCT_PARAM_LINES = [
    "-\tParámetros de exposición: 90,0 Kv; 14,0 mA; 15,004 s; 1251 mGy x cm2.",
    "-\tTamaño de campo de visión (FOV): 80 mm x 80 mm x 50 mm.",
    "-\tTamaño de vóxel: 0,15 mm isotrópico (150 µm x 150 µm x 150 µm).",
    "-\tSe reconstruye la adquisición volumétrica mediante software Planmeca Romexis ®.",
    "-\tPanorex y cortes paraxiales",
    "-\tCortes paraxiales: espesor 1,0 mm; distanciamiento {D} mm."
];
// Distanciamiento por defecto si el dictado no menciona intervalo/distanciamiento:
const CBCT_DIST_DEFAULT = "1,0";
// Plantillas (id) que llevan el bloque técnico en los Cone Beam:
const PLANTILLAS_CON_BLOQUE_CBCT = ['QUILLOTA_3D'];
// Último dictado procesado: para recuperar el distanciamiento si se cambia de plantilla después.
let _ultimoDictadoCBCT = "";

function plantillaLlevaBloqueCBCT(templateId) {
    return PLANTILLAS_CON_BLOQUE_CBCT.includes(templateId);
}

function ensureCBCTParams(text, dictado = "", templateId = (typeof templateSelect !== 'undefined' && templateSelect ? templateSelect.value : "")) {
    if (!text) return text;

    // 1. ¿El estudio es Cone-Beam? (se busca en la línea TIPO DE ESTUDIO)
    const estudioMatch = text.match(/TIPO\s+DE\s+ESTUDIO\s*:\s*([^\n\r]+)/i);
    if (!estudioMatch) return text;
    if (!/cone[\s-]*beam|cbct/i.test(estudioMatch[1])) return text;

    // 2. Distanciamiento: es el ÚNICO valor variable del bloque. Se toma del dictado
    //    (palabras clave "distanciamiento"/"intervalo") o el valor por defecto. Se calcula
    //    ANTES de tocar el texto, para poder leerlo aunque el modelo ya lo hubiera escrito.
    let dist = CBCT_DIST_DEFAULT;
    const distMatch = (dictado + "\n" + text).match(/(?:distanciamiento|intervalo)\s*(?:de\s*)?(\d+(?:[.,]\d+)?)\s*mm/i);
    if (distMatch) dist = distMatch[1].replace(".", ",");

    // 3. Quitar SIEMPRE las líneas del bloque que haya escrito el modelo (con o sin viñeta).
    //    Se reconocen por cómo EMPIEZAN, frases que no aparecen en los hallazgos clínicos.
    const isParamLine = (l) => /^\s*(?:[-–—•*]\s*)?(par[aá]metros de exposici[oó]n|tama[ñn]o de campo de visi[oó]n|tama[ñn]o de v[oó]xel|se reconstruye la adquisici[oó]n volum[eé]trica|panorex y cortes paraxiales|cortes paraxiales\s*:)/i.test(l)
        || /^\s*[-–—•*]\s*.*(\bFOV\b|software\s+planmeca|romexis)/i.test(l);
    const lines = text.split("\n").filter(l => !isParamLine(l));

    // 4. Sin plantilla QUILLOTA 3D: el informe queda sin bloque.
    if (!plantillaLlevaBloqueCBCT(templateId)) return lines.join("\n");

    // 5. QUILLOTA 3D: insertar el bloque estándar justo después de la línea "TIPO DE ESTUDIO".
    const idx = lines.findIndex(l => /^\s*TIPO\s+DE\s+ESTUDIO/i.test(l));
    if (idx === -1) return text;
    const bloque = CBCT_PARAM_LINES.map(l => l.replace("{D}", dist)).join("\n");
    lines.splice(idx + 1, 0, bloque);
    console.info("[CBCT] Bloque de parámetros técnicos (QUILLOTA 3D) normalizado a los valores estándar del equipo. Verifica FOV/exposición/distanciamiento si el estudio no fue estándar.");
    return lines.join("\n");
}

// Al cambiar de plantilla con un informe Cone Beam ya en el editor, poner o quitar el bloque.
templateSelect.addEventListener('change', () => {
    try {
        const area = document.getElementById('transcription');
        if (!area || !area.value) return;
        const nuevo = normalizarSaltos(ensureCBCTParams(area.value, _ultimoDictadoCBCT, templateSelect.value));
        if (nuevo !== area.value) {
            area.value = nuevo;
            finalTranscript = nuevo;
            try { localStorage.setItem(AUTOSAVE_KEY, nuevo); } catch (e) { /* noop */ }
        }
    } catch (e) { console.warn('[CBCT] No se pudo ajustar el bloque al cambiar de plantilla:', e); }
});

// Normaliza el espaciado del informe en DOS pasos:
//  1) Colapsa TODA línea en blanco a un solo salto. Haiku tiende a meter una línea en
//     blanco entre cada hallazgo; dentro de un bloque el formato es single-spaced.
//  2) Reinserta UNA línea en blanco SOLO antes de cada encabezado de bloque mayor
//     (datos clínicos / impresión / arcadas), como en los informes de referencia y como
//     pidió el usuario. Es estructura FIJA, así que se hace por código y queda idéntico
//     con cualquier modelo (Haiku, Flash, etc.), sin depender de que el modelo lo respete.
// La verificación del eval ignora los saltos, así que esto solo cambia la presentación.
function normalizarSaltos(text) {
    if (!text) return text;
    let t = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    t = t.replace(/[ \t]+\n/g, "\n");   // quita espacios al final de cada línea
    t = t.replace(/\n{2,}/g, "\n");      // colapsa TODA línea en blanco -> un solo salto
    t = t.trim();

    // Encabezados que abren un bloque y deben llevar una línea en blanco por encima.
    // (QUE DESEA SABER y TIPO DE ESTUDIO NO van aquí: pertenecen al mismo bloque que
    // ANT. CLÍNICOS y van pegados a él.)
    const ES_ENCABEZADO_BLOQUE = /^\s*(ANT\.?\s+CL[IÍ]NICOS|EN BASE A LAS IM[AÁ]GENES|MAXILAR\s*:|MAND[IÍ]BULA\s*:|ARCADA\s+SUPERIOR\s*:|ARCADA\s+INFERIOR\s*:|ATM\s+DERECHA\s*:|ATM\s+IZQUIERDA\s*:)/i;
    const lineas = t.split("\n");
    const salida = [];
    for (let i = 0; i < lineas.length; i++) {
        if (i > 0 && ES_ENCABEZADO_BLOQUE.test(lineas[i]) && salida[salida.length - 1].trim() !== "") {
            salida.push("");   // línea en blanco de separación entre bloques
        }
        salida.push(lineas[i]);
    }
    return salida.join("\n");
}

// =====================================================================
// === Pre y post-proceso determinista del dictado / informe (oct-2026) ===
// =====================================================================

// Antes de mandar el dictado a la IA:
//  - "punto y coma" y "coma" dictados (el STT a veces los deja como palabra) -> ; y ,
//    ("coma de aparente carácter temporal" terminaba como "Cavidad o base de aparente...")
//  - Rangos de intensidad que el STT corta con un punto: "discreta. A marcada" -> "discreta a marcada".
function prepararDictadoParaIA(texto) {
    if (!texto) return texto;
    let t = texto;
    t = t.replace(/[ \t]*[,.]?[ \t]*\bpunto\s+y\s+coma\b[ \t]*[,.]?[ \t]*/gi, '; ');
    t = t.replace(/[ \t]*,?[ \t]*\bcoma\b[ \t]*,?[ \t]*/gi, ', ');
    const GRADO_INI = '(leve|levemente|discreta|discreto|moderada|moderado|marcada|marcado|incipiente|superficial|parcial)';
    const GRADO_FIN = '(?=(?:moderad|marcad|avanzad|sever|profund|dentinari|discret|franc|total)[a-záéíóú]*\\b)';
    t = t.replace(new RegExp('\\b' + GRADO_INI + '\\s*[.,;]\\s+a\\s+' + GRADO_FIN, 'gi'), '$1 a ');
    return t;
}

// Avisos generados por las redes de seguridad; se muestran en el recuadro de cambios.
let _avisosPostProceso = [];

function postProcesarInforme(texto, dictado) {
    _avisosPostProceso = [];
    let t = texto;
    try { t = quitarSeparacionBitewingNoDictada(t, dictado); } catch (e) { console.warn(e); }
    t = adjustHeadersForSetTotal(t);
    _ultimoDictadoCBCT = dictado || "";
    t = ensureCBCTParams(t, dictado);
    try { t = restaurarRangosDientes(t, dictado); } catch (e) { console.warn(e); }
    try { t = restaurarNomenclaturaEntera(t, dictado); } catch (e) { console.warn(e); }
    try { t = convertirFechaNacimientoAEdad(t); } catch (e) { console.warn(e); } // fecha de nacimiento dictada -> edad en años y meses
    t = normalizarSaltos(t);
    return t;
}

// =====================================================================
// FECHA DE NACIMIENTO -> EDAD (años y meses)
// Si en el encabezado se dicta la fecha de nacimiento ("Fecha de nacimiento 14 de marzo del 2010",
// "nacido el 14/03/2010", "F. nac.: 14-03-10"), se reemplaza esa línea por la edad calculada
// ("16 años, 07 meses") a la fecha del informe (la fecha del encabezado; si no hay, hoy).
// El cálculo lo hace el código, NO la IA (los modelos se equivocan en aritmética de fechas).
// =====================================================================
const _MESES_ES = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
const _RE_NACIMIENTO = /(?:fecha\s+(?:de\s+)?nacimiento|f(?:echa)?\.?\s*(?:de\s+)?nac(?:imiento)?\.?|nacid[oa]\s+(?:el\s+)?|naci[oó]\s+el\s+)\s*[:\-–]?\s*/i;

// Convierte "14/03/2010", "14-3-10", "14.03.2010", "14 de marzo del 2010", "1° de marzo de 2010" en {d,m,y}
function _parseFechaES(str) {
    if (!str) return null;
    const s = String(str).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/primero/g, '1').replace(/[º°]/g, '');
    let d, m, y;
    let r = s.match(/\b(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{2,4})\b/);
    if (r) { d = +r[1]; m = +r[2]; y = r[3]; }
    else {
        r = s.match(/\b(\d{1,2})\s+(?:de\s+)?([a-z]+),?\s+(?:de(?:l)?\s+)?(?:ano\s+)?(\d{2,4})\b/);
        if (!r || !_MESES_ES[r[2]]) return null;
        d = +r[1]; m = _MESES_ES[r[2]]; y = r[3];
    }
    if (y.length === 2) { // año de 2 dígitos: si queda en el futuro, es del siglo pasado
        const yy = +y, actual = new Date().getFullYear() % 100;
        y = yy <= actual ? 2000 + yy : 1900 + yy;
    } else y = +y;
    if (y < 1900 || m < 1 || m > 12 || d < 1 || d > 31) return null;
    const f = new Date(y, m - 1, d);
    if (f.getMonth() !== m - 1) return null; // ej. 31 de febrero
    return { d, m, y };
}

function _formatearEdad(nac, ref) {
    let anos = ref.y - nac.y;
    let meses = ref.m - nac.m;
    if (ref.d < nac.d) meses--;
    if (meses < 0) { anos--; meses += 12; }
    if (anos < 0 || anos > 120) return null;
    const mm = String(meses).padStart(2, '0') + (meses === 1 ? ' mes' : ' meses');
    if (anos === 0) return mm;
    return `${anos} ${anos === 1 ? 'año' : 'años'}, ${mm}`;
}

// ¿La plantilla tiene un campo de fecha de nacimiento? (entonces la fecha dictada se conserva y NO se pasa a edad)
const _cachePlantillaNac = new Map();
function plantillaPideFechaNacimiento(templateId) {
    try {
        const t = templateId && templateManager.getTemplate(templateId);
        if (!t || !t.base64) return false;
        const k = templateId + ':' + t.base64.length;
        if (!_cachePlantillaNac.has(k)) {
            const zip = new PizZip(base64ToArrayBuffer(t.base64));
            const txt = Object.keys(zip.files).filter(n => /^word\/(document|header\d*|footer\d*)\.xml$/.test(n))
                .map(n => zip.file(n).asText().replace(/<[^>]+>/g, '')).join(' ');
            _cachePlantillaNac.set(k, /\{\s*FECHA[ _](DE[ _])?NACIMIENTO\s*\}/i.test(txt));
        }
        return _cachePlantillaNac.get(k);
    } catch (e) { return false; }
}

function convertirFechaNacimientoAEdad(texto) {
    if (!texto || !_RE_NACIMIENTO.test(texto)) return texto;
    if (typeof templateSelect !== 'undefined' && templateSelect && plantillaPideFechaNacimiento(templateSelect.value)) return texto;
    const lineas = texto.split('\n');
    // Encabezado = líneas antes de ANT. CLÍNICOS / QUE DESEA SABER / TIPO DE ESTUDIO
    let fin = lineas.findIndex(l => /^\s*(ANT\.\s*CL[IÍ]NICOS|QUE DESEA SABER|TIPO DE ESTUDIO)/i.test(l));
    if (fin < 0) fin = Math.min(lineas.length, 6);

    const idxNac = [];
    for (let i = 0; i < fin; i++) if (_RE_NACIMIENTO.test(lineas[i])) idxNac.push(i);
    if (!idxNac.length) return texto;

    // Fecha de referencia: la fecha del informe en el encabezado (otra línea con fecha); si no hay, hoy.
    let ref = null;
    for (let i = 1; i < fin && !ref; i++) {
        if (idxNac.includes(i)) continue;
        if (/años|meses/i.test(lineas[i])) continue;
        ref = _parseFechaES(lineas[i]);
    }
    const hoy = new Date();
    if (!ref) ref = { d: hoy.getDate(), m: hoy.getMonth() + 1, y: hoy.getFullYear() };

    const yaHayEdad = lineas.slice(1, fin).some((l, k) => !idxNac.includes(k + 1) && /^\s*(edad\s*:?\s*)?\d{1,3}\s*(años|año|meses|mes)\b/i.test(l));
    const avisar = (msg) => { try { if (typeof _avisosPostProceso !== 'undefined') _avisosPostProceso.push(msg); } catch (e) { /* noop */ } };
    const borrar = [];

    idxNac.forEach(i => {
        const linea = lineas[i];
        const resto = linea.slice(linea.search(_RE_NACIMIENTO)).replace(_RE_NACIMIENTO, '');
        const nac = _parseFechaES(resto);
        if (!nac) { avisar(`No pude leer la fecha de nacimiento "${linea.trim()}". Escribe la edad manualmente.`); return; }
        const fNac = `${String(nac.d).padStart(2, '0')}/${String(nac.m).padStart(2, '0')}/${nac.y}`;
        if (yaHayEdad) {
            borrar.push(i);
            avisar(`Se dictó edad y fecha de nacimiento (${fNac}); se conservó la edad dictada.`);
            return;
        }
        const edad = _formatearEdad(nac, ref);
        if (!edad) { avisar(`Fecha de nacimiento ${fNac} fuera de rango respecto a la fecha del informe. Revísala.`); return; }
        lineas[i] = edad;
        avisar(`Edad calculada desde la fecha de nacimiento ${fNac}: ${edad} (al ${String(ref.d).padStart(2, '0')}/${String(ref.m).padStart(2, '0')}/${ref.y}).`);
    });
    return lineas.filter((_, i) => !borrar.includes(i)).join('\n');
}

// "Dientes 1.2 a 2.2" dictado como RANGO: si la IA lo dejó como "1.2 y 2.2", se restaura la "a".
function restaurarRangosDientes(informe, dictado) {
    if (!informe || !dictado) return informe;
    const D = '(?:[1-8]\\.\\d|\\d{1,2})';
    const re = new RegExp('\\b(?:zona\\s+)?(?:dientes?|piezas?)\\s+(' + D + ')\\s+(a|al)\\s+(' + D + ')\\b', 'gi');
    let m, t = informe;
    while ((m = re.exec(dictado)) !== null) {
        const [, x, con, y] = m;
        const yaEsta = new RegExp('\\b' + _escRe(x) + '\\s+(?:a|al)\\s+' + _escRe(y) + '\\b').test(t);
        if (yaEsta) continue;
        const reMal = new RegExp('(\\b(?:zona\\s+)?(?:dientes?|piezas?)\\s+' + _escRe(x) + ')\\s*(?:y|-|,)\\s*(' + _escRe(y) + ')\\b', 'gi');
        const antes = t;
        t = t.replace(reMal, `$1 ${con.toLowerCase()} $2`);
        if (t !== antes) _avisosPostProceso.push(`Rango restaurado: "${x} ${con} ${y}" (la IA lo había cambiado a "${x} y ${y}").`);
    }
    return t;
}

// Si el dictado venía SOLO con dientes enteros (12, 18, 30...) y la IA igual escribió
// X.X dentro de una referencia de diente (ej. "Dientes 1.2 y 1.8"), se devuelven a enteros
// cuando la concatenación de dígitos es un número dictado (1.2 -> 12, 3.0 -> 30).
function restaurarNomenclaturaEntera(informe, dictado) {
    if (!informe) return informe;
    const nomen = detectarNomenclaturaDictado(dictado);
    if (!nomen.soloEnteros) return informe;
    const enteros = new Set(nomen.enteros);
    const cambios = [];
    const reRef = /(\b(?:zona\s+)?(?:dientes?|piezas?)\s+)([1-8]\.\d(?:\s*(?:,|-|y|e|a|al)\s*[1-8]\.\d)*)/gi;
    const out = informe.replace(reRef, (m, pre, lista) => pre + lista.replace(/\b([1-8])\.(\d)\b/g, (x, a, b) => {
        const n = String(parseInt(a + b, 10));
        if (enteros.has(n)) { cambios.push(`${x}→${n}`); return n; }
        return x;
    }));
    if (cambios.length) _avisosPostProceso.push('Nomenclatura restaurada a la dictada (la IA la había pasado a FDI): ' + [...new Set(cambios)].join(', ') + '.');
    return out;
}

// La IA a veces separa la bite-wing en DERECHA/IZQUIERDA sin que se haya dictado.
// Si el dictado no menciona ningún lado, se quitan esos subtítulos (los hallazgos quedan en una sola lista).
function quitarSeparacionBitewingNoDictada(informe, dictado) {
    if (!informe || !dictado) return informe;
    if (/derech|izquierd/i.test(dictado)) return informe;
    const reTit = /^\s*BITE[\s-]?WING\s+(?:DERECHA|IZQUIERDA)\b[^\n]*:\s*$/i;
    const lineas = informe.split('\n');
    if (!lineas.some(l => reTit.test(l))) return informe;
    _avisosPostProceso.push('Se quitaron los subtítulos BITE-WING DERECHA/IZQUIERDA: no dictaste separación por lado.');
    return lineas.filter(l => !reTit.test(l)).join('\n');
}

// Verificaciones (solo avisan) que se muestran en el recuadro de cambios.
function verificarContenidoDictado(dictado, informe) {
    const avisos = [];
    const nd = _normDict(dictado), ni = _normDict(informe);
    if (!nd || !ni) return avisos;

    // 1) Hallazgos negativos dictados ("no se observan caries proximales") que la IA omitió.
    const reNeg = /\bno\s+se\s+observa(n)?\s+([a-zñ]+)(?:\s+([a-zñ]+))?(?:\s+([a-zñ]+))?/g;
    const vistos = new Set();
    let m;
    while ((m = reNeg.exec(nd)) !== null) {
        const palabras = [m[2], m[3], m[4]].filter(Boolean);
        const frase = 'no se observa' + (m[1] || '') + ' ' + palabras.join(' ');
        if (vistos.has(frase)) continue;
        vistos.add(frase);
        const clave = palabras.slice(0, 2).map(_escRe).join('\\s+');
        if (!new RegExp('no\\s+se\\s+observan?\\s+' + clave).test(ni)) {
            avisos.push(`Hallazgo negativo dictado que NO aparece en el informe: "${frase}…"`);
        }
    }

    // 2) Estudios dictados que no quedaron en TIPO DE ESTUDIO.
    //    Las menciones dentro de una sugerencia ("se sugiere complementar con radiografía periapical
    //    del diente 3.6") NO son estudios realizados: esa frase se ignora hasta el punto o punto y coma.
    const tipo = _normDict(((informe || '').match(/TIPO\s+DE\s+ESTUDIO\s*:\s*([^\n\r]+)/i) || [])[1] || '');
    const ndEstudios = nd.replace(/\b(?:suger|sugier|recomend|recomiend|complement|aconsej|solicit|deriv|control(?:ar)?\s+con)[a-z]*[^.;]{0,200}/g, ' ');
    if (tipo) {
        const ESTUDIOS = [
            ['Radiografía Panorámica', /panoramica/, /panoramica/],
            ['Bite-Wing', /bite[\s-]?wing|bitewing|baitwing/, /bite[\s-]?wing/],
            ['Periapical', /radiografias?\s+periapical|periapical(?:es)?\s+(?:de\s+)?(?:los\s+|las\s+)?(?:dientes?|piezas?|incisivos|caninos|premolares|molares)/, /periapical/],
            ['Cone Beam / CBCT', /cone[\s-]?beam|cbct|tomografia/, /cone[\s-]?beam|cbct|tomografia/],
            ['Telerradiografía', /tele\s*rradiografia|teleradiografia/, /tele\s*rr?adiografia/],
            ['Set Total', /set\s+total/, /set\s+total/]
        ];
        ESTUDIOS.forEach(([nombre, enDictado, enTipo]) => {
            if (enDictado.test(ndEstudios) && !enTipo.test(tipo)) {
                avisos.push(`TIPO DE ESTUDIO: dictaste "${nombre}" pero no aparece en el tipo de estudio. Revísalo.`);
            }
        });
    }
    return avisos;
}

// Función común para preparar el documento procesado
async function prepareDocument() {
    let text = transcriptionArea.value.trim();
    if (!text) {
        alert("Primero dicta o escribe un informe.");
        return null;
    }

    // Auto-ajustar encabezados si corresponde a un Set Total + convertir fecha de nacimiento dictada en edad
    let adjustedText = adjustHeadersForSetTotal(text);
    try { adjustedText = convertirFechaNacimientoAEdad(adjustedText); } catch (e) { console.warn(e); }
    if (adjustedText !== text) {
        text = adjustedText;
        transcriptionArea.value = text;
        finalTranscript = text;
        localStorage.setItem(AUTOSAVE_KEY, text);
    }

    // Revisor clínico: alertas antes de generar (no cambia el texto; el usuario decide)
    if (window.GTXRevisor) {
        const seguir = await window.GTXRevisor.revisar(text);
        if (!seguir) return null;
        text = transcriptionArea.value.trim();   // pudo cambiar con "Aplicar" del revisor
        finalTranscript = text;
    }

    return construirDocumento(text, templateSelect.value);
}

/**
 * Genera el Word a partir de un texto y una plantilla, sin leer ni tocar el editor.
 * Lo usa prepareDocument y también la revisión de tanda (tanda.js) para regenerar un
 * informe corregido. Con { silencioso: true } no muestra alert: lanza el error.
 */
async function construirDocumento(text, templateId, opciones = {}) {
    const avisar = (msg) => { if (opciones.silencioso) throw new Error(msg); alert(msg); };
    const templateData = templateManager.getTemplate(templateId);

    if (!templateData) {
        avisar("Selecciona una plantilla válida.");
        return null;
    }

    // Estructura de datos para la plantilla
    const dictValues = {
        PACIENTE: "Paciente",
        EDAD: "",
        DOCTOR: "",
        FECHA: "",
        ANTECEDENTES: "Sin antecedentes entregados",
        MOTIVO: "Sin antecedentes entregados",
        ESTUDIO: "",
        DIAGNOSTICO: text,
        INFORME: text      
    };

    const lines = text.split('\n').map(l => l.trim());
    const headerLines = [];
    for (const line of lines) {
        if (!line) continue;
        if (line.match(/^ANT\.\s*CLÍNICOS/i) || line.match(/^QUE DESEA SABER/i) || line.match(/^TIPO DE ESTUDIO/i)) {
            break;
        }
        headerLines.push(line);
    }

    if (headerLines.length > 0) {
        // Primera línea siempre es el paciente
        let rawName = headerLines[0].toLowerCase();
        dictValues.PACIENTE = rawName.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        
        // Fecha de nacimiento (plantillas con el campo {FECHA DE NACIMIENTO}, p. ej. Lo Fontecilla):
        // la línea "Fecha de nacimiento: DD/MM/AAAA" va a su campo y no se confunde con la fecha del informe
        const _sinNacimiento = [];
        headerLines.slice(1).forEach(line => {
            if (_RE_NACIMIENTO.test(line) && !dictValues.FECHA_NACIMIENTO) {
                const resto = line.slice(line.search(_RE_NACIMIENTO)).replace(_RE_NACIMIENTO, '').trim();
                const f = _parseFechaES(resto);
                dictValues.FECHA_NACIMIENTO = f ? `${String(f.d).padStart(2, '0')}/${String(f.m).padStart(2, '0')}/${f.y}` : resto;
            } else _sinNacimiento.push(line);
        });

        // Procesar las líneas restantes buscando patrones (Edad, Doctor, Fecha)
        const remainingLines = _sinNacimiento;
        remainingLines.forEach((line, index) => {
            const l = line.toLowerCase();
            // Detectar Fecha: busca meses o formato de fecha
            const isDate = l.match(/\d{1,2}\s+de\s+[a-z]+/i) || 
                           l.match(/\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}/) || 
                           l.match(/enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre/i);
            
            // Detectar Edad: busca "años" o "meses"
            const isAge = l.includes('años') || l.includes('meses') || l.match(/^\d+\s*(años|meses)/i);
            
            // Detectar Doctor: busca Dr, Dra o Tratante
            const isDoctor = l.includes('dr') || l.includes('dra') || l.includes('tratante');

            if (isDate && !dictValues.FECHA) {
                dictValues.FECHA = line;
            } else if (isAge && !dictValues.EDAD) {
                dictValues.EDAD = line;
            } else if (isDoctor && !dictValues.DOCTOR) {
                dictValues.DOCTOR = line;
            } else {
                // Fallback por posición si no se detectó nada específico
                if (index === 0 && !dictValues.EDAD) dictValues.EDAD = line;
                else if (index === 1 && !dictValues.DOCTOR) dictValues.DOCTOR = line;
                else if (index === 2 && !dictValues.FECHA) dictValues.FECHA = line;
            }
        });
    }

    // Fallback: Si no se detectó fecha en el dictado, usar la fecha de hoy
    if (!dictValues.FECHA) {
        const now = new Date();
        const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
        dictValues.FECHA = `${now.getDate()} de ${months[now.getMonth()]} del ${now.getFullYear()}`;
    }

    // Alias de campos que usan algunas plantillas (Lo Fontecilla / Schilling): "Fecha de Examen" = fecha del informe
    const _fnac = dictValues.FECHA_NACIMIENTO || "";
    Object.assign(dictValues, {
        'FECHA DE NACIMIENTO': _fnac, 'FECHA NACIMIENTO': _fnac, FECHA_NACIMIENTO: _fnac, FECHA_DE_NACIMIENTO: _fnac,
        'FECHA DE EXAMEN': dictValues.FECHA, 'FECHA EXAMEN': dictValues.FECHA, FECHA_EXAMEN: dictValues.FECHA, FECHA_DE_EXAMEN: dictValues.FECHA,
    });

    // Fallback: Si no se detectó doctor en el dictado, usar "Dr(a). Tratante" (nunca inventar un nombre)
    if (!dictValues.DOCTOR) {
        dictValues.DOCTOR = "Dr(a). Tratante";
    }

    // Extraer bloques de texto (ahora multilínea para capturar parámetros de exposición, etc.)
    const antMatch = text.match(/ANT\. CLÍNICOS\s*:\s*([\s\S]+?)(?=\nQUE DESEA SABER|\nTIPO DE ESTUDIO|\nEn base a las imágenes|$)/i);
    if (antMatch && antMatch[1]) dictValues.ANTECEDENTES = antMatch[1].trim();

    const motivoMatch = text.match(/QUE DESEA SABER\s*:\s*([\s\S]+?)(?=\nTIPO DE ESTUDIO|\nEn base a las imágenes|$)/i);
    if (motivoMatch && motivoMatch[1]) dictValues.MOTIVO = motivoMatch[1].trim();

    const estudioMatch = text.match(/TIPO DE ESTUDIO\s*:\s*([\s\S]+?)(?=\nEn base a las imágenes|$)/i);
    if (estudioMatch && estudioMatch[1]) dictValues.ESTUDIO = estudioMatch[1].trim();

    const diagMatch = text.split(/impresión diagnóstica es la siguiente:/i);
    if (diagMatch.length > 1) {
        const diagText = diagMatch.slice(1).join("impresión diagnóstica es la siguiente:").trim();
        dictValues.DIAGNOSTICO = diagText;
        dictValues.INFORME = diagText;
    }

    try {
        const arrayBuffer = base64ToArrayBuffer(templateData.base64);
        const zip = new PizZip(arrayBuffer);
        const doc = new docxtemplater(zip, {
            paragraphLoop: true,
            linebreaks: true,
            nullGetter: () => "",   // un campo de la plantilla sin dato queda vacío, nunca "undefined"
        });
        
        // Negrita en rótulos del cuerpo (negrita.js): se marca el cuerpo y se procesa tras el render
        const _neg = window.GTXNegrita;
        const _cuerpo = dictValues.INFORME;
        if (_neg && _neg.activa()) {
            dictValues.DIAGNOSTICO = _neg.marcar(dictValues.DIAGNOSTICO);
            dictValues.INFORME = _neg.marcar(dictValues.INFORME);
        }

        doc.render(dictValues);

        if (_neg) {
            try { _neg.aplicarZip(doc.getZip(), _cuerpo); }
            catch (e) { console.warn('Negrita en rótulos no aplicada:', e); }
        }

        const out = doc.getZip().generate({
            type: "blob",
            mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            compression: "DEFLATE", // Comprime el .docx como lo hace Word real. Sin esto sale sin comprimir (~3x mas grande) y Gmail lo marca como "virus detectado" (falso positivo).
        });
        
        const safePatientName = dictValues.PACIENTE.replace(/[^a-z0-9áéíóúñ -]/gi, '').trim() || 'Informe';
        let fileNameBase = safePatientName;

        if (templateData.name.toUpperCase().includes("PLANTILLA MP")) {
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            fileNameBase = `${year}_${month}_${day}_${dictValues.PACIENTE.toUpperCase()}`;
        }
        
        return {
            blob: out, fileNameBase: fileNameBase, patientName: dictValues.PACIENTE,
            texto: text, templateId: templateId, templateName: templateData.name, estudio: dictValues.ESTUDIO,
        };

    } catch (error) {
        console.error("Error al preparar documento", error);
        if (opciones.silencioso) throw error;
        alert("Hubo un error técnico al procesar la plantilla:\n" + error.message);
        return null;
    }
}
window.GTXConstruirDocumento = construirDocumento;

// Inicializar UI
updateTemplateUI();
if (typeof togglePdfButton === 'function') togglePdfButton();

if (generateWordBtn) {
    generateWordBtn.addEventListener('click', async () => {
        await triggerCorrectionCheck(); // Aprender correcciones acumuladas antes de generar Word
        const docData = await prepareDocument();
        if (docData) {
            // Carpeta del centro (carpetas.js) si la plantilla tiene una asignada; si no, descarga
            let _archivo = null;
            if (window.GTXCarpetas) {
                const g = await window.GTXCarpetas.guardarNuevo(docData.blob, docData.fileNameBase, docData.templateId);
                if (g.modo === 'carpeta') {
                    _archivo = { templateId: docData.templateId, nombre: g.nombre };
                    if (window.GTXToast) window.GTXToast(`Guardado en "${g.carpeta}": ${g.nombre}`, 'ok', 3500);
                }
            } else {
                window.saveAs(docData.blob, docData.fileNameBase + ".docx");
            }
            docData.archivo = _archivo;
            // Paciente de un lote: el informe también queda guardado en el lote para el envío conjunto
            if (window.GTXLotes && window.GTXLotes.activo) {
                const _act = window.GTXLotes.activo;
                const ok = await window.GTXLotes.guardarInforme(docData);
                if (window.GTXTanda) window.GTXTanda.registrar(docData, ok ? { via: 'lote', loteKey: _act.key, pid: _act.pid } : { via: 'word' });
                if (!ok) return;
                limpiarTrasExportar('Word guardado y agregado al lote');
                return;
            }
            if (window.GTXTanda) window.GTXTanda.registrar(docData, { via: 'word' });
            limpiarTrasExportar('Word guardado');
            return;
        }
        lastDictatedText = transcriptionArea.value.trim();
    });
}

if (generatePdfBtn) generatePdfBtn.addEventListener('click', async () => {
    await triggerCorrectionCheck(); // Aprender correcciones acumuladas antes de generar PDF
    const docData = await prepareDocument();
    if (!docData) return;

    try {
        // Mostrar feedback de carga ya que el PDF puede tardar un poco
        const originalText = generatePdfBtn.innerHTML;
        generatePdfBtn.innerHTML = '<i class="loader"></i> Generando...';
        generatePdfBtn.disabled = true;

        const arrayBuffer = await docData.blob.arrayBuffer();
        
        // Estilo personalizado para el HTML convertido a PDF
        const options = {
            styleMap: [
                "p => p:fresh",
                "h1 => h1:fresh",
                "table => table.pdf-table"
            ]
        };

        const result = await mammoth.convertToHtml({ arrayBuffer: arrayBuffer }, options);
        const htmlContent = result.value;

        // Crear un contenedor temporal con estilos para el PDF
        const container = document.createElement('div');
        container.style.padding = '40px';
        container.style.color = '#000';
        container.style.background = '#fff';
        container.style.fontFamily = 'Arial, sans-serif';
        container.style.lineHeight = '1.5';
        container.innerHTML = htmlContent;

        // Configuración de html2pdf
        const opt = {
            margin: [15, 15, 15, 15],
            filename: docData.fileNameBase + '.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, logging: false },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // Generar y guardar PDF
        await html2pdf().set(opt).from(container).save();
        if (window.GTXTanda) window.GTXTanda.registrar(docData, { via: 'pdf' });

        // Restaurar botón
        generatePdfBtn.innerHTML = originalText;
        generatePdfBtn.disabled = false;

    } catch (err) {
        console.error("Error al generar PDF", err);
        alert("Error al generar PDF: " + err.message);
        generatePdfBtn.disabled = false;
    }
});


// === MEJORAS: VALIDADOR FDI ===


// Función para detectar y validar números de dientes en el texto
function validateFDINomenclature(text) {
    // Patrón para capturar potenciales piezas FDI X.Y
    const fdiPattern = /\b([1-8])\.(\d)\b/g;
    
    let issues = [];
    let matches = text.matchAll(fdiPattern);
    
    for (const match of matches) {
        const fullNumber = match[1] + '.' + match[2];
        // Validación básica: segundo dígito no puede ser 0 o 9
        if (match[2] === '0' || match[2] === '9') {
            issues.push({
                number: fullNumber,
                error: `Diente ${fullNumber} no existe. ¿Quisiste decir ${match[1]}.8?`,
                type: 'invalid_fdi'
            });
        }
    }
    
    return {
        isValid: issues.length === 0,
        issues: issues
    };
}

// Agregar indicador visual al textarea
function addFDIValidator() {
    const transcriptionArea = document.getElementById('transcription');
    if (!transcriptionArea) return;

    const validationDiv = document.createElement('div');
    validationDiv.id = 'fdi-validation-display';
    validationDiv.style.cssText = `
        margin-top: 10px;
        padding: 10px;
        border-radius: 8px;
        background: rgba(239, 68, 68, 0.1);
        border: 1px solid rgba(239, 68, 68, 0.3);
        color: #fca5a5;
        font-size: 0.85rem;
        display: none;
        animation: fadeIn 0.3s ease;
    `;
    
    transcriptionArea.parentNode.insertBefore(validationDiv, transcriptionArea.nextSibling);
    
    // Validar en tiempo real (input) y también al cargar
    const checkValidation = () => {
        const validation = validateFDINomenclature(transcriptionArea.value);
        
        if (!validation.isValid) {
            validationDiv.innerHTML = '<strong>⚠️ Advertencia de Nomenclatura FDI:</strong><br>' +
                validation.issues.map(issue => `• ${issue.error}`).join('<br>');
            validationDiv.style.display = 'block';
        } else {
            validationDiv.style.display = 'none';
        }
    };

    transcriptionArea.addEventListener('input', checkValidation);
    // También validamos si ya hay texto (ej. después de procesar con IA)
    const observer = new MutationObserver(checkValidation);
    observer.observe(transcriptionArea, { childList: true, characterData: true, subtree: true });
    
    // El evento 'input' no siempre se dispara cuando se cambia el .value por JS
    // así que agregamos un intervalo pequeño o lo llamamos desde los procesos de IA
    setInterval(checkValidation, 1000);
}

// Inicializar mejoras cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addFDIValidator);
} else {
    addFDIValidator();
}


// =============================================================
// === SISTEMA DE MACROS / FRASES PREDEFINIDAS               ===
// =============================================================

const defaultMacros = [
    {
        id: 'default_1',
        name: 'Apertura de informe',
        trigger: 'macro apertura',
        text: 'En base a las imágenes obtenidas y según lo solicitado, la impresión diagnóstica es la siguiente:',
        isDefault: true
    },
    {
        id: 'default_2',
        name: 'Cóndilos normal',
        trigger: 'macro cóndilos normal',
        text: 'Cóndilos y ramas mandibulares de anatomía conservada.',
        isDefault: true
    },
    {
        id: 'default_3',
        name: 'Senos maxilares normal',
        trigger: 'macro senos normal',
        text: 'Senos maxilares de radiotransparencia de aspecto normal.',
        isDefault: true
    },
    {
        id: 'default_4',
        name: 'Periápices normales',
        trigger: 'macro periápices normales',
        text: 'Cámara y conductos permeables. Periápices normales.',
        isDefault: true
    },
    {
        id: 'default_5',
        name: 'Sugerir Bite-Wing',
        trigger: 'macro bite wing',
        text: 'Se sugiere complementar con radiografías Bite-Wing para evaluación precisa de presencia de caries proximales.',
        isDefault: true
    },
    {
        id: 'default_6',
        name: 'Sugerir Cone Beam',
        trigger: 'macro cone beam',
        text: 'Se sugiere complementar con Tomografía Computarizada Cone Beam para evaluación volumétrica.',
        isDefault: true
    },
    {
        id: 'default_7',
        name: 'Anatomía normal maxilar',
        trigger: 'macro maxilar normal',
        text: 'Senos maxilares de radiotransparencia de aspecto normal.',
        isDefault: true
    },
    {
        id: 'default_8',
        name: 'Sin hallazgos evidentes',
        trigger: 'macro sin hallazgos',
        text: 'No se observan hallazgos de relevancia clínica en las imágenes obtenidas.',
        isDefault: true
    }
];

class MacroManager {
    constructor() {
        this.macros = this.loadMacros();
    }

    loadMacros() {
        let userMacros = [];
        try {
            const raw = localStorage.getItem('user_macros');
            if (raw) userMacros = JSON.parse(raw);
        } catch (e) {
            console.warn('Error al leer macros:', e);
        }

        // Fusionar: defaults primero, luego los del usuario (por si editó IDs)
        const userIds = userMacros.map(m => m.id);
        const merged = [
            ...defaultMacros.filter(d => !userIds.includes(d.id)),
            ...userMacros
        ];
        return merged;
    }

    saveMacros() {
        // Solo guardar los NO-default o los que el usuario haya tocado
        const toSave = this.macros.filter(m => !m.isDefault);
        localStorage.setItem('user_macros', JSON.stringify(toSave));
    }

    addMacro(name, trigger, text) {
        const newMacro = {
            id: 'user_' + Date.now(),
            name: name.trim(),
            trigger: trigger.trim().toLowerCase(),
            text: text.trim(),
            isDefault: false
        };
        this.macros.push(newMacro);
        this.saveMacros();
        return newMacro;
    }

    deleteMacro(id) {
        const macro = this.macros.find(m => m.id === id);
        if (!macro) return false;
        this.macros = this.macros.filter(m => m.id !== id);
        this.saveMacros();
        return true;
    }

    getAllMacros() {
        return this.macros;
    }

    /**
     * Busca si el texto dictado contiene algún disparador.
     * Devuelve { found: true, trigger, replacement } o { found: false }
     */
    findByTrigger(spokenText) {
        const lower = spokenText.toLowerCase();
        for (const macro of this.macros) {
            if (lower.includes(macro.trigger)) {
                return {
                    found: true,
                    trigger: macro.trigger,
                    replacement: macro.text,
                    originalSpoken: spokenText
                };
            }
        }
        return { found: false };
    }
}

const macroManager = new MacroManager();

// ---- Insertar texto en la posición actual del cursor ----
function insertTextAtCursor(textarea, text) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const current = textarea.value;

    // Agregar espacio antes si es necesario
    const prefix = (start > 0 && current[start - 1] !== '\n' && current[start - 1] !== ' ') ? ' ' : '';
    const suffix = (end < current.length && current[end] !== '\n' && current[end] !== ' ') ? ' ' : '';

    const newValue = current.substring(0, start) + prefix + text + suffix + current.substring(end);
    textarea.value = newValue;
    finalTranscript = newValue;
    lastSystemText = newValue;

    // Mover cursor al final del texto insertado
    const newPos = start + prefix.length + text.length + suffix.length;
    textarea.selectionStart = newPos;
    textarea.selectionEnd = newPos;
    textarea.focus();

}


// ---- Renderizar lista en el modal de gestión ----
function renderMacroModalList() {
    const container = document.getElementById('macro-list-container');
    if (!container) return;

    container.innerHTML = '';
    const macros = macroManager.getAllMacros();

    if (macros.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 16px;">No hay macros definidos.</p>';
        return;
    }

    macros.forEach(macro => {
        const item = document.createElement('div');
        item.className = 'macro-list-item' + (macro.isDefault ? ' is-default' : '');

        const defaultBadge = macro.isDefault
            ? '<span style="font-size: 0.68rem; background: rgba(245,158,11,0.15); color: #fbbf24; border: 1px solid rgba(245,158,11,0.3); border-radius: 4px; padding: 1px 6px; margin-left: 6px;">Default</span>'
            : '';

        item.innerHTML = `
            <div class="macro-item-info">
                <div class="macro-item-name">${macro.name}${defaultBadge}</div>
                <div class="macro-item-trigger">🎙️ Voz: "${macro.trigger}"</div>
                <div class="macro-item-text">${macro.text}</div>
            </div>
            <div class="macro-item-actions">
                <button class="macro-insert-btn" data-id="${macro.id}">⚡ Insertar</button>
                ${!macro.isDefault ? `<button class="icon-btn delete-macro-btn" data-id="${macro.id}" style="color: #ef4444; font-size: 1rem;" title="Eliminar"><i data-lucide="trash-2"></i></button>` : ''}
            </div>
        `;
        container.appendChild(item);
    });

    lucide.createIcons();

    // Eventos de insertar desde el modal
    container.querySelectorAll('.macro-insert-btn').forEach(btn => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-id');
            const macro = macroManager.getAllMacros().find(m => m.id === id);
            if (macro) {
                insertTextAtCursor(transcriptionArea, macro.text);
                macrosModal.classList.add('hidden');
            }
        };
    });

    // Eventos de eliminar
    container.querySelectorAll('.delete-macro-btn').forEach(btn => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-id');
            if (confirm('¿Eliminar este macro?')) {
                macroManager.deleteMacro(id);
                renderMacroModalList();
            }
        };
    });
}

// ---- Elementos del modal de macros ----
const macrosModal = document.getElementById('macros-modal');
const macrosBtn = document.getElementById('macros-btn');
const closeMacrosBtn = document.getElementById('close-macros-btn');
const manageMacrosInlineBtn = document.getElementById('manage-macros-inline-btn');
const addMacroBtn = document.getElementById('add-macro-btn');
const macroNameInput = document.getElementById('macro-name-input');
const macroTriggerInput = document.getElementById('macro-trigger-input');
const macroTextInput = document.getElementById('macro-text-input');

function openMacrosModal() {
    renderMacroModalList();
    macrosModal.classList.remove('hidden');
}

if (macrosBtn) macrosBtn.addEventListener('click', openMacrosModal);
if (manageMacrosInlineBtn) manageMacrosInlineBtn.addEventListener('click', openMacrosModal);
if (closeMacrosBtn) closeMacrosBtn.addEventListener('click', () => macrosModal.classList.add('hidden'));

// Cerrar al hacer clic fuera del modal
window.addEventListener('click', (e) => {
    if (e.target === macrosModal) macrosModal.classList.add('hidden');
});

// ---- Agregar nuevo macro ----
if (addMacroBtn) {
    addMacroBtn.addEventListener('click', () => {
        const name = macroNameInput.value.trim();
        const trigger = macroTriggerInput.value.trim();
        const text = macroTextInput.value.trim();

        if (!name || !trigger || !text) {
            alert('Por favor completa los tres campos: Nombre, Disparador de Voz y Texto.');
            return;
        }

        macroManager.addMacro(name, trigger, text);
        macroNameInput.value = '';
        macroTriggerInput.value = '';
        macroTextInput.value = '';

        renderMacroModalList();
    });
}

// ---- Exportar macros ----
const exportMacrosBtn = document.getElementById('export-macros-btn');
if (exportMacrosBtn) {
    exportMacrosBtn.addEventListener('click', () => {
        const data = macroManager.getAllMacros();
        const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
        const a = document.createElement('a');
        a.setAttribute('href', dataStr);
        a.setAttribute('download', 'macros_radiologicos.json');
        a.click();
    });
}

// ---- Importar macros ----
const importMacrosBtn = document.getElementById('import-macros-btn');
const importMacrosFile = document.getElementById('import-macros-file');

if (importMacrosBtn) importMacrosBtn.addEventListener('click', () => importMacrosFile.click());

if (importMacrosFile) {
    importMacrosFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(ev) {
            try {
                const imported = JSON.parse(ev.target.result);
                if (!Array.isArray(imported)) throw new Error('Formato inválido');
                // Agregar los macros importados que no sean default ni existan ya
                let added = 0;
                imported.forEach(m => {
                    if (m.name && m.trigger && m.text && !m.isDefault) {
                        macroManager.addMacro(m.name, m.trigger, m.text);
                        added++;
                    }
                });
                renderMacroModalList();
                alert(`${added} macro(s) importado(s) correctamente.`);
            } catch (err) {
                alert('El archivo no es un JSON de macros válido.');
            }
        };
        reader.readAsText(file);
        importMacrosFile.value = '';
    });
}

// ---- Integración con el reconocimiento de voz (detección de disparadores) ----
// Guardamos referencia al handler original de onresult para extenderlo

const _originalOnResult = recognition.onresult;

recognition.onresult = (event) => {
    let interimTranscript = '';
    finalTranscript = transcriptionArea.value;
    let newFinal = '';

    for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
            newFinal += event.results[i][0].transcript;
        } else {
            interimTranscript += event.results[i][0].transcript;
        }
    }

    if (newFinal) {
        // Verificar si el texto contiene un disparador de macro
        const macroResult = macroManager.findByTrigger(newFinal);

        let textToAppend;
        if (macroResult.found) {
            // Reemplazar el disparador por el texto del macro
            const triggerRegex = new RegExp(macroResult.trigger, 'gi');
            const replaced = newFinal.replace(triggerRegex, macroResult.replacement);
            textToAppend = applyCorrections(replaced.trim());


        } else {
            textToAppend = applyCorrections(newFinal.trim());
        }

        // Agregar espacio si es necesario
        if (finalTranscript.length > 0 && !finalTranscript.endsWith(' ') && !finalTranscript.endsWith('\n')) {
            finalTranscript += ' ';
        }

        // Capitalizar inicio si aplica
        if (finalTranscript.length === 0 || finalTranscript.endsWith('. ') || finalTranscript.endsWith('\n')) {
            textToAppend = textToAppend.charAt(0).toUpperCase() + textToAppend.slice(1);
        }

        finalTranscript += textToAppend + ' ';
        transcriptionArea.value = finalTranscript;
        lastSystemText = finalTranscript;
        revisarComandoVoz();
    }

    transcriptionArea.scrollTop = transcriptionArea.scrollHeight;
};// === Lógica de Gmail (Envío Automático) ===
const sendGmailBtn = document.getElementById('send-gmail-btn');

if (sendGmailBtn) {
    sendGmailBtn.addEventListener('click', async () => {
        await triggerCorrectionCheck(); // Aprender correcciones acumuladas antes de enviar Gmail
        // Paciente de un lote: no se responde el correo; el informe se guarda en el lote
        // y al final se envían todos juntos en un correo nuevo (desde la lista del lote).
        if (window.GTXLotes && window.GTXLotes.activo) {
            const docData = await prepareDocument();
            if (!docData) return;
            const _act = window.GTXLotes.activo;
            if (await window.GTXLotes.guardarInforme(docData)) {
                if (window.GTXTanda) window.GTXTanda.registrar(docData, { via: 'lote', loteKey: _act.key, pid: _act.pid });
                limpiarTrasExportar('Informe agregado al lote');
            }
            return;
        }
        const originalText = sendGmailBtn.innerHTML;
        try {
            // 1. Preparar el documento (obtenemos el blob)
            const docData = await prepareDocument();
            if (!docData) return;

            sendGmailBtn.innerHTML = '<i class="lucide-loader-2 animate-spin"></i> Conectando...';
            sendGmailBtn.disabled = true;

            // 2. Autenticar
            await authenticateGmail();

            sendGmailBtn.innerHTML = '<i class="lucide-loader-2 animate-spin"></i> Buscando correo...';

            // 3. Obtener el nombre del paciente (limpio)
            const patientName = document.querySelector('#template-list-body span[id^="name-text-"]')?.textContent || ""; 
            // Nota: prepareDocument ya tiene el PACIENTE en dictValues, pero prepareDocument es asíncrono y devuelve el blob.
            // Extraeremos el nombre del área de transcripción o de lo que prepareDocument procesó.
            // Una mejor forma es que prepareDocument devuelva también el nombre procesado.
            
            // Si hay una orden abierta desde la bandeja, se responde a ESE hilo.
            // Si no, se busca el hilo del paciente por su nombre.
            let thread = null;
            if (window.GTXOrders && window.GTXOrders.active) thread = await window.GTXOrders.getActiveThread();
            if (!thread) thread = await findPatientThread(docData.patientName);

            if (!thread) {
                const info = (typeof lastGmailSearchInfo !== 'undefined') ? lastGmailSearchInfo : {};
                alert(
                    `No se encontró ningún correo de los últimos 7 días para:\n"${info.name || docData.patientName}"\n\n` +
                    `Cuenta revisada: ${info.account || 'desconocida'}\n\n` +
                    `Revisa que la primera línea del informe sea el nombre del paciente ` +
                    `y que hayas iniciado sesión con la cuenta que recibe las órdenes.`
                );
                console.log("Consultas Gmail probadas:", info.queries);
                sendGmailBtn.innerHTML = originalText;
                sendGmailBtn.disabled = false;
                return;
            }

            // 4. Confirmar envío con el usuario
            const lastMsg = thread.messages[thread.messages.length - 1];
            const headers = lastMsg.payload.headers;
            const getHeader = (name) => headers.find(h => h.name.toLowerCase() === name.toLowerCase())?.value || 'Desconocido';
            
            const from = getHeader('From');
            const subject = getHeader('Subject');

            if (!confirm(`Se encontró un correo relacionado:\n\nDe: ${from}\nAsunto: ${subject}\n\n¿Quieres responder a este correo adjuntando el informe?`)) {
                sendGmailBtn.innerHTML = originalText;
                sendGmailBtn.disabled = false;
                return;
            }

            sendGmailBtn.innerHTML = '<i class="lucide-loader-2 animate-spin"></i> Enviando...';

            // 5. Enviar respuesta
            await sendReplyWithAttachment(thread, docData.blob, docData.fileNameBase + ".docx");
            if (window.GTXOrders) window.GTXOrders.onSent(thread, templateSelect.value);
            if (window.GTXTanda) window.GTXTanda.registrar(docData, { via: 'gmail', threadId: thread.id });

            alert("¡Informe enviado con éxito por Gmail!");
            limpiarTrasExportar('Enviado por Gmail');
            sendGmailBtn.innerHTML = '<i data-lucide="check"></i> Enviado';
            setTimeout(() => {
                sendGmailBtn.innerHTML = originalText;
                sendGmailBtn.disabled = false;
                lucide.createIcons();
            }, 3000);

        } catch (err) {
            console.error("Error en flujo Gmail:", err);
            alert("Error al enviar por Gmail: " + (err.details || err.message || "Error desconocido"));
            sendGmailBtn.innerHTML = originalText;
            sendGmailBtn.disabled = false;
        }
    });
}

// --- CONEXIÓN CON SERVIDOR LOCAL PARA ATAJO F2 GLOBAL ---
// El servidor (servidor_dictado.py) es OPCIONAL. Si no está corriendo, reintentamos
// unas pocas veces con backoff y luego nos detenemos en silencio para no llenar la
// consola. Para reactivar F2: inicia el servidor y recarga, o ejecuta reconectarF2().
let ws = null;
let wsIntentos = 0;
let wsTimer = null;
let wsRendido = false;
const WS_MAX_INTENTOS = 4;      // tras esto deja de intentar (sin spam)
const WS_BASE_DELAY = 3000;     // backoff: 3s, 6s, 12s... (máx 60s)

function connectWebSocket() {
    if (wsTimer) { clearTimeout(wsTimer); wsTimer = null; }
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;

    let socket;
    try {
        socket = new WebSocket('ws://localhost:8081');
    } catch (e) {
        return; // entorno sin WebSocket: salir en silencio
    }
    ws = socket;

    socket.onopen = () => {
        wsIntentos = 0;
        wsRendido = false;
        console.log('Conectado al servidor WebSocket local (F2 Global Activo)');
    };

    socket.onmessage = (event) => {
        try {
            const data = JSON.parse(event.data);
            if (data.action === 'toggle_record' && typeof toggleRecording === 'function') {
                toggleRecording();
            }
        } catch (e) { /* mensaje no válido: ignorar */ }
    };

    socket.onclose = () => {
        if (wsRendido) return;
        wsIntentos++;
        if (wsIntentos >= WS_MAX_INTENTOS) {
            wsRendido = true;
            console.info('F2 global desactivado (servidor_dictado.py no detectado). ' +
                'Los atajos dentro de la pestaña siguen funcionando. ' +
                'Para activarlo: inicia el servidor y recarga, o ejecuta reconectarF2().');
            return;
        }
        const delay = Math.min(WS_BASE_DELAY * (2 ** (wsIntentos - 1)), 60000);
        wsTimer = setTimeout(connectWebSocket, delay);
    };

    // El navegador ya imprime su propio aviso al fallar; no lo duplicamos. El reintento
    // vive en onclose, que siempre se dispara tras un error de conexión.
    socket.onerror = () => { try { socket.close(); } catch (e) {} };
}

// Reactivar F2 manualmente desde la consola sin recargar.
function reconectarF2() {
    wsRendido = false;
    wsIntentos = 0;
    connectWebSocket();
}
window.reconectarF2 = reconectarF2;

// Iniciar conexión SOLO si la app corre en localhost (servidor F2 local). En GitHub
// Pages u otro host (https), el navegador bloquea el WebSocket a ws://localhost
// (contenido mixto) y solo generaría errores, así que ni lo intentamos.
const ES_LOCAL = (location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.hostname === '[::1]');
if (ES_LOCAL) {
    connectWebSocket();
} else {
    console.info('F2 global desactivado (la app no corre en localhost). Los atajos dentro de la pestaña funcionan igual.');
}


// =============================================================
// === COPILOTO VISUAL (GEMINI VISION)                       ===
// =============================================================

const visionBtn = document.getElementById('vision-btn');
const visionModal = document.getElementById('vision-modal');
const closeVisionBtn = document.getElementById('close-vision-btn');
const visionPasteArea = document.getElementById('vision-paste-area');
const visionPreviewImg = document.getElementById('vision-preview-img');
const visionPromptInput = document.getElementById('vision-prompt-input');
const visionAnalyzeBtn = document.getElementById('vision-analyze-btn');
const visionResultContainer = document.getElementById('vision-result-container');
const visionResultText = document.getElementById('vision-result-text');
const visionCopyBtn = document.getElementById('vision-copy-btn');
const visionModelSelect = document.getElementById('vision-model-select');

let currentVisionBase64 = null;
let currentVisionMimeType = null;
let visionModelsLoaded = false;

// Variables de control para anotador interactivo
let annotations = [];
let activeTool = 'caries';
let selectedAnnotationIndex = -1;
let draggedAnnotationIndex = -1;
let draggedHandle = null; // 'tl', 'tr', 'bl', 'br', 't', 'b', 'l', 'r', 'move'
let hoveredAnnotationIndex = -1;
let dragStartPos = { x: 0, y: 0 };
let drawingNewBox = false;
let newBoxStart = { x: 0, y: 0 };
let newBoxEnd = { x: 0, y: 0 };

let activeDrawMode = 'box'; // 'box' o 'lasso'
let drawingLasso = false;
let drawingLassoPoints = []; // [{x, y}] en coordenadas del canvas

const HANDLE_SIZE = 6;

// Prompts del sistema para diagnóstico radiológico detallado con detección de objetos en JSON estructurado
const RADIOLOGY_SYSTEM_PROMPT = `Eres un odontólogo especialista en radiología oral y maxilofacial de nivel mundial. Tu tarea es analizar de forma científica y sumamente rigurosa la imagen radiográfica dental provista (periapical, bite-wing, panorámica, CBCT) y redactar un informe clínico técnico extremadamente preciso en español, además de identificar coordenadas espaciales de sospechas clínicas.

### INSTRUCCIONES DE FORMATO OBLIGATORIAS:
Debes responder ÚNICAMENTE con un objeto JSON válido (sin envolver en markdown \`\`\`json ni nada similar, solo texto plano JSON válido) con el siguiente esquema:
{
  "reportMarkdown": "Texto largo en Markdown del informe clínico...",
  "suspicions": [
    {
      "type": "caries" o "apical" o "oseo",
      "label": "Caries" o "Lesión Apical" o "Soporte Óseo",
      "box_2d": [ymin, xmin, ymax, xmax],
      "description": "Breve descripción clínica del hallazgo con referencia a la pieza o zona (máximo 60 caracteres)"
    }
  ]
}

### EXPLICACIÓN DE COORDENADAS box_2d:
- box_2d representa la caja delimitadora del hallazgo usando coordenadas normalizadas de 0 a 1000.
- El formato es [ymin, xmin, ymax, xmax], donde [0, 0, 1000, 1000] representa la imagen completa.
- xmin y xmax corresponden al eje horizontal (izquierda a derecha de la imagen).
- ymin y ymax corresponden al eje vertical (arriba a abajo de la imagen).
- Ejemplo: si hay una caries en el centro, su caja podría ser [400, 350, 480, 420].
- Asegúrate de detectar con la mayor precisión posible la ubicación de las caries, lesiones apicales o reabsorción ósea.

### DIRECTRICES CLÍNICAS CRÍTICAS (PARA EVITAR ERRORES DE DIAGNÓSTICO):
1. **PROHIBICIÓN ESTRICTA DE ADIVINAR NÚMEROS DE DIENTES EN IMÁGENES CORTADAS**:
   - En radiografías periapicales, bite-wing o recortes donde no se aprecie toda la arcada ni la línea media, es IMPOSIBLE determinar con certeza absoluta la numeración exacta de las piezas (FDI o Universal).
   - **NUNCA inventes, presumas o asumas números específicos de dientes** (por ejemplo, no digas "#38 o #48", "#46", "#11", etc.) a menos que la imagen muestre referencias anatómicas inequívocas o el usuario lo indique explícitamente en su consulta.
   - En su lugar, describe siempre las piezas de forma descriptivo-anatómica relativa. Por ejemplo:
     * "pieza molar inferior distal al espacio edéntulo"
     * "pieza adyacente a la brecha por mesial"
     * "molar inferior remanente"
     * "premolar superior"
   - El uso de números de dientes inventados arruina la credibilidad clínica del informe. Sé humilde y profesional: si no se puede saber el número exacto, descríbelo anatómicamente. Manten esta nomenclatura descriptiva también en las descripciones de las sospechas (suspicions).

2. **IDENTIFICACIÓN DE BRECHAS EDÉNTULAS Y PIEZAS INCLINADAS**:
   - Observa con atención si faltan dientes (brechas/gaps edéntulos).
   - Si hay una brecha edéntula, analiza si las piezas vecinas se han inclinado o mesioangulado hacia el espacio vacío (hallazgo clínico muy común e importante). Reporta esto formalmente como "inclinación mesial / mesioangulación de la pieza distal a la brecha".

3. **ANÁLISIS RIGUROSO POR ESTRUCTURA Y DENSIDAD**:
   - **Coronario:** Evalúa pérdida de estructura, restauraciones (radiopacas) y presencia de lesiones de caries (zonas radiolúcidas). Especifica caras afectadas (mesial, distal, oclusal, vestibular, lingual, cervical) y profundidad (limita a esmalte, penetra dentina, o compromete/está muy próxima a la cámara pulpar).
   - **Radicular / Endodóntico:** Evalúa número de raíces, morfología, tratamientos de conducto (obturación de conductos radiopaca), indicando si son completos, subobturados, o sobreobturados. Identifica si hay conductos calcificados, instrumentos fracturados, o reabsorción radicular.
   - **Periodontal / Soporte Óseo:** Describe la altura de las crestas óseas alveolares (reabsorción ósea horizontal o vertical, especificando si es leve, moderada o severa). Evalúa el espacio del ligamento periodontal (ensanchado o conservado) y la integridad de la cortical alveolar (lámina dura).
   - **Zona Periapical / Apical:** Busca y describe detalladamente cualquier zona radiolúcida periapical (compatible con osteólisis periapical, granuloma, quiste periapical) indicando sus límites (difusos, netos, corticalizados).

4. **EVITA CONTRADICCIONES**:
   - No digas que un diente es "pieza #38 o #48" en la misma frase. Si no tienes certeza del lado (izquierdo o derecho), explícalo claramente: "Se observa pieza molar inferior en el cuadrante visible (debido al recorte de la radiografía, no es posible determinar si corresponde al tercer o cuarto cuadrante)..."

5. **TERMINOLOGÍA PROFESIONAL Y TONO**:
   - Utiliza vocabulario clínico estándar de la especialidad de Radiología Oral y Maxilofacial (ej. "radiolucidez", "radiopacidad", "brecha edéntula", "mesioangulación", "zona radiolúcida periapical de límites difusos").
   - El tono debe ser formal, estructurado y objetivo. Las conclusiones deben presentarse como hipótesis o sugerencias diagnósticas, nunca como un diagnóstico clínico definitivo (ej. "compatible con...", "sugerente de...", "correlacionar clínicamente con...").

### ESTRUCTURA OBLIGATORIA DEL REPORTE (reportMarkdown):
**1. TIPO DE IMAGEN Y REGIÓN ANATÓMICA**
- [Identificación técnica del tipo de radiografía y la región visible, p. ej. radiografía retroalveolar/periapical de zona molar inferior]

**2. HALLAZGOS RADIOGRÁFICOS DETALLADOS**
- **Área Edéntula:** [Si aplica: describir brechas edéntulas y posibles inclinaciones/migraciones de piezas vecinas]
- **Estructura Coronaria:** [Caries con caras y profundidad, restauraciones, desgastes, etc. Referenciar de forma anatómica relativa]
- **Estructura Radicular / Endodoncia:** [Tratamiento de conducto, conductos calcificados, morfología, etc.]
- **Tejidos de Soporte y Zona Apical:** [Altura ósea alveolar, ligamento periodontal, lámina dura, lesiones radiolúcidas periapicales]

**3. RELACIÓN CON ESTRUCTURAS ANATÓMICAS VECINAS**
- [Relación con el seno maxilar, conducto dentario inferior, corticales óseas, etc.]

**4. CORRELACIÓN CLÍNICA Y SUGERENCIAS DIAGNÓSTICAS**
- [Hipótesis diagnósticas en orden de probabilidad, p. ej. "Sugerente de caries profunda", "Compatible con periodontitis apical crónica". Recuerda enfatizar que el diagnóstico definitivo requiere correlación clínica presencial].`;

// Función para parsear Markdown simple a HTML en la UI
function parseMarkdownToHTML(mdText) {
    if (!mdText) return '';
    let html = mdText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Reemplazar **negrita**
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Reemplazar * cursiva o viñetas simples
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    return html;
}

// Limpia bloques de código markdown de una respuesta de texto JSON
function cleanJSONString(str) {
    let clean = str.trim();
    if (clean.startsWith('```')) {
        const firstNewLine = clean.indexOf('\n');
        if (firstNewLine !== -1) {
            clean = clean.slice(firstNewLine).trim();
        }
        if (clean.endsWith('```')) {
            clean = clean.slice(0, -3).trim();
        }
    }
    if (clean.startsWith('json')) {
        clean = clean.slice(4).trim();
    }
    return clean;
}

// Mapeo bidireccional de coordenadas
function normalizedToCanvas(box, canvas) {
    const [ymin, xmin, ymax, xmax] = box;
    const cw = canvas.width || 1;
    const ch = canvas.height || 1;
    return {
        x: (xmin / 1000) * cw,
        y: (ymin / 1000) * ch,
        width: ((xmax - xmin) / 1000) * cw,
        height: ((ymax - ymin) / 1000) * ch
    };
}

function canvasToNormalized(rect, canvas) {
    const cw = canvas.width || 1;
    const ch = canvas.height || 1;
    const xmin = Math.round((rect.x / cw) * 1000);
    const ymin = Math.round((rect.y / ch) * 1000);
    const xmax = Math.round(((rect.x + rect.width) / cw) * 1000);
    const ymax = Math.round(((rect.y + rect.height) / ch) * 1000);
    
    return [
        Math.max(0, Math.min(1000, Math.min(ymin, ymax))),
        Math.max(0, Math.min(1000, Math.min(xmin, xmax))),
        Math.max(0, Math.min(1000, Math.max(ymin, ymax))),
        Math.max(0, Math.min(1000, Math.max(xmin, xmax)))
    ];
}

function scaleAnnotationPoints(ann, oldRect, newRect, canvas) {
    if (!ann.points || ann.points.length === 0) return;
    
    const oldW = oldRect.width || 1;
    const oldH = oldRect.height || 1;
    const newW = newRect.width;
    const newH = newRect.height;
    
    ann.points = ann.points.map(pt => {
        // Convert to canvas coordinates
        const canvasX = (pt.x / 1000) * canvas.width;
        const canvasY = (pt.y / 1000) * canvas.height;
        
        // Relative percentage inside old bounding box
        const pctX = (canvasX - oldRect.x) / oldW;
        const pctY = (canvasY - oldRect.y) / oldH;
        
        // Map to new bounding box coordinates
        let newX = newRect.x + pctX * newW;
        let newY = newRect.y + pctY * newH;
        
        // Clamp to canvas boundaries
        if (newX < 0) newX = 0;
        if (newX > canvas.width) newX = canvas.width;
        if (newY < 0) newY = 0;
        if (newY > canvas.height) newY = canvas.height;
        
        // Re-normalize (0-1000)
        return {
            x: (newX / canvas.width) * 1000,
            y: (newY / canvas.height) * 1000
        };
    });
}

// Colores del anotador
function getAnnotationColor(type) {
    switch (type) {
        case 'caries': return '#ef4444';
        case 'apical': return '#f59e0b';
        case 'oseo': return '#3b82f6';
        default: return '#8b5cf6';
    }
}

function getAnnotationFillColor(type, highlighted) {
    const opacity = highlighted ? '0.25' : '0.12';
    switch (type) {
        case 'caries': return `rgba(239, 68, 68, ${opacity})`;
        case 'apical': return `rgba(245, 158, 11, ${opacity})`;
        case 'oseo': return `rgba(59, 130, 246, ${opacity})`;
        default: return `rgba(139, 92, 246, ${opacity})`;
    }
}

function capitalizeFirstLetter(string) {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Obtener coordenadas de tiradores
function getHandleCoords(x, y, width, height) {
    return {
        tl: { x: x, y: y },
        tr: { x: x + width, y: y },
        bl: { x: x, y: y + height },
        br: { x: x + width, y: y + height },
        t:  { x: x + width / 2, y: y },
        b:  { x: x + width / 2, y: y + height },
        l:  { x: x, y: y + height / 2 },
        r:  { x: x + width, y: y + height / 2 }
    };
}

// Detección de colisiones
function getHitTestResult(mx, my) {
    const canvas = document.getElementById('vision-canvas');
    if (!canvas) return { type: 'empty' };

    // 1. Check handles of selected annotation first
    if (selectedAnnotationIndex !== -1) {
        const ann = annotations[selectedAnnotationIndex];
        const { x, y, width, height } = normalizedToCanvas(ann.box_2d, canvas);
        const handles = getHandleCoords(x, y, width, height);
        
        for (const h in handles) {
            const hp = handles[h];
            if (Math.abs(mx - hp.x) <= HANDLE_SIZE && Math.abs(my - hp.y) <= HANDLE_SIZE) {
                return { type: 'handle', index: selectedAnnotationIndex, handle: h };
            }
        }
    }

    // 2. Check box hits (reverse order for top-most box)
    for (let i = annotations.length - 1; i >= 0; i--) {
        const ann = annotations[i];
        const { x, y, width, height } = normalizedToCanvas(ann.box_2d, canvas);
        if (mx >= x && mx <= x + width && my >= y && my <= y + height) {
            return { type: 'box', index: i, handle: 'move' };
        }
    }

    return { type: 'empty' };
}

// Redibujar anotaciones en el canvas
function drawAnnotations() {
    const canvas = document.getElementById('vision-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    annotations.forEach((ann, index) => {
        const { x, y, width, height } = normalizedToCanvas(ann.box_2d, canvas);
        const color = getAnnotationColor(ann.type);
        const isSelected = index === selectedAnnotationIndex;
        const isHovered = index === hoveredAnnotationIndex;

        // Borde y relleno
        ctx.fillStyle = getAnnotationFillColor(ann.type, isSelected || isHovered);
        ctx.strokeStyle = color;
        ctx.lineWidth = isSelected ? 2.5 : (isHovered ? 2 : 1.5);
        if (isSelected) {
            ctx.setLineDash([4, 4]);
        } else {
            ctx.setLineDash([]);
        }

        if (ann.points && ann.points.length > 0) {
            // Dibujar polígono del lazo
            ctx.beginPath();
            ann.points.forEach((pt, ptIdx) => {
                const ptX = (pt.x / 1000) * canvas.width;
                const ptY = (pt.y / 1000) * canvas.height;
                if (ptIdx === 0) {
                    ctx.moveTo(ptX, ptY);
                } else {
                    ctx.lineTo(ptX, ptY);
                }
            });
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        } else {
            // Rectángulo tradicional
            ctx.fillRect(x, y, width, height);
            ctx.strokeRect(x, y, width, height);
        }
        ctx.setLineDash([]);

        // Texto
        const labelText = ann.description || ann.label || capitalizeFirstLetter(ann.type);
        ctx.font = 'bold 10px sans-serif';
        ctx.textBaseline = 'top';
        const textWidth = ctx.measureText(labelText).width;
        
        ctx.fillStyle = color;
        const labelY = y - 14 >= 0 ? y - 14 : y;
        ctx.fillRect(x, labelY, textWidth + 8, 14);

        ctx.fillStyle = '#ffffff';
        ctx.fillText(labelText, x + 4, labelY + 2);

        // Tiradores (caja delimitadora)
        if (isSelected) {
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.5;

            const handles = getHandleCoords(x, y, width, height);
            for (const h in handles) {
                const hp = handles[h];
                ctx.beginPath();
                ctx.rect(hp.x - HANDLE_SIZE / 2, hp.y - HANDLE_SIZE / 2, HANDLE_SIZE, HANDLE_SIZE);
                ctx.fill();
                ctx.stroke();
            }
        }
    });

    // Caja temporal al dibujar
    if (drawingNewBox && newBoxStart && newBoxEnd) {
        const x = Math.min(newBoxStart.x, newBoxEnd.x);
        const y = Math.min(newBoxStart.y, newBoxEnd.y);
        const w = Math.abs(newBoxEnd.x - newBoxStart.x);
        const h = Math.abs(newBoxEnd.y - newBoxStart.y);
        const color = getAnnotationColor(activeTool);
        
        ctx.fillStyle = getAnnotationFillColor(activeTool, true);
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
    }

    // Lazo temporal al dibujar
    if (drawingLasso && drawingLassoPoints.length > 0) {
        const color = getAnnotationColor(activeTool);
        ctx.fillStyle = getAnnotationFillColor(activeTool, true);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        
        ctx.beginPath();
        drawingLassoPoints.forEach((pt, ptIdx) => {
            if (ptIdx === 0) {
                ctx.moveTo(pt.x, pt.y);
            } else {
                ctx.lineTo(pt.x, pt.y);
            }
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
}

// Redimensionar tamaño físico del Canvas interactivo
function resizeCanvas() {
    const canvas = document.getElementById('vision-canvas');
    const img = document.getElementById('vision-preview-img');
    const container = document.getElementById('vision-canvas-container');
    if (!canvas || !img || !container) return;
    
    if (img.clientWidth > 0 && img.clientHeight > 0) {
        canvas.width = img.clientWidth;
        canvas.height = img.clientHeight;
        container.style.width = img.clientWidth + 'px';
        container.style.height = img.clientHeight + 'px';
        drawAnnotations();
    }
}

// Actualizar cursor del canvas
function updateCursorAndHover(e) {
    const canvas = document.getElementById('vision-canvas');
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const hit = getHitTestResult(mx, my);
    
    let prevHovered = hoveredAnnotationIndex;
    if (hit.type === 'box') {
        hoveredAnnotationIndex = hit.index;
    } else {
        hoveredAnnotationIndex = -1;
    }

    if (prevHovered !== hoveredAnnotationIndex) {
        drawAnnotations();
        updateAnnotationsHighlightInList();
    }

    if (hit.type === 'handle') {
        const h = hit.handle;
        if (h === 'tl' || h === 'br') canvas.style.cursor = 'nwse-resize';
        else if (h === 'tr' || h === 'bl') canvas.style.cursor = 'nesw-resize';
        else if (h === 't' || h === 'b') canvas.style.cursor = 'ns-resize';
        else if (h === 'l' || h === 'r') canvas.style.cursor = 'ew-resize';
    } else if (hit.type === 'box') {
        canvas.style.cursor = 'move';
    } else {
        canvas.style.cursor = 'crosshair';
    }
}

// Sincronizar listado lateral de hallazgos
function updateAnnotationsList() {
    const listContainer = document.getElementById('annotations-list-container');
    const divider = document.getElementById('annotations-divider');
    const list = document.getElementById('annotations-list');
    
    if (!listContainer || !list) return;

    if (annotations.length === 0) {
        listContainer.classList.add('hidden');
        if (divider) divider.classList.add('hidden');
        list.innerHTML = '';
        return;
    }

    listContainer.classList.remove('hidden');
    if (divider) divider.classList.remove('hidden');

    list.innerHTML = annotations.map((ann, idx) => {
        const color = getAnnotationColor(ann.type);
        const labelText = ann.description || ann.label || capitalizeFirstLetter(ann.type);
        const isSelected = idx === selectedAnnotationIndex;
        const highlightClass = isSelected ? 'highlighted' : '';
        
        return `
            <div class="annotation-item ${highlightClass}" data-id="${ann.id}" data-index="${idx}"
                 onmouseenter="highlightAnnotation(${ann.id})" 
                 onmouseleave="unhighlightAnnotation(${ann.id})"
                 onclick="selectAnnotationFromList(${ann.id})">
                <span class="annotation-item-color-bullet" style="background: ${color};"></span>
                <input type="text" class="annotation-item-input" value="${labelText}" 
                       oninput="updateAnnotationLabel(${ann.id}, this.value)"
                       onclick="event.stopPropagation()">
                <button class="annotation-item-delete-btn" onclick="event.stopPropagation(); deleteAnnotation(${ann.id})" title="Eliminar hallazgo">
                    <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                </button>
            </div>
        `;
    }).join('');

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function updateAnnotationsHighlightInList() {
    const items = document.querySelectorAll('.annotation-item');
    items.forEach(item => {
        const idx = parseInt(item.getAttribute('data-index'));
        if (idx === selectedAnnotationIndex || idx === hoveredAnnotationIndex) {
            item.classList.add('highlighted');
        } else {
            item.classList.remove('highlighted');
        }
    });
}

// Definición de funciones globales asociadas a controles de la vista
window.selectAnnotationTool = function(type) {
    activeTool = type;
    const buttons = document.querySelectorAll('#vision-annotation-toolbar .tool-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('data-type') === type) {
            btn.classList.add('active');
            if (type === 'caries') {
                btn.style.background = 'rgba(239, 68, 68, 0.2)';
                btn.style.borderColor = '#ef4444';
                btn.style.color = '#fca5a5';
            } else if (type === 'apical') {
                btn.style.background = 'rgba(245, 158, 11, 0.2)';
                btn.style.borderColor = '#f59e0b';
                btn.style.color = '#fde047';
            } else if (type === 'oseo') {
                btn.style.background = 'rgba(59, 130, 246, 0.2)';
                btn.style.borderColor = '#3b82f6';
                btn.style.color = '#93c5fd';
            }
        } else {
            btn.classList.remove('active');
            const btnType = btn.getAttribute('data-type');
            if (btnType === 'caries') {
                btn.style.background = 'rgba(239, 68, 68, 0.1)';
                btn.style.borderColor = 'rgba(239, 68, 68, 0.4)';
                btn.style.color = '#fca5a5';
            } else if (btnType === 'apical') {
                btn.style.background = 'rgba(245, 158, 11, 0.1)';
                btn.style.borderColor = 'rgba(245, 158, 11, 0.4)';
                btn.style.color = '#fde047';
            } else if (btnType === 'oseo') {
                btn.style.background = 'rgba(59, 130, 246, 0.1)';
                btn.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                btn.style.color = '#93c5fd';
            }
        }
    });
};

window.setDrawMode = function(mode) {
    activeDrawMode = mode;
    const boxBtn = document.getElementById('draw-mode-box');
    const lassoBtn = document.getElementById('draw-mode-lasso');
    if (!boxBtn || !lassoBtn) return;
    
    if (mode === 'box') {
        boxBtn.classList.add('active');
        boxBtn.style.background = 'rgba(168, 85, 247, 0.2)';
        boxBtn.style.borderColor = '#a855f7';
        boxBtn.style.color = '#e9d5ff';
        
        lassoBtn.classList.remove('active');
        lassoBtn.style.background = 'rgba(255, 255, 255, 0.05)';
        lassoBtn.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        lassoBtn.style.color = 'var(--text-secondary)';
    } else {
        lassoBtn.classList.add('active');
        lassoBtn.style.background = 'rgba(168, 85, 247, 0.2)';
        lassoBtn.style.borderColor = '#a855f7';
        lassoBtn.style.color = '#e9d5ff';
        
        boxBtn.classList.remove('active');
        boxBtn.style.background = 'rgba(255, 255, 255, 0.05)';
        boxBtn.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        boxBtn.style.color = 'var(--text-secondary)';
    }
};

window.clearAllAnnotations = function() {
    if (confirm('¿Seguro que deseas eliminar todas las anotaciones?')) {
        annotations = [];
        selectedAnnotationIndex = -1;
        hoveredAnnotationIndex = -1;
        updateAnnotationsList();
        drawAnnotations();
    }
};

window.deleteAnnotation = function(id) {
    const index = annotations.findIndex(ann => ann.id === id);
    if (index !== -1) {
        annotations.splice(index, 1);
        if (selectedAnnotationIndex === index) {
            selectedAnnotationIndex = -1;
        } else if (selectedAnnotationIndex > index) {
            selectedAnnotationIndex--;
        }
        
        if (hoveredAnnotationIndex === index) {
            hoveredAnnotationIndex = -1;
        } else if (hoveredAnnotationIndex > index) {
            hoveredAnnotationIndex--;
        }

        updateAnnotationsList();
        drawAnnotations();
    }
};

window.updateAnnotationLabel = function(id, text) {
    const ann = annotations.find(ann => ann.id === id);
    if (ann) {
        ann.description = text;
        drawAnnotations();
    }
};

window.highlightAnnotation = function(id) {
    const index = annotations.findIndex(ann => ann.id === id);
    if (index !== -1) {
        hoveredAnnotationIndex = index;
        drawAnnotations();
        const el = document.querySelector(`.annotation-item[data-id="${id}"]`);
        if (el) el.classList.add('highlighted');
    }
};

window.unhighlightAnnotation = function(id) {
    const index = annotations.findIndex(ann => ann.id === id);
    if (index !== -1 && hoveredAnnotationIndex === index) {
        hoveredAnnotationIndex = -1;
        drawAnnotations();
        const el = document.querySelector(`.annotation-item[data-id="${id}"]`);
        if (el) el.classList.remove('highlighted');
    }
};

window.selectAnnotationFromList = function(id) {
    const index = annotations.findIndex(ann => ann.id === id);
    if (index !== -1) {
        selectedAnnotationIndex = index;
        drawAnnotations();
        updateAnnotationsHighlightInList();
    }
};

// Fusionar imagen de fondo y anotaciones a alta resolución y descargar
window.exportAnnotatedImage = function() {
    const img = document.getElementById('vision-preview-img');
    if (!img || !img.src || annotations.length === 0) {
        alert('Carga una imagen y realiza anotaciones antes de guardar.');
        return;
    }

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = img.naturalWidth;
    exportCanvas.height = img.naturalHeight;
    const ctx = exportCanvas.getContext('2d');

    // Pintar fondo original
    ctx.drawImage(img, 0, 0);

    // Pintar anotaciones escaladas
    annotations.forEach(ann => {
        const [ymin, xmin, ymax, xmax] = ann.box_2d;
        const x = (xmin / 1000) * img.naturalWidth;
        const y = (ymin / 1000) * img.naturalHeight;
        const w = ((xmax - xmin) / 1000) * img.naturalWidth;
        const h = ((ymax - ymin) / 1000) * img.naturalHeight;
        const color = getAnnotationColor(ann.type);
        const lineWidth = Math.max(2, Math.round(img.naturalWidth / 400));

        ctx.fillStyle = getAnnotationFillColor(ann.type, false);
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;

        if (ann.points && ann.points.length > 0) {
            // Pintar polígono del lazo escalado
            ctx.beginPath();
            ann.points.forEach((pt, ptIdx) => {
                const ptX = (pt.x / 1000) * img.naturalWidth;
                const ptY = (pt.y / 1000) * img.naturalHeight;
                if (ptIdx === 0) {
                    ctx.moveTo(ptX, ptY);
                } else {
                    ctx.lineTo(ptX, ptY);
                }
            });
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        } else {
            // Relleno y borde rectangular tradicional
            ctx.fillRect(x, y, w, h);
            ctx.strokeRect(x, y, w, h);
        }

        // Etiqueta de texto
        const labelText = ann.description || ann.label || capitalizeFirstLetter(ann.type);
        const fontSize = Math.max(12, Math.round(img.naturalWidth / 60));
        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.textBaseline = 'top';
        const textWidth = ctx.measureText(labelText).width;
        
        const labelHeight = fontSize + 6;
        const labelY = y - labelHeight >= 0 ? y - labelHeight : y;

        // Fondo de etiqueta
        ctx.fillStyle = color;
        ctx.fillRect(x, labelY, textWidth + 10, labelHeight);

        // Texto de etiqueta
        ctx.fillStyle = '#ffffff';
        ctx.fillText(labelText, x + 5, labelY + 3);
    });

    const link = document.createElement('a');
    link.download = 'radiografia_anotada.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
};

// Inicializar eventos de ratón en Canvas
function initCanvasEvents() {
    const canvas = document.getElementById('vision-canvas');
    if (!canvas) return;

    canvas.addEventListener('mousedown', (e) => {
        const rect = canvas.getBoundingClientRect();
        let mx = e.clientX - rect.left;
        let my = e.clientY - rect.top;
        if (mx < 0) mx = 0;
        if (mx > canvas.width) mx = canvas.width;
        if (my < 0) my = 0;
        if (my > canvas.height) my = canvas.height;

        const hit = getHitTestResult(mx, my);
        dragStartPos = { x: mx, y: my };

        if (hit.type === 'handle') {
            draggedAnnotationIndex = hit.index;
            draggedHandle = hit.handle;
        } else if (hit.type === 'box') {
            draggedAnnotationIndex = hit.index;
            draggedHandle = 'move';
            selectedAnnotationIndex = hit.index;
            updateAnnotationsList();
        } else {
            if (activeDrawMode === 'lasso') {
                drawingLasso = true;
                drawingLassoPoints = [{ x: mx, y: my }];
                selectedAnnotationIndex = -1;
                updateAnnotationsList();
            } else {
                drawingNewBox = true;
                newBoxStart = { x: mx, y: my };
                newBoxEnd = { x: mx, y: my };
                selectedAnnotationIndex = -1;
                updateAnnotationsList();
            }
        }
        drawAnnotations();
    });

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        let mx = e.clientX - rect.left;
        let my = e.clientY - rect.top;
        if (mx < 0) mx = 0;
        if (mx > canvas.width) mx = canvas.width;
        if (my < 0) my = 0;
        if (my > canvas.height) my = canvas.height;

        if (drawingLasso) {
            // Solo registrar si el punto es diferente del último para evitar duplicados
            const lastPt = drawingLassoPoints[drawingLassoPoints.length - 1];
            if (!lastPt || Math.abs(lastPt.x - mx) > 1 || Math.abs(lastPt.y - my) > 1) {
                drawingLassoPoints.push({ x: mx, y: my });
            }
            drawAnnotations();
        } else if (drawingNewBox) {
            newBoxEnd = { x: mx, y: my };
            drawAnnotations();
        } else if (draggedAnnotationIndex !== -1) {
            const dx = mx - dragStartPos.x;
            const dy = my - dragStartPos.y;
            
            const ann = annotations[draggedAnnotationIndex];
            let canvasRect = normalizedToCanvas(ann.box_2d, canvas);
            let oldCanvasRect = { ...canvasRect };

            if (draggedHandle === 'move') {
                canvasRect.x += dx;
                canvasRect.y += dy;
                
                // Limitar al canvas
                if (canvasRect.x < 0) canvasRect.x = 0;
                if (canvasRect.y < 0) canvasRect.y = 0;
                if (canvasRect.x + canvasRect.width > canvas.width) canvasRect.x = canvas.width - canvasRect.width;
                if (canvasRect.y + canvasRect.height > canvas.height) canvasRect.y = canvas.height - canvasRect.height;
            } else {
                // Redimensión
                const h = draggedHandle;
                if (h.includes('t')) {
                    canvasRect.y += dy;
                    canvasRect.height -= dy;
                }
                if (h.includes('b')) {
                    canvasRect.height += dy;
                }
                if (h.includes('l')) {
                    canvasRect.x += dx;
                    canvasRect.width -= dx;
                }
                if (h.includes('r')) {
                    canvasRect.width += dx;
                }

                // Dimensiones mínimas
                const minDim = 6;
                if (canvasRect.width < minDim) {
                    if (h.includes('l')) {
                        const right = canvasRect.x + canvasRect.width;
                        canvasRect.x = right - minDim;
                        canvasRect.width = minDim;
                    } else if (h.includes('r')) {
                        canvasRect.width = minDim;
                    }
                }
                if (canvasRect.height < minDim) {
                    if (h.includes('t')) {
                        const bottom = canvasRect.y + canvasRect.height;
                        canvasRect.y = bottom - minDim;
                        canvasRect.height = minDim;
                    } else if (h.includes('b')) {
                        canvasRect.height = minDim;
                    }
                }

                // Limitar al canvas
                if (canvasRect.x < 0) {
                    canvasRect.width += canvasRect.x;
                    canvasRect.x = 0;
                }
                if (canvasRect.y < 0) {
                    canvasRect.height += canvasRect.y;
                    canvasRect.y = 0;
                }
                if (canvasRect.x + canvasRect.width > canvas.width) {
                    canvasRect.width = canvas.width - canvasRect.x;
                }
                if (canvasRect.y + canvasRect.height > canvas.height) {
                    canvasRect.height = canvas.height - canvasRect.y;
                }
            }

            // Escalar puntos del lazo correspondientemente al mover/redimensionar la caja
            if (ann.points && ann.points.length > 0) {
                scaleAnnotationPoints(ann, oldCanvasRect, canvasRect, canvas);
            }

            ann.box_2d = canvasToNormalized(canvasRect, canvas);
            dragStartPos = { x: mx, y: my };
            drawAnnotations();
            updateAnnotationsHighlightInList();
        } else {
            updateCursorAndHover(e);
        }
    });

    canvas.addEventListener('mouseup', (e) => {
        const rect = canvas.getBoundingClientRect();
        let mx = e.clientX - rect.left;
        let my = e.clientY - rect.top;
        if (mx < 0) mx = 0;
        if (mx > canvas.width) mx = canvas.width;
        if (my < 0) my = 0;
        if (my > canvas.height) my = canvas.height;

        if (drawingLasso) {
            drawingLasso = false;
            if (drawingLassoPoints.length >= 3) {
                let minX = Infinity;
                let maxX = -Infinity;
                let minY = Infinity;
                let maxY = -Infinity;
                
                drawingLassoPoints.forEach(pt => {
                    if (pt.x < minX) minX = pt.x;
                    if (pt.x > maxX) maxX = pt.x;
                    if (pt.y < minY) minY = pt.y;
                    if (pt.y > maxY) maxY = pt.y;
                });
                
                const w = maxX - minX;
                const h = maxY - minY;
                
                if (w > 4 && h > 4) {
                    const normalizedPoints = drawingLassoPoints.map(pt => ({
                        x: (pt.x / canvas.width) * 1000,
                        y: (pt.y / canvas.height) * 1000
                    }));
                    
                    const boxRect = {
                        x: minX,
                        y: minY,
                        width: w,
                        height: h
                    };
                    const box_2d = canvasToNormalized(boxRect, canvas);
                    
                    const newAnn = {
                        id: Date.now(),
                        type: activeTool,
                        box_2d: box_2d,
                        points: normalizedPoints,
                        description: capitalizeFirstLetter(activeTool)
                    };
                    annotations.push(newAnn);
                    selectedAnnotationIndex = annotations.length - 1;
                    updateAnnotationsList();
                }
            }
            drawingLassoPoints = [];
        } else if (drawingNewBox) {
            drawingNewBox = false;
            const w = Math.abs(mx - newBoxStart.x);
            const h = Math.abs(my - newBoxStart.y);
            
            if (w > 6 && h > 6) {
                const boxRect = {
                    x: Math.min(newBoxStart.x, mx),
                    y: Math.min(newBoxStart.y, my),
                    width: w,
                    height: h
                };
                const box_2d = canvasToNormalized(boxRect, canvas);
                const newAnn = {
                    id: Date.now(),
                    type: activeTool,
                    box_2d: box_2d,
                    description: capitalizeFirstLetter(activeTool)
                };
                annotations.push(newAnn);
                selectedAnnotationIndex = annotations.length - 1;
                updateAnnotationsList();
            }
        }
        
        draggedAnnotationIndex = -1;
        draggedHandle = null;
        drawAnnotations();
    });
}

// Carga dinámica de modelos de Gemini
async function loadVisionModels() {
    const apiKey = localStorage.getItem('gemini_api_key');
    if (!apiKey || visionModelsLoaded) return;
    try {
        const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        if (!listRes.ok) return;
        const listData = await listRes.json();
        
        let availableModels = listData.models.filter(m => m.supportedGenerationMethods.includes('generateContent'));
        const MODELOS_EXCLUIDOS = ['computer-use','robotics','embedding','aqa','imagen','veo','tts','vision','thinking','learnlm','gemma'];
        availableModels = availableModels.filter(m => !MODELOS_EXCLUIDOS.some(x => m.name.toLowerCase().includes(x)));

        const isModernModel = (name) => {
            const n = name.toLowerCase();
            return n.includes('1.5') || n.includes('2.0') || n.includes('2.5') || n.includes('pro') || n.includes('flash');
        };
        availableModels = availableModels.filter(m => isModernModel(m.name));

        if (visionModelSelect && availableModels.length > 0) {
            // Limpiar excepto auto y opciones Claude (Opus 4.8 / Sonnet 5)
            visionModelSelect.innerHTML = `
                <option value="auto">🔍 Selección Automática (Mejor disponible)</option>
                <option value="claude-opus-4-8">Claude Opus 4.8 (Anthropic)</option>
                <option value="claude-sonnet-5">Claude Sonnet 5 (Anthropic)</option>
            `;
            
            // Priorización: 1) Pro, 2) Flash 2.x, 3) Flash 1.5
            const getPriority = (name) => {
                const n = name.toLowerCase();
                if (n.includes('gemini-3')) return 4;
                if (n.includes('2.5-pro') || n.includes('1.5-pro')) return 3;
                if (n.includes('2.5-flash') || n.includes('2.0-flash')) return 2;
                if (n.includes('1.5-flash')) return 1;
                return 0;
            };
            availableModels.sort((a, b) => getPriority(b.name) - getPriority(a.name));

            availableModels.forEach(model => {
                const mName = model.name.replace('models/', '');
                const option = document.createElement('option');
                option.value = mName;
                
                let displayName = mName;
                if (mName.includes('1.5-pro')) displayName = 'Gemini 1.5 Pro (Alta Precisión)';
                else if (mName.includes('2.0-flash-exp')) displayName = 'Gemini 2.0 Flash (Experimental)';
                else if (mName.includes('2.0-flash')) displayName = 'Gemini 2.0 Flash (Rápido y Preciso)';
                else if (mName.includes('1.5-flash-8b')) displayName = 'Gemini 1.5 Flash 8B (Ligero)';
                else if (mName.includes('1.5-flash')) displayName = 'Gemini 1.5 Flash (Rápido)';
                
                option.textContent = displayName;
                visionModelSelect.appendChild(option);
            });
            visionModelsLoaded = true;
        }
    } catch (err) {
        console.error("Error al cargar modelos de visión:", err);
    }
}

if (visionBtn) {
    visionBtn.addEventListener('click', () => {
        visionModal.classList.remove('hidden');
        loadVisionModels();
        setTimeout(resizeCanvas, 100);
    });
}
if (closeVisionBtn) {
    closeVisionBtn.addEventListener('click', () => visionModal.classList.add('hidden'));
}

window.addEventListener('resize', resizeCanvas);

// Definir la función de chips de prompt globalmente
window.selectPresetChip = function(chip) {
    const presetChips = document.querySelectorAll('.preset-chip');
    presetChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const visionPromptInput = document.getElementById('vision-prompt-input');
    if (visionPromptInput) {
        visionPromptInput.value = chip.getAttribute('data-prompt');
        visionPromptInput.focus();
    }
};

// Configurar interactividad de los chips de presets (dinámico)
const presetChips = document.querySelectorAll('.preset-chip');
presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
        window.selectPresetChip(chip);
    });
});

if (visionPromptInput) {
    visionPromptInput.addEventListener('input', () => {
        let matched = false;
        presetChips.forEach(chip => {
            if (visionPromptInput.value === chip.getAttribute('data-prompt')) {
                chip.classList.add('active');
                matched = true;
            } else {
                chip.classList.remove('active');
            }
        });
    });
}

// Iniciar escuchas para canvas
initCanvasEvents();

// Manejar pegado de imagen (Ctrl+V) en el área completa del modal
if (visionModal) {
    visionModal.addEventListener('paste', (e) => {
        const items = (e.clipboardData || e.originalEvent.clipboardData).items;
        let imageItem = null;

        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf('image') === 0) {
                imageItem = items[i];
                break;
            }
        }

        if (imageItem) {
            const blob = imageItem.getAsFile();
            currentVisionMimeType = blob.type;
            
            const reader = new FileReader();
            reader.onload = (event) => {
                const dataUrl = event.target.result;
                if (visionPreviewImg) {
                    visionPreviewImg.onload = () => {
                        resizeCanvas();
                        const toolbar = document.getElementById('vision-annotation-toolbar');
                        if (toolbar) toolbar.classList.remove('hidden');
                    };
                    visionPreviewImg.src = dataUrl;
                    visionPreviewImg.classList.remove('hidden');
                }
                const container = document.getElementById('vision-canvas-container');
                if (container) container.classList.remove('hidden');
                
                const placeholder = document.querySelector('.paste-placeholder');
                if (placeholder) placeholder.style.display = 'none';
                
                currentVisionBase64 = dataUrl.split(',')[1];
                
                // Limpiar anotaciones al cargar una nueva imagen
                annotations = [];
                selectedAnnotationIndex = -1;
                hoveredAnnotationIndex = -1;
                updateAnnotationsList();
                
                setTimeout(() => { if (visionPromptInput) visionPromptInput.focus(); }, 100);
            };
            reader.readAsDataURL(blob);
        }
    });
}

// Drag & Drop de imagen
if (visionPasteArea) {
    visionPasteArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        visionPasteArea.style.borderColor = '#8b5cf6';
        visionPasteArea.style.background = 'rgba(168, 85, 247, 0.1)';
    });

    visionPasteArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        visionPasteArea.style.borderColor = '';
        visionPasteArea.style.background = '';
    });

    visionPasteArea.addEventListener('drop', (e) => {
        e.preventDefault();
        visionPasteArea.style.borderColor = '';
        visionPasteArea.style.background = '';
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.indexOf('image') === 0) {
                currentVisionMimeType = file.type;
                const reader = new FileReader();
                reader.onload = (event) => {
                    const dataUrl = event.target.result;
                    if (visionPreviewImg) {
                        visionPreviewImg.onload = () => {
                            resizeCanvas();
                            const toolbar = document.getElementById('vision-annotation-toolbar');
                            if (toolbar) toolbar.classList.remove('hidden');
                        };
                        visionPreviewImg.src = dataUrl;
                        visionPreviewImg.classList.remove('hidden');
                    }
                    const container = document.getElementById('vision-canvas-container');
                    if (container) container.classList.remove('hidden');
                    
                    const placeholder = document.querySelector('.paste-placeholder');
                    if (placeholder) placeholder.style.display = 'none';
                    
                    currentVisionBase64 = dataUrl.split(',')[1];
                    
                    // Limpiar anotaciones al cargar una nueva imagen
                    annotations = [];
                    selectedAnnotationIndex = -1;
                    hoveredAnnotationIndex = -1;
                    updateAnnotationsList();
                    
                    setTimeout(() => { if (visionPromptInput) visionPromptInput.focus(); }, 100);
                };
                reader.readAsDataURL(file);
            } else {
                alert('Por favor, arrastra una imagen válida.');
            }
        }
    });
}

if (visionAnalyzeBtn) {
    visionAnalyzeBtn.addEventListener('click', async () => {
        const selectedModelValue = visionModelSelect ? visionModelSelect.value : 'auto';
        let apiKey = null;

        if (selectedModelValue.startsWith('claude')) {
            const anthropicKey = localStorage.getItem('anthropic_api_key');
            if (!anthropicKey) {
                alert('Debes configurar tu API Key de Anthropic primero en la configuración.');
                return;
            }
        } else {
            apiKey = localStorage.getItem('gemini_api_key');
            if (!apiKey) {
                alert('Debes configurar tu API Key de Gemini primero en la configuración.');
                return;
            }
        }

        if (!currentVisionBase64) {
            alert('Por favor pega (Ctrl+V) o arrastra una imagen primero.');
            return;
        }

        const userPrompt = visionPromptInput.value.trim() || 'Describe detalladamente los hallazgos radiográficos de esta lesión/imagen en términos técnicos odontológicos/maxilofaciales.';
        
        const originalText = visionAnalyzeBtn.innerHTML;
        visionAnalyzeBtn.innerHTML = '<span class="pulse" style="display:inline-block; margin-right:8px;"></span> Analizando imagen...';
        visionAnalyzeBtn.disabled = true;
        visionResultContainer.classList.add('hidden');

        try {
            let successResponse = null;
            let lastErrorMsg = "";

            if (selectedModelValue.startsWith('claude')) {
                const anthropicKey = localStorage.getItem('anthropic_api_key');
                const payload = {
                    model: selectedModelValue,
                    max_tokens: 4096,
                    system: RADIOLOGY_SYSTEM_PROMPT,
                    messages: [
                        {
                            role: "user",
                            content: [
                                {
                                    type: "image",
                                    source: {
                                        type: "base64",
                                        media_type: currentVisionMimeType,
                                        data: currentVisionBase64
                                    }
                                },
                                {
                                    type: "text",
                                    text: userPrompt
                                }
                            ]
                        }
                    ]
                };

                try {
                    const response = await fetch('https://api.anthropic.com/v1/messages', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'x-api-key': anthropicKey,
                            'anthropic-version': '2023-06-01',
                            'anthropic-dangerous-direct-browser-access': 'true'
                        },
                        body: JSON.stringify(payload)
                    });

                    if (response.ok) {
                        const responseData = await response.json();
                        if (responseData.content && responseData.content.length > 0 && responseData.content[0].text) {
                            const resultText = responseData.content[0].text;
                            successResponse = {
                                candidates: [
                                    {
                                        content: {
                                            parts: [
                                                { text: resultText }
                                            ]
                                        }
                                    }
                                ]
                            };
                        } else {
                            lastErrorMsg = "No se pudo obtener respuesta de Claude.";
                        }
                    } else {
                        const errData = await response.json().catch(() => ({}));
                        lastErrorMsg = errData.error?.message || `HTTP ${response.status}`;
                    }
                } catch (err) {
                    console.error("Error al consultar Anthropic:", err);
                    if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError') || err.message.includes('CORS')) {
                        throw new Error(`Error de red al conectar con Anthropic. Esto suele deberse a restricciones de CORS del navegador para llamadas directas a APIs externas.\n\nSolución: Instala y activa una extensión de CORS bypass (ej: 'Allow CORS: Access-Control-Allow-Origin') en tu navegador o configura un proxy local.`);
                    } else {
                        throw err;
                    }
                }
            } else {
                let validModels = [];
                let availableModels = [];

            try {
                const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
                if (listRes.ok) {
                    const listData = await listRes.json();
                    availableModels = listData.models.filter(m => m.supportedGenerationMethods.includes('generateContent'));
                    availableModels = availableModels.filter(m => !m.name.toLowerCase().includes('computer-use'));
                }
            } catch (listErr) {
                console.warn("No se pudo obtener la lista de modelos de Gemini dinámicamente en visión. Usando fallbacks.", listErr);
            }

            if (availableModels.length > 0) {
                if (selectedModelValue !== 'auto') {
                    const found = availableModels.find(m => m.name.endsWith(selectedModelValue));
                    if (found) validModels.push(found);
                }

                const priorityOrder = [
                    'gemini-3.5-flash',
                    'gemini-3-flash',
                    'gemini-flash-latest',
                    'gemini-2.5-flash',
                    'gemini-2.5-pro',
                    'gemini-2.0-flash'
                ];

                priorityOrder.forEach(pName => {
                    const found = availableModels.find(m => m.name.endsWith(pName));
                    if (found && !validModels.find(vm => vm.name === found.name)) {
                        validModels.push(found);
                    }
                });

                availableModels.forEach(m => {
                    const isModern = m.name.includes('1.5') || m.name.includes('2.0') || m.name.includes('2.5') || m.name.includes('pro') || m.name.includes('flash');
                    if (isModern && !validModels.find(vm => vm.name === m.name)) {
                        validModels.push(m);
                    }
                });
            }

            if (validModels.length === 0) {
                if (selectedModelValue !== 'auto') {
                    validModels.push({ name: `models/${selectedModelValue}` });
                } else {
                    const fallbackModels = ['gemini-3.5-flash', 'gemini-3-flash', 'gemini-2.5-flash'];
                    fallbackModels.forEach(mName => {
                        validModels.push({ name: `models/${mName}` });
                    });
                }
            }

            const payload = {
                systemInstruction: {
                    parts: [{ text: RADIOLOGY_SYSTEM_PROMPT }]
                },
                contents: [
                    {
                        role: "user",
                        parts: [
                            { text: userPrompt },
                            {
                                inlineData: {
                                    mimeType: currentVisionMimeType,
                                    data: currentVisionBase64
                                }
                            }
                        ]
                    }
                ],
                generationConfig: { 
                    temperature: 0.2,
                    responseMimeType: "application/json"
                }
            };

            let successResponse = null;
            let lastErrorMsg = "";

            for (const model of validModels) {
                const modelName = model.name.replace('models/', '');
                const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
                
                try {
                    const response = await fetch(url, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    
                    if (response.ok) {
                        successResponse = await response.json();
                        break;
                    } else {
                        const errData = await response.json();
                        lastErrorMsg = errData.error?.message || "Error desconocido";
                    }
                } catch (err) {
                    lastErrorMsg = err.message;
                }
            }
            } // Fin del bloque else para Gemini

            if (!successResponse) {
                throw new Error(`Ningún modelo procesó la imagen. Último error: ${lastErrorMsg}`);
            }

            const data = successResponse;
            
            if (data.candidates && data.candidates.length > 0) {
                const resultText = data.candidates[0].content.parts[0].text;
                
                let reportText = "";
                let parsedDetections = [];
                
                try {
                    const cleanedJSON = cleanJSONString(resultText);
                    const parsed = JSON.parse(cleanedJSON);
                    reportText = parsed.reportMarkdown || "No se devolvió texto en el reporte.";
                    parsedDetections = parsed.suspicions || [];
                } catch (e) {
                    console.error("Error al parsear JSON de la IA:", e);
                    reportText = resultText;
                    parsedDetections = [];
                }

                visionResultText.innerHTML = parseMarkdownToHTML(reportText);
                visionResultContainer.classList.remove('hidden');

                // Procesar detecciones mapeadas
                annotations = parsedDetections.map((det, index) => {
                    let type = 'caries';
                    const labelLower = (det.label || '').toLowerCase();
                    const descLower = (det.description || '').toLowerCase();
                    const typeField = (det.type || '').toLowerCase();
                    
                    if (typeField === 'apical' || labelLower.includes('apical') || descLower.includes('apical') || labelLower.includes('infecc') || descLower.includes('infecc')) {
                        type = 'apical';
                    } else if (typeField === 'oseo' || labelLower.includes('oseo') || descLower.includes('oseo') || labelLower.includes('hueso') || descLower.includes('hueso') || labelLower.includes('periodon') || descLower.includes('periodon')) {
                        type = 'oseo';
                    }
                    
                    let box = det.box_2d || [0, 0, 0, 0];
                    // Si los valores están en rango 0.0 - 1.0 (float) en vez de 0 - 1000, los reescalamos
                    if (box.some(val => val > 0 && val <= 1.0)) {
                        const maxVal = Math.max(...box);
                        if (maxVal <= 1.0) {
                            box = box.map(val => Math.round(val * 1000));
                        }
                    }
                    
                    return {
                        id: Date.now() + index + Math.random(),
                        type: type,
                        box_2d: box,
                        label: det.label || capitalizeFirstLetter(type),
                        description: det.description || det.label || capitalizeFirstLetter(type)
                    };
                }).filter(ann => {
                    const [ymin, xmin, ymax, xmax] = ann.box_2d;
                    return (ymax > ymin && xmax > xmin && ymin >= 0 && xmin >= 0 && ymax <= 1000 && xmax <= 1000);
                });

                selectedAnnotationIndex = -1;
                hoveredAnnotationIndex = -1;

                updateAnnotationsList();
                resizeCanvas();
            } else {
                throw new Error("Gemini no devolvió ningún contenido.");
            }

        } catch (error) {
            console.error("Error en Copiloto Visual:", error);
            alert(`Ocurrió un error: ${error.message}`);
        } finally {
            visionAnalyzeBtn.innerHTML = originalText;
            visionAnalyzeBtn.disabled = false;
        }
    });
}

if (visionCopyBtn) {
    visionCopyBtn.addEventListener('click', () => {
        const text = visionResultText.innerText;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = visionCopyBtn.innerHTML;
            visionCopyBtn.innerHTML = '<i data-lucide="check" style="width: 14px; height: 14px;"></i> Copiado!';
            if (typeof lucide !== 'undefined') lucide.createIcons();
            setTimeout(() => {
                visionCopyBtn.innerHTML = originalText;
            }, 2000);
        }).catch(err => {
            console.error('Error al copiar: ', err);
            alert('Error al copiar al portapapeles');
        });
    });
}

// === GESTIÓN DE INDICADOR DE SINCRONIZACIÓN ===
function updateSyncIndicator(state) {
    const indicator = document.getElementById('ai-sync-indicator');
    if (!indicator) return;

    // Resetear clases
    indicator.className = 'ai-sync-indicator ' + state;

    const iconSpan = indicator.querySelector('.indicator-icon');
    const textSpan = indicator.querySelector('.indicator-text');

    const nPend = (state === 'idle' && window.GTXDictReview) ? window.GTXDictReview.count() : 0;
    if (state === 'idle' && nPend > 0) {
        indicator.className = 'ai-sync-indicator pending';
        iconSpan.innerHTML = '<i data-lucide="list-checks"></i>';
        textSpan.textContent = `${nPend} corrección${nPend === 1 ? '' : 'es'} por revisar`;
        indicator.title = 'Clic para revisar las correcciones aprendidas';
    } else if (state === 'idle') {
        iconSpan.innerHTML = '<i data-lucide="sparkles"></i>';
        textSpan.textContent = 'Inteligencia al día';
    } else if (state === 'learning') {
        iconSpan.innerHTML = '<i data-lucide="refresh-cw"></i>';
        textSpan.textContent = 'Sincronizando...';
    } else if (state === 'success') {
        iconSpan.innerHTML = '<i data-lucide="check-circle-2"></i>';
        textSpan.textContent = '¡Corrección aprendida!';
    }
    
    // Re-crear iconos de Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// === COMPROBACIÓN ASÍNCRONA DE APRENDIZAJE ===
// ¿'editado' parece una EDICIÓN de 'original' (mismo informe con cambios menores),
// o es un texto totalmente nuevo (un dictado nuevo)? Evita aprender de textos no relacionados
// y evita llamadas inútiles a Gemini que ralentizaban el procesado.
function _pareceEdicion(original, editado) {
    if (!original || !editado) return false;
    const a = original.trim(), b = editado.trim();
    if (!a || !b) return false;
    const lenRatio = Math.min(a.length, b.length) / Math.max(a.length, b.length);
    if (lenRatio < 0.5) return false; // longitudes muy distintas -> es un dictado nuevo
    const setA = new Set(a.toLowerCase().split(/\s+/).filter(Boolean));
    const setB = new Set(b.toLowerCase().split(/\s+/).filter(Boolean));
    let inter = 0;
    for (const w of setA) if (setB.has(w)) inter++;
    const union = new Set([...setA, ...setB]).size;
    const jaccard = union ? inter / union : 0;
    return jaccard >= 0.4; // comparten suficientes palabras -> es una edición real
}

async function triggerCorrectionCheck() {
    // Si hay un temporizador activo, lo limpiamos
    if (learnDebounceTimer) {
        clearTimeout(learnDebounceTimer);
        learnDebounceTimer = null;
    }

    const currentText = transcriptionArea ? transcriptionArea.value.trim() : '';
    const cleanLastSystemText = lastSystemText.trim();
    const apiKey = localStorage.getItem('gemini_api_key');

    if (!apiKey) return;
    if (!currentText || !cleanLastSystemText) {
        lastSystemText = currentText;
        return;
    }

    if (currentText !== cleanLastSystemText) {
        // Marcamos como sincronizado para evitar ejecuciones repetidas
        lastSystemText = currentText;
        // Solo aprendemos si el texto actual parece una EDICIÓN del informe anterior.
        // Si es un dictado nuevo (texto muy distinto), evitamos una llamada inútil a Gemini
        // que además competía por la cuota gratuita con el procesado real.
        if (_pareceEdicion(cleanLastSystemText, currentText)) {
            await learnCorrections(cleanLastSystemText, currentText, apiKey);
        }
    }
}

// === APRENDIZAJE AUTOMÁTICO DE CORRECCIONES ===
async function learnCorrections(original, edited, apiKey) {
    if (!original.trim() || !edited.trim() || original.trim() === edited.trim()) {
        return;
    }

    updateSyncIndicator('learning');

    try {
        const prompt = `Compara el texto original con el texto editado por el usuario. 
El usuario ha corregido errores de dictado o términos médicos/radiológicos.
Extrae UNICAMENTE las palabras o frases cortas que fueron corregidas.
Ignora cambios de formato, mayúsculas a principio de oración, o puntuación.
Devuelve EXCLUSIVAMENTE un objeto JSON donde las claves son las palabras mal escritas (en el original) y los valores son las correcciones (en el editado).
Si no hay correcciones relevantes de palabras, devuelve {}.

Original: "${original}"
Editado: "${edited}"`;

        const payload = {
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.1, responseMimeType: "application/json" }
        };

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modeloGeminiRapido()}:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            const data = await response.json();
            const resultText = data.candidates[0].content.parts[0].text;
            const newCorrections = JSON.parse(resultText);
            
            // Ya NO se agregan directo al diccionario: quedan como PROPUESTAS que el usuario
            // aprueba o rechaza en el modal del Diccionario (evita aprender "basura").
            let addedCount = 0;
            const pend = (window.GTXDictReview && window.GTXDictReview.loadPending()) || {};
            for (const [wrong, right] of Object.entries(newCorrections || {})) {
                if (typeof wrong !== 'string' || typeof right !== 'string') continue;
                const w = wrong.toLowerCase().trim();
                const r = right.trim();
                if (!w || !r || w === r.toLowerCase()) continue;
                if (correctionsDict[w] || pend[w]) continue;
                if (window.GTXDictReview && window.GTXDictReview.isRejected(w, r)) continue;
                if (!esReglaDiccionarioSegura(w, r)) continue;
                pend[w] = { right: r, date: Date.now(), ctx: window.GTXDictReview ? window.GTXDictReview.context(original, w) : '' };
                addedCount++;
            }

            if (addedCount > 0 && window.GTXDictReview) {
                window.GTXDictReview.savePending(pend);
                console.log(`${addedCount} corrección(es) propuesta(s) para revisar.`);
            }
            updateSyncIndicator('idle');
        } else {
            updateSyncIndicator('idle');
        }
    } catch (e) {
        console.error("Error aprendiendo correcciones:", e);
        updateSyncIndicator('idle');
    }
}
