import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET;
if (!projectId || !dataset) throw new Error('Configura studio/.env con el proyecto y dataset de Sanity.');

export default defineConfig({
  name: 'procicats5',
  title: 'PROCICATS5 · Administración',
  projectId,
  dataset,
  plugins: [structureTool({
    structure: S => S.list().title('Contenido del sitio').items([
      S.documentTypeListItem('course').title('Cursos'),
      S.documentTypeListItem('category').title('Categorías de cursos'),
    ]),
  })],
  schema: { types: schemaTypes },
});
