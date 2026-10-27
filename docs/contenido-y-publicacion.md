# Catálogo, Sanity y publicación

## Qué funciona sin cuenta

`pnpm dev` y `pnpm build` usan cuatro cursos ilustrativos si `CONTENT_SOURCE`
no está definido o es `demo`. El inicio, `/cursos/` y `/cursos/[slug]/` usan
el mismo servicio (`src/lib/courses.ts`). No hay llamadas de escritura desde
el navegador. Las fichas tienen enlaces reales, no ventanas modales.

El modo demo genera `noindex, nofollow`, un sitemap vacío y robots que bloquea
el rastreo. Esto no es un control de acceso: para una presentación confidencial
debe protegerse también el acceso al despliegue.

## Conectar la cuenta (pendiente de proyecto real)

1. El propietario crea su cuenta en https://www.sanity.io/manage y un proyecto
   llamado PROCICATS5 en el plan Free. Preferentemente la cuenta debe pertenecer
   a la empresa. No aceptar una prueba de pago si se desea conservar el plan Free.
2. Crear un dataset público `production`. Copiar su Project ID, que es público;
   no compartir contraseñas ni tokens. Free solo ofrece Administrator y Viewer:
   quienes editen tendrán permisos administrativos sobre ese proyecto.
3. Copiar `.env.example` a `.env.local` en la raíz y completar:

   ```dotenv
   CONTENT_SOURCE=sanity
   SANITY_PROJECT_ID=ID_REAL
   SANITY_DATASET=production
   CONTENT_APPROVED=false
   NEXT_PUBLIC_SITE_URL=
   ```

4. Copiar `studio/.env.example` a `studio/.env` y completar:

   ```dotenv
   SANITY_STUDIO_PROJECT_ID=ID_REAL
   SANITY_STUDIO_DATASET=production
   ```

5. Desde la raíz:

   ```powershell
   pnpm cms:install
   pnpm cms:dev
   ```

   El Studio independiente abre en http://localhost:3333. Iniciar sesión con
   Sanity. Si hace falta, autorizar ese origen concreto en API → CORS Origins
   del proyecto; no usar comodines. Los visitantes no reciben un botón de
   administración y las escrituras requieren autenticación de Sanity.
6. Crear y publicar categorías. Crear un curso, seleccionar categoría,
   completar campos, subir una imagen con texto alternativo y generar la URL.
   `Publicar` publica el documento; guardar un borrador no lo expone en la web.
   Marcar `Contenido de ejemplo` mientras la información no esté validada.
7. Reiniciar `pnpm dev` tras cambiar variables. En producción hay que reconstruir
   el sitio para reflejar cambios. La web no necesita token de escritura ni de
   lectura para documentos publicados del dataset público.

Un error de Sanity o un documento publicado incompleto cancela el build; no
se sustituye silenciosamente el catálogo real por datos de ejemplo. Un catálogo
real vacío se mantiene vacío. No colocar datos de alumnos, pagos o información
confidencial en este dataset público.

## Publicar el panel para la empresa

```powershell
pnpm --dir studio login
pnpm cms:build
pnpm --dir studio deploy
```

Seleccionar un nombre disponible en Sanity; no existe una dirección del panel
hasta completar este paso. El Studio se aloja por separado, en el alojamiento
de Sanity. Su página de acceso puede ser pública, pero los datos solo pueden
modificarse por miembros autenticados y autorizados. No hay un login casero
ni credenciales incluidas en el código. Invitar individualmente al personal
desde la administración del proyecto y revocar accesos cuando corresponda.

## Cloudflare Pages

- Raíz: la raíz de este repositorio.
- Instalación: `pnpm install --frozen-lockfile` para la web (el Studio tiene
  instalación independiente).
- Build: `pnpm build`.
- Salida: `out`.
- Node: 22.14.0, pnpm: 11.15.1.
- Configurar las variables de la raíz en el entorno correspondiente de Pages.
  No copiar las variables del Studio: solo las necesita su propio build.

En Settings → Builds & deployments → Deploy hooks crear un hook para la rama
que se publique. Esta URL es un secreto de despliegue: guardarla en Sanity,
no en el repositorio ni en variables públicas.

En Sanity → API → Webhooks crear uno con:

- URL: el deploy hook de Cloudflare.
- Método: POST. Activar Create, Update y Delete.
- Dataset: `production`.
- Borradores y versiones: desactivados.
- Filtro: `_type in ["course", "category"]`.
- Proyección: `{_id, _type}`.

Cloudflare recibe el aviso y recompila todas las páginas. Publicar 110 cursos
en el mismo build consume un build; publicar cada documento por separado puede
generar muchos avisos. Para una carga inicial, desactivar temporalmente el hook
y lanzar un único build al terminar. Pages Free tiene 500 builds mensuales,
20 minutos por build y 20 000 archivos por sitio (verificar antes de entrega).

## Activar SEO de producción

Solo cuando exista dominio confirmado y todo el contenido de la portada,
clientes, fotografías y catálogo esté revisado:

```dotenv
CONTENT_SOURCE=sanity
CONTENT_APPROVED=true
NEXT_PUBLIC_SITE_URL=https://DOMINIO_CONFIRMADO
```

Reconstruir. La raíz y catálogo usan canónicas; cada curso tiene metadatos,
Open Graph y enlaces propios. Los cursos marcados como ejemplo mantienen
`noindex` y se excluyen del sitemap. El JSON-LD Course se genera solo para
cursos reales en el entorno aprobado, sin prometer resultados enriquecidos.

1. Revisar `out/sitemap.xml`, `out/robots.txt` y el HTML de varias fichas.
2. Verificar propiedad del dominio en Google Search Console (preferentemente DNS).
3. Enviar `https://DOMINIO_CONFIRMADO/sitemap.xml` e inspeccionar algunas URLs.
4. Comprobar acceso desde móvil y respuesta 404 para URLs desconocidas.

No activar `CONTENT_APPROVED=true` en previews: usar variables distintas para
producción y preview. La indexación y las posiciones dependen de Google y no
son instantáneas ni garantizadas.

## Cambios y retiradas

- Un cambio de título no debe cambiar automáticamente el slug publicado.
- Si se cambia una URL, añadir redirección 301 en `public/_redirects` antes de
  publicar; comprobar que el destino exista.
- Desactivar `Mostrar en el catálogo` y publicar retira el curso en el siguiente
  build. Su antigua URL devolverá 404; si hay sustituto, configurar redirección.
- Actualizar una categoría reconstruye también las fichas relacionadas.
- Conservar el contenido de Sanity respaldado mediante exportaciones periódicas.

## Límites de esta configuración

Las páginas individuales y el catálogo sí consumen Sanity. La portada conserva
textos y las secciones de experiencia/galería en código: su migración a formularios
del CMS es una tarea distinta. No hay matrículas, pagos, alumnos o videos privados.

El CMS y su conexión real no se consideran verificados hasta completar login,
crear un curso de prueba, publicar, comprobar un despliegue y retirar ese curso.
