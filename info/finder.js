/* Brillaure – Geschenkfinder auf info/geschenke.html: vier Fragen, passende Stücke nach Preis */
(function () {
  "use strict";
  var K = window.SWICE_KARTE, F = document.getElementById("finder"), knopf = document.getElementById("mehr"), zahl = 6;
  var ARTEN = { ring: ["ring"], ohr: ["ohrstecker", "creole"], kette: ["tenniskette", "cubankette", "anhaenger"], arm: ["tennisarmband", "cubanarmband", "armreif"] };   // wie shop/seite.js
  var P = window.SWICE_PRODUKTE.map(K.bereite).sort(function (a, b) { return a._ab - b._ab; });
  function passt(p) {
    var g = F.elements.g.value, f = F.elements.f.value, s = F.elements.s.value, pr = F.elements.p.value, a = p.auswahl;
    return (!g || p.gruppe === g || p.gruppe === "unisex") && (!f || (f === "ohne" ? a.art !== "ring" : ARTEN[f].indexOf(a.art) >= 0)) &&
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
  zeige();
})();
