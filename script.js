/* LORFAB-SCRIPT v82 sughero */
/**
 * LORFAB PHOTOS - Photographic Archive & 3D WebGL Globe
 * Minimal, Pure Vanilla ES6+, Open Source, Zero Paid APIs
 */

(() => {
  'use strict';

  // --- State Management ---
  const state = {
    viaggi: [],
    places: [],
    manifest: {},
    descrizioni: {},
    selectedTrip: null,
    activeGalleryPhotos: [],
    lightboxIndex: 0,
    globeInstance: null,
    autoRotateTimeout: null,
    isUserInteracting: false,
    lastMarkerClickTime: 0,
    rotationPausedByUser: false,
    suppressHashChange: false,
    clustersExpanded: false,
    openCluster: null
  };


  // --- Lingua: en/mondo.html è il mappamondo inglese, pari all'italiano ---
  const IS_EN = (document.documentElement.lang || '').toLowerCase().startsWith('en')
    || /\/en\//.test(window.location.pathname);
  const BASE = IS_EN ? '../' : '';
  const EN_DEST_JS = {"atene": {"t": "Athens", "c": "Greece", "s": "From the classical Acropolis to the rationalist geometries of Attica", "st": "Athens is a city of layers, where the white Pentelic marble of the Acropolis rises above the dense streets of Plaka and Monastiraki. In the hard Aegean light, ancient columns, low houses and modern blocks share the same frame. From Lycabettus Hill, the city opens out in roofs, shadows and stone.", "h": ["Acropolis & Pentelic Marble", "Anafiotika & Plaka", "Aegean Mediterranean Light", "Athenian Modernism & Lycabettus View"]}, "cracovia": {"t": "Krakow", "c": "Poland", "s": "Medieval stone, quiet geometries and the memory of Kazimierz", "st": "Krakow holds its history in brick, stone and enclosed courtyards, from the Gothic towers of St Mary's Basilica to the walls of Wawel. In Kazimierz, worn facades and long shadows slow the pace of looking. It is a city to photograph quietly, letting memory surface in the details.", "h": ["Kazimierz Jewish Quarter", "Wawel Castle and Cathedral", "Gothic & Renaissance Architecture", "Melancholic Light of Eastern Europe"]}, "giordania": {"t": "Jordan", "c": "Jordan", "s": "From Amman to Petra, from Wadi Rum to the Dead Sea", "st": "Jordan unfolds in four landscapes: the pale stone hills of Amman, the rose-red facades of Petra reached through the narrow Siq, and the vast silence of Wadi Rum. The journey ends on the salt-white shore of the Dead Sea, where turquoise water meets arid hills. Rock, light and distance shape every frame.", "h": ["Petra & Nabataean Rock Architecture", "Wadi Rum Desert and Canyons", "Pink Sandstone and Red Sand", "Amman Citadel & the Dead Sea"]}, "istanbul": {"t": "Istanbul", "c": "Turkey", "s": "On the Bosphorus: Byzantine domes, minarets and horizons between two continents", "st": "Istanbul is a city written in domes and minarets, reflected in the Bosphorus and the Golden Horn. From Hagia Sophia and the Süleymaniye Mosque to the steep streets of Balat, Byzantine and Ottoman layers meet the life of a modern metropolis. At dusk, ferries and silhouettes turn the skyline into pure graphic form.", "h": ["Ottoman Domes & Minarets", "Reflections on the Bosphorus & Golden Horn", "Byzantine Layers", "Golden Light at Sunset"]}, "praga": {"t": "Prague", "c": "Czech Republic", "s": "Gothic towers, stone bridges and the Baroque perspectives of Bohemia", "st": "Prague rises in towers above the Vltava, from the statues of Charles Bridge to the spires of St Vitus Cathedral. In Malá Strana and the Old Town, Baroque facades, rooftops and river reflections build a dense, theatrical geometry. Morning mist and low light reveal the city at its most magnetic.", "h": ["Charles Bridge & Baroque Statues", "St Vitus Cathedral & Castle", "Gothic Towers & Malá Strana Rooftops", "Reflections on the Vltava"]}, "pristina": {"t": "Pristina", "c": "Kosovo", "s": "Brutalist geometries, post-war memory and the energy of the Balkans", "st": "Pristina, Europe's youngest capital, is angular, concrete and unmistakably alive. The National Library of Kosovo, wrapped in its metal lattice and white domes, stands beside Yugoslav-era blocks and the Newborn monument. Photographing it means working with repetition, texture and urban voids still in transformation.", "h": ["National Library (Brutalism)", "Newborn Monument", "Yugoslav Concrete Architecture", "Urban Spaces in Transition"]}, "sarajevo-srebrenica": {"t": "Sarajevo and Srebrenica", "c": "Bosnia and Herzegovina", "s": "Enduring traces, the silence of memory and Balkan contrasts", "st": "In Sarajevo, Ottoman minarets, Austro-Hungarian facades and the scars of the siege stand within a few streets of each other. The Tunnel of Hope and the Potočari Memorial in Srebrenica ask for a slower, more restrained gaze. Here photography becomes testimony: distance, clean light and silence.", "h": ["Potočari Memorial in Srebrenica", "Tunnel of Hope (Sarajevo)", "Baščaršija & Habsburg Architecture", "Trebević Bobsleigh Track & Memory"]}, "siviglia": {"t": "Seville", "c": "Spain", "s": "Mudéjar architecture, azulejos and the avant-garde of Metropol Parasol", "st": "Seville is a study in geometry and colour, from the Mudéjar courtyards of the Real Alcázar to the tiled semicircle of Plaza de España. The Giralda and the Cathedral give the city its vertical line, while the wooden grid of Metropol Parasol redraws the sky above the old town. Andalusian light does the rest, cutting sharp shadows across white, ochre and blue.", "h": ["Real Alcázar & Mudéjar Art", "Plaza de España & Azulejos", "Cathedral and Giralda Tower", "Metropol Parasol (Setas de Sevilla)", "Palacio de San Telmo & Plaza de Toros"]}, "uzbekistan": {"t": "Uzbekistan", "c": "Uzbekistan", "s": "From the Silk Road to Soviet modernism", "st": "Uzbekistan moves from the turquoise tilework of Samarkand and Bukhara to the monumental modernism of Tashkent, by way of the walled old town of Khiva. Minarets, madrasas and metro stations decorated like palaces tell very different centuries in the same clear Central Asian light. I look for the detail where geometry becomes story.", "h": ["Registan & Samarkand Mosaics", "Minarets & Madrasas of Bukhara", "Soviet Modernism in Tashkent", "Golden Light of Central Asia"]}, "yerevan": {"t": "Yerevan", "c": "Armenia", "s": "The pink tuff city, the monumental Cascade and the memory of the Caucasus", "st": "Yerevan is built of pink and ochre volcanic tuff, in a circular plan where Soviet monumentality meets neoclassical stone. The Cascade climbs the hill in terraces, fountains and sculpture, opening towards the snow-capped profile of Mount Ararat. In low mountain light, the porous stone changes colour and begins to tell its story.", "h": ["The Cascade Monumental Complex", "Pink Volcanic Tuff Architecture", "Mount Ararat Skyline", "Republic Square & Soviet Monuments"]}, "lanzarote": {"t": "Lanzarote", "c": "Spain", "s": "Volcanic geometries, dark earth and Manrique's organic visions", "st": "Lanzarote is an open-air laboratory of black basalt, white walls and Atlantic blue. In Timanfaya, lava flows and craters become essential forms; at La Geria, stone semicircles protecting the vines repeat like a drawn pattern. César Manrique's works frame the landscape rather than covering it.", "h": ["Timanfaya Volcanic Landscapes", "La Geria Vineyard Geometries", "César Manrique's Organic Architecture", "Black Basalt and White Architecture"]}, "corfu": {"t": "Corfu", "c": "Greece", "s": "Venetian heritage, Ionian cliffs and the golden light of the Ionian Islands", "st": "Corfu is a fortified Venetian town facing the Ionian Sea, its ochre facades and narrow kantounia held between two fortresses. Beyond the old town, the limestone cliffs of Paleokastritsa and Sidari meet turquoise water in clean, coastal lines. Late afternoon light warms the terracotta and deepens the shadows in the alleys.", "h": ["Venetian Old Town & Fortresses", "Paleokastritsa Limestone Cliffs", "Ochre and Terracotta Tones", "Raking Light on the Ionian Sea"]}, "malaga": {"t": "Malaga", "c": "Spain", "s": "Between Moorish monumentality and the energy of the Costa del Sol", "st": "Malaga holds two heights at once: the defensive walls of the Alcazaba and Gibralfaro above the Mediterranean, and the everyday life of Calle Larios, the Roman Theatre and the unfinished cathedral. Moorish arches frame the port, while the coloured cube of Centre Pompidou breaks the line of the Muelle Uno waterfront. Early and late light model the warm stone best.", "h": ["Alcazaba & Gibralfaro Castle", "Old Town & Calle Larios", "Golden Mediterranean Light", "Muelle Uno & Cultural Avant-Garde"]}, "londra": {"t": "London", "c": "United Kingdom", "s": "From Victorian brick to glass vertigo on the banks of the Thames", "st": "London is a confrontation of weights: the neo-Gothic stone of Westminster, the dome of St Paul's and the glass towers of the City, all held together by the Thames. At the Barbican and King's Cross, brutalist and industrial geometries offer another register. Low Atlantic clouds and wet reflections often give the city more character than perfect sun.", "h": ["City Skyline & Contemporary Architecture", "Thames, Bridges & South Bank", "Victorian Brick & Portland Stone", "Atlantic Light & Urban Regeneration"]}, "berlino": {"t": "Berlin", "c": "Germany", "s": "From Prussian rigour to the brutalism of contemporary reconstruction", "st": "Berlin photographs itself through voids and layers: Museum Island and the Brandenburg Gate, Alexanderplatz and Karl-Marx-Allee, the East Side Gallery and the Memorial to the Murdered Jews of Europe. Long lines, exposed concrete and glass surfaces open suddenly along the Spree. Northern light, diffuse or raking, rewards those who wait.", "h": ["Brutalism & Post-War Architecture", "Museum Island & Prussian Neoclassicism", "Wide Urban Voids & the Spree", "Post-Industrial Regeneration & Nordic Light"]}, "oman": {"t": "Oman", "c": "Oman", "s": "Salalah, between hotel, desert and ocean", "st": "Of Oman I saw Salalah and its surroundings, not the capital: this small gallery stays deliberately honest. Hotel arches and corridors alternate with dusty tracks, dunes, a tent in the desert and a dromedary on a stony plain. Clear light at the edges of the day sculpts the sand and leaves the horizons almost empty.", "h": ["Salalah, between Hotel and Ocean", "Arched Hotel Corridors", "Dunes and a Desert Tent", "Clear Desert Light"]}, "granada": {"t": "Granada", "c": "Spain", "s": "From the Nasrid lacework of the Alhambra to the white alleys of the Albaicín", "st": "In Granada, geometry is not ornament but the way the city lets itself be read. In the Nasrid palaces of the Alhambra, stucco, arches and pools double forms in water under sharp Andalusian light. From the Albaicín and the Mirador de San Nicolás, the Alhambra faces you again, with the Sierra Nevada behind it.", "h": ["Alhambra & Nasrid Geometries", "Albaicín Quarter & Mirador de San Nicolás", "Generalife Gardens & Water Games", "Andalusian Light & Sierra Nevada"]}, "nosybe": {"t": "Nosy Be", "c": "Madagascar", "s": "From ylang-ylang fields to volcanic profiles over the Indian Ocean", "st": "Nosy Be is photographed through horizons and colour: the dense green of Lokobe forest, red earth inland and turquoise lagoons. From Mont Passot, crater lakes and the neighbouring islands of Nosy Komba and Nosy Tanikely reduce the composition to lines of coast, sea and sky. At Nosy Iranja, the tide itself redraws the sandbank through the day.", "h": ["Mont Passot & Crater Lakes", "Nosy Iranja Sandbank", "Lokobe Primary Forest", "Equatorial Light & Indian Ocean Horizons"]}, "brescia": {"t": "Brescia", "c": "Italy", "s": "Three thousand years set in stone", "st": "Brescia, ancient Brixia, keeps more than three thousand years of history in its historic centre. Along Via Musei, the Roman Capitolium and Forum stand a few steps from the Lombard complex of San Salvatore-Santa Giulia. Squares, porticoes and stone details tell the story better than any single wide view.", "h": ["Brescia, Lombardy, Italy", "Roman and Lombard Traces", "Old Town and Squares", "Ancient Stone and Geometries"]}, "crespi": {"t": "Crespi d'Adda and Trezzo sull'Adda", "c": "Italy", "s": "The workers' village drawn as a geometry", "st": "Crespi d'Adda, the UNESCO workers' village founded from 1877 beside the Crespi cotton mill between the Adda and Brembo rivers, is drawn as a geometry. Aligned workers' houses, tree-lined parallel streets, church and school form a complete town built around the factory. Across the water at Trezzo sull'Adda, the river softens that order with reflections and silence.", "h": ["Crespi d'Adda, Lombardy, Italy", "UNESCO Workers' Village", "Industrial Memory", "Aligned Houses and Parallel Streets"]}, "pizzighettone": {"t": "Pizzighettone", "c": "Italy", "s": "Walls and bastions on the banks of the Adda", "st": "Pizzighettone is a fortified town grown on both banks of the Adda, long contested between Milan and Cremona. Its ring of walls, bastions and casemates draw severe defensive lines now crossed by silence, with the Torre del Guado and the bridge holding the two shores together. Low plain light lengthens the shadows and turns the river into a mirror.", "h": ["Pizzighettone, Lombardy, Italy", "Walls and Bastions", "Banks of the Adda", "Defensive Geometries"]}, "milano": {"t": "Milan", "c": "Italy", "s": "Stone, glass and vertical perspectives", "st": "Milan is photographed through contrasts: the stone spires of the Duomo against the glass of Porta Nuova and the Bosco Verticale, hidden courtyards in Brera against the verticals of CityLife. The Galleria Vittorio Emanuele II and the reflections of the Navigli add their own lines. It is a city changing skin without erasing its layers.", "h": ["Milan, Lombardy, Italy", "Historic Stone and Contemporary Glass", "Vertical Geometries", "Light and Perspectives"]}, "bozzola": {"t": "Bozzola", "c": "Italy", "s": "A hamlet in the Oltrepò, between hills and silence", "st": "Bozzola is a hamlet of Valverde, in the municipality of Colli Verdi in the Oltrepò Pavese, between the Tidone and Nizza valleys. There is no monument to frame here, only a handful of houses, climbing roads and a landscape that widens at every bend. Walls, roofs and changing light ask to be looked at slowly, up close.", "h": ["Bozzola, hamlet of Valverde · Colli Verdi, Pavia", "Oltrepò Pavese, between Hills and Mountains", "Tidone and Nizza Valleys", "Houses, Geometries and Silence"]}, "naxos": {"t": "Naxos", "c": "Greece", "s": "Ancient traces and island profiles", "st": "Naxos, the largest of the Cyclades, mixes ancient traces with the life of its harbour town and mountain villages.", "h": ["The Portara, Temple of Apollo", "Chora seen from Palatia", "Old Town Alleys", "The Abandoned Hotel at Alyko", "Kouros of Flerio"]}, "rodi": {"t": "Rhodes", "c": "Greece", "s": "Island profiles and the geometries of Rhodes", "st": "Rhodes, the largest Dodecanese island, faces the Turkish coast across a narrow stretch of Aegean sea.", "h": ["Old Town Walls and Minaret", "Marine Gate", "Mandraki and the Deer Column", "Ancient Kamiros", "Prasonisi, Where Two Seas Meet"]}, "paros": {"t": "Paros", "c": "Greece", "s": "Island profiles and the geometries of Paros", "st": "Paros is a Cyclades island known for white Parian marble and the harbour town of Paroikia.", "h": ["White Alleys of the Old Town", "White Chapel on the Coast", "Boat in Shallow Water", "White Town at Sunset", "Harbour at Night", "Mykonos Stopover"]}, "maiorca": {"t": "Majorca", "c": "Spain", "s": "Island profiles and the geometries of Majorca", "st": "Majorca is the largest Balearic island, with Palma as its capital.", "h": ["La Seu, Palma Cathedral", "Palma in Silhouette", "Cap de ses Salines Lighthouse", "Sant Salvador and Christ the King", "Inland Panorama"]}, "lodi": {"t": "Lodi", "c": "Italy", "s": "The town where I live, photographed when everyone is asleep", "st": "I travel the world, but this is where I come back to. Lodi is not a destination: it is home, the town I cross every day and photograph mostly at night, among light, geometries and empty streets.", "h": ["Night Streets", "Light and Geometries", "Empty Streets", "Home"]}};
  const EN_COUNTRY = {Italia:'Italy',Grecia:'Greece',Polonia:'Poland',Giordania:'Jordan',Turchia:'Turkey','Repubblica Ceca':'Czech Republic',Kosovo:'Kosovo','Bosnia ed Erzegovina':'Bosnia and Herzegovina',Spagna:'Spain',Uzbekistan:'Uzbekistan',Armenia:'Armenia','Regno Unito':'United Kingdom',Germania:'Germany',Oman:'Oman',Madagascar:'Madagascar'};
  const titoloDi = t => (IS_EN && EN_DEST_JS[t.id]) ? EN_DEST_JS[t.id].t : t.titolo;
  const paeseDi = t => IS_EN ? ((EN_DEST_JS[t.id] && EN_DEST_JS[t.id].c) || EN_COUNTRY[t.paese] || t.paese || '') : (t.paese || '');
  const sottotitoloDi = t => (IS_EN && EN_DEST_JS[t.id]) ? EN_DEST_JS[t.id].s : (t.sottotitolo || '');
  const storiaDi = t => (IS_EN && EN_DEST_JS[t.id]) ? EN_DEST_JS[t.id].st : (t.storia || (Array.isArray(t.articolo) ? t.articolo[0] : t.articolo) || '');
  const asset = path => (!path || /^(https?:|data:|\/)/.test(path)) ? path : BASE + path;

  // --- Layout etichette: offset orizzontale (dx, px) e altezza stem per
  // destinazione, per separare i cluster che si sovrappongono (Spagna,
  // Europa centrale, Balcani). Le nuove destinazioni senza voce qui
  // usano dx 0 e lo stem_height di viaggi.json. ---
  const LABEL_LAYOUT = {
    // Spagna: Siviglia a sinistra in alto, Malaga centrale bassa,
    // Granada a destra in alto, Lanzarote isolata a sud-ovest
    siviglia:  { dx: -52, stem: 68 },
    malaga:    { dx: -10, stem: 26 },
    granada:   { dx: 48,  stem: 56 },
    lanzarote: { dx: -36, stem: 34 },
    // Europa centrale/occidentale
    londra:    { dx: -34, stem: 48 },
    berlino:   { dx: 14,  stem: 68 },
    praga:     { dx: -46, stem: 30 },
    cracovia:  { dx: 50,  stem: 46 },
    // Balcani e Mediterraneo orientale
    'sarajevo-srebrenica': { dx: -54, stem: 70, italia: { dx: -95, stem: 18 } },
    pristina:  { dx: 38,  stem: 30 },
    corfu:     { dx: -44, stem: 28 },
    atene:     { dx: 42,  stem: 50 },
    istanbul:  { dx: 54,  stem: 66 },
    // Caucaso, Medio Oriente, Asia, Africa
    yerevan:   { dx: 46,  stem: 48 },
    giordania: { dx: 34,  stem: 32 },
    uzbekistan:{ dx: 0,   stem: 40 },
    oman:      { dx: 30,  stem: 30 },
    naxos:     { dx: 140, stem: 58 },
    paros:     { dx: -84, stem: 22 },
    rodi:      { dx: 58,  stem: 30 },
    maiorca:   { dx: -54, stem: 40 },
    'cluster-it': { dx: -64, stem: 54 },
    'cluster-es': { dx: -58, stem: 62 },
    'cluster-gr': { dx: 56,  stem: 58 },
    nosybe:    { dx: 34,  stem: 32 },
    // Cluster Italia (Lombardia): cinque città a pochi pixel l'una
    // dall'altra sul globo. Etichette a ventaglio con stem inclinati
    // (linee guida verso il punto): Milano a sinistra, Crespi in alto,
    // Brescia a destra in alto, Pizzighettone a destra,
    // Lodi a destra in basso. Gli offset italiani NON si riducono zoomando (vedi
    // --it-mult in style.css), così restano separati anche da vicino.
    milano:        { dx: -112, stem: 70 },
    crespi:        { dx: -30,  stem: 122 },
    brescia:       { dx: 78,   stem: 96 },
    // Da lontano Lodi/Pizzighettone si spostano per non finire dietro
    // SARAJEVO/PRISTINA; nella vista ITALIA ravvicinata (override
    // `italia`, applicato da updateZoomTier) tornano nel ventaglio.
    lodi:          { dx: 70,   stem: 8, italia: { dx: 48,  stem: 42 } },
    pizzighettone: { dx: 190,  stem: 52, italia: { dx: 148, stem: 8 } },
    bozzola:       { dx: -98,  stem: 12, italia: { dx: -98, stem: 12 } }
  };

  // Lodi non è una destinazione di viaggio e non sta in viaggi.json:
  // è casa. Il mappamondo la mostra comunque, con la bandiera
  // cittadino nell'etichetta e la bandiera italiana nella scheda,
  // senza farla entrare nei conteggi (18 destinazioni / 14 paesi).
  // Copertina e numero foto arrivano da manifest.json quando lo
  // strumento lo rigenera; prima di allora li legge dalla scheda
  // statica in mondo.html (data-cover / data-photo-count).
  const LODI_CASA = {
    id: 'lodi',
    titolo: 'Lodi',
    label: IS_EN ? 'LODI · HOME' : 'LODI · CASA',
    paese: 'Italia',
    codice_paese: 'it',
    casa: true,
    href: 'lodi.html',
    icona: 'assets/bandiera-lodi.svg',
    lat: 45.3099,
    lng: 9.5009,
    anno: IS_EN ? 'HOME' : 'CASA',
    sottotitolo: 'La città in cui vivo, fotografata quando tutti dormono',
    storia: 'Viaggio in tutto il mondo, ma è qui che torno. Lodi non è una destinazione: è casa, la città che attraverso ogni giorno e che fotografo soprattutto di notte, tra luce, geometrie e strade vuote.'
  };

  // Descrizioni specifiche delle foto migliori (descrizioni-foto.json
  // per Lodi/hero; viaggi.json descrizioni_foto per le destinazioni).
  function altFoto(trip, photoPath) {
    if (!trip || !photoPath) return '';
    const chiave = photoPath.replace(`viaggi/${trip.id}/`, '');
    return (trip.descrizioni_foto && trip.descrizioni_foto[chiave])
      || (state.descrizioni[trip.id] && state.descrizioni[trip.id][chiave])
      || '';
  }
  function escAlt(s) { return String(s || '').replace(/"/g, '&quot;'); }

  function lodiPlace() {
    const photos = state.manifest.lodi || [];
    const card = document.querySelector('a[data-destination="lodi"]');
    const fallbackCover = card ? (card.getAttribute('data-cover') || '') : '';
    const fallbackCount = card
      ? parseInt(card.getAttribute('data-photo-count') || '0', 10) : 0;
    return {
      ...LODI_CASA,
      photoCount: photos.length || fallbackCount || 0,
      descrizioni_foto: state.descrizioni.lodi || {},
      alt_copertina: altFoto({ id: 'lodi' }, photos[0] || fallbackCover),
      coverPhoto: photos[0] || fallbackCover || LODI_CASA.icona
    };
  }

  function refreshPlaces() {
    state.places = [...state.viaggi, lodiPlace()];
    return state.places;
  }

  // --- Pin cluster per stato (v24) ---
  // Quando i luoghi dello stesso stato sono più di due, sul globo
  // compare un solo pin con il nome dello stato e il conteggio
  // (Italia: Lodi, Brescia, Crespi, Pizzighettone, Milano, Bozzola;
  // Spagna: Siviglia, Lanzarote, Malaga, Granada). Toccarlo apre
  // l'elenco delle città; zoomando molto (vista ITALIA o zoom
  // manuale ravvicinato) i pin singoli tornano, declutterati.
  const CLUSTER_MIN = 3;
  const CLUSTER_EXPAND_ALT = 0.9;

  function median(values) {
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  // Oggetti marker stabili tra un refresh e l'altro: Globe.gl
  // riusa gli elementi HTML esistenti invece di duplicarli quando
  // si passa da pin cluster a pin singoli e viceversa.
  const enrichedCache = new Map();
  function enrichPlace(trip) {
    if (!enrichedCache.has(trip.id)) {
      const photos = state.manifest[trip.id] || [];
      enrichedCache.set(trip.id, {
        ...trip,
        photoCount: photos.length || trip.photoCount || 0,
        coverPhoto: photos[0] || trip.coverPhoto || ''
      });
    }
    return enrichedCache.get(trip.id);
  }

  let clustersCache = null;
  function buildClusters() {
    if (clustersCache) return clustersCache;
    const byCountry = new Map();
    state.places
      .filter(t => typeof t.lat === 'number' && typeof t.lng === 'number' && t.paese)
      .forEach(t => {
        if (!byCountry.has(t.paese)) byCountry.set(t.paese, []);
        byCountry.get(t.paese).push(t);
      });
    const clusters = [];
    byCountry.forEach((places, paese) => {
      if (places.length < CLUSTER_MIN) return;
      const ordered = [...places].sort((a, b) => (b.casa ? 1 : 0) - (a.casa ? 1 : 0));
      clusters.push({
        cluster: true,
        id: `cluster-${(ordered[0].codice_paese || paese).toLowerCase()}`,
        titolo: paese,
        paese,
        codice_paese: ordered[0].codice_paese,
        places: ordered.map(enrichPlace),
        lat: median(ordered.map(p => p.lat)),
        lng: median(ordered.map(p => p.lng))
      });
    });
    clustersCache = clusters;
    return clusters;
  }

  function clusteredPlaceIds() {
    const ids = new Set();
    buildClusters().forEach(c => c.places.forEach(p => ids.add(p.id)));
    return ids;
  }

  // Tutti i marker HTML (singoli + cluster) restano sempre nel DOM:
  // è il CSS, in base a data-clusters sul contenitore, a mostrare
  // gli uni o gli altri. Cambiare htmlElementsData a ogni zoom
  // lasciava elementi orfani duplicati sul globo.
  function allMarkerData() {
    const singles = state.places
      .filter(t => typeof t.lat === 'number' && typeof t.lng === 'number')
      .map(enrichPlace);
    return [...singles, ...buildClusters()];
  }

  function visibleMarkerData() {
    // Punti e anelli: TUTTI i luoghi sempre visibili (28), anche
    // quando le etichette sono raggruppate in cluster paese.
    return allMarkerData();
  }

  function refreshMarkerLayer() {
    if (DOM.globeContainer) {
      DOM.globeContainer.dataset.clusters =
        state.clustersExpanded ? 'expanded' : 'clustered';
    }
    if (!state.globeInstance) return;
    const data = visibleMarkerData();
    state.globeInstance.pointsData(data);
  }

  function openClusterPanel(cluster) {
    state.openCluster = cluster;
    state.lastMarkerClickTime = Date.now();
    closeTripCard();
    if (state.globeInstance) {
      if (state.autoRotateTimeout) clearTimeout(state.autoRotateTimeout);
      state.globeInstance.controls().autoRotate = false;
      state.globeInstance.pointOfView(
        { lat: cluster.lat, lng: cluster.lng, altitude: 1.05 }, 1200);
    }
    document.querySelectorAll('.globe-marker-node').forEach(node => {
      node.classList.toggle('selected', node.getAttribute('data-id') === cluster.id);
    });
    if (!DOM.clusterPanel) return;
    const code = (cluster.codice_paese || '').toLowerCase();
    DOM.clusterTitle.innerHTML =
      (code ? `<img src="${BASE}flags-forma/${code}.png" class="cluster-flag-forma" alt="${IS_EN ? 'Flag of ' + paeseDi(cluster) + ' in the shape of the country' : 'Bandiera ' + cluster.paese + ' nella forma del paese'}" />` : '')
      + paeseDi(cluster);
    const totalPhotos = cluster.places.reduce((sum, p) => sum + (p.photoCount || 0), 0);
    DOM.clusterSubtitle.textContent =
      IS_EN ? `${cluster.places.length} places · ${totalPhotos} photographs — tap a town` : `${cluster.places.length} luoghi · ${totalPhotos} fotografie — tocca una città`;
    DOM.clusterList.innerHTML = cluster.places.map(place => {
      const meta = place.casa
        ? `${IS_EN ? 'Home' : 'Casa'} · ${place.photoCount} ${IS_EN ? 'photos' : 'foto'}`
        : `${place.anno || ''} · ${place.photoCount} ${IS_EN ? 'photos' : 'foto'}`;
      const badge = place.casa
        ? `<img class="cluster-place-bandiera" src="${BASE}assets/bandiera-lodi.svg" alt="${IS_EN ? 'Flag of Lodi' : 'Bandiera di Lodi'}" width="24" height="16" loading="lazy" decoding="async" />`
        : (code ? `<img class="cluster-place-flag" src="${BASE}flags/${code}.png" alt="" loading="lazy" decoding="async" />` : '');
      return `<li><button type="button" class="cluster-place" data-place="${place.id}" aria-label="${IS_EN ? 'Open the card for ' + titoloDi(place) : 'Apri la scheda di ' + place.titolo}">`
        + `<span class="cluster-place-thumb">${place.coverPhoto ? `<img src="${encodeURI(asset(place.coverPhoto))}" alt="${escAlt(place.alt_copertina || altFoto(place, place.coverPhoto))}" loading="lazy" decoding="async" />` : ''}${badge}</span>`
        + `<span class="cluster-place-info"><span class="cluster-place-name">${place.casa ? (IS_EN ? 'Lodi · home' : 'Lodi · casa') : titoloDi(place)}</span>`
        + `<span class="cluster-place-meta">${meta}</span></span>`
        + '<span class="cluster-place-chevron" aria-hidden="true">›</span></button></li>';
    }).join('');
    DOM.clusterList.querySelectorAll('button[data-place]').forEach(btn => {
      btn.addEventListener('click', () => {
        const place = cluster.places.find(p => p.id === btn.getAttribute('data-place'));
        closeClusterPanel();
        if (place) selectTrip(place);
      });
    });
    DOM.clusterPanel.classList.add('active');
    DOM.clusterPanel.setAttribute('aria-hidden', 'false');
    if (DOM.statusLabel) {
      DOM.statusLabel.textContent = `${paeseDi(cluster).toUpperCase()}: ${cluster.places.length} ${IS_EN ? 'PLACES' : 'LUOGHI'}`;
    }
  }

  function closeClusterPanel() {
    state.openCluster = null;
    if (DOM.clusterPanel) {
      DOM.clusterPanel.classList.remove('active');
      DOM.clusterPanel.setAttribute('aria-hidden', 'true');
    }
    document.querySelectorAll('.globe-marker-node.cluster').forEach(node => {
      node.classList.remove('selected');
    });
  }

  // Viste rapide (fly-to)
  const GLOBE_VIEWS = {
    mondo:  { lat: 30,    lng: 24,   alt: 2.35 },
    europa: { lat: 43.5,  lng: 11,   alt: 1.0 },
    italia: { lat: 45.48, lng: 9.72, alt: 0.66 },
    asia:   { lat: 34,    lng: 53,   alt: 1.45 },
    africa: { lat: -8,    lng: 38,   alt: 1.5 }
  };


  // --- DOM Elements ---
  const DOM = {
    body: document.body,
    globeContainer: document.getElementById('globe-container'),
    globeHint: document.getElementById('globe-hint'),
    statusLabel: document.getElementById('status-label'),
    archiveStat: document.getElementById('archive-stat-counter'),
    
    // Trip Overlay Card
    tripCard: document.getElementById('trip-card'),
    cardTitle: document.getElementById('card-title'),
    cardSubtitle: document.getElementById('card-subtitle'),
    cardYear: document.getElementById('card-year'),
    cardCount: document.getElementById('card-count'),
    cardStory: document.getElementById('card-story'),
    cardPreviewContainer: document.getElementById('card-preview-container'),
    cardPreviewImg: document.getElementById('card-preview-img'),
    cardCloseBtn: document.getElementById('card-close-btn'),
    btnOpenGallery: document.getElementById('btn-open-gallery'),
    cardMapsLink: document.getElementById('card-maps-link'),

    // Gallery View
    galleryView: document.getElementById('gallery-view'),
    galleryBackBtn: document.getElementById('gallery-back-btn'),
    galleryTitle: document.getElementById('gallery-title'),
    gallerySubtitle: document.getElementById('gallery-subtitle'),
    galleryCountBadge: document.getElementById('gallery-count-badge'),
    galleryMapsLink: document.getElementById('gallery-maps-link'),
    galleryStoryText: document.getElementById('gallery-story-text'),
    galleryGrid: document.getElementById('gallery-grid'),

    // Lightbox
    lightbox: document.getElementById('lightbox'),
    lightboxBackdrop: document.getElementById('lightbox-backdrop'),
    lightboxImage: document.getElementById('lightbox-image'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxMapsLink: document.getElementById('lightbox-maps-link'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    lightboxClose: document.getElementById('lightbox-close'),
    lightboxPrev: document.getElementById('lightbox-prev'),
    lightboxNext: document.getElementById('lightbox-next'),

    clusterPanel: document.getElementById('cluster-panel'),
    clusterTitle: document.getElementById('cluster-title'),
    clusterSubtitle: document.getElementById('cluster-subtitle'),
    clusterList: document.getElementById('cluster-list'),
    clusterCloseBtn: document.getElementById('cluster-close-btn'),
    clusterZoomBtn: document.getElementById('cluster-zoom-btn'),
    destinationsPanel: document.getElementById('destinations-panel'),
    btnDestinations: document.getElementById('btn-destinations'),
    destinationsClose: document.getElementById('destinations-close'),
    btnGlobePause: document.getElementById('btn-globe-pause'),
    globeViews: document.getElementById('globe-views'),

    // Toast
    toastContainer: document.getElementById('toast-container')
  };


  // --- Collegamento Google Maps (a livello di destinazione: le foto
  // non hanno coordinate GPS negli EXIF) ---
  // Città singole: nome+paese (scheda del luogo). Regioni/paesi interi
  // o destinazioni doppie: coordinate, centro usato anche sul globo.
  const MAPS_COORD_IDS = new Set(['uzbekistan', 'giordania', 'oman',
    'lanzarote', 'nosybe', 'sarajevo-srebrenica', 'corfu']);
  function mapsUrl(trip) {
    if (!trip) return '#';
    const query = MAPS_COORD_IDS.has(trip.id)
      ? `${trip.lat},${trip.lng}`
      : `${trip.titolo}, ${trip.paese || ''}`;
    return 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(query);
  }
  function setMapsLink(el, trip, label) {
    if (!el) return;
    el.href = mapsUrl(trip);
    if (trip) el.setAttribute('aria-label', IS_EN ? `${label}: ${titoloDi(trip)} on Google Maps` : `${label}: ${trip.titolo} su Google Maps`);
  }

  // --- Toast Notification Helper ---
  function showToast(message, duration = 4000) {
    if (!DOM.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.textContent = message;
    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }


  // --- SEO / condivisione: titolo e meta per destinazione ---
  const HOME_TITLE = document.title;
  const metaDescription = document.querySelector('meta[name="description"]');
  const HOME_DESCRIPTION = metaDescription ? metaDescription.getAttribute('content') : '';

  function setPageMeta(title, description) {
    document.title = title;
    if (metaDescription && description) metaDescription.setAttribute('content', description);
  }

  function tripMeta(trip) {
    if (IS_EN) {
      const photos = state.manifest[trip.id] || [];
      return { title: `${titoloDi(trip)}, ${paeseDi(trip)} in photographs | LORFAB`,
               description: `${photos.length} photographs of ${titoloDi(trip)}, ${paeseDi(trip)}: ${sottotitoloDi(trip)} — photographic archive by Fabrizio Lorenzetti.` };
    }
    if (trip.casa) {
      return {
        title: 'Lodi — la città in cui vivo | LORFAB',
        description: 'Fotografie di Lodi di Fabrizio Lorenzetti: la città in cui vive, fotografata soprattutto di notte. Non una destinazione di viaggio: casa.'
      };
    }
    const photos = state.manifest[trip.id] || [];
    return {
      title: trip.titolo_seo || `Fotografie di ${trip.titolo} (${trip.paese || ''}) — LORFAB | Fabrizio Lorenzetti`,
      description: trip.descrizione_seo || `${photos.length} fotografie di ${trip.titolo}, ${trip.paese || ''} (${trip.anno || ''}): ${trip.sottotitolo || 'viaggio e architettura'} — archivio fotografico di Fabrizio Lorenzetti.`
    };
  }

  function setHash(id) {
    state.suppressHashChange = true;
    const url = id ? `#${id}` : window.location.pathname + window.location.search;
    history.pushState(null, '', url);
    setTimeout(() => { state.suppressHashChange = false; }, 0);
  }

  function tripFromHash() {
    const id = decodeURIComponent(window.location.hash.replace('#', '')).trim();
    return state.places.find(v => v.id === id) || null;
  }

  function openFromHash() {
    const trip = tripFromHash();
    if (trip) openGallery(trip, { fromHash: true });
  }

  function setAutoRotate(on) {
    if (!state.globeInstance) return;
    state.globeInstance.controls().autoRotate = !!on && !state.rotationPausedByUser;
  }

  // --- Elenco destinazioni (alternativa al globo) ---
  function toggleDestinations(open) {
    if (!DOM.destinationsPanel) return;
    DOM.destinationsPanel.classList.toggle('active', open);
    DOM.destinationsPanel.setAttribute('aria-hidden', String(!open));
    if (DOM.btnDestinations) DOM.btnDestinations.setAttribute('aria-expanded', String(open));
    if (open) {
      setAutoRotate(false);
      // Copertine caricate solo alla prima apertura del pannello (lazy)
      DOM.destinationsPanel.querySelectorAll('img[data-src]').forEach(img => {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
      });
    }
  }

  // --- Initialize Application ---
  async function init() {
    if (!DOM.globeContainer) return;
    try {
      await loadData();
      initFlatMap();
      window.__lorfab = { globe: () => state.globeInstance, declutter: () => declutterLabels(), fly: n => setFlatView(n) };
      setupEventListeners();
      updateGlobalStats();
      openFromHash();
    } catch (error) {
      console.error('Inizializzazione fallita:', error);
      showToast(IS_EN ? 'Error loading the photographic archive.' : 'Errore nel caricamento dell\'archivio fotografico.');
    }
  }

  const FALLBACK_COORDS = {"atene": [37.9838, 23.7275, "gr"], "cracovia": [50.0647, 19.945, "pl"], "giordania": [31.9539, 35.9106, "jo"], "istanbul": [41.0082, 28.9784, "tr"], "praga": [50.0755, 14.4378, "cz"], "pristina": [42.6629, 21.1655, "xk"], "sarajevo-srebrenica": [43.8563, 18.4131, "ba"], "siviglia": [37.3891, -5.9845, "es"], "uzbekistan": [39.6542, 66.9597, "uz"], "yerevan": [40.1792, 44.4991, "am"], "lanzarote": [29.035, -13.633, "es"], "corfu": [39.6243, 19.9217, "gr"], "malaga": [36.7213, -4.4214, "es"], "londra": [51.5072, -0.1276, "gb"], "berlino": [52.52, 13.405, "de"], "oman": [17.0151, 54.0924, "om"], "granada": [37.1773, -3.5986, "es"], "nosybe": [-13.3117, 48.2592, "mg"], "brescia": [45.7796, 10.4259, "it"], "crespi": [45.5963, 9.5357, "it"], "pizzighettone": [45.1913, 9.802, "it"], "milano": [45.4642, 9.1896, "it"], "bozzola": [44.8566, 9.2316, "it"], "naxos": [37.1036, 25.376, "gr"], "rodi": [36.4341, 28.2176, "gr"], "paros": [37.0856, 25.1514, "gr"], "maiorca": [39.6953, 3.0176, "es"]};

  // --- Load Data (viaggi.json + manifest.json) ---
  async function loadData() {
    try {
      const [resViaggi, resManifest] = await Promise.all([
        fetch(BASE + 'viaggi.json', { cache: 'no-cache' }),
        fetch(BASE + 'manifest.json', { cache: 'no-cache' })
      ]);

      if (!resViaggi.ok) throw new Error(`viaggi.json non trovato (${resViaggi.status})`);
      if (!resManifest.ok) throw new Error(`manifest.json non trovato (${resManifest.status})`);

      state.viaggi = await resViaggi.json();
      state.manifest = await resManifest.json();
      try {
        const resDesc = await fetch(BASE + 'descrizioni-foto.json');
        if (resDesc.ok) state.descrizioni = await resDesc.json();
      } catch (e) { /* descrizioni opzionali */ }
      refreshPlaces();
    } catch (err) {
      console.warn('Avviso: impossibile caricare i dati via fetch (possibile visualizzazione da file:// locale):', err);
      if (window.location.protocol === 'file:') showToast(IS_EN ? 'Fallback mode active. For the best experience, run via a web server.' : 'Modalità fallback attiva. Per la migliore esperienza, esegui tramite server web.');
      
      // Fallback reale: dati dalle schede statiche in pagina
      // (nome, paese, anno, conteggio, copertina). Mai dati finti.
      state.viaggi = [];
      state.manifest = {};
      document.querySelectorAll('a[data-destination]').forEach(card => {
        const id = card.getAttribute('data-destination');
        if (!id || id === 'lodi') return;
        const nameEl = card.querySelector('.destination-name');
        const metaEl = card.querySelector('.destination-meta');
        const meta = metaEl ? metaEl.textContent : '';
        const yearMatch = meta.match(/(\d{4})/);
        const countMatch = meta.match(/(\d[\d.]*)\s*(?:foto|photos|photographs)/i);
        const thumb = card.querySelector('.destination-thumb img[data-src]');
        const cover = card.getAttribute('data-cover')
          || (thumb ? thumb.getAttribute('data-src') : '');
        const en = EN_DEST_JS[id] || {};
        state.viaggi.push({
          id,
          titolo: IS_EN ? (en.t || (nameEl ? nameEl.textContent.trim() : id))
                        : (nameEl ? nameEl.textContent.trim() : id),
          paese: IS_EN ? (en.c || '') : meta.split('·')[0].trim(),
          anno: yearMatch ? parseInt(yearMatch[1], 10) : '',
          lat: (FALLBACK_COORDS[id] || [])[0],
          lng: (FALLBACK_COORDS[id] || [])[1],
          codice_paese: (FALLBACK_COORDS[id] || [])[2] || '',
          sottotitolo: en.s || '', storia: en.st || '',
          photoCount: countMatch ? parseInt(countMatch[1].replace(/\./g, ''), 10) : 0,
          coverPhoto: cover || ''
        });
        if (cover) state.manifest[id] = [cover];
      });
      refreshPlaces();
    }
  }

  // --- Calculate and Display Global Stats ---
  function updateGlobalStats() {
    const tripCount = state.viaggi.length;
    let photoCount = 0;

    for (const trip of state.viaggi) {
      const photos = state.manifest[trip.id] || [];
      photoCount += photos.length;
    }

    if (DOM.archiveStat) {
      DOM.archiveStat.textContent = IS_EN ? `${tripCount} DESTINATIONS · ${photoCount.toLocaleString('en-GB')} PHOTOS` : `${tripCount} DESTINAZIONI · ${photoCount.toLocaleString('it-IT')} FOTO`;
    }
  }


  // --- Declutter etichette (v77): collisioni gestite per priorita'
  // (selezionata > cluster paese > casa > singole), fade vicino al
  // bordo della sfera, etichette sul retro nascoste. I punti restano
  // sempre visibili e cliccabili: sparisce solo l'etichetta.
  let declutterQueued = false;
  function queueDeclutter() {
    if (declutterQueued) return;
    declutterQueued = true;
    requestAnimationFrame(() => { declutterQueued = false; declutterLabels(); });
  }
  function declutterLabels() {
    if (!state.globeInstance || !DOM.globeContainer) return;
    const pov = state.globeInstance.pointOfView();
    const phi1 = pov.lat * Math.PI / 180;
    const clustered = !state.clustersExpanded;
    const candidates = [];
    document.querySelectorAll('.globe-marker-node').forEach(node => {
      const lat = parseFloat(node.dataset.lat), lng = parseFloat(node.dataset.lng);
      if (!isFinite(lat) || !isFinite(lng)) return;
      const phi2 = lat * Math.PI / 180;
      const dLng = (lng - pov.lng) * Math.PI / 180;
      const cosAng = Math.sin(phi1) * Math.sin(phi2)
        + Math.cos(phi1) * Math.cos(phi2) * Math.cos(dLng);
      // Fade bordo sfera: pieno fino a ~68 gradi dal centro vista,
      // trasparente oltre ~83 gradi (retro/bordo).
      const fade = Math.max(0, Math.min(1, (cosAng - 0.12) / 0.25));
      node.style.setProperty('--limb-fade', fade.toFixed(2));
      node.classList.toggle('limb-hidden', fade <= 0.02);
      const isClusteredSingle = node.classList.contains('globe-marker-clustered');
      const label = node.querySelector('.marker-label');
      if (!label || fade <= 0.02 || (clustered && isClusteredSingle)) {
        node.classList.add('label-collided');
        return;
      }
      node.classList.remove('label-collided');
      const r = label.getBoundingClientRect();
      if (!r.width) { node.classList.add('label-collided'); return; }
      candidates.push({
        node, rect: r,
        priority: (node.classList.contains('selected') ? 100 : 0)
          + parseFloat(node.dataset.priority || 40)
      });
    });
    candidates.sort((a, b) => b.priority - a.priority);
    const placed = [];
    candidates.forEach(c => {
      const r = c.rect, pad = 5;
      const clash = placed.some(q =>
        r.left - pad < q.right && r.right + pad > q.left
        && r.top - pad < q.bottom && r.bottom + pad > q.top);
      if (clash) c.node.classList.add('label-collided');
      else placed.push(r);
    });
  }

  // Decluttering in base allo zoom: da lontano etichette più piccole e
  // offset amplificati (più separazione), da vicino etichette piene e
  // offset ridotti (i punti si allontanano da soli). Nome+bandiera
  // restano sempre visibili. Il livello è un data-attribute sul
  // contenitore, lo stile è in CSS (--label-scale, --dx-mult).
  function updateZoomTier() {
    if (!state.globeInstance || !DOM.globeContainer) return;
    const alt = state.globeInstance.pointOfView().altitude;
    const tier = alt > 1.85 ? 'far' : (alt > 1.2 ? 'mid' : (alt > 0.9 ? 'near' : 'italia'));
    const expanded = alt <= CLUSTER_EXPAND_ALT;
    if (expanded !== state.clustersExpanded) {
      state.clustersExpanded = expanded;
      refreshMarkerLayer();
    }
    if (DOM.globeContainer.dataset.zoomTier !== tier) {
      DOM.globeContainer.dataset.zoomTier = tier;
      // Offset per zoom: alcune etichette (cluster Italia) hanno una
      // posizione dedicata per la vista ravvicinata.
      document.querySelectorAll('.globe-marker-node').forEach(node => {
        const layout = LABEL_LAYOUT[node.getAttribute('data-id')];
        if (!layout) return;
        const pos = (tier === 'italia' && layout.italia) ? layout.italia : layout;
        node.style.setProperty('--label-dx', `${pos.dx || 0}px`);
        if (typeof pos.stem === 'number') {
          node.style.setProperty('--stem-height', `${pos.stem}px`);
        }
      });
    }
  }

  function flyToView(name) {
    closeTripCard(); closeClusterPanel(); setFlatView(name); return;
    const view = GLOBE_VIEWS[name];
    if (!view || !state.globeInstance) return;
    closeTripCard();
    closeClusterPanel();
    if (state.autoRotateTimeout) clearTimeout(state.autoRotateTimeout);
    state.globeInstance.controls().autoRotate = false;
    // Su telefono la vista Italia è più larga e centrata più a est,
    // così il ventaglio di etichette resta dentro lo schermo.
    const isMobile = window.innerWidth < 640;
    const pov = (name === 'italia' && isMobile)
      ? { lat: 45.2, lng: 12.4, altitude: 0.88 }
      : { lat: view.lat, lng: view.lng, altitude: view.alt };
    state.globeInstance.pointOfView(pov, 1500);
    if (DOM.globeViews) {
      DOM.globeViews.querySelectorAll('button[data-view]').forEach(btn => {
        const active = btn.getAttribute('data-view') === name;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    // Riprende la rotazione lenta dopo la transizione, se l'utente
    // non l'ha messa in pausa e non ha selezionato un luogo.
    state.autoRotateTimeout = setTimeout(() => {
      if (!state.selectedTrip && !(DOM.galleryView && DOM.galleryView.classList.contains('active'))) {
        setAutoRotate(true);
      }
    }, 7000);
  }

  function clearActiveView() {
    if (!DOM.globeViews) return;
    DOM.globeViews.querySelectorAll('button[data-view]').forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });
  }


  // --- Mappa piatta (v77, decisione Fabrizio): niente globo 3D.
  /* v82-cork-map:start */
  // Lavagna di sughero con cornice nera e continenti neri
  // (assets/mappa-sughero.svg?v=82 VETTORIALE nitida a ogni zoom,
  // Natural Earth dominio pubblico, reticolo lat/lon ogni 15 gradi,
  // proiezione Web Mercator (Leaflet/Google) lat 80..-56:
  // stessa formula per basemap SVG e pin, verificata punto per punto.
  // Pin colorati veri con bandierina e nome sopra/accanto.
  // Vista Mondo: paesi con piu' di 2 luoghi = un pin cluster con
  // numerino conteggio, cliccabile per l'elenco. Zoom regione
  // (Europa/Asia/Africa/Italia): sempre destinazioni singole.
  const FLAT_ASPECT = 3600 / 2075;
  const FLAT_VIEWS = {
    mondo:  { lat: 26,   lng: 14,   scale: 1,   pin: 1 },
    europa: { lat: 46.5, lng: 15,   scale: 5.6, pin: 0.95 },
    italia: { lat: 44.1, lng: 10.9, scale: 19,   pin: 0.95 },
    asia:   { lat: 34,   lng: 54,   scale: 4.2, pin: 0.95 },
    africa: { lat: 7,    lng: 26,   scale: 3.8, pin: 0.95 }
  };
  const PIN_COLORS = ['#e63946','#f77f00','#fcbf49','#2a9d8f','#277da1',
    '#4361ee','#7209b7','#f72585','#43aa8b','#577590','#e76f51','#06d6a0'];
  // Offset iniziali etichette nelle zone affollate (px): il
  // risolutore in declutterFlatLabels li rifinisce senza nascondere
  // mai un'etichetta nelle viste zoom.
  const FLAT_LABEL_OFFSETS = {
    milano: [-36, -4], crespi: [-8, -36], brescia: [38, -30],
    lodi: [40, 8], pizzighettone: [44, 28], bozzola: [-38, 20],
    siviglia: [-30, -8], malaga: [-8, 30], granada: [32, -18],
    maiorca: [30, -30], lanzarote: [-30, 14],
    corfu: [-34, -8], atene: [32, -20], naxos: [40, 6],
    paros: [14, 32], rodi: [38, -2],
    'sarajevo-srebrenica': [-36, -16], pristina: [32, 10],
    istanbul: [36, -16], yerevan: [34, -8], giordania: [34, 14],
    londra: [-30, -8], berlino: [28, -18], praga: [-32, 8],
    cracovia: [34, -6], oman: [32, 6], nosybe: [34, 8],
    uzbekistan: [0, -6],
    'cluster-it': [-4, -40], 'cluster-es': [-40, 4], 'cluster-gr': [40, 4]
  };
  const MAP_LABEL_EN = { crespi: "CRESPI D'ADDA", 'sarajevo-srebrenica': 'SARAJEVO & SREBRENICA' };
  let flatBoard = null, flatScale = 1;

  const MERC_TOP = Math.log(Math.tan(Math.PI / 4 + 80 * Math.PI / 360));
  const MERC_BOT = Math.log(Math.tan(Math.PI / 4 - 56 * Math.PI / 360));
  function flatXY(lat, lng) {
    const cl = Math.max(-85, Math.min(85, lat));
    const my = Math.log(Math.tan(Math.PI / 4 + cl * Math.PI / 360));
    return { x: (lng + 180) / 360 * 100,
             y: (MERC_TOP - my) / (MERC_TOP - MERC_BOT) * 100 };
  }

  function setLabelOffset(pin, dx, dy) {
    pin.style.setProperty('--label-dx', dx + 'px');
    pin.style.setProperty('--label-dy', dy + 'px');
    // Filo etichetta->puntina: l'etichetta puo' spostarsi per non
    // sovrapporsi, ma resta sempre visivamente ancorata al suo pin.
    const vx = dx, vy = dy - 46;
    pin.style.setProperty('--leader-len', Math.hypot(vx, vy).toFixed(1) + 'px');
    pin.style.setProperty('--leader-ang', Math.atan2(vy, vx).toFixed(3) + 'rad');
  }
  function pinColor(id) {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return PIN_COLORS[h % PIN_COLORS.length];
  }

  function initFlatMap() {
    if (!DOM.globeContainer) return;
    DOM.globeContainer.innerHTML = '';
    DOM.globeContainer.classList.add('flat-map');
    flatBoard = document.createElement('div');
    flatBoard.className = 'flat-board';
    flatBoard.style.backgroundImage = `url("${BASE}assets/mappa-sughero.svg?v=82")`;
    DOM.globeContainer.appendChild(flatBoard);
    allMarkerData().forEach(d => flatBoard.appendChild(createFlatPin(d)));
    if (DOM.globeHint) {
      const span = DOM.globeHint.querySelector('span') || DOM.globeHint;
      span.textContent = IS_EN
        ? 'TAP A PIN, OR A NUMBERED PIN FOR THE LIST OF PLACES'
        : 'TOCCA UNA PUNTINA, O UN PIN CON NUMERINO PER L\u2019ELENCO DEI LUOGHI';
    }
    if (DOM.btnGlobePause) DOM.btnGlobePause.hidden = true;
    if (DOM.statusLabel) DOM.statusLabel.textContent = IS_EN ? 'EXPLORE THE MAP' : 'ESPLORA LA MAPPA';
    setFlatView('mondo', true);
    window.addEventListener('resize', () => setFlatView(state.flatView || 'mondo', true));
  }

  function createFlatPin(d) {
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'flat-pin' + (d.cluster ? ' flat-pin-cluster' : '')
      + (d.casa ? ' flat-pin-casa' : '')
      + (!d.cluster && clusteredPlaceIds().has(d.id) ? ' flat-pin-clustered' : '');
    const pos = flatXY(d.lat, d.lng);
    pin.style.left = pos.x + '%';
    pin.style.top = pos.y + '%';
    pin.style.setProperty('--pin-color', pinColor(d.id));
    const off = FLAT_LABEL_OFFSETS[d.id] || [0, 0];
    pin.dataset.baseDx = off[0];
    pin.dataset.baseDy = off[1];
    setLabelOffset(pin, off[0], off[1]);
    pin.style.setProperty('--label-rot', ((pinColor(d.id).charCodeAt(1) % 5) - 2) + 'deg');
    pin.dataset.id = d.id;
    pin.dataset.priority = d.cluster ? 90 : (d.casa ? 70 : 40 + Math.min(20, (d.photoCount || 0) / 10));
    const label = d.cluster ? paeseDi(d).toUpperCase()
      : (d.casa ? (IS_EN ? 'LODI \u00b7 HOME' : 'LODI \u00b7 CASA')
        : (IS_EN ? (MAP_LABEL_EN[d.id] || titoloDi(d).toUpperCase()) : (d.label || d.titolo.toUpperCase())));
    const code = (d.codice_paese || '').toLowerCase();
    const flag = d.casa
      ? `<img class="flat-flag" src="${BASE}assets/bandiera-lodi.svg" alt="" loading="lazy" decoding="async" onerror="this.remove()">`
      : (code ? `<img class="flat-flag" src="${BASE}flags/${code}.png" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : '');
    pin.setAttribute('aria-label', d.cluster
      ? (IS_EN ? `${paeseDi(d)}: ${d.places.length} places. Open the list` : `${d.paese}: ${d.places.length} luoghi. Apri l'elenco`)
      : (IS_EN ? `Open ${titoloDi(d)}` : `Apri ${d.titolo}`));
    pin.innerHTML =
      `<span class="flat-label">${flag}<span>${label}</span>`
      + (d.cluster ? `<span class="flat-count">${d.places.length}</span>` : '')
      + '</span>'
      + '<span class="flat-leader" aria-hidden="true"></span>'
      + '<span class="pushpin" aria-hidden="true"><span class="pushpin-needle"></span><span class="pushpin-head"></span></span>';
    pin.addEventListener('click', () => {
      state.lastMarkerClickTime = Date.now();
      document.querySelectorAll('.flat-pin').forEach(n =>
        n.classList.toggle('selected', n.dataset.id === d.id));
      if (d.cluster) openClusterPanel(d); else selectTrip(d);
    });
    return pin;
  }

  function setFlatView(name, instant) {
    const view = FLAT_VIEWS[name] || FLAT_VIEWS.mondo;
    state.flatView = name;
    if (!flatBoard || !DOM.globeContainer) return;
    const cw = DOM.globeContainer.clientWidth || window.innerWidth;
    const ch = DOM.globeContainer.clientHeight || window.innerHeight;
    // Lavagna intera e incorniciata in vista Mondo; zoom regione
    // ingrandisce la stessa lavagna (cornice fuori campo).
    const availW = Math.max(280, cw - 36);
    const availH = Math.max(220, ch - 178);
    let baseW = Math.min(availW, availH * FLAT_ASPECT);
    if (name === 'mondo' && cw < 760) baseW = cw * 1.9;
    flatScale = view.scale;
    const bw = baseW * view.scale, bh = bw / FLAT_ASPECT;
    const pos = flatXY(view.lat, view.lng);
    let left = cw / 2 - pos.x / 100 * bw;
    let top = (ch + 36) / 2 - pos.y / 100 * bh;
    left = bw <= cw ? (cw - bw) / 2 : Math.min(0, Math.max(cw - bw, left));
    top = bh <= ch ? Math.max(74, (ch - bh) / 2 + 18) : Math.min(0, Math.max(ch - bh, top));
    flatBoard.style.transition = instant ? 'none' : 'all .9s cubic-bezier(.22,.8,.24,1)';
    flatBoard.style.width = bw + 'px';
    flatBoard.style.height = bh + 'px';
    flatBoard.style.left = left + 'px';
    flatBoard.style.top = top + 'px';
    flatBoard.style.setProperty('--pin-scale', String(view.pin || 1));
    // Mondo = cluster paese (>2 luoghi, numerino); ogni zoom
    // regione = destinazioni singole, mai cluster nascosti.
    const expanded = name !== 'mondo';
    state.clustersExpanded = expanded;
    DOM.globeContainer.dataset.clusters = expanded ? 'expanded' : 'clustered';
    if (DOM.globeViews) {
      DOM.globeViews.querySelectorAll('button[data-view]').forEach(btn => {
        const active = btn.getAttribute('data-view') === name;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    setTimeout(declutterFlatLabels, instant ? 60 : 950);
  }

  function declutterFlatLabels() {
    if (!flatBoard) return;
    const zoom = state.flatView && state.flatView !== 'mondo';
    const items = [];
    flatBoard.querySelectorAll('.flat-pin').forEach(pin => {
      const label = pin.querySelector('.flat-label');
      const hiddenByCluster = zoom
        ? pin.classList.contains('flat-pin-cluster')
        : pin.classList.contains('flat-pin-clustered');
      // Reset offset base prima di misurare.
      setLabelOffset(pin, parseFloat(pin.dataset.baseDx || 0), parseFloat(pin.dataset.baseDy || 0));
      pin.classList.remove('label-collided');
      if (hiddenByCluster || !label) { pin.classList.add('flat-offscreen'); return; }
      const r = pin.getBoundingClientRect();
      const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
      const offscreen = zoom
        ? (cx < -24 || cx > window.innerWidth + 24 || cy < 40 || cy > window.innerHeight + 24)
        : (r.right < -70 || r.left > window.innerWidth + 70
          || r.bottom < -70 || r.top > window.innerHeight + 70);
      pin.classList.toggle('flat-offscreen', offscreen);
      if (offscreen) return;
      items.push({ pin, label,
        dx: parseFloat(pin.dataset.baseDx || 0),
        dy: parseFloat(pin.dataset.baseDy || 0),
        priority: (pin.classList.contains('selected') ? 100 : 0)
          + parseFloat(pin.dataset.priority || 40) });
    });
    if (!zoom) {
      // Mondo: etichette declutterate per priorita' (cluster prima);
      // il pin colorato resta sempre visibile e cliccabile.
      const placed = [];
      [...items].sort((a, b) => b.priority - a.priority).forEach(it => {
        const r = it.label.getBoundingClientRect(), pad = 4;
        const clash = placed.some(q => r.left - pad < q.right && r.right + pad > q.left
          && r.top - pad < q.bottom && r.bottom + pad > q.top);
        if (clash) it.pin.classList.add('label-collided'); else placed.push(r);
      });
      return;
    }
    // Zoom regione: NESSUNA etichetta nascosta. Posizionamento
    // sequenziale per priorita': ogni etichetta prova offset a
    // spirale attorno al pin finche' non tocca le gia' piazzate
    // e resta in finestra.
    const topMin = window.innerWidth < 760 ? 158 : 70;
    const placed = [];
    [...items].sort((a, b) => b.priority - a.priority).forEach(it => {
      const r0 = it.label.getBoundingClientRect();
      const candidates = [];
      for (let ring = 0; ring <= 11; ring++) {
        for (let gx = -ring; gx <= ring; gx++) {
          for (let gy = -ring; gy <= ring; gy++) {
            if (Math.max(Math.abs(gx), Math.abs(gy)) !== ring) continue;
            candidates.push([gx * 15, gy * 13]);
          }
        }
      }
      let best = null;
      for (const [ox, oy] of candidates) {
        const r = { left: r0.left + ox, right: r0.right + ox,
                    top: r0.top + oy, bottom: r0.bottom + oy };
        if (r.left < 6 || r.right > window.innerWidth - 6
            || r.top < topMin || r.bottom > window.innerHeight - 86) continue;
        const pad = 9;
        const clash = placed.some(q => r.left - pad < q.right && r.right + pad > q.left
          && r.top - pad < q.bottom && r.bottom + pad > q.top);
        if (!clash) { best = { ox, oy, r }; break; }
        if (!best) best = { ox, oy, r };
      }
      if (!best) best = { ox: 0, oy: 0, r: r0 };
      it.dx += best.ox; it.dy += best.oy;
      setLabelOffset(it.pin, it.dx, it.dy);
      placed.push(best.r);
    });
  }
  /* v82-cork-map:end */

  // --- 3D WebGL Globe Initialization (non usato da v77) (Globe.gl / Three.js) ---
  function initGlobe() {
    if (!DOM.globeContainer || typeof Globe === 'undefined') return;

    // Dark Earth NASA night / dark satellite texture (Open Source / Public Domain)
    const EARTH_DARK_TEXTURE = 'https://unpkg.com/three-globe/example/img/earth-night.jpg';
    const EARTH_BUMP_TEXTURE = 'https://unpkg.com/three-globe/example/img/earth-topology.png';

    // Prepare HTML Elements Data for custom typographic and glowing markers
    const markerData = allMarkerData();

    DOM.globeContainer.dataset.clusters = 'clustered';

    // Create Globe.gl instance
    state.globeInstance = Globe()(DOM.globeContainer)
      .globeImageUrl(EARTH_DARK_TEXTURE)
      .bumpImageUrl(EARTH_BUMP_TEXTURE)
      .backgroundColor('rgba(0, 0, 0, 0)')
      .showAtmosphere(true)
      .atmosphereColor('#a8c4e4')
      .atmosphereAltitude(0.18)
      // Custom HTML Marker Layer
      .htmlElementsData(markerData)
      .htmlLat(d => d.lat)
      .htmlLng(d => d.lng)
      .htmlAltitude(0.015)
      .htmlElement(d => createMarkerElement(d))
      .ringsData([])
      // 3D Raycasting hit-target layer around each marker
      .pointsData(visibleMarkerData())
      .pointLat(d => d.lat)
      .pointLng(d => d.lng)
      .pointAltitude(0.015)
      .pointColor(d => d.cluster ? 'rgba(255,214,140,0.95)' : 'rgba(255,255,255,0.92)')
      .pointRadius(d => d.cluster ? 0.42 : 0.3)
      .onPointClick((d, event) => {
        if (event) event.stopPropagation?.();
        state.lastMarkerClickTime = Date.now();
        if (d.cluster) openClusterPanel(d);
        else if (!state.clustersExpanded && clusteredPlaceIds().has(d.id)) {
          const cluster = buildClusters().find(c =>
            c.places.some(p => p.id === d.id));
          if (cluster) openClusterPanel(cluster);
        } else selectTrip(d);
      });

    // Initial camera position & controls configuration
    const controls = state.globeInstance.controls();
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotate = !state.rotationPausedByUser;
    controls.autoRotateSpeed = 0.4;
    controls.minDistance = 150;
    controls.maxDistance = 460;

    // Focus camera initially over Europe / Mediterranean
    state.globeInstance.pointOfView({ lat: 42.0, lng: 30.0, altitude: 2.2 }, 1000);

    // Setup Auto-Rotation Pause/Resume on User Interaction
    const handleUserInteractionStart = () => {
      controls.autoRotate = false;
      clearActiveView();
      state.isUserInteracting = true;
      if (DOM.globeHint) DOM.globeHint.classList.add('hidden');
      if (state.autoRotateTimeout) clearTimeout(state.autoRotateTimeout);
    };

    const handleUserInteractionEnd = () => {
      state.isUserInteracting = false;
      if (state.autoRotateTimeout) clearTimeout(state.autoRotateTimeout);
      // Resume slow rotation after 7 seconds of inactivity
      state.autoRotateTimeout = setTimeout(() => {
        if (!state.isUserInteracting && !state.selectedTrip && !(DOM.galleryView && DOM.galleryView.classList.contains('active'))) {
          setAutoRotate(true);
        }
      }, 7000);
    };

    controls.addEventListener('start', handleUserInteractionStart);
    controls.addEventListener('end', handleUserInteractionEnd);
    controls.addEventListener('change', () => { updateZoomTier(); queueDeclutter(); });
    updateZoomTier();
    queueDeclutter();
    setTimeout(queueDeclutter, 1200);

    // Click on empty globe closes open cards (with debounce protection against marker clicks)
    state.globeInstance.onGlobeClick(() => {
      if (Date.now() - state.lastMarkerClickTime < 600) return;
      closeTripCard();
      closeClusterPanel();
    });

    // Controlli ordinati: pausa dentro la barra viste, mai coperta
    // dal pulsante Installa app (che sta sopra, vedi plugin.css).
    if (DOM.globeViews && DOM.btnGlobePause) DOM.globeViews.appendChild(DOM.btnGlobePause);

    // Handle Window Resize
    window.addEventListener('resize', () => {
      if (state.globeInstance) {
        state.globeInstance
          .width(window.innerWidth)
          .height(window.innerHeight);
        queueDeclutter();
      }
    });
  }

  // --- Create Custom Marker DOM Element ---
  function createMarkerElement(tripData) {
    const marker = document.createElement('div');
    const layout = LABEL_LAYOUT[tripData.id] || {};
    const stemHeight = Math.min(30, typeof layout.stem === 'number' ? layout.stem
      : (typeof tripData.stem_height === 'number' ? tripData.stem_height : 28));
    const isItalia = tripData.casa || (tripData.codice_paese || '').toLowerCase() === 'it';
    marker.className = 'globe-marker-node'
      + (tripData.casa ? ' globe-marker-casa' : '')
      + (tripData.cluster ? ' globe-marker-cluster cluster' : '')
      + (!tripData.cluster && clusteredPlaceIds().has(tripData.id)
        ? ' globe-marker-clustered' : '')
      + (isItalia && !tripData.cluster ? ' globe-marker-italia' : '');
    marker.style.setProperty('--stem-height', `${stemHeight}px`);
    marker.style.setProperty('--label-dx', `${layout.dx || 0}px`);
    marker.setAttribute('data-id', tripData.id);
    marker.dataset.lat = tripData.lat; marker.dataset.lng = tripData.lng;
    marker.dataset.priority = tripData.cluster ? 80 : (tripData.casa ? 70 : 40 + Math.min(20, (tripData.photoCount || 0) / 10));
    marker.setAttribute('role', 'button');
    marker.setAttribute('tabindex', '0');
    marker.setAttribute('aria-label', tripData.cluster
      ? (IS_EN ? `Open the list of ${tripData.places.length} places in ${paeseDi(tripData)}` : `Apri l'elenco dei ${tripData.places.length} luoghi in ${tripData.paese}`)
      : (tripData.casa
        ? (IS_EN ? 'Select Lodi, the town where Fabrizio lives (home)' : 'Seleziona Lodi, la città in cui vive Fabrizio (casa)')
        : (IS_EN ? `Select the journey to ${titoloDi(tripData)} (${paeseDi(tripData)})` : `Seleziona viaggio in ${tripData.titolo} (${tripData.paese || ''})`)));

    const flagHtml = tripData.casa
      ? `<img src="${BASE}assets/bandiera-lodi.svg" class="marker-bandiera" alt="${IS_EN ? 'Flag of Lodi' : 'Bandiera di Lodi'}" width="22" height="15" loading="lazy" decoding="async" />`
      : (tripData.codice_paese
        ? `<img src="${BASE}flags/${tripData.codice_paese.toLowerCase()}.png" class="marker-flag" alt="${IS_EN ? 'Flag of ' + paeseDi(tripData) : 'Bandiera ' + (tripData.paese || '')}" loading="lazy" />`
        : '');

    const labelText = tripData.cluster
      ? paeseDi(tripData).toUpperCase()
      : (tripData.casa ? (IS_EN ? 'LODI · HOME' : 'LODI · CASA')
        : (IS_EN ? titoloDi(tripData).toUpperCase() : (tripData.label || tripData.titolo.toUpperCase())));
    const countHtml = tripData.cluster
      ? `<span class="marker-count" aria-hidden="true">${tripData.places.length}</span>` : '';

    marker.innerHTML = `
      <div class="marker-label">
        ${flagHtml}
        <span class="marker-label-text">${labelText}</span>${countHtml}
      </div>
      <div class="marker-stem"></div>
      <div class="marker-beacon">
        <div class="marker-core"></div>
        <div class="marker-ring"></div>
      </div>
    `;

    let startX = 0;
    let startY = 0;

    marker.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      startY = e.clientY;
      e.stopPropagation();
    });

    const handleTrigger = (e) => {
      if (e) {
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        if (e.type === 'pointerup') {
          const moveDist = Math.hypot(e.clientX - startX, e.clientY - startY);
          if (moveDist > 10) return; // User was dragging the globe, ignore click
        }
      }
      state.lastMarkerClickTime = Date.now();
      if (tripData.cluster) openClusterPanel(tripData); else selectTrip(tripData);
    };

    marker.addEventListener('click', handleTrigger);
    marker.addEventListener('pointerup', handleTrigger);
    marker.addEventListener('touchend', (e) => {
      e.preventDefault();
      handleTrigger(e);
    });

    marker.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleTrigger(e);
      }
    });

    return marker;
  }

  // --- Trip Selection & Fly-to Animation ---
  function selectTrip(trip) {
    closeClusterPanel();
    state.selectedTrip = trip;
    state.lastMarkerClickTime = Date.now();
    clearActiveView();
    DOM.body.classList.add('trip-selected');

    // Centra e zooma dolcemente sulla destinazione, poi la scheda
    if (state.globeInstance) {
      if (state.autoRotateTimeout) clearTimeout(state.autoRotateTimeout);
      state.globeInstance.controls().autoRotate = false;
      const isItalia = trip.casa || (trip.codice_paese || '').toLowerCase() === 'it';
      state.globeInstance.pointOfView(
        { lat: trip.lat, lng: trip.lng, altitude: isItalia ? 0.7 : 1.12 },
        1400
      );
    }

    // Highlight marker in DOM
    const clusterId = `cluster-${(trip.codice_paese || '').toLowerCase()}`;
    document.querySelectorAll('.globe-marker-node').forEach(node => {
      const nodeId = node.getAttribute('data-id');
      node.classList.toggle('selected', nodeId === trip.id || nodeId === clusterId);
    });

    // Read photo data from manifest (Lodi: fallback dalla scheda statica)
    const photos = state.manifest[trip.id] || [];
    const photoCount = photos.length || trip.photoCount || 0;
    const photoCountText = `${photoCount} ${IS_EN ? 'PHOTOGRAPHS' : 'FOTOGRAFIE'}`;
    const coverPhoto = photos[0] || trip.coverPhoto || '';

    // Summary story for the preview card
    const summaryStory = storiaDi(trip);

    // Country Flag (per Lodi, casa, la bandiera di Lodi)
    const flagHtml = trip.casa
      ? `<img src="${BASE}assets/bandiera-lodi.svg" class="card-bandiera" alt="${IS_EN ? 'Flag of Lodi' : 'Bandiera di Lodi'}" width="30" height="20" decoding="async" /><img src="${BASE}flags-forma/it.png" class="card-flag" alt="${IS_EN ? 'Flag of Italy' : 'Bandiera Italia'}" />`
      : (trip.codice_paese
        ? `<img src="${BASE}flags/${trip.codice_paese.toLowerCase()}.png" class="card-flag" alt="${paeseDi(trip)}" />`
        : '');

    // Populate Info Card
    DOM.cardTitle.innerHTML = `${flagHtml}${titoloDi(trip)}`;
    DOM.cardSubtitle.textContent = sottotitoloDi(trip);
    DOM.cardYear.textContent = trip.casa ? (IS_EN ? 'HOME' : 'CASA') : (trip.anno ? trip.anno : (IS_EN ? 'ARCHIVE' : 'ARCHIVIO'));
    DOM.cardCount.textContent = photoCountText;
    DOM.cardStory.textContent = summaryStory;
    if (DOM.btnOpenGallery) {
      const label = DOM.btnOpenGallery.querySelector('span');
      if (label) label.textContent = trip.casa ? (IS_EN ? 'OPEN THE LODI SECTION' : 'APRI LA SEZIONE LODI') : (IS_EN ? 'SEE PHOTOGRAPHS' : 'VEDI FOTOGRAFIE');
    }
    setMapsLink(DOM.cardMapsLink, trip, IS_EN ? 'Open in Google Maps' : 'Apri su Google Maps');

    if (coverPhoto) {
      DOM.cardPreviewImg.src = encodeURI(asset(coverPhoto));
      DOM.cardPreviewImg.alt = IS_EN ? `Photograph of ${titoloDi(trip)}, ${paeseDi(trip)} — ${sottotitoloDi(trip)}` : (trip.alt_copertina || `Fotografia di ${trip.titolo}, ${trip.paese || ''} — ${trip.sottotitolo || ''}`);
      DOM.cardPreviewContainer.style.display = 'block';
    } else {
      DOM.cardPreviewContainer.style.display = 'none';
    }

    // Show Trip Card
    DOM.tripCard.classList.add('active');
    DOM.tripCard.setAttribute('aria-hidden', 'false');
    
    if (DOM.statusLabel) {
      DOM.statusLabel.textContent = `${IS_EN ? 'SELECTED PLACE' : 'LUOGO SELEZIONATO'}: ${titoloDi(trip).toUpperCase()}`;
    }
  }

  // --- Close Trip Card ---
  function closeTripCard() {
    state.selectedTrip = null;
    DOM.body.classList.remove('trip-selected');
    DOM.tripCard.classList.remove('active');
    DOM.tripCard.setAttribute('aria-hidden', 'true');

    document.querySelectorAll('.globe-marker-node').forEach(node => {
      node.classList.remove('selected');
    });

    if (DOM.statusLabel) {
      DOM.statusLabel.textContent = IS_EN ? 'EXPLORE THE GLOBE' : 'ESPLORA IL MAPPAMONDO';
    }

    // Resume auto-rotation after delay
    if (state.globeInstance) {
      setTimeout(() => {
        if (!state.selectedTrip && !(DOM.galleryView && DOM.galleryView.classList.contains('active'))) {
          setAutoRotate(true);
        }
      }, 3000);
    }
  }

  // --- Open Editorial Gallery ---
  function openGallery(trip, options = {}) {
    if (!trip) return;

    // Lodi ha la sua pagina dedicata: dal mappamondo si va lì,
    // non nella galleria dinamica dei viaggi.
    if (trip.casa) {
      window.location.href = trip.href || 'lodi.html';
      return;
    }

    closeTripCard();
    state.selectedTrip = trip;
    toggleDestinations(false);
    setAutoRotate(false);
    if (!options.fromHash) setHash(trip.id);
    const meta = tripMeta(trip);
    setPageMeta(meta.title, meta.description);
    DOM.body.classList.remove('globe-active');

    const photos = state.manifest[trip.id] || [];
    state.activeGalleryPhotos = photos;

    const flagHtml = trip.codice_paese 
      ? `<img src="${BASE}flags/${trip.codice_paese.toLowerCase()}.png" class="gallery-flag" alt="${paeseDi(trip)}" />` 
      : '';

    DOM.galleryTitle.innerHTML = `${flagHtml}${titoloDi(trip)}`;
    DOM.gallerySubtitle.textContent = sottotitoloDi(trip);
    DOM.galleryCountBadge.textContent = `${photos.length} ${IS_EN ? 'PHOTOGRAPHS' : 'FOTOGRAFIE'}`;
    setMapsLink(DOM.galleryMapsLink, trip, IS_EN ? 'Open in Google Maps' : 'Apri su Google Maps');

    // Render Article & Peculiarities
    const narrativeContainer = document.getElementById('gallery-intro-narrative');
    if (narrativeContainer) {
      let articleParagraphs = [];
      if (IS_EN) { articleParagraphs = [storiaDi(trip)]; }
      else if (Array.isArray(trip.articolo)) {
        articleParagraphs = trip.articolo;
      } else if (typeof trip.articolo === 'string' && trip.articolo.trim()) {
        articleParagraphs = trip.articolo.split('\n\n');
      } else if (trip.storia) {
        articleParagraphs = [trip.storia];
      }

      let peculiaritiesHtml = '';
      const highlights = IS_EN
        ? ((EN_DEST_JS[trip.id] && EN_DEST_JS[trip.id].h) || [])
        : (Array.isArray(trip.peculiarita) ? trip.peculiarita : []);
      if (highlights.length > 0) {
        const tags = highlights.map(p => `<span class="peculiarity-tag">${p}</span>`).join('');
        peculiaritiesHtml = `
          <div class="gallery-peculiarities">
            <span class="gallery-peculiarities-title">${IS_EN ? 'HIGHLIGHTS:' : 'PECULIARITÀ:'}</span>
            ${tags}
          </div>
        `;
      }

      const paragraphsHtml = articleParagraphs
        .map(p => `<p>${p.trim()}</p>`)
        .join('');

      narrativeContainer.innerHTML = `
        <span class="gallery-article-tag">${IS_EN ? 'TRAVEL NOTES &amp; STORY' : 'NOTE DI VIAGGIO &amp; NARRAZIONE'}</span>
        <div class="gallery-article-body">
          ${paragraphsHtml}
        </div>
        ${peculiaritiesHtml}
      `;
    }

    // Clear previous gallery items
    DOM.galleryGrid.innerHTML = '';

    if (photos.length === 0) {
      DOM.galleryGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 0; color: var(--text-muted);">
          <p>${IS_EN ? 'No photographs in this gallery yet.' : 'Nessuna fotografia presente in questa cartella.'}</p>
        </div>
      `;
    } else {
      photos.forEach((photoPath, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', IS_EN ? `Open photograph ${index + 1} of ${titoloDi(trip)}` : `Apri fotografia ${index + 1} di ${trip.titolo}`);

        const formattedIndex = String(index + 1).padStart(2, '0');
        const formattedTotal = String(photos.length).padStart(2, '0');

        const temaAlt = (IS_EN ? `Photograph ${index + 1} of ${photos.length}: ${titoloDi(trip)}, ${paeseDi(trip)}, ${trip.anno || ''}` : altFoto(trip, photoPath)) || ((trip.temi_alt && trip.temi_alt.length)
          ? `${trip.temi_alt[index % trip.temi_alt.length]} — fotografia ${index + 1} di ${photos.length} di ${trip.titolo}, ${trip.paese || ''}`
          : `Fotografia ${index + 1} di ${photos.length}: ${trip.titolo}, ${trip.paese || ''}, ${trip.anno || ''}`);
        const webpThumb = photoPath.replace(/^(viaggi\/[^/]+)\/(.+\/)?([^/]+)\.[^.]+$/,
          (m, base, sub, nome) => `${base}/webp/${sub || ''}${nome}-800.webp`);
        item.innerHTML = `
          <img class="gallery-img" src="${encodeURI(asset(webpThumb))}" data-full="${encodeURI(asset(photoPath))}" onerror="this.onerror=null;this.src=this.dataset.full" alt="${escAlt(temaAlt)}" loading="lazy" decoding="async" />
          <div class="gallery-item-overlay">
            <span class="item-index">${formattedIndex} / ${formattedTotal}</span>
          </div>
        `;

        item.addEventListener('click', () => openLightbox(index));
        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(index);
          }
        });

        DOM.galleryGrid.appendChild(item);
      });
    }

    DOM.galleryView.classList.add('active');
    DOM.galleryView.setAttribute('aria-hidden', 'false');
    DOM.galleryView.scrollTop = 0;
  }

  // --- Close Editorial Gallery ---
  function closeGallery(options = {}) {
    DOM.galleryView.classList.remove('active');
    state.selectedTrip = null;
    if (!options.fromHash) setHash(null);
    setPageMeta(HOME_TITLE, HOME_DESCRIPTION);
    DOM.galleryView.setAttribute('aria-hidden', 'true');
    DOM.body.classList.add('globe-active');

    if (state.globeInstance) {
      setAutoRotate(true);
    }
  }

  // --- Lightbox Operations ---
  function openLightbox(index) {
    if (!state.activeGalleryPhotos || state.activeGalleryPhotos.length === 0) return;

    state.lightboxIndex = index;
    updateLightboxContent();

    DOM.lightbox.classList.add('active');
    DOM.lightbox.setAttribute('aria-hidden', 'false');
    DOM.body.style.overflow = 'hidden';
  }

  function updateLightboxContent() {
    const photos = state.activeGalleryPhotos;
    const currentPhoto = photos[state.lightboxIndex];
    if (!currentPhoto) return;

    DOM.lightboxImage.src = encodeURI(asset(currentPhoto));
    if (state.selectedTrip) {
      DOM.lightboxImage.alt = (IS_EN
        ? `Photograph ${state.lightboxIndex + 1} of ${photos.length}: ${titoloDi(state.selectedTrip)}, ${paeseDi(state.selectedTrip)}, ${state.selectedTrip.anno || ''}`
        : altFoto(state.selectedTrip, currentPhoto))
        || `Fotografia ${state.lightboxIndex + 1} di ${photos.length}: ${state.selectedTrip.titolo}, ${state.selectedTrip.paese || ''}, ${state.selectedTrip.anno || ''}`;
    }
    const formattedIndex = String(state.lightboxIndex + 1).padStart(2, '0');
    const formattedTotal = String(photos.length).padStart(2, '0');
    
    DOM.lightboxCounter.textContent = `${formattedIndex} / ${formattedTotal}`;
    
    setMapsLink(DOM.lightboxMapsLink, state.selectedTrip, IS_EN ? 'Place on Maps' : 'Luogo su Maps');
    if (state.selectedTrip) {
      DOM.lightboxCaption.textContent = (IS_EN
        ? `${titoloDi(state.selectedTrip)} — ${formattedIndex}`
        : altFoto(state.selectedTrip, currentPhoto))
        || `${state.selectedTrip.titolo} — ${formattedIndex}`;
    } else {
      DOM.lightboxCaption.textContent = IS_EN ? `Photograph ${formattedIndex}` : `Fotografia ${formattedIndex}`;
    }
  }

  function closeLightbox() {
    DOM.lightbox.classList.remove('active');
    DOM.lightbox.setAttribute('aria-hidden', 'true');
    
    if (!DOM.galleryView.classList.contains('active')) {
      DOM.body.style.overflow = '';
    }
  }

  function nextPhoto() {
    if (!state.activeGalleryPhotos || state.activeGalleryPhotos.length === 0) return;
    state.lightboxIndex = (state.lightboxIndex + 1) % state.activeGalleryPhotos.length;
    updateLightboxContent();
  }

  function prevPhoto() {
    if (!state.activeGalleryPhotos || state.activeGalleryPhotos.length === 0) return;
    state.lightboxIndex = (state.lightboxIndex - 1 + state.activeGalleryPhotos.length) % state.activeGalleryPhotos.length;
    updateLightboxContent();
  }

  // --- Event Listeners Setup ---
  function setupEventListeners() {
    // Card Actions
    if (DOM.cardCloseBtn) {
      DOM.cardCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeTripCard();
      });
    }

    if (DOM.btnOpenGallery) {
      DOM.btnOpenGallery.addEventListener('click', () => {
        if (state.selectedTrip) {
          openGallery(state.selectedTrip);
        }
      });
    }

    // Gallery Actions
    if (DOM.galleryBackBtn) {
      DOM.galleryBackBtn.addEventListener('click', () => {
        closeGallery();
      });
    }

    // Lightbox Controls
    if (DOM.lightboxClose) DOM.lightboxClose.addEventListener('click', closeLightbox);
    if (DOM.lightboxBackdrop) DOM.lightboxBackdrop.addEventListener('click', closeLightbox);
    if (DOM.lightboxNext) DOM.lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextPhoto(); });
    if (DOM.lightboxPrev) DOM.lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevPhoto(); });

    if (DOM.clusterCloseBtn) {
      DOM.clusterCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeClusterPanel();
      });
    }
    if (DOM.clusterZoomBtn) {
      DOM.clusterZoomBtn.addEventListener('click', () => {
        const cluster = state.openCluster;
        closeClusterPanel();
        if (cluster && state.globeInstance) {
          if (state.autoRotateTimeout) clearTimeout(state.autoRotateTimeout);
          state.globeInstance.controls().autoRotate = false;
          state.globeInstance.pointOfView(
            { lat: cluster.lat, lng: cluster.lng, altitude: 0.66 }, 1400);
        }
      });
    }

    // Elenco destinazioni e pausa rotazione
    if (DOM.btnDestinations) {
      DOM.btnDestinations.addEventListener('click', () => {
        if (DOM.destinationsPanel) toggleDestinations(!DOM.destinationsPanel.classList.contains('active'));
      });
    }
    if (DOM.destinationsClose) {
      DOM.destinationsClose.addEventListener('click', () => toggleDestinations(false));
    }
    if (DOM.destinationsPanel) {
      DOM.destinationsPanel.querySelectorAll('a[data-destination]').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const trip = state.places.find(v => v.id === link.getAttribute('data-destination'));
          if (trip) { toggleDestinations(false); selectTrip(trip); }
        });
      });
    }
    if (DOM.globeViews) {
      DOM.globeViews.querySelectorAll('button[data-view]').forEach(btn => {
        btn.addEventListener('click', () => flyToView(btn.getAttribute('data-view')));
      });
    }
    if (DOM.btnGlobePause) {
      DOM.btnGlobePause.addEventListener('click', () => {
        state.rotationPausedByUser = !state.rotationPausedByUser;
        DOM.btnGlobePause.setAttribute('aria-pressed', String(state.rotationPausedByUser));
        DOM.btnGlobePause.setAttribute('aria-label', state.rotationPausedByUser
          ? (IS_EN ? 'Resume globe rotation' : 'Riprendi la rotazione del globo') : (IS_EN ? 'Pause globe rotation' : 'Metti in pausa la rotazione del globo'));
        DOM.btnGlobePause.innerHTML = state.rotationPausedByUser ? '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>' : '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14"/><path d="M16 5v14"/></svg>';
        setAutoRotate(!state.rotationPausedByUser && !state.selectedTrip);
      });
    }
    window.addEventListener('hashchange', () => {
      if (state.suppressHashChange) return;
      const trip = tripFromHash();
      if (trip) {
        openGallery(trip, { fromHash: true });
      } else if (DOM.galleryView && DOM.galleryView.classList.contains('active')) {
        closeGallery({ fromHash: true });
      }
    });

    // Keyboard Navigation
    window.addEventListener('keydown', (e) => {
      if (DOM.lightbox && DOM.lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextPhoto();
        if (e.key === 'ArrowLeft') prevPhoto();
      } else if (DOM.galleryView && DOM.galleryView.classList.contains('active')) {
        if (e.key === 'Escape') closeGallery();
      } else if (DOM.clusterPanel && DOM.clusterPanel.classList.contains('active')) {
        if (e.key === 'Escape') closeClusterPanel();
      } else if (DOM.destinationsPanel && DOM.destinationsPanel.classList.contains('active')) {
        if (e.key === 'Escape') toggleDestinations(false);
      } else if (state.selectedTrip) {
        if (e.key === 'Escape') closeTripCard();
      }
    });

    // Touch Swipe Navigation for Lightbox
    let touchStartX = 0;
    let touchEndX = 0;

    if (DOM.lightbox) DOM.lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    if (DOM.lightbox) DOM.lightbox.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    function handleSwipe() {
      const swipeDistance = touchEndX - touchStartX;
      const threshold = 45;
      if (swipeDistance < -threshold) {
        nextPhoto(); // Swipe left -> Next
      } else if (swipeDistance > threshold) {
        prevPhoto(); // Swipe right -> Prev
      }
    }
  }

  // Run on DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
