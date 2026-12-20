/* Brillaure – Merkliste: gemerkte Stücke aus dem Browser (localStorage, siehe gemein/karte.js) */
(function () {
  "use strict";
  var K = window.SWICE_KARTE, ziel = document.getElementById("gemerkt"), stand = document.getElementById("stand");
  function zeige() {
    var l = K.liste("merk");
    stand.innerHTML = l.length ? "Die Liste liegt nur in diesem Browser; es wird nichts übertragen." : "Noch nichts gemerkt. Tippe bei einem Stück auf das Herz. <a href='../shop/index.html'>Zur Kollektion</a>";
    ziel.innerHTML = l.map(function (n) { return K.html(window.SWICE_PRODUKTE.filter(function (p) { return p.nr === n; })[0], "../", ""); }).join("");
  }
  document.addEventListener("swice-merk", function () { zeige(); var m = document.querySelector("main"); m.tabIndex = -1; (ziel.querySelector(".merk") || m).focus(); });
  window.addEventListener("storage", zeige);
  zeige();
})();
