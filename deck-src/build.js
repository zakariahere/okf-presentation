const pptxgen = require("pptxgenjs");
const path = require("path");
const SKILL = process.argv[2];
const OUT = process.argv[3];
const { applyTheme } = require(path.join(SKILL, "scripts/apply_theme.js"));

const THEME = {
  name: "Zakaria Bouazza",
  headFontFace: "Space Grotesk",
  bodyFontFace: "Hanken Grotesk",
  colors: {
    dk1: "0B1018", lt1: "FFFFFF", dk2: "46546C", lt2: "F5F7FB",
    accent1: "315CFD", accent2: "A8C7FF", accent3: "BB3045", accent4: "147653",
    accent5: "5D6B82", accent6: "93610B", hlink: "315CFD", folHlink: "2448CF",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.title = "Open Knowledge Format v0.3";
pres.author = "Zak";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "TITLE_DARK",
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.2, w: 11.7, h: 1.6, fontSize: 48, bold: true, color: C.background1, valign: "bottom", align: "left", fontFace: "Space Grotesk" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.0, w: 11.7, h: 1.4, fontSize: 22, color: C.accent2, valign: "top" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "SECTION",
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.6, w: 11.7, h: 1.4, fontSize: 44, bold: true, color: C.background1, valign: "bottom", align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.1, w: 11.7, h: 1.0, fontSize: 20, color: C.accent2, valign: "top" }, text: "" } },
  ],
  slideNumber: { x: 12.4, y: 6.95, w: 0.6, h: 0.35, fontSize: 10, color: C.accent5 },
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.background2 },
  margin: [0.5, 0.6, 0.6, 0.6],
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.5, w: 12.1, h: 0.85, fontSize: 32, bold: true, color: C.text1, valign: "middle", align: "left" }, text: "" } },
    { text: { text: "ZAKARIA BOUAZZA  ·  OPEN KNOWLEDGE FORMAT v0.3", options: { x: 0.6, y: 6.95, w: 8, h: 0.35, fontSize: 9, color: C.accent5, fontFace: "IBM Plex Mono", charSpacing: 1 } } },
  ],
  slideNumber: { x: 12.4, y: 6.95, w: 0.6, h: 0.35, fontSize: 10, color: C.accent5 },
});

let section = "";
function sec(title) { section = title; pres.addSection({ title }); }
function content(title, notes) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.62, y: 0.33, w: 0.1, h: 0.1, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: nm("eyeSq") });
  s.addText(section.toUpperCase(), { x: 0.82, y: 0.2, w: 8, h: 0.35, fontFace: "IBM Plex Mono", fontSize: 11, bold: true, color: C.accent1, charSpacing: 2, margin: 0, valign: "middle", isTextBox: true, objectName: nm("eyebrow") });
  if (notes) s.addNotes(notes);
  return s;
}
function divider(title, sub, notes) {
  const s = pres.addSlide({ masterName: "SECTION", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  s.addText(sub, { placeholder: "body" });
  if (notes) s.addNotes(notes);
  return s;
}
let n = 0;
const nm = (p) => `${p}-${++n}`;

function card(s, x, y, w, h, head, body, o = {}) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, rectRadius: 0.08, fill: { color: o.fill || C.background1 },
    line: { color: o.fill || "D5DEEC", width: 0.75 }, objectName: nm("card"),
  });
  if (o.badge) {
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y + 0.25, w: 0.5, h: 0.5, fill: { color: o.badgeColor || C.accent1 }, line: { color: o.badgeColor || C.accent1 }, objectName: nm("badge") });
    s.addText(o.badge, { x: x + 0.25, y: y + 0.25, w: 0.5, h: 0.5, align: "center", valign: "middle", fontSize: 16, bold: true, color: C.background1, margin: 0, isTextBox: true, objectName: nm("badgeText") });
  }
  const hx = o.badge ? x + 0.9 : x + 0.25;
  s.addText(head, { x: hx, y: y + 0.2, w: w - (hx - x) - 0.2, h: 0.6, fontSize: o.headSize || 18, bold: true, color: o.headColor || C.text1, valign: "middle", margin: 0, isTextBox: true, objectName: nm("cardHead") });
  s.addText(body, { x: x + 0.25, y: y + 0.9, w: w - 0.5, h: h - 1.05, fontSize: o.bodySize || 14, color: o.bodyColor || C.text2, valign: "top", margin: 0, isTextBox: true, objectName: nm("cardBody"), paraSpaceAfter: 4 });
}
function code(s, x, y, w, h, text, size = 12) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.06, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: nm("codeBg") });
  s.addText(text, { x: x + 0.2, y: y + 0.15, w: w - 0.4, h: h - 0.3, fontFace: "IBM Plex Mono", fontSize: size, color: C.background2, valign: "top", margin: 0, isTextBox: true, objectName: nm("code") });
}
function bullets(s, items, x, y, w, h, size = 16) {
  s.addText(items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1 } })),
    { x, y, w, h, fontSize: size, color: C.text2, valign: "top", paraSpaceAfter: 8, isTextBox: true, objectName: nm("bullets") });
}
function table(s, rows, x, y, w, colW, size = 13) {
  const head = rows[0].map((t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.accent1 } } }));
  const body = rows.slice(1).map((r, i) => r.map((t) => ({ text: t, options: { color: C.text1, fill: { color: i % 2 ? C.background1 : C.background2 } } })));
  s.addTable([head, ...body], { x, y, w, colW, fontSize: size, border: { type: "solid", pt: 0.5, color: "D5DEEC" }, valign: "middle", margin: 0.06, objectName: nm("table") });
}

function quiz(lesson, question, files, answer) {
  const s = content("Check yourself · lesson " + lesson, "ANSWER: " + answer);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.6, w: 12.1, h: 3.2, rectRadius: 0.08, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: nm("qBg") });
  s.addText("?", { x: 0.9, y: 1.8, w: 1.2, h: 1.4, fontSize: 80, bold: true, color: C.accent1, fontFace: "Space Grotesk", margin: 0, isTextBox: true, objectName: nm("qMark") });
  s.addText(question, { x: 2.3, y: 1.9, w: 10.1, h: 2.6, fontSize: 26, bold: true, color: C.background1, valign: "middle", fontFace: "Space Grotesk", margin: 0, isTextBox: true, objectName: nm("q") });
  s.addText(files, { x: 0.6, y: 5.1, w: 12.1, h: 0.5, fontFace: "IBM Plex Mono", fontSize: 14, color: C.accent1, margin: 0, isTextBox: true, objectName: nm("qFile") });
  s.addText("Answer in the speaker notes", { x: 0.6, y: 5.7, w: 12.1, h: 0.5, fontSize: 14, italic: true, color: C.accent5, margin: 0, isTextBox: true, objectName: nm("qHint") });
  return s;
}

// ================= 1. Opening =================
sec("Opening");
{
  const s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: section });
  s.addText("Open Knowledge Format", { placeholder: "title" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.82, y: 1.95, w: 0.12, h: 0.12, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: nm("eyeSq") });
  s.addText("ZAKARIA BOUAZZA  ·  TECH TALK  ·  2026-12-15", { x: 1.05, y: 1.8, w: 10, h: 0.4, fontFace: "IBM Plex Mono", fontSize: 13, bold: true, color: C.accent2, charSpacing: 2, margin: 0, valign: "middle", isTextBox: true, objectName: nm("eyebrow") });
  s.addText([{ text: "Knowledge as Markdown that agents can write, and people can trust", options: { breakLine: true } },
    { text: "OKF v0.3 · open-knowledge-format/open-knowledge-format", options: { fontSize: 16, color: C.accent5 } }], { placeholder: "body" });
  s.addNotes("Opening. OKF is a minimal, vendor-neutral format for knowledge: metadata, context and curated insight about data and systems. Started at Google Cloud, now in its own GitHub org. The old GoogleCloudPlatform repo is a frozen v0.2. Everything today is v0.3.");
}
{
  const s = content("If you can cat a file, you can read OKF",
    "The pitch in one slide. A bundle is a folder of Markdown files with YAML frontmatter. No schema registry, no central authority, no SDK, no required tooling. Ship it with git clone. The key idea: agents write and maintain the corpus continuously, so plain Markdown is not enough. A consumer must be able to answer five questions from frontmatter alone.");
  const qs = [
    ["1", "Provenance", "What was this made from?", "sources + footnotes"],
    ["2", "Trust", "Who confirmed it?", "generated / verified"],
    ["3", "Freshness", "Is it still true?", "stale_after"],
    ["4", "Lifecycle", "Is it the current version?", "status / superseded_by"],
    ["5", "Attestation", "Was the number made the sanctioned way?", "Attested Computation"],
  ];
  const w = 2.3, g = 0.15, x0 = 0.6;
  qs.forEach((q, i) => {
    const x = x0 + i * (w + g);
    card(s, x, 1.6, w, 3.6, q[1], q[2], { badge: q[0], headSize: 15, bodySize: 15 });
    s.addText(q[3], { x: x + 0.25, y: 4.45, w: w - 0.5, h: 0.55, fontFace: "IBM Plex Mono", fontSize: 12, color: C.accent1, bold: true, margin: 0, isTextBox: true, objectName: nm("field") });
  });
  s.addText("Readable without tools · parseable without SDKs · diffable in git · portable across orgs", { x: 0.6, y: 5.6, w: 12.1, h: 0.6, fontSize: 18, italic: true, color: C.accent1, isTextBox: true, objectName: nm("tagline") });
}
{
  const s = content("Why backend developers should care",
    "Audience hook for Scala backend devs. Our services already have knowledge scattered across OpenAPI specs, Avro/Protobuf schemas, Kafka topic docs, runbooks and ADRs. OKF does not replace those schemas; it refers to them (the spec repo ships use-case guides for Avro, Protobuf and OpenAPI). And the consumer rules will feel familiar: it is the tolerant-reader pattern, like a circe decoder that ignores unknown fields and defaults missing ones.");
  card(s, 0.6, 1.5, 3.9, 2.4, "Services & APIs", "API Endpoint concepts that point to the OpenAPI spec, not copy it.", { badge: "1" });
  card(s, 4.7, 1.5, 3.9, 2.4, "Events & schemas", "Kafka topics, Avro and Protobuf schemas as resources.", { badge: "2" });
  card(s, 8.8, 1.5, 3.9, 2.4, "Runbooks & ADRs", "Playbooks for on-call: circuit breakers, pool saturation.", { badge: "3" });
  card(s, 0.6, 4.2, 12.1, 2.4, "It's the tolerant-reader pattern you already know", "Accept unknown keys and types, treat null/empty as absent, keep what you don't understand on write. Think of a circe decoder with Option fields and no failOnUnknownKeys, plus derived values (trust tier, freshness) that are computed, never stored.", { fill: C.accent2, headColor: C.text1, bodyColor: C.text1, bodySize: 16 });
}
{
  const s = content("Today's path",
    "Agenda. We go from the format, to trust, to the cross-concept part where most mistakes happen, to attested computations, then a live demo in Claude Code.");
  const parts = [
    ["1", "Bundles and concepts", "Folder, frontmatter, reserved files"],
    ["2", "Trust and freshness", "Tiers, downgrade rule, lifecycle"],
    ["3", "Cross-concept links", "Graph, paths, the traps"],
    ["4", "Attested computations", "Sanctioned numbers, attesters"],
    ["5", "Live demo", "Claude Code + official OKF skills"],
  ];
  parts.forEach((p, i) => {
    const y = 1.5 + i * 1.0;
    s.addShape(pres.shapes.OVAL, { x: 0.8, y, w: 0.7, h: 0.7, fill: { color: i === 2 ? C.text1 : C.accent1 }, line: { color: i === 2 ? C.text1 : C.accent1 }, objectName: nm("step") });
    s.addText(p[0], { x: 0.8, y, w: 0.7, h: 0.7, align: "center", valign: "middle", fontSize: 20, bold: true, color: C.background1, margin: 0, isTextBox: true, objectName: nm("stepN") });
    s.addText(p[1], { x: 1.8, y, w: 4.5, h: 0.7, fontSize: 22, bold: true, color: C.text1, valign: "middle", margin: 0, isTextBox: true, objectName: nm("stepT") });
    s.addText(p[2], { x: 6.4, y, w: 6.0, h: 0.7, fontSize: 16, color: C.text2, valign: "middle", margin: 0, isTextBox: true, objectName: nm("stepD") });
  });
}
{
  const s = content("OKF in 5 lessons",
    "The whole talk on one slide. Each lesson answers one question a reader has about agent-written knowledge, with one field and one rule to remember. Every section ends with a 'check yourself' question on the example bundle.");
  table(s, [
    ["#", "Lesson", "Question it answers", "Field", "The one rule"],
    ["1", "Bundles & concepts", "What is it?", "type", "Only type is required. index.md / log.md are never concepts"],
    ["2", "Trust", "Who wrote it, who checked it?", "generated / verified", "Only checks newer than the last rewrite count"],
    ["3", "Lifecycle & freshness", "Is it current? Still true?", "status / superseded_by / stale_after", "Stable and stale are different axes"],
    ["4", "Cross-concept links", "How do concepts connect?", "links + path fields", "Links are untyped. Bare paths resolve from the file"],
    ["5", "Attested computations", "Was the number made the approved way?", "runtime / attester", "Agents fill parameters, never SQL"],
  ], 0.6, 1.6, 12.1, [0.5, 2.5, 3.1, 2.6, 3.4], 15);
}

// ================= 2. Basics =================
sec("Bundles and concepts");
divider("1 · Bundles and concepts", "A directory of Markdown files. That's it.", "Section 1.");
{
  const s = content("A bundle is a folder",
    "Directory structure is domain-independent: the producer organizes it. index.md gives progressive disclosure: an agent reads the listing before opening files. log.md is a dated change history. Both are reserved at every level. Distribute as a git repo (recommended), an archive, or a subdirectory of a bigger repo. The root index.md can carry bundle metadata: okf_version, title, description, license. The description is what an agent reads to choose between bundles.");
  code(s, 0.6, 1.5, 5.6, 5.1,
    "acme-shop/                 bundle root\n  index.md                 okf_version: \"0.3\"\n  log.md                   change history\n  README.md                not a concept\n  tables/\n    index.md\n    orders.md              concept\n    customers.md           concept\n  metrics/\n    revenue.md\n    gross-margin.md\n  computations/\n    revenue-ytd.md\n  references/\n    attesters/sql_equality.py  asset", 13);
  card(s, 6.6, 1.5, 6.1, 1.5, "index.md: progressive disclosure", "* [Title](path) - description. No frontmatter below the root.", {});
  card(s, 6.6, 3.15, 6.1, 1.5, "log.md: what changed, newest first", "## YYYY-MM-DD headings, prose entries, no frontmatter.", {});
  card(s, 6.6, 4.8, 6.1, 1.8, "Root index.md frontmatter", "okf_version, title, description, license. Regenerators MUST keep it. Agents pick a bundle by its description.", { fill: C.accent2, headColor: C.text1, bodyColor: C.text1 });
}
{
  const s = content("Anatomy of a concept",
    "One concept equals one Markdown file. type is the only required key, and types are free strings: no registry, consumers must accept unknown types. Concept ID is the path without .md. Body is CommonMark plus GFM tables and [^label] footnotes. Conventional headings: # Schema, # Examples, # Computation. Extension keys are allowed anywhere; prefix them x-<producer>-<name>; tools must preserve keys they don't understand.");
  code(s, 0.6, 1.5, 6.6, 5.1,
    "---\ntype: Postgres Table          # REQUIRED\ntitle: Orders\ndescription: One row per completed order.\nresource: postgres://shop-db/.../orders\ntags: [sales, orders]\nstatus: stable\ngenerated: { by: \"claude-code/opus\",\n             at: \"2026-11-02T10:00:00Z\" }\nverified:\n  - { by: \"human:bob\", at: \"2026-11-03T09:00:00Z\" }\nstale_after: \"2027-06-30\"\nsources:\n  - id: ddl\n    resource: ../references/ddl/orders.sql\nx-acme-owner: \"team:order-service\"\n---\nOne row per completed order.[^ddl]", 12);
  const items = [
    ["type", "The only required key. Free string, no registry."],
    ["resource", "URI of the real asset. Abstract ideas have none."],
    ["generated / verified", "Who wrote it vs who confirmed it."],
    ["sources + [^id]", "Provenance, attributed per claim."],
    ["x-acme-owner", "Extension key. Must survive round-trips."],
  ];
  items.forEach((it, i) => {
    const y = 1.5 + i * 1.02;
    s.addText(it[0], { x: 7.6, y, w: 5.1, h: 0.4, fontFace: "IBM Plex Mono", fontSize: 15, bold: true, color: C.accent1, margin: 0, isTextBox: true, objectName: nm("k") });
    s.addText(it[1], { x: 7.6, y: y + 0.4, w: 5.1, h: 0.5, fontSize: 15, color: C.text2, margin: 0, isTextBox: true, objectName: nm("v") });
  });
}
{
  const s = content("What is a concept, and what is not",
    "Section 3.2, new and precise in v0.3. This lets README.md, AGENTS.md, SKILL.md live inside a bundle without breaking anything. Trap: index.md with frontmatter and a type in a subdirectory is still not a concept. Reserved filename wins. Validators should warn on Markdown without type, but the bundle stays conformant.");
  table(s, [
    ["File", "Is it a concept?", "Why"],
    ["orders.md with type: …", "Yes", ".md + not reserved + non-empty type"],
    ["README.md, AGENTS.md, SKILL.md", "No (skipped)", "No frontmatter or no type. Validator warns."],
    ["index.md / log.md", "Never", "Reserved, even with type in frontmatter"],
    ["sql_equality.py, diagram.png", "No: asset", "Not .md. Can be a link or path target."],
    [".github/, .obsidian/", "Not in the bundle", "Dot-paths are ignored"],
    ["Symlink leaving the root", "Not followed", "Consumers read only under the bundle root"],
  ], 0.6, 1.6, 12.1, [4.0, 2.6, 5.5], 15);
  s.addText("Conformance is tiny: frontmatter parses as a YAML mapping, and reserved files follow their shape. That's all.", { x: 0.6, y: 5.6, w: 12.1, h: 0.7, fontSize: 17, italic: true, color: C.accent1, isTextBox: true, objectName: nm("note") });
}
quiz(1, "bundles/acme-shop/README.md has no YAML header. Is it a concept?", "bundles/acme-shop/README.md",
  "No. A .md file without frontmatter or without a non-empty type is not a concept. Consumers skip it, validators warn, the bundle stays conformant.");

// ================= 3. Trust =================
sec("Trust and freshness");
divider("2 · Trust and freshness", "Who wrote it is not who checked it.", "Section 2.");
{
  const s = content("Trust tiers are computed, never stored",
    "generated.by is who wrote the current content, generated.at is the last meaningful change (not whitespace or link fixes). verified is a list of {by, at} events. Consumer computes the tier from current events only. Trust tiers are advisory signals, not access control. A concept with no trust fields is still consumable.");
  const tiers = [
    ["Unverified", "No current verified event", C.accent5],
    ["Machine-confirmed", "Current events from process:, team:, tool/version only", C.accent4],
    ["Human-reviewed", "At least one current human:<id> event", C.accent1],
  ];
  tiers.forEach((t, i) => {
    const x = 0.6 + i * 4.1, y = 4.2 - i * 1.0, h = 1.6 + i * 1.0;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.9, h, rectRadius: 0.08, fill: { color: t[2] }, line: { color: t[2] }, objectName: nm("tier") });
    s.addText(t[0], { x: x + 0.25, y: y + 0.2, w: 3.4, h: 0.6, fontSize: 22, bold: true, color: C.background1, margin: 0, isTextBox: true, objectName: nm("tierT") });
    s.addText(t[1], { x: x + 0.25, y: y + 0.85, w: 3.4, h: 0.7, fontSize: 15, color: C.background1, margin: 0, isTextBox: true, objectName: nm("tierD") });
  });
  s.addText("current event = verified.at ≥ generated.at (or no generated)", { x: 0.6, y: 6.1, w: 12.1, h: 0.5, fontFace: "IBM Plex Mono", fontSize: 16, bold: true, color: C.text1, isTextBox: true, objectName: nm("rule") });
}
{
  const s = content("The tier rule, in Scala",
    "The whole trust-tier algorithm fits in a few lines. Note: generated absent means every event counts. Equal timestamps count as current (at >= generated.at). Only the human: prefix gives the top tier. Events missing by or at are dropped earlier, during decoding.");
  code(s, 0.6, 1.5, 8.0, 4.6,
    "enum Tier:\n  case Unverified, MachineConfirmed, HumanReviewed\n\nfinal case class Event(by: String, at: Instant)\n\ndef tier(generatedAt: Option[Instant],\n         verified: List[Event]): Tier =\n  val current = verified.filter(e =>\n    generatedAt.forall(g => !e.at.isBefore(g)))\n  if current.exists(_.by.startsWith(\"human:\"))\n  then Tier.HumanReviewed\n  else if current.nonEmpty then Tier.MachineConfirmed\n  else Tier.Unverified", 14);
  bullets(s, [
    "No generated → every event is current",
    "at == generated.at still counts",
    "team: and process: never reach the top tier",
    "Old events stay in the file as history",
  ], 8.9, 1.5, 3.8, 4.6, 16);
}
{
  const s = content("Trap: the trust downgrade",
    "The most important rule for an agent-maintained corpus, and a v0.3 breaking change. Alice reviewed version 1. An agent rewrote it. Alice never read version 2. So the concept is unverified, even though human:alice is in the file. The old event stays as history; UIs may show 'verified before the last change'. The tier can only go down, the safe direction. In the demo: metrics/revenue.md in acme-shop.");
  // timeline
  s.addShape(pres.shapes.LINE, { x: 1.0, y: 3.2, w: 11.3, h: 0, line: { color: C.text2, width: 2 }, objectName: nm("axis") });
  const ev = [
    [2.0, "2026-11-20", "verified\nhuman:alice", C.accent1],
    [8.5, "2026-12-14", "generated\nclaude-code (rewrite)", C.accent3],
  ];
  ev.forEach((e) => {
    s.addShape(pres.shapes.OVAL, { x: e[0], y: 2.95, w: 0.5, h: 0.5, fill: { color: e[3] }, line: { color: e[3] }, objectName: nm("dot") });
    s.addText(e[1], { x: e[0] - 1.0, y: 2.2, w: 2.5, h: 0.5, fontSize: 15, bold: true, color: C.text1, align: "center", isTextBox: true, objectName: nm("date") });
    s.addText(e[2], { x: e[0] - 1.2, y: 3.6, w: 2.9, h: 0.9, fontSize: 15, color: C.text2, align: "center", isTextBox: true, objectName: nm("ev") });
  });
  card(s, 0.6, 4.9, 5.9, 1.7, "What people think", "\"human:alice is in verified, so it's human-reviewed.\"", { bodySize: 16 });
  card(s, 6.8, 4.9, 5.9, 1.7, "What v0.3 says: unverified", "Alice's event is older than generated.at. It is history, not trust.", { fill: C.accent2, headColor: C.text1, bodyColor: C.text1, bodySize: 16 });
}
{
  const s = content("Actors: only human: makes it human-reviewed",
    "One actor convention for generated.by, verified[].by and sources[].author. team: is a trap: a team name does not say which person checked, so it gives machine-confirmed only. Unknown schemes are accepted and treated as non-human. Producer rule from the okf-generate skill: an agent never adds a verified entry for content it generated, and never infers a human id from git config or login.");
  table(s, [
    ["Actor", "Example", "Tier it can give"],
    ["<tool>/<version>", "claude-code/claude-opus-5-5", "machine-confirmed"],
    ["process:<id>", "process:contract-tests", "machine-confirmed"],
    ["team:<id>", "team:finance", "machine-confirmed  ← trap"],
    ["human:<id>", "human:alice", "human-reviewed"],
    ["anything:else", "bot:renovate", "machine-confirmed (non-human)"],
  ], 0.6, 1.6, 12.1, [3.2, 4.6, 4.3], 16);
  s.addText("Agents must not write verified for their own output, and must not guess a human id.", { x: 0.6, y: 5.5, w: 12.1, h: 0.7, fontSize: 18, bold: true, color: C.accent3, isTextBox: true, objectName: nm("warn") });
}
quiz(2, "create-order.md was generated on Nov 5 and verified by process:contract-tests on Dec 13. Which trust tier?", "bundles/acme-shop/apis/create-order.md",
  "Machine-confirmed. The Dec 13 check is after the Nov 5 write, so it is current, but it comes from process:, not human:.");
{
  const s = content("Lifecycle and freshness",
    "status: draft, stable (default when absent), deprecated. Unknown value like 'active' is NOT stable, it's excluded from current views. superseded_by: one path to the replacement, meaningful only with deprecated. To move or rename, keep a short deprecated stub at the old path. stale_after is an absolute instant, not a TTL. Stale means check again, not false. Don't invent dates. Unparseable stale_after is never fresh.");
  card(s, 0.6, 1.5, 3.9, 4.9, "status", "draft · stable · deprecated\n\nAbsent = stable.\nUnknown (\"active\") = NOT stable, excluded from current views.", { badge: "S", bodySize: 18 });
  card(s, 4.7, 1.5, 3.9, 4.9, "superseded_by", "One path to the replacement. Only with status: deprecated.\n\nMoving a file? Leave a deprecated stub at the old path.", { badge: "→", bodySize: 18 });
  card(s, 8.8, 1.5, 3.9, 4.9, "stale_after", "Absolute instant, not a TTL.\n\nStale = \"check again\", not \"false\".\nDon't invent a date.\nUnparseable = never fresh.", { badge: "⏱", badgeColor: C.accent3, bodySize: 18 });
}
{
  const s = content("Trust and freshness are independent",
    "Two axes. status says whether this is the current version; stale_after says whether it needs re-checking; the trust tier says who checked it. gross-margin is stable AND human-reviewed AND stale. Classic confusion: stale is not a status value.");
  const X = 1.9, Y = 1.6, W = 5.3, H = 2.35;
  const cells = [
    [0, 0, "Human-reviewed · fresh", "tables/orders\npolicies/revenue-recognition\ncomputations/revenue-ytd", C.background1],
    [1, 0, "Human-reviewed · STALE", "metrics/gross-margin\n(Bob checked it in June,\nreview date has passed)", C.accent2],
    [0, 1, "Not human-reviewed · fresh or no date", "apis/create-order (machine)\nmetrics/revenue (downgraded)\ntables/customers", C.background1],
    [1, 1, "Not human-reviewed · stale", "(empty here: the worst corner)", C.background1],
  ];
  cells.forEach((c) => {
    const x = X + c[0] * (W + 0.2), y = Y + c[1] * (H + 0.2);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: W, h: H, rectRadius: 0.06, fill: { color: c[4] }, line: { color: "D5DEEC", width: 0.75 }, objectName: nm("cell") });
    s.addText(c[2], { x: x + 0.25, y: y + 0.15, w: W - 0.5, h: 0.5, fontSize: 17, bold: true, color: C.text1, margin: 0, isTextBox: true, objectName: nm("cellH") });
    s.addText(c[3], { x: x + 0.25, y: y + 0.75, w: W - 0.5, h: H - 0.9, fontFace: "IBM Plex Mono", fontSize: 13, color: C.text2, margin: 0, isTextBox: true, objectName: nm("cellB") });
  });
  s.addText("TRUST ↑", { x: 0.6, y: 1.6, w: 1.2, h: 4.9, fontFace: "IBM Plex Mono", fontSize: 13, bold: true, color: C.accent1, valign: "middle", charSpacing: 2, isTextBox: true, objectName: nm("axisY") });
  s.addText("FRESH  →  STALE", { x: X, y: 6.55, w: 10.6, h: 0.35, align: "center", fontFace: "IBM Plex Mono", fontSize: 12, bold: true, color: C.accent1, charSpacing: 2, margin: 0, isTextBox: true, objectName: nm("axisX") });
}
quiz(3, "An agent asks: what is our gross margin definition? Which file should it answer from, and what should it warn?", "metrics/gross-margin-legacy.md  →  metrics/gross-margin.md",
  "Skip gross-margin-legacy.md (deprecated), follow superseded_by to gross-margin.md, answer from it, and warn: stale since 2026-09-30, may need re-checking. It is status stable AND stale: two different axes.");

// ================= 4. Cross-concept =================
sec("Cross-concept links");
divider("3 · Cross-concept links", "Where most bundles quietly break.", "Section 3. This is the part Zak flagged: cross-concept traps.");
{
  const s = content("The bundle graph has two kinds of edges",
    "Edges: Markdown links between concepts, and path fields (resource, sources[].resource, computation, executor.resource, attester.resource, superseded_by) that resolve to a concept. A link is an untyped, directed relationship. The surrounding text says what kind (joins with, depends on). Parent/child structure comes only from the directory tree. That was okf#34: v0.2 wording made people think links meant parent/child. Typed relationships are explicitly deferred.");
  card(s, 0.6, 1.5, 3.9, 2.4, "Markdown links", "[customers](customers.md)\n[orders](/tables/orders.md)\nDirected, untyped.", { badge: "1" });
  card(s, 0.6, 4.1, 3.9, 2.5, "Path fields", "resource · sources[].resource\ncomputation · executor / attester\nsuperseded_by", { badge: "2" });
  // mini graph
  const nodes = [["metrics/revenue", 6.0, 1.7], ["computations/revenue-ytd", 9.4, 1.7], ["tables/orders", 6.0, 4.4], ["policies/revenue-recognition", 9.4, 4.4]];
  nodes.forEach((nd) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: nd[1], y: nd[2], w: 3.1, h: 0.8, rectRadius: 0.1, fill: { color: C.background1 }, line: { color: C.accent1, width: 1.5 }, objectName: nm("node") });
    s.addText(nd[0], { x: nd[1], y: nd[2], w: 3.1, h: 0.8, align: "center", valign: "middle", fontFace: "IBM Plex Mono", fontSize: 12, color: C.text1, margin: 0, isTextBox: true, objectName: nm("nodeT") });
  });
  const arrow = (x, y, w, h, back) => s.addShape(pres.shapes.LINE, { x, y, w, h, line: back ? { color: C.accent1, width: 2, beginArrowType: "triangle" } : { color: C.accent1, width: 2, endArrowType: "triangle" }, objectName: nm("edge") });
  arrow(9.1, 2.1, 0.3, 0);            // revenue -> computation (link)
  arrow(7.55, 2.5, 0, 1.9);           // revenue -> orders (link)
  arrow(10.95, 2.5, 0, 1.9);          // computation -> policy (sources path field)
  arrow(9.1, 4.8, 0.3, 0, true);      // policy -> orders (link)
  s.addText("link", { x: 7.7, y: 3.2, w: 1.0, h: 0.4, fontSize: 12, italic: true, color: C.text2, isTextBox: true, objectName: nm("lbl") });
  s.addText("sources[].resource", { x: 11.05, y: 3.2, w: 2.0, h: 0.4, fontSize: 12, italic: true, color: C.text2, isTextBox: true, objectName: nm("lbl") });
  s.addText("Hierarchy comes only from folders. A link never means parent/child.", { x: 4.9, y: 5.6, w: 7.8, h: 0.9, fontSize: 18, bold: true, color: C.accent3, isTextBox: true, objectName: nm("warn") });
}
{
  const s = content("One resolution rule for links and paths",
    "v0.3 unified it. Rule 1: has a scheme, it's an absolute URL. Rule 2: leading slash, from the bundle root. Rule 3: anything else, from the directory of the file that contains it. Breaking change from v0.2: v0.2 examples wrote bare path fields from the root. Fallback: only if the bundle declares okf_version 0.2 or earlier or nothing, a consumer MAY retry from the root. If you declare 0.3, no fallback. Also: outside the bundle root is external and must not be read from disk. Paths are case-sensitive URI references; percent-encode spaces.");
  table(s, [
    ["Value", "Resolves from", "In metrics/revenue.md →"],
    ["https://wiki.acme/…", "Absolute URL", "the web page"],
    ["/tables/orders.md", "Bundle root", "tables/orders.md"],
    ["../tables/orders.md", "This file's directory", "tables/orders.md"],
    ["tables/orders.md", "This file's directory  ⚠", "metrics/tables/orders.md  (broken)"],
  ], 0.6, 1.6, 12.1, [3.6, 3.6, 4.9], 16);
  card(s, 0.6, 4.4, 6.0, 2.2, "v0.3 breaking change", "A bare path field written \"from the root\" in v0.2 now resolves from the file. Root fallback only if okf_version ≤ 0.2 or missing.", { fill: C.accent2, headColor: C.text1, bodyColor: C.text1 });
  card(s, 6.8, 4.4, 5.9, 2.2, "Safe habits", "Use /absolute paths in frontmatter. Use relative links in prose. Never ../.. out of the root. Lowercase file names.", {});
}
{
  const s = content("Cross-concept traps",
    "All of these are in bundles/traps/cross with an answer key in TRAPS.md. Wikilinks: Obsidian users will hit this. Footnotes: label must be the source id, not a position, because agents reorder lists. Escape: a consumer must never read outside the root, a nice security property for agents. Case: Windows and macOS hide it, Linux CI breaks. Kitchen sink: one verified, one stale_after, one attester cannot describe three numbers.");
  const traps = [
    ["Bare path in superseded_by", "cross/margin-new.md from cross/ → cross/cross/… broken."],
    ["[[wikilinks]]", "Not links in OKF. No edge, no relationship."],
    ["\"child of\" [x](x.md)", "Links are untyped. Prose is for humans only."],
    ["Footnote [^1]", "Label must equal a sources[].id. Positions rot on reorder."],
    ["../../outside.md", "Outside the root = external. MUST NOT be read from disk."],
    ["Margin-New.md vs margin-new.md", "Case-sensitive. Fine on Windows, broken on Linux CI."],
  ];
  traps.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    card(s, 0.6 + col * 4.1, 1.5 + row * 2.6, 3.9, 2.4, t[0], t[1], { headSize: 16, bodySize: 15, badge: String(i + 1), badgeColor: C.accent3 });
  });
}
{
  const s = content("Provenance crosses concepts too",
    "sources entries: resource required, id, title, plus objective credibility signals: author (an actor), usage_count over usage_window, last_modified. OKF records signals, never a score: scores are subjective, not portable, and go stale. When a source's resource is another concept in the bundle, that's a graph edge, and a consumer may propagate credibility recursively. No dedicated lineage field in v0.3. usage_count is coarse: alive vs dead and orders of magnitude, not a ranking.");
  code(s, 0.6, 1.5, 6.3, 4.4,
    "sources:\n  - id: rev-policy\n    resource: /policies/revenue-recognition.md\n    title: Revenue recognition policy\n  - id: exec-dash\n    resource: https://bi.acme.example/rev\n    author: \"team:finance-fpa\"\n    usage_count: 5000\n    last_modified: \"2026-06-18T00:00:00Z\"\nusage_window: { from: \"2026-06-01\",\n                to: \"2026-06-30\" }\n---\nRevenue excludes VAT.[^rev-policy]", 13);
  bullets(s, [
    "Signals, not a score: author, usage_count, last_modified",
    "A source inside the bundle is a graph edge: credibility can propagate",
    "Footnote label = source id, never a position",
    "usage_count means \"alive or dead\", not a ranking",
  ], 7.2, 1.5, 5.5, 4.4, 17);
}
quiz(4, "orders.md links to [create order endpoint](/apis/create-order.md). Parent/child relationship? From where does it resolve?", "bundles/acme-shop/tables/orders.md",
  "No parent/child: a link is an untyped, directed edge; hierarchy only comes from folders. The leading / resolves from the bundle root, so apis/create-order.md. Bonus: traps/cross/margin-old.md with superseded_by: cross/margin-new.md resolves to cross/cross/margin-new.md, broken in v0.3; v0.2-era bundles read it from the root.");

// ================= 5. Attestation =================
sec("Attested computations");
divider("4 · Attested computations", "Was this number made the way we said it must be?", "Section 4.");
{
  const s = content("The problem: an agent writes its own SQL",
    "Story to open lesson 5. Someone asks the agent: what was revenue in 2026? The agent writes plausible SQL and forgets the VAT division. The number looks fine and it is 20 percent too high. OKF's answer: the approved SQL lives in the bundle, the agent only supplies parameters, and deterministic code checks what actually ran.");
  card(s, 0.6, 1.5, 5.9, 1.9, "You ask", "\"What was revenue in 2026?\"", { badge: "1", bodySize: 20 });
  s.addText("SELECT SUM(total_eur) AS revenue_eur\nFROM orders\nWHERE EXTRACT(YEAR FROM placed_at) = 2026", { x: 0.6, y: 3.6, w: 5.9, h: 1.5, fontFace: "IBM Plex Mono", fontSize: 13, color: C.background2, fill: { color: C.text1 }, margin: [6, 12, 6, 12], valign: "middle", isTextBox: true, objectName: nm("badSql") });
  s.addText("Agent-written SQL: forgot the / 1.2 (VAT)", { x: 0.6, y: 5.25, w: 5.9, h: 0.4, fontSize: 14, italic: true, color: C.accent3, margin: 0, isTextBox: true, objectName: nm("cap") });
  s.addText("+20%", { x: 7.0, y: 1.4, w: 5.7, h: 1.6, fontFace: "Space Grotesk", fontSize: 88, bold: true, color: C.accent3, margin: 0, isTextBox: true, objectName: nm("stat") });
  s.addText("revenue reported, and it looks perfectly plausible", { x: 7.0, y: 3.0, w: 5.7, h: 0.6, fontSize: 18, color: C.text2, margin: 0, isTextBox: true, objectName: nm("statL") });
  card(s, 7.0, 3.9, 5.7, 2.4, "OKF's answer", "The approved SQL lives in the bundle. The agent fills in parameters only. Deterministic code checks what actually ran.", { fill: C.accent2, headColor: C.text1, bodyColor: C.text1, bodySize: 16 });
}
{
  const s = content("A sanctioned computation is its own concept",
    "type: Attested Computation. runtime is required and defines what parameters mean (SQL bind variable, dbt var, Python arg). parameters are typed holes: name and type required. Computation inline in a # Computation fenced block, or via computation: path. executor: run instructions plus the receipt fields a run must return. attester: deterministic code, no LLM, returns {ok, reason}. Why its own concept: one computation many consumers, and each has its own trust state. Never put three computations in one frontmatter.");
  code(s, 0.6, 1.5, 6.4, 5.1,
    "---\ntype: Attested Computation\nruntime: postgres                # REQUIRED\nparameters:\n  - { name: year, type: integer,\n      required: true }\nexecutor:\n  resource: /references/skills/run-on-postgres.md\n  receipt: [query_id, executed_sql, result]\nattester:\n  resource: /references/attesters/sql_equality.py\n---\n# Computation\n```sql\nSELECT SUM(total_eur) / 1.2 AS revenue_eur\nFROM orders\nWHERE EXTRACT(YEAR FROM placed_at) = $1\n```", 12);
  bullets(s, [
    "The agent supplies parameter values only. It MUST NOT write or edit the computation",
    "No runtime or no attester → never shown as \"attested\"",
    "One computation per concept: own verified, own stale_after, own attester",
    "Metrics link to computations with plain Markdown links",
  ], 7.3, 1.5, 5.4, 5.1, 17);
}
{
  const s = content("How a consumer uses it",
    "Informative flow, section 10.5. The receipt is a runtime artifact, never stored in the bundle. The attester re-binds the sanctioned computation with the claimed parameters and compares with what actually ran (executed_sql, compiled_sql). It also re-reads the authoritative result by job id, not the agent's text. Gate: failed attestation means the value is not shown at all. Demo: references/attesters/sql_equality.py with good.json and tampered.json.");
  const steps = ["Discover", "Load", "Parameterize", "Execute", "Attest", "Gate"];
  const desc = ["scan for type", "contract + SQL", "agent fills holes", "receipt returned", "attester: ok?", "show or hide"];
  steps.forEach((st, i) => {
    const x = 0.6 + i * 2.05;
    const accent = i === 4 ? C.accent2 : C.accent1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.8, w: 1.85, h: 1.5, rectRadius: 0.1, fill: { color: accent }, line: { color: accent }, objectName: nm("flow") });
    s.addText(st, { x, y: 1.9, w: 1.85, h: 0.7, align: "center", valign: "middle", fontSize: 17, bold: true, color: i === 4 ? C.text1 : C.background1, margin: 0, isTextBox: true, objectName: nm("flowT") });
    s.addText(desc[i], { x, y: 2.6, w: 1.85, h: 0.6, align: "center", valign: "middle", fontSize: 13, color: i === 4 ? C.text1 : C.background2, margin: 0, isTextBox: true, objectName: nm("flowD") });
  });
  code(s, 0.6, 3.8, 12.1, 1.6,
    "> python sql_equality.py revenue-ytd.md receipts/good.json\n{\"ok\": true,  \"reason\": \"query q-1001 ran the sanctioned SQL\"}\n> python sql_equality.py revenue-ytd.md receipts/tampered.json\n{\"ok\": false, \"reason\": \"executed SQL differs from the sanctioned computation\"}", 14);
  s.addText("Failed attestation → the value is not shown, in any form. Can't execute → show the bound SQL and say \"not run, not attested\".", { x: 0.6, y: 5.7, w: 12.1, h: 0.8, fontSize: 17, bold: true, color: C.accent3, isTextBox: true, objectName: nm("warn") });
}
{
  const s = content("Verified is not attested",
    "Two different questions, OKF needs both. A stale definition can still attest correctly; a freshly verified definition still needs attestation for each run.");
  card(s, 0.6, 1.5, 5.9, 4.3, "verified", "Confirms the definition still matches policy.\n\n· Applies to the document\n· Slow, human or process\n· Recorded in the bundle", { badge: "V", bodySize: 17 });
  card(s, 6.8, 1.5, 5.9, 4.3, "attestation", "Confirms one run produced the value the sanctioned way.\n\n· Applies to each call\n· Runtime, deterministic code\n· Never stored in the bundle", { badge: "A", badgeColor: C.text1, bodySize: 17 });
  s.addText("A stale definition can still attest. A fresh definition still needs attesting every run.", { x: 0.6, y: 6.0, w: 12.1, h: 0.6, fontSize: 17, italic: true, color: C.accent1, isTextBox: true, objectName: nm("note") });
}
quiz(5, "The tampered receipt ran SQL without the / 1.2. What does the attester return, and what does the user see?", "references/attesters/sql_equality.py  +  receipts/tampered.json",
  "ok: false, reason: executed SQL differs from the sanctioned computation. The value is NOT shown in any form; show the reason instead. Bonus: kitchen-sink-computation.md has no attester, so nothing from it may ever be called attested.");

// ================= 6. Shape traps + rules =================
sec("Shape traps and rules");
divider("5 · Shape traps and consumer rules", "YAML and value shapes that bite.", "Section 5.");
{
  const s = content("Shape traps",
    "All in bundles/traps/shape. YAML: frontmatter is YAML 1.2 core schema, but many real parsers are 1.1 (PyYAML, js-yaml older modes): unquoted NO, on, yes become booleans, 0.30 becomes a float. So quote okf_version: \"0.3\". Timestamps: RFC 3339 only, date-time must have an offset; date-only means start of day UTC. Scalar tags are one tag, never split on commas. Empty or null equals absent.");
  table(s, [
    ["You write", "A v0.3 consumer reads", "Fix"],
    ["okf_version: 0.3", "the float 0.3", "okf_version: \"0.3\""],
    ["x-country: NO   (Norway)", "false in YAML 1.1 parsers", "quote it"],
    ["at: \"2026-06-01T10:00:00\"", "invalid: no offset", "…10:00:00Z"],
    ["tags: \"finance, revenue\"", "ONE tag", "tags: [finance, revenue]"],
    ["status: active", "not stable → excluded", "draft | stable | deprecated"],
    ["stale_after: next quarter", "malformed → never fresh", "\"2027-03-31\""],
    ["type twice in frontmatter", "parser-dependent, MAY reject", "never duplicate keys"],
  ], 0.6, 1.5, 12.1, [4.2, 4.0, 3.9], 18);
}
{
  const s = content("Consumer rules: be liberal, be safe",
    "Section 11.2 as a cheat sheet. The philosophy: never reject content, but never overstate trust. Missing optional fields, unknown types, unknown keys, broken links, missing index files: never a reason to reject. A broken link is knowledge nobody has written yet.");
  card(s, 0.6, 1.5, 5.9, 5.1, "MUST NOT reject for…", "· missing optional fields\n· unknown type values\n· unknown extension keys (and keep them on write)\n· broken links (= unwritten knowledge)\n· missing index.md\n· null / empty values (= absent)", { badge: "✓", bodySize: 19 });
  card(s, 6.8, 1.5, 5.9, 5.1, "MUST NOT overstate…", "· trust: only current events count\n· freshness: unparseable stale_after is stale\n· attestation: no runtime/attester, no \"attested\"\n· scope: never read outside the bundle root\n· index.md / log.md are never concepts", { badge: "!", badgeColor: C.accent3, bodySize: 19 });
}

// ================= 7. Demo =================
sec("Live demo");
divider("6 · Live demo", "Claude Code + the official okf-generate and okf-consume skills", "Section 6. Run from C:\\workspace\\playground\\dirt\\okf2. See DEMO.md for the exact prompts and expected answers.");
{
  const s = content("Setup: two skills, one plugin",
    "Install once, before the talk. okf-generate: write, update, migrate, repair, validate (scripts/validate.py). okf-consume: answer from a bundle and report trust tier, status, freshness, attestation for each concept used (scripts/scan.py). Also available for Codex CLI and Antigravity. Validator needs Python 3.9+ and PyYAML.");
  code(s, 0.6, 1.5, 7.2, 2.2,
    "claude\n/plugin marketplace add open-knowledge-format/open-knowledge-format\n/plugin install okf@open-knowledge-format", 14);
  card(s, 0.6, 4.0, 3.5, 2.6, "okf-generate", "Write, migrate, repair, validate. Never invents verification.", { badge: "G" });
  card(s, 4.3, 4.0, 3.5, 2.6, "okf-consume", "Answers with trust, freshness and attestation per concept.", { badge: "C", badgeColor: C.text1 });
  s.addText("Demo folder", { x: 8.2, y: 1.5, w: 4.5, h: 0.5, fontSize: 18, bold: true, color: C.text1, isTextBox: true, objectName: nm("h") });
  code(s, 8.2, 2.1, 4.5, 4.5,
    "okf2/\n  DEMO.md\n  outside-the-bundle.md\n  bundles/\n    acme-shop/\n      tables/ apis/\n      metrics/\n      computations/\n      policies/ playbooks/\n      references/\n    traps/\n      TRAPS.md\n      trust/ cross/ shape/", 13);
}
{
  const s = content("Demo script",
    "Prompts are in DEMO.md. 1: list concepts with tier, status, freshness, now = 2026-12-15. 2: is revenue human-reviewed? Expected no, downgrade. 3: current gross margin? Expected: follows superseded_by and warns stale. 4: revenue for 2026? Expected: refuses to write SQL, shows bound sanctioned SQL, not attested. Then run attester with good and tampered receipts. 5: validate bundles/traps and compare with TRAPS.md. 6: cross traps: margin-old replacement, wikilinks, escape.");
  const steps = [
    ["Scan", "List acme-shop concepts with tier, status, freshness"],
    ["Downgrade", "\"Is revenue human-reviewed?\" → no"],
    ["Lifecycle", "\"Current gross margin?\" → follows superseded_by, warns stale"],
    ["Attest", "\"Revenue 2026?\" → no ad-hoc SQL; attester good vs tampered"],
    ["Traps", "Validate bundles/traps, compare with TRAPS.md"],
    ["Cross", "margin-old target, wikilinks, escape outside the root"],
  ];
  steps.forEach((st, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    card(s, 0.6 + col * 6.15, 1.5 + row * 1.75, 5.95, 1.6, st[0], st[1], { badge: String(i + 1), headSize: 17, bodySize: 15 });
  });
}

// ================= 8. Close =================
sec("Wrap-up");
{
  const s = content("Takeaways",
    "Close. One: it's just Markdown plus a few frontmatter conventions. Two: trust is computed from current events; an agent rewrite drops human review. Three: links are untyped edges, paths resolve from the file unless they start with slash. Four: numbers come from attested computations, never from agent-written SQL. Five: consumers are liberal in what they accept and strict in what they claim.");
  const t = [
    ["Just Markdown", "type is the only required key"],
    ["Trust is computed", "Only current events. Rewrites drop review."],
    ["Links are untyped", "Bare paths resolve from the file in v0.3"],
    ["Numbers are attested", "Agents fill parameters, never SQL"],
    ["Liberal in, strict out", "Accept anything, overstate nothing"],
  ];
  t.forEach((x, i) => {
    const y = 1.45 + i * 1.0;
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: y + 0.05, w: 0.6, h: 0.6, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: nm("tk") });
    s.addText(String(i + 1), { x: 0.8, y: y + 0.05, w: 0.6, h: 0.6, align: "center", valign: "middle", fontSize: 18, bold: true, color: C.background1, margin: 0, isTextBox: true, objectName: nm("tkN") });
    s.addText(x[0], { x: 1.7, y, w: 4.3, h: 0.7, fontSize: 21, bold: true, color: C.text1, valign: "middle", margin: 0, isTextBox: true, objectName: nm("tkT") });
    s.addText(x[1], { x: 6.1, y, w: 6.6, h: 0.7, fontSize: 17, color: C.text2, valign: "middle", margin: 0, isTextBox: true, objectName: nm("tkD") });
  });
}
{
  const s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: section });
  s.addText("Questions?", { placeholder: "title" });
  s.addText([
    { text: "Spec: github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md", options: { breakLine: true, fontSize: 17 } },
    { text: "Old v0.2 (frozen): github.com/GoogleCloudPlatform/open-knowledge-format", options: { fontSize: 16, color: C.accent5 } },
  ], { placeholder: "body" });
  s.addNotes("Deferred to future versions, good for Q&A: typed relationships, full runtime protocol for receipts and verdicts, attester ABI and sandboxing, attestation caches, semantic-layer templates (Looker, dbt), validity windows and a refuted verification event. Before 1.0, minor versions may break; from 1.0 only majors break.");
}

// ================= Backup =================
sec("Backup");
{
  const s = content("What OKF doesn't solve (yet)",
    "Backup slide for Q&A. Simple the way HTTP is simple: the format is easy, getting producers and consumers to behave is the real work. 1: nothing stops a hand-written human verification; trust comes from git history, PR review and CI. 2: all the value is in consumer behavior; that is why okf-consume exists. 3: attestation interface only; receipt wire format, attester ABI, sandboxing, caches and dbt/Looker templates are deferred (spec 12.2). 4: no typed relationships, no lineage beyond sources, no refuted event; use prose or x- keys. 5: pre-1.0, minor versions may break, as the v0.3 path rule did.");
  const items = [
    ["Honest metadata", "Nothing stops a hand-written human:alice. Trust comes from your process: git history, PR review, CI that rejects agent-written verified."],
    ["Consumer discipline", "All the value is in how readers behave. An agent that ignores the rules makes the format worthless."],
    ["Attestation runtime", "Interface only. Receipt format, attester ABI, sandboxing and caches are deferred. Real attesters re-read results by job id."],
    ["Typed relationships", "No depends-on, no lineage beyond sources, no refuted event. Use prose or x- extension keys for now."],
    ["Pre-1.0 churn", "Minor versions may break things, as the v0.3 path rule just did. Declare okf_version."],
  ];
  items.forEach((it, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    card(s, 0.6 + col * 4.1, 1.5 + row * 2.6, 3.9, 2.4, it[0], it[1], { badge: String(i + 1), badgeColor: i === 2 ? C.accent3 : C.accent1, headSize: 17, bodySize: 14 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.8, y: 4.1, w: 3.9, h: 2.4, rectRadius: 0.08, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: nm("quoteBg") });
  s.addText("\u201cOKF is simple the way HTTP is simple. The format is easy; getting producers and consumers to behave is the real work.\u201d", { x: 9.05, y: 4.25, w: 3.4, h: 2.1, fontFace: "Space Grotesk", fontSize: 16, bold: true, color: C.background1, valign: "middle", margin: 0, isTextBox: true, objectName: nm("quote") });
}

pres.writeFile({ fileName: OUT }).then(async () => { await applyTheme(OUT, THEME); console.log("wrote", OUT); });
