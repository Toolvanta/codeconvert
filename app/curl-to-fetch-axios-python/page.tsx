import { pageMetadata, type Faq } from "#shared/seo";
import { ToolPage, type Step } from "#shared/ui";
import { site } from "../../site.config";
import { Tool } from "./Tool";

const SLUG = "curl-to-fetch-axios-python";
export const metadata = pageMetadata(site, SLUG);

const STEPS: Step[] = [
  { title: "Paste a cURL command", text: "Copy a request as cURL from your browser's DevTools or paste one from API docs. Bash, Windows cmd, HAR entries and raw HTTP text are all understood." },
  { title: "Check the parsed request", text: "Review the method, URL, headers, body and credentials. Edit anything before generating, and read the warnings about flags that could not be converted." },
  { title: "Choose a language", text: "Pick JavaScript fetch or axios, Python requests or httpx, Node, Go, PHP, Java, C#, Ruby, Rust, PowerShell or HTTPie." },
  { title: "Copy the code", text: "Copy the snippet. Use Redact to replace tokens, cookies and passwords with placeholders before you share it." },
];

const FAQS: Faq[] = [
  {
    q: "How do I convert a cURL command to Python?",
    a: "Paste the command, choose Python (requests) or Python (httpx) and copy the code. Headers become a dictionary, a JSON body becomes a Python object passed as json=, other bodies use data=, and -u becomes auth=. Flags like -L and -k map to allow_redirects and verify. Install the library first with pip install requests.",
  },
  {
    q: "How do I convert cURL to JavaScript fetch?",
    a: "Paste the command and choose JavaScript (fetch). The converter writes fetch(url, { method, headers, body }) and uses JSON.stringify with a native object when the body is valid JSON. Multipart -F fields become FormData. Basic auth becomes an Authorization header. The code works in browsers and in Node 18 and later, subject to CORS in the browser.",
  },
  {
    q: "How do I copy a request as cURL from Chrome?",
    a: "Open DevTools with F12, go to the Network tab and perform the action. Right-click the request, choose Copy, then Copy as cURL (bash) on macOS and Linux or Copy as cURL (cmd) on Windows. Paste it here. Chrome includes every header and cookie, so review the result and redact secrets before sharing it.",
  },
  {
    q: "What do curl flags like -d, -H and -F mean?",
    a: "-X sets the HTTP method, -H adds a header, -d (or --data) sends a body as application/x-www-form-urlencoded and makes the method POST, --data-raw sends it without reading files, -F builds a multipart/form-data upload, -u sends Basic credentials, -b sends cookies, -L follows redirects, -k skips TLS verification, -G turns data into a query string and -I sends a HEAD request.",
  },
  {
    q: "Is it safe to paste a curl command with tokens?",
    a: "Here, yes in the sense that nothing is uploaded or sent: parsing and code generation happen in your browser, and the request is never executed. Still treat tokens as secrets. Use the Redact button before pasting code into chat, tickets or repositories, and rotate any token that has been exposed. Never commit real credentials to source control.",
  },
];

const ABOUT = (
  <>
    <h2>Understanding a cURL command</h2>
    <p>
      cURL is the standard command-line tool for making HTTP requests, and a cURL command has become the common way to describe a request when reporting a bug
      or documenting an API. A typical command has a URL and options: <code>-X</code> for the method, <code>-H</code> for each header, <code>-d</code> for a body
      and <code>-u</code> for credentials. This converter reads the command, builds a structured request, and writes the equivalent code for the language you
      choose, so you can move from a working command to application code in seconds.
    </p>
    <h3>Quoting rules matter</h3>
    <p>
      Shells treat quotes differently. Inside single quotes everything is literal, which is why copied commands usually use them. Double quotes allow escapes
      such as <code>\&quot;</code> and variable expansion. Bash also supports <code>$&apos;...&apos;</code> strings that understand <code>\n</code>, <code>\t</code> and{" "}
      <code>é</code>. Windows cmd uses carets to escape characters and continue lines. The parser handles all of these, along with backslash line continuations, so
      commands copied from different tools give the same result.
    </p>
    <h3>Form versus JSON bodies</h3>
    <p>
      By default <code>-d</code> sends <code>application/x-www-form-urlencoded</code>. For a JSON API you add <code>-H &apos;Content-Type: application/json&apos;</code>,
      or use <code>--json</code>, which sets the header for you. When the body is valid JSON and the content type says so, the generated code uses a native object
      in the target language instead of an escaped string, which is easier to read and edit. Multipart uploads with <code>-F</code> are converted to each
      library&apos;s form API, and file parts show the path as a placeholder because the file itself is not available.
    </p>
    <h3>Authentication</h3>
    <p>
      Most APIs use an <code>Authorization</code> header with a Bearer token or an API key header. <code>-u user:password</code> means HTTP Basic authentication, which
      is base64 of the pair, not encryption. Cookies arrive as a <code>Cookie</code> header. These values are secrets: redact them before sharing code, and never put
      them in a public repository.
    </p>
    <h3>Flags that are not converted</h3>
    <p>
      Some options affect how curl behaves rather than what the request is: progress output, timeouts, proxies and retries. The converter lists the ones it
      ignores instead of dropping them silently, so you know to add equivalent settings, such as a timeout, in your own code.
    </p>
  </>
);

export default function Page() {
  return (
    <ToolPage site={site} slug={SLUG} steps={STEPS} faqs={FAQS} about={ABOUT}>
      <Tool />
    </ToolPage>
  );
}
