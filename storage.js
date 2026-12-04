import { DATOS_INICIALES } from './datos.js';
export class TicketRepository {
  constructor(storage = localStorage, key = 'panacea_ticketing_v2') { this.storage = storage; this.key = key; }
  load() { try { const data = JSON.parse(this.storage.getItem(this.key)); if (data && Array.isArray(data.tickets) && Array.isArray(data.tecnicos) && Array.isArray(data.historial)) return data; } catch (error) { console.error('Error leyendo datos', error); } return structuredClone(DATOS_INICIALES); }
  save(data) { this.storage.setItem(this.key, JSON.stringify(data)); }
}
