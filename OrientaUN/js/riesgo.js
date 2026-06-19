/* ============================================================
   OrientaUN — riesgo.js
   Lógica del formulario de riesgo de deserción.
   Estructura del archivo:
     1. Captura de datos del formulario
     2. Validación
     3. Procesamiento (fórmula heurística de riesgo)
     4. Visualización (mensajes de éxito/error)
     5. Navegación (guardado + redirección)
   ============================================================ */

/* ---------- 1. CAPTURA DE DATOS ---------- */

/**
 * Lee y convierte a número los valores del formulario.
 * @returns {object} valores crudos ingresados por el usuario.
 */
function capturarDatosFormulario() {
  return {
    promedio: parseFloat(document.getElementById("promedio").value),
    horasEstudio: parseFloat(document.getElementById("horasEstudio").value),
    satisfaccion: parseInt(document.getElementById("satisfaccion").value, 10),
    semestre: parseInt(document.getElementById("semestre").value, 10),
    materiasPerdidas: parseInt(document.getElementById("materiasPerdidas").value, 10),
  };
}

/* ---------- 2. VALIDACIÓN ---------- */

/**
 * Valida los datos capturados y escribe los mensajes de error en el DOM.
 * @param {object} datos
 * @returns {boolean} true si todos los campos son válidos.
 */
function validarDatosFormulario(datos) {
  let esValido = true;
  const errores = {
    promedio: "",
    horasEstudio: "",
    satisfaccion: "",
    semestre: "",
    materiasPerdidas: "",
  };

  if (isNaN(datos.promedio) || datos.promedio < 0 || datos.promedio > 5) {
    errores.promedio = "Ingresa un promedio válido entre 0.0 y 5.0.";
    esValido = false;
  }
  if (isNaN(datos.horasEstudio) || datos.horasEstudio < 0 || datos.horasEstudio > 80) {
    errores.horasEstudio = "Ingresa un número de horas entre 0 y 80.";
    esValido = false;
  }
  if (isNaN(datos.satisfaccion) || datos.satisfaccion < 1 || datos.satisfaccion > 5) {
    errores.satisfaccion = "Selecciona un nivel de satisfacción.";
    esValido = false;
  }
  if (isNaN(datos.semestre) || datos.semestre < 1 || datos.semestre > 20) {
    errores.semestre = "Ingresa un semestre válido entre 1 y 20.";
    esValido = false;
  }
  if (isNaN(datos.materiasPerdidas) || datos.materiasPerdidas < 0 || datos.materiasPerdidas > 30) {
    errores.materiasPerdidas = "Ingresa un valor entre 0 y 30.";
    esValido = false;
  }

  // Pintar errores en el DOM
  Object.keys(errores).forEach((campo) => {
    const el = document.getElementById(`err-${campo}`);
    if (el) el.textContent = errores[campo];
  });

  return esValido;
}

/* ---------- 3. PROCESAMIENTO: FÓRMULA HEURÍSTICA DE RIESGO ---------- */

/**
 * Calcula un puntaje de riesgo de deserción (0 a 100) a partir de 5 variables
 * académicas. Es una heurística simple con pesos definidos por criterio
 * experto, NO un modelo predictivo estadístico ni de machine learning.
 *
 * Pesos asignados:
 *   - Promedio académico ........... 35%
 *   - Horas de estudio semanales .... 20%
 *   - Satisfacción con la carrera ... 25%
 *   - Materias perdidas ............. 15%
 *   - Semestre actual (transición) ...5%
 *
 * @param {object} datos - { promedio, horasEstudio, satisfaccion, semestre, materiasPerdidas }
 * @returns {object} { riskScore, riskLevel, factores }
 */
function calcularRiesgoDesercion(datos) {
  // Factor 1: a menor promedio, mayor riesgo (normalizado de 0 a 100)
  const factorPromedio = clamp(((5 - datos.promedio) / 5) * 100, 0, 100);

  // Factor 2: a menos horas de estudio, mayor riesgo (15h/semana se considera saludable)
  const factorHoras = clamp(((15 - datos.horasEstudio) / 15) * 100, 0, 100);

  // Factor 3: a menor satisfacción (escala 1-5), mayor riesgo
  const factorSatisfaccion = clamp(((5 - datos.satisfaccion) / 4) * 100, 0, 100);

  // Factor 4: más materias perdidas, mayor riesgo (5 o más materias = riesgo máximo)
  const factorMaterias = clamp((datos.materiasPerdidas / 5) * 100, 0, 100);

  // Factor 5: los primeros semestres (etapa de transición) implican mayor riesgo
  let factorSemestre;
  if (datos.semestre <= 2) factorSemestre = 70;
  else if (datos.semestre <= 4) factorSemestre = 40;
  else factorSemestre = 15;

  // Suma ponderada de los 5 factores
  const riskScore = Math.round(
    factorPromedio * 0.35 +
    factorHoras * 0.20 +
    factorSatisfaccion * 0.25 +
    factorMaterias * 0.15 +
    factorSemestre * 0.05
  );

  // Clasificación del nivel de riesgo según umbrales
  let riskLevel;
  if (riskScore <= 35) riskLevel = "bajo";
  else if (riskScore <= 65) riskLevel = "medio";
  else riskLevel = "alto";

  return {
    riskScore: clamp(riskScore, 0, 100),
    riskLevel,
    factores: { factorPromedio, factorHoras, factorSatisfaccion, factorMaterias, factorSemestre },
  };
}

/** Restringe un número a un rango [min, max]. */
function clamp(valor, min, max) {
  return Math.min(Math.max(valor, min), max);
}

/* ---------- 4 y 5. VISUALIZACIÓN Y NAVEGACIÓN ---------- */

function manejarEnvioFormulario(evento) {
  evento.preventDefault();

  const datos = capturarDatosFormulario();
  const feedback = document.getElementById("formFeedback");

  if (!validarDatosFormulario(datos)) {
    feedback.textContent = "Revisa los campos marcados antes de continuar.";
    return;
  }

  feedback.textContent = "";

  // Procesar: calcular riesgo
  const resultadoRiesgo = calcularRiesgoDesercion(datos);

  // Guardar datos crudos + resultado en localStorage
  OrientaUN.saveData(OrientaUN.STORAGE_KEYS.RIESGO, {
    ...datos,
    ...resultadoRiesgo,
    calculadoEn: new Date().toISOString(),
  });

  // Mostrar mensaje de éxito y redirigir a resultados
  document.getElementById("riesgoForm").style.display = "none";
  document.getElementById("successBanner").style.display = "block";

  setTimeout(() => {
    window.location.href = "resultados.html";
  }, 1800);
}

/* ---------- Inicialización ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("riesgoForm");
  form.addEventListener("submit", manejarEnvioFormulario);
});
