/* Aikhoje Studios — contract signing page.
   Loads a contract by its private token, lets each client (or the studio) review, initial and sign,
   and sends the signature to the studio's Google Apps Script contracts service. */
(function () {
  "use strict";

  var SERVICE = "https://script.google.com/macros/s/AKfycbzA7gng4mJnf4qvrOQDRUC-Mx_EGaYeZEkJ4xB9e68rKjTpNIsuFBIvmG3yWtvLxkUZDg/exec";

  var app = document.getElementById("app");
  var token = new URLSearchParams(location.search).get("t") || "";
  var state = null;      // response from getContract
  var signer = null;     // "c1" | "c2" | "studio"
  var stamped = {};      // slot -> true once initialed
  var pad = null;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function first(n) { return String(n || "").trim().split(/\s+/)[0]; }
  function initialsOf(n) { return String(n || "").replace(/\([^)]*\)/g, " ").trim().split(/\s+/).map(function (p) { var m = p.match(/\p{L}/u); return m ? m[0].toUpperCase() : ""; }).join("").slice(0, 4); }
  function label(who) { return who === "studio" ? "Aikhoje Studios" : who === "c1" ? state.meta.c1 : state.meta.c2; }

  function call(body) {
    var ctl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 45000);
    return fetch(SERVICE, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .finally(function () { clearTimeout(timer); });
  }

  function message(title, text) {
    app.innerHTML = '<div class="msg"><h1>' + esc(title) + "</h1><p>" + text + "</p></div>";
  }

  if (!token) { message("This link is incomplete", "Please open the signing link from your email again, or contact <a href=\"mailto:aikhojestudios@gmail.com\">aikhojestudios@gmail.com</a>."); return; }

  call({ action: "getContract", t: token, ua: navigator.userAgent })
    .then(function (d) {
      if (!d.ok) { message("We couldn't open this contract", esc(d.error)); return; }
      state = d;
      render();
    })
    .catch(function () { message("We couldn't load your contract", "Please check your connection and refresh the page. If it keeps happening, email <a href=\"mailto:aikhojestudios@gmail.com\">aikhojestudios@gmail.com</a>."); });

  /* ───────── Page ───────── */
  function people() {
    var list = ["c1"]; if (state.meta.c2) list.push("c2"); list.push("studio"); return list;
  }

  function render() {
    var m = state.meta;
    var couple = [m.c1, m.c2].filter(Boolean).map(first).join(" & ");
    var chips = people().map(function (w) {
      var s = state.signers[w];
      return '<li class="' + (s ? "done" : "") + '">' + esc(label(w)) + (s ? " signed " + esc(s.date) : " to sign") + "</li>";
    }).join("");
    app.innerHTML =
      '<section class="intro">' +
        '<p class="label">' + (state.role === "studio" ? "Studio countersignature" : "Wedding services agreement") + "</p>" +
        "<h1>" + (state.role === "studio" ? "Countersign for <em>" + esc(couple) + "</em>" : "Welcome, <em>" + esc(couple) + "</em>.") + "</h1>" +
        "<p>" + (state.complete ? "Everyone has signed. You can download your signed copy below."
          : state.role === "studio" ? "Review the signed agreement and add your signature to complete it."
          : "Please read your agreement below. When you're ready, initial the highlighted spots and sign at the bottom.") + "</p>" +
        '<ul class="status">' + chips + "</ul>" +
        startButtons() +
      "</section>" +
      '<article class="sheet c" id="doc">' + state.html + "</article>" +
      '<section class="panel" id="panel"></section>';
    fillSigned();
    guide(null);
    renderPanel();
    document.querySelectorAll("#start [data-who]").forEach(function (b) { b.onclick = function () { startSigning(b.getAttribute("data-who")); }; });
  }

  function openSigners() {
    return ["c1", "c2"].filter(function (w) { return (w === "c1" || state.meta.c2) && !state.signers[w]; });
  }

  /* "Who's signing?" buttons right under the welcome, so signing starts at the top of the agreement. */
  function startButtons() {
    if (state.complete || state.role === "studio") return "";
    var open = openSigners();
    if (!state.meta.c2 || !open.length) return "";
    return '<div class="who" id="start" style="justify-content:center;margin-top:1.4rem">' +
      open.map(function (w) { return '<button class="primary" data-who="' + w + '">I\'m ' + esc(first(label(w))) + ", start signing</button>"; }).join("") + "</div>";
  }

  /* Show signatures, initials and the opt-out choice that are already on file. */
  function fillSigned() {
    var doc = document.getElementById("doc");
    Object.keys(state.signers).forEach(function (w) {
      var s = state.signers[w];
      put(doc, "sig-" + w, '<span class="signed-sig"><img alt="Signature of ' + esc(s.name) + '" src="' + s.signature + '"></span>');
      put(doc, "date-" + w, '<span class="signed-val">' + esc(s.date) + "</span>");
      put(doc, "name-" + w, '<span class="signed-val">' + esc(s.name) + "</span>");
      if (w !== "studio") put(doc, "init-pkg-" + w, '<span class="signed-init">' + esc(s.initials) + "</span>");
    });
    if (state.optout) showOptout(doc, state.optout.choice, state.optout.detail, state.optout.initials);
  }

  function put(root, slot, html) {
    var el = root.querySelector('[data-slot="' + slot + '"]');
    if (el) el.outerHTML = html;
  }

  function showOptout(root, choice, detail, initials) {
    root.querySelectorAll("[data-opt]").forEach(function (row) {
      var on = row.getAttribute("data-opt") === choice;
      row.classList.toggle("chosen", on);
      var box = row.querySelector('[data-slot="optbox"]'); if (box) box.textContent = on ? "☒" : "☐";
      var ini = row.querySelector('[data-slot="optinit"]'); if (ini) ini.innerHTML = on && initials ? '<span class="signed-init">' + esc(initials) + "</span>" : "______";
      var det = row.querySelector('[data-slot="optdetail"]'); if (det && row.getAttribute("data-opt") === "limited") det.innerHTML = on && detail ? '<span class="signed-val">' + esc(detail) + "</span>" : "____________________";
    });
  }

  /* ───────── Signing panel ───────── */
  function clientsDone() { return !!state.signers.c1 && (!state.meta.c2 || !!state.signers.c2); }

  function renderPanel() {
    var panel = document.getElementById("panel");
    if (state.complete) {
      panel.innerHTML = '<div class="done-box"><h2>Signed by everyone</h2><p>' + (state.role === "studio" ? "Completed. The signed PDF has been emailed to the couple and to you, and saved in your Google Drive." : "Your signed copy was emailed to you. You can also download it here.") + "</p>" +
        '<p style="margin-top:1rem"><button class="primary" id="dl">Download signed PDF</button> <button id="pr">Print this page</button></p><p class="err" id="err"></p></div>';
      document.getElementById("dl").onclick = downloadPdf;
      document.getElementById("pr").onclick = function () { window.print(); };
      return;
    }
    if (state.role === "studio") {
      if (!clientsDone()) { panel.innerHTML = "<h2>Waiting for the clients</h2><p>You'll get an email as soon as they've signed. Then you can countersign here.</p>"; return; }
      startSigning("studio"); return;
    }
    var open = openSigners();
    if (!open.length) {
      panel.innerHTML = '<div class="done-box"><h2>Thank you, you\'re signed!</h2><p>Aikhoje Studios will countersign shortly, and the fully signed copy will be emailed to you.</p>' +
        (state.payHtml ? payBox(state.payHtml) : "") + "</div>";
      return;
    }
    if (open.length === 1 && !state.meta.c2) { startSigning(open[0]); return; }
    panel.innerHTML = "<h2>Who's signing now?</h2><p>Each of you signs separately. You can sign one after the other on this device, or each on your own device using the same link.</p>" +
      '<div class="who">' + open.map(function (w) { return '<button class="primary" data-who="' + w + '">I\'m ' + esc(first(label(w))) + "</button>"; }).join("") + "</div>";
    panel.querySelectorAll("[data-who]").forEach(function (b) { b.onclick = function () { startSigning(b.getAttribute("data-who")); }; });
  }

  function payBox(html) {
    var w = state.meta.wdate ? new Date(state.meta.wdate + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric" }) : "";
    return '<h3>Reserve your date</h3><p>Your retainer secures ' + (w ? esc(w) : "your date") + ' on the calendar. Pay securely here:</p><p class="paylinks">' + html + "</p>";
  }

  function startSigning(who) {
    signer = who; stamped = {};
    var name = who === "studio" ? "Aigbokhai Aikhoje" : label(who);
    var needOpt = who !== "studio" && !state.optout;
    var panel = document.getElementById("panel");
    panel.innerHTML =
      "<h2>" + (who === "studio" ? "Countersign" : "Sign as " + esc(first(name))) + "</h2>" +
      "<h3>1 · Agree to sign electronically</h3>" +
      '<div class="disclosure" tabindex="0">' +
        "<p><b>Consent to electronic records and signatures.</b> By checking the box below, you agree to receive this Agreement and related notices electronically and to sign it electronically. Your electronic signature has the same legal effect as a handwritten signature.</p>" +
        "<p>You may ask for a paper copy of this Agreement at any time, free of charge, by emailing aikhojestudios@gmail.com. You may withdraw your consent to sign electronically before you sign by closing this page and contacting the Studio; the Studio will then provide a paper version to sign.</p>" +
        "<p>To view and keep these records you need a current web browser and an email address. A signed PDF copy will be emailed to you when everyone has signed, and you can download it from this page.</p>" +
      "</div>" +
      '<label class="check"><input type="checkbox" id="consent"> <span>I agree to do business electronically and to sign this Agreement electronically.</span></label>' +
      "<h3>2 · Your name and initials</h3>" +
      '<div class="row"><div><label for="nm">Full legal name</label><input type="text" id="nm" autocomplete="name" value="' + esc(name) + '"></div>' +
      '<div><label for="ini">Initials</label><input type="text" id="ini" maxlength="4" value="' + esc(initialsOf(name)) + '"></div></div>' +
      (who === "studio" ? "" :
        "<h3>3 · Initial the highlighted spots</h3><p>Tap each highlighted <b>Initial</b> button in the agreement above.</p>" +
        (needOpt ? '<div class="opts" id="opts"><p style="margin-top:1rem"><b>Portfolio and marketing use (Section ' + sectionOf("optout") + ")</b>, choose one:</p>" +
          '<label class="opt"><input type="radio" name="opt" value="none"> No restrictions: the Studio may share our images and film</label>' +
          '<label class="opt"><input type="radio" name="opt" value="private"> Private: no public use of any images or film</label>' +
          '<label class="opt"><input type="radio" name="opt" value="limited"> Limited: some restrictions (describe below)</label>' +
          '<input type="text" id="optdetail" placeholder="e.g. no images of children, no location tags" hidden></div>'
          : '<p class="note" style="color:var(--lichen)">Portfolio option already chosen: ' + esc(optLabel(state.optout.choice)) + ".</p>") +
        '<label class="check"><input type="checkbox" id="readall"> <span>I have read every page of this Agreement. My initials above apply to each page.</span></label>') +
      "<h3>" + (who === "studio" ? "3" : "4") + " · Signature</h3>" +
      '<div class="sigtabs" role="group" aria-label="Signature style"><button type="button" id="t-draw" aria-pressed="true">Draw</button><button type="button" id="t-type" aria-pressed="false">Type</button></div>' +
      '<div class="pad" id="padwrap"><canvas id="pad" aria-label="Signature pad: draw your signature"></canvas><span class="line"></span><span class="hint" id="padhint">Sign here with your finger or mouse</span></div>' +
      '<p style="margin:.5rem 0 0"><button type="button" id="clear" style="padding:.4rem .8rem;font-size:.72rem">Clear</button></p>' +
      '<ul class="todo" id="todo"></ul>' +
      '<p style="margin-top:1.2rem"><button class="primary" id="submit">' + (who === "studio" ? "Countersign &amp; complete" : "Sign the agreement") + "</button>" +
      (who !== "studio" && (state.meta.c2) ? ' <button type="button" id="back">Back</button>' : "") + "</p>" +
      '<p class="err" id="err" role="alert"></p>';

    setupPad();
    if (who !== "studio") placeInitialButtons();
    var nm = document.getElementById("nm"), ini = document.getElementById("ini");
    nm.oninput = function () { ini.value = initialsOf(nm.value); refreshStamps(); if (pad.mode === "type") pad.typeName(nm.value); check(); };
    ini.oninput = function () { refreshStamps(); check(); };
    document.getElementById("consent").onchange = check;
    var ra = document.getElementById("readall"); if (ra) ra.onchange = check;
    if (needOpt) {
      document.querySelectorAll('input[name="opt"]').forEach(function (r) {
        r.onchange = function () {
          document.getElementById("optdetail").hidden = r.value !== "limited";
          showOptout(document.getElementById("doc"), r.value, "", ini.value); check();
        };
      });
      document.getElementById("optdetail").oninput = function () {
        showOptout(document.getElementById("doc"), "limited", this.value, ini.value); check();
      };
    }
    var back = document.getElementById("back"); if (back) back.onclick = function () { cancelStamps(); guide(null); renderPanel(); var st = document.getElementById("start"); if (st) st.hidden = false; };
    document.getElementById("submit").onclick = submit;
    var start = document.getElementById("start"); if (start) start.hidden = true;
    if (needOpt) {
      document.querySelectorAll("#doc [data-opt]").forEach(function (row) {
        row.classList.add("pick"); row.setAttribute("role", "button"); row.setAttribute("tabindex", "0");
        var choose = function () {
          var r = document.querySelector('input[name="opt"][value="' + row.getAttribute("data-opt") + '"]');
          if (r) { r.checked = true; r.onchange(); }
          if (row.getAttribute("data-opt") === "limited") document.getElementById("optdetail").focus({ preventScroll: true });
        };
        row.onclick = choose;
        row.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } };
      });
    }
    check();
    goNext();
  }

  function sectionOf(slot) {
    var el = document.querySelector('[data-slot="' + slot + '"]');
    var clause = el && el.closest(".clause");
    var b = clause && clause.querySelector("b");
    return b ? b.textContent.replace(/\.\d+$/, "") : "";
  }

  function optLabel(c) { return c === "none" ? "No restrictions" : c === "private" ? "Private" : "Limited"; }

  /* Initial buttons inside the document for this signer. */
  function placeInitialButtons() {
    var slot = document.querySelector('[data-slot="init-pkg-' + signer + '"]');
    if (slot) {
      slot.innerHTML = '<button type="button" class="tap need" data-stamp="init-pkg-' + signer + '">Initial</button>';
      slot.querySelector("button").onclick = function () { stamp("init-pkg-" + signer); };
    }
  }

  function stamp(slotName) {
    var ini = document.getElementById("ini").value.trim();
    if (!ini) { document.getElementById("ini").focus(); return; }
    stamped[slotName] = true;
    var slot = document.querySelector('[data-slot="' + slotName + '"]');
    if (slot) slot.innerHTML = '<span class="signed-init">' + esc(ini) + "</span>";
    check();
  }


  function refreshStamps() {
    var ini = document.getElementById("ini").value.trim();
    Object.keys(stamped).forEach(function (s) {
      var slot = document.querySelector('[data-slot="' + s + '"] .signed-init'); if (slot) slot.textContent = ini;
    });
    var chosen = document.querySelector('input[name="opt"]:checked');
    if (chosen) showOptout(document.getElementById("doc"), chosen.value, (document.getElementById("optdetail") || {}).value || "", ini);
  }

  function cancelStamps() {
    var slot = document.querySelector('[data-slot="init-pkg-' + signer + '"]'); if (slot) slot.innerHTML = "______";
    if (!state.optout) showOptout(document.getElementById("doc"), "", "", "");
    document.querySelectorAll("#doc [data-opt].pick").forEach(function (row) { row.classList.remove("pick"); row.onclick = null; row.onkeydown = null; row.removeAttribute("role"); row.removeAttribute("tabindex"); });
  }

  /* ───────── Signature pad ───────── */
  function setupPad() {
    var cv = document.getElementById("pad"), wrap = document.getElementById("padwrap"), hint = document.getElementById("padhint");
    var ctx = cv.getContext("2d"), drawing = false, last = null, inked = false, ratio = Math.max(window.devicePixelRatio || 1, 1);
    function size() {
      var w = wrap.clientWidth, h = 160;
      cv.width = w * ratio; cv.height = h * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#151615";
    }
    size();
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    cv.addEventListener("pointerdown", function (e) { if (pad.mode !== "draw") return; drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); hint.hidden = true; });
    cv.addEventListener("pointermove", function (e) {
      if (!drawing) return; var p = pos(e);
      ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; inked = true; check();
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { cv.addEventListener(ev, function () { drawing = false; }); });
    pad = {
      mode: "draw",
      has: function () { return inked; },
      clear: function () { ctx.clearRect(0, 0, cv.width, cv.height); inked = false; hint.hidden = pad.mode !== "draw"; check(); },
      typeName: function (name) {
        ctx.clearRect(0, 0, cv.width, cv.height);
        var w = wrap.clientWidth, fs = 46;
        ctx.fillStyle = "#151615"; ctx.textBaseline = "alphabetic";
        do { ctx.font = "italic 400 " + fs + "px Newsreader, Georgia, serif"; fs -= 2; } while (ctx.measureText(name).width > w - 40 && fs > 18);
        ctx.fillText(name, 20, 160 - 46);
        inked = !!name.trim(); hint.hidden = true; check();
      },
      png: function () {
        // Trim to the inked area so the signature sits nicely on the signature line.
        var data = ctx.getImageData(0, 0, cv.width, cv.height), d = data.data, minX = cv.width, minY = cv.height, maxX = 0, maxY = 0;
        for (var y = 0; y < cv.height; y += 2) for (var x = 0; x < cv.width; x += 2) {
          if (d[(y * cv.width + x) * 4 + 3] > 20) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
        }
        if (maxX <= minX) return "";
        var pad2 = 8 * ratio; minX = Math.max(0, minX - pad2); minY = Math.max(0, minY - pad2);
        maxX = Math.min(cv.width, maxX + pad2); maxY = Math.min(cv.height, maxY + pad2);
        var out = document.createElement("canvas"), scale = Math.min(1, 120 / (maxY - minY));
        out.width = Math.round((maxX - minX) * scale); out.height = Math.round((maxY - minY) * scale);
        out.getContext("2d").drawImage(cv, minX, minY, maxX - minX, maxY - minY, 0, 0, out.width, out.height);
        return out.toDataURL("image/png");
      }
    };
    document.getElementById("clear").onclick = function () { pad.clear(); if (pad.mode === "type") pad.typeName(document.getElementById("nm").value); };
    var tDraw = document.getElementById("t-draw"), tType = document.getElementById("t-type");
    tDraw.onclick = function () { pad.mode = "draw"; tDraw.setAttribute("aria-pressed", "true"); tType.setAttribute("aria-pressed", "false"); pad.clear(); };
    tType.onclick = function () {
      pad.mode = "type"; tType.setAttribute("aria-pressed", "true"); tDraw.setAttribute("aria-pressed", "false");
      (document.fonts ? document.fonts.load("italic 400 40px Newsreader") : Promise.resolve()).then(function () { pad.typeName(document.getElementById("nm").value); });
    };
    window.addEventListener("resize", function () { if (!inked) size(); });
  }

  /* ───────── Checklist & submit ───────── */
  /* Steps in the order they appear on the page: [done, label, element to jump to]. */
  function needs() {
    var list = [];
    var nm = document.getElementById("nm").value.trim(), ini = document.getElementById("ini").value.trim();
    if (signer !== "studio") {
      list.push([!!stamped["init-pkg-" + signer], "Initial your package and price (Section B)",
        document.querySelector('[data-stamp="init-pkg-' + signer + '"]') || document.querySelector('[data-slot="init-pkg-' + signer + '"]')]);
      if (!state.optout) {
        var chosen = document.querySelector('input[name="opt"]:checked');
        var limitedOk = !chosen || chosen.value !== "limited" || document.getElementById("optdetail").value.trim().length > 2;
        list.push([!!chosen && limitedOk, chosen && !limitedOk ? "Describe your portfolio limits" : "Choose a portfolio option (Section " + sectionOf("optout") + ")",
          chosen && !limitedOk ? document.getElementById("optdetail") : document.querySelector('#doc [data-slot="optout"]')]);
      }
    }
    list.push([document.getElementById("consent").checked, "Agree to sign electronically", document.getElementById("consent")]);
    list.push([nm.length > 1 && !!ini, "Add your name and initials", document.getElementById("nm")]);
    if (signer !== "studio") list.push([document.getElementById("readall").checked, "Confirm you've read every page", document.getElementById("readall")]);
    list.push([pad && pad.has(), "Add your signature", document.getElementById("padwrap")]);
    return list;
  }

  /* Bottom guide bar: always shows the next step, with a button that jumps to it. */
  function guide(step) {
    var g = document.getElementById("guide");
    if (!g) {
      g = document.createElement("div"); g.id = "guide"; g.className = "guide noprint"; g.setAttribute("role", "status");
      g.innerHTML = '<span id="guide-text"></span><button type="button" class="primary" id="guide-go">Go</button>';
      document.body.appendChild(g);
      document.getElementById("guide-go").onclick = goNext;
    }
    if (!step) { g.hidden = true; return; }
    g.hidden = false;
    document.getElementById("guide-text").innerHTML = step.done ? "All set. <b>Sign the agreement</b>" : "Next: <b>" + esc(step.text) + "</b>";
    document.getElementById("guide-go").textContent = step.done ? "Go to Sign" : "Go";
  }

  function nextStep() {
    var n = needs().filter(function (x) { return !x[0]; })[0];
    return n ? { text: n[1], el: n[2] } : { done: true, el: document.getElementById("submit") };
  }

  function goNext() {
    var st = nextStep(); if (!st.el) return;
    st.el.scrollIntoView({ behavior: "smooth", block: "center" });
    st.el.classList.add("flash"); setTimeout(function () { st.el.classList.remove("flash"); }, 1600);
    if (/^(INPUT|TEXTAREA)$/.test(st.el.tagName) && st.el.type === "text") setTimeout(function () { st.el.focus({ preventScroll: true }); }, 450);
  }

  function check() {
    var list = needs(), todo = document.getElementById("todo"), btn = document.getElementById("submit");
    if (!todo || !btn) return;
    todo.innerHTML = list.map(function (n) { return '<li class="' + (n[0] ? "ok" : "") + '">' + (n[0] ? "✓ " : "") + esc(n[1]) + "</li>"; }).join("");
    btn.disabled = !list.every(function (n) { return n[0]; });
    document.querySelectorAll(".tap.need").forEach(function (t) { if (stamped[t.getAttribute("data-stamp")]) t.classList.remove("need"); });
    guide(nextStep());
  }

  function submit() {
    var err = document.getElementById("err"), btn = document.getElementById("submit");
    if (!needs().every(function (n) { return n[0]; })) return;
    btn.disabled = true; btn.textContent = "Signing…"; err.textContent = "";
    var chosen = document.querySelector('input[name="opt"]:checked');
    var body = {
      action: "sign", t: token, who: signer, hash: state.hash, consent: true,
      name: document.getElementById("nm").value.trim(), initials: document.getElementById("ini").value.trim(),
      signature: pad.png(), method: pad.mode === "type" ? "type" : "draw",
      optout: chosen ? { choice: chosen.value, detail: (document.getElementById("optdetail") || {}).value || "" } : null,
      ua: navigator.userAgent, tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || "")
    };
    call(body).then(function (d) {
      if (!d.ok) { err.textContent = d.error || "Something went wrong. Please try again."; btn.disabled = false; btn.textContent = "Try again"; return; }
      state.signers = d.signers; state.optout = d.optout; state.complete = d.complete; state.status = d.status;
      if (d.payHtml) state.payHtml = d.payHtml;
      render();
      document.getElementById("panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }).catch(function () {
      err.textContent = "We couldn't reach the signing service. Check your connection and try again.";
      btn.disabled = false; btn.textContent = "Try again";
    });
  }

  function downloadPdf() {
    var err = document.getElementById("err");
    call({ action: "downloadPdf", t: token }).then(function (d) {
      if (!d.ok) { err.textContent = d.error; return; }
      var bin = atob(d.base64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" })); a.download = d.name;
      document.body.appendChild(a); a.click(); a.remove();
    }).catch(function () { err.textContent = "Download failed. Your signed copy is also in your email."; });
  }
})();
