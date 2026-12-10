# Developer Code Converters (toolvanta-codeconvert.netlify.app)

Developer Code Converters is a set of 24 browser-only converters that turn one shape of code or data into another: a cURL command into fetch or Python, JSON into Zod, TypeScript, Go, Rust, Kotlin or Dart types, SQL into MongoDB or Prisma, HTML and SVG into JSX, and more. It is for web and mobile developers who paste a snippet, want correct, idiomatic output for their stack, and do not want to send API keys or company schemas to a server. This README is the build prompt: an AI agent given only this file must be able to finish the site to the standard described here.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-codeconvert.netlify.app |
| Category | C. Developer & Data |
| Sister projects | CSV Toolkit (csvbench.netlify.app, folder `apps/csvtoolkit`), JSON & Data Converter (jsonbench.netlify.app, folder `apps/jsonstudio`), Developer and Text Utilities (toolvanta-devutils.netlify.app), SEO Toolkit (seokit.netlify.app) |
| Local dev port | 4197 (`npm run dev`, `next dev -p 4197`) |
| Tools ready | 1 of 24 (cURL to fetch/axios/Python). The home tool, JSON to Zod schema, and 22 others are coming soon |
| Audience 1: frontend and full-stack developers | React, Next.js and Node developers who copy a request out of Chrome DevTools, need types for an API response, or move markup and styles between React, Tailwind and plain CSS |
| Audience 2: mobile developers | Flutter and Android developers who receive a JSON sample from a backend team and need a Dart model with `fromJson` or a Kotlin data class with kotlinx.serialization annotations in seconds |
| Audience 3: backend and data developers | Go, Rust and Python developers who need structs for a payload, move a schema from Prisma to Drizzle, translate SQL into a MongoDB query, or turn a CSV export into INSERT statements for a seed file |
| Audience 4: students and bootcamp learners | People in Lahore, Karachi, Islamabad and elsewhere learning a second language or framework, who learn by seeing the same request or model written two ways side by side |
| One-line promise | Paste code in one format, get clean, idiomatic code in another, side by side, without anything leaving your browser |

## 2. Prompt for the AI agent

You are building Developer Code Converters at toolvanta-codeconvert.netlify.app, a Next.js static-export site in the monorepo folder `.` (repo root). It holds 24 converters. One is finished (cURL to fetch/axios/Python at `/curl-to-fetch-axios-python/`); the other 23 are specified in section 3 of this README. Your goal is to finish every tool so that each one is the converter a developer bookmarks and returns to.

The users are developers in the middle of a task. They paste a cURL command copied from DevTools, a JSON response from a staging API, a `CREATE TABLE` from a migration, or a block of HTML from a design handoff. They want output that compiles first time in their language, follows that language's conventions (Go field tags, Rust serde attributes, Kotlin `@SerialName`, Dart `fromJson`), and tells them plainly about anything that could not be converted. Many of them paste private material: tokens, internal URLs, customer data. That is why nothing may leave the browser.

The standard to beat is the typical single-purpose converter site: one textarea in, one textarea out, an ad between them, no options, no warnings, output that needs hand fixing, and often a server round trip. Beat it with idiomatic output, explicit options for naming and nullability, honest warnings, a live side-by-side view, and a permalink-free privacy model.

Hard constraints:

- Browser only. No server, no uploads, no database, no paid API, no API routes or server actions. Parsers that are heavy (SQL, GraphQL, Excel, YAML, Prettier) load on demand, inside a Web Worker where the work can be long.
- Next.js with `output: "export"`. Page files stay server components that render the H1, intro, steps, FAQ and JSON-LD as HTML; the tool is a client island.
- English at the root plus 10 locales (`es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh`) as described in section 6. Code output is never translated; labels, explanations and warnings are.
- The visual identity in section 5: Syne headings, Fira Sans body, brand `#0891B2`, the split layout, and the "seam" divider. Replace the current Inter and Poppins setup in `app/layout.tsx`.
- The technical SEO in section 7 and the on-page SEO in section 8, word for word where titles and descriptions are given.
- The quality bar in section 9: no vibe-coded copy or design, typed pure converters in `lib/` with unit tests built from real inputs.

Order of work:

1. Apply the identity and the shared split-pane tool shell (input, seam, output, warnings strip, options drawer).
2. Move the finished cURL tool onto that shell without losing any feature listed in section 3.
3. Build the converters in the build order at the end of section 3, marking each `ready: true` only when its tests pass and its page content is written.
4. Add the 10 locales, then the SEO items, then run the bundle check and Lighthouse.
5. Tick every box in section 10.

## 3. Tools and features

| # | Tool | Route | Status | Priority |
|---|---|---|---|---|
| 1 | JSON to Zod schema | `/` | Coming soon | P1 |
| 2 | cURL to fetch/axios/Python | `/curl-to-fetch-axios-python/` | Finished | P1 (upgrade) |
| 3 | Tailwind-CSS converter | `/tailwind-css-converter/` | Coming soon | P2 |
| 4 | CSV to SQL INSERT | `/csv-to-sql-insert/` | Coming soon | P1 |
| 5 | CSV to Markdown table | `/csv-to-markdown-table/` | Coming soon | P2 |
| 6 | JSON to TypeScript interfaces | `/json-to-typescript-interfaces/` | Coming soon | P1 |
| 7 | YAML-JSON converter with validation | `/yaml-json-converter-with-validation/` | Coming soon | P1 |
| 8 | TOML-JSON converter | `/toml-json-converter/` | Coming soon | P3 |
| 9 | XML to JSON | `/xml-to-json/` | Coming soon | P2 |
| 10 | JSON to Go struct | `/json-to-go-struct/` | Coming soon | P1 |
| 11 | JSON to Rust struct | `/json-to-rust-struct/` | Coming soon | P2 |
| 12 | JSON to Kotlin data class | `/json-to-kotlin-data-class/` | Coming soon | P2 |
| 13 | JSON to Dart model | `/json-to-dart-model/` | Coming soon | P1 |
| 14 | SQL to MongoDB query | `/sql-to-mongodb-query/` | Coming soon | P2 |
| 15 | MongoDB query to SQL | `/mongodb-query-to-sql/` | Coming soon | P3 |
| 16 | Prisma to Drizzle converter | `/prisma-to-drizzle-converter/` | Coming soon | P2 |
| 17 | Mongoose schema to Zod | `/mongoose-schema-to-zod/` | Coming soon | P3 |
| 18 | GraphQL to TypeScript types | `/graphql-to-typescript-types/` | Coming soon | P2 |
| 19 | HTML to JSX | `/html-to-jsx/` | Coming soon | P1 |
| 20 | CSS to styled-components | `/css-to-styled-components/` | Coming soon | P3 |
| 21 | Bootstrap to Tailwind | `/bootstrap-to-tailwind/` | Coming soon | P3 |
| 22 | SQL to Prisma schema | `/sql-to-prisma-schema/` | Coming soon | P2 |
| 23 | SVG to React/JSX | `/svg-to-react-jsx/` | Coming soon | P1 |
| 24 | Excel to JSON | `/excel-to-json/` | Coming soon | P2 |

Shared rules for every coming-soon converter below, so each spec only lists what differs:

- **Shared shell:** input pane on the start side, output pane on the end side, live conversion on a 250 ms debounce, a warnings strip under the output, an options drawer, Copy, Download (with the correct file extension), Swap (for two-way tools), Clear and Load example.
- **Shared privacy note:** the input never leaves the browser. Only the last input (capped at 200 KB) and the options are saved in `localStorage` under `codeconvert:<tool-slug>:input` and `codeconvert:<tool-slug>:options`, cleared by the Reset button. Inputs over 200 KB are processed but not saved, and the page says so.
- **Shared size limits:** inputs up to 5 MB are converted in a Web Worker with a progress line; above 5 MB the tool asks for confirmation first, and above 50 MB it refuses with a clear message.

### 3.1 JSON to Zod schema (`/`)

The home tool. Paste JSON, get a Zod schema plus the inferred TypeScript type.

- **Default flow:** a sample order payload (id, customer, items array, PKR total, optional coupon) is loaded. The output shows `export const OrderSchema = z.object({...})` and `export type Order = z.infer<typeof OrderSchema>`.
- **Inputs and controls:** JSON input (also accepts JSON Lines: first 500 lines are merged); root name (default `Root`, PascalCase enforced); Zod version target (`v3` or `v4`, default `v4`, changes `z.string().email()` versus `z.email()` style); strict objects (off, `.strict()`), optional strategy (`.optional()`, `.nullable()`, `.nullish()`); detect formats (on: email, URL, UUID, ISO date-time, IPv4); string date handling (`z.string().datetime()` or `z.coerce.date()`); integer detection (on: `z.number().int()`); split nested objects into named schemas (on) or inline (off); export style (`export const` or no export).
- **Outputs:** schema code, inferred type line, a "Fields" table (path, detected type, optional because missing in N of M samples). Copy, download `.ts`.
- **Advanced options:** enum detection when an array of objects repeats a string field with 2 to 12 distinct values across at least 10 samples (off by default); `.describe()` from a key-to-comment map; camelCase transforms with `.transform()` disabled by default.
- **Validation and edge cases:** invalid JSON shows line and column with the offending character highlighted; empty arrays become `z.array(z.unknown())` with a warning; mixed-type arrays become `z.union([...])`; keys that are not valid identifiers are quoted; `__proto__` keys are kept as data, never assigned; numbers beyond `Number.MAX_SAFE_INTEGER` trigger a warning to use `z.bigint()` or string; top-level arrays produce `z.array(ItemSchema)`; depth over 64 stops with a message.
- **Presets and examples:** courier tracking response, a Flutter app login response, a paginated list with `next` cursor, a GeoJSON feature, a webhook payload with nullable fields.
- **Formula or method:** walk the value tree, merge types across array samples (union of keys, a key is optional when absent in any sample, nullable when any sample is `null`), then print. Follow the Zod documentation for the chosen major version; verify method names against the current Zod docs before launch.

### 3.2 cURL to fetch/axios/Python (`/curl-to-fetch-axios-python/`) - Finished

Existing features (from `app/curl-to-fetch-axios-python/Tool.tsx` and `lib/regexdesk/`):

**Input**

- Paste a cURL command (bash, one line, or Windows cmd with carets, including Chrome and Edge "Copy as cURL"), a HAR file, or a raw HTTP request (first line such as `GET /path HTTP/1.1`). The format is detected automatically. Raw HTTP without a Host header gives a clear error; https is assumed otherwise.
- A HAR file with several entries shows a dropdown to choose the request.
- Understands `-X`, `-H`, `-d`, `--data-raw`, `--data-binary`, `--data-urlencode`, `--json`, `-F` and `--form-string` (multipart), `-u`, `-b`, `-A`, `-e`, `-T`, `--url`, `-L`, `-k`, `--compressed`, `-G` and `-I`; ANSI-C `$'...'` quoting, quoted and escaped arguments, clustered short options and `curl.exe`. Flags that do not change the request (`-s`, `-v`, `-i`, `-o`, `--max-time`, `--proxy` and similar) are accepted and noted.
- Warnings and notes for what cannot be converted: unsupported options, only the first URL converted, body or headers read from a file, a missing URL scheme (http:// is added), conflicting `-F` and `-d`, digest and NTLM auth (sent as Basic where supported), a user without a password.
- The command and chosen target persist in `localStorage` under `regex-desk:curl` and `regex-desk:curl-target`.

**Editable parsed request**

- Edit the method, URL, every header (add, rename, remove), the raw body, Basic auth user and password, and the Follow redirects and Skip TLS verification switches. Code regenerates live. Multipart fields are listed read-only.

**Output**

- 15 targets in 11 language groups: JavaScript (fetch, axios), Python (requests, httpx), Node.js (https module, undici), Go (net/http), PHP (curl, Guzzle), Java (HttpClient), C# (HttpClient), Ruby (Net::HTTP), Rust (reqwest), PowerShell and HTTPie. Each result has a copyable code block and per-language notes.
- A rebuilt cURL command from the edited request, with Copy and "Use as input".
- A Redact switch replaces Authorization, Cookie, API-key, auth-token and CSRF header values, Basic auth passwords and secret query parameters (token, api_key, secret, password, signature and similar) with placeholders before copying.

**Tests:** 19 tests in `lib/regexdesk/curl.test.ts` cover tokenising, Windows carets, Chrome copies, `-G`, multipart, redaction, round trips, every target for GET, JSON, form and multipart requests, unicode in strings, and HAR and raw HTTP import.

**Privacy:** the request is never sent. Parsing and code generation run in the browser.

**Upgrades:**

1. Move the storage keys to `codeconvert:curl-to-fetch-axios-python:input` and `:target`, migrating old `regex-desk:*` values once on first load, then deleting them.
2. Add Dart (`http` package) and Kotlin (OkHttp) targets, since mobile developers are a core audience here; add tests for each.
3. Add a "Generate types from response" hand-off: paste a sample response under the request and send it to JSON to TypeScript, Zod, Go or Dart with one click, carrying the root name from the URL path.
4. Show the redaction diff: highlight which values the Redact switch replaced, so users can see nothing secret is left.
5. Add `async`/`await` versus promise style for JavaScript, and `async with httpx.AsyncClient()` for Python.
6. Accept PowerShell `Invoke-WebRequest` and `fetch(...)` snippets as input (reverse conversion), with warnings for features that do not map.
7. Put the language tabs in a keyboard-navigable tablist (arrow keys, Home, End) and remember the last 3 targets as quick chips.

### 3.3 Tailwind-CSS converter (`/tailwind-css-converter/`)

Two-way: Tailwind classes to plain CSS, and CSS declarations to Tailwind classes.

- **Default flow:** the example `class="flex items-center gap-4 rounded-lg bg-white px-4 py-2 shadow-sm md:px-6 hover:bg-slate-50"` shows the equivalent CSS with the `md` media query and `:hover` rule.
- **Inputs and controls:** direction (Classes to CSS, CSS to classes); Tailwind version (`v4` default, `v3`); root font size for rem to px display (default 16 px, 10 to 24); breakpoint set (Tailwind defaults, or custom list of name and min-width in px); output selector name (default `.element`); show px comments (on).
- **Outputs:** CSS grouped by base, responsive and state variants; for CSS to classes, a class string plus a table of declarations that had no exact match and the arbitrary value used (for example `mt-[13px]`). Copy and download `.css` or `.txt`.
- **Advanced options:** prefer arbitrary values versus nearest scale value (nearest only when within 1 px, with a warning); custom theme tokens pasted as a v4 `@theme` block or v3 `theme.extend` JSON.
- **Validation and edge cases:** unknown classes are listed, not dropped; conflicting classes (`p-2 p-4`) are flagged with which one wins; `!important` modifiers; negative values (`-mt-2`); `calc()` and CSS variables become arbitrary values; shorthand properties (`margin: 4px 8px`) expand to `my-1 mx-2`.
- **Presets and examples:** card, navbar, centred hero, form input with focus ring, grid of three columns.
- **Formula or method:** a class-to-declaration map generated at build time from the pinned Tailwind default theme and utility definitions, stored as JSON in `lib/tailwind/`. Record the Tailwind version and date the map was generated; regenerate and verify against the official Tailwind docs before launch and on each major release.

### 3.4 CSV to SQL INSERT (`/csv-to-sql-insert/`)

- **Default flow:** a sample `products.csv` (sku, name, price_pkr, stock, created_at) produces a `CREATE TABLE` and batched `INSERT` statements for PostgreSQL.
- **Inputs and controls:** CSV paste or file (`.csv`, `.tsv`, `.txt`); delimiter (auto, comma, semicolon, tab, pipe); header row (on); table name (from file name, sanitised to snake_case); dialect (PostgreSQL, MySQL, SQLite, SQL Server); rows per INSERT (1 to 1000, default 100); include CREATE TABLE (on); type inference (on: INTEGER, BIGINT, NUMERIC, BOOLEAN, DATE, TIMESTAMP, TEXT); empty cell as `NULL` or `''`.
- **Outputs:** SQL text with a summary line (rows, columns, statements); a column table where each inferred type can be overridden; download `.sql`.
- **Advanced options:** `ON CONFLICT DO NOTHING` / `INSERT IGNORE` / `INSERT OR IGNORE`; wrap in a transaction; identifier quoting style per dialect; column rename map.
- **Validation and edge cases:** rows with too many or too few fields are reported by line number; quotes inside values are escaped per dialect (`''`); a UTF-8 BOM is stripped; numbers with thousand separators (`1,250`) or locale decimals (`1.250,50`) are detected and the user is asked which format applies; leading zeros (`03001234567`) keep the column as TEXT; dates in `DD/MM/YYYY` are converted only after the user confirms the order.
- **Presets and examples:** product list in PKR, student marks sheet, city list with Urdu names to check UTF-8, an export with a semicolon delimiter.
- **Formula or method:** RFC 4180 CSV parsing (Papa Parse in a worker for files over 1 MB), per-column type inference by the narrowest type that fits every non-empty value. Dialect quoting rules follow each database's official documentation.

### 3.5 CSV to Markdown table (`/csv-to-markdown-table/`)

- **Default flow:** a small release-notes CSV becomes a GitHub-flavoured Markdown table with aligned pipes and a live rendered preview.
- **Inputs and controls:** CSV paste or file; delimiter (auto); header row (on; when off, header cells are generated as "Column 1..."); alignment per column (left, centre, right, auto right for numeric columns); pad columns for readable source (on); escape pipes (on).
- **Outputs:** Markdown source and an HTML preview; copy Markdown, copy HTML, download `.md`.
- **Advanced options:** wrap code-like cells in backticks; turn URLs into links; maximum column width with truncation and an ellipsis (off).
- **Validation and edge cases:** pipes and backslashes inside cells; line breaks inside quoted cells become `<br>`; ragged rows are padded with empty cells and reported; very wide tables (over 12 columns) show a warning that GitHub will scroll them; Arabic and Urdu cells keep their text direction in the preview.
- **Presets and examples:** changelog, API endpoint list, a comparison of three plans.
- **Formula or method:** CommonMark plus GitHub Flavored Markdown table extension rules, as published in the GFM specification.
- **Note:** CSV Toolkit (csvbench) covers CSV cleaning; this tool is for docs output only and links there for cleaning.

### 3.6 JSON to TypeScript interfaces (`/json-to-typescript-interfaces/`)

- **Default flow:** the sample API response becomes `interface` declarations, one per nested object, named from keys.
- **Inputs and controls:** JSON input; root name (`Root`); `interface` or `type`; optional fields as `?` or `| undefined`; `null` as `| null` (on); `readonly` (off); arrays as `T[]` or `Array<T>`; export (on); naming of nested types (PascalCase key, or parent plus key).
- **Outputs:** TypeScript code, copy, download `.ts`; a "Send to Zod" button carrying the input to the home tool.
- **Advanced options:** merge identical shapes into one type (on); string literal unions for low-cardinality fields (off); add JSDoc with an example value (off).
- **Validation and edge cases:** same as JSON to Zod, plus name collisions (two different `Item` shapes become `Item` and `Item2` with a warning); reserved words as keys are quoted.
- **Presets and examples:** GitHub-style repo object, paginated list, a payment webhook with nullable fields.
- **Formula or method:** the same shared inference engine as tool 1 (`lib/infer/`), printed by a TypeScript printer. JSON & Data Converter (jsonbench) has a multi-language "JSON to Types" tool; this page goes deeper on TypeScript-only options and links to it for other languages.

### 3.7 YAML-JSON converter with validation (`/yaml-json-converter-with-validation/`)

- **Default flow:** a GitHub Actions workflow YAML converts to JSON; Swap turns JSON back into YAML.
- **Inputs and controls:** direction (YAML to JSON, JSON to YAML); YAML version (1.2 default, 1.1 for older tools); indentation (2 or 4 spaces); JSON indentation (2, 4, tab, minified); multi-document handling (array of documents, or first document only); sort keys (off).
- **Outputs:** converted text, a validation panel listing errors with line and column, and a document outline tree. Copy, download `.json` or `.yaml`.
- **Advanced options:** keep comments when going YAML to YAML through the formatter; resolve anchors and aliases (on) or keep them; validate against a JSON Schema pasted by the user (Ajv, loaded on demand).
- **Validation and edge cases:** tabs used for indentation; duplicate keys (error, with both line numbers); the "Norway problem" in YAML 1.1 where `NO` becomes `false`, shown as a warning; strings like `012` and `1e3` that change meaning; very large integers; billion-laughs style alias expansion capped at 10,000 nodes.
- **Presets and examples:** Docker Compose file, GitHub Actions workflow, Kubernetes Deployment, OpenAPI fragment.
- **Formula or method:** YAML 1.2 specification via the `yaml` npm package; JSON per RFC 8259.

### 3.8 TOML-JSON converter (`/toml-json-converter/`)

- **Default flow:** a `Cargo.toml` with dependencies and features becomes JSON; Swap goes back.
- **Inputs and controls:** direction; JSON indentation; date-time output (ISO string, or `{ "$date": ... }` wrapper); TOML output style (inline tables for small objects on or off).
- **Outputs:** converted text, error list with line and column, copy and download `.toml` or `.json`.
- **Advanced options:** keep integer precision as strings for values above 2^53.
- **Validation and edge cases:** redefined tables, mixed-type arrays (allowed in TOML 1.0), local dates without time zone, `inf` and `nan` (no JSON equivalent: shown as strings with a warning), `null` in JSON (TOML has none: the key is dropped with a warning).
- **Presets and examples:** `Cargo.toml`, `pyproject.toml`, `netlify.toml`, Hugo config.
- **Formula or method:** TOML 1.0.0 specification, parsed with a spec-compliant parser such as `smol-toml`.

### 3.9 XML to JSON (`/xml-to-json/`)

- **Default flow:** an RSS feed sample becomes JSON with attributes under `@_` keys.
- **Inputs and controls:** XML paste or file; attribute prefix (`@_`, `@`, `$`, or group under `attributes`); text node key (`#text`); always make arrays for repeated elements (on) or only when repeated; trim whitespace (on); parse numbers and booleans (off by default, to avoid changing IDs).
- **Outputs:** JSON, copy, download `.json`, and a tree view of the XML.
- **Advanced options:** keep namespaces or strip prefixes; CDATA as plain text; force-array list by element name.
- **Validation and edge cases:** malformed XML with line and column; DOCTYPE with entity declarations is refused (no external entity loading, ever); mixed content (text between child elements); large files streamed in a worker.
- **Presets and examples:** RSS feed, SOAP response, Android `strings.xml`, a sitemap.
- **Formula or method:** XML 1.0 via the browser `DOMParser` or `fast-xml-parser`, with conventions documented on the page. Link to jsonbench for JSON to XML.

### 3.10 JSON to Go struct (`/json-to-go-struct/`)

- **Default flow:** sample JSON becomes Go structs with `json:"..."` tags and exported PascalCase fields, with common initialisms (`ID`, `URL`, `HTTP`).
- **Inputs and controls:** root type name; inline nested structs or separate types (separate by default); `omitempty` on optional fields (on); pointer for nullable fields (on); package name line (off, or `package models`); number type (`float64` default, `int64` when all samples are integers).
- **Outputs:** Go code formatted to gofmt style, copy, download `.go`.
- **Advanced options:** add `yaml` and `bson` tags; `time.Time` for ISO date-time strings; `json.RawMessage` for mixed arrays.
- **Validation and edge cases:** keys starting with digits (`3d_model` becomes `Field3dModel`); duplicate Go names after case conversion; empty objects (`struct{}` or `map[string]any`); mixed-type arrays (`[]any` with warning).
- **Presets and examples:** courier tracking, GitHub event, Stripe-style webhook shape written generically.
- **Formula or method:** Go naming per Effective Go and the Go Code Review Comments initialisms list.

### 3.11 JSON to Rust struct (`/json-to-rust-struct/`)

- **Default flow:** sample JSON becomes `#[derive(Debug, Serialize, Deserialize)]` structs with `#[serde(rename_all = "camelCase")]` when keys are camelCase.
- **Inputs and controls:** root name; derives (Debug, Clone, PartialEq, Default, Serialize, Deserialize); visibility (`pub` on); `Option<T>` for nullable or missing fields (on); number type (`i64`, `u64`, `f64` inferred); `rename_all` detection (on).
- **Outputs:** Rust code, copy, download `.rs`.
- **Advanced options:** `#[serde(default)]` on optional fields; `chrono::DateTime<Utc>` for ISO strings; `serde_json::Value` for unknown shapes.
- **Validation and edge cases:** Rust keywords as keys (`type` becomes `r#type` or `kind` with `#[serde(rename = "type")]`); snake_case collisions; integers above `i64::MAX`.
- **Presets and examples:** API config, game save file, Cargo-like metadata.
- **Formula or method:** serde attribute behaviour as documented at serde.rs.

### 3.12 JSON to Kotlin data class (`/json-to-kotlin-data-class/`)

- **Default flow:** sample JSON becomes `@Serializable data class` declarations with `@SerialName` where names change.
- **Inputs and controls:** root name; library (kotlinx.serialization default, Moshi, Gson); `val` or `var`; nullable types with `= null` defaults (on); package line; one file or nested classes.
- **Outputs:** Kotlin code, copy, download `.kt`.
- **Advanced options:** `@JsonClass(generateAdapter = true)` for Moshi; `List` versus `ArrayList`; enum class generation for low-cardinality strings (off).
- **Validation and edge cases:** Kotlin keywords (`object`, `in`, `is`) are backtick-escaped or renamed; numbers that switch between int and double across samples become `Double` with a warning.
- **Presets and examples:** login response for an Android app, a product list with PKR prices, a weather API response.
- **Formula or method:** official kotlinx.serialization, Moshi and Gson documentation for annotation names.

### 3.13 JSON to Dart model (`/json-to-dart-model/`)

- **Default flow:** sample JSON becomes Dart classes with `final` fields, a constructor, `fromJson` and `toJson`, null-safe.
- **Inputs and controls:** root name; style (plain hand-written methods default, `json_serializable` annotations, `freezed`); required versus optional named parameters; `copyWith` (on); `==` and `hashCode` (off).
- **Outputs:** Dart code, copy, download `.dart`; for `json_serializable` and `freezed`, the `part` lines and the `build_runner` command to run.
- **Advanced options:** `DateTime.parse` for ISO strings; `num` versus `int`/`double`; list of nested models via `List<Item>.from(json['items'].map(...))`.
- **Validation and edge cases:** keys that are Dart reserved words; `snake_case` to `camelCase` with `@JsonKey(name: ...)`; null in arrays.
- **Presets and examples:** Flutter login response, a cart with items, a paginated news feed.
- **Formula or method:** Dart null safety and Effective Dart naming; `json_serializable` and `freezed` behaviour per their pub.dev documentation.

### 3.14 SQL to MongoDB query (`/sql-to-mongodb-query/`)

- **Default flow:** `SELECT name, city FROM customers WHERE city = 'Lahore' AND orders > 5 ORDER BY name LIMIT 20` becomes `db.customers.find({ city: "Lahore", orders: { $gt: 5 } }, { name: 1, city: 1, _id: 0 }).sort({ name: 1 }).limit(20)`.
- **Inputs and controls:** SQL input (SELECT, plus simple UPDATE and DELETE); output style (mongosh shell, Node.js driver, PyMongo); use `find` when possible or always `aggregate`.
- **Outputs:** query code, a clause-by-clause mapping table (WHERE to `$match`, GROUP BY to `$group` and so on), copy.
- **Advanced options:** `LIKE` to `$regex` with anchoring, case-insensitive flag; `JOIN` to `$lookup` with `$unwind` (single equi-join only).
- **Validation and edge cases:** unsupported clauses (window functions, subqueries in WHERE, multi-table joins) are named in a warning rather than guessed; `IN`, `BETWEEN`, `IS NULL`; `COUNT(*)` with `GROUP BY` and `HAVING`.
- **Presets and examples:** simple filter, group by city with count, join orders to customers, update stock.
- **Formula or method:** SQL parsed with `node-sql-parser` in a worker; operator mapping follows the MongoDB manual's SQL to aggregation mapping chart.

### 3.15 MongoDB query to SQL (`/mongodb-query-to-sql/`)

- **Default flow:** the reverse of the example above.
- **Inputs and controls:** mongosh `find(...)` or `aggregate([...])` text, or a JSON filter object; collection name if not in the text; SQL dialect (PostgreSQL, MySQL).
- **Outputs:** SQL, mapping table, copy.
- **Advanced options:** treat embedded documents as JSON columns (`data->>'city'` in PostgreSQL) or as flattened column names (`city`).
- **Validation and edge cases:** relaxed JSON input (unquoted keys, single quotes, `ObjectId("...")`, `ISODate("...")`) is accepted; `$elemMatch`, `$text`, `$geoNear` and arrays-of-arrays produce warnings; unknown stages are listed.
- **Presets and examples:** `$match` plus `$group`, `$lookup` join, date range on `createdAt`.
- **Formula or method:** the same MongoDB mapping chart, in reverse.

### 3.16 Prisma to Drizzle converter (`/prisma-to-drizzle-converter/`)

- **Default flow:** a `schema.prisma` with User, Post and a relation becomes a Drizzle `schema.ts` for PostgreSQL with `pgTable`, column builders and `relations()`.
- **Inputs and controls:** Prisma schema input; target driver (PostgreSQL, MySQL, SQLite; default from the `datasource` provider); naming of exported tables (camelCase plural default); include relations (on); include indexes and unique constraints (on).
- **Outputs:** Drizzle TypeScript code, imports at the top, a mapping table of models to tables and attributes to column builders; copy and download `schema.ts`.
- **Advanced options:** `@map` and `@@map` honoured as table and column names; enums to `pgEnum`; `@default(now())`, `@default(uuid())`, `@default(cuid())` mapped with warnings where Drizzle needs a `$defaultFn`.
- **Validation and edge cases:** implicit many-to-many relations (a join table is generated with a warning); composite IDs; `Unsupported(...)` types; multiple schema files.
- **Presets and examples:** blog, e-commerce orders with enums, multi-tenant with composite keys.
- **Formula or method:** Prisma schema parsed with a Prisma AST parser; mapping follows the official Prisma schema reference and Drizzle column type docs, which must be rechecked before launch.

### 3.17 Mongoose schema to Zod (`/mongoose-schema-to-zod/`)

- **Default flow:** a `new Schema({...})` block with `required`, `enum`, `min`, `max` and nested arrays becomes a Zod schema.
- **Inputs and controls:** Mongoose schema JavaScript or TypeScript text; Zod version; `_id` as string (`z.string()`) or a 24-hex regex (default); timestamps option adds `createdAt` and `updatedAt`.
- **Outputs:** Zod code and inferred type; copy.
- **Advanced options:** `ref` fields as ID strings or nested schemas when both are present in the input.
- **Validation and edge cases:** the input is parsed as code text, never executed; custom validators and getters cannot convert and are listed; `Schema.Types.Mixed` becomes `z.unknown()`.
- **Presets and examples:** user model, product with variants, order with status enum.
- **Formula or method:** Mongoose SchemaType options from the Mongoose docs, mapped to Zod refinements.

### 3.18 GraphQL to TypeScript types (`/graphql-to-typescript-types/`)

- **Default flow:** an SDL schema with types, enums and inputs becomes TypeScript types; an optional operation pane produces result types for a query.
- **Inputs and controls:** schema SDL; optional operation document; scalars map (`DateTime: string`, `ID: string`); `Maybe<T>` style or `T | null`; enums as TypeScript `enum` or string union (union default).
- **Outputs:** TypeScript code, copy, download `.ts`.
- **Advanced options:** `__typename` fields; immutable types; avoid optionals.
- **Validation and edge cases:** syntax errors with line and column; unknown types referenced in the operation; fragments and interfaces; introspection JSON pasted instead of SDL is detected and converted.
- **Presets and examples:** a small shop schema, a GitHub-like schema fragment.
- **Formula or method:** parsing and validation with the reference `graphql` package, loaded on demand.

### 3.19 HTML to JSX (`/html-to-jsx/`)

- **Default flow:** an HTML snippet with `class`, `for`, inline `style`, comments and `<img>` becomes a JSX component.
- **Inputs and controls:** HTML input; wrap as component (on, name `Component`); component style (function, arrow); TypeScript (on, `.tsx`); self-close void elements (on); inline styles to objects (on).
- **Outputs:** JSX code, copy, download `.jsx` or `.tsx`, and a list of changes made (e.g. "12 `class` attributes renamed").
- **Advanced options:** convert `<a href>` to Next.js `Link`; convert `<img>` to `next/image` with a warning that width and height are needed; Tailwind class sorting hand-off.
- **Validation and edge cases:** `on*` inline handlers are removed with a warning; `<script>` blocks are removed; SVG attributes (`stroke-width` to `strokeWidth`); `aria-*` and `data-*` kept as-is; HTML comments become `{/* */}`; multiple root elements wrapped in a fragment; `&nbsp;` entities kept.
- **Presets and examples:** a Bootstrap card, a pasted email signature, a form with labels.
- **Formula or method:** parse with `DOMParser`, map attributes using React's DOM attribute list documented on react.dev.

### 3.20 CSS to styled-components (`/css-to-styled-components/`)

- **Default flow:** a block of CSS with three class rules becomes three `styled.div` components with nested `&:hover`.
- **Inputs and controls:** CSS input; library (styled-components, Emotion `styled`); element per rule (div default, editable per row); TypeScript props interface (off); transient props (`$variant`) for modifier classes (on).
- **Outputs:** component code, copy.
- **Advanced options:** object syntax output; `css` helper for shared rules.
- **Validation and edge cases:** media queries nested inside the component; `@keyframes` to `keyframes` helper; global selectors to `createGlobalStyle`; descendant selectors across components flagged.
- **Presets and examples:** button with variants, card, nav.
- **Formula or method:** CSS parsed with PostCSS in the browser.

### 3.21 Bootstrap to Tailwind (`/bootstrap-to-tailwind/`)

- **Default flow:** Bootstrap 5 markup for a navbar and card becomes the same markup with Tailwind classes.
- **Inputs and controls:** HTML or class string; Bootstrap version (5 default, 4); Tailwind version (v4 default, v3); keep unknown classes (on).
- **Outputs:** converted markup, a per-class mapping table, and a list of components that need JavaScript (modals, dropdowns, carousels) with a note.
- **Advanced options:** map Bootstrap spacing scale exactly using arbitrary values or nearest Tailwind step.
- **Validation and edge cases:** grid (`row`, `col-md-6`) to flex or grid utilities; `btn btn-primary` to a composed utility string; `d-none d-md-block` responsive display.
- **Presets and examples:** navbar, pricing cards, a form.
- **Formula or method:** a hand-written mapping table in `lib/bootstrap/map.ts`, based on Bootstrap 5.3 and Tailwind documentation; recheck before launch.

### 3.22 SQL to Prisma schema (`/sql-to-prisma-schema/`)

- **Default flow:** `CREATE TABLE` statements for users, orders and order_items become Prisma models with relations.
- **Inputs and controls:** SQL DDL; dialect (PostgreSQL, MySQL, SQLite); model naming (PascalCase singular with `@@map`); field naming (camelCase with `@map`).
- **Outputs:** `schema.prisma` text with a `datasource` and `generator` block, copy, download.
- **Advanced options:** native type attributes (`@db.VarChar(255)`); enums from `CHECK (status IN (...))`.
- **Validation and edge cases:** foreign keys declared with `ALTER TABLE` later in the file; composite primary keys; tables without a primary key (Prisma needs one: warning plus `@@ignore` suggestion); unsupported column types.
- **Presets and examples:** a school database (students, classes, fees), an online shop.
- **Formula or method:** DDL parsed with `node-sql-parser`; types mapped per the Prisma database type reference.

### 3.23 SVG to React/JSX (`/svg-to-react-jsx/`)

- **Default flow:** an icon SVG becomes a typed React component that accepts `SVGProps<SVGSVGElement>` and `size`, with `currentColor` fills.
- **Inputs and controls:** SVG paste or file (`.svg` up to 2 MB); component name (from file name); TypeScript (on); replace fill and stroke colours with `currentColor` (on); remove width and height, keep `viewBox` (on); optimise with SVGO preset (on).
- **Outputs:** component code, live preview at 16, 24 and 48 px on light and dark, bytes before and after; copy, download `.tsx`.
- **Advanced options:** `title` prop for accessible icons, `aria-hidden` default; React Native SVG output.
- **Validation and edge cases:** `<script>` and `on*` attributes are stripped; external `href` references are warned; duplicate `id` values are prefixed to avoid clashes when many icons share a page; `style` strings become objects.
- **Presets and examples:** a stroke icon, a two-colour logo, a flag.
- **Formula or method:** SVGO loaded on demand in a worker; attribute renaming as for HTML to JSX.

### 3.24 Excel to JSON (`/excel-to-json/`)

- **Default flow:** dropping an `.xlsx` shows its sheets; the first sheet becomes an array of objects keyed by the header row.
- **Inputs and controls:** file (`.xlsx`, `.xls`, `.ods`, `.csv`, up to 50 MB); sheet picker; header row number (default 1); range (e.g. `A1:F200`); output shape (array of objects, array of arrays, object keyed by a chosen column); date handling (ISO string default, Excel serial number); empty cells (omit key, `null`, `""`).
- **Outputs:** JSON with a table preview of the first 100 rows, copy, download `.json`, and a link to jsonbench for further editing.
- **Advanced options:** all sheets as `{ sheetName: rows }`; formulas output as values (default) or formula text; merged header cells.
- **Validation and edge cases:** password-protected files give a clear message (no attempt to break them); the 1900 date system leap-year bug and the 1904 date system; numbers stored as text; Urdu and Arabic sheet names; hidden sheets listed and marked.
- **Presets and examples:** a marks sheet, a stock list with PKR prices, an attendance register.
- **Formula or method:** parsed with SheetJS Community Edition from its official distribution, in a worker; check the licence and version before launch.

### Build order

Highest search demand and lowest effort first:

1. JSON to TypeScript interfaces and JSON to Zod (home): one shared inference engine (`lib/infer/`) powers both.
2. HTML to JSX and SVG to React/JSX: one shared attribute mapper.
3. JSON to Go, Dart, Kotlin and Rust: printers on the same inference engine.
4. YAML-JSON converter, then TOML-JSON and XML to JSON.
5. CSV to SQL INSERT and CSV to Markdown table: one shared CSV reader.
6. Excel to JSON.
7. SQL to MongoDB, MongoDB to SQL, SQL to Prisma: one shared SQL parser worker.
8. Prisma to Drizzle, GraphQL to TypeScript, Mongoose to Zod.
9. Tailwind-CSS converter, Bootstrap to Tailwind, CSS to styled-components.

## 4. UI and UX

**Home page.** The H1 and the JSON to Zod converter sit at the top, full width, so the home page works as a tool. Below it, the 24 tools are grouped into five named groups, each a row of cards:

- **Types from JSON:** JSON to Zod, TypeScript, Go, Rust, Kotlin, Dart.
- **Requests and APIs:** cURL converter, GraphQL to TypeScript.
- **Data formats:** YAML-JSON, TOML-JSON, XML to JSON, Excel to JSON, CSV to SQL INSERT, CSV to Markdown.
- **Databases and schemas:** SQL to MongoDB, MongoDB to SQL, SQL to Prisma, Prisma to Drizzle, Mongoose to Zod.
- **Markup and styles:** HTML to JSX, SVG to React, CSS to styled-components, Tailwind-CSS, Bootstrap to Tailwind.

Each card shows the source and target as two small format tags joined by the loop arrow ("JSON" to "Dart"), never a generic icon. A filter box at the top of the groups filters by format name, so typing "dart" shows only Dart tools.

**Tool page anatomy (desktop, 1024 px and wider).**

1. Breadcrumb, H1 and a two-sentence intro.
2. The workbench: input pane (start), the seam, output pane (end), each with its own toolbar. The options drawer opens from the seam. The warnings strip sits under both panes across the full width.
3. Sticky sponsor list in the right sidebar beside the workbench, never inside it.
4. Below: "How to use" steps, an explainer with the conversion rules in a table, FAQ, related tools, and a link to the matching sister tool (jsonbench or csvbench).

**States.**

- **Empty:** never blank. Each tool loads its first preset with a small "Example loaded, paste your own" label in the input pane header. Clear empties it and shows a one-line hint with the accepted formats.
- **Loading:** when a parser chunk loads (SQL, GraphQL, SheetJS, SVGO, Prettier), the output pane shows "Loading the SQL parser (about 90 KB)" with the real size from the build manifest. Worker jobs over 300 ms show a progress line and a Cancel button.
- **Errors:** written for people, with a location: "Line 14, column 9: expected a comma after `\"price\": 1200`." The input pane highlights the line. Never show a raw stack trace.
- **Success:** a short summary under the output ("6 types, 31 fields, 2 warnings") and the next action, such as "Send to Zod" or "Download schema.ts".

**Mobile at 360 px.** The panes stack. A segmented control at the top switches between Input and Output, and a sticky Copy button stays at the bottom of the output. The options drawer becomes a bottom sheet. Code never wraps by default; a Wrap toggle is in the pane toolbar.

**Keyboard and screen readers (WCAG 2.2 AA).** Ctrl/Cmd+Enter converts immediately; Ctrl/Cmd+Shift+C copies output; Alt+S swaps direction. Every pane has a visible label, the warnings strip is an `aria-live="polite"` region, and the seam handle is a focusable `role="separator"` with arrow-key resizing. Focus outlines use the brand colour at 3 px with a 2 px offset. Tab in a code input inserts two spaces only when an "Indent with Tab" toggle is on, so keyboard users are not trapped by default.

**Autosave and reset.** Input and options autosave per tool (section 3 shared rules). A Reset button in the options drawer restores defaults and clears that tool's keys. The cookie policy lists every key.

**Undo.** Swap, Clear, Load example and Reset can be undone once with Ctrl/Cmd+Z or the toast's Undo button (8 seconds).

**Sharable URLs.** Options (not input) can be put into the URL hash for sharing a setup, for example `#target=python-httpx&redact=1`. Input is never placed in the URL, because it often holds secrets.

**Print.** Not a priority; a print stylesheet hides chrome and prints only the output pane with line numbers.

**Performance budget.** Under 150 KB gzip JS per tool route on first load; parsers load on demand. LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms; conversions of inputs under 50 KB run on the main thread only when they finish in under 50 ms, otherwise in the worker.

## 5. Visual identity

**Theme name: "Cyan Seam".** The mood is a clean engineering bench: deep cyan with steel grey, calm and exact, with one bright cyan line marking where one language turns into another. Surfaces are cool and matte; the only saturated colour is the brand cyan.

**Fonts.** Exactly two families.

| Role | Family | Weights |
|---|---|---|
| Headings, card titles, format tags | Syne | 600, 800 |
| Body, labels, buttons, help text | Fira Sans | 400, 600 |

Code panes use the system monospace stack (`ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`), not a third web font.

```ts
// app/layout.tsx
import { Syne, Fira_Sans } from "next/font/google";

const heading = Syne({
  subsets: ["latin", "latin-ext"], // Syne also has greek; no cyrillic
  weight: ["600", "800"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const body = Fira_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"], // also has cyrillic-ext, greek, vietnamese
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
  preload: false,
});
```

Syne has no Cyrillic, so `ru` headings fall back to Fira Sans 600 (see section 6).

**Colour tokens.**

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | `#0891B2` | `#0891B2` | Seam line, primary buttons, active tab underline, focus ring |
| `--tk-brand-ink` | `#021014` | `#021014` | Text and icons on brand fills |
| `--tk-accent-2` | `#4A5866` | `#A9B8C4` | Steel grey: format tags, secondary buttons, links in code notes |
| `--tk-bg` | `#F4F6F8` | `#0B1318` | Page background |
| `--tk-surface` | `#FFFFFF` | `#121D24` | Panes, cards, drawer |
| `--tk-ink` | `#0E1A22` | `#E4ECF0` | Body text |
| `--tk-muted` | `#556270` | `#93A3AF` | Help text, line numbers |
| `--tk-border` | `#D3DAE1` | `#26343E` | Pane and card borders |
| `--tk-success` | `#15803D` | `#4ADE80` | "Converted" summary |
| `--tk-warning` | `#A16207` | `#FACC15` | Warnings strip text and icon |
| `--tk-danger` | `#B91C1C` | `#F87171` | Errors |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 16.30:1 | 15.67:1 |
| muted on bg | 5.76:1 | 7.23:1 |
| muted on surface | 6.24:1 | 6.60:1 |
| accent-2 on bg | 6.73:1 | 9.23:1 |
| accent-2 on surface | 7.29:1 | 8.43:1 |
| brand-ink on brand | 5.25:1 | 5.25:1 |
| brand on dark bg (seam, focus ring) | n/a | 5.09:1 |
| success / warning / danger on surface | 5.02 / 4.92 / 6.47:1 | 9.82 / 11.18 / 6.19:1 |

White on `#0891B2` measures only 3.68:1, so buttons use the near-black `--tk-brand-ink`, never white. In light mode the brand is a fill and a line colour, not body text colour.

**Layout: split.** The registry archetype is "split", applied concretely:

- **Header:** logo mark at the start, wordmark "codeconvert" in Syne 800. A single "Converters" button opens a mega menu laid out as the five groups in columns. The language switcher sits at the end as a globe icon plus the current locale code (`EN`), opening a list with each language in its own script.
- **Home:** the home converter fills the first screen as a split workbench, then the five groups as rows of cards in a 3-column grid (2 at tablet, 1 at mobile).
- **Tool page grid:** 12 columns. Workbench spans 9 (input 4.5, output 4.5, split by the seam), sponsor sidebar spans 3. Content below spans 8 with a 4-column "On this page" outline.
- **Panels:** 8 px corner radius on panes, 12 px on cards; 1 px `--tk-border` borders; no drop shadows on panes, a single soft shadow (`0 1px 2px rgb(14 26 34 / 0.06)`) on cards. Icons are 1.75 px stroke line icons on a 24 px grid, square caps.
- **Signature detail: the seam.** The divider between input and output is a 2 px brand-cyan line with a round handle carrying the loop-arrow glyph from the logo. The handle shows a tiny counter ("42 lines in / 58 out") and turns into the Swap control on two-way tools. No other project in the network uses a live divider as its signature.
- **Motion:** on each successful conversion, a single 2 px pulse travels down the seam (240 ms, ease-out); the loop arrow rotates 180 degrees on Swap (200 ms). Copy shows a check for 1.2 s. With `prefers-reduced-motion: reduce`, the pulse and rotation are removed and only colour changes remain.

**How this differs from its sisters.** CSV Toolkit (csvbench) is a green dashboard of panels built around a data grid with Archivo and Roboto Mono. JSON & Data Converter (jsonbench) is a lime-on-near-black console in Martian Mono. Developer and Text Utilities (devutils) is a slate sidebar app with electric yellow highlights, and SEO Toolkit (seokit) is a magenta reference manual. Developer Code Converters is the only one built around two equal panes and a cyan seam, with a display sans (Syne) for headings and a humanist sans for text, and a light steel default theme.

**Logo prompt.**

> A flat vector logo mark: two angle brackets, a left bracket "<" and a right bracket ">", facing each other and swapping places across a single circular loop arrow that passes between them. The brackets are deep cyan #0891B2, the loop arrow is steel grey #4A5866 with one arrowhead, on a transparent background. Geometric construction on a 24-unit grid, uniform 2.5-unit stroke, square caps, no gradients, no shadows, no text. Balanced inside a square, with enough negative space to stay readable at 16 px.

**Negative prompt:** text, letters, words, gradient, 3D, bevel, glow, drop shadow, photo, mascot, code lines, laptop, gear, more than two colours, thin hairlines, clutter.

**Variants:**

- **Favicon:** the brackets only, thickened to a 3-unit stroke, with the loop arrow simplified to a short arc; tested at 16 and 32 px.
- **Horizontal lockup:** mark plus "codeconvert" in Syne 800, cap height equal to the bracket height, 0.5x mark-width gap.
- **Dark mode:** brackets stay `#0891B2`, loop arrow becomes `#A9B8C4`, on `#0B1318`.

**Deliverables in `public/brand/`:** `logo.svg`, `logo-horizontal.svg`, `logo-dark.svg`, `favicon.ico` (16, 32, 48), `apple-touch-icon.png` (180x180), `og-default.png` (1200x630, mark plus wordmark on `#F4F6F8` with the seam line).

## 6. Languages

English stays at the root. Ten more locales live under prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing.**

- `app/[locale]/...` with `generateStaticParams` returning the 10 prefixes; English is served from `app/...` at the root.
- English slugs are kept in every locale: `/es/json-to-go-struct/`, not a translated slug, because developers search with English format names.
- No automatic redirect by IP or browser language. A dismissible banner suggests the matching locale once; the choice is stored in `localStorage` (`codeconvert:locale-hint`).

**Messages.**

- Typed JSON message files in `messages/<locale>.json`, with the English file as the type source.
- Missing keys fall back to English at runtime and fail CI through a key-parity script.
- Generated code, identifiers, format names (JSON, YAML, Zod) and error tokens are never translated. Explanations and warnings are.

**Formatting.** `Intl.NumberFormat` for counts and byte sizes, `Intl.DateTimeFormat` for "last updated" dates. `ar` offers Arabic-Indic or Latin digits as a user setting (Latin by default inside code panes, always). `ur` and `hi` use lakh grouping (`en-IN` style) for row counts in UI text, such as "1,25,000 rows". No currency formatting is needed except in examples, where PKR sample values stay as data.

**RTL for `ar` and `ur`.**

- `dir="rtl"` on `<html>`, CSS logical properties throughout (`margin-inline-start`, `inset-inline-end`).
- The panes mirror: input on the right, output on the left, and the loop-arrow glyph mirrors. The arrow between format tags on cards mirrors.
- Code panes, line numbers, the seam counter and all code stay `dir="ltr"`.

**Fonts per script.** Two families per locale at most:

- `ar`: Noto Naskh Arabic for text, Fira Sans kept for Latin fragments.
- `ur`: Noto Nastaliq Urdu for body text (line height 2.0) and for headings at weight 600, with Fira Sans kept for Latin fragments.
- `hi`: Noto Sans Devanagari for text and headings.
- `zh`: system stack (`"PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`), no web font.
- `ru`: Fira Sans (Cyrillic) for body and headings, because Syne lacks Cyrillic.

**Project table.**

| Tool | Localised beyond words |
|---|---|
| CSV to SQL INSERT, Excel to JSON | Decimal comma and semicolon-delimited CSVs are the norm in `de`, `fr`, `es`, `pt`, `id` and `ru`: default the delimiter guess and number-format prompt from the locale |
| CSV to Markdown table | RTL cell text in `ar` and `ur` previews |
| JSON to Dart, Kotlin | Example payloads use local city names and local currency values |
| cURL converter | Notes about Windows `cmd` versus PowerShell copies are shown first in locales where Windows use is high (`hi`, `ur`, `id`) |
| All tools | Error messages translated, but quoted code tokens left exactly as typed |

**Rollout order.**

| Order | Locale | Reason |
|---|---|---|
| 1 | `es` | Large developer population searching in Spanish for framework tasks |
| 2 | `pt` | Brazil's developer community searches in Portuguese |
| 3 | `zh` | Large developer audience; system fonts make it cheap to ship |
| 4 | `ru` | Strong backend and Go audience; Fira Sans covers Cyrillic |
| 5 | `id` | Fast-growing mobile and Flutter developer base |
| 6 | `de` | High-value audience for Prisma, Drizzle and TypeScript tools |
| 7 | `fr` | France and francophone Africa |
| 8 | `hi` | Many Indian developers search in English, so later, but Hindi tutorials are growing |
| 9 | `ur` | The owner's home audience of students; needs Nastaliq layout work |
| 10 | `ar` | Needs full RTL QA of the split panes |

**SEO per locale.** Each locale has a native-written title, description, H1, intro and FAQ, not literal machine output, reviewed by a fluent developer where possible. Every page has hreflang links for all 11 versions plus `x-default` pointing to English, and each locale has its own sitemap (`/sitemap-es.xml` and so on) listed in a sitemap index.

## 7. Technical SEO

- **Rendering:** static export; every tool page renders its H1, intro, steps, conversion-rules table, FAQ and JSON-LD at build time. The converter is a client island, and pages explain the tool with JavaScript off.
- **URLs:** trailing slashes (`trailingSlash: true`), lowercase, one canonical per page, canonical pointing to the locale's own URL.
- **Robots and sitemap:** `app/robots.ts` allows all and points to the sitemap index. `sitemap.xml` lists only `ready: true` tools plus content pages, with real `lastModified` from `site.config.ts` and hreflang alternates. Coming-soon tools are `noindex`, out of the sitemap and out of the menu.
- **Metadata:** Open Graph and Twitter `summary_large_image` cards. `scripts/fix-export.mjs` generates one OG image per tool showing the two format tags joined by the seam ("cURL | Python") in Syne on the light background.
- **JSON-LD:**
  - Home: `WebSite` (with `potentialAction` SearchAction for the tool filter) and `Organization` with the owner as founder `Person`.
  - Each tool: `WebApplication` with `applicationCategory: "DeveloperApplication"`, `operatingSystem: "Any"`, `offers` price 0, `isAccessibleForFree: true`.
  - `BreadcrumbList` on every page below home.
  - `FAQPage` only where the FAQ is visible on the page.
  - `HowTo` on tools that show numbered steps.
- **Error pages:** `app/not-found.tsx` with a format search ("from" and "to" fields) that suggests the nearest converter, plus links to the top 6 tools.
- **Performance:**
  - Fonts self-hosted through `next/font` with `display: "swap"`; only Syne 800 is preloaded.
  - Images in AVIF or WebP with width and height; OG images are PNG.
  - Parsers (`node-sql-parser`, `graphql`, SheetJS, SVGO, Prettier, PostCSS) load with dynamic `import()` on first use, inside workers where possible.
- **Headers in `netlify.toml`:** `Cache-Control: public, max-age=31536000, immutable` for `/_next/static/*` and `/brand/*`; short cache with revalidation for HTML. Security headers: `Content-Security-Policy` with `default-src 'self'`, `script-src 'self' https://www.googletagmanager.com`, `connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com`, `img-src 'self' data: blob:`, `worker-src 'self' blob:`, `style-src 'self' 'unsafe-inline'`, `frame-ancestors 'none'`; plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` disabling camera, microphone and geolocation.
- **Internal links:** each tool links to 3 related tools in its group plus one across groups; group hubs on the home page; sister links through the shared catalog (jsonbench for JSON tooling, csvbench for CSV cleaning, devutils for JWT and UUIDs).
- **Monitoring:** Google Search Console and Bing Webmaster verification files in `public/`; Lighthouse CI with all four categories at 95 or more on the home page and three tool pages; a link checker in CI that fails on any broken internal link.

## 8. On-page SEO

Titles are 60 characters or fewer and descriptions 140 to 160; the counts in brackets were measured.

### Home: JSON to Zod schema (`/`)

- **Intent:** generate Zod validation from a sample JSON payload.
- **Keywords:** json to zod, zod schema generator, json to zod schema online, generate zod from json, zod infer type from json.
- **Title (51):** JSON to Zod Schema Generator - Developer Converters
- **Description (149):** Paste JSON and get a Zod schema with the inferred TypeScript type. Detects emails, URLs, dates and optional fields. Free and private in your browser.
- **H1:** JSON to Zod Schema Generator
- **Intro:** Paste a JSON response and get a Zod schema plus `z.infer` type you can drop into your code. Optional, nullable and format fields are detected from your samples.
- **How to use:** 1. Paste JSON or keep the example. 2. Set the root name and Zod version. 3. Review the warnings. 4. Copy or download the `.ts` file.
- **FAQ:** Does it support Zod 4? How does it decide a field is optional? Can it handle an array of objects with different keys? Does my JSON get uploaded? Can I get a TypeScript type without Zod?
- **Related:** JSON to TypeScript interfaces, Mongoose schema to Zod, cURL converter.

### cURL to fetch/axios/Python (`/curl-to-fetch-axios-python/`)

- **Intent:** turn a copied cURL command into working code.
- **Keywords:** curl to fetch, curl to python requests, curl to axios, convert curl to code, curl to go, copy as curl converter.
- **Title (43):** cURL to fetch, axios and Python - Converter
- **Description (156):** Convert cURL, HAR or raw HTTP into fetch, axios, Python, Go, PHP, Java, C#, Ruby or Rust code. Redact tokens before copying. Runs privately in your browser.
- **H1:** cURL to fetch, axios, Python, Go and More
- **Intro:** Paste a cURL command copied from your browser or docs and get working code in 15 targets. Edit the request, redact secrets, and copy the result.
- **How to use:** 1. In DevTools, right-click a request and choose Copy as cURL. 2. Paste it here. 3. Pick a language. 4. Turn on Redact and copy.
- **FAQ:** Does it send my request? Can it read Windows cmd copies? What happens to file uploads (`-F @file`)? Can I convert a HAR file? Why is digest auth sent as Basic?
- **Related:** JSON to TypeScript interfaces, JSON to Zod, devutils JWT decoder.

### Tailwind-CSS converter (`/tailwind-css-converter/`)

- **Intent:** see the CSS behind Tailwind classes, or turn CSS into classes.
- **Keywords:** tailwind to css, css to tailwind, tailwind class converter, convert css to tailwind classes, tailwind v4 to css.
- **Title (45):** Tailwind to CSS and CSS to Tailwind Converter
- **Description (154):** Convert Tailwind classes to plain CSS with breakpoints and hover states, or CSS to Tailwind classes with arbitrary values. Free, private, in your browser.
- **H1:** Tailwind to CSS and CSS to Tailwind
- **Intro:** Paste a Tailwind class string to see the exact CSS, including responsive and state variants, or paste CSS to get the closest Tailwind classes.
- **How to use:** 1. Choose a direction. 2. Pick Tailwind v4 or v3. 3. Paste classes or CSS. 4. Copy the result and check the unmatched list.
- **FAQ:** Which Tailwind version does it use? What happens to values that are not on the scale? Does it handle `md:` and `hover:`? Can I add my theme colours?
- **Related:** Bootstrap to Tailwind, CSS to styled-components, HTML to JSX.

### CSV to SQL INSERT (`/csv-to-sql-insert/`)

- **Intent:** load a spreadsheet export into a database.
- **Keywords:** csv to sql, csv to sql insert, csv to insert statements, csv to postgresql insert, csv to mysql insert.
- **Title (48):** CSV to SQL INSERT Statements - PostgreSQL, MySQL
- **Description (146):** Turn a CSV file into CREATE TABLE and batched INSERT statements for PostgreSQL, MySQL, SQLite or SQL Server. Types are inferred. Free and private.
- **H1:** CSV to SQL INSERT Statements
- **Intro:** Drop a CSV and get a CREATE TABLE plus batched INSERT statements for your database. Column types are inferred and can be changed before you copy.
- **How to use:** 1. Drop or paste the CSV. 2. Choose the dialect and table name. 3. Check the inferred types. 4. Download the `.sql` file.
- **FAQ:** How many rows can it handle? How are quotes escaped? Why is my phone number column TEXT? Can it skip duplicates? Is my file uploaded?
- **Related:** CSV to Markdown table, Excel to JSON, SQL to Prisma schema.

### CSV to Markdown table (`/csv-to-markdown-table/`)

- **Intent:** paste a table into a README or docs.
- **Keywords:** csv to markdown, csv to markdown table, convert csv to markdown, markdown table generator, excel to markdown table.
- **Title (37):** CSV to Markdown Table Converter (GFM)
- **Description (151):** Convert CSV to a GitHub Markdown table with aligned columns, escaped pipes and a live preview. Copy Markdown or HTML. Free and private in your browser.
- **H1:** CSV to Markdown Table
- **Intro:** Paste CSV and get a tidy GitHub-flavoured Markdown table with aligned pipes, ready for a README, issue or wiki page.
- **How to use:** 1. Paste CSV. 2. Set alignment per column. 3. Check the preview. 4. Copy the Markdown.
- **FAQ:** Does it escape pipes in cells? Can I right-align number columns? What about line breaks inside a cell? Will GitLab render it?
- **Related:** CSV to SQL INSERT, Excel to JSON, csvbench.

### JSON to TypeScript interfaces (`/json-to-typescript-interfaces/`)

- **Intent:** generate types for an API response.
- **Keywords:** json to typescript, json to ts interface, json to typescript type, generate typescript interface from json, json2ts.
- **Title (39):** JSON to TypeScript Interfaces Generator
- **Description (152):** Paste JSON and get clean TypeScript interfaces or types, with optional and nullable fields detected from your samples. Free and private in your browser.
- **H1:** JSON to TypeScript Interfaces
- **Intro:** Paste a JSON sample and get TypeScript interfaces for every nested object, named from your keys. Choose `interface` or `type`, readonly and null handling.
- **How to use:** 1. Paste JSON. 2. Name the root type. 3. Choose options. 4. Copy or send to Zod.
- **FAQ:** Interface or type: which should I pick? How are arrays of mixed objects handled? Can it add JSDoc? Is the JSON uploaded?
- **Related:** JSON to Zod, GraphQL to TypeScript types, jsonbench JSON to Types.

### YAML-JSON converter with validation (`/yaml-json-converter-with-validation/`)

- **Intent:** convert and check config files.
- **Keywords:** yaml to json, json to yaml, yaml validator, yaml to json converter online, validate yaml.
- **Title (41):** YAML to JSON Converter and YAML Validator
- **Description (158):** Convert YAML to JSON and JSON to YAML with line-level errors, duplicate key checks and YAML 1.1 warnings. Handles Compose and Actions files. Free and private.
- **H1:** YAML to JSON and JSON to YAML, with Validation
- **Intro:** Convert in either direction and see every YAML error with its line and column. Duplicate keys and values that YAML 1.1 reads differently are flagged.
- **How to use:** 1. Paste YAML or JSON. 2. Pick the direction. 3. Fix any listed errors. 4. Copy or download.
- **FAQ:** Why did `NO` become false? Are comments kept? How are multiple documents handled? Can it validate against a JSON Schema?
- **Related:** TOML-JSON converter, XML to JSON, jsonbench YAML validator.

### TOML-JSON converter (`/toml-json-converter/`)

- **Intent:** read or write TOML config files.
- **Keywords:** toml to json, json to toml, toml converter, toml validator, cargo toml to json.
- **Title (29):** TOML to JSON and JSON to TOML
- **Description (152):** Convert TOML to JSON and back with TOML 1.0 rules, error locations and warnings for dates and nulls. Try Cargo.toml or pyproject.toml. Free and private.
- **H1:** TOML to JSON and JSON to TOML
- **Intro:** Convert TOML 1.0 files to JSON and back, with errors shown by line. Dates, `inf`, `nan` and nulls are explained instead of silently changed.
- **How to use:** 1. Paste TOML or JSON. 2. Choose the direction. 3. Read the warnings. 4. Copy the result.
- **FAQ:** What happens to null values? Are local dates supported? Does it keep key order? Which TOML version is used?
- **Related:** YAML-JSON converter, XML to JSON, JSON to Rust struct.

### XML to JSON (`/xml-to-json/`)

- **Intent:** turn an XML feed or response into JSON.
- **Keywords:** xml to json, xml to json converter, convert xml to json online, xml attributes to json, rss to json.
- **Title (37):** XML to JSON Converter with Attributes
- **Description (150):** Convert XML to JSON with attributes, namespaces and repeated elements handled your way. RSS, SOAP and Android XML examples included. Free and private.
- **H1:** XML to JSON Converter
- **Intro:** Paste XML and get JSON with attributes and text nodes mapped the way you choose. External entities are never loaded.
- **How to use:** 1. Paste or drop XML. 2. Pick attribute and array options. 3. Check the tree view. 4. Copy the JSON.
- **FAQ:** How are attributes shown? Why is a single item not an array? Is it safe against XXE? Can it handle large files?
- **Related:** YAML-JSON converter, Excel to JSON, jsonbench converter.

### JSON to Go struct (`/json-to-go-struct/`)

- **Intent:** generate Go types for a payload.
- **Keywords:** json to go, json to go struct, json to golang struct, go struct generator, json to struct online.
- **Title (34):** JSON to Go Struct Generator Online
- **Description (154):** Convert JSON to Go structs with json tags, omitempty, pointers for nulls and proper initialisms like ID and URL. gofmt-ready. Free and private in browser.
- **H1:** JSON to Go Struct
- **Intro:** Paste JSON and get gofmt-ready Go structs with `json` tags. Nullable fields become pointers and names follow Go initialism rules.
- **How to use:** 1. Paste JSON. 2. Name the root struct. 3. Choose tags and pointer options. 4. Copy into your package.
- **FAQ:** Inline or separate structs? Why `*string`? Can it add bson tags? How are mixed arrays typed?
- **Related:** JSON to Rust struct, cURL converter, JSON to TypeScript interfaces.

### JSON to Rust struct (`/json-to-rust-struct/`)

- **Intent:** generate serde structs.
- **Keywords:** json to rust, json to rust struct, serde struct generator, json to serde, rust struct from json.
- **Title (37):** JSON to Rust Struct (Serde) Generator
- **Description (156):** Convert JSON to Rust structs with serde derives, rename_all, Option types and safe keyword handling. Ready for serde_json. Free and private in your browser.
- **H1:** JSON to Rust Struct with Serde
- **Intro:** Paste JSON and get Rust structs with `Serialize` and `Deserialize` derives, `Option` for missing values and `rename_all` when your keys are camelCase.
- **How to use:** 1. Paste JSON. 2. Choose derives. 3. Pick number and date types. 4. Copy the code.
- **FAQ:** How is the `type` key handled? i64 or f64? Does it add `#[serde(default)]`? Can it use chrono?
- **Related:** JSON to Go struct, TOML-JSON converter, JSON to Kotlin data class.

### JSON to Kotlin data class (`/json-to-kotlin-data-class/`)

- **Intent:** create Android models from JSON.
- **Keywords:** json to kotlin, json to kotlin data class, kotlin data class generator, json to kotlinx serialization, json to moshi.
- **Title (35):** JSON to Kotlin Data Class Generator
- **Description (152):** Convert JSON to Kotlin data classes for kotlinx.serialization, Moshi or Gson, with SerialName, nullable defaults and keyword escaping. Free and private.
- **H1:** JSON to Kotlin Data Class
- **Intro:** Paste a JSON response and get Kotlin data classes for your Android app. Choose kotlinx.serialization, Moshi or Gson annotations.
- **How to use:** 1. Paste JSON. 2. Choose the library. 3. Set nullability and package. 4. Copy the classes.
- **FAQ:** Which library should I choose? Why are fields nullable? How are keywords like `object` handled? Can it make enums?
- **Related:** JSON to Dart model, JSON to Go struct, cURL converter.

### JSON to Dart model (`/json-to-dart-model/`)

- **Intent:** create Flutter models with fromJson.
- **Keywords:** json to dart, json to dart model, flutter json to dart, json_serializable generator, freezed model generator.
- **Title (41):** JSON to Dart Model for Flutter (fromJson)
- **Description (156):** Convert JSON to null-safe Dart classes with fromJson, toJson and copyWith, or json_serializable and freezed models for Flutter. Free and private in browser.
- **H1:** JSON to Dart Model
- **Intro:** Paste JSON and get null-safe Dart model classes with `fromJson` and `toJson`, ready for a Flutter app. Switch to `json_serializable` or `freezed` style in one click.
- **How to use:** 1. Paste JSON. 2. Pick the style. 3. Set required fields. 4. Copy and run build_runner if needed.
- **FAQ:** Plain, json_serializable or freezed? How are nested lists parsed? Why is a field `int?`? Is the JSON uploaded?
- **Related:** JSON to Kotlin data class, JSON to TypeScript interfaces, cURL converter.

### SQL to MongoDB query (`/sql-to-mongodb-query/`)

- **Intent:** translate SQL thinking into MongoDB.
- **Keywords:** sql to mongodb, sql to mongo query, convert sql to mongodb, sql to aggregation pipeline, sql to mongoose query.
- **Title (37):** SQL to MongoDB Query Converter Online
- **Description (145):** Convert SQL SELECT, UPDATE and DELETE into MongoDB find or aggregate queries, with a clause-by-clause mapping. mongosh, Node.js or PyMongo. Free.
- **H1:** SQL to MongoDB Query
- **Intro:** Paste a SQL query and get the matching MongoDB `find` or aggregation pipeline, with a table showing how each clause was translated.
- **How to use:** 1. Paste SQL. 2. Pick mongosh, Node.js or PyMongo. 3. Read the mapping table. 4. Copy the query.
- **FAQ:** Are JOINs supported? How is LIKE converted? What is not supported? Can it output Mongoose?
- **Related:** MongoDB query to SQL, SQL to Prisma schema, CSV to SQL INSERT.

### MongoDB query to SQL (`/mongodb-query-to-sql/`)

- **Intent:** understand or port a MongoDB query to SQL.
- **Keywords:** mongodb to sql, mongo query to sql, convert mongodb query to sql, aggregation to sql, mongodb to postgres query.
- **Title (37):** MongoDB Query to SQL Converter Online
- **Description (156):** Convert MongoDB find and aggregate queries into PostgreSQL or MySQL SQL, with ObjectId and ISODate accepted and unsupported stages listed. Free and private.
- **H1:** MongoDB Query to SQL
- **Intro:** Paste a mongosh query or filter and get equivalent SQL for PostgreSQL or MySQL. Stages that have no SQL match are listed, not guessed.
- **How to use:** 1. Paste the query. 2. Choose the dialect. 3. Choose how nested fields map. 4. Copy the SQL.
- **FAQ:** Does it accept `ObjectId("...")`? How is `$lookup` converted? What about nested documents? Is `$elemMatch` supported?
- **Related:** SQL to MongoDB query, Prisma to Drizzle converter, SQL to Prisma schema.

### Prisma to Drizzle converter (`/prisma-to-drizzle-converter/`)

- **Intent:** migrate a schema from Prisma to Drizzle ORM.
- **Keywords:** prisma to drizzle, migrate prisma to drizzle, prisma schema to drizzle, drizzle schema generator, convert prisma schema.
- **Title (41):** Prisma to Drizzle Schema Converter Online
- **Description (158):** Convert schema.prisma to a Drizzle schema.ts for PostgreSQL, MySQL or SQLite, with relations, enums, indexes and defaults mapped. Free and private in browser.
- **H1:** Prisma to Drizzle Schema Converter
- **Intro:** Paste your `schema.prisma` and get a Drizzle `schema.ts` with tables, enums, indexes and relations. Anything that needs a manual decision is listed.
- **How to use:** 1. Paste the Prisma schema. 2. Confirm the database. 3. Review the mapping and warnings. 4. Download `schema.ts`.
- **FAQ:** Are implicit many-to-many relations supported? How are `@default(cuid())` values handled? Does it keep `@map` names? Will it migrate my data?
- **Related:** SQL to Prisma schema, MongoDB query to SQL, JSON to TypeScript interfaces.

### Mongoose schema to Zod (`/mongoose-schema-to-zod/`)

- **Intent:** reuse Mongoose model rules for API validation.
- **Keywords:** mongoose to zod, mongoose schema to zod, convert mongoose schema, zod from mongoose model.
- **Title (32):** Mongoose Schema to Zod Converter
- **Description (148):** Convert a Mongoose schema into a Zod schema with required, enum, min, max and nested arrays mapped. The code is parsed, never run. Free and private.
- **H1:** Mongoose Schema to Zod
- **Intro:** Paste a Mongoose `Schema` definition and get a Zod schema for request validation, with the rules you already wrote carried over.
- **How to use:** 1. Paste the schema code. 2. Choose `_id` handling. 3. Review unconverted validators. 4. Copy.
- **FAQ:** Is my code executed? What about custom validators? How are refs handled? Zod 3 or 4?
- **Related:** JSON to Zod, Prisma to Drizzle converter, SQL to MongoDB query.

### GraphQL to TypeScript types (`/graphql-to-typescript-types/`)

- **Intent:** get types from a schema or query without a build setup.
- **Keywords:** graphql to typescript, graphql schema to typescript, graphql types generator online, graphql codegen online.
- **Title (37):** GraphQL to TypeScript Types Generator
- **Description (154):** Generate TypeScript types from a GraphQL schema and query result types from operations, with scalar mapping and enum options. Free and private in browser.
- **H1:** GraphQL to TypeScript Types
- **Intro:** Paste a GraphQL schema, and optionally a query, to get TypeScript types for the schema and the exact shape of the query result.
- **How to use:** 1. Paste SDL or introspection JSON. 2. Add an operation if you want result types. 3. Map custom scalars. 4. Copy.
- **FAQ:** Is this the same as GraphQL Code Generator? Can I paste introspection JSON? How are enums output? Are fragments supported?
- **Related:** JSON to TypeScript interfaces, cURL converter, JSON to Zod.

### HTML to JSX (`/html-to-jsx/`)

- **Intent:** paste HTML into a React component.
- **Keywords:** html to jsx, html to react, convert html to jsx online, html to tsx, class to classname converter.
- **Title (31):** HTML to JSX Converter for React
- **Description (151):** Convert HTML to JSX or TSX: class to className, inline styles to objects, self-closing tags and comments fixed. Optional Next.js Link and Image output.
- **H1:** HTML to JSX Converter
- **Intro:** Paste HTML and get valid JSX or TSX wrapped in a component. Attributes, styles, comments and void tags are converted, and each change is listed.
- **How to use:** 1. Paste HTML. 2. Name the component. 3. Choose TSX and Next.js options. 4. Copy.
- **FAQ:** What happens to `onclick`? Are SVG attributes converted? Can it output Next.js `Link`? Why is a fragment added?
- **Related:** SVG to React/JSX, Bootstrap to Tailwind, CSS to styled-components.

### CSS to styled-components (`/css-to-styled-components/`)

- **Intent:** move stylesheet rules into components.
- **Keywords:** css to styled components, css to emotion, convert css to styled-components, css to css in js.
- **Title (34):** CSS to styled-components Converter
- **Description (146):** Convert CSS rules into styled-components or Emotion components, with hover states, media queries and keyframes nested correctly. Free and private.
- **H1:** CSS to styled-components
- **Intro:** Paste CSS and get one styled component per class, with pseudo-classes and media queries nested inside.
- **How to use:** 1. Paste CSS. 2. Choose the library. 3. Set the element for each rule. 4. Copy.
- **FAQ:** Does it support Emotion? How are global selectors handled? What about keyframes? Can it make variant props?
- **Related:** Tailwind-CSS converter, HTML to JSX, Bootstrap to Tailwind.

### Bootstrap to Tailwind (`/bootstrap-to-tailwind/`)

- **Intent:** migrate markup from Bootstrap to Tailwind.
- **Keywords:** bootstrap to tailwind, convert bootstrap to tailwind, bootstrap classes to tailwind, bootstrap 5 to tailwind.
- **Title (37):** Bootstrap to Tailwind Class Converter
- **Description (156):** Convert Bootstrap 5 or 4 markup to Tailwind classes, with grid, spacing and display utilities mapped and JS components flagged. Free and private in browser.
- **H1:** Bootstrap to Tailwind Converter
- **Intro:** Paste Bootstrap markup and get the same layout with Tailwind classes. Every class mapping is shown, and components that need JavaScript are flagged.
- **How to use:** 1. Paste HTML. 2. Pick both versions. 3. Review the mapping table. 4. Copy the markup.
- **FAQ:** Does it convert the grid? What about modals and dropdowns? Exact spacing or nearest scale? Tailwind v3 or v4?
- **Related:** Tailwind-CSS converter, HTML to JSX, CSS to styled-components.

### SQL to Prisma schema (`/sql-to-prisma-schema/`)

- **Intent:** start a Prisma project from an existing database DDL.
- **Keywords:** sql to prisma, create table to prisma schema, sql to prisma schema converter, mysql to prisma.
- **Title (37):** SQL to Prisma Schema Converter Online
- **Description (150):** Convert CREATE TABLE statements into Prisma models with relations, @map names, native types and enums. PostgreSQL, MySQL and SQLite. Free and private.
- **H1:** SQL to Prisma Schema
- **Intro:** Paste CREATE TABLE statements and get a `schema.prisma` with models, relations and native types, ready for `prisma generate`.
- **How to use:** 1. Paste the DDL. 2. Choose the dialect. 3. Set naming rules. 4. Download `schema.prisma`.
- **FAQ:** Is this the same as `prisma db pull`? What about tables with no primary key? Are CHECK enums converted? Are foreign keys from ALTER TABLE read?
- **Related:** Prisma to Drizzle converter, CSV to SQL INSERT, SQL to MongoDB query.

### SVG to React/JSX (`/svg-to-react-jsx/`)

- **Intent:** turn an icon into a React component.
- **Keywords:** svg to jsx, svg to react component, convert svg to react, svg to tsx, svgr online.
- **Title (35):** SVG to React Component (JSX or TSX)
- **Description (149):** Convert SVG to a typed React component with currentColor, size props and SVGO optimisation. Preview at 16 to 48 px before you copy. Free and private.
- **H1:** SVG to React Component
- **Intro:** Paste or drop an SVG and get an optimised React component that takes `size` and `className` and inherits colour from text.
- **How to use:** 1. Drop the SVG. 2. Name the component. 3. Turn on currentColor and SVGO. 4. Check the preview and copy.
- **FAQ:** Why use currentColor? Is the SVG uploaded? How are duplicate IDs handled? Can it output React Native SVG?
- **Related:** HTML to JSX, Tailwind-CSS converter, imgshrink SVG tools.

### Excel to JSON (`/excel-to-json/`)

- **Intent:** use spreadsheet data in code.
- **Keywords:** excel to json, xlsx to json, convert excel to json online, excel sheet to json array, ods to json.
- **Title (35):** Excel to JSON Converter (XLSX, ODS)
- **Description (153):** Convert Excel XLSX, XLS or ODS sheets to JSON arrays or objects, with header row, range and date options. The file never leaves your device. Free to use.
- **H1:** Excel to JSON Converter
- **Intro:** Drop a spreadsheet and get JSON from any sheet, using the header row as keys. Dates, empty cells and ranges are under your control.
- **How to use:** 1. Drop the file. 2. Pick the sheet and header row. 3. Choose output shape and date format. 4. Copy or download.
- **FAQ:** Is my spreadsheet uploaded? Why are my dates numbers? Can I convert all sheets? Are formulas kept?
- **Related:** CSV to SQL INSERT, CSV to Markdown table, csvbench.

### Site pages

| Page | Title (chars) | Description (chars) |
|---|---|---|
| Home | JSON to Zod Schema Generator - Developer Converters (51) | Paste JSON and get a Zod schema with the inferred TypeScript type. Detects emails, URLs, dates and optional fields. Free and private in your browser. (149) |
| About | About Developer Code Converters (31) | Who builds Developer Code Converters, why every converter runs in your browser, and how output is tested against real code in each target language. (147) |
| Contact | Contact - Developer Code Converters (35) | Report a wrong conversion or ask for a new target language. Email Shoaib Arif or reach him on GitHub and LinkedIn. No forms, no tracking of messages. (149) |
| Privacy | Privacy Policy - Developer Code Converters (42) | What Developer Code Converters stores: nothing you paste leaves your browser, settings stay in localStorage, and analytics run only after you consent. (150) |
| Cookies | Cookie Policy - Developer Code Converters (41) | Every cookie and localStorage key used by Developer Code Converters, what each one does, how long it lasts, and how to clear it from your browser. (146) |
| Sponsors | Sponsor Developer Code Converters (33) | Put your developer product beside 24 free code converters used by web and mobile developers. See how sponsor slots work and how to get in touch. (144) |

### Blog post outlines

**1. `curl-to-python-from-chrome-devtools`**

- **Angle:** a hands-on walk-through of copying a failing request from Chrome DevTools, converting it to Python requests and httpx, and finding why it worked in the browser but not in the script (cookies, CSRF, compressed responses).
- **Sections:** Copy as cURL (bash) versus (cmd); what each flag means; converting with the tool; the three headers that usually matter; redacting before you paste into a ticket; common mistakes; FAQ.
- **Links to:** cURL to fetch/axios/Python, JSON to TypeScript interfaces, devutils JWT decoder, the other post.
- **Verify first:** current Chrome and Edge menu labels for "Copy as cURL"; the `requests` and `httpx` behaviour for redirects and compression, against their docs, with a real test request to a public echo endpoint.

**2. `json-to-dart-model-flutter-fromjson`**

- **Angle:** a Flutter developer gets a JSON sample from the backend team in Karachi and needs models today; compare plain `fromJson`, `json_serializable` and `freezed` on the same payload, with the trade-offs in build time and code size.
- **Sections:** the sample payload; plain model; `json_serializable` with build_runner; `freezed`; nullable fields and API drift; common mistakes; FAQ.
- **Links to:** JSON to Dart model, JSON to Kotlin data class, cURL converter, jsonbench, the other post.
- **Verify first:** current stable versions of `json_serializable` and `freezed`, the exact annotation syntax, and a compiled test project that runs the generated code.

## 9. Quality bar: not vibe coded

**Writing.**

- No em dashes or en dashes anywhere, including code comments shown on pages and generated output notes.
- None of the banned phrases from `docs/PROJECT_RULES.md` (A5): no "unlock", "seamless", "elevate", "delve", "robust", "game-changer", "in today's fast-paced world" or similar.
- No fake testimonials, user counts, "trusted by developers at..." lines or download numbers.
- Plain, specific voice: name the flag, the field, the line. Example payloads use realistic data: a courier tracking event in Faisalabad, a product priced at PKR 3,450, a student record from Peshawar, not "foo" and "bar" everywhere.
- Warnings say what happened and what to do: "`--digest` is not supported by fetch; sent as Basic auth. Your server may reject it."

**Design.**

- No gradient hero, no floating code-screenshot illustrations, no emoji icons. Format tags and the seam carry the visuals.
- No default component-library look: no stock shadcn cards or unstyled Bootstrap buttons. Buttons, tabs and drawers use the tokens in section 5.
- An 8 px spacing scale (4 px allowed inside dense toolbars only).
- Every tool has a real example loaded; no lorem ipsum, no "Your code here".

**Code.**

- TypeScript strict across the app. Converters are pure functions in `lib/<area>/` (`lib/infer/`, `lib/sql/`, `lib/markup/`) that take a string and options and return `{ output, warnings, errors }`.
- Unit tests use real inputs: a real Chrome "Copy as cURL" export, a real `docker-compose.yml`, a real Prisma schema, and edge cases (empty input, BOM, Windows line endings, unicode, 10,000-row CSV).
- Snapshot tests for each target printer, and a compile check where practical (for example `tsc --noEmit` on generated TypeScript in CI).
- No dead code or commented-out blocks; rename `lib/regexdesk/` to `lib/curl/` when the cURL tool moves to the new shell.
- `node scripts/check-bundle.mjs` passes for every route.

**Accuracy.**

- Each mapping table (Tailwind classes, Bootstrap classes, SQL to MongoDB operators, Prisma to Drizzle types) has tests and a code comment naming the documentation version it was checked against.
- Version-sensitive data (Tailwind class map, Bootstrap map, Zod API differences) lives in dated data files with a "last checked" date shown on the page under the conversion-rules table.

## 10. Definition of done

**Tools**

- [ ] All 24 tools built on the shared split shell and marked `ready: true`.
- [ ] cURL converter upgrades from section 3.2 shipped, storage keys migrated.
- [ ] Every converter returns warnings for anything it could not convert.

**Languages**

- [ ] English plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh` live, with native page copy.
- [ ] Key-parity check passes in CI.
- [ ] RTL layout checked for `ar` and `ur`, with code panes LTR.

**SEO**

- [ ] Titles and descriptions from section 8 in place and within length limits.
- [ ] Sitemaps with hreflang and `x-default`, robots.txt, canonical tags.
- [ ] JSON-LD (`WebSite`, `Organization`, `WebApplication`, `BreadcrumbList`, `FAQPage`, `HowTo`) validates in the Rich Results Test.
- [ ] OG image per tool generated.
- [ ] Custom 404 with format search.
- [ ] Two blog posts published.

**Identity**

- [ ] Syne and Fira Sans via `next/font`, tokens from section 5, seam detail built.
- [ ] Logo files in `public/brand/` (svg, horizontal, dark, favicon.ico, apple-touch-icon 180, og 1200x630).

**Accessibility**

- [ ] Keyboard-only run through every tool, including the seam separator.
- [ ] axe check with no serious issues; contrast pairs from section 5 verified in both themes.
- [ ] Screen reader check of the warnings live region.

**Tests and performance**

- [ ] Unit tests for every converter pass.
- [ ] Bundle check passes (under 150 KB gzip JS per route).
- [ ] Lighthouse CI 95+ in all categories on home and three tool pages.

**Legal and sponsors**

- [ ] About, Contact, Privacy Policy, Cookie Policy, Terms, Disclaimer and Sponsors pages per `docs/PROJECT_RULES.md`.
- [ ] Sponsor list with 5 slots beside every tool.
- [ ] Cookie policy lists every `codeconvert:*` key.

**Deployment**

- [ ] Deployed to https://toolvanta-codeconvert.netlify.app with security and cache headers active, and verified in Search Console and Bing Webmaster.
