/* Brillaure – Skript der Seite konfigurator/index.html (ausgelagert, damit der Server Inline-Skripte verbieten kann) */
(function () {
  "use strict";
  var D = window.SWICE_KONFIG;
  var S = { art: "ohrstecker", metall: "silber925", stein: "moissanit", farbe: "farblos", form: "rund", fassung: "krappen4",
            karat: 1, mm: 3, laenge: 17, stein2: "", farbe2: "", ring: 54, gravur: "", text: "S" };

  var EIGEN = false;   // Name/Buchstabe selbst eingegeben? Sonst gilt der Text aus produkte.js nur als Preisbeispiel und kommt nicht in den Warenkorb
  var PR = null;   // Produkt-Modus (#p=Nr): feste Auswahl aus produkte.js, nur die erlaubten Varianten sind wählbar
  function finde(liste, id) { for (var i = 0; i < liste.length; i++) if (String(liste[i].id) === String(id)) return liste[i]; return null; }
  /* Name/Buchstabe: gefertigt werden nur A–Z und 0–9 (ein Buchstabe: nur A–Z). Nichts fällt still weg: Akzente werden sichtbar ohne Akzent gezeigt, alles andere sperrt mit Meldung. */
  var ROH = "";   // genau das, was eingegeben wurde
  var LG = (/^(en|fr)/.exec(document.documentElement.lang) || ["de"])[0];
  var HINWEIS = {
    de: { akzent: "Akzente werden ohne Akzent gefertigt: «{roh}» wird als «{x}» gefertigt.", fremd: "Nicht möglich: {z}. Erlaubt sind nur die Buchstaben A–Z und die Ziffern 0–9.", fremd1: "Nicht möglich: {z}. Erlaubt sind nur die Buchstaben A–Z.", lang: "Zu lang: höchstens {n} Zeichen.", lang1: "Nur ein Buchstabe (A–Z) ist möglich.", leer: "Leerzeichen" },
    en: { akzent: "Only A–Z and 0–9 are possible, accents are not made: “{roh}” will be made as “{x}”.", fremd: "Not possible: {z}. Only the letters A–Z and the digits 0–9 are allowed.", fremd1: "Not possible: {z}. Only the letters A–Z are allowed.", lang: "Too long: {n} characters at most.", lang1: "Only one letter (A–Z) is possible.", leer: "space" },
    fr: { akzent: "Seuls les caractères A–Z et 0–9 sont possibles, sans accents : « {roh} » sera réalisé « {x} ».", fremd: "Impossible : {z}. Seules les lettres A–Z et les chiffres 0–9 sont admis.", fremd1: "Impossible : {z}. Seules les lettres A–Z sont admises.", lang: "Trop long : {n} caractères au maximum.", lang1: "Une seule lettre (A–Z) est possible.", leer: "espace" }
  };
  function pruefText(eingabe) {
    var max = textMax(), W = HINWEIS[LG], roh = String(eingabe).normalize("NFC").trim(), erlaubt = max === 1 ? /^[A-Z]+$/ : /^[A-Z0-9]+$/, x = "", fremd = [], geaendert = false;
    Array.from(roh).forEach(function (z) {
      var g = z.toUpperCase(), b = g.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (erlaubt.test(b)) { x += b; if (b !== g || z === "ß") geaendert = true; return; }
      var n = /\s/.test(z) ? W.leer : "«" + z + "»"; if (fremd.indexOf(n) < 0) fremd.push(n);
    });
    var fehler = fremd.length ? (max === 1 ? W.fremd1 : W.fremd).replace("{z}", function () { return fremd.join(", "); }) : x.length > max ? (max === 1 ? W.lang1 : W.lang.replace("{n}", max)) : "";
    return { text: x, fehler: fehler, hinweis: fehler || (geaendert ? W.akzent.replace("{roh}", function () { return roh; }).replace("{x}", x) : "") };
  }
  function textHinweis(t, fehl) {   // direkt unter dem Feld; Fehler rot
    var h = document.getElementById("text-hinweis"), f = document.getElementById("text"); if (!h) return;
    h.textContent = t; h.hidden = !t; h.className = "text-hinweis" + (fehl ? " fehl" : "");
    if (fehl) f.setAttribute("aria-invalid", "true"); else f.removeAttribute("aria-invalid");
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function zahl(n) { return String(n).replace(".", ","); }

  /* Steinformen und Verteilung: formen.js, auch von verlobungsringe/ genutzt */
  var F = window.SWICE_FORMEN, FORM = F.FORM, kurve = F.kurve, skal = F.skal, umfang = F.umfang, verteile = F.verteile, krappenPunkte = F.krappen, mmAusKarat = F.mmAusKarat;
  var SCHATTEN = [["#fff", .5], ["#000", .14], ["#fff", .18], ["#000", .3], ["#fff", .34], ["#000", .06], ["#fff", .08], ["#000", .22]];
  function pkt(a) { return a.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  // Stein von oben, Mittelpunkt 0/0
  function stein(form, hex, r, einfach) {
    var o = FORM[form] || FORM.rund, P = skal(o, r), T = skal(o, r * 0.52), n = o.length, s = "";
    s += '<polygon points="' + pkt(P) + '" fill="' + hex + '"/>';
    if (!einfach) {
      var schritt = n >= 32 ? 2 : 1;
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n, sh = SCHATTEN[Math.floor(i / schritt) % SCHATTEN.length];
        s += '<polygon points="' + pkt([P[i], P[j], T[j], T[i]]) + '" fill="' + sh[0] + '" fill-opacity="' + sh[1] + '"/>';
      }
      s += '<polygon points="' + pkt(skal(o, r * 0.78)) + '" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".6"/>';
    }
    s += '<polygon points="' + pkt(T) + '" fill="#fff" fill-opacity="' + (einfach ? .42 : .3) + '"/>';
    s += '<polygon points="' + pkt(P) + '" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".7"/>';
    return s;
  }
  // Einzelstein mit Fassung
  function gefasst(form, hex, r, fassung) {
    var o = FORM[form] || FORM.rund, s = "";
    if (fassung === "zarge") {
      s += '<polygon points="' + pkt(skal(o, r * 1.2)) + '" fill="url(#met)" stroke="#000" stroke-opacity=".25" stroke-width=".6"/>' + stein(form, hex, r);
    } else if (fassung === "halo") {
      var rs = Math.max(2.2, r * 0.14), bahn = skal(o, r * 1.2 + rs * 0.6), m = Math.max(8, Math.round(umfang(bahn) / (rs * 2.1)));
      s += '<polygon points="' + pkt(skal(o, r * 1.2 + rs * 2)) + '" fill="url(#met)" stroke="#000" stroke-opacity=".25" stroke-width=".6"/>';
      verteile(bahn, m).forEach(function (p) { s += '<g transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')">' + stein("rund", "#eef4fa", rs, true) + '</g>'; });
      s += '<polygon points="' + pkt(skal(o, r * 1.06)) + '" fill="url(#met)"/>' + stein(form, hex, r);
    } else {
      s += '<polygon points="' + pkt(skal(o, r * 1.07)) + '" fill="url(#met)"/>' + stein(form, hex, r);
      krappenPunkte(form, fassung === "krappen6" ? 6 : 4).forEach(function (p) {
        s += '<circle cx="' + (p[0] * r).toFixed(1) + '" cy="' + (p[1] * r).toFixed(1) + '" r="' + (r * 0.13).toFixed(1) + '" fill="url(#met)" stroke="#000" stroke-opacity=".3" stroke-width=".5"/>';
      });
    }
    return s;
  }
  function g(x, y, inhalt, dreh) { return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' + (dreh ? ' rotate(' + dreh.toFixed(1) + ')' : '') + '">' + inhalt + '</g>'; }

  /* ---------- Zustand ---------- */
  function art() { return finde(D.arten, S.art); }
  function steinDef(id) { return finde(D.steine, id || S.stein); }
  function farbe(steinId, farbId) { var st = steinDef(steinId); return finde(st.farben, farbId) || st.farben[0]; }
  function steinName(steinId, farbId) { var st = steinDef(steinId), f = farbe(steinId, farbId); return st.anzeige + (st.farben.length > 1 ? ", " + f.name : ""); }
  function anzahlSteine() {
    var a = art();
    if (a.masse === "reif") { var nr = Math.floor(2 * Math.PI * (S.mm / 2 + a.reif.dicke) / (2 * a.reif.stein * 1.08)); return S.fassung === "halb" ? Math.floor(nr / 2) + 1 : nr; }
    if (a.masse === "glied") return Math.floor(S.laenge * 10 / (0.85 * S.mm));
    var n = Math.floor(S.laenge * 10 / (S.mm + 0.2)); return S.fassung === "riviere" ? Math.round(n / 1.15) : n;   // Rivière: im Mittel 1,15-fach breite Steine
  }   // bei Cuban: Anzahl Glieder
  function istRaster() { var a = art(); return !!(a && a.raster && a.raster.indexOf(S.fassung) >= 0); }   // Kreuz, Buchstaben: ohne Form- und Grössenwahl
  // Zellen (Spalte, Reihe) für Kreuz oder Text; gleich wie raster_zellen() in teile_bauen.py
  function rasterZellen() {
    if (S.fassung === "kreuz") { var k = []; for (var j = 0; j < 8; j++) k.push([0, j]); [-2, -1, 1, 2].forEach(function (i) { k.push([i, 2]); }); return k; }
    var z = [], x0 = 0;
    S.text.split("").forEach(function (ch) { var gl = D.schrift[ch]; if (!gl) return; gl.forEach(function (reihe, j) { for (var i = 0; i < reihe.length; i++) if (reihe.charAt(i) === "#") z.push([x0 + i, j]); }); x0 += 6; });
    return z.length ? z : [[0, 0]];
  }
  function textMax() { return (PR && PR.textMax) || D.textMax; }   // Zeichenzahl: je Stück (z. B. ein Buchstabe) oder allgemein
  function pruefe() {
    if (!finde(D.arten, S.art)) S.art = D.arten[0].id;
    if (!finde(D.metalle, S.metall)) S.metall = D.metalle[0].id;
    if (!finde(D.steine, S.stein)) S.stein = D.steine[0].id;
    S.farbe = farbe(S.stein, S.farbe).id;
    if (!finde(D.formen, S.form)) S.form = D.formen[0].id;
    var a = art();
    if (a.fassungen.indexOf(S.fassung) < 0) S.fassung = a.fassungen[0];
    S.karat = D.karat.indexOf(+S.karat) < 0 ? 1 : +S.karat;
    var br = a.breiten || D.steinbreiten; S.mm = br.indexOf(+S.mm) < 0 ? br[Math.min(1, br.length - 1)] : +S.mm;
    if (a.ohneForm) S.form = "rund";
    S.ring = D.ringgroessen.indexOf(+S.ring) < 0 ? 54 : +S.ring;
    if (a.laengen) S.laenge = a.laengen.indexOf(+S.laenge) < 0 ? a.laengen[Math.floor(a.laengen.length / 2)] : +S.laenge;
    if (a.masse !== "mm" || !finde(D.steine, S.stein2)) { S.stein2 = ""; S.farbe2 = ""; } else S.farbe2 = farbe(S.stein2, S.farbe2).id;
    if (S.art !== "ring") S.gravur = "";
    if (istRaster()) S.form = "rund";
    S.text = String(S.text || "").toUpperCase().replace(textMax() === 1 ? /[^A-Z]/g : /[^A-Z0-9]/g, "").slice(0, textMax()) || "S";
    S.gravur = String(S.gravur || "").slice(0, D.gravurMax);
    // Produktseite: gibt es die gewählte Farbe zu dieser Breite nicht, auf die erste lieferbare wechseln
    if (PR && PR.nur) { var er = PR.nur.erlaubt[String(S[PR.nur.von])]; if (er && er.indexOf(String(S[PR.nur.key])) < 0) S[PR.nur.key] = er[0]; }
  }
  var PREIS_AB = false, PREIS_LISTE = true;
  // Richtpreis für jede Auswahl aus preise.js: auf Produktseiten aus der Preistabelle, sonst auf Anfrage
  function preis() {
    PREIS_AB = false;
    if (PR) { var r = window.SWICE_PREIS.produkt(PR, S, OPT, D); PREIS_LISTE = r.gelistet; PREIS_AB = !!PR.preisAb; return r.chf; }   // preisAb: Preis hängt an etwas, das nicht wählbar ist (Gesamtgewicht)
    PREIS_LISTE = false;
    return window.SWICE_PREIS.rund(window.SWICE_PREIS.modell(S, D));
  }

  /* ---------- Vorschau ---------- */
  function zeichne() {
    var m = finde(D.metalle, S.metall), hex = farbe(S.stein, S.farbe).hex, a = art(), s = "";
    s += '<defs><linearGradient id="met" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + m.hell + '"/><stop offset=".5" stop-color="' + m.farbe + '"/><stop offset="1" stop-color="' + m.dunkel + '"/></linearGradient></defs>';
    if (S.art === "ohrstecker") {
      var r = 36 * Math.pow(S.karat, 1 / 3);
      if (S.fassung === "cluster") [118, 302].forEach(function (cx) { for (var q = 0; q < 7; q++) s += g(cx + (q < 6 ? 30 * Math.cos(q * Math.PI / 3) : 0), 170 + (q < 6 ? 30 * Math.sin(q * Math.PI / 3) : 0), gefasst("rund", hex, 12.5, "zarge")); });
      else s += g(118, 170, gefasst(S.form, hex, r, S.fassung)) + g(302, 170, gefasst(S.form, hex, r, S.fassung));
    } else if (S.art === "anhaenger") {
      if (istRaster()) rasterZellen().forEach(function (zl, i, alle) { var cs = alle.map(function (q) { return q[0]; }), cm = (Math.min.apply(null, cs) + Math.max.apply(null, cs)) / 2, d = Math.min(30, 330 / (Math.max.apply(null, cs) - Math.min.apply(null, cs) + 2)); s += g(210 + (zl[0] - cm) * d, 70 + zl[1] * d, gefasst("rund", hex, d * 0.42, "zarge")); });
      else s += g(210, 175, gefasst(S.form, hex, 46 * Math.pow(S.karat, 1 / 3), S.fassung));
    } else if (a.masse === "reif") {
      var cr = S.art === "creole";
      (cr ? [112, 308] : [210]).forEach(function (cx) {
        var R = cr ? 72 : 122, nn = cr ? 22 : 46, rz = Math.PI * R / nn * 0.86;
        s += '<circle cx="' + cx + '" cy="172" r="' + R + '" fill="none" stroke="url(#met)" stroke-width="' + (rz * 2.7).toFixed(1) + '"/>';
        for (var i = 0; i < nn; i++) { var w = 2 * Math.PI * i / nn; if (S.fassung === "halb" && Math.cos(w) < -0.02) continue; s += g(cx + R * Math.sin(w), 172 - R * Math.cos(w), stein("rund", hex, rz, true)); }
      });
    } else if (S.art === "ring") {
      var rr = 23 * Math.pow(S.karat, 1 / 3), cy = 218, R = 96, ky = cy - R - rr * 0.45, fass = S.fassung;
      s += '<circle cx="210" cy="' + cy + '" r="' + R + '" fill="none" stroke="url(#met)" stroke-width="13"/>';
      s += '<circle cx="210" cy="' + cy + '" r="' + (R - 6.5) + '" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".8"/>';
      if (fass === "pave") {
        for (var k = -3; k <= 3; k++) { if (!k) continue; var w = (-90 + k * 12 + (k > 0 ? 8 : -8)) * Math.PI / 180; s += g(210 + R * Math.cos(w), cy + R * Math.sin(w), stein("rund", "#eef4fa", 4.6, true)); }
      }
      if (fass === "trilogie") {
        s += g(210 - rr * 1.75, ky + rr * 0.42, gefasst(S.form, hex, rr * 0.6, "krappen4")) + g(210 + rr * 1.75, ky + rr * 0.42, gefasst(S.form, hex, rr * 0.6, "krappen4"));
      }
      s += g(210, ky, gefasst(S.form, hex, rr, fass === "siegel" || fass === "breit" ? "zarge" : (["krappen4", "krappen6", "zarge", "halo"].indexOf(fass) < 0 ? "krappen4" : fass)));
      if (S.gravur) s += '<text x="210" y="' + (cy + 8) + '" text-anchor="middle" font-size="15" font-style="italic" fill="' + m.farbe + '" font-family="Georgia, serif">' + esc(S.gravur) + '</text>';
    } else {
      var kette = S.art === "tenniskette";
      var bahn = kurve(function (t) {
        if (!kette) return [210 + 150 * Math.sin(t), 172 - 112 * Math.cos(t)];
        var b = 0.62 + 0.38 * (1 - Math.cos(t)) / 2; return [210 + 128 * b * Math.sin(t), 172 - 140 * Math.cos(t)];
      }, 240);
      var n = anzahlSteine(), mz = Math.min(n, 84); if (S.stein2 && mz % 2) mz--;
      var P = verteile(bahn, mz), rs = umfang(bahn) / mz / 2 * 0.9, hex2 = S.stein2 ? farbe(S.stein2, S.farbe2).hex : hex;
      s += '<polygon points="' + pkt(bahn) + '" fill="none" stroke="url(#met)" stroke-width="' + (rs * 1.5).toFixed(1) + '" stroke-linejoin="round"/>';
      P.forEach(function (p, i) {
        var inh = (S.fassung === "zarge" ? '<circle r="' + (rs * 1.12).toFixed(1) + '" fill="url(#met)" stroke="#000" stroke-opacity=".25" stroke-width=".4"/>' : "") + stein(S.form, i % 2 ? hex2 : hex, rs * (S.fassung === "zarge" ? 0.86 : 0.98), rs < 7);
        s += g(p[0], p[1], inh, p[2] * 180 / Math.PI);
      });
      if (S.fassung !== "zarge") P.forEach(function (p, i) {
        var q = P[(i + 1) % P.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = -Math.sin(p[2]), ny = Math.cos(p[2]);
        [-1, 1].forEach(function (v) { s += '<circle cx="' + (mx + nx * rs * 0.72 * v).toFixed(1) + '" cy="' + (my + ny * rs * 0.72 * v).toFixed(1) + '" r="' + Math.max(0.9, rs * 0.2).toFixed(1) + '" fill="' + m.hell + '"/>'; });
      });
    }
    document.getElementById("buehne").innerHTML = '<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + '</svg>';
    document.getElementById("buehne").setAttribute("aria-label", "Vorschau: " + zeilen().map(function (z) { return z[0] + " " + z[1]; }).join(", "));
  }

  /* ---------- Zusammenfassung ---------- */
  function zeilen() {
    var a = art(), z = [[PR ? "Produkt" : "Schmuckart", PR ? PR.name : a.name], ["Metall", finde(D.metalle, S.metall).name]];
    z.push([S.stein2 ? "Stein 1" : "Stein", steinName(S.stein, S.farbe)]);
    if (S.stein2) z.push(["Stein 2 (abwechselnd)", steinName(S.stein2, S.farbe2)]);
    if (!a.ohneForm && !istRaster()) z.push(["Form", finde(D.formen, S.form).name]);
    z.push([a.masse === "glied" || a.masse === "reif" ? "Steinbesatz" : "Fassung", D.fassungen[S.fassung].name]);
    if (S.fassung === "cluster" && istRaster()) {
      z.push(["Steine", "2 × 7 runde Steine, je ca. 2,6 mm"]);
    } else if (a.masse === "reif") {
      z.push(["Innendurchmesser", zahl(S.mm) + " mm"], ["Steine", (S.art === "creole" ? "2 × " : "") + "ca. " + anzahlSteine() + " runde Steine, je ca. " + zahl(2 * a.reif.stein) + " mm"]);
    } else if (istRaster()) {
      if (S.fassung === "buchstabe") z.push(["Text", PR && !EIGEN ? "z. B. " + S.text : S.text]);
      z.push(["Steine", rasterZellen().length + " runde Steine, je ca. 3,8 mm"]);
    } else if (S.art === "ring" && (S.fassung === "eternity" || S.fassung === "pave3")) {
      z.push(["Steine", S.fassung === "pave3" ? "rund, je ca. 1,7 mm, drei Reihen rundum" : "je ca. " + zahl((mmAusKarat(S.karat) / 2).toFixed(1)) + " mm, rundum"], ["Ringgrösse", String(S.ring)]);
      if (S.gravur) z.push(["Gravur", S.gravur]);
    } else if (a.masse === "karat") {
      z.push(["Grösse", (S.art === "ohrstecker" ? "2 × " : "") + zahl(S.karat) + " ct" + (S.stein === "moissanit" ? " Diamantgrösse" : "") + (S.form === "rund" ? " (ca. " + zahl(mmAusKarat(S.karat).toFixed(1)) + " mm)" : "")]);
      if (S.art === "ring") { z.push(["Ringgrösse", String(S.ring)]); if (S.gravur) z.push(["Gravur", S.gravur]); }
    } else if (a.masse === "glied") {
      z.push(["Gliedbreite", zahl(S.mm) + " mm"], ["Länge", S.laenge + " cm"], ["Glieder", "ca. " + anzahlSteine()]);
    } else {
      var n = anzahlSteine();
      z.push(["Steinbreite", S.fassung === "riviere" ? "ca. " + zahl((0.8 * S.mm).toFixed(1)) + " bis " + zahl((1.5 * S.mm).toFixed(1)) + " mm (Verlauf)" : zahl(S.mm) + " mm"], ["Länge", S.laenge + " cm"], ["Steine", "ca. " + n + (S.form === "rund" && S.fassung !== "riviere" ? " (ca. " + zahl((n * Math.pow(S.mm / 6.5, 3)).toFixed(1)) + " ct gesamt)" : "")]);
    }
    if (PR) {   // Produktseite: nur Angaben des Herstellers, keine Schätzwerte aus dem 3D-Modell; Bezeichnungen wie beim Hersteller
      var weg = ["Steine", "Glieder"].concat(PR.unbekannt || [], PR.auswahl.bau === "haken" ? ["Steinbesatz"] : []);
      z = z.filter(function (x) { return weg.indexOf(x[0]) < 0; });
      var nm = PR.namen || {};
      z.forEach(function (x) {
        if (x[0] === "Länge" && nm.laenge && nm.laenge[S.laenge]) x[1] = nm.laenge[S.laenge];
        if (x[0] === "Grösse" && nm.karat && nm.karat[S.karat]) x[1] = (S.art === "ohrstecker" ? "2 × " : "") + (S.stein === "moissanit" ? nm.karat[S.karat].replace(/ ct\b/, " ct Diamantgrösse") : nm.karat[S.karat]);
      });
    }
    if (PR && PR.optionen) {
      if (eigen("ring")) z = z.filter(function (x) { return x[0] !== "Ringgrösse"; });
      PR.optionen.forEach(function (o, i) { z.push([o.titel, optWert(i).n]); });
    }
    return z;
  }
  // Produktseite «Daten zum Stück»: nur Zeilen aus zeilen() (also nur Angaben aus produkte.js, ohne «unbekannt»); Steinnamen wie in daten.js (anzeige).
  // Farbe/Reinheit erscheinen nur, wenn das Stück sie führt (Steinfarbe, Option «Reinheit»); nichts wird ergänzt oder geschätzt.
  var DATEN = ["Stein", "Stein 1", "Stein 2 (abwechselnd)", "Form", "Grösse", "Steingrösse", "Steingewicht", "Steinbreite", "Gliedbreite", "Innendurchmesser", "Metall", "Länge", "Reinheit"];
  function zeigeDaten() {
    var el = document.getElementById("daten"); if (!el || !PR) return;
    var z = zeilen().filter(function (x) { return DATEN.indexOf(x[0]) >= 0; }).sort(function (a, b) { return DATEN.indexOf(a[0]) - DATEN.indexOf(b[0]); }), ct = false;
    z.forEach(function (x) { x[1] = x[1].replace(/ \(ca\. [\d,.]+ mm\)/, ""); });   // «ca. … mm» ist aus dem Karat gerechnet, keine Angabe der Werkstatt
    z.forEach(function (x) { if (x[0] === "Grösse" && S.stein === "moissanit" && / ct/.test(x[1])) { ct = true; x[1] = x[1].replace(" Diamantgrösse", ""); } });
    z.forEach(function (x) {   // Paar: «2 × 0,5 ct» ist missverständlich -> je Stein und Paar nennen
      var pm = /^2 × ([\d,.]+) ct/.exec(x[1]);
      if (x[0] === "Grösse" && pm) { var pt = parseFloat(pm[1].replace(",", ".")); x[1] = "je " + pm[1] + " ct (Paar" + (S.stein === "moissanit" ? "" : ", zusammen " + String(+(2 * pt).toFixed(2)).replace(".", ",") + " ct") + ")"; }
    });
    if (PR.auswahl.art === "anhaenger" && !z.some(function (x) { return x[0] === "Länge"; })) { var km = /(\d+(?:,\d+)?(?: \+ \d+)? cm)/.exec(PR.text); if (km) z.push(["Kettenlänge", km[1]]); }
    el.innerHTML = "<dl>" + z.map(function (x) { return "<dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd>"; }).join("") + "</dl>" +
      (ct ? "<p class='klein'>Bei Moissanit nennt «ct» die Grösse eines Diamanten gleichen Durchmessers, nicht das Gewicht des Steins.</p>" : "");
  }
  function zeigeZusammenfassung() {
    document.getElementById("zusammenfassung").innerHTML = zeilen().map(function (z) { return "<dt>" + esc(z[0]) + "</dt><dd>" + esc(z[1]) + "</dd>"; }).join("");
    zeigeDaten();
    var p = preis();
    if (PR && PR.aufBestellung) {   // Einzelanfertigung: kein Richtpreis, Preis im Angebot
      var kb = document.getElementById("klebe-preis"); if (kb) kb.textContent = "Preis auf Anfrage";
      document.getElementById("preis").innerHTML = "<strong>Preis auf Anfrage – Anfertigung nach Bestellung</strong><p class='zeile'>" + window.SWICE_KARTE.schliff(S.form, "../") + esc(steinName(S.stein, S.farbe) + " · " + finde(D.metalle, S.metall).name) + "</p><p class='klein'>Preis und Lieferzeit stehen im Angebot. <a href='../info/einzelanfertigung.html'>So läuft eine Einzelanfertigung</a></p>";
      return;
    }
    var kl = document.getElementById("klebe-preis"); if (kl) kl.textContent = p ? (PREIS_AB ? "ab " : "") + "CHF " + String(Math.round(p)).replace(/\B(?=(\d{3})+$)/g, "’") : "Preis auf Anfrage";
    document.getElementById("preis").innerHTML = p && PR
      ? "<strong>" + (PREIS_AB ? "<small>ab</small> " : "") + "CHF " + String(Math.round(p)).replace(/\B(?=(\d{3})+$)/g, "’") + "</strong> <span class='richt'>Richtpreis, noch nicht verbindlich, zuzüglich Versand</span>" + abHinweis(p) + "<p class='zeile'>" + window.SWICE_KARTE.schliff(S.form, "../") + "<span>" + esc(steinName(S.stein, S.farbe) + (S.stein2 ? " und " + steinName(S.stein2, S.farbe2) : "") + " · " + finde(D.metalle, S.metall).name) + "</span> <a class='zuversand' href='../recht/versand-rueckgabe.html'>Versand und Rückgabe</a></p>"
      : "<strong>Preis auf Anfrage</strong>" + (PR ? "<p class='klein'>Du erhältst nach der Beratung einen Kostenvoranschlag.</p>" : "") + "";
  }
  // Karte zeigt «ab» über alle Ausführungen; kostet die gewählte mehr, steht der tiefste Preis auch auf der Produktseite (gleich wie produktseiten_bauen.js)
  function abHinweis(p) {
    window.SWICE_KARTE.bereite(PR);
    return !PR.preisAb && PR._ab < p ? "<p class='klein'>Je nach Auswahl ab CHF " + String(Math.round(PR._ab)).replace(/\B(?=(\d{3})+$)/g, "’") + ".</p>" : "";
  }
  var FOTO = 0;   // Produktseite: gewähltes Bild der Galerie
  function klein(b) { return b.replace("/bilder/", "/bilder/klein/"); }   // 448 px breit, aus Recherche/kartenbilder_bauen.py
  function produktBilder() {
    var s = "../shop/bilder/p" + PR.nr, l = [[s + ".webp", "Produktbild"], [s + "_2.webp", "Zweite Ansicht"]];
    // eigenes Bild je Metallfarbe (PR.farbbilder: Anfangsbuchstaben der Töne gelb / weiss / rose)
    var tn = finde(D.metalle, S.metall).ton, t0 = finde(D.metalle, PR.auswahl.metall).ton;
    if (tn !== t0 && (PR.farbbilder || []).indexOf(tn.charAt(0)) >= 0) l[0] = [s + "_" + tn.charAt(0) + ".webp", "Produktbild in " + { gelb: "Gelbgold-Farbe", weiss: "Silber-/Weissgold-Farbe", rose: "Roségold-Farbe" }[tn]];
    else if (tn !== t0) l[0][1] = "Produktbild (andere Metallfarbe)";
    // eigenes Bild je Steinfarbe (PR.steinbilder: Farb-IDs)
    if (S.farbe !== PR.auswahl.farbe) { if ((PR.steinbilder || []).indexOf(S.farbe) >= 0) l[0] = [s + "_s-" + S.farbe + ".webp", "Produktbild, Stein " + farbe(S.stein, S.farbe).name]; else l[0][1] = "Produktbild (andere Steinfarbe)"; }
    // eigenes Bild je Steingrösse, Breite oder Ausführung (PR.groessenbilder, z. B. "b4", "w_b4", "k2", "o1"); gilt für das Hauptbild in der Grundfarbe des Steins
    if (PR.groessenbilder && S.farbe === PR.auswahl.farbe) {
      var vor = l[0][0].indexOf("_" + tn.charAt(0) + ".webp") > 0 ? tn.charAt(0) + "_" : "";
      var gk = ["k" + S.karat, "b" + S.mm, "o" + (OPT[0] || 0)].filter(function (x) { return PR.groessenbilder.indexOf(vor + x) >= 0; })[0];
      if (gk) l[0] = [s + "_" + vor + gk + ".webp", l[0][1] + " in dieser Grösse"];
    }
    if (PR.render) return [l[0]];   // Stück ohne KI-Bilder: nur unser 3D-Rendering
    if (PR.gruppe !== "herren") l.push([s + "_f.webp", "Getragen (Frau)"]);
    if (PR.gruppe !== "damen") l.push([s + "_m.webp", "Getragen (Mann)"]);
    return l;
  }
  function zeigeFoto() {
    var el = document.getElementById("foto"); el.hidden = true;   // freie Zusammenstellung: das 3D-Modell zeigt genau die Auswahl
    if (PR) {   // Produktseite: das Produktbild der Kollektion (KI-erstellt) statt eines Renderings
      el.hidden = false;
      var gb = produktBilder(); if (FOTO >= gb.length) FOTO = 0; var g0 = gb[FOTO];
      el.innerHTML = "<div class='galerie" + (gb.length < 2 ? " allein" : "") + "'><button type='button' class='gross'><img src='" + g0[0] + "' srcset='" + klein(g0[0]) + " 448w, " + g0[0] + " 896w' sizes='(max-width: 860px) 100vw, 50vw' width='896' height='1200' alt='" + esc(PR.name + " – " + g0[1]) + (PR.render ? " (3D-Rendering)" : " (KI-erstelltes Bild)") + ". Gross ansehen'></button>" +
        (gb.length < 2 ? "" : "<div class='daumen'>" + gb.map(function (x, i) { return "<button type='button' data-bild='" + i + "' aria-pressed='" + (i === FOTO) + "' aria-label='" + esc(x[1]) + "'><img loading='lazy' src='" + klein(x[0]) + "' width='448' height='600' alt=''></button>"; }).join("") + "</div>") +
        "<p><b>" + (PR.render ? "3D-Bild" : "KI-Bild") + "</b>, kein Foto eines echten Stücks" + (FOTO > 1 ? " und keiner echten Person" : "") + ". Form, Grösse und Steinart können abweichen.</p></div>";
      var gr = el.querySelector(".gross"), gi = gr.querySelector("img");
      gr.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return; var r = gr.getBoundingClientRect();
        gi.style.transformOrigin = (100 * (e.clientX - r.left) / r.width).toFixed(1) + "% " + (100 * (e.clientY - r.top) / r.height).toFixed(1) + "%"; gr.classList.add("zoom");
      });
      gr.addEventListener("pointerleave", function () { gr.classList.remove("zoom"); });
      return;
    }
  }
  function text() {
    var p = preis(), T = window.SWICE_T || function (x) { return x; };   // EN/FR-Vorschau: en.js / fr.js setzen den Übersetzer
    return T("Brillaure – meine Auswahl") + "\n" + zeilen().map(function (z) { return T(z[0]) + ": " + T(z[1]); }).join("\n") + "\n" + (p ? T("Richtpreis") + ": " + (PREIS_AB ? T("ab") + " " : "") + "CHF " + String(Math.round(p)).replace(/\B(?=(\d{3})+$)/g, "’") + " (" + T("unverbindlich") + ")" : T("Preis: auf Anfrage"));
  }

  /* ---------- Optionen ---------- */
  var OPT = [];   // Produktseite: gewählter Eintrag je eigener Auswahlgruppe (PR.optionen), z. B. Ringgrösse wie beim Lieferanten
  function eigen(art) { return !!(PR && (PR.optionen || []).filter(function (o) { return o.art === art; }).length); }
  function optWert(i) { var o = PR.optionen[i]; return o.werte[Math.min(o.werte.length - 1, Math.max(0, OPT[i] || 0))]; }
  var GROESSE_FINDEN = "<a class='groesse-finden' href='../info/ringgroesse.html'>Grösse finden</a>";   // Produktseite: Hilfe direkt am Ringgrössen-Feld
  function gruppe(titel, key, eintraege, zusatz, hinweis) {
    if (PR && key === "ring" && (eigen("ring") || (PR.unbekannt || []).indexOf("Ringgrösse") >= 0)) return "";
    if (PR && (key === "art" || key === "fassung")) {   // Schmuckart und Fassung machen das Stück aus: nur, was der Hersteller dafür listet
      var erl = (PR.varianten || {})[key]; if (!erl || !erl.filter) return "";
      eintraege = eintraege.filter(function (e) { return erl.indexOf(e.id) >= 0; }); if (eintraege.length < 2) return "";
    }
    if (PR && key !== "art" && key !== "fassung") {   // Produktseite: nur, was der Hersteller für dieses Stück listet; eine einzige Möglichkeit ist keine Wahl
      if ((PR.optionen || []).some(function (o) { return o.werte.some(function (x) { return x.setzt && x.setzt[key] !== undefined; }); })) return "";   // wird über eine eigene Auswahl des Stücks gesetzt
      if (key !== "ring" && !(PR.varianten || {})[key] && PR.auswahl[key] === undefined) return "";   // für dieses Stück nicht festgelegt, also auch nicht wählbar
      eintraege = eintraege.filter(function (e) { return window.SWICE_PREIS.gelistet(PR, key, e.id, S); });
      var einzig = eintraege.length === 1 && PR.nur && PR.nur.key === key && ((PR.varianten || {})[key] || []).length > 1;   // sonst verschwindet die Gruppe beim Wechsel der Breite
      if (eintraege.length < 2 && !einzig) return "";
      if (einzig) hinweis = "In dieser Ausführung nur in dieser Farbe.";
      var nm = (PR.namen || {})[key]; if (nm) eintraege = eintraege.map(function (e) { return nm[e.id] ? { id: e.id, name: nm[e.id], symbol: e.symbol } : e; });   // Bezeichnung wie beim Hersteller
    }
    var h = "<fieldset><legend><span>" + esc(titel) + "</span>" + (zusatz ? "<small>" + esc(zusatz) + "</small>" : "") + (PR && key === "ring" ? GROESSE_FINDEN : "") + "</legend><div class='chips'>";
    eintraege.forEach(function (e) {
      h += "<button type='button' class='chip' data-k='" + key + "' data-v='" + esc(e.id) + "' aria-pressed='" + (String(S[key]) === String(e.id)) + "'>" + (e.symbol || "") + esc(e.name) + "</button>";
    });
    return h + "</div>" + (hinweis ? "<p class='hinweis'>" + esc(hinweis) + "</p>" : "") + "</fieldset>";
  }
  function punkt(hex) { return "<span class='punkt' style='background:" + hex + "'></span>"; }
  var FREI = D.metalle.filter(function (m) { return !m.nurProdukt; }); FREI.splice(2, 0, FREI.pop());   // Platin zu Silber: so stehen Gelb, Weiss und Rosé untereinander
  function zeigeOptionen() {
    var a = art(), st = steinDef(), h = "";
    h += gruppe("Schmuckart", "art", D.arten, "", a.hinweis);
    h += gruppe("Metall", "metall", (PR ? D.metalle : FREI).map(function (m) { return { id: m.id, name: m.name, symbol: punkt(m.farbe) }; }));
    h += gruppe("Stein", "stein", D.steine.map(function (x) { return { id: x.id, name: x.anzeige, symbol: punkt(x.farben[0].hex) }; }), "", st.text);
    if (st.farben.length > 1) h += gruppe("Farbe", "farbe", st.farben.map(function (f) { return { id: f.id, name: f.name, symbol: punkt(f.hex) }; }));
    if (!a.ohneForm && !istRaster()) h += gruppe("Form", "form", D.formen.map(function (f) { return { id: f.id, name: f.name, symbol: "<svg viewBox='-12 -12 24 24' aria-hidden='true'>" + stein(f.id, farbe(S.stein, S.farbe).hex, 10, true) + "</svg>" }; }));
    h += gruppe(a.masse === "glied" || a.masse === "reif" ? "Steinbesatz" : "Fassung", "fassung", a.fassungen.map(function (id) { return { id: id, name: D.fassungen[id].name }; }), "", D.fassungen[S.fassung].text);
    if (istRaster()) {
      if (S.fassung === "buchstabe") h += "<fieldset><legend><label for='text'>" + (textMax() === 1 ? "Buchstabe" : "Buchstabe oder Name") + "</label><small>" + (textMax() === 1 ? "A–Z" : "A–Z und 0–9, max. " + textMax() + " Zeichen") + "</small></legend><input id='text' type='text' value=\"" + esc(ROH || (PR ? "" : S.text)) + "\" placeholder=\"" + esc(PR ? "z. B. " + PR.auswahl.text : "") + "\" autocomplete='off' autocapitalize='characters'><p id='text-hinweis' role='status' hidden></p></fieldset>";
    } else if (a.masse === "karat") {
      h += gruppe("Steingrösse", "karat", D.karat.map(function (k) { return { id: k, name: zahl(k) + " ct" }; }), (S.art === "ohrstecker" ? "pro Stein" : "") + (S.stein === "moissanit" && !PR ? (S.art === "ohrstecker" ? " · " : "") + "Moissanit: so gross wie ein Diamant dieses Gewichts" : ""));
      if (S.art === "ring") {
        h += gruppe("Ringgrösse", "ring", D.ringgroessen.map(function (k) { return { id: k, name: String(k) }; }), "Innenumfang in mm");
        if (!PR || (PR.varianten || {}).gravur) h += "<fieldset><legend><label for='gravur'>Gravur</label><small>freiwillig, max. " + D.gravurMax + " Zeichen</small></legend><input id='gravur' type='text' maxlength='" + D.gravurMax + "' value=\"" + esc(S.gravur) + "\" autocomplete='off'></fieldset>";
      }
    } else if (a.masse === "reif") {
      h += gruppe("Innendurchmesser", "mm", a.breiten.map(function (k) { return { id: k, name: zahl(k) + " mm" }; }));
    } else if (a.masse === "glied") {
      h += gruppe("Gliedbreite", "mm", a.breiten.map(function (k) { return { id: k, name: zahl(k) + " mm" }; }));
      h += gruppe("Länge", "laenge", a.laengen.map(function (k) { return { id: k, name: k + " cm" }; }));
    } else {
      h += gruppe("Steinbreite", "mm", D.steinbreiten.map(function (k) { return { id: k, name: zahl(k) + " mm" }; }));
      h += gruppe("Länge", "laenge", a.laengen.map(function (k) { return { id: k, name: k + " cm" }; }));
      h += gruppe("Zweiter Stein", "stein2", [{ id: "", name: "Keiner (einfarbig)" }].concat(D.steine.map(function (x) { return { id: x.id, name: x.anzeige, symbol: punkt(x.farben[0].hex) }; })), "abwechselnd gesetzt");
      if (S.stein2 && steinDef(S.stein2).farben.length > 1) h += gruppe("Farbe zweiter Stein", "farbe2", steinDef(S.stein2).farben.map(function (f) { return { id: f.id, name: f.name, symbol: punkt(f.hex) }; }));
    }
    if (PR) {
      (PR.optionen || []).forEach(function (o, i) {
        h += "<fieldset><legend>" + esc(o.titel) + (o.zusatz ? "<small>" + esc(o.zusatz) + "</small>" : "") + (o.art === "ring" ? GROESSE_FINDEN : "") + "</legend><div class='chips'>";
        o.werte.forEach(function (w, j) { h += "<button type='button' class='chip' data-o='" + i + "' data-w='" + j + "' aria-pressed='" + ((OPT[i] || 0) === j) + "'>" + esc(w.n).replace(/ \(((?:US|HK|Ø) [^()]*)\)$/, " <small>($1)</small>") + "</button>"; });
        h += "</div></fieldset>";
      });
      if (PR.hinweis) h += "<p class='hinweis'>" + esc(PR.hinweis) + "</p>";
    }
    document.getElementById("optionen").innerHTML = h;
    if (ROH && S.fassung === "buchstabe") { var pt = pruefText(ROH); textHinweis(pt.hinweis, !!pt.fehler); }
  }

  window.addEventListener("hashchange", function () { if (/[#&]p=\d/.test(location.hash)) location.reload(); });   // kopierter Link in derselben Seite geöffnet
  /* ---------- Link (ohne Gravur: keine persönlichen Angaben in der Adresse) ---------- */
  var KURZ = { a: "art", m: "metall", s: "stein", c: "farbe", f: "form", x: "fassung", k: "karat", b: "mm", l: "laenge", t: "stein2", u: "farbe2", r: "ring" };
  function hash() { return (PR ? "p=" + PR.nr + "&" + (PR.optionen ? "o=" + PR.optionen.map(function (o, i) { return OPT[i] || 0; }).join(".") + "&" : "") : "") + Object.keys(KURZ).filter(function (k) { return S[KURZ[k]] !== ""; }).map(function (k) { return k + "=" + encodeURIComponent(S[KURZ[k]]); }).join("&"); }
  function liesHash() {
    var fest = document.querySelector("meta[name=swice-nr]"), pm = fest ? [0, fest.content] : location.hash.match(/[#&]p=(\d+)/);   // SWICE_NR: eigene Seite je Stück (produkt/…)
    if (pm) { PR = (window.SWICE_PRODUKTE || []).filter(function (x) { return x.nr === +pm[1]; })[0] || (window.SWICE_ENTWUERFE || []).filter(function (x) { return x.nr === +pm[1]; })[0] || null; if (PR) Object.keys(PR.auswahl).forEach(function (k) { S[k] = PR.auswahl[k]; }); }   // ENTWUERFE: ausgeblendete Einzelanfertigungen (produkte.js), nur zur Vorschau
    var om = location.hash.match(/[#&]o=([\d.]+)/); if (PR && om) OPT = om[1].split(".").map(Number);
    if (PR) (PR.optionen || []).forEach(function (o, i) { var w = optWert(i); if (w.setzt) Object.keys(w.setzt).forEach(function (k) { S[k] = w.setzt[k]; }); });
    location.hash.replace(/^#/, "").split("&").forEach(function (teil) {
      var i = teil.indexOf("="); if (i < 1) return; if (teil.slice(0, i) === "n") { S.text = teil.slice(2).toUpperCase(); EIGEN = !!S.text; ROH = S.text; return; }   // Buchstabe/Name: nur im Warenkorb-Link, nie in kopierten Links
      var k = KURZ[teil.slice(0, i)]; if (!k) return;
      var v; try { v = decodeURIComponent(teil.slice(i + 1)); } catch (x) { return; } S[k] = typeof S[k] === "number" ? parseFloat(v) : v;
    });
    // Produktseite: alte Links mit einer Ausführung, die der Hersteller nicht listet, fallen auf die Grundauswahl zurück
    if (PR) ["metall", "stein", "farbe", "form", "karat", "mm", "laenge", "stein2", "farbe2"].forEach(function (k) { if (S[k] !== undefined && PR.auswahl[k] !== undefined && !window.SWICE_PREIS.gelistet(PR, k, S[k], S)) S[k] = PR.auswahl[k]; });
    if (PR && !PR.auswahl.stein2) { S.stein2 = ""; S.farbe2 = ""; }
    if (PR && !(PR.varianten || {}).gravur) S.gravur = "";
  }
  function alles(fokus) {
    pruefe(); zeigeOptionen(); zeichne(); zeigeZusammenfassung(); zeigeFoto();
    try { history.replaceState(null, "", location.pathname + location.search + "#" + hash()); } catch (e) {}
    document.dispatchEvent(new CustomEvent("swice"));
    if (fokus) { var el = document.querySelector("#optionen [data-k='" + fokus[0] + "'][data-v='" + fokus[1] + "']"); if (el) el.focus(); }
  }
  function kopiere(inhalt, ok) {
    var m = document.getElementById("meldung");
    function fertig() { m.textContent = ok; setTimeout(function () { m.textContent = ""; }, 3000); }
    function ersatz() { var t = document.createElement("textarea"); t.value = inhalt; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); fertig(); } catch (e) { m.textContent = "Kopieren nicht möglich."; } t.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inhalt).then(fertig, ersatz); else ersatz();
  }

  document.getElementById("optionen").addEventListener("click", function (e) {
    var ob = e.target.closest ? e.target.closest("button[data-o]") : null;
    if (ob && PR) { var oi = +ob.getAttribute("data-o"); OPT[oi] = +ob.getAttribute("data-w"); var ow = optWert(oi); if (ow.setzt) Object.keys(ow.setzt).forEach(function (k) { S[k] = ow.setzt[k]; }); alles(); var of = document.querySelector("#optionen [data-o='" + oi + "'][data-w='" + OPT[oi] + "']"); if (of) of.focus(); return; }
    var b = e.target.closest ? e.target.closest("button[data-k]") : null; if (!b) return;
    var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
    S[k] = typeof S[k] === "number" ? parseFloat(v) : v;
    if (k === "metall" || k === "farbe") FOTO = 0; if (k === "stein") S.farbe = ""; if (k === "stein2") S.farbe2 = "";
    alles([k, v]);
  });
  document.getElementById("optionen").addEventListener("input", function (e) {
    if (e.target.id === "text") {   // Anhänger-Text: 3D-Modell neu bauen, Eingabefeld behält den Fokus
      ROH = e.target.value; var pt = pruefText(ROH);
      EIGEN = !pt.fehler && !!pt.text; S.text = EIGEN ? pt.text : (PR ? PR.auswahl.text : "S"); textHinweis(pt.hinweis, !!pt.fehler); document.getElementById("meldung").textContent = "";
      zeichne(); zeigeZusammenfassung();
      document.dispatchEvent(new CustomEvent("swice")); return;
    }
    if (e.target.id !== "gravur") return;
    S.gravur = e.target.value.slice(0, D.gravurMax); zeichne(); zeigeZusammenfassung();
  });
  document.getElementById("foto").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button[data-bild]") : null; if (!b) return;
    FOTO = +b.getAttribute("data-bild"); zeigeFoto(); var n = document.querySelector("#foto [data-bild='" + FOTO + "']"); if (n) n.focus();
  });
  // Bild gross ansehen
  document.getElementById("foto").addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest(".gross")) return;
    var l = document.getElementById("lupe"), i = document.querySelector("#foto img"); if (!l.showModal) return;
    l.querySelector("img").src = i.src; l.querySelector("img").alt = i.alt; l.querySelector("p").textContent = PR ? i.alt + " – kein Foto eines echten Stücks." : i.alt + " – Computer-Rendering, kein Foto eines echten Stücks."; l.showModal();
  });
  document.addEventListener("click", function (e) { var l = e.target.closest && e.target.closest("#lupe"); if (l) l.close(); });
  document.getElementById("kopieren").addEventListener("click", function () { kopiere(text(), "Zusammenfassung kopiert."); });
  document.getElementById("link").addEventListener("click", function () { kopiere(location.href, "Link kopiert."); });
  // Warenkorb (gemein/swice.js): Stück mit der gewählten Variante ablegen; der Link führt zurück zu genau dieser Auswahl
  document.getElementById("korb").addEventListener("click", function () {
    var K = window.SWICE_KORB, m = document.getElementById("meldung"); if (!K || !PR || PR.aufBestellung) return;
    if (S.fassung === "buchstabe" && !EIGEN) {   // ohne eigene Eingabe nichts in den Warenkorb
      var feld = document.getElementById("text"), pt = pruefText(ROH); m.textContent = "";
      textHinweis(pt.fehler || (textMax() === 1 ? "Bitte gib zuerst einen Buchstaben ein." : "Bitte gib zuerst einen Namen ein."), true);
      if (feld) feld.focus();
      return;
    }
    var p = preis(), gb = produktBilder();
    var ok = K.lege({ nr: PR.nr, name: PR.name, link: K.pfad(location.pathname) + "#" + hash() + (S.fassung === "buchstabe" ? "&n=" + S.text : ""), zeilen: zeilen().slice(1), preis: p, ab: PREIS_AB, bild: gb.length ? K.pfad(gb[0][0]) : "", bildart: PR.render ? "3D-Bild" : "KI-Bild" });
    m.innerHTML = ok ? "Im Warenkorb. <a href='../warenkorb/index.html'>Warenkorb ansehen</a>" : "Der Warenkorb lässt sich in diesem Browser nicht speichern.";
  });
  document.getElementById("ablauf").textContent = "Ablauf: " + D.ablauf;

  // Schnittstelle für die 3D-Ansicht (drei.js)
  window.SWICE = { S: S, D: D, FORM: FORM, krappen: krappenPunkte, verteile: verteile, mmAusKarat: mmAusKarat, anzahl: anzahlSteine, raster: rasterZellen,
    hex: function (steinId, farbId) { return farbe(steinId, farbId).hex; } };
  liesHash();
  window.SWICE.PR = PR;
  if (!PR) {   // freie Zusammenstellung: Auswahl und Überblick rechts, 3D-Modell links
    document.body.classList.add("frei");
    var fo = document.getElementById("optionen"), re = document.createElement("div"); re.className = "rechts"; fo.parentNode.insertBefore(re, fo); re.appendChild(fo); re.appendChild(document.querySelector("section.karte"));
    document.getElementById("ablauf").textContent = "Kopiere die Zusammenfassung und schick sie uns über die Kontaktseite. Du bekommst danach einen Kostenvoranschlag.";
  }
  if (PR) {   // Produktseite: Titel, Text und Hinweise des Produkts
    document.getElementById("korb").hidden = !!PR.aufBestellung; document.getElementById("kopieren").classList.add("zweit");   // Einzelanfertigung: Anfrage statt Warenkorb
    document.body.classList.add("produkt"); if (PR.modell === "fehlt") document.body.classList.add("produkt-fehlt");
    if (!document.querySelector("meta[name=swice-nr]")) document.title = PR.name + " – Brillaure";   // erzeugte Artikelseiten haben schon den genaueren Titel
    document.querySelector("h1").textContent = PR.name;
    document.querySelector(".lead").textContent = PR.text;
    var hin = [];
    if (PR.ki) hin.push("Die 3D-Ansicht ist mit KI aus einem Bild erzeugt und kann vom gelieferten Stück abweichen.");
    else if (PR.modell === "aehnlich") hin.push("Die 3D-Ansicht zeigt Form und Grösse vereinfacht; Einzelheiten des Stücks weichen ab.");
    if (PR.modell === "fehlt") hin.push("Für dieses Stück gibt es noch keine 3D-Ansicht.");
    var kat = { ring: ["ringe", "Ringe"], ohrstecker: ["ohrschmuck", "Ohrschmuck"], creole: ["ohrschmuck", "Ohrschmuck"], tenniskette: ["ketten", "Ketten und Anhänger"], cubankette: ["ketten", "Ketten und Anhänger"], anhaenger: ["ketten", "Ketten und Anhänger"] }[PR.auswahl.art] || ["armbaender", "Armbänder"];
    document.getElementById("pinfo").innerHTML = "<a href='../shop/index.html'>Kollektion</a> / <a href='../" + kat[0] + "/'>" + kat[1] + "</a>";
    if (PR.zert) document.querySelector(".lead").textContent += " " + PR.zert + ".";
    if (hin.length) { var mn = document.createElement("p"); mn.className = "bildnote modellnote"; mn.textContent = hin.join(" "); document.querySelector(".drei-rahmen").appendChild(mn); }   // erscheint mit dem Modell, nicht zwischen Titel und Preis
    document.getElementById("optionen").setAttribute("aria-label", "Varianten");
    // Kaufbereich: Preis – Varianten – Warenkorb – Vertrauen – aufklappbare Einzelheiten (alles in der rechten Spalte)
    // erzeugte Produktseiten bringen .rechts mit .kopfteil und #preis schon fest mit (Gerüst aus produktseiten_bauen.js, kein Layoutsprung); sonst hier anlegen
    var form = document.getElementById("optionen"), karte = document.querySelector("section.karte"), rechts = form.parentNode.querySelector(".rechts");
    if (!rechts) { rechts = document.createElement("div"); rechts.className = "rechts"; form.parentNode.insertBefore(rechts, form); }
    var kt = rechts.querySelector(".kopfteil") || document.createElement("div"); kt.className = "kopfteil"; ["#pinfo", "h1", ".lead", ".lang"].forEach(function (s) { var x = document.querySelector("[role=main] > " + s); if (x) kt.appendChild(x); }); rechts.appendChild(kt);   // Titel in den Kaufbereich, wie in grossen Shops
    var kn = karte.querySelector(".knoepfe"), neben = document.createElement("div"); neben.className = "neben";
    [["kopieren", "Auswahl als Text kopieren"], ["link", "Link zu dieser Auswahl kopieren"]].forEach(function (e) { var b = document.getElementById(e[0]); b.className = "sw-link"; b.textContent = e[1]; neben.appendChild(b); });
    var mk = document.createElement("button"); mk.type = "button"; mk.className = "merk wort"; mk.setAttribute("data-merk", PR.nr); mk.innerHTML = "<svg viewBox='0 0 24 24' width='20' height='20' aria-hidden='true'><path d='M12 20.5C5.5 15.6 3 12.2 3 8.8 3 6.1 5.1 4 7.7 4c1.7 0 3.3.9 4.3 2.4C13 4.9 14.6 4 16.3 4 18.9 4 21 6.1 21 8.8c0 3.4-2.5 6.8-9 11.7z'/></svg> Merken"; neben.insertBefore(mk, neben.firstChild);
    var an = kn.querySelector("a.btn"); if (an) an.remove();
    var vt = document.createElement("ul"); vt.className = "vertrauen";
    var st0 = PR.auswahl.stein, stLink = { diamant: "labordiamant.html", rubin: "farbsteine.html", smaragd: "farbsteine.html", saphir: "farbsteine.html" }[st0] || "moissanit.html";
    var silber = [PR.auswahl.metall].concat((PR.varianten || {}).metall || []).some(function (m) { return /^silber925$/.test(m); });
    vt.innerHTML = "<li><span>" + ({ diamant: "Laborgezüchteter Diamant", rubin: "Synthetischer Rubin", smaragd: "Synthetischer Smaragd", saphir: "Synthetischer Saphir" }[st0] || "Moissanit, kein Diamant") + ". <a href='../info/" + stLink + "'>Mehr zum Stein</a></span></li>" +
      "<li><span>" + "<b>" + esc((silber ? "925er Silber" : finde(D.metalle, PR.auswahl.metall).name)) + ".</b> " + "<a href='../info/metalle.html'>Metalle und Vergoldung</a></span></li>" +
      "<li><span>Lieferung in die Schweiz und nach Liechtenstein. <a href='../recht/versand-rueckgabe.html'>Mehr</a></span></li>" +
      (PR.auswahl.art === "ring" ? "<li><span>Unsicher bei der Grösse? <a href='../info/ringgroesse.html'>Ringgrösse messen</a></span></li>" : "<li><span>Fragen zum Stück? <a href='../info/pflege.html'>Pflege</a> · <a href='../info/fragen.html'>Fragen</a></span></li>");
    function klapp(titel, inhalt, offen) { var d = document.createElement("details"); d.className = "mehr"; if (offen) d.open = true; var s = document.createElement("summary"); s.textContent = titel; var w = document.createElement("div"); w.appendChild(inhalt); d.appendChild(s); d.appendChild(w); return d; }
    rechts.appendChild(document.getElementById("preis")); rechts.appendChild(form); rechts.appendChild(kn); rechts.appendChild(neben); window.SWICE_KARTE.zeigeMerk(); rechts.appendChild(document.getElementById("meldung")); rechts.appendChild(vt);
    var dz = document.createElement("div"); dz.id = "daten"; rechts.appendChild(klapp("Daten zum Stück", dz, true));
    // Ehrlichkeitsbox: nur Aussagen, die für den Testshop heute stimmen (Steinart/Metall laut Lieferant; Bilder KI/3D; Stempel, Schichtdicke, Zertifikat nicht geprüft)
    var eh = document.createElement("div"); eh.className = "ehrlich"; eh.id = "ehrlich";
    var ehM = [PR.auswahl.metall].concat((PR.varianten || {}).metall || []), ehN = [];
    ehM.forEach(function (m) { var f = finde(D.metalle, m); if (f && ehN.indexOf(f.name) < 0) ehN.push(f.name); });
    var ehStein = { moissanit: "Moissanit", diamant: "Laborgezüchteter Diamant", rubin: "Synthetischer Rubin", saphir: "Synthetischer Saphir", smaragd: "Synthetischer Smaragd" }[PR.auswahl.stein] || "Synthetischer Stein";
    var ehFarbig = [PR.auswahl.farbe].concat((PR.varianten || {}).farbe || []).some(function (f) { return f && f !== "farblos"; }), ehGold = ehM.some(function (m) { return /vergoldet/.test(m); });
    eh.innerHTML = "<h2>Was wir belegen können – und was nicht</h2>" +
      "<p class='ehrlich-k'>Vom Lieferanten angegeben, von uns noch nicht geprüft</p><ul>" +
      "<li><b>Steinart:</b> " + esc(ehStein) + ".</li>" +
      (ehN.length ? "<li><b>Metall:</b> " + esc(ehN.join("; ")) + ".</li>" : "") + "</ul>" +
      "<p class='ehrlich-k'>Noch nicht belegt</p><ul>" +   // keine Zusage zur Prüfung vor dem Verkauf, solange sie nicht abgedeckt ist (Recht/Notiz_Nickel_Kennzeichnung_2026-12-22.docx: Stempel ist Einfuhrpflicht, Ablauf noch offen)
      "<li>Edelmetall-Stempel (Feingehalt und eigene Verantwortlichkeitsmarke, noch nicht eingetragen)" + (ehGold ? " und Schichtdicke der Vergoldung" : "") + ".</li>" +
      (ehFarbig && PR.auswahl.stein === "moissanit" ? "<li>Farbe: Ob sie durchgefärbt oder beschichtet ist, ist noch nicht belegt.</li>" : "") +
      (PR.zert ? "<li>Zertifikat: Der Lieferant nennt einen IGI-Bericht; wir haben ihn noch nicht geprüft.</li></ul>" : "</ul><p>Zertifikat: keines.</p>");   // Bildhinweis steht unter dem Bild (Prüfung 2, Befund 6)
    if (PR.aufBestellung) eh.innerHTML = "<h2>Was wir belegen können – und was nicht</h2><p class='ehrlich-k'>Entwurf für eine Anfertigung nach Bestellung</p><ul>" +   // Einzelanfertigung: noch kein Lieferant und kein Stein gewählt
      "<li><b>Steinart:</b> " + esc(ehStein) + ", nie Moissanit.</li><li>Das Bild ist ein 3D-Bild, kein Foto. Stein, Farbintensität, Masse und Metall legt das Angebot fest.</li>" +
      "<li>Einen IGI-Bericht zum Mittelstein gibt es auf Wunsch, sofern verfügbar.</li><li>Edelmetall-Stempel prüfen wir vor der Lieferung.</li></ul>";
    rechts.appendChild(eh);
    rechts.appendChild(klapp("Deine Auswahl im Überblick", document.getElementById("zusammenfassung")));
    var mat = document.createElement("div"), ms = [PR.auswahl.metall].concat((PR.varianten || {}).metall || []), farbig = [PR.auswahl.farbe].concat((PR.varianten || {}).farbe || []).some(function (f) { return f && f !== "farblos"; });
    var STEINTEXT = {
      diamant: "<b>Laborgezüchteter Diamant:</b> Kohlenstoff wie ein Diamant aus der Mine, im Labor gewachsen. Härte 10. <a href='../info/labordiamant.html'>Mehr dazu</a>",
      rubin: "<b>Synthetischer Rubin:</b> roter Korund, im Labor gezüchtet. Härte 9, robust für jeden Tag. <a href='../info/farbsteine.html'>Mehr dazu</a>",
      saphir: "<b>Synthetischer Saphir:</b> blauer Korund, im Labor gezüchtet. Härte 9, robust für jeden Tag. <a href='../info/farbsteine.html'>Mehr dazu</a>",
      smaragd: "<b>Synthetischer Smaragd:</b> grüner Beryll, im Labor gezüchtet. Härte 7½–8, etwas empfindlicher: vor Schlägen, Hitze und Ultraschallbad schützen. <a href='../info/farbsteine.html'>Mehr dazu</a>",
      moissanit: "<b>Moissanit:</b> ein eigener Edelstein aus Siliziumkarbid, im Labor gezüchtet, kein Diamant. Härte 9¼, viel farbiges Feuer. " + (farbig ? "<a href='../info/moissanit.html#farbig'>Mehr zu farbigem Moissanit</a>" : "<a href='../info/moissanit.html'>Mehr dazu</a>")
    };
    function hat(re) { return ms.some(function (m) { return re.test(m); }); }
    // «Zum Stein» (zusammengelegt 22.12.2026): Steintext, dazu nur Begriffe zu Fassung und Karat; Stein- und Metallbegriffe stehen schon im Steintext bzw. unter «Metall und Pflege».
    var bgT = PR.name + " " + PR.text + " " + PR.auswahl.fassung, bgK = PR.auswahl.karat || (PR.varianten || {}).karat, bgS = PR.auswahl.stein;
    var BEGRIFFE = [
      [/solit/i.test(bgT), "Solitär", "Ein einzelner Hauptstein."],
      [/halo/i.test(bgT), "Halo", "Ein Kranz kleiner Steine umgibt den Hauptstein."],
      [/krappen/i.test(bgT), "Krappen", "Kleine Metallkrallen halten den Stein."],
      [/zarge/i.test(bgT), "Zarge", "Ein geschlossener Metallrand umfasst den Stein rundum."],
      [/pav[ée]/i.test(bgT), "Pavé", "Kleine Steine sitzen dicht an dicht auf der Schiene oder einer Fläche."],
      [/trilogie/i.test(bgT), "Trilogie", "Ein Hauptstein mit zwei kleineren Steinen links und rechts."],
      [/tennis/i.test(bgT), "Tennis", "Eine durchgehende Reihe einzeln gefasster Steine."],
      [/cuban/i.test(bgT), "Cuban", "Kette aus flachen, eng ineinandergreifenden Gliedern."],
      [/creole/i.test(bgT), "Creole", "Ohrring in Form eines Rings."],
      [bgS !== "moissanit" && (function () { try { return zeilen().some(function (x) { return x[0] === "Grösse" && / ct/.test(x[1]); }); } catch (e) { return !!bgK; } })(), "ct (Karat beim Stein)", "Gewicht eines Steins, 1 ct = 0,2 g."]
    ].filter(function (b) { return b[0]; });
    mat.innerHTML = "<p>" + (STEINTEXT[PR.auswahl.stein] || STEINTEXT.moissanit) + "</p>" +
      (BEGRIFFE.length ? "<div class='begriffe'><dl>" + BEGRIFFE.map(function (b) { return "<dt>" + esc(b[1]) + "</dt><dd>" + esc(b[2]) + "</dd>"; }).join("") + "</dl></div>" : "") +
      "<p><a href='../info/fassungen.html'>Fassungen erklärt</a></p>";
    rechts.appendChild(klapp("Zum Stein", mat));
    // Metall und Pflege: nur die angebotenen Metalle; keine Schichtdicke (nicht belegt), keine Aussagen zu Nickel oder Allergie
    var pfl = document.createElement("div");
    pfl.innerHTML = (hat(/^silber925$/) ? "<p><b>925er Silber:</b> Sterlingsilber. Kann mit der Zeit dunkel anlaufen; ein Silberputztuch entfernt das.</p>" : "") +
      (hat(/^(rose)?vergoldet925$/) ? "<p><b>Vergoldetes Silber (Vermeil):</b> 925er Silber mit einer Goldschicht. Die Schichtdicke bestätigen wir dir schriftlich vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.</p>" : "") +
      (hat(/^weissvergoldet925$/) ? "<p><b>Weiss beschichtetes Silber:</b> 925er Silber mit einer weissen Edelmetallschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.</p>" : "") +
      (hat(/platiniert/) ? "<p><b>Platiniertes Silber:</b> 925er Silber mit einer Platinschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.</p>" : "") +
      (hat(/gold\d+$/) ? "<p><b>Massives Gold:</b> Die Karat-Zahl nennt den Goldanteil (9K = 375, 14K = 585, 18K = 750 von 1000). Läuft kaum an; bei Weissgold kann die Rhodinierung mit der Zeit nachlassen.</p>" : "") +
      (hat(/^platin$/) ? "<p><b>Platin:</b> weiss, schwer und sehr beständig.</p>" : "") +
      "<ul><li>" + (PR.auswahl.stein === "smaragd" ? "Mit lauwarmem Wasser und einem weichen Tuch reinigen. Smaragd nicht erhitzen und nicht ins Ultraschallbad geben." : /Perlen/.test(PR.name) ? "Mit einem feuchten, weichen Tuch abwischen. Perlen nicht einweichen und von Parfüm fernhalten." : farbig && PR.auswahl.stein === "moissanit" ? "Mit lauwarmem Wasser und einem weichen Tuch reinigen. Bei farbigen Steinen ist noch nicht belegt, ob die Farbe durchgefärbt oder beschichtet ist; darum nicht schrubben." : "Mit lauwarmem Wasser, etwas mildem Spülmittel und einer weichen Bürste reinigen.") + "</li><li>Vor Sport, Putzen, Baden und Schlafen ablegen.</li><li>" + (hat(/vergoldet|platiniert/) ? "Vergoldete Stücke nicht polieren und von Parfüm und Creme fernhalten." : "Einzeln und trocken aufbewahren, damit nichts verkratzt.") + "</li></ul>" +
      "<p><a href='../info/metalle.html'>Metalle und Vergoldung</a> · <a href='../info/pflege.html'>Alle Pflegehinweise</a></p>";
    rechts.appendChild(klapp("Metall und Pflege", pfl));
    // nur was feststeht (Entscheid Dillon 23.12.2026: Versand CHF 9.–, kostenlos ab CHF 100.–, Paket mit Unterschrift; Rückgabe 14 Tage); Lieferzeit: gleicher Wortlaut wie auf den Infoseiten und in der Kasse
    var vs = document.createElement("div");
    vs.innerHTML = "<ul><li>Lieferung in die Schweiz und nach Liechtenstein.</li><li>Viele Stücke werden erst nach der Bestellung gefertigt. Die Lieferzeit hängt vom Stück ab. Brauchst du es zu einem bestimmten Datum, frag uns vor der Bestellung.</li><li>Versand CHF 9.–, kostenlos ab CHF 100.–, als Paket mit Unterschrift.</li><li>Rückgaberecht von 14 Tagen ab Zustellung.</li><li>Richtpreis in CHF, noch nicht verbindlich. Der verbindliche Preis steht in der Auftragsbestätigung.</li></ul><p><a href='../recht/versand-rueckgabe.html'>Versand und Rückgabe im Einzelnen</a></p>";
    var vk = klapp("Versand und Rückgabe", vs); vk.id = "versand"; rechts.appendChild(vk);
    // Link «Versand und Rückgabe» unter dem Preis: öffnet diese Klappe (ohne Skript führt er auf die Rechtsseite)
    document.getElementById("preis").addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a.zuversand"); if (!a) return; e.preventDefault(); vk.open = true; vk.scrollIntoView({ block: "start", behavior: "smooth" }); });
    var abl = document.getElementById("ablauf"); abl.className = ""; abl.style.margin = "0"; rechts.appendChild(klapp("So läuft die Bestellung", abl));
    karte.remove();
    // Handy: Preis und Warenkorb-Knopf kleben unten, solange der grosse Knopf nicht im Bild ist
    var klebe = document.createElement("div"); klebe.className = "klebe weg"; klebe.id = "klebe";
    klebe.innerHTML = "<b class='klebe-name'>" + esc(PR.name) + "</b><span id='klebe-preis'></span><button class='btn' type='button'>In den Warenkorb</button>"; document.body.appendChild(klebe);
    if (PR.aufBestellung) klebe.style.display = "none";   // Einzelanfertigung: kein Warenkorb
    klebe.querySelector("button").addEventListener("click", function () { document.getElementById("korb").click(); (document.querySelector("#text[aria-invalid=true]") || document.getElementById("meldung")).scrollIntoView({ block: "center" }); });
    if (window.IntersectionObserver) {   // Leiste weg, solange das Hauptbild mit Kennzeichnung, der grosse Knopf oder das 3D-Modell im Bild ist (sie würde es verdecken)
      var sicht = {}, io = new IntersectionObserver(function (e) { e.forEach(function (x) { sicht[x.target.id] = x.target.id === "drei" ? x.intersectionRatio >= 0.5 && x.boundingClientRect.height > 150 : x.isIntersecting; }); klebe.classList.toggle("weg", !!(sicht.foto || sicht.korb || sicht.drei)); }, { threshold: [0, 0.01, 0.5] });
      io.observe(document.getElementById("korb")); io.observe(document.getElementById("foto")); if (document.getElementById("drei")) io.observe(document.getElementById("drei"));
    } else klebe.classList.remove("weg");
    if (PR.bestaetigt && PR.muster) {   // Zusagen für die gelistete Ausführung; erst zeigen, wenn das Muster geprüft ist (Feld muster in produkte.js)
      var dia = PR.auswahl.stein === "diamant", gold = /gold\d+$/.test(PR.auswahl.metall);
      var pk = ["Stein wie angegeben: " + ({ diamant: "laborgezüchteter Diamant", rubin: "synthetischer Rubin", smaragd: "synthetischer Smaragd", saphir: "synthetischer Saphir" }[PR.auswahl.stein] || "Moissanit") + ", kein Zirkonia, kein Glas",
        dia ? "Mit IGI-Bericht; die Berichtsnummer liegt vor dem Versand vor" : "",
        "Feingehaltsstempel eingraviert (" + (gold ? "585 bzw. 750" : "925") + ")"].filter(Boolean);
      var bx = document.createElement("div"); bx.className = "bestaetigt";
      bx.innerHTML = "<strong>Das sichern wir zu</strong><ul>" + pk.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul><p class='klein'>Gilt für die gelistete Ausführung.</p>";
      document.querySelector(".vertrauen").insertAdjacentElement("afterend", klapp("Das sichern wir zu", bx));
    }
  }
  alles();
})();

// Formular der Anfrage sendet nichts ab (früher onsubmit im HTML)
document.querySelectorAll("form[data-ohne-senden]").forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); }); });
