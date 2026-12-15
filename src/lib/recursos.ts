import { getCollection, type CollectionEntry } from 'astro:content';
import { categories, todasLasSecciones } from '../site.config.mjs';

export type Recurso = CollectionEntry<'recursos'>;

export async function getRecursos(): Promise<Recurso[]> {
  // Los recursos de una sección todavía oculta se escriben de antemano pero no se publican.
  const activas = new Set(categories.map((c) => c.id));
  const all = await getCollection('recursos', ({ data }) => !data.draft && activas.has(data.category));
  return all.sort((a, b) => fechaDe(b).getTime() - fechaDe(a).getTime());
}

// Las fichas sueltas de una serie en plantilla (las 27 letras del abecedario) no se indexan:
// la página índice de la serie es la que se posiciona. Siguen publicadas y enlazadas.
export function esIndexable(r: Recurso): boolean {
  return !r.data.letra;
}

export function fechaDe(r: Recurso): Date {
  return r.data.updated ?? r.data.published;
}

export function urlDe(r: Recurso): string {
  return `/${r.data.category}/${r.id}/`;
}

export function urlEdad(edad: string): string {
  return `/edad/${edad}-anos/`;
}

export function categoriaDe(id: string) {
  return todasLasSecciones.find((c) => c.id === id)!;
}

export function edadesTexto(edades: string[]): string {
  if (edades.length === 0) return 'De 3 a 5 años';
  if (edades.length === 1) return `${edades[0]} años`;
  return `${edades.slice(0, -1).join(', ')} y ${edades.at(-1)} años`;
}

const fmt = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export function formatoFecha(d: Date): string {
  return fmt.format(d);
}
