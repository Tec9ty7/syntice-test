/* Brillaure – Seite «Steine vergleichen»: bis zu drei Steine nebeneinander in 3D, darunter die Werte.
   Ein Canvas für alle Fenster (ein WebGL-Kontext), je Fenster ein Ausschnitt. Computergrafik, kein Foto.
   Steinmaterial: gleicher Strahlengang wie in konfigurator/drei.js (dort in start() eingeschlossen, darum hier wiederholt), dazu «matt» für die Abnutzung. */
import * as T from "../konfigurator/fremd/three-r187/three.module.js";
import { umgebung } from "../konfigurator/drei.js";

// ior: [Lichtbrechung, Farbzerlegung im Massstab von drei.js (Dispersion × 0,3)]; matt: Trübung «nach Jahren im Alltag» (0 = bleibt klar)
const STEINE = {
  moissanit: { name: "Moissanit", art: "Edelstein, im Labor gezüchtet", material: "Siliziumkarbid", haerte: "9¼", brechung: "ca. 2,65", feuer: "ca. 0,104 (sehr viel)", alltag: "bleibt klar", preis: "mittel", bei: "Ja", link: "moissanit.html", ior: [2.65, 0.03], hex: 0xffffff, matt: 0 },
  diamant: { name: "Laborgezüchteter Diamant", art: "Diamant, im Labor gezüchtet", material: "Kohlenstoff", haerte: "10", brechung: "ca. 2,42", feuer: "ca. 0,044 (ruhig, weiss)", alltag: "bleibt klar", preis: "höher", bei: "Ja", link: "labordiamant.html", ior: [2.42, 0.014], hex: 0xffffff, matt: 0 },
  moissanitblau: { name: "Moissanit blau", art: "Edelstein, im Labor gezüchtet", material: "Siliziumkarbid", haerte: "9¼", brechung: "ca. 2,65", feuer: "ca. 0,104 (sehr viel)", alltag: "Stein bleibt klar; eine Beschichtung kann sich abnutzen", preis: "mittel", bei: "Ja", link: "moissanit.html#farbig", ior: [2.65, 0.03], hex: 0x4f86e8, matt: 0 },
  zirkonia: { name: "Zirkonia", art: "Diamant-Imitat, kein Edelstein", material: "Zirkoniumdioxid", haerte: "8–8½", brechung: "ca. 2,16", feuer: "ca. 0,060", alltag: "feine Kratzer, wird matt", preis: "sehr tief", bei: "Nein", link: "steine.html#zirkonia", ior: [2.16, 0.018], hex: 0xffffff, matt: 1 },
  rubin: { name: "Synthetischer Rubin", art: "Edelstein, im Labor gezüchtet", material: "Korund", haerte: "9", brechung: "ca. 1,77", feuer: "ca. 0,018 (die Farbe zählt)", alltag: "bleibt klar", preis: "tief", bei: "Ja", link: "farbsteine.html", ior: [1.77, 0.008], hex: 0xc8102e, matt: 0 },
  saphir: { name: "Synthetischer Saphir", art: "Edelstein, im Labor gezüchtet", material: "Korund", haerte: "9", brechung: "ca. 1,77", feuer: "ca. 0,018 (die Farbe zählt)", alltag: "bleibt klar", preis: "tief", bei: "Ja", link: "farbsteine.html", ior: [1.77, 0.008], hex: 0x1f4fc4, matt: 0 },
  smaragd: { name: "Synthetischer Smaragd", art: "Edelstein, im Labor gezüchtet", material: "Beryll", haerte: "7½–8", brechung: "ca. 1,58", feuer: "ca. 0,014 (die Farbe zählt)", alltag: "kann feine Kratzer bekommen", preis: "mittel", bei: "Ja", link: "farbsteine.html", ior: [1.58, 0.007], hex: 0x0f9d58, matt: 0.3 }
};
const ZEILEN = [["art", "Was es ist"], ["material", "Material"], ["haerte", "Härte (Mohs)"], ["brechung", "Lichtbrechung"], ["feuer", "Farbzerlegung (Feuer)"], ["alltag", "Nach Jahren im Alltag"], ["preis", "Preisstufe"], ["bei", "Bei Brillaure"]];
const START = ["moissanit", "diamant", "zirkonia"];

const box = document.getElementById("vgl"), tab = document.getElementById("vgl-werte");
const wahl = [...box.querySelectorAll("select")], fenster = [...box.querySelectorAll(".vgl-fenster")];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Werte-Tabelle (läuft auch ohne 3D) ---------- */
wahl.forEach((s, i) => { s.innerHTML = Object.keys(STEINE).map(k => "<option value='" + k + "'>" + esc(STEINE[k].name) + "</option>").join(""); s.value = START[i]; s.addEventListener("change", zeige); });
function zeige() {
  const ids = wahl.map(s => s.value);
  tab.innerHTML = "<caption class='sr'>Werte der gewählten Steine im Vergleich</caption><thead><tr><th scope='col'><span class='sr'>Eigenschaft</span></th>" + ids.map((id, i) => "<th scope='col' class='s" + (i + 1) + "'>" + esc(STEINE[id].name) + "</th>").join("") + "</tr></thead><tbody>" +
    ZEILEN.map(z => "<tr><th scope='row'>" + z[1] + "</th>" + ids.map((id, i) => "<td class='s" + (i + 1) + (z[0] === "bei" ? " bei-" + STEINE[id].bei.toLowerCase() : "") + "'>" + esc(STEINE[id][z[0]]) + "</td>").join("") + "</tr>").join("") +
    "<tr><th scope='row'>Mehr dazu</th>" + ids.map((id, i) => "<td class='s" + (i + 1) + "'><a href='" + STEINE[id].link + "'>" + (id === "zirkonia" ? "Zum Vergleich" : "Zur Seite") + "<span class='sr'>: " + esc(STEINE[id].name) + "</span></a></td>").join("") + "</tr></tbody>";
  fenster.forEach((f, i) => f.setAttribute("aria-label", "3D-Ansicht: " + STEINE[ids[i]].name + " im Brillantschliff, " + (alt() ? "nach Jahren im Alltag" : "neu") + " (Computergrafik)"));
  if (setze) setze();
}
function alt() { const r = document.querySelector("input[name=zustand]:checked"); return !!r && r.value === "alt"; }
document.querySelectorAll("input[name=zustand]").forEach(r => r.addEventListener("change", zeige));
let setze = null;
zeige();

/* ---------- 3D ---------- */
try { drei(); } catch (e) { console.warn("3D nicht verfügbar:", e); box.classList.add("ohne3d"); }

// Runder Brillant, Rundiste bei y = 0, Radius 1, Tafel oben (Proportionen wie in drei.js); gibt Netz und Facettenebenen zurück
function brillant() {
  const n = 16, o = [], v = [];
  for (let i = 0; i < n; i++) o.push([Math.cos(i * 2 * Math.PI / n), Math.sin(i * 2 * Math.PI / n)]);
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], punkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const P = (i, s, y) => { const p = o[((i % n) + n) % n]; return [p[0] * s, y, p[1] * s]; };
  const tri = (a, b, c) => { const nn = kreuz(sub(b, a), sub(c, a)), z = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 + 0.2, (a[2] + b[2] + c[2]) / 3]; if (punkt(nn, z) < 0) v.push(...a, ...c, ...b); else v.push(...a, ...b, ...c); };
  const viereck = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
  const hc = 0.3, oben = [0, hc, 0], spitze = [0, -0.864, 0];
  for (let k = 0; k < n; k += 2) {
    const G0 = P(k, 1, 0), Gm = P(k + 1, 1, 0), G1 = P(k + 2, 1, 0), T0 = P(k, 0.57, hc), T1 = P(k + 2, 0.57, hc);
    const C = P(k + 1, 0.76, 0.205), Cv = P(k - 1, 0.76, 0.205), L = P(k + 1, 0.23, -0.68), Lv = P(k - 1, 0.23, -0.68);
    tri(T0, T1, oben); tri(T0, C, T1); viereck(T0, Cv, G0, C); tri(C, G0, Gm); tri(C, Gm, G1);
    viereck(spitze, Lv, G0, L); tri(G0, Gm, L); tri(Gm, G1, L);
  }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
  const eb = [], gesehen = {};
  for (let i = 0; i < v.length; i += 9) {
    const a = [v[i], v[i + 1], v[i + 2]], nn = kreuz(sub([v[i + 3], v[i + 4], v[i + 5]], a), sub([v[i + 6], v[i + 7], v[i + 8]], a)), l = Math.hypot(nn[0], nn[1], nn[2]) || 1;
    const e = [nn[0] / l, nn[1] / l, nn[2] / l]; e.push(punkt(e, a));
    const k = e.map(x => x.toFixed(3)).join(","); if (!gesehen[k]) { gesehen[k] = 1; eb.push(new T.Vector4(e[0], e[1], e[2], e[3])); }
  }
  console.assert(eb.length > 30 && eb.length <= 128, "Brillant: unerwartete Zahl Facettenebenen", eb.length);
  return { g, eb };
}

function drei() {
  const canvas = document.getElementById("vgl-bild");
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2));
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.setScissorTest(true);
  const licht = umgebung(renderer), scene = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.1, 100);
  cam.position.set(0, 3.1, 5.2); cam.lookAt(0, -0.1, 0);
  const { g, eb } = brillant(), feld = []; for (let i = 0; i < 128; i++) feld.push(i < eb.length ? eb[i] : new T.Vector4(0, 1, 0, 9));

  function material(st) {
    const c = new T.Color(st.hex), hsl = {}; c.getHSL(hsl);
    const bunt = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b), farbig = bunt > 0.18, kraft = Math.min(1, bunt / 0.55);
    const ton = farbig ? new T.Color().setHSL(hsl.h, Math.min(1, hsl.s * 1.1), Math.max(0.5, Math.min(0.78, hsl.l + 0.08))) : new T.Color(1, 1, 1);
    return new T.ShaderMaterial({
      uniforms: { E: { value: feld }, np: { value: eb.length }, env: { value: licht.wuerfel }, ton: { value: ton }, schluck: { value: farbig ? 2.3 * kraft : 0 }, faerb: { value: farbig ? 0.45 * kraft : 0 }, ior: { value: st.ior[0] }, streu: { value: st.ior[1] }, matt: { value: 0 } },
      vertexShader: `varying vec3 vPos; varying vec3 vCam; varying mat3 vM;
        void main(){ vPos = position; vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; vM = mat3(modelMatrix);
          gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,
      // matt: zerkratzte Oberfläche = unscharfes Licht (gröbere Stufe der Umgebung) und ein grauer Schleier
      fragmentShader: `uniform vec4 E[128]; uniform int np; uniform samplerCube env; uniform vec3 ton; uniform float schluck; uniform float faerb; uniform float ior; uniform float streu; uniform float matt;
        varying vec3 vPos; varying vec3 vCam; varying mat3 vM;
        vec3 probe(vec3 d){ return textureCube(env, normalize(vM * d), matt * 5.5).rgb; }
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
          vec3 aus = spiegel * fr + col * (1.0 - fr);
          aus = mix(aus, vec3(0.30) * mix(vec3(1.0), ton, faerb), matt * 0.45);
          gl_FragColor = vec4(aus, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
  }
  const mat = {}, netz = new T.Mesh(g, null), halter = new T.Group(); halter.add(netz); scene.add(halter);
  Object.keys(STEINE).forEach(k => { mat[k] = material(STEINE[k]); });
  setze = () => { Object.keys(STEINE).forEach(k => { mat[k].uniforms.matt.value = alt() ? STEINE[k].matt : 0; }); neu = true; };

  /* Drehen: von selbst langsam, mit Maus, Finger oder Pfeiltasten; alle Steine gemeinsam */
  let dreh = 0.4, kipp = 0.62, laeuft = !window.matchMedia("(prefers-reduced-motion: reduce)").matches, neu = true, zieh = null;
  setze();
  const knopf = document.getElementById("vgl-halt");
  const beschrifte = () => { knopf.textContent = laeuft ? "Drehung anhalten" : "Drehung starten"; };
  knopf.addEventListener("click", () => { laeuft = !laeuft; beschrifte(); }); beschrifte();
  fenster.forEach(f => {
    f.addEventListener("pointerdown", e => { zieh = [e.clientX, e.clientY]; f.setPointerCapture(e.pointerId); });
    f.addEventListener("pointermove", e => { if (!zieh) return; dreh += (e.clientX - zieh[0]) * 0.012; kipp = Math.max(-0.5, Math.min(1.1, kipp + (e.clientY - zieh[1]) * 0.008)); zieh = [e.clientX, e.clientY]; neu = true; });
    ["pointerup", "pointercancel"].forEach(t => f.addEventListener(t, () => { zieh = null; }));
    f.addEventListener("keydown", e => { const s = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key]; if (!s) return; e.preventDefault(); dreh += s[0]; kipp = Math.max(-0.5, Math.min(1.1, kipp + s[1])); neu = true; });
  });
  new ResizeObserver(() => { neu = true; }).observe(box);
  let sichtbar = true; if (window.IntersectionObserver) new IntersectionObserver(e => { sichtbar = e[0].isIntersecting; neu = true; }).observe(box);

  let zuletzt = 0;
  renderer.setAnimationLoop(t => {
    const dt = Math.min(0.1, (t - zuletzt) / 1000); zuletzt = t;
    if (laeuft && !zieh) { dreh += dt * 0.35; neu = true; }
    if (!neu || !sichtbar) return; neu = false;
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    if (canvas.width !== Math.round(r.width * renderer.getPixelRatio()) || canvas.height !== Math.round(r.height * renderer.getPixelRatio())) renderer.setSize(r.width, r.height, false);
    halter.rotation.set(kipp, 0, 0); netz.rotation.y = dreh;
    fenster.forEach((f, i) => {
      const q = f.getBoundingClientRect(); if (!q.width) return;   // drittes Fenster ist auf dem Handy ausgeblendet
      const x = q.left - r.left, y = r.bottom - q.bottom;
      renderer.setViewport(x, y, q.width, q.height); renderer.setScissor(x, y, q.width, q.height);
      renderer.setClearColor(0x15161b, 1); renderer.clear();
      cam.aspect = q.width / q.height; cam.updateProjectionMatrix();
      netz.material = mat[wahl[i].value]; renderer.render(scene, cam);
    });
  });
  box.classList.add("mit3d");
}
