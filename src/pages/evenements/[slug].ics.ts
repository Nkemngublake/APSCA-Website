import type { APIRoute } from 'astro';
import { events } from '../../lib/content';

export async function getStaticPaths() {
  const { upcoming, past } = await events();
  return [...upcoming, ...past].map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (s: string) => s.replace(/[\\,;]/g, (m) => '\\' + m).replace(/\n/g, '\\n');

export const GET: APIRoute = ({ props, site }) => {
  const { entry } = props as any;
  const d = entry.data;
  const end = d.end ?? new Date(d.start.getTime() + 60 * 60 * 1000);
  const url = new URL(`/evenements/${entry.id}`, site).toString();
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//APSCA//Evenements//FR', 'BEGIN:VEVENT',
    `UID:${entry.id}@apsca-cmr.org`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(d.start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(d.title)}`, `DESCRIPTION:${esc(d.summary + '\n' + (d.registration ?? url))}`,
    `LOCATION:${esc(d.place ?? d.registration ?? 'En ligne')}`, `URL:${url}`, 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  return new Response(ics, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
