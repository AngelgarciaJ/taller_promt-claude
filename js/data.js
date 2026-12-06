/* Datos editables del taller: encuesta, herramientas, ejemplos y cifras de las gráficas. */
const SURVEY='https://form.menti.com/s/al9wjrk84o8d';

/* Cifras de las gráficas (AI Index 2026, Stanford HAI, según resúmenes de prensa; verifica antes de exponer) */
const CH={
 kpi:[[88,'var(--c1)','de las organizaciones usó IA en 2025'],[80,'var(--c2)','de los universitarios usa IA generativa (4 de 5)'],[53,'var(--c3)','de la población usa IA generativa']],
 adopt:[['Organizaciones|2024 (est.)',78,'var(--c2)'],['Organizaciones|2025',88,'var(--c1)'],['Universitarios',80,'var(--c3)'],['Población',53,'var(--c4)']],
 uses:[['Entender conceptos',56,'var(--c1)'],['Investigar',51,'var(--c2)'],['Editar ensayos',50,'var(--c3)'],['Lluvia de ideas',50,'var(--c4)']]
};

/* Mapa de herramientas por categoría: [nombre, para qué sirve, enlace] */
const CATS=[["Asistentes",[["ChatGPT","Redacción, análisis y voz","https://chatgpt.com/"],["Gemini","Investigación y Google Workspace","https://gemini.google.com/"],["Claude","Documentos largos y razonamiento","https://claude.ai/"],["DeepSeek","Lógica y cálculo, bajo costo","https://chat.deepseek.com/"],["Grok","Tendencias en tiempo real","https://grok.com/"]]],
["Investigación",[["Perplexity","Respuestas con fuentes citadas","https://www.perplexity.ai/"],["Consensus","Evidencia de artículos científicos","https://consensus.app/"],["Elicit","Revisiones de literatura","https://elicit.com/"],["NotebookLM","Trabaja con tus propios documentos","https://notebooklm.google.com/"]]],
["Imagen y diseño",[["Midjourney","Imágenes artísticas y realistas","https://www.midjourney.com/"],["Adobe Firefly","Imágenes con derechos claros","https://firefly.adobe.com/"],["Ideogram","Imágenes con texto preciso","https://ideogram.ai/"],["Canva AI","Presentaciones y piezas gráficas","https://www.canva.com/"]]],
["Código",[["GitHub Copilot","Sugerencias dentro del editor","https://github.com/features/copilot"],["Cursor","Editor con agentes de desarrollo","https://www.cursor.com/"],["Lovable","Apps web desde una descripción","https://lovable.dev/"],["Windsurf","Autocompletado rápido y gratuito","https://codeium.com/"]]],
["Productividad",[["Microsoft Copilot","Word, Excel, PowerPoint y Teams","https://copilot.microsoft.com/"],["Notion AI","Organiza y resume tu espacio","https://www.notion.so/product/ai"],["Gamma","Presentaciones desde un esquema","https://gamma.app/"],["Fathom","Resúmenes de reuniones","https://fathom.video/"]]],
["Video y audio",[["Sora","Video desde texto o imágenes","https://sora.com/"],["Runway","Edición de video con IA","https://runwayml.com/"],["ElevenLabs","Voces sintéticas y doblaje","https://elevenlabs.io/"],["HeyGen","Avatares para videos","https://www.heygen.com/"]]]];

/* Piezas del prompt: [nombre, color, texto de ejemplo] */
const P=[['Rol','#B4532A','Soy analista de Talento Humano'],['Contexto','#1F6F6B','Debo anunciar un taller interno de IA a todo el personal'],['Tarea','#B7791F','Redacta un comunicado'],['Formato','#7B3F6E','Máximo 100 palabras, en 3 párrafos cortos'],['Límites','#6B5E57','Tono cercano y sin inventar fechas ni datos']];

/* Mini política de IA */
const L=['Uso la IA para…','No la uso para…','Siempre verifico…','Declaro el uso así…'],E=['explicar temas, practicar y organizar ideas','entregar trabajos sin declararlo ni compartir datos personales','fuentes, cifras, leyes y citas','«Usé IA para ordenar ideas; revisé y edité yo.»'];

/* Prompts de práctica por área (cámbialos por las áreas reales de Apeeco) */
const A={'Talento Humano':'Soy analista de Talento Humano y debo anunciar un taller interno. Redacta un comunicado de 100 palabras, tono cercano, sin inventar fechas.','Operaciones':'Soy supervisor de operaciones. Con este registro de incidencias (pega los datos), agrupa las causas con 5 porqués y propón 2 acciones, en una tabla.','Comercial':'Soy ejecutivo comercial. Redacta un correo de seguimiento a un cliente que no respondió: 5 líneas, tono cordial, sin prometer descuentos.','Finanzas':'Soy analista contable. Explica esta variación de gastos (pega las cifras) en 5 puntos y marca qué cifras debo verificar en la fuente.','TI':'Soy desarrollador. Explica este error (pega el mensaje) y propón 2 soluciones, indicando los riesgos de cada una.'};
