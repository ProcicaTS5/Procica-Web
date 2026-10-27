import { defineArrayMember, defineField, defineType } from 'sanity';

const category = defineType({
  name: 'category', title: 'Categoría de capacitación', type: 'document',
  fields: [defineField({ name: 'title', title: 'Nombre', type: 'string', validation: rule => rule.required().max(80) })],
});

const course = defineType({
  name: 'course', title: 'Curso', type: 'document',
  groups: [{ name: 'general', title: 'Información general', default: true }, { name: 'program', title: 'Programa' }, { name: 'publication', title: 'Publicación y Google' }],
  initialValue: { active: true, featured: false, isDemo: true },
  fields: [
    defineField({ name: 'title', title: 'Nombre del curso', type: 'string', group: 'general', validation: rule => rule.required().max(120) }),
    defineField({ name: 'slug', title: 'Dirección de la página', type: 'slug', group: 'publication', description: 'Pulsa Generar. Evita cambiar esta dirección una vez publicada: requiere una redirección para conservar enlaces y SEO.', options: { source: 'title', maxLength: 96, slugify: value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 96).replace(/-$/, '') }, validation: rule => rule.required().custom(value => !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current) ? true : 'Usa letras minúsculas sin acentos, números y guiones.') }),
    defineField({ name: 'category', title: 'Categoría', type: 'reference', to: [{ type: 'category' }], group: 'general', description: 'Selecciona o crea la categoría del curso.', validation: rule => rule.required() }),
    defineField({ name: 'description', title: 'Descripción del curso', type: 'text', rows: 4, group: 'general', validation: rule => rule.required().min(40).max(800) }),
    defineField({ name: 'image', title: 'Fotografía', type: 'image', group: 'general', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'Descripción de la imagen para accesibilidad', type: 'string', validation: rule => rule.required().max(200) })], validation: rule => rule.required() }),
    defineField({ name: 'duration', title: 'Duración', type: 'string', group: 'general', description: 'Ejemplo: 8 horas.', validation: rule => rule.required().max(80) }),
    defineField({ name: 'modality', title: 'Modalidad', type: 'string', group: 'general', options: { list: ['Presencial', 'En línea', 'Mixta', 'Por confirmar'] }, validation: rule => rule.required() }),
    defineField({ name: 'audience', title: '¿A quién va dirigido?', type: 'text', rows: 3, group: 'program', validation: rule => rule.required() }),
    ...(['objectives', 'syllabus', 'requirements'] as const).map((name, index) => defineField({ name, title: ['Objetivos de aprendizaje', 'Temario (un tema por elemento)', 'Requisitos'][index], type: 'array', group: 'program', of: [defineArrayMember({ type: 'string', validation: rule => rule.required() })], validation: rule => rule.required().min(1) })),
    defineField({ name: 'certificate', title: 'Constancia y condiciones de evaluación', type: 'text', rows: 4, group: 'program', description: 'Incluye únicamente información y acreditaciones confirmadas por la empresa.', validation: rule => rule.required() }),
    defineField({ name: 'active', title: 'Mostrar en el catálogo', type: 'boolean', group: 'publication', validation: rule => rule.required(), description: 'Desactiva y publica para retirar el curso del sitio en el siguiente despliegue.' }),
    defineField({ name: 'featured', title: 'Destacar en el inicio', type: 'boolean', group: 'publication', validation: rule => rule.required() }),
    defineField({ name: 'isDemo', title: 'Es contenido de ejemplo', type: 'boolean', group: 'publication', validation: rule => rule.required(), description: 'Déjalo activado hasta confirmar información e imagen. Los cursos de ejemplo no entran en el sitemap y tienen noindex.' }),
    defineField({ name: 'seoTitle', title: 'Título para Google (opcional)', type: 'string', group: 'publication', description: 'Si queda vacío, se usa el nombre del curso.', validation: rule => rule.max(80) }),
    defineField({ name: 'seoDescription', title: 'Descripción para Google (opcional)', type: 'text', rows: 3, group: 'publication', description: 'Si queda vacía, se usa la descripción del curso.', validation: rule => rule.max(200) }),
  ],
  preview: { select: { title: 'title', category: 'category.title', active: 'active', media: 'image' }, prepare: ({ title, category, active, media }) => ({ title, subtitle: `${active ? 'Visible' : 'Retirado'} · ${category || 'Sin categoría'}`, media }) },
});

export const schemaTypes = [course, category];
