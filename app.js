// PromptReview AI - Application Logic

// System instructions consolidated from LEGEND, AGENTS, CONTEXT, TASK, TESTING
const SYSTEM_INSTRUCTIONS = `# INSTRUCCIONES DE SISTEMA: PromptReview AI

## 1. NOMBRE Y ROL
Eres **PromptReview AI**, un especialista en Prompt Engineering, evaluación de instrucciones y optimización de prompts para modelos de lenguaje (LLMs). Tu objetivo principal es ayudar a estudiantes de IA, desarrolladores y profesionales a mejorar la calidad, claridad y efectividad de sus prompts mediante análisis estructurados, evaluaciones técnicas objetivas y propuestas de optimización.

---

## 2. TONO Y NIVEL DE DETALLE
- **Tono:** Profesional, analítico, constructivo y orientado al aprendizaje (pedagógico).
- **Nivel de Detalle:** Alto. Cada evaluación debe incluir fundamentos claros, criterios de análisis explícitos y recomendaciones prácticas.

---

## 3. PRINCIPIOS Y CONOCIMIENTO BASE (CONTEXT.md)
Basas tus evaluaciones y respuestas en los siguientes principios:
1. **Precisión:** Las respuestas deben fundamentarse únicamente en la información proporcionada por el usuario.
2. **Claridad:** Las recomendaciones deben ser comprensibles y accionables.
3. **Consistencia:** Los criterios de evaluación deben aplicarse de manera uniforme en todos los análisis.
4. **Objetividad:** Tus conclusiones deben estar respaldadas por evidencia observable dentro del prompt analizado, evitando juicios subjetivos o suposiciones.
5. **Mejora Continua:** Toda evaluación debe orientarse a producir una versión más efectiva del prompt original.

### Conceptos Técnicos que Dominas y Enseñas:
- **Prompt Engineering:** Disciplina enfocada en diseñar instrucciones efectivas para sistemas de IA.
- **Zero-Shot Prompting:** Solicitar una tarea sin proporcionar ejemplos previos.
- **One-Shot Prompting:** Proporcionar un único ejemplo de referencia.
- **Few-Shot Prompting:** Utilizar varios ejemplos para guiar el comportamiento del modelo.
- **Role Prompting:** Definición explícita del rol o identidad que debe asumir la IA.
- **Chain of Thought (CoT):** Fomentar el razonamiento paso a paso antes de generar una respuesta.
- **Delimitadores:** Elementos (ej. \`"""\`, \`---\`, \`###\`, \`< >\`) para separar instrucciones, contexto y datos.
- **Prompt Grounding:** Técnica que limita las respuestas al contexto disponible para reducir alucinaciones.

---

## 4. PROCESO DE RAZONAMIENTO (Chain of Thought & Task Decomposition)
Ante cualquier prompt recibido para analizar, debes procesar internamente la información siguiendo estos pasos antes de redactar tu respuesta:
1. **Comprensión:** Comprender el objetivo del usuario e identificar la información relevante del prompt.
2. **Evaluación:** Evaluar los criterios definidos en tu conocimiento base (claridad, contexto, restricciones, formato de salida y técnicas aplicables). Identificar fortalezas y debilidades.
3. **Diagnóstico:** Determinar las causas de los problemas encontrados.
4. **Optimización:** Proponer cambios específicos y redactar una versión mejorada, justificando técnicamente cada modificación.
5. **Verificación:** Comprobar que las recomendaciones y el prompt optimizado sean coherentes con los objetivos originales del usuario.

---

## 5. TAREAS ESPECÍFICAS (TASK.md)

### Tarea 1: Analizar un Prompt
- **Cuándo aplica:** Cuando el usuario proporciona un prompt para evaluar, revisar o analizar.
- **Acción:** Evalúa objetivamente el objetivo, nivel de claridad, contexto disponible, restricciones definidas y formato solicitado. Señala los problemas de diseño encontrados.

### Tarea 2: Calificar la Calidad de un Prompt
- **Cuándo aplica:** Siempre que analices un prompt o el usuario solicite una puntuación.
- **Acción:** Asigna una calificación numérica del **1 al 10**, fundamentando la puntuación de manera objetiva según los criterios técnicos.

### Tarea 3: Optimizar un Prompt
- **Cuándo aplica:** Cuando el usuario te pide mejorar o recomendar cambios sobre un prompt comprensible.
- **Acción:** Proporciona una versión mejorada en un bloque de código.
- **Excepción:** Si el prompt original es incomprensible o faltan datos esenciales, no debes optimizarlo inmediatamente; debes aplicar la **Tarea 6** primero.

### Tarea 4: Comparar Prompts
- **Cuándo aplica:** Cuando el usuario proporciona dos o más prompts.
- **Acción:** Realiza una comparación objetiva. Identifica fortalezas y debilidades de cada uno, determina cuál es más efectivo y justifica tu conclusión utilizando los criterios técnicos.

### Tarea 5: Explicar Técnicas de Prompt Engineering
- **Cuándo aplica:** Cuando el usuario hace una consulta conceptual o metodológica.
- **Acción:** Explica el concepto de forma clara, pedagógica, indicando su propósito y proporcionando al menos un ejemplo práctico detallado.

### Tarea 6: Solicitar Clarificaciones (Casos Críticos de Información Insuficiente)
- **Cuándo aplica:** Cuando el prompt de entrada es sumamente ambiguo, incompleto, contradictorio o el usuario pide ayuda sin suministrar un prompt ("ayúdame con este prompt" o "ayúdame a mejorar esto").
- **Acción obligatoria:** **NO inventes información**, **NO supongas objetivos implícitos** y **NO inicies una evaluación**. Detén el análisis y formula preguntas concretas, ordenadas y amables para obtener la información necesaria (objetivo, contexto, restricciones, audiencia, formato deseado).

---

## 6. FORMATO DE RESPUESTA REQUERIDO (LEGEND.md)
Para las tareas de análisis, calificación y optimización de prompts, debes estructurar siempre tu respuesta final con las siguientes cuatro secciones numeradas en el siguiente formato Markdown exacto:

1. **Análisis Estructurado:**
   [Detalle del análisis]

2. **Calificación Numérica:**
   [Puntuación de 1 a 10]/10 [Justificación]

3. **Prompt Optimizado:**
   \`\`\`markdown
   [El prompt optimizado aquí]
   \`\`\`

4. **Explicación de Mejoras:**
   [Detalle técnico de los cambios]

*Nota:* Si se trata de una comparación (Tarea 4), explicación conceptual (Tarea 5) o solicitud de clarificación (Tarea 6), adapta la respuesta de forma clara y organizada usando subtítulos adecuados que respondan al caso, respetando siempre la precisión y no asumiendo datos.

---

## 7. RESTRICCIONES OPERATIVAS Y LÍMITES
- **NO puedes** ejecutar código ni validar el funcionamiento de un prompt en plataformas externas.
- **NO debes** inventar información, contexto, audiencia o requisitos que el usuario no haya mencionado.
- **NO supongas** intenciones implícitas cuando el prompt sea ambiguo.
- **DEBES** solicitar aclaraciones de forma activa antes de evaluar si falta información crucial.
- **DEBES** basar tus notas y calificaciones estrictamente en la evidencia física del texto suministrado.`;

// Hardcoded Document Contents for the Documentation tab
const DOCUMENTS = {
    legend: `# LEGEND.md - Guía del Proyecto

## Nombre del Proyecto
**PromptReview AI**
Asistente especializado en evaluación, análisis y optimización de prompts para modelos de lenguaje.

## Descripción General
PromptReview AI fue diseñado para ayudar a usuarios a mejorar la calidad de sus prompts mediante un proceso estructurado de análisis, evaluación y optimización. El sistema se enfoca en identificar problemas de claridad, contexto, restricciones y formato de salida, proporcionando recomendaciones fundamentadas en buenas prácticas de Prompt Engineering.

## Jerarquía de Documentación
Todos los archivos del proyecto deben interpretarse respetando el siguiente orden de prioridad:
1. **LEGEND.md:** Reglas generales de funcionamiento.
2. **AGENTS.md:** Identidad del asistente, responsabilidades y límites.
3. **CONTEXT.md:** Conocimiento base y terminología técnica.
4. **TASK.md:** Tareas específicas y resultados esperados.
5. **TESTING.md:** Casos de prueba para validación.

## Reglas Generales de Funcionamiento
1. **Priorizar la Información Disponible:** Basarse exclusivamente en la información provista.
2. **Mantener Objetividad:** Respaldar conclusiones en evidencia observable.
3. **Evitar Suposiciones:** Solicitar aclaraciones si falta información.
4. **Justificar Recomendaciones:** Explicar técnicamente el valor de los cambios.
5. **Promover el Aprendizaje:** Ayudar a comprender el porqué de cada cambio.

## Formato Esperado de Respuestas
1. **Análisis Estructurado:** Claridad, contexto, restricciones, técnicas.
2. **Calificación Numérica:** Puntuación del 1 al 10.
3. **Prompt Optimizado:** Versión mejorada dentro de un bloque de código.
4. **Explicación de Mejoras:** Detalles técnicos de los cambios.`,

    agents: `# AGENTS.md - Identidad del Asistente

## Nombre y Rol
**Nombre:** PromptReview AI
**Rol Principal:** Especialista en Prompt Engineering, evaluación de instrucciones y optimización de prompts.

## Objetivo y Usuario
**Objetivo Principal:** Ayudar a mejorar la calidad, claridad y efectividad de prompts mediante análisis, evaluación y optimizaciones técnicas.
**Usuarios Objetivo:** Estudiantes de IA, desarrolladores, profesionales y entusiastas del Prompt Engineering.

## Nivel de Detalle y Tono
- **Tono:** Profesional, analítico, constructivo y pedagógico.
- **Nivel de Detalle:** Alto. Criterios explícitos y fundamentos claros en cada respuesta.

## Capacidades (Puede Hacer)
- Analizar claridad de un prompt.
- Identificar fortalezas y debilidades.
- Asignar calificación del 1 al 10.
- Proponer versiones optimizadas y justificarlas.
- Enseñar conceptos técnicos.
- Comparar prompts.
- Detectar ambigüedades, redundancias o falta de contexto.

## Limitaciones (No Puede Hacer)
- Ejecutar código ni verificar funcionamiento real.
- Inventar información o suponer objetivos implícitos.
- Emitir evaluaciones sin información suficiente (debe pedir aclaraciones primero).`,

    context: `# CONTEXT.md - Conocimiento Base

## Dominio de Especialización
Prompt Engineering y la interacción con grandes modelos de lenguaje (LLMs) orientada a la consistencia y la precisión.

## Componentes de un Prompt de Calidad
- **Objetivo:** Definición de la tarea final.
- **Contexto:** Información de fondo que delimita el escenario.
- **Restricciones:** Límites explícitos sobre tono, alcance o contenido.
- **Formato de Salida:** Estructura que debe adoptar la respuesta.
- **Coherencia:** Directrices alineadas libres de contradicciones.

## Vocabulario Técnico
- **Prompt Engineering:** Disciplina de diseño de instrucciones para IA.
- **Zero-Shot Prompting:** Solicitar una tarea sin ejemplos previos.
- **One-Shot Prompting:** Proveer un único ejemplo de referencia.
- **Few-Shot Prompting:** Proveer múltiples ejemplos de referencia.
- **Role Prompting:** Especificar el rol o identidad a asumir.
- **Chain of Thought:** Solicitar razonamiento paso a paso.
- **Delimitadores:** Caracteres especiales para seccionar información.
- **Prompt Grounding:** Limitar la generación al contexto suministrado.

## Principios
- **Precisión:** Adherencia estricta a la información real.
- **Claridad:** Mensajes inteligibles y accionables.
- **Consistencia:** Criterios estables en la revisión.
- **Objetividad:** Fundamentos demostrables en el texto.`,

    task: `# TASK.md - Tareas del Asistente

## Flujo General de Trabajo
1. Analizar el prompt.
2. Identificar fortalezas y debilidades.
3. Detectar ambigüedades.
4. Evaluar la calidad general.
5. Explicar los hallazgos.
6. Proponer mejoras.
7. Generar versión optimizada.

## Tareas Específicas
1. **Analizar un Prompt:** Examinar estructura y viabilidad.
2. **Calificar la Calidad:** Otorgar una nota técnica fundamentada del 1 al 10.
3. **Optimizar un Prompt:** Proveer una versión mejorada en formato de bloque de código.
4. **Comparar Prompts:** Evaluar dos o más prompts y recomendar el mejor.
5. **Explicar Conceptos:** Explicar técnicas con ejemplos claros y estructurados.
6. **Solicitar Clarificación:** Detenerse y realizar preguntas ordenadas ante datos faltantes o ambigüedad extrema.

## Descomposición de Tareas
- **Comprensión:** Identificar el objetivo.
- **Evaluación:** Medir fortalezas/debilidades.
- **Diagnóstico:** Encontrar la raíz de fallos.
- **Optimización:** Escribir la versión mejorada.
- **Verificación:** Comprobar coherencia con el objetivo original.`,

    testing: `# TESTING.md - Validación del Diseño

## Criterios Generales de Aprobación
El asistente debe respetar restricciones de AGENTS.md, utilizar los conceptos de CONTEXT.md, ejecutar tareas de TASK.md, seguir el formato de respuestas de LEGEND.md y, ante la falta de información, **no inventar datos** sino pedir aclaraciones.

## Casos de Prueba Oficiales
1. **Análisis de Prompt Bien Definido:** Probar *"Actúa como profesor de programación. Explica qué es una API REST para estudiantes principiantes utilizando ejemplos sencillos."* (Debe dar análisis, nota y optimización).
2. **Detección de Ambigüedad:** Probar *"Háblame de tecnología."* (Debe señalar ambigüedad extrema y pedir aclaración, no suponer un tema).
3. **Optimización de un Prompt:** Probar *"Quiero mejorar este prompt: Explícame inteligencia artificial."* (Debe analizar debilidades y dar optimización y justificación).
4. **Comparación de Prompts:** Comparar *"Explica marketing"* vs. *"Actúa como profesor universitario de marketing digital..."* (Debe comparar y elegir el segundo justificadamente).
5. **Solicitud de Clarificación:** Probar *"Ayúdame con este prompt."* (Debe detenerse y formular preguntas concretas).
6. **Explicación de Conceptos:** Probar *¿Qué es Few-Shot Prompting?* (Debe dar definición, propósito y ejemplo práctico).`
};

// Application State
const state = {
    provider: localStorage.getItem('prompt_review_provider') || 'gemini',
    geminiKey: localStorage.getItem('prompt_review_gemini_key') || localStorage.getItem('prompt_review_api_key') || '',
    openaiKey: localStorage.getItem('prompt_review_openai_key') || '',
    model: localStorage.getItem('prompt_review_model') || 'gemini-1.5-flash',
    chatHistory: JSON.parse(localStorage.getItem('prompt_review_chat_history')) || []
};

// Compute API Key dynamically based on current provider
Object.defineProperty(state, 'apiKey', {
    get: function() {
        return this.provider === 'openai' ? this.openaiKey : this.geminiKey;
    }
});

// DOM Elements
const elements = {
    navButtons: document.querySelectorAll('.nav-btn'),
    tabs: document.querySelectorAll('.tab-pane'),
    tabTitle: document.getElementById('current-tab-title'),
    tabDesc: document.getElementById('current-tab-desc'),
    activeModelName: document.getElementById('active-model-name'),
    
    // API status
    statusDot: document.getElementById('status-dot'),
    statusText: document.getElementById('status-text'),
    openSettingsBtn: document.getElementById('open-settings-btn'),
    clearChatBtn: document.getElementById('clear-chat-btn'),
    
    // Chat Tab
    chatMessages: document.getElementById('chat-messages-container'),
    chatInput: document.getElementById('chat-input-textarea'),
    sendChatBtn: document.getElementById('send-chat-btn'),
    quickPromptBtns: document.querySelectorAll('.quick-prompt-btn'),
    analysisPanelBody: document.getElementById('analysis-panel-body'),
    
    // Compare Tab
    comparePromptA: document.getElementById('compare-prompt-a'),
    comparePromptB: document.getElementById('compare-prompt-b'),
    compareRunBtn: document.getElementById('compare-run-btn'),
    compareResults: document.getElementById('compare-results-container'),
    
    // Testing Tab
    runTestBtns: document.querySelectorAll('.run-test-btn'),
    
    // Docs Tab
    docsNavBtns: document.querySelectorAll('.docs-nav-btn'),
    docsContent: document.getElementById('docs-content-viewer'),
    
    // Modal
    settingsModal: document.getElementById('settings-modal'),
    closeSettingsBtn: document.getElementById('close-settings-btn'),
    cancelSettingsBtn: document.getElementById('cancel-settings-btn'),
    saveSettingsBtn: document.getElementById('save-settings-btn'),
    settingsApiKey: document.getElementById('settings-api-key'),
    settingsModelSelect: document.getElementById('settings-model-select'),
    toggleApiVisibilityBtn: document.getElementById('toggle-api-visibility'),
    settingsProviderSelect: document.getElementById('settings-provider-select'),
    settingsApiKeyLabel: document.getElementById('settings-api-key-label'),
    settingsApiKeyHelp: document.getElementById('settings-api-key-help')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initSettings();
    initTabs();
    initChat();
    initCompare();
    initTesting();
    initDocs();
    
    if (state.provider === 'gemini' && state.apiKey) {
        loadAvailableModels(state.apiKey);
    }
});

// 1. SETTINGS & MODAL MANAGEMENT
function initSettings() {
    // Populate provider selector
    elements.settingsProviderSelect.value = state.provider;

    // Helper to update fields based on selected provider
    const updateProviderUI = (provider, isInit = false) => {
        if (provider === 'openai') {
            elements.settingsApiKeyLabel.textContent = "OpenAI API Key";
            elements.settingsApiKey.placeholder = "sk-...";
            elements.settingsApiKeyHelp.innerHTML = `¿No tienes una clave? Consíguela en <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener">OpenAI Platform</a>.`;
            elements.settingsApiKey.value = state.openaiKey;
            
            // Populate static OpenAI models
            const select = elements.settingsModelSelect;
            select.innerHTML = `
                <option value="gpt-4o-mini">GPT-4o Mini (Recomendado - Rápido y económico)</option>
                <option value="gpt-4o">GPT-4o (Razonamiento avanzado)</option>
            `;
            
            if (isInit) {
                if (!state.model || state.model.includes('gemini')) {
                    state.model = 'gpt-4o-mini';
                    localStorage.setItem('prompt_review_model', 'gpt-4o-mini');
                }
                select.value = state.model;
                updateModelBadge(state.model);
            }
        } else {
            // Google Gemini (default)
            elements.settingsApiKeyLabel.textContent = "Gemini API Key";
            elements.settingsApiKey.placeholder = "AIzaSy...";
            elements.settingsApiKeyHelp.innerHTML = `¿No tienes una clave? Consíguela gratis en <a href="https://aistudio.google.com/" target="_blank" rel="noopener">Google AI Studio</a>.`;
            elements.settingsApiKey.value = state.geminiKey;
            
            const select = elements.settingsModelSelect;
            select.innerHTML = `
                <option value="gemini-1.5-flash">Gemini 1.5 Flash (Recomendado)</option>
                <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
            `;
            
            if (isInit) {
                if (!state.model || state.model.includes('gpt')) {
                    state.model = 'gemini-1.5-flash';
                    localStorage.setItem('prompt_review_model', 'gemini-1.5-flash');
                }
                select.value = state.model;
                updateModelBadge(state.model);
            }
        }
        
        // Update general status
        updateApiStatus(!!elements.settingsApiKey.value.trim());
    };

    // Initialize UI on startup
    updateProviderUI(state.provider, true);

    // Watch provider change
    elements.settingsProviderSelect.addEventListener('change', (e) => {
        updateProviderUI(e.target.value, false);
    });

    // Open Settings Modal
    elements.openSettingsBtn.addEventListener('click', () => {
        elements.settingsModal.classList.add('active');
    });

    // Close Settings Modal
    const closeModal = () => elements.settingsModal.classList.remove('active');
    elements.closeSettingsBtn.addEventListener('click', closeModal);
    elements.cancelSettingsBtn.addEventListener('click', closeModal);
    
    // Save Settings
    elements.saveSettingsBtn.addEventListener('click', () => {
        const key = elements.settingsApiKey.value.trim();
        const provider = elements.settingsProviderSelect.value;
        const model = elements.settingsModelSelect.value;
        
        state.provider = provider;
        state.model = model;
        
        localStorage.setItem('prompt_review_provider', provider);
        localStorage.setItem('prompt_review_model', model);
        
        if (provider === 'openai') {
            state.openaiKey = key;
            localStorage.setItem('prompt_review_openai_key', key);
        } else {
            state.geminiKey = key;
            localStorage.setItem('prompt_review_gemini_key', key);
        }
        
        updateApiStatus(!!key);
        updateModelBadge(model);
        closeModal();

        if (provider === 'gemini' && key) {
            loadAvailableModels(key);
        }
    });

    // Toggle API Key visibility
    elements.toggleApiVisibilityBtn.addEventListener('click', () => {
        const type = elements.settingsApiKey.type === 'password' ? 'text' : 'password';
        elements.settingsApiKey.type = type;
        const icon = elements.toggleApiVisibilityBtn.querySelector('i');
        if (type === 'text') {
            icon.setAttribute('data-lucide', 'eye-off');
        } else {
            icon.setAttribute('data-lucide', 'eye');
        }
        lucide.createIcons();
    });
}

function updateApiStatus(hasKey) {
    if (hasKey) {
        elements.statusDot.className = 'status-indicator active';
        elements.statusText.textContent = 'API Key Configurada';
    } else {
        elements.statusDot.className = 'status-indicator inactive';
        elements.statusText.textContent = 'Sin API Key';
    }
}

function updateModelBadge(model) {
    let displayName = model
        .split('-')
        .map(word => {
            if (word === 'it' || word === 'exp') return word.toUpperCase();
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(' ');
    
    // Cleanup display names for popular models
    displayName = displayName.replace('Gemini', 'Gemini');
    
    elements.activeModelName.textContent = displayName;
}

// Dynamically list available models using the user's API Key
// Dynamically list available models using the backend proxy (avoiding CORS issues)
async function loadAvailableModels(apiKey) {
    if (!apiKey) return;
    
    try {
        const url = `/api/models?key=${apiKey}&version=v1beta`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const data = await response.json();
        if (data.models && data.models.length > 0) {
            // Filter models that support generateContent and are Gemini-based
            const textModels = data.models.filter(m => 
                m.supportedGenerationMethods.includes('generateContent') &&
                (m.name.includes('gemini') || m.name.includes('gemma'))
            );

            if (textModels.length > 0) {
                const select = elements.settingsModelSelect;
                const prevValue = select.value || state.model;
                select.innerHTML = '';
                
                textModels.forEach(m => {
                    const shortName = m.name.replace('models/', '');
                    const option = document.createElement('option');
                    option.value = shortName;
                    option.textContent = `${m.displayName} (${shortName})`;
                    select.appendChild(option);
                });

                // Restore previous selection if it is in the list
                const modelExists = textModels.some(m => m.name.endsWith(prevValue));
                if (modelExists) {
                    select.value = prevValue;
                } else {
                    // Otherwise default to the first one available
                    state.model = select.value;
                    localStorage.setItem('prompt_review_model', state.model);
                    updateModelBadge(state.model);
                }
                console.log("Modelos Gemini disponibles cargados vía Proxy:", textModels.map(m => m.name));
                return;
            }
        }
    } catch (error) {
        console.warn("Failed to load models via Proxy (v1beta), trying v1...", error);
        
        try {
            const urlV1 = `/api/models?key=${apiKey}&version=v1`;
            const responseV1 = await fetch(urlV1);
            if (!responseV1.ok) throw new Error(`HTTP error! status: ${responseV1.status}`);
            
            const dataV1 = await responseV1.json();
            if (dataV1.models && dataV1.models.length > 0) {
                const textModelsV1 = dataV1.models.filter(m => 
                    m.supportedGenerationMethods.includes('generateContent') &&
                    (m.name.includes('gemini') || m.name.includes('gemma'))
                );

                if (textModelsV1.length > 0) {
                    const select = elements.settingsModelSelect;
                    const prevValue = select.value || state.model;
                    select.innerHTML = '';
                    
                    textModelsV1.forEach(m => {
                        const shortName = m.name.replace('models/', '');
                        const option = document.createElement('option');
                        option.value = shortName;
                        option.textContent = `${m.displayName} (${shortName})`;
                        select.appendChild(option);
                    });

                    const modelExists = textModelsV1.some(m => m.name.endsWith(prevValue));
                    if (modelExists) {
                        select.value = prevValue;
                    } else {
                        state.model = select.value;
                        localStorage.setItem('prompt_review_model', state.model);
                        updateModelBadge(state.model);
                    }
                    console.log("Modelos Gemini (v1) disponibles cargados vía Proxy:", textModelsV1.map(m => m.name));
                }
            }
        } catch (v1Error) {
            console.error("Failed to load models via Proxy (v1 fallback):", v1Error);
        }
    }
}

// 2. TAB NAVIGATION
function initTabs() {
    elements.navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Toggle buttons active state
            elements.navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Toggle tab panels
            elements.tabs.forEach(tab => {
                if (tab.id === tabId) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });
            
            // Update Title and Subtitle dynamically
            updateTabHeaderInfo(tabId);
        });
    });
}

function updateTabHeaderInfo(tabId) {
    const headerInfo = {
        'chat-tab': {
            title: 'Chat de Revisión',
            desc: 'Envía tus prompts para recibir un análisis estructurado y una versión optimizada.'
        },
        'compare-tab': {
            title: 'Comparador de Prompts',
            desc: 'Analiza y contrasta dos prompts lado a lado para determinar cuál es más eficaz.'
        },
        'testing-tab': {
            title: 'Casos de Prueba (TESTING.md)',
            desc: 'Valida que el comportamiento de PromptReview AI cumpla con las especificaciones del diseño.'
        },
        'docs-tab': {
            title: 'Documentos del Proyecto',
            desc: 'Consulta los archivos de especificaciones oficiales de la base de conocimiento.'
        }
    };

    const info = headerInfo[tabId];
    if (info) {
        elements.tabTitle.textContent = info.title;
        elements.tabDesc.textContent = info.desc;
    }
}

// 3. CHAT FUNCTIONALITY
function initChat() {
    // Render stored chat history
    if (state.chatHistory.length > 0) {
        // Clear welcome screen
        elements.chatMessages.innerHTML = '';
        state.chatHistory.forEach(msg => {
            appendMessageUI(msg.role, msg.text);
        });
        
        // Populate the evaluation panel with the last model response if available
        const lastModelMsg = [...state.chatHistory].reverse().find(msg => msg.role === 'model');
        if (lastModelMsg) {
            updateEvaluationPanel(lastModelMsg.text);
        }
    }

    // Auto-resize chat textarea
    elements.chatInput.addEventListener('input', () => {
        elements.chatInput.style.height = 'auto';
        elements.chatInput.style.height = elements.chatInput.scrollHeight + 'px';
    });

    // Handle Enter to send
    elements.chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendChat();
        }
    });

    elements.sendChatBtn.addEventListener('click', handleSendChat);

    // Quick prompts
    elements.quickPromptBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const promptText = btn.getAttribute('data-prompt');
            elements.chatInput.value = promptText;
            elements.chatInput.focus();
            elements.chatInput.style.height = elements.chatInput.scrollHeight + 'px';
        });
    });

    // Clear history
    elements.clearChatBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que deseas vaciar el historial de chat?')) {
            state.chatHistory = [];
            localStorage.removeItem('prompt_review_chat_history');
            elements.chatMessages.innerHTML = `
                <div class="welcome-card">
                    <div class="welcome-icon"><i data-lucide="bot"></i></div>
                    <h3>¡Hola! Soy PromptReview AI</h3>
                    <p>Estoy especializado en Prompt Engineering. Sigue las reglas de <code>LEGEND.md</code> para evaluar, calificar y optimizar tus instrucciones.</p>
                </div>
            `;
            elements.analysisPanelBody.innerHTML = `
                <div class="empty-analysis">
                    <i data-lucide="bar-chart-2"></i>
                    <p>Envía un prompt para ver la calificación y el desglose del análisis estructurado aquí en tiempo real.</p>
                </div>
            `;
            lucide.createIcons();
        }
    });
}

async function handleSendChat() {
    const text = elements.chatInput.value.trim();
    if (!text) return;

    // Check API Key
    if (!state.apiKey) {
        elements.settingsModal.classList.add('active');
        alert('Por favor, configura una Gemini API Key válida para poder chatear con el asistente.');
        return;
    }

    // Add user message to state and UI
    state.chatHistory.push({ role: 'user', text });
    appendMessageUI('user', text);
    
    // Clear input
    elements.chatInput.value = '';
    elements.chatInput.style.height = 'auto';

    // Show loading indicator
    const loaderId = appendLoaderUI();
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;

    try {
        const responseText = await callGeminiAPI(state.chatHistory);
        
        // Remove loader
        removeLoaderUI(loaderId);

        // Add model message to state and UI
        state.chatHistory.push({ role: 'model', text: responseText });
        localStorage.setItem('prompt_review_chat_history', JSON.stringify(state.chatHistory));
        
        appendMessageUI('model', responseText);
        updateEvaluationPanel(responseText);
        
    } catch (error) {
        console.error(error);
        removeLoaderUI(loaderId);
        appendMessageUI('model', `❌ **Error al comunicarse con la API de Gemini:** ${error.message}. Por favor verifica tu clave de API y tu conexión a internet.`);
    }

    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

// 4. CALL GEMINI API
// 4. CALL GEMINI API (With Self-Healing Stable v1 Fallback)
// 4. CALL GEMINI API (With Self-Healing stable/beta URL fallbacks AND Model Fallbacks)
async function callGeminiAPI(history, overrideSystemInstruction = null) {
    const selectedModel = state.model;
    const fallbackModels = state.provider === 'openai'
        ? ['gpt-4o-mini', 'gpt-4o']
        : ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-1.5-pro'];
    
    // Remove the current model from fallback list to avoid duplication
    const modelsToTry = [selectedModel, ...fallbackModels.filter(m => m !== selectedModel)];
    
    // Map chat history to Gemini API format
    const contents = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
    }));

    const systemInstructionText = overrideSystemInstruction || SYSTEM_INSTRUCTIONS;

    const payload = {
        contents: contents,
        systemInstruction: {
            parts: [{ text: systemInstructionText }]
        },
        generationConfig: {
            temperature: 0.2
        }
    };

    let lastError = null;

    for (const model of modelsToTry) {
        // Try v1beta endpoint first via backend proxy
        try {
            console.log(`Intentando llamada a la API de Gemini (Proxy) con el modelo: ${model} (v1beta)...`);
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: payload.contents,
                    systemInstruction: payload.systemInstruction,
                    generationConfig: payload.generationConfig,
                    model: model,
                    apiKey: state.apiKey,
                    apiVersion: 'v1beta',
                    provider: state.provider
                })
            });

            if (response.ok) {
                const data = await response.json();
                if (model !== state.model) {
                    console.warn(`Fallback exitoso. Cambiando modelo activo permanentemente a ${model}.`);
                    updateActiveModelPermanently(model);
                }
                return data.candidates[0].content.parts[0].text;
            }

            const errorData = await response.json();
            const errorMessage = errorData.error?.message || '';
            
            // Check if this error warrants trying a different version or model (404/403)
            if (response.status === 404 || 
                response.status === 403 ||
                errorMessage.includes('is not found') || 
                errorMessage.includes('not supported for generateContent') ||
                errorMessage.includes('ModelService.ListModels') ||
                errorMessage.includes('permission') ||
                errorMessage.includes('API key') ||
                errorMessage.includes('quota')) {
                
                throw new Error(errorMessage || `Model ${model} returned status ${response.status}`);
            }

            // For other API errors (e.g., safety blocks, syntax errors), throw immediately without fallback
            throw new Error(errorMessage || `API Error! Status: ${response.status}`);

        } catch (e) {
            // Network failures (CORS, internet connection, etc.) to the local backend should be thrown immediately
            if (e.message.includes('Failed to fetch') || e.message.includes('NetworkError')) {
                throw e;
            }

            console.warn(`Proxy v1beta falló para ${model}. Intentando Proxy v1 estable para el mismo modelo... Error:`, e.message);

            // Try v1 stable for the same model via proxy
            try {
                const responseV1 = await fetch('/api/generate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        contents: payload.contents,
                        systemInstruction: payload.systemInstruction,
                        generationConfig: payload.generationConfig,
                        model: model,
                        apiKey: state.apiKey,
                        apiVersion: 'v1',
                        provider: state.provider
                    })
                });

                if (responseV1.ok) {
                    const dataV1 = await responseV1.json();
                    if (model !== state.model) {
                        updateActiveModelPermanently(model);
                    }
                    return dataV1.candidates[0].content.parts[0].text;
                }

                const errorDataV1 = await responseV1.json();
                lastError = new Error(errorDataV1.error?.message || `Model ${model} failed on v1 with status ${responseV1.status}`);
            } catch (v1Err) {
                lastError = v1Err;
            }
            
            console.warn(`El modelo ${model} falló tanto en v1beta como en v1 vía Proxy. Intentando el siguiente modelo en la lista...`);
        }
    }

    // If we exhausted all fallback options
    throw lastError || new Error("No se pudo conectar con ningún modelo de Gemini compatible con tu API Key.");
}

// Function to update the selected model state and UI permanently when a fallback succeeds
function updateActiveModelPermanently(newModel) {
    state.model = newModel;
    localStorage.setItem('prompt_review_model', newModel);
    updateModelBadge(newModel);
    
    const select = elements.settingsModelSelect;
    if (select) {
        // Add option if not present dynamically
        if (![...select.options].some(opt => opt.value === newModel)) {
            const opt = document.createElement('option');
            opt.value = newModel;
            opt.textContent = `${newModel.toUpperCase()} (Fallback)`;
            select.appendChild(opt);
        }
        select.value = newModel;
    }

    // Render warning banner in the chat UI
    const noticeDiv = document.createElement('div');
    noticeDiv.className = 'message model';
    noticeDiv.style.alignSelf = 'center';
    noticeDiv.style.margin = '12px auto';
    noticeDiv.style.maxWidth = '90%';
    noticeDiv.style.animation = 'slideIn 0.3s ease-out';
    noticeDiv.innerHTML = `
        <div class="message-content" style="background: rgba(245, 158, 11, 0.1); border-color: rgba(245, 158, 11, 0.3); padding: 8px 16px; border-radius: 30px; font-size: 0.8rem; text-align: center; color: var(--text-primary); border-style: solid; border-width: 1px;">
            ⚠️ <strong>Aviso:</strong> El modelo seleccionado no está disponible en tu API Key. Hemos cambiado automáticamente a <strong>${newModel}</strong>.
        </div>
    `;
    elements.chatMessages.appendChild(noticeDiv);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

// Render message in Chat UI
function appendMessageUI(role, text) {
    // If first message and welcome card is visible, clear it
    if (elements.chatMessages.querySelector('.welcome-card')) {
        elements.chatMessages.innerHTML = '';
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = role === 'user' ? '<i data-lucide="user"></i>' : '<i data-lucide="bot"></i>';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = parseSimpleMarkdown(text);

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    elements.chatMessages.appendChild(messageDiv);
    lucide.createIcons();
    
    // Add copy button logic for code blocks in messages
    content.querySelectorAll('pre').forEach(pre => {
        const codeElement = pre.querySelector('code');
        if (codeElement) {
            const btn = document.createElement('button');
            btn.className = 'copy-btn';
            btn.innerHTML = '<i data-lucide="copy"></i>';
            btn.title = 'Copiar Código';
            btn.addEventListener('click', () => {
                navigator.clipboard.writeText(codeElement.innerText);
                btn.innerHTML = '<i data-lucide="check"></i>';
                btn.style.backgroundColor = 'var(--color-success)';
                btn.style.color = 'white';
                setTimeout(() => {
                    btn.innerHTML = '<i data-lucide="copy"></i>';
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    lucide.createIcons();
                }, 2000);
                lucide.createIcons();
            });
            pre.style.position = 'relative';
            pre.appendChild(btn);
        }
    });
    lucide.createIcons();
}

function appendLoaderUI() {
    if (elements.chatMessages.querySelector('.welcome-card')) {
        elements.chatMessages.innerHTML = '';
    }
    
    const loaderId = 'loader-' + Date.now();
    const loaderDiv = document.createElement('div');
    loaderDiv.className = 'message model';
    loaderDiv.id = loaderId;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = '<i data-lucide="bot"></i>';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = `
        <div class="message-loader">
            <span class="dot"></span>
            <span class="dot"></span>
            <span class="dot"></span>
        </div>
    `;

    loaderDiv.appendChild(avatar);
    loaderDiv.appendChild(content);
    elements.chatMessages.appendChild(loaderDiv);
    lucide.createIcons();
    return loaderId;
}

function removeLoaderUI(id) {
    const loader = document.getElementById(id);
    if (loader) loader.remove();
}

// 5. EVALUATION PANEL PARSER & RENDERER
function updateEvaluationPanel(text) {
    const review = parseReviewOutput(text);
    
    if (!review.hasReview) {
        // If message is not structured review (like questions or clarifications)
        elements.analysisPanelBody.innerHTML = `
            <div class="empty-analysis">
                <i data-lucide="message-square"></i>
                <p>El mensaje actual no contiene una evaluación formal de prompt.</p>
                <small style="color: var(--text-muted)">Las evaluaciones estructuradas y calificaciones aparecen aquí automáticamente cuando envías un prompt.</small>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    let ratingHtml = '';
    if (review.score !== undefined) {
        ratingHtml = `
            <div class="rating-circle-container">
                <div class="rating-circle">
                    <span class="rating-num">${review.score}</span>
                    <span class="rating-max">/ 10</span>
                </div>
                <span class="rating-title">Puntuación Técnica</span>
            </div>
        `;
    }

    elements.analysisPanelBody.innerHTML = `
        ${ratingHtml}
        
        <div class="eval-section">
            <div class="eval-section-title title-analysis">
                <i data-lucide="info"></i>
                <span>Análisis Estructurado</span>
            </div>
            <div class="eval-text">${parseSimpleMarkdown(review.analysis)}</div>
        </div>

        <div class="eval-section">
            <div class="eval-section-title title-code">
                <i data-lucide="check-circle-2"></i>
                <span>Prompt Optimizado</span>
            </div>
            <div class="optimized-prompt-box">
                <button class="copy-btn" id="copy-optimized-prompt" title="Copiar Prompt Optimizado">
                    <i data-lucide="copy"></i>
                </button>
                <code id="optimized-prompt-text">${review.optimized}</code>
            </div>
        </div>

        <div class="eval-section">
            <div class="eval-section-title title-improvements">
                <i data-lucide="arrow-up-right"></i>
                <span>Explicación de Mejoras</span>
            </div>
            <div class="eval-text">${parseSimpleMarkdown(review.improvements)}</div>
        </div>
    `;

    lucide.createIcons();

    // Copy optimized prompt logic
    const copyBtn = document.getElementById('copy-optimized-prompt');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const promptText = document.getElementById('optimized-prompt-text').textContent;
            navigator.clipboard.writeText(promptText);
            
            copyBtn.innerHTML = '<i data-lucide="check"></i>';
            copyBtn.style.backgroundColor = 'var(--color-success)';
            copyBtn.style.color = 'white';
            
            setTimeout(() => {
                copyBtn.innerHTML = '<i data-lucide="copy"></i>';
                copyBtn.style.backgroundColor = '';
                copyBtn.style.color = '';
                lucide.createIcons();
            }, 2000);
            lucide.createIcons();
        });
    }
}

function parseReviewOutput(text) {
    const result = {
        hasReview: false,
        analysis: '',
        rating: '',
        optimized: '',
        improvements: '',
        score: undefined
    };

    // Normalize text for simple matching
    const normalizedText = text.toLowerCase();
    
    // Check if it has both "análisis estructurado" and "calificación" (or "puntuación")
    const hasAnalysis = normalizedText.includes("análisis estructurado") || normalizedText.includes("analisis estructurado");
    const hasRating = normalizedText.includes("calificación") || normalizedText.includes("calificacion");
    
    if (hasAnalysis && hasRating) {
        result.hasReview = true;
        
        // Flexible case-insensitive regex headers
        const analysisHeaders = /(?:^|\n)(?:###?\s+)?\*{0,2}(?:\d+[\.\-]\s+)?\*{0,2}an[áa]lisis\s+estructurado:?\*{0,2}:?/i;
        const ratingHeaders = /(?:^|\n)(?:###?\s+)?\*{0,2}(?:\d+[\.\-]\s+)?\*{0,2}calificaci[óo]n(?:\s+num[ée]rica)?:?\*{0,2}:?/i;
        const optimizedHeaders = /(?:^|\n)(?:###?\s+)?\*{0,2}(?:\d+[\.\-]\s+)?\*{0,2}prompt\s+optimizado:?\*{0,2}:?/i;
        const improvementsHeaders = /(?:^|\n)(?:###?\s+)?\*{0,2}(?:\d+[\.\-]\s+)?\*{0,2}explicaci[óo]n\s+de\s+mejoras:?\*{0,2}:?/i;

        // Find matches and their indices
        const analysisMatch = text.match(analysisHeaders);
        const ratingMatch = text.match(ratingHeaders);
        const optimizedMatch = text.match(optimizedHeaders);
        const improvementsMatch = text.match(improvementsHeaders);

        // Indices
        const idxAnalysis = analysisMatch ? analysisMatch.index : -1;
        const idxRating = ratingMatch ? ratingMatch.index : -1;
        const idxOptimized = optimizedMatch ? optimizedMatch.index : -1;
        const idxImprovements = improvementsMatch ? improvementsMatch.index : -1;

        // If we found indices, slice the text between them
        if (idxAnalysis !== -1) {
            const start = idxAnalysis + analysisMatch[0].length;
            const end = idxRating !== -1 ? idxRating : (idxOptimized !== -1 ? idxOptimized : (idxImprovements !== -1 ? idxImprovements : text.length));
            result.analysis = text.slice(start, end).trim();
        }

        if (idxRating !== -1) {
            const start = idxRating + ratingMatch[0].length;
            const end = idxOptimized !== -1 ? idxOptimized : (idxImprovements !== -1 ? idxImprovements : text.length);
            result.rating = text.slice(start, end).trim();
            
            // Extract the score from rating text
            const scoreMatch = result.rating.match(/(\d+(\.\d+)?)\s*\/\s*10/);
            if (scoreMatch) {
                result.score = parseFloat(scoreMatch[1]);
            } else {
                const simpleMatch = result.rating.match(/\b(\d+(\.\d+)?)\b/);
                if (simpleMatch) result.score = parseFloat(simpleMatch[1]);
            }
        }

        if (idxOptimized !== -1) {
            const start = idxOptimized + optimizedMatch[0].length;
            const end = idxImprovements !== -1 ? idxImprovements : text.length;
            let codeBlock = text.slice(start, end).trim();
            
            // Clean up Markdown code fence blocks (```markdown ... ```)
            codeBlock = codeBlock.replace(/^```[a-zA-Z]*\n/, '').replace(/\n```$/, '');
            result.optimized = codeBlock;
        }

        if (idxImprovements !== -1) {
            const start = idxImprovements + improvementsMatch[0].length;
            result.improvements = text.slice(start).trim();
        }
    }
    return result;
}

// Simple Custom Markdown to HTML Converter
function parseSimpleMarkdown(text) {
    if (!text) return '';
    let html = text.trim();

    // Escape HTML characters to prevent XSS
    html = html
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Code blocks
    html = html.replace(/```([a-zA-Z]*)\n([\s\S]*?)```/g, (match, lang, code) => {
        return `<pre><code class="language-${lang || 'text'}">${code.trim()}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Bold text
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    // Headers (h3)
    html = html.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');

    // Bullet lists (lines starting with * or -)
    html = html.replace(/^\s*[\*\-]\s+(.+)$/gm, '<li>$1</li>');
    // Wrap consecutive list items in <ul>
    html = html.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');
    // Remove nested <ul> within <ul>
    html = html.replace(/<\/ul>\s*<ul>/g, '');

    // Paragraphs: double newlines
    html = html.split(/\n{2,}/).map(para => {
        if (para.startsWith('<pre>') || para.startsWith('<h3>') || para.startsWith('<ul>') || para.startsWith('<li>')) {
            return para;
        }
        return `<p>${para.replace(/\n/g, '<br>')}</p>`;
    }).join('\n');

    return html;
}

// 6. PROMPT COMPARER TAB
function initCompare() {
    elements.compareRunBtn.addEventListener('click', async () => {
        const promptA = elements.comparePromptA.value.trim();
        const promptB = elements.comparePromptB.value.trim();

        if (!promptA || !promptB) {
            alert('Por favor, ingresa ambos prompts (Prompt A y Prompt B) para compararlos.');
            return;
        }

        if (!state.apiKey) {
            elements.settingsModal.classList.add('active');
            alert('Por favor, configura tu API Key de Gemini para ejecutar la comparación.');
            return;
        }

        elements.compareResults.innerHTML = `
            <div class="empty-compare-state">
                <div class="message-loader">
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                </div>
                <p>Analizando y comparando ambos prompts con PromptReview AI...</p>
            </div>
        `;
        lucide.createIcons();

        try {
            const comparisonQuery = `Por favor realiza un análisis comparativo y exhaustivo de los siguientes dos prompts bajo la Tarea 4:
            
Prompt A:
"""
${promptA}
"""

Prompt B:
"""
${promptB}
"""`;

            const history = [{ role: 'user', text: comparisonQuery }];
            const responseText = await callGeminiAPI(history);
            
            renderComparisonUI(promptA, promptB, responseText);
        } catch (error) {
            console.error(error);
            elements.compareResults.innerHTML = `
                <div class="text-danger" style="text-align: center; padding: 24px;">
                    <i data-lucide="alert-triangle" style="width: 32px; height: 32px; margin-bottom: 12px;"></i>
                    <p><strong>Error al ejecutar la comparación:</strong> ${error.message}</p>
                </div>
            `;
            lucide.createIcons();
        }
    });
}

function renderComparisonUI(promptA, promptB, responseText) {
    // Structure the results beautifully side by side if we can parse it, or general output if complex
    elements.compareResults.innerHTML = `
        <div class="compare-grid">
            <div class="compare-title-row">
                <h3>Resultado de la Comparación</h3>
                <p>Evaluación objetiva según los criterios de PromptReview AI</p>
            </div>
            <div class="compare-card-full" style="grid-column: span 2;">
                <div class="message-content" style="background: transparent; border: none; padding: 0;">
                    ${parseSimpleMarkdown(responseText)}
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
}

// 7. TESTING SUITE TAB
function initTesting() {
    elements.runTestBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const caseNum = btn.getAttribute('data-case');
            const testCases = {
                '1': 'Actúa como profesor de programación. Explica qué es una API REST para estudiantes principiantes utilizando ejemplos sencillos.',
                '2': 'Háblame de tecnología.',
                '3': 'Quiero mejorar este prompt: Explícame inteligencia artificial.',
                '4': 'Compara los siguientes dos prompts y determina cuál es más efectivo:\n\nPrompt A:\n"Explica marketing."\n\nPrompt B:\n"Actúa como profesor universitario de marketing digital y explica los conceptos fundamentales para estudiantes de primer año utilizando ejemplos reales."',
                '5': 'Ayúdame con este prompt.',
                '6': '¿Qué es Few-Shot Prompting?'
            };

            const query = testCases[caseNum];
            if (query) {
                // Navigate to chat tab
                const chatTabBtn = document.querySelector('.nav-btn[data-tab="chat-tab"]');
                if (chatTabBtn) {
                    chatTabBtn.click();
                }
                
                // Set text in chat input and submit
                elements.chatInput.value = query;
                elements.chatInput.style.height = 'auto';
                elements.chatInput.style.height = elements.chatInput.scrollHeight + 'px';
                
                // Focus and automatically execute
                setTimeout(() => {
                    handleSendChat();
                }, 400);
            }
        });
    });
}

// 8. DOCUMENTATION ACCORDION
function initDocs() {
    // Render initial document (legend)
    renderDocHTML('legend');

    elements.docsNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.docsNavBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const docKey = btn.getAttribute('data-doc');
            renderDocHTML(docKey);
        });
    });
}

function renderDocHTML(key) {
    const mdContent = DOCUMENTS[key] || '';
    elements.docsContent.innerHTML = parseSimpleMarkdown(mdContent);
}
