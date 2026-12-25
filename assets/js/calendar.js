// Export .ics : étapes et filtrage d'un bocal, importables dans tout agenda.
import { addDays, downloadFile } from "./utils.js";

const compact = (iso) => iso.replaceAll("-", "");
const text = (s) => s.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");
// La norme limite les lignes à 75 octets : on coupe large pour les accents.
const fold = (line) => line.match(/.{1,36}/gu).join("\r\n ");

export function downloadCalendar(jar) {
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const events = [
    ...jar.steps.filter((s) => !s.done).map((s) => ({ id: s.id, day: s.day, title: s.label })),
    { id: "filtrage", day: jar.days, title: "Filtrer le bocal" }
  ];

  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Atelier du Rhum Arrange//FR", "CALSCALE:GREGORIAN",
    ...events.flatMap((e) => [
      "BEGIN:VEVENT",
      `UID:${jar.id}-${e.id}@rhum-arrange`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(addDays(jar.startDate, e.day))}`,
      `DTEND;VALUE=DATE:${compact(addDays(jar.startDate, e.day + 1))}`,
      `SUMMARY:${text(`${e.title} (${jar.name})`)}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${text(e.title)}`, "TRIGGER:PT9H", "END:VALARM",
      "END:VEVENT"
    ]),
    "END:VCALENDAR"
  ];

  const slug = jar.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  downloadFile(`rhum-${slug}.ics`, lines.map(fold).join("\r\n") + "\r\n", "text/calendar");
}
