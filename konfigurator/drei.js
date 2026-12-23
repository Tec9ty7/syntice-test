/* Brillaure-Konfigurator – 3D-Ansicht. Baut das gewählte Stück aus Massen (mm) und zeigt es drehbar.
   Braucht window.SWICE aus index.html (Zustand, Sortiment, Steinformen) und Three.js (fremd/three-r187, MIT). */
import * as T from "./fremd/three-r187/three.module.js";

const SW = window.SWICE, box = document.getElementById("drei");
if (SW && box) { try { start(); } catch (e) { console.warn("3D nicht verfügbar:", e); document.body.classList.remove("hat3d"); } }

function start() {
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2));   // mindestens 1,5-fach: schärfere Facetten auch auf normalen Bildschirmen
  renderer.toneMapping = T.NeutralToneMapping;   // Neutral hält die Metallfarben
  renderer.toneMappingExposure = 1;
  box.appendChild(renderer.domElement);
  document.body.classList.add("hat3d");

  // Solange Formen aus Dateien fehlen, bleibt das letzte Bild stehen (am Anfang «lädt»), statt kurz eine vereinfachte Form zu zeigen; höchstens 10 s
  let offen = 0, frist = 0; box.classList.add("laedt");
  const warte = p => { offen++; frist = performance.now() + 10000; p.finally(() => { offen--; }); };
  const scene = new T.Scene();
  scene.background = hohlkehle();
  const licht = umgebung(renderer, 0, 0x707176);   // heller Raum auch in den Steinen, sonst wirken sie schwarz
  scene.environment = studiolicht(renderer);
  const cam = new T.PerspectiveCamera(28, 4 / 3, 0.1, 5000);
  const wurzel = new T.Group(); scene.add(wurzel);

  /* ---------- Material ---------- */
  const METALL = { weiss: [0xeeece8, 0.07], gelb: [0xffd480, 0.08], rose: [0xf4bda8, 0.08] };
  const metallCache = {}, steinCache = {};
  // rau: mattierte Fläche (Verschluss), sonst die Politur des Metalls
  function metall(ton, rau) {
    const k = ton + (rau || "");
    if (!metallCache[k]) { const m = METALL[ton] || METALL.weiss; metallCache[k] = new T.MeshStandardMaterial({ color: m[0], metalness: 1, roughness: rau || m[1], side: T.DoubleSide, envMapIntensity: rau > 0.24 ? 1.6 : 1.1 }); }
    return metallCache[k];
  }
  const IOR = { diamant: [2.42, 0.014], moissanit: [2.65, 0.03], rubin: [1.77, 0.008], saphir: [1.77, 0.008], smaragd: [1.58, 0.007] };
  // schluck3d (produkte.js): Faktor für die Farbtiefe heller Farbsteine, z. B. 0.5 = halb so dunkel (nur dieses Produkt)
  // Stein als echter Strahlengang: Licht tritt ein, wird an den Facetten innen gespiegelt und tritt gebrochen wieder aus.
  // Helle Farbsteine (Moissanit rosa, gelb, grün; Nr. 56): eigene Farbtiefe, sonst wird Rosa weinrot und Gelb braun. [Faktor für die Farbtiefe, Ton für den Strahlengang, Faktor für die Tönung, Körperfarbe 0–1 (heller Grundton, sonst wirkt Gelb oliv)]
  const ZART = { "#f08fb4": [0.16, "#f39ac8"], "#f2cf4a": [0.1, "#ffd23c", 1.0, 0.5], "#4cc47c": [0.8] };
  function stein(hex, form, art) {
    const key = hex + "|" + form + "|" + art;
    if (!steinCache[key]) {
      const zart = ZART[String(hex).toLowerCase()], c = new T.Color(zart && zart[1] || hex), hsl = {}; c.getHSL(hsl);
      if (Math.max(c.r, c.g, c.b) < 0.08) return steinCache[key] = new T.MeshPhysicalMaterial({ color: 0x08080a, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, reflectivity: 0.9, envMapIntensity: 1.5, flatShading: true });   // schwarzer Moissanit ist undurchsichtig: nur Glanz auf den Facetten
      const bunt = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b), farbig = bunt > 0.18, kraft = Math.min(1, bunt / 0.55);
      const ton = farbig ? (zart && zart[3] ? c.clone() : new T.Color().setHSL(hsl.h, Math.min(1, hsl.s * 0.82), Math.max(0.5, Math.min(0.78, hsl.l + 0.08)))) : new T.Color(1, 1, 1);   // mit Körperfarbe: Ton ungebleicht
      const eb = steinGeo(form).userData.ebenen, feld = []; for (let i = 0; i < 128; i++) feld.push(i < eb.length ? eb[i] : new T.Vector4(0, 1, 0, 9));
      const io = IOR[art] || IOR.diamant;
      steinCache[key] = new T.ShaderMaterial({
        uniforms: { E: { value: feld }, np: { value: Math.min(128, eb.length) }, env: { value: licht.wuerfel }, ton: { value: ton }, schluck: { value: farbig ? 2.3 * kraft * ((SW.PR && SW.PR.schluck3d) || 1) * (zart ? zart[0] : 1) : 0.0 }, faerb: { value: farbig ? Math.min(0.9, 0.45 * kraft * (zart && zart[2] || 1)) : 0.0 }, koerper: { value: zart && zart[3] || 0.0 }, ior: { value: io[0] }, streu: { value: io[1] } },
        vertexShader: `varying vec3 vPos; varying vec3 vCam; varying mat3 vM;
          void main(){ mat4 m = modelMatrix;
          #ifdef USE_INSTANCING
            m = modelMatrix * instanceMatrix;
          #endif
            vPos = position; vCam = (inverse(m) * vec4(cameraPosition, 1.0)).xyz; vM = mat3(m);
            gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0); }`,
        fragmentShader: `uniform vec4 E[128]; uniform int np; uniform samplerCube env; uniform vec3 ton; uniform float schluck; uniform float faerb; uniform float koerper; uniform float ior; uniform float streu;
          varying vec3 vPos; varying vec3 vCam; varying mat3 vM;
          vec3 probe(vec3 d){ return textureCube(env, normalize(vM * d)).rgb; }
          void main(){
            vec3 v = normalize(vPos - vCam);
            vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos))); if (dot(n, v) > 0.0) n = -n;
            float f0 = pow((ior - 1.0) / (ior + 1.0), 2.0);
            float fr = f0 + (1.0 - f0) * pow(1.0 - max(dot(-v, n), 0.0), 5.0);
            vec3 spiegel = probe(reflect(v, n));
            vec3 d = refract(v, n, 1.0 / ior), p = vPos, col = vec3(0.0); float w = 1.0, weg = 0.0;
            for (int b = 0; b < 7; b++) {
              float tmin = 1e9; vec3 hn = vec3(0.0, 1.0, 0.0);
              for (int i = 0; i < 128; i++) { if (i >= np) break; float dn = dot(d, E[i].xyz); if (dn > 1e-4) { float t = (E[i].w - dot(p, E[i].xyz)) / dn; if (t > 1e-4 && t < tmin) { tmin = t; hn = E[i].xyz; } } }
              if (tmin > 1e8) break;
              p += d * tmin; weg += tmin;
              vec3 o = refract(d, -hn, ior);
              if (dot(o, o) > 0.0) {
                float fe = f0 + (1.0 - f0) * pow(1.0 - max(dot(o, hn), 0.0), 5.0);
                vec3 oR = refract(d, -hn, ior * (1.0 - streu)), oB = refract(d, -hn, ior * (1.0 + streu));
                vec3 s = vec3(probe(dot(oR, oR) > 0.0 ? oR : o).r, probe(o).g, probe(dot(oB, oB) > 0.0 ? oB : o).b);
                col += w * (1.0 - fe) * s * exp(-schluck * weg * (1.0 - ton)); w *= fe; if (w < 0.02) break;
              }
              d = reflect(d, hn);
            }
            col += w * probe(d) * exp(-schluck * weg * (1.0 - ton)) * 0.5;
            col *= mix(vec3(1.0), ton * 1.25, faerb);
            col = mix(col, ton * max(dot(col, vec3(0.3, 0.59, 0.11)) * 1.3, 0.75), koerper);
            gl_FragColor = vec4(spiegel * fr + col * (1.0 - fr), 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`
      });
    }
    return steinCache[key];
  }
  // Steine auf KI-Modellen: Das Modell hat keine Steinform. Darum wird jede Steinfläche im Shader in runde Brillanten geteilt:
  // «pave» = viele kleine Steine (Zellen im Raum), «einzel» = je erkanntem Fleck ein grosser Stein (Mittelpunkte aus modelle/p{nr}.json).
  // Jeder Stein hat Tafel, Kronen- und Rundistfacetten, spiegelt und wirft Licht gebrochen mit Farbzerlegung zurück.
  const glitzerCache = {};
  function glitzer(hex, art, zelle, metallfarbe) {
    const zentren = null, key = hex + "|" + art + "|" + zelle.toFixed(4) + "|" + metallfarbe.getHexString();
    if (!glitzerCache[key]) {
      const c = new T.Color(hex), hsl = {}; c.getHSL(hsl);
      const bunt = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b), farbig = bunt > 0.18, kraft = Math.min(1, bunt / 0.55);
      const ton = farbig ? new T.Color().setHSL(hsl.h, Math.min(1, hsl.s * 0.82), Math.max(0.5, Math.min(0.78, hsl.l + 0.08))) : new T.Color(1, 1, 1), io = IOR[art] || IOR.diamant;
      const zf = []; for (let i = 0; i < 8; i++) { const z = zentren && zentren[i]; zf.push(z ? new T.Vector4(z[0], z[1], z[2], z[3]) : new T.Vector4(0, 0, 0, -1)); }
      glitzerCache[key] = new T.ShaderMaterial({
        side: T.DoubleSide,
        uniforms: { env: { value: licht.wuerfel }, ton: { value: ton }, faerb: { value: farbig ? 0.85 * kraft : 0.0 }, ior: { value: io[0] }, streu: { value: io[1] }, zelle: { value: zelle }, metall: { value: metallfarbe.clone() }, Z: { value: zf }, nz: { value: zentren ? Math.min(8, zentren.length) : 0 } },
        vertexShader: `varying vec3 vPos; varying vec3 vCam; varying vec3 vN;
          void main(){ vPos = position; vN = normal; vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform samplerCube env; uniform vec3 ton; uniform float faerb; uniform float ior; uniform float streu; uniform float zelle; uniform vec3 metall; uniform vec4 Z[8]; uniform int nz;
          varying vec3 vPos; varying vec3 vCam; varying vec3 vN;
          vec3 zufall(vec3 z){ return fract(sin(vec3(dot(z, vec3(127.1, 311.7, 74.7)), dot(z, vec3(269.5, 183.3, 246.1)), dot(z, vec3(113.5, 271.9, 124.6)))) * 43758.5453) - 0.5; }
          void main(){
            vec3 v = normalize(vPos - vCam);
            vec3 n = normalize(vN); if (dot(n, v) > 0.0) n = -n;
            // Mittelpunkt und Grösse des Steins, zu dem dieser Punkt gehört
            vec3 c = vec3(0.0), kenn = vec3(0.0); float R = zelle * 0.6, rand = 1.0, teile = 8.0;
            if (nz > 0) {
              float best = 1e9; for (int i = 0; i < 8; i++) { if (i >= nz) break; float e = distance(vPos, Z[i].xyz) / Z[i].w; if (e < best) { best = e; c = Z[i].xyz; R = Z[i].w * 1.02; kenn = vec3(float(i) + 3.0); } }
              teile = 16.0;
            } else {
              // Raster in der Ebene, auf die die Fläche am ehesten schaut (versetzte Reihen wie bei echtem Pavé); so reisst das Muster auf gewölbten Flächen nicht
              vec3 an = abs(n); int ax = an.x > an.y && an.x > an.z ? 0 : (an.y > an.z ? 1 : 2);
              vec2 uv = ax == 0 ? vPos.yz : (ax == 1 ? vPos.xz : vPos.xy), best = vec2(0.0); float zh = zelle * 0.866, f1 = 1e9, f2 = 1e9, reihe0 = floor(uv.y / zh);
              for (int y = -1; y <= 1; y++) { float reihe = reihe0 + float(y), ver = 0.5 * mod(reihe, 2.0), sp0 = floor(uv.x / zelle - ver);
                for (int x = -1; x <= 1; x++) { float sp = sp0 + float(x); vec2 pt = vec2((sp + 0.5 + ver) * zelle, (reihe + 0.5) * zh); float e = distance(uv, pt);
                  if (e < f1) { f2 = f1; f1 = e; best = pt; kenn = vec3(sp, reihe, float(ax)); } else if (e < f2) f2 = e; } }
              c = ax == 0 ? vec3(vPos.x, best) : (ax == 1 ? vec3(best.x, vPos.y, best.y) : vec3(best, vPos.z)); R = zelle * 0.53;
              rand = smoothstep(0.0, 0.07, (f2 - f1) / zelle);            // Naht zwischen zwei Steinen: Metallkorn
            }
            vec3 rel = vPos - c, rt = rel - n * dot(rel, n); float d = length(rt) / R;
            vec3 t1 = normalize(cross(n, abs(n.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), t2 = cross(n, t1);
            float w = atan(dot(rt, t2), dot(rt, t1)), schritt = 6.2831853 / teile;
            float zone = d < 0.42 ? 0.0 : (d < 0.74 ? 1.0 : 2.0), sek = floor(w / schritt + (zone > 1.5 ? 0.0 : 0.5)), wm = (sek + (zone > 1.5 ? 0.5 : 0.0)) * schritt;
            vec3 aussen = cos(wm) * t1 + sin(wm) * t2, h = zufall(kenn * 7.0 + vec3(sek, zone, 1.0));
            vec3 nf = normalize(n + aussen * (zone < 0.5 ? 0.0 : (zone < 1.5 ? 0.55 : 0.95)) + h * 0.07);
            float f0 = pow((ior - 1.0) / (ior + 1.0), 2.0), fr = f0 + (1.0 - f0) * pow(1.0 - max(dot(-v, nf), 0.0), 5.0);
            vec3 spiegel = textureCube(env, reflect(v, nf), 1.0).rgb;
            // im Stein: an einer Pavillonfacette zurück nach oben (Pfeilmuster eines Brillanten)
            float sek2 = floor(w / schritt), wp = (sek2 + 0.5) * schritt; vec3 aus2 = cos(wp) * t1 + sin(wp) * t2, h2 = zufall(kenn * 3.0 + vec3(sek2, 9.0, zone));
            vec3 dd = refract(v, nf, 1.0 / ior), a = reflect(dd, normalize(-n + aus2 * 0.78 + h2 * 0.12));
            a = reflect(a, normalize(-n - aus2 * 0.78 + h2 * 0.12));
            vec3 raus = normalize(mix(a, n, 0.25)), q = (aus2 + h2) * streu * 5.0;
            vec3 funke = vec3(textureCube(env, normalize(raus + q), 1.0).r, textureCube(env, raus, 1.0).g, textureCube(env, normalize(raus - q), 1.0).b);
            // Hell-Dunkel-Muster der Facetten (wechselt beim Drehen), darüber die Lichtfunken
            float hd = 0.5 + 0.5 * sin(dot(raus, vec3(5.0, 7.0, 3.0)) * 2.2 + (h.x + h2.y) * 9.0); hd = zone < 0.5 ? 0.55 + 0.45 * hd : hd;
            vec3 col = mix(vec3(0.10), vec3(0.85), hd * hd) * mix(vec3(1.0), ton * 1.15, faerb) + funke * 0.75;
            vec3 stein = spiegel * fr + col * (1.0 - fr);
            vec3 korn = textureCube(env, reflect(v, n), 2.0).rgb * metall * 0.8;        // Metall zwischen den Steinen
            // Form des Stücks erhalten: echte (ungeglättete) Flächenrichtung schattiert Steine und Naht
            vec3 ng = normalize(cross(dFdx(vPos), dFdy(vPos))); if (dot(ng, v) > 0.0) ng = -ng;
            float form = (0.3 + 0.7 * pow(max(dot(ng, -v), 0.0), 1.4)) * (0.78 + 0.22 * ng.y);
            gl_FragColor = vec4(mix(korn * 0.7, stein, rand * (nz > 0 ? 1.0 : smoothstep(1.0, 0.82, d))) * form, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`
      });
    }
    return glitzerCache[key];
  }
  /* ---------- Geometrie ---------- */
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const punkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function umriss(form, grob) { const o = SW.FORM[form] || SW.FORM.rund; return grob && o.length > 20 ? o.filter((p, i) => i % 2 === 0) : o; }

  const geoCache = {};
  // Facettierter Stein, Rundiste bei y = 0, Radius 1 (lange Achse), Tafel oben.
  function steinGeo(form) {
    if (geoCache[form]) return geoCache[form];
    const o = umriss(form, true), n = o.length, v = [];
    const P = (i, s, y) => { const p = o[((i % n) + n) % n]; return [p[0] * s, y, p[1] * s]; };
    const tri = (a, b, c) => {
      const nn = kreuz(sub(b, a), sub(c, a)), z = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 + 0.2, (a[2] + b[2] + c[2]) / 3];
      if (punkt(nn, z) < 0) v.push(...a, ...c, ...b); else v.push(...a, ...b, ...c);
    };
    const viereck = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
    if (form === "smaragd" || form === "achteck") {
      // Treppenschliff: drei Stufen oben, zwei unten, dann der Kiel
      const ob = [[1, 0], [0.87, 0.11], [0.74, 0.19], [0.6, 0.25]], un = [[1, 0], [0.76, -0.3], [0.48, -0.58]], kiel = form === "smaragd" ? [0.03, 0.36] : [0.03, 0.03];
      const K = i => { const p = o[i % n]; return [p[0] * kiel[0], -0.82, p[1] * kiel[1]]; };
      for (let i = 0; i < n; i++) {
        for (let a = 0; a < 3; a++) viereck(P(i, ob[a][0], ob[a][1]), P(i + 1, ob[a][0], ob[a][1]), P(i + 1, ob[a + 1][0], ob[a + 1][1]), P(i, ob[a + 1][0], ob[a + 1][1]));
        tri(P(i, 0.6, 0.25), P(i + 1, 0.6, 0.25), [0, 0.25, 0]);
        for (let a = 0; a < 2; a++) viereck(P(i, un[a][0], un[a][1]), P(i + 1, un[a][0], un[a][1]), P(i + 1, un[a + 1][0], un[a + 1][1]), P(i, un[a + 1][0], un[a + 1][1]));
        viereck(P(i, 0.48, -0.58), P(i + 1, 0.48, -0.58), K(i + 1), K(i));
      }
    } else {
      // Brillantschliff nach den üblichen Proportionen: Tafel 57 %, Kronenhöhe ca. 15 %, Pavillontiefe ca. 43 % des Durchmessers.
      // Tafel, Tafelfacetten (Stern), Hauptfacetten oben (Drachen), obere und untere Rundistfacetten, Hauptfacetten unten.
      const hc = 0.3, oben = [0, hc, 0], spitze = [0, -0.864, 0];
      for (let k = 0; k < n; k += 2) {
        const G0 = P(k, 1, 0), Gm = P(k + 1, 1, 0), G1 = P(k + 2, 1, 0), T0 = P(k, 0.57, hc), T1 = P(k + 2, 0.57, hc);
        const C = P(k + 1, 0.76, 0.205), Cv = P(k - 1, 0.76, 0.205), L = P(k + 1, 0.23, -0.68), Lv = P(k - 1, 0.23, -0.68);
        tri(T0, T1, oben); tri(T0, C, T1); viereck(T0, Cv, G0, C); tri(C, G0, Gm); tri(C, Gm, G1);
        viereck(spitze, Lv, G0, L); tri(G0, Gm, L); tri(Gm, G1, L);
      }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
    const eb = [], gesehen = {};
    for (let i = 0; i < v.length; i += 9) {
      const a = [v[i], v[i + 1], v[i + 2]], nn = kreuz(sub([v[i + 3], v[i + 4], v[i + 5]], a), sub([v[i + 6], v[i + 7], v[i + 8]], a)), l = Math.hypot(nn[0], nn[1], nn[2]) || 1;
      const e = [nn[0] / l, nn[1] / l, nn[2] / l]; e.push(punkt(e, a));
      const k = e.map(x => x.toFixed(3)).join(","); if (gesehen[k]) continue; gesehen[k] = 1;
      let aussen = false; if (form === "herz") for (let j = 0; j < v.length && !aussen; j += 3) aussen = e[0] * v[j] + e[1] * v[j + 1] + e[2] * v[j + 2] > e[3] + 1e-3;   // Fläche in einer Einbuchtung (Herz) schneidet den Stein: nicht als Grenze für den Strahlengang nehmen, sonst weisse Flecken
      if (!aussen) eb.push(new T.Vector4(e[0], e[1], e[2], e[3]));
    }
    g.userData.ebenen = eb; g.userData.fest = true;
    return (geoCache[form] = g);
  }
  // Umriss mit Profil [[Faktor, y], ...] zu einer Fläche ziehen (Zarge, Körbchen, Fassungsboden).
  function profilGeo(o, prof) {
    const n = o.length, k = prof.length, pos = [], idx = [];
    for (let a = 0; a < k; a++) for (let i = 0; i < n; i++) pos.push(o[i][0] * prof[a][0], prof[a][1], o[i][1] * prof[a][0]);
    for (let a = 0; a < k - 1; a++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, p = a * n + i, q = a * n + j, r = (a + 1) * n + i, s = (a + 1) * n + j; idx.push(p, r, q, q, r, s); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const HOCH = new T.Vector3(0, 1, 0);
  function zylGeo(a, b, rad, seg) {
    const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), g = new T.CylinderGeometry(rad, rad, d.length(), seg || 12, 1, !!seg);
    g.applyMatrix4(new T.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), new T.Quaternion().setFromUnitVectors(HOCH, d.clone().normalize()), new T.Vector3(1, 1, 1)));
    return g;
  }
  function kugelGeo(p, rad, grob) { const g = grob ? new T.SphereGeometry(rad, 6, 4) : new T.SphereGeometry(rad, 12, 10); g.translate(p[0], p[1], p[2]); return g; }
  function verbinde(liste) {
    const pos = [], nor = [];
    liste.forEach(g => { const h = g.index ? g.toNonIndexed() : g; pos.push(...h.attributes.position.array); nor.push(...h.attributes.normal.array); });
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); return g;
  }
  // Fassung im Einheitsmass (Steinradius 1): Liste von Geometrien
  function fassungGeo(form, fassung, grob) {
    const o = umriss(form, !!grob), teile = [], sg = grob ? 6 : 0;
    if (fassung === "zarge") {
      teile.push(profilGeo(o, [[0.98, 0.04], [1.03, 0.13], [1.15, 0.12], [1.17, -0.15], [0.8, -0.78], [0.42, -0.92], [0.2, -0.92]]));
    } else {
      teile.push(profilGeo(o, [[0.74, -0.3], [0.84, -0.33], [0.82, -0.44], [0.7, -0.42], [0.74, -0.3]]));
      teile.push(profilGeo(o, [[0.2, -0.84], [0.42, -0.8], [0.44, -0.92], [0.2, -0.96]]));
      SW.krappen(form, fassung === "krappen6" ? 6 : 4).forEach(p => {
        const a = [p[0] * 0.36, -0.9, p[1] * 0.36], b = [p[0] * 1.03, 0.0, p[1] * 1.03], c = [p[0] * 0.9, 0.2, p[1] * 0.9];
        teile.push(zylGeo(a, b, 0.085, sg), zylGeo(b, c, 0.085, sg), kugelGeo(c, 0.1, grob));
        if (!grob) teile.push(kugelGeo(b, 0.085));
      });
    }
    return teile;
  }
  // Ringband in der xy-Ebene, Querschnitt Superellipse (wie band() in teile_bauen.py)
  function bandGeo(Ri, dicke, breite, e, verlauf) {   // verlauf(th) -> [Dicke, Breite] für Bänder, die oben kräftiger sind
    const S = 120, Q = 20, pos = [], idx = [], pot = (v) => Math.sign(v) * Math.pow(Math.abs(v), e);
    for (let i = 0; i < S; i++) { const th = 2 * Math.PI * i / S, vb = verlauf ? verlauf(th) : [dicke, breite]; for (let j = 0; j < Q; j++) { const a = 2 * Math.PI * j / Q, rr = Ri + vb[0] / 2 + pot(Math.cos(a)) * vb[0] / 2; pos.push(rr * Math.sin(th), rr * Math.cos(th), pot(Math.sin(a)) * vb[1] / 2); } }
    for (let i = 0; i < S; i++) { const i2 = (i + 1) % S; for (let j = 0; j < Q; j++) { const j2 = (j + 1) % Q; idx.push(i * Q + j, i * Q + j2, i2 * Q + j2, i * Q + j, i2 * Q + j2, i2 * Q + j); } }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  // Rohr mit wechselndem Radius entlang von Punkten (Krappen, Drähte). zu = geschlossener Ring; sonst Enden mit Deckel.
  function rohrGeo(pts, rads, seg, zu) {
    const n = pts.length, P = pts.map(q => new T.Vector3(q[0], q[1], q[2])), pos = [], idx = []; let N = null;
    for (let i = 0; i < n; i++) {
      const a = P[zu ? (i - 1 + n) % n : Math.max(0, i - 1)], c = P[zu ? (i + 1) % n : Math.min(n - 1, i + 1)], tg = c.clone().sub(a).normalize();
      if (!N) { N = new T.Vector3(0, 1, 0); if (Math.abs(tg.y) > 0.9) N.set(1, 0, 0); }
      N = N.clone().sub(tg.clone().multiplyScalar(N.dot(tg))).normalize(); const B = tg.clone().cross(N), r = rads[i];
      for (let j = 0; j < seg; j++) { const w = 2 * Math.PI * j / seg, cx = Math.cos(w) * r, sx = Math.sin(w) * r; pos.push(P[i].x + cx * N.x + sx * B.x, P[i].y + cx * N.y + sx * B.y, P[i].z + cx * N.z + sx * B.z); }
    }
    const ringe = zu ? n : n - 1;
    for (let i = 0; i < ringe; i++) { const i2 = (i + 1) % n; for (let j = 0; j < seg; j++) { const j2 = (j + 1) % seg; idx.push(i * seg + j, i2 * seg + j, i2 * seg + j2, i * seg + j, i2 * seg + j2, i * seg + j2); } }
    if (!zu) [0, n - 1].forEach(e => { const m = pos.length / 3; pos.push(P[e].x, P[e].y, P[e].z); for (let j = 0; j < seg; j++) { const j2 = (j + 1) % seg; if (e) idx.push(e * seg + j, m, e * seg + j2); else idx.push(e * seg + j, e * seg + j2, m); } });
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  // Fein gebauter Krappenkopf im Einheitsmass (Steinradius 1, Rundiste y = 0): Krallen, die sich nach oben verjüngen und über die Krone greifen,
  // dazu zwei Galeriedrähte und ein Sockel. Masse wie bei einer üblichen Krappenfassung: Krallenstärke ca. 18 % des Steinradius.
  const FEIN = !!(SW.PR && SW.PR.fein), feinCache = {};
  function kopfFein(form, anzahl, grob, glied) {
    const key = form + anzahl + (grob ? "g" : "") + (glied ? "l" : ""); if (feinCache[key]) return feinCache[key];
    const o = umriss(form, false), seg = grob ? 7 : 14, teile = [];
    const bahn = [[0.30, -1.0, 0.115], [0.46, -0.86, 0.112], [0.78, -0.44, 0.102], [0.99, -0.13, 0.094], [1.075, 0.0, 0.09], [1.065, 0.1, 0.088], [0.99, 0.175, 0.082], [0.89, 0.2, 0.07], [0.83, 0.192, 0.04]];
    SW.krappen(form, anzahl).forEach(q => {
      const kurve = new T.CatmullRomCurve3(bahn.map(x => new T.Vector3(q[0] * x[0], x[1], q[1] * x[0])), false, "centripetal"), m = grob ? 10 : 22, pts = [], rads = [];
      for (let i = 0; i <= m; i++) { const u = i / m, v = kurve.getPoint(u), f = u * (bahn.length - 1), i0 = Math.min(bahn.length - 2, Math.floor(f)); pts.push([v.x, v.y, v.z]); rads.push(bahn[i0][2] + (bahn[i0 + 1][2] - bahn[i0][2]) * (f - i0)); }
      teile.push(rohrGeo(pts, rads, seg, false));
    });
    const ring = (s, y, r) => rohrGeo((grob ? o.filter((q, i) => i % 2 === 0) : o).map(q => [q[0] * s, y, q[1] * s]), o.map(() => r), grob ? 6 : 10, true);
    teile.push(ring(0.80, -0.40, 0.058), ring(0.43, -0.86, 0.062));
    if (glied) { [-1, 1].forEach(s => { const st = new T.BoxGeometry(0.34, 0.2, 0.62); st.translate(s * 1.0, -0.62, 0); teile.push(st); }); teile.push(profilGeo(o, [[0.43, -0.86], [0.43, -0.98], [0.05, -0.98]])); }
    else teile.push(profilGeo(o, [[0.34, -0.9], [0.4, -0.98], [0.36, -1.08], [0.05, -1.08]]));
    const g = verbinde(teile); g.userData.fest = true; return (feinCache[key] = g);
  }
  function netz(geo, mat) { return new T.Mesh(geo, mat); }
  // Kastenverschluss (Länge in x, Breite in z, je etwa -1 bis 1): Kasten und Zungenstück mit Fuge, seitlich je ein Sicherheitsbügel mit Kugelknöpfen.
  // steine/koerner: Plätze für den Besatz auf der Oberseite (nur Cuban).
  let schlossCache = null;
  function verschlussGeo() {
    if (schlossCache) return schlossCache;
    const H = 0.18, F = 0.06, B = 0.95, stueck = (x0, x1) => {
      const r = 0.12, s = new T.Shape(); s.moveTo(x0 + r, -B); s.lineTo(x1 - r, -B); s.quadraticCurveTo(x1, -B, x1, -B + r); s.lineTo(x1, B - r); s.quadraticCurveTo(x1, B, x1 - r, B); s.lineTo(x0 + r, B); s.quadraticCurveTo(x0, B, x0, B - r); s.lineTo(x0, -B + r); s.quadraticCurveTo(x0, -B, x0 + r, -B);
      const g = new T.ExtrudeGeometry(s, { depth: 2 * H, bevelEnabled: true, bevelSize: F, bevelThickness: F, bevelSegments: 3, curveSegments: 6 }); g.rotateX(-Math.PI / 2); g.translate(0, -H, 0); return g;
    };
    const teile = [stueck(-0.94, 0.3), stueck(0.44, 0.94)];
    [-1, 1].forEach(s => {
      const z = s * (B + F), pts = []; for (let i = 0; i <= 12; i++) { const w = Math.PI * i / 12; pts.push([-0.3 + 0.5 * (1 - Math.cos(w)), 0, z + s * 0.16 * Math.sin(w)]); }
      teile.push(rohrGeo(pts, pts.map(() => 0.045), 8, false));
      [-0.3, 0.7].forEach(x => { const k = new T.SphereGeometry(0.085, 12, 8); k.translate(x, 0, z); teile.push(k); });
    });
    const steine = [], koerner = [], oben = H + F, xs = [-0.7, -0.32, 0.06, 0.69], zs = [-0.57, -0.19, 0.19, 0.57];
    xs.forEach(x => zs.forEach(z => steine.push(new T.Matrix4().makeScale(0.175, 0.175, 0.175).setPosition(x, oben - 0.004, z))));
    [-0.89, -0.51, -0.13, 0.25, 0.5, 0.88].forEach(x => [-0.76, -0.38, 0, 0.38, 0.76].forEach(z => koerner.push(new T.Matrix4().makeScale(0.034, 0.034, 0.034).setPosition(x, oben, z))));
    return schlossCache = { geo: verbinde(teile), steine, koerner };
  }
  // In Blender gebaute Metallteile (teile/): feinere Fassungen, Ringschiene, Kettenglieder, Verschlüsse. Ohne sie gilt die einfache Geometrie oben.
  let TEILE = null, geholt = false; const teilCache = {};
  function teil(name) {
    if (!TEILE && !geholt) holeTeile();   // 4 MB: erst laden, wenn die Auswahl eine vorgefertigte Fassung braucht
    if (!TEILE || !TEILE.j[name]) return null;
    if (!teilCache[name]) {
      const e = TEILE.j[name], g = new T.BufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(TEILE.v.subarray(e.v, e.v + e.n * 3), 3));
      g.setAttribute("normal", new T.BufferAttribute(TEILE.n.subarray(e.v / 3 * 4, e.v / 3 * 4 + e.n * 4), 4, true));
      g.setIndex(new T.BufferAttribute(TEILE.i.subarray(e.i, e.i + e.t), 1)); g.userData.fest = true; teilCache[name] = g;
    }
    return teilCache[name];
  }
  function holeTeile() { geholt = true; warte(Promise.all([fetch("teile/teile.json").then(r => r.json()), fetch("teile/teile-v.bin").then(r => r.arrayBuffer()), fetch("teile/teile-n.bin").then(r => r.arrayBuffer()), fetch("teile/teile-i.bin").then(r => r.arrayBuffer())])
    .then(a => { TEILE = { j: a[0].teile, v: new Float32Array(a[1]), n: new Int8Array(a[2]), i: new Uint16Array(a[3]) }; baue(); }).catch(() => {})); }
  // Gefasster Einzelstein: Rundiste bei y = 0, Tafel nach +y
  function kopf(form, r, fassung, mat, met, kranz) {   // kranz: andere Form für den Halo-Kranz als für den Stein (Nr. 42: runder Stein im Kissenkranz)
    const g = new T.Group(), geo = steinGeo(form);
    const st = netz(geo, mat); st.scale.setScalar(r); g.add(st);
    const fn = fassung === "halo" ? "krappen4" : fassung;
    const fk = FEIN && (fn === "krappen4" || fn === "krappen6") ? kopfFein(form, fn === "krappen6" ? 6 : 4) : null;
    const f = netz(fk || teil("kopf_" + form + "_" + fn) || verbinde(fassungGeo(form, fn)), met); f.scale.setScalar(r); g.add(f);
    if (fassung === "halo" && SW.PR && SW.PR.halo3d === "bluete" && form === "rund") {   // Nr. 49 nach Lieferantenbild: 14 grössere Kranzsteine, jede Fassung läuft aussen in ein spitzes Blatt aus (Sonnenblume)
      const m = 14, rs = r * 0.24, Rk = r * 1.06 + rs, tal = Rk + 0.2 * rs, spitze = Rk + 1.65 * rs, n = m * 16, pos = [], idx = [];
      const blatt = w => tal + (spitze - tal) * Math.pow(1 - Math.abs(Math.sin(m * w / 2)), 1.1);
      [[w => r, -0.05 * r], [blatt, -0.05 * r], [w => blatt(w) - 0.04 * r, -0.3 * r], [w => 0.82 * r, -0.42 * r]].forEach(([rad, y]) => { for (let i = 0; i < n; i++) { const w = 2 * Math.PI * i / n, q = rad(w); pos.push(q * Math.cos(w), y, q * Math.sin(w)); } });
      for (let a = 0; a < 3; a++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(a * n + i, (a + 1) * n + i, a * n + j, a * n + j, (a + 1) * n + i, (a + 1) * n + j); }
      const pg = new T.BufferGeometry(); pg.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); pg.setIndex(idx); pg.computeVertexNormals(); g.add(netz(pg, met));
      const kg = steinGeo("rund"), kl = stein("#eef4fa", "rund", "diamant");
      for (let k = 0; k < m; k++) { const w = 2 * Math.PI * k / m, s = netz(kg, kl); s.scale.setScalar(rs); s.position.set(Rk * Math.cos(w), rs * 0.2, Rk * Math.sin(w)); g.add(s); }
    } else if (fassung === "halo") {
      const kf = kranz || form, rs = r * 0.16, o = umriss(kf, false), bahn = o.map(p => [p[0] * (r * 1.08 + rs), p[1] * (r * 1.08 + rs)]);
      let u = 0; bahn.forEach((p, i) => { const q = bahn[(i + 1) % bahn.length]; u += Math.hypot(q[0] - p[0], q[1] - p[1]); });
      const m = Math.max(8, Math.round(u / (rs * 2.12))), s2 = (r * 1.08 + 2 * rs + 0.12) / r;
      const hp = teil("halo_" + kf);
      if (hp) { const pl = netz(hp, met); pl.scale.setScalar(r); g.add(pl); }
      else g.add(netz(profilGeo(o.map(p => [p[0] * r, p[1] * r]), [[1.0, -0.05 * r], [s2, -0.05 * r], [s2 + 0.02, -0.3 * r], [0.82, -0.42 * r]]), met));
      const kg = steinGeo("rund"), kl = stein("#eef4fa", "rund", "diamant");
      SW.verteile(bahn, m).forEach(p => { const k = netz(kg, kl); k.scale.setScalar(rs); k.position.set(p[0], rs * 0.2, p[1]); g.add(k); });
    }
    return g;
  }

  // Ohrhänger nach Lieferantenbild (vorn = +z): Haken mit Steinreihe und hängendem Stein, oder Klappbügel mit Stein im Kranz
  function haenger(art, form, r, mats, met) {
    const g = new T.Group(), orte = [], M = new T.Matrix4(), rp = 0.46, X = new T.Vector3(1, 0, 0), Y = new T.Vector3(), Z = new T.Vector3(); let unten;
    if (art === "knoten") {
      const bahn = [[0.5, 0], [4, 0.1], [8.6, 0], [10.7, -1.2], [11.1, -3], [10.1, -4.6], [7, -5], [2, -4.5]].map(p => new T.Vector3(0, p[0], p[1]));
      const cy = -(4.2 + 1.75 * r), teile = [new T.TubeGeometry(new T.CatmullRomCurve3(bahn), 60, 0.3, 8, false), zylGeo([0, -0.55, 0], [0, -1.0, 0], 0.2, 8), zylGeo([0, -2.4, 0], [0, -2.9, 0], 0.2, 8)];
      [[0, 0], [-3.35, 1]].forEach(o => { const t = new T.TorusGeometry(0.55, 0.17, 8, 24); if (o[1]) t.rotateY(Math.PI / 2); t.translate(0, o[0], 0); teile.push(t); });
      const kl = kopf("rund", 0.55 * r, "krappen4", mats, met); kl.rotation.x = Math.PI / 2; kl.position.y = -1.75; g.add(kl);   // Stein über dem Knoten wie beim Lieferanten fast halb so gross wie der Mittelstein
      const a = 1.5 * r, b = 0.78 * r, ab = 0.92 * r; Y.set(0, 0, 1);
      for (let q = 0; q < 4; q++) {   // vier Schlaufen wie ein Windrad; eine Hälfte jeder Schlaufe trägt Steine
        const ph = Math.PI / 2 + q * Math.PI / 2, w = ph + 0.42, c = Math.cos(w), s = Math.sin(w), t = new T.TorusGeometry(1, 0.15, 8, 48); t.scale(a, b, 1.5); t.rotateZ(w); t.translate(ab * Math.cos(ph), cy + ab * Math.sin(ph), 0); teile.push(t);
        for (let k = 0; k < 8; k++) { const u = 0.12 * Math.PI + k * 0.1 * Math.PI, lx = a * Math.cos(u), ly = b * Math.sin(u); X.set(c, s, 0); Z.crossVectors(X, Y); orte.push(new T.Matrix4().makeBasis(X, Y, Z).scale(new T.Vector3(0.14 * r, 0.14 * r, 0.14 * r)).setPosition(ab * Math.cos(ph) + lx * c - ly * s, cy + ab * Math.sin(ph) + lx * s + ly * c, 0.2)); }
      }
      X.set(1, 0, 0); g.add(netz(verbinde(teile), met));
      const k = kopf(form, 0.8 * r, "krappen6", mats, met); k.rotation.x = Math.PI / 2; k.position.set(0, cy, 0.35); g.add(k);
    } else if (art === "klapp") {
      const Ri = 4.6, Ra = Ri + 1.1, cy = Ra + 0.5, b = netz(bandGeo(Ri, 1.1, 1.9, 0.5), met); b.rotation.y = Math.PI / 2; b.position.y = cy; g.add(b);
      for (let i = 0; i < 11; i++) { const th = -0.35 - i * 0.2; Y.set(0, Math.cos(th), -Math.sin(th)); Z.crossVectors(X, Y); orte.push(new T.Matrix4().makeBasis(X, Y, Z).scale(new T.Vector3(rp, rp, rp)).setPosition(0, cy + (Ra + 0.02) * Y.y, (Ra + 0.02) * Y.z)); }
      unten = -(1.55 * r + 0.9); const k = kopf(form, r, "halo", mats, met, "kissen"); k.rotation.x = Math.PI / 2; k.position.y = unten; g.add(k);
      g.add(netz(zylGeo([0, 0.7, 0], [0, unten + 1.45 * r, 0], 0.24, 8), met));
    } else {
      const bahn = [[0.3, 0], [4, 0], [7.6, 0], [9.9, -1.2], [10.5, -3], [9.5, -4.8], [6, -5.2], [-3, -4.6]].map(p => new T.Vector3(0, p[0], p[1]));
      g.add(netz(new T.TubeGeometry(new T.CatmullRomCurve3(bahn), 60, 0.4, 8, false), met), netz(zylGeo([0, 0.5, 0.28], [0, 7, 0.28], 0.6, 10), met));
      Y.set(0, 0, 1); Z.crossVectors(X, Y); for (let y = 1; y < 6.9; y += 0.98) orte.push(new T.Matrix4().makeBasis(X, Y, Z).scale(new T.Vector3(rp, rp, rp)).setPosition(0, y, 0.86));
      unten = -(1.05 * r + 0.8); const k = kopf(form, r, "krappen6", mats, met); k.rotation.x = Math.PI / 2; k.position.y = unten; g.add(k);
      g.add(netz(zylGeo([0, 0.5, 0], [0, unten + 0.95 * r, 0], 0.22, 8), met));
    }
    const st = new T.InstancedMesh(steinGeo("rund"), mats, orte.length); orte.forEach((o, i) => st.setMatrixAt(i, o)); st.frustumCulled = false; g.add(st);
    return g;
  }
  // Angepasste freie Vorlagen (vorlagen/, Herkunft und Lizenz: recht/impressum.html); bis sie geladen sind, gilt die einfache Form.
  const VOR = {};
  function vorlage(name) {
    if (VOR[name] === undefined) { VOR[name] = null; warte(ladeGlb("vorlagen/" + name + ".glb", true).then(g => { g.userData.fest = true; VOR[name] = g; baue(); }).catch(e => console.warn("Vorlage nicht geladen:", e))); }
    return VOR[name];
  }
  // Umrisse einer freien Schrift (vorlagen/schrift.json, Titan One, OFL) als Formen, Höhe H, höchstens maxB breit, waagrecht um 0
  let SCHRIFT = null;
  function schriftzug(text, H, maxB) {
    if (SCHRIFT === null) { SCHRIFT = false; warte(fetch("vorlagen/schrift.json").then(r => r.json()).then(j => { SCHRIFT = j; baue(); }).catch(e => console.warn("Schrift nicht geladen:", e))); }
    if (!SCHRIFT) return null;
    const teile = []; let x = 0;
    text.split("").forEach(z => { const g = SCHRIFT[z]; if (!g) return; let b = 0; g.forEach(k => k.forEach(c => { for (let i = 0; i < c.length; i += 2) b = Math.max(b, c[i]); })); g.forEach(k => teile.push(k.map(c => { const p = []; for (let i = 0; i < c.length; i += 2) p.push([c[i] + x, c[i + 1]]); return p; }))); x += b + 35; });
    if (!teile.length) return null; x -= 35;
    const m = Math.min(H / 1000, maxB / x); teile.forEach(k => k.forEach(c => c.forEach(p => { p[0] = (p[0] - x / 2) * m; p[1] *= m; })));
    return { teile, B: x * m, H: 1000 * m,
      netzGeo: (tiefe, rand, y, weit) => verbinde(teile.map(k => {   // Platte mit gerundeter Kante; Oberseite bei y, Schriftseite +y, oben = -z
        const s = new T.Shape(k[0].map(p => new T.Vector2(p[0], p[1]))); k.slice(1).forEach(l => s.holes.push(new T.Path(l.map(p => new T.Vector2(p[0], p[1])))));
        const g = new T.ExtrudeGeometry(s, { depth: tiefe, bevelEnabled: true, bevelSize: Math.abs(rand), bevelOffset: rand < 0 ? rand : weit || 0, bevelThickness: 0.2, bevelSegments: 2, curveSegments: 4 }); g.rotateX(-Math.PI / 2); g.translate(0, y - tiefe - 0.2, 0); return g; })),
      drin: (px, py, ab) => teile.some(k => {   // Punkt in einem Buchstaben, mindestens ab vom Rand
        let c = false; for (const l of k) for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = l[i], b = l[j]; if ((a[1] > py) !== (b[1] > py) && px < (b[0] - a[0]) * (py - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }
        if (ab < 0 ? c : !c) return c;
        for (const l of k) for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = l[i], b = l[j], dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(a[0] + u * dx - px, a[1] + u * dy - py); if (ab < 0 ? d < -ab : d < ab) return ab < 0; }
        return ab >= 0; }) };
  }
  function steinNetz(orte, mat) { const im = new T.InstancedMesh(steinGeo("rund"), mat, orte.length); orte.forEach((o, i) => im.setMatrixAt(i, o)); im.frustumCulled = false; return im; }
  // Ankerkette: ovale Glieder entlang einer Kurve, abwechselnd um 90 Grad gedreht
  function kettenNetz(kurve, met, k) {   // k: Gliedgrösse (Standard 1)
    k = k || 1; const gl = new T.TorusGeometry(0.5 * k, 0.125 * k, 7, 18); gl.scale(1.35, 1, 1);
    const n = Math.floor(kurve.getLength() / (1.01 * k)), im = new T.InstancedMesh(gl, met, n), M = new T.Matrix4(), hoch = new T.Vector3(0, 1, 0), Y = new T.Vector3(), Z = new T.Vector3();
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, X = kurve.getTangentAt(u); Z.crossVectors(X, hoch).normalize(); Y.crossVectors(Z, X); im.setMatrixAt(i, (i % 2 ? M.makeBasis(X, Y, Z) : M.makeBasis(X, Z, Y.negate())).setPosition(kurve.getPointAt(u))); }
    im.frustumCulled = false; return im;
  }
  // Sonnenblume nach Lieferantenbild: zwölf runde 2-mm-Steine um den Mittelstein, leicht nach aussen geneigt
  function sonnenblume(r, mat, met) {
    const g = new T.Group(), rs = 0.31 * r, ab = 1.36 * r;
    for (let i = 0; i < 12; i++) { const h = new T.Group(), k = kopf("rund", rs, "krappen4", mat, met); k.position.set(ab, -0.12 * r, 0); k.rotation.z = -0.3; h.add(k); h.rotation.y = 2 * Math.PI * (i + 0.5) / 12; g.add(h); }
    const ring = new T.TorusGeometry(1.2 * r, 0.07 * r, 8, 48); ring.rotateX(Math.PI / 2); ring.translate(0, -0.4 * r, 0); g.add(netz(ring, met));
    // Blütenblätter (Lieferantenbild Nr. 37/38): unter jedem Kranzstein ein spitzes Blatt, Spitzen ragen über die Steine hinaus
    const m = 12, nb = m * 24, tal = 1.5 * r, spitze = 1.88 * r, pos = [], idx = [];
    const blatt = w => tal + (spitze - tal) * Math.pow(1 - Math.abs(Math.cos(m * w / 2)), 0.6);
    [[w => r, -0.2 * r], [blatt, -0.4 * r], [w => blatt(w) - 0.05 * r, -0.5 * r], [w => 0.9 * r, -0.56 * r]].forEach(([rad, y]) => { for (let i = 0; i < nb; i++) { const w = 2 * Math.PI * i / nb, q = rad(w); pos.push(q * Math.cos(w), y, q * Math.sin(w)); } });
    for (let a = 0; a < 3; a++) for (let i = 0; i < nb; i++) { const j = (i + 1) % nb; idx.push(a * nb + i, (a + 1) * nb + i, a * nb + j, a * nb + j, (a + 1) * nb + i, (a + 1) * nb + j); }
    const pg = new T.BufferGeometry(); pg.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); pg.setIndex(idx); pg.computeVertexNormals(); g.add(netz(pg, met));
    return g;
  }
  // Kranz um einen Stein (Rundiste y = 0, Tafel +y): Zacken einer Krone, aufgestellte Lotusblätter oder flache Blütenblätter
  function kranz(r, n, art, met, aussen, mat) {
    const g = new T.Group();
    for (let i = 0; i < n; i++) {
      const h = new T.Group(); let m;
      if (art === "krone") { m = netz(new T.ConeGeometry(0.19 * r, 0.7 * r, 10), met); m.position.set(1.1 * r, 0.42 * r, 0); }
      else {
        m = netz(new T.SphereGeometry(1, 14, 10), met);
        if (art === "lotus") { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * (1 - 0.75 * Math.max(0, p.getX(i)))); m.geometry.computeVertexNormals(); m.scale.set(0.66 * r, 0.08 * r, 0.44 * r); m.position.set(0.9 * r, -0.5 * r, 0); m.rotation.z = 1.22; }   // Tulpenkorb nach Lieferantenbild: Blätter reichen bis knapp unter die Rundiste
        else { m.scale.set(0.5 * r, 0.1 * r, 0.27 * r); m.position.set(aussen + 0.42 * r, -0.16 * r, 0); m.rotation.z = 0.12; if (mat) { const s = netz(steinGeo("rund"), mat); s.scale.setScalar(0.2 * r); s.position.set(aussen + 0.4 * r, -0.03 * r, 0); h.add(s); } }
      }
      h.add(m); h.rotation.y = 2 * Math.PI * (i + 0.5) / n; g.add(h);
    }
    return g;
  }
  const MUSTER = {   // [Spalte, Zeile] wie SW.raster()
    hamsa: [[3, 0], [2, 1], [3, 1], [4, 1], [2, 2], [3, 2], [4, 2], [2, 3], [3, 3], [4, 3], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [2, 9], [3, 9], [4, 9]],
    schneeflocke: [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [0, 3], [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [1, 1], [2, 2], [4, 4], [5, 5], [1, 5], [2, 4], [4, 2], [5, 1], [0, 0], [6, 6], [0, 6], [6, 0]]
  };
  const perle = new T.MeshStandardMaterial({ color: 0xf4f0e8, metalness: 0, roughness: 0.22, envMapIntensity: 1.2 });

  /* ---------- Stücke ---------- */
  /* ---------- Trauring (trauringe/): Querschnitt aus Streifen, jeder Streifen mit eigenem Metall ----------
     K: { ring (Innenumfang mm), breite, profil, ton, ton2, aufteilung, oberflaeche, fuge, besatz } */
  const flaechen = {};
  function oberflaeche(ton, art) {   // Muster als Höhenkarte, eine Kachel = 8 mm
    if (art === "poliert") return metall(ton);
    if (art === "sandmatt") return metall(ton, 0.46);
    const k = ton + art; if (flaechen[k]) return flaechen[k];
    const N = 256, c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"), b = x.createImageData(N, N);
    let s = 11; const z = () => (s = (s * 16807) % 2147483647) / 2147483647;
    if (art === "gebuerstet") for (let j = 0; j < N; j++) { let w = z(); for (let i = 0; i < N; i++) { if (z() < 0.02) w = z(); b.data.set([w * 255, w * 255, w * 255, 255], (j * N + i) * 4); } }
    else {   // Hammerschlag: flache Mulden, Abstand zum nächsten Mittelpunkt
      const P = []; for (let i = 0; i < 36; i++) P.push([((i % 6) + 0.15 + 0.7 * z()) * N / 6, (Math.floor(i / 6) + 0.15 + 0.7 * z()) * N / 6]);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let m = 1e9; P.forEach(p => { let dx = Math.abs(p[0] - i), dy = Math.abs(p[1] - j); dx = Math.min(dx, N - dx); dy = Math.min(dy, N - dy); m = Math.min(m, dx * dx + dy * dy); }); const w = Math.min(255, m / 5); b.data.set([w, w, w, 255], (j * N + i) * 4); }
    }
    x.putImageData(b, 0, 0); const tex = new T.CanvasTexture(c); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.anisotropy = 8;
    const m = metall(ton, art === "gebuerstet" ? 0.36 : 0.2).clone(); m.bumpMap = tex; m.bumpScale = art === "gebuerstet" ? 0.7 : 3; return (flaechen[k] = m);
  }
  function streifenGeo(Ri, pts) {   // pts: [z, Höhe über dem Innenradius]; die Aussenseite liegt links der Laufrichtung
    const S = 180, n = pts.length, pos = [], nor = [], uv = [], idx = [], kacheln = Math.round(2 * Math.PI * Ri / 8);
    for (let i = 0; i <= S; i++) { const th = 2 * Math.PI * i / S, si = Math.sin(th), co = Math.cos(th);
      for (let j = 0; j < n; j++) { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(n - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nr = (b[0] - a[0]) / l, r = Ri + pts[j][1];
        pos.push(r * si, r * co, pts[j][0]); nor.push(nr * si, nr * co, -(b[1] - a[1]) / l); uv.push(i / S * kacheln, pts[j][0] / 8); } }
    for (let i = 0; i < S; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, c = a + n; idx.push(a, a + 1, c, c, a + 1, c + 1); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  }
  // Boden mit weichem Schatten: die Ringe werden aus vielen Lichtrichtungen flach auf den Boden gezeichnet und gemittelt.
  // Einmal je Änderung gerechnet, beim Drehen nur noch ein Bild.
  let boden = null;
  function stelleAuf(y, r) {
    const N = matchMedia("(pointer: coarse)").matches ? 60 : 120, G = 256, weite = r * 2.6;
    if (!boden) {
      const ziel = () => new T.WebGLRenderTarget(G, G, { type: T.HalfFloatType, depthBuffer: false }), quad = m => { const s = new T.Scene(); s.add(new T.Mesh(new T.PlaneGeometry(2, 2), m)); return s; };
      boden = { eins: ziel(), summe: ziel(), buehne: new T.Scene(), cam: new T.OrthographicCamera(-1, 1, 1, -1, -1, 1),
        flach: new T.ShaderMaterial({ side: T.DoubleSide, depthTest: false, uniforms: { L: { value: new T.Vector2() }, y0: { value: 0 }, weite: { value: 1 } },
          vertexShader: "uniform vec2 L; uniform float y0, weite; void main(){ vec4 w = vec4(position, 1.0);\n#ifdef USE_INSTANCING\n w = instanceMatrix * w;\n#endif\n w = modelMatrix * w; vec2 s = (w.xz - L * (w.y - y0)) / weite; gl_Position = vec4(s.x, -s.y, 0.0, 1.0); }", fragmentShader: "void main(){ gl_FragColor = vec4(1.0); }" }) };
      boden.dazu = quad(new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, uniforms: { b: { value: boden.eins.texture } }, vertexShader: "varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: "uniform sampler2D b; varying vec2 u; void main(){ gl_FragColor = vec4(texture2D(b, u).r / " + N + ".0); }" }));
      boden.buehne.overrideMaterial = boden.flach;
      boden.netz = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { b: { value: boden.summe.texture } }, vertexShader: "varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "uniform sampler2D b; varying vec2 u; void main(){ float d = 0.0; for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) d += texture2D(b, u + vec2(i, j) / 170.0).r / 25.0; float rand = 1.0 - smoothstep(0.75, 1.0, length(u * 2.0 - 1.0)); gl_FragColor = vec4(0.17, 0.13, 0.10, (0.62 * d + 0.3 * d * d) * rand); }" }));
      boden.netz.rotation.x = -Math.PI / 2; boden.netz.renderOrder = -1; scene.add(boden.netz);
    }
    boden.netz.position.y = y - 0.02; boden.netz.scale.setScalar(weite);
    const u = boden.flach.uniforms, versteckt = []; u.y0.value = y; u.weite.value = weite;
    wurzel.traverse(o => { if (o.isInstancedMesh && !o.material.isMeshStandardMaterial) { o.visible = false; versteckt.push(o); } else if (o.isMesh) o.frustumCulled = false; });
    boden.buehne.add(wurzel); wurzel.updateMatrixWorld(true);
    const auto = renderer.autoClear, farbe = renderer.getClearColor(new T.Color()), deck = renderer.getClearAlpha(); renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(boden.summe); renderer.clear();
    for (let i = 0; i < N; i++) {   // zwei Drittel Himmel rundum, ein Drittel grosse Leuchte links oben
      const leuchte = i >= N * 2 / 3, n = leuchte ? N / 3 : N * 2 / 3, j = leuchte ? i - N * 2 / 3 : i, a = j * 2.399963, q = (leuchte ? 0.34 : 1.15) * Math.sqrt((j + 0.5) / n);
      u.L.value.set(q * Math.cos(a) - (leuchte ? 0.45 : 0), q * Math.sin(a) + (leuchte ? 0.2 : 0));
      renderer.setRenderTarget(boden.eins); renderer.autoClear = true; renderer.render(boden.buehne, boden.cam);
      renderer.setRenderTarget(boden.summe); renderer.autoClear = false; renderer.render(boden.dazu, boden.cam);
    }
    renderer.setRenderTarget(null); renderer.autoClear = auto; renderer.setClearColor(farbe, deck);
    versteckt.forEach(o => { o.visible = true; }); scene.add(wurzel);
  }
  function trauring(K) {
    const Ri = K.ring / (2 * Math.PI), h = K.breite / 2, f = 0.14, e = h - f, g = new T.Group(), u = z => Math.min(1, Math.abs(z) / h);
    const hoch = z => K.profil === "flach" ? 1.6 : K.profil === "schraeg" ? 1.7 - 0.75 * Math.max(0, u(z) - 0.55) / 0.45 : 0.95 + 0.75 * Math.sqrt(1 - 0.94 * u(z) * u(z));
    const innen = z => K.profil === "bombiert" ? 0.42 * Math.pow(u(z), 2.5) : 0;
    const lauf = (a, b, n, y) => Array.from({ length: n + 1 }, (_, i) => { const z = a + (b - a) * i / n; return [z, y(z)]; }), dazu = (pts, m) => g.add(netz(streifenGeo(Ri, pts), m));
    const tief = z => { const k = "tief" + farbe(z); if (!metallCache[k]) { const m = metallCache[k] = metall(farbe(z)).clone(), c = m.color; c.setRGB(c.r * (0.8 + 0.2 * c.r), c.g * (0.8 + 0.2 * c.g), c.b * (0.8 + 0.2 * c.b)); m.envMapIntensity = 0.9; } return metallCache[k]; };   // innen spiegelt das Metall sich selbst: satter und dunkler
    const glatt = z => metall(farbe(z)), farbe = z => K.aufteilung === "mitte" && Math.abs(z) < 0.56 * h || K.aufteilung === "halb" && z > 0 ? K.ton2 : K.ton;
    // Aussenseite: geteilt an Kanten, Farbgrenzen und Fugen
    const fugen = K.fuge === "mitte" ? [0] : K.fuge === "zwei" ? [-0.56 * h, 0.56 * h] : [], fb = 0.2, ft = 0.3;
    const cuts = [-e, e].concat(K.profil === "schraeg" ? [-0.55 * h, 0.55 * h] : [], K.aufteilung === "mitte" ? [-0.56 * h, 0.56 * h] : K.aufteilung === "halb" ? [0] : []).filter(z => !fugen.some(q => Math.abs(q - z) < fb)).concat(...fugen.map(q => [q - fb, q + fb])).sort((a, b) => a - b);
    for (let i = 0; i < cuts.length - 1; i++) { const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2; if (b - a < 1e-3) continue;
      if (fugen.some(q => Math.abs(q - m) < 1e-6)) { const t = [m, hoch(m) - ft]; dazu([[a, hoch(a)], t], metall(farbe(a), 0.3)); dazu([t, [b, hoch(b)]], metall(farbe(b), 0.3)); }
      else dazu(lauf(a, b, 14, hoch), oberflaeche(farbe(m), K.oberflaeche)); }
    // Kanten gebrochen, Flanken und Innenseite poliert
    const ra = hoch(h) - f, ri = innen(h) + f;
    dazu([[e, hoch(e)], [h, ra]], glatt(h)); dazu([[h, ra], [h, ri]], glatt(h)); dazu([[h, ri], [e, innen(e)]], glatt(h));
    if (K.aufteilung === "halb") { dazu(lauf(e, 0, 10, innen), tief(h)); dazu(lauf(0, -e, 10, innen), tief(-h)); } else dazu(lauf(e, -e, 16, innen), tief(h));
    dazu([[-e, innen(-e)], [-h, ri]], glatt(-h)); dazu([[-h, ri], [-h, ra]], glatt(-h)); dazu([[-h, ra], [-e, hoch(-e)]], glatt(-h));
    // Steine bündig eingelassen, je mit schmalem Rand
    const rs = K.besatz === "ein" ? 0.85 : 0.75, Ro = Ri + hoch(0), schritt = 1.7 / Ro, n = { ein: 1, drei: 3, halb: Math.floor(Math.PI / schritt) }[K.besatz] || 0;
    if (n) { const Z = new T.Vector3(0, 0, 1), sk = new T.Vector3(rs, rs, rs), orte = []; for (let i = 0; i < n; i++) { const th = (i - (n - 1) / 2) * (K.besatz === "drei" ? 1.25 : 1) * schritt, X = new T.Vector3(Math.cos(th), -Math.sin(th), 0), Y = new T.Vector3(Math.sin(th), Math.cos(th), 0); orte.push(new T.Matrix4().makeBasis(X, Y, Z).scale(sk).setPosition((Ro + 0.04) * Y.x, (Ro + 0.04) * Y.y, 0)); }
      const rg = new T.TorusGeometry(1.06, 0.1, 8, 40); rg.rotateX(Math.PI / 2); const rand = new T.InstancedMesh(rg, metall(farbe(0)), n); orte.forEach((o, i) => rand.setMatrixAt(i, o)); rand.frustumCulled = false;
      g.add(rand, steinNetz(orte, stein("#eef4fa", "rund", "diamant"))); }
    g.userData.Ra = Ri + 1.7; return g;
  }

  let radius = 10, mittelY = 0, ansicht = "", bahnR = 0, bahnP = [];
  let zelt = null;   // helle Umgebung nur für glanz3d, wird erst bei Bedarf gebaut
  const KI = { an: !!(SW.PR && SW.PR.ki), geo: null };
  // Siegelring (nur bau: "siegelring"): Platte und Körper in mm; die Steinfassung liegt in der Platte, der Körper folgt unten dem Plattenumriss
  function glatt(g, grad) {   // Normalen über Kanten unter «grad» Grad mitteln (weiche Rundung), schärfere Kanten bleiben hart
    if (g.index) g = g.toNonIndexed();
    const p = g.attributes.position.array, n = p.length / 9, fn = [], orte = new Map(), cg = Math.cos(grad * Math.PI / 180), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), N = new Float32Array(p.length), s = new T.Vector3();
    const sch = j => Math.round(p[j] * 1e4) + "," + Math.round(p[j + 1] * 1e4) + "," + Math.round(p[j + 2] * 1e4);
    for (let i = 0; i < n; i++) { a.fromArray(p, 9 * i); b.fromArray(p, 9 * i + 3).sub(a); c.fromArray(p, 9 * i + 6).sub(a); fn.push(b.clone().cross(c).normalize()); for (let k = 0; k < 3; k++) { const q = sch(9 * i + 3 * k); if (!orte.has(q)) orte.set(q, []); orte.get(q).push(i); } }
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { s.set(0, 0, 0); orte.get(sch(9 * i + 3 * k)).forEach(j => { if (fn[j].dot(fn[i]) >= cg) s.add(fn[j]); }); if (s.lengthSq() < 1e-12) s.copy(fn[i]); s.normalize(); N[9 * i + 3 * k] = s.x; N[9 * i + 3 * k + 1] = s.y; N[9 * i + 3 * k + 2] = s.z; }
    g.setAttribute("normal", new T.BufferAttribute(N, 3)); return g;
  }
  function siegelring(Ri, r, mats, met, poliert) {
    const S = SW.S, PR = SW.PR || {}, form = S.form || "oval", o = umriss(form, false), xb = Math.max(...o.map(p => Math.abs(p[0]))), zb = Math.max(...o.map(p => Math.abs(p[1])));
    const ns = PR.seiten3d || 0, rs = 0.85, rand = 2.6, a = Math.max(r * xb + rand + ns * 1.6 * rs, 0.8 * (r * zb + rand)), b = Math.max(r * zb + rand, 0.8 * a);   // a quer zum Finger (x), b längs (z)
    const pk = S.platte || "oval", N = 96, umr = [];
    for (let i = 0; i < N; i++) { const w = 2 * Math.PI * i / N, c = Math.cos(w), s = Math.sin(w), pw = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
      if (pk === "kissen") umr.push([a * pw(c, 0.55), b * pw(s, 0.55)]); else umr.push([a * c, b * s]); }
    if (pk === "achteck") { const k = 0.3 * Math.min(a, b), e = [[a - k, -b], [a, -b + k], [a, b - k], [a - k, b], [-a + k, b], [-a, b - k], [-a, -b + k], [-a + k, -b]]; umr.length = 0; e.forEach((p, i) => { const q = e[(i + 1) % 8]; for (let j = 0; j < 6; j++) umr.push([p[0] + (q[0] - p[0]) * j / 6, p[1] + (q[1] - p[1]) * j / 6]); }); }
    const halbZ = x => { let m = 0; umr.forEach((p, i) => { const q = umr[(i + 1) % umr.length]; if ((p[0] - x) * (q[0] - x) <= 0 && p[0] !== q[0]) m = Math.max(m, Math.abs(p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0]))); }); return m; };
    const pd = 2.0, bev = 0.45, yB = Ri + 1.5, yT = yB + pd;   // Plattenstärke 2 mm über 1,5 mm Körper, Kante gerundet
    const sh = new T.Shape(umr.map(p => new T.Vector2(p[0], p[1]))), pg = new T.ExtrudeGeometry(sh, { depth: pd - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 5, curveSegments: 4 });
    pg.rotateX(-Math.PI / 2); pg.translate(0, yB + bev, 0); const pm = Object.assign(poliert.clone(), { roughness: 0.22 }); wurzel.add(netz(glatt(pg, 40), pm));   // Platte leicht seidig; weiche Normalen über die Umrissstücke, sonst senkrechte Hell-dunkel-Streifen an der Kante
    const kr = new T.Shape(umr.map(p => new T.Vector2(p[0] * 0.998, p[1] * 0.998))), kg0 = new T.ExtrudeGeometry(kr, { depth: 0.5 * pd, bevelEnabled: false, curveSegments: 4 });   // Kragen: untere Plattenhälfte mit gerader Wand, keine Rundung und keine Kerbe über dem Körper
    kg0.rotateX(-Math.PI / 2); kg0.translate(0, yB, 0); wurzel.add(netz(glatt(kg0, 40), pm));
    // Körper: Querschnitt fast rechteckig (oben) bis gerundet (unten); oben liegt die Aussenseite waagrecht unter der Platte
    const xe = 0.96 * a, yo = yB + 0.6, th0 = Math.atan2(xe, yo), d0 = yo / Math.cos(th0) - Ri, dU = 2.1, wU = 3.4, w0 = 2 * 0.97 * halbZ(xe);   // Körper reicht 0,6 mm in den Kragen
    const SN = 288, Q = 64, pos = [], idx = [], pw = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
    for (let i = 0; i < SN; i++) {
      const th = 2 * Math.PI * i / SN - Math.PI, at = Math.abs(th); let d, w, e;
      if (at <= th0) { d = yo / Math.cos(th) - Ri; w = 2 * 0.97 * halbZ(Math.min(xe, (Ri + d) * Math.sin(at))); e = 0.6; }
      else { const u = (at - th0) / (Math.PI - th0), t = 1 - Math.pow(1 - u, 2.2), tw = Math.min(1, 1.5 * u), sw = tw * tw * (3 - 2 * tw); d = d0 + (dU - d0) * t; w = w0 + (wU - w0) * sw; e = 0.6 + 0.35 * t; }   // Schultern laufen weich von der Platte zur Schiene, ohne Überhang mit dunkler Kerbe
      for (let j = 0; j < Q; j++) { const al = 2 * Math.PI * j / Q, rr = Ri + d * (pw(Math.cos(al), e) + 1) / 2; pos.push(rr * Math.sin(th), rr * Math.cos(th), pw(Math.sin(al), e) * w / 2); }
    }
    for (let i = 0; i < SN; i++) { const i2 = (i + 1) % SN; for (let j = 0; j < Q; j++) { const j2 = (j + 1) % Q; idx.push(i * Q + j, i * Q + j2, i2 * Q + j2, i * Q + j, i2 * Q + j2, i2 * Q + j); } }
    const kg = new T.BufferGeometry(); kg.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); kg.setIndex(idx); kg.computeVertexNormals(); wurzel.add(netz(kg, poliert));
    // Mittelstein in Zarge, Zarge in die Platte eingelassen (Rundiste knapp über der Platte)
    const hy = yT + 0.06 * r, h = kopf(form, r, "zarge", mats, poliert); h.position.y = hy; wurzel.add(h);
    if (ns) { const kl = stein("#eef4fa", "rund", "diamant"); [-1, 1].forEach(s => { for (let k = 0; k < ns; k++) { const x = s * (r * xb + 1.1 + rs * (1 + 2.2 * k)), z = kopf("rund", rs, "zarge", kl, poliert); z.position.set(x, yT + 0.12 * rs, 0); wurzel.add(z); } }); }
    return { Ra: Ri + dU, hy };
  }
  function baue() {
    const S = SW.S, D = SW.D, ton = (D.metalle.find(m => m.id === S.metall) || {}).ton, met = metall(ton), matt = metall(ton, 0.24), satin = metall(ton, 0.18), mats = stein((SW.PR && SW.PR.farbe3d && SW.PR.farbe3d[S.farbe]) || SW.hex(S.stein, S.farbe), S.form, S.stein), glanz = SW.PR && SW.PR.glanz3d && (metallCache["glanz" + ton] || (metallCache["glanz" + ton] = Object.assign(metall(ton).clone(), { roughness: 0.05, envMap: zelt || (zelt = studiolicht(renderer, true)), envMapIntensity: 1 })));   // farbe3d: Steinton nach Lieferantenbild (nur 3D); glanz3d: hochpoliert im hellen Lichtzelt wie auf Lieferantenfotos
    wurzel.traverse(o => { if (o.geometry && !o.geometry.userData.fest) o.geometry.dispose(); });
    wurzel.clear(); wurzel.rotation.set(0, 0, 0); mittelY = 0; bahnR = 0; bahnP = [];
    Object.values(geoCache).forEach(g => (g.userData.fest = true));
    if (KI.an) {   // Form aus dem Produktbild (KI-Modell): ein Netz, nur Metallfarbe wählbar
      if (KI.geo) { wurzel.add(netz(KI.geo, met)); radius = KI.geo.boundingSphere.radius * 1.05;
        const sg = KI.geo.userData.steine, ez = KI.geo.userData.einzel;
        if (sg) wurzel.add(netz(sg, glitzer(SW.hex(S.stein, S.farbe), S.stein, radius * (SW.PR.kiKorn || 0.085), met.color)));
        const bs = KI.geo.userData.besatz; if (bs) {   // «besatz» (besatz.py): einzelne geschliffene Steine auf der KI-Form, je x, y, z, Richtung, Halbmesser
          const n = bs.length / 7, st = new T.InstancedMesh(steinGeo("rund"), mats, n), M = new T.Matrix4(), q = new T.Quaternion(), o = new T.Vector3(0, 1, 0), v = new T.Vector3(), p = new T.Vector3(), sk = new T.Vector3();
          for (let i = 0; i < n; i++) { const b = bs.slice(i * 7, i * 7 + 7).map(x => x / 1e4); q.setFromUnitVectors(o, v.set(b[3], b[4], b[5]).normalize()); p.set(b[0], b[1], b[2]).addScaledVector(v, 0.3 * b[6]); st.setMatrixAt(i, M.compose(p, q, sk.setScalar(b[6]))); }
          st.frustumCulled = false; wurzel.add(st); }
        if (ez) ez.forEach(e => {   // Einzelstein: echter Schliff in seiner Fassung statt der Klumpenform des KI-Modells
          const fas = e.fassung ? e.fassung : ["krappen4", "krappen6", "zarge"].includes(S.fassung) ? S.fassung : "krappen4", k = kopf(S.form, e.r, fas, mats, met);
          k.position.copy(e.ort); k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), e.achse); wurzel.add(k);
        });
        if (ansicht !== "ki") { ansicht = "ki"; const b = SW.PR.kiBlick || [0.5, 0.85]; winkel.t = b[0]; winkel.p = b[1]; zoom = 1; } }
      schmutzig = true; return;
    }
    const r = SW.mmAusKarat(S.karat) / 2;

    if (S.bau === "haken" || S.bau === "klapp" || S.bau === "knoten") {   // Ohrhänger als Paar
      const rh = S.bau === "knoten" ? 2.5 : S.art === "creole" ? 2.75 : r;
      [-1, 1].forEach(s => { const h = haenger(S.bau, S.bau === "klapp" ? (S.form || "rund") : "rund", rh, mats, met); h.position.x = s * (rh * 1.7 + 2.4); h.rotation.y = s * -0.15; wurzel.add(h); });
      mittelY = 5.2 - rh * 1.3; radius = 9.5 + rh * 1.5;
    } else if (S.paar) {   // trauringe/: zwei Ringe nebeneinander, Steine schräg nach vorn
      const g = S.paar.map(trauring), [a, b] = g.map(x => x.userData.Ra);
      g.forEach((x, i) => { const h = new T.Group(); x.rotation.z = i ? 0.85 : -0.85; h.add(x); h.rotation.y = i ? 0.75 : -0.75; h.position.set(i ? a * 0.86 + 0.6 : -b * 0.86 - 0.6, (i ? b : a) - Math.max(a, b), 0); wurzel.add(h); });
      radius = (a + b) * 0.8;
    } else if (S.art === "ring") {
      const Ri = S.ring / (2 * Math.PI), tb = 0.95, fass = S.fassung; let Ra = Ri + 2 * tb, hy = 0;
      const rundum = (th) => ({ p: [0, 0, 0], X: new T.Vector3(Math.cos(th), -Math.sin(th), 0), Y: new T.Vector3(Math.sin(th), Math.cos(th), 0) });
      const B = S.bau;   // Bauform nach Lieferantenbild (nur 3D), siehe Quellen/Lieferanten-Bilder/Abgleich_3D-Modelle.md
      if (B === "kronenset") {
        // z = 0 ist die Fuge; unterer Ring bei z < 0, Krone bei z > 0. Die Krone sitzt nur vorn, hinten bleibt das Band glatt.
        const Z = new T.Vector3(0, 0, 1), so = [], ku = [], metallteile = [], kl = stein("#eef4fa", "rund", "diamant"), dk = 1.6; Ra = Ri + dk;
        const lage = (th, rr, zz) => { const o = rundum(th); return new T.Matrix4().makeBasis(o.X, o.Y, Z).setPosition(rr * o.Y.x, rr * o.Y.y, zz); };
        const setz = (th, rr, zz, rp, liste) => (liste || so).push(lage(th, rr, zz).scale(new T.Vector3(rp, rp, rp)));
        const reif = (rr, zz, d) => { const g = new T.TorusGeometry(rr, d, 8, 160); g.translate(0, 0, zz); metallteile.push(g); };
        [[6.2, -3.2], [2.5, 1.35]].forEach(b => { const m = netz(bandGeo(Ri, dk, b[0], 0.25), met); m.position.z = b[1]; wurzel.add(m); });
        [-6.15, -4.25, -0.25, 0.25, 2.45].forEach(z => reif(Ra + 0.02, z, 0.17));   // Kanten der Steinreihen
        const n1 = Math.floor(2 * Math.PI * Ra / 1.56); for (let i = 0; i < n1; i++) { const th = 2 * Math.PI * i / n1; setz(th, Ra + 0.03, -5.2, 0.7); setz(th, Ra + 0.03, 1.35, 0.7); [-1, 1].forEach(q => [-5.2, 1.35].forEach(z => setz(th + Math.PI / n1, Ra + 0.03, z + q * 0.55, 0.16, ku))); }
        const np = 2 * Math.round(Math.PI * Ra / 2.6), zack = [], m = 10;   // Zackenband: Grat im Zickzack, dazwischen Steine
        for (let i = 0; i < np * m; i++) { const th = 2 * Math.PI * i / (np * m), k = i / m % 2, h = k < 1 ? k : 2 - k; zack.push([(Ra + 0.08) * Math.sin(th), (Ra + 0.08) * Math.cos(th), -3.85 + 3.2 * h]); }
        wurzel.add(netz(rohrGeo(zack, zack.map(() => 0.24), 8, true), met));
        for (let i = 0; i < np; i++) { const th = 2 * Math.PI * i / np, s = i % 2 ? -1 : 1, mz = -2.25, wb = Math.PI / np; setz(th, Ra + 0.03, mz + s * 0.35, 0.42); setz(th, Ra + 0.03, mz + s * 1.2, 0.36); [-1, 1].forEach(q => { setz(th + q * 0.62 * wb, Ra + 0.03, mz + s * 1.25, 0.32); setz(th + q * 0.34 * wb, Ra + 0.03, mz + s * 0.72, 0.2, ku); }); }
        const rk = Ri + 1.0, schritt = 2.25 / rk, nk = 7;   // Kronenblätter links und rechts vom Herz
        [-1, 1].forEach(s => { for (let i = 0; i < nk; i++) {
          const th = s * (0.36 + i * schritt), f = 1 - 0.035 * i, b = 2.45 * f, zm = 2.6 + b, o = lage(th, rk, zm), el = [];
          for (let k = 0; k < 32; k++) { const w = 2 * Math.PI * k / 32, sp = Math.cos(w); el.push([0.92 * Math.sin(w) * Math.pow(Math.abs(Math.sin(w)), 0.35), 0.28, b * sp]); }
          const ra = rohrGeo(el, el.map(() => 0.17), 7, true); ra.applyMatrix4(o); metallteile.push(ra);
          const pl = new T.SphereGeometry(1, 20, 12); pl.scale(0.8, 0.3, b * 0.96); pl.applyMatrix4(o); metallteile.push(pl);
          el.forEach((q, k) => { if (k % 2 === 0) ku.push(o.clone().multiply(new T.Matrix4().makeScale(0.13, 0.13, 0.13).setPosition(q[0] * 1.16, 0.34, q[2] * 1.04))); });
          [[0, 0.56], [1.05, 0.42], [-1.05, 0.42]].forEach(q => setz(th, rk + 0.34, zm + q[0], q[1]));
          const th2 = th + s * schritt / 2, z2 = 2.6 + 2 * b - 0.15;   // dazwischen: Stiel mit Stein oben und kleinem Stein unten
          const a = rundum(th2).Y, c = [rk * a.x, rk * a.y]; metallteile.push(zylGeo([c[0], c[1], 2.3], [c[0], c[1], z2], 0.2, 8));
          setz(th2, rk + 0.28, 3.3, 0.4); setz(th2, rk + 0.1, 3.3, 0.5, ku); setz(th2, rk + 0.42, z2, 0.52); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(q => setz(th2 + q[0] * 0.5 / rk, rk + 0.5, z2 + q[1] * 0.5, 0.17, ku)); setz(th2, rk + 0.1, z2, 0.5, ku);
        } });
        wurzel.add(netz(verbinde(metallteile), met), steinNetz(so, kl));
        const im = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), met, ku.length); ku.forEach((o, i) => im.setMatrixAt(i, o)); im.frustumCulled = false; wurzel.add(im);
        const rh = 1.5 * r; hy = Ra + 0.12 * rh; const h = kopf(S.form, rh, "krappen4", mats, met); h.rotation.y = Math.PI; h.scale.y = 0.62; h.position.set(0, hy, 5.1); wurzel.add(h);   // Herz im Bild deutlich grösser als 1 ct; Spitze zeigt zum Band; sitzt in der Krone (Rundiste knapp vor den Kronenblättern), nicht davor
        const oben = kopf("rund", 1.0, "krappen4", kl, met); oben.position.set(0, hy - 0.1, 5.1 + 0.95 * rh + 0.7); wurzel.add(oben);
        wurzel.add(netz(zylGeo([0, hy - 1.1, 5.1 + 0.6 * rh], [0, hy - 1.1, 5.8 + 0.95 * rh], 0.4, 10), met), netz(zylGeo([0, Ra - 0.8, 2.2], [0, hy - 0.42 * rh, 4.4], 0.6, 10), met));
        wurzel.rotation.set(-Math.PI / 2, 0, Math.PI);   // steht wie auf dem Lieferantenfoto: Krone oben, Herz nach vorn
      } else if (B === "siegelring") {   // Einzelanfertigung (aufBestellung): flache Siegelplatte (S.platte: oval | kissen | achteck), massive Schiene, die sich nach unten verjüngt; Stein in Zarge in der Platte; seiten3d = kleine farblose Steine je Seite
        const sd = siegelring(Ri, r, mats, met, glanz || met); Ra = sd.Ra; hy = sd.hy;
      } else if (fass === "eternity" || B === "zargenrund") {          // Steine der gewählten Form rundum, in Körbchen wie beim Tennisarmband
        const hb = S.stil === "halb", rs = r * (hb ? 0.36 : 0.5), xb = Math.max(...umriss(S.form, false).map(p => Math.abs(p[0]))), Rg = Ri + 1.1 + (hb ? 0.45 : 0.9) * rs, n = Math.floor(2 * Math.PI * Rg / (2 * rs * xb * (hb ? 1.02 : 1.05)));   // halb (Nr. 6): kleinere Steine dicht und flach wie Pavé
        wurzel.add(netz(bandGeo(Ri, 1.2, Math.max(1.6, 1.3 * rs), 1), met));
        if (B === "zargenrund") [-1, 1].forEach(s => { const w = netz(bandGeo(Ri + 0.6, Rg - Ri - 0.6 - 0.05 * rs, 0.5, 0.6), met); w.position.z = s * (rs * xb + 0.12); wurzel.add(w); });   // Nr. 28: glatte Seitenwände, Steine liegen als geschlossene Reihe im Metallrand
        const gf = B === "zargenrund" ? "zarge" : "krappen4", gg = teil("glied_" + S.form + "_" + gf) || verbinde(fassungGeo(S.form, gf, true));
        const gl = new T.InstancedMesh(gg, met, n), st = new T.InstancedMesh(steinGeo(S.form), mats, n), M = new T.Matrix4(), sk = new T.Vector3(rs, rs, rs), Z = new T.Vector3(0, 0, 1);
        let zahl = 0; for (let i = 0; i < n; i++) { const o = rundum(2 * Math.PI * i / n); if (S.stil === "halb" && o.Y.y < -0.05) continue; M.makeBasis(o.X, o.Y, Z).scale(sk).setPosition(Rg * o.Y.x, Rg * o.Y.y, 0); gl.setMatrixAt(zahl, M); st.setMatrixAt(zahl++, M); }
        gl.count = st.count = zahl;
        gl.frustumCulled = st.frustumCulled = false; wurzel.add(gl, st); hy = Rg; Ra = Rg;
      } else if (fass === "pave3" && !B) {      // breiter Bandring mit drei Reihen eingelassener Steine
        const zwei = S.stil === "zwei", dk = 1.8, br = zwei ? 5.2 : 6.6, rp = 0.85, e = 0.45; Ra = Ri + dk; const n = Math.floor(2 * Math.PI * Ra / (2 * rp * 1.06));
        wurzel.add(netz(bandGeo(Ri, dk, br, e), met));
        const st = new T.InstancedMesh(steinGeo("rund"), mats, 3 * n), M = new T.Matrix4(), sk = new T.Vector3(rp, rp, rp), Z = new T.Vector3(0, 0, 1); let a = 0;
        (zwei ? [-1.05, 1.05] : [-1.95, 0, 1.95]).forEach((zz, reihe) => {
          const s = Math.pow(Math.min(1, Math.abs(zz) / (br / 2)), 1 / e), rr = Ri + dk / 2 + Math.pow(Math.sqrt(Math.max(0, 1 - s * s)), e) * dk / 2 + 0.02;
          for (let i = 0; i < n; i++) { const o = rundum(2 * Math.PI * (i + 0.5 * (reihe % 2)) / n); M.makeBasis(o.X, o.Y, Z).scale(sk).setPosition(rr * o.Y.x, rr * o.Y.y, zz); st.setMatrixAt(a++, M); }
        });
        st.count = a; st.frustumCulled = false; wurzel.add(st); hy = Ra;
      } else if (B === "offen") {   // Herrenring nach Lieferantenbild: zwei Seitenschienen mit Steinreihe, vier eckige Klammern halten den Stein, dazwischen offen
        hy = Ri + 0.95 * r + 0.7; const Y = hy + 0.3 * r, xk = 0.95 * r + 2.4, kb = 0.62 * r, st = 2.1, zi = 0.58 * r, thA = 1.75, Rb = Ri + 1.8; Ra = Rb;
        const A = [Rb * Math.sin(thA), Rb * Math.cos(thA)], E = [xk, Y - 0.5], profil = [], bogen = (rad, a, b, n) => { for (let i = 0; i <= n; i++) { const w = a + (b - a) * i / n; profil.push([rad * Math.sin(w), rad * Math.cos(w)]); } };
        const bauch = u => { const n = [E[1] - A[1], A[0] - E[0]], l = Math.hypot(...n), h = 1.25 * Math.sin(Math.PI * u); return [A[0] + (E[0] - A[0]) * u + n[0] / l * h, A[1] + (E[1] - A[1]) * u + n[1] / l * h]; };   // Schulter leicht gewölbt
        profil.push([kb, Y], [xk - 0.7, Y]); for (let i = 40; i >= 0; i--) profil.push(bauch(i / 40)); bogen(Rb, thA, 2 * Math.PI - thA, 120); for (let i = 0; i <= 40; i++) { const q = bauch(i / 40); profil.push([-q[0], q[1]]); } profil.push([-xk + 0.7, Y], [-kb, Y]);
        for (let i = 0; i <= 24; i++) { const w = Math.PI * (1 + i / 24); profil.push([kb * Math.cos(w), Math.max(Ri + 1.1, Y - 0.55 * r + kb * 1.1 * Math.sin(w))]); }
        const form = new T.Shape(profil.map(p => new T.Vector2(p[0], p[1]))), loch = new T.Path(); loch.absarc(0, 0, Ri, 0, 2 * Math.PI, true); form.holes.push(loch);
        const eng = y => 0.68 + 0.32 * Math.min(1, Math.max(0, (y + Ri) / (Ri + 0.75 * hy)));   // Ring wird nach unten schmaler
        [-1, 1].forEach(s => { const g = new T.ExtrudeGeometry(form, { depth: st - 0.3, bevelEnabled: true, bevelSize: 0.15, bevelOffset: -0.15, bevelThickness: 0.15, bevelSegments: 2, curveSegments: 96 }); g.translate(0, 0, s > 0 ? zi + 0.15 : -zi - st + 0.15);
          const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * eng(p.getY(i))); g.computeVertexNormals(); wurzel.add(netz(g, glanz || satin)); });
        const breit = th => 2 * (zi + 0.4) * eng(Ri * Math.cos(th)), unten = th => Math.min(1, Math.max(0, (Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) - 1.45) / 0.25));
        const innen = bandGeo(Ri, 0.8, 4, 0.3, th => [0.8 + 0.95 * unten(th), breit(th)]);   // Innenband, unten voll
        if (SW.PR && SW.PR.durchbruch3d) {   // Nr. 7 nach Lieferantenbild 02: Innenband oben durchbrochen (Reihe hoher Ovale, dazwischen Stege); 12 gleiche Kacheln, flach mit Löchern extrudiert und auf den Zylinder gebogen
          const nK = 12, thL = 2 * Math.PI * 24 / 120, wK = 2 * thL / nK, Rm = Ri + 0.4, hb = zi + 0.4, xs = Rm * wK / 2, kt = new T.Shape(), lo = new T.Path(), R = [];
          kt.moveTo(-xs, -hb); for (let i = 1; i <= 6; i++) kt.lineTo(-xs + 2 * xs * i / 6, -hb); for (let i = 1; i <= 6; i++) kt.lineTo(xs - 2 * xs * i / 6, hb);
          lo.absellipse(0, 0, 0.68 * xs, 0.5 * zi, 0, 2 * Math.PI, true); kt.holes.push(lo);
          const kg = new T.ExtrudeGeometry(kt, { depth: 0.8, bevelEnabled: false, curveSegments: 18 }), p = kg.attributes.position, nm = kg.attributes.normal;
          for (let i = 0; i < p.count; i++) { const th = p.getX(i) / Rm, rr = Ri + p.getZ(i), c = Math.cos(th), s = Math.sin(th), nx = nm.getX(i), nz = nm.getZ(i);
            p.setXYZ(i, rr * s, rr * c, -p.getY(i)); nm.setXYZ(i, nx * c + nz * s, -nx * s + nz * c, -nm.getY(i)); }   // y gespiegelt, damit die Abbildung die Drehrichtung der Dreiecke behält
          for (let k = 0; k < nK; k++) { const th = -thL + (k + 0.5) * wK; R.push(kg.clone().applyMatrix4(new T.Matrix4().makeRotationZ(-th).scale(new T.Vector3(1, 1, eng(Ri * Math.cos(th)))))); }
          wurzel.add(netz(verbinde(R), met));
          const ix = innen.index.array, ps = innen.attributes.position, w = j => Math.abs(Math.atan2(ps.getX(j), ps.getY(j))) <= thL + 1e-4, rest = [];
          for (let i = 0; i < ix.length; i += 3) if (!(w(ix[i]) && w(ix[i + 1]) && w(ix[i + 2]))) rest.push(ix[i], ix[i + 1], ix[i + 2]);
          innen.setIndex(rest);
        }
        wurzel.add(netz(innen, met));
        const so = [], rp = 0.6, X = new T.Vector3(), N = new T.Vector3(), Z = new T.Vector3(0, 0, 1), V = new T.Vector3();
        [-1, 1].forEach(sx => {
          const bei = u => { const q = bauch(u), p = bauch(Math.max(0, u - 0.01)), n = bauch(Math.min(1, u + 0.01)); X.set(sx * (p[0] - n[0]), p[1] - n[1], 0).normalize(); N.set(sx * Math.abs(X.y), Math.abs(X.x), 0).normalize(); X.crossVectors(N, Z); return q; };
          const len = Math.hypot(E[0] - A[0], E[1] - A[1]);
          for (let w = 2.2; w < 0.72 * len; w += 1.3) [-1, 1].forEach(sz => { const q = bei(1 - w / len); so.push(new T.Matrix4().makeBasis(X, N, Z).scale(V.set(rp, rp, rp)).setPosition(sx * q[0] + 0.03 * N.x, q[1] + 0.03 * N.y, sz * (zi + st / 2) * eng(q[1]))); });
          const platte = (w, l, tief, dicke) => { const q = bei(1 - w / len), b = new T.BoxGeometry(l, dicke, 2 * zi + 0.3); b.applyMatrix4(new T.Matrix4().makeBasis(X, N, Z).setPosition(sx * q[0] - tief * N.x, q[1] - tief * N.y, 0)); wurzel.add(netz(b, glanz || satin)); };
          platte(2.0, 3.2, 1.5, 0.8); platte(5.6, 0.7, 1.5, 0.7); platte(7.6, 0.7, 1.4, 0.7);   // Platte neben dem Stein, dann zwei Querstege
          [-1, 1].forEach(sz => { const q = bei(1 - 1.6 / len), k = new T.CapsuleGeometry(0.55, 2.6, 6, 14); k.rotateZ(Math.PI / 2); k.applyMatrix4(new T.Matrix4().makeBasis(X, N, Z).setPosition(sx * q[0] - 1.5 * N.x, q[1] - 1.5 * N.y, sz * (zi + st + 0.1))); wurzel.add(netz(k, met)); });   // Zierstab aussen
        });
        wurzel.add(steinNetz(so, mats)); const sm = netz(steinGeo(S.form), mats); sm.scale.setScalar(r); sm.position.y = hy; wurzel.add(sm);
      } else if ((S.stil === "herren" || B === "herren") && vorlage("herren")) {   // Körper aus der Siegelring-Vorlage, achteckiger Rahmen, Steinreihen an den Kanten
        const V = vorlage("herren"), kv = Ri / 9.549, kz = kv * (0.62 + 0.38 * r / 4.05), da = V.userData.daten, pl = da.platte * kv, koerper = netz(V, glanz || matt); koerper.scale.set(kv, kv, kz); wurzel.add(koerper);
        hy = Math.max(Ri + 0.95 * r, pl + 0.5 * r); Ra = Ri + 1.6 * kv;
        const a = 1.04 * r, c = (SW.PR && SW.PR.kopf3d === "quadrat" ? 0.84 : 0.6) * a, acht = [[c, -a], [a, -c], [a, c], [c, a], [-c, a], [-a, c], [-a, -c], [-c, -a]];
        const rahmen = profilGeo(acht, [[1.24, pl - hy - 0.5], [1.24, (pl - hy) * 0.8], [1.1, -0.04 * r], [1.02, -0.04 * r], [0.9, -0.26 * r], [0.2, -0.42 * r]]).toNonIndexed(); rahmen.translate(0, hy, 0); rahmen.computeVertexNormals(); wurzel.add(netz(rahmen, glanz ? Object.assign(glanz.clone(), { roughness: 0.22 }) : metall(ton, 0.34)));   // Nr. 24: Fase etwas seidig, sonst spiegelt sie eine dunkle Zone des Lichtzelts als schwarzen Streifen
        const h = kopf(S.form, r, "krappen4", mats, met); h.position.y = hy; wurzel.add(h);
        const d = da.rand, orte = [], m = d.length / 24, rp = 0.54, Y = new T.Vector3(), X = new T.Vector3(), Z = new T.Vector3();
        const setz = (p, q, u, h = 0.03) => { const w = j => d[p * 6 + j] * (1 - u) + d[q * 6 + j] * u; Y.set(w(3), w(4), w(5)).normalize(); X.crossVectors(Y, Z.set(0, 0, 1)).normalize(); Z.crossVectors(X, Y); orte.push(new T.Matrix4().makeBasis(X, Y, Z).scale(new T.Vector3(rp, rp, rp)).setPosition(w(0) * kv + h * Y.x, w(1) * kv + h * Y.y, w(2) * kz)); };
        for (let p = 0; p < 4 * m; p++) if (Math.abs(d[p * 6]) * kv > 1.24 * a + 0.5) setz(p, p, 0);
        if (S.stil === "krone") [0, 2].forEach(s => { let i = 0; while (i < m && Math.abs(d[(s * m + i) * 6]) * kv <= 1.24 * a + 0.5) i++; for (let j = 1; j < 7; j++) setz(s * m + i, (s + 1) * m + i, j / 7, 0.2); });   // Querreihe neben dem Kopf
        const ks = new T.InstancedMesh(steinGeo("rund"), mats, orte.length); orte.forEach((o, i) => ks.setMatrixAt(i, o)); ks.frustumCulled = false; wurzel.add(ks);
      } else if (S.stil === "herren" || B === "herren") {   // kräftiges Band, oben breit; eckiger Kopf mit rundem Stein, Schultern mit eingelassenen Steinen
        const dT = 0.95 * r + 0.4, bT = 2.25 * r + 2.2, dk = th => { const k = Math.pow((1 + Math.cos(th)) / 2, 2.4); return [1.7 + (dT - 1.7) * k, 4.8 + (bT - 4.8) * k]; };
        Ra = Ri + dT; hy = Ra + 0.24 * r;
        wurzel.add(netz(bandGeo(Ri, 1.7, 4.8, 0.42, dk), met));
        const ka = 1.2 * r, kr = 0.3 * r, q = new T.Shape(); q.moveTo(-ka + kr, -ka); [[ka - kr, -ka + kr, -0.5], [ka - kr, ka - kr, 0], [-ka + kr, ka - kr, 0.5], [-ka + kr, -ka + kr, 1]].forEach(c => q.absarc(c[0], c[1], kr, c[2] * Math.PI, (c[2] + 0.5) * Math.PI, false));
        const kg = new T.ExtrudeGeometry(q, { depth: 0.7 * r, bevelEnabled: true, bevelSize: 0.07 * r, bevelThickness: 0.07 * r, bevelSegments: 2, curveSegments: 6 }); kg.rotateX(-Math.PI / 2); kg.translate(0, Ra - 0.42 * r, 0); wurzel.add(netz(kg, met));
        const h = kopf(S.form, r, "zarge", mats, met); h.position.y = hy; wurzel.add(h);
        const rp = 0.9, reihen = S.stil === "zwei" ? [-1.05, 1.05] : S.stil === "krone" ? [-1.95, 0, 1.95] : [0], a0 = Math.asin(Math.min(0.9, (ka + rp + 0.5) / Ra)), nS = 6;
        const ks = new T.InstancedMesh(steinGeo("rund"), mats, 2 * nS * reihen.length), M = new T.Matrix4(), sk = new T.Vector3(rp, rp, rp), Z = new T.Vector3(0, 0, 1); let ai = 0;
        [-1, 1].forEach(s => reihen.forEach(zz => { for (let k = 0; k < nS; k++) { const th = s * (a0 + k * (2 * rp + 0.12) / Ra), o = rundum(-th), rr = Ri + dk(th)[0] - 0.12; M.makeBasis(o.X, o.Y, Z).scale(sk).setPosition(rr * Math.sin(th), rr * Math.cos(th), zz); ks.setMatrixAt(ai++, M); } }));
        ks.frustumCulled = false; wurzel.add(ks);
      } else if (fass === "siegel" || fass === "breit") {   // breites Band mit Zarge; Siegel: dazu eine Platte in der Form des Steins
        const dk = 2.0, br = fass === "siegel" ? 5.0 : 6.5; Ra = Ri + dk; hy = Ra + (fass === "siegel" ? 0.85 : 0.75) * r;
        wurzel.add(netz(bandGeo(Ri, dk, br, 0.6), met));
        const h = kopf(S.form, r, "zarge", mats, met); h.position.y = hy; wurzel.add(h);
        const pl = fass === "siegel" && teil("siegel_" + S.form); if (pl) { const m = netz(pl, met); m.scale.setScalar(r); m.position.y = hy; wurzel.add(m); }
      } else {
        let schieneOben = null; const VK = S.stil === "lotus" && vorlage("kathedral"), feinR = FEIN && !S.stil && !B && (fass === "krappen4" || fass === "krappen6");
        if (VK) { const kv = Ri / 8.276, b = netz(VK, met); b.scale.setScalar(kv); wurzel.add(b); hy = Ri + 1.3 + 1.0 * r; }   // Schiene mit geteilten Schultern aus der Solitärring-Vorlage
        else if (S.breite) {   // freie Ringschiene (verlobungsringe/): Breite in mm und Profil
          const oben = th => Math.pow((1 + Math.cos(th)) / 2, 7), b0 = S.breite;
          schieneOben = th => 1.6 + (S.profil === "kathedrale" ? 1.0 * oben(th) : 0);
          wurzel.add(netz(bandGeo(Ri, 1.6, b0, S.profil === "flach" ? 0.3 : 0.8, th => [schieneOben(th), Math.max(S.pave ? 1.5 : 0, b0 * (S.profil === "schlank" ? 1 - 0.38 * oben(th) : 1))]), met));
          Ra = Ri + schieneOben(0); hy = Ra + (fass === "zarge" ? 0.9 * r - 0.1 : 1.08 * r - 0.42);
        } else if (feinR) {   // Schiene, die sich zum Kopf hin verjüngt und in zwei Schultern ansteigt (Kathedral-Form); unten 2,3 mm breit, 1,5 mm stark
          wurzel.add(netz(bandGeo(Ri, 1.5, 2.3, 0.8, th => { const k = Math.pow((1 + Math.cos(th)) / 2, 7); return [1.5 + 0.85 * k, 2.3 - 0.55 * k]; }), met));
          hy = Ri + 2.35 + 1.08 * r - 0.42;
        } else {
        if (B === "kordel") [0, Math.PI].forEach(ph => {   // gedrehte Schiene aus zwei Strängen
          const pts = []; for (let i = 0; i < 260; i++) { const th = 2 * Math.PI * i / 260, w = 26 * th + ph, rr = Ri + tb + 0.5 * Math.cos(w); pts.push([rr * Math.sin(th), rr * Math.cos(th), 0.5 * Math.sin(w)]); }
          wurzel.add(netz(rohrGeo(pts, pts.map(() => 0.62), 8, true), met));
        }); else {
        const bt = teil("ringschiene"), band = netz(bt || new T.TorusGeometry(Ri + tb, tb, 24, 140), met);
        if (bt) band.scale.setScalar(Ri / (54 / (2 * Math.PI))); else band.scale.z = 1.3;
        wurzel.add(band);
        }
        hy = Ra + 0.9 * r - 0.1;
        }
        if (S.dazu === "schlicht" || S.dazu === "pave") {   // verlobungsringe/: Vorsteckring, 2 mm breit, auf der Handseite (+z)
          const z = S.breite / 2 + 1.1, v = new T.Group(); v.add(netz(bandGeo(Ri, 1.6, 2, 0.8, () => [1.6, 2]), met)); v.position.z = z; wurzel.add(v);
          if (S.dazu === "pave") { const kl = stein("#eef4fa", "rund", "diamant"), rv = Ri + 1.55; for (let k = -7; k <= 7; k++) { const th = k * 1.32 / rv, m = netz(steinGeo("rund"), kl); m.scale.setScalar(0.6); m.position.set(rv * Math.sin(th), rv * Math.cos(th), 0); m.rotation.z = -th; v.add(m); } }
        }
        const kf = B === "smaragd" ? "smaragd" : S.form, h = kopf(kf, r, B === "halo" || B === "kordel" ? "halo" : S.stil === "krone" ? "zarge" : fass === "trilogie" || fass === "pave" ? "krappen4" : fass, mats, met); h.position.y = hy; wurzel.add(h);
        if (S.stil === "krone") h.add(kranz(r, 10, "krone", met)); if (S.stil === "lotus") h.add(kranz(r, 6, "lotus", met));
        if (fass === "trilogie") [-1, 1].forEach(s => {
          const e = S.seiten && S.seiten[s < 0 ? 0 : 1];   // verlobungsringe/: Seitensteine einzeln gewählt
          const r2 = e ? SW.mmAusKarat(e.karat) / 2 : r * 0.62, k = kopf(e ? e.form : S.form, r2, "krappen4", e ? stein(SW.hex(e.stein, e.farbe), e.form, e.stein) : mats, met);
          const xb = f => Math.max(...SW.FORM[f].map(p => Math.abs(p[0])));   // halbe Breite des Schliffs: schmale Steine rücken zusammen
          const ph = 0.2, sx = s * (r * (e ? xb(S.form) : 1) + r2 * (e ? xb(e.form) : 1) + 0.25), sy = hy - (r - r2) * 0.9;   // dicht am Hauptstein, leicht tiefer; ein Steg trägt sie auf der Schiene
          k.position.set(sx, sy, 0); k.rotation.z = -s * ph; wurzel.add(k);
          const fx = sx - s * Math.sin(ph) * 0.9 * r2, fy = sy - Math.cos(ph) * 0.9 * r2, wb = Math.atan2(fx * 1.06, fy);
          wurzel.add(netz(zylGeo([fx, fy, 0], [(Ra - 0.5) * Math.sin(wb), (Ra - 0.5) * Math.cos(wb), 0], 0.6), met));
        });
        if (B === "halo" && !(SW.PR && SW.PR.halo3d) && !schieneOben) [-1, 1].forEach(s => { const th = 0.17, rr = Ri + tb; wurzel.add(netz(zylGeo([s * rr * Math.sin(th), rr * Math.cos(th), 0], [s * 0.98 * r, hy - 0.36 * r, 0], 0.36, 12), met)); });   // Nr. 4 Varianten-Modell: Schultern tragen den Kranz, kein offener Spalt zwischen Kranz und Schiene
        if (B === "smaragd") {
          const rz = 0.95, kl = stein("#eef4fa", "rund", "diamant"), lang = f => f === "rund" ? rz : rz * 1.35;   // Nr. 13 nach Lieferantenbild: Navette und Rund im Wechsel, Navette längs der Schiene
          [-1, 1].forEach(s => { let bog = Math.asin(Math.min(0.9, 0.78 * r / Ra)) + 0.3 / Ra; ["marquise", "rund", "marquise", "rund", "marquise"].forEach(f => { bog += lang(f) / Ra; const th = bog, tr = new T.Group(), z = kopf(f, lang(f), "zarge", kl, met); bog += (lang(f) + 0.4) / Ra; z.rotation.y = s * Math.PI / 2; tr.add(z); tr.position.set(s * (Ra + 0.35) * Math.sin(th), (Ra + 0.35) * Math.cos(th), 0); tr.rotation.z = -s * th; wurzel.add(tr); }); });
        }
        if (fass === "pave" || B === "halo" || S.pave) {
          const rp = 0.6, kg = steinGeo("rund"), kl = stein("#eef4fa", "rund", "diamant"), a0 = Math.asin(Math.min(0.9, (r * 0.55) / Ra)) + 0.1, schritt = (2 * rp + 0.12) / Ra;
          [-1, 1].forEach(s => { for (let k = 0; k < 7; k++) { const th = a0 + k * schritt, m = netz(kg, kl), rr = (schieneOben ? Ri + schieneOben(th) : Ra) - 0.05; m.scale.setScalar(rp); m.position.set(s * rr * Math.sin(th), rr * Math.cos(th), 0); m.rotation.z = -s * th; wurzel.add(m); } });
        }
      }
      mittelY = (hy + 0.3 * r - Ra) / 2; radius = (hy + 0.3 * r + Ra) / 2 + 1.5; if (B === "kronenset") { mittelY = 2.2; radius = Ra + 2.5; }
    } else if (S.art === "ohrstecker") {
      // Cluster: 7 runde Steine in Zargen (einer in der Mitte), feste Grösse wie in rendern.py
      const cl = S.fassung === "cluster", hg = S.stil === "haenge", rc = 3.25 * 0.4, rt = cl ? rc : hg ? r * 0.55 : r, ra = cl ? 3.25 * 1.4 : r * (S.stil === "blume" ? 1.72 : S.fassung === "halo" ? 1.55 : 1.2), ab = ra + 2.2;
      [-1, 1].forEach(s => {
        const g = new T.Group(); let h;
        if (cl) { h = new T.Group(); for (let q = 0; q < 7; q++) { const k = kopf("rund", rc, "zarge", mats, met); if (q < 6) k.position.set(2.3 * rc * Math.cos(q * Math.PI / 3), 0, 2.3 * rc * Math.sin(q * Math.PI / 3)); h.add(k); } }
        else if (S.stil === "haenge") {   // kleiner Stecker oben, grosser Stein im Kranz hängt darunter (lokal +z = nach unten)
          const ro = r * 0.55, zu = ro * 1.25 + r * 1.75; h = new T.Group(); h.add(kopf("rund", ro, "krappen4", mats, met));
          const u = kopf(S.form, r, "halo", mats, met); u.position.z = zu; h.add(u);
          h.add(netz(zylGeo([0, -0.3 * ro, ro * 0.9], [0, -0.3 * ro, zu - r * 1.4], 0.3), met));
        }
        else { h = kopf(S.form, r, S.stil === "blume" ? "krappen6" : S.fassung, mats, met); if (S.stil === "blume") h.add(sonnenblume(r, mats, met)); }
        h.rotation.x = Math.PI / 2; g.add(h);
        const stift = teil("ohrstift");
        if (stift) { const m = netz(stift, met); m.position.z = -0.9 * rt; g.add(m); }
        else {
          g.add(netz(zylGeo([0, 0, -0.9 * r], [0, 0, -0.9 * r - 9.5], 0.38), met));
          const sch = netz(new T.CylinderGeometry(1.9, 1.9, 0.3, 32), met); sch.rotation.x = Math.PI / 2; sch.position.z = -0.9 * r - 6; g.add(sch);
        }
        g.position.x = s * ab; g.rotation.y = s * -0.12; wurzel.add(g);
      });
      radius = ab + ra + 2.5; if (hg) { mittelY = -(r * 0.55 * 1.25 + r * 1.75) / 2; radius = Math.max(radius, r * 3.4 + 2); }
    } else if (S.art === "anhaenger") {
      // Gebaut wie in rendern.py (Tafel nach +y, Öse bei -z), dann zum Betrachter gedreht
      const mu = S.bau ? null : MUSTER[S.stil], ohr = S.stil === "ohrkreuz", g = new T.Group(), raster = S.bau !== "scheibe" && (!!mu || S.fassung === "kreuz" || S.fassung === "buchstabe"); let ztop, zbot, W, boden, ysteg, zug;
      if (S.stil === "hamsa" && !S.bau) {
        const Hh = 23, Wh = 9.6, halb = [[0, 0], [0.42, 0.02], [0.7, 0.12], [0.8, 0.27], [0.9, 0.36], [1, 0.45], [0.97, 0.55], [0.82, 0.58], [0.68, 0.52], [0.64, 0.62], [0.64, 0.82], [0.56, 0.92], [0.44, 0.93], [0.37, 0.84], [0.35, 0.66], [0.31, 0.66], [0.3, 0.9], [0.2, 1], [0.08, 1.01]];
        const rand = new T.CatmullRomCurve3(halb.concat(halb.slice(1).reverse().map(q => [-q[0], q[1]])).map(q => new T.Vector3(q[0] * Wh, q[1] * Hh, 0)), true, "catmullrom", 0.35).getPoints(260);
        const pg = new T.ExtrudeGeometry(new T.Shape(rand.map(q => new T.Vector2(q.x, q.y))), { depth: 0.7, bevelEnabled: true, bevelSize: 0.18, bevelThickness: 0.18, bevelSegments: 2, curveSegments: 4 }); pg.rotateX(Math.PI / 2); pg.translate(0, -0.18, 0); g.add(netz(pg, met));
        const drin = (x, z) => { let c = false; for (let i = 0, j = rand.length - 1; i < rand.length; j = i++) { const a = rand[i], b = rand[j]; if ((a.y > z) !== (b.y > z) && x < (b.x - a.x) * (z - a.y) / (b.y - a.y) + a.x) c = !c; } return c && rand.every(q => (q.x - x) * (q.x - x) + (q.y - z) * (q.y - z) > 0.45); };
        const az = 0.33 * Hh, ar = 1.7, so = [], rp = 0.52;
        for (let j = 0; j < 26; j++) for (let i = -10; i <= 10; i++) { const x = (i + (j & 1) * 0.5) * 1.12, z = 0.6 + j * 0.97; if (drin(x, z) && Math.hypot(x, z - az) > ar + 0.75) so.push(new T.Matrix4().makeScale(rp, rp, rp).setPosition(x, 0.14, z)); }
        const ps = new T.InstancedMesh(steinGeo("rund"), mats, so.length); so.forEach((o, i) => ps.setMatrixAt(i, o)); ps.frustumCulled = false; g.add(ps);
        const auge = kopf("rund", ar, "zarge", mats, met); auge.position.set(0, 0.4, az); g.add(auge);
        ztop = 0; zbot = Hh * 1.01; W = 2 * Wh; boden = -0.95; ysteg = -0.45;
      } else if (S.fassung === "buchstabe" && S.bau !== "scheibe" && (zug = schriftzug(S.text, 15, 56))) {
        const rp = 0.46, tl = 1.04, so = [], rk = 0.3, ro = [];
        g.add(netz(zug.netzGeo(1.4, 0.15, -1.2, 0.9).translate(0.3, 0, 0.3), met), netz(zug.netzGeo(1.3, 0.12, 0), met));   // Ballon-Schrift wie Lieferant: Buchstabe vorn, darunter breiter Rand eine Stufe tiefer, leicht nach rechts unten versetzt
        zug.teile.forEach(k => k.forEach(l => l.forEach((p, i) => {   // Steinreihe auf dem Rand, dem Umriss entlang
          const q = l[(i + 1) % l.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L;
          for (let u = 0; u < L; u += 0.15) [1, -1].forEach(sg => { const x = p[0] + (q[0] - p[0]) * u / L + sg * nx * 0.5, y = p[1] + (q[1] - p[1]) * u / L + sg * ny * 0.5;
            if (!zug.drin(x, y, -0.4) && !zug.drin(x + 0.3, y - 0.3, -0.42) && ro.every(o => Math.hypot(o[0] - x - 0.3, o[1] - y + 0.3) > 2 * rk + 0.05)) ro.push([x + 0.3, y - 0.3]); });
        })));
        ro.forEach(o => so.push(new T.Matrix4().makeScale(rk, rk, rk).setPosition(o[0], -1.16, -o[1])));
        for (let j = -2; j * tl * 0.87 < zug.H * 1.25; j++) for (let i = -Math.ceil(zug.B / 2 / tl); i * tl < zug.B / 2 + 1; i++) { const x = (i + (j & 1) * 0.5) * tl, y = j * tl * 0.87; if (zug.drin(x, y, rp * 0.92)) so.push(new T.Matrix4().makeScale(rp, rp, rp).setPosition(x, 0.06, -y)); }
        let hoch = 0; zug.teile.forEach(k => k[0].forEach((p, i, l) => { const q = l[(i + 1) % l.length]; for (let u = 0; u < 1; u += 0.1) { const x = p[0] + u * (q[0] - p[0]); if (Math.abs(x) < 1.3) hoch = Math.max(hoch, p[1] + u * (q[1] - p[1])); } }));
        ztop = -hoch - 0.9; zbot = 1.5; W = zug.B + 2.2; boden = -2.6; ysteg = -1.2;
        const oe = new T.Shape([[-1.1, hoch - 0.5], [1.1, hoch - 0.5], [1.9, hoch + 4.6], [-1.9, hoch + 4.6]].map(p => new T.Vector2(p[0], p[1]))), og = new T.ExtrudeGeometry(oe, { depth: 0.7, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 2 }); og.rotateX(-Math.PI / 2); og.translate(0, 0.1, 0); g.add(netz(og, met));
        for (let j = 0; j < 5; j++) { const n = j < 2 ? 2 : 3, y = hoch + 0.3 + j * 0.98; for (let i = 0; i < n; i++) so.push(new T.Matrix4().makeScale(rp, rp, rp).setPosition((i - (n - 1) / 2) * 1.0, 1.02, -y)); }
        g.add(steinNetz(so, mats));
      } else if (raster) {
        const rs = mu ? 1.05 : ohr ? 1.0 : 1.9, tl = 2.3 * rs, zl = mu ? (S.stil === "hamsa" ? mu.map(z => [z[0], 9 - z[1]]) : mu) : SW.raster(), cs = zl.map(z => z[0]), cm = (Math.min(...cs) + Math.max(...cs)) / 2, menge = new Set(zl.map(z => z[0] + "," + z[1])), stege = [];
        const hs = S.stil === "hamsa", platte = new T.BoxGeometry(2.3, 0.8, 2.3); platte.translate(0, -0.42, 0);   // Hamsa: glatte Platte mit Pavé statt einzelner Zargen
        const kg = hs ? platte : teil("kopf_rund_zarge") || verbinde(fassungGeo("rund", "zarge")), km = new T.InstancedMesh(kg, met, zl.length), sm = new T.InstancedMesh(steinGeo("rund"), mats, zl.length * (hs ? 4 : 1)), M = new T.Matrix4();
        zl.forEach((z, i) => {
          M.makeScale(rs, rs, rs).setPosition((z[0] - cm) * tl, 0, z[1] * tl); km.setMatrixAt(i, M);
          if (hs) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach((q, j) => sm.setMatrixAt(4 * i + j, M.makeScale(0.5 * rs, 0.5 * rs, 0.5 * rs).setPosition((z[0] - cm) * tl + q[0] * 0.575 * rs, 0, z[1] * tl + q[1] * 0.575 * rs))); else sm.setMatrixAt(i, M);
          [[1, 0], [0, 1], [1, 1], [1, -1]].forEach(d => {
            if (!menge.has((z[0] + d[0]) + "," + (z[1] + d[1])) || (d[0] && d[1] && (menge.has((z[0] + d[0]) + "," + z[1]) || menge.has(z[0] + "," + (z[1] + d[1]))))) return;
            stege.push(zylGeo([(z[0] - cm) * tl, -0.5 * rs, z[1] * tl], [(z[0] + d[0] - cm) * tl, -0.5 * rs, (z[1] + d[1]) * tl], 0.32 * rs, 8));
          });
        });
        km.frustumCulled = sm.frustumCulled = false; g.add(km, sm);
        if (hs) { const auge = kopf("rund", 1.5 * rs, "zarge", mats, met); auge.position.set(0, 0.35 * rs, zl.reduce((s, z) => s + z[1], 0) / zl.length * tl); g.add(auge); }
        const x0 = (Math.min(...cs) - cm) * tl, x1 = (Math.max(...cs) - cm) * tl;
        ztop = -1.19 * rs; zbot = Math.max(...zl.map(z => z[1])) * tl + 1.19 * rs; W = x1 - x0 + 2.4 * rs; boden = -0.95 * rs; ysteg = -0.45 * rs;
        if (!mu && S.fassung === "buchstabe") { stege.push(zylGeo([x0 - 0.5 * rs, ysteg, -1.32 * rs], [x1 + 0.5 * rs, ysteg, -1.32 * rs], 0.3 * rs, 10)); ztop = -1.6 * rs; }
        if (stege.length) g.add(netz(verbinde(stege), met));
      } else if (S.bau === "scheibe") {   // Nr. 44 nach Lieferantenbild: runde Pavé-Scheibe, Buchstabe ganz durchbrochen mit poliertem Rahmen, Rand aussen, Fassungslöcher hinten
        const Rd = 7.5, dk = 1.1, sz = schriftzug(S.text, 8.6, 9.5), so = [], orte = [], rp = 0.42, rk = 0.3, rr = 0.26;
        const kont = sz ? sz.teile.map(k => k.map(l => l.map(p => [p[0], p[1] - sz.H / 2]))) : [];   // Umrisse um die Mitte, v nach oben
        const inPoly = (l, u, v) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = l[i], b = l[j]; if ((a[1] > v) !== (b[1] > v) && u < (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
        const frei = (u, v, r) => u * u + v * v < (Rd - 0.62 - r) * (Rd - 0.62 - r) && !(sz && sz.drin(u, v + sz.H / 2, -(rr + r + 0.06))) && orte.every(o => Math.hypot(o[0] - u, o[1] - v) > o[2] + r + 0.05);
        for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) { const u = (i + (j & 1) * 0.5) * (2 * rp + 0.06), v = j * (2 * rp + 0.06) * 0.87; if (frei(u, v, rp)) orte.push([u, v, rp]); }
        for (let v = -Rd; v < Rd; v += 0.12) for (let u = -Rd; u < Rd; u += 0.12) if (frei(u, v, rk)) orte.push([u, v, rk]);   // kleinere Steine in die Lücken
        orte.forEach(o => so.push(new T.Matrix4().makeScale(o[2], o[2], o[2]).setPosition(o[0], 0.04, -o[1])));
        // Platte: Kreis mit Buchstabe als Loch; Innenräume der Buchstaben (z. B. im A) als eigene Inseln; unter jedem Stein ein Loch wie beim echten Stück
        const loch = (s, o) => s.holes.push(new T.Path().absarc(o[0], o[1], o[2] * 0.55, 0, 2 * Math.PI, true));
        const kreis = new T.Shape().absarc(0, 0, Rd - 0.05, 0, 2 * Math.PI, false), inseln = [];
        kont.forEach(k => { kreis.holes.push(new T.Path(k[0].map(p => new T.Vector2(p[0], p[1])))); k.slice(1).forEach(l => inseln.push([new T.Shape(l.map(p => new T.Vector2(p[0], p[1]))), l])); });
        orte.forEach(o => { const ins = inseln.find(x => inPoly(x[1], o[0], o[1])); loch(ins ? ins[0] : kreis, o); });
        const pg = new T.ExtrudeGeometry([kreis].concat(inseln.map(x => x[0])), { depth: dk, bevelEnabled: false, curveSegments: 48 }); pg.rotateX(-Math.PI / 2); pg.translate(0, -dk, 0); g.add(netz(pg, met));
        const rand = new T.TorusGeometry(Rd - 0.3, 0.33, 12, 96); rand.rotateX(Math.PI / 2); rand.translate(0, 0.05, 0);
        const rahmen = kont.flatMap(k => k.map(l => rohrGeo(l.map(p => [p[0], 0.0, -p[1]]), l.map(() => rr), 8, true)));   // polierter Rahmen um den Durchbruch
        g.add(netz(verbinde([rand].concat(rahmen)), met), steinNetz(so, mats));
        ztop = -Rd; zbot = Rd; W = 2 * Rd; boden = -dk; ysteg = -dk / 2;
      } else if (S.stil === "dreistein") {   // drei Steine untereinander, von klein nach gross
        const rr = [0.6 * r, 0.8 * r, r], verb = []; let zz = 0;
        rr.forEach((q, i) => { if (i) { verb.push(zylGeo([0, -0.3 * q, zz + rr[i - 1] * 0.8], [0, -0.3 * q, zz + rr[i - 1] * 1.12 + q * 0.3 + 0.3], 0.3, 8)); zz += rr[i - 1] * 1.12 + q * 1.12 + 0.3; } const k = kopf(S.form, q, "krappen4", mats, met); k.position.z = zz; g.add(k); });   // 0,3 mm Luft zwischen den Köpfen: Krappen greifen nicht ineinander
        g.add(netz(verbinde(verb), met));
        ztop = -rr[0] * 1.05; zbot = zz + r * 1.05; W = 2 * r * 1.05; boden = -0.97 * rr[0]; ysteg = -0.3 * rr[0];
      } else {
        if (S.stil === "blume") g.add(sonnenblume(r, mats, met));
        const fk = S.bau === "fest" ? "zarge" : S.bau === "sechs" || S.bau === "bluete" || S.stil === "blume" ? "krappen6" : S.fassung;
        if (S.bau === "bluete") {   // Nr. 36 nach Lieferantenbild: sechs Steine (3,75 zu 8 mm) dicht um den Mittelstein, dahinter ein Stern mit gekerbten Spitzen wie eine Schneeflocke
          const rs = 0.5 * r, ab = 1.46 * r, st = [];
          for (let q = 0; q < 6; q++) { const k = kopf("rund", rs, "krappen4", mats, met), w = q * Math.PI / 3 + Math.PI / 2; k.position.set(ab * Math.cos(w), -0.12 * r, ab * Math.sin(w)); g.add(k);
            const v = w + Math.PI / 6; st.push([1.1 * r, w], [1.4 * r, v - 0.16], [1.95 * r, v - 0.13], [1.8 * r, v], [1.95 * r, v + 0.13], [1.4 * r, v + 0.16]); }
          const sg = new T.ExtrudeGeometry(new T.Shape(st.map(p => new T.Vector2(p[0] * Math.cos(p[1]), p[0] * Math.sin(p[1])))), { depth: 0.3 * r, bevelEnabled: true, bevelSize: 0.06 * r, bevelThickness: 0.06 * r, bevelSegments: 2 });
          sg.rotateX(Math.PI / 2); sg.translate(0, -0.2 * r, 0); g.add(netz(sg, met));
        }
        if (S.bau === "fest") {   // Nr. 14/17 nach Lieferantenbild: breiter, rund polierter Rand (Stein sichtbar ca. 3/4 des Aussendurchmessers)
          const st = netz(steinGeo(S.form), mats), zg = netz(profilGeo(S.form === "rund" ? Array.from({ length: 128 }, (_, i) => [Math.cos(i * Math.PI / 64), Math.sin(i * Math.PI / 64)]) : umriss(S.form, false), [[0.97, 0.05], [1.02, 0.15], [1.1, 0.2], [1.2, 0.19], [1.26, 0.13], [1.28, 0.02], [1.28, -0.4], [1.16, -0.7], [0.8, -0.88], [0.42, -0.96], [0.2, -0.96]]), met);
          st.scale.setScalar(r); zg.scale.setScalar(r); g.add(st, zg);
        } else g.add(kopf(S.form, r, fk, mats, met));
        const f = S.stil === "blume" ? 1.72 : S.bau === "bluete" ? 2.05 : S.bau === "fest" ? 1.28 : { halo: 1.46, zarge: 1.19 }[fk] || 1.05, o = umriss(S.form, false), mitte = o.filter(p => Math.abs(p[0]) < 0.12).map(p => -p[1]);
        ztop = -(mitte.length ? Math.max(...mitte) : Math.max(...o.map(p => -p[1]))) * r * f; zbot = Math.max(...o.map(p => p[1])) * r * f; W = 2 * Math.max(...o.map(p => Math.abs(p[0]))) * r * f; boden = -0.97 * r; ysteg = -0.3 * r;
      }
      const ao = 1.7, yc = boden + 1.28, zc = ztop - ao - 0.3, yk = boden + 0.5;
      const oese = new T.TorusGeometry(ao, 0.38, 10, 28); oese.rotateY(Math.PI / 2); oese.scale(1, 0.53, 1); oese.translate(0, yc, zc);
      const spitz = []; for (let i = 0; i < 40; i++) { const t = 2 * Math.PI * i / 40, w = 0.22 + 0.78 * Math.pow((1 - Math.cos(t)) / 2, 0.8); spitz.push([0, yc + 0.62 * ao * Math.sin(t) * w, zc - 0.2 + 1.3 * ao * Math.cos(t)]); }
      const oeseS = S.bau === "sechs" ? rohrGeo(spitz, spitz.map((p, i) => 0.3 + 0.16 * (1 - Math.cos(2 * Math.PI * i / 40)) / 2), 8, true) : oese;
      const kette = new T.CatmullRomCurve3([[-80, yk, zc - 55], [-32, yk, zc - 17], [-9, yk + 0.1, zc - 2.2], [0, yc - 0.25, zc + 0.5], [9, yk + 0.1, zc - 2.2], [32, yk, zc - 17], [80, yk, zc - 55]].map(p => new T.Vector3(...p)));
      const Rh = 4.4, reif = new T.TorusGeometry(Rh, 0.42, 10, 48); reif.rotateX(Math.PI / 2); reif.translate(0, yc, zc - Rh + 0.5);   // Kreuz-Ohrhänger: kleiner Reif statt Kette
      const fest = S.bau === "fest" || S.bau === "bogen", bg = S.bau === "bogen", xe = bg ? 14 : W / 2 - 0.15, ze = bg ? -(r + 1.6) : 0;
      if (bg) {   // Z-Bogen nach Lieferantenbild: oben links ein Steg bis über den Stein (Haken an der rechten Seite), unten rechts ein Steg ab dem Stein, beide mit Steinreihe und zu den Enden hin ansteigend (+z = unten)
        const so = [], ho = -(r + 0.55), un = r + 0.55;
        const steg = (x0, z0, x1, z1, hak) => {   // Bogen von (x0,z0) am Stein nach (x1,z1) am Kettenende; hak = Haken am Steinende
          const pts = [], rad = [], L = Math.abs(x1 - x0), zf = u => z0 + (z1 - z0) * Math.pow(u, 1.5);
          if (hak) { pts.push([x0 + hak[0], ysteg, hak[1]]); rad.push(0.5); }
          for (let u = 0; u <= 1.001; u += 0.025) { pts.push([x0 + (x1 - x0) * u, ysteg, zf(u)]); rad.push(0.75 - 0.3 * u); }
          g.add(netz(rohrGeo(pts, rad, 8, false), met));
          for (let w = 0.9; w < L - 0.4; w += 1.12) { const u = w / L, x = x0 + (x1 - x0) * u, k = 0.56 - 0.18 * u; if (Math.hypot(x, zf(u)) > r + 0.45) so.push(new T.Matrix4().makeScale(k, k, k).setPosition(x, ysteg + 0.62 - 0.25 * u, zf(u))); }
        };
        steg(0.75 * r, ho, -xe, ze, [0.45 * r, -0.15 * r]);   // oben links, Haken greift rechts neben den Stein
        steg(-0.75 * r, un, xe, ze, [-0.45 * r, 0.15 * r]);   // unten rechts, Haken links unter dem Stein
        const bs = new T.InstancedMesh(steinGeo("rund"), mats, so.length); so.forEach((o, i) => bs.setMatrixAt(i, o)); bs.frustumCulled = false; g.add(bs); W = 2 * xe; zbot = un + 0.8;
      }
      if (fest && !bg) {   // Nr. 14/17 nach Lieferantenbild: Kette setzt oben seitlich an (etwa 10 und 2 Uhr, 40°) und steigt steil und fast gerade auf (ca. 62°); feine Ankerkette
        const wa = 40 * Math.PI / 180, wk = 62 * Math.PI / 180, ax = W / 2 * Math.cos(wa) - 0.05, az = -W / 2 * Math.sin(wa) + 0.05, dx = Math.cos(wk), dz = -Math.sin(wk);
        const seite = s => new T.CatmullRomCurve3([[s * (ax + 75 * dx), yk, az + 75 * dz], [s * (ax + 25 * dx), yk, az + 25 * dz], [s * (ax + 4 * dx + 0.6), ysteg, az + 4 * dz + 0.3], [s * ax, ysteg, az]].map(p => new T.Vector3(...p)));
        g.add(kettenNetz(seite(-1), met, 0.72), kettenNetz(seite(1), met, 0.72));
      } else if (fest) { const seite = s => new T.CatmullRomCurve3([[s * 70, yk, ze - 50], [s * 30, yk, ze - 17], [s * (xe + 7), ysteg, ze - 3.2], [s * xe, ysteg, ze]].map(p => new T.Vector3(...p))); g.add(kettenNetz(seite(-1), met), kettenNetz(seite(1), met)); }
      const sch = S.bau === "scheibe";
      if (sch) {   // Röhrchen-Öse mit Kugel wie beim Lieferantenbild; kleiner glatter Buchstabe an der Kette
        g.add(netz(verbinde([zylGeo([0, ysteg, ztop + 0.5], [0, ysteg, zc + 1.0], 0.62, 16), new T.SphereGeometry(0.78, 16, 12).translate(0, ysteg, zc + 0.6)]), met));
        const kb = schriftzug(S.text, 5.2, 6);
        if (kb) { const p = kette.getPointAt(0.455), kg = kb.netzGeo(0.55, 0.08, 0), ri = new T.TorusGeometry(0.55, 0.12, 8, 20); kg.translate(p.x, p.y + 0.3, p.z + 0.9 + kb.H); ri.rotateY(Math.PI / 2); ri.translate(p.x, p.y + 0.1, p.z + 0.5); g.add(netz(kg, met), netz(ri, met)); }
      }
      else if (!fest) g.add(netz(verbinde([oeseS, zylGeo([0, ysteg, ztop + 0.6], [0, yc - 0.3, zc + ao], 0.44, 10)].concat(ohr ? [reif] : [])), met));
      if (!fest && !ohr) g.add(kettenNetz(kette, met));
      const oben = fest ? ztop - 7 : ohr ? zc - 2 * Rh : zc - ao;
      g.rotation.x = Math.PI / 2; g.position.y = (zbot + oben) / 2; wurzel.add(g);
      radius = Math.max(W, zbot - oben) / 2 + 3;
    } else if (S.art === "creole" || S.art === "armreif") {
      // Reif mit einer Reihe eingelassener runder Steine (wie in rendern.py); Creolen als Paar
      const io = S.bau === "innenaussen", rf = io ? { dicke: 1.8, breite: 3.4, stein: 1.45 } : D.arten.find(a => a.id === S.art).reif, cr = S.art === "creole", Ri = io ? 21 : S.mm / 2, Ra = Ri + rf.dicke, rp = rf.stein, n = Math.floor(2 * Math.PI * Ra / (2 * rp * 1.08)), orte = [];
      for (let i = 0; i < n; i++) { const th = 2 * Math.PI * i / n; if (!io && S.fassung === "halb" && Math.cos(th) < -0.02) continue; orte.push(th); }
      (cr ? [-1, 1] : [0]).forEach(s => {
        const g = new T.Group(), st = new T.InstancedMesh(steinGeo("rund"), mats, orte.length), M = new T.Matrix4(), sk = new T.Vector3(rp, rp, rp), X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(0, 0, 1);
        g.add(netz(bandGeo(Ri, rf.dicke, rf.breite, 0.5), met));
        orte.forEach((th, i) => { const q = io && s * Math.sin(th) > 0 ? -1 : 1, rr = q > 0 ? Ra + (io ? 0.45 : 0.02) : Ri - 0.45; X.set(q * Math.cos(th), -q * Math.sin(th), 0); Y.set(q * Math.sin(th), q * Math.cos(th), 0); M.makeBasis(X, Y, Z).scale(sk).setPosition(rr * q * Y.x, rr * q * Y.y, 0); st.setMatrixAt(i, M); });
        st.frustumCulled = false; g.add(st); g.position.set(s * (Ra + 1.5), 0, s * 1.5); g.rotation.y = s * (io ? 1.1 : 0.45); wurzel.add(g);   // innenaussen (Nr. 50): vordere Hälfte Steine aussen, hintere innen – beide zeigen zur Kamera
      });
      radius = cr ? 2 * Ra + 3 : Ra + 2;
    } else if (S.art.indexOf("cuban") === 0) {
      // Cuban-Link: gleiche Masse wie in Blender (teile_bauen.py): Gliedbreite 2, Teilung 1.7, Steine auf der oben liegenden Hälfte jedes Bogens
      const n = SW.anzahl(), rs = S.mm / 2, teilung = 0.85 * S.mm, kette = S.art === "cubankette", orte = [];
      if (!kette) {
        const R = n * teilung / (2 * Math.PI);
        for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; orte.push({ p: [R * Math.cos(a), 0, R * Math.sin(a)], hoch: [Math.cos(a), 0, Math.sin(a)], tan: [-Math.sin(a), 0, Math.cos(a)] }); }
        radius = R + rs + 2; bahnR = R;
      } else {
        let bahn = []; for (let i = 0; i < 400; i++) { const t = i / 400 * 2 * Math.PI, b = 0.62 + 0.38 * (1 - Math.cos(t)) / 2; bahn.push([128 * b * Math.sin(t), -140 * Math.cos(t)]); }
        let u = 0; bahn.forEach((p, i) => { const q = bahn[(i + 1) % 400]; u += Math.hypot(q[0] - p[0], q[1] - p[1]); });
        const f = n * teilung / u; bahn = bahn.map(p => [p[0] * f, p[1] * f]);
        SW.verteile(bahn, n).forEach(p => orte.push({ p: [p[0], 0, p[1]], hoch: [0, 1, 0], tan: [Math.cos(p[2]), 0, Math.sin(p[2])] }));
        radius = 140 * f + rs + 2; bahnR = 105 * f;
      }
      bahnP = orte.map(o => o.p);
      // Glied: flaches Profil mit breiter Oberseite entlang der verdrehten Ovalbahn (wie ein geschliffenes Panzerglied).
      // Darauf zwei Reihen Steine rundum, bündig eingelassen, mit Körnern (kleinen Metallkugeln) zwischen den Steinen wie bei einer Pavé-Fassung.
      const mi = SW.PR && SW.PR.glied3d === "miami", grob = n > 60, GW = mi ? 0.4 : 0.33, GH = mi ? 0.3 : 0.2, YC = 0.28, C = new T.Vector3(), tt = new T.Vector3(), nn = new T.Vector3(), uu = new T.Vector3(), zz = new T.Vector3();
      const rahmen = t => { C.set(1.25 * Math.cos(t), 0.3 * Math.sin(2 * t), Math.sin(t)); tt.set(-1.25 * Math.sin(t), 0.6 * Math.cos(2 * t), Math.cos(t)).normalize(); nn.set(-tt.z, 0, tt.x).normalize(); uu.crossVectors(nn, tt); };
      const NU = grob ? 40 : mi ? 120 : 80, NP = grob ? 10 : mi ? 24 : 18, pos = [], idx = [], hoch2 = x => Math.sign(x) * Math.sqrt(Math.abs(x));
      for (let i = 0; i < NU; i++) { rahmen(2 * Math.PI * i / NU); for (let j = 0; j < NP; j++) { const w = 2 * Math.PI * j / NP, x = GW * hoch2(Math.cos(w)), y = GH * hoch2(Math.sin(w)); const py = C.y + nn.y * x + uu.y * y; pos.push(C.x + nn.x * x + uu.x * y, mi ? Math.max(-YC, Math.min(YC, py)) : py, C.z + nn.z * x + uu.z * y); } }   // miami: wie beim Schleifen oben und unten auf YC gekappt
      for (let i = 0; i < NU; i++) for (let j = 0; j < NP; j++) { const i2 = (i + 1) % NU, j2 = (j + 1) % NP, p = i * NP + j, q = i2 * NP + j, r = i2 * NP + j2, s = i * NP + j2; idx.push(p, q, r, p, r, s); }
      const gg = new T.BufferGeometry(); gg.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); gg.setIndex(idx); gg.computeVertexNormals();
      const glied = new T.InstancedMesh(gg, mi ? satin : met, n); glied.frustumCulled = false; wurzel.add(glied);   // miami: grosse flache Stellen leicht seidig, sonst spiegeln sie dunkle Zonen der Umgebung als schwarze Flächen
      const voll = S.fassung === "voll", akzent = S.fassung === "akzent", lok = [], korn = [];
      const KS = grob ? 20 : 22, rSt = mi ? 0.09 : 0.19, rK = 0.034, sv = new T.Vector3();
      if (mi) {   // Nr. 21: Steine auf den zwei flachen Stellen jedes Glieds, dicht wie Pavé (drei Reihen, versetzt); Stein nur, wo die Fläche unter ihm flach ist
        const N = 1440, P = new T.Vector3(), H = new T.Vector3(0, 1, 0), Xh = new T.Vector3(), yAuf = x => GH * Math.sqrt(Math.sqrt(Math.max(0, 1 - Math.pow(x / GW, 4)))); let weg = 0, frei = 0, reihe = 0;
        for (let k = 0; k < N; k++) { rahmen(2 * Math.PI * k / N); const flach = C.y + GH * uu.y - YC; if (k) weg += P.distanceTo(sv.set(C.x, 0, C.z)); P.set(C.x, 0, C.z);
          if (flach < 0.04) { frei = weg + 0.07; reihe = 0; continue; } if (weg < frei) continue; frei = weg + 0.165;
          Xh.set(tt.x, 0, tt.z).normalize(); zz.crossVectors(Xh, H);
          (reihe++ % 2 ? [-0.095, 0.095] : [-0.19, 0, 0.19]).forEach(x => { if (C.y + yAuf(Math.abs(x) + rSt * 0.6) * uu.y < YC - 0.012) return; lok.push(new T.Matrix4().makeBasis(Xh, H, zz).scale(sv.setScalar(rSt)).setPosition(C.x + nn.x * x, YC - 0.004, C.z + nn.z * x)); }); }
      } else for (let k = 0; k < KS; k++) {
        rahmen(2 * Math.PI * k / KS); zz.crossVectors(tt, uu);
        [-0.155, 0.155].forEach(x => lok.push(new T.Matrix4().makeBasis(tt, uu, zz).scale(sv.setScalar(rSt)).setPosition(C.x + nn.x * x + uu.x * (GH - 0.004), C.y + nn.y * x + uu.y * (GH - 0.004), C.z + nn.z * x + uu.z * (GH - 0.004))));
        rahmen(2 * Math.PI * (k + 0.5) / KS);
        [[-0.3, 0.15], [0, GH + 0.02], [0.3, 0.15]].forEach(q => korn.push(new T.Matrix4().makeScale(rK, rK, rK).setPosition(C.x + nn.x * q[0] + uu.x * q[1], C.y + nn.y * q[0] + uu.y * q[1], C.z + nn.z * q[0] + uu.z * q[1])));
      }
      const koerner = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), met, n * korn.length + 40); let ak = 0;
      const VS = verschlussGeo(), schloss = VS.steine;
      const st = new T.InstancedMesh(steinGeo("rund"), mats, n * lok.length + schloss.length), vg = VS.geo;
      const M = new T.Matrix4(), M2 = new T.Matrix4(), X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(), sk = new T.Vector3(); let a = 0;
      orte.forEach((o, i) => {
        X.set(...o.tan); Y.set(...o.hoch); Z.crossVectors(X, Y);
        M.makeBasis(X, Y, Z).scale(sk.setScalar(rs)).setPosition(o.p[0], o.p[1], o.p[2]);
        if (vg && i === 0) {   // Kastenverschluss mit Steinen anstelle des ersten Glieds
          // Kasten so breit wie die Kette und höher als die Glieder, damit er als Verschluss erkennbar ist
          const VB = 1.45, VH = 2.5, gross = l => M2.makeScale(l.elements[0] * VB, l.elements[0] * VB, l.elements[0] * VB).setPosition(l.elements[12] * VB, l.elements[13] * VH, l.elements[14] * VB).premultiply(M);
          const vm = netz(vg, matt); vm.matrixAutoUpdate = false; vm.matrix.copy(M).scale(sk.set(VB, VH, VB)); wurzel.add(vm);
          schloss.forEach(l => st.setMatrixAt(a++, gross(l))); VS.koerner.forEach(l => koerner.setMatrixAt(ak++, gross(l)));
          M2.copy(M).scale(sk.setScalar(1e-5)); glied.setMatrixAt(i, M2); return;
        }
        glied.setMatrixAt(i, M);
        if (voll || (akzent && i % 2 === 0)) { lok.forEach(l => st.setMatrixAt(a++, M2.multiplyMatrices(M, l))); korn.forEach(l => koerner.setMatrixAt(ak++, M2.multiplyMatrices(M, l))); }
      });
      st.count = a; st.frustumCulled = false; wurzel.add(st);
      koerner.count = ak; koerner.frustumCulled = false; wurzel.add(koerner);
      if (S.stil === "perlen") {   // jedes zweite Glied trägt eine Perle
        const pm = new T.InstancedMesh(new T.SphereGeometry(1, 20, 14), perle, n); let b = 0;
        orte.forEach((o, i) => { if (i % 2 === 0 || (vg && i === 0)) return; M.makeScale(rs * 0.62, rs * 0.62, rs * 0.62).setPosition(o.p[0] + o.hoch[0] * rs * 0.3, o.p[1] + o.hoch[1] * rs * 0.3, o.p[2] + o.hoch[2] * rs * 0.3); pm.setMatrixAt(b++, M); });
        pm.count = b; pm.frustumCulled = false; wurzel.add(pm);
      }
    } else {
      const n = SW.anzahl(), rs = S.mm / 2, teilung = S.mm + 0.2, kette = S.art === "tenniskette", orte = [], riv = kette && S.fassung === "riviere", gw = [];
      for (let i = 0; i < n; i++) gw.push(riv ? 0.8 + 0.7 * Math.pow(Math.sin(Math.PI * i / n), 2) : 1);   // Rivière: vorn (Mitte der Bahn) am grössten
      const gs = gw.reduce((a, b) => a + b, 0);
      if (!kette) {
        const R = n * teilung / (2 * Math.PI);
        for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; orte.push({ p: [R * Math.cos(a), 0, R * Math.sin(a)], hoch: [Math.cos(a), 0, Math.sin(a)], tan: [-Math.sin(a), 0, Math.cos(a)] }); }
        radius = R + rs + 2; bahnR = R;
      } else {
        let bahn = []; for (let i = 0; i < 400; i++) { const t = i / 400 * 2 * Math.PI, b = 0.62 + 0.38 * (1 - Math.cos(t)) / 2; bahn.push([128 * b * Math.sin(t), -140 * Math.cos(t)]); }
        let u = 0; bahn.forEach((p, i) => { const q = bahn[(i + 1) % 400]; u += Math.hypot(q[0] - p[0], q[1] - p[1]); });
        const f = gs * teilung / u; bahn = bahn.map(p => [p[0] * f, p[1] * f]);
        const fein = SW.verteile(bahn, 2000); let weg = 0;
        for (let i = 0; i < n; i++) { const p = fein[Math.round(weg / gs * 2000) % 2000]; orte.push({ p: [p[0], 0, p[1]], hoch: [0, 1, 0], tan: [Math.cos(p[2]), 0, Math.sin(p[2])] }); weg += (gw[i] + gw[(i + 1) % n]) / 2; }
        radius = 140 * f + rs + 2; bahnR = 105 * f;
      }
      bahnP = orte.map(o => o.p);
      const gf = S.fassung === "zarge" ? "zarge" : "krappen4";
      let gg = FEIN && gf === "krappen4" ? kopfFein(S.form, 4, true, true) : teil("glied_" + S.form + "_" + gf + (n > 60 ? "_lo" : ""));
      if (!gg) { const teile = fassungGeo(S.form, gf, n > 60), steg = new T.BoxGeometry(0.5, 0.3, 0.7); steg.translate(1.08, -0.55, 0); teile.push(steg); gg = verbinde(teile); }
      const glied = new T.InstancedMesh(gg, met, n); glied.frustumCulled = false; wurzel.add(glied);
      const vg = verschlussGeo().geo;   // Kastenverschluss anstelle des ersten Steins, hier ohne Steinbesatz
      const mats2 = S.stein2 ? stein(SW.hex(S.stein2, S.farbe2), S.form, S.stein2) : null, geo = steinGeo(S.form);
      const nB = mats2 ? Math.floor(n / 2) : 0, nA = n - nB;
      const sA = new T.InstancedMesh(geo, mats, nA), sB = mats2 ? new T.InstancedMesh(geo, mats2, nB) : null;
      const M = new T.Matrix4(), X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(), sk = new T.Vector3(); let a = 0, b = 0;
      orte.forEach((o, i) => {
        X.set(...o.tan); Y.set(...o.hoch); Z.crossVectors(X, Y);
        M.makeBasis(X, Y, Z).scale(sk.setScalar(rs * gw[i])).setPosition(o.p[0], o.p[1], o.p[2]);
        if (vg && i === 0) { const vm = netz(vg, matt); vm.matrixAutoUpdate = false; vm.matrix.copy(M).scale(sk.set(1.5, 2, 1.2)); wurzel.add(vm); M.scale(sk.setScalar(1e-5)); glied.setMatrixAt(i, M); return; }
        glied.setMatrixAt(i, M);
        if (mats2 && i % 2) sB.setMatrixAt(b++, M); else sA.setMatrixAt(a++, M);
      });
      sA.count = a; if (sB) sB.count = b;
      [sA, sB].forEach(m => { if (m) { m.frustumCulled = false; wurzel.add(m); } });
    }
    const neu = S.art; if (neu !== ansicht) { ansicht = neu; const w = { ring: [0.55, 1.2], ohrstecker: [0.35, 1.3], tennisarmband: [0.6, 1.05], tenniskette: [0.3, 0.7], cubanarmband: [0.6, 1.05], cubankette: [0.3, 0.7], anhaenger: [0.2, 1.45], creole: [0.3, 1.25], armreif: [0.55, 1.2] }[neu] || [0.5, 1.1]; winkel.t = w[0]; winkel.p = w[1]; zoom = 1; }
    const kiste = new T.Box3().setFromObject(wurzel, true), hoch = (kiste.max.y - kiste.min.y) / 2;
    if (S.art === "ohrstecker" || S.stil === "ohrkreuz") { mittelY = kiste.min.y + hoch; radius = Math.max(radius, hoch * 1.12); }   // Hänger ganz im Bild
    stelleAuf(kiste.min.y, radius);
    schmutzig = true;
  }

  /* ---------- Kamera und Bedienung ---------- */
  const winkel = { t: SW.S.paar ? 0 : 0.55, p: 1.2 }; let zoom = 1, schmutzig = true, dreht = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function kamera() {
    const d = radius / Math.sin(cam.fov * Math.PI / 360) * 1.12 * zoom / Math.min(1, cam.aspect / (SW.S.paar ? 1 : 0.75));   // hochkant: weiter weg, damit alles ins Bild passt
    // Bei Armband und Kette wandert der Blickpunkt beim Heranzoomen von der Mitte auf die vorderen Steine.
    let zx = 0, zz = 0;
    if (bahnP.length) {
      const sx = Math.sin(winkel.t), sz = Math.cos(winkel.t), k = Math.max(0, Math.min(1, (1 - zoom) * 1.6)); let best = -1e9;
      bahnP.forEach(p => { const v = p[0] * sx + p[2] * sz; if (v > best) { best = v; zx = p[0] * k; zz = p[2] * k; } });
    }
    cam.position.set(zx + d * Math.sin(winkel.p) * Math.sin(winkel.t), mittelY + d * Math.cos(winkel.p), zz + d * Math.sin(winkel.p) * Math.cos(winkel.t));
    cam.near = d / 100; cam.far = d * 10 + radius * 4; cam.lookAt(zx, mittelY, zz); cam.updateProjectionMatrix();
  }
  /* ---------- Ring an der Hand (verlobungsringe/): Foto als Hintergrund, Ring massstäblich am Finger ----------
     hand: { bild, w, h (Bildpunkte), x, y (Fingermitte am Ring), breite (Fingerbreite dort), roll (Finger im Bild, + = nach rechts), neigung (Blick auf den Finger), dreh (Ring um den Finger) }
     x, y, breite als Anteil des Bildes. Der Ring sitzt immer auf dem Finger; darum folgt der Massstab aus Ringgrösse und Fingerbreite. */
  let hand = null; const studio = scene.background, frei = scene.environment, finger = new T.Group(); scene.add(finger);
  function handKamera() {
    const B = box.clientWidth, H = box.clientHeight, Ri = SW.S.ring / (2 * Math.PI), k = Math.max(B / hand.w, H / hand.h) / Math.min(1, zoom);   // Bild füllt die Fläche
    const px = k * hand.breite * hand.w / (2 * Ri), klemm = (v, min) => Math.min(0, Math.max(min, v));
    const ox = klemm(B / 2 - hand.x * hand.w * k, B - hand.w * k), oy = klemm(H / 2 - hand.y * hand.h * k, H - hand.h * k);
    const tex = hand.tex; tex.repeat.set(B / (hand.w * k), H / (hand.h * k)); tex.offset.set(-ox / (hand.w * k), 1 - (H - oy) / (hand.h * k));
    const d = H / px / (2 * Math.tan(cam.fov * Math.PI / 360)), n = hand.neigung, q = hand.dreh || 0;
    cam.position.set(Math.sin(q) * Math.cos(n), Math.cos(q) * Math.cos(n), Math.sin(n)).multiplyScalar(d);
    const sicht = cam.position.clone().normalize().negate();
    cam.up.set(0, 0, -1).applyAxisAngle(sicht, hand.roll);   // Fingerspitze = -z = oben im Bild
    cam.near = d / 20; cam.far = d * 5; cam.lookAt(0, 0, 0);
    cam.setViewOffset(B, H, B / 2 - (hand.x * hand.w * k + ox), H / 2 - (hand.y * hand.h * k + oy), B, H);
    finger.scale.set(Ri, Ri, 1);
  }
  function baueFinger() {
    const huelle = new T.Mesh(new T.CylinderGeometry(0.985, 0.985, 60, 64, 1, true).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ colorWrite: false })); huelle.renderOrder = -1;   // unsichtbar, verdeckt die Rückseite des Rings
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 128);
    [[0, 0], [0.28, 0.12], [0.42, 0.7], [0.58, 0.7], [0.76, 0.16], [1, 0]].forEach(s => g.addColorStop(s[0], "rgba(60,25,12," + s[1] + ")")); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const rand = x.createLinearGradient(0, 0, 128, 0); [[0.27, 0], [0.36, 1], [0.64, 1], [0.73, 0]].forEach(s => rand.addColorStop(s[0], "rgba(0,0,0," + s[1] + ")"));
    x.globalCompositeOperation = "destination-in"; x.fillStyle = rand; x.fillRect(0, 0, 128, 128);   // zum Fingerrand hin ausblenden
    const schatten = new T.Mesh(new T.CylinderGeometry(0.99, 0.99, 10, 64, 1, true).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false }));
    finger.add(huelle, schatten);
  }
  async function zeigHand(h) {   // h = null: zurück zur freien Ansicht
    if (h) {
      const tex = h.tex || await new T.TextureLoader().loadAsync(h.bild); tex.colorSpace = T.SRGBColorSpace; h.tex = tex;
      if (!finger.children.length) baueFinger();
      licht.tag = licht.tag || umgebung(renderer, 0x8f867c).weich;
      halt();
    }
    hand = h; zoom = h && h.zoom || 1; finger.visible = !!h; scene.background = h ? h.tex : studio; scene.environment = h ? licht.tag : frei;
    boden.netz.visible = !h; renderer.toneMapping = h ? T.ACESFilmicToneMapping : T.NeutralToneMapping; renderer.toneMappingExposure = h ? 1.05 : 1;
    if (!h) { cam.clearViewOffset(); cam.up.set(0, 1, 0); }
    box.classList.toggle("an-der-hand", !!h); schmutzig = true;
  }
  const zeiger = new Map(); let abstand = 0;
  const el = renderer.domElement; el.style.touchAction = "pan-y"; el.style.cursor = "grab";   // senkrecht wischen scrollt die Seite, waagrecht dreht das Stück
  el.addEventListener("pointerdown", e => { el.setPointerCapture(e.pointerId); zeiger.set(e.pointerId, [e.clientX, e.clientY]); halt(); el.style.cursor = "grabbing"; });
  el.addEventListener("pointermove", e => {
    const alt = zeiger.get(e.pointerId); if (!alt) return;
    if (zeiger.size === 1 && !hand) { winkel.t -= (e.clientX - alt[0]) * 0.008; winkel.p = Math.max(0.08, Math.min(Math.PI - 0.08, winkel.p - (e.clientY - alt[1]) * 0.008)); }
    zeiger.set(e.pointerId, [e.clientX, e.clientY]);
    if (zeiger.size === 2) { const z = [...zeiger.values()], d = Math.hypot(z[0][0] - z[1][0], z[0][1] - z[1][1]); if (abstand) zoom = Math.max(bahnR ? 0.06 : 0.3, Math.min(2.5, zoom * abstand / d)); abstand = d; }
    schmutzig = true;
  });
  const los = e => { zeiger.delete(e.pointerId); abstand = 0; el.style.cursor = "grab"; };
  el.addEventListener("pointerup", los); el.addEventListener("pointercancel", los);
  const zoomen = f => { zoom = Math.max(bahnR ? 0.06 : 0.3, Math.min(2.5, zoom * f)); schmutzig = true; };
  // Mausrad zoomt nur mit Strg (sonst bleibt man beim Scrollen der Seite in der 3D-Fläche hängen)
  el.addEventListener("wheel", e => { if (!e.ctrlKey) return; e.preventDefault(); zoomen(Math.exp(e.deltaY * 0.0012)); halt(); }, { passive: false });
  // Knöpfe: Bedienung ohne Ziehen, auch mit der Tastatur
  const leiste = document.createElement("div"); leiste.className = "drei-knoepfe"; box.style.position = "relative"; box.appendChild(leiste);
  const knopf = (zeichen, name, tun) => { const k = document.createElement("button"); k.type = "button"; k.textContent = zeichen; k.setAttribute("aria-label", name); k.title = name; k.addEventListener("click", tun); k.addEventListener("pointerdown", e => e.stopPropagation()); leiste.appendChild(k); return k; };
  knopf("←", "Nach links drehen", () => { halt(); winkel.t -= 0.4; schmutzig = true; });
  knopf("→", "Nach rechts drehen", () => { halt(); winkel.t += 0.4; schmutzig = true; });
  knopf("+", "Näher heran", () => { halt(); zoomen(0.8); });
  knopf("−", "Weiter weg", () => { halt(); zoomen(1.25); });
  const pause = knopf("", "", () => { dreht = !dreht; zeigPause(); });
  function zeigPause() { pause.textContent = dreht ? "❚❚" : "▶"; const n = dreht ? "Drehung anhalten" : "Automatisch drehen"; pause.setAttribute("aria-label", n); pause.title = n; }
  function halt() { dreht = false; zeigPause(); }
  zeigPause();

  function groesse() { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; schmutzig = true; }
  new ResizeObserver(groesse).observe(box); groesse();

  let zuletzt = 0, sichtbar = true; if (window.IntersectionObserver) new IntersectionObserver(e => { sichtbar = e[0].isIntersecting; }).observe(box);
  function bild(t) {
    requestAnimationFrame(bild); if (!sichtbar) return;
    if (dreht && !hand) { if (SW.S.bau === "kronenset" || SW.S.paar) winkel.t = -0.5 * Math.cos(t * 0.0005); else winkel.t += Math.min(50, t - zuletzt) * 0.00035; schmutzig = true; }   // Kronenset und Trauringe pendeln nur: Herz bleibt vorn, Ring 1 links
    zuletzt = t;
    if (!schmutzig || offen && t < frist) return; schmutzig = false; box.classList.remove("laedt");
    if (hand) handKamera(); else kamera(); renderer.render(scene, cam);
  }
  if (SW.PR && SW.PR.ki) {   // Umschalter: KI-Form (KI-Modell) oder Varianten-Modell mit Steinen
    const note = document.querySelector("#drei + .bildnote"), alt = note ? note.innerHTML : "";
    const kn = document.createElement("button"); kn.type = "button"; kn.className = "kiknopf"; box.style.position = "relative"; box.appendChild(kn);
    const zeig = () => {
      kn.textContent = KI.an ? "Varianten-Modell mit Steinen zeigen" : "KI-Form zeigen";
      if (note) note.innerHTML = KI.an ? "<strong>Form des Stücks in 3D.</strong> Mit KI aus einem Bild erzeugt: zeigt die Form; die Steine sind vereinfacht dargestellt. Ziehen oder die Knöpfe zum Drehen; zoomen mit + und −. Kein Foto." : alt;
    };
    kn.addEventListener("click", () => { KI.an = !KI.an; zeig(); baue(); }); kn.addEventListener("pointerdown", e => e.stopPropagation());
    zeig();
    warte(ladeGlb("modelle/p" + SW.PR.nr + ".glb").then(g => { einzelSteine(g); g.userData.fest = true; if (g.userData.steine) g.userData.steine.userData.fest = true; KI.geo = g; baue(); }).catch(e => { console.warn("KI-Modell nicht geladen:", e); KI.an = false; kn.remove(); if (note) note.innerHTML = alt; baue(); }));
  }
  // Einzelsteine (kiSteine «einzel»): um jeden erkannten Stein wird das KI-Netz ausgeschnitten; baue() setzt dort den echten Stein ein.
  // «mitte»: nur der grosse Mittelstein wird ersetzt, der Besatz rundum bleibt.
  function einzelSteine(g) {
    const m = g.userData.mitte; if (m && SW.PR.kiSteine === "mitte") {
      const P = g.attributes.position.array, r = m.mitte[3], ort = new T.Vector3(...m.mitte), achse = new T.Vector3(...m.achse), v = new T.Vector3();
      const ohne = ix => { const b = []; for (let i = 0; i < ix.length; i += 3) { v.set(0, 0, 0); for (let j = 0; j < 3; j++) { const k = ix[i + j] * 3; v.x += P[k] / 3; v.y += P[k + 1] / 3; v.z += P[k + 2] / 3; }
        v.sub(ort); const h = v.dot(achse), q = Math.sqrt(Math.max(0, v.lengthSq() - h * h)); if (q > r * 1.02 || h < -0.6 * r) b.push(ix[i], ix[i + 1], ix[i + 2]); } return b; };
      g.setIndex(ohne(g.index.array)); if (g.userData.steine) g.userData.steine.setIndex(ohne(g.userData.steine.index.array));
      // optional in p{nr}.json: «gross» (Stein × Faktor, füllt die Fassung), «heben» (Stein entlang der Achse, in Steinradien) – Ausschnitt bleibt bei r
      g.userData.einzel = [{ ort: ort.clone().addScaledVector(achse, (m.heben || 0) * r), achse, r: r * (m.gross || 1), fassung: m.fassung }]; return;
    }
    const z = g.userData.zentren, sg = g.userData.steine; if (!sg || SW.PR.kiSteine !== "einzel" || !z || !z.length) return;
    const P = g.attributes.position.array, alle = [...g.index.array, ...sg.index.array], bleibt = [], liste = [];
    z.slice(0, 2).forEach(q => {
      const r = q[3] * 0.92, ort = new T.Vector3(q[0], q[1], q[2]), achse = new T.Vector3();
      if (SW.PR.auswahl.art === "ring") achse.copy(ort).normalize();          // Ring: Stein zeigt von der Ringmitte nach aussen
      else { const N = sg.attributes.normal.array, ix = sg.index.array; for (let i = 0; i < ix.length; i++) { const k = ix[i] * 3; if (Math.hypot(P[k] - q[0], P[k + 1] - q[1], P[k + 2] - q[2]) < q[3]) achse.x += N[k], achse.y += N[k + 1], achse.z += N[k + 2]; } achse.normalize(); }
      ort.addScaledVector(achse, -0.2 * r); liste.push({ ort, achse, r });
    });
    const v = new T.Vector3();
    for (let i = 0; i < alle.length; i += 3) {
      v.set(0, 0, 0); for (let j = 0; j < 3; j++) { const k = alle[i + j] * 3; v.x += P[k] / 3; v.y += P[k + 1] / 3; v.z += P[k + 2] / 3; }
      if (!liste.some(e => { const dx = v.clone().sub(e.ort), h = dx.dot(e.achse); return dx.length() < 1.45 * e.r && h > -0.95 * e.r; })) bleibt.push(alle[i], alle[i + 1], alle[i + 2]);
    }
    g.setIndex(bleibt); delete g.userData.steine; g.userData.einzel = liste;
  }
  document.addEventListener("swice", baue);
  baue(); requestAnimationFrame(bild);
  window.SWICE_3D = { neu: baue, zustand: () => ({ radius, dreiecke: renderer.info.render.triangles, aufrufe: renderer.info.render.calls }), halt: halt, blick: (t, p, z) => { winkel.t = t; winkel.p = p; zoom = z || 1; halt(); schmutzig = true; }, hand: zeigHand,
    // Nur für Shopbilder (drei_produktbild.js): dunkler Schiefergrund wie die KI-Bilder; weiter = Abstand mal Faktor. Die Ansicht im Shop bleibt hell.
    grund: n => { if (!hand) scene.background = n === "schiefer" ? (schieferGrund || (schieferGrund = schiefer())) : studio; schmutzig = true; }, weiter: f => { halt(); zoom *= f; schmutzig = true; } };
  let schieferGrund = null;
}

// Studio-Umgebung: dunkler Raum mit Lichtflächen. "weich" für Metall; "wuerfel" zusätzlich mit vielen Lichtpunkten für das Funkeln der Steine.
// Kleinster GLB-Leser für die KI-Modelle (modelle/p{nr}.glb aus Marke/3D-Modelle/ki/verkleinern.py): ein Netz, nur Punkte und Indizes.
async function ladeGlb(url, roh) {   // roh: Vorlage, Lage und Masse bleiben; Datei .json daneben = Steinplätze
  const r = await fetch(url); if (!r.ok) throw new Error(url + " " + r.status);
  const b = await r.arrayBuffer(), dv = new DataView(b), jl = dv.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, jl))), bin = 20 + jl + 8;
  const acc = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count * { SCALAR: 1, VEC3: 3 }[a.type];
    const K = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array }[a.componentType]; return new K(b.slice(o, o + n * K.BYTES_PER_ELEMENT)); };
  const pr = j.meshes[0].primitives[0], g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(acc(pr.attributes.POSITION), 3)); g.setIndex(new T.BufferAttribute(acc(pr.indices), 1));
  g.computeVertexNormals();
  if (roh) { if (url.includes("herren")) {
      g.userData.daten = await (await fetch(url.replace(/\.glb$/, ".json"))).json();
      const P = g.attributes.position.array, N = g.attributes.normal.array;   // Innenseite: Normalen genau zur Ringmitte, sonst Streifen im Glanz
      for (let i = 0; i < P.length; i += 3) { const q = Math.hypot(P[i], P[i + 1]); if (q < 9.6 && Math.abs(N[i + 2]) < 0.6) { N[i] = -P[i] / q; N[i + 1] = -P[i + 1] / q; N[i + 2] = 0; } }
    } return g; }
  g.center(); g.computeBoundingSphere();
  try { const z = await fetch(url.replace(/\.glb$/, ".json")), zj = z.ok ? await z.json() : null; if (zj && zj.besatz) { g.userData.besatz = zj.besatz; g.userData.mitte = zj.mitte ? zj : null; return g; } } catch (e) { /* ohne Besatz: Steinflächen */ }
  // Steinflächen (p{nr}.st aus Marke/3D-Modelle/ki/steine.py: je Eckpunkt 1 = Stein): eigenes Netz für das Glitzer-Material
  try {
    const s = await fetch(url.replace(/\.glb$/, ".st")); if (s.ok) {
      const f = new Uint8Array(await s.arrayBuffer()), ix = g.index.array, m = [], st = [];
      if (f.length === g.attributes.position.count) {
        for (let i = 0; i < ix.length; i += 3) (f[ix[i]] + f[ix[i + 1]] + f[ix[i + 2]] >= 2 ? st : m).push(ix[i], ix[i + 1], ix[i + 2]);
        if (st.length) { g.setIndex(m); const sg = new T.BufferGeometry(); sg.setAttribute("position", g.attributes.position); const N = new Float32Array(g.attributes.normal.array), A = new Float32Array(N.length);
          for (let lauf = 0; lauf < 24; lauf++) {
            A.set(N); for (let i = 0; i < st.length; i += 3) for (let a = 0; a < 3; a++) { const p = st[i + a] * 3, q = st[i + (a + 1) % 3] * 3; for (let c = 0; c < 3; c++) { A[p + c] += N[q + c]; A[q + c] += N[p + c]; } }
            for (let i = 0; i < A.length; i += 3) { const l = Math.hypot(A[i], A[i + 1], A[i + 2]) || 1; N[i] = A[i] / l; N[i + 1] = A[i + 1] / l; N[i + 2] = A[i + 2] / l; }
          }
          sg.setAttribute("normal", new T.BufferAttribute(N, 3)); sg.setIndex(st); g.userData.steine = sg;
          try { const z = await fetch(url.replace(/\.glb$/, ".json")); if (z.ok) { const zj = await z.json(); g.userData.zentren = zj.steine; g.userData.mitte = zj.mitte ? zj : null; } } catch (e) { /* ohne Mittelpunkte: Besatz */ } }
      }
    }
  } catch (e) { /* ohne Steindatei bleibt das Modell reines Metall */ }
  return g;
}

export function umgebung(renderer, grund, steinGrund) {   // auch von info/vergleich.js genutzt
  const raum = funken => {
    const s = new T.Scene();
    s.add(new T.Mesh(new T.SphereGeometry(60, 32, 16), new T.MeshBasicMaterial({ color: funken ? steinGrund || 0x25262a : grund || 0x1b1c20, side: T.BackSide })));
    const licht = (x, y, z, w, h, staerke, farbe) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(farbe || 0xffffff).multiplyScalar(staerke), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    licht(0, 40, 5, 44, 44, 4.5); licht(-40, 12, 14, 8, 50, 8); licht(40, 8, -12, 10, 40, 6, 0xfff0dc); licht(0, 10, 42, 50, 5, 5); licht(0, 6, -42, 30, 8, 3, 0xf2f5ff); licht(0, -40, 0, 40, 40, 0.6);
    if (funken) for (let i = 0; i < 90; i++) {
      const a = i * 2.399963, y = 1 - 2 * (i + 0.5) / 90, rr = Math.sqrt(1 - y * y), g = 1.5 + (i % 4);
      licht(Math.cos(a) * rr * 45, y * 45, Math.sin(a) * rr * 45, g, g, 30, [0xffffff, 0xfff4e2, 0xf0f4ff][i % 3]);
    }
    return s;
  };
  const p = new T.PMREMGenerator(renderer), weich = p.fromScene(raum(false), 0.03).texture; p.dispose();
  const ziel = new T.WebGLCubeRenderTarget(512, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter });
  new T.CubeCamera(0.1, 200, ziel).update(renderer, raum(true));
  return { weich, wuerfel: ziel.texture };
}
// Helles Fotostudio für polierte Trauringe: ruhige mittlere Helligkeit, grosse Leuchten mit weichem Verlauf, dazwischen dunkle Zonen für die Zeichnung in der Politur.
function studiolicht(renderer, zelt) {   // zelt: helles Lichtzelt (glanz3d), Grund fast weiss
  const s = new T.Scene(), kugel = new T.SphereGeometry(60, 64, 48), f = [];
  for (let i = 0; i < kugel.attributes.position.count; i++) { const h = kugel.attributes.position.getY(i) / 60, az = Math.atan2(kugel.attributes.position.getX(i), kugel.attributes.position.getZ(i)), w = h < 0 ? 0.22 + 0.5 * Math.pow(1 + h, 2.2) + 0.16 * Math.sin(3 * az + 5 * h) * (1 + h) : 0.38 + 0.2 * Math.pow(1 - h, 6); if (zelt) { const z = 0.55 + 0.75 * w; f.push(z * 0.97, z * 0.98, z); } else f.push(w, w * 0.97, w * 0.91); }   // Zelt kühl-neutral wie Silber auf Lieferantenfotos   // Boden hell, darüber dunkler
  kugel.setAttribute("color", new T.Float32BufferAttribute(f, 3)); s.add(new T.Mesh(kugel, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  const tafel = (az, h, b, hoch, w, hart) => {   // Leuchte, zum Rand hin schwächer
    const g = new T.PlaneGeometry(b, hoch, 24, 24), q = []; for (let i = 0; i < g.attributes.uv.count; i++) { const u = Math.abs(g.attributes.uv.getX(i) * 2 - 1), v = Math.abs(g.attributes.uv.getY(i) * 2 - 1), k = Math.pow((1 - Math.pow(u, hart)) * (1 - Math.pow(v, hart)), 0.8); q.push(w, w, w, k); }
    g.setAttribute("color", new T.Float32BufferAttribute(q, 4)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide })), a = az * Math.PI / 180;
    m.position.set(45 * Math.sin(a), h, 45 * Math.cos(a)); m.lookAt(0, 0, 0); s.add(m);
  };
  tafel(0, 55, 70, 46, 2.6, 3); tafel(-70, 16, 36, 60, 3.2, 3); tafel(62, 12, 22, 60, 2.6, 4); tafel(8, 20, 14, 46, 2.2, 3); tafel(180, 18, 60, 36, 2.6, 4);
  [-34, 34, 112, -128].forEach(a => tafel(a, 2, 13, 80, 0.2, 4));   // Abschatter dunkelgrau statt schwarz: ebene polierte Flächen (Nr. 21, 36, 7) spiegeln sonst schwarz
  const p = new T.PMREMGenerator(renderer), tex = p.fromScene(s, 0.008, 0.1, 100, { size: 512 }).texture; p.dispose(); return tex;
}
function schiefer() {   // dunkler Schiefer wie der Grund der KI-Bilder: oben kühles Dunkelgrau, Licht hinter dem Stück, unten fast schwarz, feine Körnung
  const c = document.createElement("canvas"); c.width = 768; c.height = 1024; const x = c.getContext("2d");
  let g = x.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, "#2c3137"); g.addColorStop(0.45, "#1d2126"); g.addColorStop(1, "#0b0d10"); x.fillStyle = g; x.fillRect(0, 0, 768, 1024);
  g = x.createRadialGradient(384, 430, 40, 384, 470, 620); g.addColorStop(0, "rgba(120,132,146,.30)"); g.addColorStop(0.55, "rgba(70,80,92,.10)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 768, 1024);
  let z = 7; const zuf = () => (z = (z * 16807) % 2147483647) / 2147483647;   // fester Zufall: jedes Bild gleich
  for (let i = 0; i < 26; i++) { const y = 380 + zuf() * 660, d = 2 + zuf() * 7; x.fillStyle = "rgba(150,165,180," + (0.012 + zuf() * 0.02) + ")"; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(256, y - 30 + zuf() * 60, 512, y - 30 + zuf() * 60, 768, y - 40 + zuf() * 80); x.lineTo(768, y - 40 + d); x.bezierCurveTo(512, y + d, 256, y + d, 0, y + d); x.fill(); }   // Schichten im Stein
  const bild = x.getImageData(0, 0, 768, 1024), w = bild.data; for (let i = 0; i < w.length; i += 4) { const k = (zuf() - 0.5) * 7; w[i] += k; w[i + 1] += k; w[i + 2] += k; } x.putImageData(bild, 0, 0);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; return tex;
}
function hohlkehle() {   // nahtloser, warm-heller Hintergrund
  const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d");
  let g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, "#dcd6cd"); g.addColorStop(0.5, "#efebe4"); g.addColorStop(1, "#e3ddd3"); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  g = x.createRadialGradient(256, 270, 60, 256, 256, 400); g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(0.6, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(120,104,84,.22)"); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; return tex;
}
