"use client";

import { useMemo, useState } from "react";
import { CodeBlock, CopyButton, Select, Toggle, useLocalState } from "#shared/ui";
import { redact, toCurl, type CurlRequest, type Header } from "../../lib/regexdesk/curl";
import { harEntries, parseAny } from "../../lib/regexdesk/curlimport";
import { TARGETS, generate, type Target } from "../../lib/regexdesk/curlgen";

const SAMPLE = `curl 'https://api.example.com/v1/orders?expand=items' \\
  -X POST \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer sk_test_12345' \\
  -b 'session=abc123' \\
  --data-raw '{"customer":"Ali","items":[{"sku":"A-1","qty":2}],"paid":true}' \\
  --compressed`;

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"];

export function Tool() {
  const [input, setInput] = useLocalState("regex-desk:curl", SAMPLE);
  const [target, setTarget] = useLocalState<Target>("regex-desk:curl-target", "python-requests");
  const [redactOn, setRedactOn] = useState(false);
  const [harIndex, setHarIndex] = useState(0);
  const [edit, setEdit] = useState<{ src: string; req: CurlRequest } | null>(null);

  const detected = useMemo(() => (input.trim() ? parseAny(input, harIndex) : null), [input, harIndex]);
  const entries = useMemo(() => (detected?.kind === "har" ? harEntries(input) : null), [detected, input]);
  const base = detected?.result.ok ? detected.result.request : null;
  const current = edit && edit.src === input + harIndex ? edit.req : base;
  const shown = current && redactOn ? redact(current) : current;
  const out = useMemo(() => (shown ? generate(shown, target) : null), [shown, target]);
  const curl = useMemo(() => (shown ? toCurl(shown) : ""), [shown]);

  const patch = (p: Partial<CurlRequest>) => {
    if (current) setEdit({ src: input + harIndex, req: { ...current, ...p } });
  };
  const setHeaders = (headers: Header[]) => patch({ headers });
  const groups = [...new Set(TARGETS.map((t) => t.group))];

  return (
    <div className="rd-stack">
      <div>
        <label className="rd-label" htmlFor="rdc-input">
          cURL command (also accepts a HAR file or raw HTTP request)
        </label>
        <textarea
          id="rdc-input"
          className="rd-textarea rd-mono"
          style={{ minHeight: 160 }}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setHarIndex(0);
          }}
          spellCheck={false}
          autoCapitalize="off"
          placeholder="curl https://example.com -H 'Accept: application/json'"
          aria-describedby="rdc-status"
        />
        <p className="tk-muted rd-small">
          In Chrome or Edge: DevTools, Network, right-click a request, Copy, then Copy as cURL (bash or cmd). Both formats work. Nothing you paste leaves this page, and the request is never sent.
        </p>
      </div>

      <div id="rdc-status" aria-live="polite">
        {detected && !detected.result.ok && (
          <p className="rd-notice is-bad" role="alert">
            {detected.result.error}
          </p>
        )}
        {entries && entries.length > 1 && (
          <Select label="HAR entry" value={String(harIndex)} onChange={(v) => setHarIndex(Number(v))} options={entries.map((e, i) => ({ value: String(i), label: `${i + 1}. ${e.label.slice(0, 90)}` }))} />
        )}
      </div>

      {current && out && (
        <>
          {[...current.warnings].map((w) => (
            <p key={w} className="rd-notice is-warn">
              {w}
            </p>
          ))}

          <section className="rd-stack" aria-label="Parsed request" style={{ gap: 12 }}>
            <h3 className="rd-label" style={{ margin: 0 }}>
              Parsed request (editable)
            </h3>
            <div className="rd-row" style={{ alignItems: "flex-end" }}>
              <div style={{ width: 150 }}>
                <Select label="Method" value={current.method} onChange={(v) => patch({ method: v })} options={(METHODS.includes(current.method) ? METHODS : [current.method, ...METHODS]).map((m) => ({ value: m, label: m }))} />
              </div>
              <div className="rd-grow" style={{ flexBasis: 320 }}>
                <label className="rd-label" htmlFor="rdc-url">
                  URL
                </label>
                <input id="rdc-url" className="rd-input rd-mono" value={current.url} onChange={(e) => patch({ url: e.target.value })} spellCheck={false} />
              </div>
            </div>

            <div>
              <div className="rd-between">
                <span className="rd-label" style={{ margin: 0 }}>
                  Headers ({current.headers.length})
                </span>
                <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm rd-btn" onClick={() => setHeaders([...current.headers, { name: "X-Header", value: "" }])}>
                  Add header
                </button>
              </div>
              <div className="rd-stack" style={{ gap: 8, marginTop: 8 }}>
                {current.headers.map((h, i) => (
                  <div key={i} className="rd-kv">
                    <input aria-label={`Header ${i + 1} name`} className="rd-input rd-mono" value={h.name} onChange={(e) => setHeaders(current.headers.map((x, j) => (j === i ? { ...x, name: e.target.value, implicit: false } : x)))} />
                    <input aria-label={`Header ${i + 1} value`} className="rd-input rd-mono" value={h.value} onChange={(e) => setHeaders(current.headers.map((x, j) => (j === i ? { ...x, value: e.target.value, implicit: false } : x)))} />
                    <div className="rd-kv-actions">
                      <button type="button" className="rd-icon-btn" aria-label={`Remove header ${i + 1}`} onClick={() => setHeaders(current.headers.filter((_, j) => j !== i))}>
                        ×
                      </button>
                    </div>
                  </div>
                ))}
                {current.headers.length === 0 && <p className="tk-muted rd-small">No headers.</p>}
              </div>
            </div>

            {current.body?.kind === "raw" && (
              <div>
                <label className="rd-label" htmlFor="rdc-body">
                  Body
                </label>
                <textarea
                  id="rdc-body"
                  className="rd-textarea rd-mono"
                  value={current.body.data}
                  onChange={(e) => patch({ body: { kind: "raw", data: e.target.value, fromFile: current.body?.kind === "raw" ? current.body.fromFile : false } })}
                  spellCheck={false}
                />
              </div>
            )}
            {current.body?.kind === "form" && (
              <div>
                <span className="rd-label">Multipart form fields</span>
                <ul className="rd-list">
                  {current.body.fields.map((f, i) => (
                    <li key={i} className="rd-item">
                      <code className="rd-mono">
                        {f.name} = {f.file ? `@${f.value}` : f.value}
                        {f.type ? ` (${f.type})` : ""}
                      </code>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="rd-row">
              <div className="rd-grow">
                <label className="rd-label" htmlFor="rdc-user">
                  Basic auth user
                </label>
                <input id="rdc-user" className="rd-input" value={current.user?.name ?? ""} onChange={(e) => patch({ user: e.target.value || current.user?.password ? { name: e.target.value, password: current.user?.password ?? "" } : null })} autoComplete="off" />
              </div>
              <div className="rd-grow">
                <label className="rd-label" htmlFor="rdc-pass">
                  Basic auth password
                </label>
                <input id="rdc-pass" className="rd-input" value={current.user?.password ?? ""} onChange={(e) => patch({ user: current.user || e.target.value ? { name: current.user?.name ?? "", password: e.target.value } : null })} autoComplete="off" />
              </div>
            </div>
            <div className="rd-row">
              <Toggle label="Follow redirects (-L)" checked={current.followRedirects} onChange={(v) => patch({ followRedirects: v })} />
              <Toggle label="Skip TLS verification (-k)" checked={current.insecure} onChange={(v) => patch({ insecure: v })} />
            </div>
            {current.notes.length > 0 && (
              <ul className="tk-muted rd-small">
                {current.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="rd-stack" aria-label="Generated code" style={{ gap: 12 }}>
            <div className="rd-row" style={{ alignItems: "flex-end" }}>
              <div className="rd-grow">
                <label className="rd-label" htmlFor="rdc-target">
                  Language
                </label>
                <select id="rdc-target" className="rd-select" value={target} onChange={(e) => setTarget(e.target.value as Target)}>
                  {groups.map((g) => (
                    <optgroup key={g} label={g}>
                      {TARGETS.filter((t) => t.group === g).map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <Toggle label="Redact tokens, cookies and passwords" checked={redactOn} onChange={setRedactOn} hint="Replaces secrets with placeholders before you copy or share." />
            </div>
            <CodeBlock code={out.code} language={TARGETS.find((t) => t.id === target)?.label} />
            {out.notes.map((n) => (
              <p key={n} className="rd-notice is-warn">
                {n}
              </p>
            ))}
          </section>

          <section className="rd-stack" aria-label="Rebuilt cURL" style={{ gap: 8 }}>
            <div className="rd-between">
              <span className="rd-label" style={{ margin: 0 }}>
                Rebuilt cURL command
              </span>
              <div className="rd-row">
                <CopyButton text={curl} />
                <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm rd-btn" onClick={() => setInput(curl)}>
                  Use as input
                </button>
              </div>
            </div>
            <pre className="rd-pre">{curl}</pre>
            <p className="tk-muted rd-small">
              This page never sends the request: browsers block most cross-origin calls (CORS) and running it would send your data elsewhere. To try a request, use a tool made for it, such as the API request builder in
              Apikit, or run the generated code yourself.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
