/* Brillaure – Skript der Seite warenkorb/index.html (ausgelagert, damit der Server Inline-Skripte verbieten kann) */
(function () {
  "use strict";
  var K = window.SWICE_KORB, ziel = document.getElementById("liste");
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function chf(x) { return "CHF " + String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "’"); }
  function uebersetze(t) { return window.SWICE_T ? t.split("\n").map(window.SWICE_T).join("\n") : t; }
  function text() {
    var l = K.lies(), s = K.summe();
    return "Brillaure – mein Warenkorb\n\n" + l.map(function (x) {
      return x.menge + " × " + x.name + (x.preis ? " – " + (x.ab ? "ab " : "") + chf(x.preis) : " – Preis auf Anfrage") + "\n" + x.zeilen.map(function (z) { return "   " + z[0] + ": " + z[1]; }).join("\n");
    }).join("\n\n") + "\n\nZwischensumme: " + (s.ab ? "ab " : "") + chf(s.chf) + " (Richtpreise, unverbindlich)";
  }
  function zeige(fokus, ansage) {
    // nach jedem Neuaufbau: Fokus zurück an eine sinnvolle Stelle, Änderung für Vorlesegeräte ansagen
    function danach() { if (fokus) { var el = ziel.querySelector(fokus); if (el && !el.disabled) el.focus(); } var st = document.getElementById("korb-ansage"); if (st) st.textContent = ansage || ""; }
    var l = K.lies(), s = K.summe(), vk = K.versand(s.chf);
    if (!l.length) {
      ziel.innerHTML = "<div class='leer'><p>Dein Warenkorb ist leer.</p><a class='sw-btn' href='../shop/index.html'>Zur Kollektion</a></div>"; danach(); return;
    }
    ziel.innerHTML = "<div class='korb'><div>" + l.map(function (x, i) {
      var adr = K.basis + x.link;
      return "<article class='posten'><a class='b' href='" + esc(adr) + "' tabindex='-1' aria-hidden='true'>" + (x.bild ? "<img src='" + esc(K.basis + x.bild) + "' alt=''><span class='ki'>" + (x.bildart === "3D-Bild" || x.bildart === "KI-Bild" ? x.bildart : "KI- oder 3D-Bild") + "</span>" : "") + "</a><div>" +
        "<h2><a href='" + esc(adr) + "'>" + esc(x.name) + "</a></h2><dl>" + x.zeilen.map(function (z) { return "<dt>" + esc(z[0]) + "</dt><dd>" + esc(z[1]) + "</dd>"; }).join("") + "</dl>" +
        "<div class='zeile'><span class='menge' role='group' aria-label='Menge: " + esc(x.name) + "'><button type='button' data-i='" + i + "' data-d='-1' aria-label='Eins weniger: " + esc(x.name) + "'" + (x.menge <= 1 ? " disabled" : "") + ">−</button><output aria-live='polite'>" + x.menge + "</output><button type='button' data-i='" + i + "' data-d='1' aria-label='Eins mehr: " + esc(x.name) + "'" + (x.menge >= 9 ? " disabled" : "") + ">+</button></span>" +
        "<button type='button' class='weg' data-weg='" + i + "' aria-label='Entfernen: " + esc(x.name) + "'>Entfernen</button><span class='pr'>" + (x.preis ? (x.ab ? "ab " : "") + chf(x.preis * x.menge) : "Preis auf Anfrage") + "</span></div></div></article>";
    }).join("") + "<p><a href='../shop/index.html'>← Weiter stöbern</a></p></div>" +
      "<aside class='summe' aria-label='Zusammenfassung'><h2>Zusammenfassung</h2><table>" +
      "<tr><td>Zwischensumme (" + K.anzahl() + (K.anzahl() === 1 ? " Stück" : " Stücke") + ")</td><td>" + (s.ab ? "ab " : "") + chf(s.chf) + "</td></tr>" +
      "<tr><td>Versand</td><td>" + (vk === 0 ? "kostenlos" : chf(vk)) + "</td></tr>" +
      "<tr class='tot'><td>Total</td><td>" + (s.ab ? "ab " : "") + chf(s.chf + vk) + "</td></tr></table>" +
      "<p class='klein'>Versand CHF 9.–, kostenlos ab CHF 100.– Zwischensumme, als Paket mit Unterschrift (nur Schweiz und Liechtenstein).</p>" +
      (s.offen ? "<p class='klein'>Mindestens ein Stück hat noch keinen Preis und ist im Total nicht enthalten.</p>" : "") +
      (s.offen ? "<button class='sw-btn' type='button' disabled aria-describedby='kasse-hinweis'>Zur Kasse</button>" : "<a class='sw-btn' href='../kasse/index.html' aria-describedby='kasse-hinweis'>Zur Kasse</a>") +
      "<button class='sw-btn zweit' type='button' id='kopieren'>Auswahl als Text kopieren</button>" +
      "<p class='klein' id='meldung' role='status' aria-live='polite'></p>" +
      "<p class='klein' id='kasse-hinweis'>Die Kasse ist ein Entwurf: Du kannst sie ansehen, aber es kann noch nichts bestellt oder bezahlt werden. Preise sind Richtpreise und noch nicht verbindlich.</p>" +
      "<p class='klein'>Der Warenkorb liegt nur in diesem Browser; es wird nichts übertragen.</p></aside></div>";
    danach();
  }
  ziel.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-d")) { var i = +b.getAttribute("data-i"), d = +b.getAttribute("data-d"); K.menge(i, K.lies()[i].menge + d); zeige("[data-i='" + i + "'][data-d='" + d + "']", K.lies()[i].name + ": Menge " + K.lies()[i].menge + "."); }
    else if (b.hasAttribute("data-weg")) { var w = +b.getAttribute("data-weg"), nm = K.lies()[w].name; K.entferne(w); var rest = K.lies().length; zeige(rest ? "[data-weg='" + Math.min(w, rest - 1) + "']" : ".leer a", nm + " entfernt." + (rest ? "" : " Dein Warenkorb ist leer.")); }
    else if (b.id === "kopieren") {
      var m = function (t) { document.getElementById("meldung").textContent = t; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(uebersetze(text())).then(function () { m("Kopiert."); }, function () { m("Kopieren nicht möglich."); }); else m("Kopieren nicht möglich.");
    }
  });
  window.addEventListener("storage", function () { zeige(); });   // in einem anderen Tab geändert: immer neu zeichnen, sonst zeigen die Knöpfe auf falsche Stücke
  zeige();
})();
