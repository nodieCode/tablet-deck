// The deck's languages. Text is translated where it's shown: labels, panel titles, status
// words and the deck's own messages. Layout files, keys and voice phrases stay English, so
// nothing a button presses or listens for changes. Star Citizen's own terms (Quantum, SCM,
// NAV, VTOL, ESP, ATC, mobiGlas) stay as the game shows them.
//
// T maps English text to [Español, Français, Deutsch]. "{0}" in a text is filled in by t().
// Text with no entry shows in English, so your own layouts keep the labels you gave them.
// The translations were made with AI; corrections from native speakers are welcome.
(() => {
  const LANGUAGES = [["en", "English"], ["es", "Español"], ["fr", "Français"], ["de", "Deutsch"]];
  const COLUMN = { es: 0, fr: 1, de: 2 };
  const known = (l) => Object.prototype.hasOwnProperty.call(COLUMN, l);

  const T = {
    // ---------- the deck's own text ----------
    "Deck settings": ["Ajustes del deck", "Réglages du deck", "Deck-Einstellungen"],
    "Close": ["Cerrar", "Fermer", "Schließen"],
    "Layout": ["Diseño", "Disposition", "Layout"],
    "Language": ["Idioma", "Langue", "Sprache"],
    "Each tablet and phone keeps its own choice.": ["Cada tablet y móvil guarda su propia elección.", "Chaque tablette et téléphone garde son propre choix.", "Jedes Tablet und Handy merkt sich seine eigene Wahl."],
    "Display": ["Pantalla", "Affichage", "Anzeige"],
    "Night mode": ["Modo nocturno", "Mode nuit", "Nachtmodus"],
    "Dims the deck for a dark room.": ["Atenúa el deck para una habitación oscura.", "Assombrit le deck pour une pièce sombre.", "Dimmt das Deck für einen dunklen Raum."],
    "Large text": ["Texto grande", "Grand texte", "Große Schrift"],
    "Bigger, bolder labels, easier to read at a glance.": ["Etiquetas más grandes y gruesas, fáciles de leer de un vistazo.", "Libellés plus grands et plus gras, lisibles d'un coup d'œil.", "Größere, fettere Beschriftungen, auf einen Blick lesbar."],
    "High contrast": ["Alto contraste", "Contraste élevé", "Hoher Kontrast"],
    "Black and white with strong colours, over any theme.": ["Blanco y negro con colores intensos, sobre cualquier tema.", "Noir et blanc aux couleurs vives, avec n'importe quel thème.", "Schwarz-Weiß mit kräftigen Farben, für jedes Theme."],
    "Two-finger swipe": ["Deslizar con dos dedos", "Balayage à deux doigts", "Mit zwei Fingern wischen"],
    "Swipe sideways over a half to flip its panels. Presses then wait a moment.": ["Desliza de lado sobre una mitad para pasar sus paneles. Las pulsaciones esperan un momento.", "Balayez latéralement une moitié pour changer de panneau. Les appuis attendent alors un instant.", "Seitlich über eine Hälfte wischen, um ihre Panels zu blättern. Antippen reagiert dann etwas verzögert."],
    "Button lights": ["Luces de botones", "Voyants des boutons", "Tastenbeleuchtung"],
    "Light buttons and show ON/OFF while something is on. With Star Citizen 5.0 connected they follow the game, otherwise your taps.": ["Ilumina los botones y muestra ON/OFF mientras algo está activo. Con Star Citizen 5.0 conectado siguen al juego; si no, tus pulsaciones.", "Allume les boutons et affiche ON/OFF quand quelque chose est actif. Avec Star Citizen 5.0 connecté, ils suivent le jeu ; sinon vos appuis.", "Lässt Tasten leuchten und zeigt AN/AUS, solange etwas an ist. Mit verbundenem Star Citizen 5.0 folgen sie dem Spiel, sonst deinem Antippen."],
    "Reset button lights": ["Reiniciar luces", "Réinitialiser les voyants", "Beleuchtung zurücksetzen"],
    "Turns all lit buttons off, e.g. after a respawn or when they don't match the game.": ["Apaga todos los botones iluminados, p. ej. tras reaparecer o si no coinciden con el juego.", "Éteint tous les boutons allumés, par ex. après une réapparition ou s'ils ne correspondent plus au jeu.", "Schaltet alle leuchtenden Tasten aus, z. B. nach einem Respawn oder wenn sie nicht zum Spiel passen."],
    "Button lights reset": ["Luces reiniciadas", "Voyants réinitialisés", "Beleuchtung zurückgesetzt"],
    "Open on PC": ["Abrir en el PC", "Ouvrir sur le PC", "Am PC öffnen"],
    "Opens the site in your PC's browser.": ["Abre la web en el navegador de tu PC.", "Ouvre le site dans le navigateur de votre PC.", "Öffnet die Seite im Browser deines PCs."],
    "Theme": ["Tema", "Thème", "Theme"],
    "Ideas or problems?": ["¿Ideas o problemas?", "Des idées ou un problème ?", "Ideen oder Probleme?"],
    "Feedback & ideas on GitHub": ["Comentarios e ideas en GitHub", "Avis et idées sur GitHub", "Feedback & Ideen auf GitHub"],
    "Voice commands": ["Comandos de voz", "Commandes vocales", "Sprachbefehle"],
    "Voice commands list": ["Lista de comandos de voz", "Liste des commandes vocales", "Liste der Sprachbefehle"],
    "Hold the mic button and say one of these. Most Star Citizen controls are toggles, so \"engines on\" and \"engines off\" press the same key.": ["Mantén pulsado el micrófono y di uno de estos (en inglés). La mayoría de controles de Star Citizen alternan, así que \"engines on\" y \"engines off\" pulsan la misma tecla.", "Maintenez le micro et dites l'une de ces phrases (en anglais). La plupart des commandes de Star Citizen basculent, donc \"engines on\" et \"engines off\" appuient sur la même touche.", "Halte das Mikro gedrückt und sag einen davon (auf Englisch). Die meisten Star-Citizen-Befehle schalten um, daher drücken \"engines on\" und \"engines off\" dieselbe Taste."],
    "Search, e.g. shields": ["Buscar, p. ej. shields", "Rechercher, par ex. shields", "Suchen, z. B. shields"],
    "Hold to talk": ["Pulsa y habla", "Tenir pour parler", "Halten & sprechen"],
    "Settings": ["Ajustes", "Réglages", "Einstellungen"],
    "Fullscreen": ["Pantalla completa", "Plein écran", "Vollbild"],
    "Previous panel": ["Panel anterior", "Panneau précédent", "Vorheriges Panel"],
    "Next panel": ["Panel siguiente", "Panneau suivant", "Nächstes Panel"],
    "Turn your phone sideways": ["Gira el móvil", "Tournez votre téléphone", "Dreh dein Handy quer"],
    "Tap to continue": ["Toca para continuar", "Touchez pour continuer", "Tippen zum Fortfahren"],
    "Star Citizen control deck": ["Panel de control para Star Citizen", "Deck de commande pour Star Citizen", "Steuerdeck für Star Citizen"],
    "› HUD systems": ["› Sistemas HUD", "› Systèmes HUD", "› HUD-Systeme"],
    "› Hull profile": ["› Perfil del casco", "› Profil de coque", "› Rumpfprofil"],
    "› PC uplink": ["› Enlace con el PC", "› Liaison PC", "› PC-Verbindung"],
    "Loading layout…": ["Cargando diseño…", "Chargement de la disposition…", "Layout wird geladen…"],
    "Connecting…": ["Conectando…", "Connexion…", "Verbinde…"],
    "Connected": ["Conectado", "Connecté", "Verbunden"],
    "Reconnecting…": ["Reconectando…", "Reconnexion…", "Verbinde neu…"],
    "Not paired": ["Sin emparejar", "Non appairé", "Nicht gekoppelt"],
    "Demo": ["Demo", "Démo", "Demo"],
    "Error": ["Error", "Erreur", "Fehler"],
    "Star Citizen didn't take that right now": ["Star Citizen no lo aceptó ahora mismo", "Star Citizen ne l'a pas accepté pour l'instant", "Star Citizen hat das gerade nicht angenommen"],
    "Star Citizen not focused": ["Star Citizen no está en primer plano", "Star Citizen n'est pas au premier plan", "Star Citizen ist nicht im Vordergrund"],
    "Heard: {0}": ["Oído: {0}", "Entendu : {0}", "Gehört: {0}"],
    "Didn't catch that": ["No te he entendido", "Je n'ai pas compris", "Nicht verstanden"],
    "{0}: test mode, not opened": ["{0}: modo de prueba, no se abrió", "{0} : mode test, non ouvert", "{0}: Testmodus, nicht geöffnet"],
    "Opened {0} on the PC": ["{0} abierto en el PC", "{0} ouvert sur le PC", "{0} am PC geöffnet"],
    "With the app, this opens {0} on your PC": ["Con la app, esto abre {0} en tu PC", "Avec l'appli, ceci ouvre {0} sur votre PC", "Mit der App öffnet das {0} auf deinem PC"],
    "Voice commands work with Tablet Deck on your PC": ["Los comandos de voz funcionan con Tablet Deck en tu PC", "Les commandes vocales fonctionnent avec Tablet Deck sur votre PC", "Sprachbefehle funktionieren mit Tablet Deck auf deinem PC"],
    "Demo: taps play their animations; with the app, they press keys in Star Citizen": ["Demo: los toques muestran sus animaciones; con la app, pulsan teclas en Star Citizen", "Démo : les appuis jouent leurs animations ; avec l'appli, ils appuient sur des touches dans Star Citizen", "Demo: Antippen spielt die Animationen ab; mit der App drückt es Tasten in Star Citizen"],
    "Loading…": ["Cargando…", "Chargement…", "Lädt…"],
    "Couldn't load the list from the PC.": ["No se pudo cargar la lista desde el PC.", "Impossible de charger la liste depuis le PC.", "Die Liste konnte nicht vom PC geladen werden."],
    "Voice commands are turned off on the PC. Turn them on in the Tablet Deck window's Settings.": ["Los comandos de voz están desactivados en el PC. Actívalos en Ajustes de la ventana de Tablet Deck.", "Les commandes vocales sont désactivées sur le PC. Activez-les dans les réglages de la fenêtre Tablet Deck.", "Sprachbefehle sind am PC ausgeschaltet. Schalte sie in den Einstellungen des Tablet-Deck-Fensters ein."],
    "Voice commands can't run on this PC{0}. The Tablet Deck window shows what to do.": ["Los comandos de voz no pueden funcionar en este PC{0}. La ventana de Tablet Deck indica qué hacer.", "Les commandes vocales ne peuvent pas fonctionner sur ce PC{0}. La fenêtre Tablet Deck indique quoi faire.", "Sprachbefehle laufen auf diesem PC nicht{0}. Das Tablet-Deck-Fenster zeigt, was zu tun ist."],
    "The PC is still starting voice commands. Try again in a moment.": ["El PC aún está iniciando los comandos de voz. Inténtalo en un momento.", "Le PC démarre encore les commandes vocales. Réessayez dans un instant.", "Der PC startet die Sprachbefehle noch. Versuch es gleich noch einmal."],
    "Nothing matches that.": ["No hay coincidencias.", "Aucun résultat.", "Keine Treffer."],
    "Pair this device": ["Emparejar este dispositivo", "Appairer cet appareil", "Dieses Gerät koppeln"],
    "Open {0} on your gaming PC and type the pairing code its window shows.": ["Abre {0} en tu PC de juego y escribe el código de emparejamiento que muestra su ventana.", "Ouvrez {0} sur votre PC de jeu et saisissez le code d'appairage affiché dans sa fenêtre.", "Öffne {0} auf deinem Gaming-PC und gib den Kopplungscode aus seinem Fenster ein."],
    "Pairing code": ["Código de emparejamiento", "Code d'appairage", "Kopplungscode"],
    "e.g. 1a2b3c4d": ["p. ej. 1a2b3c4d", "par ex. 1a2b3c4d", "z. B. 1a2b3c4d"],
    "Connect": ["Conectar", "Connecter", "Verbinden"],
    "Quicker: scan the QR code in the Tablet Deck window with this device's camera.": ["Más rápido: escanea el código QR de la ventana de Tablet Deck con la cámara de este dispositivo.", "Plus rapide : scannez le code QR de la fenêtre Tablet Deck avec l'appareil photo de cet appareil.", "Schneller: Scanne den QR-Code im Tablet-Deck-Fenster mit der Kamera dieses Geräts."],
    "Too many wrong codes. Wait a minute, then try again.": ["Demasiados códigos incorrectos. Espera un minuto y vuelve a intentarlo.", "Trop de codes erronés. Attendez une minute, puis réessayez.", "Zu viele falsche Codes. Warte eine Minute und versuch es dann erneut."],
    "That code didn't match. Check the code in the Tablet Deck window on your PC and try again.": ["Ese código no coincide. Comprueba el código en la ventana de Tablet Deck de tu PC y vuelve a intentarlo.", "Ce code ne correspond pas. Vérifiez le code dans la fenêtre Tablet Deck de votre PC et réessayez.", "Der Code stimmt nicht. Prüfe den Code im Tablet-Deck-Fenster auf deinem PC und versuch es erneut."],
    "Type the pairing code first.": ["Escribe primero el código de emparejamiento.", "Saisissez d'abord le code d'appairage.", "Gib zuerst den Kopplungscode ein."],
    "Layout error ({0})": ["Error de diseño ({0})", "Erreur de disposition ({0})", "Layout-Fehler ({0})"],
    "PC's choice: {0}": ["Elección del PC: {0}", "Choix du PC : {0}", "Wahl des PCs: {0}"],
    "{0} (yours)": ["{0} (tuyo)", "{0} (le vôtre)", "{0} (deins)"],
    "Hold": ["Mantener", "Maintenir", "Halten"],
    "Long press": ["Pulsación larga", "Appui long", "Lang drücken"],

    // ---------- notepad ----------
    "Cargo notes": ["Notas de carga", "Notes de cargo", "Frachtnotizen"],
    "Pen": ["Lápiz", "Stylo", "Stift"],
    "Eraser": ["Borrador", "Gomme", "Radierer"],
    "Undo": ["Deshacer", "Annuler", "Rückgängig"],
    "Clear": ["Borrar", "Effacer", "Löschen"],
    "Clear page?": ["¿Borrar página?", "Effacer la page ?", "Seite löschen?"],
    "Previous page": ["Página anterior", "Page précédente", "Vorherige Seite"],
    "Next page": ["Página siguiente", "Page suivante", "Nächste Seite"],
    "Type": ["Escribir", "Taper", "Tippen"],
    "Draw or type here. Notes stay on this device.": ["Dibuja o escribe aquí. Las notas se quedan en este dispositivo.", "Dessinez ou tapez ici. Les notes restent sur cet appareil.", "Hier zeichnen oder tippen. Die Notizen bleiben auf diesem Gerät."],

    // ---------- theme taglines ----------
    "Classic interstellar lines": ["Líneas interestelares clásicas", "Lignes interstellaires classiques", "Klassische interstellare Linien"],
    "Built rough, flown hard": ["Construido a lo bruto, pilotado a tope", "Construit brut, piloté dur", "Rau gebaut, hart geflogen"],
    "Military precision": ["Precisión militar", "Précision militaire", "Militärische Präzision"],
    "Frontline hardware": ["Equipo de primera línea", "Matériel de première ligne", "Frontausrüstung"],
    "Luxury in the void": ["Lujo en el vacío", "Le luxe dans le vide", "Luxus im All"],
    "Industrial workhorses": ["Caballos de batalla industriales", "Bêtes de somme industrielles", "Industrielle Arbeitstiere"],
    "Open skies, big haulers": ["Cielos abiertos, grandes cargueros", "Grands espaces, gros cargos", "Weiter Himmel, große Frachter"],
    "Alien craft, merchant spirit": ["Naves alienígenas, espíritu mercante", "Vaisseaux extraterrestres, esprit marchand", "Fremde Schiffe, Händlergeist"],
    "Xi'an elegance": ["Elegancia xi'an", "Élégance xi'an", "Xi'an-Eleganz"],
    "Utility first": ["Lo práctico primero", "L'utilité d'abord", "Nutzen zuerst"],
    "Frontier newcomer": ["Recién llegado de la frontera", "Nouveau venu de la frontière", "Neuling an der Grenze"],
    "Reborn Tevarin designs": ["Diseños tevarin renacidos", "Designs tevarin renaissants", "Wiedergeborene Tevarin-Designs"],

    // ---------- layouts, tabs, panels and headers ----------
    "Mining & Salvage": ["Minería y recuperación", "Minage et récupération", "Bergbau & Bergung"],
    "Hauling & Exploration": ["Transporte y exploración", "Transport et exploration", "Transport & Erkundung"],
    "Star Citizen (tabbed grid)": ["Star Citizen (cuadrícula)", "Star Citizen (grille)", "Star Citizen (Raster)"],
    "Combat": ["Combate", "Combat", "Kampf"],
    "Landing": ["Aterrizaje", "Atterrissage", "Landung"],
    "Power": ["Energía", "Énergie", "Energie"],
    "QT/Systems": ["QT/Sistemas", "QT/Systèmes", "QT/Systeme"],
    "Operator mode": ["Modo operador", "Mode opérateur", "Bedienmodus"],
    "Operator Modes": ["Modos de operador", "Modes opérateur", "Bedienmodi"],
    "Emergency": ["Emergencia", "Urgence", "Notfall"],
    "Flight Assist": ["Asistencia de vuelo", "Assistance de vol", "Flugassistenz"],
    "Shields": ["Escudos", "Boucliers", "Schilde"],
    "Targeting": ["Objetivos", "Ciblage", "Zielerfassung"],
    "Crew/Doors": ["Tripulación/Puertas", "Équipage/Portes", "Crew/Türen"],
    "On Foot": ["A pie", "À pied", "Zu Fuß"],
    "Emotes": ["Gestos", "Emotes", "Emotes"],
    "Emotes 1": ["Gestos 1", "Emotes 1", "Emotes 1"],
    "Emotes 2": ["Gestos 2", "Emotes 2", "Emotes 2"],
    "Power/Landing": ["Energía/Aterrizaje", "Énergie/Atterrissage", "Energie/Landung"],
    "Prospector Flight": ["Prospector: vuelo", "Prospector : vol", "Prospector: Flug"],
    "Vulture Flight": ["Vulture: vuelo", "Vulture : vol", "Vulture: Flug"],
    "Modes": ["Modos", "Modes", "Modi"],
    "Targets": ["Objetivos", "Cibles", "Ziele"],
    "Crew": ["Tripulación", "Équipage", "Crew"],
    "Ship_systems": ["Sistemas_nave", "Systèmes_vaisseau", "Schiffssysteme"],
    "Power_management": ["Gestión_energía", "Gestion_énergie", "Energieverwaltung"],
    "Laser": ["Láser", "Laser", "Laser"],
    "Modules": ["Módulos", "Modules", "Module"],
    "Ship": ["Nave", "Vaisseau", "Schiff"],
    "Doors": ["Puertas", "Portes", "Türen"],
    "Landing mode": ["Modo aterrizaje", "Mode atterrissage", "Landemodus"],
    "Docking mode": ["Modo atraque", "Mode amarrage", "Andockmodus"],
    "ENABLED": ["ACTIVO", "ACTIF", "AKTIV"],
    "Max": ["Máx", "Max", "Max"],
    "Incr": ["Más", "Plus", "Mehr"],
    "Decr": ["Menos", "Moins", "Weniger"],
    "Min": ["Mín", "Min", "Min"],
    "Weapons": ["Armas", "Armes", "Waffen"],
    "Thrusters": ["Propulsores", "Propulseurs", "Triebwerke"],

    // ---------- status words ----------
    "ON": ["ON", "ON", "AN"],
    "OFF": ["OFF", "OFF", "AUS"],
    "ONLINE": ["EN LÍNEA", "EN LIGNE", "ONLINE"],
    "DEPLOYED": ["DESPLEGADO", "DÉPLOYÉ", "AUSGEFAHREN"],
    "RETRACTED": ["RETRAÍDO", "RENTRÉ", "EINGEFAHREN"],
    "DEPLOYING…": ["DESPLEGANDO…", "DÉPLOIEMENT…", "FÄHRT AUS…"],
    "RETRACTING…": ["RETRAYENDO…", "RENTRÉE…", "FÄHRT EIN…"],
    "HOLD TO ENGAGE": ["MANTÉN PARA ACTIVAR", "MAINTENIR POUR ENGAGER", "HALTEN ZUM AKTIVIEREN"],
    "SPOOLING…": ["CARGANDO…", "CHARGEMENT…", "LÄDT…"],
    "ENGAGED": ["ACTIVADO", "ENGAGÉ", "AKTIVIERT"],
    "OPEN": ["ABIERTO", "OUVERT", "OFFEN"],
    "CLOSED": ["CERRADO", "FERMÉ", "ZU"],
    "OPENING…": ["ABRIENDO…", "OUVERTURE…", "ÖFFNET…"],
    "CLOSING…": ["CERRANDO…", "FERMETURE…", "SCHLIESST…"],
    "ACQUIRING…": ["ADQUIRIENDO…", "ACQUISITION…", "ERFASSE…"],
    "LOCKED": ["BLOQUEADO", "VERROUILLÉ", "VERRIEGELT"],
    "HOLD TO ARM": ["MANTÉN PARA ARMAR", "TENIR POUR ARMER", "GEDRÜCKT HALTEN"],
    "ARMING…": ["ARMANDO…", "ARMEMENT…", "WIRD SCHARF…"],
    "ARMED": ["ARMADO", "ARMÉ", "SCHARF"],

    // ---------- button labels ----------
    "3rd Person": ["3.ª persona", "3e personne", "3. Person"],
    "Agree": ["De acuerdo", "D'accord", "Zustimmen"],
    "Angry": ["Enfadado", "En colère", "Wütend"],
    "At Ease": ["Descanso", "Repos", "Rührt euch"],
    "Attention": ["Firmes", "Garde-à-vous", "Stillgestanden"],
    "Back": ["Atrás", "Arrière", "Hinten"],
    "Beam Spacing +": ["Separación haz +", "Écart faisceaux +", "Strahlabstand +"],
    "Beam Spacing −": ["Separación haz −", "Écart faisceaux −", "Strahlabstand −"],
    "Blah": ["Bla", "Bla-bla", "Bla"],
    "Bored": ["Aburrido", "Ennuyé", "Gelangweilt"],
    "Bottom": ["Abajo", "Bas", "Unten"],
    "Bow": ["Reverencia", "Révérence", "Verbeugen"],
    "Burp": ["Eructar", "Roter", "Rülpsen"],
    "Cheer": ["Animar", "Acclamer", "Jubeln"],
    "Chicken": ["Gallina", "Poule mouillée", "Hühnchen"],
    "Clap": ["Aplaudir", "Applaudir", "Klatschen"],
    "Close All Doors": ["Cerrar todas las puertas", "Fermer toutes les portes", "Alle Türen schließen"],
    "Close Doors": ["Cerrar puertas", "Fermer les portes", "Türen schließen"],
    "Come": ["Ven", "Viens", "Komm"],
    "Contacts": ["Contactos", "Contacts", "Kontakte"],
    "Cry": ["Llorar", "Pleurer", "Weinen"],
    "Dance": ["Bailar", "Danser", "Tanzen"],
    "Decoy": ["Señuelo", "Leurre", "Täuschkörper"],
    "Disagree": ["En desacuerdo", "Pas d'accord", "Ablehnen"],
    "Docking Camera": ["Cámara de atraque", "Caméra d'amarrage", "Andockkamera"],
    "Drop Item": ["Soltar objeto", "Lâcher l'objet", "Gegenstand ablegen"],
    "Engage Auto Land": ["Aterrizaje automático", "Atterrissage auto", "Auto-Landung"],
    "Engage Quantum": ["Activar Quantum", "Engager Quantum", "Quantum aktivieren"],
    "Exit Seat": ["Salir del asiento", "Quitter le siège", "Sitz verlassen"],
    "Failure": ["Fracaso", "Échec", "Fehlschlag"],
    "Fracture Beam": ["Haz de fractura", "Rayon de fracture", "Bruchstrahl"],
    "Disintegrate Beam": ["Haz de desintegración", "Rayon de désintégration", "Zerlegestrahl"],
    "Fewer Missiles": ["Menos misiles", "Moins de missiles", "Weniger Raketen"],
    "Fire Laser": ["Disparar láser", "Tirer au laser", "Laser feuern"],
    "Flex": ["Sacar músculo", "Muscles", "Muskeln zeigen"],
    "Flight": ["Vuelo", "Vol", "Flug"],
    "Flight Mode": ["Modo vuelo", "Mode vol", "Flugmodus"],
    "Flight Ready": ["Listo para volar", "Prêt au vol", "Flugbereit"],
    "Flirt": ["Coquetear", "Flirter", "Flirten"],
    "Fracture / Extract": ["Fracturar / Extraer", "Fracturer / Extraire", "Brechen / Abbauen"],
    "Front": ["Frente", "Avant", "Vorne"],
    "G-Force Safety": ["Seguridad G", "Sécurité G", "G-Sicherung"],
    "G-Safety": ["Seguridad G", "Sécurité G", "G-Sicherung"],
    "Gasp": ["Asombro", "Stupeur", "Keuchen"],
    "Gloat": ["Regodearse", "Jubiler", "Triumphieren"],
    "Greet": ["Saludar", "Saluer", "Grüßen"],
    "Guns": ["Armas", "Canons", "Waffen"],
    "Guns Mode": ["Modo armas", "Mode canons", "Waffenmodus"],
    "Inspect Item": ["Inspeccionar objeto", "Inspecter l'objet", "Gegenstand prüfen"],
    "Inventory": ["Inventario", "Inventaire", "Inventar"],
    "Landing Gear": ["Tren de aterrizaje", "Train d'atterrissage", "Fahrwerk"],
    "Laser Power +": ["Potencia láser +", "Puissance laser +", "Laserleistung +"],
    "Laser Power −": ["Potencia láser −", "Puissance laser −", "Laserleistung −"],
    "Laugh": ["Reír", "Rire", "Lachen"],
    "Launch": ["Lanzar", "Lancer", "Abfeuern"],
    "Launch Missile": ["Lanzar misil", "Lancer un missile", "Rakete abfeuern"],
    "Launch Missile (Cinematic)": ["Lanzar misil (cinemático)", "Lancer un missile (cinématique)", "Rakete abfeuern (Kino)"],
    "Lead / Lag Pips": ["Marcas de avance", "Repères d'avance", "Vorhaltemarken"],
    "Left": ["Izquierda", "Gauche", "Links"],
    "Lights": ["Luces", "Phares", "Licht"],
    "Lock All Doors": ["Bloquear todas las puertas", "Verrouiller toutes les portes", "Alle Türen verriegeln"],
    "Lock Doors": ["Bloquear puertas", "Verrouiller les portes", "Türen verriegeln"],
    "Look Behind": ["Mirar atrás", "Regarder derrière", "Nach hinten sehen"],
    "Look Behind (hold)": ["Mirar atrás (mantener)", "Regarder derrière (maintenir)", "Nach hinten sehen (halten)"],
    "Master Mode: NAV": ["Modo maestro: NAV", "Mode maître : NAV", "Hauptmodus: NAV"],
    "Master Mode: SCM": ["Modo maestro: SCM", "Mode maître : SCM", "Hauptmodus: SCM"],
    "Master: NAV": ["Maestro: NAV", "Maître : NAV", "Haupt: NAV"],
    "Master: SCM": ["Maestro: SCM", "Maître : SCM", "Haupt: SCM"],
    "Match Speed": ["Igualar velocidad", "Aligner la vitesse", "Tempo angleichen"],
    "Match Target Speed": ["Igualar vel. objetivo", "Aligner sur la cible", "Zieltempo angleichen"],
    "Max Shields": ["Escudos máx.", "Boucliers max", "Schilde max"],
    "Max Thrusters": ["Propulsores máx.", "Propulseurs max", "Triebwerke max"],
    "Max Weapons": ["Armas máx.", "Armes max", "Waffen max"],
    "Min Shields": ["Escudos mín.", "Boucliers min", "Schilde min"],
    "Min Thrusters": ["Propulsores mín.", "Propulseurs min", "Triebwerke min"],
    "Min Weapons": ["Armas mín.", "Armes min", "Waffen min"],
    "Mining": ["Minería", "Minage", "Bergbau"],
    "Mining Mode": ["Modo minería", "Mode minage", "Bergbaumodus"],
    "Missile Mode": ["Modo misiles", "Mode missiles", "Raketenmodus"],
    "Missiles": ["Misiles", "Missiles", "Raketen"],
    "Modifier Left": ["Modificador izq.", "Modificateur gauche", "Modifikator links"],
    "Modifier Right": ["Modificador der.", "Modificateur droite", "Modifikator rechts"],
    "Module 1": ["Módulo 1", "Module 1", "Modul 1"],
    "Module 2": ["Módulo 2", "Module 2", "Modul 2"],
    "Module 3": ["Módulo 3", "Module 3", "Modul 3"],
    "Noise": ["Ruido", "Brouilleur", "Störsignal"],
    "Open All Doors": ["Abrir todas las puertas", "Ouvrir toutes les portes", "Alle Türen öffnen"],
    "Open Doors": ["Abrir puertas", "Ouvrir les portes", "Türen öffnen"],
    "Oprt Mode": ["Modo oper.", "Mode opér.", "Bedienmodus"],
    "Panic Decoys": ["Señuelos de pánico", "Leurres d'urgence", "Panik-Täuschkörper"],
    "Point": ["Señalar", "Pointer", "Zeigen"],
    "Power On/Off": ["Encender/apagar", "Marche/arrêt", "Energie an/aus"],
    "Power: Engines": ["Energía: motores", "Énergie : moteurs", "Energie: Triebwerke"],
    "Power: Reset": ["Energía: reiniciar", "Énergie : réinit.", "Energie: zurücksetzen"],
    "Power: Shields": ["Energía: escudos", "Énergie : boucliers", "Energie: Schilde"],
    "Power: Weapons": ["Energía: armas", "Énergie : armes", "Energie: Waffen"],
    "Prev Any": ["Anterior: cualquiera", "Précédent : tous", "Vorheriges: alle"],
    "Prev Any Target": ["Objetivo anterior", "Cible précédente", "Vorheriges Ziel"],
    "Prev Attacker": ["Atacante anterior", "Attaquant précédent", "Vorheriger Angreifer"],
    "Prev Friendly": ["Aliado anterior", "Allié précédent", "Vorheriger Verbündeter"],
    "Prev Hostile": ["Hostil anterior", "Hostile précédent", "Vorheriger Feind"],
    "Prev In View": ["Anterior a la vista", "Précédent en vue", "Vorheriges in Sicht"],
    "Prev Subtarget": ["Subobjetivo anterior", "Sous-cible précédente", "Vorheriges Teilziel"],
    "Quantum Jump (hold)": ["Salto Quantum (mantener)", "Saut Quantum (maintenir)", "Quantensprung (halten)"],
    "Quantum Mode": ["Modo Quantum", "Mode Quantum", "Quantum-Modus"],
    "Remote Turret 1": ["Torreta remota 1", "Tourelle distante 1", "Fernturm 1"],
    "Remote Turret 2": ["Torreta remota 2", "Tourelle distante 2", "Fernturm 2"],
    "Remote Turret 3": ["Torreta remota 3", "Tourelle distante 3", "Fernturm 3"],
    "Request Docking": ["Solicitar atraque", "Demander l'amarrage", "Andocken anfragen"],
    "Request Landing": ["Solicitar aterrizaje", "Demander l'atterrissage", "Landung anfragen"],
    "Reset": ["Reiniciar", "Réinitialiser", "Zurücksetzen"],
    "Reset All": ["Reiniciar todo", "Tout réinitialiser", "Alles zurücksetzen"],
    "Reset Limit": ["Reiniciar límite", "Réinit. limite", "Limit zurücksetzen"],
    "Reset Speed Limit": ["Reiniciar límite de velocidad", "Réinit. limite de vitesse", "Tempolimit zurücksetzen"],
    "Right": ["Derecha", "Droite", "Rechts"],
    "Rude": ["Grosero", "Grossier", "Unhöflich"],
    "Salute": ["Saludo militar", "Salut militaire", "Salutieren"],
    "Salvage": ["Recuperación", "Récupération", "Bergung"],
    "Salvage Mode": ["Modo recuperación", "Mode récupération", "Bergungsmodus"],
    "Scan Mode": ["Modo escaneo", "Mode scan", "Scanmodus"],
    "Scanning": ["Escaneo", "Scan", "Scannen"],
    "Self-D": ["Autodest.", "Autodest.", "Selbstzerst."],
    "Shields +": ["Escudos +", "Boucliers +", "Schilde +"],
    "Shields −": ["Escudos −", "Boucliers −", "Schilde −"],
    "Shields Back": ["Escudos atrás", "Boucliers arrière", "Schilde hinten"],
    "Shields Bottom": ["Escudos abajo", "Boucliers bas", "Schilde unten"],
    "Shields Front": ["Escudos frente", "Boucliers avant", "Schilde vorne"],
    "Shields Left": ["Escudos izquierda", "Boucliers gauche", "Schilde links"],
    "Shields Reset": ["Escudos: reiniciar", "Boucliers : réinit.", "Schilde zurücksetzen"],
    "Shields Right": ["Escudos derecha", "Boucliers droite", "Schilde rechts"],
    "Shields Top": ["Escudos arriba", "Boucliers haut", "Schilde oben"],
    "Sit": ["Sentarse", "S'asseoir", "Hinsetzen"],
    "Sleep": ["Dormir", "Dormir", "Schlafen"],
    "Slide to eject": ["Desliza para eyectar", "Glisser pour s'éjecter", "Schieben zum Ausstoßen"],
    "Smell": ["Oler", "Renifler", "Riechen"],
    "Speed Limiter": ["Limitador de velocidad", "Limiteur de vitesse", "Tempolimit"],
    "Speed Range +": ["Rango de velocidad +", "Plage de vitesse +", "Tempobereich +"],
    "Speed Range −": ["Rango de velocidad −", "Plage de vitesse −", "Tempobereich −"],
    "Speed Range Down": ["Bajar rango de velocidad", "Baisser la plage de vitesse", "Tempobereich runter"],
    "Speed Range Up": ["Subir rango de velocidad", "Augmenter la plage de vitesse", "Tempobereich rauf"],
    "Star Map": ["Mapa estelar", "Carte stellaire", "Sternenkarte"],
    "Switch mode": ["Cambiar modo", "Changer de mode", "Modus wechseln"],
    "Taunt": ["Provocar", "Provoquer", "Verhöhnen"],
    "Threaten": ["Amenazar", "Menacer", "Drohen"],
    "Thrusters +": ["Propulsores +", "Propulseurs +", "Triebwerke +"],
    "Thrusters −": ["Propulsores −", "Propulseurs −", "Triebwerke −"],
    "Toggle All Doors": ["Alternar todas las puertas", "Basculer toutes les portes", "Alle Türen umschalten"],
    "Toggle Doors": ["Alternar puertas", "Basculer les portes", "Türen umschalten"],
    "Toggle ESP": ["Alternar ESP", "Basculer ESP", "ESP umschalten"],
    "Toggle Flight Ready": ["Listo para volar", "Prêt au vol", "Flugbereit"],
    "Top": ["Arriba", "Haut", "Oben"],
    "Turret 1": ["Torreta 1", "Tourelle 1", "Turm 1"],
    "Turret 2": ["Torreta 2", "Tourelle 2", "Turm 2"],
    "Turret 3": ["Torreta 3", "Tourelle 3", "Turm 3"],
    "Unlock All Doors": ["Desbloquear todas las puertas", "Déverrouiller toutes les portes", "Alle Türen entriegeln"],
    "Unlock Doors": ["Desbloquear puertas", "Déverrouiller les portes", "Türen entriegeln"],
    "Wait": ["Espera", "Attends", "Warte"],
    "Walk": ["Caminar", "Marcher", "Gehen"],
    "Wave": ["Agitar la mano", "Faire signe", "Winken"],
    "Weapons +": ["Armas +", "Armes +", "Waffen +"],
    "Weapons −": ["Armas −", "Armes −", "Waffen −"],
    "Whistle": ["Silbar", "Siffler", "Pfeifen"],
  };

  // The tablet's own language if there's a translation, else English; a choice in Deck
  // settings wins and is kept per device.
  let lang = "en";
  try { lang = localStorage.getItem("lang") || ""; } catch { /* no storage: default below */ }
  if (!known(lang) && lang !== "en") lang = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (!known(lang)) lang = "en";
  document.documentElement.lang = lang;

  // Translates English text; "{0}" takes the first extra argument. Phone layouts' names end
  // in " (iPhone)", which stays after the translated name.
  function t(text, ...args) {
    let out = text;
    if (lang !== "en" && typeof text === "string") {
      const row = T[text];
      if (row) out = row[COLUMN[lang]];
      else if (text.endsWith(" (iPhone)") && T[text.slice(0, -9)]) out = `${T[text.slice(0, -9)][COLUMN[lang]]} (iPhone)`;
    }
    return args.length ? String(out).replace("{0}", args[0]) : out;
  }

  // Translates the page's fixed text (Deck settings, the intro, the voice list) outside the
  // deck itself, which is drawn with t(). The English originals are kept, so switching
  // languages again starts from them.
  const originals = new WeakMap();
  const ATTRS = ["aria-label", "placeholder", "title"];
  function apply(root = document.body) {
    const skip = (el) => el.closest && el.closest("#stage, #grid, #tabs, #cards, #layoutPick, #langPick, #pcLinkBtns, #voiceList, #toast, #title, #statusText, .js-status, .js-intro-maker, script, style");
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (skip(node.parentElement)) continue;
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node), key = original.trim();
      if (key && T[key]) node.nodeValue = original.replace(key, t(key));
      else node.nodeValue = original;
    }
    for (const el of root.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(","))) {
      if (skip(el)) continue;
      for (const a of ATTRS) {
        if (!el.hasAttribute(a)) continue;
        const key = `data-en-${a}`;
        if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(a));
        el.setAttribute(a, t(el.getAttribute(key)));
      }
    }
  }

  function set(next) {
    lang = known(next) ? next : "en";
    try { localStorage.setItem("lang", lang); } catch { /* not kept */ }
    document.documentElement.lang = lang;
  }

  window.DeckI18n = { languages: LANGUAGES, get lang() { return lang; }, set, t, apply };
})();
