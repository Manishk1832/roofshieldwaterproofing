export async function readAdminResponse(response: Response): Promise<Record<string, any>> {
  const text = await response.text();
  if (!text.trim()) {
    return response.ok ? {} : { message: `Admin request failed (${response.status} ${response.statusText || "error"}).` };
  }
  try {
    const parsed: unknown = JSON.parse(text);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed as Record<string, any>;
    return { data: parsed };
  } catch {
    const detail = text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 220);
    throw new Error(`Admin request returned a non-JSON response (${response.status}). ${detail || "Check the server log for the underlying error."}`);
  }
}
