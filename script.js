/* Alfred Chettiar — portfolio interactions (vanilla JS, no dependencies).
   The page works fully without this file; it only adds copy-to-clipboard,
   the figure viewer and the one-time Figure 1 animation. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Masthead rule once the page scrolls ---------- */
  var masthead = document.querySelector(".masthead");
  function onScroll() {
    if (masthead) masthead.classList.toggle("is-scrolled", window.scrollY > 4);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Copy email ---------- */
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-visible"); }, 2200);
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  Array.prototype.forEach.call(document.querySelectorAll(".copy-btn"), function (btn) {
    var label = btn.textContent;
    var resetTimer;
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      copyText(text).then(function (ok) {
        if (!ok) return showToast("Copy failed. Email: " + text);
        btn.textContent = "Copied";
        btn.classList.add("is-copied");
        showToast("Email address copied");
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove("is-copied");
        }, 2000);
      });
    });
  });

  /* ---------- Figure viewer for the project 2 plates ---------- */
  // Each figure is a plain link to the full-size image; with a <dialog>-capable
  // browser the link opens the viewer instead, with prev/next and arrow keys.
  var box = document.getElementById("lightbox");
  var figs = Array.prototype.slice.call(document.querySelectorAll('figure[data-gallery="psd"]'));
  if (box && typeof box.showModal === "function" && figs.length) {
    var boxImg = document.getElementById("lightbox-img");
    var boxCap = document.getElementById("lightbox-caption");
    var boxCount = document.getElementById("lightbox-count");
    var boxOpen = document.getElementById("lightbox-open");
    var boxStage = document.getElementById("lightbox-stage");
    var current = 0;
    var opener = null;

    var show = function (i) {
      current = (i + figs.length) % figs.length;
      var fig = figs[current];
      var img = fig.querySelector("img");
      var cap = fig.querySelector("figcaption");
      boxImg.src = img.currentSrc || img.src;
      boxImg.alt = img.alt;
      boxCap.innerHTML = cap ? cap.innerHTML : "";
      boxCount.textContent = "Project 2 figures · " + (current + 1) + " of " + figs.length;
      boxOpen.href = img.getAttribute("src");
      boxStage.scrollLeft = 0;
      boxStage.scrollTop = 0;
    };

    figs.forEach(function (fig, i) {
      var link = fig.querySelector(".fig-link");
      if (!link) return;
      link.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let "open in new tab" work
        e.preventDefault();
        opener = link;
        show(i);
        box.showModal();
      });
    });

    box.addEventListener("click", function (e) {
      var t = e.target;
      if (t === box) return box.close(); // click on the backdrop
      if (t.closest("[data-close]")) return box.close();
      var step = t.closest("[data-step]");
      if (step) show(current + Number(step.getAttribute("data-step")));
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
    });
    box.addEventListener("close", function () {
      if (opener) opener.focus();
    });
  }

  /* ---------- Figure 1: reproduced values travel from the published ones ---------- */
  // Without JS, or with reduced motion, the figure simply shows its final state.
  var fig = document.getElementById("fig-r2");
  if (fig && "IntersectionObserver" in window && !reduceMotion.matches) {
    fig.classList.add("is-armed");
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      fig.classList.add("is-playing");
      io.disconnect();
    }, { threshold: 0.45 });
    io.observe(fig);
  }
})();
