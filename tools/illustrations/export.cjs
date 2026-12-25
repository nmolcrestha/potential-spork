// Turns the drawings in draw.cjs into the SVG files in public/illustrations.
// Run with `pnpm illustrations`. Needs internet for the handwriting font.
const fs = require("fs"),
  path = require("path"),
  A = require("./draw.cjs"),
  OUT = path.join(__dirname, "../../public/illustrations");
const names = {
  hero: "city-day",
  night: "city-night",
  q: "ticket-queue",
  t: "ticket-directions",
  w: "ticket-wires",
  p1: "project-bansha",
  p2: "project-uklc",
  p3: "project-hamrosafar",
  j1: "job-trainee",
  j2: "job-backend",
  j3: "job-small-change",
  j4: "job-remote",
  l1: "learning-ai",
  l2: "learning-react",
  l3: "learning-career",
  under: "underline",
  bug: "bug",
  bugN: "bug-night",
};
const dood = [
  "momo",
  "coffee",
  "watch",
  "phone",
  "shoe",
  "topi",
  "madal",
  "kite",
  "guras",
  "chappal",
  "chiya",
];
(async () => {
  fs.mkdirSync(path.join(OUT, "doodles"), { recursive: true });
  const get = async (t) => {
    const css = await (
      await fetch(
        "https://fonts.googleapis.com/css2?family=Kalam:wght@700&text=" +
          encodeURIComponent(t),
        { headers: { "User-Agent": "Mozilla/5.0 Chrome/130.0" } },
      )
    ).text();
    const urls = [
      ...css.matchAll(/url\((https:[^)]+)\)\s*format\('([^']+)'\)/g),
    ];
    if (!urls.length) throw css;
    return urls.map((u) => u);
  };
  const make = async (svg) => {
    const vb = svg.match(/viewBox="0 0 (\S+) (\S+)"/);
    let s = svg.replace(/ style="[^"]*"/, "");
    s = s.replace(/^<svg[^>]*>/, (m) => {
      const g = (k) => (m.match(new RegExp(" " + k + '="([^"]*)"')) || [])[1];
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${vb[1]}" height="${vb[2]}" viewBox="0 0 ${vb[1]} ${vb[2]}" fill="none" stroke="${g("stroke")}" stroke-width="${g("stroke-width") || 2.6}" stroke-linecap="round" stroke-linejoin="round"${g("preserveAspectRatio") === "none" ? ' preserveAspectRatio="none"' : ""}>`;
    });
    const t = [
      ...new Set(
        [...s.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(""),
      ),
    ].join("");
    const full = [
      ...new Set([...s.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1])),
    ].join(" ");
    let st = "";
    if (t) {
      for (const u of await get(full)) {
        const b = Buffer.from(await (await fetch(u[1])).arrayBuffer());
        st += `@font-face{font-family:Kalam;font-weight:700;src:url(data:font/${u[2]};base64,${b.toString("base64")}) format("${u[2]}")}`;
      }
    }
    if (s.includes('class="drive"'))
      st +=
        ".drive{animation:drive 28s linear infinite}@keyframes drive{from{transform:translateX(-780px)}to{transform:translateX(920px)}}@media (prefers-reduced-motion:reduce){.drive{animation:none}}";
    if (st) s = s.replace(/^(<svg[^>]*>)/, `$1<style>${st}</style>`);
    return s;
  };
  const jobs = [];
  const w = (f, v) =>
    jobs.push(
      make(v).then((s) => {
        fs.writeFileSync(path.join(OUT, f + ".svg"), s);
      }),
    );
  for (const k in names) {
    if (k === "night") {
      w("city-night", A[k].replaceAll("{{ lit }}", "#F9C04A"));
      w("city-night-dark", A[k].replaceAll("{{ lit }}", "#14162B"));
    } else w(names[k], A[k]);
  }
  for (const k of dood) {
    w("doodles/" + k, A[k]);
    w(
      "doodles/" + k + "-night",
      A[k]
        .replace(/#22243D/g, "#DFE2F5")
        .replace(/#FFFFFF/g, "#14162B")
        .replace(/#C2351D/g, "#F9C04A"),
    );
  }
  await Promise.all(jobs);
  console.log(`Wrote ${jobs.length} drawings`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
