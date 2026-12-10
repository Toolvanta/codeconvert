// Code generators for a parsed cURL request: one function per target, each returning code plus notes.

import { dq, goString, sq } from "./codegen.ts";
import { headerValue, jsonBody, type CurlRequest, type FormField, type Header } from "./curl.ts";

export type Target =
  | "js-fetch" | "js-axios" | "python-requests" | "python-httpx" | "node-http" | "node-undici" | "go"
  | "php-curl" | "php-guzzle" | "java" | "csharp" | "ruby" | "rust" | "powershell" | "httpie";

export const TARGETS: { id: Target; label: string; group: string }[] = [
  { id: "js-fetch", label: "JavaScript (fetch)", group: "JavaScript" },
  { id: "js-axios", label: "JavaScript (axios)", group: "JavaScript" },
  { id: "python-requests", label: "Python (requests)", group: "Python" },
  { id: "python-httpx", label: "Python (httpx)", group: "Python" },
  { id: "node-http", label: "Node.js (https module)", group: "Node.js" },
  { id: "node-undici", label: "Node.js (undici)", group: "Node.js" },
  { id: "go", label: "Go (net/http)", group: "Go" },
  { id: "php-curl", label: "PHP (curl)", group: "PHP" },
  { id: "php-guzzle", label: "PHP (Guzzle)", group: "PHP" },
  { id: "java", label: "Java (HttpClient)", group: "Java" },
  { id: "csharp", label: "C# (HttpClient)", group: "C#" },
  { id: "ruby", label: "Ruby (Net::HTTP)", group: "Ruby" },
  { id: "rust", label: "Rust (reqwest)", group: "Rust" },
  { id: "powershell", label: "PowerShell", group: "PowerShell" },
  { id: "httpie", label: "HTTPie", group: "HTTPie" },
];

export type Generated = { code: string; notes: string[] };

// ---------- Literals ----------

const rustStr = (s: string) => dq(s).replace(/\\u([0-9a-f]{4})/g, (_, h: string) => `\\u{${h}}`);
const psq = (s: string) => `'${s.replace(/'/g, "''")}'`;
const shq = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;
const ind = (n: number) => "  ".repeat(n);

function jsLit(v: unknown, depth = 0): string {
  if (v === null || typeof v !== "object") return JSON.stringify(v);
  const pad = ind(depth + 1);
  if (Array.isArray(v)) return v.length ? `[\n${v.map((x) => pad + jsLit(x, depth + 1)).join(",\n")}\n${ind(depth)}]` : "[]";
  const e = Object.entries(v as Record<string, unknown>);
  return e.length ? `{\n${e.map(([k, x]) => `${pad}${JSON.stringify(k)}: ${jsLit(x, depth + 1)}`).join(",\n")}\n${ind(depth)}}` : "{}";
}

function pyLit(v: unknown, depth = 0): string {
  if (v === null) return "None";
  if (v === true) return "True";
  if (v === false) return "False";
  if (typeof v !== "object") return JSON.stringify(v);
  const pad = ind(depth + 1);
  if (Array.isArray(v)) return v.length ? `[\n${v.map((x) => pad + pyLit(x, depth + 1)).join(",\n")}\n${ind(depth)}]` : "[]";
  const e = Object.entries(v as Record<string, unknown>);
  return e.length ? `{\n${e.map(([k, x]) => `${pad}${JSON.stringify(k)}: ${pyLit(x, depth + 1)}`).join(",\n")}\n${ind(depth)}}` : "{}";
}

// ---------- Shared pieces ----------

const isMultipart = (req: CurlRequest) => req.body?.kind === "form";
const formFields = (req: CurlRequest): FormField[] => (req.body?.kind === "form" ? req.body.fields : []);
const rawData = (req: CurlRequest) => (req.body?.kind === "raw" ? req.body.data : "");
const dictLines = (hs: Header[], quote: (s: string) => string, pad: string, sep = ": ") => hs.map((h) => `${pad}${quote(h.name)}${sep}${quote(h.value)}`).join(",\n");
const basicAuth = (req: CurlRequest) => (req.user ? Buffer_b64(`${req.user.name}:${req.user.password}`) : "");

/** Base64 without Node's Buffer (works in browsers and Node). */
function Buffer_b64(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

const withAuthHeader = (req: CurlRequest): Header[] =>
  req.user && !headerValue(req, "authorization") ? [...req.headers, { name: "Authorization", value: `Basic ${basicAuth(req)}` }] : req.headers;

// ---------- Generators ----------

function jsFetch(req: CurlRequest): Generated {
  const notes: string[] = [];
  const json = jsonBody(req);
  const hs = withAuthHeader(req).filter((h) => !h.implicit);
  const opts: string[] = [`  method: ${dq(req.method)}`];
  if (hs.length) opts.push(`  headers: {\n${dictLines(hs, dq, "    ")}\n  }`);
  let pre = "";
  if (isMultipart(req)) {
    pre = "const form = new FormData();\n" + formFields(req).map((f) => (f.file ? `form.append(${dq(f.name)}, fileInput.files[0]); // replace with your file: ${f.value}` : `form.append(${dq(f.name)}, ${dq(f.value)});`)).join("\n") + "\n\n";
    opts.push("  body: form");
  } else if (json !== undefined) opts.push(`  body: JSON.stringify(${jsLit(json, 1)})`);
  else if (req.body?.kind === "raw") opts.push(`  body: ${dq(rawData(req))}`);
  if (req.insecure) notes.push("fetch cannot skip TLS verification in the browser. In Node, set NODE_TLS_REJECT_UNAUTHORIZED=0 for testing only.");
  if (req.user) notes.push("Basic credentials were sent as an Authorization header.");
  return { code: `${pre}const response = await fetch(${dq(req.url)}, {\n${opts.join(",\n")}\n});\nconst data = await response.text();\nconsole.log(response.status, data);`, notes };
}

function jsAxios(req: CurlRequest): Generated {
  const notes: string[] = [];
  const json = jsonBody(req);
  const hs = req.headers.filter((h) => !h.implicit && !(json !== undefined && h.name.toLowerCase() === "content-type"));
  const o: string[] = [`  method: ${dq(req.method.toLowerCase())}`, `  url: ${dq(req.url)}`];
  if (hs.length) o.push(`  headers: {\n${dictLines(hs, dq, "    ")}\n  }`);
  if (req.user) o.push(`  auth: { username: ${dq(req.user.name)}, password: ${dq(req.user.password)} }`);
  let pre = "";
  if (isMultipart(req)) {
    pre = "const form = new FormData();\n" + formFields(req).map((f) => (f.file ? `form.append(${dq(f.name)}, fileInput.files[0]); // replace with your file: ${f.value}` : `form.append(${dq(f.name)}, ${dq(f.value)});`)).join("\n") + "\n\n";
    o.push("  data: form");
  } else if (json !== undefined) o.push(`  data: ${jsLit(json, 1)}`);
  else if (req.body?.kind === "raw") o.push(`  data: ${dq(rawData(req))}`);
  if (!req.followRedirects) o.push("  maxRedirects: 0");
  if (req.insecure) notes.push("To skip TLS verification in Node, pass an https.Agent with rejectUnauthorized: false (testing only).");
  return { code: `import axios from "axios";\n\n${pre}const response = await axios({\n${o.join(",\n")}\n});\nconsole.log(response.status, response.data);`, notes };
}

function pyCommon(req: CurlRequest, lib: "requests" | "httpx"): Generated {
  const notes: string[] = [];
  const json = jsonBody(req);
  const hs = req.headers.filter((h) => !h.implicit && !(json !== undefined && h.name.toLowerCase() === "content-type"));
  const lines: string[] = [`import ${lib}`, ""];
  const args: string[] = [dq(req.url)];
  if (hs.length) {
    lines.push(`headers = {\n${dictLines(hs, dq, "    ")},\n}`, "");
    args.push("headers=headers");
  }
  if (isMultipart(req)) {
    const files = formFields(req).filter((f) => f.file);
    const data = formFields(req).filter((f) => !f.file);
    if (data.length) {
      lines.push(`data = {\n${data.map((f) => `    ${dq(f.name)}: ${dq(f.value)}`).join(",\n")},\n}`, "");
      args.push("data=data");
    }
    if (files.length) {
      lines.push(`files = {\n${files.map((f) => `    ${dq(f.name)}: open(${dq(f.value)}, "rb")`).join(",\n")},\n}`, "");
      args.push("files=files");
    } else if (lib === "requests") {
      notes.push("requests sends multipart/form-data only when files= is used; with plain fields it sends urlencoded data. Pass files={name: (None, value)} to force multipart.");
    }
  } else if (json !== undefined) {
    lines.push(`payload = ${pyLit(json)}`, "");
    args.push("json=payload");
  } else if (req.body?.kind === "raw") args.push(`data=${dq(rawData(req))}`);
  if (req.user) args.push(`auth=(${dq(req.user.name)}, ${dq(req.user.password)})`);
  if (req.insecure) args.push("verify=False");
  if (lib === "requests") {
    if (!req.followRedirects) args.push("allow_redirects=False");
  } else if (req.followRedirects) args.push("follow_redirects=True");
  const call = `${lib}.request(${dq(req.method)}, ${args.join(", ")})`;
  lines.push(`response = ${call}`, "print(response.status_code)", "print(response.text)");
  if (req.insecure) notes.push("verify=False disables TLS certificate checks; use it only for testing.");
  return { code: lines.join("\n"), notes };
}

function nodeHttp(req: CurlRequest): Generated {
  const u = (() => {
    try {
      return new URL(req.url);
    } catch {
      return null;
    }
  })();
  const notes: string[] = [];
  const mod = u?.protocol === "http:" ? "http" : "https";
  const hs = withAuthHeader(req).filter((h) => !h.implicit);
  const body = req.body?.kind === "raw" ? rawData(req) : "";
  const hasBody = req.body?.kind === "raw";
  if (isMultipart(req)) notes.push("The https module has no multipart helper. Use the form-data package, or the fetch (undici) target with FormData.");
  const opts = [`  method: ${dq(req.method)}`, `  headers: {\n${dictLines(hasBody ? [...hs, ...(headerValue(req, "content-length") ? [] : [{ name: "Content-Length", value: String(new TextEncoder().encode(body).length) }])] : hs, dq, "    ")}\n  }`];
  if (req.insecure) opts.push("  rejectUnauthorized: false");
  const code = `import ${mod} from "node:${mod}";\n\nconst options = {\n${opts.join(",\n")}\n};\n\nconst req = ${mod}.request(${dq(req.url)}, options, (res) => {\n  let data = "";\n  res.on("data", (chunk) => (data += chunk));\n  res.on("end", () => console.log(res.statusCode, data));\n});\nreq.on("error", console.error);\n${hasBody ? `req.write(${dq(body)});\n` : ""}req.end();`;
  if (req.followRedirects) notes.push("The https module does not follow redirects; handle the Location header yourself.");
  return { code, notes };
}

function nodeUndici(req: CurlRequest): Generated {
  const notes: string[] = [];
  const hs = withAuthHeader(req).filter((h) => !h.implicit);
  const o = [`  method: ${dq(req.method)}`];
  if (hs.length) o.push(`  headers: {\n${dictLines(hs, dq, "    ")}\n  }`);
  let pre = "";
  const json = jsonBody(req);
  if (isMultipart(req)) {
    pre = "const form = new FormData();\n" + formFields(req).map((f) => (f.file ? `form.append(${dq(f.name)}, new Blob([await readFile(${dq(f.value)})]), ${dq(f.filename ?? f.value)});` : `form.append(${dq(f.name)}, ${dq(f.value)});`)).join("\n") + "\n\n";
    o.push("  body: form");
  } else if (json !== undefined) o.push(`  body: JSON.stringify(${jsLit(json, 1)})`);
  else if (req.body?.kind === "raw") o.push(`  body: ${dq(rawData(req))}`);
  if (req.followRedirects) o.push("  maxRedirections: 5");
  if (req.insecure) notes.push("To skip TLS verification pass an undici Agent with connect: { rejectUnauthorized: false } as dispatcher (testing only).");
  const imp = isMultipart(req) && formFields(req).some((f) => f.file) ? 'import { readFile } from "node:fs/promises";\n' : "";
  return { code: `${imp}import { request, FormData } from "undici";\n\n${pre}const { statusCode, body } = await request(${dq(req.url)}, {\n${o.join(",\n")}\n});\nconsole.log(statusCode, await body.text());`, notes };
}

function goGen(req: CurlRequest): Generated {
  const notes: string[] = [];
  const imports = new Set(["fmt", "io", "net/http"]);
  const lines: string[] = [];
  let bodyExpr = "nil";
  if (isMultipart(req)) {
    imports.add("bytes");
    imports.add("mime/multipart");
    lines.push("\tvar buf bytes.Buffer", "\tw := multipart.NewWriter(&buf)");
    for (const f of formFields(req)) {
      if (f.file) {
        imports.add("os");
        lines.push(`\tpart, _ := w.CreateFormFile(${dq(f.name)}, ${dq(f.filename ?? f.value)})`, `\tfile, _ := os.Open(${dq(f.value)})`, "\tio.Copy(part, file)", "\tfile.Close()");
      } else lines.push(`\tw.WriteField(${dq(f.name)}, ${dq(f.value)})`);
    }
    lines.push("\tw.Close()", "");
    bodyExpr = "&buf";
  } else if (req.body?.kind === "raw") {
    imports.add("strings");
    bodyExpr = `strings.NewReader(${goString(rawData(req))})`;
  }
  lines.push(`\treq, err := http.NewRequest(${dq(req.method)}, ${dq(req.url)}, ${bodyExpr})`, "\tif err != nil {\n\t\tpanic(err)\n\t}");
  for (const h of req.headers.filter((x) => !x.implicit)) lines.push(`\treq.Header.Set(${dq(h.name)}, ${dq(h.value)})`);
  if (isMultipart(req)) lines.push('\treq.Header.Set("Content-Type", w.FormDataContentType())');
  if (req.user) lines.push(`\treq.SetBasicAuth(${dq(req.user.name)}, ${dq(req.user.password)})`);
  const client: string[] = [];
  if (req.insecure) {
    imports.add("crypto/tls");
    client.push("\ttr := &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}");
  }
  const clientFields = [req.insecure ? "Transport: tr" : "", req.followRedirects ? "" : "CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }"].filter(Boolean);
  client.push(`\tclient := &http.Client{${clientFields.join(", ")}}`);
  lines.push(...client, "\tresp, err := client.Do(req)", "\tif err != nil {\n\t\tpanic(err)\n\t}", "\tdefer resp.Body.Close()", "\tout, _ := io.ReadAll(resp.Body)", "\tfmt.Println(resp.StatusCode, string(out))");
  const imp = [...imports].sort().map((i) => `\t${dq(i)}`).join("\n");
  if (req.insecure) notes.push("InsecureSkipVerify disables TLS verification; use it only for testing.");
  return { code: `package main\n\nimport (\n${imp}\n)\n\nfunc main() {\n${lines.join("\n")}\n}`, notes };
}

function phpCurl(req: CurlRequest): Generated {
  const notes: string[] = [];
  const hs = req.headers.filter((h) => !h.implicit);
  const lines = ["<?php", "$ch = curl_init();", "curl_setopt_array($ch, ["];
  lines.push(`    CURLOPT_URL => ${sq(req.url)},`, "    CURLOPT_RETURNTRANSFER => true,", `    CURLOPT_CUSTOMREQUEST => ${sq(req.method)},`);
  if (hs.length) lines.push(`    CURLOPT_HTTPHEADER => [\n${hs.map((h) => `        ${sq(`${h.name}: ${h.value}`)},`).join("\n")}\n    ],`);
  if (isMultipart(req)) lines.push(`    CURLOPT_POSTFIELDS => [\n${formFields(req).map((f) => `        ${sq(f.name)} => ${f.file ? `new CURLFile(${sq(f.value)})` : sq(f.value)},`).join("\n")}\n    ],`);
  else if (req.body?.kind === "raw") lines.push(`    CURLOPT_POSTFIELDS => ${sq(rawData(req))},`);
  if (req.user) lines.push(`    CURLOPT_USERPWD => ${sq(`${req.user.name}:${req.user.password}`)},`);
  if (req.followRedirects) lines.push("    CURLOPT_FOLLOWLOCATION => true,");
  if (req.insecure) lines.push("    CURLOPT_SSL_VERIFYPEER => false,", "    CURLOPT_SSL_VERIFYHOST => 0,");
  if (req.compressed) lines.push("    CURLOPT_ENCODING => '',");
  if (req.method === "HEAD") lines.push("    CURLOPT_NOBODY => true,");
  lines.push("]);", "$response = curl_exec($ch);", "if ($response === false) {", "    echo curl_error($ch);", "}", "echo curl_getinfo($ch, CURLINFO_HTTP_CODE), \"\\n\", $response;", "curl_close($ch);");
  if (req.insecure) notes.push("Disabling SSL verification is for testing only.");
  return { code: lines.join("\n"), notes };
}

function phpGuzzle(req: CurlRequest): Generated {
  const notes: string[] = [];
  const json = jsonBody(req);
  const hs = req.headers.filter((h) => !h.implicit && !(json !== undefined && h.name.toLowerCase() === "content-type"));
  const o: string[] = [];
  if (hs.length) o.push(`    'headers' => [\n${hs.map((h) => `        ${sq(h.name)} => ${sq(h.value)},`).join("\n")}\n    ],`);
  if (isMultipart(req)) o.push(`    'multipart' => [\n${formFields(req).map((f) => `        ['name' => ${sq(f.name)}, 'contents' => ${f.file ? `fopen(${sq(f.value)}, 'r')` : sq(f.value)}],`).join("\n")}\n    ],`);
  else if (json !== undefined) o.push(`    'json' => json_decode(${sq(JSON.stringify(json))}, true),`);
  else if (req.body?.kind === "raw") o.push(`    'body' => ${sq(rawData(req))},`);
  if (req.user) o.push(`    'auth' => [${sq(req.user.name)}, ${sq(req.user.password)}],`);
  o.push(`    'allow_redirects' => ${req.followRedirects ? "true" : "false"},`);
  if (req.insecure) o.push("    'verify' => false,");
  return { code: `<?php\nrequire 'vendor/autoload.php';\n\n$client = new \\GuzzleHttp\\Client();\n$response = $client->request(${sq(req.method)}, ${sq(req.url)}, [\n${o.join("\n")}\n]);\necho $response->getStatusCode(), "\\n", $response->getBody();`, notes };
}

function javaGen(req: CurlRequest): Generated {
  const notes: string[] = [];
  const hs = withAuthHeader(req).filter((h) => !h.implicit);
  let publisher = "HttpRequest.BodyPublishers.noBody()";
  let pre = "";
  let extra = hs;
  if (isMultipart(req)) {
    notes.push("Java's HttpClient has no multipart builder, so the body is assembled by hand with a fixed boundary. Replace file placeholders with real file contents.");
    const parts = formFields(req).map((f) => `"--" + boundary + "\\r\\n" + ${dq(`Content-Disposition: form-data; name="${f.name}"${f.file ? `; filename="${f.filename ?? f.value}"` : ""}\r\n${f.type ? `Content-Type: ${f.type}\r\n` : ""}\r\n`)} + ${dq(f.file ? `<contents of ${f.value}>` : f.value)} + "\\r\\n"`);
    pre = `        String boundary = "----FormBoundary7MA4YWxkTrZu0gW";\n        String body = ${parts.join("\n            + ")}\n            + "--" + boundary + "--\\r\\n";\n`;
    publisher = "HttpRequest.BodyPublishers.ofString(body)";
    extra = [...extra, { name: "Content-Type", value: "multipart/form-data; boundary=----FormBoundary7MA4YWxkTrZu0gW" }];
  } else if (req.body?.kind === "raw") publisher = `HttpRequest.BodyPublishers.ofString(${dq(rawData(req))})`;
  const builder = [`            .uri(URI.create(${dq(req.url)}))`, ...extra.map((h) => `            .header(${dq(h.name)}, ${dq(h.value)})`), `            .method(${dq(req.method)}, ${publisher})`, "            .build();"];
  const clientBuilder = `HttpClient.newBuilder()${req.followRedirects ? ".followRedirects(HttpClient.Redirect.NORMAL)" : ""}.build()`;
  if (req.insecure) notes.push("Java has no one-line switch to skip TLS verification; configure a permissive SSLContext for testing.");
  return {
    code: `import java.net.URI;\nimport java.net.http.HttpClient;\nimport java.net.http.HttpRequest;\nimport java.net.http.HttpResponse;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n${pre}        HttpClient client = ${clientBuilder};\n        HttpRequest request = HttpRequest.newBuilder()\n${builder.join("\n")}\n        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\n        System.out.println(response.statusCode());\n        System.out.println(response.body());\n    }\n}`,
    notes,
  };
}

function csharp(req: CurlRequest): Generated {
  const notes: string[] = [];
  const lines: string[] = ["using System.Net.Http;", "using System.Text;", "", ...(req.insecure ? ["var handler = new HttpClientHandler { ServerCertificateCustomValidationCallback = HttpClientHandler.DangerousAcceptAnyServerCertificateValidator" + (req.followRedirects ? "" : ", AllowAutoRedirect = false") + " };", "using var client = new HttpClient(handler);"] : [req.followRedirects ? "using var client = new HttpClient();" : "using var client = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false });"])];
  lines.push(`var request = new HttpRequestMessage(new HttpMethod(${dq(req.method)}), ${dq(req.url)});`);
  const ct = headerValue(req, "content-type");
  const hs = withAuthHeader(req).filter((h) => !h.implicit && h.name.toLowerCase() !== "content-type");
  for (const h of hs) lines.push(`request.Headers.TryAddWithoutValidation(${dq(h.name)}, ${dq(h.value)});`);
  if (isMultipart(req)) {
    lines.push("var content = new MultipartFormDataContent();");
    for (const f of formFields(req)) lines.push(f.file ? `content.Add(new StreamContent(File.OpenRead(${dq(f.value)})), ${dq(f.name)}, ${dq(f.filename ?? f.value)});` : `content.Add(new StringContent(${dq(f.value)}), ${dq(f.name)});`);
    lines.push("request.Content = content;");
  } else if (req.body?.kind === "raw") {
    const media = (ct ?? "application/x-www-form-urlencoded").split(";")[0].trim();
    lines.push(`request.Content = new StringContent(${dq(rawData(req))}, Encoding.UTF8, ${dq(media)});`);
  }
  lines.push("var response = await client.SendAsync(request);", "Console.WriteLine((int)response.StatusCode);", "Console.WriteLine(await response.Content.ReadAsStringAsync());");
  if (req.insecure) notes.push("The certificate validation callback accepts every certificate; use it only for testing.");
  return { code: lines.join("\n"), notes };
}

function ruby(req: CurlRequest): Generated {
  const notes: string[] = [];
  const cls: Record<string, string> = { GET: "Get", POST: "Post", PUT: "Put", DELETE: "Delete", PATCH: "Patch", HEAD: "Head", OPTIONS: "Options" };
  const c = cls[req.method];
  const lines = ["require 'net/http'", "require 'uri'", "", `uri = URI.parse(${sq(req.url)})`, "http = Net::HTTP.new(uri.host, uri.port)", "http.use_ssl = (uri.scheme == 'https')"];
  if (req.insecure) lines.push("http.verify_mode = OpenSSL::SSL::VERIFY_NONE");
  lines.push(c ? `request = Net::HTTP::${c}.new(uri.request_uri)` : `request = Net::HTTPGenericRequest.new(${sq(req.method)}, true, true, uri.request_uri)`);
  for (const h of req.headers.filter((x) => !x.implicit)) lines.push(`request[${sq(h.name)}] = ${sq(h.value)}`);
  if (req.user) lines.push(`request.basic_auth(${sq(req.user.name)}, ${sq(req.user.password)})`);
  if (isMultipart(req)) lines.push(`request.set_form([\n${formFields(req).map((f) => `  [${sq(f.name)}, ${f.file ? `File.open(${sq(f.value)})` : sq(f.value)}]`).join(",\n")}\n], 'multipart/form-data')`);
  else if (req.body?.kind === "raw") lines.push(`request.body = ${sq(rawData(req))}`);
  lines.push("response = http.request(request)", "puts response.code", "puts response.body");
  if (req.followRedirects) notes.push("Net::HTTP does not follow redirects automatically; check response['location'] and request again.");
  return { code: lines.join("\n"), notes };
}

function rust(req: CurlRequest): Generated {
  const notes: string[] = [];
  const lines = ["#[tokio::main]", "async fn main() -> Result<(), Box<dyn std::error::Error>> {"];
  const builderOpts: string[] = [];
  if (req.insecure) builderOpts.push(".danger_accept_invalid_certs(true)");
  if (!req.followRedirects) builderOpts.push(".redirect(reqwest::redirect::Policy::none())");
  lines.push(`    let client = reqwest::Client::builder()${builderOpts.join("")}.build()?;`);
  const m = req.method;
  const chain = [`    let response = client.request(reqwest::Method::from_bytes(${rustStr(m)}.as_bytes())?, ${rustStr(req.url)})`];
  for (const h of req.headers.filter((x) => !x.implicit)) chain.push(`        .header(${rustStr(h.name)}, ${rustStr(h.value)})`);
  if (req.user) chain.push(`        .basic_auth(${rustStr(req.user.name)}, Some(${rustStr(req.user.password)}))`);
  if (isMultipart(req)) {
    lines.push("    let form = reqwest::multipart::Form::new()" + formFields(req).map((f) => (f.file ? `\n        .file(${rustStr(f.name)}, ${rustStr(f.value)}).await?` : `\n        .text(${rustStr(f.name)}, ${rustStr(f.value)})`)).join("") + ";");
    chain.push("        .multipart(form)");
    notes.push("Enable the \"multipart\" feature of reqwest in Cargo.toml.");
  } else if (req.body?.kind === "raw") chain.push(`        .body(${rustStr(rawData(req))})`);
  chain.push("        .send()\n        .await?;");
  lines.push(chain.join("\n"), '    println!("{}", response.status());', '    println!("{}", response.text().await?);', "    Ok(())", "}");
  return { code: lines.join("\n"), notes };
}

function powershell(req: CurlRequest): Generated {
  const notes: string[] = [];
  const hs = withAuthHeader(req).filter((h) => !h.implicit && h.name.toLowerCase() !== "content-type");
  const lines: string[] = [];
  if (hs.length) lines.push(`$headers = @{\n${hs.map((h) => `    ${psq(h.name)} = ${psq(h.value)}`).join("\n")}\n}`);
  const args = [`-Uri ${psq(req.url)}`, `-Method ${req.method === "HEAD" || ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"].includes(req.method) ? req.method : psq(req.method)}`];
  if (hs.length) args.push("-Headers $headers");
  const ct = headerValue(req, "content-type");
  if (isMultipart(req)) {
    lines.push(`$form = @{\n${formFields(req).map((f) => `    ${psq(f.name)} = ${f.file ? `Get-Item -Path ${psq(f.value)}` : psq(f.value)}`).join("\n")}\n}`);
    args.push("-Form $form");
    notes.push("-Form needs PowerShell 6.1 or later.");
  } else if (req.body?.kind === "raw") {
    args.push(`-Body ${psq(rawData(req))}`);
    if (ct) args.push(`-ContentType ${psq(ct)}`);
  }
  if (req.insecure) args.push("-SkipCertificateCheck");
  if (!req.followRedirects) args.push("-MaximumRedirection 0");
  if (req.insecure) notes.push("-SkipCertificateCheck needs PowerShell 6 or later.");
  lines.push(`$response = Invoke-WebRequest ${args.join(" ")}`, "$response.StatusCode", "$response.Content");
  return { code: lines.join("\n"), notes };
}

function httpie(req: CurlRequest): Generated {
  const notes: string[] = [];
  const json = jsonBody(req);
  const parts = ["http"];
  if (isMultipart(req)) parts.push("--form");
  if (req.followRedirects) parts.push("--follow");
  if (req.insecure) parts.push("--verify=no");
  if (req.user) parts.push(`-a ${shq(`${req.user.name}:${req.user.password}`)}`);
  parts.push(req.method, shq(req.url));
  for (const h of req.headers.filter((x) => !x.implicit && !(json !== undefined && /^(content-type|accept)$/i.test(x.name) && /json/i.test(x.value)))) parts.push(shq(`${h.name}:${h.value}`));
  let stdin = "";
  if (isMultipart(req)) for (const f of formFields(req)) parts.push(f.file ? shq(`${f.name}@${f.value}`) : shq(`${f.name}=${f.value}`));
  else if (json !== undefined && !Array.isArray(json)) {
    for (const [k, v] of Object.entries(json as Record<string, unknown>)) parts.push(typeof v === "string" ? shq(`${k}=${v}`) : shq(`${k}:=${JSON.stringify(v)}`));
  } else if (req.body?.kind === "raw") stdin = `printf '%s' ${shq(rawData(req))} | `;
  return { code: stdin + parts.join(" "), notes };
}

export function generate(req: CurlRequest, target: Target): Generated {
  const g = (() => {
    switch (target) {
      case "js-fetch": return jsFetch(req);
      case "js-axios": return jsAxios(req);
      case "python-requests": return pyCommon(req, "requests");
      case "python-httpx": return pyCommon(req, "httpx");
      case "node-http": return nodeHttp(req);
      case "node-undici": return nodeUndici(req);
      case "go": return goGen(req);
      case "php-curl": return phpCurl(req);
      case "php-guzzle": return phpGuzzle(req);
      case "java": return javaGen(req);
      case "csharp": return csharp(req);
      case "ruby": return ruby(req);
      case "rust": return rust(req);
      case "powershell": return powershell(req);
      case "httpie": return httpie(req);
    }
  })();
  const extra: string[] = [];
  if (req.body?.kind === "raw" && req.body.fromFile) extra.push("The request body is a placeholder for a file's contents in the original command.");
  return { code: g.code, notes: [...g.notes, ...extra] };
}

