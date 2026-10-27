# PROCICATS5 Web

Base de la fase 1: web institucional responsive. Next.js App Router, React,
TypeScript, Tailwind CSS, ESLint y Lucide React. Componentes shadcn/ui y MDX
se incorporarán cuando una funcionalidad los necesite.

## Desarrollo

Requisitos: Node.js 22 (ver `.nvmrc`) y pnpm 11.15.1.

```powershell
pnpm install
pnpm dev
```

Abrir http://localhost:3000. La instalación inicial genera `pnpm-lock.yaml`;
incluirlo en Git para reproducir las versiones resueltas.

## Validación

```powershell
pnpm lint
pnpm build
pnpm typecheck
```

## Cloudflare Pages

- Conectar el repositorio de GitHub cuando esté creado y subido.
- Comando de build: `pnpm build`.
- Directorio de salida: `out`.
- Versión de Node: 22.14.0.
- Raíz del proyecto: la raíz del repo si se sube el contenido de esta carpeta.
  Si el repo contiene la carpeta `Procica Web`, seleccionarla como raíz.
- Instalar con `pnpm install --frozen-lockfile` después de generar el lockfile.

`output: "export"` genera HTML estático. No utilizar Server Actions, sesiones
de servidor, API routes dinámicas ni procesamiento de formularios en servidor
en esta modalidad. Las imágenes se sirven sin el optimizador de Next.js.
Cambiar contenido requiere un nuevo build. La fase 2 necesita revisar esta
configuración y los servicios de backend.

La portada es provisional. Dominio, sitemap, URLs canónicas, contacto y contenido
definitivo quedan pendientes de confirmación antes de la publicación.

## Repositorio

No subir `node_modules`, `.next`, `out` ni archivos `.env` con secretos.
Crear el remoto y subir los archivos cuando esté confirmada la URL del repo.
