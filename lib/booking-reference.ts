/**
 * Generates a unique booking reference like EA-2026-XXXX
 */
export function generateBookingReference(): string {
  const year = new Date().getFullYear();
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `EA-${year}-${code}`;
}
