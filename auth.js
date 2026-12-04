import { USUARIOS_SISTEMA } from './datos.js';
// Autenticacion de demostracion: no sustituye un servidor de identidad.
export class AuthService {
  constructor(storage = sessionStorage, users = USUARIOS_SISTEMA) { this.storage = storage; this.users = users; }
  login(email, password) { const user = Object.values(this.users).find(u => u.correo === email.trim().toLowerCase() && u.pass === password); if (!user) return false; this.storage.setItem('perfil', user.rol); return true; }
  demo(role) { if (!this.users[role]) return false; this.storage.setItem('perfil', role); return true; }
  current() { const user = this.users[this.storage.getItem('perfil')]; if (!user) return null; const { pass, ...profile } = user; return profile; }
  logout() { this.storage.removeItem('perfil'); }
}
export const auth = new AuthService();
