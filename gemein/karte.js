/* Produktkarte für Kollektion und Startseite: eine Stelle für Aufbau, Preis («ab» nur über bestellbare Ausführungen) und Bildrückfall.
   Braucht konfigurator/daten.js, produkte.js und preise.js. Aussehen: gemein/swice.css (.sw-karten, .sw-karte). */
(function () {
  "use strict";
  var D = window.SWICE_KONFIG;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function finde(l, id) { for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  // kleinster und grösster Preis über alle Ausführungen, die gelistet sind (gleiche Rechnung wie auf der Produktseite)
  function preise(p) {
    var sp = window.SWICE_PREIS.spanne && window.SWICE_PREIS.spanne(p); if (sp) return sp;   // ganze Tabelle, auch Ringgrösse, Farbe und Buchstabe
    var S0 = { karat: 1, mm: 3, laenge: 17, stein2: "", farbe2: "", ring: 54, gravur: "", text: "S" }, k, v = p.varianten || {}, opt = p.optionen || [];
    for (k in p.auswahl) S0[k] = p.auswahl[k];
    var achsen = ["metall", "karat", "mm", "laenge"].filter(function (a) { return v[a] && v[a].length; }), lo = Infinity, hi = 0;
    function lauf(i, S) {
      if (i < achsen.length) { v[achsen[i]].forEach(function (w) { var T = {}, x; for (x in S) T[x] = S[x]; T[achsen[i]] = w; lauf(i + 1, T); }); return; }
      // eigene Auswahlgruppen: jede für sich durchgehen (Ringgrössen ändern den Preis nicht, Steingewicht schon)
      var basis = opt.map(function () { return 0; }), faelle = [basis];
      opt.forEach(function (o, oi) { if (o.art === "ring") return; o.werte.forEach(function (w, wi) { if (wi) { var c = basis.slice(); c[oi] = wi; faelle.push(c); } }); });
      if (!window.SWICE_PREIS.istGelistet(p, S)) return;   // nicht gelistete Kombination
      faelle.forEach(function (O) {
        var T = {}, x; for (x in S) T[x] = S[x];
        opt.forEach(function (o, oi) { var w = o.werte[O[oi]]; if (w.setzt) for (x in w.setzt) T[x] = w.setzt[x]; });
        var c = window.SWICE_PREIS.produkt(p, T, O, D).chf; if (c < lo) lo = c; if (c > hi) hi = c;
      });
    }
    lauf(0, S0);
    // Entscheid Dillon 23.12.2026 (F17): freier Name (Nr. 31) – Preis wächst mit der Länge, «ab» gilt für den kürzesten (ein Zeichen)
    if (p.auswahl.fassung === "buchstabe" && !p.textMax) "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("").forEach(function (ch) { var T = {}, x; for (x in S0) T[x] = S0[x]; T.text = ch; var c = window.SWICE_PREIS.produkt(p, T, [], D).chf; if (c != null && c < lo) lo = c; });
    return [lo, hi];
  }
  // einmal je Stück vorrechnen: Preis, Metalltöne, Suchtext
  function glatt(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }   // Pavé = pave, Solitär = solitar
  function bereite(p) {
    if (p._ab !== undefined) return p;
    var a = p.auswahl, ms = [a.metall].concat((p.varianten || {}).metall || []), toene = [], hex = {};
    ms.forEach(function (id) { var m = finde(D.metalle, id); if (m && toene.indexOf(m.ton) < 0) { toene.push(m.ton); hex[m.ton] = m.farbe; } });
    var pr = preise(p); p._ab = pr[0]; p._fix = pr[0] === pr[1]; p._toene = toene; p._hex = hex;
    p._metall = finde(D.metalle, a.metall).name; p._stein = finde(D.steine, a.stein).anzeige;
    p._such = glatt(p.name + " " + p.text + " " + p._metall + " " + p._stein + (/ohr|creole/i.test(p.name) ? " ohrringe" : /kette|anhänger/i.test(p.name) ? " collier halskette" : ""));
    return p;
  }
  // Nummernlisten nur im Browser (localStorage): Merkliste und zuletzt angesehene Stücke; unbekannte Werte fallen weg
  function liste(name) { try { var l = JSON.parse(localStorage.getItem("swice-" + name + "-v1") || "[]"); return Array.isArray(l) ? l.filter(function (n) { return finde(window.SWICE_PRODUKTE.map(function (p) { return { id: p.nr }; }), n); }) : []; } catch (e) { return []; } }
  function setze(name, l) { try { localStorage.setItem("swice-" + name + "-v1", JSON.stringify(l)); return true; } catch (e) { return false; } }
  function merkknopf(p) { return "<button type='button' class='merk' data-merk='" + p.nr + "' aria-pressed='" + (liste("merk").indexOf(p.nr) >= 0) + "' aria-label='Merken: " + esc(p.name) + "'><svg viewBox='0 0 24 24' width='20' height='20' aria-hidden='true'><path d='M12 20.5C5.5 15.6 3 12.2 3 8.8 3 6.1 5.1 4 7.7 4c1.7 0 3.3.9 4.3 2.4C13 4.9 14.6 4 16.3 4 18.9 4 21 6.1 21 8.8c0 3.4-2.5 6.8-9 11.7z'/></svg></button>"; }
  function zeigeMerk() { var l = liste("merk"); Array.prototype.forEach.call(document.querySelectorAll("[data-merk]"), function (b) { b.setAttribute("aria-pressed", l.indexOf(+b.getAttribute("data-merk")) >= 0); }); }
  function imPreis(p, bereich) { var g = bereich.split("-"); return p._ab >= +g[0] && (!g[1] || p._ab < +g[1]); }   // "100-200" oder "500-" (ab 500), nach dem «ab»-Preis
  // basis: Weg zur Website-Wurzel ("" oder "../"); ton: gewünschte Metallfarbe (weiss / gelb / rose) oder leer
  // eigene Seite je Stück: produkt/4-solitaerring/ (erzeugt von Recherche/produktseiten_bauen.js)
  function adresse(p) { return "produkt/" + p.nr + "-" + (p.slug || p.name.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/é/g, "e").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")) + "/"; }
  // Steinzeile: Zeichnung des Schliffs vor dem Steinnamen (gemein/schliffe.svg)
  function schliff(form, basis) { return "<svg class='schliff' aria-hidden='true'><use href='" + basis + "gemein/schliffe.svg#" + form + "'/></svg>"; }
  function html(p, basis, ton, gross) {
    bereite(p);
    var a = p.auswahl; ton = ton && p._toene.indexOf(ton) >= 0 ? ton : "";
    // gewählte Farbe zeigen, wenn es dafür ein eigenes Bild gibt (farbbilder: Anfangsbuchstaben g / w / r)
    var eigen = ton && ton !== finde(D.metalle, a.metall).ton && (p.farbbilder || "").indexOf(ton.charAt(0)) >= 0;
    var b = basis + "shop/bilder/p" + p.nr, kl = basis + "shop/bilder/klein/p" + p.nr, haupt = eigen ? "_" + ton.charAt(0) : "";
    return "<div class='sw-platz'><a class='sw-karte' href='" + basis + adresse(p) + "'><div class='bild'>" +
      "<img loading='lazy' width='896' height='1200' src='" + b + haupt + ".webp' srcset='" + kl + haupt + ".webp 448w, " + b + haupt + ".webp 896w' sizes='" + (gross ? "(max-width: 760px) 100vw, 660px" : "(max-width: 640px) 148px, (max-width: 1000px) 33vw, 270px") + "' alt='" + esc(p.name + ", " + p._metall + ", " + p._stein) + (p.render ? " (3D-Rendering)" : " (KI-erstelltes Bild)") + "'>" +
      (p.render ? "" : "<img class='trag' width='896' height='1200' data-src='" + kl + (p.gruppe === "herren" ? "_m" : "_f") + ".webp' alt=''>") +
      "<span class='ki'>" + (p.render ? "3D-Bild" : "KI-Bild") + "</span>" + (a.stein === "diamant" ? "<span class='band'>Labordiamant" + (/gold/.test(a.metall) ? "<small>" + esc(p._metall) + "</small>" : "") + "</span>" : "") + "</div>" +
      "<div class='inhalt'><b>" + esc(p.name) + "</b><span class='art'>" + schliff(a.form, basis) + esc(p._stein + " · " + p._metall) + "</span>" +
      "<div class='unten'><span class='pr'>" + (p._fix ? "" : "<small>ab</small> ") + "CHF " + String(Math.round(p._ab)).replace(/\B(?=(\d{3})+$)/g, "’") + "</span>" +
      (p._toene.length > 1 ? "<span class='toene' role='img' aria-label='" + p._toene.length + " Metallfarben'>" + p._toene.map(function (t) { return "<i style='background:" + p._hex[t] + "'></i>"; }).join("") + "</span>" : "") +
      "</div></div></a>" + merkknopf(p) + "</div>";
  }
  // fehlendes Tragebild still weglassen; fehlendes Hauptbild durch Text ersetzen
  document.addEventListener("error", function (e) {
    var i = e.target; if (!i || i.tagName !== "IMG" || !i.closest || !i.closest(".sw-karte")) return;
    if (i.className === "trag") { i.remove(); return; }
    if (i.srcset) { i.removeAttribute("srcset"); return; }   // kleines Bild fehlt: das grosse nehmen
    if (/_[gwr]\.webp$/.test(i.src)) { i.src = i.src.replace(/_[gwr]\.webp$/, ".webp"); return; }
    i.parentNode.innerHTML = "<span>Bild folgt</span>";
  }, true);
  // Tragebild erst laden, wenn die Karte berührt wird (Maus oder Tastatur); auf Handys ohne Maus gar nicht
  function trag(e) { var k = e.target.closest && e.target.closest(".sw-karte"), i = k && k.querySelector(".trag[data-src]"); if (i) { i.src = i.getAttribute("data-src"); i.removeAttribute("data-src"); } }
  document.addEventListener("mouseover", trag); document.addEventListener("focusin", trag);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-merk]"); if (!b) return;
    var nr = +b.getAttribute("data-merk"), l = liste("merk"), i = l.indexOf(nr); if (i < 0) l.unshift(nr); else l.splice(i, 1);
    if (setze("merk", l)) { zeigeMerk(); document.dispatchEvent(new CustomEvent("swice-merk")); }
  });
  if (document.querySelectorAll) zeigeMerk();   // fest gebaute Karten (Kategorieseiten); in Node gibt es kein Dokument
  window.SWICE_KARTE = { schliff: schliff, bereite: bereite, html: html, adresse: adresse, liste: liste, setze: setze, zeigeMerk: zeigeMerk, imPreis: imPreis, glatt: glatt };
})();
