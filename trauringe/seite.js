/* Brillaure – Trauring-Konfigurator für zwei Ringe. Metalle aus konfigurator/daten.js, 3D aus konfigurator/drei.js (trauring), Preise aus preise.js (erzeugt). */
(function () {
  "use strict";
  var D = window.SWICE_KONFIG, F = window.SWICE_FORMEN, R = window.SWICE_TRAURINGPREISE;
  function finde(l, id) { return l.filter(function (x) { return String(x.id) === String(id); })[0]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function zahl(n) { return String(n).replace(".", ","); }
  function el(id) { return document.getElementById(id); }
  function gold(r) { return /gold$/.test(r.ton); }

  var TOENE = [{ id: "gelbgold", name: "Gelbgold" }, { id: "weissgold", name: "Weissgold" }, { id: "rosegold", name: "Roségold" }, { id: "platin", name: "Platin" }, { id: "silber925", name: "925er Silber" }];
  TOENE.forEach(function (t) { var m = finde(D.metalle, t.id) || finde(D.metalle, t.id + "18"); t.punkt = m.farbe; t.drei = m.ton; });
  // Querschnitte für die Auswahl: oben aussen, unten am Finger
  var PROFILE = [
    { id: "gewoelbt", name: "Gewölbt", text: "Aussen rund, innen gerade.", bild: "M2 15V10Q4 4 14 4T26 10V15Z" },
    { id: "bombiert", name: "Rundum gewölbt", text: "Auch innen gerundet, gleitet leicht über den Finger.", bild: "M2 12V10Q4 4 14 4T26 10V12Q22 15 14 15T2 12Z" },
    { id: "flach", name: "Flach", text: "Gerade Fläche, klare Kanten.", bild: "M2 15V6L3 5H25L26 6V15Z" },
    { id: "schraeg", name: "Abgeschrägt", text: "Flache Mitte, schräge Seiten.", bild: "M2 15V10L7 4H21L26 10V15Z" }];
  var SCHRITTE = [
    ["Profil", [{ k: "profil", karten: 1, werte: PROFILE }]],
    ["Breite", [{ k: "breite", werte: R.achsen.breite.map(function (b) { return { id: b, name: zahl(b) + " mm" }; }) }]],
    ["Metall", [
      { k: "ton", titel: "Farbe", werte: TOENE },
      { k: "gehalt", titel: "Goldgehalt", wenn: gold, werte: [{ id: 9, name: "9K (375)" }, { id: 14, name: "14K (585)" }, { id: 18, name: "18K (750)" }] },
      { k: "aufteilung", titel: "Ein- oder zweifarbig", wenn: gold, werte: [{ id: "ein", name: "Einfarbig" }, { id: "mitte", name: "Mitte in anderer Farbe" }, { id: "halb", name: "Halb und halb" }] },
      { k: "ton2", titel: "Zweite Goldfarbe", wenn: function (r) { return gold(r) && r.aufteilung !== "ein"; }, werte: TOENE.slice(0, 3) }]],
    ["Oberfläche", [
      { k: "oberflaeche", karten: 1, werte: [{ id: "poliert", name: "Poliert", text: "Spiegelnd und glatt." }, { id: "gebuerstet", name: "Gebürstet", text: "Matt mit feinen Linien rundum." }, { id: "sandmatt", name: "Sandmatt", text: "Gleichmässig matt." }, { id: "hammer", name: "Hammerschlag", text: "Viele kleine Mulden." }] },
      { k: "fuge", titel: "Fugen", werte: [{ id: "ohne", name: "Ohne" }, { id: "mitte", name: "Eine in der Mitte" }, { id: "zwei", name: "Zwei" }] }]],
    ["Steine", [{ k: "besatz", karten: 1, werte: [{ id: "ohne", name: "Ohne", text: "Nur Metall." }, { id: "ein", name: "Ein Stein", text: "Laborgezüchteter Diamant, 1,7 mm." }, { id: "drei", name: "Drei Steine", text: "Laborgezüchtete Diamanten, je 1,5 mm." }, { id: "halb", name: "Halb besetzt", text: "Laborgezüchtete Diamanten, je 1,5 mm, über die halbe Schiene." }] }]]
  ];
  var GRUPPEN = SCHRITTE.reduce(function (l, s) { return l.concat(s[1]); }, []);
  var GROESSEN = R.achsen.ring, ERSATZ = [54, 62];   // Grösse für 3D und Richtpreis, solange keine gewählt ist
  function neu(mehr) { return Object.assign({ profil: "gewoelbt", breite: 4, ton: "gelbgold", gehalt: 14, aufteilung: "ein", ton2: "weissgold", oberflaeche: "poliert", fuge: "ohne", besatz: "ohne", groesse: "", gravur: "" }, mehr); }
  var P = [neu({ breite: 3, besatz: "ein" }), neu({ breite: 5 })], wahl = "beide";
  function ringe() { return wahl === "beide" ? P : [P[wahl]]; }   // Ringe, die eine Auswahl gerade ändert
  function ordne() { P.forEach(function (r, i) {
    if (!gold(r)) r.aufteilung = "ein";
    if (r.ton2 === r.ton) r.ton2 = r.ton === "weissgold" ? "gelbgold" : "weissgold";
    r.ring = r.groesse || ERSATZ[i];
  }); }
  function setze(g, id, liste) { var w = finde(g.werte, id); if (w) liste.forEach(function (r) { r[g.k] = w.id; }); }

  function preis(r) {
    var metall = /gold$/.test(r.ton) ? "gelbgold" + r.gehalt : r.ton, w = { metall: metall, breite: r.breite, ring: r.ring };
    var chf = R.p[Object.keys(R.achsen).reduce(function (i, a) { var j = R.achsen[a].indexOf(w[a]); if (j < 0) throw new Error("Kein Preis: " + a + " " + w[a]); return i * R.achsen[a].length + j; }, 0)];
    return R.rund(chf + (r.besatz === "ohne" ? 0 : R.steine[metall][r.besatz]) + (r.aufteilung === "ein" ? 0 : R.zweifarbig));
  }
  function chf(n) { return "CHF " + String(n).replace(/\B(?=(\d{3})+$)/g, "’"); }
  function groesseText(u) { return u + " mm (Ø " + zahl((u / Math.PI).toFixed(1)) + " mm)"; }
  function name(k, r) { return finde(GRUPPEN.filter(function (g) { return g.k === k; })[0].werte, r[k]).name; }
  function zeilen(r) {
    return [["Profil", name("profil", r) + ", " + zahl(r.breite) + " mm breit"],
      ["Metall", (gold(r) ? r.gehalt + "K " : "") + name("ton", r) + (r.aufteilung === "ein" ? "" : (r.aufteilung === "mitte" ? ", Mitte in " : ", halb ") + name("ton2", r))],
      ["Oberfläche", name("oberflaeche", r) + (r.fuge === "ohne" ? "" : r.fuge === "mitte" ? ", eine Fuge" : ", zwei Fugen")],
      ["Steine", r.besatz === "ohne" ? "Ohne" : { ein: "Ein laborgezüchteter Diamant, 1,7 mm", drei: "Drei laborgezüchtete Diamanten, je 1,5 mm", halb: "Laborgezüchtete Diamanten über die halbe Schiene, je 1,5 mm" }[r.besatz]],
      ["Ringgrösse", r.groesse ? groesseText(r.groesse) : "noch offen (gerechnet mit " + r.ring + " mm)"]].concat(r.gravur ? [["Gravur", "«" + r.gravur + "»"]] : []);
  }

  /* ---------- Formular ---------- */
  function feld(g) {
    var l = ringe(), gleich = l.every(function (r) { return r[g.k] === l[0][g.k]; });   // «beide» mit verschiedenen Werten: nichts angekreuzt
    return (g.titel ? "<h3 id='t-" + g.k + "'>" + g.titel + "</h3>" : "") + "<div class='wahl" + (g.karten ? " karten" : "") + "' role='radiogroup' " + (g.titel ? "aria-labelledby='t-" + g.k + "'" : "aria-label='" + { profil: "Profil", breite: "Breite", oberflaeche: "Oberfläche", besatz: "Steine" }[g.k] + "'") + ">" +
      g.werte.map(function (w) {
        return "<label><input type='radio' name='" + g.k + "' value='" + w.id + "'" + (gleich && l[0][g.k] === w.id ? " checked" : "") + "><span class='feld'>" +
          (w.punkt ? "<i class='punkt' style='background:" + w.punkt + "'></i>" : "") +
          (w.bild ? "<svg class='profil' viewBox='0 0 28 18' aria-hidden='true'><path d='" + w.bild + "' fill='currentColor' fill-opacity='.14' stroke='currentColor'/></svg>" : "") +
          (g.karten ? "<span><b>" + w.name + "</b><small>" + w.text + "</small></span>" : w.name) + "</span></label>";
      }).join("") + "</div>";
  }
  function baueForm() {
    el("wahl").innerHTML = SCHRITTE.map(function (s, i) {
      return "<fieldset><legend>" + (i + 1) + ". " + s[0] + "<small></small></legend>" + s[1].map(function (g) { return "<div data-gruppe='" + g.k + "'>" + feld(g) + "</div>"; }).join("") + "</fieldset>";
    }).join("") + "<fieldset><legend>6. Grösse und Gravur</legend>" + P.map(function (r, i) {
      return "<div class='jering'><h3>Ring " + (i + 1) + "</h3><label class='zeile'>Ringgrösse (Innenumfang)<select name='groesse" + i + "'><option value=''>Weiss ich noch nicht</option>" +
        GROESSEN.map(function (u) { return "<option value='" + u + "'" + (r.groesse === u ? " selected" : "") + ">" + groesseText(u) + "</option>"; }).join("") +
        "</select></label><label class='zeile'>Gravur innen, höchstens " + D.gravurMax + " Zeichen (freiwillig)<input type='text' name='gravur" + i + "' maxlength='" + D.gravurMax + "' value='" + esc(r.gravur) + "'></label></div>"; }).join("") + "</fieldset>";
  }
  function gruppe(k) { return document.querySelector("[data-gruppe=" + k + "]"); }
  function zeige() {
    ordne();
    GRUPPEN.forEach(function (g) { if (g.wenn) gruppe(g.k).hidden = !ringe().every(g.wenn); });
    Array.prototype.forEach.call(document.querySelectorAll("#wahl legend small"), function (e) { e.textContent = wahl === "beide" ? "für beide Ringe" : "für Ring " + (+wahl + 1); });
    Array.prototype.forEach.call(el("welcher").children, function (b) { b.setAttribute("aria-pressed", b.value === String(wahl)); });
    var p = P.map(preis), summe = chf(p[0] + p[1]);
    el("liste").innerHTML = P.map(function (r, i) { return "<h3>Ring " + (i + 1) + " <span>" + chf(p[i]) + "</span></h3><dl>" + zeilen(r).map(function (z) { return "<dt>" + z[0] + "</dt><dd>" + esc(z[1]) + "</dd>"; }).join("") + "</dl>"; }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("[data-preis]"), function (e) { e.textContent = summe; });
    el("text").value = "Guten Tag\n\nWir interessieren uns für diese Trauringe und bitten um eine unverbindliche Offerte:\n\n" + P.map(function (r, i) { return "Ring " + (i + 1) + "\n" + zeilen(r).map(function (z) { return z[0] + ": " + z[1]; }).join("\n") + "\nRichtpreis: " + chf(p[i]); }).join("\n\n") + "\n\nRichtpreis für das Paar: " + summe + "\n\n" + adresse() + "\n";
    el("meldung").textContent = "";
  }
  /* ---------- Link: Auswahl steht hinter #, die Gravur nicht ---------- */
  var IM_LINK = GRUPPEN.map(function (g) { return g.k; });
  function adresse() { return location.href.split("#")[0] + "#" + P.map(function (r, i) { return "ring" + (i + 1) + "=" + IM_LINK.map(function (k) { return r[k]; }).concat(r.groesse).join("_"); }).join("&"); }
  function liesLink() {
    var q = new URLSearchParams(location.hash.slice(1));
    P.forEach(function (r, i) {
      var v = q.get("ring" + (i + 1)); if (!v) return; v = v.split("_");
      GRUPPEN.forEach(function (g, j) { setze(g, v[j], [r]); });   // unbekannte Werte werden übergangen
      r.groesse = GROESSEN.indexOf(+v[GRUPPEN.length]) >= 0 ? +v[GRUPPEN.length] : "";
    });
  }
  function kopiere(t, ok) {
    var m = el("meldung");
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { m.textContent = ok; }, function () { m.textContent = "Kopieren hat nicht geklappt. Link: " + adresse(); });
  }
  function bau3d() { document.dispatchEvent(new CustomEvent("swice")); }

  liesLink(); ordne();
  // Schnittstelle für drei.js: «paar» schaltet auf zwei Trauringe, der Rest sind Grundwerte
  window.SWICE = { S: { paar: P.map(dreiRing), art: "ring", metall: "gelbgold18", stein: "diamant", farbe: "farblos", form: "rund", karat: 1, ring: 54, fassung: "krappen4" }, D: D, FORM: F.FORM, krappen: F.krappen, verteile: F.verteile, mmAusKarat: F.mmAusKarat, PR: { fein: true },
    hex: function (st, f) { var l = finde(D.steine, st).farben; return (finde(l, f) || l[0]).hex; } };
  function dreiRing(r) { return Object.assign({}, r, { ton: finde(TOENE, r.ton).drei, ton2: finde(TOENE, r.ton2).drei }); }
  function neuzeichnen() { zeige(); window.SWICE.S.paar = P.map(dreiRing); bau3d(); }
  baueForm(); zeige();
  el("welcher").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; wahl = b.value === "beide" ? "beide" : +b.value; GRUPPEN.forEach(function (g) { gruppe(g.k).innerHTML = feld(g); }); zeige(); });
  el("wahl").addEventListener("input", function (e) {
    var n = e.target.name, i = +n.slice(-1), g = GRUPPEN.filter(function (x) { return x.k === n; })[0];
    if (g) setze(g, e.target.value, ringe()); else if (/^groesse/.test(n)) P[i].groesse = +e.target.value || ""; else { P[i].gravur = e.target.value.slice(0, D.gravurMax); zeige(); return; }
    ordne(); if (n === "ton" || n === "ton2") (n === "ton" ? ["aufteilung", "ton2"] : ["ton2"]).forEach(function (k) { gruppe(k).innerHTML = feld(GRUPPEN.filter(function (x) { return x.k === k; })[0]); });
    if (n === "ton2") { var c = gruppe("ton2").querySelector("input:checked"); if (c) c.focus(); }   // neu gezeichnete Gruppe: Fokus zurück
    neuzeichnen(); history.replaceState(null, "", adresse());
  });
  el("wahl").addEventListener("submit", function (e) { e.preventDefault(); });
  window.addEventListener("hashchange", function () { liesLink(); ordne(); baueForm(); neuzeichnen(); });
  el("link").addEventListener("click", function () { kopiere(adresse(), "Link kopiert."); });
  el("kopieren").addEventListener("click", function () { kopiere(el("text").value, "Text kopiert."); });
  el("anfragen").addEventListener("click", function () { el("anfrage").hidden = false; el("text").focus(); });
})();
