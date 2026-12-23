/* Englische Vorschau (erzeugt von Recherche/produktseiten_en_bauen.js, nicht von Hand ändern).
   seite.js schreibt Titel und Kurztext deutsch; hier wieder englisch (Texte stehen in den meta-Tags der Seite). Alles, was die deutschen Skripte
   später in die Seite schreiben (Auswahl, Preise, Hinweise, Karten, Warenkorb-Zahl), übersetzt der Übersetzer unten: erst einmal alles, danach bei jeder Änderung. */

/* Übersetzer Deutsch -> Englisch für die englische Vorschau (Muster: fr_uebersetzung.js).
   Quelle für zwei Verwendungen: produktseiten_en_bauen.js (feste Teile beim Bauen) und Website/en/en.js (Texte aus den deutschen Skripten im Browser).
   Aufbau: 1. genaue Sätze (EXAKT), 2. Muster (MUSTER), 3. Ausdrücke und Wörter (PHRASEN). Produktnamen kommen aus dem Bau.
   Regeln: Moissanit nie «diamond» (ausser Grössenvergleich); Labordiamant = «lab-grown diamond»; Farbsteine «synthetic». */
var ENX = (function () {
  "use strict";
  var EXAKT = {
    "je Ohrhänger, als Diamantgrösse": "per earring, diamond-equivalent",
    "Dazu haben wir nichts. Stell eine Antwort auf «Egal».": "Nothing matches this combination yet. Set one of the questions back to “Any”.",
    "Kein Set in diesem Budget. Am nächsten liegen:": "No set within this budget. The closest ones:",
    "Dazu gibt es kein Set. Diese Sets gibt es:": "There is no set for this choice. These are the sets we have:",
    "Über deinem Budget": "Above your budget",
    "Unter deinem Budget": "Below your budget",
    "Andere Auswahl": "Outside your selection",
    "Trauringe ansehen": "View wedding bands",
    "Zweimal bestellen – je ein Anfangsbuchstabe.": "Order twice – one initial each.",
    "Bitte gib zuerst einen Namen ein.": "Please enter a name first.",
    "Bitte gib zuerst einen Buchstaben ein.": "Please enter a letter first.",
    "Brillaure – meine Auswahl": "Brillaure – my selection",
    "Richtpreis": "Guide price",
    "unverbindlich": "not binding",
    "Preis: auf Anfrage": "Price: on request",
    "Laborgezüchtete Diamanten.": "Lab-grown diamonds.",
    "Zum Inhalt": "Skip to content",
    "Testfassung – es kann noch nichts bestellt werden.": "Test version – nothing can be ordered yet.",
    "Verlobungsringe": "Engagement rings",
    "Trauringe": "Wedding bands",
    "Schmuck": "Jewellery",
    "Steinkunde": "Stone guide",
    "Warenkorb": "Basket",
    "Brillaure Startseite": "Brillaure home page",
    "Hauptmenü": "Main menu",
    "Suchen, Merkliste, Warenkorb": "Search, wishlist, basket",
    "Suchen": "Search",
    "Merkliste": "Wishlist",
    "Kollektion": "Collection",
    "Ringe": "Rings",
    "Ohrschmuck": "Earrings",
    "Ketten und Anhänger": "Necklaces and pendants",
    "Armbänder": "Bracelets",
    "Moissanit-Schmuck": "Moissanite jewellery",
    "Labordiamant-Schmuck": "Lab-grown diamond jewellery",
    "Schmuck mit Farbsteinen": "Jewellery with coloured stones",
    "Alle Stücke": "All pieces",
    "Eigenes Stück gestalten": "Design your own piece",
    "Wissen": "Knowledge",
    "Steine vergleichen": "Compare stones",
    "Moissanit": "Moissanite",
    "Laborgezüchteter Diamant": "Lab-grown diamond",
    "Farbsteine": "Coloured stones",
    "Metalle und Vergoldung": "Metals and gold plating",
    "Fassungen": "Settings",
    "Hilfe": "Help",
    "Fragen und Antworten": "Questions and answers",
    "Ringgrösse messen": "Measure your ring size",
    "Pflege": "Care",
    "Geschenkfinder": "Gift finder",
    "Kontakt": "Contact",
    "Über Brillaure": "About Brillaure",
    "Rechtliches": "Legal",
    "AGB": "Terms and conditions",
    "Versand und Rückgabe": "Shipping and returns",
    "Datenschutz": "Privacy",
    "Impressum": "Legal notice",
    "Schmuck mit im Labor gezüchteten Steinen. Jeder Stein wird so benannt, wie er ist.": "Jewellery with stones grown in the laboratory. Every stone is named for what it is.",
    "Moissanit ist ein eigener Edelstein und kein Diamant. Diamanten bei Brillaure sind laborgezüchtet, Rubin, Smaragd und Saphir synthetisch.": "Moissanite is a gemstone in its own right and not a diamond. Diamonds at Brillaure are lab-grown; ruby, emerald and sapphire are synthetic.",
    "Moissanit ist ein eigener Edelstein und kein Diamant. Diamanten bei Brillaure sind laborgezüchtet; Rubin, Smaragd und Saphir sind synthetisch. Produkt- und Tragebilder sind mit KI oder als 3D-Rendering erstellt und so gekennzeichnet. © Brillaure": "Moissanite is a gemstone in its own right and not a diamond. Diamonds at Brillaure are lab-grown; ruby, emerald and sapphire are synthetic. Product and model images are created with AI or as 3D renderings and labelled as such. © Brillaure",
    "In 3D ansehen": "View in 3D",
    "Drehbares Modell, lädt 2 bis 6 MB": "Rotatable model, loads 2 to 6 MB",
    "3D-Ansicht lädt …": "Loading 3D view …",
    "3D-Ansicht nicht verfügbar": "3D view not available",
    "3D-Ansicht des gewählten Stücks": "3D view of the selected piece",
    "3D-Modell deiner Auswahl.": "3D model of your selection.",
    "Ziehen oder die Knöpfe zum Drehen; zoomen mit + und −, mit zwei Fingern oder mit Strg und Mausrad. Computergrafik, kein Foto.": "Drag or use the buttons to rotate; zoom with + and −, with two fingers or with Ctrl and the mouse wheel. Computer graphic, not a photo.",
    "KI-Bild": "AI image",
    "3D-Bild": "3D image",
    "Labordiamant": "Lab diamond",
    "Deine Auswahl, schematisch.": "Your selection, schematic.",
    "Farben und Proportionen können abweichen.": "Colours and proportions may differ.",
    "Vorschau": "Preview",
    "Produktbild": "Product image",
    "Zweite Ansicht": "Second view",
    "Getragen (Frau)": "Worn (woman)",
    "Getragen (Mann)": "Worn (man)",
    "Bild gross": "Enlarged image",
    "Schliessen": "Close",
    "Varianten": "Variants",
    "Die 3D-Ansicht ist mit KI aus einem Bild erzeugt und kann vom gelieferten Stück abweichen.": "The 3D view was generated by AI from an image and may differ from the delivered piece.",
    "Die 3D-Ansicht zeigt Form und Grösse vereinfacht; Einzelheiten des Stücks weichen ab.": "The 3D view shows shape and size in simplified form; details of the piece differ.",
    "Für dieses Stück gibt es noch keine 3D-Ansicht.": "There is no 3D view for this piece yet.",
    "Deine Auswahl": "Your selection",
    "Deine Auswahl im Überblick": "Your selection at a glance",
    "ab": "from",
    "Lieferzeit: steht in der Auftragsbestätigung. Viele Stücke werden erst nach der Bestellung gefertigt.": "Delivery time: stated in the order confirmation. Many pieces are only made after you order.",
    "Richtpreis, noch nicht verbindlich, zuzüglich Versand": "Guide price, not yet binding, plus shipping",
    "Richtpreis in CHF, noch nicht verbindlich. Der verbindliche Preis steht in der Auftragsbestätigung.": "Guide price in CHF, not yet binding. The binding price is stated in the order confirmation.",
    "Preis auf Anfrage": "Price on request",
    "Du erhältst nach der Beratung einen Kostenvoranschlag.": "After a consultation you receive a quote.",
    "In den Warenkorb": "Add to basket",
    "Merken": "Add to wishlist",
    "Zusammenfassung kopieren": "Copy summary",
    "Link kopieren": "Copy link",
    "Zur Kontaktseite": "Go to the contact page",
    "Auswahl als Text kopieren": "Copy selection as text",
    "Link zu dieser Auswahl kopieren": "Copy link to this selection",
    "Zusammenfassung kopiert.": "Summary copied.",
    "Link kopiert.": "Link copied.",
    "Kopieren nicht möglich.": "Copying not possible.",
    "Im Warenkorb.": "In the basket.",
    "Warenkorb ansehen": "View basket",
    "Der Warenkorb lässt sich in diesem Browser nicht speichern.": "The basket cannot be saved in this browser.",
    "Kopiere die Zusammenfassung und schick sie uns über die Kontaktseite. Du bekommst danach einen Kostenvoranschlag.": "Copy the summary and send it to us via the contact page. You will then receive a quote.",
    "In dieser Ausführung nur in dieser Farbe.": "In this version only in this colour.",
    "Metall": "Metal",
    "Stein": "Stone",
    "Stein 1": "Stone 1",
    "Stein 2 (abwechselnd)": "Stone 2 (alternating)",
    "Farbe": "Colour",
    "Form": "Shape",
    "Fassung": "Setting",
    "Steinbesatz": "Stone setting",
    "Steine": "Stones",
    "Steingrösse": "Stone size",
    "Steinbreite": "Stone width",
    "Ringgrösse": "Ring size",
    "Grösse": "Size",
    "Länge": "Length",
    "Gliedbreite": "Link width",
    "Glieder": "Links",
    "Innendurchmesser": "Inner diameter",
    "Gravur": "Engraving",
    "Produkt": "Product",
    "Schmuckart": "Type of jewellery",
    "Zweiter Stein": "Second stone",
    "Farbe zweiter Stein": "Colour of second stone",
    "Keiner (einfarbig)": "None (single colour)",
    "abwechselnd gesetzt": "set alternately",
    "pro Stein": "per stone",
    "Innenumfang in mm": "Inner circumference in mm",
    "Moissanit: so gross wie ein Diamant dieses Gewichts": "Moissanite: the same size as a diamond of this weight",
    "Vorschlag zeigen": "Show a suggestion",
    "Passt dazu": "You may also like",
    "Zuletzt angesehen": "Recently viewed",
    "Noch unentschlossen?": "Still undecided?",
    "Budget eingeben, und wir zeigen ein Stück, das hineinpasst. Jeder Klick zeigt ein anderes.": "Enter a budget and we will show a piece that fits it. Each click shows another one.",
    "Budget in CHF (freiwillig)": "Budget in CHF (optional)",
    "z. B. 300": "e.g. 300",
    "Text": "Text",
    "Keine": "None",
    "Das sichern wir zu": "What we guarantee",
    "Gilt für die gelistete Ausführung.": "Applies to the listed version.",
    "Mit IGI-Bericht; die Berichtsnummer liegt vor dem Versand vor": "With IGI report; the report number is available before shipping",
    "Moissanit, kein Diamant.": "Moissanite, not a diamond.",
    "Laborgezüchteter Diamant.": "Lab-grown diamond.",
    "Synthetischer Rubin.": "Synthetic ruby.",
    "Synthetischer Smaragd.": "Synthetic emerald.",
    "Synthetischer Saphir.": "Synthetic sapphire.",
    "Mehr zum Stein": "More about the stone",
    "925er Silber.": "925 silver.",
    "Metalle erklärt.": "Metals explained.",
    "Lieferung in die Schweiz und nach Liechtenstein.": "Delivery to Switzerland and Liechtenstein.",
    "Mehr": "More",
    "Mehr dazu": "More on this",
    "Mehr zu farbigem Moissanit": "More about coloured moissanite",
    "Unsicher bei der Grösse?": "Unsure about the size?",
    "Fragen zum Stück?": "Questions about this piece?",
    "Fragen": "Questions",
    "Material und Stein": "Material and stone",
    "So läuft die Bestellung": "How ordering works",
    "Metall:": "Metal:",
    "Was wir belegen können – und was nicht": "What we can prove – and what we cannot",
    "Angaben des Lieferanten (noch nicht von uns geprüft)": "Supplier's information (not yet checked by us)",
    "Noch nicht belegt": "Not yet proven",
    "Viele Stücke werden erst nach der Bestellung gefertigt. Die Lieferzeit hängt vom Stück ab. Brauchst du es zu einem bestimmten Datum, frag uns vor der Bestellung.": "Many pieces are only made after you order. The delivery time depends on the piece. If you need it by a certain date, ask us before you order.",
    "Ablauf: In den Warenkorb legen → an der Kasse «Zahlungspflichtig bestellen» → Zahlung → Bestellbestätigung per E-Mail → Fertigung und Versand.": "Process: add to basket → “order with obligation to pay” at checkout → payment → order confirmation by e-mail → production and shipping.",
    "Bei Moissanit nennt «ct» die Grösse eines Diamanten gleichen Durchmessers, nicht das Gewicht des Steins.": "For moissanite, “ct” gives the size of a diamond of the same diameter, not the weight of the stone.",
    "Vom Lieferanten angegeben, von uns noch nicht geprüft": "Stated by the supplier, not yet checked by us",
    "925er Silber mit einer Platinschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.": "925 silver with a platinum layer. We clarify the thickness with the supplier and state it before you order; the layer wears off with use.",
    "Stein, Grösse und Preis bestätigen wir dir vor der Fertigung.": "We will confirm the stone, size and price with you before production.",
    "Einzeln oder als Paar: auf Anfrage. Die Steinart der farbigen Steine bestätigen wir dir vor der Fertigung.": "Single or as a pair: on request. We will confirm the type of the coloured stones with you before production.",
    "Metall:": "Metal:",
    "Steinart: Moissanit.": "Stone type: moissanite.",
    "Steinart: Laborgezüchteter Diamant.": "Stone type: lab-grown diamond.",
    "Steinart: Synthetischer Rubin.": "Stone type: synthetic ruby.",
    "Steinart: Synthetischer Saphir.": "Stone type: synthetic sapphire.",
    "Steinart: Synthetischer Smaragd.": "Stone type: synthetic emerald.",
    "Steinart: Synthetischer Stein.": "Stone type: synthetic stone.",
    "Das Bild ist ein KI-Bild, kein Foto des echten Stücks.": "The image is AI-generated, not a photo of the real piece.",
    "Das Bild ist ein 3D-Bild, kein Foto des echten Stücks.": "The image is a 3D rendering, not a photo of the real piece.",
    "Edelmetall-Stempel (Feingehalt und Verantwortlichkeitsmarke).": "Precious metal hallmark (fineness and responsibility mark).", "Edelmetall-Stempel (Feingehalt und Verantwortlichkeitsmarke) und Schichtdicke der Vergoldung.": "Precious metal hallmark (fineness and responsibility mark) and thickness of the gold plating.", "Edelmetall-Stempel prüfen wir vor dem Verkauf.": "We check the precious metal hallmark before selling.",
    "Edelmetall-Stempel und Schichtdicke der Vergoldung prüfen wir vor dem Verkauf.": "We check the precious metal hallmark and the thickness of the gold plating before selling.",
    "Zertifikat: keines.": "Certificate: none.",
    "Zertifikat: Der Lieferant nennt einen IGI-Bericht; wir haben ihn noch nicht geprüft.": "Certificate: the supplier cites an IGI report; we have not checked it yet.",
    "Begriffe kurz erklärt": "Terms explained briefly",
    "Solitär": "Solitaire",
    "Krappen": "Prongs",
    "Pavé": "Pavé",
    "Tennis": "Tennis",
    "Cuban": "Cuban",
    "Creole": "Hoop",
    "Laborgezüchtet": "Lab-grown",
    "Synthetisch": "Synthetic",
    "ct (Karat beim Stein)": "ct (carat of the stone)",
    "Vergoldet": "Gold-plated",
    "Platiniert": "Platinum-plated",
    "9K, 14K, 18K": "9K, 14K, 18K",
    "Ein einzelner Hauptstein.": "A single main stone.",
    "Ein Kranz kleiner Steine umgibt den Hauptstein.": "A ring of small stones surrounds the main stone.",
    "Kleine Metallkrallen halten den Stein.": "Small metal claws hold the stone.",
    "Ein geschlossener Metallrand umfasst den Stein rundum.": "A closed metal rim surrounds the stone completely.",
    "Kleine Steine sitzen dicht an dicht auf der Schiene oder einer Fläche.": "Small stones set close together on the band or on a surface.",
    "Ein Hauptstein mit zwei kleineren Steinen links und rechts.": "A main stone with two smaller stones to the left and right.",
    "Eine durchgehende Reihe einzeln gefasster Steine.": "A continuous row of individually set stones.",
    "Kette aus flachen, eng ineinandergreifenden Gliedern.": "Chain of flat, tightly interlocking links.",
    "Ohrring in Form eines Rings.": "Earring in the shape of a ring.",
    "Ein eigener Edelstein aus Siliziumkarbid, im Labor gezüchtet, kein Diamant.": "A gemstone in its own right made of silicon carbide, grown in the laboratory, not a diamond.",
    "Der Diamant ist im Labor gewachsen, nicht in einer Mine abgebaut.": "The diamond was grown in a laboratory, not extracted from a mine.",
    "Der Stein ist im Labor gezüchtet, nicht in der Natur gewachsen.": "The stone was grown in a laboratory, not formed in nature.",
    "Gewicht eines Steins, 1 ct = 0,2 g.": "Weight of one stone, 1 ct = 0.2 g.",
    "Gewicht eines Steins, 1 ct = 0,2 g. Bei Moissanit nennt es die Grösse eines Diamanten dieses Gewichts.": "Weight of one stone, 1 ct = 0.2 g. For moissanite it states the size of a diamond of this weight.",
    "Sterlingsilber: 925 von 1000 Teilen sind Silber.": "Sterling silver: 925 parts in 1000 are silver.",
    "925er Silber mit einer Goldschicht.": "925 silver with a layer of gold.",
    "925er Silber mit einer Platinschicht.": "925 silver with a layer of platinum.",
    "Goldanteil des Metalls: 375, 585 bzw. 750 von 1000 Teilen.": "Gold content of the metal: 375, 585 or 750 parts in 1000.",
    "Daten zum Stück": "Details of this piece",
    "Kettenlänge": "Chain length",
    "Zum Stein": "About the stone",
    "Metall und Pflege": "Metal and care",
    "Grösse finden": "Find your size",
    "Bei Moissanit nennt «ct» die Grösse eines Diamanten dieses Gewichts, nicht das Gewicht des Steins.": "For moissanite, “ct” states the size of a diamond of this weight, not the weight of the stone.",
    "Vergoldetes Silber (Vermeil):": "Gold-plated silver (vermeil):", "925er Silber mit einer Goldschicht. Die Schichtdicke bestätigen wir dir schriftlich vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.": "925 silver with a layer of gold. We confirm the thickness of the layer to you in writing before you order; the layer wears off depending on how the piece is worn.",
    "Weiss beschichtetes Silber:": "White-coated silver:", "925er Silber mit einer weissen Edelmetallschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.": "925 silver with a white layer of precious metal. We clarify the thickness of the layer with the supplier and state it before you order; the layer wears off depending on how the piece is worn.",
    "Edelmetall-Stempel (Feingehalt und eigene Verantwortlichkeitsmarke, noch nicht eingetragen).": "Precious metal hallmark (fineness and own responsibility mark, not yet registered).", "Edelmetall-Stempel (Feingehalt und eigene Verantwortlichkeitsmarke, noch nicht eingetragen) und Schichtdicke der Vergoldung.": "Precious metal hallmark (fineness and own responsibility mark, not yet registered) and thickness of the gold plating.",
    "Vergoldetes Silber:": "Gold-plated silver:",
    "925er Silber mit einer Goldschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.": "925 silver with a layer of gold. We clarify the thickness of the layer with the supplier and state it before you order; the layer wears off depending on how the piece is worn.",
    "Platiniertes Silber:": "Platinum-plated silver:",
    "925er Silber mit einer Platinschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung.": "925 silver with a layer of platinum. We clarify the thickness of the layer with the supplier and state it before you order.",
    "Laborgezüchteter Diamant:": "Lab-grown diamond:",
    "Synthetischer Rubin:": "Synthetic ruby:",
    "Synthetischer Saphir:": "Synthetic sapphire:",
    "Synthetischer Smaragd:": "Synthetic emerald:",
    "Moissanit:": "Moissanite:",
    "Kohlenstoff wie ein Diamant aus der Mine, im Labor gewachsen. Härte 10.": "pure carbon, just like a mined diamond, but grown in a laboratory. Hardness 10.",
    "roter Korund, im Labor gezüchtet. Härte 9, robust für jeden Tag.": "red corundum, grown in the laboratory. Hardness 9, robust for every day.",
    "blauer Korund, im Labor gezüchtet. Härte 9, robust für jeden Tag.": "blue corundum, grown in the laboratory. Hardness 9, robust for every day.",
    "grüner Beryll, im Labor gezüchtet. Härte 7½–8, etwas empfindlicher: vor Schlägen, Hitze und Ultraschallbad schützen.": "green beryl, grown in the laboratory. Hardness 7½–8, somewhat more delicate: protect from knocks, heat and ultrasonic cleaners.",
    "ein eigener Edelstein aus Siliziumkarbid, im Labor gezüchtet, kein Diamant. Härte 9¼, viel farbiges Feuer.": "a gemstone in its own right made of silicon carbide, grown in the laboratory, not a diamond. Hardness 9¼, lots of coloured fire.",
    "925er Silber:": "925 silver:",
    "Sterlingsilber. Kann mit der Zeit dunkel anlaufen; ein Silberputztuch entfernt das.": "Sterling silver. May darken over time; a silver polishing cloth removes this.",
    "Vergoldet oder platiniert:": "Gold-plated or platinum-plated:",
    "925er Silber mit einer dünnen Edelmetallschicht. Die Schicht nutzt sich je nach Tragen ab.": "925 silver with a thin layer of precious metal. The layer wears off depending on how the piece is worn.",
    "Massives Gold:": "Solid gold:",
    "Die Karat-Zahl nennt den Goldanteil (9K = 375, 14K = 585, 18K = 750 von 1000). Läuft kaum an; bei Weissgold kann die Rhodinierung mit der Zeit nachlassen.": "The carat number states the gold content (9K = 375, 14K = 585, 18K = 750 in 1000). Hardly tarnishes; on white gold the rhodium plating may fade over time.",
    "Platin:": "Platinum:",
    "weiss, schwer und sehr beständig.": "white, heavy and very durable.",
    "Fassungen erklärt": "Settings explained",
    "Mit einem feuchten, weichen Tuch abwischen. Perlen nicht einweichen und von Parfüm fernhalten.": "Wipe with a damp, soft cloth. Do not soak pearls and keep them away from perfume.",
    "Mit lauwarmem Wasser und einem weichen Tuch reinigen. Bei farbigen Steinen ist noch nicht belegt, ob die Farbe durchgefärbt oder beschichtet ist; darum nicht schrubben.": "Clean with lukewarm water and a soft cloth. For coloured stones it is not yet proven whether the colour is throughout or a coating, so do not scrub.",
    "Mit lauwarmem Wasser und einem weichen Tuch reinigen. Smaragd nicht erhitzen und nicht ins Ultraschallbad geben.": "Clean with lukewarm water and a soft cloth. Do not heat emerald and do not put it in an ultrasonic cleaner.",
    "Mit lauwarmem Wasser, etwas mildem Spülmittel und einer weichen Bürste reinigen.": "Clean with lukewarm water, a little mild washing-up liquid and a soft brush.",
    "Vor Sport, Putzen, Baden und Schlafen ablegen.": "Take off before sport, cleaning, bathing and sleeping.",
    "Einzeln und trocken aufbewahren, damit nichts verkratzt.": "Store separately and dry so that nothing gets scratched.",
    "Vergoldete Stücke nicht polieren und von Parfüm und Creme fernhalten.": "Do not polish gold-plated pieces and keep them away from perfume and cream.",
    "Alle Pflegehinweise": "All care instructions",
    "Viele Stücke werden erst nach der Bestellung gefertigt. Die Lieferzeit steht in der Auftragsbestätigung.": "Many pieces are only made after you order. The delivery time is stated in the order confirmation.",
    "Versand CHF 9.–, kostenlos ab CHF 100.–, als Paket mit Unterschrift.": "Shipping CHF 9.–, free from CHF 100.–, as a parcel with signature.",
    "Rückgaberecht von 14 Tagen ab Zustellung.": "14-day right of return from delivery.",
    "Versand und Rückgabe im Einzelnen": "Shipping and returns in detail",
    "Ablauf: In den Warenkorb legen → an der Kasse «Zahlungspflichtig bestellen» → Zahlung → Bestellbestätigung per E-Mail → Fertigung und Versand. Die Lieferzeit steht in der Auftragsbestätigung.": "Process: add to basket → “order with obligation to pay” at checkout → payment → order confirmation by e-mail → production and shipping. The delivery time is stated in the order confirmation.",
    "In dieser Ausführung nur in dieser Farbe": "In this version only in this colour",
    "Weitere Grössen auf Anfrage.": "Other sizes on request.",
    "Weitere Längen auf Anfrage.": "Other lengths on request.",
    "Farbe: Ob sie durchgefärbt oder beschichtet ist, ist noch nicht belegt.": "Colour: whether it is throughout or a coating is not yet proven.",
    "Andere Längen und Breiten auf Anfrage.": "Other lengths and widths on request.",
    "Weitere Steingrössen (0,3 bis 5 ct) und Goldfarben auf Anfrage.": "Other stone sizes (0.3 to 5 ct) and gold colours on request.",
    "Dieses Stück gibt es mit 3 ct. Ringgrösse auf Anfrage.": "This piece is available with 3 ct. Ring size on request.",
    "Gesamtgewicht laut Werkstatt 1 bis 3 ct. Welches Gewicht du zu welchem Preis erhältst, bestätigen wir dir vor der Fertigung. Länge auf Anfrage.": "Total weight according to the workshop 1 to 3 ct. We will confirm before production which weight you get at which price. Length on request.",
    "Nicht jede Breite gibt es in jeder Farbe: 8 mm nur Silber, 10 mm nur platiniert, 16 mm nicht in Silber.": "Not every width is available in every colour: 8 mm in silver only, 10 mm platinum-plated only, 16 mm not in silver.",
    "Vier Breiten; die genauen Masse nennen wir auf Anfrage.": "Four widths; we give the exact dimensions on request.",
    "Ringgrösse auf Anfrage.": "Ring size on request.",
    "Vergoldete Ausführung auf Anfrage.": "Gold-plated version on request.",
    "Art der Perlen auf Anfrage.": "Type of pearls on request.",
    "Steingrösse 1 ct oder 2 ct; sie steht in der Auftragsbestätigung.": "Stone size 1 ct or 2 ct; it is stated in the order confirmation.",
    "Einzeln oder als Paar: auf Anfrage. Die Steinart der farbigen Steine bestätigt die Werkstatt noch.": "Single or as a pair: on request. The workshop has yet to confirm the type of the coloured stones.",
    "Grösse laut Werkstatt anpassbar.": "Size adjustable according to the workshop.",
    "Nur in dieser Grösse erhältlich.": "Available in this size only.",
    "Zwei weitere Grössen auf Anfrage.": "Two further sizes on request.",
    "Steinart, Grösse und Preis bestätigt die Werkstatt noch.": "The workshop has yet to confirm the type of stone, size and price.",
    "Die Werkstatt bestätigt noch, ob der Stein durchgefärbt oder farbig beschichtet ist.": "The workshop has yet to confirm whether the colour goes right through the stone or is a coating.",
    "Steingewicht": "Stone weight",
    "Ausführung": "Version",
    "Reinheit": "Clarity",
    "gesamt je Stück laut Werkstatt": "total per piece according to the workshop",
    "gesamt laut Werkstatt": "total according to the workshop",
    "laut Werkstatt": "according to the workshop",
    "Innenumfang in mm (Schweizer Grösse), in Klammern die Hongkonger Grösse der Werkstatt; ungefähr umgerechnet": "Inner circumference in mm (Swiss size), the workshop’s Hong Kong size in brackets; converted approximately",
    "Innenumfang in mm (Schweizer Grösse), in Klammern die US-Grösse": "Inner circumference in mm (Swiss size), US size in brackets",
    "Innenumfang in mm (Schweizer Grösse), in Klammern der Innendurchmesser": "Inner circumference in mm (Swiss size), inner diameter in brackets",
    "US-Grösse wie bei der Werkstatt, Innenumfang in mm": "US size as used by the workshop, inner circumference in mm",
    "HK-Grösse wie bei der Werkstatt": "HK size as used by the workshop",
    "Innendurchmesser wie bei der Werkstatt": "Inner diameter as used by the workshop",
    "farblos": "colourless",
    "blau": "blue",
    "violett": "violet",
    "rosa": "pink",
    "pink": "pink",
    "gelb": "yellow",
    "grün": "green",
    "rot": "red",
    "schwarz": "black",
    "Rund": "Round",
    "Oval": "Oval",
    "Prinzess": "Princess",
    "Kissen": "Cushion",
    "Smaragdschliff": "Emerald cut",
    "Achteck": "Octagon",
    "Radiant": "Radiant",
    "Tropfen": "Pear",
    "Marquise": "Marquise",
    "Herz": "Heart",
    "Trillion": "Trillion",
    // Warenkorb und Kasse
    "Kasse": "Checkout",
    "Dein Warenkorb ist leer.": "Your basket is empty.",
    "Zur Kollektion": "View the collection",
    "Entfernen": "Remove",
    "← Weiter stöbern": "← Continue browsing",
    "Zusammenfassung": "Summary",
    "Zwischensumme (": "Subtotal (",
    "Versand": "Shipping",
    "kostenlos": "free",
    "Versand CHF 9.–, kostenlos ab CHF 100.– Zwischensumme, als Paket mit Unterschrift (nur Schweiz und Liechtenstein).": "Shipping CHF 9.–, free from a subtotal of CHF 100.–, as a parcel with signature (Switzerland and Liechtenstein only).",
    "Mindestens ein Stück hat noch keinen Preis und ist im Total nicht enthalten.": "At least one piece has no price yet and is not included in the total.",
    "Zur Kasse": "Go to checkout",
    "Die Kasse ist ein Entwurf: Du kannst sie ansehen, aber es kann noch nichts bestellt oder bezahlt werden. Preise sind Richtpreise und noch nicht verbindlich.": "The checkout is a draft: you can look at it, but nothing can be ordered or paid yet. Prices are guide prices and not yet binding.",
    "Der Warenkorb liegt nur in diesem Browser; es wird nichts übertragen.": "The basket is stored only in this browser; nothing is transmitted.",
    "Kopiert.": "Copied.",
    "Kopieren nicht möglich.": "Copying is not possible.",
    "Mindestens ein Stück im Warenkorb hat noch keinen Preis. Solche Stücke lassen sich noch nicht bestellen.": "At least one piece in the basket has no price yet. Such pieces cannot be ordered yet.",
    "Zum Warenkorb": "Go to basket",
    "Entwurf.": "Draft.",
    "Die Kasse ist noch nicht offen. Du kannst das Formular ausprobieren; es wird nichts übertragen, nichts gespeichert und nichts bestellt.": "The checkout is not open yet. You can try the form; nothing is transmitted, stored or ordered.",
    "Felder mit": "Fields marked",
    "sind nötig.": "are required.",
    "1. Kontakt": "1. Contact",
    "E-Mail-Adresse": "E-mail address",
    "Telefon für Rückfragen zur Lieferung (freiwillig)": "Phone for questions about delivery (optional)",
    "An diese Adresse kommen Bestellbestätigung und Sendungsnummer. Keine Werbung ohne deine Einwilligung.": "The order confirmation and tracking number are sent to this address. No advertising without your consent.",
    "2. Lieferadresse": "2. Delivery address",
    "Vorname": "First name",
    "Nachname": "Last name",
    "Strasse und Nummer": "Street and number",
    "Adresszusatz (freiwillig)": "Address line 2 (optional)",
    "PLZ": "Postcode",
    "Ort": "Town",
    "Land": "Country",
    "Schweiz": "Switzerland",
    "Rechnungsadresse weicht ab": "Billing address is different",
    "Rechnungsadresse": "Billing address",
    "3. Versand": "3. Shipping",
    "Versand mit der Post": "Shipping by Swiss Post",
    "CHF 9.–, kostenlos ab CHF 100.– Zwischensumme. Paket mit Unterschrift, ab CHF 1’500.– zusätzlich versichert.": "CHF 9.–, free from a subtotal of CHF 100.–. Parcel with signature, additionally insured from CHF 1’500.–.",
    "Lieferung in die EU:": "Delivery to the EU:",
    "Preis hängt von der Länge des Namens ab.": "The price depends on the length of the name.",
    "Viele Stücke werden erst nach der Bestellung gefertigt. Die Lieferzeit hängt vom Stück ab. Brauchst du es zu einem bestimmten Datum, frag uns vor der Bestellung. Einzelheiten:": "Many pieces are only made after the order. The delivery time depends on the piece. If you need it by a certain date, ask us before ordering. Details:",
    "4. Zahlung": "4. Payment",
    "Du bestätigst die Zahlung in deiner TWINT-App.": "You confirm the payment in your TWINT app.",
    "Kredit- oder Debitkarte": "Credit or debit card",
    "Die Kartendaten gibst du beim Zahlungsanbieter ein, nicht bei Brillaure.": "You enter your card details with the payment provider, not with Brillaure.",
    "Vorauskasse (Banküberweisung)": "Payment in advance (bank transfer)",
    "Fertigung bzw. Versand nach Zahlungseingang.": "Production or shipping once payment has been received.",
    "Bezahlt wird erst nach dem Klick auf «Zahlungspflichtig bestellen». Brillaure sieht und speichert keine Kartendaten.": "You only pay after clicking “Order with obligation to pay”. Brillaure does not see or store any card details.",
    "5. Bemerkung": "5. Comment",
    "Nachricht zur Bestellung (freiwillig)": "Message about the order (optional)",
    "Deine Bestellung": "Your order",
    "auf Anfrage": "on request",
    "noch offen": "to be confirmed",
    "Preise in Schweizer Franken.": "Prices in Swiss francs.",
    "Preise in Schweizer Franken. Die Preise sind noch Richtpreise und nicht verbindlich.": "Prices in Swiss francs. The prices are still guide prices and not binding.",
    "Warenkorb ändern": "Edit basket",
    "Ich habe die": "I have read the",
    "und die Regeln zu": "and the rules on",
    "gelesen und bin": "and I",
    "einverstanden.": "agree.",
    "Wie wir deine Angaben verwenden, steht in der": "How we use your details is explained in the",
    "Datenschutzerklärung": "privacy policy",
    ". Für dich angefertigte Stücke (Gravur, Name, Sondergrösse) sind von der Rückgabe ausgenommen.": ". Pieces made for you (engraving, name, special size) cannot be returned.",
    "Zahlungspflichtig bestellen": "Order with obligation to pay",
    "Bestellung prüfen (Entwurf)": "Check order (draft)",
    "Bitte ausfüllen.": "Please fill in.",
    "Bitte eine gültige E-Mail-Adresse eingeben.": "Please enter a valid e-mail address.",
    "Bitte eine vierstellige Postleitzahl eingeben.": "Please enter a four-digit postcode.",
    "Bitte eine gültige E-Mail-Adresse eingeben, z. B. name@example.ch.": "Please enter a valid e-mail address, e.g. name@example.ch.",
    "Bitte eine gültige Telefonnummer eingeben: nur Ziffern, Leerzeichen und +.": "Please enter a valid phone number: digits, spaces and + only.",
    "Buchstabe oder Name": "Letter or name",
    "Bitte bestätigen, sonst kann nicht bestellt werden.": "Please confirm, otherwise the order cannot be placed.",
    "Bitte prüfen.": "Please check.",
    "Bitte die markierten Felder prüfen.": "Please check the marked fields.",
    "Die Zahlung ist noch nicht angeschlossen.": "Payment is not connected yet.",
    "So sähe deine Bestellung aus": "This is what your order would look like",
    "Es wurde": "So far",
    "nichts gesendet, nichts gespeichert und nichts bestellt": "nothing has been sent, stored or ordered",
    ". Sobald die Kasse offen ist, folgt hier die Zahlung und danach die Bestellbestätigung per E-Mail.": ". Once the checkout is open, payment follows here and then the order confirmation by e-mail.",
    "Zurück zum Warenkorb": "Back to the basket", "Zurück zum Formular": "Back to the form",
    "Bestellübersicht": "Order overview",
    "Brillaure – mein Warenkorb": "Brillaure – my basket",
    "BESTELLUNG (Entwurf – nicht gesendet)": "ORDER (draft – not sent)",
    "Lieferadresse:": "Delivery address:",
    "Rechnungsadresse:": "Billing address:",
    "wie Lieferadresse": "same as delivery address",
    "Bemerkung:": "Comment:"
  };
  // Muster mit Gruppen; Reihenfolge zählt (erstes passendes gilt)
  var FARBE = { farblos: "colourless", blau: "blue", violett: "violet", rosa: "pink", pink: "pink", gelb: "yellow", "grün": "green", rot: "red", schwarz: "black" };
  var STEIN = { Moissanit: "moissanite", Diamant: "lab-grown diamond", Rubin: "synthetic ruby", Smaragd: "synthetic emerald", Saphir: "synthetic sapphire" };
  var METALL = { "925er Silber": "925 silver", "925er Silber, vergoldet (Vermeil)": "gold-plated 925 silver (vermeil)", "925er Silber, vergoldet": "gold-plated 925 silver", "925er Silber, rosévergoldet (Vermeil)": "rose-gold-plated 925 silver (vermeil)", "925er Silber, rosévergoldet": "rose-gold-plated 925 silver", "925er Silber, weissvergoldet": "white-gold-plated 925 silver", "925er Silber, platiniert": "platinum-plated 925 silver", "Platin": "platinum" };
  ["18", "14", "10", "9"].forEach(function (k) { METALL[k + "K Gelbgold"] = k + "K yellow gold"; METALL[k + "K Weissgold"] = k + "K white gold"; METALL[k + "K Roségold"] = k + "K rose gold"; });
  var FASSUNG = { "4 Krappen": "4 prongs", "6 Krappen": "6 prongs", "Zarge": "Bezel setting", "Halo": "Halo", "Trilogie": "Three-stone", "Pavé-Schiene": "Pavé band", "Eternity": "Eternity", "Pavé-Band, 3 Reihen": "Pavé band, 3 rows",
    "Siegelring": "Signet ring", "Breites Band": "Wide band", "Kreuz": "Cross", "Buchstabe / Name": "Pavé-set letters", "Cluster (Blume)": "Cluster (flower)", "Rivière (Verlauf)": "Rivière (graduated)", "Halb ausgefasst": "Set halfway",
    "Rundum ausgefasst": "Set all the way round", "Voll ausgefasst": "Fully set", "Jedes zweite Glied": "Every other link", "Nur Verschluss": "Clasp only" };
  var FORMEN = { "Rund": "Round", "Oval": "Oval", "Prinzess": "Princess", "Kissen": "Cushion", "Smaragdschliff": "Emerald cut", "Achteck": "Octagon", "Tropfen": "Pear", "Herz": "Heart" };
  var ART = { "Ohrstecker": "Stud earrings", "Ring": "Ring", "Tennisarmband": "Tennis bracelet", "Tenniskette": "Tennis necklace", "Anhänger": "Pendant", "Creolen / Huggies": "Hoops / huggies", "Armreif": "Bangle", "Cuban-Kette": "Cuban link chain", "Cuban-Armband": "Cuban link bracelet" };
  // Ausdrücke in laufenden Texten (grosse Teile zuerst); Wortgrenzen werden beachtet
  var PHRASEN = [
    ["(Richtpreise, unverbindlich)", "(guide prices, not binding)"],
    [", kein Foto eines echten Stücks und keiner echten Person. Form, Grösse und Steinart können abweichen.", ", not a photo of a real piece or of a real person. Shape, size and stone type may differ."],
    [", kein Foto eines echten Stücks. Form, Grösse und Steinart können abweichen.", ", not a photo of a real piece. Shape, size and stone type may differ."],
    [" – kein Foto eines echten Stücks.", " – not a photo of a real piece."], [" – Computer-Rendering, kein Foto eines echten Stücks.", " – computer rendering, not a photo of a real piece."],
    ["Produktbild in Gelbgold-Farbe", "Product image in yellow gold colour"], ["Produktbild in Silber-/Weissgold-Farbe", "Product image in silver / white gold colour"], ["Produktbild in Roségold-Farbe", "Product image in rose gold colour"],
    ["Produktbild (andere Metallfarbe)", "Product image (different metal colour)"], ["Produktbild (andere Steinfarbe)", "Product image (different stone colour)"], ["Produktbild, Stein", "Product image, stone"],
    [" – Produktbild", " – product image"], ["Produktbild", "Product image"], [" in dieser Grösse", " in this size"], ["(KI-erstelltes Bild)", "(AI-generated image)"], ["(3D-Rendering)", "(3D rendering)"], [". Gross ansehen", ". View larger"],
    ["Merken: ", "Add to wishlist: "], ["Vorschau: Produkt ", "Preview: product "], [", Metall ", ", metal "], [", Stein ", ", stone "], [", Stein 1 ", ", stone 1 "], [", Stein 2 (abwechselnd) ", ", stone 2 (alternating) "],
    [", Form ", ", shape "], [", Fassung ", ", setting "], [", Steinbesatz ", ", stone setting "], [", Grösse ", ", size "], [", Ringgrösse ", ", ring size "], [", Steinbreite ", ", stone width "], [", Länge ", ", length "],
    [", Gliedbreite ", ", link width "], [", Innendurchmesser ", ", inner diameter "], [", Text z. B. ", ", text e.g. "], [", Text ", ", text "], [", Gravur ", ", engraving "], [", Steingewicht ", ", stone weight "], [", Ausführung ", ", version "], [", Reinheit ", ", clarity "], [" Metallfarben", " metal colours"], ["Gliedbreite", "Link width"],
    ["runde Steine", "round stones"], ["je ca.", "each approx."], ["rund, je env.", "round, approx."], ["rund, je ca.", "round, each approx."], ["drei Reihen rundum", "three rows all the way round"], ["rundum", "all the way round"], ["(Verlauf)", "(graduated)"], ["ct gesamt", "ct in total"],
    ["Diamantgrösse", "diamond-equivalent"], ["Zeichen", "characters"], ["freiwillig, max.", "optional, max."], ["und", "and"], ["bis", "to"], ["ca.", "approx."], ["Zoll", "inches"],
    ["Stücke", "pieces"], ["Stück", "piece"], ["Moissanit", "moissanite"], ["Edelstein", "gemstone"], ["Kollektion", "Collection"]
  ];
  var PROD = {};   // deutscher Produktname -> englischer Name (aus dem Bau)
  function mk() {   // Tabelle der Ausdrücke aus Daten: Steine mit Farben, Metalle, Formen, Fassungen, Arten, Produktnamen
    var t = [], k, c;
    for (k in PROD) t.push([k, PROD[k]]);
    for (k in METALL) t.push([k, METALL[k]]);
    for (k in FASSUNG) t.push([k, FASSUNG[k]]);
    for (k in ART) t.push([k, ART[k]]);
    for (k in STEIN) {
      var anz = k === "Diamant" ? "Diamant, laborgezüchtet" : (k === "Moissanit" ? "Moissanit" : k + ", synthetisch");
      for (c in FARBE) t.push([anz + ", " + c, STEIN[k] + ", " + FARBE[c]]);
      t.push([anz, STEIN[k]]);
    }
    for (k in FORMEN) t.push([k, FORMEN[k]]);
    t.push(["Diamant", "diamond"], ["Rubin", "ruby"], ["Saphir", "sapphire"], ["Smaragd", "emerald"], ["synthetisch", "synthetic"], ["laborgezüchtet", "lab-grown"]);
    t.push(["Laborgezüchteter Diamant", "lab-grown diamond"]);
    t.push(["Buchstabe oder Name", "Your name or initial"]);
    t.push(["Steinart:", "Stone type:"], ["Variante", "Variant"], ["Buchstabe", "Letter"]);
    t.sort(function (a, b) { return b[0].length - a[0].length; });
    return t;
  }
  var TAB = null;
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  var CH = "A-Za-zÄÖÜäöüß0-9";
  function ersetze(s, liste) {   // nur ganze Wörter: kein Buchstabe oder Bindestrich-Wort davor oder danach
    var i, a, re, W = "[" + CH + "]";
    for (i = 0; i < liste.length; i++) {
      a = liste[i][0]; if (s.indexOf(a) < 0) continue;
      if (!liste[i][2]) liste[i][2] = new RegExp((new RegExp("^" + W).test(a) ? "(^|[^" + CH + "-])" : "()") + esc(a) + (new RegExp(W + "$").test(a) ? "(?!" + W + "|-" + W + ")" : ""), "g");
      s = s.replace(liste[i][2], (function (b) { return function (m, v) { return v + b; }; })(liste[i][1]));
    }
    return s;
  }
  function gross(s, vorlage) { return /^[A-ZÄÖÜ0-9]/.test(vorlage) && /^[a-zà-ÿ]/.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  var MUSTER = [
    [/^Je nach Auswahl ab (CHF [\d’]+)\.$/, function (m) { return "From " + m[1] + " depending on your choice."; }],
    [/^Zwischensumme \((\d+) Stücke?\)$/, function (m) { return "Subtotal (" + m[1] + (m[1] === "1" ? " " + "piece" : " pieces") + ")"; }],
    [/^(Menge|Eins weniger|Eins mehr|Entfernen): (.+)$/, function (m) { return {"Menge":"Quantity","Eins weniger":"One fewer","Eins mehr":"One more","Entfernen":"Remove"}[m[1]] + ": " + tr(m[2]); }],
    [/^(.+): Menge (\d)\.$/, function (m) { return tr(m[1]) + ": quantity " + m[2] + "."; }],
    [/^(.+) entfernt\.( Dein Warenkorb ist leer\.)?$/, function (m) { return tr(m[1]) + " removed." + (m[2] ? " Your basket is empty." : ""); }],
    [/^Versand: Versand mit der Post – (kostenlos|CHF .+)$/, function (m) { return "Shipping: Shipping by Swiss Post – " + (m[1] === "kostenlos" ? "free" : m[1]); }],
    [/^Text: (.+)$/, function (m) { return "Text: " + m[1]; }],
    [/^(Metall|Stein|Form|Fassung|Grösse|Ringgrösse|Länge|Buchstabe|Name|Variante|Steinbreite|Zwischensumme|Versand|Total|Zahlung|Telefon|E-Mail): (.+)$/, function (m) { return {"Metall": "Metal", "Stein": "Stone", "Form": "Shape", "Fassung": "Setting", "Grösse": "Size", "Ringgrösse": "Ring size", "Länge": "Length", "Buchstabe": "Letter", "Name": "Name", "Variante": "Variant", "Steinbreite": "Stone width", "Zwischensumme": "Subtotal", "Versand": "Shipping", "Total": "Total", "Zahlung": "Payment", "Telefon": "Phone", "E-Mail": "E-mail"}[m[1]] + ": " + tr(m[2]); }],
    [/^z\. B\. (.+)$/, function (m) { return "e.g. " + m[1]; }],
    [/^(\d+) Sets? pass(?:t|en)\.$/, function (m) { return m[1] + (m[1] === "1" ? " set matches." : " sets match."); }],
    [/^(\d+) Stücke? pass(?:t|en)\.$/, function (m) { return m[1] + (m[1] === "1" ? " piece matches." : " pieces match."); }],
    [/^Runde Steine von 0,25 bis 3 Karat.*$/, function () { return "Round stones from 0.25 to 3 carat to the same scale, 4.1 to 9.4 millimetres in diameter"; }],
    [/^je ([\d,.]+) ct \(Paar(?:, zusammen ([\d,.]+) ct)?\)$/, function (m) { return m[1] + " ct each (pair" + (m[2] ? ", " + m[2] + " ct in total" : "") + ")"; }],
    [/^(Merkliste|Warenkorb), (\d+) Stücke?$/, function (m) { var n = +m[2]; return (m[1] === "Merkliste" ? "Wishlist" : "Basket") + ", " + n + (n === 1 ? " piece" : " pieces"); }],
    [/^(A–Z und 0–9, max\. )(\d+)$/, function (m) { return "A–Z and 0–9, max. " + m[2] + " characters"; }],
    [/^für CHF (\d+) gibt es noch kein Stück\. Das günstigste kostet ab CHF (\d+)\.$/i, function (m) { return "There is no piece for CHF " + m[1] + " yet. The cheapest costs from CHF " + m[2] + "."; }]
  ];
  /* Texte der Seiten mit «?l=» (seitentexte.tsv): ganzer Text, «2. Schritt: Zusatz» oder Aufzählung mit Komma; null = nicht dabei */
  function seite(L, s) {
    function hat(x) { return Object.prototype.hasOwnProperty.call(L, x); }
    if (hat(s)) return L[s];
    var m = /^(\d\. )([^:]+)(?:: (.+))?$/.exec(s);
    if (m && hat(m[2]) || m && tr1(m[2]) !== null) return m[1] + (hat(m[2]) ? L[m[2]] : tr1(m[2])) + (m[3] ? ": " + (hat(m[3]) ? L[m[3]] : m[3]) : "");
    if ((m = /^Filter( \(\d+\))$/.exec(s))) return L.Filter + m[1];
    if ((m = /^Kopieren hat nicht geklappt\. Link: (.+)$/.exec(s))) return "Copying did not work. Link: " + m[1];
    if ((m = /^(\d+) mm breit$/.exec(s))) return m[1] + " mm wide";
    var t = s.split(", "), dabei = false;
    if (t.length < 2 || t.length > 6) return null;
    var neu = t.map(function (x, k) {
      var y = hat(x) ? L[x] : /^\d+ mm breit$/.test(x) ? seite(L, x) : null; if (y !== null) dabei = true; else y = tr1(x, k > 0);
      return y === null ? x : k ? y.charAt(0).toLowerCase() + y.slice(1) : y;
    });
    return dabei ? neu.join(", ") : null;
  }
  function tr1(s, teil) {   // ein Text ohne Rand-Leerraum; null = unverändert; teil: Stück hinter « · », nicht gross schreiben
    if (!s) return null;
    if (typeof window !== "undefined" && window.SWICE_SEITEN) { var w = seite(window.SWICE_SEITEN, s); if (w !== null) return w; }
    if (Object.prototype.hasOwnProperty.call(EXAKT, s)) return EXAKT[s];
    var i, m, r;
    for (i = 0; i < MUSTER.length; i++) if ((m = MUSTER[i][0].exec(s))) return MUSTER[i][1](m);
    if (/ · /.test(s)) { var teile = s.split(" · "), neu = teile.map(function (x, k) { var y = tr1(x, k > 0); return y === null ? x : y; }); r = neu.join(" · "); return r === s ? null : r; }
    if (!TAB) TAB = mk();
    if (!/[A-Za-zäöüÄÖÜß]{2}/.test(s)) return null;
    r = ersetze(ersetze(s, TAB), PHRASEN);
    if (r === s) return null;
    r = r.replace(/, shape ([A-Z])/g, function (m, c) { return ", shape " + c.toLowerCase(); });
    return teil ? r : gross(r, s);
  }
  function tr(s) { var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), t = m[2], r = tr1(t); return (r === null ? s : m[1] + r + m[3]).replace(/(\d),(\d{1,2})(?!\d)/g, "$1.$2"); }   // Englisch: Dezimalpunkt
  return { tr: tr, tr1: tr1, setProdukte: function (p) { PROD = p; TAB = null; } };
})();

ENX.setProdukte({"Solitär-Ohrstecker":"Solitaire stud earrings","Halo-Ohrstecker":"Halo stud earrings","Solitär-Ohrhänger":"Solitaire drop earrings","Halo-Ring":"Halo ring","Solitärring Oval":"Oval solitaire ring","Memoire-Ring":"Eternity ring","Herrenring Pavé":"Men's pavé ring","Solitär-Anhänger":"Solitaire pendant","Tennisarmband":"Tennis bracelet","Tenniskette":"Tennis necklace","Labordiamant-Solitär-Ohrstecker 14K":"Lab-grown diamond solitaire stud earrings 14K","Labordiamant-Solitär-Ohrstecker 9K":"Lab-grown diamond solitaire stud earrings 9K","Labordiamant-Ring Smaragdschliff 14K":"Emerald-cut lab-grown diamond ring, 14K","Labordiamant-Anhänger Zarge 45 cm":"Lab-grown diamond bezel pendant 45 cm","Labordiamant-Anhänger Bogen 1 ct":"Lab-grown diamond arc pendant, 1 ct","Labordiamant-Tennisarmband":"Lab-grown diamond tennis bracelet","Labordiamant-Anhänger Zarge":"Lab-grown diamond bezel pendant","Cuban-Kette Pavé":"Pavé Cuban link chain","Cuban-Armband Pavé vergoldet":"Gold-plated pavé Cuban link bracelet","Cuban-Kette Pavé 12 mm vergoldet":"Gold-plated pavé Cuban link chain 12 mm","Cuban-Armband Pavé 12 mm":"Pavé Cuban link bracelet 12 mm","Tenniskette Herren":"Men's tennis necklace","Tennisarmband Herren":"Men's tennis bracelet","Herrenring Carré":"Carré men’s ring","Herrenring 3 ct vergoldet":"Gold-plated men's ring 3 ct","Herrenring 2 ct vergoldet":"Gold-plated men's ring 2 ct","Herrenring mit Steinreihen":"Men's ring with rows of stones","Memoire-Ring Noir":"Eternity ring Noir","Tennisarmband Noir":"Tennis bracelet Noir","Hamsa-Anhänger":"Hamsa pendant","Namens-Anhänger":"Name pendant","Tennisarmband Herz":"Heart tennis bracelet","Halo-Ohrstecker Prinzessschliff":"Princess-cut halo stud earrings","Halo-Ring Kissenschliff":"Cushion-cut halo ring","Blüten-Anhänger":"Blossom pendant","Sonnenblumen-Anhänger":"Sunflower pendant","Sonnenblumen-Ohrstecker":"Sunflower stud earrings","Halo-Ohrstecker Kissenschliff":"Cushion-cut halo stud earrings","Zargen-Ohrstecker":"Bezel stud earrings","Vintage-Ohrhänger":"Vintage drop earrings","Klappcreolen Halo":"Hinged halo hoop earrings","Trilogie-Anhänger":"Trilogy pendant","Buchstaben-Anhänger":"Letter pendant","Knoten-Ohrhänger":"Knot drop earrings","Lotus-Ring":"Lotus ring","Stapelring-Set Krone und Herz":"Stacking ring set Crown and Heart","Tennisarmband Tropfen":"Teardrop tennis bracelet","Halo-Ring Azur":"Halo ring Azure","Creolen Pavé gross":"Large pavé hoop earrings","Tennisarmband vergoldet":"Gold-plated tennis bracelet","Solitär-Ohrstecker mit synthetischem Rubin":"Solitaire stud earrings with synthetic ruby","Halo-Ohrstecker Oval mit synthetischem Smaragd":"Oval halo stud earrings with synthetic emerald","Halo-Ohrstecker Oval mit synthetischem Rubin":"Oval halo stud earrings with synthetic ruby","Halo-Ohrstecker Oval mit synthetischem Saphir":"Oval halo stud earrings with synthetic sapphire","Solitär-Ohrstecker Moissanit farbig":"Coloured moissanite solitaire stud earrings","Anhänger Prinzess mit synthetischem Smaragd":"Princess-cut pendant with synthetic emerald"});
(function () {
  function m(n) { var e = document.querySelector("meta[name=" + n + "]"); return e ? e.content : ""; }
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/, ATTR = ["aria-label", "placeholder", "title", "alt"];
  window.SWICE_T = ENX.tr;   // «Auswahl als Text kopieren» (seite.js)
  // Produktseite (<base> = konfigurator/): Karten und Verweise auf Produkte und Infoseiten bleiben in dieser Sprache; Bilder, Shop, Recht bleiben auf der Wurzel
  function weg(el) { if (el.nodeName !== "A" || el.closest(".sw-sprache") || !m("swice-en-name")) return; var h = el.getAttribute("href"), n = h && h.replace(/^\.\.\/(produkt|info)\//, "../en/$1/"); if (n && n !== h) el.setAttribute("href", n); }
  function fest(el) { return el.closest && el.closest(window.SWICE_KORBSEITE ? "head, pre" : "h1, .lead, .lang, .prototyp, head"); }
  function text(n) { var p = n.parentNode; if (!p || SKIP.test(p.nodeName) || fest(p)) return; var v = ENX.tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  function attr(el) { if (!el.getAttribute || fest(el)) return; for (var i = 0; i < ATTR.length; i++) { var a = el.getAttribute(ATTR[i]); if (a) { var v = ENX.tr(a); if (v !== a) el.setAttribute(ATTR[i], v); } } }
  function alles(w) {
    if (w.nodeType === 3) { text(w); return; } if (w.nodeType !== 1 || SKIP.test(w.nodeName)) return;
    weg(w); attr(w); for (var c = w.firstChild; c; c = c.nextSibling) alles(c);
  }
  function titel() { var h = document.querySelector("h1"), l = document.querySelector(".lead"); if (h && m("swice-en-name") && h.textContent !== m("swice-en-name")) h.textContent = m("swice-en-name"); if (l && m("swice-en-text") && l.textContent !== m("swice-en-text")) l.textContent = m("swice-en-text"); }
  function los() {
    titel(); alles(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (r) { if (r.type === "childList") for (var i = 0; i < r.addedNodes.length; i++) alles(r.addedNodes[i]); else if (r.type === "characterData") text(r.target); else { weg(r.target); attr(r.target); } });
      titel();
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR.concat("href") });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", los); else los();
})();
