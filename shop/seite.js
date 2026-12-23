/* Brillaure – Skript der Seite shop/index.html (ausgelagert, damit der Server Inline-Skripte verbieten kann) */
/* Kollektion: Kategorie-Reiter, Filter, Sortierung und Suche. Der Zustand steht in der Adresse (z. B. #f=ring&g=herren&o=auf),
   damit «Zurück» und geteilte Links dieselbe Ansicht zeigen. Alte Links #f=damen|herren|cool gelten weiter. */
(function () {
  "use strict";
  var P = window.SWICE_PRODUKTE;
  var KAT = [["", "Alle Arten"], ["ring", "Ringe"], ["ohr", "Ohrschmuck"], ["kette", "Ketten und Anhänger"], ["arm", "Armbänder"]];
  var ARTEN = { ring: ["ring"], ohr: ["ohrstecker", "creole"], kette: ["tenniskette", "cubankette", "anhaenger"], arm: ["tennisarmband", "cubanarmband", "armreif"] };
  var FILTER = [["g", "Für", [["", "Alle"], ["damen", "Damen"], ["herren", "Herren"]]], ["p", "Preis", [["", "Alle"], ["0-100", "bis CHF 100"], ["100-200", "CHF 100 bis 200"], ["200-500", "CHF 200 bis 500"], ["500-", "ab CHF 500"]]], ["c", "Steinfarbe", [["", "Alle"], ["farblos", "Farblos"], ["rot", "Rot"], ["gruen", "Grün"], ["blau", "Blau"], ["rosa", "Rosa"], ["gelb", "Gelb"], ["schwarz", "Schwarz"]]], ["m", "Metallfarbe", [["", "Alle"], ["weiss", "Silber / Weissgold"], ["gelb", "Gelbgold"], ["rose", "Roségold"]]], ["a", "Machart", [["", "Alle"], ["solitär", "Solitär"], ["halo", "Halo"], ["tennis", "Tennis"], ["pavé", "Pavé"], ["zarge", "Zarge"]]], ["t", "Stil", [["", "Alle"], ["klassisch", "Klassisch"], ["cool", "Ausgefallen"]]]];
  // Stein-Bereiche: einzeln (eigene Adresse #s=…) oder alles zusammen; eigene Knopfreihe statt Filter, «Filter zurücksetzen» lässt den Bereich stehen
  var WELT = [["", "Alle Steine", "Moissanit, laborgezüchtete Diamanten und synthetische Farbsteine zusammen."], ["moissanit", "Moissanit", "Moissanit ist ein eigener Edelstein und kein Diamant."], ["diamant", "Labordiamant", "Laborgezüchtete Diamanten."], ["farbstein", "Farbsteine", "Rubin, Smaragd und Saphir, synthetisch hergestellt."]];
  var Z = { f: "", g: "", s: "", c: "", m: "", a: "", t: "", o: "", q: "", p: "" };
  P.forEach(window.SWICE_KARTE.bereite);
  // Suche und Sortierung kennen auch die Namen in der gezeigten Sprache (FR/EN)
  function nameHier(p) { return window.SWICE_T ? window.SWICE_T(p.name) : p.name; }
  function suchtext(p) { if (!window.SWICE_T) return p._such; return p._suchHier || (p._suchHier = p._such + " " + window.SWICE_KARTE.glatt([nameHier(p), window.SWICE_T(p._metall), window.SWICE_T(p._stein)].join(" "))); }
  function passt(p, ohneKat, ohneWelt) {
    if (!ohneKat && Z.f && ARTEN[Z.f].indexOf(p.auswahl.art) < 0) return false;
    if (Z.g && p.gruppe !== Z.g && p.gruppe !== "unisex") return false;
    if (!ohneWelt && Z.s && (Z.s === "farbstein" ? ["rubin", "smaragd", "saphir"].indexOf(p.auswahl.stein) < 0 : p.auswahl.stein !== Z.s)) return false;
    if (Z.c && [p.auswahl.farbe].concat((p.varianten || {}).farbe || []).indexOf(Z.c) < 0) return false;
    if (Z.p && !window.SWICE_KARTE.imPreis(p, Z.p)) return false;
    if (Z.m && p._toene.indexOf(Z.m) < 0) return false;
    if (Z.a && p.name.toLowerCase().indexOf(Z.a) < 0) return false;   // Machart steht seit dem Namensschema vom 12.12.2026 im Namen
    if (Z.t && (Z.t === "cool") !== !!p.cool) return false;
    if (Z.q && window.SWICE_KARTE.glatt(Z.q).split(/\s+/).some(function (w) { return suchtext(p).indexOf(w) < 0; })) return false;
    return true;
  }
  function aktive() { return ["g", "p", "c", "m", "a", "t", "q"].filter(function (k) { return Z[k]; }).length; }
  function zeige() {
    document.getElementById("welt").innerHTML = WELT.map(function (w) {
      var n = P.filter(function (p) { var s = Z.s; Z.s = w[0]; var ok = passt(p, false); Z.s = s; return ok; }).length;
      return "<button type='button' data-s='" + w[0] + "' aria-pressed='" + (Z.s === w[0]) + "'>" + w[1] + "<small>" + n + "</small></button>";
    }).join("");
    document.getElementById("welt-text").textContent = (WELT.filter(function (w) { return w[0] === Z.s; })[0] || WELT[0])[2];
    document.getElementById("kat").innerHTML = KAT.map(function (k) {
      var n = P.filter(function (p) { return passt(p, true) && (!k[0] || ARTEN[k[0]].indexOf(p.auswahl.art) >= 0); }).length;
      return "<button type='button' data-f='" + k[0] + "' aria-pressed='" + (Z.f === k[0]) + "'>" + k[1] + "<small>" + n + "</small></button>";
    }).join("");
    document.getElementById("o").value = Z.o;
    document.getElementById("gruppen").innerHTML = FILTER.map(function (g) { return "<fieldset><legend>" + g[1] + "</legend>" + g[2].map(function (w) { return "<button type='button' data-k='" + g[0] + "' data-v='" + w[0] + "' aria-pressed='" + (Z[g[0]] === w[0]) + "'>" + w[1] + "</button>"; }).join("") + "</fieldset>"; }).join("");
    var q = document.getElementById("q"); if (document.activeElement !== q) q.value = Z.q;
    var liste = P.filter(function (p) { return passt(p); });
    if (Z.o === "auf") liste.sort(function (a, b) { return a._ab - b._ab; });
    else if (Z.o === "ab") liste.sort(function (a, b) { return b._ab - a._ab; });
    else if (Z.o === "name") liste.sort(function (a, b) { return nameHier(a).localeCompare(nameHier(b), document.documentElement.lang); });
    var n = aktive();
    document.getElementById("anzahl").innerHTML = liste.length + (liste.length === 1 ? " Stück" : " Stücke") + (n ? " · <button type='button' class='sw-link' id='zurueck'>Filter zurücksetzen</button>" : "");
    document.getElementById("filterknopf").textContent = "Filter" + (n ? " (" + n + ")" : "");
    var gross = !n && !Z.f && !Z.o && !Z.s, gi = document.getElementById("gitter"); gi.classList.toggle("erst-gross", gross);   // ganze Kollektion: erstes Stück gross
    gi.innerHTML = liste.length ? liste.map(function (p) { return window.SWICE_KARTE.html(p, "../", Z.m, gross && p === liste[0]); }).join("") : "<div class='leer' style='grid-column:1/-1'><p>Zu dieser Auswahl gibt es kein Stück.</p><button type='button' class='sw-btn zweit' id='zurueck2'>Filter zurücksetzen</button></div>";
  }
  function inAdresse() {
    var h = Object.keys(Z).filter(function (k) { return Z[k]; }).map(function (k) { return k + "=" + encodeURIComponent(Z[k]); }).join("&");
    try { history.replaceState(null, "", h ? "#" + h : location.pathname + location.search); } catch (x) {}
  }
  function ausAdresse() {
    Object.keys(Z).forEach(function (k) { Z[k] = ""; });
    location.hash.replace(/^#/, "").split("&").forEach(function (t) { var i = t.indexOf("="); if (i > 0 && Z.hasOwnProperty(t.slice(0, i))) try { Z[t.slice(0, i)] = decodeURIComponent(t.slice(i + 1)); } catch (x) {} });
    if (Z.f === "damen" || Z.f === "herren") { Z.g = Z.f; Z.f = ""; }   // alte Links
    if (Z.f === "cool") { Z.t = "cool"; Z.f = ""; }
    if (Z.f && !Object.prototype.hasOwnProperty.call(ARTEN, Z.f)) Z.f = "";
    if (!/^\d+-\d*$/.test(Z.p)) Z.p = "";
    if (!WELT.some(function (w) { return w[0] === Z.s; })) Z.s = "";
    zeige();
    if (location.hash === "#suche") {   // Lupe im Kopf
      document.getElementById("felder").classList.add("offen"); document.getElementById("filterknopf").setAttribute("aria-expanded", true);
      window.scrollTo(0, 0); document.getElementById("q").focus(); inAdresse();
    }
  }
  function leeren() { ["g", "p", "c", "m", "a", "t", "q"].forEach(function (k) { Z[k] = ""; }); document.getElementById("q").value = ""; inAdresse(); zeige(); var a = document.getElementById("anzahl"); a.tabIndex = -1; a.focus(); }
  document.getElementById("kat").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-f]"); if (!b) return; Z.f = b.getAttribute("data-f"); inAdresse(); zeige();
    var n = document.querySelector("#kat [data-f='" + Z.f + "']"); if (n) n.focus();
  });
  document.getElementById("welt").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-s]"); if (!b) return; Z.s = b.getAttribute("data-s"); inAdresse(); zeige();
    var n = document.querySelector("#welt [data-s='" + Z.s + "']"); if (n) n.focus();
  });
  document.getElementById("o").addEventListener("change", function (e) { Z.o = e.target.value; inAdresse(); zeige(); });
  document.getElementById("gruppen").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-k]"); if (!b) return; var k = b.getAttribute("data-k"), v = b.getAttribute("data-v"); Z[k] = v; inAdresse(); zeige();
    var n = document.querySelector("#gruppen [data-k='" + k + "'][data-v='" + v + "']"); if (n) n.focus();
  });
  document.getElementById("q").addEventListener("input", function (e) { Z.q = e.target.value.trim(); inAdresse(); zeige(); });
  document.addEventListener("click", function (e) { if (e.target.id === "zurueck" || e.target.id === "zurueck2") leeren(); });
  document.getElementById("filterknopf").addEventListener("click", function () {
    var f = document.getElementById("felder"), offen = f.classList.toggle("offen"); this.setAttribute("aria-expanded", offen);
  });
  window.addEventListener("hashchange", ausAdresse);
  ausAdresse();
})();
