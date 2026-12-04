import type { APIRoute } from 'astro';
import { categories } from '../site.config.mjs';
import { getRecursos, urlDe, categoriaDe } from '../lib/recursos';

// Índice de búsqueda: se genera al compilar y el navegador lo filtra sin servidor.
// `x` es texto del cuerpo solo para encontrar coincidencias (no se muestra).
const limpiar = (md: string) =>
  md
    .replace(/<[^>]+>/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`|\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 900);

export const GET: APIRoute = async () => {
  const recursos = await getRecursos();
  const items = [
    ...recursos.map((r) => ({
      t: r.data.title,
      d: r.data.description,
      c: r.data.category,
      cn: categoriaDe(r.data.category).name,
      e: r.data.edades,
      m: r.data.duration ?? '',
      u: urlDe(r),
      x: limpiar(r.body ?? ''),
    })),
    ...categories.map((c) => ({
      t: c.name,
      d: c.short,
      c: c.id,
      cn: 'Sección',
      e: [] as string[],
      m: '',
      u: `/${c.id}/`,
      x: '',
    })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
