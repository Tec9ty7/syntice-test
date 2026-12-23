/* Brillaure – Skript der Seite konfigurator/index.html (ausgelagert, damit der Server Inline-Skripte verbieten kann) */
/* 3D-Ansicht: auf Produktseiten erst nach Klick laden (rund 6 MB), in der freien Zusammenstellung sofort */
(function () {
  var box = document.getElementById("drei"), SW = window.SWICE;
  if (!SW || !box) return;
  if (!SW.PR) { import("./drei.js"); return; }
  if (SW.PR.modell === "fehlt") return;
  document.body.classList.add("drei-wartet");
  var k = box.querySelector(".drei-start");   // erzeugte Produktseiten bringen den Knopf schon mit (kein Layoutsprung)
  if (!k) { k = document.createElement("button"); k.type = "button"; k.className = "drei-start";
    k.innerHTML = "<strong>In 3D ansehen</strong><small>Drehbares Modell, lädt 2 bis 6 MB</small>"; box.appendChild(k); }
  k.addEventListener("click", function () {
    k.disabled = true; k.firstChild.textContent = "3D-Ansicht lädt …";
    import("./drei.js").then(function () { k.remove(); document.body.classList.remove("drei-wartet"); box.scrollIntoView({ block: "center" }); },
      function () { k.firstChild.textContent = "3D-Ansicht nicht verfügbar"; });
  });
})();

/* «Passt dazu»: vier andere Stücke, zuerst gleicher Stein und gleiche Linie, lieber eine andere Schmuckart */
(function () {
  var SW = window.SWICE, K = window.SWICE_KARTE, L = window.SWICE_PRODUKTE, main = document.querySelector("[role=main]");
  if (!SW || !SW.PR || !K || !L || !main) return;
  var P = SW.PR, a = P.auswahl; K.bereite(P);
  function punkte(q) {
    K.bereite(q); var b = q.auswahl;
    return (b.stein === a.stein ? 4 : 0) + (q.gruppe === P.gruppe ? 4 : 0) + (b.art !== a.art ? 2 : 0) + (q._toene.indexOf(P._toene[0]) >= 0 ? 1 : 0);
  }
  var liste = L.filter(function (q) { return q.nr !== P.nr; }).map(function (q) { return [punkte(q), Math.abs(q.nr - P.nr), q]; })
    .sort(function (x, y) { return y[0] - x[0] || x[1] - y[1]; });
  var wahl = [], arten = {};   // höchstens zwei Stücke derselben Schmuckart
  liste.forEach(function (x) { var t = x[2].auswahl.art; if (wahl.length < 4 && (arten[t] || 0) < 2) { arten[t] = (arten[t] || 0) + 1; wahl.push(x[2]); } });
  if (!wahl.length) return;
  var sec = document.createElement("section"); sec.className = "dazu"; sec.setAttribute("aria-labelledby", "h-dazu");
  sec.innerHTML = "<h2 id='h-dazu'>Passt dazu</h2><div class='sw-karten'>" + wahl.map(function (q) { return K.html(q, "../", ""); }).join("") + "</div>";
  main.appendChild(sec);
})();

/* «Zuletzt angesehen»: steht nur im Browser (localStorage); höchstens vier andere Stücke */
(function () {
  var SW = window.SWICE, K = window.SWICE_KARTE, main = document.querySelector("[role=main]");
  if (!SW || !SW.PR || !K || !main) return;
  var l = K.liste("gesehen").filter(function (n) { return n !== SW.PR.nr; }).slice(0, 4);
  K.setze("gesehen", [SW.PR.nr].concat(l));
  if (!l.length) return;
  var sec = document.createElement("section"); sec.className = "dazu"; sec.setAttribute("aria-labelledby", "h-gesehen");
  sec.innerHTML = "<h2 id='h-gesehen'>Zuletzt angesehen</h2><div class='sw-karten'>" + l.map(function (n) { return K.html(window.SWICE_PRODUKTE.filter(function (p) { return p.nr === n; })[0], "../", ""); }).join("") + "</div>";
  main.appendChild(sec);
})();

/* Budget und «Vorschlag zeigen»: schlägt ein zufälliges Stück aus dem Sortiment vor, das ins Budget passt (Idee aus der Instagram-Auswertung, 21.12.2026) */
(function () {
  var K = window.SWICE_KARTE, L = window.SWICE_PRODUKTE, form = document.getElementById("optionen");
  if (!K || !L || !form) return;
  var jetzt = window.SWICE && window.SWICE.PR ? window.SWICE.PR.nr : 0, gezeigt = [];
  var box = document.createElement("section"); box.className = "zufall"; box.setAttribute("aria-labelledby", "h-zufall");
  box.innerHTML = "<h2 id='h-zufall'>Noch unentschlossen?</h2><p class='hinweis'>Budget eingeben, und wir zeigen ein Stück, das hineinpasst. Jeder Klick zeigt ein anderes.</p>" +
    "<div class='zeile'><div><label for='budget'>Budget in CHF (freiwillig)</label><input id='budget' type='number' inputmode='numeric' min='0' step='50' placeholder='z. B. 300'></div>" +
    "<button type='button' class='btn zweit' id='zufall'>Vorschlag zeigen</button></div><div id='zufall-ergebnis' aria-live='polite'></div>";
  form.parentNode.appendChild(box);   // unten in der Spalte, damit es den Kauf nicht unterbricht
  box.querySelector("#zufall").addEventListener("click", function () {
    var b = Math.max(0, parseFloat(box.querySelector("#budget").value) || 0), aus = box.querySelector("#zufall-ergebnis");
    var pool = L.filter(function (q) { K.bereite(q); return q.nr !== jetzt && (!b || q._ab <= b); });
    if (!pool.length) { aus.innerHTML = "<p class='hinweis'>Für CHF " + b + " gibt es noch kein Stück. Das günstigste kostet ab CHF " + Math.min.apply(null, L.map(function (q) { return q._ab; })) + ".</p>"; return; }
    var neu = pool.filter(function (q) { return gezeigt.indexOf(q.nr) < 0; }); if (!neu.length) { gezeigt = []; neu = pool; }   // nicht zweimal dasselbe, bis alle passenden gezeigt sind
    var q = neu[Math.floor(Math.random() * neu.length)]; gezeigt.push(q.nr);
    aus.innerHTML = "<div class='sw-karten'>" + K.html(q, "../", "") + "</div>";
  });
})();
