// Hand-drawn SVG charts. No library: every chart is built from the data
// by the three functions below, so the site stays small and offline.
const NS = "http://www.w3.org/2000/svg";

function el(tag, attrs, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function niceMax(max) {
  const steps = [1, 2, 2.5, 5, 10];
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  for (const s of steps) if (s * pow >= max) return s * pow;
  return 10 * pow;
}

function fmt(v, decimals) {
  return v.toLocaleString("en-US", { maximumFractionDigits: decimals ?? 1 });
}

// Vertical bar chart. points: [{label, value}]. options: {height, color, unit, decimals}
export function barChart(points, options) {
  const o = options || {};
  const w = 640, h = o.height || 260, padL = 44, padB = 30, padT = 18, padR = 10;
  const min = Math.min(0, ...points.map((p) => p.value));
  const max = niceMax(Math.max(...points.map((p) => p.value)));
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": o.label || "Bar chart" });
  const iw = w - padL - padR, ih = h - padT - padB;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const grid = [0, max / 2, max];
  for (const g of grid) {
    svg.appendChild(el("line", { x1: padL, y1: y(g), x2: w - padR, y2: y(g), stroke: "#e3e8e6", "stroke-width": 1 }));
    svg.appendChild(el("text", { x: padL - 6, y: y(g) + 4, "text-anchor": "end", "font-size": 11, fill: "#5b6b66" }, fmt(g, o.decimals)));
  }
  const bw = iw / points.length;
  points.forEach((p, i) => {
    const x = padL + i * bw + bw * 0.18;
    const barW = bw * 0.64;
    const top = y(Math.max(p.value, 0));
    const bottom = y(0);
    svg.appendChild(el("rect", { x, y: top, width: barW, height: Math.max(1, bottom - top), rx: 3, fill: p.value < 0 ? "#c0392b" : (o.color || "#0e7c66") }));
    svg.appendChild(el("text", { x: x + barW / 2, y: top - 5, "text-anchor": "middle", "font-size": 11, "font-weight": 600, fill: "#14332c" }, fmt(p.value, o.decimals) + (o.unit || "")));
    svg.appendChild(el("text", { x: x + barW / 2, y: h - 10, "text-anchor": "middle", "font-size": 11, fill: "#5b6b66" }, p.label));
  });
  svg.appendChild(el("line", { x1: padL, y1: y(0), x2: w - padR, y2: y(0), stroke: "#9aa8a3", "stroke-width": 1 }));
  return svg;
}

// Line chart with dots and value labels. points: [{label, value}].
export function lineChart(points, options) {
  const o = options || {};
  const w = 640, h = o.height || 260, padL = 44, padB = 30, padT = 22, padR = 16;
  const values = points.map((p) => p.value);
  const lo = Math.min(...values), hi = Math.max(...values);
  const span = hi - lo || 1;
  const min = lo - span * 0.25, max = hi + span * 0.25;
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": o.label || "Line chart" });
  const iw = w - padL - padR, ih = h - padT - padB;
  const x = (i) => padL + (i / (points.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const grid = [min + (max - min) * 0.25, min + (max - min) * 0.5, min + (max - min) * 0.75];
  for (const g of grid) {
    svg.appendChild(el("line", { x1: padL, y1: y(g), x2: w - padR, y2: y(g), stroke: "#e3e8e6", "stroke-width": 1 }));
    svg.appendChild(el("text", { x: padL - 6, y: y(g) + 4, "text-anchor": "end", "font-size": 11, fill: "#5b6b66" }, fmt(g, o.decimals)));
  }
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  svg.appendChild(el("path", { d: path, fill: "none", stroke: o.color || "#0e7c66", "stroke-width": 2.5, "stroke-linejoin": "round" }));
  points.forEach((p, i) => {
    svg.appendChild(el("circle", { cx: x(i), cy: y(p.value), r: 4, fill: "#fff", stroke: o.color || "#0e7c66", "stroke-width": 2.5 }));
    const anchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
    const lx = i === 0 ? x(i) + 2 : i === points.length - 1 ? x(i) - 2 : x(i);
    svg.appendChild(el("text", { x: lx, y: y(p.value) - 10, "text-anchor": anchor, "font-size": 11, "font-weight": 600, fill: "#14332c" }, fmt(p.value, o.decimals) + (o.unit || "")));
    const xAnchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
    const xx = i === 0 ? x(i) : i === points.length - 1 ? x(i) : x(i);
    svg.appendChild(el("text", { x: xx, y: h - 8, "text-anchor": xAnchor, "font-size": 11, fill: "#5b6b66" }, p.label));
  });
  return svg;
}

// Horizontal bars for ranked lists. rows: [{label, value, suffix}].
export function hbarChart(rows, options) {
  const o = options || {};
  const w = 640, rowH = 34, padL = 150, padR = 64, padT = 8;
  const h = padT + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": o.label || "Ranked bars" });
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const bw = ((w - padL - padR) * r.value) / max;
    svg.appendChild(el("text", { x: padL - 8, y: y + 19, "text-anchor": "end", "font-size": 12, fill: "#14332c" }, r.label));
    svg.appendChild(el("rect", { x: padL, y: y + 6, width: Math.max(2, bw), height: 18, rx: 3, fill: o.color || "#0e7c66" }));
    svg.appendChild(el("text", { x: padL + Math.max(2, bw) + 6, y: y + 20, "font-size": 12, "font-weight": 600, fill: "#14332c" }, fmt(r.value, o.decimals) + (r.suffix || "")));
  });
  return svg;
}
