# Calendario de Adviento Doscientos

Aplicación web sencilla para descubrir una sorpresa diaria del 1 al 24 de diciembre. Las ventanas futuras se mantienen bloqueadas según la fecha local del dispositivo. Las sorpresas abiertas se guardan en el navegador.

## Desarrollo

Requiere Node.js 22 o superior y pnpm.

```bash
pnpm install
pnpm dev
```

## Producción

```bash
pnpm build
pnpm preview
```

La aplicación usa React, TypeScript, Vite y Tailwind CSS v4. Los tokens de marca se encuentran en `src/styles.css`.
