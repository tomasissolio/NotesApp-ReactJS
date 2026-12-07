# Migración Vue -> React

## Comandos (desde la raíz del proyecto)

    npm uninstall vue vue-router vue-toastification vue-spinner vee-validate env \
      @vitejs/plugin-vue @vue/cli-plugin-typescript vite-plugin-vue-devtools vue-tsc ts-loader
    npm install react react-dom react-router-dom react-hot-toast react-spinners \
      react-hook-form @hookform/resolvers
    npm install -D @vitejs/plugin-react @types/react @types/react-dom

(o simplemente reemplaza package.json por el incluido y ejecuta `npm install`).

## Archivos a eliminar
- Todos los `.vue`, `src/main.ts` (reemplazado por `src/main.tsx`) y `src/router/index.ts`.
- Si tu `src/main.ts` importaba un CSS con las directivas de Tailwind, conserva su contenido en `src/index.css`.
