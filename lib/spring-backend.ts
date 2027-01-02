/**
 * Optional Spring Boot backend (D:\roofshield\backend).
 * Set SPRING_BOOT_API_URL=http://localhost:8080 in .env.local to route
 * migrated modules (warranty, enquiries) through Spring Boot.
 * Without it, Next.js API routes keep working exactly as before.
 */
export const SPRING_BOOT_API_URL = process.env.SPRING_BOOT_API_URL?.replace(/\/$/, "") || null;

export async function springFetch(path: string, init: RequestInit = {}): Promise<Response | null> {
  if (!SPRING_BOOT_API_URL) return null;
  try {
    return await fetch(`${SPRING_BOOT_API_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(process.env.SPRING_BOOT_ADMIN_KEY
          ? { "X-Admin-Key": process.env.SPRING_BOOT_ADMIN_KEY }
          : {}),
        ...(init.headers ?? {}),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    return null; // Spring Boot not running: caller falls back to Next.js logic.
  }
}
