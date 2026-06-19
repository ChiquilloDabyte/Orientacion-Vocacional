# 🧭 OrientaUN

**Plataforma de orientación vocacional y estimación de riesgo de deserción para estudiantes universitarios.**

Prototipo funcional desarrollado en el marco de la investigación académica:

> *"Plataforma de orientación vocacional para estudiantes como método de mitigación del problema de deserción en la Universidad Nacional de Colombia"*

---

## 📖 Descripción del proyecto

OrientaUN es una aplicación web **100% front-end** (HTML, CSS y JavaScript puro) que permite a un estudiante:

1. Realizar un **test de orientación vocacional** de 15 preguntas.
2. Diligenciar un **formulario académico** para estimar su **riesgo de deserción**.
3. Obtener una página de **resultados** con su área vocacional recomendada, su nivel de riesgo y **recomendaciones personalizadas**, acompañadas de gráficas interactivas.

El proyecto **no utiliza bases de datos, servidores, APIs externas de pago ni autenticación**. Toda la lógica de captura, procesamiento y persistencia de datos ocurre en el navegador del usuario mediante **`localStorage`**, lo que permite ejecutarlo de forma completamente local.

## 🎯 Objetivo

Servir como **prototipo funcional de investigación** para evaluar si una herramienta de autoevaluación vocacional, combinada con una estimación temprana de riesgo académico, puede convertirse en una estrategia preventiva frente a la deserción estudiantil en la Universidad Nacional de Colombia.

## ✨ Características

- ✅ Test vocacional de 15 preguntas (escala Likert 1–5), con 3 preguntas por cada una de las 5 áreas evaluadas: **Ingeniería, Ciencias, Salud, Administración y Artes**.
- ✅ Barra de progreso y navegación entre preguntas (anterior / siguiente).
- ✅ Formulario de riesgo de deserción con 5 variables académicas.
- ✅ **Fórmula heurística** (no estadística ni de machine learning) implementada en JavaScript puro para clasificar el riesgo en **bajo / medio / alto**.
- ✅ Página de resultados con:
  - Área vocacional recomendada y programas afines.
  - Nivel de riesgo de deserción con barra de puntaje.
  - Recomendaciones personalizadas según el riesgo y el área de mayor afinidad.
  - **Gráfico de barras** de afinidad vocacional por área.
  - **Gráfico circular (doughnut)** de distribución de intereses.
- ✅ Persistencia de resultados en `localStorage` (sin backend).
- ✅ Diseño propio inspirado en la identidad institucional de la Universidad Nacional de Colombia (vino tinto + oro académico).
- ✅ Totalmente **responsive** (móvil, tablet y escritorio).
- ✅ Código JavaScript modular y comentado, separado por responsabilidad: captura, procesamiento, visualización y navegación.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| **HTML5** | Estructura semántica de las 4 páginas del sitio |
| **CSS3** (variables, Grid, Flexbox) | Sistema de diseño y maquetación responsive |
| **JavaScript (ES6+)** | Lógica del test, cálculo de riesgo, manejo de `localStorage` y manipulación del DOM |
| **Chart.js** (CDN) | Visualización de gráficas de barras y circular en la página de resultados |
| **Google Fonts** (CDN) | Tipografías Fraunces, Work Sans y JetBrains Mono |

> Las únicas dependencias externas son CDNs públicos y gratuitos (Chart.js y Google Fonts), que se descargan en el navegador del usuario. **No se requiere ninguna clave de API, registro ni pago.**

## 📁 Estructura de carpetas

```
OrientaUN/
├── index.html                 # Página principal (landing)
├── test-vocacional.html       # Test de orientación vocacional (15 preguntas)
├── riesgo-desercion.html      # Formulario de riesgo de deserción
├── resultados.html            # Resultados, gráficas y recomendaciones
│
├── css/
│   └── styles.css             # Sistema de diseño y estilos de todo el sitio
│
├── js/
│   ├── main.js                # Utilidades compartidas (navbar, localStorage, animaciones)
│   ├── test.js                # Lógica del test vocacional
│   ├── riesgo.js               # Lógica y fórmula heurística de riesgo de deserción
│   └── resultados.js          # Renderizado de resultados y gráficas Chart.js
│
├── assets/
│   └── logo.png                # Logotipo de la plataforma
│
└── README.md
```

## ▶️ Instrucciones de ejecución

No se requiere instalación de dependencias ni servidor backend.

### Opción 1 — Abrir directamente en el navegador
1. Descarga o clona este repositorio.
2. Haz doble clic en `index.html` (o ábrelo con tu navegador preferido).
3. Navega por la plataforma: Inicio → Test vocacional → Riesgo de deserción → Resultados.

### Opción 2 — Servidor local simple (recomendado para evitar restricciones del navegador)

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/OrientaUN.git
cd OrientaUN

# Levantar un servidor local con Python
python3 -m http.server 8000

# Luego abre en tu navegador:
# http://localhost:8000
```

También puedes usar la extensión **Live Server** de Visual Studio Code.

## 🧮 Lógica de la fórmula de riesgo (resumen)

El riesgo se calcula como una suma ponderada de cinco factores normalizados (0–100):

| Variable | Peso |
|---|---|
| Promedio académico | 35% |
| Horas de estudio semanales | 20% |
| Satisfacción con la carrera | 25% |
| Materias perdidas | 15% |
| Semestre actual (etapa de transición) | 5% |

El puntaje final se clasifica así:

- **0–35** → Riesgo bajo 🟢
- **36–65** → Riesgo medio 🟡
- **66–100** → Riesgo alto 🔴

> Esta heurística es ilustrativa y fue diseñada para fines de prototipado académico; no constituye un modelo predictivo validado estadísticamente.

## 🖼️ Capturas de ejemplo

> _Espacio reservado para capturas de pantalla del proyecto en funcionamiento._

| Página principal | Test vocacional |
|---|---|
| `![Inicio](docs/screenshot-inicio.png)` | `![Test](docs/screenshot-test.png)` |

| Riesgo de deserción | Resultados |
|---|---|
| `![Riesgo](docs/screenshot-riesgo.png)` | `![Resultados](docs/screenshot-resultados.png)` |

## 👥 Autores

- Proyecto desarrollado como prototipo funcional para investigación académica sobre deserción universitaria.
- _Agrega aquí los nombres de los integrantes del equipo de investigación._

## 📄 Licencia

Este proyecto se distribuye bajo la licencia **MIT**.

```
MIT License

Copyright (c) 2026 OrientaUN

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
