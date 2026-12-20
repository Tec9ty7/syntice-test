/* Brillaure – Skript der Seite index.html (ausgelagert, damit der Server Inline-Skripte verbieten kann) */
(function () {
  "use strict";
  var P = window.SWICE_PRODUKTE || [];
  var ZEIGEN = [5, 17, 54, 57, 2];   // Auswahl für die Startseite (Produktnummern); die erste steht gross
  // Titel, Filter der Kollektion, Arten
  var KAT = [["Ringe", "ring", ["ring"]], ["Ohrschmuck", "ohr", ["ohrstecker", "creole"]], ["Ketten und Anhänger", "kette", ["tenniskette", "cubankette", "anhaenger"]], ["Armbänder", "arm", ["tennisarmband", "cubanarmband", "armreif"]]];
  document.getElementById("alle").textContent = P.length;
  document.getElementById("arten").innerHTML = KAT.map(function (k) {
    var n = P.filter(function (p) { return k[2].indexOf(p.auswahl.art) >= 0; }).length;
    return "<li><a href='shop/index.html#f=" + k[1] + "'>" + k[0] + "<span>" + n + "</span></a></li>";
  }).join("");
  document.getElementById("stuecke").innerHTML = ZEIGEN.map(function (nr) { return P.filter(function (p) { return p.nr === nr; })[0]; }).filter(Boolean).map(function (p, i) { return window.SWICE_KARTE.html(p, "", "", !i); }).join("");
})();
