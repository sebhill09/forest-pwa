/* Bake softer, rounder volume into the original tree art.
   Replaces the flat canopy gradients with radial light-to-shade gradients.
   Original artwork remains CC0; no shapes are changed. */
(function upgradeTreeArt() {
  const rgb = (hex) => {
    let h = String(hex || '').replace('#', '').trim();
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16);
    if (!Number.isFinite(n)) return null;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const toHex = (arr) => '#' + arr.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (hex, target, amount) => {
    const a = rgb(hex);
    if (!a) return hex;
    return toHex(a.map((v, i) => v + (target[i] - v) * amount));
  };
  const lighten = (hex, amount) => mix(hex, [255, 255, 255], amount);
  const darken = (hex, amount) => mix(hex, [8, 28, 18], amount);

  const gradientStops = (inner) => {
    const colors = [...inner.matchAll(/stop-color="([^"]+)"/g)].map((m) => m[1]).filter(Boolean);
    if (!colors.length) return null;
    return {
      light: colors[0],
      mid: colors.length > 2 ? colors[Math.floor(colors.length / 2)] : colors[0],
      dark: colors[colors.length - 1]
    };
  };

  const canopyPaths = (svg, id) => {
    const tags = svg.match(/<path\b[^>]*>/g) || [];
    return tags
      .filter((tag) => tag.includes(`fill="url(#${id}C)"`))
      .map((tag) => {
        const d = tag.match(/\bd="([^"]+)"/);
        return d ? d[1] : null;
      })
      .filter(Boolean);
  };

  const measurePaths = (paths) => {
    if (!paths.length || !document.body) return null;
    const NS = 'http://www.w3.org/2000/svg';
    const holder = document.createElementNS(NS, 'svg');
    holder.setAttribute('viewBox', '0 0 200 260');
    holder.style.cssText = 'position:absolute;left:-9999px;top:0;width:200px;height:260px;visibility:hidden';
    document.body.appendChild(holder);
    paths.forEach((d) => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      holder.appendChild(p);
    });
    let box = null;
    try {
      const b = holder.getBBox();
      if (b && b.width > 4 && b.height > 4) box = { x: b.x, y: b.y, w: b.width, h: b.height };
    } catch (e) {}
    holder.remove();
    return box;
  };

  const canopyVolume = (svg, id, lightColor = '#FFFDF0') => {
    const paths = canopyPaths(svg, id);
    if (!paths.length) return svg;
    const box = measurePaths(paths) || { x: 30, y: 30, w: 140, h: 150 };
    const clipId = `${id}VolClip`;
    const lightId = `${id}VolLight`;
    const darkId = `${id}VolDark`;
    const px = (v) => Math.max(0, Math.min(200, v)).toFixed(1);
    const py = (v) => Math.max(0, Math.min(260, v)).toFixed(1);

    const light = [
      [0.30, 0.23, 0.23, 0.20],
      [0.55, 0.16, 0.18, 0.15],
      [0.18, 0.47, 0.16, 0.15],
      [0.43, 0.37, 0.20, 0.17]
    ].map(([cx, cy, rx, ry]) =>
      `<ellipse cx="${px(box.x + box.w * cx)}" cy="${py(box.y + box.h * cy)}" rx="${px(box.w * rx)}" ry="${py(box.h * ry)}" fill="url(#${lightId})"/>`
    ).join('');
    const dark = [
      [0.75, 0.70, 0.31, 0.25],
      [0.55, 0.86, 0.29, 0.18],
      [0.89, 0.46, 0.17, 0.20]
    ].map(([cx, cy, rx, ry]) =>
      `<ellipse cx="${px(box.x + box.w * cx)}" cy="${py(box.y + box.h * cy)}" rx="${px(box.w * rx)}" ry="${py(box.h * ry)}" fill="url(#${darkId})"/>`
    ).join('');

    const inject = `<defs>` +
      `<radialGradient id="${lightId}" cx="50%" cy="50%" r="50%">` +
        `<stop offset="0" stop-color="${lightColor}" stop-opacity=".5"/>` +
        `<stop offset=".55" stop-color="${lightColor}" stop-opacity=".12"/>` +
        `<stop offset="1" stop-color="${lightColor}" stop-opacity="0"/>` +
      `</radialGradient>` +
      `<radialGradient id="${darkId}" cx="50%" cy="50%" r="50%">` +
        `<stop offset="0" stop-color="#062014" stop-opacity=".45"/>` +
        `<stop offset=".6" stop-color="#062014" stop-opacity=".13"/>` +
        `<stop offset="1" stop-color="#062014" stop-opacity="0"/>` +
      `</radialGradient>` +
      `<clipPath id="${clipId}">${paths.map((d) => `<path d="${d}"/>`).join('')}</clipPath>` +
      `</defs>` +
      `<g clip-path="url(#${clipId})" style="mix-blend-mode:multiply" opacity=".8" pointer-events="none">${dark}</g>`;

    return svg.replace('</svg>', `${inject}</svg>`);
  };

  const radial = (id, colors, opts = {}) => {
    const lift = opts.lift ?? 0.3;
    const sink = opts.sink ?? 0.35;
    return `<radialGradient id="${id}" cx="30%" cy="21%" r="95%">` +
      `<stop offset="0" stop-color="${lighten(colors.light, lift)}"/>` +
      `<stop offset=".34" stop-color="${colors.light}"/>` +
      `<stop offset=".66" stop-color="${colors.mid}"/>` +
      `<stop offset=".86" stop-color="${colors.dark}"/>` +
      `<stop offset="1" stop-color="${darken(colors.dark, sink)}"/>` +
      `</radialGradient>`;
  };

  (window.TREE_SPECIES || []).forEach((sp) => {
    if (!sp.svg || !sp.id) return;
    let svg = sp.svg;
    let canopyLight = null;

    for (const suffix of ['C', 'M', 'T']) {
      const id = `${sp.id}${suffix}`;
      const re = new RegExp(`<linearGradient id="${id}"[^>]*>([\\s\\S]*?)</linearGradient>`);
      const found = svg.match(re);
      if (!found) continue;
      const colors = gradientStops(found[1]);
      if (!colors) continue;
      if (suffix === 'C') canopyLight = lighten(colors.light, 0.34);
      if (suffix === 'T') {
        svg = svg.replace(found[0],
          `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">` +
          `<stop offset="0" stop-color="${lighten(colors.light, 0.24)}"/>` +
          `<stop offset=".28" stop-color="${colors.light}"/>` +
          `<stop offset=".72" stop-color="${colors.dark}"/>` +
          `<stop offset="1" stop-color="${darken(colors.dark, 0.34)}"/>` +
          `</linearGradient>`);
      } else {
        svg = svg.replace(found[0], radial(id, colors, suffix === 'M' ? { lift: 0.4, sink: 0.44 } : {}));
      }
    }

    svg = canopyVolume(svg, sp.id, canopyLight || '#FFFDF0');
    sp.svg = svg;
  });
})();
