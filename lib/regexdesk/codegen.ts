// Ready-to-paste snippets that use a pattern in other languages, with string-literal escaping per language.

export type Lang = "javascript" | "python" | "php" | "java" | "csharp" | "go" | "ruby";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "javascript", label: "JavaScript" },
  { id: "python", label: "Python" },
  { id: "php", label: "PHP" },
  { id: "java", label: "Java" },
  { id: "csharp", label: "C#" },
  { id: "go", label: "Go" },
  { id: "ruby", label: "Ruby" },
];

export type Snippet = { code: string; notes: string[] };

/** Double-quoted string literal with C-style escapes (Java, C#, Go, JS, Python all accept this form). */
export function dq(s: string): string {
  let out = '"';
  for (const ch of s) {
    const c = ch.codePointAt(0)!;
    if (ch === "\\") out += "\\\\";
    else if (ch === '"') out += '\\"';
    else if (ch === "\n") out += "\\n";
    else if (ch === "\r") out += "\\r";
    else if (ch === "\t") out += "\\t";
    else if (c < 0x20 || c === 0x7f) out += "\\u" + c.toString(16).padStart(4, "0");
    else out += ch;
  }
  return out + '"';
}

/** Single-quoted literal where only \ and ' are special (PHP, Ruby, PowerShell uses '' instead). */
export const sq = (s: string) => `'${s.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;

/** C# verbatim string: @"..." with doubled quotes. */
export const csVerbatim = (s: string) => `@"${s.replace(/"/g, '""')}"`;

/** Go raw string when possible (no backtick), else an interpreted string. */
export const goString = (s: string) => (s.includes("`") ? dq(s) : `\`${s}\``);

/** JavaScript regex literal body: forward slashes and line breaks must be escaped. */
export function jsLiteral(pattern: string, flags: string): string {
  if (pattern === "") return `new RegExp("", ${dq(flags)})`;
  let out = "";
  let inClass = false;
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    if (c === "\\") {
      out += c + (pattern[i + 1] ?? "");
      i++;
    } else {
      if (c === "[") inClass = true;
      else if (c === "]") inClass = false;
      out += c === "/" && !inClass ? "\\/" : c === "\n" ? "\\n" : c === "\r" ? "\\r" : c;
    }
  }
  return `/${out}/${flags}`;
}

/** Python uses (?P<name>…) for named groups. */
export const toPythonPattern = (p: string) => p.replace(/\(\?<(?![=!])([A-Za-z_]\w*)>/g, "(?P<$1>");

const has = (flags: string, f: string) => flags.includes(f);
const unique = (xs: string[]) => [...new Set(xs)];

/** Notes about syntax that must change when porting a JavaScript pattern. */
function portNotes(pattern: string, lang: Lang, flags: string): string[] {
  const notes: string[] = [];
  const named = /\(\?<(?![=!])[A-Za-z_]/.test(pattern);
  const lookbehind = /\(\?<[=!]/.test(pattern);
  const backref = /\\[1-9]|\\k</.test(pattern);
  if (has(flags, "y")) notes.push("The sticky (y) flag has no direct equivalent; anchor with \\G (PCRE/Java) or match() at a position.");
  if (has(flags, "u") || has(flags, "v")) notes.push("Unicode mode: this language treats text as Unicode by default or needs its own flag.");
  if (/\\p\{/.test(pattern) && (lang === "python" || lang === "ruby")) {
    notes.push(lang === "python" ? "\\p{…} needs the third-party regex module in Python (the built-in re module does not support it)." : "Ruby supports \\p{…} but property names differ slightly (e.g. \\p{Alpha}).");
  }
  if (lang === "go") {
    if (lookbehind || /\(\?[=!]/.test(pattern)) notes.push("Go uses RE2: no lookahead or lookbehind.");
    if (backref) notes.push("Go uses RE2: no backreferences.");
  }
  if (lang === "python" && named) notes.push("Named groups were rewritten to (?P<name>…).");
  if (lang === "csharp" && lookbehind) notes.push(".NET supports variable-length lookbehind, which is more permissive than JavaScript.");
  if (lang === "php" && named) notes.push("PHP (PCRE) accepts (?<name>…), (?P<name>…) and (?'name'…).");
  if (lang === "ruby" && has(flags, "s")) notes.push("Ruby's m flag is the equivalent of JavaScript's s flag; ^ and $ always match at line breaks.");
  if (lang === "java" && named) notes.push("Java group names may only contain letters and digits (no underscores).");
  return notes;
}

/** Builds a snippet that runs the pattern over a `text` variable and prints each match. */
export function codeFor(lang: Lang, pattern: string, flags: string): Snippet {
  const f = flags;
  const notes = portNotes(pattern, lang, flags);
  let code: string;
  switch (lang) {
    case "javascript": {
      const gf = has(f, "g") ? f : f + "g";
      code = `const re = ${jsLiteral(pattern, gf)};\nconst text = "...";\nfor (const m of text.matchAll(re)) {\n  console.log(m[0], m.index, m.groups);\n}`;
      break;
    }
    case "python": {
      const fl = unique([has(f, "i") && "re.IGNORECASE", has(f, "m") && "re.MULTILINE", has(f, "s") && "re.DOTALL"].filter(Boolean) as string[]);
      const lit = dq(toPythonPattern(pattern));
      const raw = !/[\n\r"]/.test(pattern) && !pattern.endsWith("\\") ? `r"${toPythonPattern(pattern)}"` : lit;
      code = `import re\n\npattern = re.compile(${raw}${fl.length ? ", " + fl.join(" | ") : ""})\ntext = "..."\nfor m in pattern.finditer(text):\n    print(m.group(0), m.start(), m.groupdict())`;
      break;
    }
    case "php": {
      const mods = unique([has(f, "i") && "i", has(f, "m") && "m", has(f, "s") && "s", (has(f, "u") || has(f, "v")) && "u"].filter(Boolean) as string[]).join("");
      const body = pattern.replace(/(^|[^\\])\//g, "$1\\/");
      code = `<?php\n$pattern = ${sq(`/${body}/${mods}`)};\n$text = '...';\npreg_match_all($pattern, $text, $matches, PREG_SET_ORDER);\nprint_r($matches);`;
      if (/\//.test(pattern)) notes.push("Forward slashes were escaped because / is the delimiter.");
      break;
    }
    case "java": {
      const fl = unique([has(f, "i") && "Pattern.CASE_INSENSITIVE", has(f, "m") && "Pattern.MULTILINE", has(f, "s") && "Pattern.DOTALL", (has(f, "u") || has(f, "v")) && "Pattern.UNICODE_CASE"].filter(Boolean) as string[]);
      code = `import java.util.regex.*;\n\nPattern p = Pattern.compile(${dq(pattern)}${fl.length ? ", " + fl.join(" | ") : ""});\nMatcher m = p.matcher("...");\nwhile (m.find()) {\n    System.out.println(m.group() + " @ " + m.start());\n}`;
      break;
    }
    case "csharp": {
      const fl = unique([has(f, "i") && "RegexOptions.IgnoreCase", has(f, "m") && "RegexOptions.Multiline", has(f, "s") && "RegexOptions.Singleline"].filter(Boolean) as string[]);
      const lit = /[\n\r]/.test(pattern) ? dq(pattern) : csVerbatim(pattern);
      code = `using System.Text.RegularExpressions;\n\nvar re = new Regex(${lit}${fl.length ? ", " + fl.join(" | ") : ""});\nforeach (Match m in re.Matches("...")) {\n    Console.WriteLine($"{m.Value} @ {m.Index}");\n}`;
      break;
    }
    case "go": {
      const prefix = unique([has(f, "i") && "i", has(f, "m") && "m", has(f, "s") && "s"].filter(Boolean) as string[]).join("");
      const p = (prefix ? `(?${prefix})` : "") + pattern.replace(/\(\?<(?![=!])([A-Za-z_]\w*)>/g, "(?P<$1>");
      code = `package main\n\nimport (\n\t"fmt"\n\t"regexp"\n)\n\nfunc main() {\n\tre := regexp.MustCompile(${goString(p)})\n\tfor _, m := range re.FindAllStringSubmatch("...", -1) {\n\t\tfmt.Println(m)\n\t}\n}`;
      if (/\(\?<(?![=!])/.test(pattern)) notes.push("Named groups were rewritten to (?P<name>…) for Go's regexp package.");
      break;
    }
    case "ruby": {
      const mods = unique([has(f, "i") && "i", has(f, "s") && "m", has(f, "x") && "x"].filter(Boolean) as string[]).join("");
      const body = pattern.replace(/(^|[^\\])\//g, "$1\\/");
      code = `re = /${body}/${mods}\ntext = '...'\ntext.scan(re) { puts Regexp.last_match[0] }`;
      break;
    }
  }
  return { code, notes };
}
