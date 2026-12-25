// Source of every hand-drawn picture on the site.
// Short names, because there are thousands of strokes:
//   line, pl, cv = straight line, polyline, curve
//   box, poly, ell, blob = shapes with a loose colour fill
//   hatch = pencil shading, txt = handwriting, stand/sit/bust = people
// All wobble comes from the seeded R(), so a re-run gives the same drawings.
// The key each drawing has on `A` is mapped to a file name in export.cjs.
let s = 11;
const R = () => (s = (s * 16807) % 2147483647) / 2147483647,
  J = (a) => (R() - 0.5) * 2 * a,
  n = (v) => +v.toFixed(1);
let INK = "#22243D",
  PAPER = "#FFFFFF",
  NIGHT = false;
const DAY = {
  red: "#E2583E",
  sun: "#F9C04A",
  green: "#8CC7AC",
  blue: "#A9CDEA",
  pink: "#F4B9C2",
  brown: "#CF9A66",
  ice: "#DDEAF5",
  grey: "#E6E8EF",
  hill: "#C3E0D2",
};
const DARK = {
  red: "#6B3040",
  sun: "#6B5628",
  green: "#2B5050",
  blue: "#2B4168",
  pink: "#5A3A58",
  brown: "#54403F",
  ice: "#222A50",
  grey: "#2A2D4C",
  hill: "#1C3440",
};
let C = DAY;
const setNight = (b) => {
  NIGHT = b;
  C = b ? DARK : DAY;
  INK = b ? "#DFE2F5" : "#22243D";
  PAPER = b ? "#14162B" : "#FFFFFF";
};
const smooth = (p) => {
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i],
      b = p[i],
      c = p[i + 1],
      e = p[i + 2] || c;
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return d;
};
const seg = (x1, y1, x2, y2) => {
  const d = Math.hypot(x2 - x1, y2 - y1) || 1,
    k = Math.max(2, Math.round(d / 55)),
    a = Math.min(1.7, d * 0.025),
    o = Math.min(3, d * 0.05) * R(),
    ux = (x2 - x1) / d,
    uy = (y2 - y1) / d,
    p = [];
  for (let i = 0; i <= k; i++) {
    const t = (i / k) * (d + 2 * o) - o,
      j = J(a);
    p.push([x1 + ux * t - uy * j, y1 + uy * t + ux * j]);
  }
  return smooth(p);
};
const st = (d, w, c) =>
  `<path d="${d}"${w ? ` stroke-width="${w}"` : ""}${c ? ` stroke="${c}"` : ""}></path>`;
const fl = (d, c) => `<path d="${d}" fill="${c}" stroke="none"></path>`;
const line = (x1, y1, x2, y2, w, c) => st(seg(x1, y1, x2, y2), w, c);
const pl = (p, w, c) =>
  st(
    p
      .slice(1)
      .map((q, i) => seg(...p[i], ...q))
      .join(""),
    w,
    c,
  );
const cv = (p, w, c) =>
  st(smooth(p.map((q) => [q[0] + J(1), q[1] + J(1)])), w, c);
const pd = (p, dx = 0, dy = 0, j = 0) =>
  "M" +
  p.map((q) => `${n(q[0] + dx + J(j))} ${n(q[1] + dy + J(j))}`).join("L") +
  "Z";
const tint = (p, c) =>
  c === "paper"
    ? fl(pd(p), PAPER)
    : fl(pd(p), PAPER) + fl(pd(p, 3.5, 3, 1.4), c);
const poly = (p, c, w) =>
  (c ? tint(p, c) : "") +
  st(p.map((q, i) => seg(...q, ...p[(i + 1) % p.length])).join(""), w);
const box = (x, y, w, h, c, sw) =>
  poly(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ],
    c,
    sw,
  );
const blob = (p, c, w, o) => {
  const q = [...p, p[0]];
  return (
    (c
      ? fl(smooth(q) + "Z", PAPER) +
        (c === "paper"
          ? ""
          : `<g transform="translate(3 2.5)">${fl(smooth(q) + "Z", c)}</g>`)
      : "") +
    (o ? "" : st(smooth(q.map((a) => [a[0] + J(0.8), a[1] + J(0.8)])), w))
  );
};
const ell = (x, y, rx, ry, c, w) => {
  const p = [],
    a0 = R() * 6;
  for (let i = 0; i < 14; i++) {
    const a = a0 + (i / 13) * 6.5,
      k = 1 + J(0.025);
    p.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]);
  }
  const d = smooth(p);
  return (
    (c
      ? c === INK
        ? fl(d, c)
        : fl(d, PAPER) +
          (c === "paper"
            ? ""
            : `<g transform="translate(2.5 2)">${fl(d, c)}</g>`)
      : "") + st(d, w)
  );
};
const dot = (x, y, r, c) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${c || INK}" stroke="none"></circle>`;
const hatch = (p, gap, w = 1.4, ang = -0.9) => {
  const ca = Math.cos(ang),
    sa = Math.sin(ang),
    r = p.map(([x, y]) => [x * ca + y * sa, -x * sa + y * ca]),
    ys = r.map((q) => q[1]);
  let d = "";
  for (
    let y = Math.min(...ys) + gap / 2;
    y < Math.max(...ys);
    y += gap * (1 + J(0.15))
  ) {
    const xs = [];
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length];
      if (a[1] > y !== b[1] > y)
        xs.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
    });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const u = xs[i] + 3,
        v = xs[i + 1] - 3 - R() * 8;
      if (v - u > 5)
        d += `M${n(u * ca - y * sa)} ${n(u * sa + y * ca)}L${n(v * ca - (y + J(1)) * sa)} ${n(v * sa + (y + J(1)) * ca)}`;
    }
  }
  return st(d, w);
};
const txt = (x, y, t, z = 20, o = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${z}" font-weight="700" font-family="Kalam, 'Comic Sans MS', cursive" fill="${o.c || INK}" stroke="none"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ""}>${t}</text>`;
const arrow = (p) => {
  const a = p[p.length - 1],
    b = p[p.length - 2],
    t = Math.atan2(a[1] - b[1], a[0] - b[0]);
  return (
    cv(p, 2) +
    pl(
      [
        [a[0] - 11 * Math.cos(t - 0.5), a[1] - 11 * Math.sin(t - 0.5)],
        a,
        [a[0] - 11 * Math.cos(t + 0.5), a[1] - 11 * Math.sin(t + 0.5)],
      ],
      2,
    )
  );
};
// people
const head = (x, y, k, o) => {
  const r = 17 * k;
  let g = ell(x, y, r, r * 1.04, "paper");
  const h = o.hair || "me";
  if (h === "me")
    g += blob(
      [
        [x - r * 1.05, y - r * 0.05],
        [x - r * 1.1, y - r * 0.8],
        [x - r * 0.55, y - r * 1.4],
        [x - r * 0.1, y - r * 1.25],
        [x + r * 0.25, y - r * 1.6],
        [x + r * 0.55, y - r * 1.25],
        [x + r * 1.1, y - r * 0.8],
        [x + r * 1.02, y - r * 0.1],
        [x + r * 0.6, y - r * 0.55],
        [x + r * 0.1, y - r * 0.4],
        [x - r * 0.5, y - r * 0.6],
      ],
      INK,
    );
  if (h === "bun")
    g +=
      ell(x, y - r * 1.3, r * 0.42, r * 0.4, INK) +
      blob(
        [
          [x - r, y - r * 0.1],
          [x - r * 0.8, y - r * 0.9],
          [x, y - r * 1.15],
          [x + r * 0.8, y - r * 0.9],
          [x + r, y - r * 0.1],
          [x, y - r * 0.65],
        ],
        INK,
      );
  if (h === "cap")
    g +=
      blob(
        [
          [x - r, y - r * 0.35],
          [x - r * 0.8, y - r * 1.1],
          [x, y - r * 1.4],
          [x + r * 0.8, y - r * 1.1],
          [x + r, y - r * 0.35],
        ],
        o.cap || C.red,
      ) + line(x - r * 1.1, y - r * 0.35, x + r * 1.7, y - r * 0.4, 3.4);
  if (h === "topi")
    g += poly(
      [
        [x - r * 0.95, y - r * 0.4],
        [x - r * 0.7, y - r * 1.45],
        [x + r * 0.55, y - r * 1.6],
        [x + r * 0.98, y - r * 0.4],
      ],
      C.pink,
    );
  const e = o.look || 0;
  g +=
    dot(x - r * 0.35 + e, y + r * 0.08, 2.1 * k) +
    dot(x + r * 0.35 + e, y + r * 0.08, 2.1 * k) +
    (o.sad
      ? cv(
          [
            [x - r * 0.28 + e, y + r * 0.6],
            [x + e, y + r * 0.48],
            [x + r * 0.28 + e, y + r * 0.6],
          ],
          1.8,
        )
      : cv(
          [
            [x - r * 0.32 + e, y + r * 0.42],
            [x + e, y + r * 0.62],
            [x + r * 0.32 + e, y + r * 0.42],
          ],
          1.8,
        ));
  return g;
};
const stand = (x, y, o = {}) => {
  const k = o.k || 1,
    P = (a, b) => [x + a * k, y + b * k];
  const sh = o.shirt || C.sun;
  const l = o.l || [
      [-24, -52],
      [-20, -36],
    ],
    r = o.r || [
      [24, -52],
      [20, -36],
    ];
  return (
    pl([P(-7, -36), P(-8, -2), P(-15, 0)], 3) +
    pl([P(7, -36), P(8, -2), P(15, 0)], 3) +
    blob(
      [
        P(-13, -76),
        P(0, -79),
        P(13, -76),
        P(17, -54),
        P(17, -34),
        P(0, -32),
        P(-17, -34),
        P(-17, -54),
      ],
      sh,
    ) +
    cv([P(-13, -71), ...l.map((q) => P(...q))], 3) +
    cv([P(13, -71), ...r.map((q) => P(...q))], 3) +
    head(x, y - 95 * k, k, o)
  );
};
const paperSheet = (x, y, w = 20, h = 26) =>
  box(x, y, w, h, "paper", 2) +
  st(
    `M${x + 4} ${y + 7}h${w - 8}M${x + 4} ${y + 13}h${w - 8}M${x + 4} ${y + 19}h${w - 12}`,
    1.4,
  );
const laptop = (x, y, k = 1) =>
  poly(
    [
      [x - 24 * k, y - 30 * k],
      [x + 24 * k, y - 30 * k],
      [x + 27 * k, y],
      [x - 27 * k, y],
    ],
    C.grey,
  ) + dot(x, y - 15 * k, 3.4 * k);
const mug = (x, y) =>
  box(x, y - 15, 14, 15, C.red, 2) +
  cv(
    [
      [x + 14, y - 12],
      [x + 21, y - 9],
      [x + 14, y - 4],
    ],
    2,
  ) +
  cv(
    [
      [x + 5, y - 20],
      [x + 2, y - 26],
      [x + 7, y - 32],
    ],
    1.6,
  );
const sit = (x, y, o = {}) =>
  pl(
    [
      [x - 9, y - 2],
      [x - 10, y + 30],
      [x - 18, y + 32],
    ],
    3,
  ) +
  pl(
    [
      [x + 9, y - 2],
      [x + 11, y + 27],
      [x + 19, y + 29],
    ],
    3,
  ) +
  blob(
    [
      [x - 14, y - 44],
      [x, y - 47],
      [x + 14, y - 44],
      [x + 18, y - 20],
      [x + 16, y],
      [x - 16, y],
      [x - 18, y - 20],
    ],
    o.shirt || C.sun,
  ) +
  cv(
    [
      [x - 13, y - 38],
      [x - 29, y - 20],
      [x - 22, y - 8],
    ],
    3,
  ) +
  cv(
    [
      [x + 13, y - 38],
      [x + 29, y - 20],
      [x + 22, y - 8],
    ],
    3,
  ) +
  laptop(x, y, 0.85) +
  head(x, y - 63, 1, o);
// city
function house(x, w, h, col, o = {}) {
  const b = o.base || 500,
    y = b - h;
  let g = "";
  if (o.tank) {
    const t = x + w * 0.62;
    g +=
      line(t + 4, y, t + 4, y - 14) +
      line(t + 30, y, t + 30, y - 14) +
      box(t, y - 46, 34, 33, NIGHT ? "#2A2D4C" : "#5A5E7C") +
      line(t + 8, y - 50, t + 26, y - 50, 4);
  }
  g += box(x, y, w, h, col) + box(x - 6, y - 7, w + 12, 9, "paper");
  const cols = Math.max(2, Math.floor(w / 46)),
    gp = w / cols,
    low = o.sign ? 100 : 20;
  for (let r = 0; y + 24 + r * 56 + 34 < b - low; r++)
    for (let i = 0; i < cols; i++) {
      const wx = x + gp * i + gp / 2 - 11,
        wy = y + 24 + r * 56,
        lit = NIGHT && R() > 0.42;
      g +=
        (lit
          ? `<g class="w">${`<path d="${pd(
              [
                [wx, wy],
                [wx + 22, wy],
                [wx + 22, wy + 32],
                [wx, wy + 32],
              ],
              2,
              2,
              1,
            )}" fill="{{ lit }}" stroke="none"></path>`}</g>`
          : "") +
        box(wx, wy, 22, 32, lit ? null : NIGHT ? "paper" : "paper", 2.2) +
        line(wx + 11, wy, wx + 11, wy + 32, 1.5) +
        line(wx, wy + 13, wx + 22, wy + 13, 1.5) +
        line(wx - 4, wy + 36, wx + 26, wy + 36, 2);
    }
  for (let i = 0; i < (w * h) / 3200; i++) {
    const bx = x + 10 + R() * (w - 34),
      by = y + 14 + R() * (h - low - 24);
    g += st(`M${n(bx)} ${n(by)}h9m4 0h8m-15 5h10`, 1.1);
  }
  if (o.sign)
    g +=
      box(x + 7, b - 94, w - 14, 30, "paper") +
      txt(x + w / 2, b - 72, o.sign, o.z || 20) +
      box(x + 14, b - 54, w - 28, 54, C.grey, 2) +
      [0, 1, 2, 3]
        .map((i) =>
          line(x + 16, b - 44 + i * 12, x + w - 16, b - 44 + i * 12, 1.3),
        )
        .join("");
  return g;
}
function mts() {
  const r = [
    [-10, 350],
    [70, 262],
    [130, 205],
    [185, 262],
    [250, 215],
    [335, 108],
    [400, 180],
    [455, 232],
    [540, 168],
    [610, 232],
    [690, 268],
    [770, 170],
    [845, 92],
    [905, 165],
    [960, 235],
    [1050, 150],
    [1130, 232],
    [1200, 265],
    [1290, 170],
    [1370, 240],
    [1450, 290],
  ];
  const f = [
    [
      [130, 205],
      [185, 262],
      [165, 330],
      [145, 270],
    ],
    [
      [335, 108],
      [400, 180],
      [455, 232],
      [420, 330],
      [372, 240],
      [352, 180],
    ],
    [
      [540, 168],
      [610, 232],
      [590, 310],
      [556, 240],
    ],
    [
      [845, 92],
      [905, 165],
      [960, 235],
      [930, 340],
      [885, 250],
      [868, 180],
    ],
    [
      [1050, 150],
      [1130, 232],
      [1100, 320],
      [1072, 240],
    ],
    [
      [1290, 170],
      [1370, 240],
      [1340, 320],
      [1310, 250],
    ],
  ];
  let g = fl(pd([...r, [1450, 520], [-10, 520]]), PAPER);
  f.forEach((p) => (g += fl(pd(p, 2, 2), C.ice) + hatch(p, 15, 1.2)));
  return g + pl(r, 2.6);
}
function stupa(x, y, k) {
  const P = (a, b) => [x + a * k, y + b * k],
    d = [];
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * (1 - i / 10);
    d.push(P(Math.cos(a) * 100, -Math.sin(a) * 78));
  }
  return (
    fl(smooth(d) + "Z", PAPER) +
    st(smooth(d)) +
    hatch(d.slice(6).concat([P(70, 0)]), 12, 1.2) +
    box(x - 122 * k, y, 244 * k, 15 * k, "paper") +
    poly([P(-26, -110), P(26, -110), P(30, -72), P(-30, -72)], C.sun) +
    [-13, 13]
      .map(
        (e) =>
          st(
            `M${n(x + (e - 9) * k)} ${n(y - 93 * k)}Q${n(x + e * k)} ${n(y - 102 * k)} ${n(x + (e + 9) * k)} ${n(y - 93 * k)}`,
            2,
          ) +
          st(
            `M${n(x + (e - 9) * k)} ${n(y - 103 * k)}Q${n(x + e * k)} ${n(y - 110 * k)} ${n(x + (e + 9) * k)} ${n(y - 103 * k)}`,
            1.4,
          ) +
          dot(x + e * k, y - 93.5 * k, 2.1),
      )
      .join("") +
    st(`M${n(x)} ${n(y - 88 * k)}q5 4 0 7`, 1.6) +
    poly([P(-22, -112), P(-5, -172), P(5, -172), P(22, -112)], C.sun) +
    [0, 1, 2, 3]
      .map((i) =>
        line(
          ...P(-18 + i * 3.6, -124 - i * 13),
          ...P(18 - i * 3.6, -124 - i * 13),
          1.6,
        ),
      )
      .join("") +
    poly([P(-14, -172), P(0, -196), P(14, -172)], C.red)
  );
}
function pagoda(x, b) {
  const T = (w1, w2, y, h) => {
    const p = [
      [x - w1, b - y],
      [x - w1 * 0.62 - 4, b - y - h * 0.45],
      [x - w2, b - y - h],
      [x + w2, b - y - h],
      [x + w1 * 0.62 + 4, b - y - h * 0.45],
      [x + w1, b - y],
    ];
    return poly(p, C.red) + hatch(p, 11, 1.2, 1.35);
  };
  const W = (w, y, h) => box(x - w, b - y, w * 2, h, C.brown);
  return (
    box(x - 96, b - 20, 192, 20, "paper") +
    box(x - 78, b - 38, 156, 18, "paper") +
    W(46, 102, 64) +
    box(x - 14, b - 80, 28, 42, NIGHT ? "#0E1022" : "#5A4038") +
    line(x, b - 80, x, b - 38, 1.5) +
    box(x - 37, b - 84, 14, 20, "paper", 2) +
    box(x + 23, b - 84, 14, 20, "paper", 2) +
    T(106, 50, 92, 44) +
    W(32, 166, 32) +
    T(76, 34, 160, 38) +
    W(20, 226, 30) +
    T(50, 3, 220, 46) +
    line(x, b - 266, x, b - 292, 3) +
    ell(x, b - 284, 5, 6, C.sun)
  );
}
function flags(p0, p1, p2, k) {
  const c = [C.blue, "paper", C.red, C.green, C.sun],
    at = (t) => {
      const u = 1 - t;
      return [
        u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
        u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
      ];
    };
  let g = cv([0, 0.2, 0.4, 0.6, 0.8, 1].map(at), 1.8);
  for (let i = 1; i < k; i++) {
    const [x, y] = at(i / k);
    g += poly(
      [
        [x - 8, y],
        [x + 8, y + 1],
        [x + 7 + J(3), y + 20],
        [x - 8 + J(3), y + 19],
      ],
      c[i % 5],
      1.7,
    );
  }
  return g;
}
const tangle = (x, y, k, rx, ry, w = 1.8) => {
  let g = "";
  for (let i = 0; i < k; i++) {
    const p = [],
      a0 = R() * 6,
      m = 0.5 + R() * 0.6;
    for (let j = 0; j < 9; j++)
      p.push([
        x + Math.cos(a0 + j) * rx * m * (1 + J(0.3)),
        y + Math.sin(a0 + j * 1.1) * ry * m * (1 + J(0.3)),
      ]);
    g += st(smooth(p), w);
  }
  return g;
};
const wire = (x1, y1, x2, y2, sag, w = 1.8, c) =>
  cv(
    [0, 0.25, 0.5, 0.75, 1].map((t) => [
      x1 + (x2 - x1) * t,
      y1 + (y2 - y1) * t + sag * 4 * t * (1 - t),
    ]),
    w,
    c,
  );
function bus(x, y, c) {
  const P = (a, b) => [x + a, y + b];
  return (
    box(x + 40, y - 20, 34, 20, C.brown, 2) +
    box(x + 78, y - 15, 40, 15, C.blue, 2) +
    line(x + 28, y - 1, x + 130, y - 1, 2) +
    blob(
      [
        P(2, 8),
        P(12, 0),
        P(70, -1),
        P(138, 0),
        P(158, 10),
        P(176, 44),
        P(184, 52),
        P(184, 82),
        P(90, 83),
        P(0, 82),
        P(0, 45),
      ],
      c,
    ) +
    [14, 56, 98].map((a) => box(x + a, y + 13, 34, 26, "paper", 2.2)).join("") +
    poly([P(140, 13), P(152, 14), P(166, 40), P(140, 40)], "paper", 2.2) +
    txt(x + 76, y + 66, "KTM to PROD", 17) +
    line(x + 2, y + 48, x + 180, y + 49, 1.6) +
    ell(x + 40, y + 84, 15, 15, NIGHT ? C.grey : "#5A5E7C") +
    ell(x + 146, y + 84, 15, 15, NIGHT ? C.grey : "#5A5E7C") +
    dot(x + 40, y + 84, 4, PAPER) +
    dot(x + 146, y + 84, 4, PAPER) +
    ell(x + 179, y + 60, 4, 6, C.sun, 2)
  );
}
const dog = (x, y) =>
  blob(
    [
      [x, y + 8],
      [x + 10, y - 8],
      [x + 34, y - 12],
      [x + 56, y - 6],
      [x + 64, y + 6],
      [x + 50, y + 12],
      [x + 14, y + 12],
    ],
    C.brown,
  ) +
  ell(x + 60, y + 1, 12, 10, C.brown) +
  poly(
    [
      [x + 54, y - 7],
      [x + 58, y - 16],
      [x + 64, y - 8],
    ],
    C.brown,
    2,
  ) +
  cv(
    [
      [x + 56, y + 1],
      [x + 59, y + 3],
      [x + 62, y + 1],
    ],
    1.6,
  ) +
  dot(x + 71, y + 2, 2.2) +
  cv(
    [
      [x + 2, y + 6],
      [x - 10, y + 2],
      [x - 6, y - 8],
    ],
    3,
  ) +
  txt(x + 84, y - 14, "z", 17) +
  txt(x + 96, y - 26, "z", 22);
const ground = (x1, x2, y) => {
  let g = "",
    x = x1;
  while (x < x2) {
    const e = Math.min(x2, x + 180 + R() * 200);
    g += line(x, y, e, y);
    x = e + (R() > 0.5 ? 10 : -6);
  }
  return g;
};
function city() {
  return (
    mts() +
    (() => {
      const p = [
        [-10, 372],
        [180, 332],
        [400, 316],
        [600, 352],
        [830, 330],
        [1080, 356],
        [1300, 328],
        [1450, 350],
      ];
      return (
        fl(smooth(p) + "L1450 500L-10 500Z", PAPER) +
        fl(smooth(p) + "L1450 500L-10 500Z", C.hill) +
        st(smooth(p))
      );
    })() +
    stupa(462, 322, 0.72) +
    flags([452, 186], [330, 290], [214, 262], 12) +
    house(-16, 122, 206, C.pink) +
    house(108, 118, 238, C.red, { sign: "चिया", z: 24, tank: 1 }) +
    house(228, 146, 168, C.green, { sign: "MOMO", z: 23 }) +
    pagoda(620, 500) +
    house(820, 150, 186, C.blue, { sign: "पसल", z: 24 }) +
    house(972, 104, 232, C.pink, { tank: 1 }) +
    house(1078, 158, 176, C.sun, { sign: "PHOTOCOPY" }) +
    house(1238, 112, 242, C.red, {}) +
    house(1352, 130, 190, C.green, { sign: "CYBER", tank: 1 })
  );
}
function pole(x, y1, y2, k = 9) {
  return (
    box(x - 6, y1, 12, y2 - y1, C.brown) +
    line(x - 34, y1 + 16, x + 34, y1 + 16, 4) +
    line(x - 26, y1 + 32, x + 26, y1 + 32, 3)
  );
}
const svg = (w, h, label, inner, css, par = "xMidYMid meet") =>
  `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="${par}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display: block; ${css}">${inner}</svg>`;
const A = {};
setNight(false);
A.hero = svg(
  1440,
  580,
  "Ink drawing of a Kathmandu street with the Himalaya, a stupa, a temple and brick houses. A developer sits on a rooftop with a laptop.",
  ell(1140, 96, 46, 46, C.sun) +
    [0, 1, 2, 3, 4, 5, 6, 7]
      .map((i) => {
        const a = i * 0.785 + 0.2;
        return line(
          1140 + Math.cos(a) * 62,
          96 + Math.sin(a) * 62,
          1140 + Math.cos(a) * 78,
          96 + Math.sin(a) * 78,
        );
      })
      .join("") +
    city() +
    wire(766, 218, -10, 190, 34) +
    wire(766, 228, -10, 206, 44) +
    wire(766, 234, -10, 196, 60) +
    wire(766, 218, 1450, 176, 26) +
    wire(766, 228, 1450, 190, 30) +
    pole(766, 190, 500) +
    tangle(766, 222, 9, 40, 26) +
    sit(886, 306) +
    mug(926, 306) +
    txt(860, 64, "me, thinking", 24) +
    arrow([
      [898, 76],
      [922, 140],
      [908, 218],
    ]) +
    ground(-10, 1450, 500) +
    ground(-10, 1450, 566) +
    [...Array(9)]
      .map((_, i) => line(60 + i * 160, 534, 120 + i * 160, 534, 2))
      .join("") +
    dog(420, 490) +
    `<g class="drive">${bus(560, 446, C.green)}</g>`,
  "width: 100%; height: 540px",
  "xMidYMax slice",
);
A.q = svg(
  760,
  300,
  "People queue with identical paper forms at a closed counter. One of them has an idea.",
  box(20, 50, 150, 220, C.blue) +
    box(38, 104, 114, 76, "paper") +
    txt(95, 86, "COUNTER 4", 21) +
    txt(95, 138, "back in", 20) +
    txt(95, 164, "5 minutes", 20) +
    box(10, 180, 170, 12, C.brown) +
    [
      ["topi", C.green],
      ["bun", C.pink],
      ["cap", C.blue],
      ["bun", C.red],
      ["me", C.sun],
      ["cap", C.grey],
    ]
      .map(([h, c], i) => {
        const x = 238 + i * 88;
        return (
          stand(x, 270, {
            hair: h,
            shirt: c,
            look: -3,
            k: 1.12,
            sad: h !== "me",
            cap: C.sun,
            l: [
              [-26, -60],
              [-28, -50],
            ],
          }) + paperSheet(x - 44, 192, 22, 28)
        );
      })
      .join("") +
    ell(590, 68, 17, 18, C.sun) +
    box(583, 87, 14, 9, "paper", 2) +
    [-2.6, -1.9, -1.2, -0.5]
      .map((a) =>
        line(
          590 + Math.cos(a) * 27,
          68 + Math.sin(a) * 27,
          590 + Math.cos(a) * 37,
          68 + Math.sin(a) * 37,
          2,
        ),
      )
      .join("") +
    ground(0, 760, 271),
  "width: 100%; height: auto",
);
const dash = (p) =>
  `<path d="${smooth(p)}" stroke-dasharray="7 10" stroke-width="2.2"></path>`;
A.t = svg(
  760,
  300,
  "A person with a phone looks for a big tree. Only a stump is left.",
  cv([
    [-10, 262],
    [120, 236],
    [260, 262],
    [420, 240],
    [600, 258],
    [770, 244],
  ]) +
    cv([
      [-10, 292],
      [150, 270],
      [300, 292],
      [460, 274],
      [640, 290],
      [770, 278],
    ]) +
    box(70, 122, 196, 48, C.sun) +
    line(166, 170, 166, 240, 4) +
    txt(168, 153, "near the big tree", 21) +
    arrow([
      [276, 146],
      [300, 146],
      [326, 146],
    ]) +
    dash([
      [560, 196],
      [500, 190],
      [470, 140],
      [500, 90],
      [540, 40],
      [610, 24],
      [670, 60],
      [710, 110],
      [690, 170],
      [630, 194],
      [560, 196],
    ]) +
    poly(
      [
        [566, 246],
        [574, 200],
        [632, 200],
        [644, 246],
      ],
      C.brown,
    ) +
    ell(603, 200, 29, 9, "paper") +
    ell(603, 200, 15, 4, null, 1.6) +
    cv([
      [566, 246],
      [554, 252],
      [544, 250],
    ]) +
    cv([
      [644, 246],
      [656, 253],
      [668, 250],
    ]) +
    hatch(
      [
        [618, 206],
        [632, 206],
        [640, 244],
        [624, 244],
      ],
      8,
      1.2,
    ) +
    stand(410, 248, {
      k: 1.2,
      look: 3,
      sad: 1,
      r: [
        [26, -56],
        [34, -66],
      ],
      l: [
        [-30, -78],
        [-20, -100],
      ],
    }) +
    box(442, 156, 15, 25, C.blue, 2.2) +
    txt(594, 104, "tree was here", 21) +
    txt(594, 130, "(trust me)", 18) +
    txt(456, 112, "?", 40, { c: "#C2351D" }),
  "width: 100%; height: auto",
);
A.w = svg(
  760,
  300,
  "A person on a ladder labels one wire on a pole full of tangled wires",
  [56, 66, 78, 92]
    .map(
      (y, i) =>
        wire(400, y, -10, y - 18 + i * 7, 24 + i * 5) +
        wire(400, y, 770, y - 22 + i * 8, 20 + i * 6),
    )
    .join("") +
    pole(400, 20, 276) +
    tangle(400, 80, 16, 62, 42) +
    wire(400, 120, -10, 118, 40, 4.4, "#D8432B") +
    wire(400, 120, 770, 112, 36, 4.4, "#D8432B") +
    line(486, 276, 508, 140, 3) +
    line(536, 276, 544, 140, 3) +
    [0, 1, 2, 3, 4]
      .map((i) =>
        line(490 + i * 4, 256 - i * 25, 537 + i * 1.4, 256 - i * 25, 3),
      )
      .join("") +
    stand(524, 184, {
      l: [
        [-26, -60],
        [-30, -48],
      ],
      r: [
        [26, -60],
        [40, -50],
      ],
    }) +
    poly(
      [
        [572, 146],
        [584, 134],
        [668, 136],
        [668, 166],
        [584, 164],
      ],
      C.sun,
    ) +
    txt(628, 157, "wire 1", 20) +
    txt(150, 250, "one wire at a time", 25) +
    arrow([
      [266, 238],
      [304, 216],
      [332, 176],
    ]) +
    ground(330, 620, 277),
  "width: 100%; height: auto",
);
const shop = (l, name, c1, c2, inner) => {
  let aw = "";
  for (let i = 0; i < 8; i++) {
    const x = 22 + i * 37;
    aw += blob(
      [
        [x, 96],
        [x + 37, 96],
        [x + 37, 130],
        [x + 18, 142],
        [x, 130],
      ],
      i % 2 ? "paper" : c1,
      2.2,
    );
  }
  return svg(
    340,
    320,
    l,
    box(30, 30, 280, 270, c2) +
      box(20, 38, 300, 48, "paper") +
      txt(170, 72, name, 30) +
      box(48, 140, 244, 116, "paper") +
      inner +
      box(38, 256, 264, 14, C.brown) +
      aw +
      ground(0, 340, 301),
    "width: 100%; max-width: 380px; height: auto",
  );
};
const face = (x, y, r, c) =>
  ell(x, y, r, r, c, 2.2) +
  dot(x - r * 0.32, y - 1, 1.8) +
  dot(x + r * 0.32, y - 1, 1.8) +
  cv(
    [
      [x - r * 0.3, y + r * 0.35],
      [x, y + r * 0.55],
      [x + r * 0.3, y + r * 0.35],
    ],
    1.5,
  );
A.p1 = shop(
  "Drawing of the Bansha shopfront with a family tree in the window",
  "Bansha",
  C.red,
  C.pink,
  cv(
    [
      [170, 254],
      [168, 226],
      [170, 196],
    ],
    6,
    "#A9713F",
  ) +
    cv(
      [
        [169, 232],
        [130, 222],
        [112, 206],
      ],
      5,
      "#A9713F",
    ) +
    cv(
      [
        [170, 232],
        [210, 222],
        [228, 206],
      ],
      5,
      "#A9713F",
    ) +
    face(170, 178, 17, C.sun) +
    face(110, 192, 15, C.green) +
    face(230, 192, 15, C.blue) +
    face(80, 232, 12, C.pink) +
    face(138, 240, 11, C.sun) +
    face(204, 240, 11, C.red) +
    face(262, 232, 12, C.green),
);
let bb = "";
for (let r = 0; r < 3; r++)
  for (let c = 0; c < 4; c++)
    bb += ell(
      140 + c * 24,
      172 + r * 20,
      7,
      7,
      [1, 3, 0][r] == c ? C.red : "paper",
      1.9,
    );
A.p2 = shop(
  "Drawing of the UKLC UBT shopfront with an exam screen in the window",
  "UKLC UBT",
  C.blue,
  C.sun,
  box(98, 154, 146, 78, C.grey) +
    box(106, 161, 130, 64, "paper", 2) +
    bb +
    [0, 1, 2].map((r) => txt(120, 178 + r * 20, r + 1, 16)).join("") +
    line(170, 232, 170, 250, 4) +
    line(144, 251, 198, 251, 3) +
    ell(268, 176, 14, 14, C.sun, 2.2) +
    pl(
      [
        [268, 167],
        [268, 177],
        [275, 177],
      ],
      2,
    ),
);
A.p3 = shop(
  "Drawing of the HamroSafar shopfront with a plane over mountains in the window",
  "HamroSafar",
  C.green,
  C.blue,
  poly(
    [
      [52, 252],
      [92, 206],
      [118, 230],
      [160, 188],
      [204, 234],
      [238, 208],
      [288, 252],
    ],
    C.ice,
    2.2,
  ) +
    hatch(
      [
        [160, 188],
        [204, 234],
        [190, 250],
        [172, 222],
      ],
      8,
      1.2,
    ) +
    `<g transform="translate(206 176) rotate(-12)">` +
    poly(
      [
        [-34, -4],
        [-46, -22],
        [-36, -22],
        [-18, -7],
      ],
      C.red,
      2.2,
    ) +
    blob(
      [
        [-38, -2],
        [-14, -8],
        [24, -8],
        [42, 0],
        [26, 8],
        [-22, 7],
      ],
      "paper",
      2.2,
    ) +
    poly(
      [
        [0, 3],
        [-14, 24],
        [-4, 24],
        [18, 3],
      ],
      C.red,
      2.2,
    ) +
    [0, 1, 2].map((i) => dot(-4 + i * 11, -2, 1.9)).join("") +
    `</g>` +
    `<path d="M66 192C96 200 128 196 150 188" stroke-dasharray="3 9" stroke-width="2.2"></path>`,
);
const vig = (l, i) =>
  svg(
    240,
    170,
    l,
    i + ground(0, 240, 160),
    "width: 100%; max-width: 250px; height: auto",
  );
const desk = (x, y, w) =>
  line(x + 8, y + 8, x + 8, 160, 3) +
  line(x + w - 8, y + 8, x + w - 8, 160, 3) +
  box(x, y, w, 9, C.brown);
const bust = (x, y, o = {}) =>
  blob(
    [
      [x - 15, y - 46],
      [x, y - 49],
      [x + 15, y - 46],
      [x + 22, y - 14],
      [x + 22, y],
      [x - 22, y],
      [x - 22, y - 14],
    ],
    o.shirt || C.sun,
  ) +
  (o.arms || "") +
  head(x, y - 66, 1, o);
A.j1 = vig(
  "A trainee next to a smoking computer",
  desk(110, 108, 122) +
    box(140, 64, 54, 38, C.grey) +
    box(146, 70, 42, 26, "paper", 2) +
    txt(167, 90, "404", 15) +
    line(156, 107, 180, 107, 4) +
    cv(
      [
        [158, 56],
        [150, 44],
        [162, 36],
        [154, 22],
      ],
      2.2,
    ) +
    cv(
      [
        [178, 56],
        [172, 46],
        [184, 34],
        [176, 20],
      ],
      2.2,
    ) +
    stand(66, 160, {
      k: 1.1,
      look: 3,
      sad: 1,
      l: [
        [-28, -62],
        [-14, -90],
      ],
      r: [
        [28, -64],
        [14, -90],
      ],
    }),
);
A.j2 = vig(
  "A person peeking out from behind a server rack",
  head(170, 62, 1, { look: -3 }) +
    box(66, 22, 92, 138, C.blue) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          box(76, 34 + i * 30, 72, 20, "paper", 2) +
          dot(86, 44 + i * 30, 2.6, "#3E8F6D") +
          dot(96, 44 + i * 30, 2.6, "#D8432B") +
          line(112, 44 + i * 30, 140, 44 + i * 30, 1.6),
      )
      .join("") +
    cv(
      [
        [166, 96],
        [160, 98],
        [156, 92],
      ],
      3,
    ) +
    cv(
      [
        [158, 150],
        [186, 158],
        [214, 140],
        [238, 150],
      ],
      2.2,
    ),
);
A.j3 = vig(
  "A person carrying a very tall stack of paper marked small change",
  [0, 1, 2, 3, 4, 5, 6, 7, 8]
    .map((i) =>
      box(
        92 + J(6),
        100 - i * 10,
        64,
        9,
        i % 3 == 1 ? C.pink : i % 3 == 2 ? C.blue : "paper",
        2,
      ),
    )
    .join("") +
    txt(172, 62, "small", 17, { a: "start", r: -6 }) +
    txt(170, 82, "change", 17, { a: "start", r: -6 }) +
    stand(58, 160, {
      k: 1.1,
      look: 3,
      l: [
        [20, -46],
        [48, -46],
      ],
      r: [
        [34, -52],
        [62, -46],
      ],
    }),
);
A.j4 = vig(
  "A person working at a desk by a window with a mountain view",
  box(150, 14, 76, 68, "paper") +
    poly(
      [
        [153, 80],
        [176, 46],
        [192, 64],
        [206, 40],
        [223, 80],
      ],
      C.ice,
      2,
    ) +
    line(188, 14, 188, 82, 1.8) +
    bust(82, 110, {
      arms:
        cv(
          [
            [68, 68],
            [52, 88],
            [62, 100],
          ],
          3,
        ) +
        cv(
          [
            [96, 68],
            [112, 88],
            [102, 100],
          ],
          3,
        ),
    }) +
    laptop(82, 108) +
    mug(132, 108) +
    desk(24, 108, 168),
);
const L = (l, i) =>
  svg(
    320,
    210,
    l,
    i + ground(0, 320, 198),
    "width: 100%; max-width: 340px; height: auto",
  );
A.l1 = L(
  "A confident robot points at code while a person reads a long log",
  box(196, 66, 74, 58, C.blue) +
    ell(216, 92, 7, 8, "paper", 2.2) +
    ell(248, 92, 7, 8, "paper", 2.2) +
    dot(217, 93, 2.6) +
    dot(249, 93, 2.6) +
    cv(
      [
        [216, 110],
        [232, 117],
        [250, 109],
      ],
      2.2,
    ) +
    line(233, 66, 233, 48) +
    ell(233, 43, 6, 6, C.red) +
    box(204, 130, 58, 42, C.green) +
    line(218, 172, 216, 197, 3) +
    line(248, 172, 250, 197, 3) +
    cv(
      [
        [204, 140],
        [186, 130],
        [178, 108],
      ],
      3,
    ) +
    cv(
      [
        [262, 140],
        [282, 132],
        [290, 112],
      ],
      3,
    ) +
    txt(286, 54, "done!", 24, { r: -5 }) +
    stand(84, 198, {
      k: 1.25,
      look: -1,
      sad: 1,
      l: [
        [-30, -58],
        [-22, -46],
      ],
      r: [
        [30, -58],
        [24, -46],
      ],
    }) +
    poly(
      [
        [56, 132],
        [112, 132],
        [110, 176],
        [126, 190],
        [70, 192],
        [58, 172],
      ],
      "paper",
      2.2,
    ) +
    [0, 1, 2, 3, 4]
      .map((i) => line(64, 142 + i * 9, 100 - (i % 2) * 12, 142 + i * 9, 1.5))
      .join(""),
);
A.l2 = L(
  "A person crossing a rope bridge from Laravel to React",
  poly(
    [
      [0, 198],
      [0, 112],
      [62, 110],
      [74, 140],
      [66, 198],
    ],
    C.brown,
  ) +
    hatch(
      [
        [36, 114],
        [62, 114],
        [72, 140],
        [64, 196],
        [44, 196],
      ],
      10,
      1.2,
    ) +
    poly(
      [
        [320, 198],
        [320, 106],
        [256, 108],
        [246, 140],
        [252, 198],
      ],
      C.green,
    ) +
    hatch(
      [
        [256, 112],
        [274, 112],
        [270, 196],
        [254, 196],
      ],
      10,
      1.2,
    ) +
    wire(56, 112, 262, 110, 26, 3) +
    wire(56, 72, 262, 70, 24, 2.2) +
    [...Array(9)]
      .map((_, i) => {
        const t = (i + 1) / 10,
          x = 56 + 206 * t,
          k = 4 * t * (1 - t);
        return line(x, 72 + 24 * k, x, 112 + 26 * k, 1.6);
      })
      .join("") +
    line(56, 68, 56, 112, 3) +
    line(262, 66, 262, 110, 3) +
    stand(150, 136, {
      look: 3,
      l: [
        [-28, -72],
        [-38, -84],
      ],
      r: [
        [28, -72],
        [38, -84],
      ],
    }) +
    box(2, 38, 84, 30, "paper") +
    line(30, 68, 30, 110, 3) +
    txt(44, 60, "Laravel", 20) +
    box(238, 34, 76, 30, "paper") +
    line(294, 64, 294, 106, 3) +
    txt(276, 56, "React", 20) +
    cv(
      [
        [80, 188],
        [104, 180],
        [126, 188],
        [150, 180],
        [176, 188],
        [200, 180],
        [236, 188],
      ],
      2,
      "#6A9CC4",
    ),
);
A.l3 = L(
  "Two people chatting at a bus stop over tea",
  line(40, 52, 40, 198, 3) +
    line(284, 52, 284, 198, 3) +
    poly(
      [
        [22, 52],
        [36, 30],
        [290, 30],
        [304, 52],
      ],
      C.red,
    ) +
    hatch(
      [
        [22, 52],
        [36, 30],
        [290, 30],
        [304, 52],
      ],
      13,
      1.2,
    ) +
    box(116, 62, 92, 28, "paper") +
    txt(162, 83, "stop one", 19) +
    box(62, 160, 200, 9, C.brown) +
    line(76, 170, 76, 197, 3) +
    line(248, 170, 248, 197, 3) +
    stand(88, 198, {
      k: 1.05,
      look: 3,
      r: [
        [28, -60],
        [36, -66],
      ],
    }) +
    mug(120, 128) +
    stand(238, 198, {
      k: 1.05,
      hair: "bun",
      shirt: C.pink,
      look: -3,
      l: [
        [-28, -64],
        [-38, -78],
      ],
    }),
);
A.under = svg(
  300,
  16,
  "",
  cv(
    [
      [3, 9],
      [60, 5],
      [120, 10],
      [190, 5],
      [250, 9],
      [297, 6],
    ],
    5,
    "#E2583E",
  ) +
    cv(
      [
        [30, 14],
        [110, 12],
        [210, 14],
      ],
      3,
      "#E2583E",
    ),
  "position: absolute; left: 0; bottom: -10px; width: 100%; height: 16px",
  "none",
);
const F = (w, h, i) =>
  svg(w, h, "", i, "width: 100%; height: auto; overflow: visible");
const steam = (x, y) =>
  [0, 14, 28]
    .map((a) =>
      cv(
        [
          [x + a, y],
          [x + a - 5, y - 9],
          [x + a + 4, y - 18],
          [x + a - 2, y - 28],
        ],
        2,
      ),
    )
    .join("");
const momo1 = (x, y) =>
  blob(
    [
      [x - 27, y],
      [x - 25, y - 15],
      [x - 11, y - 28],
      [x, y - 34],
      [x + 11, y - 28],
      [x + 25, y - 15],
      [x + 27, y],
      [x, y + 6],
    ],
    NIGHT ? C.sun : "#FBE6BF",
  ) +
  [-17, -9, 0, 9, 17]
    .map((a) =>
      cv(
        [
          [x + a * 0.15, y - 32],
          [x + a * 0.7, y - 22],
          [x + a, y - 9],
        ],
        1.7,
      ),
    )
    .join("") +
  cv(
    [
      [x - 4, y - 34],
      [x + 1, y - 39],
      [x + 5, y - 34],
    ],
    2,
  );
const momo = () =>
  F(
    170,
    130,
    steam(70, 30) +
      ell(85, 98, 80, 24, "paper") +
      ell(85, 95, 62, 16, null, 1.5) +
      momo1(56, 84) +
      momo1(108, 82) +
      momo1(80, 102) +
      ell(136, 98, 17, 9, C.red, 2.2),
  );
A.momo = momo();
A.coffee = F(
  140,
  140,
  steam(48, 32) +
    ell(66, 122, 60, 12, "paper") +
    blob(
      [
        [22, 44],
        [66, 47],
        [110, 44],
        [104, 92],
        [88, 116],
        [44, 116],
        [28, 92],
      ],
      C.blue,
    ) +
    ell(66, 44, 44, 9, "#8A5A3A") +
    cv(
      [
        [109, 56],
        [132, 56],
        [130, 82],
        [103, 90],
      ],
      3,
    ) +
    poly(
      [
        [40, 98],
        [56, 72],
        [66, 86],
        [78, 66],
        [94, 98],
      ],
      "paper",
      2,
    ),
);
A.watch = F(
  130,
  176,
  poly(
    [
      [46, 46],
      [50, 4],
      [80, 4],
      [84, 46],
    ],
    C.brown,
  ) +
    poly(
      [
        [46, 102],
        [84, 102],
        [80, 146],
        [50, 146],
      ],
      C.brown,
    ) +
    [14, 24].map((y) => dot(65, y, 2)).join("") +
    [116, 127, 137].map((y) => dot(65, y, 2)).join("") +
    box(98, 68, 8, 12, C.sun, 2) +
    ell(65, 74, 35, 35, C.sun) +
    ell(65, 74, 27, 27, "paper", 2) +
    [0, 1, 2, 3]
      .map((i) => {
        const a = (i * Math.PI) / 2;
        return line(
          65 + Math.cos(a) * 20,
          74 + Math.sin(a) * 20,
          65 + Math.cos(a) * 24,
          74 + Math.sin(a) * 24,
          2,
        );
      })
      .join("") +
    line(65, 74, 77, 82, 3.2) +
    line(65, 74, 45, 74, 2.4) +
    txt(65, 170, "UTC +5:45", 19),
);
A.phone = F(
  120,
  170,
  '<g transform="rotate(9 60 85)">' +
    blob(
      [
        [20, 14],
        [26, 8],
        [60, 7],
        [94, 8],
        [100, 14],
        [101, 85],
        [100, 156],
        [94, 162],
        [60, 163],
        [26, 162],
        [20, 156],
        [19, 85],
      ],
      C.grey,
    ) +
    box(28, 24, 64, 116, "paper", 2) +
    line(52, 16, 68, 16, 2.4) +
    ell(60, 151, 5, 5, null, 2) +
    box(66, 30, 20, 10, "paper", 1.7) +
    box(67, 32, 4, 6, C.red, 1.2) +
    txt(59, 76, "नमस्ते", 18) +
    txt(59, 102, "2% left", 14, { c: "#C2351D" }) +
    "</g>",
);
A.shoe = F(
  160,
  110,
  blob(
    [
      [14, 34],
      [24, 24],
      [46, 28],
      [60, 38],
      [84, 52],
      [122, 60],
      [144, 70],
      [146, 86],
      [80, 88],
      [14, 86],
      [11, 60],
    ],
    C.red,
  ) +
    blob(
      [
        [8, 84],
        [80, 86],
        [150, 82],
        [151, 95],
        [80, 99],
        [10, 97],
      ],
      "paper",
    ) +
    cv(
      [
        [118, 60],
        [112, 72],
        [116, 86],
      ],
      2,
    ) +
    [0, 1, 2, 3]
      .map((i) => line(56 + i * 12, 46 + i * 5, 66 + i * 12, 34 + i * 6, 2.4))
      .join("") +
    cv(
      [
        [60, 36],
        [44, 14],
        [36, 22],
        [56, 34],
      ],
      2,
    ) +
    cv(
      [
        [60, 36],
        [68, 12],
        [78, 20],
        [62, 34],
      ],
      2,
    ) +
    line(16, 46, 40, 48, 2) +
    [...Array(10)]
      .map((_, i) => line(18 + i * 14, 92, 22 + i * 14, 97, 1.5))
      .join(""),
);
A.topi = F(
  150,
  116,
  blob(
    [
      [16, 98],
      [18, 66],
      [26, 38],
      [52, 24],
      [92, 14],
      [118, 30],
      [130, 62],
      [134, 94],
      [76, 104],
    ],
    C.pink,
  ) +
    cv(
      [
        [26, 38],
        [52, 46],
        [88, 42],
        [118, 30],
      ],
      2.4,
    ) +
    cv(
      [
        [17, 84],
        [76, 90],
        [133, 80],
      ],
      1.8,
    ) +
    [0, 1, 2, 3, 4, 5, 6]
      .map((i) =>
        poly(
          [
            [22 + i * 16, 99 - Math.abs(3 - i) * 0.6],
            [28 + i * 16, 90 - Math.abs(3 - i) * 0.5],
            [35 + i * 16, 99 - Math.abs(3 - i) * 0.6],
          ],
          i % 2 ? C.green : C.red,
          1.5,
        ),
      )
      .join("") +
    [0, 1, 2, 3, 4]
      .map((i) =>
        poly(
          [
            [30 + i * 20, 68 - i * 1.6],
            [37 + i * 20, 57 - i * 1.6],
            [44 + i * 20, 67 - i * 1.6],
            [37 + i * 20, 78 - i * 1.6],
          ],
          i % 2 ? C.sun : C.red,
          1.7,
        ),
      )
      .join(""),
);
A.madal = F(
  180,
  120,
  cv(
    [
      [30, 40],
      [90, -6],
      [150, 36],
    ],
    3,
  ) +
    blob(
      [
        [28, 34],
        [60, 24],
        [92, 21],
        [124, 24],
        [154, 36],
        [156, 64],
        [154, 88],
        [124, 100],
        [92, 103],
        [60, 100],
        [28, 90],
        [26, 62],
      ],
      C.brown,
    ) +
    [0, 1, 2, 3, 4, 5, 6]
      .map((i) =>
        line(38 + i * 16, i % 2 ? 28 : 96, 54 + i * 16, i % 2 ? 96 : 28, 1.8),
      )
      .join("") +
    ell(28, 62, 12, 29, "paper") +
    ell(28, 62, 5, 13, INK) +
    cv(
      [
        [154, 36],
        [163, 62],
        [154, 88],
      ],
      2.6,
    ),
);
A.kite = F(
  130,
  190,
  poly(
    [
      [64, 6],
      [118, 56],
      [66, 116],
      [12, 60],
    ],
    C.sun,
  ) +
    tint(
      [
        [64, 6],
        [118, 56],
        [65, 60],
      ],
      C.red,
    ) +
    line(64, 6, 66, 116, 2) +
    cv(
      [
        [12, 60],
        [64, 46],
        [118, 56],
      ],
      2,
    ) +
    poly([
      [64, 6],
      [118, 56],
      [66, 116],
      [12, 60],
    ]) +
    poly(
      [
        [56, 122],
        [76, 122],
        [66, 112],
      ],
      C.blue,
      2,
    ) +
    cv(
      [
        [66, 122],
        [84, 142],
        [54, 158],
        [80, 176],
        [66, 190],
      ],
      2,
    ),
);
const petal = (x, y, k, c) => {
  const p = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * 6.283 - 1.57,
      q = (17 + 5.5 * Math.cos((i / 20) * 6.283 * 5)) * k;
    p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]);
  }
  return (
    blob(p, c, 2.2) +
    [0, 1, 2, 3, 4]
      .map((i) => {
        const a = i * 1.257 - 1.57;
        return line(
          x + Math.cos(a) * 6 * k,
          y + Math.sin(a) * 6 * k,
          x + Math.cos(a) * 13 * k,
          y + Math.sin(a) * 13 * k,
          1.5,
        );
      })
      .join("") +
    ell(x, y, 3.6, 3.6, "#F9C04A", 1.6)
  );
};
A.guras = F(
  150,
  140,
  [
    [74, 96, 14, 132],
    [74, 96, 136, 130],
    [74, 92, 6, 92],
    [76, 92, 146, 88],
  ]
    .map(
      ([a, b, x, y]) =>
        blob(
          [
            [a, b],
            [(a + x) / 2 + 5, (b + y) / 2 - 10],
            [x, y],
            [(a + x) / 2 - 5, (b + y) / 2 + 9],
          ],
          C.green,
          2.2,
        ) + line(a, b, x, y, 1.4),
    )
    .join("") +
    petal(46, 66, 1.05, C.red) +
    petal(104, 66, 1.05, C.red) +
    petal(75, 36, 1.1, C.red) +
    petal(75, 82, 1.15, C.pink),
);
const chap = (x, a) =>
  '<g transform="rotate(' +
  a +
  " " +
  x +
  ' 70)">' +
  blob(
    [
      [x - 19, 28],
      [x, 14],
      [x + 19, 28],
      [x + 17, 62],
      [x + 16, 100],
      [x, 116],
      [x - 16, 100],
      [x - 17, 62],
    ],
    "paper",
  ) +
  blob(
    [
      [x - 14, 31],
      [x, 20],
      [x + 14, 31],
      [x + 12, 62],
      [x + 11, 97],
      [x, 109],
      [x - 11, 97],
      [x - 12, 62],
    ],
    C.blue,
    1.6,
  ) +
  cv(
    [
      [x - 18, 68],
      [x - 9, 46],
      [x, 36],
      [x + 9, 46],
      [x + 18, 68],
    ],
    5,
  ) +
  "</g>";
A.chappal = F(130, 130, chap(40, -9) + chap(92, 8));
A.chiya = F(
  100,
  140,
  steam(34, 30) +
    poly(
      [
        [16, 40],
        [84, 40],
        [74, 130],
        [26, 130],
      ],
      "paper",
    ) +
    tint(
      [
        [19, 58],
        [81, 58],
        [73, 127],
        [27, 127],
      ],
      "#D39A68",
    ) +
    cv(
      [
        [19, 58],
        [50, 62],
        [81, 58],
      ],
      2,
    ) +
    poly([
      [16, 40],
      [84, 40],
      [74, 130],
      [26, 130],
    ]) +
    ell(50, 40, 34, 6, null, 2.2) +
    line(34, 72, 38, 116, 1.8),
);
const bugI = (c) => {
  const k = INK;
  INK = c;
  const g =
    line(10, 15, 4, 10, 2.2) +
    line(9, 21, 2, 21, 2.2) +
    line(10, 27, 5, 33, 2.2) +
    line(27, 15, 33, 10, 2.2) +
    line(28, 21, 35, 21, 2.2) +
    line(27, 27, 32, 33, 2.2) +
    cv(
      [
        [15, 8],
        [13, 4],
        [9, 3],
      ],
      2,
    ) +
    cv(
      [
        [21, 8],
        [24, 4],
        [28, 3],
      ],
      2,
    ) +
    ell(18.5, 22, 9, 11, "#E2583E", 2.2) +
    ell(18.5, 11, 5, 4.6, c, 2) +
    line(18.5, 13, 18.5, 32, 1.8) +
    dot(14, 20, 1.6, c) +
    dot(23, 24, 1.6, c);
  const r = `<svg width="36" height="36" viewBox="0 0 38 38" aria-hidden="true" class="wiggle" fill="none" stroke="${c}" stroke-linecap="round" style="display: block">${g}</svg>`;
  INK = k;
  return r;
};
A.bug = bugI("#22243D");
A.bugN = bugI("#DFE2F5");
setNight(true);
A.momoN = momo();
A.night = svg(
  1440,
  520,
  "The same street at night. Lit windows, one person still on the roof with a laptop.",
  ell(1140, 70, 34, 34, "#F4EBC8") +
    [...Array(26)].map(() => dot(R() * 1440, R() * 120, 1.6)).join("") +
    city() +
    wire(766, 218, -10, 190, 34) +
    wire(766, 228, -10, 206, 50) +
    wire(766, 218, 1450, 176, 26) +
    pole(766, 190, 500) +
    tangle(766, 222, 8, 40, 26) +
    sit(886, 306) +
    mug(926, 306) +
    txt(860, 64, "still thinking", 24) +
    arrow([
      [898, 76],
      [922, 140],
      [908, 218],
    ]) +
    ground(-10, 1450, 500) +
    dog(420, 490),
  "width: 100%; height: 480px",
  "xMidYMax slice",
);
module.exports = A;
