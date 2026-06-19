/* ============================================================
   OrientaUN — resultados.js
   Construye la página de resultados a partir de lo guardado en
   localStorage por test.js y riesgo.js.
   Estructura del archivo:
     1. Captura de datos (lectura de localStorage)
     2. Procesamiento (recomendaciones, datasets de gráficas)
     3. Visualización (DOM + Chart.js)
     4. Navegación (reinicio de la evaluación)
   ============================================================ */

/* ---------- Información descriptiva de cada área vocacional ---------- */
const AREAS_INFO = {
  ING: {
    nombre: "Ingeniería",
    descripcion: "Tu perfil muestra una fuerte orientación hacia la resolución de problemas técnicos, el diseño de sistemas y el pensamiento lógico-matemático.",
    programas: "Ingeniería de Sistemas, Civil, Industrial, Mecánica, Electrónica, Eléctrica.",
  },
  CIE: {
    nombre: "Ciencias",
    descripcion: "Tu perfil muestra afinidad con la investigación, la experimentación y la comprensión de fenómenos naturales.",
    programas: "Biología, Física, Química, Matemáticas, Geología, Estadística.",
  },
  SAL: {
    nombre: "Ciencias de la Salud",
    descripcion: "Tu perfil muestra afinidad con el cuidado, la atención y el bienestar físico y mental de las personas.",
    programas: "Medicina, Enfermería, Odontología, Medicina Veterinaria, Nutrición.",
  },
  ADM: {
    nombre: "Administración y Economía",
    descripcion: "Tu perfil muestra afinidad con la planeación, la gestión de recursos y la toma de decisiones estratégicas.",
    programas: "Administración de Empresas, Economía, Contaduría Pública.",
  },
  ART: {
    nombre: "Artes y Humanidades",
    descripcion: "Tu perfil muestra afinidad con la expresión creativa, la sensibilidad estética y el pensamiento crítico-cultural.",
    programas: "Artes Plásticas, Música, Diseño, Filosofía, Literatura, Historia.",
  },
};

const NOMBRES_AREAS_CORTOS = { ING: "Ingeniería", CIE: "Ciencias", SAL: "Salud", ADM: "Administración", ART: "Artes" };

/* ---------- 2. PROCESAMIENTO: RECOMENDACIONES ---------- */

/**
 * Genera una lista de recomendaciones según el nivel de riesgo y, de forma
 * complementaria, según el área vocacional con mayor afinidad.
 * @param {string} riskLevel - "bajo" | "medio" | "alto"
 * @param {string} areaTop - código del área top (ING, CIE, SAL, ADM, ART)
 * @returns {string[]} lista de recomendaciones en texto plano.
 */
function generarRecomendaciones(riskLevel, areaTop) {
  const recomendacionesPorRiesgo = {
    alto: [
      "Acércate al Programa de Acompañamiento Integral (PAI) o a Bienestar Universitario lo antes posible.",
      "Asiste a tutorías y monitorías de las materias con mayor dificultad académica.",
      "Solicita una cita con orientación profesional para evaluar tu situación vocacional y académica.",
      "Reorganiza tu horario de estudio, aumentando de forma gradual las horas semanales dedicadas.",
      "Conversa con tu director de programa sobre opciones de nivelación o ajuste de carga académica.",
    ],
    medio: [
      "Refuerza tus hábitos de estudio y técnicas de gestión del tiempo.",
      "Únete a grupos de estudio o monitorías preventivas en las materias más exigentes.",
      "Si persisten dudas vocacionales, agenda una asesoría con el área de orientación profesional.",
      "Mantén comunicación frecuente con tus docentes sobre tu progreso académico.",
    ],
    bajo: [
      "Mantén tus hábitos de estudio actuales: te están funcionando.",
      "Continúa participando en actividades académicas y extracurriculares.",
      "Explora semilleros de investigación o grupos estudiantiles afines a tu área de interés.",
      "Considera apoyar como monitor a compañeros que estén iniciando su carrera.",
    ],
  };

  const recomendacionPorArea = {
    ING: "Explora semilleros de investigación, retos de programación o grupos estudiantiles de tecnología.",
    CIE: "Acércate a semilleros de investigación científica o laboratorios de tu facultad.",
    SAL: "Busca espacios de voluntariado o brigadas de salud relacionados con tu área de interés.",
    ADM: "Participa en proyectos de emprendimiento o consultoría estudiantil dentro de la universidad.",
    ART: "Vincúlate a colectivos artísticos, culturales o de diseño dentro o fuera de la universidad.",
  };

  const lista = [...recomendacionesPorRiesgo[riskLevel]];
  lista.push(recomendacionPorArea[areaTop]);
  return lista;
}

/* ---------- 3. VISUALIZACIÓN: RENDERIZADO DE TEXTO Y BADGES ---------- */

/** Rellena la tarjeta de área vocacional recomendada. */
function renderizarAreaVocacional(testData) {
  const info = AREAS_INFO[testData.areaTop];

  document.getElementById("areaPill").textContent = info.nombre;
  document.getElementById("areaDescription").textContent = info.descripcion;
  document.getElementById("areaProgramas").textContent = info.programas;
}

/** Rellena la tarjeta de nivel de riesgo (badge, barra y metadatos). */
function renderizarRiesgo(riesgoData) {
  const badge = document.getElementById("riskBadge");
  const fill = document.getElementById("riskScoreFill");
  const etiquetas = { bajo: "RIESGO BAJO", medio: "RIESGO MEDIO", alto: "RIESGO ALTO" };
  const iconos = { bajo: "🟢", medio: "🟡", alto: "🔴" };

  badge.textContent = `${iconos[riesgoData.riskLevel]} ${etiquetas[riesgoData.riskLevel]}`;
  badge.className = `risk-badge ${riesgoData.riskLevel}`;

  fill.style.width = `${riesgoData.riskScore}%`;
  fill.className = `risk-score-fill ${riesgoData.riskLevel}`;

  document.getElementById("riskScoreText").textContent = riesgoData.riskScore;

  document.getElementById("metaPromedio").textContent = riesgoData.promedio.toFixed(1);
  document.getElementById("metaHoras").textContent = `${riesgoData.horasEstudio} h/sem`;
  document.getElementById("metaSatisfaccion").textContent = `${riesgoData.satisfaccion} / 5`;
  document.getElementById("metaMaterias").textContent = riesgoData.materiasPerdidas;
}

/** Rellena la lista de recomendaciones personalizadas. */
function renderizarRecomendaciones(riskLevel, areaTop) {
  const lista = generarRecomendaciones(riskLevel, areaTop);
  const contenedor = document.getElementById("recommendationList");
  contenedor.innerHTML = "";

  lista.forEach((texto) => {
    const li = document.createElement("li");
    li.textContent = texto;
    contenedor.appendChild(li);
  });
}

/* ---------- 3. VISUALIZACIÓN: GRÁFICAS CHART.JS ---------- */

/** Construye el gráfico de barras de afinidad vocacional por área. */
function renderizarGraficoBarras(porcentajes) {
  const ctx = document.getElementById("barChart");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: Object.values(NOMBRES_AREAS_CORTOS),
      datasets: [
        {
          label: "Afinidad (%)",
          data: Object.keys(NOMBRES_AREAS_CORTOS).map((area) => porcentajes[area]),
          backgroundColor: ["#7a1930", "#a33b53", "#d9a33e", "#1f3d2b", "#b9842a"],
          borderRadius: 8,
          maxBarThickness: 56,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, max: 100, ticks: { callback: (v) => `${v}%` } },
      },
    },
  });
}

/** Construye el gráfico circular (doughnut) de distribución de intereses. */
function renderizarGraficoCircular(porcentajes) {
  const ctx = document.getElementById("pieChart");

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: Object.values(NOMBRES_AREAS_CORTOS),
      datasets: [
        {
          data: Object.keys(NOMBRES_AREAS_CORTOS).map((area) => porcentajes[area]),
          backgroundColor: ["#7a1930", "#a33b53", "#d9a33e", "#1f3d2b", "#b9842a"],
          borderWidth: 2,
          borderColor: "#ffffff",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } },
    },
  });
}

/* ---------- 4. NAVEGACIÓN ---------- */

function manejarReinicio() {
  const confirmado = confirm(
    "¿Seguro que deseas reiniciar tu evaluación? Se borrarán tus respuestas guardadas en este navegador."
  );
  if (!confirmado) return;

  OrientaUN.clearAll();
  window.location.href = "test-vocacional.html";
}

/* ---------- 1. CAPTURA DE DATOS E INICIALIZACIÓN ---------- */

document.addEventListener("DOMContentLoaded", () => {
  const testData = OrientaUN.getData(OrientaUN.STORAGE_KEYS.TEST);
  const riesgoData = OrientaUN.getData(OrientaUN.STORAGE_KEYS.RIESGO);

  const emptyState = document.getElementById("emptyState");
  const resultsContent = document.getElementById("resultsContent");

  // Si falta cualquiera de los dos conjuntos de datos, mostrar estado vacío
  if (!testData || !riesgoData) {
    emptyState.style.display = "block";
    resultsContent.style.display = "none";

    const texto = document.getElementById("emptyStateText");
    if (!testData && !riesgoData) {
      texto.textContent = "Completa el test vocacional y el formulario de riesgo de deserción para ver tus resultados aquí.";
    } else if (!testData) {
      texto.textContent = "Completa el test vocacional para ver tu área de afinidad junto con tu riesgo de deserción.";
    } else {
      texto.textContent = "Completa el formulario de riesgo de deserción para ver tu diagnóstico completo.";
    }
    return;
  }

  // Hay datos suficientes: renderizar toda la página de resultados
  emptyState.style.display = "none";
  resultsContent.style.display = "block";

  renderizarAreaVocacional(testData);
  renderizarRiesgo(riesgoData);
  renderizarRecomendaciones(riesgoData.riskLevel, testData.areaTop);
  renderizarGraficoBarras(testData.porcentajes);
  renderizarGraficoCircular(testData.porcentajes);

  document.getElementById("btnReset").addEventListener("click", manejarReinicio);
});
