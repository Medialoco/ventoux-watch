const CAMERA = { lat: 44.183501, lon: 5.2621281, bearing: 140 };
const STATIONS = [
  { name: "Avignon", lat: 43.9493, lon: 4.8055 },
  { name: "Carpentras", lat: 44.055, lon: 5.048 },
  { name: "Orange", lat: 44.136, lon: 4.809 },
  { name: "Apt", lat: 43.876, lon: 5.396 },
  { name: "Cavaillon", lat: 43.838, lon: 5.038 },
  { name: "Pertuis", lat: 43.695, lon: 5.503 },
];
const COPY = {
  en: {
    paris: "Paris time",
    weather: "Weather",
    passes: "Passes",
    namedLine: (named, habits) => `${named} named · ${habits} habits`,
    // The menu says it shorter than the headings do. The six links spelled out
    // in full took four hundred and seventy pixels of a row that has to hold
    // the title, the readings and the buttons as well, and a reader who is
    // already looking at the menu does not need "Live webcam" to guess which
    // one is the webcam.
    navLive: "Live",
    onYouTube: "Watch on YouTube",
    navHistory: "History",
    navFigures: "Dataviz",
    navRelief: "3D",
    navCamera: "Camera",
    navWeather: "Weather",
    navPipeline: "Pipeline",
    navStage: "Stage",
    navWatch: "Watch",
    navWiki: "Wiki",
    navNumbers: "On the stream",
    navMusic: "Dogmazic",
    watch: "The watch",
    watchLine: "OpenCV finds what moved. YOLO11s names the crop. One frame a second, on a Raspberry Pi 5 in Los Angeles. That reading is the work. The picture around it is the show.",
    articleLink: "Read about motion detection at Mont Serein (Programmez!, p. 56, in French)",
    vlcLink: "Audio stream for VLC (HLS)",
    pipelineLead: "A Raspberry Pi 5 in Los Angeles mixes freely licensed music from Dogmazic. On YouTube, you can listen to the radio and watch the Mont Serein webcam. Once a second, OpenCV looks for movement in a frame and YOLO11s tries to identify what moved. If the Mont Serein camera goes offline, the stream switches to Cannes.",
    numbers: "What’s on screen?",
    numbersLead: "Drawings and captions appear over the webcam footage. Some mark detected movement. Others follow the music or appear at regular intervals.",
    effectColName: "Name",
    effectColWhat: "What happens",
    effectDay: "Daily counters",
    effectWire: "Wire",
    effectBubbles: "Bubbles",
    effectFish: "Fish",
    effectPixel: "Pixel",
    effectGrey: "Grey",
    effectWave: "Wave",
    effectFly: "Flyover",
    effectCatch: "Detection",
    effectConsole: "Now playing",
    effectBear: "Bear",
    effectCarpet: "Carpet",
    effectSub: "Submarine",
    effectPiste: "Piste",
    effectElephant: "Elephant",
    effectBuilding: "Building",
    effectSun: "Sun",
    effectLamp: "Lamp",
    effectReplay: "Replay",
    effectMeet: "Meeting",
    effectVersion: "Version",
    effectDeploy: "On air",
    musicTitle: "Dogmazic",
    musicLead: "The station’s music selection is available on Dogmazic. As each track plays, the on-screen strip shows its artist and licence.",
    rebuild: "Rebuilt",
    rebuildLead: "ffmpeg reads the webcam at 1 frame/s. MOG2 runs at 640 px. A compact blob held 3 frames is cropped. YOLO11s, ONNX, names the crop. The rectangle is drawn on the original frame. Overlays sit in the letterbox. The frame is encoded to YouTube.",
    watchPi: "4 cores, Los Angeles. It reads the frame, keeps the archive, mixes the music, draws the overlays, and pushes the frame. Temperature and load stay on its card.",
    watchMotion: "MOG2. Frame scaled to 640 px. A change over 35% of the frame is treated as light and dropped. The red beacon on the summit is masked.",
    watchClass: "YOLO11s, ONNX, on the crop only. Car, person, bicycle, truck, bus.",
    watchEffectsTitle: "Effects",
    watchEffects: "Drawn on the frame. The table below gives the period, the duration and the gate of each one.",
    watchMusicTitle: "Music",
    watchMusic: "The Pi selects the track and ducks it under a voice. Under the picture: previous cover, current track, next two, artist, title, licence, equaliser.",
    watchOut: "The picture is encoded and sent to YouTube. The radio does not depend on it.",
    watchRadioTitle: "Radio",
    watchRadioLead: "Listen to the radio at",
    footerRadio: "Radio",
    radioFallbackLead: "The station is on the air.",
    listen: "Dogmazic playlist",
    radio: "Audio stream",
    radioOn: "Listening",
    chipFps: "1 frame / s",
    story: "The watch",
    heroLead: "#FREETECHNORADIO is a radio first. A Raspberry Pi 5 in Los Angeles keeps the mix on the air. The picture is the Mont Serein webcam, one frame a second, named with OpenCV and YOLO, and sent to YouTube. Three modes: Mont Serein, Cannes, and both together. Each camera is the other's backup. The watch is the work. The stream is the show.",
    heroMachine: "Four cores on a desk, nine thousand kilometres from the pass. The Pi keeps the archive, mixes the music, draws the overlays and pushes the whole frame to YouTube in a continuous loop.",
    heroSee: "Vehicles and pedestrians are further along. Wildlife, birds, aircraft matched with OpenSky, and pets are where the work is going now. The model is trying to see everything that moves, and to name it correctly.",
    heroMusic: "Fourteen hours and thirteen minutes of free music play around the clock, all of it from Dogmazic. Four hours of that are the album Mont Serein 002, written for this project. One hundred and fifty-eight tracks sit in a public playlist you can open in a click.",
    stage: "On the stream",
    stageLead: "Pixel, grey and wave share one draw. A filmed flyover of the relief takes the window when the road is empty. The other rows are the set pieces.",
    stillConsole: "The strip below the video shows the track title, artist and licence. The covers also show the previous track and the next two.",
    stillDay: "The left counter tracks the day’s detections on Los Angeles time. The right one counts the same detections on Paris time. Each resets at midnight in its own time zone.",
    stillFil: "A drawn wire connects the two counters, tightening and slackening as they move.",
    stillBulles: "Bubbles rise through the black bars around the video.",
    stillPoissons: "Three animated fish cross the bars at different times.",
    stillPixel: "Over twenty seconds, the picture breaks into blocks and gradually sharpens again.",
    stillGris: "The colours fade to grey for a few seconds, then return.",
    stillOndule: "Horizontal strips shift sideways, making the picture ripple.",
    stillFly: "After five minutes without an identified detection, a terrain view can appear. The live webcam stays visible in one corner.",
    stillEclat: "When the software recognises a vehicle or a passer-by with enough confidence, a box marks its position. “GOOD CATCH!” briefly appears on screen.",
    stillRencontre: "Two puppets stand in the lower corners when the music is pushing, drawn at half opacity. They meet every 419 s, with a 90 s offset. Glide 4 s each way, hold 6 s in the middle. Between meetings they step into the black bands: period 180 s, slide 3 s, hold 5 s. During a flyover they are left off the relief.",
    stillVersion: "The number beside the current track identifies the software version running the stream.",
    stillDeploy: "When the stream starts, the station name and software version appear for six seconds.",
    stillTapis: "When the music picks up, a figure rides a flying carpet over the ridge.",
    stillMarin: "An animated submarine follows the ridge above the road.",
    stillPiste: "A skier follows the André Philip run as mapped on OpenStreetMap.",
    stillElephant: "Between 1 and 6 a.m., an elephant may appear when the music picks up and the road is quiet.",
    stillOurs: "About every two hours, an animated bear steps away from the statue and dances on the roundabout.",
    stillSoleil: "When the ridge or clouds hide the sun during the day, a drawing marks its position in the sky.",
    stillSoleilQuirk: "The small red boxes in this image show a false detection. OpenCV tracked the rays of the drawn sun.",
    stillLamp: "At night, an animated glow highlights the street lamp.",
    cannesTitle: "Three modes",
    cannesLead: "Three modes, and each camera is the other's backup. Mont Serein: the playlist is open and the frame is the pass, with Cannes waiting. Cannes: the Mont Serein playlist is closed and the frame is the beach. Both: while the pass is up, Cannes joins the frame for a short turn. Cannes is a municipal camera used for safety at sea. It has not been interrupted since 2022. Mont Serein has had two long interruptions this week, from 08:49 Europe/Paris on 6 October (last segment 2026-10-06T06:49:04Z, #EXT-X-ENDLIST) and from 09:16 on 8 October (last segment 2026-10-08T07:16:39Z), with restarts in between that did not hold.",
    cannesBackup: "Cannes. That camera is the municipal live on Boulevard du Midi, aimed at Les plages du Midi. A side thread reads the Mont Serein playlist every 60 s, off the frame loop. End of list, or a last segment older than 120 s, replaces the picture with Cannes. Cannes is opened 60 s behind its live edge, then held at one second of film per second of clock. The line reads Backup webcam, Cannes. Waiting for Mont Serein. When the playlist is live again, the next frame closes Cannes and opens Mont Serein. The YouTube output is not restarted for that switch. If the Cannes input stops while the Mont Serein playlist is live, the next frame returns to the pass. If both playlists are closed, the last picture is held.",
    cannesDuplex: "Both. While Mont Serein is the picture, Cannes appears in turn, for 90 s. The first time is 75 s after the stream opens. The next starts 900 s after this one ends, and the two shapes alternate. One is the same page as Mont Serein, with the Cannes picture and the right card turned into Cannes: the counter stays at the bottom right, and the disc is the Hôtel Le Splendid. The other is one row, left to right: the Los Angeles card, the Mont Serein picture, the Beaumont card, the Cannes picture, and the right cartouche for Cannes. The cards keep the cartouche width, so the two pictures are narrower. Each picture keeps its whole frame, letterboxed in its column. The day ratios stay on Los Angeles and Beaumont. The Cannes decoder runs only while that picture is on screen, at 640×360, 180 s behind, and it stops when the picture leaves. It does not run during a flyover, a replay, or a frozen playlist. In the row, #FREETECHNORADIO sits under each picture, and the wire between the side cards is left out. If the Cannes picture has not arrived, Mont Serein keeps the whole window.",
    cannesMotion: "Mont Serein has a distance grid built from OpenStreetMap, from node/6410397171. A named box uses the metres that grid measures. Cannes is node/14255983894, at 43.5467593, 6.9754344, bearing 190°, on a pole on Boulevard du Midi. That node has no height, and this frame has no fitted distance grid: nothing has been matched between the picture and the map. The frame is cut into zones: a short piece of road at the bottom right, the sidewalk, the beach, the sea, and the sky. Motion on the sea or the beach is not sent to YOLO. A change over 35% of the frame is dropped, which is how a field of waves can hide a real passage. A rectangle is drawn on the camera it was measured on. It is not copied onto the other column.",
    reliefNoteCannes: "In Cannes, the camera is on Boulevard du Midi. The model uses an approximate pole height and field of view.",
    cannesEffects: "Bear, carpet, submarine, piste, elephant and buildings were drawn for the roundabout, the crest and the sheepfold. On Cannes they are applied as they are, at the same places in the frame, including while the Mont Serein playlist is closed. The places stay those of the pass. Dancers are drawn there too. Bubbles and fish are drawn on every column that is on screen. Tint, the drawn sun, the lamp, and pixel, grey and wave follow the same rule on a live Cannes picture. When Mont Serein returns, the same drawing goes back on its picture.",
    stillBati: "A building outline appears over the webcam footage at its mapped location on OpenStreetMap.",
    stillReplay: "After five minutes without a newly identified detection, a recorded passage may replay for ten seconds in pixelated greyscale.",
    stillRelief: "On the stream, a stored still of this model replaces the camera window when the road is empty. On this page, the same data is live: drag to orbit, Webcam angle to return.",
    prevPage: "Previous",
    nextPage: "Next",
    pages: "Pages",
    pageOf: (first, last, all) => `${first}–${last} of ${all}`,
    figures: "Dataviz",
    byHour: "By hour of the day",
    byDay: "By day of the week",
    figuresSpan: (days, all) => `${all} named passes over ${days} ${days > 1 ? "days" : "day"}, Paris time.`,
    figuresEmpty: "Nothing recorded yet.",
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    kinds: {
      vehicle: "Vehicles", person: "Pedestrians", bus: "Buses",
      fire: "Fires", plane: "Planes", other: "Other",
    },
    live: "Web radio",
    camera: "Camera",
    cameraText: "Fixed, facing 140°.",
    pipeline: "The radio and the webcam",
    image: "Frame",
    imageText: "1 frame/s. ffmpeg reads the HLS stream.",
    motion: "Motion",
    motionText: "OpenCV MOG2, frame scaled to 640 px. If more than 35% changes, it is light, and it is ignored. The red beacon on the summit is excluded.",
    track: "Track",
    trackText: "A compact blob, tracked for at least 3 frames.",
    class: "Class",
    classText: "YOLO11s, ONNX, on the crop only. Person, car, bus, truck.",
    plane: "Plane",
    planeText: "OpenSky. A callsign is kept only when that aircraft is in the camera’s view, close enough to be seen. Otherwise the history says it is not in the picture.",
    bus: "Bus",
    busText: "Trans'CoVe or ZOU. A single trip within ±15 min gives the route. Otherwise “Bus”, from a confidence of 0.6.",
    fire: "Fire",
    fireText: "On the slope, 5 s, area ×1.5, at least 8% warm pixels or a rising plume. Not at dusk. In rain, fog, or snow, it takes 20%.",
    rest: "Unknown",
    restText: "We don't know what it is. Every movement is shown, with its photo.",
    history: "History",
    all: "All",
    planes: "Planes",
    vehicles: "Vehicles",
    pedestrians: "Pedestrians",
    buses: "Buses",
    fires: "Fires",
    motions: "Motion",
    habits: "Habits",
    empty: "Nothing yet.",
    compare: "Weather",
    colTime: "Time",
    colPhoto: "Photo",
    colEvent: "Event",
    colPlace: "Place",
    colReading: "Reading",
    places: {
      road: "Road", roundabout: "Roundabout", parking: "Car park", path: "Path",
      meadow: "Meadow", forest: "Forest", building: "Building", slope: "Slope",
      sky: "Sky", island: "Roundabout island", scree: "Scree", playground: "Playground", pool: "Swimming pool", other: "Off the road",
    },
    reliefWake: "Click to turn the view",
    follow: "its track",
    nearestStation: "Nearest weather station:",
    from: "from",
    to: "towards",
    heading: "heading",
    climbing: "climbing",
    descending: "descending",
    notInFrame: "Not in the picture",
    colCam: "Webcam",
    colApi: "Station",
    compareEmpty: "No reading yet.",
    repoPrivate: "Source code on GitHub",
    reliefOsm: "Data © OpenStreetMap contributors, ODbL",
    reliefLead: "Explore Mont Serein or the Cannes seafront in 3D. Drag to rotate the view. Choose “Webcam view” to return to the starting point.",
    relief: "3D view",
    reliefBack: "Webcam view",
    reliefWide: "Full screen",
    skip: "Skip to content",
    backLive: "Back to the live radio",
    sections: "Sections",
    theme: "Dark mode",
    themeBack: "Light mode",
    chart: [
      ["Stream", "HLS, 1 frame a second"],
      ["Motion", "MOG2 at 640 px"],
      ["Track", "3 frames, compact"],
      ["Class", "YOLO11s on the crop"],
      ["Ground", "Surface and distance"],
      ["Name", "The rules decide"],
      ["Published", "Only what is named"],
    ],
    chartJoin: ["OpenSky", "Trans'CoVe / ZOU", "OpenStreetMap"],
    chartAsk: "Asked only when naming",
    periods: { day: "Day", twilight: "Dusk", night: "Night" },
    moon: "Moon",
    wind: "Wind",
    humidity: "Humidity",
    around: "Around",
    people: "people",
    clip: "Clip",
    scoreLine: (all, read, right) =>
      `${all} published · ${read} reviewed · ${right} right as published`,
    doubt: "To judge",
    navDoubt: "To judge",
    doubtEmpty: "Nothing waiting.",
    doubtWhy: "The watcher saw these move but did not read them itself. "
      + "Its guess is written under each picture; tell it what was really there.",
    doubtCount: (all) => `${all} waiting`,
    doubtList: "Waiting for a name",
    control: "Spot check",
    controlWhy: "Drawn at random from what the site publishes. Reading these is the "
      + "only way to know how often it is right: choosing what to check would measure "
      + "what we like looking at instead.",
    claimLine: (floor, togo) => togo
      ? `At least ${floor} % right, on what has been checked. ${togo} more clean checks to claim 95 %.`
      : `At least ${floor} % right, on what has been checked.`,
    cameraFixed: "Fixed, facing",
    cameraField: "field",
    right: "Right",
    wrong: "Wrong",
    nothing: "Nothing there",
    carWord: "Car",
    vanWord: "Lorry",
    busWord: "Bus",
    walkerWord: "Walker",
    cycleWord: "Bike",
    tractorWord: "Tractor",
    confirmed: "confirmed",
    rejected: "rejected",
    fireNote: "A warm patch grew. This is not an alert.",
    weatherCodes: {
      0: "Clear", 1: "Clear", 2: "Cloudy", 3: "Overcast",
      45: "Fog", 48: "Fog", 51: "Drizzle", 53: "Drizzle", 55: "Drizzle",
      61: "Light rain", 63: "Rain", 65: "Heavy rain", 71: "Light snow",
      73: "Snow", 75: "Heavy snow", 77: "Graupel", 80: "Showers", 81: "Showers",
      82: "Heavy showers", 85: "Snow showers", 86: "Snow showers",
      95: "Thunderstorm", 96: "Thunderstorm", 99: "Violent thunderstorm",
    },
  },
  fr: {
    paris: "Heure de Paris",
    weather: "Météo",
    passes: "Passages",
    namedLine: (named, habits) => `${named} nommés · ${habits} habitudes`,
    navLive: "Direct",
    onYouTube: "Voir sur YouTube",
    navHistory: "Historique",
    navFigures: "Dataviz",
    navRelief: "3D",
    navCamera: "Caméra",
    navWeather: "Météo",
    navPipeline: "Pipeline",
    navStage: "Plateau",
    navWatch: "Veille",
    navWiki: "Wiki",
    navNumbers: "Sur le flux",
    navMusic: "Dogmazic",
    watch: "La veille",
    watchLine: "OpenCV trouve ce qui a bougé. YOLO11s nomme la découpe. Une image par seconde, sur un Raspberry Pi 5 à Los Angeles. Cette lecture est le travail. L’image autour est le spectacle.",
    articleLink: "Lire l’article sur la détection au Mont Serein (Programmez !, p. 56)",
    vlcLink: "Flux audio pour VLC (HLS)",
    pipelineLead: "Depuis Los Angeles, un Raspberry Pi 5 mixe de la musique libre de Dogmazic. Sur YouTube, on entend la radio et on voit la webcam du Mont Serein. Chaque seconde, OpenCV repère les mouvements dans une image et YOLO11s tente de les identifier. Si la caméra du Mont Serein est indisponible, le direct passe à Cannes.",
    numbers: "Que voit-on à l’écran ?",
    numbersLead: "Des dessins et des indications se superposent aux images de la webcam. Certains signalent un mouvement détecté. D’autres suivent la musique ou reviennent à intervalles réguliers.",
    effectColName: "Nom",
    effectColWhat: "Ce qui se passe",
    effectDay: "Compteurs du jour",
    effectWire: "Fil",
    effectBubbles: "Bulles",
    effectFish: "Poissons",
    effectPixel: "Pixel",
    effectGrey: "Gris",
    effectWave: "Onde",
    effectFly: "Survol",
    effectCatch: "Détection",
    effectConsole: "Morceau en cours",
    effectBear: "Ours",
    effectCarpet: "Tapis",
    effectSub: "Sous-marin",
    effectPiste: "Piste",
    effectElephant: "Éléphant",
    effectBuilding: "Bâtiment",
    effectSun: "Soleil",
    effectLamp: "Lampadaire",
    effectReplay: "Rediffusion",
    effectMeet: "Rencontre",
    effectVersion: "Version",
    effectDeploy: "À l'antenne",
    musicTitle: "Dogmazic",
    musicLead: "La sélection diffusée à l’antenne est disponible sur Dogmazic. Pendant l’écoute, le bandeau indique l’artiste et la licence de chaque morceau.",
    rebuild: "Reconstruit",
    rebuildLead: "ffmpeg lit la webcam à 1 image/s. MOG2 tourne à 640 px. Une tache compacte tenue 3 images est découpée. YOLO11s, ONNX, nomme la découpe. Le rectangle est redessiné sur l’image d’origine. Les encarts restent dans les bandes. Le cadre est encodé vers YouTube.",
    watchPi: "4 cœurs, Los Angeles. Il lit l’image, tient l’archive, mixe la musique, dessine les encarts, et pousse le cadre. Température et charge restent sur son encart.",
    watchMotion: "MOG2. Image à 640 px. Un changement sur plus de 35 % du cadre est traité comme de la lumière et écarté. La balise rouge du sommet est masquée.",
    watchClass: "YOLO11s, ONNX, seulement sur la découpe. Voiture, piéton, vélo, camion, bus.",
    watchEffectsTitle: "Effets",
    watchEffects: "Dessinés sur le cadre. Le tableau plus bas donne la période, la durée et la porte de chacun.",
    watchMusicTitle: "Musique",
    watchMusic: "Le Pi choisit le morceau et le baisse sous une voix. Sous l’image : la pochette précédente, le morceau en cours, les deux suivants, l’artiste, le titre, la licence, l’égaliseur.",
    watchOut: "L'image est encodée et envoyée à YouTube. La radio n'en dépend pas.",
    watchRadioTitle: "Radio",
    watchRadioLead: "Écouter la radio sur",
    footerRadio: "Radio",
    radioFallbackLead: "L'antenne est ouverte.",
    listen: "Playlist Dogmazic",
    radio: "Flux audio",
    radioOn: "À l’écoute",
    chipFps: "1 image / s",
    story: "La veille",
    heroLead: "#FREETECHNORADIO est une radio d'abord. Un Raspberry Pi 5 à Los Angeles garde le mix à l'antenne. L'image est la webcam du Mont Serein, une image par seconde, nommée avec OpenCV et YOLO, et envoyée à YouTube. Trois modes : le Mont Serein, Cannes, et les deux ensemble. Chacun est le relais de l'autre. La veille est le travail. Le flux est le spectacle.",
    heroMachine: "Quatre cœurs sur un bureau, à neuf mille kilomètres du col. Le Pi tient l’archive, mixe la musique, dessine les encarts et pousse le cadre entier vers YouTube en continu.",
    heroSee: "Les véhicules et les piétons sont plus avancés. La faune, les oiseaux, les avions croisés avec OpenSky et les animaux de compagnie sont encore en cours d’apprentissage. Le modèle cherche à tout voir et à tout nommer juste.",
    heroMusic: "Quatorze heures et treize minutes de musique libre tournent toute la journée, entièrement chez Dogmazic. Quatre heures en sont l’album Mont Serein 002, écrit pour ce projet. Cent cinquante-huit morceaux tiennent dans une playlist publique, à un clic.",
    stage: "Sur le flux",
    stageLead: "Pixel, gris et onde partagent un tirage. Un survol filmé du relief prend la fenêtre quand la route est vide. Les autres lignes sont les numéros.",
    stillConsole: "Sous la vidéo, le bandeau indique le titre, l’artiste et la licence du morceau. Les pochettes montrent aussi le morceau précédent et les deux suivants.",
    stillDay: "À gauche, les détections du jour à l’heure de Los Angeles. À droite, les mêmes détections à l’heure de Paris. Chaque compteur repart à zéro à minuit dans son fuseau horaire.",
    stillFil: "Un fil dessiné relie les deux compteurs. Il se tend et se détend à mesure qu’ils bougent.",
    stillBulles: "Des bulles remontent dans les bandes noires qui encadrent la vidéo.",
    stillPoissons: "Trois poissons dessinés traversent ces bandes à des moments différents.",
    stillPixel: "Pendant vingt secondes, l’image se transforme progressivement en mosaïque, puis retrouve sa netteté.",
    stillGris: "Les couleurs s’effacent pendant quelques secondes, puis reviennent.",
    stillOndule: "Des bandes horizontales se décalent pour donner à l’image un mouvement de vague.",
    stillFly: "Après cinq minutes sans détection identifiée, une vue du relief peut apparaître. La webcam reste visible dans un coin.",
    stillEclat: "Quand le logiciel reconnaît un véhicule ou un passant avec assez de certitude, un cadre le signale. La mention « GOOD CATCH! » apparaît brièvement.",
    stillRencontre: "Deux pantins dans les coins bas quand la musique pousse, dessinés à demi d’opacité. Ils se rejoignent toutes les 419 s, avec un décalage de 90 s. Glisse 4 s à l’aller comme au retour, tenue 6 s au milieu. Entre deux rencontres ils sortent dans les bandes noires : période 180 s, glisse 3 s, tenue 5 s. Pendant un survol, ils restent hors du relief.",
    stillVersion: "Le numéro à côté du titre en cours indique la version du logiciel qui produit le direct.",
    stillDeploy: "Au démarrage du direct, le nom de la radio et la version du logiciel apparaissent pendant six secondes.",
    stillTapis: "Quand la musique est assez rythmée, un personnage traverse la crête en tapis volant.",
    stillMarin: "Un sous-marin dessiné longe la crête au-dessus de la route.",
    stillPiste: "Un skieur descend la piste André Philip en suivant son tracé sur OpenStreetMap.",
    stillElephant: "Entre 1 h et 6 h, un éléphant peut apparaître si la musique est rythmée et que la route est calme.",
    stillOurs: "Toutes les deux heures environ, un ours animé quitte la statue et danse sur le rond-point.",
    stillSoleil: "Quand la crête ou les nuages cachent le soleil en journée, un soleil dessiné indique sa position dans le ciel.",
    stillSoleilQuirk: "Les petits cadres rouges sur cette image illustrent une fausse détection. OpenCV a suivi les rayons du soleil dessiné.",
    stillLamp: "La nuit, un halo animé souligne la lumière du lampadaire.",
    cannesTitle: "Trois modes",
    cannesLead: "Trois modes, et chaque caméra est le relais de l’autre. Le Mont Serein : la playlist est ouverte, le cadre est le col, Cannes attend. Cannes : la playlist du Mont Serein est fermée, le cadre est la plage. Les deux : tant que le col est là, Cannes entre dans le cadre pour un court passage. Cannes est une caméra municipale au service de la sécurité en mer. Elle n’a pas eu d’interruption depuis 2022. Le Mont Serein a eu deux interruptions longues cette semaine, le 6 octobre à partir de 08:49, heure de Paris (dernier segment 2026-10-06T06:49:04Z, #EXT-X-ENDLIST), et le 8 octobre à partir de 09:16 (dernier segment 2026-10-08T07:16:39Z), avec entre les deux des reprises qui n’ont pas tenu.",
    cannesBackup: "Cannes. Cette caméra est le direct municipal du boulevard du Midi, tourné vers les plages du Midi. Un fil à côté lit la playlist du Mont Serein toutes les 60 s, hors de la boucle des images. Fin de liste, ou dernier segment plus vieux que 120 s, et l’image devient Cannes. Cannes s’ouvre à 60 s du bord de son direct, puis une seconde de film par seconde de montre. La ligne dit Backup webcam, Cannes. Waiting for Mont Serein. Quand la playlist est de nouveau en direct, l’image suivante ferme Cannes et rouvre le Mont Serein. La sortie YouTube n’est pas relancée pour ce basculement. Si l’entrée de Cannes s’arrête pendant que la playlist du Mont Serein est vivante, l’image suivante revient au col. Si les deux playlists sont fermées, la dernière image est tenue.",
    cannesDuplex: "Les deux. Tant que le Mont Serein est l’image, Cannes apparaît à tour de rôle, pendant 90 s. La première fois est 75 s après l’ouverture du flux. La suivante commence 900 s après la fin de celle-ci, et les deux formes alternent. L’une est la même page que le Mont Serein, avec l’image de Cannes et la boîte de droite devenue Cannes : le compteur reste en bas à droite, le médaillon est l’hôtel Le Splendid. L’autre est une rangée, de gauche à droite : la boîte de Los Angeles, l’image du Mont Serein, la boîte de Beaumont, l’image de Cannes, et le cartouche de droite pour Cannes. Les boîtes gardent la largeur du cartouche, les deux images sont plus étroites. Chaque image garde tout son cadre, posée dans sa colonne. Les rapports du jour restent sur Los Angeles et Beaumont. Le décodeur de Cannes ne tourne que pendant que cette image est à l’écran, en 640×360, à 180 s de retard, et il s’arrête quand l’image part. Ça ne joue pas pendant un survol, une rediffusion, ou une playlist figée. Dans la rangée, #FREETECHNORADIO est sous chaque image, et le fil entre les encarts est omis. Si l’image de Cannes n’est pas arrivée, le Mont Serein garde toute la fenêtre.",
    cannesMotion: "Le Mont Serein a une grille de distances tirée d’OpenStreetMap, depuis le nœud 6410397171. Une boîte nommée s’appuie sur les mètres que cette grille mesure. Cannes est le nœud 14255983894, en 43,5467593, 6,9754344, cap 190°, sur un poteau du boulevard du Midi. Ce nœud n’a pas de hauteur, et ce cadre n’a pas de grille calée : rien n’a été apparié entre l’image et la carte. Le cadre est découpé en zones : un bout de route en bas à droite, le trottoir, la plage, la mer, le ciel. Un mouvement sur la mer ou la plage n’est pas envoyé à YOLO. Un changement sur plus de 35 % du cadre est écarté, et c’est ainsi qu’un champ de vagues peut cacher un vrai passage. Un rectangle se dessine sur la caméra où il a été mesuré. Il n’est pas recopié sur l’autre colonne.",
    reliefNoteCannes: "À Cannes, la caméra se trouve boulevard du Midi. La hauteur du mât et le champ de vision sont approximatifs dans cette maquette.",
    cannesEffects: "L’ours, le tapis, le sous-marin, la piste, l’éléphant et les bâtiments sont pensés pour le rond-point, la crête et la bergerie. Sur Cannes ils sont appliqués tels quels, aux mêmes places dans le cadre, y compris pendant que la playlist du Mont Serein est fermée. Les places restent celles du col. Les danseurs aussi. Les bulles et les poissons se dessinent sur chaque colonne à l’écran. La teinte, le soleil dessiné, le lampadaire, le pixel, le gris et l’onde suivent la même règle sur une image de Cannes vivante. Au retour du Mont Serein, le même dessin reprend sa place sur son image.",
    stillBati: "Les contours d’un bâtiment se dessinent sur la webcam à partir de son emplacement sur OpenStreetMap.",
    stillReplay: "Après cinq minutes sans nouvelle détection identifiée, un passage enregistré peut être rediffusé pendant dix secondes, en gris et en mosaïque.",
    stillRelief: "À l’antenne, une image stockée de cette maquette remplace la fenêtre quand la route est vide. Sur cette page, les mêmes données sont vivantes : glisser pour tourner, Angle webcam pour revenir.",
    prevPage: "Précédent",
    nextPage: "Suivant",
    pages: "Pages",
    pageOf: (first, last, all) => `${first}–${last} sur ${all}`,
    figures: "Dataviz",
    byHour: "Par heure de la journée",
    byDay: "Par jour de la semaine",
    figuresSpan: (days, all) => `${all} passages nommés sur ${days} jour${days > 1 ? "s" : ""}, heure de Paris.`,
    figuresEmpty: "Rien d'enregistré pour l'instant.",
    weekdays: ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"],
    kinds: {
      vehicle: "Véhicules", person: "Piétons", bus: "Bus",
      fire: "Feux", plane: "Avions", other: "Autres",
    },
    live: "Web radio",
    camera: "Caméra",
    cameraText: "Fixe, vers 140°.",
    pipeline: "La radio et la webcam",
    image: "Image",
    imageText: "1 image/s. ffmpeg lit le flux HLS.",
    motion: "Mouvement",
    motionText: "OpenCV MOG2, image ramenée à 640 px. Si plus de 35 % change, c’est la lumière, on ignore. La balise rouge du sommet est exclue.",
    track: "Suivi",
    trackText: "Une tache compacte, suivie au moins de 3 images.",
    class: "Classe",
    classText: "YOLO11s, en ONNX, seulement sur le rectangle. Personne, voiture, bus, camion.",
    plane: "Avion",
    planeText: "OpenSky. L’indicatif n’est gardé que si l’avion est dans le champ, assez près pour être vu. Sinon l’historique dit qu’il n’est pas dans l’image.",
    bus: "Bus",
    busText: "Trans'CoVe ou ZOU. Une seule course à ±15 min donne la ligne. Sinon « Bus », à partir d’une confiance de 0,6.",
    fire: "Feu",
    fireText: "Sur la pente, 5 s, surface ×1,5, au moins 8 % de pixels chauds ou un panache qui monte. Au crépuscule, non. Sous la pluie, le brouillard ou la neige, il faut 20 %.",
    rest: "Inconnu",
    restText: "On ne sait pas ce que c’est. Chaque mouvement est affiché, avec sa photo.",
    history: "Historique",
    all: "Tout",
    planes: "Avions",
    vehicles: "Véhicules",
    pedestrians: "Piétons",
    buses: "Bus",
    fires: "Incendies",
    motions: "Mouvements",
    habits: "Habitudes",
    empty: "Rien pour l’instant.",
    compare: "Météo",
    colTime: "Heure",
    colPhoto: "Photo",
    colEvent: "Événement",
    colPlace: "Lieu",
    colReading: "Lecture",
    places: {
      road: "Chaussée", roundabout: "Rond-point", parking: "Parking", path: "Sentier",
      meadow: "Prairie", forest: "Forêt", building: "Bâti", slope: "Pente",
      sky: "Ciel", island: "Îlot central", scree: "Éboulis", playground: "Aire de jeux", pool: "Piscine", other: "Hors chaussée",
    },
    reliefWake: "Cliquer pour tourner la vue",
    follow: "sa trace",
    nearestStation: "Station météo la plus proche :",
    from: "de",
    to: "vers",
    heading: "cap",
    climbing: "en montée",
    descending: "en descente",
    notInFrame: "Pas dans l'image",
    colCam: "Webcam",
    colApi: "Station",
    compareEmpty: "Pas encore de relevé.",
    repoPrivate: "Code source sur GitHub",
    reliefOsm: "Données © contributeurs OpenStreetMap, ODbL",
    reliefLead: "Explorez le Mont Serein ou le front de mer de Cannes en 3D. Faites glisser la vue pour tourner autour du site. Le bouton « Vue de la webcam » vous ramène au point de départ.",
    relief: "Vue 3D",
    reliefBack: "Vue de la webcam",
    reliefWide: "Plein écran",
    skip: "Aller au contenu",
    backLive: "Retour à la radio en direct",
    sections: "Sections",
    theme: "Mode sombre",
    themeBack: "Mode clair",
    chart: [
      ["Flux", "HLS, une image par seconde"],
      ["Mouvement", "MOG2 à 640 px"],
      ["Piste", "3 images, compacte"],
      ["Classe", "YOLO11s sur la découpe"],
      ["Sol", "Surface et distance"],
      ["Nom", "Les règles tranchent"],
      ["Publié", "Rien que le nommé"],
    ],
    chartJoin: ["OpenSky", "Trans'CoVe / ZOU", "OpenStreetMap"],
    chartAsk: "Interrogé seulement pour nommer",
    periods: { day: "Jour", twilight: "Crépuscule", night: "Nuit" },
    moon: "Lune",
    wind: "Vent",
    humidity: "Humidité",
    around: "Autour",
    people: "personnes",
    clip: "Extrait",
    scoreLine: (all, read, right) =>
      `${all} publications · ${read} relues · ${right} juste${right > 1 ? "s" : ""} du premier coup`,
    doubt: "À trancher",
    navDoubt: "À trancher",
    doubtEmpty: "Rien en attente.",
    doubtWhy: "La veille a vu bouger ces choses sans les lire elle-même. "
      + "Sa supposition est écrite sous chaque photo ; dites-lui ce qu'il y avait vraiment.",
    doubtCount: (all) => `${all} en attente`,
    doubtList: "En attente d'un nom",
    control: "Contrôle",
    controlWhy: "Tirées au hasard dans ce que le site publie. Les lire est le seul "
      + "moyen de savoir à quelle fréquence il a raison : choisir quoi vérifier "
      + "mesurerait ce qu'on aime regarder.",
    claimLine: (floor, togo) => togo
      ? `Au moins ${floor} % de juste, sur ce qui a été contrôlé. Encore ${togo} contrôles sans faute pour affirmer 95 %.`
      : `Au moins ${floor} % de juste, sur ce qui a été contrôlé.`,
    cameraFixed: "Fixe, cap",
    cameraField: "champ",
    right: "Juste",
    wrong: "Faux",
    nothing: "Rien",
    carWord: "Voiture",
    vanWord: "Camion",
    busWord: "Bus",
    walkerWord: "Piéton",
    cycleWord: "Vélo",
    tractorWord: "Tracteur",
    confirmed: "validé",
    rejected: "rejeté",
    fireNote: "Tache chaude qui a grossi. Ce n’est pas une alerte.",
    weatherCodes: {
      0: "Ciel dégagé", 1: "Dégagé", 2: "Nuageux", 3: "Couvert",
      45: "Brouillard", 48: "Brouillard", 51: "Bruine", 53: "Bruine", 55: "Bruine",
      61: "Pluie légère", 63: "Pluie", 65: "Forte pluie", 71: "Neige légère",
      73: "Neige", 75: "Forte neige", 77: "Grésil", 80: "Averses", 81: "Averses",
      82: "Fortes averses", 85: "Averses de neige", 86: "Averses de neige",
      95: "Orage", 96: "Orage", 99: "Orage violent",
    },
  },
};

const LABELS = {
  "Voiture": "Car",
  "Voiture et piéton": "Car and pedestrian",
  "Camion": "Truck",
  "Véhicule": "Vehicle",
  "Camping-car": "Camper van",
  "Incendie": "Fire",
  "Habitude du cadrage": "Habit of the frame",
  "Mouvement": "Motion",
  "Mouvement sur la route": "Motion on the road",
  "Mouvement dans le ciel": "Motion in the sky",
  "Masse dans le ciel": "Mass in the sky",
  "Point dans le ciel": "Point in the sky",
  "Presque immobile": "Almost still",
  "Vu trop brièvement": "Seen too briefly",
  "Véhicule incertain": "Uncertain vehicle",
  "Piéton": "Pedestrian",
  "Piétons": "Pedestrians",
  "Vélo": "Bicycle",
  "Tracteur": "Tractor",
  "Moto": "Motorbike",
  "Deux-roues": "Two-wheeler",
  "Piétons et une voiture": "Pedestrians and a car",
  "Voiture et piétons": "A car and pedestrians",
  "Deux véhicules et un piéton": "Two vehicles and a pedestrian",
  "Soleil bas dans les arbres": "Low sun in the trees",
  "Mouvement devant le relief": "Motion against the hillside",
  "Chien": "Dog",
  "Cheval": "Horse",
  "Piétons doublés par une voiture": "Pedestrians overtaken by a car",
  "Avion non identifié": "Unidentified aircraft",
  "Voiture blanche": "White car",
  "Estafette": "Van",
  "Camionnette blanche": "White van",
  "Voiture avec carriole": "Car with a trailer",
  "Repère éclairé": "Lit landmark",
  "Mouvement hors chaussée": "Motion off the road",
  "Tache trop large": "Patch too wide",
  "Départ de feu": "Fire starting",
  "Masse sur la pente": "Mass on the slope",
  "Camionnette": "Van",
  "Voiture garée": "Parked car",
  "Lueur du soir": "Evening glow",
  "Simulation : incendie": "Simulation: fire",
  "Simulation : départ de feu": "Simulation: fire starting",
  "Motif sur la chaussée": "Pattern on the roadway",
  "Décor de l’îlot": "Roundabout island furniture",
  "Lueur dans la météo": "Glow in the weather",
  // Les motifs de refus, lus sous les photos de la page à trancher.
  "Rien de reconnu": "Nothing recognised",
  "Rien de reconnu sur la découpe": "Nothing recognised in the crop",
  "Rien de reconnu à cet endroit": "Nothing recognised at that spot",
  "Plusieurs lectures à cet endroit": "Several readings at that spot",
  "Lecture ambiguë": "Ambiguous reading",
  "Véhicule non nommé": "Unnamed vehicle",
  "Immobile dans le ciel": "Still in the sky",
  "Immobile sur la pente": "Still on the slope",
  "Toujours au même endroit": "Always at the same spot",
  "Trop petit": "Too small",
  "Devant le relief": "Against the hillside",
  "Au bord de l'image": "At the edge of the frame",
  "Décor connu": "Known furniture",
  "Décor de l'îlot": "Roundabout island furniture",
  "Balise du sommet": "Summit beacon",
  "Brouillard": "Fog",
  "Brume": "Haze",
  "Nuage": "Cloud",
  "Panache de nuit": "Night plume",
  "Phares": "Headlights",
  "Forme inattendue": "Unexpected shape",
  "Hors chaussée": "Off the road",
  "Dans le champ": "In the frame",
  "Horaire": "Timetable",
  "Tache chaude qui grossit": "Warm patch growing",
};

let lang = localStorage.getItem("ventoux-lang") === "fr" ? "fr" : "en";
let weatherNow = null;
let bulletin = null;

const SKY = {
  "ciel dégagé": "Clear",
  "peu nuageux": "Partly cloudy",
  "couvert": "Overcast",
  "brouillard": "Fog",
  "pluie": "Rain",
  "neige": "Snow",
  "orage": "Thunderstorm",
  "nuit": "Night",
};
let counts = null;

function t(key) {
  return COPY[lang][key];
}

function locale() {
  return lang === "fr" ? "fr-FR" : "en-GB";
}

// The 3D view is a separate module and must not keep a second copy of the
// wording: one dictionary, or the same place ends up named two ways.
const THEME_KEY = "ventoux-theme";
const THEME_ALT_KEY = "theme";
const THEME_MSG = "ventoux-theme";
let theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
let hashTileCache = { color: "", tile: null };

const HASH = "#FREETECHNORADIO";
const HASH_GLYPHS = {
  "#": ["01010", "11111", "01010", "11111", "01010", "00000", "00000"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
};

function hashTile(color) {
  const cell = 3;
  const gap = 1;
  const stride = 6;
  const step = cell + gap;
  const tile = document.createElement("canvas");
  tile.width = HASH.length * stride * step - gap + step * 2;
  tile.height = 7 * step - gap;
  const ctx = tile.getContext("2d");
  ctx.fillStyle = color;
  for (let i = 0; i < HASH.length; i += 1) {
    const rows = HASH_GLYPHS[HASH[i]] || [];
    for (let y = 0; y < rows.length; y += 1) {
      for (let x = 0; x < rows[y].length; x += 1) {
        if (rows[y][x] === "1") {
          ctx.fillRect((i * stride + x) * step, y * step, cell, cell);
        }
      }
    }
  }
  return tile;
}

function paintHash() {
  const color = getComputedStyle(document.documentElement).getPropertyValue("--pine").trim() || "#1e3a30";
  if (!hashTileCache.tile || hashTileCache.color !== color) {
    hashTileCache = { color, tile: hashTile(color) };
  }
  const tile = hashTileCache.tile;
  document.querySelectorAll("canvas.hash-title").forEach((canvas) => {
    const stage = canvas.classList.contains("hash-title-stage");
    const scale = stage
      ? Math.max(4, Math.min(8, Math.floor((canvas.parentElement?.clientWidth || 720) / tile.width)))
      : Math.max(2, Math.min(3, Math.floor((canvas.parentElement?.clientWidth || 720) / tile.width)));
    canvas.width = tile.width * scale;
    canvas.height = tile.height * scale;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(tile, 0, 0, canvas.width, canvas.height);
  });
  document.querySelectorAll("canvas.hash-strip").forEach((canvas) => {
    const side = canvas.classList.contains("hash-side");
    const wide = Math.max(1, canvas.clientWidth);
    const high = Math.max(1, canvas.clientHeight);
    canvas.width = wide;
    canvas.height = high;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, wide, high);
    ctx.imageSmoothingEnabled = false;
    if (side) {
      ctx.translate(wide / 2, high / 2);
      ctx.rotate(-Math.PI / 2);
      const run = high;
      const mid = -tile.height / 2;
      for (let x = -run / 2; x < run / 2; x += tile.width) {
        ctx.drawImage(tile, x, mid);
      }
    } else {
      const mid = Math.round((high - tile.height) / 2);
      for (let x = 0; x < wide; x += tile.width) {
        ctx.drawImage(tile, x, mid);
      }
    }
  });
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.toggle("in-frame", window.parent !== window);
  const knob = document.getElementById("theme");
  if (knob) {
    const next = theme === "dark" ? t("themeBack") : t("theme");
    knob.textContent = theme === "dark" ? "☀" : "◐";
    knob.title = next;
    knob.setAttribute("aria-label", next);
    knob.setAttribute("aria-pressed", String(theme === "dark"));
  }
  paintHash();
}

function commitTheme(next, { broadcast = true } = {}) {
  theme = next === "dark" ? "dark" : "light";
  try {
    localStorage.setItem(THEME_KEY, theme);
    localStorage.setItem(THEME_ALT_KEY, theme);
  } catch (_) { /* private mode */ }
  applyTheme();
  if (!broadcast) return;
  try {
    window.parent?.postMessage({ type: THEME_MSG, theme }, "*");
  } catch (_) { /* cross-origin */ }
}

document.getElementById("theme")?.addEventListener("click", () => {
  commitTheme(theme === "dark" ? "light" : "dark");
});
window.addEventListener("message", (event) => {
  const payload = event.data;
  if (!payload || payload.type !== THEME_MSG) return;
  if (payload.theme !== "dark" && payload.theme !== "light") return;
  if (payload.theme === theme) return;
  commitTheme(payload.theme, { broadcast: false });
});
window.addEventListener("storage", (event) => {
  if (event.key !== THEME_KEY && event.key !== THEME_ALT_KEY) return;
  if (event.newValue !== "dark" && event.newValue !== "light") return;
  if (event.newValue === theme) return;
  commitTheme(event.newValue, { broadcast: false });
});
document.addEventListener("ventoux-lang", applyTheme);
applyTheme();
if (window.ResizeObserver) {
  document.querySelectorAll(".hash-frame").forEach((frame) => {
    new ResizeObserver(() => paintHash()).observe(frame);
  });
}
window.addEventListener("resize", paintHash);

window.ventoux = {
  locale,
  place: (key) => t("places")[key] || key,
  period: (key) => t("periods")[key] || key,
};

function drawChart() {
  const chart = document.getElementById("chart");
  if (!chart) return;
  const steps = t("chart").map(([name, note], turn) => {
    const last = turn === t("chart").length - 1 ? " out" : "";
    return `<div class="step${last}"><b>${name}</b><span>${note}</span></div>`;
  });
  // On their own line, and never in the chain. These are asked at the naming
  // step and nowhere else: a callsign or a timetable never decides that
  // something moved, only what to call it once it has.
  const joins = t("chartJoin").map((name) => `<span class="join">${name}</span>`);
  chart.innerHTML = `<div class="flow">${steps.join("")}</div>`
    + `<p class="asks"><span class="lab">${t("chartAsk")}</span>${joins.join("")}</p>`;
}

function applyLang() {
  queueMicrotask(() => document.dispatchEvent(new CustomEvent("ventoux-lang")));
  document.documentElement.lang = lang;
  drawChart();
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = t(node.dataset.i18n);
    if (typeof value === "string") node.textContent = value;
  });
  document.querySelectorAll("[data-i18n-title]").forEach((node) => {
    node.title = t(node.dataset.i18nTitle);
    node.setAttribute("aria-label", t(node.dataset.i18nTitle));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });
  document.querySelectorAll(".langs button").forEach((button) => {
    button.classList.toggle("on", button.dataset.lang === lang);
  });
  tick();
  paintCamera();
  paintWeather();
  paintBulletin();
  paintCounts();
  render();
  paintFigures();
  paintSequence();
}

document.querySelectorAll(".langs button").forEach((button) => {
  button.addEventListener("click", () => {
    lang = button.dataset.lang === "fr" ? "fr" : "en";
    localStorage.setItem("ventoux-lang", lang);
    applyLang();
  });
});

function km(a, b) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2
    + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

const station = STATIONS.slice().sort((a, b) => km(CAMERA, a) - km(CAMERA, b))[0];

function tick() {
  const clock = document.querySelector("#clock");
  if (!clock) return;
  const now = new Date();
  clock.textContent = now.toLocaleTimeString(locale(), {
    timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit",
  });
  const date = document.querySelector("#clock-date");
  if (date) {
    date.textContent = now.toLocaleDateString(locale(), {
      timeZone: "Europe/Paris", weekday: "short", day: "numeric", month: "short",
    });
  }
}

function mapLink(spot) {
  return `https://www.openstreetmap.org/?mlat=${spot.lat}&mlon=${spot.lon}#map=14/${spot.lat}/${spot.lon}`;
}

function escapeText(word) {
  return String(word).replace(/[&<>"]/g, (mark) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[mark]));
}

function stationLabel() {
  // The camera before the station. The forecast is modelled on a grid whose
  // ground here lies a thousand metres below the lens, so it answers for the
  // valley: it read "clear" from dusk to dawn on 26 September while the crest
  // of the Ventoux was nowhere in the picture. The bulletin is read off the
  // webcam itself, and where the two disagree the webcam is the one standing
  // on the mountain.
  if (bulletin && bulletin.webcam && bulletin.webcam !== "nuit") return skyText(bulletin.webcam);
  return weatherNow ? t("weatherCodes")[weatherNow.code] || "" : "";
}

function paintWeather() {
  // Everything about the weather now reads in the weather section: which
  // station, how far, the wind, the humidity. The bar at the top keeps the one
  // line anybody glances at, and the temperature carries the sky with it
  // rather than trailing a note underneath. Four stacked lines up there cost
  // fifty pixels of every section on the page, every time anyone scrolled.
  const more = document.querySelector("#view-air");
  const weather = document.querySelector("#weather");
  if (weatherNow && weather) {
    const sky = stationLabel();
    weather.textContent =
      [Number.isFinite(weatherNow.temp) ? `${weatherNow.temp} °C` : "—", sky].filter(Boolean).join(" · ");
  }
  if (more && weatherNow) {
    more.textContent = [
      Number.isFinite(weatherNow.wind) ? `${t("wind")} ${weatherNow.wind} km/h` : "",
      Number.isFinite(weatherNow.humidity) ? `${t("humidity")} ${weatherNow.humidity} %` : "",
    ].filter(Boolean).join(" · ");
  }
  paintBulletin();
}

function skyText(value) {
  if (!value) return "";
  if (lang === "fr") return value.charAt(0).toUpperCase() + value.slice(1);
  return SKY[value] || value;
}

function paintBulletin() {
  const words = document.querySelector("#view-words");
  const when = document.querySelector("#view-when");
  const photo = document.querySelector("#view-photo");
  const shot = document.querySelector("#view-shot");
  const moon = document.querySelector("#view-moon");
  const place = document.querySelector("#view-station");
  if (!words || !when || !photo || !place) return;
  if (!bulletin || !bulletin.t) {
    words.textContent = t("compareEmpty");
    when.textContent = "";
    if (shot) shot.hidden = true;
    // Still say who the station is. It used to be named in the bar at the top
    // as well, and with that gone this is the only place it appears: emptying
    // the line would take the reading's source off the page altogether.
    place.innerHTML = stationLine();
    return;
  }
  when.textContent = new Date(bulletin.t).toLocaleString(locale(), {
    timeZone: "Europe/Paris", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
  });
  words.textContent = [
    t("periods")[bulletin.period] || "",
    bulletin.moon ? t("moon") : "",
    skyText(bulletin.webcam),
  ].filter(Boolean).join(" · ");
  if (bulletin.photo) {
    photo.src = `${bulletin.photo}?t=${encodeURIComponent(bulletin.t)}`;
    if (shot) shot.hidden = false;
  }
  // The words say there is a moon; this says which of the bright specks it is.
  // The watcher already found the disc to say so, and kept where it was.
  const at = bulletin.moon_at;
  if (moon) {
    moon.hidden = !at;
    if (at) {
      moon.style.left = `${at.cx * 100}%`;
      moon.style.top = `${at.cy * 100}%`;
      moon.style.width = `${Math.max(at.r * 2 * 100, 4)}%`;
      moon.title = t("moon");
    }
  }
  // Who is speaking, and from how far. A reading that disagrees with the
  // picture above it is only worth arguing with once you know it was taken
  // twenty-two kilometres away and eleven hundred metres lower.
  const reading = [
    Number.isFinite(bulletin.temp_c) ? `${bulletin.temp_c} °C` : "",
    skyText(bulletin.api) || stationLabel(),
  ].filter(Boolean).join(" · ");
  place.innerHTML = stationLine(reading);
}

function stationLine(reading) {
  return `${t("nearestStation")} <a class="out" href="${mapLink(station)}" target="_blank" rel="noopener">${escapeText(station.name)}</a>`
    + ` · ${escapeText(`${Math.round(km(CAMERA, station))} km`)}`
    + (reading ? ` · ${escapeText(reading)}` : "");
}

async function loadView() {
  try {
    const response = await fetch("data/view.json", { cache: "no-store" });
    if (!response.ok) return;
    const payload = await response.json();
    bulletin = payload.last || null;
    // Not paintBulletin alone: the bar at the top quotes the webcam too now.
    paintWeather();
  } catch (_) {
    /* The card fills once the watcher has read the sky. */
  }
}

async function loadWeather() {
  paintWeather();
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${station.lat}&longitude=${station.lon}`
      + "&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&timezone=Europe/Paris";
    const data = await fetch(url, { cache: "no-store" }).then((response) => response.json());
    const current = data.current || {};
    weatherNow = {
      temp: Math.round(current.temperature_2m),
      code: current.weather_code,
      humidity: Math.round(current.relative_humidity_2m),
      wind: Math.round(current.wind_speed_10m),
    };
    paintWeather();
  } catch (_) {
    const weather = document.querySelector("#weather");
    if (weather) weather.textContent = "—";
  }
}

const STREAM = "https://visionenvironnement.quanteec.com/contents/encodings/live/78e0f372-db6f-420e-746c-7561-6665-64-b4d7-fc979b816efed/master.m3u8";
const FALLBACK = "https://s1.vision-environnement.com/live/modules/timelapse/timelapse/montserein.mp4";

const video = document.querySelector("#player");
const direct = document.querySelector("#direct");
const liveHold = document.querySelector("#live-hold");
const stageBrand = document.querySelector("#stage-brand");
const surYouTube = document.querySelector("#sur-youtube");

// The raw camera, kept as the way back. It is only ever shown if the broadcast
// cannot be named: a page about watching a mountain that shows no mountain has
// failed, whatever the reason.
let secours = null;

function showCamera() {
  if (!video.hidden) return;
  direct.hidden = true;
  video.hidden = false;
  if (secours) {
    secours.destroy();
    secours = null;
  }
  if (window.Hls && Hls.isSupported()) {
    secours = new Hls();
    secours.loadSource(STREAM);
    secours.attachMedia(video);
    secours.on(Hls.Events.ERROR, (_, data) => {
      if (data.fatal) video.src = FALLBACK;
    });
  } else {
    video.src = video.canPlayType("application/vnd.apple.mpegurl") ? STREAM : FALLBACK;
  }
}

// And stopped for good when the broadcast comes back. Hidden is not stopped:
// a <video> behind display:none keeps pulling its segments, and a visitor who
// opened the page during an outage would have gone on paying for a second
// stream they were no longer being shown.
function hideCamera() {
  if (video.hidden) return;
  video.pause();
  if (secours) {
    secours.destroy();
    secours = null;
  }
  video.removeAttribute("src");
  video.load();
  video.hidden = true;
}

// Never written into the page. YouTube closes a broadcast and opens another
// whenever the stream restarts, and the number changes with it; a page holding
// yesterday's number shows a finished recording and says "live" above it. The
// watch writes the current one into data/direct.json on main. The copy shipped
// with this page only moves when the page is published, so the page asks main
// first and keeps that copy as a spare.
let diffusion = "";
const DIRECT = [
  "https://raw.githubusercontent.com/Medialoco/ventoux-watch/main/data/direct.json",
  "data/direct.json",
];
const ANTENNE = [
  "https://raw.githubusercontent.com/Medialoco/ventoux-watch/main/data/antenne.json",
  "data/antenne.json",
];
const RADIO = [
  "https://raw.githubusercontent.com/Medialoco/ventoux-watch/main/data/radio.json",
  "data/radio.json",
];

async function lisLeDirect() {
  for (const url of DIRECT) {
    try {
      const fiche = await fetch(url, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null));
      if (fiche && /^[\w-]{11}$/.test(String(fiche.video || ""))) return fiche;
    } catch (_) { /* the spare copy is the next address */ }
  }
  return null;
}

async function lisAntenne() {
  for (const url of ANTENNE) {
    try {
      const fiche = await fetch(url, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null));
      if (fiche && typeof fiche.live === "boolean") return fiche;
    } catch (_) { /* spare copy next */ }
  }
  return null;
}

async function lisRadio() {
  for (const url of RADIO) {
    try {
      const fiche = await fetch(url, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null));
      if (fiche && typeof fiche.live === "boolean") return fiche;
    } catch (_) { /* spare copy next */ }
  }
  return null;
}

function chaineEnDirect(fiche, antenne) {
  if (fiche?.live === false || antenne?.live === false) return false;
  if (fiche?.live === true || antenne?.live === true) return true;
  return null;
}

const radioPanel = document.querySelector("#radio-panel");
const radioCover = document.querySelector("#radio-cover");
const radioArtist = document.querySelector("#radio-artist");
const radioTitle = document.querySelector("#radio-title");
const radioLicence = document.querySelector("#radio-licence");
const radioAudio = document.querySelector("#radio-audio");
let radioHls = null;
let radioUrl = "";

function urlRadioValide(radio) {
  return radio?.live === true && typeof radio.url === "string"
    && /^https:\/\/.+\.m3u8(\?.*)?$/i.test(radio.url);
}

function arreteRadio() {
  radioUrl = "";
  if (radioHls) {
    radioHls.destroy();
    radioHls = null;
  }
  if (radioAudio) {
    radioAudio.pause();
    radioAudio.removeAttribute("src");
    radioAudio.load();
  }
  if (radioPanel) radioPanel.hidden = true;
  layoutRadio(false);
  arreteLeCredit();
}

function layoutRadio(on) {
  if (on) {
    liveHold?.classList.add("is-radio");
    if (stageBrand) stageBrand.hidden = false;
    paintHash();
    return;
  }
  liveHold?.classList.remove("is-radio");
  if (stageBrand) stageBrand.hidden = true;
}

function demarreRadio(url) {
  if (!radioAudio || !url) return false;
  if (url === radioUrl && radioPanel && !radioPanel.hidden) {
    montreLeMorceau();
    return true;
  }
  radioUrl = url;
  cacheYoutube();
  hideCamera();
  if (radioPanel) radioPanel.hidden = false;
  layoutRadio(true);
  if (radioHls) {
    radioHls.destroy();
    radioHls = null;
  }
  const lance = new URLSearchParams(location.search).get("play") === "1";
  if (window.Hls && Hls.isSupported()) {
    radioHls = new Hls();
    radioHls.loadSource(url);
    radioHls.attachMedia(radioAudio);
    radioHls.on(Hls.Events.MANIFEST_PARSED, () => {
      if (lance) radioAudio.play().catch(() => {});
    });
  } else if (radioAudio.canPlayType("application/vnd.apple.mpegurl")) {
    radioAudio.src = url;
    if (lance) radioAudio.play().catch(() => {});
  }
  montreLeMorceau();
  return true;
}

function cacheYoutube() {
  diffusion = "";
  if (direct) {
    direct.hidden = true;
    direct.removeAttribute("src");
  }
}

let creditRadioTimer = null;

function arreteLeCredit() {
  if (creditRadioTimer) {
    clearInterval(creditRadioTimer);
    creditRadioTimer = null;
  }
  for (const el of [radioArtist, radioTitle, radioLicence, radioCover]) {
    if (!el) continue;
    if (el === radioCover) {
      el.hidden = true;
      el.removeAttribute("src");
    } else {
      el.hidden = true;
      el.textContent = "";
    }
  }
  if (navigator.mediaSession) navigator.mediaSession.metadata = null;
}

function pochetteRadio(base, nom) {
  if (!nom) return "";
  if (/^https?:\/\//i.test(nom)) return nom;
  const racine = base.replace(/index\.m3u8(\?.*)?$/i, "");
  const chemin = nom.replace(/^\/+/, "");
  return chemin.startsWith("pochettes/") ? `${racine}${chemin}` : `${racine}pochettes/${chemin}`;
}

function peintMorceau(fiche) {
  if (!fiche) {
    arreteLeCredit();
    return;
  }
  if (radioArtist) {
    radioArtist.textContent = fiche.artiste || "";
    radioArtist.hidden = !fiche.artiste;
  }
  if (radioTitle) {
    radioTitle.textContent = fiche.titre || "";
    radioTitle.hidden = !fiche.titre;
  }
  if (radioLicence) {
    radioLicence.textContent = fiche.licence || "";
    radioLicence.hidden = !fiche.licence;
  }
  if (radioCover) {
    const src = pochetteRadio(radioUrl, fiche.pochette);
    if (src) {
      radioCover.src = src;
      radioCover.hidden = false;
    } else {
      radioCover.hidden = true;
      radioCover.removeAttribute("src");
    }
  }
  if (navigator.mediaSession && window.MediaMetadata && (fiche.titre || fiche.artiste)) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: fiche.titre || "#FREETECHNORADIO",
      artist: fiche.artiste || "#FREETECHNORADIO",
      album: fiche.licence || "",
      artwork: radioCover?.src ? [{ src: radioCover.src, sizes: "160x160", type: "image/jpeg" }] : [],
    });
  }
}

async function montreLeMorceau() {
  if (!radioUrl) return;
  const adresse = radioUrl.replace(/index\.m3u8(\?.*)?$/i, "now.json");
  if (adresse === radioUrl) return;
  try {
    const fiche = await fetch(adresse, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null));
    peintMorceau(fiche);
  } catch (_) { /* le flux joue même sans le crédit */ }
  if (!creditRadioTimer) creditRadioTimer = setInterval(montreLeMorceau, 15000);
}

function abandonneYoutube() {
  cacheYoutube();
  arreteRadio();
  showCamera();
}

async function suisLeDirect() {
  const fiche = await lisLeDirect();
  const antenne = await lisAntenne();
  const radio = await lisRadio();
  const enDirect = chaineEnDirect(fiche, antenne);
  if (fiche?.video && /^[\w-]{11}$/.test(String(fiche.video)) && surYouTube) {
    surYouTube.href = `https://www.youtube.com/watch?v=${fiche.video}`;
  } else if (/^UC[\w-]{22}$/.test(String(fiche?.chaine || "")) && surYouTube) {
    surYouTube.href = `https://www.youtube.com/channel/${fiche.chaine}/live`;
  }
  if (!fiche || enDirect === false) {
    if (urlRadioValide(radio) && demarreRadio(radio.url)) {
      if (liveMot) liveMot.textContent = t("radioOn");
      return;
    }
    abandonneYoutube();
    return;
  }
  arreteRadio();
  const numero = String(fiche.video || "");
  if (!/^[\w-]{11}$/.test(numero)) {
    abandonneYoutube();
    return;
  }
  if (numero === diffusion && !direct.hidden) return;
  diffusion = numero;
  const lance = new URLSearchParams(location.search).get("play") === "1";
  direct.src = `https://www.youtube.com/embed/${numero}?autoplay=1&mute=${lance ? 0 : 1}&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
  hideCamera();
  direct.hidden = false;
  if (liveMot) liveMot.textContent = "LIVE";
  if (lance) demarreLeDirect();
}

function commandeDirect(fonction, args) {
  if (!direct || direct.hidden || !direct.contentWindow) return;
  direct.contentWindow.postMessage(JSON.stringify({
    event: "command", func: fonction, args: args || [],
  }), "*");
}

function demarreLeDirect() {
  let tours = 0;
  const bat = setInterval(() => {
    tours += 1;
    commandeDirect("playVideo");
    commandeDirect("unMute");
    if (tours > 12) clearInterval(bat);
  }, 700);
}

function youtubeFerme(data) {
  if (!data || typeof data !== "object") return false;
  if (data.event === "onError") return true;
  const info = data.info;
  const etat = info && typeof info === "object" ? info.playerState : info;
  return (data.event === "onStateChange" || data.event === "infoDelivery") && etat === 0;
}

window.addEventListener("message", (event) => {
  if (event.origin !== "https://www.youtube.com" || !direct || direct.hidden) return;
  let data = event.data;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch (_) { return; }
  }
  if (!youtubeFerme(data)) return;
  cacheYoutube();
  lisRadio().then((radio) => {
    if (urlRadioValide(radio)) demarreRadio(radio.url);
  });
});

if (direct) {
  direct.addEventListener("load", () => {
    if (!direct.contentWindow) return;
    direct.contentWindow.postMessage(JSON.stringify({
      event: "listening",
      id: direct.id,
      channel: "widget",
    }), "*");
  });
}

suisLeDirect();
// The watch refreshes the file every few minutes; a tab left open all night
// should follow the broadcast that replaced the one it opened on. A minute
// is enough to leave a dead picture for the radio.
setInterval(suisLeDirect, 60 * 1000);

// The picture can outlive the camera. A closed playlist is a photograph;
// the broadcast on this page keeps going, and the line says so. Two minutes
// without a new segment is the same thing. A short gap is not.
const FIGEE_APRES_S = 120;
const degrade = document.querySelector("#degrade");
const liveMot = document.querySelector("#live-mot");
const liveChip = document.querySelector(".live-chip");

function playlistFigee(texte, maintenant = Date.now()) {
  if (texte.includes("#EXT-X-ENDLIST")) return true;
  const dates = [...texte.matchAll(/#EXT-X-PROGRAM-DATE-TIME:([^\r\n]+)/g)]
    .map((marque) => Date.parse(marque[1]))
    .filter((instant) => Number.isFinite(instant));
  if (!dates.length) return false;
  return (maintenant - dates[dates.length - 1]) / 1000 > FIGEE_APRES_S;
}

async function textePlaylist(url) {
  const reponse = await fetch(url, { cache: "no-store" });
  if (!reponse.ok) throw new Error(String(reponse.status));
  const texte = await reponse.text();
  const ligne = texte.split("\n").map((l) => l.trim()).find((l) => l && !l.startsWith("#"));
  if (!ligne || ligne === url || !ligne.includes(".m3u8")) return texte;
  const suite = ligne.startsWith("http") ? ligne : new URL(ligne, url).href;
  const media = await fetch(suite, { cache: "no-store" });
  if (!media.ok) return texte;
  return media.text();
}

function peintDegrade() {
  // L'autre webcam est le direct. Le bandeau dégradé ne s'allume plus.
  if (degrade) degrade.hidden = true;
  if (liveChip) liveChip.classList.remove("degraded");
  if (liveMot) liveMot.textContent = "LIVE";
}

async function veilleWebcam() {
  try {
    await textePlaylist(STREAM);
    peintDegrade();
  } catch (_) {
    /* The last reading stays. A failed fetch is not a camera. */
  }
}

veilleWebcam();
setInterval(veilleWebcam, 30 * 1000);

const list = document.querySelector("#list");
const empty = document.querySelector("#empty");
let events = [];
let filter = "all";
// A page of the log, not the whole of it. Eight thousand passes make a table
// forty thousand pixels tall, which is a section no reader ever reaches the
// foot of and a page no browser lays out quickly.
const PER_PAGE = 25;
let page = 0;

const loupe = document.querySelector("#loupe");
const loupeImg = loupe?.querySelector("img.frame");
const loupeNear = loupe?.querySelector("img.near");

function moveLoupe(event) {
  const pad = 12;
  const box = loupe.getBoundingClientRect();
  let x = event.clientX + 20;
  let y = event.clientY - box.height / 2;
  if (x + box.width > window.innerWidth - pad) x = event.clientX - box.width - 20;
  if (y < pad) y = pad;
  if (y + box.height > window.innerHeight - pad) y = Math.max(pad, window.innerHeight - box.height - pad);
  loupe.style.left = `${x}px`;
  loupe.style.top = `${y}px`;
}

// Les trois listes de vues, et elles seules. La loupe n'écoutait que
// l'historique, si bien que les cartes à juger — les seules où l'on ait
// vraiment besoin de regarder de près, puisqu'on y répond — en étaient
// privées. Nommer les conteneurs plutôt que les classes : « shot » est aussi
// la vue en direct et « card » est aussi la fiche du relief, deux images qu'on
// ne veut pas voir surgir au-dessus d'elles-mêmes. Écouté sur le document
// parce que les listes sont réécrites à chaque page tournée.
const AGRANDIR = "#list .shot img, #doubt-list img, #control-list img";

document.addEventListener("mouseover", (event) => {
  if (!loupe || !loupeImg) return;
  const img = event.target.closest?.(AGRANDIR);
  if (!img) return;
  loupeImg.src = img.src;
  // Et la découpe à côté, quand il y en a une : agrandir la vignette ne fait
  // pas apparaître les détails qu'elle n'a pas, la découpe les a gardés.
  const near = img.dataset.big;
  loupeNear.hidden = !near;
  if (near) loupeNear.src = near;
  loupe.hidden = false;
  moveLoupe(event);
});
document.addEventListener("mousemove", (event) => {
  if (!loupe || loupe.hidden) return;
  if (event.target.closest?.(AGRANDIR)) moveLoupe(event);
});
document.addEventListener("mouseout", (event) => {
  if (!loupe) return;
  if (event.target.closest?.(AGRANDIR)) {
    loupe.hidden = true;
    loupeImg.removeAttribute("src");
    if (loupeNear) loupeNear.removeAttribute("src");
  }
});

document.querySelectorAll(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    page = 0;
    document.querySelectorAll(".filters button").forEach((item) => item.classList.toggle("on", item === button));
    render();
  });
});

document.querySelector("#doubt-pager")?.addEventListener("click", (hit) => {
  const step = Number(hit.target?.dataset?.step || 0);
  if (!step) return;
  doubtPage += step;
  paintDoubt();
  document.querySelector("#doubt")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#pager")?.addEventListener("click", (hit) => {
  const step = hit.target.closest("button")?.dataset.step;
  if (!step) return;
  page += Number(step);
  render();
  // Back to the head of the log, otherwise turning the page leaves the reader
  // looking at the foot of a table whose rows have all changed under them.
  document.querySelector("#log")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

function who(info) {
  // The airline and flight number when the code is one we know, the raw
  // callsign otherwise. Never both: repeating AAL746 after "American Airlines
  // 746" tells the reader nothing they have not just read.
  if (info.operator && info.flight) return escapeText(`${info.operator} ${info.flight}`);
  return escapeText(info.callsign || "OpenSky");
}

function route(info) {
  // One end is worth printing on its own: an aircraft still in the air has no
  // filed arrival yet, and "from Philadelphia" is the whole story anyway.
  const from = info.from_town || info.from;
  const to = info.to_town || info.to;
  if (from && to) return `${escapeText(from)} → ${escapeText(to)}`;
  if (from) return `${t("from")} ${escapeText(from)}`;
  if (to) return `${t("to")} ${escapeText(to)}`;
  return "";
}

function facts(info) {
  const out = [];
  if (info.altitude_m != null) out.push(`${Math.round(info.altitude_m).toLocaleString(locale())} m`);
  if (info.speed_ms != null) out.push(`${Math.round(info.speed_ms * 3.6).toLocaleString(locale())} km/h`);
  if (info.heading != null) out.push(`${t("heading")} ${Math.round(info.heading)}°`);
  // A tenth of a metre a second is level flight; below that the reading is the
  // instrument breathing, not the aircraft going anywhere.
  if (info.climb_ms != null && Math.abs(info.climb_ms) >= 1) {
    out.push(info.climb_ms > 0 ? t("climbing") : t("descending"));
  }
  if (info.distance_km != null) out.push(`${Math.round(info.distance_km)} km`);
  return out;
}

function detail(event) {
  const info = event.detail || {};
  if (event.type === "plane") {
    const place = info.seen ? "" : t("notInFrame");
    // No weather and no time of day here: the photograph beside this line
    // already says both, and said in words they would need translating twice.
    // The name is already the heading of this row when nothing better than
    // the callsign was known, and saying it twice says nothing twice.
    const name = who(info);
    const words = [name === escapeText(showText(event.label)) ? "" : name,
      route(info), ...facts(info), place].filter(Boolean).join(" · ");
    // Where to go and check. OpenSky named this aircraft but has retired its
    // own website, so the link goes to a tracker that still answers, and asks
    // it for the trace of the day we saw it rather than for a live position:
    // the aircraft has long landed, and what is worth checking is the path it
    // flew over this ridge at that hour.
    if (!info.icao24) return words;
    const day = new Date(event.t).toISOString().slice(0, 10);
    const track = `https://globe.adsbexchange.com/?icao=${encodeURIComponent(info.icao24)}&showTrace=${day}`;
    return `${words} · <a class="out" href="${track}" target="_blank" rel="noopener">${t("follow")}</a>`;
  }
  if (event.type === "bus" && info.route) {
    return `${info.headsign || info.route} · ${info.scheduled || ""} · ${info.source || ""}`.trim();
  }
  if (event.type === "fire") return showText(info.reading) || t("fireNote");
  if (info.reading) return [showText(info.context), showText(info.reading)].filter(Boolean).join(" · ");
  if (info.context) return showText(info.context);
  return "";
}

// Le modèle a-t-il lu de lui-même ce qui a été publié ? Un nom trouvé par une
// règle de rattrapage — c'est long comme un bus, donc c'est un bus — dit ce que
// la règle savait déjà, pas ce que la veille a reconnu. Seul le premier compte
// ici, et sur les 54 lectures relues jusqu'ici les 53 démenties étaient toutes
// de l'autre sorte. Les entrées antérieures à cette marque n'en portent pas et
// ne peuvent rien revendiquer : elles vont à trancher elles aussi.
function namedItself(event) {
  return (event.detail || {}).autonomous === true;
}

function render() {
  if (!list) return;
  const shown = events.filter(namedItself).filter((event) => {
    if (filter === "all") return true;
    if (filter === "vehicle") return event.type === "vehicle" || event.type === "car";
    return event.type === filter;
  });
  empty.hidden = shown.length > 0;
  const count = document.querySelector("#count");
  const right = shown.filter((event) => event.review !== "rejected").length;
  if (count) count.textContent = right ? String(right) : "";
  paintScore();
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  page = Math.min(Math.max(page, 0), pages - 1);
  const pager = document.querySelector("#pager");
  if (pager) {
    pager.hidden = shown.length <= PER_PAGE;
    const where = pager.querySelector("#pager-where");
    const first = page * PER_PAGE + 1;
    const last = Math.min((page + 1) * PER_PAGE, shown.length);
    if (where) where.textContent = t("pageOf")(first, last, shown.length);
    pager.querySelector('[data-step="-1"]').disabled = page === 0;
    pager.querySelector('[data-step="1"]').disabled = page >= pages - 1;
  }
  list.innerHTML = shown.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((event) => {
    const moment = new Date(event.t);
    const clock = moment.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Paris" });
    const day = moment.toLocaleDateString(locale(), { day: "2-digit", month: "short", year: "numeric", timeZone: "Europe/Paris" });
  // Le plan rapproche flouté plutôt que la vue d'ensemble : revoir des
    // passages reconnaissables met mal à l'aise, et republier indéfiniment des
    // Les deux images : la vue d'ensemble dit où, la découpe dit quoi, et il
    // faut les deux pour juger. Elles sont nettes ici, et c'est voulu — un car
    // dont on ne lit plus le flanc n'est plus jugeable. Le floutage, lui, est
    // posé à l'antenne, où des passages sont rejoués devant des gens qui ne
    // l'ont pas demandé.
    const shot = event.thumb || event.closeup;
    const picture = shot
      ? `<img src="${escapeHtml(shot)}" alt="" loading="lazy" decoding="async">`
      : `<span class="placeholder"></span>`;
    const info = event.detail || {};
    const people = Number(info.persons || 0);
    const title = people > 1 ? `${showText(event.label)} (${people})` : showText(event.label);
    // Only for aircraft. The rest of this log is a time, a word and a picture
    // on purpose; an aircraft is the one thing here that cannot be checked by
    // looking, so it carries its numbers and the place they came from.
    const extra = event.type === "plane" ? `<span class="sub">${detail(event)}</span>` : "";
    const place = t("places")[info.surface || event.zone] || "";
    // Une lecture que vous avez dite fausse reste ici, barrée. La retirer
    // ferait une belle page et un mauvais registre : on ne peut pas viser le
    // zéro faute en effaçant les fautes, et c'est de celles-là qu'on apprend.
    const wrong = event.review === "rejected" ? ' class="wrong"' : "";
    // Et ce que c'était. Une ligne barrée dit qu'on s'est trompé sans dire sur
    // quoi, ce qui est la seule chose que le lecteur veut savoir et la seule
    // que nous ayons apprise de la soirée.
    const truth = info.truth ? `<span class="sub">${escapeHtml(info.truth)}</span>` : "";
    return `<tr${wrong}><td class="when"><time>${clock}</time><span>${day}</span></td>`
      + `<td class="event">${escapeHtml(title)}${extra}${truth}</td>`
      + `<td class="place">${escapeHtml(place)}</td>`
      + `<td class="shot">${picture}</td></tr>`;
  }).join("");
  paintDoubt();
}

// Combien il faut contrôler, sans une seule faute, pour pouvoir dire 95 %.
//
// Sans aucune faute, la borne basse exacte du taux vaut 0,05^(1/n) : c'est le
// taux le plus mauvais qui aurait tout de même une chance sur vingt de passer n
// tirages sans se faire prendre. Elle atteint 0,95 quand n dépasse
// ln(0,05)/ln(0,95) ≈ 58,4, donc à cinquante-neuf. Moins, et on n'affirme
// rien ; une faute, et il en faut bien davantage.
const CLEAN_RUN = 59;

// Un ordre au hasard mais toujours le même, tiré de l'identifiant. Trier par
// date mettrait tout le contrôle sur une seule journée, et laisser choisir
// mesurerait ce qu'on aime regarder plutôt que ce que la veille sait faire.
function scramble(id) {
  let hash = 2166136261;
  for (const letter of String(id)) {
    hash ^= letter.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967296;
}

// Ce qu'on a le droit d'affirmer, à 95 % de confiance. Douze justes sur douze
// ne veulent pas dire cent pour cent : ils veulent dire au moins
// soixante-dix-huit, et c'est ce nombre-là qu'il faut écrire.
function sureAtLeast(right, read) {
  if (!read) return 0;
  // Sans faute, la borne exacte tient en une ligne, et c'est le cas qui décide
  // de la publication. Wilson est légèrement optimiste tout près de cent pour
  // cent, ce qui est exactement l'endroit où on ne veut pas l'être.
  if (right === read) return Math.pow(0.05, 1 / read);
  // Sinon la borne basse de Wilson, unilatérale.
  const z = 1.645;
  const seen = right / read;
  const weight = 1 + (z * z) / read;
  const middle = (seen + (z * z) / (2 * read)) / weight;
  const spread = (z / weight) * Math.sqrt((seen * (1 - seen)) / read + (z * z) / (4 * read * read));
  return Math.max(0, middle - spread);
}

// Le tirage de contrôle : des publications que personne n'a encore lues, prises
// dans l'ordre du brassage. Une douzaine à la fois, parce qu'une page de
// soixante cartes ne se juge pas d'un trait.
function paintControl() {
  const box = document.querySelector("#control-list");
  const block = document.querySelector("#control");
  if (!box || !block) return;
  const published = events.filter((event) => namedItself(event)
    && !(event.detail || {}).simulation);
  const waiting = published.filter((event) => !event.review)
    .sort((one, other) => scramble(one.id) - scramble(other.id))
    .slice(0, 12);
  block.hidden = waiting.length === 0;
  document.querySelector("#control-title").textContent = t("control");
  document.querySelector("#control-why").textContent = t("controlWhy");
  box.innerHTML = waiting.map(card).join("");
}

let doubtPage = 0;

// Tout ce que la veille a vu bouger sans le reconnaître elle-même : une carte
// par passage, la photo en grand et la supposition écrite dessous. Les boutons
// ouvrent un ticket qui corrige l'entrée et dépose une ligne dans
// data/reviewed.jsonl ; c'est de là que viendra le prochain réglage, sinon un
// verdict ne serait qu'un compteur de plus.
function paintDoubt() {
  const box = document.querySelector("#doubt-list");
  if (!box) return;
  const waiting = events.filter((event) => !namedItself(event)
    && !(event.detail || {}).simulation);
  const why = document.querySelector("#doubt-why");
  if (why) why.textContent = t("doubtWhy");
  const tally = document.querySelector("#doubt-count");
  if (tally) tally.textContent = t("doubtCount")(waiting.length);
  const nothing = document.querySelector("#doubt-empty");
  if (nothing) nothing.hidden = waiting.length > 0;

  const pages = Math.max(1, Math.ceil(waiting.length / PER_PAGE));
  doubtPage = Math.min(Math.max(doubtPage, 0), pages - 1);
  const pager = document.querySelector("#doubt-pager");
  if (pager) {
    pager.hidden = waiting.length <= PER_PAGE;
    const where = pager.querySelector("#doubt-where");
    const first = doubtPage * PER_PAGE + 1;
    const last = Math.min((doubtPage + 1) * PER_PAGE, waiting.length);
    if (where) where.textContent = t("pageOf")(first, last, waiting.length);
    pager.querySelector('[data-step="-1"]').disabled = doubtPage === 0;
    pager.querySelector('[data-step="1"]').disabled = doubtPage >= pages - 1;
  }

  document.querySelector("#doubt-list-title").textContent = t("doubtList");
  box.innerHTML = waiting.slice(doubtPage * PER_PAGE, (doubtPage + 1) * PER_PAGE)
    .map(card).join("");
  paintControl();
}

// La découpe que le modèle a vue, gardée à la résolution de la source. La
// vignette fait 480 pixels de large pour une image de 1920 : une voiture au
// rond-point y tient sur trente pixels, assez pour voir que quelque chose est
// passé, pas pour dire si c'est un fourgon ou un break. La découpe en a quatre
// fois plus. Elle vient à côté du cadre entier et non à sa place : agrandie
// seule, elle ne dit plus où l'on regarde, et sans le lieu on ne juge rien.
function bigger(event) {
  return event.closeup ? ` data-big="${escapeHtml(event.closeup)}"` : "";
}

// Une carte : la photo en grand, l'heure, la supposition et les mots à choisir.
// La même pour le contrôle et pour ce qui attend un avis, sans quoi les deux
// finiraient par ne plus poser tout à fait la même question.
function card(event) {
  const moment = new Date(event.t);
  const clock = moment.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Paris" });
  const day = moment.toLocaleDateString(locale(), { day: "2-digit", month: "short", timeZone: "Europe/Paris" });
  // Le plan rapproche flouté plutôt que la vue d'ensemble : revoir des
  // passages reconnaissables met mal à l'aise, et republier indéfiniment des
  // Les deux images : la vue d'ensemble dit où, la découpe dit quoi, et il
  // faut les deux pour juger. Elles sont nettes ici, et c'est voulu — un car
  // dont on ne lit plus le flanc n'est plus jugeable. Le floutage, lui, est
  // posé à l'antenne, où des passages sont rejoués devant des gens qui ne
  // l'ont pas demandé.
  const shot = event.thumb || event.closeup;
  const picture = shot
    ? `<img src="${escapeHtml(shot)}" alt="" loading="lazy" decoding="async">`
    : `<span class="placeholder"></span>`;
  const info = event.detail || {};
  const place = t("places")[info.surface || event.zone] || "";
  // Ce qui a déjà été tranché reste, avec son verdict visible : revenir sur un
  // avis doit être possible, et une carte qui disparaît une fois jugée
  // enlèverait le moyen de se corriger.
  const done = event.review ? ` judged ${event.review}` : "";
  // Une tache écartée porte la marque de son refus : la question qu'on lui pose
  // n'est pas la même. Sur une publication on demande si le nom est juste ; sur
  // un refus, s'il y avait quelque chose que la veille a manqué.
  const missed = event.type === "missed" ? " missed" : "";
  return `<figure class="card${missed}${done}">${picture}`
    + `<figcaption><span class="when">${clock} · ${day}</span>`
    + `<span class="guess">${escapeHtml(showText(event.label))}</span>`
    + `<span class="place">${escapeHtml(place)}</span>`
    + `${reviewControls(event, { naming: true })}</figcaption></figure>`;
}

// The order the bars are stacked in, bottom first, and the order the legend
// reads. Fixed rather than taken from the data, so a quiet day does not
// reshuffle the colours and make two charts impossible to compare.
const KINDS = ["vehicle", "person", "bus", "fire", "plane", "other"];

function kindOf(event) {
  if (event.type === "car") return "vehicle";
  return KINDS.includes(event.type) ? event.type : "other";
}

// Paris time, because that is the clock the history is written in and the one
// the hillside lives by. Reading the hour off the browser would put a visitor
// in California nine hours out and make the busiest hour of the day midnight.
function parisParts(stamp) {
  const bits = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", hour12: false,
    year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date(stamp));
  const get = (kind) => bits.find((part) => part.type === kind)?.value || "";
  const days = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
  return {
    hour: Number(get("hour")) % 24,
    day: days[get("weekday")] ?? 0,
    date: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

function paintFigures() {
  const hourBox = document.querySelector("#by-hour");
  const dayBox = document.querySelector("#by-day");
  const legend = document.querySelector("#figures-legend");
  const span = document.querySelector("#figures-span");
  if (!hourBox || !dayBox || !legend || !span) return;
  // A drawn fire is not a fire that happened. These figures are meant to say
  // what goes past this camera at which hour, and a simulation went past
  // nothing: the two on file were the only entries in the "fire" column and
  // gave it 0.7 % of the whole. Et les couleurs de ces barres sont les noms :
  // un nom dont la veille n'est pas sûre fait une barre fausse, d'où les mêmes
  // passages que l'historique, ceux que le modèle a lus lui-même.
  const seen = events.filter((event) => namedItself(event)
    && !(event.detail || {}).simulation && event.review !== "rejected");
  if (!seen.length) {
    span.textContent = t("figuresEmpty");
    hourBox.innerHTML = dayBox.innerHTML = legend.innerHTML = "";
    return;
  }
  const hours = Array.from({ length: 24 }, () => ({}));
  const days = Array.from({ length: 7 }, () => ({}));
  const whole = {};
  const dates = new Set();
  for (const event of seen) {
    const kind = kindOf(event);
    const when = parisParts(event.t);
    dates.add(when.date);
    hours[when.hour][kind] = (hours[when.hour][kind] || 0) + 1;
    days[when.day][kind] = (days[when.day][kind] || 0) + 1;
    whole[kind] = (whole[kind] || 0) + 1;
  }
  span.textContent = t("figuresSpan")(dates.size, seen.length);
  legend.innerHTML = KINDS.filter((kind) => whole[kind]).map((kind) =>
    `<span class="key"><i style="background:var(--cat-${kind})"></i>${escapeHtml(t("kinds")[kind])}`
    + ` <b>${share(whole[kind], seen.length)}</b></span>`).join("");
  hourBox.innerHTML = bars(hours, seen.length, (index) => String(index).padStart(2, "0"));
  dayBox.innerHTML = bars(days, seen.length, (index) => t("weekdays")[index]);
}

function share(part, all) {
  if (!all) return "0 %";
  const value = (part / all) * 100;
  return `${value >= 10 ? Math.round(value) : value.toFixed(1)} %`;
}

function bars(buckets, all, label) {
  // Heights are read against the busiest bucket, so the tallest bar fills the
  // panel whatever the totals are; the number printed on it is the share of
  // everything, which is the figure that means something on its own.
  const totals = buckets.map((bucket) => Object.values(bucket).reduce((sum, n) => sum + n, 0));
  const peak = Math.max(1, ...totals);
  return buckets.map((bucket, index) => {
    const total = totals[index];
    const parts = KINDS.filter((kind) => bucket[kind]).map((kind) =>
      `<i style="flex:${bucket[kind]};background:var(--cat-${kind})"></i>`).join("");
    const told = KINDS.filter((kind) => bucket[kind])
      .map((kind) => `${t("kinds")[kind]} ${bucket[kind]}`).join(" · ");
    return `<div class="bar" title="${escapeHtml(`${label(index)} — ${share(total, all)}${told ? ` · ${told}` : ""}`)}">`
      + `<b class="val">${total ? share(total, all) : ""}</b>`
      + `<span class="col" style="height:${(total / peak) * 100}%">${parts}</span>`
      + `<span class="tick">${escapeHtml(label(index))}</span></div>`;
  }).join("");
}

const REVIEW_CLASSES = [
  ["voiture", "carWord", "Voiture"],
  ["camion", "vanWord", "Camion"],
  ["bus", "busWord", "Bus"],
  ["pieton", "walkerWord", "Piéton"],
  ["velo", "cycleWord", "Vélo"],
  ["tracteur", "tractorWord", "Tracteur"],
];

// La question posée à trancher n'est pas « est-ce juste ? » mais « qu'y
// avait-il ? ». Un simple démenti laisse l'entrée sans nom et n'apprend rien au
// modèle : le mot juste, lui, part dans data/reviewed.jsonl avec la mesure de
// la tache, et c'est de ce couple que sortira le prochain réglage.
function reviewControls(event, { naming = false } = {}) {
  // Sauf pour ce qui vole : les cinq mots sont ceux du sol, et aucun ne
  // convient à un avion. La règle est ici plutôt que chez l'appelant, pour
  // qu'aucune page ne puisse la manquer.
  const ground = event.type !== "plane";
  if (ground && (event.type === "motion" || naming)) {
    const correction = (event.detail || {}).correction;
    const rejected = event.review === "rejected" ? " on" : "";
    // Le mot que la machine a lu est marqué. Les neuf boutons se ressemblaient
    // tous, et rien ne disait que cliquer celui-là voulait dire « juste » :
    // « Est juste ! mais je sais pas comment l'indiquer ». La question posée
    // reste « qu'y avait-il ? », parce qu'un oui sans mot n'apprend rien ; il
    // suffit qu'on voie lequel était la réponse de la machine.
    const read = event.label;
    const choices = REVIEW_CLASSES.map(([classe, word, label]) =>
      `<a class="yes${correction === label ? " on" : ""}${label === read ? " lu" : ""}" href="${reviewUrl(event, "accepted", "valide", classe)}">${escapeHtml(t(word))}</a>`).join("");
    // Sur une publication, démentir veut dire « ce n'était pas cela ». Sur une
    // tache écartée, cela veut dire « il n'y avait rien », donc que le refus
    // avait raison. Le même bouton, deux phrases opposées : il faut les écrire.
    const deny = event.type === "missed" ? "nothing" : "wrong";
    return `<p class="verdict">${choices}<a class="no${rejected}" href="${reviewUrl(event, "rejected", "rejete")}">${escapeHtml(t(deny))}</a></p>`;
  }
  const accepted = event.review === "accepted" ? " on" : "";
  const rejected = event.review === "rejected" ? " on" : "";
  return `<p class="verdict"><a class="yes${accepted}" href="${reviewUrl(event, "accepted", "valide")}">${escapeHtml(t("right"))}</a><a class="no${rejected}" href="${reviewUrl(event, "rejected", "rejete")}">${escapeHtml(t("wrong"))}</a></p>`;
}

function reviewUrl(event, verdict, label, classe) {
  const title = `revue ${event.id}`;
  const body = `event_id: ${event.id}\nverdict: ${verdict}\nlecture: ${event.label}\n${classe ? `classe: ${classe}\n` : ""}`;
  return `https://github.com/Medialoco/ventoux-watch/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}&labels=${label}`;
}

// Colours are written after the word and spelt to agree with it, so English
// needs both spellings back.
const TINTS = {
  blanche: "white", blanc: "white",
  noire: "black", noir: "black",
  grise: "grey", gris: "grey",
  rouge: "red", orange: "orange", jaune: "yellow",
  verte: "green", vert: "green",
  bleue: "blue", bleu: "blue",
  marron: "brown",
};

function showText(value) {
  if (!value || lang === "fr") return value || "";
  if (LABELS[value]) return LABELS[value];
  const parts = value.split(" ");
  const tint = TINTS[parts[parts.length - 1]];
  if (tint) {
    const rest = showText(parts.slice(0, -1).join(" "));
    return `${tint.charAt(0).toUpperCase()}${tint.slice(1)} ${rest.toLowerCase()}`;
  }
  return value;
}

function paintScore() {
  // Le but est un pipeline qui ne se trompe jamais, et cela se prouve par un
  // taux plutôt que par une sélection. Le compte est tenu sur ce qui a été
  // relu : une publication que personne n'a regardée n'est ni juste ni fausse.
  const box = document.querySelector("#score");
  if (!box) return;
  // Le compte porte sur ce que le site publie, c'est-à-dire sur les lectures
  // que le modèle a faites seul. Y mêler celles qui attendent un avis
  // mesurerait la file d'attente plutôt que la veille.
  const real = events.filter((event) => namedItself(event)
    && !(event.detail || {}).simulation);
  const read = real.filter((event) => event.review);
  // Une entrée corrigée à la main porte aujourd'hui le bon mot, mais elle
  // était fausse quand elle a été publiée, et c'est cela qu'on compte. Sans
  // cette ligne le score dirait 53 justes sur 54 en ne montrant que le travail
  // de correction : il flatterait exactement la chose qu'il est censé juger.
  const right = read.filter((event) => event.review === "accepted"
    && !(event.detail || {}).correction);
  box.textContent = t("scoreLine")(real.length, read.length, right.length);
  box.hidden = read.length === 0;

  // Ce qu'on a le droit d'affirmer, qui n'est pas ce qu'on a compté. Douze
  // justes sur douze ne font pas cent pour cent : ils font au moins
  // soixante-quatorze, et c'est ce nombre-là qui doit être écrit.
  const claim = document.querySelector("#claim");
  if (!claim) return;
  claim.hidden = read.length === 0;
  const floor = Math.floor(sureAtLeast(right.length, read.length) * 100);
  const clean = read.length === right.length;
  claim.textContent = t("claimLine")(floor, clean ? Math.max(0, CLEAN_RUN - read.length) : 0);
}

function paintCounts() {
  if (!counts) return;
  const seen = document.querySelector("#seen");
  if (!seen) return;
  seen.textContent = String(counts.seen || 0);
  // The breakdown belongs beside the history it describes. In the top bar it
  // was a second line under the total, and the bar has no second line to give.
  const tally = document.querySelector("#tally");
  if (tally) tally.textContent = t("namedLine")(counts.named || 0, counts.habits || 0);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[char]));
}

async function load() {
  const response = await fetch("data/events.json", { cache: "no-store" });
  const payload = await response.json();
  events = payload.events || [];
  const stamp = document.getElementById("version");
  if (stamp && payload.version) stamp.textContent = `Watch v${payload.version}`;
  render();
  paintFigures();
  try {
    const learning = await fetch("data/learning.json", { cache: "no-store" });
    if (learning.ok) {
      counts = await learning.json();
      paintCounts();
    }
  } catch (_) {
    /* Le compteur apparaît quand le Pi a commencé à apprendre. */
  }
}

// Le cône n'est pas déclaré, il est mesuré. build_scene.py déplace le cap, le
// site, le champ, la hauteur et jusqu'à la position de la caméra tant que les
// dix-neuf repères OSM ne tombent pas là où on les voit dans l'image, et écrit
// le résultat dans config/scene.json. Ces trois nombres étaient écrits à la
// main ici : 140° de cap, 90° de champ, 600 m de portée, quand le calage dit
// 126,7°, 78,8° et 2500 m. Le cône montré pointait treize degrés à côté et
// s'arrêtait au quart de ce que la caméra atteint.
//
// L'écart résiduel du calage vaut 0,0136 en largeur d'image. Multiplié par le
// champ, 0,0136 × 78,755° ≈ 1,1° : c'est la précision du cap. Le calcul qui
// mène à camera:direction=127 est écrit dans scripts/build_scene.py.
const AIM_FALLBACK = { lat: 44.1833492, lon: 5.2620281, yaw: 126.713, hfov: 78.755, reach: 2500 };
let aim = AIM_FALLBACK;

function offset(lat, lon, bearing, meters) {
  const rad = Math.PI / 180;
  const distance = meters / 6371000;
  const br = bearing * rad;
  const lat1 = lat * rad;
  const lon1 = lon * rad;
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(distance) + Math.cos(lat1) * Math.sin(distance) * Math.cos(br));
  const lon2 = lon1 + Math.atan2(Math.sin(br) * Math.sin(distance) * Math.cos(lat1), Math.cos(distance) - Math.sin(lat1) * Math.sin(lat2));
  return [lat2 / rad, lon2 / rad];
}

function viewWedge() {
  const points = [[aim.lat, aim.lon]];
  const start = aim.yaw - aim.hfov / 2;
  for (let step = 0; step <= 28; step += 1) {
    points.push(offset(aim.lat, aim.lon, start + (aim.hfov * step) / 28, aim.reach));
  }
  return points;
}

// La portée du calage est de deux kilomètres et demi, mais ce qui a vraiment
// été reconnu tient entre 106 et 830 m : les trois niveaux cadrent sur cette
// bande-là, pas sur le bout du cône.
function zoomLevels() {
  return [
    { zoom: 18, along: 0 },
    { zoom: 16, along: aim.reach * 0.08 },
    { zoom: 14, along: aim.reach * 0.16 },
  ];
}

const map = L.map("map", {
  scrollWheelZoom: false,
  zoomControl: false,
  doubleClickZoom: false,
  boxZoom: false,
  keyboard: false,
  attributionControl: false,
});
L.control.attribution({ prefix: false }).addTo(map);
L.tileLayer("https://data.geopf.fr/wmts?LAYER=ORTHOIMAGERY.ORTHOPHOTOS&FORMAT=image/jpeg&SERVICE=WMTS&VERSION=1.0.0&REQUEST=GetTile&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}", {
  maxZoom: 19,
  attribution: "© IGN",
}).addTo(map);
const wedge = L.polygon(viewWedge(), {
  color: "#c4b094",
  weight: 2,
  fillColor: "#e8dcc4",
  fillOpacity: 0.28,
}).addTo(map);
const axis = L.polyline([
  [aim.lat, aim.lon],
  offset(aim.lat, aim.lon, aim.yaw, aim.reach),
], { color: "#c4b094", weight: 2, dashArray: "4 6" }).addTo(map);
const cameraMark = L.circleMarker([aim.lat, aim.lon], {
  radius: 6,
  color: "#f4f1ea",
  weight: 2,
  fillColor: "#243f34",
  fillOpacity: 1,
}).addTo(map);

function showZoom(index) {
  const level = zoomLevels()[index];
  map.setView(offset(aim.lat, aim.lon, aim.yaw, level.along), level.zoom);
  document.querySelectorAll(".zooms button").forEach((button) => {
    button.classList.toggle("on", Number(button.dataset.zoom) === index);
  });
}

document.querySelectorAll(".zooms button").forEach((button) => {
  button.addEventListener("click", () => showZoom(Number(button.dataset.zoom)));
});
showZoom(1);
function sizeMap() {
  map.invalidateSize();
}
requestAnimationFrame(sizeMap);
if (window.IntersectionObserver) {
  const cadre = document.querySelector("#camera");
  if (cadre) {
    new IntersectionObserver((vues) => {
      if (vues.some((vue) => vue.isIntersecting)) sizeMap();
    }, { threshold: 0.05 }).observe(cadre);
  }
}

async function loadAim() {
  // Relu à chaque visite plutôt que recopié dans ce fichier : le jour où la
  // caméra passera sur le toit du chalet, le calage changera et la carte doit
  // suivre sans qu'on y pense.
  try {
    const response = await fetch("data/scene.json", { cache: "no-store" });
    if (!response.ok) return;
    const pose = (await response.json()).pose || {};
    if (!pose.yaw || !pose.hfov) return;
    aim = {
      lat: pose.lat ?? aim.lat,
      lon: pose.lon ?? aim.lon,
      yaw: pose.yaw,
      hfov: pose.hfov,
      reach: pose.reach_m || aim.reach,
      rms: pose.rms || 0,
    };
  } catch (_) {
    /* Le cône reste sur le dernier calage connu. */
  }
  wedge.setLatLngs(viewWedge());
  axis.setLatLngs([[aim.lat, aim.lon], offset(aim.lat, aim.lon, aim.yaw, aim.reach)]);
  cameraMark.setLatLng([aim.lat, aim.lon]);
  showZoom(1);
  paintAim();
}

function paintAim() {
  const label = document.querySelector('[data-i18n="cameraText"]');
  if (!label) return;
  const spread = aim.rms ? ` ± ${(aim.rms * aim.hfov).toFixed(1)}°` : "";
  label.textContent = `${t("cameraFixed")} ${aim.yaw.toFixed(1)}°${spread} · ${t("cameraField")} ${aim.hfov.toFixed(1)}°`;
  label.removeAttribute("data-i18n");
}

function paintCamera() {
  cameraMark.unbindTooltip();
  cameraMark.bindTooltip(t("camera"), { permanent: true, direction: "top", offset: [0, -8] });
}

let sequenceFrames = [];
let sequenceIndex = 0;

const FOOT = 14;

function followSections() {
  /* Put a section on screen whole, and underline the one being read.

     Every section on this page but the log is shorter than a screenful, so
     landing on one has no business showing its first line and leaving its last
     below the fold. Clicking a heading centres the section in the room left
     under the bar; only the log, which is the whole history and has no bottom
     worth reaching, is aligned by its top.

     The underline follows whichever section fills most of the screen rather
     than whichever one last crossed a line, because once a section is centred
     its heading sits below that line and the previous one would keep winning. */
  const links = [...document.querySelectorAll(".onpage a")];
  const parts = links
    .map((link) => {
      const href = link.getAttribute("href") || "";
      return href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);
  if (!parts.length) return;
  const top = document.querySelector(".top");
  const waterline = () => (top?.offsetHeight || 78) + 8;

  const reveal = (part) => {
    const line = waterline();
    const room = window.innerHeight - line;
    const box = part.getBoundingClientRect();
    let y = window.scrollY + box.top - line;
    if (box.height < room) {
      // Settle on the foot of the section, not its head. What tells a reader
      // that a section is finished is seeing where it stops; landing on the
      // title leaves them to guess how much is still below.
      y = window.scrollY + box.bottom - window.innerHeight + FOOT;
      y = Math.min(y, window.scrollY + box.top - line);
    }
    window.scrollTo({ top: Math.max(Math.round(y), 0), behavior: "smooth" });
  };

  for (const link of links) {
    link.addEventListener("click", (hit) => {
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("#")) return;
      const part = document.querySelector(href);
      if (!part) return;
      hit.preventDefault();
      reveal(part);
      history.replaceState(null, "", href);
    });
  }

  const mark = () => {
    // Anything past the first screenful means the visit has started.
    const line = waterline();
    // Whichever section the waterline itself falls in. Counting visible pixels
    // instead handed the underline to the history the moment any of it showed,
    // because it is forty thousand pixels long and wins any such contest.
    let here = parts.find((part) => {
      const box = part.getBoundingClientRect();
      return box.top <= line && box.bottom > line;
    }) || parts.find((part) => part.getBoundingClientRect().top > line) || parts[0];
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) here = parts[parts.length - 1];
    for (const link of links) {
      const on = link.getAttribute("href") === `#${here.id}`;
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  };
  let waiting = false;
  addEventListener("scroll", () => {
    // Once per frame at most. Scrolling fires far faster than the page repaints.
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; mark(); });
  }, { passive: true });
  addEventListener("resize", mark);
  mark();
}

applyLang();
setInterval(tick, 1000);
loadWeather();
setInterval(loadWeather, 600000);
loadView();
setInterval(loadView, 60000);
loadAim();

function paintSequence() {
  const frame = sequenceFrames[sequenceIndex];
  if (!frame || !document.querySelector("#seq-img")) return;
  document.querySelector("#seq-img").src = frame.thumb;
  document.querySelector("#seq-frame").href = `https://www.mapillary.com/app/?pKey=${encodeURIComponent(frame.id)}&focus=photo`;
  document.querySelector("#seq-count").textContent = `${sequenceIndex + 1} / ${sequenceFrames.length}`;
  const date = new Date(frame.captured_at).toLocaleDateString(locale(), { month: "long", year: "numeric" });
  document.querySelector("#sequence-meta").textContent = `Mapillary · ${date}`;
}

function stepSequence(delta) {
  if (!sequenceFrames.length) return;
  sequenceIndex = (sequenceIndex + delta + sequenceFrames.length) % sequenceFrames.length;
  paintSequence();
}

async function mly(pathname, params) {
  const url = new URL(pathname ? `https://graph.mapillary.com/${pathname}` : "https://graph.mapillary.com/");
  url.searchParams.set("access_token", "MLY|26158465847163536|0186af2cabb143cd46cccc023e7f0d81");
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  const response = await fetch(url);
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

async function loadSequence() {
  if (!document.querySelector("#sequence")) return;
  const pad = 0.02;
  const bbox = [CAMERA.lon - pad, CAMERA.lat - pad, CAMERA.lon + pad, CAMERA.lat + pad].join(",");
  const nearby = await mly("images", { fields: "id,computed_geometry,captured_at", bbox, limit: "200" });
  const near = (nearby.data || []).map((img) => {
    const coords = (img.computed_geometry || {}).coordinates;
    if (!coords || !img.captured_at) return null;
    return { id: img.id, captured_at: img.captured_at, lat: coords[1], lon: coords[0], dist: km(CAMERA, { lat: coords[1], lon: coords[0] }) };
  }).filter((img) => img && img.dist < 0.8);
  if (!near.length) return;
  const newest = Math.max(...near.map((img) => img.captured_at));
  let recent = near.filter((img) => newest - img.captured_at < 3 * 60 * 60 * 1000);
  recent.sort((a, b) => a.captured_at - b.captured_at);
  if (recent.length > 6) {
    const step = (recent.length - 1) / 5;
    recent = [0, 1, 2, 3, 4, 5].map((index) => recent[Math.round(index * step)]);
  }
  const details = await mly("", { fields: "id,thumb_1024_url,captured_at", ids: recent.map((img) => img.id).join(",") });
  sequenceFrames = recent.map((img) => {
    const shot = details[img.id];
    if (!shot || !shot.thumb_1024_url) return null;
    return { ...img, thumb: shot.thumb_1024_url, captured_at: shot.captured_at || img.captured_at };
  }).filter(Boolean);
  if (!sequenceFrames.length) return;
  const here = sequenceFrames.slice().sort((a, b) => a.dist - b.dist)[0];
  document.querySelector("#sequence-osm").href = `https://www.openstreetmap.org/?mlat=${here.lat}&mlon=${here.lon}#map=18/${here.lat}/${here.lon}`;
  sequenceIndex = 0;
  document.querySelector("#sequence").hidden = false;
  paintSequence();
}

document.querySelector("#seq-prev")?.addEventListener("click", () => stepSequence(-1));
document.querySelector("#seq-next")?.addEventListener("click", () => stepSequence(1));

load();
setInterval(load, 60000);
loadSequence();
followSections();
