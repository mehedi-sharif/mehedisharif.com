// Plain HTML pages for the confirmation link.
export function page(title, body, status = 200) {
  return new Response(
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title} — Mehedi Sharif</title>
<style>
:root { color-scheme: light dark; --ink: #030407; --muted: #55594e; --paper: #fafaf7; --line: #dcdfd3; --main: #033b38; --on-main: #fff; }
@media (prefers-color-scheme: dark) { :root { --ink: #ecede4; --muted: #b8cec9; --paper: #021f1d; --line: #436c66; --main: #cde314; --on-main: #033b38; } }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--paper); color: var(--ink); font: 1.0625rem/1.6 "Inter Tight", system-ui, sans-serif; }
main { width: min(100% - 3rem, 32rem); padding-block: 3rem; overflow-wrap: anywhere; }
h1 { margin: 0 0 1rem; font-size: 2rem; font-weight: 400; line-height: 1.15; }
p { margin: 0 0 1.25rem; color: var(--muted); }
dl { margin: 0 0 2rem; }
dt { color: var(--muted); font-size: .875rem; }
dd { margin: 0 0 1rem; white-space: pre-wrap; }
button { padding: .8em 1.6em; border: 0; border-radius: 999px; background: var(--main); color: var(--on-main); font: inherit; cursor: pointer; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
</style>
</head>
<body><main><h1>${title}</h1>${body}</main></body>
</html>`,
    {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
        "Referrer-Policy": "no-referrer",
        "X-Robots-Tag": "noindex",
      },
    },
  );
}
