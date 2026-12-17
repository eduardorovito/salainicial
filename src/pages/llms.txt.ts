import type { APIRoute } from 'astro';
import { categories, edades, site } from '../site.config.mjs';
import { getRecursos, esIndexable, urlDe, urlEdad } from '../lib/recursos';

// /llms.txt: resumen del sitio para asistentes de IA y buscadores. Se genera al compilar desde el contenido.
export const GET: APIRoute = async () => {
  const recursos = (await getRecursos()).filter(esIndexable);
  const abs = (ruta: string) => new URL(ruta, site.url).href;

  const lineas: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.description} Es un sitio para docentes (adultos) que trabajan con niños de 3 a 5 años. Todo el contenido es original y gratuito.`,
    '',
    '## Secciones',
    ...categories.map((c) => `- [${c.name}](${abs(`/${c.id}/`)}): ${c.short}`),
    '',
    '## Por edad',
    ...edades.map((e) => `- [Recursos para docentes con niños de ${e} años](${abs(urlEdad(e))})`),
    '',
    '## Información del sitio',
    `- [Quiénes somos](${abs('/quienes-somos/')})`,
    `- [Contacto](${abs('/contacto/')})`,
    `- [Mapa del sitio](${abs('/sitemap.xml')})`,
  ];

  for (const cat of categories) {
    const items = recursos.filter((r) => r.data.category === cat.id);
    if (items.length === 0) continue;
    lineas.push('', `## ${cat.name}`);
    for (const r of items) lineas.push(`- [${r.data.title}](${abs(urlDe(r))}): ${r.data.description}`);
  }

  return new Response(lineas.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
