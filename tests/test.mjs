// Zero-dependency tests for ErrorBeacon: node tests/test.mjs
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
const ok = (cond, msg) => { cond ? pass++ : (fail++, console.error("FAIL:", msg)); };
for (const f of ["index.html","README.md","LICENSE","docs/PARITY_AND_LIMITS.md","assets/logo.svg","assets/hero.svg"])
  ok(existsSync(join(root,f)), "exists " + f);
// Vector artwork shipped as text SVG (binary PNGs cannot travel through the push route)
ok(readFileSync(join(root,"assets/hero.svg"),"utf8").includes("1600"), "hero.svg is 1600x900 vector");
ok(readFileSync(join(root,"assets/logo.svg"),"utf8").includes("<svg"), "logo.svg is vector");
ok(readFileSync(join(root,"index.html"),"utf8").includes("assets/hero.svg"), "og/social uses hero.svg");
for (const f of ["assets/hero.svg","assets/logo.svg"])
  ok(statSync(join(root,f)).size > 400, f+" is substantial artwork");
const html = readFileSync(join(root,"index.html"),"utf8");
ok(html.includes("<title>ErrorBeacon"), "title names the app");
for (const needle of ["localStorage","Export","Import",'type="search"',"aria-label","@media","prefers-reduced-motion","assets/logo.svg","keydown","JSON.parse","Blob",'id="proPanel"'])
  ok(html.includes(needle), "index.html contains " + needle);
for (const needle of ['evaluateAlerts', 'scrubPII', 'releaseHealth', 'bulkResolve', 'addComment', 'sdkSnippet', 'exportCsv', 'exportMd', 'spike'])
  ok(html.includes(needle), "pro feature present: " + needle);
ok(!/\beval\s*\(/.test(html), "no eval()");
ok(!/\bfetch\s*\(\s*[\"'`]|new XMLHttpRequest|new WebSocket/.test(html), "no network calls (local-first)");
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? "";
ok(script.length > 5000, "inline app script is substantial (" + script.length + " chars)");
try { new Function(script); ok(true,"inline JS parses"); } catch(e) { ok(false,"inline JS parses: " + e.message); }
const readme = readFileSync(join(root,"README.md"),"utf8");
for (const needle of ["assets/hero.svg","Quick start","Features","Pro pack","Keyboard","Architecture","Honest limits","MIT","tests/test.mjs"])
  ok(readme.includes(needle), "README contains " + needle);
const parity = readFileSync(join(root,"docs/PARITY_AND_LIMITS.md"),"utf8");
ok(parity.includes("Pro pack additions"), "parity doc covers pro pack");
ok(readFileSync(join(root,"LICENSE"),"utf8").includes("MIT License"), "MIT license present");
const svg = readFileSync(join(root,"assets/logo.svg"),"utf8");
ok(svg.startsWith("<svg") && svg.includes("viewBox"), "logo is a valid svg");
const all = html + readme + svg + parity;
ok(!new RegExp(["Osc"+"ar","fauv"+"arque","M1000"+"coder"].join("|"),"i").test(all), "no personal information");
ok(!/(sentry|context7|modelcontextprotocol\.io)/i.test(all), "no copied third-party branding");
ok(!/(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[A-Z0-9]{16}|-----BEGIN [A-Z ]*PRIVATE KEY)/.test(all), "no secrets");

// --- Engine unit tests (extracted from the shipped app) ---
const engineSrc = html.match(/\/\*ENGINE-START\*\/([\s\S]*?)\/\*ENGINE-END\*\//)?.[1] ?? "";
ok(engineSrc.length > 1000, "engine block present");
const E = new Function(engineSrc + ";return {normalizeForFingerprint,parseLogText,normalizeIssue}")();
ok(E.normalizeForFingerprint("Payment failed for user 4821") === E.normalizeForFingerprint("Payment failed for user 97"), "fingerprint ignores ids/numbers");
ok(E.normalizeForFingerprint("at run (app.js:42:7)") === E.normalizeForFingerprint("at run (app.js:99:1)"), "fingerprint ignores line numbers");
ok(E.parseLogText('{"title":"Boom","level":"fatal"}').length === 1, "parses single JSON event");
ok(E.parseLogText('{"title":"A"}\n{"title":"B"}').length === 2, "parses NDJSON");
const plain = E.parseLogText("Error: Cache stampede\n    at get (cache/store.js:88:11)\nWARN: slow query 3200ms");
ok(plain.length === 2 && plain[0].culprit.includes("cache/store.js"), "parses plain stack traces with culprit");
ok(plain[1].level === "warning", "plain WARN level detected");
ok(E.parseLogText("").length === 0 && E.parseLogText("   ").length === 0, "empty input -> no events");
const norm = E.normalizeIssue({title:"X",level:"bogus",status:"weird",count:"12",trend:[1,"a",3]},0);
ok(norm.level === "error" && norm.status === "unresolved" && norm.count === 12, "import normalisation whitelists enums");
ok(E.normalizeIssue(null,0) === null && E.normalizeIssue({},0) === null, "import rejects junk rows");
for (const needle of ["ingestLogs","parseLogText","regressionReport","alertPayload","resetDemo","normalizeIssue"])
  ok(html.includes(needle), "engine feature present: " + needle);

console.log(`ErrorBeacon: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
