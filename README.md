# Mesa de Ayuda TI

Abrir la carpeta completa en VS Code. Con Live Server, abrir index.html mediante Open with Live Server. Alternativamente, con Node.js instalado, ejecutar `npm start` y abrir http://127.0.0.1:5501. No requiere npm install. No abrir mediante doble clic: los imports ES requieren HTTP. Tailwind y la fuente externa requieren internet.

## Archivos
- index.html / dashboard.html: interfaces.
- styles.css: estilos comunes.
- login.js / dashboard.js: controladores.
- events.js: eventos de la interfaz principal.
- render.js: presentación dinámica.
- auth.js: sesión de demostración.
- assignment.js: estrategia de asignación.
- storage.js: repositorio local.
- datos.js: datos de demostración.
- startup.js: aviso de ejecución incorrecta.
- server.js: servidor local opcional.

Contraseña de demostración: 123456. Correos: jalva@crosland.com.pe, jvaldeiglesias@panacea.com.pe, jmelendez@panacea.com.pe. También se puede entrar mediante acceso rápido.

Prototipo sin backend: autenticación, permisos y persistencia locales, no aptos para producción. Los indicadores SLA/MTTR/autoasignación originales son ilustrativos. Se mantienen los datos y diseño originales. SOLID se aplica como orientación mediante responsabilidades separadas, estrategia intercambiable e inyección de dependencias; no implica certificación de todos los principios.
