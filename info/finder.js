/* Brillaure – Geschenkfinder auf info/geschenke.html: vier Fragen, passende Stücke nach Preis */
(function () {
  "use strict";
  var K = window.SWICE_KARTE, F = document.getElementById("finder"), knopf = document.getElementById("mehr"), zahl = 6;
  var ARTEN = { ring: ["ring"], ohr: ["ohrstecker", "creole"], kette: ["tenniskette", "cubankette", "anhaenger"], arm: ["tennisarmband", "cubanarmband", "armreif"] };   // wie shop/seite.js
  var P = window.SWICE_PRODUKTE.map(K.bereite).sort(function (a, b) { return a._ab - b._ab; });
  // weg: Fragen, die nicht zählen (für Alternativen, wenn nichts passt)
  function passt(p, weg) {
    var g = F.elements.g.value, f = F.elements.f.value, s = F.elements.s.value, pr = F.elements.p.value, a = p.auswahl; weg = weg || "";
    return (!g || g === "paar" || p.gruppe === g || p.gruppe === "unisex") && (weg.indexOf("f") >= 0 || !f || (f === "ohne" ? a.art !== "ring" : ARTEN[f].indexOf(a.art) >= 0)) &&
      (weg.indexOf("s") >= 0 || !s || (s === "farbstein" ? ["rubin", "smaragd", "saphir"].indexOf(a.stein) >= 0 : a.stein === s)) && (weg.indexOf("p") >= 0 || !pr || K.imPreis(p, pr));
  }
  function chf(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "’"); }
  function karte(p, marke) { var h = K.html(p, "../", ""); return marke ? h.replace("<div class='sw-platz'>", "<div class='sw-platz'><p class='marke'>" + marke + "</p>") : h; }
  // Partner-Sets: Budget zählt für das ganze Set; gleiche Stücke nur einmal zeigen
  var nachNr = {}; P.forEach(function (p) { nachNr[p.nr] = p; });
  var SETS = (window.SWICE_PARTNER || []).map(function (s) {
    var st = s.nr.map(function (n) { return nachNr[n]; }).filter(Boolean);
    return st.length === s.nr.length ? { s: s, st: st, summe: st.reduce(function (a, p) { return a + p._ab; }, 0) } : null;
  }).filter(Boolean).sort(function (a, b) { return a.summe - b.summe; });
  function setHtml(x, marke) {
    var einzeln = x.st.filter(function (p, i) { return x.st.indexOf(p) === i; });
    return '<section class="paar-set"><h3>' + x.s.name + '</h3>' + (marke ? '<p class="marke">' + marke + '</p>' : '') + '<p>' + x.s.idee + ' Zusammen ab CHF ' + chf(x.summe) + '.</p><div class="sw-karten">' + einzeln.map(function (p) { return karte(p); }).join("") + '</div>' +
      (einzeln.length < x.st.length ? '<p class="marke">Zweimal bestellen – je ein Anfangsbuchstabe.</p>' : '') + '</section>';
  }
  // Was liegt am nächsten am Budget: zuerst darüber (günstigstes zuerst), sonst darunter (teuerstes zuerst)
  function naechste(liste, wert, pr) {
    var max = +pr.split("-")[1], ueber = liste.filter(function (x) { return max && wert(x) >= max; });
    return ueber.length ? { marke: "Über deinem Budget", l: ueber } : { marke: "Unter deinem Budget", l: liste.slice().reverse() };
  }
  var box = document.getElementById("partner-sets"), treffer = document.getElementById("treffer"), vorschlag = document.getElementById("vorschlag");
  var paarBox = document.createElement("div"); vorschlag.parentNode.insertBefore(paarBox, vorschlag);
  if (box) box.innerHTML = SETS.map(function (x) { return setHtml(x); }).join("");
  function zeigeUnten(an) { [document.getElementById("partner"), box && box.previousElementSibling, box].forEach(function (e) { if (e) e.hidden = !an; }); }
  function zeigePaar() {
    var pr = F.elements.p.value, g = pr.split("-"), alle = SETS.filter(function (x) { return x.st.every(function (p) { return passt(p, "p"); }); });
    var l = alle.filter(function (x) { return !pr || (x.summe >= +g[0] && (!g[1] || x.summe < +g[1])); }), marke = "";
    if (l.length) treffer.textContent = l.length + (l.length === 1 ? " Set passt." : " Sets passen.");
    else if (alle.length) { var n = naechste(alle, function (x) { return x.summe; }, pr); l = n.l.slice(0, 2); marke = n.marke; treffer.textContent = "Kein Set in diesem Budget. Am nächsten liegen:"; }
    else { l = SETS; marke = "Andere Auswahl"; treffer.textContent = "Dazu gibt es kein Set. Diese Sets gibt es:"; }
    paarBox.innerHTML = '<p><a class="sw-link" href="../trauringe/">Trauringe ansehen</a></p>' + l.map(function (x) { return setHtml(x, marke); }).join("");
  }
  function zeige() {
    var paar = F.elements.g.value === "paar", pr = F.elements.p.value;
    zeigeUnten(!paar); paarBox.innerHTML = "";
    if (paar) { vorschlag.innerHTML = ""; knopf.hidden = true; zeigePaar(); return; }
    var l = P.filter(function (p) { return passt(p); }), marke = "";
    if (l.length) treffer.textContent = l.length + (l.length === 1 ? " Stück passt." : " Stücke passen.");
    else {
      treffer.textContent = "Dazu haben wir nichts. Stell eine Antwort auf «Egal».";
      var weg = ["p", "ps", "psf"], i = 0, alt = [];
      for (; i < weg.length && !alt.length; i++) alt = P.filter(function (p) { return passt(p, weg[i]); });
      if (i === 1 && pr) { var n = naechste(alt, function (p) { return p._ab; }, pr); alt = n.l; marke = n.marke; } else marke = "Andere Auswahl";
      l = alt;
    }
    vorschlag.innerHTML = l.slice(0, marke ? 3 : zahl).map(function (p) { return karte(p, marke); }).join("");
    knopf.hidden = !!marke || l.length <= zahl;
  }
  F.addEventListener("change", function () { zahl = 6; zeige(); });
  F.addEventListener("submit", function (e) { e.preventDefault(); });
  knopf.addEventListener("click", function () { var vorher = zahl; zahl = P.length; zeige(); document.querySelectorAll("#vorschlag .sw-karte")[vorher].focus(); });
  // Vorauswahl über die Adresse, z. B. geschenke.html#g=paar&p=0-100 (für Reels und Links)
  function vorwahl() { try { location.hash.slice(1).split("&").forEach(function (kv) { var t = kv.split("="), el = F.elements[t[0]]; if (el && t[1]) { var r = F.querySelector('input[name="' + t[0] + '"][value="' + decodeURIComponent(t[1]) + '"]'); if (r) r.checked = true; } }); } catch (e) { /* kaputter Link: ohne Vorauswahl weiter */ } }
  vorwahl(); zeige();
  window.addEventListener("hashchange", function () { if (/^#[a-z]=/.test(location.hash)) { vorwahl(); zeige(); F.scrollIntoView(); } });   // Links auf derselben Seite (Valentinstag)
})();
