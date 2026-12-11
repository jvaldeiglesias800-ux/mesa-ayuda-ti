function escapeHtml(value) { const node = document.createElement('span'); node.textContent = String(value ?? ''); return node.innerHTML; }
    function badgeEstado(estado) {
      if (estado === "ASIGNADO") return `<span class="bg-amber-100 text-amber-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">ASIGNADO</span>`;
      if (estado === "EN PROCESO") return `<span class="bg-sky-100 text-sky-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">EN PROCESO</span>`;
      if (estado === "EN ESPERA") return `<span class="bg-rose-100 text-rose-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">EN ESPERA</span>`;
      return `<span class="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">RESUELTO</span>`;
    }

export function renderizarTodo(state, usuarioActual, obtenerCargaTecnico) {
      if (!usuarioActual) return;
      const esAnalista = usuarioActual.rol === "analista";
      const ticketsVisibles = esAnalista
        ? state.tickets.filter(t => t.tecnicoNombre.toLowerCase() === usuarioActual.nombre.toLowerCase())
        : (usuarioActual.rol === "solicitante"
            ? state.tickets.filter(t => t.solicitante.toLowerCase() === usuarioActual.nombre.toLowerCase())
            : state.tickets);

      const activos = ticketsVisibles.filter(t => t.estado !== "RESUELTO").length;
      document.getElementById("kpi-activos").textContent = activos;
      const kpiActivosSub = document.getElementById("kpi-activos")?.nextElementSibling;
      if (kpiActivosSub) {
        kpiActivosSub.textContent = esAnalista ? "En mi cola de atención" : "En cola de atención Crosland";
      }

      const kpiSlaEl = document.getElementById("kpi-sla");
      const kpiMttrEl = kpiSlaEl?.closest(".grid")?.children[2]?.querySelector("p.text-3xl");
      const kpiAutoEl = kpiSlaEl?.closest(".grid")?.children[3]?.querySelector("p.text-3xl");
      if (esAnalista) {
        const totalMis = ticketsVisibles.length;
        const resueltosMis = ticketsVisibles.filter(t => t.estado === "RESUELTO").length;
        if (kpiSlaEl) kpiSlaEl.textContent = totalMis > 0 ? `${Math.round((resueltosMis / totalMis) * 100)}%` : "100%";
        if (kpiMttrEl) kpiMttrEl.textContent = totalMis > 0 ? "1.5 h" : "0.0 h";
        if (kpiAutoEl) kpiAutoEl.textContent = `${totalMis}`;
        const kpiAutoTitle = kpiAutoEl?.previousElementSibling;
        const kpiAutoSub = kpiAutoEl?.nextElementSibling;
        if (kpiAutoTitle) kpiAutoTitle.textContent = "MIS TICKETS TOTALES";
        if (kpiAutoSub) kpiAutoSub.textContent = `${resueltosMis} resueltos / ${activos} pendientes`;
      } else {
        if (kpiSlaEl) kpiSlaEl.textContent = "95.2%";
        if (kpiMttrEl) kpiMttrEl.textContent = "1.8 h";
        if (kpiAutoEl) {
          kpiAutoEl.textContent = "100%";
          const kpiAutoTitle = kpiAutoEl.previousElementSibling;
          const kpiAutoSub = kpiAutoEl.nextElementSibling;
          if (kpiAutoTitle) kpiAutoTitle.textContent = "AUTOASIGNACIÓN";
          if (kpiAutoSub) kpiAutoSub.textContent = "Despacho algorítmico sin demora";
        }
      }

      const dashBody = document.getElementById("tabla-dashboard-body");
      dashBody.innerHTML = ticketsVisibles.slice(0, 5).map(t => `
        <tr class="hover:bg-slate-50">
          <td class="py-3 px-4 font-bold text-sky-600">${t.codigo}</td>
          <td class="py-3 px-4">
            <p class="font-semibold text-slate-800">${escapeHtml(t.asunto)}</p>
            <p class="text-[11px] text-slate-400">${escapeHtml(t.solicitante)} (${escapeHtml(t.area)})</p>
          </td>
          <td class="py-3 px-4 font-medium">${escapeHtml(t.tecnicoNombre)}</td>
          <td class="py-3 px-4">${badgeEstado(t.estado)}</td>
        </tr>
      `).join("");

      const tecnicosDashboard = esAnalista
        ? state.tecnicos.filter(tec => tec.nombre.toLowerCase() === usuarioActual.nombre.toLowerCase())
        : state.tecnicos;
      const cargaDash = document.getElementById("lista-carga-dashboard");
      const cargaDashTitle = cargaDash?.parentElement?.querySelector("h2");
      const cargaDashSub = cargaDash?.parentElement?.querySelector("p");
      if (cargaDashTitle) cargaDashTitle.textContent = esAnalista ? "Mi Carga Activa" : "Carga Activa por Especialista";
      if (cargaDashSub) cargaDashSub.textContent = esAnalista ? "Capacidad operativa de mi cola asignada" : "Evaluación en vivo del motor de balanceo";

      cargaDash.innerHTML = tecnicosDashboard.map(tec => {
        const carga = obtenerCargaTecnico(tec.id);
        const pct = Math.min((carga / tec.limite) * 100, 100);
        const colorBar = !tec.enTurno ? "bg-slate-300" : (pct >= 80 ? "bg-rose-500" : "bg-sky-500");
        return `
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-bold text-slate-700">${tec.nombre} ${!tec.enTurno ? '<span class="text-rose-500 text-[10px]">(Fuera turno)</span>' : ''}</span>
              <span class="font-bold text-slate-600">${carga}/${tec.limite}</span>
            </div>
            <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div class="${colorBar} h-2 rounded-full transition-all" style="width: ${pct}%"></div>
            </div>
            <p class="text-[10px] text-slate-400 mt-0.5">${tec.espNombre}</p>
          </div>
        `;
      }).join("");
      // Filtrado de bandeja según rol y búsqueda
      const q = (document.getElementById("buscador-tickets")?.value || "").toLowerCase();
      const estFiltro = document.getElementById("filtro-estado")?.value || "TODOS";
      let listaBase = ticketsVisibles;
      const filtrados = listaBase.filter(t => {
        const matchTexto = t.codigo.toLowerCase().includes(q) || t.asunto.toLowerCase().includes(q) || t.tecnicoNombre.toLowerCase().includes(q);
        const matchEst = estFiltro === "TODOS" || t.estado === estFiltro;
        return matchTexto && matchEst;
      });
      const bandejaBody = document.getElementById("tabla-bandeja-body");
      bandejaBody.innerHTML = filtrados.map(t => {
        let botonOperacion = "";
        if (usuarioActual.rol === "solicitante") {
          botonOperacion = `<button data-action="verDetalleTicket" data-arg="${t.id}" class="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-3 py-1.5 rounded text-[11px] transition">Ver Detalle</button>`;
        } else {
          botonOperacion = t.estado !== "RESUELTO"
            ? `<button data-action="abrirModalResolver" data-arg="${t.id}" class="bg-slate-900 hover:bg-sky-600 text-white font-semibold px-3 py-1.5 rounded text-[11px] transition">Atender</button>`
            : `<button data-action="verDetalleTicket" data-arg="${t.id}" class="text-emerald-600 hover:underline font-bold text-[11px]">✓ Ver Cierre</button>`;
        }
        return `
          <tr class="hover:bg-slate-50">
            <td class="py-3 px-4 font-bold text-sky-600">${t.codigo}</td>
            <td class="py-3 px-4">
              <p class="font-semibold text-slate-800">${escapeHtml(t.solicitante)}</p>
              <p class="text-[10px] text-slate-400">${escapeHtml(t.area)}</p>
            </td>
            <td class="py-3 px-4">
              <p class="font-semibold text-slate-800">${escapeHtml(t.asunto)}</p>
              <p class="text-[10px] text-slate-500">${escapeHtml(t.servicioNombre)}</p>
            </td>
            <td class="py-3 px-4 font-semibold text-slate-700">${escapeHtml(t.tecnicoNombre)}</td>
            <td class="py-3 px-4 text-[11px] text-slate-500">${escapeHtml(t.criterio)}</td>
            <td class="py-3 px-4">${badgeEstado(t.estado)}</td>
            <td class="py-3 px-4 text-right">${botonOperacion}</td>
          </tr>
        `;
      }).join("");
      const gridTec = document.getElementById("grid-tecnicos");
      gridTec.innerHTML = state.tecnicos.map(tec => {
        const carga = obtenerCargaTecnico(tec.id);
        return `
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
              <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded ${tec.enTurno ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
                ${tec.enTurno ? '● En Turno Activo' : '○ Fuera de Horario'}
              </span>
              <h3 class="font-extrabold text-slate-900 text-base mt-1.5">${tec.nombre}</h3>
              <p class="text-xs text-slate-500">${tec.espNombre}</p>
              <p class="text-xs font-semibold text-slate-700 mt-2">Tickets activos en cola: ${carga} de ${tec.limite}</p>
            </div>
            <button data-action="toggleTurno" data-arg="${tec.id}" class="px-3.5 py-2 rounded-lg border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700">
              ${tec.enTurno ? 'Simular Fin Turno' : 'Activar Turno'}
            </button>
          </div>
        `;
      }).join("");
      const histDiv = document.getElementById("lista-historial");
      histDiv.innerHTML = state.historial.map(h => `
        <div class="flex items-start gap-3 border-b border-slate-100 pb-2.5">
          <span class="bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded text-[11px] shrink-0">${h.fecha}</span>
          <p class="text-slate-700">${escapeHtml(h.texto)}</p>
        </div>
      `).join("");
    }
