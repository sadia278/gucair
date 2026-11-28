export type Field = { name: string; label: string; type?: "text" | "textarea" | "date" | "url" | "email"; optional?: boolean };
export type Section = { label: string; title: string; editable: boolean; sort: Record<string, 1 | -1>; fields: Field[] };

const f = (name: string, label: string, type: Field["type"] = "text"): Field => ({ name, label, type });

// One entry per database collection shown in the admin panel.
export const sections: Record<string, Section> = {
  messages: { label: "Messages", title: "name", editable: false, sort: { createdAt: -1 },
    fields: [f("name", "Name"), f("email", "Email", "email"), { name: "organization", label: "Organization", optional: true }, f("topic", "Topic"), f("message", "Message", "textarea"), f("createdAt", "Received", "date")] },
  subscribers: { label: "Subscribers", title: "email", editable: false, sort: { createdAt: -1 },
    fields: [f("email", "Email", "email"), f("createdAt", "Subscribed", "date")] },
  universities: { label: "Universities", title: "name", editable: true, sort: { name: 1 },
    fields: [f("name", "University name"), f("city", "City"), f("country", "Country"), f("unit", "AI unit or department"), f("about", "Short description", "textarea"), f("url", "Official website", "url")] },
  resources: { label: "Research", title: "title", editable: true, sort: { title: 1 },
    fields: [f("title", "Title"), f("publisher", "Publisher"), f("category", "Category"), f("url", "Link", "url")] },
  events: { label: "Events", title: "title", editable: true, sort: { startDate: 1 },
    fields: [f("title", "Title"), f("startDate", "Start date", "date"), f("endDate", "End date", "date"), f("when", "Date as shown on the site"), f("place", "Place"), f("url", "Official website", "url")] },
  news: { label: "News", title: "title", editable: true, sort: { date: -1 },
    fields: [f("title", "Headline"), f("date", "Date", "date"), f("source", "Source"), f("summary", "Summary", "textarea"), f("url", "Source link", "url")] },
};

export const findSection = (name: string) => (Object.hasOwn(sections, name) ? sections[name] : null);

export function checkRecord(section: Section, input: Record<string, unknown>) {
  const data: Record<string, string> = {};
  for (const field of section.fields) {
    const raw = input[field.name];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value && !field.optional) return { error: `${field.label} is required.` };
    if (value.length > (field.type === "textarea" ? 2000 : 300)) return { error: `${field.label} is too long.` };
    if (field.type === "url" && !/^https?:\/\/\S+$/i.test(value)) return { error: `${field.label} must start with http:// or https://` };
    if (field.type === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(value)) return { error: `${field.label} must be a valid date.` };
    data[field.name] = value;
  }
  if (data.startDate && data.endDate && data.endDate < data.startDate) return { error: "End date cannot be before start date." };
  return { data };
}
