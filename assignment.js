// Estrategia intercambiable: especialidad, disponibilidad y menor carga.
export class LeastLoadAssignment {
  select(technicians, service, getLoad) {
    return technicians.filter(t => t.especialidad === service && t.enTurno)
      .map(t => ({ ...t, cargaActual: getLoad(t.id) }))
      .filter(t => t.cargaActual < t.limite)
      .sort((a,b) => a.cargaActual - b.cargaActual)[0] ?? null;
  }
}
