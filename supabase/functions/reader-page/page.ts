// No client-supplied path, bucket, redirect, signed link or full-book response.
type Source = {
  manifest: (childId: string, bookId: string, deviceKey: string) => Promise<unknown>;
  image: (path: string) => Promise<Blob | null>;
};
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const mime = new Map([["jpg", "image/jpeg"], ["jpeg", "image/jpeg"], ["webp", "image/webp"], ["png", "image/png"]]);

export async function readPage(input: unknown, source: Source): Promise<Blob | null> {
  if (!input || typeof input !== "object") return null;
  const { childId, bookId, revision, page, deviceKey } = input as Record<string, unknown>;
  if (typeof deviceKey !== "string" || !uuid.test(deviceKey) || typeof childId !== "string" || !uuid.test(childId) || typeof bookId !== "string" || !uuid.test(bookId)
    || typeof revision !== "string" || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(revision)
    || typeof page !== "number" || !Number.isInteger(page) || page < 1 || page > 300) return null;
  const book = await source.manifest(childId, bookId, deviceKey) as Record<string, unknown> | null;
  if (book?.reader_registered !== true || book.availability !== "ready" ||
    book.revision !== revision || !Array.isArray(book.pages)) return null;
  const path = book.pages[page - 1]?.path;
  const prefix = bookId + "/" + revision + "/";
  if (typeof path !== "string" || !path.startsWith(prefix) ||
    !/^[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/.test(path.slice(prefix.length))) return null;
  const blob = await source.image(path);
  if (!blob || blob.size < 1 || blob.size > 20 * 1024 * 1024 ||
    mime.get(path.slice(path.lastIndexOf(".") + 1)) !== blob.type) return null;
  return blob;
}

export function pageHeaders(origin: string | null): Headers {
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
    "Access-Control-Expose-Headers": "X-Reader-Type"
  });
  if (origin && (["https://dustincourageous.com", "https://www.dustincourageous.com",
    "https://dustincourageous.netlify.app", "http://localhost:5173"].includes(origin) ||
    /^https:\/\/deploy-preview-[0-9]+--dustincourageous\.netlify\.app$/.test(origin))) {
    headers.set("Access-Control-Allow-Origin", origin);
  }
  return headers;
}
