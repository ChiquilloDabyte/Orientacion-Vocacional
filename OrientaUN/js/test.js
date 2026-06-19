/* ============================================================
   OrientaUN — test.js
   Lógica completa del test de orientación vocacional (15 preguntas).
   Estructura del archivo:
     1. Datos del test (preguntas y áreas)
     2. Estado y captura de datos
     3. Procesamiento (cálculo de puntajes)
     4. Visualización (renderizado de preguntas y progreso)
     5. Navegación (anterior / siguiente / finalizar)
   ============================================================ */

/* ---------- 1. DATOS DEL TEST ---------- */
// Cada pregunta mide afinidad con un área: ING, CIE, SAL, ADM, ART.
// Hay 3 preguntas por área (15 en total), escala Likert de 1 a 5.
const PREGUNTAS = [
  { area: "ING", label: "Ingeniería", texto: "Disfruto resolver problemas lógicos o matemáticos complejos." },
  { area: "ING", label: "Ingeniería", texto: "Me interesa entender cómo funcionan las máquinas, estructuras o sistemas." },
  { area: "ING", label: "Ingeniería", texto: "Prefiero actividades que impliquen diseño, construcción o programación." },

  { area: "CIE", label: "Ciencias", texto: "Me gusta investigar fenómenos naturales y formular hipótesis." },
  { area: "CIE", label: "Ciencias", texto: "Disfruto realizar experimentos y analizar datos con rigor." },
  { area: "CIE", label: "Ciencias", texto: "Siento curiosidad por el funcionamiento del universo, la materia o los seres vivos." },

  { area: "SAL", label: "Salud", texto: "Me motiva ayudar a las personas a mejorar su bienestar físico o mental." },
  { area: "SAL", label: "Salud", texto: "Me interesa el funcionamiento del cuerpo humano y la prevención de enfermedades." },
  { area: "SAL", label: "Salud", texto: "Me siento cómodo en entornos de cuidado, asistencia o atención a otros." },

  { area: "ADM", label: "Administración", texto: "Disfruto organizar recursos, planear actividades y liderar equipos." },
  { area: "ADM", label: "Administración", texto: "Me interesa la economía, las finanzas o la gestión de negocios." },
  { area: "ADM", label: "Administración", texto: "Tengo facilidad para negociar, persuadir o tomar decisiones estratégicas." },

  { area: "ART", label: "Artes", texto: "Me gusta expresar ideas a través del diseño, la música, la escritura o las artes visuales." },
  { area: "ART", label: "Artes", texto: "Disfruto actividades creativas que rompen esquemas tradicionales." },
  { area: "ART", label: "Artes", texto: "Me considero una persona sensible a la estética y la expresión cultural." },
];

const ESCALA_LIKERT = [
  { valor: 1, texto: "Totalmente en desacuerdo" },
  { valor: 2, texto: "En desacuerdo" },
  { valor: 3, texto: "Neutral" },
  { valor: 4, texto: "De acuerdo" },
  { valor: 5, texto: "Totalmente de acuerdo" },
];

// Información descriptiva por área, reutilizada también en resultados.js
const AREAS_INFO = {
  ING: {
    nombre: "Ingeniería",
    descripcion: "Perfil orientado a la resolución de problemas técnicos, el diseño de sistemas y el pensamiento lógico-matemático.",
    programas: "Ingeniería de Sistemas, Civil, Industrial, Mecánica, Electrónica, Eléctrica.",
  },
  CIE: {
    nombre: "Ciencias",
    descripcion: "Perfil orientado a la investigación, la experimentación y la comprensión de fenómenos naturales.",
    programas: "Biología, Física, Química, Matemáticas, Geología, Estadística.",
  },
  SAL: {
    nombre: "Ciencias de la Salud",
    descripcion: "Perfil orientado al cuidado, la atención y el bienestar físico y mental de las personas.",
    programas: "Medicina, Enfermería, Odontología, Medicina Veterinaria, Nutrición.",
  },
  ADM: {
    nombre: "Administración y Economía",
    descripcion: "Perfil orientado a la planeación, la gestión de recursos y la toma de decisiones estratégicas.",
    programas: "Administración de Empresas, Economía, Contaduría Pública.",
  },
  ART: {
    nombre: "Artes y Humanidades",
    descripcion: "Perfil orientado a la expresión creativa, la sensibilidad estética y el pensamiento crítico-cultural.",
    programas: "Artes Plásticas, Música, Diseño, Filosofía, Literatura, Historia.",
  },
};

/* ---------- 2. ESTADO Y CAPTURA DE DATOS ---------- */
let indiceActual = 0; // pregunta actualmente visible (0-14)
const respuestas = new Array(PREGUNTAS.length).fill(null); // respuestas del usuario

/* ---------- 4. VISUALIZACIÓN ---------- */

/** Dibuja en el DOM la pregunta correspondiente al índice actual. */
function renderizarPregunta() {
  const pregunta = PREGUNTAS[indiceActual];

  document.getElementById("areaTag").textContent = pregunta.label;
  document.getElementById("questionText").textContent = pregunta.texto;

  // Generar las 5 opciones Likert dinámicamente
  const contenedor = document.getElementById("likertOptions");
  contenedor.innerHTML = "";

  ESCALA_LIKERT.forEach((opcion) => {
    const wrapper = document.createElement("div");
    wrapper.className = "likert-option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "respuesta";
    input.id = `opcion-${opcion.valor}`;
    input.value = opcion.valor;
    if (respuestas[indiceActual] === opcion.valor) input.checked = true;

    input.addEventListener("change", () => {
      respuestas[indiceActual] = Number(input.value);
      document.getElementById("testFeedback").textContent = "";
    });

    const label = document.createElement("label");
    label.setAttribute("for", `opcion-${opcion.valor}`);
    label.innerHTML = `<span class="dot"></span>${opcion.valor} · ${opcion.texto}`;

    wrapper.appendChild(input);
    wrapper.appendChild(label);
    contenedor.appendChild(wrapper);
  });

  actualizarProgreso();
  actualizarBotones();
}

/** Actualiza la barra de progreso y el texto "Pregunta X de 15". */
function actualizarProgreso() {
  const total = PREGUNTAS.length;
  const porcentaje = Math.round(((indiceActual + 1) / total) * 100);

  document.getElementById("progressFill").style.width = `${porcentaje}%`;
  document.getElementById("progressText").textContent = `Pregunta ${indiceActual + 1} de ${total}`;
  document.getElementById("progressPercent").textContent = `${porcentaje}%`;
}

/** Habilita/deshabilita y cambia la etiqueta de los botones de navegación. */
function actualizarBotones() {
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  btnPrev.disabled = indiceActual === 0;
  btnNext.textContent = indiceActual === PREGUNTAS.length - 1 ? "Finalizar test ✓" : "Siguiente →";
}

/* ---------- 3. PROCESAMIENTO ---------- */

/**
 * Calcula los puntajes por área a partir de las respuestas.
 * Cada área tiene 3 preguntas (rango de puntaje: 3 a 15).
 * @returns {object} puntajes brutos y porcentuales por área, y el área top.
 */
function calcularResultadosTest() {
  const puntajes = { ING: 0, CIE: 0, SAL: 0, ADM: 0, ART: 0 };

  PREGUNTAS.forEach((pregunta, idx) => {
    puntajes[pregunta.area] += respuestas[idx];
  });

  // Convertir a porcentaje (máximo posible por área = 3 preguntas * 5 = 15)
  const porcentajes = {};
  Object.keys(puntajes).forEach((area) => {
    porcentajes[area] = Math.round((puntajes[area] / 15) * 100);
  });

  // Determinar el área con mayor afinidad (área "top")
  const areaTop = Object.keys(puntajes).reduce((mejor, area) =>
    puntajes[area] > puntajes[mejor] ? area : mejor
  , "ING");

  return {
    puntajes,
    porcentajes,
    areaTop,
    areaTopNombre: AREAS_INFO[areaTop].nombre,
    completadoEn: new Date().toISOString(),
  };
}

/* ---------- 5. NAVEGACIÓN ---------- */

function irSiguiente() {
  // Validar que la pregunta actual tenga respuesta
  if (respuestas[indiceActual] === null) {
    document.getElementById("testFeedback").textContent =
      "Selecciona una opción antes de continuar.";
    return;
  }

  if (indiceActual < PREGUNTAS.length - 1) {
    indiceActual++;
    renderizarPregunta();
  } else {
    finalizarTest();
  }
}

function irAnterior() {
  if (indiceActual > 0) {
    indiceActual--;
    renderizarPregunta();
  }
}

/** Procesa, guarda y redirige al finalizar el test. */
function finalizarTest() {
  const resultados = calcularResultadosTest();

  // Guardar resultados en localStorage para ser usados en resultados.html
  OrientaUN.saveData(OrientaUN.STORAGE_KEYS.TEST, resultados);

  // Ocultar formulario y mostrar mensaje de éxito
  document.getElementById("testForm").style.display = "none";
  const banner = document.getElementById("successBanner");
  banner.style.display = "block";

  // Redirigir a la evaluación de riesgo de deserción tras una breve pausa
  setTimeout(() => {
    window.location.href = "riesgo-desercion.html";
  }, 2200);
}

/* ---------- Inicialización ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btnNext").addEventListener("click", irSiguiente);
  document.getElementById("btnPrev").addEventListener("click", irAnterior);
  renderizarPregunta();
});
