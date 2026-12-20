/* Brillaure – Skript der Seite konfigurator/index.html (ausgelagert, damit der Server Inline-Skripte verbieten kann) */
/* 3D-Ansicht: auf Produktseiten erst nach Klick laden (rund 6 MB), in der freien Zusammenstellung sofort */
(function () {
  var box = document.getElementById("drei"), SW = window.SWICE;
  if (!SW || !box) return;
  if (!SW.PR) { import("./drei.js"); return; }
  if (SW.PR.modell === "fehlt") return;
  document.body.classList.add("drei-wartet");
  var k = document.createElement("button"); k.type = "button"; k.className = "drei-start";
  k.innerHTML = "<strong>In 3D ansehen</strong><small>Drehbares Modell, lädt 2 bis 6 MB</small>";
  box.appendChild(k);
  k.addEventListener("click", function () {
    k.disabled = true; k.firstChild.textContent = "3D-Ansicht lädt …";
    import("./drei.js").then(function () { k.remove(); document.body.classList.remove("drei-wartet"); },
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
