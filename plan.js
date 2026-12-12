/* Lưu lựa chọn (ngày, món ăn, tráng miệng, hoạt động) giữa các trang và kiểm tra "chọn ít nhất 1 mục". */
(function () {
  var KEY = "xmas-plan-v1";
  var st = null;
  try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); st = localStorage; }
  catch (e) { try { st = sessionStorage; } catch (e2) { st = null; } }

  function read() { try { return JSON.parse(st.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function write(o) { try { st.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  window.Plan = {
    get: read,
    set: function (k, v) { var o = read(); o[k] = v; write(o); },
    clear: function () { try { st.removeItem(KEY); } catch (e) {} }
  };

  function burstAt(el, n) {
    if (!window.Fx) return;
    var r = el.getBoundingClientRect();
    window.Fx.sparkle(r.left + r.width / 2, r.top + r.height / 2, n);
  }

  function wirePicks(main, step) {
    var saved = read()[step] || [];
    var inputs = main.querySelectorAll(".pick input");
    var grid = main.querySelector(".pick-grid");
    var hint = document.getElementById("hint");

    Array.prototype.forEach.call(inputs, function (inp) {
      var name = inp.parentNode.querySelector(".name").textContent.trim();
      if (saved.indexOf(name) !== -1) inp.checked = true;
      inp.addEventListener("change", function () {
        var img = inp.parentNode.querySelector("img");
        if (inp.checked) {
          img.classList.remove("pop"); void img.offsetWidth; img.classList.add("pop");
          burstAt(img, 14);
          if (hint) hint.hidden = true;
        }
      });
    });

    var go = main.querySelector("[data-go]");
    if (!go) return;
    go.addEventListener("click", function () {
      var chosen = [];
      Array.prototype.forEach.call(inputs, function (inp) {
        if (inp.checked) chosen.push(inp.parentNode.querySelector(".name").textContent.trim());
      });
      if (!chosen.length) {
        if (hint) hint.hidden = false;
        if (grid && grid.animate) grid.animate(
          [{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" },
           { transform: "translateX(-5px)" }, { transform: "translateX(0)" }], { duration: 360 });
        return;
      }
      window.Plan.set(step, chosen);
      location.href = main.getAttribute("data-next");
    });
  }

  function wireDate(main) {
    var input = document.getElementById("date");
    var form = main.querySelector("form");
    var saved = read().date;
    if (saved && input && (!input.min || saved >= input.min)) input.value = saved;
    if (form) form.addEventListener("submit", function () { window.Plan.set("date", input.value); });
    Array.prototype.forEach.call(main.querySelectorAll(".chip"), function (chip) {
      chip.addEventListener("click", function () { burstAt(chip, 12); });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var main = document.querySelector("[data-step]");
    if (!main) return;
    var step = main.getAttribute("data-step");
    if (step === "date") wireDate(main); else wirePicks(main, step);
  });
})();
