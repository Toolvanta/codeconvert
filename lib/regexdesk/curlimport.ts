// Import requests from other formats (raw HTTP text, HAR entries) into the same CurlRequest model.

import { parseCurl, type CurlRequest, type ParseResult } from "./curl.ts";

const empty = (): CurlRequest => ({
  method: "GET",
  url: "",
  headers: [],
  body: null,
  user: null,
  insecure: false,
  followRedirects: false,
  compressed: false,
  head: false,
  warnings: [],
  notes: [],
});

const SKIP_HEADERS = /^(content-length|host|connection|accept-encoding)$/i;

/** Parses a raw HTTP request: "METHOD /path HTTP/1.1", headers, a blank line and the body. */
export function parseRawHttp(text: string): ParseResult {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const first = /^([A-Z]+)\s+(\S+)(?:\s+HTTP\/[\d.]+)?\s*$/.exec(lines[0]?.trim() ?? "");
  if (!first) return { ok: false, error: 'The first line should look like "GET /path HTTP/1.1".' };
  const req = empty();
  req.method = first[1];
  let i = 1;
  let host = "";
  for (; i < lines.length && lines[i].trim() !== ""; i++) {
    const colon = lines[i].indexOf(":");
    if (colon <= 0) {
      req.warnings.push(`Ignored header line "${lines[i]}".`);
      continue;
    }
    const name = lines[i].slice(0, colon).trim();
    const value = lines[i].slice(colon + 1).trim();
    if (/^host$/i.test(name)) host = value;
    if (!SKIP_HEADERS.test(name)) req.headers.push({ name, value });
  }
  const bodyText = lines.slice(i + 1).join("\n");
  if (bodyText !== "") req.body = { kind: "raw", data: bodyText };
  const target = first[2];
  if (/^https?:\/\//i.test(target)) req.url = target;
  else if (host) req.url = `https://${host}${target.startsWith("/") ? "" : "/"}${target}`;
  else return { ok: false, error: "The request has no Host header, so the full URL cannot be built. Add a Host line or use an absolute URL." };
  if (host) req.notes.push("The scheme was assumed to be https because raw HTTP text does not include it.");
  return { ok: true, request: req };
}

type HarEntry = {
  request?: {
    method?: string;
    url?: string;
    headers?: { name: string; value: string }[];
    postData?: { mimeType?: string; text?: string; params?: { name: string; value?: string; fileName?: string }[] };
  };
};

/** Lists the entries of a HAR file as "METHOD URL" labels. */
export function harEntries(text: string): { label: string }[] | null {
  try {
    const har = JSON.parse(text) as { log?: { entries?: HarEntry[] } };
    const entries = har.log?.entries;
    if (!Array.isArray(entries)) return null;
    return entries.map((e) => ({ label: `${e.request?.method ?? "GET"} ${e.request?.url ?? ""}` }));
  } catch {
    return null;
  }
}

/** Converts one HAR entry to a request. */
export function parseHar(text: string, index = 0): ParseResult {
  let har: { log?: { entries?: HarEntry[] } };
  try {
    har = JSON.parse(text);
  } catch {
    return { ok: false, error: "That is not valid JSON." };
  }
  const entry = har.log?.entries?.[index]?.request;
  if (!entry || !entry.url) return { ok: false, error: "No request found in the HAR file." };
  const req = empty();
  req.method = (entry.method ?? "GET").toUpperCase();
  req.url = entry.url;
  for (const h of entry.headers ?? []) {
    if (h.name.startsWith(":") || SKIP_HEADERS.test(h.name)) continue;
    req.headers.push({ name: h.name, value: h.value });
  }
  const pd = entry.postData;
  if (pd) {
    if (pd.params?.length && /multipart/i.test(pd.mimeType ?? "")) {
      req.body = { kind: "form", fields: pd.params.map((p) => (p.fileName ? { name: p.name, value: p.fileName, file: true } : { name: p.name, value: p.value ?? "" })) };
      req.headers = req.headers.filter((h) => h.name.toLowerCase() !== "content-type");
    } else if (pd.text !== undefined) req.body = { kind: "raw", data: pd.text };
    else if (pd.params?.length) req.body = { kind: "raw", data: pd.params.map((p) => `${encodeURIComponent(p.name)}=${encodeURIComponent(p.value ?? "")}`).join("&") };
  }
  return { ok: true, request: req };
}

export type Detected = { kind: "curl" | "har" | "http"; result: ParseResult };

/** Detects whether the pasted text is a cURL command, a HAR file or raw HTTP, and parses it. */
export function parseAny(text: string, harIndex = 0): Detected {
  const t = text.trim();
  if (t.startsWith("{")) return { kind: "har", result: parseHar(t, harIndex) };
  if (/^[A-Z]+\s+\S+(\s+HTTP\/[\d.]+)?\s*(\r?\n|$)/.test(t) && !/^curl/i.test(t)) return { kind: "http", result: parseRawHttp(t) };
  return { kind: "curl", result: parseCurl(t) };
}
