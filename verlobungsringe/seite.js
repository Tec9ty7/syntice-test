/* Brillaure – Verlobungsring-Konfigurator. Sortiment aus konfigurator/daten.js, 3D aus konfigurator/drei.js, Preise aus preise.js (erzeugt). */
(function () {
  "use strict";
  var D = window.SWICE_KONFIG, F = window.SWICE_FORMEN, R = window.SWICE_RINGPREISE;
  function finde(l, id) { return l.filter(function (x) { return String(x.id) === String(id); })[0]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function zahl(n) { return String(n).replace(".", ","); }
  function el(id) { return document.getElementById(id); }

  var TOENE = [{ id: "weissgold", name: "Weissgold" }, { id: "gelbgold", name: "Gelbgold" }, { id: "rosegold", name: "Roségold" }, { id: "platin", name: "Platin" }, { id: "silber925", name: "925er Silber" }];
  TOENE.forEach(function (t) { t.punkt = (finde(D.metalle, t.id) || finde(D.metalle, t.id + "18")).farbe; });
  var STEINE = D.steine.filter(function (s) { return s.id !== "moissanit"; });   // Entscheid 19.12.2026: hier kein Moissanit
  var KARAT = D.karat.map(function (k) { return { id: k, name: zahl(k) + " ct" }; });
  // Alle Wahlmöglichkeiten; «wenn» blendet eine Gruppe aus, «karten» zeigt Name und Text
  var SCHRITTE = [
    ["Fassung", [{ k: "fassung", karten: 1, werte: ["krappen4", "krappen6", "zarge", "halo", "trilogie"].map(function (id) { return { id: id, name: D.fassungen[id].name, text: id === "halo" ? "Kranz aus kleinen laborgezüchteten Diamanten." : id === "trilogie" ? "Drei Steine, jeder einzeln wählbar." : D.fassungen[id].text }; }) }]],
    ["Stein", [
      { k: "teil", titel: "Welchen Stein möchtest du wählen?", wenn: trilogie, werte: [{ id: "mitte", name: "Mitte" }, { id: "links", name: "Links" }, { id: "rechts", name: "Rechts" }, { id: "seiten", name: "Links und rechts gleich" }] },
      { k: "stein", jeStein: 1, karten: 1, werte: STEINE.map(function (s) { return { id: s.id, name: s.anzeige, text: s.text }; }) },
      { k: "farbe", jeStein: 1, titel: "Steinfarbe", wenn: function () { return finde(D.steine, stein().stein).farben.length > 1; }, werte: function () { return finde(D.steine, stein().stein).farben.map(function (f) { return { id: f.id, name: f.name, punkt: f.hex }; }); } }]],
    ["Schliff und Grösse", [
      { k: "form", jeStein: 1, titel: "Schliff", werte: D.formen.map(function (f) { return { id: f.id, name: f.name, form: f.id }; }) },
      { k: "karat", jeStein: 1, titel: "Grösse", werte: function () { return stein() === S ? KARAT : seitenKarat(); } }]],
    ["Metall", [
      { k: "ton", titel: "Metall", werte: TOENE },
      { k: "gehalt", titel: "Goldgehalt", wenn: function () { return /gold$/.test(S.ton); }, werte: [{ id: 9, name: "9K (375)" }, { id: 14, name: "14K (585)" }, { id: 18, name: "18K (750)" }] }]],
    ["Ringschiene", [
      { k: "profil", titel: "Form", karten: 1, werte: [{ id: "rund", name: "Klassisch", text: "Aussen und innen gerundet." }, { id: "flach", name: "Flach", text: "Gerade Flächen, klare Kanten." }, { id: "schlank", name: "Verjüngt", text: "Wird zum Stein hin schmaler." }, { id: "kathedrale", name: "Kathedrale", text: "Steigt zum Stein hin an." }] },
      { k: "breite", titel: "Breite", werte: [1.8, 2.2, 2.8].map(function (b) { return { id: b, name: zahl(b) + " mm" }; }) },
      { k: "pave", titel: "Steine auf der Schiene", werte: [{ id: 0, name: "Ohne" }, { id: 1, name: "Pavé, kleine laborgezüchtete Diamanten" }] },
      { k: "dazu", titel: "Vorsteckring dazu", karten: 1, werte: [{ id: "ohne", name: "Ohne", text: "Nur der Verlobungsring." }, { id: "schlicht", name: "Schlicht", text: "Glattes Band, 2 mm breit." }, { id: "pave", name: "Mit Pavé", text: "2 mm breit, mit kleinen laborgezüchteten Diamanten." }] }]]
  ];
  var GRUPPEN = SCHRITTE.reduce(function (l, s) { return l.concat(s[1]); }, []);
  // ring = Grösse für die 3D-Ansicht; groesse "" = noch nicht bekannt
  var S = { art: "ring", fassung: "krappen4", teil: "mitte", seiten: null, stein: "diamant", farbe: "farblos", form: "rund", karat: 1, ton: "weissgold", gehalt: 14, profil: "rund", breite: 2.2, pave: 0, dazu: "ohne", groesse: "", gravur: "", ring: 54, stein2: "", farbe2: "", metall: "" };
  function werte(g) { return typeof g.werte === "function" ? g.werte() : g.werte; }
  function trilogie() { return S.fassung === "trilogie"; }
  // Der Stein, den die Schritte 2 und 3 gerade betreffen: der Hauptstein (S selbst) oder ein Seitenstein
  function stein() { return !trilogie() || S.teil === "mitte" ? S : S.seiten[S.teil === "rechts" ? 1 : 0]; }
  function seitenKarat() { return R.seite.achsen.karat.filter(function (k) { return k <= S.karat; }).map(function (k) { return { id: k, name: zahl(k) + " ct" }; }); }
  function ordne() {   // abhängige Werte nachziehen
    if (trilogie() && !S.seiten) S.seiten = [0, 1].map(function () { return { stein: S.stein, farbe: S.farbe, form: S.form, karat: 0.25 }; });
    if (!trilogie()) S.teil = "mitte";
    [S].concat(S.seiten || []).forEach(function (e) { var f = finde(D.steine, e.stein).farben; if (!finde(f, e.farbe)) e.farbe = f[0].id; });
    (S.seiten || []).forEach(function (e) { e.karat = Math.min(e.karat, S.karat); });   // Seitenstein nie grösser als der Hauptstein
    S.metall = /gold$/.test(S.ton) ? S.ton + S.gehalt : S.ton; S.ring = S.groesse || 54;
  }
  function setze(g, id) { var w = finde(werte(g), id); if (!w) return;
    if (g.k === "teil" && w.id === "seiten") S.seiten[1] = Object.assign({}, S.seiten[0]);
    var ziel = g.jeStein ? stein() : S; ziel[g.k] = w.id;
    if (g.jeStein && ziel !== S && S.teil === "seiten") S.seiten[1][g.k] = w.id;
  }

  function preis() {
    function nach(T, e) {
      var w = { dazu: S.dazu, fassung: S.fassung, pave: S.pave, breite: S.breite, metall: /gold$/.test(S.ton) ? "gelbgold" + S.gehalt : S.metall, form: e.form === "rund" ? "rund" : "andere", karat: e.karat,
        stein: e.stein + "|" + (finde(D.steine, e.stein).farben.length > 1 ? (e.farbe === "farblos" ? "farblos" : "farbig") : "") };
      return T.p[Object.keys(T.achsen).reduce(function (i, a) { var j = T.achsen[a].indexOf(w[a]); if (j < 0) throw new Error("Kein Preis: " + a + " " + w[a]); return i * T.achsen[a].length + j; }, 0)];
    }
    return R.rund((trilogie() ? S.seiten : []).reduce(function (n, e) { return n + nach(R.seite, e); }, nach(R, S) + (S.dazu === "ohne" ? 0 : nach(R.band, S))));
  }
  function preisBei(ct) {   // Preis, wenn der gewählte Stein so gross wäre
    var alt = S; S = JSON.parse(JSON.stringify(S));
    try { stein().karat = ct; ordne(); return preis(); } finally { S = alt; }
  }
  function groesseText(u) { return u + " mm (Ø " + zahl((u / Math.PI).toFixed(1)) + " mm)"; }
  function chf(n) { return "CHF " + String(n).replace(/\B(?=(\d{3})+$)/g, "’"); }
  function zeilen() {
    function text(e) {
      var st = finde(D.steine, e.stein);
      return st.anzeige + (st.farben.length > 1 ? ", " + finde(st.farben, e.farbe).name : "") + ", " + finde(D.formen, e.form).name + ", " + zahl(e.karat) + " ct" + (e.form === "rund" && e.stein === "diamant" ? " (ca. " + zahl(F.mmAusKarat(e.karat).toFixed(1)) + " mm)" : "");
    }
    return [["Fassung", D.fassungen[S.fassung].name]].concat(trilogie() ? [["Stein Mitte", text(S)], ["Stein links", text(S.seiten[0])], ["Stein rechts", text(S.seiten[1])]] : [["Stein", text(S)]], [
      ["Metall", finde(D.metalle, S.metall).name],
      ["Ringschiene", finde(SCHRITTE[4][1][0].werte, S.profil).name + ", " + zahl(S.breite) + " mm" + (S.pave ? ", mit Pavé" : "")]].concat(S.dazu === "ohne" ? [] : [["Vorsteckring", S.dazu === "pave" ? "2 mm, mit Pavé" : "2 mm, schlicht"]], [

      ["Ringgrösse", S.groesse ? groesseText(S.groesse) : "noch offen"]])).concat(S.gravur ? [["Gravur", "«" + S.gravur + "»"]] : []);
  }

  /* ---------- Formular ---------- */
  function feld(g) {
    return (g.titel ? "<h3 id='t-" + g.k + "'>" + esc(g.titel) + "</h3>" : "") + "<div class='wahl" + (g.karten ? " karten" : "") + (g.k === "teil" ? " welcher" : "") + "' role='radiogroup' " + (g.titel ? "aria-labelledby='t-" + g.k + "'" : "aria-label='" + esc(g.k === "stein" ? "Stein" : "Fassung") + "'") + ">" +
      werte(g).map(function (w) {
        return "<label><input type='radio' name='" + g.k + "' value='" + esc(w.id) + "'" + (String((g.jeStein ? stein() : S)[g.k]) === String(w.id) ? " checked" : "") + "><span class='feld'>" +
          (w.punkt ? "<i class='punkt' style='background:" + w.punkt + "'></i>" : "") +
          (w.form ? "<svg viewBox='-1.15 -1.15 2.3 2.3' aria-hidden='true'><polygon points='" + F.FORM[w.form].map(function (p) { return p[0].toFixed(2) + "," + p[1].toFixed(2); }).join(" ") + "' fill='none' stroke='currentColor' stroke-width='.1'/></svg>" : "") +
          (g.karten ? "<span><b>" + esc(w.name) + "</b><small>" + esc(w.text) + "</small></span>" : g.k === "karat" ? "<span>" + esc(w.name) + "<small data-ct='" + w.id + "'></small></span>" : esc(w.name)) + "</span></label>";
      }).join("") + "</div>";
  }
  function preiseJeKarat() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-ct]"), function (e) {
      var ct = +e.getAttribute("data-ct"), s = stein();
      e.textContent = (s.form === "rund" && s.stein === "diamant" ? "ca. " + zahl(F.mmAusKarat(ct).toFixed(1)) + " mm, " : "") + chf(preisBei(ct));
    });
  }
  function baueForm() {
    el("wahl").innerHTML = SCHRITTE.map(function (s, i) {
      return "<fieldset><legend>" + (i + 1) + ". " + s[0] + "</legend>" + s[1].map(function (g) { return "<div data-gruppe='" + g.k + "'>" + feld(g) + "</div>"; }).join("") + "</fieldset>";
    }).join("") + "<fieldset><legend>6. Grösse und Gravur</legend><div><label class='zeile'>Ringgrösse (Innenumfang)<select name='groesse'><option value=''>Weiss ich noch nicht</option>" +
      D.ringgroessen.map(function (r) { return "<option value='" + r + "'" + (S.groesse === r ? " selected" : "") + ">" + groesseText(r) + "</option>"; }).join("") +
      "</select></label><label class='zeile'>Gravur innen, höchstens " + D.gravurMax + " Zeichen (freiwillig)<input type='text' name='gravur' maxlength='" + D.gravurMax + "' value='" + esc(S.gravur) + "'></label></div></fieldset>";
  }
  function gruppe(k) { return document.querySelector("[data-gruppe=" + k + "]"); }
  function zeige() {
    ordne();
    GRUPPEN.forEach(function (g) { if (g.wenn) gruppe(g.k).hidden = !g.wenn(); });
    var wo = { mitte: "Stein in der Mitte", links: "linker Stein", rechts: "rechter Stein", seiten: "beide Seitensteine" }[S.teil];
    [1, 2].forEach(function (i) { document.querySelectorAll("#wahl legend")[i].textContent = (i + 1) + ". " + SCHRITTE[i][0] + (trilogie() ? ": " + wo : ""); });
    el("liste").innerHTML = zeilen().map(function (z) { return "<dt>" + esc(z[0]) + "</dt><dd>" + esc(z[1]) + "</dd>"; }).join("");
    var p = chf(preis()); Array.prototype.forEach.call(document.querySelectorAll("[data-preis]"), function (e) { e.textContent = p; });
    preiseJeKarat();
    el("text").value = "Guten Tag\n\nIch interessiere mich für diesen Verlobungsring und bitte um eine unverbindliche Offerte:\n\n" + zeilen().map(function (z) { return z[0] + ": " + z[1]; }).join("\n") + "\nRichtpreis: " + p + "\n\n" + adresse() + "\n";
    el("meldung").textContent = "";
  }
  /* ---------- Link: Auswahl steht hinter #, die Gravur nicht ---------- */
  var IM_LINK = GRUPPEN.map(function (g) { return g.k; }).filter(function (k) { return k !== "teil"; }).concat("groesse"), JE_STEIN = ["stein", "farbe", "form", "karat"];
  function adresse() { return location.href.split("#")[0] + "#" + IM_LINK.map(function (k) { return k + "=" + encodeURIComponent(S[k]); }).join("&") + (trilogie() ? S.seiten.map(function (e, i) { return "&" + ["links", "rechts"][i] + "=" + JE_STEIN.map(function (k) { return e[k]; }).join("_"); }).join("") : ""); }
  function liesLink() {
    var q = new URLSearchParams(location.hash.slice(1));
    S.teil = "mitte";
    GRUPPEN.forEach(function (g) { if (g.k !== "teil" && q.has(g.k)) setze(g, q.get(g.k)); });   // Stein kommt vor Farbe; unbekannte Werte werden übergangen
    ordne();
    if (trilogie()) ["links", "rechts"].forEach(function (t) {
      S.teil = t; (q.get(t) || "").split("_").forEach(function (v, i) { if (JE_STEIN[i]) setze(GRUPPEN.filter(function (g) { return g.k === JE_STEIN[i]; })[0], v); });
    });
    S.teil = "mitte";
    if (q.has("groesse")) S.groesse = D.ringgroessen.indexOf(+q.get("groesse")) >= 0 ? +q.get("groesse") : "";
  }
  function kopiere(t, ok) {
    var m = el("meldung");
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { m.textContent = ok; }, function () { m.textContent = "Kopieren hat nicht geklappt. Link: " + adresse(); });
  }

  /* ---------- Ring an der Hand: Bild und Masse zum Anpassen, Bedeutung in drei.js bei «hand» ---------- */
  var HAENDE = ["hell", "mittel", "dunkel"].map(function (n) { return { bild: "../verlobungsringe/hand-" + n + ".webp", w: 1400, h: 1400, x: 0.392, y: 0.511, breite: 0.088, roll: -0.1, neigung: 0.12, dreh: 0, zoom: 0.65 }; });
  var anHand = false, haut = el("haut").children, ton = 0;
  import("../konfigurator/drei.js").then(function () { el("hand").hidden = !window.SWICE_3D; }, function () { });
  function zeigHand(an, n) {
    window.SWICE_3D.hand(an ? HAENDE[n] : null).then(function () {
      anHand = an; ton = n; el("hand").textContent = an ? "Ring allein" : "An der Hand"; el("handnote").hidden = el("haut").hidden = !an;
      Array.prototype.forEach.call(haut, function (b, i) { b.setAttribute("aria-pressed", i === n); });
    }, function () { el("meldung").textContent = "Das Handbild konnte nicht geladen werden."; });
  }
  el("hand").addEventListener("click", function () { zeigHand(!anHand, ton); });
  Array.prototype.forEach.call(haut, function (b, i) { b.addEventListener("click", function () { zeigHand(true, i); }); });

  liesLink(); ordne();
  // Schnittstelle für drei.js; «fein» wählt die feineren Krappen
  window.SWICE = { S: S, D: D, FORM: F.FORM, krappen: F.krappen, verteile: F.verteile, mmAusKarat: F.mmAusKarat, PR: { fein: true },
    hex: function (st, f) { var l = finde(D.steine, st).farben; return (finde(l, f) || l[0]).hex; } };
  baueForm(); zeige();
  el("wahl").addEventListener("input", function (e) {
    var n = e.target.name, g = GRUPPEN.filter(function (x) { return x.k === n; })[0];
    if (g) setze(g, e.target.value); else if (n === "groesse") S.groesse = +e.target.value || ""; else S.gravur = e.target.value.slice(0, D.gravurMax);
    zeige();
    // abhängige Gruppen neu zeichnen, die gerade benutzte nicht (sonst geht der Fokus verloren)
    GRUPPEN.forEach(function (x) { if (x.k !== n && (n === "teil" || n === "fassung" ? x.jeStein || x.k === "teil" : n === "stein" && x.k === "farbe")) gruppe(x.k).innerHTML = feld(x); });
    preiseJeKarat();
    if (n === "gravur") return;
    if (n === "teil") { if (window.SWICE_3D) window.SWICE_3D.blick(0.25, 1.2); if (S.teil !== "seiten") return; }   // Ring von vorn, damit links und rechts stimmen
    history.replaceState(null, "", adresse());
    document.dispatchEvent(new CustomEvent("swice"));
  });
  el("wahl").addEventListener("submit", function (e) { e.preventDefault(); });
  window.addEventListener("hashchange", function () { liesLink(); ordne(); baueForm(); zeige(); document.dispatchEvent(new CustomEvent("swice")); });
  el("link").addEventListener("click", function () { kopiere(adresse(), "Link kopiert."); });
  el("kopieren").addEventListener("click", function () { kopiere(el("text").value, "Text kopiert."); });
  el("anfragen").addEventListener("click", function () { el("anfrage").hidden = false; el("text").focus(); });
})();
