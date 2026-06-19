/* ============================================================
   OrientaUN — main.js
   Funciones compartidas entre todas las páginas:
   - Navegación (menú móvil, año del footer)
   - Utilidades de almacenamiento local (localStorage)
   - Animaciones de aparición al hacer scroll
   ============================================================ */

/* ---------- Namespace global del proyecto ---------- */
const OrientaUN = {
  STORAGE_KEYS: {
    TEST: "orientaun_test",
    RIESGO: "orientaun_riesgo",
  },

  /**
   * Guarda un objeto en localStorage serializándolo a JSON.
   * @param {string} key - Llave de almacenamiento.
   * @param {object} data - Datos a guardar.
   */
  saveData(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("OrientaUN: no se pudo guardar en localStorage", error);
      return false;
    }
  },

  /**
   * Recupera y parsea un objeto desde localStorage.
   * @param {string} key - Llave de almacenamiento.
   * @returns {object|null}
   */
  getData(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.error("OrientaUN: no se pudo leer de localStorage", error);
      return null;
    }
  },

  /** Elimina todos los datos generados por la plataforma (reinicio). */
  clearAll() {
    localStorage.removeItem(this.STORAGE_KEYS.TEST);
    localStorage.removeItem(this.STORAGE_KEYS.RIESGO);
  },
};

/* ---------- Navegación: menú móvil ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");

  if (navToggle && navbar) {
    navToggle.addEventListener("click", () => {
      navbar.classList.toggle("open");
    });
  }

  // Año dinámico en el footer
  const yearEls = document.querySelectorAll("#year");
  yearEls.forEach((el) => (el.textContent = new Date().getFullYear()));

  // Animaciones de aparición al hacer scroll (respeta reduced-motion vía CSS)
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }
});
