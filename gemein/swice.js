/* Brillaure – gemeinsamer Kopf und Fuss auf allen Seiten sowie der Warenkorb.
   Einbinden am Ende von <body>: <script src="../gemein/swice.js"></script> (Pfad je nach Ordnertiefe).
   Menü und Fusslinks werden nur hier gepflegt; nach einer Änderung «node Recherche/produktseiten_bauen.js» ausführen.
   Warenkorb: liegt nur im Browser der Besucherin (localStorage «swice-korb-v1»), es wird nichts übertragen. */
(function () {
  "use strict";
  var MENUE = [["verlobungsringe/", "Verlobungsringe"], ["trauringe/", "Trauringe"], ["shop/index.html", "Schmuck"], ["info/steine.html", "Steinkunde"]];
  var KOLL = [["verlobungsringe/", "Verlobungsringe"], ["trauringe/", "Trauringe"], ["ringe/", "Ringe"], ["ohrschmuck/", "Ohrschmuck"], ["ketten/", "Ketten und Anhänger"], ["armbaender/", "Armbänder"], ["shop/index.html#s=moissanit", "Moissanit-Schmuck"], ["shop/index.html#s=diamant", "Labordiamant-Schmuck"], ["shop/index.html#s=farbstein", "Schmuck mit Farbsteinen"], ["shop/index.html", "Alle Stücke"], ["konfigurator/index.html", "Eigenes Stück gestalten"]];   // Fuss: feste Kategorieseiten (Recherche/produktseiten_bauen.js)
  var HILFE = [["info/fragen.html", "Fragen und Antworten"], ["info/ringgroesse.html", "Ringgrösse messen"], ["info/pflege.html", "Pflege"], ["info/geschenke.html", "Geschenkfinder"], ["info/kontakt.html", "Kontakt"], ["info/ueber.html", "Über Brillaure"]];
  var WISSEN = [["info/steine.html", "Steinkunde"], ["info/vergleich.html", "Steine vergleichen"], ["info/moissanit.html", "Moissanit"], ["info/labordiamant.html", "Laborgezüchteter Diamant"], ["info/farbsteine.html", "Farbsteine"], ["info/metalle.html", "Metalle und Vergoldung"], ["info/fassungen.html", "Fassungen"]];
  var RECHT = [["recht/agb.html", "AGB"], ["recht/versand-rueckgabe.html", "Versand und Rückgabe"], ["recht/datenschutz.html", "Datenschutz"], ["recht/impressum.html", "Impressum"]];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* Sprachumschalter. «seite» = Adresse der deutschen Seite ab «Website» (z. B. "produkt/1-x/"). Produkt- und Infoseiten gibt es in allen drei Sprachen,
     Startseite, Kollektion, Kategorien, Merkliste, Konfiguratoren, Warenkorb und Kasse über «?l=»; sonst (Rechtstexte) führt FR/EN zur Startseite der Sprache. Eingesetzt von den Buildern zwischen <!--sprache--> und <!--/sprache-->. */
  var EINE = /^(?:(?:index\.html)?(?=[?#]|$)|(?:shop|ringe|ohrschmuck|ketten|armbaender|merkliste|verlobungsringe|trauringe|konfigurator|warenkorb|kasse)\/)/;   // eine Datei für alle Sprachen, übersetzt im Browser
  function sprachen(basis, sprache, seite) {
    var alle = /^(produkt\/|info\/(?!auf-bestellung))/.test(seite), korb = EINE.test(seite);
    return "<!--sprache--><nav class='sw-sprache' aria-label='Sprache / Langue / Language'>" + [["de", "DE", "Deutsch"], ["fr", "FR", "Français"], ["en", "EN", "English"]].map(function (s) {
      var l = s[0], gleich = alle || korb || l === "de";
      var ziel = l === "de" ? seite : korb || !alle ? (korb && seite || "index.html") + "?l=" + l : l + "/" + seite;
      return '<a href="' + (basis + ziel || "./") + '" hreflang="' + l + '" lang="' + l + '" title="' + s[2] + '"' + (gleich ? " data-gleich" : "") + (l === sprache ? ' aria-current="true"' : "") + ">" + s[1] + "</a>";
    }).join("") + "</nav><!--/sprache-->";
  }
  /* Kopf und Fuss als HTML; basis = Weg zum Ordner «Website» (z. B. "../"), mitNote = false setzt die Zeile «Testfassung» davor */
  function rahmen(basis, hatNote, seite) {
    function link(e) { return "<a href='" + basis + e[0] + "'>" + esc(e[1]) + "</a>"; }
    function liste(l) { return "<ul>" + l.map(function (e) { return "<li>" + link(e) + "</li>"; }).join("") + "</ul>"; }
    return {
      gruppen: { Wissen: WISSEN, Hilfe: HILFE, Rechtliches: RECHT },   // Nachbarseiten auf den Info- und Rechtsseiten (rahmen_bauen.js)
      kopf: "<a class='sw-sprung' href='#inhalt'>Zum Inhalt</a>" + (hatNote ? "" : "<div class='prototyp' role='note'>Testfassung – es kann noch nichts bestellt werden.</div>") +
        "<div class='sw-kopf' role='banner'><div class='wrap sw-kopf-in'><a class='sw-logo' href='" + basis + "index.html' aria-label='Brillaure Startseite'><img src='" + basis + "gemein/logo/schriftzug-hell.png' alt='Brillaure' width='170' height='36'><span class='sw-slogan'>Diamonds &amp; Co.</span></a>" +
        "<nav class='sw-haupt' aria-label='Hauptmenü'>" + MENUE.map(link).join("") + "</nav>" + sprachen(basis, "de", seite || "") +
        "<nav class='sw-neben' aria-label='Suchen, Merkliste, Warenkorb'><a class='sw-ik' href='" + basis + "shop/index.html#suche' aria-label='Suchen' title='Suchen'><svg viewBox='0 0 24 24' width='20' height='20' aria-hidden='true'><circle cx='10.5' cy='10.5' r='6.5'/><path d='M15.5 15.5L21 21'/></svg></a><a class='sw-ik' href='" + basis + "merkliste/index.html' aria-label='Merkliste' title='Merkliste'><svg viewBox='0 0 24 24' width='20' height='20' aria-hidden='true'><path d='M12 20.5C5.5 15.6 3 12.2 3 8.8 3 6.1 5.1 4 7.7 4c1.7 0 3.3.9 4.3 2.4C13 4.9 14.6 4 16.3 4 18.9 4 21 6.1 21 8.8c0 3.4-2.5 6.8-9 11.7z'/></svg><b id='sw-merkzahl' hidden></b></a><a class='sw-korb' href='" + basis + "warenkorb/index.html'><span>Warenkorb</span> <b id='sw-korbzahl' data-leer>0</b></a></nav></div></div>",
      fuss: "<div class='sw-fuss' role='contentinfo'><div class='wrap sw-fuss-in'><div><h2 class='sw-marke'>Brillaure</h2><p>Schmuck mit im Labor gezüchteten Steinen. Jeder Stein wird so benannt, wie er ist.</p></div>" +
        "<div><h2>Kollektion</h2>" + liste(KOLL) + "</div><div><h2>Wissen</h2>" + liste(WISSEN) + "</div><div><h2>Hilfe</h2>" + liste(HILFE) + "</div><div><h2>Rechtliches</h2>" + liste(RECHT) + "</div>" +
        "<p class='sw-klein'>Moissanit ist ein eigener Edelstein und kein Diamant. Diamanten bei Brillaure sind laborgezüchtet; Rubin, Smaragd und Saphir sind synthetisch. Produkt- und Tragebilder sind mit KI oder als 3D-Rendering erstellt und so gekennzeichnet. © Brillaure</p></div></div>"
    };
  }
  rahmen.sprachen = sprachen;
  if (typeof module === "object" && module.exports) { module.exports = rahmen; return; }   // Aufruf aus Node (rahmen_bauen.js)
  var BASIS = new URL("../", document.currentScript.src).href;                 // Ordner «Website»
  /* ---------- Sprache auf den Seiten mit einer Datei (EINE) ----------
     Startseite, Kollektion, Warenkorb usw. gibt es nur einmal. Von fr/- und en/-Seiten aus bekommt der Verweis «?l=fr|en»; dort übersetzt derselbe Übersetzer wie in der Vorschau. */
  var PFAD = location.href.slice(BASIS.length).split(/[?#]/)[0];
  var SPRACHE = (/[?&]l=(de|en|fr)(&|$)/.exec(location.search) || /^(en|fr)\//.exec(PFAD) || [])[1];
  // Sprache für diesen Tab merken, damit auch Links ohne «?l=» in der Sprache bleiben.
  // Eine deutsche Produkt- oder Infoseite (Übersetzung vorhanden, also bewusst deutsch) beendet das.
  try {
    if (SPRACHE) sessionStorage.setItem("swice-sprache", SPRACHE);
    else if (/^(produkt\/|info\/(?!auf-bestellung))/.test(PFAD)) sessionStorage.removeItem("swice-sprache");
    else SPRACHE = sessionStorage.getItem("swice-sprache");
  } catch (e) {}
  if (SPRACHE === "en" || SPRACHE === "fr") {
    var merke = function (e) {
      var a = e.target.closest && e.target.closest("a[href]"); if (!a || a.closest(".sw-sprache") || a.href.indexOf(BASIS) !== 0 || a.getAttribute("href").charAt(0) === "#") return;
      var p = a.href.slice(BASIS.length);
      if (EINE.test(p)) { if (!a.search) a.search = "?l=" + SPRACHE; }
      else { var m = /^(?:(?:en|fr)\/)?((?:produkt\/|info\/(?!auf-bestellung)).*)$/.exec(p); if (m && p !== SPRACHE + "/" + m[1]) a.href = BASIS + SPRACHE + "/" + m[1]; }
    };
    ["pointerdown", "click"].forEach(function (t) { document.addEventListener(t, merke, true); });
    if (EINE.test(location.href.slice(BASIS.length))) {
      window.SWICE_KORBSEITE = SPRACHE; document.documentElement.lang = SPRACHE;
      // erst zeigen, wenn übersetzt ist (kein Aufblitzen der deutschen Texte); spätestens nach 1,5 s oder bei einem Ladefehler
      var zeig = function () { document.body.style.visibility = ""; }; document.body.style.visibility = "hidden"; setTimeout(zeig, 1500);
      ["seiten", SPRACHE].forEach(function (n) {
        var us = document.createElement("script"); us.async = false; us.src = BASIS + SPRACHE + "/" + n + ".js"; us.onerror = zeig;
        if (n === SPRACHE) us.onload = function () {
          var h = document.querySelector("h1"), neu = window.SWICE_T && window.SWICE_T(document.title);
          if (neu) document.title = neu !== document.title || !h ? neu : "Brillaure – " + window.SWICE_T(h.textContent);
          if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", zeig); else zeig();
        };
        document.head.appendChild(us);
      });
    }
  }
  /* ---------- Warenkorb ---------- */
  var SCHLUESSEL = "swice-korb-v1";
  // Einträge prüfen: alte oder veränderte Daten im Browser dürfen Warenkorb und Kasse nicht stören
  function gut(x) { return x && typeof x === "object" && typeof x.name === "string" && typeof x.link === "string" && Array.isArray(x.zeilen) && x.zeilen.every(function (z) { return Array.isArray(z) && z.length === 2; }); }
  function putze(x) { var m = parseInt(x.menge, 10); x.menge = m >= 1 && m <= 9 ? m : 1; x.preis = typeof x.preis === "number" && isFinite(x.preis) && x.preis > 0 ? x.preis : null; x.ab = !!x.ab; return x; }
  function lies() { try { var l = JSON.parse(localStorage.getItem(SCHLUESSEL) || "[]"); return Array.isArray(l) ? l.filter(gut).map(putze) : []; } catch (e) { return []; } }
  function schreibe(l) { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(l)); } catch (e) { return false; } zeigeZahl(); document.dispatchEvent(new CustomEvent("swice-korb")); return true; }
  var KORB = window.SWICE_KORB = {
    basis: BASIS,
    lies: lies,
    // posten: { nr, name, link (Adresse der Produktseite mit Auswahl, relativ zu «Website»), zeilen [[Titel, Wert]], preis (CHF oder null), ab (true = «ab»-Preis), bild }
    lege: function (posten) {
      var l = lies(), k = posten.link + "|" + JSON.stringify(posten.zeilen), da = l.filter(function (x) { return x.link + "|" + JSON.stringify(x.zeilen) === k; })[0];
      if (da) { da.menge = Math.min(9, (da.menge || 1) + 1); da.preis = posten.preis; da.ab = posten.ab; } else { posten.menge = 1; l.push(posten); }
      return schreibe(l);
    },
    menge: function (i, n) { var l = lies(); if (!l[i]) return; l[i].menge = Math.max(1, Math.min(9, n)); schreibe(l); },
    entferne: function (i) { var l = lies(); l.splice(i, 1); schreibe(l); },
    anzahl: function () { return lies().reduce(function (s, x) { return s + (x.menge || 1); }, 0); },
    summe: function () { var l = lies(); return { chf: l.reduce(function (s, x) { return s + (x.preis || 0) * (x.menge || 1); }, 0), offen: l.some(function (x) { return !x.preis; }), ab: l.some(function (x) { return x.ab; }) }; },
    // Entscheid Dillon 23.12.2026 (B14): Versand CHF 9.–, kostenlos ab CHF 100.– Zwischensumme
    versand: function (chf) { return chf >= 100 ? 0 : 9; },
    pfad: function (adresse) { var u = new URL(adresse, document.baseURI).href; return u.indexOf(BASIS) === 0 ? u.slice(BASIS.length) : u; }
  };
  function zeigeZahl() { var b = document.getElementById("sw-korbzahl"); if (!b) return; var n = KORB.anzahl(); b.textContent = n; if (n) b.removeAttribute("data-leer"); else b.setAttribute("data-leer", ""); b.parentNode.setAttribute("aria-label", "Warenkorb, " + n + (n === 1 ? " Stück" : " Stücke")); }
  function zeigeMerkzahl() {
    var b = document.getElementById("sw-merkzahl"), n = 0; if (!b) return;
    try { n = JSON.parse(localStorage.getItem("swice-merk-v1") || "[]").length || 0; } catch (e) {}
    b.textContent = n; b.hidden = !n; b.parentNode.setAttribute("aria-label", "Merkliste, " + n + (n === 1 ? " Stück" : " Stücke"));
  }
  document.addEventListener("swice-merk", zeigeMerkzahl);
  window.addEventListener("storage", function (e) { if (e.key === "swice-merk-v1") { zeigeMerkzahl(); if (window.SWICE_KARTE) window.SWICE_KARTE.zeigeMerk(); } });
  window.addEventListener("storage", function (e) { if (e.key === SCHLUESSEL) { zeigeZahl(); document.dispatchEvent(new CustomEvent("swice-korb")); } });

  /* Testadressen (swice.ch, localhost) sollen nicht in Suchmaschinen erscheinen; auf brillaure.ch entfällt das von selbst */
  if (!/(^|\.)brillaure\.ch$/.test(location.hostname) && !document.querySelector("meta[name=robots]")) { var mr = document.createElement("meta"); mr.name = "robots"; mr.content = "noindex"; document.head.appendChild(mr); }

  /* ---------- Kopf und Fuss ----------
     Stehen fest im HTML jeder Seite (eingesetzt von Recherche/rahmen_bauen.js aus rahmen() unten), damit Menü und
     Impressum auch ohne JavaScript da sind. Fehlen sie (neue Seite, noch nicht gebaut), werden sie hier erzeugt. */
  if (!document.querySelector(".sw-kopf")) {
    var r = rahmen(BASIS, !!document.querySelector(".prototyp")), d = document.createElement("div"); d.innerHTML = r.kopf;
    var nach = document.querySelector(".prototyp"); while (d.lastChild) document.body.insertBefore(d.lastChild, nach ? nach.nextSibling : document.body.firstChild);
    d.innerHTML = r.fuss; document.body.appendChild(d.firstChild);
  }
  var hierher = location.href.split("#")[0].split("?")[0].replace(/index\.html$/, "");
  /* Sprachumschalter: Auswahl (#…) mitnehmen; «DE» beendet die gemerkte Sprache; Warenkorb/Kasse markieren die gezeigte Sprache. Der Warenkorb liegt im Browser und bleibt. */
  var us2 = document.querySelector(".sw-sprache");
  if (us2) {
    if (window.SWICE_KORBSEITE) Array.prototype.forEach.call(us2.children, function (a) { if (a.hreflang === window.SWICE_KORBSEITE) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    ["pointerdown", "click"].forEach(function (t) { us2.addEventListener(t, function (e) {
      var a = e.target.closest("a"); if (!a) return;
      if (a.hasAttribute("data-gleich") && location.hash) a.hash = location.hash;
      if (a.hreflang === "de") try { sessionStorage.removeItem("swice-sprache"); } catch (x) {}
    }); });
  }
  var nb = document.querySelector(".nachbar"), na = nb && nb.querySelector("[aria-current]"); if (na) nb.scrollLeft = na.offsetLeft - 16;   // Handy: Leiste zur aktiven Seite rollen
  Array.prototype.forEach.call(document.querySelectorAll(".sw-kopf a, .sw-fuss a"), function (l) { if (!l.closest(".sw-sprache") && l.getAttribute("href").indexOf("#") < 0 && l.href.replace(/index\.html$/, "") === hierher) l.setAttribute("aria-current", "page"); });
  /* Sprunglink für Tastatur und Vorlesegeräte */
  var ziel = document.getElementById("inhalt") || document.querySelector("main, [role=main]"), sp = document.querySelector(".sw-sprung");
  if (ziel && sp) { if (!ziel.id) ziel.id = "inhalt"; ziel.tabIndex = -1; sp.addEventListener("click", function (e) { e.preventDefault(); ziel.focus(); ziel.scrollIntoView(); }); }
  /* Symbol für den Browser-Tab (Zeichen: Stein mit S) */
  if (!document.querySelector("link[rel=icon]")) [["icon", "symbol-32.png"], ["apple-touch-icon", "symbol-180.png"]].forEach(function (s) { var l = document.createElement("link"); l.rel = s[0]; l.href = BASIS + "gemein/logo/" + s[1]; document.head.appendChild(l); });
  zeigeZahl(); zeigeMerkzahl();
})();
