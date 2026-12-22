/* Brillaure – Geschenkfinder auf info/geschenke.html: vier Fragen, passende Stücke nach Preis */
(function () {
  "use strict";
  var K = window.SWICE_KARTE, F = document.getElementById("finder"), knopf = document.getElementById("mehr"), zahl = 6;
  var ARTEN = { ring: ["ring"], ohr: ["ohrstecker", "creole"], kette: ["tenniskette", "cubankette", "anhaenger"], arm: ["tennisarmband", "cubanarmband", "armreif"] };   // wie shop/seite.js
  var PAAR = (window.SWICE_PARTNER || []).reduce(function (a, s) { return a.concat(s.nr); }, []);
  var P = window.SWICE_PRODUKTE.map(K.bereite).sort(function (a, b) { return a._ab - b._ab; });
  function passt(p) {
    var g = F.elements.g.value, f = F.elements.f.value, s = F.elements.s.value, pr = F.elements.p.value, a = p.auswahl;
    return (!g || (g === "paar" ? PAAR.indexOf(p.nr) >= 0 : p.gruppe === g || p.gruppe === "unisex")) && (!f || (f === "ohne" ? a.art !== "ring" : ARTEN[f].indexOf(a.art) >= 0)) &&
      (!s || (s === "farbstein" ? ["rubin", "smaragd", "saphir"].indexOf(a.stein) >= 0 : a.stein === s)) && (!pr || K.imPreis(p, pr));
  }
  function zeige() {
    var l = P.filter(passt);
    document.getElementById("treffer").textContent = l.length ? l.length + (l.length === 1 ? " Stück passt." : " Stücke passen.") : "Dazu haben wir nichts. Stell eine Frage auf «Egal».";
    document.getElementById("vorschlag").innerHTML = l.slice(0, zahl).map(function (p) { return K.html(p, "../", ""); }).join("");
    knopf.hidden = l.length <= zahl;
  }
  F.addEventListener("change", function () { zahl = 6; zeige(); });
  F.addEventListener("submit", function (e) { e.preventDefault(); });
  knopf.addEventListener("click", function () { var vorher = zahl; zahl = P.length; zeige(); document.querySelectorAll("#vorschlag .sw-karte")[vorher].focus(); });
  // Partner-Sets: zwei Karten nebeneinander, Summe der Ab-Preise
  var box = document.getElementById("partner-sets"), nachNr = {};
  P.forEach(function (p) { nachNr[p.nr] = p; });
  if (box) box.innerHTML = (window.SWICE_PARTNER || []).map(function (s) {
    var st = s.nr.map(function (n) { return nachNr[n]; }).filter(Boolean); if (st.length !== s.nr.length) return "";
    var summe = st.reduce(function (a, p) { return a + p._ab; }, 0);
    return '<section class="paar-set"><h3>' + s.name + '</h3><p>' + s.idee + ' Zusammen ab CHF ' + summe.toLocaleString("de-CH") + '.</p><div class="sw-karten">' + st.map(function (p) { return K.html(p, "../", ""); }).join("") + '</div></section>';
  }).join("");
  // Vorauswahl über die Adresse, z. B. geschenke.html#g=paar&p=0-100 (für Reels und Links)
  function vorwahl() { try { location.hash.slice(1).split("&").forEach(function (kv) { var t = kv.split("="), el = F.elements[t[0]]; if (el && t[1]) { var r = F.querySelector('input[name="' + t[0] + '"][value="' + decodeURIComponent(t[1]) + '"]'); if (r) r.checked = true; } }); } catch (e) { /* kaputter Link: ohne Vorauswahl weiter */ } }
  vorwahl(); zeige();
  window.addEventListener("hashchange", function () { if (/^#[a-z]=/.test(location.hash)) { vorwahl(); zeige(); F.scrollIntoView(); } });   // Links auf derselben Seite (Valentinstag)
})();
