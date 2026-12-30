// SVG graphics generated for the site (written to /assets/img). Fonts are
// system fonts so the files render identically wherever they are used.
const { DOMAINS } = require("./bpc");
const SANS = "Arial, Helvetica, sans-serif", SERIF = "Georgia, 'Times New Roman', serif";

const unionJack = (id = "uj") => `
  <clipPath id="${id}s"><path d="M0,0 v30 h60 v-30 z"/></clipPath>
  <clipPath id="${id}t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath>
  <g clip-path="url(#${id}s)">
    <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/>
    <path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#${id}t)" stroke="#C8102E" stroke-width="4"/>
    <path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/>
    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/>
  </g>`;

const ukFlag = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" width="60" height="30">${unionJack("f")}</svg>`;

const hexPts = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 180) * (60 * i - 90); return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 72" width="64" height="72">
  <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2F5BEA"/><stop offset="1" stop-color="#7B4BD6"/></linearGradient></defs>
  <polygon points="${hexPts(32, 36, 34)}" fill="url(#lg)"/>
  <polygon points="${hexPts(32, 36, 27)}" fill="none" stroke="#FFC233" stroke-width="2"/>
  <text x="32" y="43" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="19" fill="#fff">CAP</text>
</svg>`;

const ukBadge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" width="360" height="220">
  <defs>
    <linearGradient id="ub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B1533"/><stop offset="1" stop-color="#1D3A9E"/></linearGradient>
    <clipPath id="circ"><circle cx="92" cy="110" r="58"/></clipPath>
    ${unionJack("b").replace(/<g clip-path="url\(#bs\)">/, '<g id="ujg" clip-path="url(#bs)">')}
  </defs>
  <rect x="4" y="4" width="352" height="212" rx="26" fill="url(#ub)"/>
  <rect x="14" y="14" width="332" height="192" rx="18" fill="none" stroke="#FFC233" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>
  <g clip-path="url(#circ)"><g transform="translate(-28,50) scale(4)"><use href="#ujg"/></g></g>
  <circle cx="92" cy="110" r="58" fill="none" stroke="#fff" stroke-width="5"/>
  <text x="172" y="88" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="2" fill="#FFC233">REGISTERED IN THE</text>
  <text x="172" y="120" font-family="${SERIF}" font-size="27" font-weight="700" fill="#fff">United</text>
  <text x="172" y="150" font-family="${SERIF}" font-size="27" font-weight="700" fill="#fff">Kingdom</text>
  <text x="172" y="176" font-family="${SANS}" font-size="11.5" fill="#C9D6F5">Professional Body · CAP-UK</text>
</svg>`;

const isoSeal = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <defs>
    <linearGradient id="is1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14286E"/><stop offset="1" stop-color="#3A2A9E"/></linearGradient>
    <linearGradient id="is2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD369"/><stop offset="1" stop-color="#F2A900"/></linearGradient>
    <path id="ring" d="M 120,120 m -94,0 a 94,94 0 1,1 188,0 a 94,94 0 1,1 -188,0"/>
  </defs>
  <circle cx="120" cy="120" r="118" fill="url(#is1)"/>
  <circle cx="120" cy="120" r="111" fill="none" stroke="#FFC233" stroke-width="1.5"/>
  <circle cx="120" cy="120" r="78" fill="none" stroke="#FFC233" stroke-width="1.5"/>
  <text font-family="${SANS}" font-size="13.5" font-weight="700" fill="#fff" letter-spacing="1.5">
    <textPath href="#ring" startOffset="0" textLength="575" lengthAdjust="spacing">CERTIFICATION OF PERSONS ★ ISO/IEC 17024 ALIGNED SCHEME ★</textPath>
  </text>
  <circle cx="120" cy="120" r="72" fill="url(#is2)"/>
  <text x="120" y="98" text-anchor="middle" font-family="${SANS}" font-size="15" font-weight="700" letter-spacing="2" fill="#14286E">ISO/IEC</text>
  <text x="120" y="138" text-anchor="middle" font-family="${SERIF}" font-size="40" font-weight="700" fill="#14286E">17024</text>
  <text x="120" y="160" text-anchor="middle" font-family="${SANS}" font-size="12" font-weight="700" letter-spacing="3" fill="#14286E">ALIGNED</text>
  <text x="120" y="178" text-anchor="middle" font-family="${SANS}" font-size="9" letter-spacing="1" fill="#14286E">CAP-UK</text>
</svg>`;

const hexMark = (id, c1, c2, top, mid, bottom, midSize = 44) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260" width="240" height="260">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <polygon points="${hexPts(120, 130, 126)}" fill="url(#${id})"/>
  <polygon points="${hexPts(120, 130, 108)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
  <text x="120" y="96" text-anchor="middle" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="3" fill="#fff" fill-opacity=".9">${top}</text>
  <text x="120" y="146" text-anchor="middle" font-family="${SERIF}" font-size="${midSize}" font-weight="700" fill="#fff">${mid}</text>
  <rect x="34" y="162" width="172" height="34" rx="6" fill="#FFC233"/>
  <text x="120" y="185" text-anchor="middle" font-family="${SANS}" font-size="15" font-weight="700" letter-spacing="2.5" fill="#0B1533">${bottom}</text>
</svg>`;
const accredited = hexMark("ac", "#0FA89A", "#2F5BEA", "INSTITUTE · COURSE", "CAP", "ACCREDITED");
const aligned = hexMark("al", "#7B4BD6", "#D9485F", "CREDENTIAL", "CAP-BPC", "ALIGNED", 34);

// ISO/IEC 17024 certification cycle
const schemeCycle = (() => {
  const cx = 400, cy = 270, R = 185;
  const steps = ["Application", "Eligibility review", "Assessment and examination", "Certification decision", "Certificate and public register", "CPD and surveillance", "Recertification"];
  const cols = ["#3B82C4", "#14A098", "#8E6CC8", "#E39B1B", "#D9485F", "#2F5BEA", "#0FA89A"];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
  <defs><radialGradient id="cg"><stop offset="0" stop-color="#2F5BEA"/><stop offset="1" stop-color="#14286E"/></radialGradient></defs>
  <rect width="800" height="560" rx="28" fill="#F4F6FF"/>
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#C9D2F0" stroke-width="10"/>`;
  const n = steps.length;
  for (let i = 0; i < n; i++) { // arrowheads between nodes
    const a = (2 * Math.PI * (i + 0.5)) / n - Math.PI / 2;
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), deg = (a * 180) / Math.PI + 90;
    s += `<polygon points="-9,-8 9,0 -9,8" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(deg - 90 + 90).toFixed(1)})" fill="#7C8BC4"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="98" fill="url(#cg)"/>
  <circle cx="${cx}" cy="${cy}" r="90" fill="none" stroke="#FFC233" stroke-width="2"/>
  <text x="${cx}" y="${cy - 22}" text-anchor="middle" font-family="${SANS}" font-size="12" font-weight="700" letter-spacing="2" fill="#FFC233">OVERSEEN BY THE</text>
  <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="${SERIF}" font-size="21" font-weight="700" fill="#fff">Impartiality</text>
  <text x="${cx}" y="${cy + 30}" text-anchor="middle" font-family="${SERIF}" font-size="21" font-weight="700" fill="#fff">Committee</text>
  <text x="${cx}" y="${cy + 52}" text-anchor="middle" font-family="${SANS}" font-size="11" fill="#C9D6F5">ISO/IEC 17024-aligned</text>`;
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n - Math.PI / 2;
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="34" fill="${cols[i]}" stroke="#fff" stroke-width="5"/>
    <text x="${x.toFixed(1)}" y="${(y + 9).toFixed(1)}" text-anchor="middle" font-family="${SERIF}" font-size="26" font-weight="700" fill="#fff">${i + 1}</text>`;
    const lx = cx + (R + 58) * Math.cos(a), ly = cy + (R + 52) * Math.sin(a);
    const anchor = Math.abs(Math.cos(a)) < 0.25 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
    const words = steps[i].split(" "); const lines = []; let cur = "";
    words.forEach((w) => { if ((cur + " " + w).trim().length > 16) { lines.push(cur.trim()); cur = w; } else cur += " " + w; }); lines.push(cur.trim());
    const ax = anchor === "start" ? lx - 18 : anchor === "end" ? lx + 18 : lx;
    lines.forEach((ln, k) => { s += `<text x="${ax.toFixed(1)}" y="${(ly + 5 + (k - (lines.length - 1) / 2) * 19).toFixed(1)}" text-anchor="${anchor}" font-family="${SANS}" font-size="16" font-weight="700" fill="#0B1533">${ln}</text>`; });
  }
  return s + "</svg>";
})();

// Interactive honeycomb (inline SVG; behaviour in cap.js)
const honeycomb = (() => {
  const R = 92, S = 98, cx = 300, cy = 285, dx = Math.sqrt(3) * S, dy = 1.5 * S;
  const pos = [[cx - dx / 2, cy - dy], [cx - dx, cy], [cx - dx / 2, cy + dy], [cx + dx / 2, cy - dy], [cx + dx, cy], [cx + dx / 2, cy + dy]];
  const cols = ["#3B82C4", "#14A098", "#8E6CC8", "#E39B1B", "#D9485F"];
  let s = `<svg class="cap-honey-svg" viewBox="0 0 600 570" role="img" aria-label="CAP-BPC honeycomb model">`;
  DOMAINS.forEach((D, i) => {
    const [x, y] = pos[i];
    s += `<g class="cap-honey-hex" data-d="${i}" tabindex="0" role="button" aria-label="${D.name}">
      <polygon points="${hexPts(x, y, R)}" fill="${cols[i]}"/>
      <text x="${x}" y="${y - 8}" text-anchor="middle" class="cap-honey-code">${D.code}</text>
      <text x="${x}" y="${y + 20}" text-anchor="middle" class="cap-honey-lbl">${D.short.toUpperCase()}</text></g>`;
  });
  const [lx, ly] = pos[5];
  s += `<g class="cap-honey-hex cap-honey-levels" data-d="5" tabindex="0" role="button" aria-label="Three credential levels">
    <polygon points="${hexPts(lx, ly, R)}" fill="#0B1533" stroke="#FFC233" stroke-width="3"/>
    <text x="${lx}" y="${ly - 8}" text-anchor="middle" class="cap-honey-code" fill="#FFC233">L1 → L5</text>
    <text x="${lx}" y="${ly + 20}" text-anchor="middle" class="cap-honey-lbl" fill="#FFC233">3 LEVELS</text></g>
    <g class="cap-honey-core"><polygon points="${hexPts(cx, cy, R)}" fill="#fff" stroke="#FFC233" stroke-width="4"/>
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="cap-honey-core-t">CAP-BPC</text>
    <text x="${cx}" y="${cy + 20}" text-anchor="middle" class="cap-honey-core-s">10 competencies</text></g></svg>`;
  return s;
})();

module.exports = { ukFlag, logo, ukBadge, isoSeal, accredited, aligned, schemeCycle, honeycomb, hexPts };
