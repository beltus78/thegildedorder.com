// Emblem cards: simple gold line drawings in the style of assets/placeholder.svg, used as the image of
// "price on request" pieces that have no photo yet (products.js `emblem`). They are illustrations, not product photos,
// and say so on the card. build.js writes one card per emblem and language to /assets/emblems/<key>-<lang>.svg.
const G = "#c9a24a";
const pt = (r, deg, cx = 300, cy = 250) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)].map(n => +n.toFixed(1));

// Hexagonal lattice of equal circles within `rings` steps of the centre (Flower of Life = 19 circles).
function lattice(r, rings) {
  const out = [];
  for (let a = -rings; a <= rings; a++) for (let b = -rings; b <= rings; b++) {
    const x = r * (a + b / 2), y = r * b * Math.sqrt(3) / 2;
    if (Math.hypot(x, y) <= rings * r + 0.01) out.push([300 + x, 250 + y]);
  }
  return out;
}

const flower = (() => {
  const r = 40;
  return `<g fill="none" stroke="${G}" stroke-width="2" opacity=".85">${lattice(r, 2).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`).join("")}</g>
<circle cx="300" cy="250" r="${3 * r}" fill="none" stroke="${G}" stroke-width="3"/><circle cx="300" cy="250" r="${3 * r + 8}" fill="none" stroke="${G}" stroke-width="1" opacity=".5"/>`;
})();

const metatron = (() => {
  const d = 62, sr = 29;
  const pts = [[300, 250], ...[0, 1, 2, 3, 4, 5].map(i => pt(d, 30 + 60 * i)), ...[0, 1, 2, 3, 4, 5].map(i => pt(2 * d, 30 + 60 * i))];
  const lines = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) lines.push(`M${pts[i][0]} ${pts[i][1]}L${pts[j][0]} ${pts[j][1]}`);
  return `<path d="${lines.join("")}" fill="none" stroke="${G}" stroke-width="1.2" opacity=".55"/>
<g fill="none" stroke="${G}" stroke-width="2.2">${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${sr}"/>`).join("")}</g>`;
})();

const ouroboros = (() => {
  // Body: a thick ring that thins towards the tail; head at the top biting the tail.
  const R = 112, seg = [];
  for (let a = -56; a < 284; a += 4) {
    const w = 5 + 19 * (1 - (a + 56) / 340);
    const [x1, y1] = pt(R, a), [x2, y2] = pt(R, a + 4.5);
    seg.push(`<path d="M${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}" stroke-width="${w.toFixed(1)}"/>`);
  }
  return `<circle cx="300" cy="250" r="140" fill="none" stroke="${G}" stroke-width="1" opacity=".45"/>
<g fill="none" stroke="${G}" stroke-linecap="round" opacity=".9">${seg.join("")}</g>
<path d="M343 140 Q372 126 392 150 Q404 170 386 188 Q370 198 352 186 Q356 168 343 140Z" fill="${G}"/>
<circle cx="377" cy="160" r="4" fill="#121010"/>
<path d="M352 186 L334 178" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`;
})();

module.exports = {
  "square-compass": `<g fill="none" stroke="${G}" stroke-linecap="round" stroke-linejoin="round">
<path d="M300 132 L196 360 M300 132 L404 360" stroke-width="12"/><path d="M300 132 L196 360 M300 132 L404 360" stroke="#121010" stroke-width="4"/>
<circle cx="300" cy="132" r="15" fill="#1d1813" stroke-width="5"/>
<path d="M178 232 L300 354 L422 232" stroke-width="16"/><path d="M178 232 L300 354 L422 232" stroke="#121010" stroke-width="5"/>
</g>`,
  eye: `<g fill="none" stroke="${G}" stroke-linejoin="round">
<path d="M300 118 L420 336 L180 336 Z" stroke-width="5"/>
<path d="M236 272 Q300 214 364 272 Q300 330 236 272 Z" stroke-width="4"/>
<circle cx="300" cy="272" r="22" stroke-width="4"/><circle cx="300" cy="272" r="9" fill="${G}" stroke="none"/>
<g stroke-width="2" opacity=".55">${[...Array(13)].map((_, i) => { const a = -170 + i * 13.3; const [x1, y1] = pt(150, a, 300, 262), [x2, y2] = pt(186, a, 300, 262); return `<path d="M${x1} ${y1}L${x2} ${y2}"/>`; }).join("")}</g>
</g>`,
  ouroboros,
  "cross-pattee": `<path d="M288 238 L258 140 L342 140 L312 238 L410 208 L410 292 L312 262 L342 360 L258 360 L288 262 L190 292 L190 208 Z" fill="${G}" fill-opacity=".25" stroke="${G}" stroke-width="4" stroke-linejoin="round"/>
<path d="M300 162 V338 M212 250 H388" stroke="${G}" stroke-width="1.5" opacity=".5"/>
<circle cx="300" cy="250" r="150" fill="none" stroke="${G}" stroke-width="1" opacity=".45"/>`,
  "flower-of-life": flower,
  metatron,
  skull: `<g fill="none" stroke="${G}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M300 128 C228 128 196 178 200 236 C202 266 214 284 232 294 L236 330 L364 330 L368 294 C386 284 398 266 400 236 C404 178 372 128 300 128 Z"/>
<path d="M244 230 C244 206 284 204 286 232 C288 258 246 262 244 230 Z" fill="${G}" fill-opacity=".55"/>
<path d="M356 230 C356 206 316 204 314 232 C312 258 354 262 356 230 Z" fill="${G}" fill-opacity=".55"/>
<path d="M300 262 L288 290 L312 290 Z" fill="${G}" fill-opacity=".55"/>
<path d="M248 330 V362 H352 V330 M274 330 V362 M300 330 V362 M326 330 V362" stroke-width="3"/>
</g>`,
  // Full card: dark gradient, the drawing, then two caption lines (localised; the first says it is an illustration).
  card: (drawing, lines) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><radialGradient id="g" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#2a2318"/><stop offset="1" stop-color="#121010"/></radialGradient></defs><rect width="600" height="600" fill="url(#g)"/>${drawing}<text x="300" y="456" text-anchor="middle" font-family="Georgia,serif" font-size="20" letter-spacing="4" fill="#e3c57a">${lines[0]}</text><text x="300" y="490" text-anchor="middle" font-family="Georgia,serif" font-size="17" letter-spacing="2" fill="#a59d8b">${lines[1]}</text></svg>`
};
