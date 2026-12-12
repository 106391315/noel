/* Hiệu ứng nền: tuyết rơi, pháo giấy, lấp lánh theo ngón tay, tiêu đề hiện từng từ, biểu tượng bay lên.
   Tự giảm số lượng trên điện thoại, dừng khi tab ẩn, tắt khi máy bật "giảm chuyển động". */
(function () {
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- Tiêu đề hiện từng từ (chạy cả khi giảm chuyển động, CSS sẽ hiện luôn) ---------- */
  function splitWords(el) {
    var text = el.textContent.replace(/\s+/g, " ").trim();
    if (!text) return;
    el.setAttribute("aria-label", text);
    el.textContent = "";
    text.split(" ").forEach(function (word, i) {
      var s = document.createElement("span");
      s.className = "w";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", i);
      s.textContent = word;
      el.appendChild(s);
      el.appendChild(document.createTextNode(" "));
    });
  }
  function init() {
    var heads = document.querySelectorAll("h1, .merry");
    for (var i = 0; i < heads.length; i++) splitWords(heads[i]);
    var picks = document.querySelectorAll(".pick");
    for (var j = 0; j < picks.length; j++) picks[j].style.setProperty("--i", j);
    if (!reduce) floaters();
  }

  function floaters() {
    var box = document.createElement("div");
    box.className = "floaters";
    box.setAttribute("aria-hidden", "true");
    var icons = ["🎁", "⭐", "🎄", "❄️", "🔔", "🍪", "🧦"];
    var n = window.innerWidth < 600 ? 6 : 10;
    for (var i = 0; i < n; i++) {
      var s = document.createElement("span");
      s.textContent = icons[i % icons.length];
      s.style.setProperty("--x", Math.round((i + 0.5) * (100 / n) + (Math.random() * 6 - 3)) + "%");
      s.style.setProperty("--s", Math.round(18 + Math.random() * 16) + "px");
      s.style.setProperty("--t", Math.round(14 + Math.random() * 10) + "s");
      s.style.setProperty("--dl", "-" + Math.round(Math.random() * 20) + "s");
      box.appendChild(s);
    }
    document.body.insertBefore(box, document.body.firstChild);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  /* ---------- Canvas ---------- */
  if (reduce) { window.Fx = { confetti: function () {}, sparkle: function () {} }; return; }

  var canvas = document.createElement("canvas");
  canvas.id = "snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  if (!ctx) { window.Fx = { confetti: function () {}, sparkle: function () {} }; return; }

  var flakes = [], bits = [], sparks = [], w = 0, h = 0, raf = null;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var COLORS = ["#d7263d", "#f6c453", "#3ddc97", "#5cc8ff", "#ffffff", "#ff8fa3"];
  var SPARK = ["#fff6e6", "#f6c453", "#ffd9d6", "#ffffff"];

  function resize() {
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    var count = Math.round(Math.min(90, Math.max(25, (w * h) / 14000)));
    while (flakes.length < count) flakes.push(makeFlake(true));
    flakes.length = count;
  }
  function makeFlake(anywhere) {
    return { x: Math.random() * w, y: anywhere ? Math.random() * h : -10,
             r: Math.random() * 2.6 + 0.8, v: Math.random() * 0.9 + 0.4,
             s: Math.random() * Math.PI * 2, a: Math.random() * 0.5 + 0.45 };
  }

  /* Pháo giấy bắn lên rồi rơi xuống */
  function confetti(x, y, n, opts) {
    opts = opts || {};
    var up = opts.up !== false;
    n = Math.min(n || 100, window.innerWidth < 600 ? 110 : 180);
    for (var i = 0; i < n && bits.length < 280; i++) {
      var ang = up ? (-Math.PI * (0.15 + Math.random() * 0.7)) : Math.random() * Math.PI * 2;
      var sp = 5 + Math.random() * 9;
      bits.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
                  rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
                  w: 6 + Math.random() * 6, h: 3 + Math.random() * 5,
                  c: COLORS[(Math.random() * COLORS.length) | 0],
                  life: 0, max: 110 + Math.random() * 60 });
    }
    kick();
  }
  /* Tia lấp lánh hình sao nhỏ */
  function sparkle(x, y, n) {
    n = n || 1;
    for (var i = 0; i < n && sparks.length < 70; i++) {
      var ang = Math.random() * Math.PI * 2, sp = n > 2 ? 1 + Math.random() * 3 : Math.random() * 0.8;
      sparks.push({ x: x + (Math.random() - 0.5) * 8, y: y + (Math.random() - 0.5) * 8,
                    vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 0.3,
                    s: 4 + Math.random() * 6, c: SPARK[(Math.random() * SPARK.length) | 0],
                    life: 0, max: 35 + Math.random() * 25 });
    }
    kick();
  }
  window.Fx = { confetti: confetti, sparkle: sparkle };

  function star(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.22, y - s * 0.22);
    ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.22, y + s * 0.22);
    ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.22, y + s * 0.22);
    ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.22, y - s * 0.22);
    ctx.closePath(); ctx.fill();
  }

  function tick() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v; f.s += 0.012; f.x += Math.sin(f.s) * 0.4;
      if (f.y > h + 10) { flakes[i] = makeFlake(false); continue; }
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,255,255," + f.a + ")";
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (var k = bits.length - 1; k >= 0; k--) {
      var b = bits[k];
      b.vy += 0.2; b.vx *= 0.985; b.vy *= 0.992;
      b.x += b.vx; b.y += b.vy; b.rot += b.vr; b.life++;
      if (b.life > b.max || b.y > h + 20) { bits.splice(k, 1); continue; }
      var cs = Math.cos(b.rot) * dpr, sn = Math.sin(b.rot) * dpr;
      ctx.setTransform(cs, sn, -sn, cs, b.x * dpr, b.y * dpr);
      ctx.globalAlpha = b.life > b.max * 0.7 ? Math.max(0, (b.max - b.life) / (b.max * 0.3)) : 1;
      ctx.fillStyle = b.c;
      ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    for (var m = sparks.length - 1; m >= 0; m--) {
      var p = sparks[m];
      p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.life++;
      if (p.life > p.max) { sparks.splice(m, 1); continue; }
      var t = p.life / p.max;
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = p.c;
      star(p.x, p.y, p.s * (1 - t * 0.5));
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { cancelAnimationFrame(raf); raf = null; } else kick();
  });
  window.addEventListener("resize", resize);

  /* Vệt lấp lánh theo ngón tay / chuột, và nổ sao khi chạm */
  var last = 0;
  window.addEventListener("pointermove", function (e) {
    var now = Date.now();
    if (now - last < 45) return;
    last = now;
    sparkle(e.clientX, e.clientY, 1);
  }, { passive: true });
  window.addEventListener("pointerdown", function (e) { sparkle(e.clientX, e.clientY, 8); }, { passive: true });

  resize();
  kick();
})();
