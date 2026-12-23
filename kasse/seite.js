/* Brillaure – Skript der Seite kasse/index.html (ausgelagert, damit der Server Inline-Skripte verbieten kann) */
/* Brillaure – Kasse (Entwurf).
   Es wird NICHTS übertragen und nichts gespeichert: Adresse und Auswahl bleiben nur im Formular dieser Seite.
   Alles, was noch zu entscheiden ist, steht in EINST. null bzw. offen:true = noch nicht entschieden. */
(function () {
  "use strict";
  var EINST = {
    offen: false,                         // true erst, wenn Zahlung, Preise und Rechtstexte bereit sind (Livegang Nr. 37–43)
    laender: [["CH", "Schweiz"], ["LI", "Liechtenstein"]],   // EU später (Entscheid Dillon 26.11.)   // Livegang Nr. 5: Schweiz, Liechtenstein und EU (Entscheid 11.12.2026)
    inland: ["CH", "LI"],                 // hier vierstellige PLZ, kein Zoll
    versand: [                                                          // Entscheid Dillon 22.12.2026: CHF 7.–, kostenlos ab CHF 100.– (Preis rechnet K.versand in gemein/swice.js); Versandart: Livegang Nr. 52
      { id: "post", name: "Versand mit der Post", text: "CHF 7.–, kostenlos ab CHF 100.– Zwischensumme" }
    ],
    zahlung: [                                                          // Livegang Nr. 38/51: Anbieter noch nicht eröffnet
      { id: "twint", name: "TWINT", text: "Du bestätigst die Zahlung in deiner TWINT-App." },
      { id: "karte", name: "Kredit- oder Debitkarte", text: "Die Kartendaten gibst du beim Zahlungsanbieter ein, nicht bei Brillaure." },
      { id: "vorkasse", name: "Vorauskasse (Banküberweisung)", text: "Fertigung bzw. Versand nach Zahlungseingang." }
    ]
  };
  var K = window.SWICE_KORB, ziel = document.getElementById("liste");
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function chf(x) { return "CHF " + String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "’"); }
  // Rechtstexte gibt es nur auf Deutsch: Zustimmung in der Seitensprache mit Hinweis
  function zustimmung() {
    function a(seite, t) { return "<a href='../recht/" + seite + ".html' target='_blank' rel='noopener'>" + t + "</a>"; }
    var stern = "&nbsp;<span class='pflicht' style='color:var(--pink)' aria-hidden='true'>*</span>";
    if (window.SWICE_KORBSEITE === "en") return "I have read and accept the " + a("agb", "terms and conditions") + " and the rules on " + a("versand-rueckgabe", "shipping and returns") + "." + stern + "<small class='nurde'>Terms available in German, as are the shipping, returns and privacy pages.</small>";
    if (window.SWICE_KORBSEITE === "fr") return "J’ai lu les " + a("agb", "CGV") + " et les règles sur " + a("versand-rueckgabe", "la livraison et le retour") + " et je les accepte." + stern + "<small class='nurde'>Les CGV sont disponibles en allemand, comme les pages sur la livraison, le retour et la protection des données.</small>";
    return "Ich habe die " + a("agb", "AGB") + " und die Regeln zu " + a("versand-rueckgabe", "Versand und Rückgabe") + " gelesen und bin <span style='white-space:nowrap'>einverstanden." + stern + "</span>";
  }
  function feld(id, titel, o) {
    o = o || {};
    return "<div" + (o.breit ? " class='breit'" : "") + "><label class='f' for='" + id + "'>" + titel + (o.frei ? " (freiwillig)" : " <span class='pflicht' aria-hidden='true'>*</span>") +
      "<input id='" + id + "' name='" + id + "' type='" + (o.art || "text") + "'" + (o.frei ? "" : " required") + (o.auto ? " autocomplete='" + o.auto + "'" : "") + (o.modus ? " inputmode='" + o.modus + "'" : "") + " aria-describedby='" + id + "-f'></label><p class='fehler' role='alert' id='" + id + "-f' hidden></p></div>";
  }
  function adresse(v, titel) {
    return "<div class='felder'>" + feld(v + "vorname", "Vorname", { auto: "given-name" }) + feld(v + "name", "Nachname", { auto: "family-name" }) +
      feld(v + "strasse", "Strasse und Nummer", { breit: true, auto: "address-line1" }) + feld(v + "zusatz", "Adresszusatz", { breit: true, frei: true, auto: "address-line2" }) +
      feld(v + "plz", "PLZ", { auto: "postal-code", modus: "numeric" }) + feld(v + "ort", "Ort", { auto: "address-level2" }) +
      "<label class='f breit' for='" + v + "land'>Land <span class='pflicht' aria-hidden='true'>*</span><select id='" + v + "land' name='" + v + "land' autocomplete='country' required>" + EINST.laender.map(function (l) { return "<option value='" + l[0] + "'>" + esc(l[1]) + "</option>"; }).join("") + "</select></label></div>";
  }
  function versandGewaehlt() { var r = ziel.querySelector("input[name=versand]:checked"); return r ? EINST.versand.filter(function (v) { return v.id === r.value; })[0] : EINST.versand[0] || null; }  // vor dem ersten Zeichnen gibt es noch keine Auswahl: erste Versandart
  function summeHtml() {
    var l = K.lies(), s = K.summe(), v = versandGewaehlt(), vk = v ? K.versand(s.chf) : null, n = K.anzahl();
    return "<h2>Deine Bestellung</h2><ul>" + l.map(function (x) {
      return "<li><span>" + x.menge + " × " + esc(x.name) + "</span><span>" + (x.preis ? (x.ab ? "ab " : "") + chf(x.preis * x.menge) : "auf Anfrage") + "</span><small>" + x.zeilen.map(function (z) { return esc(z[0]) + ": " + esc(z[1]); }).join(" · ") + "</small></li>";
    }).join("") + "</ul><table>" +
      "<tr><td>Zwischensumme (" + n + (n === 1 ? " Stück" : " Stücke") + ")</td><td>" + (s.ab ? "ab " : "") + chf(s.chf) + "</td></tr>" +
      "<tr><td>Versand</td><td>" + (vk == null ? "noch offen" : vk === 0 ? "kostenlos" : chf(vk)) + "</td></tr>" +
      "<tr class='tot'><td>Total</td><td>" + (s.ab ? "ab " : "") + chf(s.chf + (vk || 0)) + "</td></tr></table>" +
      "<p class='klein'>Preise in Schweizer Franken. Die Preise sind noch Richtpreise und nicht verbindlich. <a href='../warenkorb/index.html'>Warenkorb ändern</a></p>";
  }
  function zeige() {
    var l = K.lies(), s = K.summe();
    if (!l.length) { ziel.innerHTML = "<div class='leer'><p>Dein Warenkorb ist leer.</p><a class='sw-btn' href='../shop/index.html'>Zur Kollektion</a></div>"; return; }
    if (s.offen) { ziel.innerHTML = "<div class='leer'><p>Mindestens ein Stück im Warenkorb hat noch keinen Preis. Solche Stücke lassen sich noch nicht bestellen.</p><a class='sw-btn' href='../warenkorb/index.html'>Zum Warenkorb</a></div>"; return; }
    ziel.innerHTML = "<form id='f' class='kasse' novalidate><div>" +
      (EINST.offen ? "" : "<div class='kasten warn'><p><b>Entwurf.</b> Die Kasse ist noch nicht offen. Du kannst das Formular ausprobieren; es wird nichts übertragen, nichts gespeichert und nichts bestellt.</p></div>") +
      "<p class='klein' style='margin:0 0 10px'>Felder mit <span style='color:var(--pink)'>*</span> sind nötig.</p>" +
      "<fieldset><legend>1. Kontakt</legend><div class='felder'>" + feld("email", "E-Mail-Adresse", { art: "email", auto: "email", breit: true }) + feld("telefon", "Telefon für Rückfragen zur Lieferung", { art: "tel", auto: "tel", frei: true, breit: true }) + "</div>" +
      "<p class='klein'>An diese Adresse kommen Bestellbestätigung und Sendungsnummer. Keine Werbung ohne deine Einwilligung.</p></fieldset>" +
      "<fieldset><legend>2. Lieferadresse</legend>" + adresse("l") +
      "<label class='haken'><input type='checkbox' id='andere'> <span>Rechnungsadresse weicht ab</span></label><div id='radr' hidden><h2 style='font-size:15px;margin:6px 0 10px'>Rechnungsadresse</h2>" + adresse("r") + "</div></fieldset>" +
      "<fieldset><legend>3. Versand</legend>" + EINST.versand.map(function (v, i) {
        return "<label class='wahl'><input type='radio' name='versand' value='" + v.id + "'" + (i === 0 ? " checked" : "") + "><span><b>" + esc(v.name) + "</b><small>" + esc(v.text) + "</small></span><span class='pr'>" + (K.versand(K.summe().chf) === 0 ? "kostenlos" : chf(K.versand(K.summe().chf))) + "</span></label>";
      }).join("") + "<div class='kasten warn' id='zoll' hidden><p><b>Lieferung in die EU:</b> Die CHF 7.– gelten für die Schweiz und Liechtenstein. Für die EU nennen wir Versandkosten, Lieferzeit, Zoll und Einfuhrsteuer vor der Bestellung, sobald sie feststehen.</p></div><p class='klein'>Viele Stücke werden erst nach der Bestellung gefertigt. Die Lieferzeit hängt vom Stück ab. Brauchst du es zu einem bestimmten Datum, frag uns vor der Bestellung. Einzelheiten: <a href='../recht/versand-rueckgabe.html' target='_blank' rel='noopener'>Versand und Rückgabe</a>.</p></fieldset>" +
      "<fieldset><legend>4. Zahlung</legend>" + EINST.zahlung.map(function (z, i) {
        return "<label class='wahl'><input type='radio' name='zahlung' value='" + z.id + "'" + (i === 0 ? " checked" : "") + "><span><b>" + esc(z.name) + "</b><small>" + esc(z.text) + "</small></span></label>";
      }).join("") + "<p class='klein'>Bezahlt wird erst nach dem Klick auf «Zahlungspflichtig bestellen». Brillaure sieht und speichert keine Kartendaten.</p></fieldset>" +
      "<fieldset><legend>5. Bemerkung</legend><label class='f' for='bemerkung'>Nachricht zur Bestellung (freiwillig)<textarea id='bemerkung' name='bemerkung' maxlength='500'></textarea></label></fieldset>" +
      "</div><aside class='summe' aria-label='Bestellübersicht'><div id='sum'>" + summeHtml() + "</div>" +
      "<label class='haken'><input type='checkbox' id='agb' required aria-describedby='agb-f'> <span>" + zustimmung() + "</span></label><p class='fehler' role='alert' id='agb-f' hidden></p>" +
      "<p class='klein' style='margin-top:0'>Wie wir deine Angaben verwenden, steht in der <a href='../recht/datenschutz.html' target='_blank' rel='noopener'>Datenschutzerklärung</a>. Für dich angefertigte Stücke (Gravur, Name, Sondergrösse) sind von der Rückgabe ausgenommen.</p>" +
      "<button class='sw-btn' type='submit'>" + (EINST.offen ? "Zahlungspflichtig bestellen" : "Bestellung prüfen (Entwurf)") + "</button>" +
      "<p class='klein' id='meldung' role='alert'></p></aside></form>";
  }
  function landGewechselt(sel) {   // Zahlentastatur nur im Inland; Zollhinweis bei Lieferung in die EU
    var v = sel.id.slice(0, 1), in_ = EINST.inland.indexOf(sel.value) >= 0, p = document.getElementById(v + "plz");
    if (in_) p.setAttribute("inputmode", "numeric"); else p.removeAttribute("inputmode");
    if (p.value) pruefe(p);
    if (v === "l") document.getElementById("zoll").hidden = in_;
  }
  function meldungZu(el) {   // "" = in Ordnung; Leerzeichen am Rand zählen nicht
    if (el.id === "agb") return el.checked ? "" : "Bitte bestätigen, sonst kann nicht bestellt werden.";
    var w = el.value.trim();
    if (!w) return el.required ? "Bitte ausfüllen." : "";
    if (el.type === "email" && !/^[^@\s]+@[^@\s.]+(\.[^@\s.]+)*\.[^@\s.]{2,}$/.test(w)) return "Bitte eine gültige E-Mail-Adresse eingeben, z. B. name@example.ch.";
    if (el.type === "tel" && !(/^[+\d ]+$/.test(w) && w.replace(/\D/g, "").length >= 7)) return "Bitte eine gültige Telefonnummer eingeben: nur Ziffern, Leerzeichen und +.";
    if (/plz$/.test(el.id) && EINST.inland.indexOf(document.getElementById(el.id.charAt(0) + "land").value) >= 0 && !/^[1-9]\d{3}$/.test(w)) return "Bitte eine vierstellige Postleitzahl eingeben.";
    return "";
  }
  function pruefe(el) {
    if (el.closest("[hidden]")) return true;
    var t = meldungZu(el), ok = !t, f = document.getElementById(el.id + "-f");
    el.setAttribute("aria-invalid", ok ? "false" : "true"); if (f) { f.textContent = t; f.hidden = ok; }
    return ok;
  }
  function wert(id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; }
  function adrText(v) { var s = document.getElementById(v + "land"); return wert(v + "vorname") + " " + wert(v + "name") + "\n" + wert(v + "strasse") + (wert(v + "zusatz") ? "\n" + wert(v + "zusatz") : "") + "\n" + wert(v + "plz") + " " + wert(v + "ort") + "\n" + s.options[s.selectedIndex].text; }
  ziel.addEventListener("change", function (e) {
    if (e.target.id === "andere") { var r = document.getElementById("radr"); r.hidden = !e.target.checked; }
    if (e.target.id === "lland" || e.target.id === "rland") landGewechselt(e.target);
    if (e.target.name === "versand") document.getElementById("sum").innerHTML = summeHtml();
  });
  ziel.addEventListener("focusout", function (e) { if (e.target.matches && e.target.matches("input[required], select[required], input[type=tel]") && e.target.type !== "checkbox") pruefe(e.target); });
  // Beim Tippen auf den Knopf darf das Feld den Fokus behalten: sonst verschiebt die verschwindende Fehlermeldung den Knopf und der Klick geht daneben
  ziel.addEventListener("mousedown", function (e) { if (e.target.closest("button[type=submit]")) e.preventDefault(); });
  ziel.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, erste = null;
    [].forEach.call(f.querySelectorAll("input, select"), function (el) { if (el.type !== "radio" && el.id !== "andere" && !pruefe(el) && !erste) erste = el; });
    var m = document.getElementById("meldung");
    if (erste) { m.textContent = "Bitte die markierten Felder prüfen."; erste.scrollIntoView({ block: "center" }); erste.focus({ preventScroll: true }); return; }
    var l = K.lies(), s = K.summe(), v = versandGewaehlt(), z = EINST.zahlung.filter(function (x) { return x.id === f.zahlung.value; })[0], and = document.getElementById("andere").checked;
    var t = "BESTELLUNG (Entwurf – nicht gesendet)\n\n" + l.map(function (x) { return x.menge + " × " + x.name + " – " + (x.ab ? "ab " : "") + chf(x.preis * x.menge) + "\n" + x.zeilen.map(function (q) { return "   " + q[0] + ": " + q[1]; }).join("\n"); }).join("\n\n") +
      "\n\nZwischensumme: " + (s.ab ? "ab " : "") + chf(s.chf) + "\nVersand: " + v.name + " – " + (K.versand(s.chf) === 0 ? "kostenlos" : chf(K.versand(s.chf))) + "\nTotal: " + (s.ab ? "ab " : "") + chf(s.chf + K.versand(s.chf)) +
      "\n\nZahlung: " + z.name + "\nE-Mail: " + wert("email") + (wert("telefon") ? "\nTelefon: " + wert("telefon") : "") + "\n\nLieferadresse:\n" + adrText("l") + "\n\nRechnungsadresse:\n" + (and ? adrText("r") : "wie Lieferadresse") + (wert("bemerkung") ? "\n\nBemerkung:\n" + wert("bemerkung") : "");
    if (EINST.offen) { m.textContent = "Die Zahlung ist noch nicht angeschlossen."; return; }   // hier wird später an den Zahlungsanbieter übergeben
    var alt = [].slice.call(ziel.children); alt.forEach(function (x) { x.hidden = true; });
    ziel.insertAdjacentHTML("beforeend", "<div class='kasten vorschau'><h2 style='margin:0 0 8px;font-size:20px' tabindex='-1' id='vt'>So sähe deine Bestellung aus</h2><p>Es wurde <b>nichts gesendet, nichts gespeichert und nichts bestellt</b>. Sobald die Kasse offen ist, folgt hier die Zahlung und danach die Bestellbestätigung per E-Mail.</p><pre>" + esc(window.SWICE_T ? t.split("\n").map(function (z) { return /^(BESTELLUNG|\d+ ×|   |Zwischensumme|Versand|Total|Zahlung|E-Mail|Telefon|Lieferadresse|Rechnungsadresse|wie Liefer|Bemerkung:|Schweiz$)/.test(z) ? window.SWICE_T(z) : z; }).join("\n") : t) + "</pre><p><button type='button' class='sw-btn zweit' id='zurueck'>Zurück zum Formular</button> <a class='sw-btn zweit' href='../warenkorb/index.html'>Zurück zum Warenkorb</a></p></div>");
    document.getElementById("zurueck").addEventListener("click", function () { ziel.querySelector(".vorschau").remove(); alt.forEach(function (x) { x.hidden = false; }); f.querySelector("button[type=submit]").focus(); });
    document.getElementById("vt").focus(); window.scrollTo(0, 0);
  });
  document.addEventListener("swice-korb", function () { var s = document.getElementById("sum"); if (s && K.lies().length && !K.summe().offen) s.innerHTML = summeHtml(); else if (!document.querySelector(".vorschau")) zeige(); });
  zeige();
})();
