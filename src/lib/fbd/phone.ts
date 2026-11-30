/**
 * Tidies a mobile number for storing and dialling, or returns null if it can't be one.
 * Accepts local Australian numbers (0412 345 678) and international ones (+44 7700 900123).
 */
export function normalisePhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return (trimmed.startsWith("+") ? "+" : "") + digits;
}

/** Readable form of a stored number: 0412 345 678, +61 412 345 678; anything else as stored. */
export function formatPhone(phone: string): string {
  const n = normalisePhone(phone) ?? phone.trim();
  let m = /^(04\d{2})(\d{3})(\d{3})$/.exec(n);
  if (m) return `${m[1]} ${m[2]} ${m[3]}`;
  m = /^\+61(4\d{2})(\d{3})(\d{3})$/.exec(n);
  if (m) return `+61 ${m[1]} ${m[2]} ${m[3]}`;
  return n;
}
