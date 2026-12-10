// cURL command parser: shell-style tokenizer (POSIX, ANSI-C $'...' and Windows cmd carets) plus an option parser
// that produces a structured request. Pure functions, no DOM access.

export type Header = { name: string; value: string; implicit?: boolean };
export type FormField = { name: string; value: string; file?: boolean; type?: string; filename?: string };
export type Body =
  | { kind: "raw"; data: string; fromFile?: boolean }
  | { kind: "form"; fields: FormField[] };

export type CurlRequest = {
  method: string;
  url: string;
  headers: Header[];
  body: Body | null;
  user: { name: string; password: string } | null;
  insecure: boolean;
  followRedirects: boolean;
  compressed: boolean;
  head: boolean;
  warnings: string[];
  notes: string[];
};

export type ParseResult = { ok: true; request: CurlRequest } | { ok: false; error: string };

// ---------- Tokenizer ----------

/** Turns a Windows cmd "Copy as cURL" command (carets) into POSIX-style text. */
export function unCmd(text: string): string {
  if (!/\^(\r?\n|")/.test(text)) return text;
  return text.replace(/\^(\r?\n)/g, " ").replace(/\^(.)/gs, "$1");
}

const ANSI_SIMPLE: Record<string, string> = { n: "\n", t: "\t", r: "\r", a: "\x07", b: "\b", e: "\x1b", f: "\f", v: "\v", "\\": "\\", "'": "'", '"': '"', "?": "?" };

/** Splits a command line into words using shell quoting rules. Throws on an unterminated quote. */
export function tokenize(input: string): string[] {
  const text = input.replace(/\\\r?\n/g, " ");
  const out: string[] = [];
  let cur = "";
  let has = false;
  let i = 0;
  const push = () => {
    if (has) out.push(cur);
    cur = "";
    has = false;
  };
  while (i < text.length) {
    const c = text[i];
    if (/\s/.test(c)) {
      push();
      i++;
    } else if (c === "'") {
      const end = text.indexOf("'", i + 1);
      if (end < 0) throw new Error("Unterminated single quote.");
      cur += text.slice(i + 1, end);
      has = true;
      i = end + 1;
    } else if (c === "$" && text[i + 1] === "'") {
      i += 2;
      has = true;
      for (;;) {
        if (i >= text.length) throw new Error("Unterminated $'...' string.");
        const d = text[i];
        if (d === "'") {
          i++;
          break;
        }
        if (d !== "\\") {
          cur += d;
          i++;
          continue;
        }
        const e = text[i + 1];
        let m: RegExpExecArray | null;
        const rest = text.slice(i + 1);
        if (e === "x" && (m = /^x([0-9a-fA-F]{1,2})/.exec(rest))) (cur += String.fromCharCode(parseInt(m[1], 16))), (i += 1 + m[0].length);
        else if (e === "u" && (m = /^u([0-9a-fA-F]{1,4})/.exec(rest))) (cur += String.fromCharCode(parseInt(m[1], 16))), (i += 1 + m[0].length);
        else if (e === "U" && (m = /^U([0-9a-fA-F]{1,8})/.exec(rest))) (cur += String.fromCodePoint(parseInt(m[1], 16))), (i += 1 + m[0].length);
        else if ((m = /^([0-7]{1,3})/.exec(rest))) (cur += String.fromCharCode(parseInt(m[1], 8))), (i += 1 + m[0].length);
        else if (e !== undefined && e in ANSI_SIMPLE) (cur += ANSI_SIMPLE[e]), (i += 2);
        else (cur += "\\" + (e ?? "")), (i += 2);
      }
    } else if (c === '"') {
      i++;
      has = true;
      for (;;) {
        if (i >= text.length) throw new Error("Unterminated double quote.");
        const d = text[i];
        if (d === '"') {
          i++;
          break;
        }
        if (d === "\\" && i + 1 < text.length && /["\\$`\n]/.test(text[i + 1])) {
          cur += text[i + 1] === "\n" ? "" : text[i + 1];
          i += 2;
        } else {
          cur += d;
          i++;
        }
      }
    } else if (c === "\\" && i + 1 < text.length) {
      cur += text[i + 1];
      has = true;
      i += 2;
    } else {
      cur += c;
      has = true;
      i++;
    }
  }
  push();
  return out;
}

// ---------- Option table ----------

/** Options that take a value, mapped to a canonical name. */
const WITH_ARG: Record<string, string> = {
  "-X": "request", "--request": "request",
  "-H": "header", "--header": "header",
  "-d": "data", "--data": "data", "--data-ascii": "data",
  "--data-raw": "data-raw",
  "--data-binary": "data-binary",
  "--data-urlencode": "data-urlencode",
  "--json": "json",
  "-F": "form", "--form": "form", "--form-string": "form-string",
  "-u": "user", "--user": "user",
  "-b": "cookie", "--cookie": "cookie",
  "-A": "user-agent", "--user-agent": "user-agent",
  "-e": "referer", "--referer": "referer",
  "-o": "output", "--output": "output",
  "-T": "upload-file", "--upload-file": "upload-file",
  "--url": "url",
  "--oauth2-bearer": "bearer",
  "-m": "ignored-arg", "--max-time": "ignored-arg", "--connect-timeout": "ignored-arg", "--retry": "ignored-arg",
  "-x": "ignored-arg", "--proxy": "ignored-arg", "-w": "ignored-arg", "--write-out": "ignored-arg",
  "-c": "ignored-arg", "--cookie-jar": "ignored-arg", "--cacert": "ignored-arg", "--cert": "ignored-arg", "--key": "ignored-arg",
  "--resolve": "ignored-arg", "--limit-rate": "ignored-arg", "-K": "ignored-arg", "--config": "ignored-arg", "-r": "ignored-arg", "--range": "ignored-arg",
  "--max-redirs": "ignored-arg", "--interface": "ignored-arg", "--retry-delay": "ignored-arg", "--keepalive-time": "ignored-arg",
};

const FLAGS: Record<string, string> = {
  "-L": "location", "--location": "location",
  "-k": "insecure", "--insecure": "insecure",
  "--compressed": "compressed",
  "-G": "get", "--get": "get",
  "-I": "head", "--head": "head",
  "-s": "quiet", "--silent": "quiet", "-S": "quiet", "--show-error": "quiet", "-v": "quiet", "--verbose": "quiet", "-i": "quiet", "--include": "quiet",
  "-f": "quiet", "--fail": "quiet", "-N": "quiet", "--no-buffer": "quiet", "-g": "quiet", "--globoff": "quiet", "-#": "quiet", "--progress-bar": "quiet",
  "-O": "quiet", "--remote-name": "quiet", "-J": "quiet", "--remote-header-name": "quiet", "-Z": "quiet", "--parallel": "quiet", "--fail-with-body": "quiet",
  "--http1.1": "quiet", "--http2": "quiet", "--http3": "quiet", "-0": "quiet", "--http1.0": "quiet", "-4": "quiet", "-6": "quiet", "--ipv4": "quiet", "--ipv6": "quiet",
  "--tlsv1.2": "quiet", "--tlsv1.3": "quiet", "--basic": "quiet", "--digest": "digest", "--ntlm": "ntlm", "--negotiate": "ntlm",
  "--path-as-is": "quiet", "--no-keepalive": "quiet", "--tcp-nodelay": "quiet", "--raw": "quiet", "--ssl-no-revoke": "quiet", "--create-dirs": "quiet",
};

const SHORT_WITH_ARG = new Set(Object.keys(WITH_ARG).filter((k) => !k.startsWith("--")).map((k) => k[1]));
const SHORT_FLAGS = new Set(Object.keys(FLAGS).filter((k) => !k.startsWith("--")).map((k) => k[1]));

const FILE_PLACEHOLDER = (path: string) => `<contents of ${path}>`;

const urlEncode = (s: string) => encodeURIComponent(s).replace(/%20/g, "%20");

// ---------- Parser ----------

/** Parses a cURL command (bash, cmd or one-line) into a request. */
export function parseCurl(input: string): ParseResult {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, error: "Paste a cURL command." };
  let tokens: string[];
  try {
    tokens = tokenize(unCmd(trimmed));
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
  // Allow a leading prompt or "curl.exe".
  while (tokens.length && (tokens[0] === "$" || tokens[0] === ">")) tokens.shift();
  if (!tokens.length || !/^curl(\.exe)?$/i.test(tokens[0])) return { ok: false, error: 'The command should start with "curl".' };
  tokens.shift();

  const req: CurlRequest = {
    method: "",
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
  };
  const dataParts: string[] = [];
  let hasDataFlag = false;
  let useGet = false;
  let json = false;
  let uploadFile = "";
  const fields: FormField[] = [];
  const unknown: string[] = [];
  const urls: string[] = [];
  let rawBinary = false;
  let bodyFromFile = false;

  const handle = (name: string, arg: string | undefined, flag: string) => {
    const a = arg ?? "";
    switch (name) {
      case "request":
        req.method = a.toUpperCase();
        break;
      case "header": {
        if (a.startsWith("@")) {
          req.notes.push(`Headers are read from ${a.slice(1)} in the original command; that file is not available here.`);
          break;
        }
        const colon = a.indexOf(":");
        if (colon < 0) {
          if (a.endsWith(";")) break; // "Header;" sends an empty header
          req.warnings.push(`Ignored header "${a}": no colon found.`);
        } else {
          const n = a.slice(0, colon).trim();
          const v = a.slice(colon + 1).trim();
          if (v === "") req.notes.push(`The header "${n}:" with no value removes that header in curl; it was left out.`);
          else req.headers.push({ name: n, value: v });
        }
        break;
      }
      case "data":
      case "data-raw":
      case "data-binary": {
        hasDataFlag = true;
        if (name === "data-binary") rawBinary = true;
        if (name !== "data-raw" && a.startsWith("@")) {
          const path = a.slice(1);
          dataParts.push(FILE_PLACEHOLDER(path));
          req.notes.push(`The body is read from the file ${path} in the original command. Replace the placeholder with the file's contents.`);
          bodyFromFile = true;
        } else dataParts.push(a);
        break;
      }
      case "data-urlencode": {
        hasDataFlag = true;
        const eq = a.indexOf("=");
        const at = a.indexOf("@");
        if (eq >= 0) dataParts.push(eq === 0 ? urlEncode(a.slice(1)) : `${a.slice(0, eq)}=${urlEncode(a.slice(eq + 1))}`);
        else if (at > 0) {
          dataParts.push(`${a.slice(0, at)}=${urlEncode(FILE_PLACEHOLDER(a.slice(at + 1)))}`);
          req.notes.push(`--data-urlencode reads ${a.slice(at + 1)} from a file; replace the placeholder with its contents.`);
        } else dataParts.push(urlEncode(a));
        break;
      }
      case "json":
        hasDataFlag = true;
        json = true;
        dataParts.push(a);
        break;
      case "form":
      case "form-string": {
        const eq = a.indexOf("=");
        if (eq <= 0) {
          req.warnings.push(`Ignored form field "${a}": expected name=value.`);
          break;
        }
        const n = a.slice(0, eq);
        let v = a.slice(eq + 1);
        const f: FormField = { name: n, value: v };
        if (name === "form" && (v.startsWith("@") || v.startsWith("<"))) {
          const parts = v.slice(1).split(";");
          f.file = v.startsWith("@");
          f.value = parts[0].replace(/^"|"$/g, "");
          for (const p of parts.slice(1)) {
            const [k, val] = [p.slice(0, p.indexOf("=")).trim().toLowerCase(), p.slice(p.indexOf("=") + 1).trim().replace(/^"|"$/g, "")];
            if (k === "type") f.type = val;
            if (k === "filename") f.filename = val;
          }
          if (!f.file) {
            req.notes.push(`Form field ${n} takes its value from the file ${f.value}; replace the placeholder with its contents.`);
            f.value = FILE_PLACEHOLDER(f.value);
          }
        } else if (name === "form" && v.includes(";type=")) {
          const [val, t] = v.split(";type=");
          f.value = val;
          f.type = t;
        }
        v = f.value;
        fields.push(f);
        break;
      }
      case "user": {
        const colon = a.indexOf(":");
        req.user = colon < 0 ? { name: a, password: "" } : { name: a.slice(0, colon), password: a.slice(colon + 1) };
        if (colon < 0) req.notes.push("curl would ask for the password for this user; add it where the code says so.");
        break;
      }
      case "cookie":
        if (a.includes("=")) req.headers.push({ name: "Cookie", value: a });
        else req.notes.push(`Cookies are read from the file ${a} in the original command; that file is not available here.`);
        break;
      case "user-agent":
        req.headers.push({ name: "User-Agent", value: a });
        break;
      case "referer":
        req.headers.push({ name: "Referer", value: a });
        break;
      case "bearer":
        req.headers.push({ name: "Authorization", value: `Bearer ${a}` });
        break;
      case "output":
        req.notes.push(`-o ${a} saves the response to a file in curl; the generated code does not write a file.`);
        break;
      case "upload-file":
        uploadFile = a;
        break;
      case "url":
        urls.push(a);
        break;
      case "location":
        req.followRedirects = true;
        break;
      case "insecure":
        req.insecure = true;
        break;
      case "compressed":
        req.compressed = true;
        break;
      case "get":
        useGet = true;
        break;
      case "head":
        req.head = true;
        break;
      case "digest":
      case "ntlm":
        req.warnings.push(`${flag} authentication is not generated; the code uses the credentials as Basic auth where supported.`);
        break;
      case "quiet":
      case "ignored-arg":
        if (name === "ignored-arg") req.notes.push(`${flag} ${a} does not change the request itself and was left out.`);
        break;
    }
  };

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === "--") {
      urls.push(...tokens.slice(i + 1));
      break;
    }
    if (t.startsWith("--")) {
      const eq = t.indexOf("=");
      const key = eq > 0 ? t.slice(0, eq) : t;
      if (key in WITH_ARG) {
        const arg = eq > 0 ? t.slice(eq + 1) : tokens[++i];
        if (arg === undefined) req.warnings.push(`${key} needs a value.`);
        else handle(WITH_ARG[key], arg, key);
      } else if (key in FLAGS) handle(FLAGS[key], undefined, key);
      else {
        unknown.push(key);
        // An unknown option may take a value; only skip the next word when it clearly is one.
      }
    } else if (t.startsWith("-") && t.length > 1) {
      for (let k = 1; k < t.length; k++) {
        const ch = t[k];
        if (SHORT_WITH_ARG.has(ch)) {
          let arg = t.slice(k + 1);
          if (arg === "") arg = tokens[++i] ?? "";
          handle(WITH_ARG["-" + ch], arg, "-" + ch);
          break;
        }
        if (SHORT_FLAGS.has(ch)) handle(FLAGS["-" + ch], undefined, "-" + ch);
        else unknown.push("-" + ch);
      }
    } else urls.push(t);
  }

  if (unknown.length) req.warnings.push(`Unsupported option${unknown.length === 1 ? "" : "s"} ignored: ${[...new Set(unknown)].join(", ")}.`);
  if (urls.length === 0) return { ok: false, error: "No URL found in the command." };
  if (urls.length > 1) req.warnings.push(`Only the first URL is converted; ${urls.length - 1} more were ignored.`);
  let url = urls[0];
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(url)) {
    req.notes.push("The URL had no scheme, so http:// was added, as curl does.");
    url = "http://" + url.replace(/^\/\//, "");
  }
  req.url = url;

  // Body
  if (fields.length) {
    req.body = { kind: "form", fields };
    if (hasDataFlag) req.warnings.push("Both -F and -d were given; curl does not allow that, so the form fields are used.");
  } else if (hasDataFlag) {
    req.body = { kind: "raw", data: rawBinary ? dataParts.join("") : dataParts.join("&"), fromFile: bodyFromFile };
  }
  if (uploadFile && !req.body) {
    req.body = { kind: "raw", data: FILE_PLACEHOLDER(uploadFile), fromFile: true };
    req.notes.push(`-T uploads the file ${uploadFile}; replace the placeholder with its contents.`);
  }

  // -G moves data into the query string
  if (useGet && req.body && req.body.kind === "raw") {
    req.url += (req.url.includes("?") ? "&" : "?") + req.body.data;
    req.body = null;
  }

  // Method
  if (req.method === "") req.method = req.head ? "HEAD" : uploadFile ? "PUT" : req.body ? "POST" : "GET";

  // Implicit content types and JSON helper
  const has = (n: string) => req.headers.some((h) => h.name.toLowerCase() === n);
  if (json) {
    if (!has("content-type")) req.headers.push({ name: "Content-Type", value: "application/json" });
    if (!has("accept")) req.headers.push({ name: "Accept", value: "application/json" });
  } else if (req.body?.kind === "raw" && !has("content-type")) {
    req.headers.push({ name: "Content-Type", value: rawBinary ? "application/octet-stream" : "application/x-www-form-urlencoded", implicit: true });
  }
  if (req.body?.kind === "form" && !has("content-type")) req.notes.push("Content-Type multipart/form-data is set automatically with a boundary by the HTTP client.");
  if (req.head && req.method === "HEAD") req.notes.push("-I sends a HEAD request, which returns headers only.");
  return { ok: true, request: req };
}

// ---------- Helpers for generators ----------

export const headerValue = (req: CurlRequest, name: string): string | undefined => req.headers.find((h) => h.name.toLowerCase() === name.toLowerCase())?.value;

/** Parsed JSON body when the request declares JSON and the data is valid JSON object or array. */
export function jsonBody(req: CurlRequest): unknown | undefined {
  if (req.body?.kind !== "raw" || req.body.fromFile) return undefined;
  const ct = headerValue(req, "content-type") ?? "";
  if (!/json/i.test(ct)) return undefined;
  try {
    const v: unknown = JSON.parse(req.body.data);
    return v !== null && typeof v === "object" ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Splits the URL into the part before ? and the decoded query pairs. */
export function splitUrl(url: string): { base: string; query: [string, string][] } {
  const hashAt = url.indexOf("#");
  const noHash = hashAt < 0 ? url : url.slice(0, hashAt);
  const q = noHash.indexOf("?");
  if (q < 0) return { base: url, query: [] };
  const query: [string, string][] = noHash
    .slice(q + 1)
    .split("&")
    .filter(Boolean)
    .map((p) => {
      const eq = p.indexOf("=");
      const dec = (s: string) => {
        try {
          return decodeURIComponent(s.replace(/\+/g, " "));
        } catch {
          return s;
        }
      };
      return eq < 0 ? [dec(p), ""] : [dec(p.slice(0, eq)), dec(p.slice(eq + 1))];
    });
  return { base: url, query };
}

// ---------- Reverse: request to cURL ----------

const shq = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

/** Builds a bash cURL command from a request (multi-line with continuations). */
export function toCurl(req: CurlRequest): string {
  const lines: string[] = [`curl ${shq(req.url)}`];
  if (req.method !== "GET" && !(req.method === "POST" && req.body) && !(req.method === "HEAD" && req.head)) lines.push(`-X ${req.method}`);
  if (req.method === "HEAD") lines.push("-I");
  if (req.followRedirects) lines.push("-L");
  if (req.insecure) lines.push("-k");
  if (req.compressed) lines.push("--compressed");
  if (req.user) lines.push(`-u ${shq(`${req.user.name}:${req.user.password}`)}`);
  for (const h of req.headers) if (!h.implicit) lines.push(`-H ${shq(`${h.name}: ${h.value}`)}`);
  if (req.body?.kind === "raw") lines.push(`--data-raw ${shq(req.body.data)}`);
  if (req.body?.kind === "form") {
    for (const f of req.body.fields) lines.push(`-F ${shq(`${f.name}=${f.file ? "@" : ""}${f.value}${f.type ? `;type=${f.type}` : ""}`)}`);
  }
  return lines.join(" \\\n  ");
}

// ---------- Redaction ----------

const SECRET_HEADERS = /^(authorization|proxy-authorization|cookie|x-api-key|x-auth-token|x-csrf-token|x-xsrf-token)$/i;

/** Replaces credentials, tokens and cookies with placeholders so the command can be shared. */
export function redact(req: CurlRequest): CurlRequest {
  return {
    ...req,
    headers: req.headers.map((h) => {
      if (!SECRET_HEADERS.test(h.name)) return h;
      if (/^authorization$/i.test(h.name)) return { ...h, value: h.value.replace(/^(\S+)\s+.*$/, "$1 <REDACTED>") };
      return { ...h, value: "<REDACTED>" };
    }),
    user: req.user ? { name: req.user.name, password: "<PASSWORD>" } : null,
    url: req.url.replace(/([?&](?:access_token|token|api_key|apikey|key|secret|password|sig|signature)=)[^&#]*/gi, "$1<REDACTED>"),
  };
}
