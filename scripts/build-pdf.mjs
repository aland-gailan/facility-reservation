// Builds the Moodle PDF for one milestone from the repository's Markdown.
// Usage: bash scripts/build-pdf.sh <milestone> [--draft]
// Cover page (title, module, team, repository link, commit), a contents list
// with page numbers, every deliverable document, rendered Mermaid diagrams,
// and appendices. Relative links point inside the PDF when the target is
// included, otherwise to GitHub at the same commit.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const root = process.cwd();
const req = createRequire(path.join(root, ".pdf-tools", "package.json"));
const { Marked } = req("marked");
const puppeteer = req("puppeteer");

const milestone = process.argv[2];
const draft = process.argv.includes("--draft");
const REPO = "https://github.com/aland-gailan/facility-reservation";

const MANIFEST = {
  1: {
    title: "Milestone 1: Sprint 0 Kickoff",
    subtitle: "Vision, Backlog, Wireframes and Repository Setup",
    docs: [
      "docs/milestone-1/01-vision-and-scope.md",
      "docs/milestone-1/02-initial-domain-model.md",
      "docs/milestone-1/03-backlog-and-acceptance.md",
      "docs/milestone-1/04-wireframes-and-plan.md",
      "docs/milestone-1/05-team-agreements-and-dod.md",
      "docs/milestone-1/evidence-note.md",
    ],
    appendices: [
      "README.md",
      "docs/starter/README.md",
      "docs/starter/FacilityCoordinator.java",
      "docs/starter/LegacyOvertimePenaltyReport.java",
      "docs/traceability.md",
      "docs/time-log.md",
      "docs/ai-assistance/milestone-1.md",
    ],
  },
  2: {
    title: "Milestone 2: Sprint 1",
    subtitle: "SOLID Modelling and Simulated TDD",
    docs: [
      "docs/milestone-2/01-smells-and-solid-model.md",
      "docs/milestone-2/02-interfaces-and-dip.md",
      "docs/milestone-2/03-tdd-and-test-doubles.md",
      "docs/milestone-2/04-sprint-1-retrospective.md",
    ],
    appendices: [
      "README.md",
      "docs/traceability.md",
      "docs/time-log.md",
      "docs/ai-assistance/milestone-2.md",
      "docs/starter/FacilityCoordinator.java",
    ],
  },
  3: {
    title: "Milestone 3: Sprint 2",
    subtitle: "Design Patterns and Layered Architecture",
    docs: [
      "docs/milestone-3/01-adapter-and-creational-patterns.md",
      "docs/milestone-3/02-strategy-and-state-models.md",
      "docs/milestone-3/03-layered-package-architecture.md",
      "docs/ADR-001-layered-architecture.md",
      "docs/milestone-3/04-sprint-2-retrospective.md",
    ],
    appendices: [
      "README.md",
      "docs/traceability.md",
      "docs/time-log.md",
      "docs/ai-assistance/milestone-3.md",
    ],
  },
  4: {
    title: "Milestone 4: Sprint 3",
    subtitle: "Legacy Refactoring, Flow Metrics, Contract Testing and CI/CD",
    docs: [
      "docs/milestone-4/01-legacy-characterisation-and-seam.md",
      "docs/milestone-4/02-flow-metrics-and-change-impact.md",
      "docs/milestone-4/03-boundary-tests-flag-and-cicd.md",
      "docs/ADR-002-injected-change-and-flag.md",
      "docs/milestone-4/04-sprint-3-retrospective.md",
    ],
    appendices: [
      "README.md",
      "docs/traceability.md",
      "docs/time-log.md",
      "docs/ai-assistance/milestone-4.md",
      "docs/starter/LegacyOvertimePenaltyReport.java",
    ],
  },
};
const spec = MANIFEST[milestone];
if (!spec) { console.error(`No manifest for milestone ${milestone}`); process.exit(2); }

const git = (...a) => execFileSync("git", a, { cwd: root }).toString().trim();
const commit = git("rev-parse", "HEAD");
const dirty = git("status", "--porcelain", "--untracked-files=no", "--", "docs", "README.md") !== "";
const files = [...spec.docs, ...spec.appendices];
for (const f of files) if (!fs.existsSync(path.join(root, f))) { console.error(`Missing ${f}`); process.exit(1); }

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// GitHub-style heading slug.
const plain = (s) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, "").replace(/[`*_]/g, "");
const slug = (s) => plain(s).trim().toLowerCase().replace(/[^\p{L}\p{N}\- ]/gu, "").replace(/ /g, "-");

const idOf = (f) => `d${files.indexOf(f)}`;
function rewrite(href, from) {
  if (/^[a-z]+:/i.test(href)) return href;
  if (href.startsWith("#")) return `#${idOf(from)}-${href.slice(1)}`;
  const [p, frag] = href.split("#");
  const target = path.normalize(path.join(path.dirname(from), p));
  if (files.includes(target)) return frag ? `#${idOf(target)}-${frag}` : `#${idOf(target)}`;
  const kind = fs.existsSync(path.join(root, target)) && fs.statSync(path.join(root, target)).isDirectory() ? "tree" : "blob";
  return `${REPO}/${kind}/${commit}/${target}${frag ? "#" + frag : ""}`;
}

function render(file) {
  const src = fs.readFileSync(path.join(root, file), "utf8");
  const id = idOf(file);
  if (file.endsWith(".java")) {
    return `<h1 id="${id}">${esc(path.basename(file))}</h1><p class="src">${esc(file)}</p><pre><code>${esc(src)}</code></pre>`;
  }
  const seen = new Map();
  let first = true;
  const md = new Marked({
    gfm: true,
    renderer: {
      heading(text, level, raw) {
        let s = slug(raw);
        const n = seen.get(s) ?? 0; seen.set(s, n + 1);
        if (n) s = `${s}-${n}`;
        const anchor = first ? ` id="${id}"` : "";
        const h = `<h${level}${anchor}><a id="${id}-${s}"></a>${text}</h${level}>`;
        if (first) { first = false; return h + `<p class="src">${esc(file)}</p>`; }
        return h;
      },
      link(href, title, text) { return `<a href="${esc(rewrite(href, file))}">${text}</a>`; },
      code(code, lang) {
        if (lang === "mermaid") return `<pre class="mermaid">${esc(code)}</pre>`;
        return `<pre><code>${esc(code)}</code></pre>`;
      },
    },
  });
  return md.parse(src);
}

const titleOf = (f) => {
  if (f.endsWith(".java")) return path.basename(f);
  const m = fs.readFileSync(path.join(root, f), "utf8").match(/^# (.+)$/m);
  return m ? plain(m[1]) : f;
};

function html(pages) {
  const row = (f, label) => `<tr><td>${label}</td><td><a href="#${idOf(f)}">${esc(titleOf(f))}</a><div class="src">${esc(f)}</div></td><td class="pg">${pages?.[idOf(f)] ?? ""}</td></tr>`;
  const toc = [
    ...spec.docs.map((f, i) => row(f, String(i + 1))),
    ...spec.appendices.map((f, i) => row(f, "A" + (i + 1))),
  ].join("");
  const body = [
    ...spec.docs.map((f) => `<section class="doc">${render(f)}</section>`),
    `<section class="doc part"><h1>Appendices</h1><p>Supporting files from the repository, included so that this package can be read on its own. The repository remains the main submission.</p></section>`,
    ...spec.appendices.map((f) => `<section class="doc">${render(f)}</section>`),
  ].join("\n");
  const built = new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>SE506 ${esc(spec.title)}</title><style>
  @page { size: A4; margin: 18mm 16mm 18mm 16mm; }
  body { font-family: -apple-system, "Helvetica Neue", Arial, sans-serif; font-size: 10pt; line-height: 1.4; color: #111; }
  h1 { font-size: 17pt; margin: 0 0 2pt; } h2 { font-size: 13pt; margin-top: 16pt; border-bottom: 1px solid #ccc; padding-bottom: 2pt; }
  h3 { font-size: 11pt; margin-top: 12pt; } h4 { font-size: 10pt; }
  h2, h3, h4 { break-after: avoid; }
  .src { font-family: Menlo, monospace; font-size: 8pt; color: #555; margin: 0 0 8pt; }
  table { border-collapse: collapse; width: 100%; margin: 6pt 0; font-size: 8.5pt; }
  th, td { border: 1px solid #bbb; padding: 3pt 4pt; vertical-align: top; text-align: left; }
  th { background: #eee; } tr { break-inside: avoid; }
  code { font-family: Menlo, monospace; font-size: 8.5pt; background: #f3f3f3; padding: 0 2px; }
  pre { background: #f6f6f6; border: 1px solid #ddd; padding: 6pt; font-size: 7.5pt; line-height: 1.25; white-space: pre-wrap; break-inside: avoid; }
  pre code { background: none; padding: 0; font-size: inherit; }
  pre.mermaid { background: none; border: none; text-align: center; }
  pre.mermaid svg { max-width: 100%; height: auto; }
  a { color: #0645ad; text-decoration: none; }
  .doc { break-before: page; }
  .cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; }
  .cover h1 { font-size: 24pt; } .cover .sub { font-size: 14pt; margin-bottom: 24pt; }
  .cover table td { border: none; font-size: 10.5pt; padding: 3pt 8pt 3pt 0; } .cover table td:first-child { color: #555; width: 32%; }
  .draft { border: 2px solid #111; padding: 8pt; font-weight: bold; margin-top: 18pt; }
  .toc td.pg { text-align: right; width: 12mm; } .toc td:first-child { width: 10mm; }
  .turned { break-before: page; break-after: page; width: 178mm; height: 255mm; position: relative; }
  .turned svg { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) rotate(90deg); }
  .marker { position: absolute; color: #fff; font-size: 1pt; }
  </style></head><body>
  <section class="cover">
    <div>University of Kurdistan Hewl&ecirc;r (UKH), Department of Computer Science and Engineering</div>
    <h1>SE506 ${esc(spec.title)}</h1><div class="sub">${esc(spec.subtitle)}</div>
    <div>Domain B: University Room and Facility Reservation System</div><br>
    <table>
      <tr><td>Module</td><td>SE506 Object Oriented Development and Agile Practices</td></tr>
      <tr><td>Module leader</td><td>Dr. Polla Abdulhamid Fattah</td></tr>
      <tr><td>Team</td><td>Aland (GitHub aland-gailan)<br>Shko Jabbar Jawhar (GitHub ShkoJ)</td></tr>
      <tr><td>Repository</td><td><a href="${REPO}">${REPO}</a></td></tr>
      <tr><td>Commit</td><td><code>${commit}</code>${dirty ? " (with uncommitted changes)" : ""}</td></tr>
      <tr><td>Built</td><td>${built}</td></tr>
      <tr><td>Delivery mode</td><td>Design only, as agreed with the module leader: Markdown and Mermaid, no Java implementation</td></tr>
    </table>
    ${draft ? `<div class="draft">DRAFT. Built for checking, not for submission: it includes work from pull requests that are not merged yet, so the commit above is not on main.</div>` : ""}
  </section>
  <section class="doc"><h1>Contents</h1><p>The repository is the main submission; this PDF packages the same files at the commit on the cover. Page numbers are PDF pages.</p>
  <table class="toc"><tr><th>#</th><th>Document</th><th>Page</th></tr>${toc}</table></section>
  ${pages ? body : body.replace(/<section class="doc">(<h1 id="(d\d+)")/g, '<section class="doc"><span class="marker">@@$2@@</span>$1')}
  </body></html>`;
}

async function pdf(browser, content, out) {
  const page = await browser.newPage();
  await page.setContent(content, { waitUntil: "load" });
  await page.addScriptTag({ path: path.join(root, ".pdf-tools/node_modules/mermaid/dist/mermaid.min.js") });
  const failed = await page.evaluate(async () => {
    window.mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "strict" });
    try { await window.mermaid.run({ querySelector: "pre.mermaid" }); } catch (e) { return String(e); }
    // A diagram much wider than tall is unreadable at page width: give it its own page, turned sideways.
    for (const svg of document.querySelectorAll("pre.mermaid svg")) {
      const vb = svg.viewBox.baseVal;
      if (vb.width / vb.height < 1.6 || vb.width < 900) continue;
      const box = document.createElement("div");
      box.className = "turned";
      svg.parentElement.replaceWith(box);
      box.appendChild(svg);
      svg.removeAttribute("width"); svg.style.maxWidth = "none";
      const w = 255, h = Math.min(176, 255 * vb.height / vb.width);
      svg.style.width = w + "mm"; svg.style.height = h + "mm";
    }
    return null;
  });
  if (failed) throw new Error("Mermaid failed: " + failed);
  await page.pdf({
    path: out, format: "A4", printBackground: true, displayHeaderFooter: true,
    margin: { top: "18mm", bottom: "18mm", left: "16mm", right: "16mm" },
    headerTemplate: `<div style="font-size:7pt;color:#777;width:100%;padding:0 16mm;">SE506 ${esc(spec.title)}, Domain B${draft ? " (DRAFT)" : ""}</div>`,
    footerTemplate: `<div style="font-size:7pt;color:#777;width:100%;padding:0 16mm;text-align:right;">Page <span class="pageNumber"></span> of <span class="totalPages"></span> &middot; ${commit.slice(0, 7)}</div>`,
  });
  await page.close();
}

const outDir = path.join(root, "submissions");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, `SE506-Milestone-${milestone}-Domain-B${draft ? "-DRAFT" : ""}.pdf`);
const tmp = path.join(os.tmpdir(), `m${milestone}-pass1.pdf`);
const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
await pdf(browser, html(null), tmp);
const pages = JSON.parse(execFileSync("python3", ["-c", `
import fitz, json, re, sys
d = fitz.open(sys.argv[1]); r = {}
for i, p in enumerate(d):
    for m in re.findall(r"@@(d\\d+)@@", p.get_text()):
        r.setdefault(m, i + 1)
print(json.dumps(r))`, tmp]).toString());
const missing = files.map(idOf).filter((k) => !pages[k]);
if (missing.length) throw new Error("No page found for " + missing.join(", "));
await pdf(browser, html(pages), out);
await browser.close();
console.log(`Wrote ${path.relative(root, out)} from ${commit.slice(0, 7)}${dirty ? " (dirty)" : ""}`);
