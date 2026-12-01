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

  /* ---------- Project cards: open one full write-up panel at a time ---------- */
  // Without JS every panel is shown under its card (the .js class hides them).
  var cardLinks = Array.prototype.slice.call(document.querySelectorAll(".card-btn"));
  var panels = {};
  cardLinks.forEach(function (link) {
    var id = link.getAttribute("aria-controls");
    var panel = document.getElementById(id);
    if (panel) panels[id] = { panel: panel, link: link, card: link.closest(".card") };
  });
  var scrollBehavior = function () { return reduceMotion.matches ? "auto" : "smooth"; };
  var clearHash = function () {
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  };

  function closePanel(id, restore) {
    var p = panels[id];
    if (!p || !p.panel.classList.contains("is-open")) return;
    p.panel.classList.remove("is-open", "is-entering");
    p.card.classList.remove("is-open");
    p.link.setAttribute("aria-expanded", "false");
    if (restore) {
      clearHash();
      var r = p.card.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight) p.card.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
      p.link.focus({ preventScroll: true });
    }
  }

  function openPanel(id, target) {
    var p = panels[id];
    if (!p) return;
    Object.keys(panels).forEach(function (other) { if (other !== id) closePanel(other, false); });
    p.panel.classList.add("is-open", "is-entering");
    p.card.classList.add("is-open");
    p.link.setAttribute("aria-expanded", "true");
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    var dest = target || p.panel;
    // wait a frame so the closed panel above (if any) has collapsed before measuring
    requestAnimationFrame(function () {
      dest.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      p.panel.focus({ preventScroll: true });
    });
  }

  cardLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var id = link.getAttribute("aria-controls");
      if (panels[id].panel.classList.contains("is-open")) closePanel(id, true);
      else openPanel(id);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-collapse]"), function (btn) {
    btn.addEventListener("click", function () { closePanel(btn.getAttribute("data-collapse"), true); });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".panel"), function (panel) {
    panel.addEventListener("animationend", function () { panel.classList.remove("is-entering"); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var lb = document.getElementById("lightbox");
    if (lb && lb.open) return; // the figure viewer handles its own Escape
    Object.keys(panels).forEach(function (id) {
      if (panels[id].panel.contains(document.activeElement)) closePanel(id, true);
    });
  });

  // Deep links: #psd-frame opens that project; #fig-… opens the project holding it
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    if (panels[id]) return openPanel(id);
    var el = document.getElementById(id);
    var host = el && el.closest(".panel");
    if (host && panels[host.id]) openPanel(host.id, el);
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  /* ---------- Figure viewer for the project figure plates ---------- */
  // Each figure is a plain link to the full-size image; with a <dialog>-capable
  // browser the link opens the viewer instead, with prev/next and arrow keys.
  var box = document.getElementById("lightbox");
  var allFigs = Array.prototype.slice.call(document.querySelectorAll("figure[data-gallery]"));
  var figs = allFigs; // the gallery currently shown (one per project)
  var galleryLabel = "Figures";
  if (box && typeof box.showModal === "function" && allFigs.length) {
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
      boxCount.textContent = galleryLabel + " · " + (current + 1) + " of " + figs.length;
      boxOpen.href = img.getAttribute("src");
      boxStage.scrollLeft = 0;
      boxStage.scrollTop = 0;
    };

    allFigs.forEach(function (fig) {
      var link = fig.querySelector(".fig-link");
      if (!link) return;
      link.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let "open in new tab" work
        e.preventDefault();
        opener = link;
        var name = fig.getAttribute("data-gallery");
        figs = allFigs.filter(function (f) { return f.getAttribute("data-gallery") === name; });
        var no = fig.closest(".panel") && fig.closest(".panel").querySelector(".panel-no");
        galleryLabel = no ? no.textContent.split("·")[0].trim() + " figures" : "Figures";
        show(figs.indexOf(fig));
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
