export const USUARIOS_SISTEMA = {
      solicitante: {
        correo: "jalva@crosland.com.pe",
        pass: "123456",
        nombre: "Jorge Alva",
        avatar: "JA",
        rol: "solicitante",
        rolTexto: "Solicitante (Crosland)",
        permisosDesc: "Puede registrar incidencias y consultar el estado y solución de sus tickets.",
        vistaInicial: "nuevo"
      },
      analista: {
        correo: "jvaldeiglesias@panacea.com.pe",
        pass: "123456",
        nombre: "Jorge Valdeiglesias",
        avatar: "JV",
        rol: "analista",
        rolTexto: "Analista Soporte TI (Panacea)",
        permisosDesc: "Gestiona tickets asignados, documenta diagnóstico/causa raíz y controla su turno.",
        vistaInicial: "bandeja"
      },
      admin: {
        correo: "jmelendez@panacea.com.pe",
        pass: "123456",
        nombre: "Juan Carlos Meléndez",
        avatar: "JM",
        rol: "admin",
        rolTexto: "Administrador / Supervisor TI",
        permisosDesc: "Acceso total: KPIs gerenciales, control de turnos del equipo y auditoría completa.",
        vistaInicial: "dashboard"
      }
    };
export const DATOS_INICIALES = {
      tecnicos: [
        { id: 1, nombre: "Jorge Valdeiglesias", especialidad: "BI", espNombre: "Business Intelligence & Datos", limite: 5, enTurno: true },
        { id: 2, nombre: "Bruno Abrisqueta", especialidad: "ERP", espNombre: "Soporte Aplicaciones & ERP", limite: 5, enTurno: true },
        { id: 3, nombre: "Luis Márquez", especialidad: "RED", espNombre: "Redes e Infraestructura", limite: 5, enTurno: true },
        { id: 4, nombre: "Carlos Mendoza", especialidad: "N1", espNombre: "Soporte Nivel 1 & Hardware", limite: 5, enTurno: true }
      ],
      tickets: [
        { id: 412, codigo: "TK-2026-0412", solicitante: "Jorge Alva", area: "Contabilidad", servicio: "BI", servicioNombre: "Business Intelligence (Power BI / DAX)", prioridad: "Alta", asunto: "Error de cálculo DAX en tablero de Ventas", descripcion: "El indicador mensual no consolida notas de crédito.", tecnicoId: 1, tecnicoNombre: "Jorge Valdeiglesias", criterio: "Especialidad BI + Menor Carga", estado: "EN PROCESO", fecha: "2026-11-23 09:15", diagnostico: "Validando medida DAX en modelo tabular.", causaRaiz: "En revisión técnica." },
        { id: 413, codigo: "TK-2026-0413", solicitante: "Carlos Vera", area: "Comercial", servicio: "ERP", servicioNombre: "ERP Crosland / SAP HANA", prioridad: "Alta", asunto: "Fallo de interfaz de pedidos SAP HANA", descripcion: "Demora en sincronización de stock.", tecnicoId: 2, tecnicoNombre: "Bruno Abrisqueta", criterio: "Especialidad ERP + Menor Carga", estado: "ASIGNADO", fecha: "2026-11-23 10:05", diagnostico: "", causaRaiz: "" },
        { id: 414, codigo: "TK-2026-0414", solicitante: "Marco Ramos", area: "Almacén", servicio: "RED", servicioNombre: "Redes, VPN y Conectividad", prioridad: "Media", asunto: "Intermitencia en enlace VPN sede Callao", descripcion: "Microcortes cada 15 minutos.", tecnicoId: 3, tecnicoNombre: "Luis Márquez", criterio: "Especialidad RED + Menor Carga", estado: "ASIGNADO", fecha: "2026-11-23 11:20", diagnostico: "", causaRaiz: "" },
        { id: 415, codigo: "TK-2026-0415", solicitante: "Jorge Alva", area: "Contabilidad", servicio: "N1", servicioNombre: "Soporte Nivel 1, Accesos y Hardware", prioridad: "Baja", asunto: "Configuración de impresora de guías", descripcion: "Requiere driver actualizado.", tecnicoId: 4, tecnicoNombre: "Carlos Mendoza", criterio: "Especialidad N1 + Menor Carga", estado: "RESUELTO", fecha: "2026-11-23 08:30", diagnostico: "Controlador PCL6 desactualizado en estación local.", causaRaiz: "Instalación de driver oficial y prueba de impresión conforme." }
      ],
      historial: [
        { fecha: "2026-11-23 11:20", texto: "TK-2026-0414 registrado por Marco Ramos y autoasignado a Luis Márquez (Criterio: Especialidad RED + Menor Carga)." },
        { fecha: "2026-11-23 10:05", texto: "TK-2026-0413 registrado por Carlos Vera y autoasignado a Bruno Abrisqueta (Criterio: Especialidad ERP + Menor Carga)." },
        { fecha: "2026-11-23 09:15", texto: "TK-2026-0412 registrado por Jorge Alva y autoasignado a Jorge Valdeiglesias (Criterio: Especialidad BI + Menor Carga)." }
      ]
    };
