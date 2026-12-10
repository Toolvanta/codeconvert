import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCurl, redact, tokenize, toCurl, unCmd, type CurlRequest } from "./curl.ts";
import { TARGETS, generate } from "./curlgen.ts";

const req = (cmd: string): CurlRequest => {
  const r = parseCurl(cmd);
  assert.ok(r.ok, cmd + (r.ok ? "" : " -> " + r.error));
  return r.ok ? r.request : (null as never);
};

test("tokenizer handles single, double and ANSI-C quotes and continuations", () => {
  assert.deepEqual(tokenize("a 'b c' \"d \\\"e\\\" $x\" f\\ g"), ["a", "b c", 'd "e" $x', "f g"]);
  assert.deepEqual(tokenize("curl \\\n  -H 'x: y' \\\n  url"), ["curl", "-H", "x: y", "url"]);
  assert.deepEqual(tokenize("$'line1\\nline2 \\x41 \\u00e9 it\\'s'"), ["line1\nline2 A é it's"]);
  assert.deepEqual(tokenize("'' a"), ["", "a"]);
  assert.throws(() => tokenize("'open"));
  assert.throws(() => tokenize('"open'));
});

test("Windows cmd carets are removed", () => {
  const cmd = 'curl ^"https://api.example.com/v1^" ^\r\n  -H ^"Content-Type: application/json^" ^\r\n  --data-raw ^"{^\\^"a^\\^":1}^"';
  const r = req(cmd);
  assert.equal(r.url, "https://api.example.com/v1");
  assert.equal(r.body?.kind === "raw" && r.body.data, '{"a":1}');
  assert.equal(unCmd("plain text"), "plain text");
});

test("Chrome copy as cURL (bash) with many headers", () => {
  const r = req(`curl 'https://example.com/api?x=1' \\
  -H 'accept: application/json' \\
  -H 'authorization: Bearer abc' \\
  -H 'cookie: a=1; b=2' \\
  -H 'user-agent: Mozilla/5.0' \\
  --compressed`);
  assert.equal(r.method, "GET");
  assert.equal(r.headers.length, 4);
  assert.equal(r.compressed, true);
  assert.equal(r.url, "https://example.com/api?x=1");
});

test("method, body and content type inference", () => {
  const post = req(`curl -d 'a=1&b=2' https://x.test/p`);
  assert.equal(post.method, "POST");
  assert.deepEqual(post.headers, [{ name: "Content-Type", value: "application/x-www-form-urlencoded", implicit: true }]);
  assert.equal(req("curl -X DELETE https://x.test/1").method, "DELETE");
  assert.equal(req("curl -I https://x.test").method, "HEAD");
  assert.equal(req("curl -T file.bin https://x.test/up").method, "PUT");
  const multi = req("curl -d a=1 -d b=2 --data-raw c=3 https://x.test");
  assert.equal(multi.body?.kind === "raw" && multi.body.data, "a=1&b=2&c=3");
});

test("-G moves data into the query string", () => {
  const r = req("curl -G -d 'q=a b' -d page=2 https://x.test/s");
  assert.equal(r.method, "GET");
  assert.equal(r.url, "https://x.test/s?q=a b&page=2");
  assert.equal(r.body, null);
});

test("--data-urlencode, --json and file placeholders", () => {
  const u = req("curl --data-urlencode 'q=a b&c' --data-urlencode 'plain text' https://x.test");
  assert.equal(u.body?.kind === "raw" && u.body.data, "q=a%20b%26c&plain%20text");
  const j = req(`curl --json '{"a":1}' https://x.test`);
  assert.equal(j.headers.find((h) => h.name === "Content-Type")?.value, "application/json");
  assert.equal(j.headers.find((h) => h.name === "Accept")?.value, "application/json");
  const f = req("curl --data-binary @payload.bin https://x.test");
  assert.ok(f.notes.some((n) => n.includes("payload.bin")));
  assert.equal(f.body?.kind === "raw" && f.body.fromFile, true);
  assert.equal(req("curl --data-raw @notafile https://x.test").body?.kind === "raw" && (req("curl --data-raw @notafile https://x.test").body as { data: string }).data, "@notafile");
});

test("-F multipart fields, files and types", () => {
  const r = req(`curl -F 'name=Ali' -F 'file=@photo.png;type=image/png' -F 'note=<note.txt' https://x.test/up`);
  assert.equal(r.method, "POST");
  assert.equal(r.body?.kind, "form");
  if (r.body?.kind === "form") {
    assert.deepEqual(r.body.fields[0], { name: "name", value: "Ali" });
    assert.deepEqual(r.body.fields[1], { name: "file", value: "photo.png", file: true, type: "image/png" });
    assert.equal(r.body.fields[2].file, false);
  }
});

test("auth, cookies, user agent, referer, flags and clustered short options", () => {
  const r = req("curl -sSLk -u me:pw -b 'a=1' -A 'Bot/1' -e https://ref.test -XPUT https://x.test");
  assert.equal(r.method, "PUT");
  assert.deepEqual(r.user, { name: "me", password: "pw" });
  assert.equal(r.followRedirects, true);
  assert.equal(r.insecure, true);
  const names = r.headers.map((h) => h.name);
  assert.deepEqual(names, ["Cookie", "User-Agent", "Referer"]);
});

test("URL without scheme, unknown flags and ignored options produce warnings and notes", () => {
  const r = req("curl --weird-flag -o out.txt --max-time 5 example.com/path");
  assert.equal(r.url, "http://example.com/path");
  assert.ok(r.warnings.some((w) => w.includes("--weird-flag")));
  assert.ok(r.notes.some((n) => n.includes("-o out.txt")));
  assert.ok(r.notes.some((n) => n.includes("--max-time")));
  assert.ok(r.notes.some((n) => n.includes("http://")));
});

test("errors for non-curl input and missing URL", () => {
  assert.equal(parseCurl("").ok, false);
  assert.equal(parseCurl("wget http://x").ok, false);
  assert.equal(parseCurl("curl -X POST").ok, false);
  assert.equal(parseCurl("curl 'unterminated").ok, false);
});

test("duplicate headers are kept in order", () => {
  const r = req("curl -H 'X-A: 1' -H 'X-A: 2' https://x.test");
  assert.deepEqual(r.headers.map((h) => h.value), ["1", "2"]);
});

test("round trip: cURL to request to cURL to request", () => {
  const first = req(`curl -X PATCH 'https://x.test/a?b=1' -H 'Content-Type: application/json' -H "X-Note: it's ok" -u u:p -L -k --data-raw '{"a":"it'"'"'s"}'`);
  const second = req(toCurl(first));
  assert.deepEqual(second, first);
  const form = req(`curl -F 'a=1' -F 'f=@x.txt;type=text/plain' https://x.test`);
  assert.deepEqual(req(toCurl(form)), form);
});

test("redact replaces tokens, cookies, passwords and secret query values", () => {
  const r = redact(req(`curl -u me:secret -H 'Authorization: Bearer abc123' -H 'Cookie: sid=1' 'https://x.test/?api_key=zzz&q=1'`));
  assert.equal(r.user?.password, "<PASSWORD>");
  assert.equal(r.headers[0].value, "Bearer <REDACTED>");
  assert.equal(r.headers[1].value, "<REDACTED>");
  assert.equal(r.url, "https://x.test/?api_key=<REDACTED>&q=1");
});

const JSON_CMD = `curl -X POST https://api.test/v1/items -H 'Content-Type: application/json' -H 'X-Token: t' -d '{"name":"a","tags":["x"],"ok":true,"n":null}'`;

test("every target generates code for GET, JSON, form and multipart requests", () => {
  const cmds = ["curl https://x.test/", JSON_CMD, "curl -d 'a=1' -u me:pw -L -k https://x.test", "curl -F a=1 -F f=@p.png https://x.test"];
  for (const c of cmds) {
    const r = req(c);
    for (const t of TARGETS) {
      const g = generate(r, t.id);
      assert.ok(g.code.length > 20, `${t.id} for ${c}`);
      assert.ok(g.code.includes(new URL(r.url).host), `${t.id} contains the URL`);
    }
  }
});

test("JSON bodies become native objects", () => {
  const r = req(JSON_CMD);
  const py = generate(r, "python-requests").code;
  assert.ok(py.includes("json=payload") && py.includes('"ok": True') && py.includes('"n": None'));
  assert.ok(!py.includes("Content-Type"));
  const js = generate(r, "js-fetch").code;
  assert.ok(js.includes("JSON.stringify({") && js.includes('"tags": ['));
  assert.ok(generate(r, "js-axios").code.includes("data: {"));
  assert.ok(generate(r, "httpie").code.includes("'tags:=[\"x\"]'") && generate(r, "httpie").code.includes("'ok:=true'"));
  // Invalid JSON stays a raw string.
  const bad = generate(req(`curl -H 'Content-Type: application/json' -d '{oops' https://x.test`), "python-requests").code;
  assert.ok(bad.includes('data="{oops"'));
});

test("generator snapshots for key targets", () => {
  const r = req(`curl -X POST 'https://x.test/p' -H 'A: b' -u me:pw -d 'k=v' -L`);
  assert.equal(
    generate(r, "python-requests").code,
    `import requests\n\nheaders = {\n    "A": "b",\n}\n\nresponse = requests.request("POST", "https://x.test/p", headers=headers, data="k=v", auth=("me", "pw"))\nprint(response.status_code)\nprint(response.text)`,
  );
  const go = generate(r, "go").code;
  assert.ok(go.includes('http.NewRequest("POST", "https://x.test/p", strings.NewReader(`k=v`))'));
  assert.ok(go.includes('req.SetBasicAuth("me", "pw")'));
  assert.ok(!go.includes("CheckRedirect"));
  const php = generate(r, "php-curl").code;
  assert.ok(php.includes("CURLOPT_FOLLOWLOCATION => true") && php.includes("CURLOPT_USERPWD => 'me:pw'"));
  const cs = generate(r, "csharp").code;
  assert.ok(cs.includes('new HttpMethod("POST")') && cs.includes("TryAddWithoutValidation(\"Authorization\", \"Basic bWU6cHc=\")"));
  const ps = generate(r, "powershell").code;
  assert.ok(ps.includes("Invoke-WebRequest -Uri 'https://x.test/p' -Method POST"));
  assert.ok(generate(r, "rust").code.includes('reqwest::Method::from_bytes("POST".as_bytes())'));
  assert.ok(generate(r, "ruby").code.includes("Net::HTTP::Post.new(uri.request_uri)"));
  assert.ok(generate(r, "java").code.includes('.method("POST", HttpRequest.BodyPublishers.ofString("k=v"))'));
});

test("quoting and unicode survive in generated strings", () => {
  const r = req(`curl -H $'X-Name: caf\\u00e9 "q"' -d $'line1\\nline2 \\'x\\'' https://x.test`);
  assert.ok(generate(r, "js-fetch").code.includes('"X-Name": "café \\"q\\""'));
  assert.ok(generate(r, "js-fetch").code.includes('"line1\\nline2 \'x\'"'));
  assert.ok(generate(r, "php-curl").code.includes("'X-Name: café \"q\"'"));
  assert.ok(generate(r, "ruby").code.includes("request.body = 'line1\nline2 \\'x\\''"));
  assert.ok(generate(r, "powershell").code.includes("-Body 'line1\nline2 ''x'''"));
});

test("multipart output per language mentions form fields and files", () => {
  const r = req("curl -F a=1 -F f=@p.png https://x.test");
  assert.ok(generate(r, "js-fetch").code.includes("form.append(\"a\", \"1\")"));
  assert.ok(generate(r, "python-requests").code.includes('files = {\n    "f": open("p.png", "rb")'));
  assert.ok(generate(r, "go").code.includes('w.CreateFormFile("f", "p.png")'));
  assert.ok(generate(r, "php-curl").code.includes("new CURLFile('p.png')"));
  assert.ok(generate(r, "csharp").code.includes("MultipartFormDataContent"));
  assert.ok(generate(r, "rust").code.includes("multipart::Form::new()"));
  assert.ok(generate(r, "httpie").code.includes("--form") && generate(r, "httpie").code.includes("'f@p.png'"));
});

test("import from raw HTTP text and HAR entries", async () => {
  const { parseRawHttp, parseHar, harEntries, parseAny } = await import("./curlimport.ts");
  const raw = parseRawHttp("POST /api/items?x=1 HTTP/1.1\r\nHost: api.example.com\r\nContent-Type: application/json\r\nContent-Length: 9\r\n\r\n{\"a\":1}");
  assert.ok(raw.ok);
  if (raw.ok) {
    assert.equal(raw.request.url, "https://api.example.com/api/items?x=1");
    assert.deepEqual(raw.request.headers, [{ name: "Content-Type", value: "application/json" }]);
    assert.equal(raw.request.body?.kind === "raw" && raw.request.body.data, '{"a":1}');
  }
  assert.equal(parseRawHttp("GET /x HTTP/1.1").ok, false);
  const har = JSON.stringify({ log: { entries: [{ request: { method: "PUT", url: "https://h.test/r", headers: [{ name: ":authority", value: "h.test" }, { name: "X-A", value: "1" }], postData: { mimeType: "application/json", text: "{}" } } }] } });
  const h = parseHar(har);
  assert.ok(h.ok && h.request.method === "PUT" && h.request.headers.length === 1);
  assert.deepEqual(harEntries(har), [{ label: "PUT https://h.test/r" }]);
  assert.equal(parseHar("nope").ok, false);
  assert.equal(parseAny("curl https://x.test").kind, "curl");
  assert.equal(parseAny(har).kind, "har");
  assert.equal(parseAny("GET / HTTP/1.1\nHost: a.test").kind, "http");
});
