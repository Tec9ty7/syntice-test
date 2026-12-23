/* Französische Vorschau (erzeugt von Recherche/produktseiten_fr_bauen.js, nicht von Hand ändern).
   seite.js schreibt Titel und Kurztext deutsch; hier wieder französisch (Texte stehen in den meta-Tags der Seite). Alles, was die deutschen Skripte
   später in die Seite schreiben (Auswahl, Preise, Hinweise, Karten, Warenkorb-Zahl), übersetzt der Übersetzer unten: erst einmal alles, danach bei jeder Änderung. */

/* Übersetzer Deutsch -> Französisch (vous) für die französische Vorschau der Produktseiten.
   Quelle für zwei Verwendungen: produktseiten_fr_bauen.js (feste Teile der Seite beim Bauen) und Website/fr/fr.js (Texte, die seite.js, seite-2.js,
   karte.js und swice.js erst im Browser schreiben). Die deutschen Skripte werden nicht verändert.
   Aufbau: 1. genaue Sätze (EXAKT), 2. Muster (MUSTER), 3. Ausdrücke und Wörter in Texten (PHRASEN, nach Länge). Produktnamen kommen aus dem Bau (FRX.produkte).
   Regeln: Moissanit nie «diamant» (ausser «taille équivalente diamant»); Labordiamant = «diamant de laboratoire»; Farbsteine «synthétique». */
var FRX = (function () {
  "use strict";
  var EXAKT = {
    "hier ca. 17 mm = Grösse 54": "ici env. 17 mm = taille 54",
    "Länge in mm = Ringgrösse": "longueur en mm = taille",
    "Ring liegt flach auf einem Lineal, gemessen wird der Innendurchmesser von Innenkante zu Innenkante": "Bague posée à plat sur une règle : on mesure le diamètre intérieur, d’un bord intérieur à l’autre",
    "Papierstreifen liegt um den Finger; die Länge bis zur Markierung ist der Umfang und damit die Ringgrösse": "Bande de papier autour du doigt : la longueur jusqu’à la marque est la circonférence et donc la taille",
    "Runde Steine von 0,25 bis 3 Karat im gleichen Massstab, 4,1 bis 9,4 Millimeter Durchmesser": "Pierres rondes de 0,25 à 3 carats à la même échelle, de 4,1 à 9,4 millimètres de diamètre",
    "Seitenansicht eines geschliffenen Steins mit Tafel, Krone, Rundiste, Pavillon und Spitze": "Vue de profil d’une pierre taillée avec table, couronne, rondiste, pavillon et pointe",
    "Kreise für die Ringgrössen 46 bis 66": "Cercles pour les tailles 46 à 66",
    "Messstreifen mit Skala von 45 bis 68 Millimeter": "Bande de mesure graduée de 45 à 68 millimètres",
    "je Ohrhänger, als Diamantgrösse": "par boucle, équivalent diamant",
    "Dazu haben wir nichts. Stell eine Antwort auf «Egal».": "Aucune pièce ne correspond. Remettez une question sur «Peu importe».",
    "Kein Set in diesem Budget. Am nächsten liegen:": "Aucun duo dans ce budget. Les plus proches :",
    "Dazu gibt es kein Set. Diese Sets gibt es:": "Aucun duo pour ce choix. Voici nos duos :",
    "Über deinem Budget": "Au-dessus de votre budget",
    "Unter deinem Budget": "En dessous de votre budget",
    "Andere Auswahl": "Hors de votre sélection",
    "Trauringe ansehen": "Voir les alliances",
    "Zweimal bestellen – je ein Anfangsbuchstabe.": "À commander deux fois – une initiale chacun.",
    "Bitte gib zuerst einen Namen ein.": "Veuillez d'abord saisir un nom.",
    "Bitte gib zuerst einen Buchstaben ein.": "Veuillez d'abord saisir une lettre.",
    "Brillaure – meine Auswahl": "Brillaure – ma sélection",
    "Richtpreis": "Prix indicatif",
    "unverbindlich": "sans engagement",
    "Preis: auf Anfrage": "Prix : sur demande",
    "Laborgezüchtete Diamanten.": "Diamants cultivés en laboratoire.",
    // Kopf, Menü, Fuss
    "Zum Inhalt": "Aller au contenu",
    "Testfassung – es kann noch nichts bestellt werden.": "Version de test – aucune commande n'est encore possible.",
    "Verlobungsringe": "Bagues de fiançailles", "Trauringe": "Alliances", "Schmuck": "Bijoux", "Steinkunde": "Guide des pierres",
    "Warenkorb": "Panier", "Brillaure Startseite": "Brillaure, page d'accueil", "Hauptmenü": "Menu principal",
    "Suchen, Merkliste, Warenkorb": "Recherche, favoris, panier", "Suchen": "Rechercher", "Merkliste": "Favoris",
    "Kollektion": "Collection", "Ringe": "Bagues", "Ohrschmuck": "Boucles d'oreilles", "Ketten und Anhänger": "Colliers et pendentifs", "Armbänder": "Bracelets",
    "Moissanit-Schmuck": "Bijoux en moissanite", "Labordiamant-Schmuck": "Bijoux en diamant de laboratoire", "Schmuck mit Farbsteinen": "Bijoux avec pierres de couleur",
    "Alle Stücke": "Toutes les pièces", "Eigenes Stück gestalten": "Créer votre propre pièce",
    "Wissen": "Savoir", "Steine vergleichen": "Comparer les pierres", "Moissanit": "Moissanite", "Laborgezüchteter Diamant": "Diamant de laboratoire",
    "Farbsteine": "Pierres de couleur", "Metalle und Vergoldung": "Métaux et plaquage or", "Fassungen": "Sertissages",
    "Hilfe": "Aide", "Fragen und Antworten": "Questions et réponses", "Ringgrösse messen": "Mesurer la taille de bague", "Pflege": "Entretien",
    "Geschenkfinder": "Idées cadeaux", "Kontakt": "Contact", "Über Brillaure": "À propos de Brillaure", "Rechtliches": "Informations légales",
    "AGB": "CGV", "Versand und Rückgabe": "Livraison et retour", "Datenschutz": "Protection des données", "Impressum": "Mentions légales",
    "Schmuck mit im Labor gezüchteten Steinen. Jeder Stein wird so benannt, wie er ist.": "Bijoux avec des pierres cultivées en laboratoire. Chaque pierre est nommée pour ce qu'elle est.",
    "Moissanit ist ein eigener Edelstein und kein Diamant. Diamanten bei Brillaure sind laborgezüchtet, Rubin, Smaragd und Saphir synthetisch.": "La moissanite est une pierre précieuse à part entière et non un diamant. Chez Brillaure, les diamants sont cultivés en laboratoire ; le rubis, l'émeraude et le saphir sont synthétiques.",
    "Moissanit ist ein eigener Edelstein und kein Diamant. Diamanten bei Brillaure sind laborgezüchtet; Rubin, Smaragd und Saphir sind synthetisch. Produkt- und Tragebilder sind mit KI oder als 3D-Rendering erstellt und so gekennzeichnet. © Brillaure": "La moissanite est une pierre précieuse à part entière et non un diamant. Chez Brillaure, les diamants sont cultivés en laboratoire ; le rubis, l'émeraude et le saphir sont synthétiques. Les images des produits et des bijoux portés sont créées avec l'IA ou en rendu 3D et signalées comme telles. © Brillaure",
    // Bild, 3D
    "In 3D ansehen": "Voir en 3D", "Drehbares Modell, lädt 2 bis 6 MB": "Modèle rotatif, charge 2 à 6 Mo", "3D-Ansicht lädt …": "Chargement de la vue 3D …", "3D-Ansicht nicht verfügbar": "Vue 3D indisponible",
    "3D-Ansicht des gewählten Stücks": "Vue 3D de la pièce choisie",
    "3D-Modell deiner Auswahl.": "Modèle 3D de votre sélection.",
    "Ziehen oder die Knöpfe zum Drehen; zoomen mit + und −, mit zwei Fingern oder mit Strg und Mausrad. Computergrafik, kein Foto.": "Faites glisser ou utilisez les boutons pour faire pivoter ; zoomez avec + et −, avec deux doigts ou avec Ctrl et la molette. Image de synthèse, pas une photo.",
    "KI-Bild": "Image IA", "3D-Bild": "Image 3D", "Labordiamant": "Diamant de laboratoire",
    "Deine Auswahl, schematisch.": "Votre sélection, schématique.", "Farben und Proportionen können abweichen.": "Les couleurs et les proportions peuvent différer.",
    "Vorschau": "Aperçu", "Produktbild": "Image du produit", "Zweite Ansicht": "Deuxième vue", "Getragen (Frau)": "Portée (femme)", "Getragen (Mann)": "Porté (homme)",
    "Bild gross": "Image agrandie", "Schliessen": "Fermer", "Varianten": "Variantes",
    "Die 3D-Ansicht ist mit KI aus einem Bild erzeugt und kann vom gelieferten Stück abweichen.": "La vue 3D est générée par IA à partir d'une image et peut différer de la pièce livrée.",
    "Die 3D-Ansicht zeigt Form und Grösse vereinfacht; Einzelheiten des Stücks weichen ab.": "La vue 3D montre la forme et la taille de façon simplifiée ; les détails de la pièce diffèrent.",
    "Für dieses Stück gibt es noch keine 3D-Ansicht.": "Il n’existe pas encore de vue 3D pour cette pièce.",
    // Auswahl und Preis
    "Deine Auswahl": "Votre sélection", "Deine Auswahl im Überblick": "Aperçu de votre sélection", "ab": "dès",
    "Lieferzeit: steht in der Auftragsbestätigung. Viele Stücke werden erst nach der Bestellung gefertigt.": "Délai de livraison : indiqué dans la confirmation de commande. De nombreuses pièces ne sont fabriquées qu'après la commande.",
    "Richtpreis, noch nicht verbindlich, zuzüglich Versand": "Prix indicatif, pas encore contraignant, frais de livraison en sus",
    "Richtpreis in CHF, noch nicht verbindlich. Der verbindliche Preis steht in der Auftragsbestätigung.": "Prix indicatif en CHF, pas encore contraignant. Le prix définitif figure dans la confirmation de commande.",
    "Preis auf Anfrage": "Prix sur demande", "Du erhältst nach der Beratung einen Kostenvoranschlag.": "Après le conseil, vous recevez un devis.",
    "In den Warenkorb": "Ajouter au panier", "Merken": "Ajouter aux favoris", "Zusammenfassung kopieren": "Copier le résumé", "Link kopieren": "Copier le lien",
    "Zur Kontaktseite": "Page de contact", "Auswahl als Text kopieren": "Copier la sélection sous forme de texte", "Link zu dieser Auswahl kopieren": "Copier le lien vers cette sélection",
    "Zusammenfassung kopiert.": "Résumé copié.", "Link kopiert.": "Lien copié.", "Kopieren nicht möglich.": "Copie impossible.",
    "Im Warenkorb.": "Dans le panier.", "Warenkorb ansehen": "Voir le panier", "Der Warenkorb lässt sich in diesem Browser nicht speichern.": "Le panier ne peut pas être enregistré dans ce navigateur.",
    "Kopiere die Zusammenfassung und schick sie uns über die Kontaktseite. Du bekommst danach einen Kostenvoranschlag.": "Copiez le résumé et envoyez-le-nous via la page de contact. Vous recevrez ensuite un devis.",
    "In dieser Ausführung nur in dieser Farbe.": "Dans cette version, uniquement dans cette couleur.",
    // Gruppen und Zeilen
    "Metall": "Métal", "Stein": "Pierre", "Stein 1": "Pierre 1", "Stein 2 (abwechselnd)": "Pierre 2 (en alternance)", "Farbe": "Couleur", "Form": "Forme", "Fassung": "Sertissage", "Steinbesatz": "Sertissage",
    "Steine": "Pierres", "Steingrösse": "Taille de la pierre", "Steinbreite": "Largeur de la pierre", "Ringgrösse": "Taille de bague", "Grösse": "Taille", "Länge": "Longueur",
    "Gliedbreite": "Largeur des maillons", "Glieder": "Maillons", "Innendurchmesser": "Diamètre intérieur", "Gravur": "Gravure", "Produkt": "Produit", "Schmuckart": "Type de bijou",
    "Zweiter Stein": "Deuxième pierre", "Farbe zweiter Stein": "Couleur de la deuxième pierre", "Keiner (einfarbig)": "Aucune (une seule couleur)", "abwechselnd gesetzt": "serties en alternance",
    "pro Stein": "par pierre", "Innenumfang in mm": "Circonférence intérieure en mm", "Moissanit: so gross wie ein Diamant dieses Gewichts": "Moissanite : même taille qu'un diamant de ce poids",
    "Vorschlag zeigen": "Voir une proposition", "Passt dazu": "À assortir", "Zuletzt angesehen": "Récemment consultées", "Noch unentschlossen?": "Encore indécis ?",
    "Budget eingeben, und wir zeigen ein Stück, das hineinpasst. Jeder Klick zeigt ein anderes.": "Indiquez un budget : nous vous montrons une pièce qui y correspond. Chaque clic en montre une autre.", "Budget in CHF (freiwillig)": "Budget en CHF (facultatif)", "z. B. 300": "p. ex. 300",
    "Text": "Texte", "Keine": "Aucune",
    "Das sichern wir zu": "Nos engagements", "Gilt für die gelistete Ausführung.": "Valable pour la version indiquée.", "Mit IGI-Bericht; die Berichtsnummer liegt vor dem Versand vor": "Avec rapport IGI ; le numéro du rapport est disponible avant l'expédition",
    // Vertrauen, Material, Pflege, Versand
    "Moissanit, kein Diamant.": "Moissanite, pas un diamant.", "Laborgezüchteter Diamant.": "Diamant de laboratoire.", "Synthetischer Rubin.": "Rubis synthétique.", "Synthetischer Smaragd.": "Émeraude synthétique.", "Synthetischer Saphir.": "Saphir synthétique.",
    "Mehr zum Stein": "En savoir plus sur la pierre", "925er Silber.": "Argent 925.", "Metalle erklärt.": "Les métaux expliqués.",
    "Lieferung in die Schweiz und nach Liechtenstein.": "Livraison en Suisse et au Liechtenstein.", "Mehr": "En savoir plus", "Mehr dazu": "En savoir plus", "Mehr zu farbigem Moissanit": "En savoir plus sur la moissanite colorée",
    "Unsicher bei der Grösse?": "Un doute sur la taille ?", "Fragen zum Stück?": "Une question sur la pièce ?", "Fragen": "Questions",
    "Material und Stein": "Matériau et pierre", "So läuft die Bestellung": "Déroulement de la commande",
    // Produktseite 22.12.2026: Daten zum Stück, Metall und Pflege, Grössenhilfe
    "Metall:": "Métal :",
    "Was wir belegen können – und was nicht": "Ce que nous pouvons prouver – et ce que nous ne pouvons pas", "Angaben des Lieferanten (noch nicht von uns geprüft)": "Indications du fournisseur (pas encore vérifiées par nous)", "Noch nicht belegt": "Pas encore prouvé",
    "Viele Stücke werden erst nach der Bestellung gefertigt. Die Lieferzeit hängt vom Stück ab. Brauchst du es zu einem bestimmten Datum, frag uns vor der Bestellung.": "Beaucoup de pièces ne sont fabriquées qu’après la commande. Le délai dépend de la pièce. Si vous en avez besoin pour une date précise, demandez-nous avant de commander.",
    "Ablauf: In den Warenkorb legen → an der Kasse «Zahlungspflichtig bestellen» → Zahlung → Bestellbestätigung per E-Mail → Fertigung und Versand.": "Déroulement : mettre au panier → « commander avec obligation de paiement » à la caisse → paiement → confirmation de commande par e-mail → fabrication et expédition.",
    "Bei Moissanit nennt «ct» die Grösse eines Diamanten gleichen Durchmessers, nicht das Gewicht des Steins.": "Pour la moissanite, « ct » indique la taille d'un diamant de même diamètre, et non le poids de la pierre.",
    "Vom Lieferanten angegeben, von uns noch nicht geprüft": "Indiqué par le fournisseur, pas encore vérifié par nous",
    "925er Silber mit einer Platinschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.": "Argent 925 avec une couche de platine. Nous clarifions l'épaisseur avec le fournisseur et l'indiquons avant la commande ; la couche s'use selon le port.",
    "Stein, Grösse und Preis bestätigen wir dir vor der Fertigung.": "Nous te confirmons la pierre, la taille et le prix avant la fabrication.",
    "Einzeln oder als Paar: auf Anfrage. Die Steinart der farbigen Steine bestätigen wir dir vor der Fertigung.": "À l’unité ou par paire : sur demande. Nous te confirmons le type des pierres colorées avant la fabrication.",
    "Steinart:": "Type de pierre :",
    "Metall:": "Métal :",
    "Steinart: Moissanit.": "Type de pierre : moissanite.", "Steinart: Laborgezüchteter Diamant.": "Type de pierre : diamant de laboratoire.", "Steinart: Synthetischer Rubin.": "Type de pierre : rubis synthétique.", "Steinart: Synthetischer Saphir.": "Type de pierre : saphir synthétique.", "Steinart: Synthetischer Smaragd.": "Type de pierre : émeraude synthétique.", "Steinart: Synthetischer Stein.": "Type de pierre : pierre synthétique.",
    "Das Bild ist ein KI-Bild, kein Foto des echten Stücks.": "L'image est générée par IA, ce n'est pas une photo de la vraie pièce.", "Das Bild ist ein 3D-Bild, kein Foto des echten Stücks.": "L'image est un rendu 3D, ce n'est pas une photo de la vraie pièce.",
    "Edelmetall-Stempel (Feingehalt und Verantwortlichkeitsmarke).": "Poinçon du métal précieux (titre et marque de responsabilité).", "Edelmetall-Stempel (Feingehalt und Verantwortlichkeitsmarke) und Schichtdicke der Vergoldung.": "Poinçon du métal précieux (titre et marque de responsabilité) et épaisseur de la dorure.", "Edelmetall-Stempel prüfen wir vor dem Verkauf.": "Nous vérifions le poinçon du métal précieux avant la vente.", "Edelmetall-Stempel und Schichtdicke der Vergoldung prüfen wir vor dem Verkauf.": "Nous vérifions le poinçon du métal précieux et l'épaisseur de la dorure avant la vente.",
    "Zertifikat: keines.": "Certificat : aucun.", "Zertifikat: Der Lieferant nennt einen IGI-Bericht; wir haben ihn noch nicht geprüft.": "Certificat : le fournisseur indique un rapport IGI ; nous ne l'avons pas encore vérifié.",
    // Produktseite 22.12.2026: Begriffe kurz erklärt (Vorschlag 6)
    "Begriffe kurz erklärt": "Les termes en bref", "Solitär": "Solitaire", "Krappen": "Griffes", "Pavé": "Pavé", "Tennis": "Tennis", "Cuban": "Cuban", "Creole": "Créole",
    "Laborgezüchtet": "Cultivé en laboratoire", "Synthetisch": "Synthétique", "ct (Karat beim Stein)": "ct (carat de la pierre)", "Vergoldet": "Plaqué or", "Platiniert": "Plaqué platine", "9K, 14K, 18K": "9K, 14K, 18K",
    "Ein einzelner Hauptstein.": "Une seule pierre principale.", "Ein Kranz kleiner Steine umgibt den Hauptstein.": "Une couronne de petites pierres entoure la pierre principale.",
    "Kleine Metallkrallen halten den Stein.": "De petites griffes en métal tiennent la pierre.", "Ein geschlossener Metallrand umfasst den Stein rundum.": "Un bord de métal fermé entoure entièrement la pierre.",
    "Kleine Steine sitzen dicht an dicht auf der Schiene oder einer Fläche.": "De petites pierres serrées les unes contre les autres sur l'anneau ou sur une surface.",
    "Ein Hauptstein mit zwei kleineren Steinen links und rechts.": "Une pierre principale avec deux pierres plus petites à gauche et à droite.",
    "Eine durchgehende Reihe einzeln gefasster Steine.": "Une rangée continue de pierres serties une à une.", "Kette aus flachen, eng ineinandergreifenden Gliedern.": "Chaîne à maillons plats étroitement imbriqués.",
    "Ohrring in Form eines Rings.": "Boucle d'oreille en forme d'anneau.",
    "Ein eigener Edelstein aus Siliziumkarbid, im Labor gezüchtet, kein Diamant.": "Une pierre précieuse à part entière en carbure de silicium, cultivée en laboratoire, pas un diamant.",
    "Der Diamant ist im Labor gewachsen, nicht in einer Mine abgebaut.": "Le diamant a été cultivé en laboratoire, il n'a pas été extrait d'une mine.",
    "Der Stein ist im Labor gezüchtet, nicht in der Natur gewachsen.": "La pierre a été cultivée en laboratoire, elle ne s'est pas formée dans la nature.",
    "Gewicht eines Steins, 1 ct = 0,2 g.": "Poids d'une pierre, 1 ct = 0,2 g.",
    "Gewicht eines Steins, 1 ct = 0,2 g. Bei Moissanit nennt es die Grösse eines Diamanten dieses Gewichts.": "Poids d'une pierre, 1 ct = 0,2 g. Pour la moissanite, il indique la taille d'un diamant de ce poids.",
    "Sterlingsilber: 925 von 1000 Teilen sind Silber.": "Argent sterling : 925 parties sur 1000 sont de l'argent.", "925er Silber mit einer Goldschicht.": "Argent 925 recouvert d'une couche d'or.",
    "925er Silber mit einer Platinschicht.": "Argent 925 recouvert d'une couche de platine.", "Goldanteil des Metalls: 375, 585 bzw. 750 von 1000 Teilen.": "Teneur en or du métal : 375, 585 ou 750 parties sur 1000.",
    "Daten zum Stück": "Caractéristiques de la pièce", "Kettenlänge": "Longueur de la chaîne", "Zum Stein": "La pierre", "Metall und Pflege": "Métal et entretien", "Grösse finden": "Trouver votre taille",
    "Bei Moissanit nennt «ct» die Grösse eines Diamanten dieses Gewichts, nicht das Gewicht des Steins.": "Pour la moissanite, « ct » indique la taille d'un diamant de ce poids, et non le poids de la pierre.",
    "Vergoldetes Silber (Vermeil):": "Argent 925 plaqué or (vermeil) :", "925er Silber mit einer Goldschicht. Die Schichtdicke bestätigen wir dir schriftlich vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.": "Argent 925 recouvert d'une couche d'or. Nous vous confirmons l'épaisseur de la couche par écrit avant la commande ; la couche s'use selon la façon de porter le bijou.",
    "Weiss beschichtetes Silber:": "Argent 925 à revêtement blanc :", "925er Silber mit einer weissen Edelmetallschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.": "Argent 925 recouvert d'une couche blanche de métal précieux. Nous clarifions l'épaisseur de la couche avec le fournisseur et l'indiquons avant la commande ; la couche s'use selon la façon de porter le bijou.",
    "Edelmetall-Stempel (Feingehalt und eigene Verantwortlichkeitsmarke, noch nicht eingetragen).": "Poinçon du métal précieux (titre et propre marque de responsabilité, pas encore enregistrée).", "Edelmetall-Stempel (Feingehalt und eigene Verantwortlichkeitsmarke, noch nicht eingetragen) und Schichtdicke der Vergoldung.": "Poinçon du métal précieux (titre et propre marque de responsabilité, pas encore enregistrée) et épaisseur de la dorure.",
    "Vergoldetes Silber:": "Argent 925 plaqué or :", "925er Silber mit einer Goldschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung; die Schicht nutzt sich je nach Tragen ab.": "Argent 925 recouvert d'une couche d'or. Nous clarifions l'épaisseur de la couche avec le fournisseur et l'indiquons avant la commande ; la couche s'use selon la façon de porter le bijou.",
    "Platiniertes Silber:": "Argent 925 plaqué platine :", "925er Silber mit einer Platinschicht. Die Schichtdicke klären wir mit dem Lieferanten und nennen sie vor der Bestellung.": "Argent 925 recouvert d'une couche de platine. Nous clarifions l'épaisseur de la couche avec le fournisseur et l'indiquons avant la commande.",
    "Laborgezüchteter Diamant:": "Diamant de laboratoire :", "Synthetischer Rubin:": "Rubis synthétique :", "Synthetischer Saphir:": "Saphir synthétique :", "Synthetischer Smaragd:": "Émeraude synthétique :", "Moissanit:": "Moissanite :",
    "Kohlenstoff wie ein Diamant aus der Mine, im Labor gewachsen. Härte 10.": "Du carbone, comme un diamant de mine, cultivé en laboratoire. Dureté 10.",
    "roter Korund, im Labor gezüchtet. Härte 9, robust für jeden Tag.": "corindon rouge cultivé en laboratoire. Dureté 9, robuste au quotidien.",
    "blauer Korund, im Labor gezüchtet. Härte 9, robust für jeden Tag.": "corindon bleu cultivé en laboratoire. Dureté 9, robuste au quotidien.",
    "grüner Beryll, im Labor gezüchtet. Härte 7½–8, etwas empfindlicher: vor Schlägen, Hitze und Ultraschallbad schützen.": "béryl vert cultivé en laboratoire. Dureté 7½–8, un peu plus sensible : à protéger des chocs, de la chaleur et du bain à ultrasons.",
    "ein eigener Edelstein aus Siliziumkarbid, im Labor gezüchtet, kein Diamant. Härte 9¼, viel farbiges Feuer.": "une pierre précieuse à part entière en carbure de silicium, cultivée en laboratoire, pas un diamant. Dureté 9¼, beaucoup de feu coloré.",
    "925er Silber:": "Argent 925 :", "Sterlingsilber. Kann mit der Zeit dunkel anlaufen; ein Silberputztuch entfernt das.": "Argent sterling. Peut ternir avec le temps ; un chiffon à polir l'enlève.",
    "Vergoldet oder platiniert:": "Plaqué or ou plaqué platine :", "925er Silber mit einer dünnen Edelmetallschicht. Die Schicht nutzt sich je nach Tragen ab.": "Argent 925 avec une fine couche de métal précieux. La couche s'use selon la façon de le porter.",
    "Massives Gold:": "Or massif :", "Die Karat-Zahl nennt den Goldanteil (9K = 375, 14K = 585, 18K = 750 von 1000). Läuft kaum an; bei Weissgold kann die Rhodinierung mit der Zeit nachlassen.": "Le nombre de carats indique la teneur en or (9 K = 375, 14 K = 585, 18 K = 750 sur 1000). Ne ternit guère ; sur l'or blanc, le rhodiage peut s'estomper avec le temps.",
    "Platin:": "Platine :", "weiss, schwer und sehr beständig.": "blanc, lourd et très résistant.", "Fassungen erklärt": "Sertissages expliqués",
    "Mit einem feuchten, weichen Tuch abwischen. Perlen nicht einweichen und von Parfüm fernhalten.": "Essuyer avec un chiffon doux et humide. Ne pas faire tremper les perles et les tenir à l'écart du parfum.",
    "Mit lauwarmem Wasser und einem weichen Tuch reinigen. Bei farbigen Steinen ist noch nicht belegt, ob die Farbe durchgefärbt oder beschichtet ist; darum nicht schrubben.": "Nettoyer à l'eau tiède avec un chiffon doux. Pour les pierres colorées, il n'est pas encore prouvé que la couleur soit dans la masse ou un revêtement ; ne pas frotter.",
    "Mit lauwarmem Wasser und einem weichen Tuch reinigen. Smaragd nicht erhitzen und nicht ins Ultraschallbad geben.": "Nettoyer à l'eau tiède avec un chiffon doux. Ne pas chauffer l'émeraude et ne pas la mettre au bain à ultrasons.",
    "Mit lauwarmem Wasser, etwas mildem Spülmittel und einer weichen Bürste reinigen.": "Nettoyer à l'eau tiède avec un peu de produit vaisselle doux et une brosse souple.",
    "Vor Sport, Putzen, Baden und Schlafen ablegen.": "Retirer avant le sport, le ménage, le bain et la nuit.", "Einzeln und trocken aufbewahren, damit nichts verkratzt.": "Ranger séparément et au sec pour éviter les rayures.",
    "Vergoldete Stücke nicht polieren und von Parfüm und Creme fernhalten.": "Ne pas polir les pièces plaquées or et les tenir à l'écart du parfum et des crèmes.", "Alle Pflegehinweise": "Tous les conseils d'entretien",
        "Viele Stücke werden erst nach der Bestellung gefertigt. Die Lieferzeit steht in der Auftragsbestätigung.": "De nombreuses pièces ne sont fabriquées qu'après la commande. Le délai de livraison figure dans la confirmation de commande.",
    "Versand CHF 9.–, kostenlos ab CHF 100.–, als Paket mit Unterschrift.": "Livraison CHF 9.–, offerte dès CHF 100.–, en colis contre signature.", "Rückgaberecht von 14 Tagen ab Zustellung.": "Droit de retour de 14 jours à compter de la livraison.", "Versand und Rückgabe im Einzelnen": "Livraison et retour en détail",
    "Ablauf: In den Warenkorb legen → an der Kasse «Zahlungspflichtig bestellen» → Zahlung → Bestellbestätigung per E-Mail → Fertigung und Versand. Die Lieferzeit steht in der Auftragsbestätigung.": "Déroulement : mettre au panier → « commander avec obligation de paiement » à la caisse → paiement → confirmation de commande par e-mail → fabrication et expédition. Le délai de livraison figure dans la confirmation de commande.",
    "In dieser Ausführung nur in dieser Farbe": "Dans cette version, uniquement dans cette couleur",
    // Hinweise aus produkte.js
    "Weitere Grössen auf Anfrage.": "Autres tailles sur demande.", "Weitere Längen auf Anfrage.": "Autres longueurs sur demande.",
    "Farbe: Ob sie durchgefärbt oder beschichtet ist, ist noch nicht belegt.": "Couleur : il n'est pas encore établi si elle est teintée dans la masse ou revêtue.",
    "Andere Längen und Breiten auf Anfrage.": "Autres longueurs et largeurs sur demande.",
    "Weitere Steingrössen (0,3 bis 5 ct) und Goldfarben auf Anfrage.": "Autres tailles de pierre (0,3 à 5 ct) et couleurs d'or sur demande.",
    "Dieses Stück gibt es mit 3 ct. Ringgrösse auf Anfrage.": "Cette pièce existe en 3 ct. Taille de bague sur demande.",
    "Gesamtgewicht laut Werkstatt 1 bis 3 ct. Welches Gewicht du zu welchem Preis erhältst, bestätigen wir dir vor der Fertigung. Länge auf Anfrage.": "Poids total selon l'atelier : 1 à 3 ct. Avant la fabrication, nous vous confirmons quel poids correspond à quel prix. Longueur sur demande.",
    "Nicht jede Breite gibt es in jeder Farbe: 8 mm nur Silber, 10 mm nur platiniert, 16 mm nicht in Silber.": "Toutes les largeurs n'existent pas dans toutes les couleurs : 8 mm uniquement en argent, 10 mm uniquement platiné, 16 mm pas en argent.",
    "Vier Breiten; die genauen Masse nennen wir auf Anfrage.": "Quatre largeurs ; les dimensions exactes sont communiquées sur demande.", "Ringgrösse auf Anfrage.": "Taille de bague sur demande.",
    "Vergoldete Ausführung auf Anfrage.": "Version plaquée or sur demande.", "Art der Perlen auf Anfrage.": "Type de perles sur demande.",
    "Steingrösse 1 ct oder 2 ct; sie steht in der Auftragsbestätigung.": "Taille de pierre 1 ct ou 2 ct ; elle figure dans la confirmation de commande.",
    "Einzeln oder als Paar: auf Anfrage. Die Steinart der farbigen Steine bestätigt die Werkstatt noch.": "À l’unité ou par paire : sur demande. L’atelier doit encore confirmer le type des pierres colorées.",
    "Grösse laut Werkstatt anpassbar.": "Taille ajustable selon l'atelier.", "Nur in dieser Grösse erhältlich.": "Disponible uniquement dans cette taille.", "Zwei weitere Grössen auf Anfrage.": "Deux autres tailles sur demande.",
    "Steinart, Grösse und Preis bestätigt die Werkstatt noch.": "L'atelier doit encore confirmer le type de pierre, la taille et le prix.",
    "Die Werkstatt bestätigt noch, ob der Stein durchgefärbt oder farbig beschichtet ist.": "L’atelier doit encore confirmer si la pierre est colorée dans la masse ou revêtue.",
    "Steingewicht": "Poids de la pierre", "Ausführung": "Version", "Reinheit": "Pureté", "gesamt je Stück laut Werkstatt": "total par pièce selon l'atelier", "gesamt laut Werkstatt": "total selon l'atelier",
    "laut Werkstatt": "selon l'atelier", "Innenumfang in mm (Schweizer Grösse), in Klammern die Hongkonger Grösse der Werkstatt; ungefähr umgerechnet": "Circonférence intérieure en mm (taille suisse), taille de Hong Kong de l’atelier entre parenthèses ; conversion approximative", "Innenumfang in mm (Schweizer Grösse), in Klammern die US-Grösse": "Circonférence intérieure en mm (taille suisse), taille US entre parenthèses", "Innenumfang in mm (Schweizer Grösse), in Klammern der Innendurchmesser": "Circonférence intérieure en mm (taille suisse), diamètre intérieur entre parenthèses", "US-Grösse wie bei der Werkstatt, Innenumfang in mm": "Taille US comme chez l'atelier, circonférence intérieure en mm", "HK-Grösse wie bei der Werkstatt": "Taille HK comme chez l'atelier",
    "Innendurchmesser wie bei der Werkstatt": "Diamètre intérieur comme chez l'atelier",
    // Farben und Bauteile
    "farblos": "incolore", "blau": "bleu", "violett": "violet", "rosa": "rose", "pink": "rose vif", "gelb": "jaune", "grün": "vert", "rot": "rouge", "schwarz": "noir",
    "Rund": "Rond", "Oval": "Ovale", "Prinzess": "Princesse", "Kissen": "Coussin", "Smaragdschliff": "Taille émeraude", "Achteck": "Octogonale", "Radiant": "Radiant", "Tropfen": "Poire", "Marquise": "Marquise", "Herz": "Cœur", "Trillion": "Trillion",
    // Warenkorb und Kasse
    "Kasse": "Paiement",
    "Dein Warenkorb ist leer.": "Votre panier est vide.",
    "Zur Kollektion": "Voir la collection",
    "Entfernen": "Retirer",
    "← Weiter stöbern": "← Continuer à explorer",
    "Zusammenfassung": "Récapitulatif",
    "Zwischensumme (": "Sous-total (",
    "Versand": "Livraison",
    "kostenlos": "gratuite",
    "Versand CHF 9.–, kostenlos ab CHF 100.– Zwischensumme, als Paket mit Unterschrift (nur Schweiz und Liechtenstein).": "Livraison CHF 9.–, gratuite dès CHF 100.– de sous-total, en colis contre signature (uniquement Suisse et Liechtenstein).",
    "Mindestens ein Stück hat noch keinen Preis und ist im Total nicht enthalten.": "Au moins une pièce n'a pas encore de prix et n'est pas comprise dans le total.",
    "Zur Kasse": "Passer au paiement",
    "Die Kasse ist ein Entwurf: Du kannst sie ansehen, aber es kann noch nichts bestellt oder bezahlt werden. Preise sind Richtpreise und noch nicht verbindlich.": "La page de paiement est un projet : vous pouvez la consulter, mais rien ne peut encore être commandé ni payé. Les prix sont indicatifs et pas encore fermes.",
    "Der Warenkorb liegt nur in diesem Browser; es wird nichts übertragen.": "Le panier est enregistré uniquement dans ce navigateur ; rien n'est transmis.",
    "Kopiert.": "Copié.",
    "Kopieren nicht möglich.": "Copie impossible.",
    "Mindestens ein Stück im Warenkorb hat noch keinen Preis. Solche Stücke lassen sich noch nicht bestellen.": "Au moins une pièce du panier n'a pas encore de prix. Ces pièces ne peuvent pas encore être commandées.",
    "Zum Warenkorb": "Voir le panier",
    "Entwurf.": "Projet.",
    "Die Kasse ist noch nicht offen. Du kannst das Formular ausprobieren; es wird nichts übertragen, nichts gespeichert und nichts bestellt.": "Le paiement n'est pas encore ouvert. Vous pouvez essayer le formulaire ; rien n'est transmis, enregistré ni commandé.",
    "Felder mit": "Les champs marqués",
    "sind nötig.": "sont obligatoires.",
    "1. Kontakt": "1. Contact",
    "E-Mail-Adresse": "Adresse e-mail",
    "Telefon für Rückfragen zur Lieferung (freiwillig)": "Téléphone pour les questions sur la livraison (facultatif)",
    "An diese Adresse kommen Bestellbestätigung und Sendungsnummer. Keine Werbung ohne deine Einwilligung.": "La confirmation de commande et le numéro de suivi sont envoyés à cette adresse. Aucune publicité sans votre accord.",
    "2. Lieferadresse": "2. Adresse de livraison",
    "Vorname": "Prénom",
    "Nachname": "Nom",
    "Strasse und Nummer": "Rue et numéro",
    "Adresszusatz (freiwillig)": "Complément d'adresse (facultatif)",
    "PLZ": "NPA",
    "Ort": "Localité",
    "Land": "Pays",
    "Schweiz": "Suisse",
    "Rechnungsadresse weicht ab": "Adresse de facturation différente",
    "Rechnungsadresse": "Adresse de facturation",
    "3. Versand": "3. Livraison",
    "Versand mit der Post": "Envoi par la Poste",
    "CHF 9.–, kostenlos ab CHF 100.– Zwischensumme. Paket mit Unterschrift, ab CHF 1’500.– zusätzlich versichert.": "CHF 9.–, gratuite dès CHF 100.– de sous-total. Colis contre signature, assuré en plus dès CHF 1’500.–.",
    "Lieferung in die EU:": "Livraison dans l'UE :",
    "Preis hängt von der Länge des Namens ab.": "Le prix dépend de la longueur du prénom.",
    "Viele Stücke werden erst nach der Bestellung gefertigt. Die Lieferzeit hängt vom Stück ab. Brauchst du es zu einem bestimmten Datum, frag uns vor der Bestellung. Einzelheiten:": "Beaucoup de pièces ne sont fabriquées qu'après la commande. Le délai de livraison dépend de la pièce. Si vous en avez besoin pour une date précise, demandez-nous avant de commander. Détails :",
    "4. Zahlung": "4. Paiement",
    "Du bestätigst die Zahlung in deiner TWINT-App.": "Vous confirmez le paiement dans votre application TWINT.",
    "Kredit- oder Debitkarte": "Carte de crédit ou de débit",
    "Die Kartendaten gibst du beim Zahlungsanbieter ein, nicht bei Brillaure.": "Vous saisissez les données de la carte chez le prestataire de paiement, pas chez Brillaure.",
    "Vorauskasse (Banküberweisung)": "Paiement d'avance (virement bancaire)",
    "Fertigung bzw. Versand nach Zahlungseingang.": "Fabrication ou envoi après réception du paiement.",
    "Bezahlt wird erst nach dem Klick auf «Zahlungspflichtig bestellen». Brillaure sieht und speichert keine Kartendaten.": "Le paiement n'a lieu qu'après avoir cliqué sur « Commander avec obligation de paiement ». Brillaure ne voit ni n'enregistre aucune donnée de carte.",
    "5. Bemerkung": "5. Remarque",
    "Nachricht zur Bestellung (freiwillig)": "Message concernant la commande (facultatif)",
    "Deine Bestellung": "Votre commande",
    "auf Anfrage": "sur demande",
    "noch offen": "à préciser",
    "Preise in Schweizer Franken.": "Prix en francs suisses.",
    "Preise in Schweizer Franken. Die Preise sind noch Richtpreise und nicht verbindlich.": "Prix en francs suisses. Les prix sont encore indicatifs et sans engagement.",
    "Warenkorb ändern": "Modifier le panier",
    "Ich habe die": "J'ai lu les",
    "und die Regeln zu": "et les règles sur",
    "gelesen und bin": "et je les",
    "einverstanden.": "accepte.",
    "Wie wir deine Angaben verwenden, steht in der": "L'utilisation de vos données est expliquée dans la",
    "Datenschutzerklärung": "déclaration de protection des données",
    ". Für dich angefertigte Stücke (Gravur, Name, Sondergrösse) sind von der Rückgabe ausgenommen.": ". Les pièces fabriquées pour vous (gravure, nom, taille spéciale) sont exclues du retour.",
    "Zahlungspflichtig bestellen": "Commander avec obligation de paiement",
    "Bestellung prüfen (Entwurf)": "Vérifier la commande (projet)",
    "Bitte ausfüllen.": "Veuillez remplir ce champ.",
    "Bitte eine gültige E-Mail-Adresse eingeben.": "Veuillez saisir une adresse e-mail valable.",
    "Bitte eine vierstellige Postleitzahl eingeben.": "Veuillez saisir un NPA à quatre chiffres.",
    "Bitte eine gültige E-Mail-Adresse eingeben, z. B. name@example.ch.": "Veuillez saisir une adresse e-mail valable, p. ex. nom@exemple.ch.",
    "Bitte eine gültige Telefonnummer eingeben: nur Ziffern, Leerzeichen und +.": "Veuillez saisir un numéro de téléphone valable : chiffres, espaces et + uniquement.",
    "Buchstabe oder Name": "Lettre ou prénom",
    "Bitte bestätigen, sonst kann nicht bestellt werden.": "Veuillez confirmer, sinon la commande n'est pas possible.",
    "Bitte prüfen.": "Veuillez vérifier.",
    "Bitte die markierten Felder prüfen.": "Veuillez vérifier les champs signalés.",
    "Die Zahlung ist noch nicht angeschlossen.": "Le paiement n'est pas encore raccordé.",
    "So sähe deine Bestellung aus": "Voici à quoi ressemblerait votre commande",
    "Es wurde": "Pour l'instant,",
    "nichts gesendet, nichts gespeichert und nichts bestellt": "rien n'a été envoyé, enregistré ni commandé",
    ". Sobald die Kasse offen ist, folgt hier die Zahlung und danach die Bestellbestätigung per E-Mail.": ". Dès que le paiement sera ouvert, il suivra ici, puis la confirmation de commande par e-mail.",
    "Zurück zum Warenkorb": "Retour au panier", "Zurück zum Formular": "Retour au formulaire",
    "Bestellübersicht": "Aperçu de la commande",
    "Brillaure – mein Warenkorb": "Brillaure – mon panier",
    "BESTELLUNG (Entwurf – nicht gesendet)": "COMMANDE (projet – non envoyée)",
    "Lieferadresse:": "Adresse de livraison :",
    "Rechnungsadresse:": "Adresse de facturation :",
    "wie Lieferadresse": "identique à l'adresse de livraison",
    "Bemerkung:": "Remarque :"
  };
  // Muster mit Gruppen; Reihenfolge zählt (erstes passendes gilt)
  var GESCHL = { Moissanit: "f", Smaragd: "f", Diamant: "m", Rubin: "m", Saphir: "m" };
  var FARBE_M = { farblos: "incolore", blau: "bleu", violett: "violet", rosa: "rose", pink: "rose vif", gelb: "jaune", "grün": "vert", rot: "rouge", schwarz: "noir" };
  var FARBE_F = { farblos: "incolore", blau: "bleue", violett: "violette", rosa: "rose", pink: "rose vif", gelb: "jaune", "grün": "verte", rot: "rouge", schwarz: "noire" };
  var STEIN = { Moissanit: "moissanite", Diamant: "diamant de laboratoire", Rubin: "rubis synthétique", Smaragd: "émeraude synthétique", Saphir: "saphir synthétique" };
  var METALL = { "925er Silber": "argent 925", "925er Silber, vergoldet (Vermeil)": "argent 925 plaqué or (vermeil)", "925er Silber, vergoldet": "argent 925 plaqué or", "925er Silber, rosévergoldet (Vermeil)": "argent 925 plaqué or rose (vermeil)", "925er Silber, rosévergoldet": "argent 925 plaqué or rose", "925er Silber, weissvergoldet": "argent 925 plaqué or blanc", "925er Silber, platiniert": "argent 925 plaqué platine", "Platin": "platine" };
  ["18", "14", "10", "9"].forEach(function (k) { METALL[k + "K Gelbgold"] = "or jaune " + k + " K"; METALL[k + "K Weissgold"] = "or blanc " + k + " K"; METALL[k + "K Roségold"] = "or rose " + k + " K"; });
  var FASSUNG = { "4 Krappen": "4 griffes", "6 Krappen": "6 griffes", "Zarge": "Serti clos", "Halo": "Halo", "Trilogie": "Trilogie", "Pavé-Schiene": "Anneau pavé", "Eternity": "Eternity", "Pavé-Band, 3 Reihen": "Anneau pavé, 3 rangs",
    "Siegelring": "Chevalière", "Breites Band": "Anneau large", "Kreuz": "Croix", "Buchstabe / Name": "Lettre / prénom", "Cluster (Blume)": "Cluster (fleur)", "Rivière (Verlauf)": "Rivière (dégradé)", "Halb ausgefasst": "Serti sur la moitié",
    "Rundum ausgefasst": "Serti sur tout le tour", "Voll ausgefasst": "Entièrement serti", "Jedes zweite Glied": "Un maillon sur deux", "Nur Verschluss": "Fermoir seul" };
  var FORMEN = { "Rund": "Rond", "Oval": "Ovale", "Prinzess": "Princesse", "Kissen": "Coussin", "Smaragdschliff": "Taille émeraude", "Achteck": "Octogonale", "Tropfen": "Poire", "Herz": "Cœur" };
  var ART = { "Ohrstecker": "Puces d'oreilles", "Ring": "Bague", "Tennisarmband": "Bracelet tennis", "Tenniskette": "Collier tennis", "Anhänger": "Pendentif", "Creolen / Huggies": "Créoles / huggies", "Armreif": "Jonc", "Cuban-Kette": "Chaîne maille cubaine", "Cuban-Armband": "Bracelet maille cubaine" };
  // Ausdrücke in laufenden Texten (grosse Teile zuerst); Wortgrenzen werden beachtet
  var PHRASEN = [
    ["(Richtpreise, unverbindlich)", "(prix indicatifs, sans engagement)"],
    [", kein Foto eines echten Stücks und keiner echten Person. Form, Grösse und Steinart können abweichen.", ", pas la photo d'une pièce réelle ni d'une personne réelle. La forme, la taille et le type de pierre peuvent différer."],
    [", kein Foto eines echten Stücks. Form, Grösse und Steinart können abweichen.", ", pas la photo d'une pièce réelle. La forme, la taille et le type de pierre peuvent différer."],
    [" – kein Foto eines echten Stücks.", " – pas la photo d'une pièce réelle."], [" – Computer-Rendering, kein Foto eines echten Stücks.", " – rendu informatique, pas la photo d'une pièce réelle."],
    ["Produktbild in Gelbgold-Farbe", "Image du produit en or jaune"], ["Produktbild in Silber-/Weissgold-Farbe", "Image du produit en argent ou or blanc"], ["Produktbild in Roségold-Farbe", "Image du produit en or rose"],
    ["Produktbild (andere Metallfarbe)", "Image du produit (autre couleur de métal)"], ["Produktbild (andere Steinfarbe)", "Image du produit (autre couleur de pierre)"], ["Produktbild, Stein", "Image du produit, pierre"],
    [" – Produktbild", " – image du produit"], ["Produktbild", "Image du produit"], [" in dieser Grösse", " dans cette taille"], ["(KI-erstelltes Bild)", "(image générée par IA)"], ["(3D-Rendering)", "(rendu 3D)"], [". Gross ansehen", ". Agrandir"],
    ["Merken: ", "Ajouter aux favoris : "], ["Vorschau: Produkt ", "Aperçu : produit "], [", Metall ", ", métal "], [", Stein ", ", pierre "], [", Stein 1 ", ", pierre 1 "], [", Stein 2 (abwechselnd) ", ", pierre 2 (en alternance) "],
    [", Form ", ", forme "], [", Fassung ", ", sertissage "], [", Steinbesatz ", ", sertissage "], [", Grösse ", ", taille "], [", Ringgrösse ", ", taille de bague "], [", Steinbreite ", ", largeur de la pierre "], [", Länge ", ", longueur "],
    [", Gliedbreite ", ", largeur des maillons "], [", Innendurchmesser ", ", diamètre intérieur "], [", Text z. B. ", ", texte p. ex. "], [", Text ", ", texte "], [", Gravur ", ", gravure "], [", Steingewicht ", ", poids de la pierre "], [", Ausführung ", ", version "], [", Reinheit ", ", pureté "], [" Metallfarben", " couleurs de métal"], ["Gliedbreite", "Largeur des maillons"],
    ["runde Steine", "pierres rondes"], ["je ca.", "chacune d'env."], ["rund, je env.", "rondes, env."], ["drei Reihen rundum", "trois rangs sur tout le tour"], ["rundum", "sur tout le tour"], ["(Verlauf)", "(dégradé)"], ["ct gesamt", "ct au total"],
    ["Diamantgrösse", "taille équivalente diamant"], ["Zeichen", "caractères"], ["freiwillig, max.", "facultatif, max."], ["und", "et"], ["bis", "à"], ["ca.", "env."], ["Zoll", "pouces"],
    ["Stücke", "articles"], ["Stück", "article"], ["Moissanit", "moissanite"], ["Edelstein", "pierre précieuse"], ["Kollektion", "Collection"]
  ];
  var PROD = {};   // deutscher Produktname -> französischer Name (aus dem Bau)
  function mk() {   // Tabelle der Ausdrücke aus Daten: Steine mit Farben, Metalle, Formen, Fassungen, Arten, Produktnamen
    var t = [], k, f, g, c;
    for (k in PROD) t.push([k, PROD[k]]);
    for (k in METALL) t.push([k, METALL[k]]);
    for (k in FASSUNG) t.push([k, FASSUNG[k]]);
    for (k in ART) t.push([k, ART[k]]);
    for (k in STEIN) {
      g = GESCHL[k] === "f" ? FARBE_F : FARBE_M;
      var anz = k === "Diamant" ? "Diamant, laborgezüchtet" : (k === "Moissanit" ? "Moissanit" : k + ", synthetisch");
      for (c in g) t.push([anz + ", " + c, STEIN[k] + ", " + g[c]]);
      t.push([anz, STEIN[k]]);
    }
    for (k in FORMEN) t.push([k, FORMEN[k]]);
    t.push(["Diamant", "diamant"], ["Rubin", "rubis"], ["Saphir", "saphir"], ["Smaragd", "émeraude"], ["synthetisch", "synthétique"], ["laborgezüchtet", "de laboratoire"]);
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
    [/^Je nach Auswahl ab (CHF [\d’]+)\.$/, function (m) { return "Dès " + m[1] + " selon le choix."; }],
    [/^Zwischensumme \((\d+) Stücke?\)$/, function (m) { return "Sous-total (" + m[1] + (m[1] === "1" ? " " + "article" : " articles") + ")"; }],
    [/^(Menge|Eins weniger|Eins mehr|Entfernen): (.+)$/, function (m) { return {"Menge":"Quantité","Eins weniger":"Un de moins","Eins mehr":"Un de plus","Entfernen":"Retirer"}[m[1]] + " : " + tr(m[2]); }],
    [/^(.+): Menge (\d)\.$/, function (m) { return tr(m[1]) + " : quantité " + m[2] + "."; }],
    [/^(.+) entfernt\.( Dein Warenkorb ist leer\.)?$/, function (m) { return "Article retiré : " + tr(m[1]) + "." + (m[2] ? " Votre panier est vide." : ""); }],
    [/^Versand: Versand mit der Post – (kostenlos|CHF .+)$/, function (m) { return "Livraison : Envoi par la Poste – " + (m[1] === "kostenlos" ? "gratuite" : m[1]); }],
    [/^Text: (.+)$/, function (m) { return "Texte : " + m[1]; }],
    [/^(Metall|Stein|Form|Fassung|Grösse|Ringgrösse|Länge|Buchstabe|Name|Variante|Steinbreite|Zwischensumme|Versand|Total|Zahlung|Telefon|E-Mail): (.+)$/, function (m) { return {"Metall": "Métal", "Stein": "Pierre", "Form": "Forme", "Fassung": "Sertissage", "Grösse": "Taille", "Ringgrösse": "Taille de bague", "Länge": "Longueur", "Buchstabe": "Lettre", "Name": "Nom", "Variante": "Variante", "Steinbreite": "Largeur des pierres", "Zwischensumme": "Sous-total", "Versand": "Livraison", "Total": "Total", "Zahlung": "Paiement", "Telefon": "Téléphone", "E-Mail": "E-mail"}[m[1]] + " : " + tr(m[2]); }],
    [/^z\. B\. (.+)$/, function (m) { return "p. ex. " + m[1]; }],
    [/^(\d+) Sets? pass(?:t|en)\.$/, function (m) { return m[1] + (m[1] === "1" ? " duo correspond." : " duos correspondent."); }],
    [/^je ([\d,.]+) ct \(Paar(?:, zusammen ([\d,.]+) ct)?\)$/, function (m) { return m[1] + " ct chacune (paire" + (m[2] ? ", " + m[2] + " ct au total" : "") + ")"; }],
    [/^(Merkliste|Warenkorb), (\d+) Stücke?$/, function (m) { var n = +m[2]; return (m[1] === "Merkliste" ? "Favoris" : "Panier") + ", " + n + (n === 1 ? " article" : " articles"); }],
    [/^(A–Z und 0–9, max\. )(\d+)$/, function (m) { return "A–Z et 0–9, max. " + m[2] + " caractères"; }],
    [/^für CHF (\d+) gibt es noch kein Stück\. Das günstigste kostet ab CHF (\d+)\.$/i, function (m) { return "Pour CHF " + m[1] + ", il n'y a pas encore de pièce. La moins chère coûte dès CHF " + m[2] + "."; }]
  ];
  /* Texte der Seiten mit «?l=» (seitentexte.tsv): ganzer Text, «2. Schritt: Zusatz» oder Aufzählung mit Komma; null = nicht dabei */
  function seite(L, s) {
    function hat(x) { return Object.prototype.hasOwnProperty.call(L, x); }
    if (hat(s)) return L[s];
    var m = /^(\d\. )([^:]+)(?:: (.+))?$/.exec(s);
    if (m && hat(m[2]) || m && tr1(m[2]) !== null) return m[1] + (hat(m[2]) ? L[m[2]] : tr1(m[2])) + (m[3] ? " : " + (hat(m[3]) ? L[m[3]] : m[3]) : "");
    if ((m = /^Filter( \(\d+\))$/.exec(s))) return L.Filter + m[1];
    if ((m = /^Kopieren hat nicht geklappt\. Link: (.+)$/.exec(s))) return "La copie n’a pas fonctionné. Lien : " + m[1];
    if ((m = /^(\d+) mm breit$/.exec(s))) return m[1] + " mm de large";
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
    r = r.replace(/, forme ([A-ZÀ-Ý])/g, function (m, c) { return ", forme " + c.toLowerCase(); });
    return teil ? r : gross(r, s);
  }
  function tr(s) { var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), t = m[2], r = tr1(t); return r === null ? s : m[1] + r + m[3]; }
  return { tr: tr, tr1: tr1, setProdukte: function (p) { PROD = p; TAB = null; } };
})();

FRX.setProdukte({"Solitär-Ohrstecker":"Puces d'oreilles solitaire","Halo-Ohrstecker":"Puces d'oreilles halo","Solitär-Ohrhänger":"Pendants d'oreilles solitaire","Halo-Ring":"Bague halo","Solitärring Oval":"Bague solitaire ovale","Memoire-Ring":"Bague demi-alliance","Herrenring Pavé":"Bague homme pavée","Solitär-Anhänger":"Pendentif solitaire","Tennisarmband":"Bracelet tennis","Tenniskette":"Collier tennis","Labordiamant-Solitär-Ohrstecker 14K":"Puces d'oreilles solitaire diamant de laboratoire 14K","Labordiamant-Solitär-Ohrstecker 9K":"Puces d'oreilles solitaire diamant de laboratoire 9K","Labordiamant-Ring Smaragdschliff 14K":"Bague diamant de laboratoire taille émeraude 14K","Labordiamant-Anhänger Zarge 45 cm":"Pendentif diamant de laboratoire serti clos 45 cm","Labordiamant-Anhänger Bogen 1 ct":"Pendentif diamant de laboratoire arc 1 ct","Labordiamant-Tennisarmband":"Bracelet tennis diamant de laboratoire","Labordiamant-Anhänger Zarge":"Pendentif diamant de laboratoire serti clos","Cuban-Kette Pavé":"Chaîne cubaine pavée","Cuban-Armband Pavé vergoldet":"Bracelet cubain pavé plaqué or","Cuban-Kette Pavé 12 mm vergoldet":"Chaîne cubaine pavée 12 mm plaqué or","Cuban-Armband Pavé 12 mm":"Bracelet cubain pavé 12 mm","Tenniskette Herren":"Collier tennis homme","Tennisarmband Herren":"Bracelet tennis homme","Herrenring Carré":"Bague homme Carré","Herrenring 3 ct vergoldet":"Bague homme 3 ct plaqué or","Herrenring 2 ct vergoldet":"Bague homme 2 ct plaqué or","Herrenring mit Steinreihen":"Bague homme à rangées de pierres","Memoire-Ring Noir":"Alliance Noir","Tennisarmband Noir":"Bracelet tennis Noir","Hamsa-Anhänger":"Pendentif Hamsa","Namens-Anhänger":"Pendentif prénom","Tennisarmband Herz":"Bracelet tennis cœur","Halo-Ohrstecker Prinzessschliff":"Puces d'oreilles halo taille princesse","Halo-Ring Kissenschliff":"Bague halo taille coussin","Blüten-Anhänger":"Pendentif fleur","Sonnenblumen-Anhänger":"Pendentif tournesol","Sonnenblumen-Ohrstecker":"Puces d'oreilles tournesol","Halo-Ohrstecker Kissenschliff":"Puces d'oreilles halo taille coussin","Zargen-Ohrstecker":"Puces d'oreilles serti clos","Vintage-Ohrhänger":"Pendants d'oreilles vintage","Klappcreolen Halo":"Créoles à charnière halo","Trilogie-Anhänger":"Pendentif trilogie","Buchstaben-Anhänger":"Pendentif lettre","Knoten-Ohrhänger":"Pendants d'oreilles nœud","Lotus-Ring":"Bague lotus","Stapelring-Set Krone und Herz":"Set de bagues superposables Couronne et Cœur","Tennisarmband Tropfen":"Bracelet tennis goutte","Halo-Ring Azur":"Bague halo Azur","Creolen Pavé gross":"Grandes créoles pavées","Tennisarmband vergoldet":"Bracelet tennis plaqué or","Solitär-Ohrstecker mit synthetischem Rubin":"Puces d'oreilles solitaire avec rubis synthétique","Halo-Ohrstecker Oval mit synthetischem Smaragd":"Puces d'oreilles halo ovales avec émeraude synthétique","Halo-Ohrstecker Oval mit synthetischem Rubin":"Puces d'oreilles halo ovales avec rubis synthétique","Halo-Ohrstecker Oval mit synthetischem Saphir":"Puces d'oreilles halo ovales avec saphir synthétique","Solitär-Ohrstecker Moissanit farbig":"Puces d'oreilles solitaire moissanite colorée","Anhänger Prinzess mit synthetischem Smaragd":"Pendentif taille princesse avec émeraude synthétique"});
(function () {
  function m(n) { var e = document.querySelector("meta[name=" + n + "]"); return e ? e.content : ""; }
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/, ATTR = ["aria-label", "placeholder", "title", "alt"];
  window.SWICE_T = FRX.tr;   // «Auswahl als Text kopieren» (seite.js)
  // Produktseite (<base> = konfigurator/): Karten und Verweise auf Produkte und Infoseiten bleiben in dieser Sprache; Bilder, Shop, Recht bleiben auf der Wurzel
  function weg(el) { if (el.nodeName !== "A" || el.closest(".sw-sprache") || !m("swice-fr-name")) return; var h = el.getAttribute("href"), n = h && h.replace(/^\.\.\/(produkt|info)\//, "../fr/$1/"); if (n && n !== h) el.setAttribute("href", n); }
  function fest(el) { return el.closest && el.closest(window.SWICE_KORBSEITE ? "head, pre" : "h1, .lead, .lang, .prototyp, head"); }
  function text(n) { var p = n.parentNode; if (!p || SKIP.test(p.nodeName) || fest(p)) return; var v = FRX.tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  function attr(el) { if (!el.getAttribute || fest(el)) return; for (var i = 0; i < ATTR.length; i++) { var a = el.getAttribute(ATTR[i]); if (a) { var v = FRX.tr(a); if (v !== a) el.setAttribute(ATTR[i], v); } } }
  function alles(w) {
    if (w.nodeType === 3) { text(w); return; } if (w.nodeType !== 1 || SKIP.test(w.nodeName)) return;
    weg(w); attr(w); for (var c = w.firstChild; c; c = c.nextSibling) alles(c);
  }
  function titel() { var h = document.querySelector("h1"), l = document.querySelector(".lead"); if (h && m("swice-fr-name") && h.textContent !== m("swice-fr-name")) h.textContent = m("swice-fr-name"); if (l && m("swice-fr-text") && l.textContent !== m("swice-fr-text")) l.textContent = m("swice-fr-text"); }
  function los() {
    titel(); alles(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (r) { if (r.type === "childList") for (var i = 0; i < r.addedNodes.length; i++) alles(r.addedNodes[i]); else if (r.type === "characterData") text(r.target); else { weg(r.target); attr(r.target); } });
      titel();
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR.concat("href") });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", los); else los();
})();
