/**
 * AgroSmart Rural - Aplicación Profesional de Gestión Agrícola
 * Versión: 2.0 Premium
 * Desarrollado con ES6+ y mejores prácticas
 */

/* ============================================
   CONFIGURACIÓN GLOBAL
   ============================================ */

const CONFIG = {
  STORAGE_KEY: "agrosmart_registros",
  MIN_LECHE: 5,
  MIN_MAIZ: 10,
  ANIMATION_DURATION: 300,
};

/* ============================================
   GESTOR DE ALMACENAMIENTO
   ============================================ */

class StorageManager {
  static save(data) {
    try {
      localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Error al guardar en localStorage:", e);
    }
  }

  static load() {
    try {
      const data = localStorage.getItem(CONFIG.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Error al cargar de localStorage:", e);
      return [];
    }
  }

  static clear() {
    localStorage.removeItem(CONFIG.STORAGE_KEY);
  }
}

/* ============================================
   GESTOR DE APLICACIÓN
   ============================================ */

class AgroSmartApp {
  constructor() {
    this.registros = StorageManager.load();
    this.chart = null;
    this.initializeElements();
    this.attachEventListeners();
    this.render();
    this.agregarDiagnostico("✅ Aplicación Premium cargada.");
  }

  /* Inicialización */
  initializeElements() {
    // Formulario
    this.formRegistro = document.querySelector("#formRegistro");
    this.inputFecha = document.querySelector("#fecha");
    this.inputLeche = document.querySelector("#leche");
    this.inputMaiz = document.querySelector("#maiz");
    this.inputAnimales = document.querySelector("#animales");
    this.inputNota = document.querySelector("#nota");
    this.mensaje = document.querySelector("#mensaje");

    // Tabla
    this.tablaRegistros = document.querySelector("#tablaRegistros");

    // KPIs
    this.kpiLeche = document.querySelector("#kpiLeche");
    this.kpiMaiz = document.querySelector("#kpiMaiz");
    this.kpiPromedio = document.querySelector("#kpiPromedio");
    this.kpiAlertas = document.querySelector("#kpiAlertas");

    // Reporte
    this.reporteTexto = document.querySelector("#reporteTexto");
    this.graficoCanvas = document.querySelector("#grafico");

    // Diagnóstico
    this.diagnosticoLista = document.querySelector("#diagnosticoLista");

    // Botones
    this.btnDemo = document.querySelector("#btnDemo");
    this.btnExportCSV = document.querySelector("#btnExportCSV");
    this.btnExportJSON = document.querySelector("#btnExportJSON");
    this.btnLimpiar = document.querySelector("#btnLimpiar");
    this.btnTema = document.querySelector("#btnTema");
  }

  /* Event Listeners */
  attachEventListeners() {
    this.formRegistro.addEventListener("submit", (e) => this.handleFormSubmit(e));
    this.btnDemo.addEventListener("click", () => this.cargarDemo());
    this.btnExportCSV.addEventListener("click", () => this.exportarCSV());
    this.btnExportJSON.addEventListener("click", () => this.exportarJSON());
    this.btnLimpiar.addEventListener("click", () => this.limpiarRegistros());
    this.btnTema.addEventListener("click", () => this.toggleTema());

    // Validación en tiempo real
    [this.inputFecha, this.inputLeche, this.inputMaiz, this.inputAnimales].forEach((input) => {
      input.addEventListener("change", () => this.validarCampo(input));
    });
  }

  /* Validación */
  validarCampo(input) {
    const valor = input.value;
    const estaVacio = !valor;

    if (estaVacio && input.hasAttribute("required")) {
      input.classList.add("invalid");
    } else {
      input.classList.remove("invalid");
    }
  }

  validarFormulario() {
    const fecha = this.inputFecha.value.trim();
    const leche = Number(this.inputLeche.value);
    const maiz = Number(this.inputMaiz.value);
    const animales = Number(this.inputAnimales.value);

    if (!fecha) {
      this.mostrarMensaje("Selecciona una fecha.", "error");
      return false;
    }

    if (isNaN(leche) || leche < 0) {
      this.mostrarMensaje("Los litros de leche deben ser un número válido (≥ 0).", "error");
      return false;
    }

    if (isNaN(maiz) || maiz < 0) {
      this.mostrarMensaje("Los kilos de maíz deben ser un número válido (≥ 0).", "error");
      return false;
    }

    if (isNaN(animales) || animales <= 0) {
      this.mostrarMensaje("Debe haber al menos 1 animal en producción.", "error");
      return false;
    }

    return true;
  }

  /* Manejo del Formulario */
  handleFormSubmit(evento) {
    evento.preventDefault();

    if (!this.validarFormulario()) return;

    const registro = {
      id: Date.now(),
      fecha: this.inputFecha.value,
      leche: Number(this.inputLeche.value),
      maiz: Number(this.inputMaiz.value),
      animales: Number(this.inputAnimales.value),
      nota: this.inputNota.value || "Sin observaciones",
    };

    this.registros.push(registro);
    StorageManager.save(this.registros);
    this.mostrarMensaje("✅ Registro agregado correctamente.", "success");
    this.formRegistro.reset();
    this.render();
    this.agregarDiagnostico(`Registro agregado: ${registro.fecha}`);
  }

  /* Datos de Demostración */
  cargarDemo() {
    if (confirm("¿Deseas cargar datos de demostración? Se reemplazarán los registros actuales.")) {
      this.registros = [
        {
          id: 1,
          fecha: "2026-05-01",
          leche: 18,
          maiz: 42,
          animales: 6,
          nota: "Día normal",
        },
        {
          id: 2,
          fecha: "2026-05-02",
          leche: 4,
          maiz: 25,
          animales: 6,
          nota: "Baja producción",
        },
        {
          id: 3,
          fecha: "2026-05-03",
          leche: 21,
          maiz: 48,
          animales: 7,
          nota: "Mejoró el pasto",
        },
        {
          id: 4,
          fecha: "2026-05-04",
          leche: 19,
          maiz: 45,
          animales: 7,
          nota: "Datos estables",
        },
      ];
      StorageManager.save(this.registros);
      this.render();
      this.mostrarMensaje("Datos de demostración cargados.", "success");
      this.agregarDiagnostico("Datos de demostración cargados.");
    }
  }

  /* Limpieza de Registros */
  limpiarRegistros() {
    if (confirm("¿Estás seguro de que deseas borrar todos los registros? Esta acción no se puede deshacer.")) {
      this.registros = [];
      StorageManager.clear();
      this.render();
      this.mostrarMensaje("Todos los registros han sido eliminados.", "success");
      this.agregarDiagnostico("Registros eliminados.");
    }
  }

  /* Eliminación Individual */
  eliminarRegistro(id) {
    if (confirm("¿Deseas eliminar este registro?")) {
      this.registros = this.registros.filter((r) => r.id !== id);
      StorageManager.save(this.registros);
      this.render();
      this.agregarDiagnostico("Registro eliminado.");
    }
  }

  /* Exportación CSV */
  exportarCSV() {
    if (this.registros.length === 0) {
      alert("⚠️ No hay registros para exportar.");
      return;
    }

    const headers = ["Fecha", "Leche (L)", "Maíz (kg)", "Animales", "Leche/Animal", "Nota"];
    const rows = this.registros.map((r) => {
      const lecheAnimal = (r.leche / r.animales).toFixed(1);
      return [r.fecha, r.leche, r.maiz, r.animales, lecheAnimal, r.nota];
    });

    let csv = headers.join(",") + "\n";
    rows.forEach((row) => {
      csv += row.map((cell) => `"${cell}"`).join(",") + "\n";
    });

    this.descargarArchivo(csv, "agrosmart_registros.csv", "text/csv");
    this.agregarDiagnostico("Registros exportados a CSV.");
  }

  /* Exportación JSON */
  exportarJSON() {
    if (this.registros.length === 0) {
      alert("⚠️ No hay registros para exportar.");
      return;
    }

    const json = JSON.stringify(this.registros, null, 2);
    this.descargarArchivo(json, "agrosmart_registros.json", "application/json");
    this.agregarDiagnostico("Registros exportados a JSON.");
  }

  /* Utilidad de Descarga */
  descargarArchivo(contenido, nombreArchivo, tipo) {
    const blob = new Blob([contenido], { type: tipo });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = nombreArchivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* Tema Oscuro */
  toggleTema() {
    document.body.classList.toggle("tema-oscuro");
    const temaActual = document.body.classList.contains("tema-oscuro") ? "oscuro" : "claro";
    localStorage.setItem("agrosmart_tema", temaActual);
    this.agregarDiagnostico(`🌙 Tema cambiado a ${temaActual}.`);
  }

  /* Renderizado Principal */
  render() {
    this.renderizarTabla();
    this.renderizarIndicadores();
    this.renderizarReporte();
    this.renderizarGrafico();
  }

  /* Renderizado de Tabla */
  renderizarTabla() {
    if (this.registros.length === 0) {
      this.tablaRegistros.innerHTML = '<tr class="empty-state"><td colspan="7">Sin registros aún. Comienza agregando datos.</td></tr>';
      return;
    }

    const filas = this.registros.map((registro) => {
      const lecheAnimal = (registro.leche / registro.animales).toFixed(1);
      const estado =
        registro.leche < CONFIG.MIN_LECHE || registro.maiz < CONFIG.MIN_MAIZ
          ? "Revisar"
          : "Normal";
      const estadoClass = estado === "Normal" ? "status-normal" : "status-alert";

      return `
        <tr data-id="${registro.id}">
          <td>${this.formatearFecha(registro.fecha)}</td>
          <td><strong>${registro.leche}</strong></td>
          <td><strong>${registro.maiz}</strong></td>
          <td>${registro.animales}</td>
          <td>${lecheAnimal}</td>
          <td><span class="${estadoClass}">${estado}</span></td>
          <td>
            <button class="delete-btn" onclick="app.eliminarRegistro(${registro.id})">
              Eliminar
            </button>
          </td>
        </tr>
      `;
    });

    this.tablaRegistros.innerHTML = filas.join("");
  }

  /* Renderizado de Indicadores */
  renderizarIndicadores() {
    const totalLeche = this.registros.reduce((suma, r) => suma + r.leche, 0);
    const totalMaiz = this.registros.reduce((suma, r) => suma + r.maiz, 0);
    const promedio = this.registros.length ? (totalLeche / this.registros.length).toFixed(1) : 0;
    const alertas = this.registros.filter(
      (r) => r.leche < CONFIG.MIN_LECHE || r.maiz < CONFIG.MIN_MAIZ
    ).length;

    this.kpiLeche.textContent = `${totalLeche.toFixed(1)} L`;
    this.kpiMaiz.textContent = `${totalMaiz.toFixed(1)} kg`;
    this.kpiPromedio.textContent = `${promedio} L`;
    this.kpiAlertas.textContent = alertas;

    // Animación de números
    this.animarNumero(this.kpiLeche, totalLeche);
    this.animarNumero(this.kpiMaiz, totalMaiz);
  }

  /* Renderizado de Reporte */
  renderizarReporte() {
    if (this.registros.length === 0) {
      this.reporteTexto.textContent = "Aún no hay información. Agrega registros para ver análisis.";
      return;
    }

    const alertas = this.registros.filter(
      (r) => r.leche < CONFIG.MIN_LECHE || r.maiz < CONFIG.MIN_MAIZ
    ).length;

    const totalDias = this.registros.length;
    const promedio = (
      this.registros.reduce((suma, r) => suma + r.leche, 0) / totalDias
    ).toFixed(1);

    if (alertas > 0) {
      this.reporteTexto.innerHTML = `
        <strong>⚠️ Alertas Detectadas (${alertas} registros)</strong><br>
        <p>Se han encontrado ${alertas} registro(s) con valores por debajo de lo normal. 
        Revisa el alimento, agua y estado sanitario de tus animales.</p>
        <p><strong>Promedio de leche:</strong> ${promedio} L por día</p>
      `;
    } else {
      this.reporteTexto.innerHTML = `
        <strong>✅ Producción Estable</strong><br>
        <p>La producción se mantiene dentro de los parámetros esperados. 
        Continúa con las prácticas actuales.</p>
        <p><strong>Promedio de leche:</strong> ${promedio} L por día</p>
      `;
    }
  }

  /* Renderizado de Gráfico */
  renderizarGrafico() {
    const ctx = this.graficoCanvas.getContext("2d");

    // Agrupar datos por fecha y calcular promedios
    const datosPorFecha = {};
    this.registros.forEach((r) => {
      if (!datosPorFecha[r.fecha]) {
        datosPorFecha[r.fecha] = { leche: 0, maiz: 0, count: 0 };
      }
      datosPorFecha[r.fecha].leche += r.leche;
      datosPorFecha[r.fecha].maiz += r.maiz;
      datosPorFecha[r.fecha].count += 1;
    });

    const fechas = Object.keys(datosPorFecha).sort();
    const lecheData = fechas.map((f) => datosPorFecha[f].leche / datosPorFecha[f].count);
    const maizData = fechas.map((f) => datosPorFecha[f].maiz / datosPorFecha[f].count);

    // Destruir gráfico anterior si existe
    if (this.chart) {
      this.chart.destroy();
    }

    // Crear nuevo gráfico
    this.chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: fechas.map((f) => this.formatearFecha(f)),
        datasets: [
          {
            label: "Leche (L)",
            data: lecheData,
            borderColor: "#06b6d4",
            backgroundColor: "rgba(6, 182, 212, 0.1)",
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: "#06b6d4",
            pointBorderColor: "#fff",
            pointBorderWidth: 2,
            pointHoverRadius: 7,
          },
          {
            label: "Maíz (kg)",
            data: maizData,
            borderColor: "#f59e0b",
            backgroundColor: "rgba(245, 158, 11, 0.1)",
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: "#f59e0b",
            pointBorderColor: "#fff",
            pointBorderWidth: 2,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: "top",
            labels: {
              font: { family: "'Inter', sans-serif", size: 12, weight: "500" },
              usePointStyle: true,
              padding: 15,
            },
          },
          filler: {
            propagate: true,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: "rgba(0, 0, 0, 0.05)" },
            ticks: { font: { family: "'Inter', sans-serif" } },
          },
          x: {
            grid: { display: false },
            ticks: { font: { family: "'Inter', sans-serif" } },
          },
        },
      },
    });
  }

  /* Utilidades */
  formatearFecha(fechaStr) {
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString("es-ES", { month: "short", day: "numeric" });
  }

  animarNumero(elemento, valor) {
    // Animación simple de cambio
    elemento.style.animation = "none";
    setTimeout(() => {
      elemento.style.animation = "slideInUp 0.3s ease-in-out";
    }, 10);
  }

  mostrarMensaje(texto, tipo = "info") {
    this.mensaje.textContent = texto;
    this.mensaje.classList.remove("success", "error");
    if (tipo !== "info") {
      this.mensaje.classList.add(tipo);
    }
    setTimeout(() => {
      this.mensaje.classList.remove("success", "error");
      this.mensaje.textContent = "Listo para registrar datos.";
    }, 4000);
  }

  agregarDiagnostico(texto) {
    const li = document.createElement("li");
    li.className = "diagnostic-entry";
    li.textContent = texto;
    this.diagnosticoLista.insertBefore(li, this.diagnosticoLista.firstChild);

    // Limitar a 10 diagnósticos
    while (this.diagnosticoLista.children.length > 10) {
      this.diagnosticoLista.removeChild(this.diagnosticoLista.lastChild);
    }
  }
}

/* ============================================
   INICIALIZACIÓN
   ============================================ */

let app;

document.addEventListener("DOMContentLoaded", () => {
  // Restaurar tema
  const temaGuardado = localStorage.getItem("agrosmart_tema");
  if (temaGuardado === "oscuro") {
    document.body.classList.add("tema-oscuro");
  }

  // Inicializar aplicación
  app = new AgroSmartApp();
});

