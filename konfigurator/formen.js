/* Brillaure – Steinformen und Helfer für Konfigurator (seite.js), 3D-Ansicht (drei.js) und verlobungsringe/seite.js */
(function () {
  "use strict";
  /* ---------- Steinformen (Punkte im Einheitsquadrat, y nach unten) ---------- */
  function pot(v, p) { return (v < 0 ? -1 : 1) * Math.pow(Math.abs(v), p); }
  function kurve(fn, n) { var a = []; for (var i = 0; i < n; i++) a.push(fn(i / n * 2 * Math.PI)); return a; }
  function teile(poly, k) { var a = []; for (var i = 0; i < poly.length; i++) { var p = poly[i], q = poly[(i + 1) % poly.length]; for (var j = 0; j < k; j++) a.push([p[0] + (q[0] - p[0]) * j / k, p[1] + (q[1] - p[1]) * j / k]); } return a; }
  function achteck(w, h, c) { return [[-w + c, -h], [w - c, -h], [w, -h + c], [w, h - c], [w - c, h], [-w + c, h], [-w, h - c], [-w, -h + c]]; }
  var FORM = {
    rund: kurve(function (t) { return [Math.cos(t), Math.sin(t)]; }, 32),
    oval: kurve(function (t) { return [0.74 * Math.cos(t), Math.sin(t)]; }, 32),
    kissen: kurve(function (t) { return [0.9 * pot(Math.cos(t), 0.5), 0.9 * pot(Math.sin(t), 0.5)]; }, 32),
    marquise: kurve(function (t) { return [0.52 * pot(Math.cos(t), 1.5), Math.sin(t)]; }, 32),
    tropfen: kurve(function (t) { return [0.66 * Math.cos(t) * Math.sqrt(Math.max(0, 1 - Math.sin(t))), -Math.sin(t)]; }, 32),
    herz: kurve(function (t) { return [16 * Math.pow(Math.sin(t), 3) / 17, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17 - 0.14]; }, 32),
    trillion: kurve(function (t) {
      var d = ((t % (2 * Math.PI / 3)) + 2 * Math.PI / 3) % (2 * Math.PI / 3) - Math.PI / 3;
      var r = Math.min(0.5 / Math.cos(d), 0.86) * 1.15, w = t - Math.PI / 2 - Math.PI / 3;
      return [r * Math.cos(w), r * Math.sin(w) + 0.12];
    }, 36),
    prinzess: teile([[-0.84, -0.84], [0.84, -0.84], [0.84, 0.84], [-0.84, 0.84]], 4),
    smaragd: teile(achteck(0.7, 1, 0.24), 2),
    radiant: teile(achteck(0.74, 1, 0.2), 2),
    achteck: teile(achteck(0.86, 0.86, 0.3), 2)
  };
  function skal(pts, f) { return pts.map(function (p) { return [p[0] * f, p[1] * f]; }); }
  function umfang(pts) { var u = 0; for (var i = 0; i < pts.length; i++) { var q = pts[(i + 1) % pts.length]; u += Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]); } return u; }
  // m Punkte gleichmässig auf geschlossener Linie, mit Tangentenwinkel
  function verteile(pts, m) {
    var u = umfang(pts), aus = [], ziel = 0, weg = 0, i = 0, n = pts.length;
    for (var k = 0; k < m; k++) {
      ziel = u * k / m;
      while (true) {
        var p = pts[i % n], q = pts[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
        if (weg + l >= ziel || i > n * 2) { var f = l ? (ziel - weg) / l : 0; aus.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, Math.atan2(q[1] - p[1], q[0] - p[0])]); break; }
        weg += l; i++;
      }
    }
    return aus;
  }
  function krappenPunkte(form, anzahl) {
    var o = FORM[form] || FORM.rund, aus = [];
    for (var k = 0; k < anzahl; k++) {
      var w = (anzahl === 4 ? Math.PI / 4 : Math.PI / 6) + k * 2 * Math.PI / anzahl, best = 0, bd = 9;
      for (var i = 0; i < o.length; i++) { var d = Math.abs(Math.atan2(Math.sin(Math.atan2(o[i][1], o[i][0]) - w), Math.cos(Math.atan2(o[i][1], o[i][0]) - w))); if (d < bd) { bd = d; best = i; } }
      aus.push(o[best]);
    }
    return aus;
  }
  function mmAusKarat(ct) { return 6.5 * Math.pow(ct, 1 / 3); }
  window.SWICE_FORMEN = { FORM: FORM, kurve: kurve, skal: skal, umfang: umfang, verteile: verteile, krappen: krappenPunkte, mmAusKarat: mmAusKarat };
})();
