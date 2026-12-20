/* Mina House — source: existing guest guide, current destination and venue pages. */
const LANGS=["it", "en", "fr", "es", "de"];
const LOCAL={
  "ui": {
    "guest": {
      "it": "Guida ospiti",
      "en": "Guest guide",
      "fr": "Guide des hôtes",
      "es": "Guía de huéspedes",
      "de": "Gästeführer"
    },
    "lang": {
      "it": "Lingua",
      "en": "Language",
      "fr": "Langue",
      "es": "Idioma",
      "de": "Sprache"
    },
    "back": {
      "it": "Torna alla guida dell’alloggio",
      "en": "Back to the guest guide",
      "fr": "Retour au guide du logement",
      "es": "Volver a la guía del alojamiento",
      "de": "Zurück zum Unterkunftsführer"
    },
    "territory": {
      "it": "Il territorio",
      "en": "Explore the area",
      "fr": "Découvrir les environs",
      "es": "Descubre la zona",
      "de": "Die Umgebung entdecken"
    },
    "title": {
      "it": "Sanremo, tra mare e fiori.",
      "en": "Sanremo, sea and flowers.",
      "fr": "Sanremo, entre mer et fleurs.",
      "es": "Sanremo, entre el mar y las flores.",
      "de": "Sanremo, Meer und Blumen."
    },
    "subtitle": {
      "it": "Passeggiate sul mare, borghi, sapori liguri e indirizzi scelti per vivere la Riviera dei Fiori.",
      "en": "Seaside walks, historic villages, Ligurian flavours and handpicked addresses to enjoy the Riviera dei Fiori.",
      "fr": "Promenades en bord de mer, villages, saveurs ligures et bonnes adresses pour découvrir la Riviera dei Fiori.",
      "es": "Paseos junto al mar, pueblos históricos, sabores ligures y direcciones escogidas para disfrutar de la Riviera dei Fiori.",
      "de": "Spaziergänge am Meer, historische Dörfer, ligurische Küche und ausgewählte Adressen an der Riviera dei Fiori."
    },
    "see": {
      "it": "Cosa fare e vedere",
      "en": "Things to see & do",
      "fr": "À voir et à faire",
      "es": "Qué ver y hacer",
      "de": "Sehen & erleben"
    },
    "eat": {
      "it": "A tavola, a Sanremo",
      "en": "Dining in Sanremo",
      "fr": "À table à Sanremo",
      "es": "Comer en Sanremo",
      "de": "In Sanremo genießen"
    },
    "eatdesc": {
      "it": "I ristoranti della nostra selezione: cucina ligure, pesce e qualche proposta creativa. Prenotazione consigliata.",
      "en": "Our restaurant selection: Ligurian cooking, seafood and creative dishes. Booking ahead is recommended.",
      "fr": "Notre sélection de restaurants : cuisine ligure, poissons et propositions créatives. Réservation conseillée.",
      "es": "Nuestra selección: cocina ligur, pescado y propuestas creativas. Se recomienda reservar.",
      "de": "Unsere Restauranttipps: ligurische Küche, Fisch und kreative Gerichte. Eine Reservierung ist empfehlenswert."
    },
    "drinks": {
      "it": "Aperitivi e cocktail",
      "en": "Aperitifs & cocktails",
      "fr": "Apéritifs et cocktails",
      "es": "Aperitivos y cócteles",
      "de": "Aperitifs & Cocktails"
    },
    "info": {
      "it": "Scopri di più",
      "en": "Learn more",
      "fr": "En savoir plus",
      "es": "Más información",
      "de": "Mehr erfahren"
    },
    "website": {
      "it": "Sito / scheda",
      "en": "Website / listing",
      "fr": "Site / fiche",
      "es": "Web / ficha",
      "de": "Website / Eintrag"
    },
    "map": {
      "it": "Mappa",
      "en": "Map",
      "fr": "Carte",
      "es": "Mapa",
      "de": "Karte"
    },
    "sea": {
      "it": "Mare e natura",
      "en": "Sea & nature",
      "fr": "Mer et nature",
      "es": "Mar y naturaleza",
      "de": "Meer & Natur"
    },
    "city": {
      "it": "Centro storico",
      "en": "Historic centre",
      "fr": "Centre historique",
      "es": "Centro histórico",
      "de": "Altstadt"
    },
    "culture": {
      "it": "Arte e cultura",
      "en": "Art & culture",
      "fr": "Art et culture",
      "es": "Arte y cultura",
      "de": "Kunst & Kultur"
    },
    "traditions": {
      "it": "Sapori liguri",
      "en": "Ligurian cuisine",
      "fr": "Saveurs ligures",
      "es": "Sabores ligures",
      "de": "Ligurische Küche"
    },
    "fish": {
      "it": "Cucina di mare",
      "en": "Seafood",
      "fr": "Cuisine de la mer",
      "es": "Cocina marinera",
      "de": "Fisch & Meeresfrüchte"
    },
    "creative": {
      "it": "Cucina creativa",
      "en": "Creative cuisine",
      "fr": "Cuisine créative",
      "es": "Cocina creativa",
      "de": "Kreative Küche"
    },
    "cocktail": {
      "it": "Cocktail e aperitivo",
      "en": "Cocktails & aperitifs",
      "fr": "Cocktails et apéritifs",
      "es": "Cócteles y aperitivos",
      "de": "Cocktails & Aperitif"
    },
    "harbour": {
      "it": "Vista porto",
      "en": "Harbour setting",
      "fr": "Cadre portuaire",
      "es": "Entorno del puerto",
      "de": "Hafenambiente"
    },
    "market": {
      "it": "Prodotti locali",
      "en": "Local produce",
      "fr": "Produits locaux",
      "es": "Productos locales",
      "de": "Regionale Produkte"
    },
    "check": {
      "it": "Verifica sempre orari, disponibilità e eventuali biglietti sui siti ufficiali. Le attività balneari possono essere stagionali.",
      "en": "Always check opening hours, availability and tickets on official websites. Beach services may be seasonal.",
      "fr": "Vérifiez les horaires, disponibilités et billets sur les sites officiels. Les services de plage peuvent être saisonniers.",
      "es": "Consulta los horarios, la disponibilidad y las entradas en las webs oficiales. Los servicios de playa pueden ser de temporada.",
      "de": "Bitte prüfe Öffnungszeiten, Verfügbarkeit und Tickets auf offiziellen Websites. Strandangebote können saisonabhängig sein."
    },
    "moretitle": {
      "it": "Eventi e altre idee",
      "en": "Events and more ideas",
      "fr": "Événements et autres idées",
      "es": "Eventos y más ideas",
      "de": "Veranstaltungen und weitere Ideen"
    },
    "more": {
      "it": "Per eventi, itinerari aggiornati e altre idee, consulta il portale turistico Sanremo Live & Love.",
      "en": "For events, current itineraries and more ideas, visit the Sanremo Live & Love tourism portal.",
      "fr": "Pour les événements, itinéraires et autres idées, consultez le portail touristique Sanremo Live & Love.",
      "es": "Para eventos, rutas actualizadas y más ideas, consulta el portal turístico Sanremo Live & Love.",
      "de": "Aktuelle Veranstaltungen, Routen und Ideen findest du im Tourismusportal Sanremo Live & Love."
    },
    "visit": {
      "it": "Sanremo Live & Love",
      "en": "Sanremo Live & Love",
      "fr": "Sanremo Live & Love",
      "es": "Sanremo Live & Love",
      "de": "Sanremo Live & Love"
    },
    "illustrative": {
      "it": "Immagine evocativa",
      "en": "Illustrative image",
      "fr": "Image d’illustration",
      "es": "Imagen ilustrativa",
      "de": "Symbolbild"
    },
    "cityText": {
      "it": "Il mare, il centro storico e le nostre migliori idee per mangiare e scoprire Sanremo.",
      "en": "The sea, the historic centre and our favourite ideas for dining and discovering Sanremo.",
      "fr": "La mer, le centre historique et nos bonnes adresses pour découvrir Sanremo.",
      "es": "El mar, el centro histórico y nuestras recomendaciones para comer y descubrir Sanremo.",
      "de": "Meer, Altstadt und unsere Tipps zum Essen und Entdecken von Sanremo."
    },
    "cityCta": {
      "it": "Apri i suggerimenti di zona",
      "en": "Open the local guide",
      "fr": "Ouvrir le guide local",
      "es": "Abrir la guía local",
      "de": "Lokalen Guide öffnen"
    }
  },
  "things": [
    {
      "name": "Spiaggia Tre Ponti",
      "cat": "sea",
      "address": "Strada Tre Ponti, Sanremo",
      "url": "https://www.treponti.it/",
      "desc": {
        "it": "Un tratto di costa a levante con spiaggia libera e area attrezzata in stagione, vicino alla ciclabile.",
        "en": "A beach on the eastern coast with a free section and seasonal facilities, close to the cycle path.",
        "fr": "Une plage à l’est avec un espace libre et un secteur aménagé en saison, près de la piste cyclable.",
        "es": "Una playa al este con zona libre y servicios de temporada, cerca del carril bici.",
        "de": "Ein Strand im Osten mit freiem Abschnitt und saisonalen Angeboten, nahe dem Radweg."
      },
      "mapquery": "Spiaggia Tre Ponti, Strada Tre Ponti, Sanremo, Italia"
    },
    {
      "name": {
        "it": "Pista ciclabile Riviera dei Fiori",
        "en": "Riviera dei Fiori cycle path",
        "fr": "Piste cyclable Riviera dei Fiori",
        "es": "Carril bici Riviera dei Fiori",
        "de": "Radweg Riviera dei Fiori"
      },
      "cat": "sea",
      "address": "Litorale di Sanremo · zona Tre Ponti",
      "url": "https://www.pistaciclabilerivieradeifiori.it/",
      "desc": {
        "it": "Percorso costiero ricavato dall’antica ferrovia, ideale per una passeggiata o un giro in bicicletta verso il centro o Arma di Taggia.",
        "en": "A former coastal railway route, ideal for a walk or bike ride towards the town centre or Arma di Taggia.",
        "fr": "Ancienne voie ferrée du littoral, idéale à pied ou à vélo vers le centre ou Arma di Taggia.",
        "es": "Antigua vía férrea costera, ideal para caminar o ir en bici hacia el centro o Arma di Taggia.",
        "de": "Ehemalige Küstenbahntrasse, ideal zum Spazieren oder Radfahren Richtung Zentrum oder Arma di Taggia."
      },
      "mapquery": "Pista ciclabile Riviera dei Fiori, Litorale di Sanremo · zona Tre Ponti, Italia"
    },
    {
      "name": "Villa Nobel",
      "cat": "culture",
      "address": "Corso Felice Cavallotti 116, Sanremo",
      "url": "https://villanobel.it/orari-biglietti-museo/",
      "desc": {
        "it": "La dimora storica di Alfred Nobel ospita un museo dedicato alla sua vita e alle sue invenzioni; consulta gli orari di visita.",
        "en": "Alfred Nobel’s historic home houses a museum dedicated to his life and inventions; check visiting hours.",
        "fr": "La demeure historique d’Alfred Nobel abrite un musée consacré à sa vie et à ses inventions ; consultez les horaires.",
        "es": "La residencia histórica de Alfred Nobel alberga un museo dedicado a su vida e inventos; consulta los horarios.",
        "de": "Das historische Wohnhaus Alfred Nobels beherbergt ein Museum über sein Leben und seine Erfindungen; Öffnungszeiten prüfen."
      },
      "mapquery": "Villa Nobel, Corso Felice Cavallotti 116, Sanremo, Italia"
    },
    {
      "name": "La Pigna",
      "cat": "city",
      "address": "Porta di Santo Stefano · Piazza Cassini, Sanremo",
      "url": "https://comune.sanremo.im.it/it/vivere/la-pigna",
      "desc": {
        "it": "Il cuore medievale di Sanremo: vicoli, scalinate e archi di pietra da esplorare con calma.",
        "en": "Sanremo’s medieval heart: narrow lanes, steps and stone arches to explore at a leisurely pace.",
        "fr": "Le cœur médiéval de Sanremo : ruelles, escaliers et arches de pierre à explorer tranquillement.",
        "es": "El corazón medieval de Sanremo: callejuelas, escaleras y arcos de piedra para explorar sin prisas.",
        "de": "Sanremos mittelalterliches Herz: Gassen, Treppen und Steinbögen in aller Ruhe entdecken."
      },
      "mapquery": "La Pigna, Porta di Santo Stefano · Piazza Cassini, Sanremo, Italia"
    },
    {
      "name": "Teatro Ariston",
      "cat": "culture",
      "address": "Via Giacomo Matteotti 212, Sanremo",
      "url": "https://aristonsanremo.com/",
      "desc": {
        "it": "Il teatro simbolo del Festival, lungo la via dello shopping. Per spettacoli e visite guidate, controlla il programma ufficiale.",
        "en": "The theatre synonymous with the Festival, on the main shopping street. Check the official programme for shows and tours.",
        "fr": "Le théâtre emblématique du Festival, dans la rue commerçante. Consultez le programme pour les spectacles et visites.",
        "es": "El teatro emblemático del Festival, en la calle comercial. Consulta la programación de espectáculos y visitas.",
        "de": "Das berühmte Festivaltheater an der Einkaufsstraße. Für Vorstellungen und Führungen das offizielle Programm prüfen."
      },
      "mapquery": "Teatro Ariston, Via Giacomo Matteotti 212, Sanremo, Italia"
    },
    {
      "name": "Passeggiata Imperatrice",
      "cat": "sea",
      "address": "Corso Imperatrice, Sanremo",
      "url": "https://www.italia.it/it/liguria/sanremo/corso-imperatrice",
      "desc": {
        "it": "Lungomare elegante tra palme, giardini e scorci sul Mediterraneo: consigliato per una passeggiata al tramonto.",
        "en": "An elegant seafront promenade with palms, gardens and Mediterranean views, perfect for a sunset stroll.",
        "fr": "Une élégante promenade maritime entre palmiers, jardins et vues sur la Méditerranée, idéale au coucher du soleil.",
        "es": "Un elegante paseo marítimo entre palmeras, jardines y vistas al Mediterráneo, ideal al atardecer.",
        "de": "Elegante Uferpromenade mit Palmen, Gärten und Mittelmeerblick – ideal zum Sonnenuntergang."
      },
      "mapquery": "Passeggiata Imperatrice, Corso Imperatrice, Sanremo, Italia"
    },
    {
      "name": "Bussana Vecchia",
      "cat": "culture",
      "address": "Bussana Vecchia, Sanremo",
      "url": "https://www.italia.it/it/liguria/sanremo/bussana-vecchia",
      "desc": {
        "it": "Un borgo d’artisti nato tra i resti di un antico paese: botteghe, scorci in pietra e stradine da percorrere a piedi.",
        "en": "An artists’ village among the remains of an old settlement, with studios, stone lanes and views best explored on foot.",
        "fr": "Un village d’artistes né dans les vestiges d’un ancien bourg : ateliers, ruelles de pierre et balades à pied.",
        "es": "Un pueblo de artistas surgido entre las ruinas de una antigua localidad: talleres y calles de piedra para recorrer a pie.",
        "de": "Ein Künstlerdorf in den Überresten einer alten Siedlung: Ateliers und steinerne Gassen zu Fuß erkunden."
      },
      "mapquery": "Bussana Vecchia, Bussana Vecchia, Sanremo, Italia"
    },
    {
      "name": {
        "it": "Mercato Annonario",
        "en": "Covered food market",
        "fr": "Marché couvert",
        "es": "Mercado cubierto",
        "de": "Markthalle"
      },
      "cat": "market",
      "address": "Piazza Eroi Sanremesi, Sanremo",
      "url": "https://sanremoguide.it/info-pratiche/orari-dei-negozi/",
      "desc": {
        "it": "Un indirizzo pratico per acquistare focaccia, frutta, verdura e specialità locali. Controlla gli orari aggiornati.",
        "en": "A practical stop for focaccia, fruit, vegetables and local specialities. Check current opening hours.",
        "fr": "Une adresse pratique pour acheter focaccia, fruits, légumes et spécialités locales. Vérifiez les horaires.",
        "es": "Una parada práctica para comprar focaccia, fruta, verdura y especialidades locales. Consulta los horarios.",
        "de": "Praktische Adresse für Focaccia, Obst, Gemüse und regionale Spezialitäten. Aktuelle Öffnungszeiten prüfen."
      },
      "mapquery": "Mercato Annonario, Piazza Eroi Sanremesi, Sanremo, Italia"
    }
  ],
  "dining": [
    {
      "name": "La Porta Verde",
      "cat": "traditions",
      "address": "Corso Orazio Raimondo 39, Sanremo",
      "url": "https://www.tripadvisor.it/Restaurant_Review-g194900-d3222524-Reviews-La_Porta_Verde-Sanremo_Italian_Riviera_Liguria.html",
      "desc": {
        "it": "Osteria in centro, con cucina mediterranea e attenzione ai vini. Indirizzo aggiornato.",
        "en": "Central osteria with Mediterranean cooking and a focus on wines. Updated address.",
        "fr": "Osteria centrale, cuisine méditerranéenne et attention aux vins. Adresse actualisée.",
        "es": "Osteria céntrica, con cocina mediterránea y atención a los vinos. Dirección actualizada.",
        "de": "Osteria im Zentrum mit mediterraner Küche und Wein-Schwerpunkt. Aktualisierte Adresse."
      },
      "mapquery": "La Porta Verde, Corso Orazio Raimondo 39, Sanremo, Italia"
    },
    {
      "name": "Taverna al 29",
      "cat": "traditions",
      "address": "Piazza Cassini 5, Sanremo",
      "url": "https://www.tripadvisor.it/Restaurant_Review-g194900-d27108012-Reviews-Taverna_al_29-Sanremo_Italian_Riviera_Liguria.html",
      "desc": {
        "it": "Cucina ligure e piatti di mare in una piazza suggestiva del centro.",
        "en": "Ligurian cooking and seafood dishes in a charming central square.",
        "fr": "Cuisine ligure et plats de la mer sur une charmante place du centre.",
        "es": "Cocina ligur y platos de mar en una encantadora plaza del centro.",
        "de": "Ligurische Küche und Fischgerichte an einem charmanten Platz im Zentrum."
      },
      "mapquery": "Taverna al 29, Piazza Cassini 5, Sanremo, Italia"
    },
    {
      "name": "Mille806",
      "cat": "creative",
      "address": "Via Giacomo Matteotti 104, Sanremo",
      "url": "https://mille806.com/",
      "desc": {
        "it": "Ristorante e cocktail bar d’ispirazione speakeasy, per una serata diversa dalla classica trattoria.",
        "en": "A speakeasy-inspired restaurant and cocktail bar for something different from a traditional trattoria.",
        "fr": "Restaurant et bar à cocktails inspirés des speakeasies, pour une soirée différente de la trattoria classique.",
        "es": "Restaurante y bar de cócteles inspirado en los speakeasy, para una noche distinta.",
        "de": "Speakeasy-inspiriertes Restaurant und Cocktailbar für einen Abend abseits der klassischen Trattoria."
      },
      "mapquery": "Mille806, Via Giacomo Matteotti 104, Sanremo, Italia"
    },
    {
      "name": "Ossi di Seppia",
      "cat": "creative",
      "address": "Via Circonvallazione 5, Bussana (Sanremo)",
      "url": "https://www.ossidiseppia.it/contatti",
      "desc": {
        "it": "Menu degustazione stagionale legato al territorio ligure. Una scelta per una cena speciale; prenota prima.",
        "en": "Seasonal tasting menu rooted in Ligurian ingredients. A choice for a special dinner; book ahead.",
        "fr": "Menu dégustation de saison ancré dans le terroir ligure. Pour un dîner spécial ; réservez.",
        "es": "Menú degustación de temporada ligado a Liguria. Para una cena especial; reserva antes.",
        "de": "Saisonales Degustationsmenü mit ligurischen Zutaten. Für ein besonderes Abendessen; vorher reservieren."
      },
      "mapquery": "Ossi di Seppia, Via Circonvallazione 5, Bussana (Sanremo), Italia"
    },
    {
      "name": "Ittiturismo M/B Patrizia",
      "cat": "fish",
      "address": "Corso Trento e Trieste 21, Sanremo",
      "url": "https://www.ittiturismo.net/contatti",
      "desc": {
        "it": "Ristorante di una famiglia di pescatori, ideale per scoprire il pescato locale e i gamberi di Sanremo.",
        "en": "A fishing family’s restaurant, ideal for discovering the local catch and Sanremo prawns.",
        "fr": "Restaurant d’une famille de pêcheurs, idéal pour découvrir les poissons locaux et les crevettes de Sanremo.",
        "es": "Restaurante de una familia de pescadores, ideal para descubrir la pesca local y las gambas de Sanremo.",
        "de": "Restaurant einer Fischerfamilie, ideal für regionalen Fang und die Garnelen von Sanremo."
      },
      "mapquery": "Ittiturismo M/B Patrizia, Corso Trento e Trieste 21, Sanremo, Italia"
    }
  ],
  "pauses": [
    {
      "name": "Sottocoperta",
      "cat": "cocktail",
      "address": "Piazza Bresca 7, Sanremo",
      "url": "https://www.sottocopertasanremo.it/",
      "desc": {
        "it": "Lounge bar nel cuore della piazza, per un aperitivo o un cocktail dopo cena.",
        "en": "A lounge bar in the heart of the square, for an aperitif or after-dinner cocktail.",
        "fr": "Lounge bar au cœur de la place, pour un apéritif ou un cocktail après le dîner.",
        "es": "Lounge bar en el corazón de la plaza, para un aperitivo o cóctel después de cenar.",
        "de": "Loungebar mitten auf dem Platz, für einen Aperitif oder Cocktail nach dem Abendessen."
      },
      "mapquery": "Sottocoperta, Piazza Bresca 7, Sanremo, Italia"
    },
    {
      "name": "La Gintoneria",
      "cat": "cocktail",
      "address": "Piazza Bresca 27, Sanremo",
      "url": "https://www.lagintoneriasanremo.it/",
      "desc": {
        "it": "Un indirizzo dedicato al gin e ai cocktail, nel centro della vita serale sanremese.",
        "en": "A gin and cocktail bar at the heart of Sanremo’s nightlife.",
        "fr": "Une adresse dédiée au gin et aux cocktails, au cœur de la vie nocturne de Sanremo.",
        "es": "Un local dedicado a la ginebra y los cócteles, en el centro de la vida nocturna.",
        "de": "Gin- und Cocktailbar im Herzen des Sanremeser Nachtlebens."
      },
      "mapquery": "La Gintoneria, Piazza Bresca 27, Sanremo, Italia"
    },
    {
      "name": "21 Bistrot (Ventuno)",
      "cat": "cocktail",
      "address": "Piazza Bresca 21, Sanremo",
      "url": "https://www.21bistrotsanremo.it/",
      "desc": {
        "it": "Bistrot e cocktail bar in Piazza Bresca, per una pausa nella zona del Porto Vecchio.",
        "en": "A bistrot and cocktail bar in Piazza Bresca, for a pause near the old harbour.",
        "fr": "Bistrot et bar à cocktails sur la Piazza Bresca, près du vieux port.",
        "es": "Bistrot y bar de cócteles en Piazza Bresca, cerca del puerto antiguo.",
        "de": "Bistrot und Cocktailbar an der Piazza Bresca, nahe dem alten Hafen."
      },
      "mapquery": "21 Bistrot (Ventuno), Piazza Bresca 21, Sanremo, Italia"
    },
    {
      "name": "MoloAkka",
      "cat": "harbour",
      "address": "Via del Castillo 17 · Portosole, Sanremo",
      "url": "https://www.portosolesanremo.it/ristoranti-bar-portosole-sanremo/moloakka",
      "desc": {
        "it": "Un aperitivo nell’atmosfera della marina di Portosole; verifica aperture e disponibilità.",
        "en": "An aperitif in the setting of Portosole marina; check opening and availability.",
        "fr": "Un apéritif dans le cadre de la marina de Portosole ; vérifiez les ouvertures.",
        "es": "Un aperitivo en el ambiente de la marina de Portosole; consulta la disponibilidad.",
        "de": "Ein Aperitif im Ambiente der Marina Portosole; Öffnungszeiten und Verfügbarkeit prüfen."
      },
      "mapquery": "MoloAkka, Via del Castillo 17 · Portosole, Sanremo, Italia"
    }
  ]
};
