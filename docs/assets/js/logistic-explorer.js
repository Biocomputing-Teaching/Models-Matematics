// Explorador interactiu de la solució del model logístic N' = rN(1 - N/K).
// N(t) = K / (1 + C e^{-rt}), amb C = (K - N0) / N0.
// Es munta sobre qualsevol element amb la classe .logistic-explorer.
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var K = 100;
  var T_MIN = -4, T_MAX = 6;
  var Y_MIN = -300, Y_MAX = 500;
  var W = 680, H = 380;
  var M = { left: 52, right: 16, top: 14, bottom: 40 };

  function fmt(x, d) {
    return x.toFixed(d === undefined ? 2 : d).replace(".", ",").replace("-", "−");
  }

  function el(name, attrs, parent) {
    var node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(node);
    return node;
  }

  function sx(t) { return M.left + (t - T_MIN) / (T_MAX - T_MIN) * (W - M.left - M.right); }
  function sy(y) { return M.top + (Y_MAX - y) / (Y_MAX - Y_MIN) * (H - M.top - M.bottom); }

  // Asímptota vertical: 1 + C e^{-rt} = 0  =>  t1 = ln(-C) / r  (només si C < 0).
  function asymptote(r, n0) {
    if (n0 <= 0 || n0 === K) return null;
    var C = (K - n0) / n0;
    if (C >= 0) return null;
    return Math.log(-C) / r;
  }

  function solution(r, n0, t) {
    if (n0 === 0) return 0;
    var C = (K - n0) / n0;
    return K / (1 + C * Math.exp(-r * t));
  }

  // Trams de la corba, tallats a l'asímptota i fora de la finestra.
  function paths(r, n0) {
    var t1 = asymptote(r, n0);
    var steps = 800, segs = [], cur = [];
    for (var i = 0; i <= steps; i++) {
      var t = T_MIN + (T_MAX - T_MIN) * i / steps;
      var prev = i > 0 ? T_MIN + (T_MAX - T_MIN) * (i - 1) / steps : null;
      if (t1 !== null && prev !== null && prev < t1 && t >= t1) {
        if (cur.length > 1) segs.push(cur);
        cur = [];
      }
      var y = solution(r, n0, t);
      if (!isFinite(y) || y < Y_MIN - 200 || y > Y_MAX + 200) {
        if (cur.length > 1) segs.push(cur);
        cur = [];
        continue;
      }
      var yc = Math.max(Y_MIN - 50, Math.min(Y_MAX + 50, y));
      cur.push([sx(t), sy(yc), y]);
    }
    if (cur.length > 1) segs.push(cur);
    return segs.map(function (s) {
      var biological = s.every(function (p) { return p[2] >= 0; });
      var d = s.map(function (p, j) { return (j ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
      return { d: d, biological: biological };
    });
  }

  function describe(r, n0) {
    var t1 = asymptote(r, n0);
    var C = n0 > 0 ? (K - n0) / n0 : NaN;
    if (n0 === 0) return "N₀ = 0: equilibri. N(t) = 0 per a tot t (la solució que es perd en dividir per N).";
    if (n0 === K) return "N₀ = K: equilibri. N(t) = K per a tot t (C = 0).";
    if (r > 0 && n0 < K) {
      var ti = Math.log(C) / r;
      return "0 < N₀ < K: C = " + fmt(C) + " > 0, domini = ℝ. Creix cap a K (corba en S). " +
        "Inflexió a N = K/2, t = ln C / r = " + fmt(ti) + (ti > 0 ? " (al futur, perquè N₀ < K/2)." : " (al passat, perquè N₀ ≥ K/2).");
    }
    if (r > 0 && n0 > K) {
      return "N₀ > K: C = " + fmt(C) + " ∈ (−1, 0). Asímptota vertical a t₁ = ln(−C)/r = " + fmt(t1) +
        " < 0, al passat. Domini (t₁, +∞): decreix cap a K.";
    }
    if (r < 0 && n0 < K) {
      return "0 < N₀ < K: C = " + fmt(C) + " > 0, domini = ℝ. La població decreix cap a 0 (extinció); cap al passat tendeix a K.";
    }
    return "N₀ > K: C = " + fmt(C) + " ∈ (−1, 0). Asímptota vertical a t₁ = ln(−C)/r = " + fmt(t1) +
      " > 0, al futur. Domini (−∞, t₁): la població explota en temps finit.";
  }

  function mount(root) {
    var state = { r: Number(root.dataset.r || 1), n0: Number(root.dataset.n0 || 20), playing: false, dir: 1 };

    root.innerHTML =
      '<div class="lx-controls">' +
      '  <div class="lx-r" role="group" aria-label="Signe de r">' +
      '    <button type="button" data-r="1">r = 1</button>' +
      '    <button type="button" data-r="-1">r = −1</button>' +
      '  </div>' +
      '  <label class="lx-slider">N₀ <input type="range" min="0" max="300" step="1" aria-label="Població inicial N0"> <output></output></label>' +
      '  <button type="button" class="lx-play" aria-pressed="false">▶ Anima N₀</button>' +
      '</div>' +
      '<p class="lx-legend"><span class="lx-key lx-key-curve"></span> N(t) ' +
      '<span class="lx-key lx-key-k"></span> N = K = ' + K + ' ' +
      '<span class="lx-key lx-key-asym"></span> asímptota t₁ ' +
      '<span class="lx-key lx-key-neg"></span> branca sense sentit biològic (N &lt; 0)</p>' +
      '<p class="lx-status" aria-live="polite"></p>';

    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Gràfica de la solució del model logístic" });
    root.appendChild(svg);

    // Quadrícula i eixos
    var grid = el("g", { "class": "lx-grid" }, svg);
    for (var t = T_MIN; t <= T_MAX; t++) {
      el("line", { x1: sx(t), x2: sx(t), y1: sy(Y_MIN), y2: sy(Y_MAX) }, grid);
      var lt = el("text", { x: sx(t), y: H - M.bottom + 18, "text-anchor": "middle" }, grid);
      lt.textContent = String(t).replace("-", "−");
    }
    for (var y = Y_MIN; y <= Y_MAX; y += 100) {
      el("line", { x1: sx(T_MIN), x2: sx(T_MAX), y1: sy(y), y2: sy(y) }, grid);
      var ly = el("text", { x: M.left - 8, y: sy(y) + 4, "text-anchor": "end" }, grid);
      ly.textContent = String(y).replace("-", "−");
    }
    el("line", { "class": "lx-axis", x1: sx(0), x2: sx(0), y1: sy(Y_MIN), y2: sy(Y_MAX) }, svg);
    el("line", { "class": "lx-axis", x1: sx(T_MIN), x2: sx(T_MAX), y1: sy(0), y2: sy(0) }, svg);
    var xl = el("text", { "class": "lx-label", x: (sx(T_MIN) + sx(T_MAX)) / 2, y: H - 4, "text-anchor": "middle" }, svg);
    xl.textContent = "t";
    var yl = el("text", { "class": "lx-label", x: 14, y: sy((Y_MIN + Y_MAX) / 2), "text-anchor": "middle",
      transform: "rotate(-90 14 " + sy((Y_MIN + Y_MAX) / 2) + ")" }, svg);
    yl.textContent = "N";

    var clip = el("clipPath", { id: "lx-clip-" + Math.random().toString(36).slice(2) }, el("defs", {}, svg));
    el("rect", { x: M.left, y: M.top, width: W - M.left - M.right, height: H - M.top - M.bottom }, clip);
    var plot = el("g", { "clip-path": "url(#" + clip.id + ")" }, svg);

    el("line", { "class": "lx-k", x1: sx(T_MIN), x2: sx(T_MAX), y1: sy(K), y2: sy(K) }, plot);
    var asym = el("line", { "class": "lx-asym", y1: sy(Y_MIN), y2: sy(Y_MAX) }, plot);
    var curves = el("g", {}, plot);
    var dot = el("circle", { "class": "lx-dot", r: 4.5 }, plot);

    var slider = root.querySelector("input");
    var output = root.querySelector("output");
    var status = root.querySelector(".lx-status");
    var rButtons = root.querySelectorAll(".lx-r button");
    var play = root.querySelector(".lx-play");

    function render() {
      slider.value = state.n0;
      output.textContent = state.n0;
      rButtons.forEach(function (b) { b.setAttribute("aria-pressed", Number(b.dataset.r) === state.r ? "true" : "false"); });
      while (curves.firstChild) curves.removeChild(curves.firstChild);
      paths(state.r, state.n0).forEach(function (p) {
        el("path", { d: p.d, "class": p.biological ? "lx-curve" : "lx-curve lx-neg" }, curves);
      });
      var t1 = asymptote(state.r, state.n0);
      asym.style.display = t1 !== null && t1 > T_MIN && t1 < T_MAX ? "" : "none";
      if (t1 !== null) { asym.setAttribute("x1", sx(t1)); asym.setAttribute("x2", sx(t1)); }
      dot.setAttribute("cx", sx(0));
      dot.setAttribute("cy", sy(Math.min(state.n0, Y_MAX)));
      status.textContent = describe(state.r, state.n0);
    }

    slider.addEventListener("input", function () { state.n0 = Number(slider.value); render(); });
    rButtons.forEach(function (b) {
      b.addEventListener("click", function () { state.r = Number(b.dataset.r); render(); });
    });

    var last = 0;
    function tick(ts) {
      if (!state.playing) return;
      if (ts - last > 40) {
        last = ts;
        state.n0 += 2 * state.dir;
        if (state.n0 >= 300) { state.n0 = 300; state.dir = -1; }
        if (state.n0 <= 0) { state.n0 = 0; state.dir = 1; }
        render();
      }
      requestAnimationFrame(tick);
    }
    play.addEventListener("click", function () {
      state.playing = !state.playing;
      play.setAttribute("aria-pressed", state.playing ? "true" : "false");
      play.textContent = state.playing ? "❚❚ Atura" : "▶ Anima N₀";
      if (state.playing) requestAnimationFrame(tick);
    });

    render();
  }

  function init() {
    document.querySelectorAll(".logistic-explorer").forEach(mount);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
