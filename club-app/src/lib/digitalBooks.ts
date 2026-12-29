import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json } from "../types/database";

export type DigitalPage = { path: string; alt: string };
export type ReadyDigitalBook = { availability: "ready"; revision: string; pages: DigitalPage[]; page_number: number };
export type DigitalBook = ReadyDigitalBook | { availability: "locked" | "unavailable" | "device_required" };

export function parseDigitalBook(value: unknown, bookId: string): DigitalBook {
  if (!value || typeof value !== "object") throw new Error("The digital book could not be checked.");
  const data = value as Record<string, unknown>;
  if (data.availability === "locked" || data.availability === "unavailable" || data.availability === "device_required") return { availability: data.availability };
  if (data.availability !== "ready" || typeof data.revision !== "string" || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(data.revision)
    || !Array.isArray(data.pages) || !data.pages.length || data.pages.length > 300
    || !Number.isInteger(data.page_number) || (data.page_number as number) < 1 || (data.page_number as number) > data.pages.length) {
    throw new Error("The digital book is not ready to open.");
  }
  const prefix = `${bookId}/${data.revision}/`;
  const seen = new Set<string>();
  const pages = data.pages.map((page: unknown) => {
    if (!page || typeof page !== "object") throw new Error("Invalid book page.");
    const item = page as Record<string, unknown>;
    if (typeof item.path !== "string" || !item.path.startsWith(prefix)
      || !/^[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/.test(item.path.slice(prefix.length))
      || seen.has(item.path) || typeof item.alt !== "string" || !item.alt.trim() || item.alt.trim().length > 10000) {
      throw new Error("Invalid book page.");
    }
    seen.add(item.path);
    return { path: item.path, alt: item.alt };
  });
  return { availability: "ready", revision: data.revision, pages, page_number: data.page_number as number };
}

export type ReaderDevice = { id: string; slot: number; registeredAt: string; current: boolean };
type Action = "list" | "register" | "remove" | "bind";
type ReaderArgs = { p_child_profile_id: string; p_device_key: string; p_action: Action;
  p_guardian_session_token?: string; p_remove_id?: string };
// Keep proposed RPC types local until the reviewed schema is applied and types regenerated.
type ReaderDatabase = Database & { public: { Functions: { reader_devices: { Args: ReaderArgs; Returns: Json } } } };
const deviceKey = "dc_reader_device_v1";
const deviceId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function browserKey() {
  const key = localStorage.getItem(deviceKey);
  return key && deviceId.test(key) ? key : null;
}

async function devices(client: SupabaseClient<Database>, args: ReaderArgs) {
  const { data, error } = await (client as unknown as SupabaseClient<ReaderDatabase>).rpc("reader_devices", args);
  if (error || !data || typeof data !== "object" || Array.isArray(data)) throw new Error("Check reader devices again.");
  return data;
}

export async function manageReaderDevices(client: SupabaseClient<Database>, childId: string,
  action: Exclude<Action, "bind">, removeId?: string): Promise<ReaderDevice[]> {
  const token = sessionStorage.getItem("dc_guardian_session_token");
  if (!token || (action === "remove" && (!removeId || !deviceId.test(removeId)))) throw new Error("Unlock Family Hub again.");
  let key = browserKey();
  if (!key) {
    key = crypto.randomUUID();
    localStorage.setItem(deviceKey, key);
  }
  const result = await devices(client, { p_child_profile_id: childId, p_device_key: key,
    p_action: action, p_guardian_session_token: token, p_remove_id: removeId });
  const list = result.devices;
  if (!Array.isArray(list) || list.length > 3) throw new Error("Invalid reader device list.");
  const slots = new Set<number>();
  const ids = new Set<string>();
  return list.map(item => {
    if (!item || typeof item !== "object" || Array.isArray(item) ||
      typeof item.id !== "string" || !deviceId.test(item.id) || ids.has(item.id) ||
      typeof item.slot !== "number" || ![1,2,3].includes(item.slot) || slots.has(item.slot) ||
      typeof item.current !== "boolean" || typeof item.registeredAt !== "string" ||
      !Number.isFinite(Date.parse(item.registeredAt))) throw new Error("Invalid reader device.");
    ids.add(item.id);
    slots.add(item.slot);
    return { id: item.id, slot: item.slot, registeredAt: item.registeredAt, current: item.current };
  });
}

export async function getDigitalBook(client: SupabaseClient<Database>, childId: string, bookId: string) {
  const key = browserKey();
  async function check() {
    const { data, error } = await client.rpc("get_digital_book", { p_child_profile_id: childId, p_book_id: bookId, ...(key ? { p_device_key: key } : {}) });
    if (error) throw error;
    const book = parseDigitalBook(data, bookId);
    if (book.availability === "ready" && (data as Record<string, unknown>).reader_registered !== true) {
      throw new Error("Reader registration is unavailable.");
    }
    return book;
  }
  const book = await check();
  if (book.availability !== "device_required") return book;
  if (!key) return book;
  const result = await devices(client, { p_child_profile_id: childId, p_device_key: key, p_action: "bind" });
  return result.bound === true ? check() : book;
}

export async function downloadDigitalPage(client: SupabaseClient<Database>, childId: string, bookId: string, book: ReadyDigitalBook, pageNumber: number) {
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > book.pages.length) throw new Error("Choose a valid book page.");
  const current = await getDigitalBook(client, childId, bookId);
  if (current.availability !== "ready" || current.revision !== book.revision
    || current.pages[pageNumber - 1]?.path !== book.pages[pageNumber - 1].path) throw new Error("Reopen the book to check its availability.");
  const { data, error, response } = await client.functions.invoke<Blob>("reader-page", {
    body: { childId, bookId, revision: current.revision, page: pageNumber, deviceKey: browserKey() }
  });
  if (error) throw error;
  const type = response?.headers.get("X-Reader-Type");
  if (!(data instanceof Blob) || data.type !== "application/octet-stream" || !data.size ||
    data.size > 20971520 || !type || !["image/png", "image/jpeg", "image/webp"].includes(type)) {
    throw new Error("This book page could not be opened.");
  }
  return data.slice(0, data.size, type);
}

export async function saveDigitalBookPosition(client: SupabaseClient<Database>, childId: string, bookId: string, revision: string, pageNumber: number) {
  const args = {
    p_child_profile_id: childId, p_book_id: bookId, p_revision: revision,
    p_page_number: pageNumber, p_device_key: browserKey()
  };
  const { data, error } = await client.rpc("save_digital_book_position", args);
  if (error) throw error;
  if (data !== pageNumber) throw new Error("Your reading place could not be confirmed.");
}
