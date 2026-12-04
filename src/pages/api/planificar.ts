import type { APIRoute } from 'astro';
import { candidatos, SISTEMA, mensajeUsuario, validar, DURACIONES } from '../../lib/asistente';

export const prerender = false;

const env = (k: string) => process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k];
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

// Límites para cuidar el gasto. Son por instancia del servidor: el tope real es el límite de gasto
// del espacio de trabajo en la consola de Anthropic (ver CLAUDE.md).
const POR_HORA = 6;
const POR_DIA = 400;
const visitas = new Map<string, number[]>();
let delDia = { dia: '', n: 0 };

function permitido(ip: string) {
  const ahora = Date.now();
  const dia = new Date(ahora).toISOString().slice(0, 10);
  if (delDia.dia !== dia) delDia = { dia, n: 0 };
  if (delDia.n >= POR_DIA) return false;
  const recientes = (visitas.get(ip) ?? []).filter((t) => ahora - t < 3_600_000);
  if (recientes.length >= POR_HORA) return false;
  recientes.push(ahora);
  visitas.set(ip, recientes);
  if (visitas.size > 5000) visitas.clear();
  delDia.n++;
  return true;
}

const ORIGENES = /^https:\/\/(www\.)?salainicial\.com$|^https:\/\/sala-inicial[a-z0-9-]*\.vercel\.app$|^http:\/\/localhost(:\d+)?$/;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const origen = request.headers.get('origin') ?? '';
  if (!ORIGENES.test(origen)) return json({ error: 'origen' }, 403);

  const clave = env('ANTHROPIC_API_KEY');
  if (!clave || env('ASISTENTE_ACTIVO') === 'no') return json({ error: 'no-disponible' }, 503);

  let cuerpo: any;
  try {
    cuerpo = await request.json();
  } catch {
    return json({ error: 'datos' }, 400);
  }
  if (cuerpo?.web) return json({ error: 'datos' }, 400); // campo trampa para bots
  const edad = String(cuerpo?.edad ?? '');
  const duracion = Number(cuerpo?.duracion);
  const tema = String(cuerpo?.tema ?? '').replace(/[<>\n\r]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100);
  if (!['3', '4', '5'].includes(edad) || !(DURACIONES as readonly number[]).includes(duracion) || tema.length < 3) {
    return json({ error: 'datos' }, 400);
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || clientAddress || 'desconocida';
  if (!permitido(ip)) return json({ error: 'limite' }, 429);

  const lista = await candidatos(edad, tema);
  // Sin recursos del sitio sobre el tema no se llama al modelo: no se inventa nada y no se gasta.
  if (lista.length === 0) return json({ error: 'sin-recursos' }, 404);

  try {
    const r = await fetch(env('ANTHROPIC_API_URL') ?? 'https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': clave, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: env('ASISTENTE_MODELO') ?? 'claude-haiku-5-5',
        max_tokens: 1400,
        temperature: 0.4,
        system: SISTEMA,
        messages: [{ role: 'user', content: mensajeUsuario(edad, tema, duracion, lista) }],
      }),
      signal: AbortSignal.timeout(25_000),
    });
    if (!r.ok) return json({ error: 'servicio' }, 502);
    const datos: any = await r.json();
    const texto: string = (datos?.content ?? []).map((b: any) => (b?.type === 'text' ? b.text : '')).join('');
    const propuesta = validar(texto, lista);
    if (!propuesta) return json({ error: 'formato' }, 502);
    return json({ propuesta });
  } catch {
    return json({ error: 'servicio' }, 502);
  }
};
