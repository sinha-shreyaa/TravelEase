export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
export function validateBooking(f) {
  const e = {};
  if (!f.destinationId) e.destinationId = 'Choose a destination';
  if (!/^[\p{L}][\p{L}\p{M} .'-]{1,59}$/u.test(f.name.trim())) e.name = 'Enter your full name (at least 2 letters)';
  if (!isEmail(f.email)) e.email = 'Enter a valid email address';
  if (!/^\+?\d{10,15}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter 10 to 15 digits';
  if (!f.date || f.date <= today()) e.date = 'Pick a date after today';
  const n = Number(f.travellers);
  if (!Number.isInteger(n) || n < 1 || n > 10) e.travellers = 'Enter a whole number from 1 to 10';
  return e;
}
