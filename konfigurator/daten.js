/* Brillaure-Konfigurator – Sortiment. Nur hier pflegen, nicht im Code.
   Regeln: Moissanit nie als Diamant; Diamant immer "laborgezüchtet"; Farbsteine "synthetisch".
   Preise: siehe preise.js.
   Als .js statt .json, damit die Seite auch per Doppelklick (file://) läuft. */
window.SWICE_KONFIG = {
  stand: "2026-11-26",

  arten: [
    { id: "ohrstecker", name: "Ohrstecker", masse: "karat", fassungen: ["krappen4", "krappen6", "zarge", "halo", "cluster"], raster: ["cluster"], hinweis: "Paar. Das Karat gilt pro Stein." },
    { id: "ring", name: "Ring", masse: "karat", fassungen: ["krappen4", "krappen6", "zarge", "halo", "trilogie", "pave", "eternity", "pave3", "siegel", "breit"], hinweis: "" },
    { id: "tennisarmband", name: "Tennisarmband", masse: "mm", laengen: [15, 16, 17, 18, 19, 20, 21, 22, 23], fassungen: ["krappen4", "zarge"], hinweis: "" },
    { id: "tenniskette", name: "Tenniskette", masse: "mm", laengen: [40, 45, 50, 55, 60], fassungen: ["krappen4", "zarge", "riviere"], hinweis: "" },
    // Cuban-Link (Katalog 10.12.2026, Vorbild Hip-Hop-Juweliere): masse "glied" = Gliedbreite statt Steinbreite, ohne Formwahl (runde Steine)
    // Anhänger: Einzelstein (Krappen, Zarge, Halo) oder Kreuz/Buchstaben aus gefassten runden Steinen. "raster" = Fassungen ohne Form- und Grössenwahl.
    { id: "anhaenger", name: "Anhänger", masse: "karat", fassungen: ["krappen4", "zarge", "halo", "kreuz", "buchstabe"], raster: ["kreuz", "buchstabe"], hinweis: "Mit Öse. Die Kette ist im Bild nur angedeutet und wird separat gewählt." },
    // Reife (masse "reif"): eine Reihe eingelassener runder Steine; "breiten" = Innendurchmesser in mm; "reif" = Banddicke, Bandbreite, Steinradius in mm
    { id: "creole", name: "Creolen / Huggies", masse: "reif", ohneForm: true, breiten: [10, 12, 14, 18], fassungen: ["halb", "rundum"], reif: { dicke: 1.7, breite: 2.4, stein: 0.8 }, hinweis: "Paar. Kleine Creolen, die eng am Ohr liegen." },
    { id: "armreif", name: "Armreif", masse: "reif", ohneForm: true, breiten: [58, 62, 66], fassungen: ["halb", "rundum"], reif: { dicke: 2.4, breite: 3.6, stein: 1.2 }, hinweis: "Fester Reif. Der Innendurchmesser muss über die Hand passen." },
    { id: "cubankette", name: "Cuban-Kette", masse: "glied", ohneForm: true, breiten: [8, 10, 12, 16, 18, 20], laengen: [40, 45, 50, 55, 60, 65], fassungen: ["voll", "akzent", "schloss"], hinweis: "Panzerkette mit Kastenverschluss. Die Steine sind rund und in das Metall eingelassen." },
    { id: "cubanarmband", name: "Cuban-Armband", masse: "glied", ohneForm: true, breiten: [8, 10, 12, 16, 18, 20], laengen: [17, 18, 19, 20, 21, 22, 23], fassungen: ["voll", "akzent", "schloss"], hinweis: "Panzerarmband mit Kastenverschluss. Die Steine sind rund und in das Metall eingelassen." }
  ],

  fassungen: {
    krappen4: { name: "4 Krappen", text: "Klassisch, viel Licht am Stein." },
    krappen6: { name: "6 Krappen", text: "Mehr Halt, wirkt runder." },
    zarge: { name: "Zarge", text: "Metallrand rund um den Stein, sehr alltagstauglich." },
    halo: { name: "Halo", text: "Kranz kleiner farbloser Steine um den Hauptstein." },
    trilogie: { name: "Trilogie", text: "Hauptstein mit zwei kleineren Seitensteinen." },
    pave: { name: "Pavé-Schiene", text: "Kleine Steine entlang der Ringschiene." },
    eternity: { name: "Eternity", text: "Steine der gewählten Form rundum. Die Steingrösse gilt hier als Mass für die kleineren Steine (halber Durchmesser)." },
    pave3: { name: "Pavé-Band, 3 Reihen", text: "Breiter Bandring mit drei Reihen eingelassener runder Steine rundum." },
    siegel: { name: "Siegelring", text: "Breites Band, Stein in Zarge auf einer Platte in der Form des Steins." },
    breit: { name: "Breites Band", text: "Breites Band mit einem Stein in Zarge." },
    kreuz: { name: "Kreuz", text: "Kreuz aus 12 runden Steinen in Zargen, ca. 35 mm hoch." },
    buchstabe: { name: "Buchstabe / Name", text: "Buchstaben aus runden Steinen in Zargen, je ca. 31 mm hoch. Bis 8 Zeichen (A–Z, 0–9)." },
    cluster: { name: "Cluster (Blume)", text: "Sieben runde Steine in Zargen, einer in der Mitte, je ca. 2,6 mm." },
    riviere: { name: "Rivière (Verlauf)", text: "4 Krappen; die Steine werden nach vorn grösser (hinten 0,8-fach, vorn 1,5-fach der Steinbreite)." },
    halb: { name: "Halb ausgefasst", text: "Steine auf der sichtbaren Hälfte, hinten poliertes Metall." },
    rundum: { name: "Rundum ausgefasst", text: "Steine rund um den ganzen Reif." },
    voll: { name: "Voll ausgefasst", text: "Steine auf jedem Glied und auf dem Verschluss." },
    akzent: { name: "Jedes zweite Glied", text: "Steine auf jedem zweiten Glied, dazwischen poliertes Metall." },
    schloss: { name: "Nur Verschluss", text: "Glieder aus poliertem Metall, Steine nur auf dem Verschluss." }
  },

  metalle: [
    { id: "silber925", ton: "weiss", name: "925er Silber", hell: "#f4f6f8", farbe: "#cdd2d8", dunkel: "#8e959e" },
    { id: "vergoldet925", ton: "gelb", name: "925er Silber, vergoldet", hell: "#f6e3a6", farbe: "#d9b25a", dunkel: "#9a7630" },
    { id: "gelbgold18", ton: "gelb", name: "18K Gelbgold", hell: "#f8e6a8", farbe: "#dcb556", dunkel: "#9c772c" },
    { id: "weissgold18", ton: "weiss", name: "18K Weissgold", hell: "#f7f8fa", farbe: "#d6dae0", dunkel: "#969ca6" },
    { id: "rosegold18", ton: "rose", name: "18K Roségold", hell: "#f9d6c6", farbe: "#e0a58c", dunkel: "#a86f58" },
    { id: "gelbgold14", ton: "gelb", name: "14K Gelbgold", hell: "#f7e4a4", farbe: "#d8b052", dunkel: "#98742a" },
    { id: "weissgold14", ton: "weiss", name: "14K Weissgold", hell: "#f6f7f9", farbe: "#d4d8de", dunkel: "#949aa4" },
    { id: "rosegold14", ton: "rose", name: "14K Roségold", hell: "#f8d4c4", farbe: "#dea28a", dunkel: "#a66d56" },
    { id: "gelbgold9", ton: "gelb", name: "9K Gelbgold", hell: "#f5e0a0", farbe: "#d4aa50", dunkel: "#947028" },
    { id: "weissgold9", ton: "weiss", name: "9K Weissgold", hell: "#f5f6f8", farbe: "#d2d6dc", dunkel: "#9298a2" },
    { id: "rosegold9", ton: "rose", name: "9K Roségold", hell: "#f7d2c2", farbe: "#dc9f88", dunkel: "#a46b54", nurProdukt: true },
    { id: "gelbgold10", ton: "gelb", name: "10K Gelbgold", hell: "#f5e1a1", farbe: "#d5ab51", dunkel: "#957129", nurProdukt: true },
    { id: "weissgold10", ton: "weiss", name: "10K Weissgold", hell: "#f5f6f8", farbe: "#d3d7dd", dunkel: "#9399a3", nurProdukt: true },
    { id: "rosegold10", ton: "rose", name: "10K Roségold", hell: "#f7d3c3", farbe: "#dda089", dunkel: "#a56c55", nurProdukt: true },
    { id: "rosevergoldet925", ton: "rose", name: "925er Silber, rosévergoldet", hell: "#f8d4c4", farbe: "#dea28a", dunkel: "#a66d56", nurProdukt: true },
    { id: "weissvergoldet925", ton: "weiss", name: "925er Silber, weissvergoldet", hell: "#f6f7f9", farbe: "#d4d8de", dunkel: "#949aa4", nurProdukt: true },
    { id: "platiniert925", ton: "weiss", name: "925er Silber, platiniert", hell: "#eef1f4", farbe: "#c4cad2", dunkel: "#838a94", nurProdukt: true },
    { id: "platin", ton: "weiss", name: "Platin", hell: "#eef1f4", farbe: "#c4cad2", dunkel: "#838a94" }
  ],

  // "anzeige" = so heisst der Stein überall (Pflicht: korrekte Benennung)
  steine: [
    { id: "moissanit", anzeige: "Moissanit", text: "Eigener Edelstein (Siliziumkarbid), kein Diamant. Sehr hart, viel farbiges Feuer.",
      farben: [
        { id: "farblos", name: "farblos", hex: "#e8f0f8" }, { id: "blau", name: "blau", hex: "#4f86e8" },
        { id: "violett", name: "violett", hex: "#9a62e0" }, { id: "rosa", name: "rosa", hex: "#f08fb4" },
        { id: "gelb", name: "gelb", hex: "#f2cf4a" }, { id: "gruen", name: "grün", hex: "#4cc47c" },
        { id: "rot", name: "rot", hex: "#dc3340" },
        { id: "schwarz", name: "schwarz", hex: "#23242b" }
      ] },
    { id: "diamant", anzeige: "Diamant, laborgezüchtet", text: "Diamant (reiner Kohlenstoff), im Labor gewachsen.",
      farben: [
        { id: "farblos", name: "farblos", hex: "#eef4fa" }, { id: "pink", name: "pink", hex: "#f2a3c2" },
        { id: "gelb", name: "gelb", hex: "#f4d95a" }, { id: "blau", name: "blau", hex: "#6aa6ee" },
        { id: "gruen", name: "grün", hex: "#6fd09a" }, { id: "rot", name: "rot", hex: "#d83a4a" }
      ] },
    { id: "rubin", anzeige: "Rubin, synthetisch", text: "Im Labor gezüchteter Rubin.",
      farben: [{ id: "rot", name: "rot", hex: "#c8102e" }] },
    { id: "smaragd", anzeige: "Smaragd, synthetisch", text: "Im Labor gezüchteter Smaragd.",
      farben: [{ id: "gruen", name: "grün", hex: "#0f9d58" }] },
    // noch nicht im Sortiment bestätigt – Zeile löschen, falls nicht im Portfolio:
    { id: "saphir", anzeige: "Saphir, synthetisch", text: "Im Labor gezüchteter Saphir.",
      farben: [{ id: "blau", name: "blau", hex: "#1f4fc4" }] }
  ],

  formen: [
    { id: "rund", name: "Rund" }, { id: "oval", name: "Oval" }, { id: "prinzess", name: "Prinzess" },
    { id: "kissen", name: "Kissen" }, { id: "smaragd", name: "Smaragdschliff" }, { id: "achteck", name: "Achteck" }, { id: "radiant", name: "Radiant" },
    { id: "tropfen", name: "Tropfen" }, { id: "marquise", name: "Marquise" }, { id: "herz", name: "Herz" },
    { id: "trillion", name: "Trillion" }
  ],

  textMax: 8,
  // Punktschrift 5 x 7 für Buchstaben-Anhänger (auch von rendern.py gelesen; zwischen den Marken muss gültiges JSON stehen)
  schrift: /*SCHRIFT*/{"A":[".###.","#...#","#...#","#####","#...#","#...#","#...#"],"B":["####.","#...#","#...#","####.","#...#","#...#","####."],"C":[".###.","#...#","#....","#....","#....","#...#",".###."],"D":["####.","#...#","#...#","#...#","#...#","#...#","####."],"E":["#####","#....","#....","####.","#....","#....","#####"],"F":["#####","#....","#....","####.","#....","#....","#...."],"G":[".###.","#...#","#....","#.###","#...#","#...#",".###."],"H":["#...#","#...#","#...#","#####","#...#","#...#","#...#"],"I":[".###.","..#..","..#..","..#..","..#..","..#..",".###."],"J":["..###","...#.","...#.","...#.","...#.","#..#.",".##.."],"K":["#...#","#..#.","#.#..","##...","#.#..","#..#.","#...#"],"L":["#....","#....","#....","#....","#....","#....","#####"],"M":["#...#","##.##","#.#.#","#.#.#","#...#","#...#","#...#"],"N":["#...#","##..#","#.#.#","#..##","#...#","#...#","#...#"],"O":[".###.","#...#","#...#","#...#","#...#","#...#",".###."],"P":["####.","#...#","#...#","####.","#....","#....","#...."],"Q":[".###.","#...#","#...#","#...#","#.#.#","#..#.",".##.#"],"R":["####.","#...#","#...#","####.","#.#..","#..#.","#...#"],"S":[".####","#....","#....",".###.","....#","....#","####."],"T":["#####","..#..","..#..","..#..","..#..","..#..","..#.."],"U":["#...#","#...#","#...#","#...#","#...#","#...#",".###."],"V":["#...#","#...#","#...#","#...#","#...#",".#.#.","..#.."],"W":["#...#","#...#","#...#","#.#.#","#.#.#","##.##","#...#"],"X":["#...#","#...#",".#.#.","..#..",".#.#.","#...#","#...#"],"Y":["#...#","#...#",".#.#.","..#..","..#..","..#..","..#.."],"Z":["#####","....#","...#.","..#..",".#...","#....","#####"],"0":[".###.","#...#","#..##","#.#.#","##..#","#...#",".###."],"1":["..#..",".##..","..#..","..#..","..#..","..#..",".###."],"2":[".###.","#...#","....#","...#.","..#..",".#...","#####"],"3":["####.","....#","....#",".###.","....#","....#","####."],"4":["...#.","..##.",".#.#.","#..#.","#####","...#.","...#."],"5":["#####","#....","####.","....#","....#","#...#",".###."],"6":[".###.","#....","#....","####.","#...#","#...#",".###."],"7":["#####","....#","...#.","..#..","..#..","..#..","..#.."],"8":[".###.","#...#","#...#",".###.","#...#","#...#",".###."],"9":[".###.","#...#","#...#",".####","....#","....#",".###."]}/*ENDE*/,

  karat: [0.25, 0.5, 1, 1.5, 2, 3],
  // Masse wie gelistet: Tennis 2–6,5 mm; Cuban 8–20 mm
  steinbreiten: [2, 3, 4, 5, 6, 6.5],
  ringgroessen: [48, 50, 52, 54, 56, 58, 60, 62],
  gravurMax: 20,

  // Preise: nicht hier, sondern in preise.js.

  ablauf: "In den Warenkorb legen → Bestellung absenden → Auftragsbestätigung per E-Mail → Zahlung → Fertigung und Versand. Die Lieferzeit steht in der Auftragsbestätigung."
};
