import { renderizarTodo as renderView } from "./render.js";
import { bindDashboardEvents } from "./events.js";
import { auth } from './auth.js';
import { DATOS_INICIALES } from './datos.js';
import { TicketRepository } from './storage.js';
import { LeastLoadAssignment } from './assignment.js';
const repository = new TicketRepository();
const assignment = new LeastLoadAssignment();
let state = repository.load();
let usuarioActual = auth.current();
const allowedViews = { solicitante: ['nuevo','bandeja'], analista: ['dashboard','bandeja','nuevo'], admin: ['dashboard','bandeja','nuevo','tecnicos','historial'] };

function renderizarTodo() { renderView(state, usuarioActual, obtenerCargaTecnico); }
function guardarEstado() { repository.save(state); }
function cerrarSesion() { auth.logout(); window.location.assign('./index.html'); }
function resetearDemo() {
      if (usuarioActual?.rol !== "admin") return;
      localStorage.removeItem("panacea_ticketing_v2");
      state = JSON.parse(JSON.stringify(DATOS_INICIALES));
      renderizarTodo();
      alert("Datos de demostración restaurados correctamente.");
    }
    function iniciarSesionConUsuario(userObj) {
      usuarioActual = userObj;
      
      document.getElementById("app-principal").classList.remove("hidden");
      // Actualizar cabecera y sidebar según el rol
      document.getElementById("user-avatar").textContent = userObj.avatar;
      document.getElementById("user-nombre").textContent = userObj.nombre;
      document.getElementById("user-rol-badge").textContent = userObj.rolTexto;
      document.getElementById("permisos-descripcion").textContent = userObj.permisosDesc;
      // Control de visibilidad de menús por rol (RBAC)
      const btnDash = document.getElementById("btn-dashboard");
      const btnBandeja = document.getElementById("btn-bandeja");
      const btnNuevo = document.getElementById("btn-nuevo");
      const btnTecnicos = document.getElementById("btn-tecnicos");
      const btnHistorial = document.getElementById("btn-historial");
      if (userObj.rol === "solicitante") {
        btnDash.classList.add("hidden");
        btnTecnicos.classList.add("hidden");
        btnHistorial.classList.add("hidden");
        btnBandeja.classList.remove("hidden");
        btnNuevo.classList.remove("hidden");
        document.getElementById("lbl-bandeja").textContent = "Mis Tickets (Crosland)";
        document.getElementById("titulo-bandeja").textContent = "Seguimiento de Mis Solicitudes (Crosland)";
        document.getElementById("subtitulo-bandeja").textContent = "Consulta el estado en tiempo real, especialista asignado y solución aplicada.";
        document.getElementById("inp-nombre").value = userObj.nombre;
      } else if (userObj.rol === "analista") {
        btnDash.classList.remove("hidden");
        btnBandeja.classList.remove("hidden");
        btnNuevo.classList.remove("hidden");
        btnTecnicos.classList.add("hidden");
        btnHistorial.classList.add("hidden");
        document.getElementById("lbl-bandeja").textContent = "Mis Incidentes Asignados";
        document.getElementById("titulo-bandeja").textContent = "Bandeja Operativa de Soporte TI (Mis Tickets)";
        document.getElementById("subtitulo-bandeja").textContent = "Atención de incidencias asignadas a mi cola, diagnóstico y cierre técnico.";
      } else {
        // Admin ve todo
        [btnDash, btnBandeja, btnNuevo, btnTecnicos, btnHistorial].forEach(b => b.classList.remove("hidden"));
        document.getElementById("lbl-bandeja").textContent = "Bandeja Global de Tickets";
        document.getElementById("titulo-bandeja").textContent = "Supervisión Global de Incidentes & SLA";
        document.getElementById("subtitulo-bandeja").textContent = "Control integral de tiempos, asignaciones algorítmicas y resoluciones.";
      }
      cambiarVista(userObj.vistaInicial);
    }
    function cambiarVista(vista) {
 if (!usuarioActual || !allowedViews[usuarioActual.rol]?.includes(vista)) return;
      ["dashboard", "bandeja", "nuevo", "tecnicos", "historial"].forEach(v => {
        document.getElementById("vista-" + v).classList.add("hidden");
        const btn = document.getElementById("btn-" + v);
        btn.classList.remove("tab-active");
        btn.classList.add("tab-inactive");
      });
      document.getElementById("vista-" + vista).classList.remove("hidden");
      const activeBtn = document.getElementById("btn-" + vista);
      activeBtn.classList.remove("tab-inactive");
      activeBtn.classList.add("tab-active");
      renderizarTodo();
    }
    function obtenerCargaTecnico(tecnicoId) {
      return state.tickets.filter(t => t.tecnicoId === tecnicoId && t.estado !== "RESUELTO").length;
    }
    function registrarTicket(e) {
      e.preventDefault();
      const nombre = usuarioActual.rol === "solicitante" ? usuarioActual.nombre : document.getElementById("inp-nombre").value.trim();
      const area = document.getElementById("inp-area").value;
      const srvSelect = document.getElementById("inp-servicio");
      const srvCodigo = srvSelect.value;
      const srvNombre = srvSelect.options[srvSelect.selectedIndex].text;
      const prioridad = document.getElementById("inp-prioridad").value;
      const asunto = document.getElementById("inp-asunto").value.trim();
      const descripcion = document.getElementById("inp-descripcion").value.trim();
      const elegido = assignment.select(state.tecnicos, srvCodigo, obtenerCargaTecnico);
      const nuevoId = state.tickets.length > 0 ? Math.max(...state.tickets.map(t => t.id)) + 1 : 416;
      const codigo = `TK-2026-0${nuevoId}`;
      const ahora = new Date().toISOString().slice(0, 16).replace("T", " ");
      let tecnicoId = null;
      let tecnicoNombre = "Cola Guardia N2 (Escalamiento)";
      let criterio = "Contingencia: Sin turno activo";
      let estado = "EN ESPERA";
      if (elegido) {
        tecnicoId = elegido.id;
        tecnicoNombre = elegido.nombre;
        criterio = `Especialidad ${srvCodigo} + Menor Carga (${elegido.cargaActual} act.)`;
        estado = "ASIGNADO";
      }
      const nuevoTicket = {
        id: nuevoId, codigo, solicitante: nombre, area,
        servicio: srvCodigo, servicioNombre: srvNombre,
        prioridad, asunto, descripcion,
        tecnicoId, tecnicoNombre, criterio, estado, fecha: ahora,
        diagnostico: "", causaRaiz: ""
      };
      state.tickets.unshift(nuevoTicket);
      state.historial.unshift({
        fecha: ahora,
        texto: `${codigo} registrado por ${nombre} (${area}) -> Autoasignado a ${tecnicoNombre} [${criterio}].`
      });
      guardarEstado();
      e.target.reset();
      if (usuarioActual && usuarioActual.rol === "solicitante") {
        document.getElementById("inp-nombre").value = usuarioActual.nombre;
      }
      document.getElementById("mod-codigo").textContent = codigo;
      document.getElementById("mod-esp").textContent = srvNombre;
      document.getElementById("mod-criterio").textContent = criterio;
      document.getElementById("mod-tecnico").textContent = tecnicoNombre;
      document.getElementById("modal-algoritmo").classList.remove("hidden");
      document.getElementById("modal-algoritmo").classList.add("flex");
    }
    function cerrarModalAlgoritmo() {
      document.getElementById("modal-algoritmo").classList.add("hidden");
      document.getElementById("modal-algoritmo").classList.remove("flex");
      cambiarVista("bandeja");
    }
    function abrirModalResolver(id) {
 if (!usuarioActual || usuarioActual.rol === "solicitante") return;
      const tk = state.tickets.find(t => t.id === id);
      if (!tk || (usuarioActual.rol === "analista" && tk.tecnicoNombre.toLowerCase() !== usuarioActual.nombre.toLowerCase())) return;
      document.getElementById("res-id").value = tk.id;
      document.getElementById("res-subtitulo").textContent = `${tk.codigo} | ${tk.asunto} (Asignado a: ${tk.tecnicoNombre})`;
      document.getElementById("res-diagnostico").value = tk.diagnostico || "";
      document.getElementById("res-causa").value = tk.causaRaiz || "";
      document.getElementById("modal-resolver").classList.remove("hidden");
      document.getElementById("modal-resolver").classList.add("flex");
    }
    function cerrarModalResolver() {
      document.getElementById("modal-resolver").classList.add("hidden");
      document.getElementById("modal-resolver").classList.remove("flex");
    }
    function verDetalleTicket(id) {
      const tk = state.tickets.find(t => t.id === id);
      if (!tk || (usuarioActual?.rol === "solicitante" && tk.solicitante.toLowerCase() !== usuarioActual.nombre.toLowerCase()) || (usuarioActual?.rol === "analista" && tk.tecnicoNombre.toLowerCase() !== usuarioActual.nombre.toLowerCase())) return;
      document.getElementById("det-codigo").textContent = `${tk.codigo} (${tk.estado})`;
      document.getElementById("det-asunto").textContent = tk.asunto;
      document.getElementById("det-desc").textContent = tk.descripcion;
      document.getElementById("det-tec").textContent = tk.tecnicoNombre;
      document.getElementById("det-diag").textContent = tk.diagnostico || "Pendiente de diagnóstico técnico.";
      document.getElementById("det-causa").textContent = tk.causaRaiz || "En proceso de atención por Soporte TI.";
      document.getElementById("modal-detalle").classList.remove("hidden");
      document.getElementById("modal-detalle").classList.add("flex");
    }
    function cerrarModalDetalle() {
      document.getElementById("modal-detalle").classList.add("hidden");
      document.getElementById("modal-detalle").classList.remove("flex");
    }
    function marcarEnProceso() {
 if (!usuarioActual || usuarioActual.rol === "solicitante") return;
      const id = parseInt(document.getElementById("res-id").value);
      const tk = state.tickets.find(t => t.id === id);
      if (tk && (usuarioActual.rol === "admin" || tk.tecnicoNombre.toLowerCase() === usuarioActual.nombre.toLowerCase())) {
        tk.estado = "EN PROCESO";
        const ahora = new Date().toISOString().slice(0, 16).replace("T", " ");
        state.historial.unshift({ fecha: ahora, texto: `${tk.codigo} pasó a estado EN PROCESO por ${tk.tecnicoNombre}.` });
        guardarEstado();
        cerrarModalResolver();
        renderizarTodo();
      }
    }
    function confirmarResolucion(e) {
 if (!usuarioActual || usuarioActual.rol === "solicitante") return;
      e.preventDefault();
      const id = parseInt(document.getElementById("res-id").value);
      const diag = document.getElementById("res-diagnostico").value.trim();
      const causa = document.getElementById("res-causa").value.trim();
      const tk = state.tickets.find(t => t.id === id);
      if (tk && (usuarioActual.rol === "admin" || tk.tecnicoNombre.toLowerCase() === usuarioActual.nombre.toLowerCase())) {
        tk.estado = "RESUELTO";
        tk.diagnostico = diag;
        tk.causaRaiz = causa;
        const ahora = new Date().toISOString().slice(0, 16).replace("T", " ");
        state.historial.unshift({ fecha: ahora, texto: `${tk.codigo} RESUELTO y cerrado conforme por ${usuarioActual.nombre}. Causa raíz: ${causa}` });
        guardarEstado();
        cerrarModalResolver();
        renderizarTodo();
      }
    }
    function toggleTurno(idTecnico) {
 if (!usuarioActual || usuarioActual.rol !== "admin") return;
      const tec = state.tecnicos.find(t => t.id === idTecnico);
      if (tec) {
        tec.enTurno = !tec.enTurno;
        const ahora = new Date().toISOString().slice(0, 16).replace("T", " ");
        state.historial.unshift({
          fecha: ahora,
          texto: `Cambio de turno (${usuarioActual.nombre}): ${tec.nombre} ahora está ${tec.enTurno ? "EN TURNO ACTIVO" : "FUERA DE TURNO (Ley 31572)"}.`
        });
        guardarEstado();
        renderizarTodo();
      }
    }
if (!usuarioActual) window.location.replace("./index.html"); else { iniciarSesionConUsuario(usuarioActual); if (usuarioActual.rol !== "admin") document.querySelector("[data-action=resetearDemo]").classList.add("hidden"); }

if (usuarioActual) bindDashboardEvents({ cambiarVista, registrarTicket, cerrarModalAlgoritmo, abrirModalResolver, cerrarModalResolver, verDetalleTicket, cerrarModalDetalle, marcarEnProceso, confirmarResolucion, toggleTurno, renderizarTodo, resetearDemo, cerrarSesion });
