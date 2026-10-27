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

La portada es provisional. El catálogo y cada curso tienen página propia y
consumen la misma fuente de datos. El modo demo funciona sin cuenta y no permite
indexación. Sanity Studio tiene configuración independiente en `studio/`.

Ver [configuración del CMS, SEO y publicación](docs/contenido-y-publicacion.md)
para conectar la cuenta, publicar el panel y habilitar los avisos a Cloudflare.
Dominio, cuenta de Sanity, deploy hook y Search Console requieren configuración
real antes de la entrega.

## Repositorio

No subir `node_modules`, `.next`, `out` ni archivos `.env` con secretos.
Crear el remoto y subir los archivos cuando esté confirmada la URL del repo.
