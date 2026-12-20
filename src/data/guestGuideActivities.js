// Guest guide dataset for Appartamenti Tiziana
// One source of truth for IT / EN / DE.
// Tags are intentionally language-agnostic and can be translated in the UI.
//
// Master season filter:
//   summer | winter | both
//
// Activity tags:
//   easy_hikes
//   challenging_hikes
//   adventure
//   relax
//   high_altitude
//   lakes
//   evening
//   rain
//   ski_snowboard
//   restaurants
//   typical_food
//
// Notes:
// - Coordinates come from the original Appartamenti Tiziana KMZ or the
//   destination pages linked below (Huskyland, both riding schools and Panciana).
// - Winter services checked 2026-12-20. Confirm daily conditions with the huts.
//   https://www.valdirabbi.com/it/blog-della-val-di-rabbi/aperture-malghe-ristoranti-e-rifugi
//   https://www.iltrentinodeibambini.it/slittare-dalle-malghe-trentino-alto-adige/
//   https://www.valdirabbi.com/it/malga-monte-sole-4
// - "website" points to an official operator/destination page where available.
// - "mapsUrl" opens the exact saved point in Google Maps.
// - driveMinutes is intentionally left null for now: we should add real road
//   times later rather than inventing them from straight-line distance.
// - Opening dates/hours change: cards should invite guests to check the linked
//   official website before leaving.

export const guestGuideActivities = [
  {
    id: 'vecchia-canonica',
    name: 'Vecchia Canonica',
    location: 'Malé',
    coordinates: { lat: 46.3511712, lng: 10.9123234 },
    season: 'both',
    tags: ['restaurants', 'evening'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://www.vecchiacanonica.it/it/',
      en: 'https://www.vecchiacanonica.it/it/',
      de: 'https://www.vecchiacanonica.it/it/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3511712,10.9123234',
    description: {
      it: 'Ristorante e pizzeria nel centro di Malé, con cucina che combina tradizione trentina e proposte più contemporanee. Una scelta comoda per una cena in paese, anche quando il meteo non invita a stare all’aperto.',
      en: 'A restaurant and pizzeria in central Malé, combining Trentino traditions with more contemporary dishes. A convenient choice for dinner in town, including on days when the weather keeps you indoors.',
      de: 'Restaurant und Pizzeria im Zentrum von Malé, mit einer Küche zwischen Trentiner Tradition und moderneren Gerichten. Eine praktische Wahl für ein Abendessen im Ort, auch bei schlechtem Wetter.'
    }
  },
  {
    id: 'tana-del-barba',
    name: 'La Tana del Barba',
    location: 'Malé',
    coordinates: { lat: 46.352548, lng: 10.9125409 },
    season: 'both',
    tags: ['restaurants', 'evening'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://la-tana-del-barba.eatbu.com/?lang=it',
      en: 'https://la-tana-del-barba.eatbu.com/?lang=en',
      de: 'https://la-tana-del-barba.eatbu.com/?lang=de',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.352548,10.9125409',
    description: {
      it: 'Locale nel centro storico di Malé con ristorante e pizzeria, conosciuto soprattutto per le carni e per una proposta che affianca cucina italiana e sapori locali. Buona opzione per una cena informale in centro.',
      en: 'A restaurant and pizzeria in Malé’s historic centre, especially known for its meat dishes and a menu combining Italian cuisine with local flavours. A good option for an informal dinner in town.',
      de: 'Restaurant und Pizzeria in der Altstadt von Malé, besonders bekannt für Fleischgerichte und eine Küche zwischen italienischen Klassikern und regionalen Aromen. Gut für ein unkompliziertes Abendessen im Zentrum.'
    }
  },
  {
    id: 'huskyland-tonale',
    name: 'Huskyland · Sleddog',
    location: 'Passo del Tonale',
    coordinates: { lat: 46.2574195, lng: 10.5757838 },
    season: 'winter',
    tags: ['adventure'],
    bookingRecommended: true,
    phone: '+39 0364 92231',
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/esperienze/sleddog-passo-tonale',
      en: 'https://www.visitvaldisole.it/en/experiences/dog-sledding',
      de: 'https://www.visitvaldisole.it/de/experiences/sleddog-passo-tonale',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2574195,10.5757838',
    description: {
      it: 'Qui la slitta la guidi tu. Prima di partire, l’istruttore ti mostra come frenare e dare i comandi agli husky. La lezione dura circa due ore ed è aperta dai 7 anni. Prenota in anticipo e porta scarponcini da trekking. Quelli da sci non sono ammessi.',
      en: 'You drive your own dog sled. An instructor shows you how to brake and give the huskies commands before you set off. The session lasts about two hours and is open to ages seven and up. Book ahead and wear hiking boots. Ski boots are not allowed.',
      de: 'Du lenkst deinen Hundeschlitten selbst. Vor der Fahrt lernst du, wie du bremst und den Huskys Kommandos gibst. Die Einführung mit Fahrt dauert etwa zwei Stunden und ist ab sieben Jahren möglich. Reserviere vorab und bring Wanderschuhe mit. Skischuhe sind nicht erlaubt.',
    },
  },
  {
    id: 'fede-ranch',
    name: 'Fede Ranch',
    location: 'Val di Pejo',
    coordinates: { lat: 46.3150429, lng: 10.7325053 },
    season: 'both',
    tags: ['adventure'],
    bookingRecommended: true,
    phone: '+39 339 7911521',
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldipejo.it/it/info/fede-ranch-peio',
      en: 'https://www.visitvaldipejo.it/en/info/fede-ranch-peio',
      de: 'https://www.visitvaldipejo.it/de/infos/fede-ranch-peio',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3150429,10.7325053',
    description: {
      it: 'All’ingresso della Val di Pejo puoi prendere una lezione in maneggio o uscire a cavallo nel bosco, anche d’inverno. Se vieni con bambini, chiedi a Federica delle attività in fattoria e dei primi giri nel recinto.',
      en: 'At the entrance to Val di Pejo you can take a riding lesson or follow a guide through the woods, even in winter. Ask Federica about meeting the farm animals and first rides in the paddock for children.',
      de: 'Am Eingang des Val di Pejo kannst du auch im Winter Reitstunden nehmen oder bei einem geführten Ausritt den Wald erkunden. Frag Federica, wann Kinder die Hoftiere kennenlernen und erste Runden auf dem Reitplatz drehen können.',
    },
  },
  {
    id: 'equitazione-pellizzano',
    name: 'Centro Equitazione Alpina Val di Sole',
    location: 'Pellizzano · Pressenago',
    coordinates: { lat: 46.3131421, lng: 10.7846314 },
    season: 'both',
    tags: ['adventure', 'evening'],
    bookingRecommended: true,
    phone: '+39 348 4876411',
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/info/centro-equitazione-alpina-val-di-sole',
      en: 'https://www.visitvaldisole.it/en/info/alpine-equestrian-centre-val-di-sole',
      de: 'https://www.visitvaldisole.it/de/infos/alpines-reitzentrum-val-di-sole',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3131421,10.7846314',
    description: {
      it: 'Da Pressenago partono passeggiate a cavallo con guida. Con la neve, chiedi quando organizzano i giri in slitta trainata dai cavalli. In alcune serate si parte alla luce delle fiaccole.',
      en: 'Join a guided ride from Pressenago. When there’s snow, you can also ask about horse-drawn sleigh rides. On selected evenings the sleigh sets off by torchlight.',
      de: 'In Pressenago starten geführte Ausritte. Bei Schnee kannst du auch nach einer Pferdeschlittenfahrt fragen. An manchen Abenden geht es im Fackelschein los.',
    },
  },
  {
    id: 'malga-panciana',
    name: 'Malga Panciana',
    location: 'Marilleva',
    coordinates: { lat: 46.2856684, lng: 10.8211109 },
    season: 'both',
    tags: ['restaurants', 'high_altitude'],
    bookingRecommended: false,
    phone: '+39 340 162 0779',
    driveMinutes: null,
    website: {
      it: 'https://www.ski.it/it/rifugi-e-gusto/folgarida/malga-panciana',
      en: 'https://www.ski.it/en/mountain-huts-and-italian-taste/folgarida/malga-panciana',
      de: 'https://www.ski.it/de/berghutten-mit-italienischem-geschmack/folgarida/malga-panciana',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2856684,10.8211109',
    description: {
      it: 'Da Marilleva 1400 sali con la cabinovia Copai–Panciana. La malga è proprio all’arrivo, comoda per ritrovarsi a pranzo tra una pista e l’altra. In estate da qui parte il Sentiero dei Pastori. Prima di salire controlla l’orario dell’ultima corsa di rientro.',
      en: 'Take the Copai–Panciana gondola from Marilleva 1400. The hut is by the top station, an easy place to meet for lunch between runs. In summer the Sentiero dei Pastori trail starts here. Check the last gondola down before heading up.',
      de: 'Die Gondelbahn Copai–Panciana bringt dich von Marilleva 1400 direkt zur Alm. Hier könnt ihr euch zwischen zwei Abfahrten zum Mittagessen treffen. Im Sommer beginnt hier der Sentiero dei Pastori. Prüfe vorab die letzte Talfahrt.',
    },
  },
  {
    id: 'ristorante-al-cervo',
    name: 'Ristorante Al Cervo',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.4083886, lng: 10.8247018 },
    season: 'both',
    tags: ['restaurants', 'typical_food', 'evening'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://ristorantealcervo.com/',
      en: 'https://ristorantealcervo.com/',
      de: 'https://ristorantealcervo.com/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4083886,10.8247018',
    description: {
      it: 'Cucina trentina in Val di Rabbi, con piatti della tradizione preparati in un ambiente familiare. È una buona tappa se vuoi abbinare una giornata in Rabbi a una cena o a un pranzo dai sapori locali.',
      en: 'Traditional Trentino cooking in Val di Rabbi, served in a welcoming family-run setting. A good stop if you want to combine a day in Rabbi with a lunch or dinner focused on local flavours.',
      de: 'Traditionelle Trentiner Küche im Val di Rabbi in familiärer Atmosphäre. Eine gute Adresse, wenn du einen Tag im Rabbi-Tal mit einem Mittag- oder Abendessen mit regionalen Gerichten verbinden möchtest.'
    }
  },
  {
    id: 'malga-stablasolo',
    name: 'Malga Stablasolo',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.4299888, lng: 10.7689657 },
    season: 'both',
    tags: ['easy_hikes', 'typical_food'],
    bookingRecommended: true,
    phone: '+39 388 8639582',
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/activity/malgastablasolo-15289',
      en: 'https://www.visitvaldisole.it/en/activity/malgastablasolo-15289',
      de: 'https://www.visitvaldisole.it/de/activity/malgastablasolo-15289',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4299888,10.7689657',
    description: {
      it: 'D’estate ci fermiamo qui a pranzo dopo le cascate di Saènt. D’inverno chiama la malga per concordare la salita in motoslitta e il punto di ritrovo. Se la neve lo permette, chiedi di noleggiare uno slittino per scendere a valle.',
      en: 'In summer we stop here for lunch after visiting the Saènt waterfalls. In winter call the hut to arrange a snowmobile ride up and agree on a meeting point. If snow conditions allow, ask to rent a sled for the way down.',
      de: 'Im Sommer kehren wir nach der Wanderung zu den Saènt-Wasserfällen hier ein. Im Winter kannst du mit der Alm die Auffahrt per Motorschlitten und den Treffpunkt vereinbaren. Frag auch, ob du bei der aktuellen Schneelage eine Rodel für die Abfahrt ausleihen kannst.',
    }
  },
  {
    id: 'bar-pizzeria-800',
    name: 'Ristorante Bar Pizzeria 800',
    location: 'San Bernardo di Rabbi',
    coordinates: { lat: 46.4006954, lng: 10.8471712 },
    season: 'both',
    tags: ['restaurants', 'evening'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://www.tripadvisor.it/Restaurant_Review-g1604040-d6948283-Reviews-Ristorante_Bar_Pizzeria_800-Rabbi_Province_of_Trento_Trentino_Alto_Adige.html',
      en: 'https://www.tripadvisor.it/Restaurant_Review-g1604040-d6948283-Reviews-Ristorante_Bar_Pizzeria_800-Rabbi_Province_of_Trento_Trentino_Alto_Adige.html',
      de: 'https://www.tripadvisor.it/Restaurant_Review-g1604040-d6948283-Reviews-Ristorante_Bar_Pizzeria_800-Rabbi_Province_of_Trento_Trentino_Alto_Adige.html',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4006954,10.8471712',
    description: {
      it: 'Ristorante e pizzeria a San Bernardo di Rabbi. Comodo se trascorri la giornata in valle e vuoi fermarti a mangiare senza rientrare subito verso Dimaro.',
      en: 'Restaurant and pizzeria in San Bernardo di Rabbi. Convenient if you spend the day in the valley and want to stop for food before heading back towards Dimaro.',
      de: 'Restaurant und Pizzeria in San Bernardo di Rabbi. Praktisch, wenn du den Tag im Tal verbringst und vor der Rückfahrt nach Dimaro noch essen möchtest.'
    }
  },
  {
    id: 'corte-dei-toldi',
    name: 'Corte dei Toldi',
    location: 'Terzolas',
    coordinates: { lat: 46.3621011, lng: 10.925609 },
    season: 'both',
    tags: ['restaurants', 'evening'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://www.cortedeitoldi.it/',
      en: 'https://www.cortedeitoldi.it/',
      de: 'https://www.cortedeitoldi.it/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3621011,10.925609',
    description: {
      it: 'Osteria a Terzolas che lavora molto sui prodotti trentini e sulla reinterpretazione della cucina tradizionale. Da considerare quando cerchi una cena più gastronomica rispetto alla classica pizzeria.',
      en: 'An osteria in Terzolas with a strong focus on Trentino ingredients and a more creative take on traditional cuisine. Worth considering when you want a more gastronomic dinner than a classic pizzeria.',
      de: 'Osteria in Terzolas mit starkem Fokus auf Trentiner Produkte und einer kreativeren Interpretation traditioneller Küche. Eine gute Wahl, wenn du etwas gastronomischer essen möchtest als in einer klassischen Pizzeria.'
    }
  },
  {
    id: 'malga-mondent',
    name: 'Restor Natura Malga Mondent',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.3907498, lng: 10.8938417 },
    season: 'summer',
    tags: ['easy_hikes', 'high_altitude', 'typical_food', 'relax'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://www.malgamondent.it/',
      en: 'https://www.malgamondent.it/',
      de: 'https://www.malgamondent.it/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3907498,10.8938417',
    description: {
      it: 'Malga panoramica in quota in Val di Rabbi, immersa nei pascoli e orientata a cucina genuina e prodotti locali. Da scegliere quando vuoi trasformare una semplice uscita in montagna in una vera tappa di gusto.',
      en: 'A panoramic high-altitude malga in Val di Rabbi, surrounded by pastures and focused on genuine local food. A good choice when you want to turn a mountain outing into a proper food experience.',
      de: 'Panoramische Alm im Val di Rabbi, umgeben von Weiden und mit Schwerpunkt auf ehrlicher regionaler Küche. Ideal, wenn du einen Bergausflug mit einer echten Genusspause verbinden möchtest.'
    }
  },
  {
    id: 'lenal',
    name: 'Lenal Slow Bistrot & Enoteca',
    location: 'Malé',
    coordinates: { lat: 46.3524126, lng: 10.9126206 },
    season: 'both',
    tags: ['restaurants', 'evening', 'rain', 'relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://enotecatrentino.it/',
      en: 'https://enotecatrentino.it/',
      de: 'https://enotecatrentino.it/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3524126,10.9126206',
    description: {
      it: 'Enoteca e slow bistrot nel centro di Malé, con una selezione dedicata soprattutto a vini, birre artigianali e prodotti trentini. Adatto per un aperitivo, una degustazione o una serata tranquilla.',
      en: 'A wine shop and slow bistrot in central Malé, focused on wines, craft beers and Trentino products. A good stop for an aperitivo, a tasting or a relaxed evening.',
      de: 'Enoteca und Slow Bistrot im Zentrum von Malé mit Schwerpunkt auf Wein, Craft-Bier und Trentiner Produkten. Gut für Aperitivo, Verkostung oder einen ruhigen Abend.'
    }
  },
  {
    id: 'ciocomiti-cafe',
    name: 'Ciocomiti Café',
    location: 'Dimaro Folgarida',
    coordinates: { lat: 46.3297222, lng: 10.8752778 },
    season: 'both',
    tags: ['relax', 'rain'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://ciocomiti.com/pages/ciocomiti-points',
      en: 'https://ciocomiti.com/pages/ciocomiti-points',
      de: 'https://ciocomiti.com/pages/ciocomiti-points',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3297222,10.8752778',
    description: {
      it: 'Caffè e cioccolateria di un produttore nato in Val di Sole, con lavorazione bean-to-bar e forte legame con il territorio. Una pausa facile da inserire in una giornata a Dimaro, soprattutto con meteo incerto.',
      en: 'A café and chocolate shop from a Val di Sole producer, with bean-to-bar production and a strong connection to the local area. An easy stop during a day around Dimaro, especially in uncertain weather.',
      de: 'Café und Chocolaterie eines im Val di Sole entstandenen Herstellers mit Bean-to-Bar-Produktion und starkem Bezug zur Region. Eine unkomplizierte Pause in Dimaro, besonders bei wechselhaftem Wetter.'
    }
  },
  {
    id: 'ponte-sospeso-ragaiolo',
    name: 'Ponte Sospeso sul Ragaiolo',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.4062575, lng: 10.7896954 },
    season: 'summer',
    tags: ['easy_hikes', 'adventure'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/ponte-sospeso',
      en: 'https://www.visitvaldisole.it/en/suspension-bridge',
      de: 'https://www.visitvaldisole.it/de/haengebruecke',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4062575,10.7896954',
    description: {
      it: 'Passeggiata breve e scenografica in Val di Rabbi che porta al ponte sospeso sopra la cascata del Ragaiolo. Facile da inserire in mezza giornata e combinabile con altre tappe della valle.',
      en: 'A short and scenic walk in Val di Rabbi leading to the suspension bridge above the Ragaiolo waterfall. Easy to fit into half a day and combine with other stops in the valley.',
      de: 'Kurze, landschaftlich schöne Wanderung im Val di Rabbi zur Hängebrücke über dem Ragaiolo-Wasserfall. Gut für einen halben Tag und leicht mit anderen Zielen im Tal kombinierbar.'
    }
  },
  {
    id: 'cascate-saent',
    name: 'Cascate di Saènt',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.4367478, lng: 10.7688761 },
    season: 'summer',
    tags: ['easy_hikes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/stelviobus-rabbi',
      en: 'https://www.visitvaldisole.it/en/stelviobus-rabbi',
      de: 'https://www.visitvaldisole.it/de/stelviobus-rabbi',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4367478,10.7688761',
    description: {
      it: 'Una delle escursioni classiche della Val di Rabbi: sentiero nel Parco Nazionale dello Stelvio fino ai grandi salti d’acqua del Saènt. È una giornata di montagna accessibile senza essere una semplice passeggiata urbana.',
      en: 'One of the classic outings in Val di Rabbi: a trail through Stelvio National Park to the impressive Saènt waterfalls. A proper mountain experience without requiring a highly technical hike.',
      de: 'Eine der klassischen Touren im Val di Rabbi: durch den Nationalpark Stilfserjoch zu den eindrucksvollen Saènt-Wasserfällen. Ein echtes Bergerlebnis, ohne technisch besonders anspruchsvoll zu sein.'
    }
  },
  {
    id: 'flying-park',
    name: 'Flying Park',
    location: 'Malé',
    coordinates: { lat: 46.349601, lng: 10.922814 },
    season: 'summer',
    tags: ['adventure'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.flyingpark.it/',
      en: 'https://www.flyingpark.it/',
      de: 'https://www.flyingpark.it/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.349601,10.922814',
    description: {
      it: 'Parco avventura tra i larici di Malé con percorsi acrobatici, ponti sospesi, carrucole e attività adatte a età diverse. Una delle opzioni più immediate quando vuoi qualcosa di attivo senza organizzare un’intera escursione.',
      en: 'An adventure park in the larch woods of Malé, with aerial courses, suspended bridges, ziplines and activities for different ages. One of the easiest options when you want an active experience without planning a full hike.',
      de: 'Abenteuerpark im Lärchenwald von Malé mit Hochseilparcours, Hängebrücken, Seilrutschen und Angeboten für verschiedene Altersgruppen. Ideal für Action ohne eine ganze Bergtour planen zu müssen.'
    }
  },
  {
    id: 'trentino-wild-caldes',
    name: 'Trentino Wild – Caldes',
    location: 'Caldes',
    coordinates: { lat: 46.3612823, lng: 10.9439916 },
    season: 'summer',
    tags: ['adventure'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://trentinowild.it/it/',
      en: 'https://trentinowild.it/en/',
      de: 'https://trentinowild.it/de/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3612823,10.9439916',
    description: {
      it: 'Una delle basi di Trentino Wild, centro outdoor con rafting e numerose attività d’avventura. Da guardare quando vuoi organizzare una giornata più adrenalinica sul Noce o provare più esperienze nello stesso centro.',
      en: 'One of Trentino Wild’s outdoor bases, offering rafting and a broad range of adventure activities. A strong option for an adrenaline-focused day on the Noce or for combining several activities with one operator.',
      de: 'Einer der Standorte von Trentino Wild mit Rafting und vielen weiteren Outdoor-Aktivitäten. Eine gute Wahl für einen actionreichen Tag am Noce oder mehrere Erlebnisse bei einem Anbieter.'
    }
  },
  {
    id: 'trentino-wild-dimaro',
    name: 'Trentino Wild – Dimaro',
    location: 'Dimaro Folgarida',
    coordinates: { lat: 46.3257112, lng: 10.8626048 },
    season: 'summer',
    tags: ['adventure'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://trentinowild.it/it/',
      en: 'https://trentinowild.it/en/',
      de: 'https://trentinowild.it/de/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3257112,10.8626048',
    description: {
      it: 'Base outdoor vicinissima a Casa Tiziana, utile soprattutto per rafting e attività organizzate sul territorio. È una delle opzioni più comode quando vuoi aggiungere avventura alla giornata senza allontanarti molto.',
      en: 'An outdoor base very close to Casa Tiziana, particularly useful for rafting and organised activities in the valley. One of the most convenient choices when you want some adventure without travelling far.',
      de: 'Outdoor-Base ganz in der Nähe von Casa Tiziana, besonders für Rafting und organisierte Aktivitäten im Tal. Eine der bequemsten Optionen für Abenteuer ohne lange Anfahrt.'
    }
  },
  {
    id: 'ursus-adventures',
    name: 'Ursus Adventures',
    location: 'Ossana',
    coordinates: { lat: 46.3100576, lng: 10.7411102 },
    season: 'both',
    tags: ['adventure'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/info/ursus-adventures',
      en: 'https://www.visitvaldisole.it/en/info/ursus-adventures',
      de: 'https://www.visitvaldisole.it/de/info/ursus-adventures',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3100576,10.7411102',
    description: {
      it: 'Centro outdoor di Ossana con rafting, canyoning, ferrate, bike, trekking e diverse attività anche invernali. Utile quando vuoi scegliere l’esperienza in base al livello di adrenalina e non soltanto una singola disciplina.',
      en: 'An outdoor centre in Ossana offering rafting, canyoning, via ferrata, biking, trekking and several winter activities. Useful when you want to choose by level of adventure rather than commit to just one sport.',
      de: 'Outdoor-Zentrum in Ossana mit Rafting, Canyoning, Klettersteigen, Bike, Trekking und verschiedenen Winteraktivitäten. Praktisch, wenn du nach Erlebnisgrad statt nach einer einzigen Sportart auswählen möchtest.'
    }
  },
  {
    id: 'percorso-kneipp-rabbi',
    name: 'Percorso Kneipp di Rabbi',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.3997157, lng: 10.8442666 },
    season: 'summer',
    tags: ['relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.valdirabbi.com/it/percorso-kneipp',
      en: 'https://www.valdirabbi.com/it/percorso-kneipp',
      de: 'https://www.valdirabbi.com/it/percorso-kneipp',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3997157,10.8442666',
    description: {
      it: 'Percorso benessere all’aperto in Val di Rabbi, pensato per camminare nell’acqua e alternare stimoli diversi secondo il metodo Kneipp. Funziona bene come tappa leggera da abbinare a una giornata nella valle.',
      en: 'An outdoor wellness route in Val di Rabbi based on the Kneipp method, combining walking in water with different sensory stations. Works well as a light stop during a broader day in the valley.',
      de: 'Outdoor-Wellnessweg im Val di Rabbi nach der Kneipp-Methode mit Wasserbecken und verschiedenen Reizen. Gut als entspannte Etappe innerhalb eines Tages im Tal.'
    }
  },
  {
    id: 'pista-ciclabile-val-di-sole',
    name: 'Pista Ciclabile Val di Sole',
    location: 'Val di Sole',
    coordinates: { lat: 46.3198153, lng: 10.8371135 },
    season: 'summer',
    tags: ['adventure', 'relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/activity/pistaciclabilevaldisole-10085',
      en: 'https://www.visitvaldisole.it/en/activity/pistaciclabilevaldisole-10085',
      de: 'https://www.visitvaldisole.it/de/activity/pistaciclabilevaldisole-10085',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3198153,10.8371135',
    description: {
      it: 'La ciclabile segue in gran parte il Fiume Noce e permette di attraversare la valle con pendenze generalmente contenute. Puoi usarla per una pedalata tranquilla oppure costruire un’uscita più lunga combinandola con treno o bici.',
      en: 'The cycle path follows the Noce river for much of its route and crosses the valley with generally gentle gradients. It works for an easy ride or a longer day by combining cycling with local transport.',
      de: 'Der Radweg folgt größtenteils dem Fluss Noce und durchquert das Tal mit meist moderaten Steigungen. Geeignet für eine entspannte Tour oder einen längeren Ausflug in Kombination mit öffentlichen Verkehrsmitteln.'
    }
  },
  {
    id: 'terme-pejo',
    name: 'Terme di Pejo',
    location: 'Peio Fonti',
    coordinates: { lat: 46.3544237, lng: 10.6631559 },
    season: 'both',
    tags: ['relax', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: {
      it: 'https://www.termepejo.it/',
      en: 'https://www.termepejo.it/',
      de: 'https://www.termepejo.it/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3544237,10.6631559',
    description: {
      it: 'Centro termale nel Parco Nazionale dello Stelvio con area wellness, trattamenti e acque minerali di Pejo. È una delle alternative migliori quando vuoi rallentare o il meteo rovina i programmi all’aperto.',
      en: 'A thermal spa in Stelvio National Park with wellness facilities, treatments and Pejo mineral waters. One of the best alternatives when you want a slower day or the weather disrupts outdoor plans.',
      de: 'Thermalzentrum im Nationalpark Stilfserjoch mit Wellnessbereich, Anwendungen und Pejo-Mineralwasser. Eine der besten Alternativen für einen ruhigen Tag oder bei schlechtem Wetter.'
    }
  },
  {
  id: 'bike-park-pontedilegno-tonale',
  name: 'Bike Park Pontedilegno-Tonale',
  location: 'Passo Tonale · Temù',
  coordinates: null,
  season: 'summer',
  tags: ['adventure'],
  bookingRecommended: false,
  driveMinutes: 45,
  website: {
    it: 'https://www.visitvaldisole.it/it/bike-park-pontedilegno-tonale',
    en: 'https://www.visitvaldisole.it/en/pontedilegnotonale-bike-park',
    de: 'https://www.visitvaldisole.it/de/bike-park-ponte-di-legno-tonale',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bike+Park+Pontedilegno+Tonale',
  description: {
    it: 'Un bike park che si sviluppa dal Passo Tonale fino a Temù, con 8 trail di difficoltà diversa tra downhill, freeride, paraboliche e tratti flow. È pensato sia per rider esperti sia per chi vuole provare qualcosa di più accessibile, ed è una bella alternativa al Bike Park di Daolasa.',
    en: 'A bike park stretching from Passo Tonale all the way to Temù, with 8 trails of different difficulty levels featuring downhill, freeride, berms and flow sections. It works both for experienced riders and for those looking for something more approachable, making it a great alternative to the Daolasa Bike Park.',
    de: 'Ein Bikepark, der sich vom Passo Tonale bis nach Temù erstreckt, mit 8 Trails unterschiedlicher Schwierigkeitsgrade, Downhill, Freeride, Steilkurven und flowigen Abschnitten. Er eignet sich sowohl für erfahrene Fahrer als auch für alle, die etwas Zugänglicheres ausprobieren möchten, und ist eine schöne Alternative zum Bikepark in Daolasa.'
  }
},
  {
  id: 'malga-mare-rifugio-larcher',
  name: 'Malga Mare e Rifugio Larcher',
  location: 'Val de la Mare · Peio',
  coordinates: null,
  season: 'summer',
  tags: ['challenging_hikes', 'high_altitude'],
  bookingRecommended: false,
  driveMinutes: 50,
  website: {
    it: 'https://www.visitvaldisole.it/it/activity/rifugiolarcher___laforcola-10726',
    en: 'https://www.visitvaldisole.it/en/activity/rifugiolarcher___laforcola-10726',
    de: 'https://www.visitvaldisole.it/de/activity/rifugiolarcher___laforcola-10726',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Malga+Mare+Peio',
  description: {
    it: 'Malga Mare è già una bellissima meta a oltre 2000 metri, immersa nella Val de la Mare. Se hai voglia di salire ancora, da qui parte il sentiero per il Rifugio Larcher, tra cascate, boschi di larici e panorami sempre più aperti sul gruppo del Cevedale. Se invece vuoi prendertela con calma, puoi anche fermarti alla malga e goderti semplicemente il paesaggio.',
    en: 'Malga Mare is already a beautiful destination at over 2,000 metres, set in the Val de la Mare. If you feel like going higher, the trail to Rifugio Larcher starts from here, passing waterfalls and larch woods before opening onto increasingly wide views of the Cevedale group. If you prefer a more relaxed day, you can simply stay at the malga and enjoy the scenery.',
    de: 'Malga Mare ist bereits ein wunderschönes Ziel auf über 2.000 Metern in der Val de la Mare. Wenn du noch höher hinaus möchtest, startet von hier der Weg zum Rifugio Larcher, vorbei an Wasserfällen und Lärchenwäldern mit immer weiteren Ausblicken auf die Cevedale-Gruppe. Wenn du es gemütlicher angehen möchtest, kannst du auch einfach bei der Malga bleiben und die Landschaft genießen.'
  }
},
  {
    id: 'malga-monte-sole',
    name: 'Malga Monte Sole',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.3908914, lng: 10.7712158 },
    season: 'both',
    tags: ['easy_hikes', 'high_altitude', 'typical_food'],
    bookingRecommended: true,
    phone: '+39 340 335 4361',
    driveMinutes: null,
    website: {
      it: 'https://www.malgamontesole.it/',
      en: 'https://www.malgamontesole.it/',
      de: 'https://www.malgamontesole.it/',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3908914,10.7712158',
    description: {
      it: 'La malga si affaccia sulla Val di Rabbi dai pascoli della Val Cércen. In inverno la malga organizza la salita in motoslitta su prenotazione, in date prestabilite. Per scendere in slittino verifica prima le condizioni della strada forestale e organizzati per portare il tuo.',
      en: 'The hut looks out over Val di Rabbi from the pastures of Val Cércen. In winter you can book a snowmobile ride up on selected days. If you plan to sled down, check the forest road conditions with the hut and arrange to bring your own sled.',
      de: 'Von den Weiden im Val Cércen blickst du ins Val di Rabbi. Im Winter kannst du an ausgewählten Tagen die Auffahrt mit dem Motorschlitten buchen. Für die Abfahrt mit der Rodel frag vorab auf der Alm nach dem Zustand des Forstwegs und bring deine eigene Rodel mit.',
    }
  },
  {
  id: 'malga-fratte',
  name: 'Malga Fratte',
  location: 'Val di Rabbi',
  coordinates: { lat: 46.4139, lng: 10.8487 },
  season: 'both',
  tags: ['easy_hikes', 'typical_food'],
  bookingRecommended: true,
  phone: '+39 331 4633633',
  driveMinutes: 30,
  website: {
      it: 'https://www.malgafratte.com/',
      en: 'https://www.malgafratte.com/',
      de: 'https://www.malgafratte.com/',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Malga+Fratte+Val+di+Rabbi',
  description: {
    it: 'La passeggiata da Plan passa vicino al ponte sospeso sul torrente Ragaiolo. Per un pranzo sulla neve, chiedi alla malga se puoi salire in motoslitta e scendere con uno slittino a noleggio. Fatti indicare dove riconsegnarlo a valle.',
    en: 'The walk from Plan takes you past the suspension bridge over the Ragaiolo. For a winter lunch, ask the hut whether you can go up by snowmobile and come down on a rental sled. Check where to leave it in the valley.',
    de: 'Der Weg ab Plan führt an der Hängebrücke über den Ragaiolo vorbei. Frag im Winter vor dem Mittagessen auf der Alm nach der Auffahrt per Motorschlitten und der Abfahrt mit einer Leihrodel. Kläre auch, wo du sie im Tal zurückgibst.',
  },
},
  {
    id: 'lago-caprioli',
    name: 'Lago dei Caprioli',
    location: 'Pellizzano',
    coordinates: { lat: 46.2919444, lng: 10.7669444 },
    season: 'both',
    tags: ['lakes', 'easy_hikes', 'relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/lakebus',
      en: 'https://www.visitvaldisole.it/en/lakebus',
      de: 'https://www.visitvaldisole.it/de/lakebus',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2919444,10.7669444',
    description: {
      it: 'Uno dei laghi più conosciuti della Val di Sole, circondato dal bosco sopra Pellizzano. Puoi raggiungerlo in auto come semplice gita oppure a piedi con itinerari più lunghi; in alta stagione conviene controllare mobilità e parcheggi prima di partire.',
      en: 'One of Val di Sole’s best-known lakes, set in the woods above Pellizzano. You can visit it as an easy outing or reach it on foot via longer routes; in peak season check transport and parking arrangements before leaving.',
      de: 'Einer der bekanntesten Seen im Val di Sole, oberhalb von Pellizzano im Wald gelegen. Als einfache Ausfahrt oder über längere Wanderwege erreichbar; in der Hochsaison vorher Mobilität und Parkregelung prüfen.'
    }
  },
  {
  id: 'giro-lago-pian-palu',
  name: 'Giro del Lago di Pian Palù',
  location: 'Val di Peio',
  coordinates: null,
  season: 'summer',
  tags: ['easy_hikes', 'lakes'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
    it: 'https://www.visitvaldisole.it/it/activity/girodellagodipianpal__-28239',
    en: 'https://www.visitvaldisole.it/en/activity/girodellagodipianpal__-28239',
    de: 'https://www.visitvaldisole.it/de/activity/girodellagodipianpal__-28239',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lago+di+Pian+Palu+Peio',
  description: {
    it: 'Un giro ad anello semplice attorno al Lago di Pian Palù, nel Parco Nazionale dello Stelvio. Circa 7 km tra boschi, larici secolari e scorci sulle acque color smeraldo del lago: una passeggiata molto bella anche senza cercare una giornata impegnativa.',
    en: 'An easy circular walk around Lake Pian Palù inside Stelvio National Park. About 7 km through woods, centuries-old larches and beautiful views over the lake’s emerald waters: a great choice when you want a scenic walk without a demanding day.',
    de: 'Eine einfache Rundwanderung um den Pian-Palù-See im Nationalpark Stilfserjoch. Rund 7 km durch Wälder, jahrhundertealte Lärchen und mit schönen Blicken auf das smaragdgrüne Wasser – ideal für einen aussichtsreichen, aber entspannten Wandertag.'
  }
},
  {
    id: 'lago-malghette',
    name: 'Lago delle Malghette',
    location: 'Folgarida / Madonna di Campiglio',
    coordinates: { lat: 46.2668457, lng: 10.8189001 },
    season: 'summer',
    tags: ['lakes', 'easy_hikes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/activity/malghetaut_lagodellemalghette-26247',
      en: 'https://www.visitvaldisole.it/en/activity/malghetaut_lagodellemalghette-26247',
      de: 'https://www.visitvaldisole.it/de/activity/malghetaut_lagodellemalghette-26247',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2668457,10.8189001',
    description: {
      it: 'Lago alpino con vista sulle Dolomiti di Brenta, raggiungibile con diversi itinerari da Folgarida, Malghet Aut e zone vicine. È una delle gite in quota più facili da adattare al tempo e alla voglia di camminare.',
      en: 'An alpine lake with views towards the Brenta Dolomites, reachable by several routes from Folgarida, Malghet Aut and nearby areas. One of the easiest high-altitude outings to adapt to your available time and walking level.',
      de: 'Alpensee mit Blick auf die Brenta-Dolomiten, über verschiedene Routen von Folgarida, Malghet Aut und Umgebung erreichbar. Eine der flexibelsten Touren in höherer Lage – je nach Zeit und Wanderlust.'
    }
  },
  {
    id: 'rifugio-solander',
    name: 'Rifugio Solander',
    location: 'Alpe Daolasa',
    coordinates: { lat: 46.2810065, lng: 10.833104 },
    season: 'both',
    tags: ['high_altitude', 'easy_hikes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/activity/passeggiataalrifugiosolander-10305',
      en: 'https://www.visitvaldisole.it/en/activity/passeggiataalrifugiosolander-10305',
      de: 'https://www.visitvaldisole.it/de/activity/passeggiataalrifugiosolander-10305',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2810065,10.833104',
    description: {
      it: 'Rifugio in quota nell’area Folgarida-Marilleva, raggiungibile comodamente con gli impianti e poi a piedi. In estate è una base semplice per passeggiate panoramiche; in inverno si trova direttamente nel comprensorio sciistico.',
      en: 'A high-altitude refuge in the Folgarida-Marilleva area, conveniently reached by lift and then on foot. In summer it is an easy base for panoramic walks; in winter it sits directly within the ski area.',
      de: 'Berghütte im Gebiet Folgarida-Marilleva, bequem mit den Liften und anschließend zu Fuß erreichbar. Im Sommer Ausgangspunkt für Panoramawanderungen, im Winter direkt im Skigebiet.'
    }
  },
  {
    id: 'rifugio-orso-bruno',
    name: 'Rifugio Orso Bruno',
    location: 'Monte Vigo',
    coordinates: { lat: 46.2867832, lng: 10.8193827 },
    season: 'both',
    tags: ['high_altitude', 'easy_hikes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldisole.it/it/activity/trekkingalrifugioorsobruno-10552',
      en: 'https://www.visitvaldisole.it/en/activity/trekkingalrifugioorsobruno-10552',
      de: 'https://www.visitvaldisole.it/de/activity/trekkingalrifugioorsobruno-10552',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2867832,10.8193827',
    description: {
      it: 'Rifugio sul Monte Vigo, sopra l’area di Folgarida-Marilleva. In estate si raggiunge con una bella camminata in quota; in inverno diventa una tappa naturale durante una giornata sugli sci.',
      en: 'A mountain refuge on Monte Vigo above the Folgarida-Marilleva area. In summer it is reached by a scenic high-altitude walk; in winter it becomes a natural stop during a ski day.',
      de: 'Berghütte am Monte Vigo oberhalb von Folgarida-Marilleva. Im Sommer über eine schöne Höhenwanderung erreichbar, im Winter ein natürlicher Zwischenstopp beim Skifahren.'
    }
  },
  {
    id: 'giro-cinque-laghi',
    name: 'Giro dei 5 Laghi',
    location: 'Madonna di Campiglio',
    coordinates: { lat: 46.2259233, lng: 10.801027 },
    season: 'summer',
    tags: ['challenging_hikes', 'high_altitude', 'lakes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.campigliodolomiti.it/it/itinerari/giro-dei-5-laghi',
      en: 'https://www.campigliodolomiti.it/en/itinerari/giro-dei-5-laghi',
      de: 'https://www.campigliodolomiti.it/de/itinerari/giro-dei-5-laghi',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2259233,10.801027',
    description: {
      it: 'Grande classico di Madonna di Campiglio: un itinerario lungo e impegnativo tra laghi alpini e rocce del gruppo Presanella. È una giornata intera e richiede una buona preparazione fisica, quindi va pianificato con meteo stabile.',
      en: 'A Madonna di Campiglio classic: a long and demanding route through alpine lakes and the rocky Presanella landscape. It is a full-day hike requiring good fitness and should be planned for stable weather.',
      de: 'Klassiker bei Madonna di Campiglio: lange und anspruchsvolle Tour zwischen Bergseen und der Felslandschaft der Presanella. Eine Ganztagestour für gute Kondition und stabiles Wetter.'
    }
  },
  {
    id: 'groste',
    name: 'Passo del Grostè',
    location: 'Madonna di Campiglio',
    coordinates: { lat: 46.2116111, lng: 10.9028497 },
    season: 'both',
    tags: ['high_altitude', 'easy_hikes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.campigliodolomiti.it/it/landing/photopark/dettagli/sentiero-groste-rifugio-tuckett',
      en: 'https://www.campigliodolomiti.it/en/landing/photopark/dettagli/sentiero-groste-rifugio-tuckett',
      de: 'https://www.campigliodolomiti.it/de/landing/photopark/dettagli/sentiero-groste-rifugio-tuckett',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2116111,10.9028497',
    description: {
      it: 'Una delle porte più spettacolari alle Dolomiti di Brenta, raggiungibile in quota con la telecabina del Grostè. Da qui puoi fermarti per il panorama oppure partire per escursioni come il sentiero verso il Rifugio Tuckett.',
      en: 'One of the most spectacular gateways to the Brenta Dolomites, reached at altitude by the Grostè gondola. From here you can simply enjoy the views or start hikes such as the trail towards Rifugio Tuckett.',
      de: 'Einer der eindrucksvollsten Zugänge zu den Brenta-Dolomiten, mit der Grostè-Bahn bequem in der Höhe erreichbar. Von hier kannst du nur das Panorama genießen oder Touren wie zum Rifugio Tuckett starten.'
    }
  },
  {
  id: 'diga-careser',
  name: 'Diga e Lago del Careser',
  location: 'Val di Peio',
  coordinates: { lat: 46.415111, lng: 10.680992 },
  season: 'summer',
  tags: ['challenging_hikes', 'high_altitude', 'lakes'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/esperienze/andar-per-monti-larici-di-cavaion-laghi-del-cevedale',
      en: 'https://www.visitvaldisole.it/en/experiences/andar-per-monti-larici-di-cavaion-laghi-del-cevedale',
      de: 'https://www.visitvaldisole.it/de/seiten/5-top-exkursionen',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Diga+del+Careser+Peio',
  description: {
    it: 'Una delle escursioni più belle nella zona del Cevedale: si sale fino alla grande diga del Careser, circondata da un ambiente alpino aperto e spettacolare. È una vera giornata di trekking, con quota e dislivello importanti, quindi meglio partire preparati e con meteo stabile.',
    en: 'One of the most rewarding hikes in the Cevedale area, leading to the large Careser reservoir in a wide and spectacular alpine setting. This is a proper trekking day with significant altitude and elevation gain, so good preparation and stable weather are important.',
    de: 'Eine der schönsten Wanderungen im Cevedale-Gebiet führt zum großen Careser-Stausee in einer offenen und eindrucksvollen Hochgebirgslandschaft. Eine richtige Tagestour mit beträchtlicher Höhe und Höhendifferenz – gute Vorbereitung und stabiles Wetter sind wichtig.'
  }
},
{
  id: 'ghiacciaio-presena',
  name: 'Ghiacciaio Presena e Panorama 3000',
  location: 'Passo del Tonale',
  coordinates: { lat: 46.2208, lng: 10.5788 },
  season: 'summer',
  tags: ['easy_hikes', 'high_altitude'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/activity/presena_gletscher-24338',
      en: 'https://www.visitvaldisole.it/en/activity/presena_gletscher-24338',
      de: 'https://www.visitvaldisole.it/de/activity/presena_gletscher-24338',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ghiacciaio+Presena+Passo+del+Tonale',
  description: {
    it: 'Uno dei modi più semplici per arrivare davvero in alta montagna: dal Passo del Tonale si sale con gli impianti fino a Passo Paradiso e poi verso il Presena, sfiorando quota 3000 metri. Panorami enormi sull’Adamello-Presanella e possibilità di fare anche brevi passeggiate in quota.',
    en: 'One of the easiest ways to experience real high mountains: lifts take you from Passo del Tonale to Passo Paradiso and then towards Presena, almost reaching 3,000 metres. Expect huge views over the Adamello-Presanella group and the option of short walks at altitude.',
    de: 'Eine der einfachsten Möglichkeiten, echtes Hochgebirge zu erleben: Vom Passo del Tonale geht es mit den Liften zum Passo Paradiso und weiter Richtung Presena bis fast auf 3.000 Meter. Große Ausblicke auf die Adamello-Presanella-Gruppe und kurze Wanderungen in der Höhe sind möglich.'
  }
},
{
  id: 'cascate-valorz',
  name: 'Cascate di Valorz',
  location: 'Val di Rabbi',
  coordinates: { lat: 46.407, lng: 10.833 },
  season: 'both',
  tags: ['easy_hikes'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/activity/kneippcourse_valorzwaterfalls-41657',
      en: 'https://www.visitvaldisole.it/en/activity/kneippcourse_valorzwaterfalls-41657',
      de: 'https://www.visitvaldisole.it/de/activity/kneippcourse_valorzwaterfalls-41657',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cascate+di+Valorz+Rabbi',
  description: {
    it: 'Una passeggiata molto piacevole nella parte più vicina della Val di Rabbi, tra bosco, masi e il torrente Valorz. Le cascate sono belle d’estate e ancora più particolari in inverno quando il gelo trasforma la conca in un piccolo anfiteatro di ghiaccio.',
    en: 'A very pleasant walk in the lower Val di Rabbi, through woods, traditional farmhouses and the Valorz stream. The waterfalls are beautiful in summer and especially striking in winter when the cold turns the valley into a small amphitheatre of ice.',
    de: 'Eine sehr schöne Wanderung im unteren Val di Rabbi durch Wald, traditionelle Höfe und entlang des Valorz-Bachs. Im Sommer sind die Wasserfälle sehenswert, im Winter verwandelt Frost das Tal in ein kleines Amphitheater aus Eis.'
  }
},
{
  id: 'croce-della-pace',
  name: 'Croce della Pace e Laghi del Malghet',
  location: 'Marilleva',
  coordinates: { lat: 46.295, lng: 10.801 },
  season: 'summer',
  tags: ['challenging_hikes', 'high_altitude'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/activity/tour-26292',
      en: 'https://www.visitvaldisole.it/en/activity/tour-26292',
      de: 'https://www.visitvaldisole.it/de/activity/tour-26292',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Croce+della+Pace+Mezzana',
  description: {
    it: 'Escursione panoramica sopra Marilleva che passa dai due Laghi del Malghet e sale fino alla Croce della Pace. Il tratto finale raggiunge una cresta rocciosa e richiede passo sicuro: una bella scelta per chi cerca una giornata di montagna più impegnativa.',
    en: 'A panoramic hike above Marilleva passing the two Malghet lakes before climbing to the Cross of Peace. The final section reaches a rocky ridge and requires a confident step, making this a good choice for a more demanding mountain day.',
    de: 'Panoramische Wanderung oberhalb von Marilleva über die beiden Malghet-Seen bis zum Friedenskreuz. Der letzte Abschnitt führt auf einen felsigen Grat und verlangt Trittsicherheit – eine gute Wahl für einen anspruchsvolleren Bergtag.'
  }
},
{
  id: 'rifugio-vioz',
  name: 'Rifugio Mantova al Vioz',
  location: 'Peio',
  coordinates: { lat: 46.3993132, lng: 10.635833 },
  season: 'summer',
  tags: ['challenging_hikes', 'high_altitude'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.prenotarifugi.cai.it/dettaglio/?id_cai=921800101',
      en: 'https://www.prenotarifugi.cai.it/dettaglio/?id_cai=921800101',
      de: 'https://www.prenotarifugi.cai.it/dettaglio/?id_cai=921800101',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3993132,10.635833',
  description: {
    it: 'Una delle grandi escursioni dell’alta Val di Peio: il Rifugio Vioz si trova a 3535 metri, poco sotto la cima. Conviene salire da Peio Fonti prima con la telecabina fino a Tarlenta e poi con la seggiovia Doss dei Gembri, ma da lì resta comunque una lunga salita in alta montagna. Solo per escursionisti allenati e con condizioni meteo adatte.',
    en: 'One of the major hikes of upper Val di Peio: Rifugio Vioz sits at 3,535 metres, just below the summit. It makes sense to use the gondola from Peio Fonti to Tarlenta and then the Doss dei Gembri chairlift, but a long high-altitude climb still remains. Recommended only for fit hikers and suitable weather conditions.',
    de: 'Eine der großen Touren im oberen Val di Peio: Das Rifugio Vioz liegt auf 3.535 Metern knapp unterhalb des Gipfels. Sinnvoll ist die Auffahrt von Peio Fonti mit der Gondel nach Tarlenta und anschließend mit dem Sessellift Doss dei Gembri, doch danach bleibt noch ein langer Aufstieg im Hochgebirge. Nur für trainierte Wanderer bei geeigneten Wetterbedingungen.'
  }
},
{
  id: 'malga-valbiolo',
  name: 'Malga Valbiolo e Villaggio delle Marmotte',
  location: 'Passo del Tonale',
  coordinates: { lat: 46.265, lng: 10.602 },
  season: 'summer',
  tags: ['easy_hikes', 'high_altitude', 'relax'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/activity/tour-28072',
      en: 'https://www.visitvaldisole.it/en/activity/tour-28072',
      de: 'https://www.visitvaldisole.it/de/activity/tour-28072',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Malga+Valbiolo+Passo+del+Tonale',
  description: {
    it: 'Passeggiata panoramica dal Passo del Tonale attraverso i prati d’alta quota fino a Malga Valbiolo. In cima trovi anche un piccolo lago e il Villaggio delle Marmotte, particolarmente adatto alle famiglie. Se vuoi accorciare la giornata puoi utilizzare la seggiovia Valbiolo.',
    en: 'A panoramic walk from Passo del Tonale through high-altitude meadows to Malga Valbiolo. At the top there is also a small lake and the Marmot Village, especially suitable for families. The Valbiolo chairlift can be used to make the outing shorter.',
    de: 'Panoramische Wanderung vom Passo del Tonale durch Hochgebirgswiesen zur Malga Valbiolo. Oben befinden sich auch ein kleiner See und das Murmeltierdorf, besonders schön für Familien. Wer die Tour verkürzen möchte, kann den Valbiolo-Sessellift nutzen.'
  }
},
{
  id: 'castello-san-michele',
  name: 'Castello San Michele - Ossana',
  location: 'Ossana',
  coordinates: { lat: 46.306, lng: 10.737 },
  season: 'both',
  tags: ['relax', 'rain'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/castello-san-michele',
      en: 'https://www.visitvaldisole.it/en/castle-san-michele',
      de: 'https://www.visitvaldisole.it/de/seiten/eventi-culturali-de',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Castello+San+Michele+Ossana',
  description: {
    it: 'Il castello che domina Ossana è una delle visite culturali più interessanti della valle. Puoi salire nel mastio, visitare le mura con audioguida e poi fare due passi nel borgo. In estate ospita spesso laboratori ed eventi; nel periodo natalizio Ossana si riempie dei suoi famosi presepi.',
    en: 'The castle overlooking Ossana is one of the most interesting cultural visits in the valley. You can climb the tower, explore the walls with an audio guide and then walk through the village. Summer often brings events and workshops, while at Christmas Ossana becomes famous for its nativity displays.',
    de: 'Die Burg oberhalb von Ossana gehört zu den interessantesten kulturellen Zielen im Tal. Du kannst den Turm besteigen, die Mauern mit Audioguide erkunden und anschließend durch das Dorf spazieren. Im Sommer gibt es häufig Veranstaltungen, zur Weihnachtszeit ist Ossana für seine vielen Krippen bekannt.'
  }
},
{
  id: 'castel-thun',
  name: 'Castel Thun',
  location: 'Vigo di Ton – Val di Non',
  coordinates: { lat: 46.2877, lng: 11.0905 },
  season: 'both',
  tags: ['relax', 'rain'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.buonconsiglio.it/castel-thun/organizza-la-tua-visita/',
      en: 'https://www.buonconsiglio.it/castel-thun/organizza-la-tua-visita/',
      de: 'https://www.buonconsiglio.it/castel-thun/organizza-la-tua-visita/',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Castel+Thun+Vigo+di+Ton',
  description: {
    it: 'Uno dei castelli più belli del Trentino, immerso nei meleti della Val di Non. Vale la visita sia per gli ambienti interni e gli arredi storici sia per il complesso di mura, cortili e giardini che domina la valle. Una bella alternativa quando vuoi fare qualcosa di diverso dalla montagna.',
    en: 'One of the most beautiful castles in Trentino, surrounded by the apple orchards of Val di Non. It is worth visiting both for its historic interiors and furnishings and for the walls, courtyards and gardens overlooking the valley. A great alternative when you want a break from mountain activities.',
    de: 'Eines der schönsten Schlösser im Trentino, umgeben von den Apfelgärten des Val di Non. Sehenswert sind sowohl die historischen Innenräume und Möbel als auch Mauern, Höfe und Gärten mit Blick über das Tal. Eine schöne Abwechslung zu einem Tag in den Bergen.'
  }
},
{
  id: 'forti-del-tonale',
  name: 'Forti del Tonale',
  location: 'Passo del Tonale',
  coordinates: { lat: 46.257, lng: 10.584 },
  season: 'summer',
  tags: ['easy_hikes', 'high_altitude'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/activity/passotonalefortemeroefortezaccarana-38242',
      en: 'https://www.visitvaldisole.it/en/activity/passotonalefortemeroefortezaccarana-38242',
      de: 'https://www.visitvaldisole.it/de/activity/passotonalefortemeroefortezaccarana-38242',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ospizio+San+Bartolomeo+Passo+Tonale',
  description: {
    it: 'Una camminata molto particolare sull’altopiano del Tonale, seguendo le vecchie strade militari tra Forte Mero, le Caserme di Strino e Forte Zaccarana. Il percorso è panoramico, con resti della Prima Guerra Mondiale sparsi lungo il tragitto. Se ti interessa la storia, lungo la strada che sale da Vermiglio trovi anche Forte Strino, il meglio conservato della zona.',
    en: 'A very unusual walk across the Tonale plateau, following old military roads between Forte Mero, the Strino barracks and Forte Zaccarana. The route is panoramic, with First World War remains scattered along the way. If you are interested in history, Forte Strino, the best-preserved fort in the area, is also found along the road up from Vermiglio.',
    de: 'Eine besondere Wanderung über das Tonale-Plateau auf alten Militärstraßen zwischen Forte Mero, den Strino-Kasernen und Forte Zaccarana. Die Strecke ist aussichtsreich, mit zahlreichen Überresten aus dem Ersten Weltkrieg. Wer sich für Geschichte interessiert, findet an der Straße von Vermiglio außerdem Forte Strino, die am besten erhaltene Festung der Gegend.'
  }
},
{
  id: 'case-volanti-pejo',
  name: 'Le Case Volanti',
  location: 'Peio',
  coordinates: { lat: 46.363, lng: 10.666 },
  season: 'summer',
  tags: ['easy_hikes', 'adventure', 'relax'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/le-case-volanti-pejo',
      en: 'https://www.visitvaldisole.it/en/pages/case-volanti-pejo-en',
      de: 'https://www.visitvaldisole.it/de/seiten/case-volanti-pejo-de',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pejo+Kinderland+Tarlenta',
  description: {
    it: 'Un percorso nel bosco pensato soprattutto per le famiglie, con cinque casette sospese tra i larici e piccoli giochi e attività lungo il sentiero. Si raggiunge comodamente con la telecabina da Peio Fonti fino a Tarlenta e il giro richiede circa 2-3 ore senza dislivelli impegnativi.',
    en: 'A woodland trail designed especially for families, with five small houses suspended among the larch trees and games and activities along the route. It is easily reached by gondola from Peio Fonti to Tarlenta, and the full loop takes around 2-3 hours without demanding elevation gain.',
    de: 'Ein Waldweg speziell für Familien mit fünf zwischen den Lärchen schwebenden Häuschen sowie Spielen und kleinen Aktivitäten entlang der Strecke. Er ist bequem mit der Gondel von Peio Fonti nach Tarlenta erreichbar; für die Runde solltest du etwa 2-3 Stunden einplanen, ohne größere Höhenunterschiede.'
  }
},
{
  id: 'bike-park-daolasa',
  name: 'Bike Park Val di Sole',
  location: 'Daolasa – Commezzadura',
  coordinates: { lat: 46.312, lng: 10.839 },
  season: 'summer',
  tags: ['adventure'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/bike-park-val-di-sole',
      en: 'https://www.visitvaldisole.it/en/val-di-sole-bike-park',
      de: 'https://www.visitvaldisole.it/de/bike-park-val-di-sole',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Daolasa+Bike+Park+Val+di+Sole',
  description: {
    it: 'Se ti piace la mountain bike, qui sei nel posto giusto: da Daolasa parte la telecabina che serve il Bike Park Val di Sole, teatro delle gare di Coppa del Mondo. Ci sono quattro trail di diversa difficoltà, compresa la leggendaria Black Snake. È downhill vero: servono tecnica, protezioni e una bici adatta.',
    en: 'If you are into mountain biking, this is the place to be. The Daolasa gondola serves the Val di Sole Bike Park, home to World Cup races. There are four downhill trails of different difficulty levels, including the legendary Black Snake. This is proper downhill riding, so skills, protection and a suitable bike are essential.',
    de: 'Wenn du Mountainbike liebst, bist du hier genau richtig. Die Gondel von Daolasa erschließt den Bike Park Val di Sole, Austragungsort von Weltcup-Rennen. Es gibt vier Downhill-Strecken unterschiedlicher Schwierigkeit, darunter die legendäre Black Snake. Das ist echter Downhill-Sport – Fahrtechnik, Protektoren und ein geeignetes Bike sind Pflicht.'
  }
},
{
  id: 'area-faunistica-runcal',
  name: 'Area Faunistica Runcal',
  location: 'Peio',
  coordinates: { lat: 46.365, lng: 10.673 },
  season: 'both',
  tags: ['easy_hikes', 'relax'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/info/area-faunistica',
      en: 'https://www.visitvaldisole.it/en/info/area-faunistica',
      de: 'https://www.visitvaldisole.it/de/info/area-faunistica',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Area+Faunistica+Runcal+Peio',
  description: {
    it: 'Una piccola area faunistica del Parco Nazionale dello Stelvio dove puoi osservare da vicino soprattutto cervi e caprioli. Si trova tra Peio Fonti e Peio Paese e si raggiunge anche con una breve passeggiata: una bella idea per famiglie o per una giornata più tranquilla.',
    en: 'A small wildlife area of Stelvio National Park where you can see mainly deer and roe deer at close range. It lies between Peio Fonti and Peio Paese and can also be reached with a short walk, making it a nice option for families or a quieter day.',
    de: 'Ein kleines Wildgehege des Nationalparks Stilfserjoch, in dem man vor allem Hirsche und Rehe aus der Nähe beobachten kann. Es liegt zwischen Peio Fonti und Peio Paese und ist auch über einen kurzen Spaziergang erreichbar – ideal für Familien oder einen ruhigeren Tag.'
  }
},
{
  id: 'val-maleda',
  name: 'Val Maleda e Malga Maleda Alta',
  location: 'Val di Rabbi',
  coordinates: { lat: 46.425, lng: 10.851 },
  season: 'summer',
  tags: ['challenging_hikes','typical_food'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/activity/malgamaleda_baitforborida-38697',
      en: 'https://www.visitvaldisole.it/en/activity/malgamaleda_baitforborida-38697',
      de: 'https://www.visitvaldisole.it/de/activity/malgamaleda_baitforborida-38697',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Malga+Maleda+Alta+Rabbi',
  description: {
    it: 'Una delle valli laterali più belle e tranquille della Val di Rabbi. Il sentiero sale tra boschi, pascoli, ruscelli e cascate fino a Malga Maleda Alta, a oltre 2000 metri. È una camminata vera, ma il posto ripaga ampiamente la fatica.',
    en: 'One of the most beautiful and peaceful side valleys of Val di Rabbi. The trail climbs through woods, pastures, streams and waterfalls to Malga Maleda Alta, above 2,000 metres. It is a proper hike, but the scenery easily rewards the effort.',
    de: 'Eines der schönsten und ruhigsten Seitentäler des Val di Rabbi. Der Weg führt durch Wälder, Almwiesen, Bäche und Wasserfälle hinauf zur Malga Maleda Alta auf über 2.000 Metern. Eine richtige Wanderung, deren Landschaft die Mühe mehr als belohnt.'
  }
},
{
  id: 'acquacenter-male',
  name: 'Acquacenter Val di Sole',
  location: 'Malé',
  coordinates: { lat: 46.350, lng: 10.916 },
  season: 'both',
  tags: ['relax', 'rain'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.acquacentermale.com/',
      en: 'https://www.acquacentermale.com/',
      de: 'https://www.acquacentermale.com/',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Acquacenter+Val+di+Sole+Male',
  description: {
    it: 'La piscina pubblica di Malé è una soluzione molto comoda quando vuoi rallentare o quando il meteo rovina i programmi. Ci sono una vasca da 25 metri, una piscina relax con idromassaggio e una vasca dedicata ai bambini, tutte al coperto.',
    en: 'Malé’s public swimming centre is a very convenient option for a slower day or when the weather ruins outdoor plans. It has a 25-metre pool, a relaxation pool with hydromassage and a children’s pool, all indoors.',
    de: 'Das öffentliche Schwimmbad von Malé ist ideal für einen ruhigen Tag oder wenn das Wetter die Outdoor-Pläne durchkreuzt. Es gibt ein 25-Meter-Becken, ein Entspannungsbecken mit Hydromassage und ein Kinderbecken, alle überdacht.'
  }
},
  {
    id: 'rifugio-tuckett',
    name: 'Rifugio Tuckett e Sella',
    location: 'Dolomiti di Brenta - Vallesinella',
    coordinates: { lat: 46.191932, lng: 10.882039 },
    season: 'summer',
    tags: ['easy_hikes', 'high_altitude'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.campigliodolomiti.it/it/landing/photopark/dettagli/sentiero-groste-rifugio-tuckett',
      en: 'https://www.campigliodolomiti.it/en/landing/photopark/dettagli/sentiero-groste-rifugio-tuckett',
      de: 'https://www.campigliodolomiti.it/de/landing/photopark/dettagli/sentiero-groste-rifugio-tuckett',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.191932,10.882039',
    description: {
      it: 'Rifugio ai piedi delle grandi pareti centrali delle Dolomiti di Brenta. Il collegamento dal Grostè è una splendida camminata in quota relativamente accessibile, pur restando un ambiente di montagna vero.',
      en: 'A refuge beneath the great central walls of the Brenta Dolomites. The route from Grostè is a beautiful and relatively accessible high-altitude walk, while still taking place in genuine mountain terrain.',
      de: 'Berghütte unter den großen Zentralwänden der Brenta-Dolomiten. Der Weg vom Grostè ist eine wunderschöne, relativ zugängliche Höhenwanderung – trotzdem bleibt es echtes Berggelände.'
    }
  },
  {
    id: 'lago-tovel',
    name: 'Lago di Tovel',
    location: 'Val di Non – Parco Naturale Adamello Brenta',
    coordinates: { lat: 46.2604138, lng: 10.9489099 },
    season: 'summer',
    tags: ['lakes', 'easy_hikes', 'relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visittrentino.info/it/guida/natura/laghi/lago-di-tovel_md_2273',
      en: 'https://www.visittrentino.info/en/guide/nature/lakes/lake-tovel_md_2273',
      de: 'https://www.visittrentino.info/de/guide/natur/seen/tovelsee_md_2273',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2604138,10.9489099',
    description: {
      it: 'Grande lago naturale ai piedi delle Dolomiti di Brenta, fuori dalla Val di Sole ma abbastanza vicino per una gita in giornata. In estate accessi, parcheggi e navette sono regolati: meglio controllare il sito del Parco prima di partire.',
      en: 'A large natural lake beneath the Brenta Dolomites, outside Val di Sole but close enough for a day trip. Summer access, parking and shuttle services are regulated, so check the Park website before leaving.',
      de: 'Großer Natursee am Fuß der Brenta-Dolomiten, außerhalb des Val di Sole, aber gut für einen Tagesausflug erreichbar. Im Sommer sind Zufahrt, Parken und Shuttle geregelt – vorher die Park-Website prüfen.'
    }
  },
  {
  id: 'ciaspolate-val-di-sole',
  name: 'Ciaspolate in Val di Sole',
  location: 'Val di Sole',
  coordinates: { lat: 46.309, lng: 10.800 },
  season: 'winter',
  tags: ['easy_hikes', 'relax'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/outdoor/scegli-la-tua-avventura/ciaspole-e-passeggiate',
      en: 'https://www.visitvaldisole.it/en/snowshoeing-and-walks',
      de: 'https://www.visitvaldisole.it/de/schneeschuhwanderungen',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Val+di+Sole',
  description: {
    it: 'Quando la valle è coperta di neve, le ciaspole sono uno dei modi più belli per viverla lontano dalle piste. Ci sono itinerari facili tra boschi e masi, passeggiate verso malghe e percorsi più lunghi in quota. Nel link trovi una raccolta di itinerari e informazioni aggiornate: scegli sempre il percorso in base alle condizioni della neve e alla tua esperienza.',
    en: 'When snow covers the valley, snowshoeing is one of the best ways to explore it away from the ski slopes. There are easy routes through woods and traditional farmhouses, walks to alpine huts and longer high-altitude itineraries. The link includes a selection of routes and updated information: always choose according to snow conditions and your experience.',
    de: 'Wenn Schnee das Tal bedeckt, gehören Schneeschuhwanderungen zu den schönsten Möglichkeiten, die Landschaft abseits der Skipisten zu entdecken. Es gibt leichte Wege durch Wälder und Höfe, Touren zu Almen und längere Routen in höheren Lagen. Über den Link findest du verschiedene Touren und aktuelle Informationen – wähle die Strecke immer passend zu Schneelage und Erfahrung.'
  }
},
{
  id: 'skiarea-campiglio-dolomiti-brenta',
  name: 'Skiarea Campiglio Dolomiti di Brenta',
  location: 'Folgarida-Marilleva / Madonna di Campiglio / Pinzolo',
  coordinates: null,
  season: 'winter',
  tags: ['ski_snowboard'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/ski-area-campiglio-dolomiti-di-brenta-val-di-sole-val-rendena',
      en: 'https://www.visitvaldisole.it/en/campiglio-dolomiti-di-brenta-val-di-sole-val-rendena-ski-area',
      de: 'https://www.visitvaldisole.it/de/skigebiet-campiglio-dolomiti-di-brenta-val-di-sole-val-rendena',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Skiarea+Campiglio+Dolomiti+di+Brenta',
  description: {
    it: 'La grande skiarea collegata sci ai piedi tra Folgarida-Marilleva, Madonna di Campiglio e Pinzolo: 156 km di piste, 58 impianti e 4 snowpark. Da Casa Tiziana puoi entrare comodamente nel comprensorio dal lato Val di Sole. Se vuoi cambiare zona durante la vacanza, lo skipass SuperSkirama permette di sciare anche a Pejo3000 e Pontedilegno-Tonale, oltre alle altre località del circuito.',
    en: 'The huge ski area linking Folgarida-Marilleva, Madonna di Campiglio and Pinzolo entirely on skis: 156 km of slopes, 58 lifts and 4 snowparks. From Casa Tiziana you can easily enter the ski area from the Val di Sole side. If you want to explore different resorts during your stay, the SuperSkirama ski pass also covers Pejo3000 and Pontedilegno-Tonale, as well as the other resorts in the circuit.',
    de: 'Das große zusammenhängende Skigebiet zwischen Folgarida-Marilleva, Madonna di Campiglio und Pinzolo: 156 Pistenkilometer, 58 Liftanlagen und 4 Snowparks. Von Casa Tiziana erreichst du das Skigebiet bequem von der Val-di-Sole-Seite. Wenn du während des Urlaubs auch andere Gebiete ausprobieren möchtest, gilt der SuperSkirama-Skipass außerdem in Pejo3000 und Pontedilegno-Tonale sowie in den weiteren Skigebieten des Verbunds.'
  }
},
{
  id: 'skiarea-pejo3000',
  name: 'Skiarea Pejo3000',
  location: 'Peio',
  coordinates: null,
  season: 'winter',
  tags: ['ski_snowboard'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/ski-area-pejo3000',
      en: 'https://www.visitvaldisole.it/en/pejo3000-ski-area',
      de: 'https://www.visitvaldisole.it/de/skigebiet-pejo3000',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pejo3000+Peio+Fonti',
  description: {
    it: 'La più piccola delle tre skiaree della Val di Sole, ma anche una delle più particolari: 20 km di piste e 7 impianti nel Parco Nazionale dello Stelvio, con la funivia che porta fino a 3000 metri. È una bella alternativa per una giornata di sci più tranquilla, con piste adatte sia alle famiglie sia a chi cerca qualcosa di più impegnativo.',
    en: 'The smallest of Val di Sole’s three ski areas, but also one of the most distinctive: 20 km of slopes and 7 lifts inside Stelvio National Park, with the cable car reaching 3,000 metres. A great alternative for a quieter ski day, with slopes for families as well as more experienced skiers.',
    de: 'Das kleinste der drei Skigebiete im Val di Sole, aber auch eines der besonderen: 20 Pistenkilometer und 7 Liftanlagen mitten im Nationalpark Stilfserjoch, mit einer Seilbahn bis auf 3.000 Meter. Eine schöne Alternative für einen ruhigeren Skitag, mit Pisten für Familien ebenso wie für erfahrenere Skifahrer.'
  }
},
{
  id: 'skiarea-pontedilegno-tonale',
  name: 'Skiarea Pontedilegno-Tonale',
  location: 'Passo Tonale / Ponte di Legno',
  coordinates: null,
  season: 'winter',
  tags: ['ski_snowboard'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/ski-area-pontedilegno-tonale',
      en: 'https://www.visitvaldisole.it/en/pontedilegno-tonale-ski-area',
      de: 'https://www.visitvaldisole.it/de/skigebiet-pontedilegno-tonale',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Skiarea+Pontedilegno+Tonale',
  description: {
    it: 'Una skiarea molto varia tra Trentino e Lombardia, con 100 km di piste e 30 impianti che salgono fino ai 3000 metri del Ghiacciaio Presena. Dal Tonale puoi sciare fino a Ponte di Legno e Temù, con piste aperte in genere per una stagione molto lunga e tante possibilità anche per snowboard e freeride.',
    en: 'A very varied ski area between Trentino and Lombardy, with 100 km of slopes and 30 lifts reaching the 3,000 metres of the Presena Glacier. From Passo Tonale you can ski all the way to Ponte di Legno and Temù, with a typically long season and plenty of options for snowboarding and freeriding too.',
    de: 'Ein sehr abwechslungsreiches Skigebiet zwischen Trentino und Lombardei mit 100 Pistenkilometern und 30 Liftanlagen bis hinauf auf 3.000 Meter zum Presena-Gletscher. Vom Passo Tonale kannst du bis Ponte di Legno und Temù fahren; dazu kommen eine meist sehr lange Saison und viele Möglichkeiten für Snowboard und Freeride.'
  }
},
{
  id: 'freeride-tonale-presena',
  name: 'Freeride al Tonale e Presena',
  location: 'Passo del Tonale',
  coordinates: { lat: 46.258, lng: 10.580 },
  season: 'winter',
  tags: ['adventure', 'ski_snowboard', 'high_altitude'],
  bookingRecommended: true,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/freeride',
      en: 'https://www.visitvaldisole.it/en/freeride',
      de: 'https://www.visitvaldisole.it/de/freeride',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Passo+del+Tonale+Presena',
  description: {
    it: 'Il Tonale e il Presena sono tra le zone più interessanti per il freeride, con grandi pendii d’alta quota e itinerari fuoripista come la famosa Sgualdrina. È però vera montagna invernale: questa non è un’attività da improvvisare. Se vuoi provarla, fallo con una guida o un maestro esperto di freeride e con tutta l’attrezzatura di sicurezza necessaria.',
    en: 'Tonale and Presena are among the most interesting freeride areas in the region, with wide high-altitude slopes and off-piste itineraries such as the famous Sgualdrina. This is real winter mountain terrain, not something to improvise. If you want to try it, go with a qualified freeride guide or instructor and the appropriate safety equipment.',
    de: 'Tonale und Presena gehören zu den interessantesten Freeride-Gebieten der Region, mit weiten Hängen im Hochgebirge und bekannten Varianten wie der Sgualdrina. Das ist echtes winterliches Hochgebirge und nichts für spontane Alleingänge. Wer es ausprobieren möchte, sollte mit einem erfahrenen Freeride-Guide oder Skilehrer und vollständiger Sicherheitsausrüstung unterwegs sein.'
  }
},
{
  id: 'fat-bike-inverno',
  name: 'Fat bike sulla neve',
  location: 'Val di Sole',
  coordinates: { lat: 46.325, lng: 10.870 },
  season: 'winter',
  tags: ['adventure'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/fat-bike',
      en: 'https://www.visitvaldisole.it/en/fat-bike',
      de: 'https://www.visitvaldisole.it/de/fat-bike',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Val+di+Sole+Fat+Bike',
  description: {
    it: 'Se la bici non la vuoi lasciare in garage nemmeno d’inverno, puoi provare una fat bike o una e-fat bike sulle strade e sui percorsi innevati della valle. Le gomme molto larghe lavorano bene sulla neve battuta e rendono l’esperienza completamente diversa dalla MTB estiva. In valle trovi anche noleggi e proposte accompagnate.',
    en: 'If you do not want to leave the bike in the garage during winter, try a fat bike or e-fat bike on the valley’s snowy roads and trails. The very wide tyres work particularly well on packed snow and make the experience completely different from summer mountain biking. Rentals and guided experiences are also available locally.',
    de: 'Wenn du auch im Winter nicht auf das Rad verzichten möchtest, kannst du die verschneiten Wege des Tals mit Fatbike oder E-Fatbike erkunden. Die besonders breiten Reifen funktionieren vor allem auf festgefahrenem Schnee gut und sorgen für ein ganz anderes Fahrgefühl als beim sommerlichen Mountainbiken. Im Tal gibt es auch Verleihmöglichkeiten und geführte Touren.'
  }
},
{
  id: 'stadio-del-ghiaccio-male',
  name: 'Stadio del Ghiaccio di Malé',
  location: 'Malé',
  coordinates: { lat: 46.350, lng: 10.915 },
  season: 'winter',
  tags: ['relax'],
  bookingRecommended: false,
  driveMinutes: null,
  website: {
      it: 'https://www.visitvaldisole.it/it/info/stadio-del-ghiaccio',
      en: 'https://www.visitvaldisole.it/en/info/stadio-del-ghiaccio',
      de: 'https://www.visitvaldisole.it/de/info/stadio-del-ghiaccio',
    },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Stadio+del+Ghiaccio+Male+TN',
  description: {
    it: 'Per una serata diversa o una giornata più tranquilla, a Malé trovi lo Stadio del Ghiaccio con pista artificiale e noleggio pattini. È comodo anche se non hai mai pattinato e, oltre al pattinaggio libero, vengono organizzate attività e corsi. Controlla gli orari prima di andare perché variano durante la stagione.',
    en: 'For a different evening or a more relaxed winter day, Malé has its own ice rink with an artificial surface and skate rental. It is a good option even if you have never skated before, with public skating as well as organised activities and lessons. Check the opening times before going, as they vary during the season.',
    de: 'Für einen etwas anderen Abend oder einen ruhigeren Wintertag gibt es in Malé ein eigenes Eisstadion mit künstlich gekühlter Eisfläche und Schlittschuhverleih. Es eignet sich auch für Anfänger; neben freiem Eislaufen werden verschiedene Aktivitäten und Kurse angeboten. Die Öffnungszeiten solltest du vorher prüfen, da sie sich im Laufe der Saison ändern.'
  }
},
  {
    id: 'san-romedio',
    name: 'Santuario di San Romedio',
    location: 'Val di Non',
    coordinates: { lat: 46.3689553, lng: 11.1064686 },
    season: 'both',
    tags: ['easy_hikes', 'rain'],
    bookingRecommended: false,
    driveMinutes: null,
    website: {
      it: 'https://www.visitvaldinon.it/it/attivita/il-santuario-di-san-romedio-in-val-di-non',
      en: 'https://www.visitvaldinon.it/en/poi/san-romedio-sanctuary-useful-information',
      de: 'https://www.visitvaldinon.it/de/poi/wallfahrtskirche-san-romedio-nutzliche-informationen',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3689553,11.1064686',
    description: {
      it: 'Santuario costruito su uno sperone di roccia, formato da piccole chiese sovrapposte e collegato a Sanzeno anche dal famoso sentiero scavato nella roccia. Una gita diversa dalla montagna classica e valida anche quando vuoi inserire qualcosa di culturale.',
      en: 'A sanctuary built on a rocky spur, made up of small stacked churches and linked to Sanzeno by the famous path cut into the rock. A very different outing from classic mountain activities and a good cultural option.',
      de: 'Wallfahrtsort auf einem Felssporn mit mehreren übereinanderliegenden kleinen Kirchen; von Sanzeno auch über den berühmten in den Fels gehauenen Weg erreichbar. Eine schöne kulturelle Alternative zu klassischen Bergaktivitäten.'
    }
  }
];

export const guestGuideTaxonomy = {
  seasons: ['summer', 'winter'],
  tags: [
    'easy_hikes',
    'challenging_hikes',
    'adventure',
    'relax',
    'high_altitude',
    'lakes',
    'evening',
    'rain',
    'ski_snowboard',
    'restaurants',
    'typical_food'
  ]
};
