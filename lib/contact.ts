export const topics = ["Join the consortium", "Programs", "Research collaboration", "Events", "General question"];

export type ContactInput = { name: string; email: string; organization: string; topic: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const clean = (value: unknown) => (typeof value === "string" ? value.trim() : "");

// Used by both the form and the API, so the rules always match.
export function checkContact(input: Partial<Record<keyof ContactInput, unknown>>) {
  const data: ContactInput = {
    name: clean(input.name),
    email: clean(input.email).toLowerCase(),
    organization: clean(input.organization),
    topic: clean(input.topic),
    message: clean(input.message),
  };
  const errors: ContactErrors = {};
  if (data.name.length < 2 || data.name.length > 80) errors.name = "Enter your name (2 to 80 characters).";
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email address.";
  if (data.organization.length > 120) errors.organization = "Keep this under 120 characters.";
  if (!topics.includes(data.topic)) errors.topic = "Choose a topic.";
  if (data.message.length < 10 || data.message.length > 2000) errors.message = "Write a message of 10 to 2000 characters.";
  return { data, errors, valid: Object.keys(errors).length === 0 };
}
