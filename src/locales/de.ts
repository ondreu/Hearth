/**
 * German (Deutsch) locale.
 *
 * Typed against {@link Translations} (`typeof en`), so TypeScript flags any
 * missing or misspelled key at build time. Keys and function signatures match
 * `en.ts` exactly - only the values are translated. See `README.md` in this
 * folder for the walkthrough.
 */
import type { Translations } from "./index";

/**
 * Pluralform einer Wiederholungseinheit. `recurrence.everyMany` bekommt nur die
 * Einzahl, Deutsch braucht aber „alle 3 Tage“ neben „alle 3 Wochen“. Endet die
 * Einheit auf „e“, wird ein „n“ angehängt, sonst ein „e“.
 */
const pluralUnit = (unit: string) => (unit.endsWith("e") ? `${unit}n` : `${unit}e`);

/**
 * Adverbform für `recurrence.everyOne`. „Wiederholt sich pro Tag“ wäre eine
 * Häufigkeit, gemeint ist ein Abstand: „Wiederholt sich täglich“. Für
 * Frequenzen außerhalb der vier bekannten bleibt es beim bisherigen „pro“.
 */
const ADVERB_UNIT: Record<string, string> = {
	Tag: "täglich",
	Woche: "wöchentlich",
	Monat: "monatlich",
	Jahr: "jährlich",
};

export const de: Translations = {
	// ---- Befehle (Befehlspalette) und Menüband ---------------------------
	commands: {
		openHome: "Home-Dashboard öffnen",
		focusSearch: "Board-Suche fokussieren",
		newNote: "Neue Notiz erstellen (Standardspeicherort)",
		newDrawing: "Neue Excalidraw-Zeichnung erstellen",
		recordVoice: "Sprachaufnahme starten/stoppen",
		openDailyNote: "Heutige Tagesnotiz öffnen",
		runSetup: "Hearth einrichten (Ersteinrichtungs-Assistent)",
		searchTips: "Suchtipps anzeigen",
		switchDashboard: (n: number) => `Zu Dashboard ${n} wechseln`,
		openDashboard: (n: number) => `Dashboard ${n} öffnen`,
		nextDashboard: "Nächstes Dashboard",
		previousDashboard: "Vorheriges Dashboard",
	},
	ribbon: {
		openHome: "Hearth-Home öffnen",
	},

	// ---- Hinweise (kurze Mitteilungen) ------------------------------------
	notices: {
		couldNotCreateNote: "Hearth: Neue Notiz konnte nicht erstellt werden.",
		operonTaskMissing:
			"Hearth: Die Notiz zu dieser Operon-Aufgabe ist nicht mehr im Vault.",
		operonRechecked: "Hearth: Operon-Verbindung erneut geprüft.",
		operonWriteFailed: (reason: string) => `Hearth: Operon hat die Änderung abgelehnt - ${reason}`,
		/** Ein abgelehntes Erstellen, mit der Operon-Einstellung, die das Ziel bestimmt hat -
		 * der Fehler allein nennt ein konfiguriertes Ziel, ohne zu sagen, welches. */
		operonCreateFailed: (reason: string, where: string) =>
			`Hearth: Operon hat das Erstellen der Aufgabe abgelehnt - ${reason} ${where} ` +
			"Ändere es in Operons Einstellungen oder wähle ein anderes Ziel unter „Neue Aufgaben“ " +
			"in den Einstellungen dieser Karte.",
		/** Die Änderung könnte angekommen sein. Hearth hat seinen einen zulässigen
		 * Wiederherstellungsversuch bereits verbraucht, daher lautet die ehrliche Meldung „unbekannt“, nicht „fehlgeschlagen“ -
		 * und niemals ein Angebot zum Wiederholen, das die Änderung doppelt anwenden könnte. */
		operonWriteUnknown: (reason: string) =>
			`Hearth: Operon konnte nicht bestätigen, ob die Änderung übernommen wurde (${reason}). ` +
			"Die Karte wurde neu eingelesen - prüfe die Aufgabe, bevor du es erneut versuchst.",
		enableExcalidraw:
			"Hearth: Aktiviere das Excalidraw-Plugin, um Zeichnungen zu erstellen.",
		excalidrawCommandMissing:
			"Hearth: Excalidraws Befehl „neue Zeichnung“ wurde nicht gefunden.",
		enableAudioRecorder: "Hearth: Aktiviere das Kern-Plugin Diktiergerät.",
		couldNotRecordVoice: "Hearth: Sprachaufnahme konnte nicht gestartet werden.",
		enableDailyNotes: "Hearth: Aktiviere das Kern-Plugin Tägliche Notizen.",
		couldNotOpenDaily: "Hearth: Heutige Tagesnotiz konnte nicht geöffnet werden.",
		couldNotOpenPeriodic: "Hearth: Periodic Notes konnte diese Notiz nicht erstellen.",
		couldNotCreateJournalNote: "Hearth: Journals konnte diese Notiz nicht erstellen.",
		commandNotFound: (id: string) => `Hearth: Befehl nicht gefunden: ${id}`,
		couldNotCreateNoteForDay: (day: string) =>
			`Hearth: Notiz für ${day} konnte nicht erstellt werden.`,
		couldNotCreateEventNote: "Hearth: Notiz für dieses Ereignis konnte nicht erstellt werden.",
		taskNotesCreateFailed: "Hearth: TaskNotes: „Neue Aufgabe erstellen“ konnte nicht ausgeführt werden.",
		tasksPluginCreateFailed: "Hearth: Der Erstellen-Dialog des Tasks-Plugins konnte nicht geöffnet werden.",
		tasksPluginNoTarget: "Hearth: Lege in den Karteneinstellungen fest, wohin neue Aufgaben kommen.",
		tasksPluginNoDailyNotes:
			"Hearth: Aktiviere das Kern-Plugin „Tägliche Notizen“ oder wähle in den Karteneinstellungen eine Notiz für neue Aufgaben.",
		tasksPluginNoteMissing: (path: string) =>
			`Hearth: Keine Notiz unter „${path}“ für neue Aufgaben — wähle in den Karteneinstellungen eine andere.`,
		taskChangedOnDisk: "Hearth: Diese Aufgabe hat sich auf dem Datenträger geändert - aktualisiert.",
		couldNotOpenTaskNote: "Hearth: Notiz dieser Aufgabe konnte nicht geöffnet werden.",
		couldNotUpdateTaskStatus: "Hearth: Aufgabenstatus konnte nicht aktualisiert werden.",
		couldNotCompleteRecurring:
			"Hearth: Wiederkehrende Aufgabeninstanz konnte nicht als erledigt markiert werden.",
		couldNotUndoRecurring:
			"Hearth: Erledigung der wiederkehrenden Aufgabe konnte nicht rückgängig gemacht werden.",
		couldNotAddKanbanCard: "Hearth: Karte konnte nicht zum Kanban-Board hinzugefügt werden.",
		couldNotConvertCard: "Hearth: Karte konnte nicht in eine Notiz umgewandelt werden.",
		templaterNoTemplate: (path: string) =>
			`Hearth: Vorlage nicht gefunden: ${path}`,
		templaterFailed: (name: string) =>
			`Hearth: Templater hat aus ${name} keine Notiz erstellt.`,
		templaterCreated: (path: string) => `Hearth: ${path} erstellt`,
		newNoteTemplaterMissing:
			"Hearth: Die Schaltfläche „Neue Notiz“ nutzt eine Templater-Vorlage, aber " +
			"Templater ist nicht aktiviert - es wird stattdessen eine leere Notiz erstellt.",
		exported: "Hearth: Exportiert.",
		layoutExported: "Hearth: Layout exportiert.",
		layoutImported: "Hearth: Layout importiert.",
		layoutImportError: (error: string) => `Hearth: ${error}`,
		exportedToVault: (file: string) =>
			`Hearth: ${file} im Stammordner deines Vaults gespeichert.`,
		exportFailed: "Hearth: Exportdatei konnte nicht gespeichert werden.",
		cardCopied: "Karte ins Dashboard kopiert.",
	},

	// ---- Die Startansicht -------------------------------------------------
	view: {
		displayName: "Start",
	},

	// ---- Kopfzeile / Suchleiste -------------------------------------------
	header: {
		newNote: "Neue Notiz",
		newNoteAria: "Neue Notiz erstellen",
		searchOnline: "Online suchen",
		searchOnlineAria: "Das Web nach der aktuellen Suchanfrage durchsuchen",
		searchOnlinePickAria: "Suchmaschine wählen",
		searchEngineDefault: (name: string) => `${name} (Standard)`,
	},
	search: {
		placeholder: "Vault durchsuchen",
		noMatches: "Keine Treffer",
		noMatchingCommands: "Keine passenden Befehle",
		tips: {
			title: "Was die Suchleiste kann",
			intro: "Tippe eines davon in eine Hearth-Suchleiste.",
			introTry: "Klicke auf ein Beispiel, um es auszuprobieren.",
			findHeading: "Notizen finden",
			answersHeading: "Sofortantworten",
			off: "Aus",
			settingsHint:
				"Antworten schaltest du unter Einstellungen → Suche ein oder aus, pro Board in dessen Einstellungen oder pro Suchleisten-Karte.",
			tryAria: (example: string) => `„${example}“ ausprobieren`,
			openRow: "Suchtipps",
			openRowDesc: "Alles, was die Suchleiste kann",
			newHint: "Neu: Die Suchleiste beantwortet Fragen",
			newHintDesc: "Rechnungen, Währungen, Aktien, Wetter, Wikipedia und mehr — sieh dir an, was sie kann",
			dismiss: "Ausblenden",
			find: {
				name: {
					title: "Namen und Pfade",
					desc: "Beliebiger Text findet Notizen, Dateien und Ordner nach Namen, auch mit ausgelassenen Buchstaben.",
					examples: ["besprechung", "proj/notizen"],
				},
				tag: { title: "Tags", desc: "Beginne mit #, um Notizen nach Tag zu finden.", examples: ["#projekt"] },
				property: {
					title: "Eigenschaften",
					desc: "schlüssel:wert findet Notizen nach einer Frontmatter-Eigenschaft.",
					examples: ["status:done", "autor:ada"],
				},
				command: {
					title: "Befehle",
					desc: "Beginne mit >, um einen Befehl auszuführen.",
					examples: [">tägliche Notiz", ">umschalten"],
				},
			},
			features: {
				calc: {
					title: "Rechner",
					desc: "Rechnungen, Prozente, Einheiten und Zahlensysteme. Mit = erzwingen.",
					examples: ["1+1", "20% of 150", "10 km nach mi", "FF hex to decimal"],
				},
				currency: {
					title: "Währungen",
					desc: "Umrechnen mit aktuellen Kursen, mit Chart des Paares.",
					examples: ["20 CZK in EUR", "100 CHF nach EUR", "eur/usd"],
				},
				market: {
					title: "Aktien, Fonds und Krypto",
					desc: "Aktueller Kurs und Chart. Mit $ oder einem Wort wie Aktie oder Kurs.",
					examples: ["$SAP", "Siemens Aktie", "Kurs Allianz"],
				},
				weather: {
					title: "Wetter",
					desc: "Das Wetter jetzt und in den nächsten Tagen, überall.",
					examples: ["Wetter Berlin", "Wetter in München"],
				},
				wiki: {
					title: "Wikipedia",
					desc: "Die Zusammenfassung eines Artikels. Mit :en, :fr… wählst du die Sprache.",
					examples: ["wiki Alan Turing", "wiki:en Berlin"],
				},
				chance: {
					title: "Münze, Würfel und Zufallszahlen",
					desc: "Enter zieht neu.",
					examples: ["Münzwurf", "würfel 2d6", "Zufallszahl 1-10"],
				},
				date: {
					title: "Daten",
					desc: "Tage zählen und mit Daten rechnen.",
					examples: ["Tage bis 2026-12-24", "heute + 45 Tage", "nächsten Freitag"],
				},
				time: {
					title: "Uhrzeit anderswo",
					desc: "Die Uhrzeit in einer Stadt und wie weit sie vor- oder nachgeht.",
					examples: ["Zeit in Tokio", "wie spät ist es in New York"],
				},
			},
		},
		instant: {
			copyHint: "Enter zum Kopieren",
			openHint: "Enter für Details",
			copied: (value: string) => `${value} kopiert`,
			copyFailed: "Kopieren in die Zwischenablage fehlgeschlagen",
			loading: "Lädt…",
			invalid: "Kein gültiger Ausdruck",
			noQuote: (query: string) => `Keine Marktdaten für „${query}“`,
			externalOff: "Externe Aufrufe sind in den Hearth-Einstellungen deaktiviert",
			rate: (from: string, rate: string, to: string) => `1 ${from} = ${rate} ${to}`,
			days: (n: number) => (Math.abs(n) === 1 ? `${n} Tag` : `${n} Tage`),
			today: "Heute",
			inDays: (n: number) => (n === 1 ? "Morgen" : `In ${n} Tagen`),
			daysAgo: (n: number) => (n === 1 ? "Gestern" : `Vor ${n} Tagen`),
			week: (n: number) => `KW ${n}`,
			sameTime: "Gleiche Zeit wie hier",
			offset: (hours: string) => `${hours} h gegenüber hier`,
			noPlace: (place: string) => `Kein Ort namens „${place}“ gefunden`,
			noArticle: (query: string) => `Kein Wikipedia-Artikel zu „${query}“`,
			heads: "Kopf",
			tails: "Zahl",
			coin: "Münzwurf",
			between: (min: string, max: string) => `Zufallszahl von ${min} bis ${max}`,
			againHint: "Enter für einen neuen Wurf",
		},
	},

	// ---- Gemeinsamer Bestätigungsdialog -----------------------------------------
	confirm: {
		confirm: "Bestätigen",
		cancel: "Abbrechen",
		ok: "OK",
	},

	// ---- Dialog „Was gibt's Neues“ (Versionshinweise) -----------------------------
	whatsNew: {
		title: "Was gibt's Neues in Hearth",
		intro: "Danke fürs Aktualisieren! Hier steht, was sich seit dem letzten Mal geändert hat.",
		/** Wird statt {@link intro} angezeigt, wenn es anklickbare Überschriften gibt. */
		introHint:
			"Danke fürs Aktualisieren! Hier steht, was sich seit dem letzten Mal geändert hat - " +
			"klicke eine Zeile an, um die Details zu lesen.",
		close: "Verstanden",
		footer: "Alle Details stehen in der README des Plugins.",
		/** Die Gruppenbezeichnungen für Hinzugefügt / Geändert / Behoben. */
		kinds: {
			added: "Neu",
			changed: "Geändert",
			fixed: "Behoben",
			removed: "Entfernt",
			deprecated: "Veraltet",
			security: "Sicherheit",
			other: "Sonstiges",
		},
		filterPlaceholder: "Änderungen filtern…",
		expandAll: "Alle ausklappen",
		collapseAll: "Alle einklappen",
		noMatches: (query: string) => `Hier erwähnt nichts „${query}“.`,
		/** Tooltip für den Vergleichs-/Release-Link einer Version. */
		releaseNotes: (version: string) => `Versionshinweise zu ${version} auf GitHub`,
		/** Beschriftung für die Kopfzeile, die eine Version einklappt. */
		releaseToggle: (version: string) => `Anzeigen oder ausblenden, was sich in ${version} geändert hat`,
		/** Tooltip für den Link `#123` neben einer Änderung. */
		issue: (n: string) => `Issue #${n} auf GitHub`,
	},
	// ---- Einrichtungsassistent beim ersten Start ----------------------------------------
	setup: {
		/** Kurze Bezeichnungen auf der Fortschrittsleiste. */
		stepNames: {
			purpose: "Wofür",
			look: "Aussehen",
			finish: "Dein Board",
		},
		/** Die Überschrift oben auf jedem Schritt. */
		stepTitles: {
			purpose: "Wofür nutzt du deinen Vault?",
			look: "Wähle ein Aussehen",
			finish: "Das ist dein Startbildschirm",
		},
		/** Die Zeile unter jeder Überschrift. */
		stepDescs: {
			purpose:
				"Wähle so viele du willst, Hearth sucht die Karten aus. Drei kurze Schritte, " +
				"und alles lässt sich später ändern.",
			look: "Für das Board, das gerade entsteht. Jedes andere Board behält sein Aussehen.",
			finish: "Es wurde noch nichts geändert. Das hier wird erstellt.",
		},
		nav: {
			back: "Zurück",
			next: "Weiter",
			finish: "Mein Dashboard erstellen",
			skip: "Einrichtung überspringen",
		},
		vault: {
			title: "Titel",
			titleDesc: "Wird groß oben auf dem Dashboard angezeigt.",
			showTitle: "Titel anzeigen",
			showTitleDesc: "Ausschalten für ein Board ganz ohne Überschrift.",
			titleIcon: "Titel-Symbol",
			titleIconDesc:
				"Ein Emoji, ein paar Zeichen, eine Lucide-Symbol-ID, ein Vault-Bildpfad oder " +
				"eine Bild-URL, neben dem Titel angezeigt. Leer lassen für den Hearth-Kristall.",
			themeColor: "Akzentfarbe des Themes übernehmen",
			themeColorDesc: "Welche Teile des Board-Brandings die Farbe deines Themes übernehmen.",
			themeColorOptions: {
				none: "Weder noch",
				icon: "Das Symbol",
				title: "Der Titel",
				both: "Beides",
			},
			showSearch: "Suchleiste anzeigen",
			showSearchDesc: "Das Such- und Befehlsfeld unter dem Titel.",
		},
		look: {
			designHeading: "Design",
			designNote: "Diese Wahl gilt für ganz Hearth, nicht nur für dieses Dashboard. Jederzeit änderbar unter Einstellungen → Hearth → Erscheinungsbild.",
			terminalNote: "Der Terminalmodus gilt für ganz Hearth und jedes Dashboard. Er zeichnet weder Hintergrundbild noch Kartenflächen, hier gibt es also nichts weiter zu wählen. Er ist experimentell: Unter Einstellungen → Hearth → Erscheinungsbild jederzeit ausschaltbar, und die Dashboards kehren im Design darunter zurück.",
			surfaceHeading: "Karten",
			backgroundHeading: "Hintergrund",
			color: "Farbe",
			colorDesc: "Die flache Farbe hinter dem Board.",
			weatherDesc:
				"Ein Live-Himmel für einen Ort oder eine fest angepinnte Bedingung. Wähle unten, " +
				"woher er kommt.",
			layout: "Wohin der Hintergrund kommt",
			layoutDesc:
				"Hinter das ganze Board oder als Bannerstreifen oben, mit deinen " +
				"Karten auf der eigenen Oberfläche des Themes darunter.",
			layoutFull: "Hinter allem",
			layoutBanner: "Ein Banner oben",
			spacing: "Abstände",
			spacingDesc:
				"Wie viel Abstand das Board um seine Karten und an den Seitenrändern " +
				"lässt.",
		},
		surfaces: {
			glass: {
				icon: "layers",
				name: "Mattiert",
				desc: "Durchscheinende Karten mit weicher Unschärfe des Hintergrunds dahinter.",
			},
			solid: {
				icon: "square",
				name: "Deckend",
				desc: "Undurchsichtige Flächen. Am besten lesbar über einem unruhigen Foto.",
			},
			minimal: {
				icon: "minus",
				name: "Minimal",
				desc: "Gar keine Kartenoberfläche - Inhalt schwebt auf dem Hintergrund.",
			},
		},
		designs: {
			classic: {
				icon: "square",
				name: "Klassisch",
				desc: "Hearth, wie es immer aussah: ruhige Flächen, feine Rahmen.",
			},
			expressive: {
				icon: "shapes",
				name: "Expressive",
				desc: "Material 3 Expressive für ganz Hearth — Karten, Schaltflächen, Menüs, Dialoge und Einstellungen — in Tönen deiner Akzentfarbe.",
			},
			terminal: {
				icon: "terminal",
				name: "Terminal",
				desc: "Jedes Dashboard als Text, in einem Zeichenraster mit gezeichneten Kartenrahmen und Tasten für alles. Experimentell: manche Karten erscheinen noch als Bild.",
			},
		},
		backgrounds: {
			default: {
				icon: "image",
				name: "Hearth-Hintergrundbild",
				desc: "Von Hearth gezeichnete Hügel, bei Tag oder Nacht passend zu deinem Theme.",
			},
			harbour: {
				icon: "anchor",
				name: "Eine Hafenstadt",
				desc: "Ein Leuchtturm, Boote und Häuser am Hang, in flachen Expressive-Formen in deiner Akzentfarbe gezeichnet.",
			},
			weather: {
				icon: "cloud-sun",
				name: "Live-Himmel",
				desc: "Ein Himmel aus dem Wetter an deinem Standort - oder einer, den du anpinnst.",
			},
			color: {
				icon: "paintbrush",
				name: "Eine flache Farbe",
				desc: "Eine Farbe, kein Bild. Die leichteste Option überhaupt.",
			},
			none: {
				icon: "ban",
				name: "Keiner",
				desc: "Der eigene Hintergrund deines Themes, unverändert.",
			},
		},
		purposes: {
			daily: {
				name: "Tägliche Notizen & Tagebuch",
				desc: "Die heutige Notiz im Mittelpunkt, mit einem Kalender zum Wechseln zwischen Tagen.",
			},
			tasks: {
				name: "Aufgaben & To-dos",
				desc: "Eine Aufgabenliste, aus deinen Checkboxen oder aus einem Aufgaben-Plugin gelesen.",
			},
			planning: {
				name: "Planung & Kalender",
				desc: "Ein vollständiger Monats-/Wochen-/Tages-Kalender, einschließlich abonnierter Feeds.",
			},
			browsing: {
				name: "Meine Notizen finden",
				desc: "Was du zuletzt bearbeitet hast, plus ein Regal mit Favoriten.",
			},
			capture: {
				name: "Schnelles Erfassen & Starten",
				desc: "Eine Reihe Schnellaktionen: neue Notiz, Suche, die Befehlspalette.",
			},
			insights: {
				name: "Vault-Statistiken",
				desc: "Wie groß der Vault ist und wie aktiv du warst.",
			},
			reading: {
				name: "Lesen & Feeds",
				desc: "Eine RSS-Karte für eine Seite, der du folgst.",
			},
			ambience: {
				name: "Ein bisschen Leben",
				desc: "Das Wetter bei dir und ein kleines Haustier, das auf deinem Board lebt.",
			},
		},
		purpose: {
			count: (n: number) =>
				n === 1 ? "Das ist bisher 1 Karte." : `Das sind bisher ${n} Karten.`,
			integrationsHeading: "In deinem Vault gefunden",
			feed: "Feed zum Folgen",
			feedDesc: "Die RSS- oder Atom-Adresse einer Seite, die du liest. Weitere kannst du auf der Karte ergänzen.",
			feedMissing: "Gib eine Feed-Adresse ein, dann kommt die Lesen-Karte aufs Board.",
			weatherPlace: "Wetter für",
			weatherMissing: "Wähle einen Ort, dann kommt die Wetter-Karte aufs Board.",
		},
		integrations: {
			lead:
				"Jedes, das Hearth hier einschaltet, fügt diesem Board eine Karte hinzu, für dich eingerichtet - " +
				"im anderen Plugin wird nichts installiert oder geändert, und nichts " +
				"außerhalb dieses Dashboards wird berührt.",
			recommended: "Empfohlen",
			effects: {
				tasknotes:
					"Fügt eine Aufgaben-Karte hinzu, die deine TaskNotes-Aufgaben liest, mit den Feldnamen und " +
					"Erledigt-Status aus TaskNotes, auf der Karte selbst gespeichert.",
				kanban: "Fügt eine Aufgaben-Karte hinzu, die dein Kanban-Board als Spalten zeigt, zwischen denen du ziehen kannst.",
				dataview: "Fügt eine Dataview-Karte hinzu, mit einer Beispielabfrage, die du bearbeiten kannst.",
				datacore: "Fügt eine Datacore-Karte für eine Abfrage hinzu.",
				templater:
					"Fügt eine Karte mit Schaltflächen hinzu - eine pro vorhandener Vorlage - die per Klick eine " +
					"Notiz daraus erstellt.",
				git: "Fügt eine Git-Karte hinzu, die den Status deines Repositorys zeigt, mit Commit- und Sync-Schaltflächen.",
				operon:
					"Fügt eine Operon-Aufgaben-Karte hinzu, gelesen über Operons Developer API. " +
					"Beim ersten Laden der Karte wirst du gebeten, Hearth in Operons eigenen Einstellungen zu bestätigen; " +
					"bis dahin zeigt sie, worauf sie wartet.",
				bases: "Fügt eine Karte hinzu, die eine Base aus deinem Vault einbettet.",
				dailyNotes: "Fügt eine Karte hinzu, die die heutige Tagesnotiz zeigt, direkt bearbeitbar.",
				bookmarks: "Fügt eine Karte hinzu, die deine Lesezeichen auflistet.",
			},
			taskNotesTitle: "Aus deinen TaskNotes-Einstellungen gelesen, auf diese Karte",
			taskNotesStatus: "Statusfeld",
			taskNotesDue: "Fälligkeitsfeld",
			taskNotesPriority: "Prioritätsfeld",
			taskNotesDone: "Zählt als erledigt",
			taskNotesDoneNone: "keins definiert - Hearth nutzt „done“",
		},
		finish: {
			empty:
				"Es wurden keine Karten ausgewählt. Du kannst trotzdem fertigstellen - das Board bleibt leer und " +
				"du kannst Karten über die Schaltfläche Anordnen des Dashboards hinzufügen.",
			target: "Wohin dieses Board kommt",
			targetDesc:
				"Ersetze das Dashboard, auf dem du bist, oder füge dieses als neues hinzu, zu dem du wechseln kannst.",
			targetReplace: "Mein aktuelles Dashboard ersetzen",
			targetNew: "Als neues Dashboard hinzufügen",
			targetForcedNew:
				"Dies wird als neues Dashboard hinzugefügt. Jedes Board, das du schon hast, bleibt " +
				"genau wie es ist - nichts wird ersetzt oder entfernt.",
			name: "Dashboard-Name",
			nameDesc: "Wird im Dashboard-Wechsler angezeigt.",
			/** Ausgangsname für das neue Dashboard; nummeriert, falls schon vergeben. */
			defaultName: "Start",
			calloutTitle: "Ein Startpunkt, keine Vorgabe",
			calloutHint:
				"Jede Karte lässt sich mit Anordnen (oben rechts auf dem Board) verschieben, " +
				"in der Größe ändern, neu einrichten oder entfernen; Einstellungen → Hearth enthält " +
				"den Rest. Du kannst diesen Assistenten jederzeit über Einstellungen → Über erneut ausführen.",
			clock: "Uhr",
			clockDesc: "Eine kleine Uhr mit Begrüßung oben in der Seitenspalte.",
			more: "Titel und Kopfzeile",
			why: "Warum diese Karten",
		},
		plan: {
			/** Ersatznamen für geplante Karten ohne eigenen Titel. */
			names: {
				clock: "Uhr & Begrüßung",
				daily: "Heutige Notiz",
				tasks: "Aufgaben",
				schedule: "Kalender",
				calendar: "Mini-Kalender",
				recent: "Zuletzt verwendete Dateien",
				favorites: "Favoriten",
				bookmarks: "Lesezeichen",
				links: "Links",
				stats: "Vault-Statistiken",
				heatmap: "Aktivität",
				rss: "Lesen",
				weather: "Wetter",
				pet: "Haustier",
				dataview: "Dataview",
				datacore: "Datacore",
				git: "Git",
				base: "Base",
			},
			/** Die vorbelegten Schaltflächen der Schnellaktionen-Karte. */
			actions: {
				newNote: "Neue Notiz",
				today: "Heutige Notiz",
				switcher: "Schnellwechsler",
				search: "Suche",
				palette: "Befehle",
			},
			/** Warum jede Karte auf dem Board ist, daneben in der Überprüfungsliste angezeigt. */
			reasons: {
				clock: "Du wolltest eine Uhr",
				daily: "Tägliche Notizen & Tagebuch",
				dailyNotes: "Tägliche Notizen sind aktiviert",
				tasks: "Aufgaben & To-dos",
				tasknotes: "Für TaskNotes eingerichtet",
				kanban: "Liest dein Kanban-Board",
				planning: "Planung & Kalender",
				browsing: "Meine Notizen finden",
				bookmarks: "Lesezeichen sind aktiviert",
				capture: "Schnelles Erfassen & Starten",
				insights: "Vault-Statistiken",
				reading: "Lesen & Feeds",
				ambience: "Ein bisschen Leben",
				dataview: "Dataview ist installiert",
				datacore: "Datacore ist installiert",
				templater: "Templater-Vorlagen wurden gefunden",
				git: "Git ist installiert",
				operon: "Operons Developer API ist verfügbar",
				bases: "Eine Base wurde in deinem Vault gefunden",
			},
		},
		notice: {
			done: (n: number) =>
				n === 1
					? "Hearth: dein Dashboard ist bereit - 1 Karte hinzugefügt."
					: `Hearth: dein Dashboard ist bereit - ${n} Karten hinzugefügt.`,
		},
	},
	// ---- Dateiauswahl --------------------------------------------------
	pickers: {
		fileToEmbed: "Datei zum Einbetten wählen…",
		command: "Befehl wählen…",
		noteToFavorite: "Notiz zum Favorisieren wählen…",
		folder: "Ordner wählen…",
		image: "Bild wählen…",
		icon: "Lucide-Icons suchen…",
		iconPlaceholder: "Lucide-Icon-ID",
		iconBrowse: "Lucide-Icons durchsuchen",
		iconClear: "Icon entfernen",
		titleIconPlaceholder: "Icon-ID, Emoji, Bildpfad oder URL",
		titleIconBrowseImage: "Bild aus dem Vault wählen",
	},

	// ---- Dashboard-Werkzeugleiste & Kartensteuerung -----------------------------
	cardPane: {
		missing: "Diese Karte existiert nicht mehr.",
		choose: "Andere Karte wählen",
		choosePlaceholder: "Karte wählen…",
		settings: "Karteneinstellungen",
		close: "Diesen Bereich schließen",
	},
	dashboard: {
		addCard: "Karte hinzufügen",
		addCardAria: "Eine Karte zum Dashboard hinzufügen",
		dashboardSettings: "Dashboard-Einstellungen",
		dashboardSettingsAria: "Einstellungen für dieses Dashboard öffnen",
		showTitles: "Titel anzeigen",
		hideTitles: "Titel ausblenden",
		showCardHeaders: "Kartenkopfzeilen anzeigen",
		hideCardHeaders: "Kartenkopfzeilen ausblenden",
		doneArranging: "Anordnen beenden",
		finishArranging: "Anordnen der Karten beenden",
		moveResize: "Karten verschieben & Größe ändern",
		cardSettings: "Karten-Einstellungen",
		removeCard: "Karte entfernen",
		removeCardTitle: "Karte entfernen?",
		removeCardMessage: (name: string) => `„${name}“ aus dem Dashboard entfernen?`,
		removeCardConfirm: "Entfernen",
		thisCard: "diese Karte",
		expandCard: "Karte erweitern",
		collapseCard: "Karte einklappen",
		phonePreview: "Vorschau in Telefonbreite",
		phonePreviewOff: "Telefonvorschau verlassen",
		moveCardUp: "Karte nach oben verschieben",
		moveCardDown: "Karte nach unten verschieben",
		hideOnNarrow: "Auf schmalem Board ausblenden",
		showOnNarrow: "Auf schmalem Board anzeigen",
	},

	// ---- Dashboard-Wechsler & Einstellungen pro Dashboard -------------------
	dashboards: {
		newDashboard: "Neues Dashboard",
		defaultName: (n: number) => `Dashboard ${n}`,
		copySuffix: (name: string) => `${name} Kopie`,
		fallbackName: "Dashboard",
		menu: {
			settings: "Dashboard-Einstellungen…",
			duplicate: "Duplizieren",
			exportBoard: "Dashboard exportieren…",
			importBoard: "Dashboard importieren…",
			delete: "Löschen",
		},
		deleteTitle: "Dashboard löschen?",
		deleteMessage: (name: string, count: number) =>
			`„${name}“ und seine ${count} Karte(n) löschen? Dies kann nicht rückgängig gemacht werden.`,
		deleteConfirm: "Löschen",
		modal: {
			title: "Dashboard-Einstellungen",
			deleteDashboard: "Dashboard löschen",
			/** Reiter oben im Fenster der Dashboard-Einstellungen. */
			tabs: {
				general: "Allgemein",
				plugin: "Plugin-Ansicht",
				single: "Karte",
				header: "Kopfzeile",
				layout: "Layout",
				style: "Stil",
				background: "Hintergrund",
			},
			name: "Name",
			mode: "Dashboard-Typ",
			modeDesc:
				"Ein Board aus Hearth-Karten, eine einzelne Hearth-Karte über das ganze Board oder das ganze Board für die Ansicht eines Plugins. Beim Wechsel des Typs bleiben die Karten dieses Boards erhalten — wechsle zurück und sie sind wieder da.",
			modeOptions: {
				cards: "Karten",
				single: "Einzelne Karte",
				plugin: "Plugin-Ansicht",
			},
			modePickViewHint:
				"Dieses Board hat noch keine Ansicht - wähle eine auf dem Reiter „Plugin-Ansicht“.",
			modePickCardHint: "Dieses Board hat noch keine Karte — füge im Tab „Karte“ eine hinzu.",
			singleCard: "Karte",
			singleCardDesc:
				"Welche Karte dieses Boards es ausfüllt. Die anderen bleiben auf dem Board und kommen zurück, wenn es wieder auf Karten umgestellt wird.",
			singleCardEdit: "Karte bearbeiten",
			singleCardAdd: "Neue Karte hinzufügen",
			pluginViewType: "Ansicht",
			pluginViewTypeDesc:
				"Welche registrierte Ansicht dieses Board füllt. Die Liste enthält jede Ansicht, die die App gerade hat, und folgt daher den aktivierten Plugins.",
			pluginViewTypeNone: "Ansicht wählen…",
			pluginViewFile: "Datei",
			pluginViewFileDesc:
				"Öffne die Ansicht mit einer bestimmten Datei - einem Canvas, einer Excalidraw-Zeichnung. Leer lassen, um die Ansicht eigenständig zu hosten.",
			pluginViewFileRequiredDesc:
				"Diese Ansicht braucht eine Datei zur Anzeige. Wähle die Notiz, das PDF oder Bild, das dieses Board öffnet.",
			pluginViewHideHeader: "Eigenen Header der Ansicht ausblenden",
			pluginViewHideHeaderDesc:
				"Entfernt Breadcrumbs, Zurück-/Vorwärts-Pfeile und Kebab-Menü der gehosteten Ansicht. Ihre eigenen Werkzeugleisten und Reiter bleiben unverändert.",
			pluginViewKeepMounted: "Im Hintergrund weiterlaufen",
			pluginViewKeepMountedDesc:
				"Bleibt geladen, während ein anderes Dashboard angezeigt wird, sodass die Rückkehr sofort geht statt neu zu laden. Schalte es für ein schweres Plugin aus, das du lieber nicht laufen lassen willst. Es werden immer nur wenige Boards gleichzeitig geladen gehalten.",
			pluginViewFocusable: "Ansicht darf Fokus übernehmen (experimentell)",
			pluginViewFocusableDesc:
				"Macht dies zum aktiven Bereich, während du darin arbeitest, damit die eigenen Befehle und Hotkeys des Plugins ihn finden. Obsidian öffnet Notizen ebenfalls im aktiven Bereich, daher kann ein angeklickter Link die Ansicht ersetzen, bis du das Board wechselst.",
			pluginViewPerfNote:
				"Eine gehostete Ansicht ist das Plugin bei seiner vollen Arbeit, keine Vorschau - sie kostet, was das Öffnen dieses Plugins kostet. Ansichten, die in ihrem eigenen Tab langsam sind, sind auch hier langsam.",
			switcherIcon: "Wechsler-Icon",
			switcherIconDesc:
				"Ein Emoji oder kurzer Text auf der Wechsler-Schaltfläche. Leer = Nummer.",
			switcherLucide: "Lucide-Icon für Wechsler",
			switcherLucideDesc:
				"Ein Lucide-Icon (z. B. „home“, „star“, „layout-dashboard“) - durchsuche das Set oder tippe eine ID. Hat Vorrang vor dem Emoji oben.",
			linkedWorkspace: "Verknüpfter Arbeitsbereich",
			linkedWorkspaceDesc:
				"Wechselt automatisch zu diesem Dashboard, wenn dieser Arbeitsbereich lädt. Erfordert das Kern-Plugin Arbeitsbereiche.",
			linkedWorkspaceNone: "Kein",
			mobileDefault: "Standard auf Mobilgeräten",
			mobileDefaultDesc:
				"Öffne dieses Dashboard, wenn Hearth auf Telefon oder Tablet lädt. Nur ein Board kann der mobile Standard sein; das Aktivieren entfernt ihn auf den anderen.",
			titleVisibility: "Titel-Sichtbarkeit",
			titleVisibilityDesc:
				"Blendet nur den Titelblock dieses Dashboards ein oder aus. Überschreibt die globale Einstellung.",
			titleVisibilityDefault: (state: string) => `Globalen Standard verwenden (${state})`,
			searchVisibility: "Sichtbarkeit der Suche",
			searchVisibilityDesc:
				"Blendet die Suche und Befehlsleiste mit ihren Ergebnissen und Filterschaltflächen auf diesem Dashboard ein oder aus. Überschreibt die globale Einstellung.",
			searchVisibilityShow: "Suche anzeigen",
			searchVisibilityHide: "Suche ausblenden",
			searchPlaceholder: "Such-Platzhalter",
			searchPlaceholderDesc:
				"Der ausgegraute Text im Suchfeld dieses Boards. Feld leer lassen für den eingebauten Wortlaut.",
			newNoteButton: "Schaltfläche neben der Suche",
			newNoteButtonDesc:
				"Blendet die Schaltfläche neben dem Suchfeld dieses Boards ein oder aus.",
			newNoteButtonStateOn: "angezeigt",
			newNoteButtonStateOff: "ausgeblendet",
			newNoteButtonMode: "Was diese Schaltfläche tut",
			newNoteButtonModeDesc:
				"Erstellt eine neue Notiz oder sucht im Web nach dem, was im Suchfeld steht.",
			newNoteButtonModeOptions: {
				newNote: "Neue Notiz",
				searchOnline: "Online suchen",
			},
			newNoteButtonLabel: "Beschriftung der Schaltfläche",
			newNoteButtonLabelDesc:
				"Der Text auf dieser Schaltfläche auf diesem Board. Leer lassen für den eingebauten Wortlaut.",
			hiddenFilters: "Filter-Chips",
			hiddenFiltersDesc:
				"Wähle, welche Dateityp-Chips dieses Board unter der Suchleiste zeigt, statt der Vault-weiten Auswahl zu folgen.",
			hiddenFiltersFollowing: (count: number) =>
				count === 0
					? "Folgt dem Vault, der keine ausblendet."
					: `Folgt dem Vault, der ${count} ausblendet.`,
			strictFilters: "Nur diese Typen",
			strictFiltersDesc:
				"Nur die Dateitypen durchsuchen, deren Chips dieses Board anzeigt. " +
				"„Vault folgen“ hält das Board mit Einstellungen → Suche im Gleichschritt.",
			strictFiltersOptionOn: "Nur die Chip-Typen",
			strictFiltersOptionOff: "Alle Typen",
			strictFiltersStateOn: "nur die Chip-Typen",
			strictFiltersStateOff: "alle Typen",
			hiddenInstant: "Sofortantworten",
			hiddenInstantDesc: "Schalte Antworten für die Suchleisten dieses Boards aus. Was im ganzen Tresor aus ist, bleibt aus.",
			hiddenInstantOffVault: "Unter Einstellungen → Suche für den ganzen Tresor ausgeschaltet.",
			hiddenInstantVaultOff: "Sofortantworten sind unter Einstellungen → Suche für den ganzen Tresor ausgeschaltet.",
			stackOnNarrow: "Stapeln wenn schmal",
			stackOnNarrowDesc:
				"Bricht dieses Board in eine volle Spalte um, sobald der Bereich zu schmal für das freie Layout ist - ein Telefon oder ein schmaler Split.",
			stackOnNarrowStateOn: "stapeln",
			stackOnNarrowStateOff: "Layout behalten",
			stackOnNarrowOptionOn: "In eine Spalte stapeln",
			stackOnNarrowOptionOff: "Skaliertes Layout behalten",
			narrowWidth: "Schmal unterhalb",
			arrangeVisibility: "Anordnen-Schaltfläche",
			arrangeVisibilityDesc:
				"Ob die Anordnen-Schaltfläche auf diesem Board sichtbar bleibt oder bei Hover eingeblendet wird.",
			switcherVisibility: "Dashboard-Wechsler",
			switcherVisibilityDesc:
				"Ob der Dashboard-Wechsler sichtbar bleibt, während dieses Board angezeigt wird, oder bei Hover eingeblendet wird.",
			chromeOptions: {
				always: "Immer sichtbar",
				hover: "Bei Hover anzeigen",
			},
			chromeStates: {
				always: "immer sichtbar",
				hover: "bei Hover",
			},
			skyAnimate: "Himmel animieren",
			skyAnimateDesc:
				"Lässt das gemalte Wetter dieses Boards treiben, fallen und funkeln. Die Leistungsstufe und die Einstellung für reduzierte Bewegung können es trotzdem stillhalten.",
			skyAnimateStateOn: "animiert",
			skyAnimateStateOff: "still",
			skyAnimateOptionOn: "Animieren",
			skyAnimateOptionOff: "Stillhalten",
			cardDesign: "Design",
			cardDesignDesc:
				"Wie dieses Dashboard gezeichnet wird — seine Karten, seine Schaltflächen und die Dialoge und Menüs, die es öffnet —, sofern eine Karte nicht selbst wählt: Klassisch oder Material 3 Expressive.",
			skyDesign: "Hintergrund-Design",
			skyDesignDesc:
				"Der klassische gemalte Himmel oder der flache im Stil von Material 3 Expressive, auf diesem Board.",
			wallpaperDesignDesc:
				"Das Hearth-Hintergrundbild auf diesem Board: klassische Hügel oder flache Formen im Stil von Material 3 Expressive in deiner Akzentfarbe.",
			visibilityDefaultPlugin: (state: string) =>
				`Standard auf einem Plugin-Board (${state})`,
			visibilityDefaultSingle: (state: string) =>
				`Standard auf einem Einzelkarten-Board (${state})`,
			visibilityShown: "angezeigt",
			visibilityHidden: "ausgeblendet",
			visibilityShow: "Titel anzeigen",
			visibilityHide: "Titel ausblenden",
			titleText: "Titeltext",
			titleTextDesc: "Überschreibt den globalen Titeltext für dieses Dashboard.",
			titleIcon: "Titel-Icon",
			titleIconDesc:
				"Das Zeichen neben dem Titel dieses Dashboards: eine Lucide-Icon-ID, ein Emoji oder kurzer Text, ein Vault-Bildpfad oder eine Bild-URL. Leeren, um auf diesem Board allein den Hearth-Kristall zu tragen.",
			titleAlign: "Titel-Ausrichtung",
			titleAlignDesc:
				"Richtet nur den Titelblock aus. Die Suchleiste behält ihr eigenes Layout.",
			alignDefault: "Standard (mittig)",
			alignLeft: "Links",
			alignCenter: "Mittig",
			alignRight: "Rechts",
			titleSize: "Titelgröße",
			titleIconSize: "Titel-Icon-Größe",
			titleTopMargin: "Oberer Titelabstand",
			headerSpacingBelow: "Abstand unter Titel/Kopfzeile",
			contentWidth: "Inhaltsbreite",
			fullWidth: "Volle Breite",
			fullWidthDesc: "Überschreibt die Breitenbegrenzung für dieses Board.",
			fullWidthDefault: (state: string) => `Globalen Standard verwenden (${state})`,
			fullWidthOptionOn: "Bereich füllen",
			fullWidthOptionOff: "Breite begrenzen",
			fullWidthStateOn: "füllt den Bereich",
			fullWidthStateOff: "begrenzt",
			fitToPage: "An Seite anpassen",
			fitToPageDesc: "Überschreibt das Scrollen für dieses Board.",
			fitDefault: (state: string) => `Globalen Standard verwenden (${state})`,
			fitStateFit: "angepasst",
			fitStateScroll: "mit Bildlauf",
			fitOptionFit: "An eine Seite anpassen",
			fitOptionScroll: "Scrollen erlauben",
			fitToPagePluginNote:
				"Ein Plugin-Board passt immer in den Bereich - die gehostete Ansicht füllt ihn und scrollt selbst.",
			fitToPageSingleNote:
				"Ein Einzelkarten-Board füllt immer den Bereich — die Karte füllt ihn aus und scrollt selbst.",
			themeColorTarget: "Akzentfarbe am Titel",
			themeColorTargetDesc:
				"Welche Teile des Brandings dieses Boards der Icon-Farbe des Themes folgen. Überschreibt die globale Einstellung für dieses Board; Hearth-Tab- und Ribbon-Icons folgen weiter der globalen.",
			themeColorTargetDefault: (state: string) => `Globalen Standard verwenden (${state})`,
			themeColorTargetOptions: {
				none: "Weder noch",
				icon: "Das Icon",
				title: "Der Titel",
				both: "Beide",
			},
			spacing: "Abstände",
			spacingDesc: "Überschreibt die globalen Abstände für dieses Board.",
			spacingDefault: (state: string) => `Globalen Standard verwenden (${state})`,
			cardOpacity: "Karten-Deckkraft",
			cardBlur: "Karten-Unschärfe",
			cardRadius: "Karten-Eckenradius",
			cardBorderWidth: "Kartenrahmen",
			done: "Fertig",
			overriding: "Überschreibt den globalen Standard.",
			usingGlobal: (value: number | string) =>
				`Verwendet globalen Standard (${value}).`,
			usingDefault: (value: number | string) =>
				`Verwendet Standard (${value}).`,
			usingDefaultText: (value: string) =>
				`Verwendet Standard (${value}).`,
			background: "Hintergrund",
			backgroundDesc: "Überschreibt den globalen Hintergrund für dieses Dashboard.",
			backgroundValue: "Hintergrundwert",
			opacity: "Deckkraft",
			blur: "Unschärfe",
			backgroundLayout: "Hintergrund-Layout",
			bannerHeight: "Bannerhöhe",
			bannerFade: "Untere Kante weich ausblenden",
			bannerFullWidth: "Volle Breite",
			clearOverride: "Globaler Einstellung folgen",
		},
		useGlobal: "Globalen Standard verwenden",
		on: "an",
		off: "aus",
		backgroundLayoutOptions: {
			full: "Voller Hintergrund",
			banner: "Banner",
		},
		backgroundOptions: {
			default: "Globalen Standard verwenden",
			none: "Kein",
			hdefault: "Hearth-Standard",
			harbour: "Hafenstadt",
			color: "Volltonfarbe",
			image: "Vault-Bild",
			url: "Bild-URL",
			video: "Vault-Video",
			weather: "Live-Wetterhimmel",
		},
		backgroundValueDesc: {
			color: "Eine CSS-Farbe, z. B. #1e1e2e.",
			image: "Ein Vault-Bildpfad, z. B. Attachments/bg.png.",
			url: "Eine direkte Bild-URL.",
			video: "Ein Vault-Videopfad, z. B. Attachments/loop.mp4.",
		},
	},
	// ---- Plugin-Einstellungen-Tab -------------------------------------------
	settings: {
		/** Wird von jedem Slider-/Abschnittssteuerelement gemeinsam verwendet. */
		resetSlider: "Auf Standard zurücksetzen",
		/** Zurücksetzen-Schaltfläche neben Textfeldern, deren Standardwert relevant ist. */
		resetField: "Auf Standard zurücksetzen",
		/** Unterzeile unter dem Plugin-Namen auf der Einstellungsübersicht. */
		indexSub: "Ein Startbildschirm für deinen Vault - Suche, Dashboard und Startzentrale in einem.",
		/** Barrierefreier Name des Zurück-Links auf einer Kategorieseite; die sichtbare Beschriftung ist
		 * der eigene Name des Plugins. */
		backToIndex: "Zurück zu allen Einstellungen",
		/** Überschriften, die die Kategorien auf der Übersicht gruppieren. */
		indexGroups: {
			lookFeel: "Aussehen & Stil",
			howItWorks: "Funktionsweise",
			data: "Daten & Plugins",
			etc: "Sonstiges",
		},
		/** Eine Zeile pro Kategorie, gezeigt auf ihrer Übersichtszeile und erneut oben auf
		 * ihrer Seite: was ein Leser findet, wenn er sie öffnet. */
		tabDescs: {
			appearance: "Design, Titel, Titelsymbol, Hintergrund und Energiesparmodus.",
			search: "Die Suchleiste und welche Ergebnisse sie anbietet.",
			dashboard: "Raster, Kartenoberfläche und die Steuerelemente rund um das Board.",
			behaviour: "Start, wie Notizen geöffnet werden, und Datenschutz.",
			mobile: "Das gestapelte Layout auf dem Smartphone und die Aktionsleiste.",
			integrations: "TaskNotes, Dateisymbole und jedes Plugin, das Hearth liest.",
			backup: "Exportiere und importiere dein Layout und deine Einstellungen.",
			about: "Version, Neuigkeiten und wo du Dinge melden kannst.",
		},
		/** Wird anstelle eines Einstellungsabschnitts (oder -tabs) gezeigt, dessen Darstellung fehlgeschlagen ist, sodass
		 * ein einzelner fehlerhafter Abschnitt nicht mehr die gesamte Einstellungsansicht leeren kann. */
		sectionError: (name: string) => `Der Abschnitt „${name}“ konnte nicht angezeigt werden.`,
		sectionErrorHint:
			"Öffne die Entwicklerkonsole (Cmd/Ctrl+Option+I), um den Fehler zu sehen, und melde ihn bitte auf GitHub. Die übrigen Einstellungen sind nicht betroffen.",
		/** Kategorieleiste oben im Einstellungs-Tab. */
		tabs: {
			appearance: "Erscheinungsbild",
			search: "Suche",
			dashboard: "Dashboard",
			behaviour: "Verhalten",
			mobile: "Mobil",
			integrations: "Integrationen",
			backup: "Sicherung",
			about: "Über",
		},
		/** Unterüberschriften zum Gruppieren von Einstellungen innerhalb eines Tabs. */
		sections: {
			performance: "Leistung",
			performanceDesc:
				"Wie viel Dekoration du dir leistest. Tausche visuelle Effekte gegen Akkulaufzeit und flüssigere Darstellung auf langsamerer Hardware.",
			home: "Start",
			homeDesc:
				"Titel, Titel- und Tab-Symbole, Sichtbarkeit der Suche und gesamte Inhaltsbreite.",
			searchBar: "Suchleiste",
			searchBarDesc: "Wie das Suchfeld aussieht und was es tut.",
			grid: "Raster & Abstände",
			gridDesc: "Wie das Kartenraster bemessen und angeordnet ist.",
			dashboardControls: "Dashboard-Steuerelemente",
			dashboardControlsDesc: "Sichtbarkeit der Steuerelemente rund um das Dashboard.",
			cardSurface: "Kartenoberfläche",
			cardSurfaceDesc:
				"Transparenz und Milchglas-Weichzeichner für jede Karte.",
			startup: "Start & Tabs",
			startupDesc: "Wann und wo die Startansicht geöffnet wird.",
			opening: "Notizen öffnen",
			openingDesc: "Wo eine Notiz geöffnet wird, wenn du sie in Hearth anklickst.",
			mobileMode: "Layout",
			mobileModeDesc:
				"Wie das Board angeordnet wird, wenn der Bildschirm für sein eigenes Layout zu schmal ist.",
			privacy: "Datenschutz & Netzwerk",
			privacyDesc: "Steuere, welche ausgehenden Anfragen Hearth stellen darf.",
		},
		about: {
			heading: "Über Hearth",
			headingDesc: "Projektlinks, Unterstützung und Version.",
			setup: "Hearth einrichten",
			setupDesc:
				"Beantworte ein paar Fragen dazu, wie du arbeitest und was installiert ist, und Hearth " +
				"baut ein passendes Dashboard. Es wird als neues Board hinzugefügt - nichts, " +
				"was du bereits hast, wird geändert.",
			setupAgain: "Ein Dashboard erstellen",
			setupAgainDesc:
				"Führe den Einrichtungsassistenten erneut aus, um ein weiteres Dashboard zu erzeugen. Es wird immer " +
				"als neues Board hinzugefügt, sodass deine bestehenden Dashboards nie verändert werden - " +
				"und alles, was er einstellt, landet nur auf diesem einen Board, nicht in deinen vaultweiten " +
				"Einstellungen.",
			setupButton: "Einrichtung starten",
			whatsNew: "Neuigkeiten",
			whatsNewDesc: "Lies die Versionshinweise für diese und alle früheren Versionen.",
			whatsNewButton: "Änderungsprotokoll ansehen",
			github: "GitHub-Repository",
			githubDesc: "Durchsuche den Quellcode, gib dem Projekt einen Stern oder lies das Änderungsprotokoll.",
			githubButton: "GitHub öffnen",
			reportIssue: "Ein Problem melden",
			reportIssueDesc:
				"Einen Fehler gefunden oder eine Idee für eine Funktion? Öffne ein Issue auf GitHub.",
			reportIssueButton: "Issue melden",
			kofi: "Hearth unterstützen",
			kofiDesc:
				"Hearth ist kostenlos und bleibt es auch. Wenn es sich einen Platz auf deinem " +
				"Startbildschirm verdient hat, kannst du ein Trinkgeld da lassen - völlig freiwillig, keine Funktionen sind gesperrt.",
			/** Wird von jeder Oberfläche verwendet, die die Trinkgeld-Schaltfläche zeigt: diese Zeile, der
			 * „Neuigkeiten“-Dialog und die Anfrageseite in der Kartenauswahl. */
			kofiButton: "Trinkgeld auf Ko-fi",
			version: (v: string) => `Version ${v}`,
			versionDesc: "Der Hearth-Build, den du verwendest.",
		},
		appearance: {
			heading: "Erscheinungsbild",
			headingDesc: "Titel, Titelsymbol, Suchleiste und gesamte Inhaltsbreite.",
			showTitle: "Titel anzeigen",
			showTitleDesc: "Zeige den großen Titel und sein Symbol oben an.",
			showSearch: "Suchbereich anzeigen",
			showSearchDesc:
				"Zeige die Such- und Befehlsleiste mit ihren Ergebnissen und Filterschaltflächen an. " +
				"Einzelne Dashboards können dies in ihren Einstellungen überschreiben.",
			title: "Titel",
			titleDesc: "Der Überschriftstext oben in der Startansicht.",
			titleIcon: "Titelsymbol",
			titleIconDesc:
				"Das Zeichen neben dem Titel. Möglich sind: eine Lucide-Symbol-ID " +
				"(durchsuche den Satz mit der 🔍-Schaltfläche), ein Emoji oder ein paar " +
				"Zeichen, der Vault-Pfad eines Bildes (📷-Schaltfläche) oder die URL eines " +
				"Bildes aus dem Web. Leer lassen für den Hearth-Kristall. Jedes " +
				"Dashboard kann es in seinen eigenen Einstellungen überschreiben.",
			tabTitle: "Tab-Titel",
			tabTitleDesc:
				"Der Text auf Hearths Tab. Leer lassen für den Standard, der von der Sprache " +
				"Obsidian abhängt. Ein Titel für jedes Dashboard.",
			tabIcon: "Tab-Symbol",
			tabIconDesc:
				"Ein Lucide-Symbol für Hearths Tab-Kopf und Menüband-Schaltfläche anstelle " +
				"des Hearth-Kristalls. Durchsuche den Satz oder gib eine ID ein; leer lassen für den Kristall.",
			themeColorTarget: "Symbolfarbe des Themes übernehmen",
			themeColorTargetDesc:
				"Zeichne das Kristallsymbol und/oder den Titeltext in der " +
				"Symbolfarbe deines Themes statt im standardmäßigen lila Kristall und normalem Text.",
			themeColorNone: "Aus",
			themeColorIcon: "Symbol",
			themeColorTitle: "Titel",
			themeColorBoth: "Symbol und Titel",
			searchPlaceholder: "Suchplatzhalter",
			searchInstantAnswers: "Sofortantworten",
			searchInstantAnswersDesc:
				"Beantwortet die Suchanfrage selbst über den Notizen — Rechnung, Währung, " +
				"Aktie, Wetter, Wikipedia und mehr. Unten wählst du, welche Antworten. " +
				"Online-Antworten werden nur für Anfragen abgerufen, die danach fragen.",
			searchTips: "Suchtipps",
			searchTipsDesc: "Alles, was die Suchleiste versteht, mit Beispielen.",
			searchTipsButton: "Anzeigen",
			searchContents: "Notizinhalte durchsuchen",
			searchContentsDesc:
				"Finde auch Text in Notizinhalten, nicht nur Namen, Tags und " +
				"Eigenschaften. Inhaltstreffer erscheinen nach Namentreffern mit einem Ausschnitt.",
			searchScrollToMatch: "Zum Suchtreffer springen",
			searchScrollToMatchDesc:
				"Beim Öffnen einer Notiz aus den Suchergebnissen zum ersten Treffer " +
				"im Notiztext springen und ihn markieren.",
			searchEngine: "Suchfunktion",
			searchEngineDesc:
				"Welche Engine die Suchleiste antreibt. Schnellwechsler sucht wie der " +
				"Schnellwechsler von Obsidian: nur Dateien, Aliasse inklusive. " +
				"Omnisearch erfordert, dass das Omnisearch-Community-Plugin " +
				"installiert und aktiviert ist.",
			searchEngineBuiltin: "Hearth (integriert)",
			searchEngineOmnisearch: "Omnisearch",
			searchEngineQuickSwitcher: "Schnellwechsler",
			numberFormat: "Zahlenformat",
			numberFormatDesc: "Wie Zahlen in der Rechner-Karte und in den Antworten der Suchleisten geschrieben werden: 1,234.5 behält den Punkt als Dezimaltrennzeichen, 1 234,5 das Komma. Eine Rechner-Karte kann ihr eigenes Format wählen.",
			numberFormatDot: "1,234.5 (Punkt)",
			numberFormatComma: "1 234,5 (Komma)",
			omnisearchMissing:
				"Omnisearch ist nicht installiert oder aktiviert. Installiere und aktiviere es, " +
				"und wähle es dann erneut aus.",
			omnisearchInstallLink: "Omnisearch in den Community-Plugins öffnen",
			showNewNoteButton: "Schaltfläche „Neue Notiz“ anzeigen",
			showNewNoteButtonDesc: "Zeige die Aktionsschaltfläche neben dem Suchfeld an.",
			newNoteButtonMode: "Schaltfläche der Suchleiste",
			newNoteButtonModeDesc:
				"Was die Schaltfläche neben der Suchleiste tut: eine neue Notiz erstellen oder " +
				"im Web nach dem aktuellen Inhalt des Suchfelds suchen.",
			newNoteButtonModeNewNote: "Neue Notiz",
			newNoteButtonModeSearchOnline: "Online suchen",
			webSearchEngine: "Online-Suchmaschine",
			webSearchEngineDesc:
				"Welche Engine die Schaltfläche „Online suchen“ öffnet. Der Pfeil neben " +
				"der Schaltfläche sucht für eine Anfrage mit einer der anderen, ohne " +
				"diese Auswahl zu ändern.",
			newNoteHeading: "Die Schaltfläche „Neue Notiz“",
			newNoteHeadingDesc:
				"Was die Schaltfläche erstellt und wo. Dieselben Einstellungen steuern die " +
				"Schaltfläche neben der Suchleiste, die auf einer Suchleisten-Karte und " +
				"Hearths Befehl „Neue Notiz erstellen“.",
			newNoteButtonLabel: "Schaltflächentext",
			newNoteButtonLabelDesc:
				"Text auf der Schaltfläche. Leer lassen für „Neue Notiz“.",
			newNoteTemplate: "Vorlage",
			newNoteTemplateDesc:
				"Erstelle die Notiz aus einer Templater-Vorlage statt aus einer leeren. " +
				"Templater übernimmt das Templating - deine Benutzerskripte, " +
				"tp.system.prompt()-Dialoge und die Cursorposition verhalten sich alle so wie " +
				"bei seinem eigenen Befehl.",
			newNoteTemplateNone: "Leere Notiz",
			newNoteTemplatePick: "Vorlage wählen…",
			newNoteTemplateClear: "Leere Notiz verwenden",
			newNoteTemplaterMissing:
				"Templater ist nicht aktiviert. Installiere und aktiviere es, um hier eine Vorlage " +
				"zu verwenden; bis dahin erstellt die Schaltfläche eine leere Notiz.",
			newNoteFolder: "Speicherort",
			newNoteFolderDesc:
				"Ordner, in den die neue Notiz kommt; wird erstellt, falls er noch nicht existiert. " +
				"„Standardspeicherort“ bedeutet, wohin Obsidian neue Notizen legt.",
			newNoteFolderClear: "Standardspeicherort verwenden",
			newNoteFilename: "Dateiname",
			newNoteFilenameDesc:
				"Name für die neue Notiz, ohne Endung. {{date}}, " +
				"{{date:FMT}}, {{time}}, {{time:FMT}} und {{prompt}} werden " +
				"ersetzt - {{prompt}} fragt dich bei jedem Klick nach dem Namen. " +
				"Leer lassen für „Unbenannt“.",
			newNoteFilenamePlaceholder: "Unbenannt",
			newNoteDestination: (destination: string) => `Erstellt ${destination}`,
			contentWidth: "Inhaltsbreite",
			contentWidthDesc:
				"Die maximale Breite des Startinhalts in Pixeln. Es ist eine Obergrenze, " +
				"keine Breite - der Inhalt schrumpft weiterhin, um in einen schmaleren Bereich zu passen.",
			fullWidth: "Volle Breite",
			fullWidthDesc:
				"Lasse den Inhalt den Bereich füllen, statt bei der Breite " +
				"unten zu stoppen. Karten behalten ihre Proportionen, wenn der Bereich breiter wird, aber der Text " +
				"wächst nicht mit, sodass ein sehr breites Board lückenhafter wirkt.",
		},
		performance: {
			tier: "Leistungsstufe",
			tierDesc:
				"Jede Stufe nach unten streicht das jeweils Aufwendigste, was das Board tut. " +
				"Nichts darunter wird überschrieben - deine Einstellungen kommen genau so zurück, " +
				"wie sie waren, wenn du wieder nach oben wechselst.",
			tierFull: "Voll - alles an",
			tierBalanced: "Ausgewogen - ein leichterer Himmel",
			tierReduced: "Reduziert - nichts bewegt sich",
			tierMinimal: "Minimal - schlicht und still",
			/** Eine Zeile pro Stufe, angezeigt unter dem Dropdown für die ausgewählte. */
			tierFullDesc:
				"Jeder Effekt in voller Stärke. Der gemalte Wetterhimmel ist hier das " +
				"Aufwendigste: Wenn das Board deine Maschine aufheizt, ist dies " +
				"die Einstellung, die du herunterstufen solltest.",
			tierBalancedDesc:
				"Der gemalte Himmel wird mit halber Dichte gezeichnet - weniger Regentropfen, Sterne, " +
				"Wolken und Nebelschwaden. Nichts wird ausgeschaltet und nichts hört auf, " +
				"sich zu bewegen; es gibt einfach weniger davon, für etwa ein Drittel weniger Aufwand.",
			tierReducedDesc:
				"Nichts auf dem Board bewegt sich, und das Milchglas hinter Karten ist " +
				"aus. Dein Hintergrundbild bleibt, Karten bleiben durchscheinend, und jede Karte " +
				"aktualisiert sich weiterhin nach ihrem Zeitplan - das Board hält nur still.",
			tierMinimalDesc:
				"Die sparsame Stufe: eine flache Farbe statt des Hintergrundbilds, undurchsichtige " +
				"Karten, keine Bewegung und keine Karte, die sich per Zeitplan selbst aktualisiert.",
			pauseWhenUnfocused: "Animation pausieren, wenn Obsidian nicht im Vordergrund ist",
			pauseWhenUnfocusedDesc:
				"Halte jede Animation an, während du in einer anderen App oder " +
				"einem anderen Fenster arbeitest. Ein Hearth-Tab hinter einem anderen Tab " +
				"kostet bereits nichts; dies betrifft ein sichtbares Board in einem Fenster, das du nicht " +
				"verwendest - neben einem Browser oder auf einem zweiten Bildschirm. Schalte es aus, wenn du " +
				"das Dashboard auf einem zweiten Bildschirm laufen lässt.",
			color: "Minimaler Hintergrund",
			colorDesc:
				"Die flache Farbe hinter der Startansicht auf der minimalen Stufe. " +
				"Jede CSS-Farbe, z. B. #4a4459.",
			/** Aufzählung, was die ausgewählte Stufe ändert, angezeigt unter dem Dropdown. */
			effects: "Auf dieser Stufe:",
			effectSkyHalf: "der gemalte Wetterhimmel wird mit halber Dichte gezeichnet",
			effectBackground: "der Hintergrund ist eine flache Farbe - kein Bild, GIF, keine Deckkraftebene oder Weichzeichnung",
			effectOpaque: "Karten sind undurchsichtig statt durchscheinend",
			effectFrost: "kein Milchglas-Weichzeichner hinter Karten",
			effectMotion: "Übergänge, Schwebeeffekte, Schatten und Animationen sind aus",
			effectRefresh:
				"Web-, RSS-, Kalenderabo- und Jira-Karten aktualisieren sich nicht mehr per Zeitplan (manuelles Aktualisieren funktioniert weiterhin)",
			effectLiveRefresh: "das Dashboard baut sich bei Vault-Änderungen nicht mehr selbst neu auf",
			effectClock: "Uhr-Karten lassen Sekunden und den schleichenden Sekundenzeiger weg",
			effectSlideshow: "Diashow-Karten halten ein Bild statt zu wechseln",
			/** Wird in den Abschnitten angezeigt, deren Einstellungen die Stufe gerade überschreibt. */
			vibrancyFrost:
				"Milchglas ist aus, solange Obsidians transparentes Fenster an ist: " +
				"Eine Weichzeichnung und die macOS-Transparenz verrechnen das ganze " +
				"Fenster gegeneinander neu, was die Tableiste flackern lässt. Deine " +
				"Einstellung bleibt erhalten und gilt wieder, sobald du das " +
				"transparente Fenster ausschaltest.",
			overridden:
				"Die Leistungsstufe überschreibt diese gerade. Sie bleiben wie " +
				"sie sind und greifen wieder, wenn du nach oben wechselst.",
		},
		background: {
			heading: "Hintergrund",
			headingDesc:
				"Die Kulisse hinter der Startansicht und wie stark sie durchscheint.",
			type: "Hintergrundtyp",
			typeDesc: "Was hinter der Startansicht angezeigt wird.",
			value: "Hintergrundwert",
			valueColorDesc: "Eine CSS-Farbe, z. B. #1e1e2e oder rgb(30,30,46).",
			valueImageDesc: "Ein Vault-Bildpfad, z. B. Attachments/bg.png.",
			valueUrlDesc: "Eine direkte Bild-URL.",
			valueVideoDesc: "Ein Videopfad im Vault, z. B. Attachments/loop.mp4. Es läuft stumm in einer Schleife.",
			videoNote:
				"Ein Video als Hintergrund ist das Aufwendigste, was Hearth zeichnen kann — es dekodiert Bilder, solange das Board offen ist. Es läuft nur in der Leistungsstufe Voll; ab Ausgewogen bleibt es auf dem ersten Bild stehen.",
			externalCallsDisabled:
				"Wird nicht angezeigt, solange \u201eExterne Aufrufe deaktivieren\u201c unter Verhalten aktiv ist: " +
				"dieser Hintergrund wird aus dem Web geladen. Wähle stattdessen ein Vault-Bild " +
				"oder schalte die Einstellung aus.",
			opacity: "Deckkraft",
			opacityDesc:
				"Wie stark der Hintergrund durchscheint. Niedriger ist unauffälliger.",
			blur: "Weichzeichnung",
			blurDesc: "Hintergrundweichzeichnung in Pixeln.",
			layout: "Hintergrundlayout",
			layoutDesc:
				"Fülle die ganze Ansicht mit dem Hintergrund oder verwende ihn als Banner - " +
				"einen Streifen oben auf dem Board, so wie ein Titelbild über " +
				"einer Notiz sitzt - mit den Karten darunter auf der eigenen Fläche des Themes. " +
				"Jedes Board kann dies in seinen eigenen Einstellungen überschreiben.",
			layoutLabels: {
				full: "Voller Hintergrund",
				banner: "Banner",
			},
			bannerHeight: "Bannerhöhe",
			bannerHeightDesc: "Wie hoch der Bannerstreifen ist, in Pixeln.",
			bannerFade: "Untere Kante ausblenden",
			bannerFadeDesc:
				"Lasse das Banner in die Seite übergehen, statt mit einer harten Kante zu enden.",
			bannerFullWidth: "Volle Breite",
			bannerFullWidthDesc:
				"Ziehe das Banner von Kante zu Kante, statt es am Inhalt darunter auszurichten.",
			labels: {
				default: "Hearth-Standard",
				harbour: "Hafenstadt",
				none: "Keine",
				color: "Volltonfarbe",
				image: "Vault-Bild",
				url: "Bild-URL",
				video: "Vault-Video",
				weather: "Live-Wetterhimmel",
			},
			weatherHeading: "Wetterhimmel",
			weatherDesc:
				"Die Kulisse des Boards wird zu einem gemalten Himmel - demselben, den der künstlerische Stil der " +
				"Wetter-Karte verwendet, über das ganze Fenster verteilt. Folge den echten Bedingungen über einem Ort (von Open-Meteo; nur die Koordinaten werden " +
				"gesendet, und nichts wird abgerufen, solange externe Aufrufe aus sind), oder fixiere einen " +
				"Himmel und behalte ihn, was keinen Standort braucht und nie online geht.",
			weatherNoPlace: "Wähle unten einen Ort, um den Himmel zu malen.",
			skySource: "Himmel",
			skySourceDesc:
				"Folge dem echten Wetter irgendwo oder behalte einen Himmel, egal was draußen los ist.",
			skySourceLive: "Live-Wetter",
			skySourceFixed: "Ein fester Himmel",
			skyCondition: "Wetterlage",
			skyConditionDesc: "Das Wetter, das dieser Himmel immer zeigt.",
			skyDaylight: "Tageszeit",
			skyDaylightDesc: "Ob der Himmel deiner Uhr folgt oder Tag oder Nacht bleibt.",
			skyDaylightAuto: "Der Uhr folgen",
			skyDaylightDay: "Immer Tag",
			skyDaylightNight: "Immer Nacht",
			skyAnimate: "Himmel animieren",
			skyAnimateDesc:
				"Ziehende Wolken, fallender Regen und funkelnde Sterne hinter dem Board. Immer " +
				"aus im Energiesparmodus und für Leser, deren System reduzierte Bewegung wünscht.",
			skyDesign: "Design",
			skyDesignDesc:
				"Der klassische gemalte Himmel oder ein flacher im Stil von Material 3 Expressive mit Hügeln, runden Wolken und einer sich drehenden Sonne.",
			wallpaperDesignDesc:
				"Klassische Hügel mit einer Hütte – ein Morgen im hellen Theme, eine Mondnacht im dunklen – " +
				"oder flache Formen im Stil von Material 3 Expressive in Tönen deiner Akzentfarbe. Von Hearth " +
				"gezeichnet, es wird also nichts heruntergeladen.",
			skyDesignClassic: "Klassisch (gemalt)",
			skyDesignExpressive: "Expressive (flach)",
		},
		behaviour: {
			heading: "Verhalten",
			headingDesc:
				"Wann und wo Hearth geöffnet wird, und der Nur-Suche-Modus für Smartphone/Tablet.",
			openOnStartup: "Beim Start öffnen",
			openOnStartupDesc: "Die Startansicht öffnen, wenn der Vault geladen wird.",
			replaceNewTabs: "Neue Tabs ersetzen",
			replaceNewTabsDesc: "Die Startansicht statt eines leeren neuen Tabs anzeigen.",
			focusSearchOnOpen: "Suche beim Öffnen fokussieren",
			focusSearchOnOpenDesc:
				"Setze den Cursor bei jeder geöffneten Startansicht in das Suchfeld, sodass " +
				"du sofort lostippen kannst. Nur Desktop.",
			liveRefresh: "Live-Aktualisierung bei Vault-Änderungen",
			liveRefreshDesc:
				"Halte eine geöffnete Startansicht aktuell, wenn sich der Vault ändert - Aktuell-, Lesezeichen- " +
				"und Karten mit gespeicherten Abfragen aktualisieren sich ohne erneutes Öffnen des Tabs. Zurückwechseln auf " +
				"den Hearth-Tab aktualisiert ihn immer, unabhängig von dieser Einstellung.",
			liveSettingsSync: "Synchronisierte Änderungen übernehmen",
			liveSettingsSyncDesc:
				"Wende Dashboard-Änderungen von einem anderen Gerät an, sobald der Sync sie " +
				"hereinbringt, statt erst beim nächsten Obsidian-Neustart. Lasse dies an, außer " +
				"wenn ein Board, das sich mitten in der Sitzung neu lädt, dich stört.",
			deviceLocalState: "Ansichtszustand auf diesem Gerät behalten",
			deviceLocalStateDesc:
				"Aktives Dashboard und Scrollposition nur auf diesem Gerät merken, damit " +
				"ein Board-Wechsel data.json nicht ändert und Scrollen workspace.json nicht " +
				"neu schreibt. Nützlich, wenn der Vault per Git synchronisiert wird. " +
				"Scrollpositionen gehen dann beim Neustart von Obsidian verloren.",
			legacyTag: "Veraltet",
			mobileSearchOnly: "Mobilmodus (nur Suche)",
			mobileSearchOnlyDesc:
				"Blende auf Smartphones und Tablets das Dashboard aus und zeige nur das " +
				"Suchfeld. Keine Wirkung auf dem Desktop.",
			stackOnNarrow: "Karten auf schmalen Bildschirmen stapeln",
			stackOnNarrowDesc:
				"Wenn das Board zu schmal für sein Layout ist - ein Smartphone oder ein schmaler " +
				"Bereich auf dem Desktop - zeige die Karten stattdessen als eine Spalte in voller Breite " +
				"an. Dein Layout bleibt unberührt und kehrt bei voller Breite zurück. " +
				"Jede Karte kann für diese Spalte in ihren eigenen Einstellungen ausgeblendet, umsortiert, in der Größe geändert oder eingeklappt werden.",
			narrowWidth: "Schmal unterhalb von",
			narrowWidthDesc:
				"Die Breite in Pixeln, ab der das Board als schmal gilt. Erhöhe sie, " +
				"damit ein halbbreites Fenster ins schmale Layout wechselt; verringere " +
				"sie, um das freie Layout auch in engen Bereichen zu behalten. " +
				"Einzelne Dashboards können dies überschreiben.",
			mobilePerformanceTier: "Leistungsstufe auf Mobilgeräten",
			mobilePerformanceTierDesc:
				"Die Stufe für Smartphones und Tablets, wo der animierte Himmel und " +
				"das Milchglas auf dem kleinsten Bildschirm gezeichnet und aus dem " +
				"Akku bezahlt werden. Deine Desktop-Stufe bleibt getrennt erhalten und wird nicht geändert.",
			mobileTierMatch: "Wie Desktop",
			disableExternalCalls: "Externe Aufrufe deaktivieren",
			disableExternalCallsDesc:
				"Blockiere alle ausgehenden Netzwerkanfragen von Hearth, einschließlich Jira, " +
				"externer Kalender, RSS-Feeds, der Währungsumrechnung des Rechners " +
				"und Hintergrundbildern sowie Titelsymbolen als Webadresse - diese " +
				"fallen auf kein Bild und den Hearth-Kristall zurück.",
			openIn: "Notizen öffnen in",
			openInDesc:
				"Wohin eine Notiz geht, wenn du sie aus Hearth öffnest. „Aktueller Tab“ ersetzt " +
				"die Startansicht, sodass sich Hearth wie jeder andere Tab verhält. Strg/Cmd-Klick öffnet immer " +
				"trotzdem einen neuen Tab.",
			openInModes: {
				tab: "Ein neuer Tab",
				same: "Der aktuelle Tab (Hearth ersetzen)",
				split: "Ein geteilter Bereich",
				window: "Ein neues Fenster",
			},
			/** Die zusätzliche Auswahl, die jedes Dropdown pro Quelle neben den vier
			 * Zielen bietet: folge dem, worauf „Notizen öffnen in“ eingestellt ist. */
			openInFollow: "Wie oben",
			openInSources: {
				link: "Links",
				linkDesc: "Links in Notizen, Aufgaben und der Links-Karte.",
				search: "Suchergebnisse",
				searchDesc: "Treffer aus der Suchleiste und der Suche-Karte.",
				card: "Notizen in Karten",
				cardDesc:
					"Notizen, die von Aktuell-, Lesezeichen-, Favoriten-, Kalender-, Aktivitäts- und " +
					"Aufgaben-Karten sowie von mobilen Aktionsschaltflächen aufgelistet werden.",
				newNote: "Notizen, die Hearth erstellt",
				newNoteDesc: "Neue Notizen, Tagesnotizen und Ereignisnotizen, geöffnet sobald sie erstellt werden.",
			},
			openFromOutside: "Notizen, die von außerhalb von Hearth geöffnet werden",
			openFromOutsideDesc:
				"Der Datei-Explorer, der Schnellwechsler, der Graph - und alles, was eine Karte " +
				"einbettet und Links selbst öffnet. Obsidian übergibt diese an den jeweils " +
				"fokussierten Tab, sodass ein Hearth-Tab übernommen wird. Wähle „einen neuen Tab“, um " +
				"den Hearth-Tab zu behalten; der Datei-Explorer folgt dann nicht mehr dem, was du öffnest.",
			openFromOutsideModes: {
				same: "Der aktuelle Tab (Hearth ersetzen)",
				tab: "Ein neuer Tab (Hearth offen halten)",
			},
		},
		mobileActions: {
			heading: "Mobile Aktionsleiste",
			headingDesc:
				"Im Mobilmodus (nur Suche) ersetzt diese Schaltflächenzeile die " +
				"Schaltfläche „Neue Notiz“ neben der Suchleiste und erscheint stattdessen unter dem " +
				"Suchfeld und den Filtern. Jede Schaltfläche kann einen Befehl ausführen, " +
				"eine Notiz oder Datei öffnen oder eine URL öffnen - genau wie eine Kachel der Zentrale.",
			showActionBar: "Aktionsleiste anzeigen",
			showActionBarDesc:
				"Zeige die Zeile mit Aktionsschaltflächen unter dem Suchfeld im Mobilmodus an.",
			labelPlaceholder: "Beschriftung",
			iconPlaceholder: "Symbol",
			commandTooltip: (id: string) => `Befehl: ${id}`,
			pickCommand: "Befehl wählen",
			moveUp: "Nach oben verschieben",
			moveDown: "Nach unten verschieben",
			removeButton: "Schaltfläche entfernen",
			addButton: "Schaltfläche hinzufügen",
			resetDefaults: "Auf Standards zurücksetzen",
		},
		/** Der vollständige Katalog oben im Integrationen-Tab. Jede
		 * Integration ist hier aufgeführt, ob sie eine Einstellung hat oder nicht und ob
		 * das Plugin installiert ist oder nicht - siehe `src/integrations.ts`. */
		integrations: {
			heading: "Alle Integrationen",
			headingDesc:
				"Alles, womit Hearth arbeiten kann, aufgeführt ob installiert oder nicht. " +
				"Die meisten Integrationen brauchen keine Einrichtung - die, die es tun, sagen, wo ihre " +
				"Einstellungen liegen.",
			groups: {
				plugin: "Community-Plugins",
				pluginDesc: "Hearth erkennt diese automatisch, sobald sie aktiviert sind.",
				core: "Obsidian-Core-Plugins",
				coreDesc:
					"In Obsidian eingebaut. Aktiviere sie unter Einstellungen → Core-Plugins, wenn eine " +
					"Karte meldet, dass eines fehlt.",
				service: "Externe Dienste",
				serviceDesc:
					"Karten, die über das Netzwerk abrufen. Alle werden auf einmal stummgeschaltet " +
					"durch „Externe Aufrufe deaktivieren“ unter Verhalten → Datenschutz & Netzwerk.",
			},
			status: {
				enabled: "Aktiviert",
				disabled: "Deaktiviert",
				missing: "Nicht installiert",
				external: "Netzwerk",
				always: "Immer verfügbar",
			},
			/** Tooltip auf der Statusplakette, der erklärt, was er für Hearth bedeutet. */
			statusTooltip: {
				enabled: "Installiert und aktiviert - Hearth verwendet es.",
				disabled: "Installiert, aber ausgeschaltet, sodass Hearth es gerade nicht nutzen kann.",
				missing: "Nicht installiert. Alles andere in Hearth funktioniert ohne es.",
				external: "Eine ausgehende Anfrage, kein Plugin.",
				always: "Nichts zu installieren.",
			},
			/** Wo die Einstellungen dieser Integration liegen, angezeigt unter der Beschreibung. */
			where: {
				section: "Einstellungen unten auf diesem Tab.",
				tab: (tab: string) => `Einstellungen unter ${tab}.`,
				card: "Wird auf der Karte selbst konfiguriert, auf deinem Dashboard.",
				pluginSettings: "Verwendet die eigenen Einstellungen dieses Plugins - nichts in Hearth einzustellen.",
				none: "Nichts zu konfigurieren.",
			},
			/** Zeilenschaltflächen. */
			install: "Installieren",
			installTooltip: "Öffne dieses Plugin in Obsidians Community-Plugin-Browser.",
			goToSection: "Anzeigen",
			goToTab: "Öffnen",
			/** Ein Eintrag pro ID in `INTEGRATIONS`. */
			items: {

				taskchute: {
					name: "TaskChute Plus",
					desc: "Die TaskChute-Karten lesen die Aufgaben und Aufzeichnungen des Plugins — heutige Liste mit Start und Stopp, Wochenübersicht und Aktivitäts-Heatmap. Aufgaben, Routinen und Protokoll bleiben bei TaskChute.",
				},				stereo: {
					name: "Stereo",
					desc:
						"Lässt eine Musik-Karte den Navidrome-/Subsonic-Player des " +
						"Stereo-Plugins steuern — laufender Titel, Warteschlange und Bedienung.",
				},
				tasksPlugin: {
					name: "Tasks",
					desc:
						"Eine Aufgaben-Karte kann die Aufgaben des Tasks-Plugins selbst " +
						"lesen — seine Status (inklusive eigener) und sein Aufgabenformat — " +
						"von Hearth gezeichnet mit Filter, Sortierung und Feldern, und über " +
						"das Plugin abhaken, bearbeiten und in der Tagesnotiz oder einer " +
						"Notiz deiner Wahl erstellen.",
				},
				omnisearch: {
					name: "Omnisearch",
					desc:
						"Schaltet die Suchleiste auf Omnisearchs unscharfen Volltextindex " +
						"statt Hearths integrierter Engine um. Wähle die Engine unter " +
						"Suche → Suchleiste; die Auswahl bleibt nur, solange Omnisearch aktiviert ist.",
				},
				tasknotes: {
					name: "TaskNotes",
					desc:
						"Lässt Aufgaben-Karten TaskNotes-Vaults mit einer Notiz pro Aufgabe lesen - Status, " +
						"Fälligkeitsdatum und Priorität direkt aus dem Frontmatter.",
				},
				dataview: {
					name: "Dataview",
					desc:
						"Die Dataview-Karte führt DQL-Abfragen und DataviewJS-Blöcke aus und stellt sie " +
						"mit Dataviews eigenen Darstellungen dar, aktualisiert bei Indexänderungen.",
				},
				datacore: {
					name: "Datacore",
					desc:
						"Dataviews Nachfolger. Die Datacore-Karte führt eine Datacore-Abfrage - oder ein " +
						"JS/JSX/TS/TSX-Skript - aus und stellt sie mit Datacores eigenen Live-Ansichten dar.",
				},
				templater: {
					name: "Templater",
					desc:
						"Die Karte „Neue Notiz aus Vorlage“ verwandelt deine Templater-Vorlagen in " +
						"Schaltflächen: Jede Kachel trägt ihre eigene Vorlage, Zielordner und " +
						"Dateinamensmuster, und ein Klick erstellt die Notiz. Templater übernimmt das " +
						"Templating - deine Benutzerskripte, tp.system.prompt()-Dialoge und die " +
						"Cursorposition verhalten sich alle so wie bei seinem eigenen Befehl.",
				},
				periodicNotes: {
					name: "Periodic Notes",
					desc:
						"Die Periodische-Notiz-Karte zeigt die Notiz dieser Woche, dieses Monats, Quartals oder " +
						"Jahres, aufgelöst - und aus deiner eigenen Vorlage erstellt - durch " +
						"Periodic Notes selbst.",
				},
				journals: {
					name: "Journals",
					desc:
						"Dieselbe Karte liest auch aus Journals: Wähle eines deiner Journale, " +
						"und sie zeigt dessen aktuelle Notiz - aufgelöst und, mit eigener " +
						"Vorlage und eigenen Abfragen, erstellt über die eigene API des " +
						"Journals-Plugins.",
				},
				git: {
					name: "Git",
					desc:
						"Die Git-Karte zeigt Branch, Änderungen und letzte " +
						"Commits deines Repositorys und committet, synchronisiert, pusht und pullt über das " +
						"Git-Plugin selbst - dessen Remote, Zugangsdaten und Commit-Nachrichten-" +
						"Vorlage gelten unverändert.",
				},
				operon: {
					name: "Operon",
					desc:
						"Die Operon-Karten - Aufgaben, Board, Agenda und Timer - lesen über " +
						"Operons eigene Developer API, sodass dessen Status, Prioritäten und " +
						"Wiederholungen von ihm definiert bleiben. Nur Desktop, braucht Obsidian 1.12.2 " +
						"oder neuer, und Operon muss Hearths Leseanfrage genehmigen.",
				},
				iconic: {
					name: "Iconic",
					desc:
						"Mit Iconic gesetzte Dateisymbole erscheinen überall, wo Hearth eine Datei auflistet - " +
						"Aktuell, Favoriten, gespeicherte Suchen und Suchergebnisse.",
				},
				iconize: {
					name: "Iconize",
					desc:
						"Dasselbe für Iconize (ehemals Obsidian Icon Folder), einschließlich Symbolen, " +
						"die über eine Frontmatter-Eigenschaft gesetzt wurden.",
				},
				frontMatterTitle: {
					name: "Front Matter Title",
					desc:
						"Ordnerkarten und der Ordner-Browser zeigen Notizen mit den Titeln, " +
						"die Front Matter Title im Datei-Explorer anzeigt, statt mit ihren " +
						"Dateinamen.",
				},
				vaultPet: {
					name: "Vault Pet",
					desc:
						"Die Vault-Pet-Karte gibt dem Plugin einen Platz auf deinem Board - " +
						"entweder seine eigene Haustierkarte, lebendig und anklickbar, oder " +
						"sein ganzes Haus mit Quests, Dex, Abzeichen und Statistik. Das " +
						"Haustier, seine EP und alles Freigeschaltete gehören Vault Pet; " +
						"Hearth gibt ihm nur den Raum.",
				},
				excalidraw: {
					name: "Excalidraw",
					desc:
						"Einbettungs-Karten stellen Excalidraw-Zeichnungen live dar, und die Aktion „Neue Zeichnung“ " +
						"erstellt eine über Excalidraws eigenen Befehl.",
				},
				bases: {
					name: "Bases",
					desc: "Einbettungs-Karten können eine Bases-Ansicht (.base) auf dem Dashboard zeigen.",
				},
				canvas: {
					name: "Canvas",
					desc: "Einbettungs-Karten können ein Canvas zeigen, interaktiv und von Kante zu Kante.",
				},
				dailyNotes: {
					name: "Tägliche Notizen",
					desc:
						"Die Tagesnotiz-, Minikalender- und Vault-Statistik-Karten lösen die heutige " +
						"Notiz aus Ordner, Datumsformat und Vorlage von Tägliche Notizen auf.",
				},
				bookmarks: {
					name: "Lesezeichen",
					desc: "Die Lesezeichen-Karte listet deine Obsidian-Lesezeichen, samt Gruppen.",
				},
				globalSearch: {
					name: "Suche",
					desc:
						"Übergibt eine Abfrage an Obsidians eigene Suchansicht, wenn du die " +
						"vollständigen Ergebnisse anforderst.",
				},
				fileExplorer: {
					name: "Datei-Explorer",
					desc: "Ermöglicht „Im Datei-Explorer anzeigen“ in Hearths Suchergebnissen.",
				},
				workspaces: {
					name: "Arbeitsbereiche",
					desc: "Ein Dashboard kann beim Öffnen zu einem gespeicherten Arbeitsbereich wechseln.",
				},
				audioRecorder: {
					name: "Diktiergerät",
					desc:
						"Die mobile Aktionsschaltfläche „Sprache aufnehmen“ startet und stoppt Obsidians " +
						"eigenes Diktiergerät.",
				},
				leafViews: {
					name: "Jedes Plugin mit einer Seitenleiste",
					desc:
						"Die Plugin-Ansicht-Karte beherbergt die registrierte Ansicht eines anderen Plugins - " +
						"Kalender, Kanban-Boards, Gliederungen, Tag-Bereiche - direkt in einer Karte. " +
						"Was auch immer installiert ist, erscheint in der Ansichtsauswahl der Karte.",
				},
				jira: {
					name: "Jira",
					desc:
						"Jira-Karten rufen Vorgänge aus deiner Jira-Cloud- oder Server-Instanz über " +
						"dessen REST-API ab, mit Zugangsdaten, die du auf der Karte eingibst.",
				},
				rss: {
					name: "RSS- und Atom-Feeds",
					desc: "RSS-Karten rufen jeden RSS-2.0- oder Atom-Feed ab und parsen ihn, auf den du sie zeigst.",
				},
				ics: {
					name: "iCalendar-Feeds",
					desc:
						"Minikalender-Karten können externe ICS-/Webcal-Kalender abonnieren - " +
						"Google, iCloud, Fastmail, Nextcloud und Freunde.",
				},
				currency: {
					name: "Wechselkurse",
					desc:
						"Die Rechner-Karte und die Suchleiste rechnen Währungen mit den " +
						"täglichen Referenzkursen der EZB um, die direkt bei der Europäischen " +
						"Zentralbank abgerufen werden; Frankfurter wird nur als Ausweichquelle " +
						"gefragt.",
				},
				markets: {
					name: "Börsenkurse",
					desc: "Börsenkarten lesen Kurse aus freien Quellen ohne Schlüssel: Yahoo Finance für die meisten Börsen der Welt, Devisen und Krypto; Tencent für Shanghai, Shenzhen, Peking und Hongkong; Eastmoney für chinesische Publikumsfonds; CoinGecko für Coins; und die EZB über Frankfurter für Währungspaare. Keine davon ist eine offizielle API, deshalb weicht eine Karte auf eine andere Quelle aus, wenn eine ausfällt. Gesendet werden nur die Symbole auf deinen Karten.",
				},
				weather: {
					name: "Wettervorhersagen",
					desc:
						"Wetter-Karten - und der Live-Wetterhimmel als Hintergrund - rufen Bedingungen " +
						"von Open-Meteo ab: kostenlos, ohne Schlüssel, ohne Konto. Nur die Koordinaten, die du " +
						"wählst, werden jemals gesendet, und ein auf eine Lage fixierter Himmel braucht gar " +
						"keinen Standort.",
				},
				tension: {
					name: "Weltspannung",
					desc:
						"Weltspannungs-Karten lesen den World-Tension-Index von Kagi News — die " +
						"Einschätzung eines Sprachmodells von 0 bis 100 aus den Weltnachrichten " +
						"des Tages — von kite.kagi.com: kostenlos, ohne Schlüssel und Konto. " +
						"Nichts über dich oder deinen Tresor wird gesendet.",
				},
				webSearch: {
					name: "Websuche",
					desc:
						"Die Schaltfläche der Suchleiste kann deine Anfrage an DuckDuckGo senden, statt " +
						"eine Notiz zu erstellen. Wechsle dies unter Suche → Suchleiste.",
				},
			},
		},
		tasks: {
			heading: "Aufgaben / TaskNotes",
			headingDesc:
				"Feldnamen, die Aufgaben-Karten im TaskNotes-Modus lesen. TaskNotes hat keine " +
				"stabile API für andere Plugins, daher liest dies dessen Frontmatter direkt " +
				"- gleiche diese mit dem ab, worauf TaskNotes' eigene Einstellungen sie gemappt haben " +
				"(die Standards unten sind TaskNotes' eigene Standards).",
			statusField: "Statusfeld",
			statusFieldDesc: "Frontmatter-Feld, das für den Status einer Aufgabe gelesen wird.",
			dueField: "Fälligkeitsfeld",
			dueFieldDesc: "Frontmatter-Feld, das für das Fälligkeitsdatum einer Aufgabe gelesen wird.",
			priorityField: "Prioritätsfeld",
			priorityFieldDesc:
				"Frontmatter-Feld, das für die Prioritätsanzeige einer Aufgabe gelesen wird.",
			doneValue: "Statuswert „Erledigt“",
			doneValueDesc: "Der Statuswert, der eine TaskNotes-Aufgabe als erledigt markiert.",
			fieldsEnable: "Aufgabenfelder anpassen",
			fieldsEnableDesc:
				"Ersetze die festen Metadaten, die Aufgaben-Karten zeigen, durch Felder, die du " +
				"selbst definierst - jede Frontmatter-Eigenschaft oder alles, was Hearth liest, benannt, " +
				"eingefärbt und sortiert, wie du magst. Standardmäßig aus, und Aufgaben behalten " +
				"ihr übliches Aussehen, bis du es einschaltest. Einschalten startet mit einer " +
				"leeren Liste: Aufgaben zeigen nur die Felder, die du hinzufügst.",
			fields: "Felder auf einer Aufgabe",
			fieldsDesc:
				"Die Felder, die jede Aufgaben-Karte zeigt. Eine einzelne Karte kann stattdessen eigene " +
				"definieren, in den Einstellungen dieser Karte.",
		},
		fileIcons: {
			heading: "Dateisymbole / Iconic / Iconize",
			headingDesc:
				"Verwende die Dateisymbole, die du mit den Iconic- oder " +
				"Iconize-Plugins gesetzt hast, überall wo Hearth eine Datei zeigt - Aktuell, Favoriten, gespeicherte " +
				"Suchen und die Suchleiste. Lucide-Symbole und Emoji werden gezeigt; " +
				"Dateien mit einem Symbol aus einem heruntergeladenen Symbolpaket behalten Hearths eigenes " +
				"Dateitypsymbol.",
			enable: "Symbole aus Iconic / Iconize verwenden",
			enableDesc:
				"Aus zeigt Hearths Dateitypsymbol für jede Datei und ignoriert beide Plugins.",
			enableDescNoPlugin:
				"Weder Iconic noch Iconize ist gerade aktiviert, daher zeigt jede Datei " +
				"Hearths Dateitypsymbol - außer die Frontmatter-Option unten ist an. " +
				"Dies kann an bleiben - es greift, sobald eines davon installiert ist.",
			property: "Iconize-Frontmatter-Eigenschaft",
			propertyDesc:
				"Eigenschaft, in der Iconize das Symbol einer Notiz speichert, für Symbole, die über " +
				"Frontmatter statt über sein Menü gesetzt wurden. Eine kommagetrennte Liste ist " +
				"erlaubt, damit sich eine von einem anderen Plugin geschriebene Eigenschaft ergänzen " +
				"lässt. Gleiche dies mit Iconizes eigener Einstellung ab, falls du sie umbenannt hast " +
				"(Standard ist „icon“).",
			frontmatterWithoutPlugin: "Frontmatter-Symbole ohne Symbol-Plugin lesen",
			frontmatterWithoutPluginDesc:
				"Zeigt das Symbol, das im Frontmatter einer Notiz steht, auch ohne installiertes " +
				"Iconic oder Iconize - nützlich, wenn ein anderes Plugin (Notebook Navigator, " +
				"Pretty Properties, AutoIcon) oder du selbst es schreibt. Standard ist aus: „icon“ " +
				"ist ein häufiger Eigenschaftsname, und ein Vault, der ihn anders meint, würde " +
				"diese Werte als Symbole sehen. Gezeigt werden nur Emoji und Symbol-IDs, die " +
				"Obsidian kennt; alles andere behält Hearths Dateitypsymbol.",
		},
		frontMatterTitle: {
			heading: "Front Matter Title",
			headingDesc:
				"Zeigt Notizen so wie der Datei-Explorer, wenn das Plugin Front Matter " +
				"Title ihnen einen Titel gibt: Ordnerkarten und der Ordner-Browser " +
				"listen jede Notiz unter diesem Titel statt unter ihrem Dateinamen. " +
				"Folgt der Explorer-Einstellung des Plugins — solange seine " +
				"Explorer-Funktion aus ist, werden Dateinamen gezeigt.",
			enable: "Titel aus Front Matter Title verwenden",
			enableDesc: "Aus zeigt jede Notiz mit ihrem Dateinamen und ignoriert das Plugin.",
			enableDescNoPlugin:
				"Front Matter Title ist gerade nicht aktiviert, daher werden Notizen " +
				"mit ihren Dateinamen gezeigt. Das kann eingeschaltet bleiben — es " +
				"greift, sobald das Plugin installiert ist.",
		},
		operon: {
			heading: "Operon",
			headingDesc:
				"Lies Aufgaben, Boards, Agenden und den laufenden Timer aus dem " +
				"Operon-Plugin über dessen eigene Developer API - Operon bleibt die Quelle der " +
				"Wahrheit dafür, was eine Aufgabe ist, und Hearth zeigt nur an, was es zurückgibt.",
			enable: "Mit Operon verbinden",
			enableDesc:
				"Aus ist ein Notausschalter: Operon-Karten lesen nichts mehr und Hearth " +
				"bittet Operon nie um Zugriff. Nichts wird angefragt, bis eine Operon-Karte " +
				"auf einem Dashboard liegt.",
			status: "Verbindung",
			statusAbsent: "Operon ist nicht installiert oder aktiviert.",
			statusUnsupported:
				"Operons Developer API ist nur für Desktop und braucht Obsidian 1.12.2 oder neuer.",
			statusBooting: "Operon läuft, startet aber noch.",
			statusPending:
				"Wartet auf Genehmigung. Öffne Einstellungen → Operon → Core → General → " +
				"Developer API Integrations und genehmige Hearth.",
			statusSuspended:
				"Zugriff ist ausgesetzt. Prüfe Hearths ausstehenden Umfang in Operons " +
				"Developer API Integrations.",
			statusRevoked:
				"Zugriff wurde entzogen. Gewähre ihn erneut in Operons Developer API Integrations.",
			statusReady: "Verbunden - Operon-Karten können Aufgaben lesen.",
			statusIdle: "Noch nicht verbunden. Füge eine Operon-Karte hinzu, um eine Sitzung zu öffnen.",
			statusOff: "Die Integration ist ausgeschaltet, daher liest Hearth nichts aus Operon.",
			statusError: "Operon hat die Verbindung abgelehnt.",
			detail: "Operon meldete",
			install: "Operon in den Community-Plugins öffnen",
			writes: "Änderungen erlauben",
			writesDesc:
				"Lässt die Board-Karte eine Aufgabe per Ziehen in einen anderen Status verschieben und " +
				"fügt ein „+“ zum Erstellen hinzu. Operon entscheidet, wohin eine neue Aufgabe geht und " +
				"ob ein Verschieben zulässig ist; Hearth fragt nur an. Einschalten erweitert, was " +
				"Hearth anfragt, daher musst du es erneut in Operons " +
				"Developer API Integrations genehmigen. Aus bedeutet, Hearth kann nur lesen.",
			writesPending:
				"Lesen funktioniert, aber die Änderungsrechte wurden noch nicht gewährt - " +
				"genehmige Hearth erneut in Operons Developer API Integrations. Bis dahin " +
				"bleiben die Karten schreibgeschützt.",
			capabilities: "Angefragter Zugriff",
			capabilitiesDesc:
				"Hearth fragt all dies auf einmal an, weil Operon keine teilweise genehmigte Sitzung öffnet. Schreibgeschützt, außer „Änderungen erlauben“ ist an, was " +
				"die Rechte für Aufgabenübergänge und Aufgabenerstellung hinzufügt.",
			missing: (names: string) => `Noch nicht gewährt: ${names}`,
			recheck: "Erneut prüfen",
			recheckDesc:
				"Öffne die Verbindung erneut, nachdem du Operon genehmigt, entzogen oder neu geladen hast.",
			recheckAction: "Jetzt erneut prüfen",
		},
		filters: {
			heading: "Filter-Chips",
			headingDesc:
				"Chips werden aus den Dateitypen in deinem Vault automatisch erkannt. " +
				"Blende aus, was du nicht willst, und entscheide, ob Ausblenden den Typ " +
				"auch aus den Ergebnissen nimmt.",
			strict: "Nur die angezeigten Typen durchsuchen",
			strictDesc:
				"Aus: Ein ausgeblendeter Chip verschwindet nur aus der Leiste, gesucht wird " +
				"weiter in allen Typen. An: Die Ergebnisse beschränken sich auf die Typen, " +
				"deren Chips angezeigt werden — jeder Chip gilt als gewählt, ein weiterer " +
				"Klick grenzt die Suche enger ein.",
		},
		dashboard: {
			heading: "Dashboard",
			headingDesc:
				"Größe und Transparenz des Kartenrasters. Karten selbst werden auf dem Board hinzugefügt und eingerichtet.",
			fitToPage: "An Seite anpassen",
			fitToPageDesc:
				"Halte das Dashboard auf einem Bildschirm, statt Scrollen zu erlauben.",
			spacing: "Abstände",
			spacingDesc:
				"Wie viel Abstand das Board um Karten und an den Seitenrändern lässt.",
			spacingOptions: {
				roomy: "Geräumig",
				compact: "Kompakt",
				flush: "Bündig",
			},
			arrangeButtonVisibility: "Sichtbarkeit der Anordnen-Schaltfläche",
			arrangeButtonVisibilityDesc:
				"Wähle, ob die Anordnen-/Bearbeiten-Schaltfläche immer sichtbar ist oder beim Darüberfahren mit der Maus erscheint.",
			dashboardSwitcherVisibility: "Sichtbarkeit der Dashboard-Umschaltung",
			dashboardSwitcherVisibilityDesc:
				"Wähle, ob die Dashboard-Schaltflächen oben links immer sichtbar sind oder beim Darüberfahren mit der Maus erscheinen.",
			visibilityOptions: {
				always: "Immer sichtbar",
				hover: "Beim Darüberfahren zeigen",
			},
			cardOpacity: "Kartendeckkraft",
			cardOpacityDesc:
				"Transparente Kartenhintergründe, sodass der Dashboard-Hintergrund durchscheint.",
			cardBlur: "Kartenweichzeichnung",
			cardBlurDesc:
				"Milchglas-Weichzeichner hinter durchscheinenden Karten. Braucht eine Kartendeckkraft unter 100 %, um zu wirken. 0 = aus.",
			cardRadius: "Eckenradius der Karten",
			cardRadiusDesc:
				"Wie rund Kartenecken sind, in Pixeln. 14 ist der Standard; niedriger macht Ecken kantiger.",
			cardBorderWidth: "Kartenrahmen",
			cardBorderWidthDesc:
				"Stärke des Kartenrahmens und der Kopfzeilentrennlinie, in Pixeln. 0 blendet den Rahmen aus.",
			cardSurfaceExpressive:
				"Expressive-Karten liegen auf einer deckenden, tonalen Fläche mit großen, runden Ecken. Deckkraft, Unschärfe, Eckenradius und Rahmen gelten daher nur für klassische Karten.",
			cardDesign: "Design",
			cardDesignDesc:
				"Wie Hearth gezeichnet wird: Klassisch oder Material 3 Expressive — tonale Flächen in deiner Akzentfarbe, Pillen und weiche Formen, kräftigere Schrift. Expressive gilt für die ganze Oberfläche von Hearth: die Karten, die Schaltflächen des Dashboards, alle Dialoge und Menüs und diese Einstellungen. Ein Dashboard oder eine Karte kann weiterhin selbst wählen; Karten mit deinem eigenen Inhalt (Notizen, Einbettungen, Webseiten) behalten diesen Inhalt, wie er ist, und bekommen nur den Expressive-Rahmen.",
			designClassicDesc: "Ruhige Flächen und feine Rahmen — Hearth, wie es immer aussah.",
			designExpressiveDesc: "Material 3 Expressive überall: tonale Farben aus deiner Akzentfarbe, Pillen und weiche Formen, kräftige Schrift.",
			designInUse: "Aktiv",
			cards: "Karten",
			cardsDesc:
				"Füge Karten auf dem Dashboard selbst hinzu und richte sie ein: Öffne die Startansicht, " +
				"tippe auf Anordnen und verwende dann Karte hinzufügen, Dashboard-Einstellungen und die " +
				"Einstellungsschaltfläche jeder Karte.",
		},
		layout: {
			heading: "Import / Export",
			headingDesc:
				"Teile ein Dashboard oder sichere dein gesamtes Setup als JSON-Datei.",
			exportDashboard: "Dieses Dashboard exportieren",
			exportDashboardDesc:
				"Speichere das Dashboard, auf dem du bist, als Datei, die andere importieren können. Alles zu seinem Aussehen kommt mit, und du kannst wählen, ob sein Hintergrundbild eingeschlossen wird.",
			exportDashboardButton: "Dashboard exportieren…",
			importAny: "Importieren",
			importAnyDesc:
				"Öffne eine Hearth-Datei - ein Dashboard, ein Layout oder eine vollständige Sicherung. Sie sagt dir, was drin ist, bevor sich etwas ändert, und ein einzelnes Dashboard wird neben deinen eigenen hinzugefügt, statt etwas zu ersetzen.",
			export: "Layout exportieren",
			exportDesc:
				"Lade jedes Dashboard samt Raster- und Layout-Einstellungen als JSON-Datei herunter.",
			exportButton: "Datei exportieren",
			exportMobileTooltip:
				"Auf Mobilgeräten wird die Datei im Stammordner deines Vaults gespeichert.",
			importButton: "Datei importieren",
			exportSettings: "Einstellungen exportieren",
			exportSettingsDesc:
				"Lade jede Hearth-Einstellung herunter - das vollständige Layout plus Kopfzeile, Hintergrund, " +
				"Verhalten, Erscheinungsbild und TaskNotes-Optionen - als JSON-Sicherungsdatei.",
		},
	},
	// ---- Karteneinstellungen ------------------------------------------
	editors: {
		music: {
			source: "Quelle",
			sourceDesc: "Woher die Karte ihre Musik nimmt.",
			sources: {
				folder: "Vault-Ordner",
				list: "Vault-Dateien (Liste)",
				stereo: "Stereo (Navidrome/Subsonic)",
			},
			folder: "Ordner",
			folderDesc: "Jede Audiodatei in diesem Ordner wird ein Titel.",
			folderPlaceholder: "Musik/Alben",
			pickFolder: "Ordner wählen",
			includeSubfolders: "Unterordner einbeziehen",
			includeSubfoldersDesc: "Auch Titel aus Ordnern darunter nehmen.",
			albums: "Alben anzeigen",
			albumsDesc:
				"Unterordner als Alben auflisten, die sich öffnen lassen, statt als eine " +
				"Warteschlange aller Titel. Ein geöffnetes Album zeigt seine Titel; ein Titel startet es.",
			found: (count: number) => `${count} Titel gefunden`,
			noTracks: "Noch keine Titel — unten einen hinzufügen.",
			addTrack: "Titel hinzufügen",
			pickTrack: "Audiodatei wählen",
			missingTrack: "Diese Datei ist nicht mehr im Vault",
			remove: "Entfernen",
			playbackHeading: "Wiedergabe",
			look: "Stil der Anzeige",
			lookDesc: "Wie die Karte den laufenden Titel zeichnet.",
			looks: { plain: "Klassisch", medium: "Mittel", cover: "Volles Cover", panel: "Großes Cover" },
			showQueue: "Warteschlange zeigen",
			showQueueDesc: "Die Titel unter den Bedienelementen auflisten.",
			stereoHeading: "Stereo-Plugin",
			stereoMissing:
				"Stereo ist nicht installiert. Im Community-Plugin-Browser hinzufügen " +
				"und diese Quelle erneut wählen.",
			stereoUnconfigured:
				"Stereo ist installiert, hat aber noch keinen Server — Navidrome- oder " +
				"Subsonic-Adresse in seinen Einstellungen eintragen.",
			stereoReady:
				"Mit Stereo verbunden. Musik in Stereo einreihen, diese Karte steuert " +
				"die Wiedergabe.",
			openStereo: "Stereo öffnen",
			browsePlugins: "Einstellungen öffnen",
		},
		title: "Karteneinstellungen",
		/** Wird als Tooltip für Kachelsymbol-Felder angezeigt (Zentrale, Befehle). */
		iconHelp:
			"Gib eine Lucide-Symbol-ID ein (z. B. „home“, „star“, „calendar“) - stöbere unter " +
			"lucide.dev/icons. Du kannst auch einen Vault-Bildpfad eingeben (z. B. " +
			"Attachments/icon.png), um dein eigenes Bild als Symbol zu verwenden.",
		/** Tabs oben im Dialog der Karteneinstellungen. */
		tabs: {
			content: "Inhalt",
			style: "Stil",
			layout: "Layout",
		},
		type: "Typ",
		typeDesc: "Was diese Karte zeigt.",
		cardTitle: "Titel",
		cardTitleDesc:
			"Wird in der Kopfzeile der Karte angezeigt. Leer lassen für eine Karte ohne Kopfzeile.",
		cardTitlePlaceholder: "Titel",
		mobile: {
			heading: "Auf einem schmalen Board",
			hidden: "Ausblenden",
			hiddenDesc:
				"Diese Karte weglassen, wenn das Board zu einer Spalte gestapelt wird. Für Karten, die Breite brauchen, um sinnvoll zu sein - eine breite Tabelle, eine Board-Ansicht - ist Ausblenden besser als Quetschen.",
			collapsed: "Zugeklappt starten",
			collapsedDesc:
				"Nur die Titelzeile der Karte zeigen und die Karte erst aufbauen, wenn sie angetippt wird. Eine Karte, die niemand öffnet, kostet eine Zeile und führt nichts aus.",
			height: "Höhe",
			heightDesc:
				"Höhe in Pixeln im gestapelten Zustand. Leer gelassen behält die Karte ihre eigene Höhe, begrenzt, sodass eine hohe Karte den Bildschirm nicht allein füllen kann.",
			order: "Position",
			orderDesc:
				"Wo diese Karte im Stapel steht, gezählt ab 0. Leer gelassen folgt sie der Lesereihenfolge des Boards - von oben nach unten, von links nach rechts.",
			autoPlaceholder: "Auto",
		},
		resetSize: "Auf Standardgröße zurücksetzen",
		removeCard: "Karte entfernen",
		removeCardTitle: "Karte entfernen?",
		removeCardMessage: (name: string) => `„${name}“ aus dem Dashboard entfernen?`,
		removeCardConfirm: "Entfernen",
		thisCard: "diese Karte",
		done: "Fertig",
		kinds: {
			music: "Musik",
			embed: "Einbetten (Notiz / Bild / base)",
			slideshow: "Diashow",
			daily: "Tagesnotiz (heute)",
			periodic: "Periodische Notiz / Journal",
			web: "Webseite (iframe)",
			bookmarks: "Lesezeichen",
			favorites: "Favoriten",
			text: "Text / Kurznotiz",
			recent: "Letzte Dateien",
			"recent-modified": "Zuletzt bearbeitet",
			folder: "Ordnerinhalt",
			links: "Links / Zentrale",
			templater: "Neue Notiz aus Vorlage",
			clock: "Uhr & Begrüßung",
			countdown: "Countdown",
			tasks: "Aufgaben",
			calendar: "Mini-Kalender",
			schedule: "Kalender",
			stats: "Vault-Statistiken",
			search: "Abfrage",
			searchbar: "Suchleiste",
		heatmap: "Aktivitätskarte",
			calculator: "Rechner",
			dataview: "Dataview-Abfrage",
			datacore: "Datacore-Abfrage",
			rss: "RSS-Feed",
			jira: "Jira-Filter",
			weather: "Wetter",
			market: "Börse",
			tension: "Weltspannung",
			git: "Git",
			operon: "Operon",
			leaf: "Plugin-Ansicht (Beta)",
			taskchute: "TaskChute",
			pet: "Haustier",
			vaultpet: "Vault Pet",
		},
		linkTypes: {
			note: "Notiz",
			url: "URL",
			command: "Befehl",
			folder: "Ordner",
		},
		embed: {
		section: "Abschnitt",
		sectionDesc:
			"Nur einen Teil der Notiz anzeigen: eine Überschrift (mit allem darunter) oder einen einzelnen Block. Leer lassen für die ganze Notiz.",
		sectionPlaceholder: "#Überschrift oder #^block-id",
		sectionPick: "Überschrift oder Block wählen",
		sectionPickerPlaceholder: "Überschrift oder Block dieser Notiz wählen",
		sectionMissing: (section: string) =>
			`Diese Notiz hat kein „${section}“ – bitte eine andere Überschrift oder einen anderen Block wählen.`,
		sectionHeading: "Überschrift des Abschnitts anzeigen",
		sectionHeadingDesc:
			"Die eigene Überschrift des Abschnitts in der Karte anzeigen. Ausschalten, wenn der Kartentitel schon sagt, was zu sehen ist.",
		sectionReadOnly:
			"Ein Abschnitt wird schreibgeschützt dargestellt – seine Kontrollkästchen werden weiterhin in die Notiz geschrieben. Abschnitt leeren, um die Notiz in der Karte zu bearbeiten.",
			file: "Einzubettende Datei",
			fileDesc: "Eine Notiz, ein Bild, ein Canvas oder eine .base-Datei in deinem Vault.",
			filePlaceholder: "Einzubettender Dateipfad",
			pickFile: "Datei wählen",
			baseView: "Base-Ansicht",
			baseViewDesc: "Wähle eine Ansicht aus dieser .base-Datei oder verwende die Standardansicht.",
			baseViewDefault: "Standardansicht",
			baseViewFileMissing: "Die gewählte .base-Datei wurde nicht gefunden.",
			baseViewLoadError: "Die Ansichten der .base-Datei konnten nicht gelesen werden. Die Standardansicht wird verwendet.",
			baseViewNoViews: "In dieser .base-Datei wurden keine benannten Ansichten gefunden. Die Standardansicht wird verwendet.",
			baseViewUnsupported: (count: number) =>
				`${count} ${count === 1 ? "Ansicht" : "Ansichten"} mit nicht unterstützten Wikilink-Zeichen ausgeblendet.`,
			zoom: "Zoom",
			zoomDesc:
				"Skaliert den eingebetteten Inhalt. Gilt, wenn du diesen Dialog schließt.",
			zoomImageDesc:
				"Skaliert das Bild innerhalb des Rahmens, in den es eingepasst wurde - ein " +
				"beschnittenes Bild wird beim Zoomen weiter beschnitten. Gilt, wenn du diesen Dialog schließt.",
			imageFit: "Bildanpassung",
			imageFitDesc:
				"Wie das Bild die Karte füllt. Jeder Modus außer dem ersten gibt ihm " +
				"die ganze Karte, von Kante zu Kante.",
			imageFits: {
				natural: "Originalgröße",
				contain: "Ganzes Bild einpassen",
				cover: "Karte füllen (zuschneiden)",
				stretch: "Auf Karte strecken",
				width: "An Breite anpassen (scrollen)",
			},
			imagePosition: "Bildposition",
			imagePositionDesc: "Wo das Bild in der Karte sitzt.",
			imagePositionCropDesc: "Welcher Teil des Bildes beim Zuschneiden behalten wird.",
			imagePositions: {
				"top-left": "Oben links",
				top: "Oben",
				"top-right": "Oben rechts",
				left: "Links",
				center: "Mitte",
				right: "Rechts",
				"bottom-left": "Unten links",
				bottom: "Unten",
				"bottom-right": "Unten rechts",
			},
			editable: "Bearbeitbar",
			editableDesc:
				"Den Text der eingebetteten Notiz direkt bearbeiten (nur Markdown-Notizen).",
			livePreview: "Live-Vorschau",
			livePreviewDesc:
				"In Obsidians eigenem Live-Preview-Editor bearbeiten statt im einfachen " +
				"Roh-Markdown-Feld, sodass die Formatierung beim Tippen dargestellt wird. Ausgeschaltet wird die " +
				"rohe Markdown-Quelle gezeigt, bearbeitet per Doppelklick.",
			hideBaseHeader: "Base-Kopfzeile ausblenden",
			hideBaseHeaderDesc:
				"Bei eingebetteten .base-Dateien die eigene Werkzeugleiste der Bases-Ansicht ausblenden (Ansichtswechsler und Filter-/Eigenschaftssteuerung), sodass nur die Ergebnisse zu sehen sind.",
			openButton: "Öffnen-Button",
			openButtonDesc:
				"Eine Schaltfläche anzeigen, die die eingebettete Datei in einem eigenen Tab öffnet. Standardmäßig aus.",
		},
		slideshow: {
			source: "Folien aus",
			sourceDesc:
				"Eine Liste, die du Bild für Bild wählst, alle Bilder in einem Ordner oder alle Notizen in einem Ordner.",
			sourceList: "Eine Bilderliste",
			sourceFolder: "Ein Ordner mit Bildern",
			sourceNotes: "Die Notizen in einem Ordner",
			picturesHeading: "Bilder",
			picturesEmpty: "Noch keine Bilder - füge unten eines hinzu.",
			picturePlaceholder: "Bildpfad",
			captionPlaceholder: "Beschriftung (optional)",
			pickPicture: "Bild wählen",
			addPicture: "Bild hinzufügen",
			addFolderPictures: "Bilder eines Ordners hinzufügen",
			removePicture: "Bild entfernen",
			moveUp: "Nach oben",
			moveDown: "Nach unten",
			folder: "Ordner",
			folderDesc: "Jedes Bild in diesem Ordner wird gezeigt. Leer lassen für die Vault-Wurzel.",
			folderPlaceholder: "Attachments/Photos",
			pickFolder: "Ordner wählen",
			includeSubfolders: "Unterordner einschließen",
			includeSubfoldersDesc: "Auch Bilder in den Unterordnern dieses Ordners zeigen.",
			folderCount: (count: number) =>
				count === 1
					? "Hier wurde gerade 1 Bild gefunden."
					: `Hier wurden gerade ${count} Bilder gefunden.`,
			notesFolder: "Notizen-Ordner",
			notesFolderDesc:
				"Jede Notiz in diesem Ordner wird gezeigt, Seite für Seite. Leer lassen für die Vault-Wurzel.",
			notesCount: (count: number) =>
				count === 1
					? "Hier wurde gerade 1 Notiz gefunden."
					: `Hier wurden gerade ${count} Notizen gefunden.`,
			playbackHeading: "Wiedergabe",
			order: "Reihenfolge",
			orderDesc: "Die Reihenfolge, in der die Bilder gezeigt werden.",
			orders: {
				manual: "Listenreihenfolge",
				name: "Name (A → Z)",
				nameDesc: "Name (Z → A)",
				created: "Erstellungsdatum (älteste zuerst)",
				createdDesc: "Erstellungsdatum (neueste zuerst)",
				modified: "Änderungsdatum (älteste zuerst)",
				modifiedDesc: "Änderungsdatum (neueste zuerst)",
				random: "Zufällig",
			},
			advance: "Bildwechsel",
			advanceDesc:
				"Was die Karte weiterschaltet: ein Timer, der Kalender oder nur die " +
				"Steuerung. Eine Tageskarte bestimmt ihr Bild aus dem heutigen Datum, sodass es " +
				"den ganzen Tag bleibt, egal wie oft das Board neu gezeichnet wird - und sowohl sie als auch " +
				"eine manuelle Karte merken sich, wo sie standen.",
			advances: {
				timer: "Per Timer",
				daily: "Einmal am Tag",
				manual: "Nur manuell",
			},
			interval: "Sekunden pro Bild",
			intervalDesc:
				"Wie lange jedes Bild gezeigt wird. 0 hält das erste Bild und schaltet den " +
				"Wechsel aus; der Stromsparmodus pausiert ihn ebenfalls.",
			intervalAria: "Sekunden, die jedes Bild gezeigt wird",
			days: "Tage pro Bild",
			daysDesc:
				"Wie viele Tage jedes Bild bleibt, bevor das nächste übernimmt. " +
				"1 wechselt um Mitternacht; 7 gibt dir ein Bild der Woche.",
			daysAria: "Tage, die jedes Bild gezeigt wird",
			transition: "Übergang",
			transitionDesc: "Wie ein Bild dem nächsten weicht.",
			transitions: {
				none: "Schnitt (keine Animation)",
				fade: "Überblenden",
				slide: "Schieben",
				zoom: "Zoom",
			},
			transitionSpeed: "Übergangsdauer",
			transitionSpeedDesc: "Wie lange der Übergang dauert, in Millisekunden.",
			kenBurns: "Langsamer Zoom",
			kenBurnsDesc:
				"Langsam in jedes Bild hineinzoomen, während es gezeigt wird (der „Ken-Burns“-Effekt).",
			displayHeading: "Anzeige",
			fit: "Anpassung",
			fitDesc: "Wie jedes Bild die Karte füllt.",
			fits: {
				cover: "Karte füllen (zuschneiden)",
				contain: "Ganzes Bild einpassen",
			},
			controls: "Steuerung",
			controlsDesc:
				"Vorherige-/Pause-/Weiter-Schaltflächen und die Position bei Hover zeigen. Standardmäßig an.",
			caption: "Beschriftung",
			captionDesc:
				"Die Beschriftung jedes Bildes darüber anzeigen, ersatzweise seinen Dateinamen.",
			pauseOnHover: "Bei Hover pausieren",
			pauseOnHoverDesc: "Das aktuelle Bild halten, solange der Zeiger über der Karte ist.",
			openButton: "Öffnen-Button",
			openButtonDesc:
				"Eine Schaltfläche anzeigen, die das Bild in einem eigenen Tab öffnet. Standardmäßig aus.",
		},
		daily: {
			editable: "Bearbeitbar",
			editableDesc:
				"Die heutige Notiz direkt bearbeiten statt nur lesen. Speichert in den Vault.",
			openButton: "Öffnen-Button",
			openButtonDesc: "Eine Schaltfläche anzeigen, um die heutige Notiz im Editor zu öffnen.",
			info: "Tagesnotizen",
			infoDesc:
				"Die heutige Notiz wird aus Datumsformat und Ordner des Kern-Plugins für Tagesnotizen aufgelöst. Die Karte aktualisiert sich live, während du bearbeitest.",
		},
		periodic: {
			source: "Quelle",
			sourceDesc: "Aus welchem Plugin diese Karte ihre Notiz bezieht.",
			sources: {
				periodicNotes: "Periodic Notes",
				journals: "Journals",
			},
			journal: "Journal",
			journalDesc:
				"Welchem Journal diese Karte folgt. Sie zeigt immer dessen aktuelle " +
				"Notiz, sodass die Karte von selbst weitergeht, wenn der Zeitraum endet.",
			chooseJournal: "Journal wählen",
			noJournals: "Noch keine Journale",
			granularity: "Zeitraum",
			granularityDesc:
				"Welche periodische Notiz diese Karte zeigt. Es ist immer die aktuelle, sodass " +
				"die Karte von selbst weitergeht, wenn der Zeitraum endet.",
			granularities: {
				day: "Täglich",
				week: "Wöchentlich",
				month: "Monatlich",
				quarter: "Vierteljährlich",
				year: "Jährlich",
			},
			editable: "Bearbeitbar",
			editableDesc:
				"Die Notiz direkt bearbeiten statt nur lesen. Speichert in den Vault.",
			openButton: "Öffnen-Button",
			openButtonDesc: "Eine Schaltfläche anzeigen, um die Notiz im Editor zu öffnen.",
			info: "Periodic Notes",
			infoDesc:
				"Die Notiz wird aus eigenem Ordner, Datumsformat " +
				"und Vorlage des Periodic-Notes-Plugins aufgelöst, und eine fehlende wird von Periodic Notes " +
				"selbst erstellt. Die Karte aktualisiert sich live, während du bearbeitest.",
			missingDesc:
				"Diese Karte braucht das Community-Plugin Periodic Notes. Installiere und aktiviere " +
				"es und schalte dann hier den gewünschten Notiztyp ein.",
			journalsInfo: "Journals",
			journalsInfoDesc:
				"Die Notiz wird aus Ordner, Namensschema und Vorlage des Journals " +
				"aufgelöst, und eine fehlende wird von Journals selbst erstellt - samt " +
				"Abfragen. Die Karte aktualisiert sich live, während du bearbeitest.",
			journalsMissingDesc:
				"Diese Karte braucht das Community-Plugin Journals. Installiere und " +
				"aktiviere es und lege dann ein Journal an, dem sie folgen soll.",
		},
		web: {
			url: "URL",
			urlPlaceholder: "https://example.com",
			trusted: "Vertrauenswürdige Seite",
			trustedDesc:
				"Gib der Seite Same-Origin-Zugriff (Cookies, Speicher). Aktiviere das nur " +
				"für Seiten, denen du vertraust - es lockert die Iframe-Sandbox.",
			autoRefresh: "Automatische Aktualisierung",
			autoRefreshDesc:
				"Rendere diese Karte alle N Sekunden neu, um Änderungen zu übernehmen. 0 = aus.",
			refreshIntervalAria: "Aktualisierungsintervall in Sekunden",
		},
		recent: {
			display: "Darstellung",
			displayDesc: "Eine kompakte Liste von Zeilen oder ein Raster aus Kacheln mit dem Symbol über dem Namen.",
			displayList: "Liste",
			displayTiles: "Kacheln",
			titleAdvanced: "Erweitert",
			titleAdvancedDesc:
				"Notizen nach einer Frontmatter-Eigenschaft benennen statt nach dem Dateinamen - " +
				"aliases, oder ein title, den dein Vault dafür führt. Notizen ohne die " +
				"Eigenschaft behalten ihren Dateinamen. Aus zeigt Dateinamen.",
			titleProperty: "Titel aus einer Eigenschaft",
			titlePropertyDesc:
				"Eine Eigenschaft, deren erster nicht leerer Eintrag die Notiz benennt. Namen " +
				"werden ohne Rücksicht auf Groß- und Kleinschreibung verglichen; Notizen ohne " +
				"sie erscheinen mit ihrem Dateinamen.",
			titlePropertyPlaceholder: "aliases",
			fit: "An Kartenhöhe anpassen",
			fitDesc:
				"Liste so viele Dateien, wie die Karte hoch genug anzeigt, statt einer " +
				"festen Anzahl. Wenn du die Größe der Karte änderst, ändert sich, wie viele erscheinen.",
			count: "Anzahl der Dateien",
			countDesc: (max: number) =>
				`Wie viele zuletzt geöffnete Dateien aufgelistet werden - höchstens ${max}, so ` +
				`weit reicht Hearths Verlauf zuletzt geöffneter Dateien zurück.`,
			types: "Dateitypen",
			typesDesc: "Liste nur Dateien der ausgewählten Typen. Wähle eine beliebige Kombination; ohne Auswahl werden alle Typen angezeigt.",
		},
		recentModified: {
			display: "Darstellung",
			displayDesc: "Eine kompakte Liste von Zeilen oder ein Raster aus Kacheln mit dem Symbol über dem Namen.",
			displayList: "Liste",
			displayTiles: "Kacheln",
			titleAdvanced: "Erweitert",
			titleAdvancedDesc:
				"Notizen nach einer Frontmatter-Eigenschaft benennen statt nach dem Dateinamen - " +
				"aliases, oder ein title, den dein Vault dafür führt. Notizen ohne die " +
				"Eigenschaft behalten ihren Dateinamen. Aus zeigt Dateinamen.",
			titleProperty: "Titel aus einer Eigenschaft",
			titlePropertyDesc:
				"Eine Eigenschaft, deren erster nicht leerer Eintrag die Notiz benennt. Namen " +
				"werden ohne Rücksicht auf Groß- und Kleinschreibung verglichen; Notizen ohne " +
				"sie erscheinen mit ihrem Dateinamen.",
			titlePropertyPlaceholder: "aliases",
			fit: "An Kartenhöhe anpassen",
			fitDesc:
				"Liste so viele Dateien, wie die Karte hoch genug anzeigt, statt einer " +
				"festen Anzahl. Wenn du die Größe der Karte änderst, ändert sich, wie viele erscheinen.",
			count: "Anzahl der Dateien",
			countDesc: (max: number) =>
				`Wie viele zuletzt geänderte Dateien aufgelistet werden - höchstens ${max}.`,
			types: "Dateitypen",
			typesDesc: "Liste nur Dateien der ausgewählten Typen. Wähle eine beliebige Kombination; ohne Auswahl werden alle Typen angezeigt.",
		},
		bookmarks: {
			heading: "Ordner-Lesezeichen",
			folderTarget: "Ordner-Lesezeichen öffnen",
			folderTargetDesc:
				"Im Ordner-Browser von Hearth oder in Obsidians eigenem " +
				"Datei-Explorer in der Seitenleiste.",
		},
		folder: {
			folder: "Ordner",
			folderDesc: "Der Ordner, den diese Karte auflistet. Leer lassen für die Vault-Wurzel.",
			folderPlaceholder: "Projekte/2026",
			pickFolder: "Ordner wählen",
			sort: "Reihenfolge",
			sortDesc:
				"Wie der Inhalt sortiert wird. Bei Hearths eigenen Sortierungen stehen " +
				"Ordner vorn und werden nach Namen sortiert, wie im Datei-Explorer.",
			sorts: {
				explorer: "Wie im Datei-Explorer",
				name: "Name (A–Z)",
				nameDesc: "Name (Z–A)",
				modified: "Geändert (neueste zuerst)",
				modifiedAsc: "Geändert (älteste zuerst)",
				created: "Erstellt (neueste zuerst)",
				createdAsc: "Erstellt (älteste zuerst)",
			},
			show: "Anzeigen",
			showDesc: "Welche Inhalte des Ordners die Karte auflistet.",
			showAll: "Ordner und Dateien",
			showFolders: "Nur Ordner",
			showFiles: "Nur Dateien",
			display: "Darstellung",
			displayDesc: "Eine Liste von Zeilen oder ein Raster aus Kacheln.",
			displayList: "Liste",
			displayTiles: "Kacheln",
			count: "Anzahl der Einträge",
			countDesc:
				"Wie viele die Karte auflistet, bevor sie sagt, wie viele übrig sind. " +
				"Der Browser, den sie öffnet, ist nie begrenzt.",
			counts: "Anzahl je Unterordner",
			countsDesc: "Zeigt, wie viele Einträge jeder Unterordner enthält.",
			navigate: "Unterordner öffnen",
			navigateDesc:
				"In einem Dialog, in der Karte selbst — die dann eine Pfadzeile " +
				"mit einem Weg zurück erhält und dort bleibt, wo Sie waren — oder " +
				"in Obsidians eigenem Datei-Explorer in der Seitenleiste.",
			navigateModal: "Im Ordner-Browser",
			navigateCard: "In der Karte",
			navigateExplorer: "Im Datei-Explorer",
			browse: "Browser von der Karte aus öffnen",
			browseDesc:
				"Ein Klick auf die freie Fläche der Karte — oder auf ihre " +
				"Ordner-Schaltfläche — öffnet den Ordner in einem Browser mit " +
				"Pfadleiste, in dem jeder Ordner geöffnet werden kann.",
			browseIn: "Browser öffnen",
			browseInDesc:
				"In einem Dialog über dem Board — mit einer Schaltfläche, die ihn in " +
				"einen Tab verschiebt — oder direkt in einem eigenen Tab, wo der " +
				"Ordner die ganze Seite hat.",
			browseInModal: "In einem Dialog",
			browseInTab: "In einem neuen Tab",
			browserView: "Layout des Browsers",
			browserViewDesc:
				"Wie der Browser den Ordner zeigt, unabhängig von der Karte: eine " +
				"Liste von Zeilen oder größere Kacheln mit einer Vorschau jeder Notiz.",
			preview: "Notizvorschau",
			previewDesc: "Zeigt die ersten Zeilen des Textes jeder Notiz auf ihrer Kachel, ohne ihre Eigenschaften.",
			previewSize: "Schriftgröße der Vorschau",
			previewSizeDesc: "In Pixeln. Standardmäßig klein — genug, um eine Notiz wiederzuerkennen.",
			images: "Bildvorschau",
			imagesDesc:
				"Bilder zeigen sich selbst auf ihrer Kachel, und eine Notiz zeigt ihr " +
				"erstes eingebettetes Bild als Titelbild. Nur in der Leistungsstufe " +
				"„Voll“: Ein Bild ist die ganze dekodierte Datei, und genau das sollen " +
				"die leichteren Stufen vermeiden.",
		},
		calendar: {
			view: "Layout",
			viewDesc: "Monat zeigt ein Raster; Agenda listet die kommenden Tage.",
			viewMonth: "Monatsraster",
			viewAgenda: "Agenda",
			agendaDays: "Tage im Voraus",
			agendaDaysDesc: "Wie viele Tage die Agenda ab heute auflistet.",
			weekNumbers: "Kalenderwochen",
			weekNumbersDesc: "Zeige eine Spalte mit ISO-Kalenderwochen am linken Rand.",
			heatmap: "Aktivitätskarte",
			heatmapDesc: "Färbe jeden Tag nach der Notizaktivität an diesem Tag.",
			heatmapCounts: "Anzahlen der Aktivitätskarte",
			externalCalendars: "Externe Kalender",
			externalCalendarsDesc:
				"Abonniere ICS/iCal-Feeds (Google, iCloud, Fastmail, Nextcloud…). Termine erscheinen als farbige Punkte im Raster und werden in der Agenda-Ansicht aufgelistet.",
			operonTasks: "Operon-Aufgaben anzeigen",
			operonTasksDesc:
				"Markiere Tage mit fälliger Operon-Aufgabe und liste diese Aufgaben in der " +
				"Agenda. Liest über Operons Entwickler-API, daher muss Operon " +
				"unter Einstellungen → Hearth → Integrationen freigegeben sein. Aufgaben, die nur " +
				"geplant sind (ohne Fälligkeitsdatum), sind nicht enthalten.",
			operonTaskColor: "Farbe der Operon-Aufgaben",
			operonTaskColorDesc: "Farbe der Aufgabenmarkierungen. Standard ist die Akzentfarbe.",
			sourceNamePlaceholder: "Name",
			sourceUrlPlaceholder: "ICS/iCal-URL (https:// oder webcal://)",
			sourceShow: "Diesen Kalender anzeigen",
			sourceHide: "Diesen Kalender ausblenden",
			sourceRemove: "Kalender entfernen",
			addCalendar: "Kalender hinzufügen",
			refresh: "Aktualisieren alle",
			refreshDesc: "Wie oft Kalender neu geladen werden, in Minuten. 0 lädt nur beim Öffnen.",
			eventNoteHeading: "Terminnotizen",
			eventNoteDesc:
				"Die Notiz, die „Notiz erstellen“ im Termin-Popup anlegt. Sie funktioniert wie eine Vorlage des Obsidian Web Clippers: Name, Ordner, typisierte Eigenschaften und Inhalt, jeweils mit {{Variablen}} und Filtern.",
			eventNoteEnabled: "„Notiz erstellen“ anzeigen",
			eventNoteEnabledDesc: "Biete einen Button zum Erstellen einer Notiz im Termin-Details-Popup.",
			chipsHeading: "Eintragsdetails",
			chipsDesc:
				"Wähle, was jeder Agenda-Eintrag neben seinem Titel zeigt. Schalte aus, was du nicht brauchst - auf einer schmalen Karte konkurrieren die Markierungen mit dem Titel selbst.",
			chipTime: "Uhrzeit",
			chipTimeDesc: "Die Startzeit oder „Ganztägig“.",
			chipSource: "Kalendername",
			chipSourceDesc: "Aus welchem Kalender ein Eintrag stammt. Wird nur bei mehr als einer Quelle angezeigt.",
			chipStatus: "Status",
			chipStatusDesc: "Der TaskNotes-Status einer Aufgabe, z. B. „In Bearbeitung“. Standardmäßig aus.",
			chipPriority: "Priorität",
			chipPriorityDesc: "Die TaskNotes-Priorität einer Aufgabe, z. B. „Hoch“.",
			chipDue: "Fälligkeitsmarkierung",
			chipDueDesc: "Das „Fällig“-Abzeichen an einem Eintrag mit Fälligkeitsdatum.",
			chipRecurring: "Wiederholungsmarkierung",
			chipRecurringDesc: "Das „Wiederkehrend“-Abzeichen an einer sich wiederholenden Aufgabe.",
			chipTimeblock: "Zeitblock-Markierung",
			chipTimeblockDesc: "Das „Zeitblock“-Abzeichen an einer Aufgabe mit Zeitblock.",
			checkboxHeading: "Checkbox-Aufgaben",
			checkboxDesc:
				"Markdown-Checkbox-Aufgaben (- [ ] …) nach den Daten im Tasks-Format im Kalender anzeigen: 📅 fällig und ⏳ geplant. Aufgaben ohne Datum werden nicht angezeigt.",
			checkboxEnabled: "Checkbox-Aufgaben verwenden",
			checkboxEnabledDesc: "Checkbox-Aufgaben mit Datum aus deinen Notizen lesen.",
			checkboxScheduled: "Geplantes Datum",
			checkboxScheduledDesc: "Eine Aufgabe an ihrem ⏳ geplanten Datum anzeigen.",
			checkboxDue: "Fälligkeitsdatum",
			checkboxDueDesc: "Eine Aufgabe an ihrem 📅 Fälligkeitsdatum anzeigen.",
			checkboxCompletedDesc: "Abgehakte Aufgaben durchgestrichen im Kalender behalten.",
			checkboxCompleteDesc: "Bei jeder Aufgabe ein Kästchen zeigen, das sie in ihrer Notiz abhakt.",
			checkboxFolders: "Ordner",
			checkboxFoldersDesc: "Nur Notizen in diesen Ordnern lesen (durch Kommas getrennt). Leer liest den ganzen Vault.",
			checkboxColor: "Farbe",
			checkboxColorDesc: "Farbe der Checkbox-Aufgaben.",
			taskNotesHeading: "TaskNotes",
			taskNotesDesc:
				"Nutze TaskNotes als Terminquelle. Die Karte spiegelt, was der eigene Kalender von TaskNotes zeigt - geplante Aufgaben, Fälligkeitsdaten, wiederkehrende Vorkommen, Zeitblöcke und die in TaskNotes abonnierten Kalender - mit den eigenen Feldnamen, Status und Farben von TaskNotes.",
			taskNotesMissing:
				"TaskNotes ist in diesem Vault nicht aktiviert. Installiere und aktiviere es, um es als Kalenderquelle zu nutzen.",
			taskNotesEnabled: "TaskNotes nutzen",
			taskNotesEnabledDesc: "Zeichne TaskNotes-Einträge in diesem Kalender.",
			tasksCard: "Aufgabenkarte",
			standaloneTasks: "Separate Quellen verwenden",
			missingTasksCard: "Aufgabenkarte nicht verfügbar",
			tasksCardRangeDesc: "Einmalige Aufgaben vom Start- oder Plandatum bis zur Fälligkeit anzeigen. Für Stunden zwei Zeitangaben oder 08:00–19:00 vor dem Aufgabentitel verwenden.",
			taskNotesDateRange: "Aufgaben über den gesamten Zeitraum anzeigen",
			taskNotesDateRangeDesc: "Wenn geplante Aufgaben und Fälligkeitstermine sichtbar sind, werden einmalige Aufgaben auch an allen Tagen dazwischen angezeigt.",
			taskNotesScheduled: "Geplante Aufgaben",
			taskNotesScheduledDesc:
				"Aufgaben an ihrem geplanten Datum, skaliert nach ihrer Zeitschätzung.",
			taskNotesDue: "Fälligkeitsdaten",
			taskNotesDueDesc: "Aufgaben an ihrem Fälligkeitsdatum.",
			taskNotesRecurring: "Wiederkehrende Aufgaben",
			taskNotesRecurringDesc:
				"Rolle eine wiederkehrende Aufgabe in einen Eintrag pro Vorkommen aus. Aus zeigt nur ihr nächstes Datum.",
			taskNotesTimeblocks: "Zeitblöcke",
			taskNotesTimeblocksDesc: "Zeitblöcke, die in deine Tagesnotizen geschrieben sind.",
			taskNotesFollows: (on: boolean) =>
				`TaskNotes hat dies derzeit ${on ? "an" : "aus"}.`,
			taskNotesFollowReset: "TaskNotes folgen",
			taskNotesCompleted: "Erledigte anzeigen",
			taskNotesCompletedDesc: "Behalte erledigte Aufgaben durchgestrichen im Kalender.",
			taskNotesArchived: "Archivierte anzeigen",
			taskNotesArchivedDesc: "Schließe Aufgaben mit dem Archiv-Tag von TaskNotes ein.",
			taskNotesComplete: "Aus dem Kalender erledigen",
			taskNotesCompleteDesc:
				"Biete an jeder Aufgabe ein Kästchen zum Erledigen, das genau das zurückschreibt, was TaskNotes schreibt (pro Vorkommen bei wiederkehrenden Aufgaben).",
			taskNotesSubscriptions: "TaskNotes-Kalender",
			taskNotesSubscriptionsDesc: (count: number) =>
				`Zeige zusätzlich ${count} Kalender-Abonnement${count === 1 ? "" : "s"}.`,
			taskNotesSubscriptionsNone: "TaskNotes hat keine Kalenderabonnements anzuzeigen.",
			taskNotesSubLoaded: (count: number) =>
				`${count} Event${count === 1 ? "" : "s"} geladen.`,
			taskNotesSubPending: "Noch nicht geladen - unten aktualisieren.",
			taskNotesSubDisabled: "In TaskNotes deaktiviert.",
			taskNotesSubBlocked: "Nicht abgerufen: Externe Aufrufe sind in Hearths Einstellungen deaktiviert.",
			taskNotesSubFailed: (reason: string) => `Konnte nicht laden: ${reason}`,
			taskNotesSubNotCalendar: "die Antwort war kein iCalendar-Feed.",
			taskNotesSubMissingFile: "diese Datei ist nicht im Vault.",
			taskNotesSubRefresh: "Kalender aktualisieren",
			taskNotesColorBy: "Färben nach",
			taskNotesColorByDesc: "Woher die Farbe jeder Aufgabe stammt.",
			taskNotesColorStatus: "TaskNotes-Status",
			taskNotesColorPriority: "TaskNotes-Priorität",
			taskNotesColorFixed: "Eine feste Farbe",
			taskNotesColor: "Aufgabenfarbe",
			taskNotesColorDesc: "Wird für die feste Farbe genutzt und wenn TaskNotes keine definiert.",
			taskNotesDueColor: "Fälligkeitsfarbe",
			taskNotesDueColorDesc: "Optionale separate Farbe für Einträge mit Fälligkeitsdatum.",
			taskNotesTimeblockColor: "Zeitblock-Farbe",
			taskNotesTimeblockColorDesc: "Wird für Zeitblöcke ohne eigene Farbe genutzt.",
		},
		schedule: {
			view: "Öffnet in",
			viewDesc:
				"Die Ansicht, die die Karte beim Öffnen des Boards zeigt. Du kannst die Ansicht jederzeit direkt auf der Karte wechseln.",
			views: "Angebotene Ansichten",
			viewsDesc:
				"Welche Ansichten der Umschalter der Karte listet. Lass alle vier an, um jede mit einem Klick zu erreichen; eine einzelne Ansicht blendet den Umschalter ganz aus.",
			toolbar: "Werkzeugleiste",
			toolbarDesc:
				"Zeige die Navigationszeile: zurück, heute, vor, den angezeigten Zeitraum und den Ansichts-Umschalter. Aus heftet die Karte an den aktuellen Zeitraum.",
			dailyNotes: "Tagesnotizen",
			dailyNotesDesc:
				"Markiere Tage, die bereits eine Tagesnotiz haben, und öffne sie (oder biete das Erstellen an), wenn ein Tag angeklickt wird. Aus macht daraus einen reinen Terminkalender.",
			weekHeading: "Die Woche",
			firstDay: "Woche beginnt am",
			firstDayDesc: "An welchem Tag die Monats- und Wochenraster beginnen.",
			firstDayLocale: (day: string) => `Obsidian-Sprache folgen (${day})`,
			hideWeekends: "Wochenenden ausblenden",
			hideWeekendsDesc: "Lass Samstag und Sonntag aus den Monats- und Wochenrastern.",
			weekNumbers: "Kalenderwochen",
			weekNumbersDesc: "Zeige eine Kalenderwochen-Spalte am linken Rand.",
			clock: "Uhrzeit",
			clockDesc: "Wie Terminzeiten geschrieben werden.",
			clockLocale: "Obsidian-Sprache folgen",
			clock12: "12-Stunden (9:00 AM)",
			clock24: "24-Stunden (09:00)",
			monthHeading: "Monatsansicht",
			monthStyle: "Termine dargestellt als",
			monthStyleDesc:
				"Benannte Chips sind auf einer Karte mit Platz auf einen Blick lesbar; Punkte eignen sich für eine kleine Karte, so wie der Minikalender sie zeichnet.",
			monthStyleChips: "Benannte Chips",
			monthStyleDots: "Punkte",
			maxPerDay: "Termine pro Tag",
			maxPerDayDesc:
				"Wie viele Termine eine Tageszelle listet, bevor der Rest zu einem „+N weitere“-Link zusammengefasst wird. 0 listet alle und lässt die Zelle scrollen.",
			gridHeading: "Wochen- & Tagesansichten",
			gridDesc:
				"Das Zeitraster zeichnet standardmäßig den ganzen Tag und öffnet gescrollt zum ersten Termin - sodass nichts außerhalb der sichtbaren Stunden liegen kann. Enge die Stunden ein, wenn du lieber nur einen Teil des Tages sehen möchtest.",
			hours: "Dargestellte Stunden",
			hoursDesc:
				"Die erste und letzte Stunde des Rasters. Alles außerhalb wandert in die Ganztagsleiste darüber, statt zu verschwinden.",
			hoursMidnight: "Mitternacht",
			hourHeight: "Stundenhöhe",
			hourHeightDesc: "Wie hoch eine Stunde ist, in Pixeln. Höher zeigt mehr Details; niedriger passt mehr vom Tag hinein.",
			nowLine: "Aktuelle-Zeit-Linie",
			nowLineDesc: "Zeichne eine Linie über die heutige Spalte zur aktuellen Uhrzeit.",
			listHeading: "Listenansicht",
			listDays: "Aufgelistete Tage",
			listDaysDesc: "Wie weit die Liste ab dem angezeigten Tag in die Zukunft reicht.",
		},
		heatmap: {
			metric: "Metrik",
			weeks: "Wochen",
			weeksDesc: "Wie viele Wochen Verlauf angezeigt werden.",
			advanced: "Erweitert",
			advancedDesc:
				"Baue deine eigene Metrik: Nimm den Tag aus einem Frontmatter-Datum, summiere eine " +
				"Zahl statt Notizen zu zählen, und wähle, welche Notizen überhaupt zählen. " +
				"Aus zählt jede Notiz nach ihrem Dateidatum.",
			metricHeading: "Was gezählt wird",
			rangeHeading: "Zeitraum",
			source: "Tag stammt aus",
			sourceDesc: "Welches Datum entscheidet, auf welchem Quadrat eine Notiz landet.",
			sourceOptions: {
				modified: "Änderungsdatum",
				created: "Erstellungsdatum",
				property: "Ein Frontmatter-Datum",
			},
			dateProperty: "Datumseigenschaft",
			datePropertyDesc:
				"Der Frontmatter-Schlüssel mit dem Datum - date, due, published. Akzeptiert ein " +
				"Datum, ein Datum mit Uhrzeit oder einen [[Tagesnotiz]]-Link; eine Liste zählt einmal pro " +
				"Eintrag. Notizen ohne ihn werden übersprungen.",
			datePropertyPlaceholder: "date",
			value: "Jede Notiz addiert",
			valueDesc: "Eins pro Notiz oder die Zahl in einer Eigenschaft - gelesene Minuten, geschriebene Seiten, gelaufene Kilometer.",
			valueOptions: {
				count: "1 (Notizen zählen)",
				sum: "Eine Zahl aus einer Eigenschaft",
			},
			valueProperty: "Werteigenschaft",
			valuePropertyDesc:
				"Der Frontmatter-Schlüssel mit der zu addierenden Zahl. Notizen, deren Wert keine " +
				"Zahl ist, werden übersprungen statt als eins gezählt.",
			valuePropertyPlaceholder: "minuten",
			unit: "Einheit",
			unitDesc: 'Wie eine Einheit heißt, wenn ein Tag beschrieben wird - „5 Workouts“. Leer folgt der Metrik.',
			unitPlaceholder: "bearbeitete Notizen",
			rules: "Welche Notizen zählen",
			rulesDesc: "Bedingungen, die eine Notiz erfüllen muss, um gezählt zu werden. Ohne Regeln zählt jede Notiz.",
			match: "Verknüpfung",
			matchOptions: {
				all: "Alle Regeln (UND)",
				any: "Eine Regel (ODER)",
			},
			fieldOptions: {
				property: "Eigenschaft",
				tag: "Tag",
				folder: "Ordner",
				path: "Pfad",
			},
			opOptions: {
				is: "ist",
				isNot: "ist nicht",
				contains: "enthält",
				notContains: "enthält nicht",
				gt: "ist mehr als",
				lt: "ist weniger als",
				exists: "ist gesetzt",
				missing: "ist nicht gesetzt",
			},
			keyPlaceholder: "property",
			valuePlaceholder: "Wert",
			addRule: "Regel hinzufügen",
			removeRule: "Regel entfernen",
			gridHeading: "Raster",
			gridColor: "Farbe",
			gridColorDesc:
				"Färbe die Kästchen mit einer eigenen Farbe statt mit der Akzentfarbe des Themes — hilfreich, wenn beide zu ähnlich sind oder mehrere Raster Verschiedenes zählen.",
			gridColorReset: "Akzentfarbe des Themes verwenden",
		},
		stats: {
			advanced: "Erweitert",
			advancedDesc:
				"Wähle, welche Statistiken angezeigt werden, schlüssele Anhänge nach Dateityp auf und füge " +
				"eigene Zähler hinzu. Aus zeigt den Standardsatz.",
			builtins: "Anzuzeigende Statistiken",
			builtinsDesc: "Wähle, welche eingebauten Statistiken erscheinen. Die Tagesserie erscheint nur, wenn Tagesnotizen eingerichtet sind.",
			attachmentTypes: "Anhangsaufschlüsselung",
			attachmentTypesDesc: "Füge für jeden ausgewählten Dateityp eine eigene Zählkachel hinzu (Bilder, PDFs, …).",
			customCounts: "Eigene Zähler",
			customCountsDesc:
				"Jede Zeile zählt die Dateien, die auf eine Abfrage passen, und zeigt die Gesamtzahl als Kachel. " +
				"Die Abfragesyntax entspricht der Suchleiste: #tag, key:value für eine Eigenschaft oder einfacher Text.",
			labelPlaceholder: "Beschriftung",
			iconPlaceholder: "Symbol",
			queryPlaceholder: "#project or status:active",
			addCount: "Zähler hinzufügen",
			removeCount: "Zähler entfernen",
		},
		metricOptions: {
			modified: "Notizen bearbeitet",
			created: "Notizen erstellt",
		},
		savedSearch: {
			query: "Abfrage",
			queryDesc:
				"Gleiche Syntax wie die Suchleiste: einfacher Text für Namen/Inhalte, #tag für " +
				"Tags oder key:value für eine Frontmatter-Eigenschaft.",
			queryPlaceholder: "#project or status:active or meeting notes",
			display: "Darstellung",
			displayDesc: "Zeige Treffer als kompakte Liste oder als Kacheln.",
			displayList: "Liste",
			displayTiles: "Kacheln",
			maxResults: "Max. Treffer",
			maxResultsDesc: "Die meisten Treffer, die auf einmal angezeigt werden.",
			variables: "Variablen",
			variablesHint:
				"Anklicken setzt sie an die Cursorposition ein. Ein Datumsfilter ändert das Format, z. B. {{today|date:\"YYYY-MM\"}}.",
			vars: {
				today: "Das heutige Datum (YYYY-MM-DD)",
				now: "Datum und Uhrzeit jetzt",
				yesterday: "Das gestrige Datum",
				tomorrow: "Das morgige Datum",
			},
		},
		searchBar: {
			placeholder: "Platzhalter",
			placeholderDesc:
				"Text, der im leeren Feld steht. Leer lassen, um den aus " +
				"Einstellungen → Erscheinungsbild zu nutzen.",
			filters: "Filterzeile",
			filtersDesc:
				"Zeige die Dateityp-Chips unter dem Feld, dieselben wie in der " +
				"Suchleiste der Kopfzeile. Sie brauchen eine höhere Karte, um Platz zu haben.",
			filterTypes: "Filter-Chips",
			filterTypesDesc:
				"Welche Chips diese Karte anbietet. Ein Chip erscheint nur, wenn der Vault " +
				"tatsächlich diese Dateiart enthält.",
			strictFilters: "Nur diese Typen",
			strictFiltersDesc:
				"Nur die Dateitypen durchsuchen, deren Chips diese Leiste anzeigt — jeder " +
				"Chip gilt als gewählt, ein weiterer Klick grenzt die Suche enger ein.",
			strictFiltersAbove:
				"Auf diesem Board oder vaultweit unter Einstellungen → Suche bereits an; " +
				"hier nicht abschaltbar.",
			filterTypeGlobalOff:
				"Für jede Suchleiste unter Einstellungen → Suche → Filter-Chips ausgeblendet.",
			instantAnswers: "Sofortantworten",
			instantAnswersDesc:
				"Schalte Antworten für diese Suchleiste aus. Was auf dem Board oder im ganzen Tresor aus ist, bleibt hier aus.",
			instantAnswerOff: "Auf diesem Board oder im ganzen Tresor ausgeschaltet.",
			instantAnswersVaultOff: "Sofortantworten sind unter Einstellungen → Suche für den ganzen Tresor ausgeschaltet.",
			button: "Button",
			buttonDesc:
				"Ein Aktionsbutton neben dem Feld: Erstelle eine neue Notiz oder durchsuche das " +
				"Web nach dem, was im Feld steht.",
			buttonNone: "Keiner",
			buttonNewNote: "Neue Notiz",
			buttonSearchOnline: "Online suchen",
			seamless: "Nahtlos",
			seamlessDesc:
				"Entferne den Kartenrahmen - kein Rand, Hintergrund oder Titelzeile - sodass dies " +
				"als eigenständige Suchleiste auf dem Board erscheint.",
			sizeNote:
				"Das Feld ist so hoch wie die Karte - ziehe die Kartenkante in " +
				"Anordnen, um die Leiste dicker oder schmaler zu machen.",
		},
		tiles: {
			heading: "Buttons",
			sizing: "Buttongröße",
			sizingDesc:
				"Ob die Buttons die Karte füllen - alle sichtbar, egal wie " +
				"groß die Karte ist, mit ihr wachsend und schrumpfend - oder eine feste " +
				"Pixelgröße behalten, sodass eine Karte, die für alle zu klein ist, scrollt. Gefüllte Buttons hören " +
				"auf zu schrumpfen, sobald sie zu klein zur Bedienung würden, in beide Richtungen, und eine " +
				"Karte, die dafür zu klein ist, scrollt ebenfalls. Karten von vor " +
				"dieser Einstellung bleiben beim festen Stil, bis du sie umstellst; " +
				"jeder Stil behält seine eigenen Größen, sodass Zurückwechseln wiederherstellt, was du " +
				"hattest.",
			sizingScale: "Karte füllen",
			sizingFixed: "Feste Größe (alt)",
			across: "Buttons nebeneinander",
			acrossDesc:
				"Wie viele Buttons breit die Karte ist und damit wie breit ein Button ist: ein " +
				"Bruchteil der Karte, bis zur Mindestgröße, die ein Button behält. Ihre " +
				"Höhe funktioniert genauso - die Zeilen teilen sich die verfügbare Höhe der Karte " +
				"untereinander - sodass eine kürzere Karte kürzere Buttons bedeutet statt " +
				"versteckter. Ein Button kann weiterhin zwei oder drei Zellen breit " +
				"(oder hoch) gemacht werden, indem du seine rechte untere Ecke im Anordnungsmodus ziehst - oder " +
				"eine halbe Zelle, da das Raster in beide Richtungen halbe Schritte erlaubt.",
			minSize: "Minimale Buttongröße",
			minSizeDesc:
				"Wie klein ein ganzer Button werden darf, in Pixeln, bevor die Karte scrollt " +
				"statt sie weiter zu schrumpfen - ein Halbzellen-Button stoppt bei " +
				"der Hälfte. Standardmäßig niedrig, damit Buttons passen statt dass eine " +
				"Bildlaufleiste erscheint; erhöhe ihn, um sie auf einer oft klein gemachten Karte komfortabel zu halten, " +
				"und die Karte scrollt, wenn sie nicht mehr passen.",
		},
		links: {
			heading: "Links",
			autoShift: "Auto-Verschieben (Beta)",
			autoShiftDesc:
				"Wenn an, schieben Kacheln einander beim Ziehen beiseite (wie " +
				"Handy-Widgets). Standardmäßig aus - Kacheln sind frei formbar und dürfen sich überlappen.",
			labelPlaceholder: "Beschriftung",
			iconPlaceholder: "Symbol",
			pickCommand: "Befehl wählen…",
			targetUrl: "Ziel (URL)",
			targetNote: "Ziel (Notizpfad)",
			targetFolder: "Ziel (Ordnerpfad)",
			folderTarget: "Ordner-Schaltfläche öffnen",
			folderTargetDesc:
				"Im Ordner-Browser von Hearth oder in Obsidians eigenem " +
				"Datei-Explorer in der Seitenleiste.",
			moveUp: "Nach oben",
			moveDown: "Nach unten",
			removeLink: "Link entfernen",
			addLink: "Link hinzufügen",
			addCommand: "Befehl hinzufügen",
			buttonSize: "Buttongröße",
			buttonSizeDesc:
				"Standardgröße der Kacheln. Ändere die Größe einer einzelnen Kachel, indem du " +
				"im Anordnen-Modus ihre rechte untere Ecke ziehst.",
		},
		templater: {
			missing: "Templater ist nicht aktiviert",
			missingDesc:
				"Diese Karte erstellt Notizen über das Templater-Plugin - installiere und " +
				"aktiviere es, und diese Kacheln funktionieren. Sonst muss hier vorerst " +
				"nichts geändert werden.",
			autoShift: "Auto-Verschieben (Beta)",
			autoShiftDesc:
				"Wenn an, schieben Kacheln einander beim Ziehen beiseite (wie " +
				"Handy-Widgets). Standardmäßig aus - Kacheln sind frei formbar und dürfen sich überlappen.",
			buttonSize: "Buttongröße",
			buttonSizeDesc:
				"Standardgröße der Kacheln. Ändere die Größe einer einzelnen Kachel, indem du ihre " +
				"rechte untere Ecke ziehst.",
			heading: "Vorlagen",
			labelPlaceholder: "Beschriftung",
			pickTemplate: "Vorlage wählen…",
			pickTemplateTooltip: "Wähle die Templater-Vorlage, die diese Kachel ausführt",
			pickFolderTooltip:
				"Wähle den Ordner für die neue Notiz. Der Vault-Stamm bedeutet „dort, " +
				"wo Obsidian neue Notizen ablegt“.",
			filenamePlaceholder: "Dateiname",
			filenameTooltip:
				"Name für die neue Notiz, ohne Endung. {{date}}, {{date:FMT}}, " +
				"{{time}}, {{time:FMT}} und {{prompt}} werden ersetzt. Leer lassen, damit " +
				"Templater sie benennt.",
			openOn: "Öffnet die neue Notiz - klicken, um sie stattdessen still abzulegen",
			openOff: "Legt die neue Notiz still ab - klicken, um sie stattdessen zu öffnen",
			removeTile: "Kachel entfernen",
			addTile: "Vorlage hinzufügen",
			tokensHelp:
				"Dateinamen dürfen {{date}}, {{date:YYYY-MM}}, {{time}}, {{time:HH-mm}} " +
				"und {{prompt}} nutzen, das dich vor dem Erstellen der Notiz nach dem Rest des Namens fragt. " +
				"Alles innerhalb der Vorlage selbst - <% tp.* %>, deine Userskripte, tp.system.prompt() - gehört Templater " +
				"und läuft genau wie über Templaters Befehl.",
			tokensHelpScoped: (folder: string) =>
				`Die Auswahl listet die Vorlagen in „${folder}“, Templaters eigenem ` +
				"Vorlagenordner. Dateinamen dürfen {{date}}, {{date:YYYY-MM}}, {{time}}, " +
				"{{time:HH-mm}} und {{prompt}} nutzen, das dich vor dem Erstellen der Notiz nach dem Rest des Namens fragt. " +
				"Alles innerhalb der Vorlage selbst - " +
				"<% tp.* %>, deine Userskripte, tp.system.prompt() - gehört Templater " +
				"und läuft genau wie über Templaters Befehl.",
		},
		tasks: {
			tabs: {
				heading: "Tab-Zeilen",
				headingDesc:
					"Zeilen mit Tabs oberhalb der Aufgaben. Jede Zeile filtert, was die Zeilen darüber " +
					"übrig gelassen haben — wähle in der ersten Zeile ein Projekt, dann eine Priorität innerhalb " +
					"dieses Projekts in der zweiten. Die Auswahl gilt nur für diese Sitzung; " +
					"das Umschalten eines Tabs schreibt nie in deinen Vault.",
				add: "Zeile hinzufügen",
				addDesc: (count: number) => `Eine Karte kann bis zu ${count} Zeilen haben.`,
				empty: "Keine Tab-Zeilen. Die Karte zeigt ihre Aufgaben unverändert.",
				untitled: (n: number) => `Zeile ${n}`,
				facet: "Tabs bestehen aus",
				facetDesc:
					"Was jeder Tab in dieser Zeile liest. Im Auto-Modus bekommen nur Werte, " +
					"welche die Aufgaben der Karte tragen, einen Tab; eine festgelegte Zeile " +
					"zeigt genau die von dir aufgelisteten Werte — auch ohne Treffer.",
				mode: "Welche Tabs",
				modeDesc: "Jeder Wert, den die Aufgaben tragen, oder nur die von dir aufgelisteten — in deiner Reihenfolge.",
				modeAuto: "Jeder gefundene Wert",
				modeFixed: "Nur die von mir aufgelisteten",
				values: "Werte",
				valuesDesc: "Kommagetrennt, in Tab-Reihenfolge. Bei Tags ist ein führendes # optional.",
				valuesPlaceholder: "arbeit, zuhause, nebenprojekt",
				label: "Zeilenbeschriftung",
				labelDesc: "Wird vor den Tabs angezeigt. Leer zeigt nur das Symbol der Zeile.",
				labelPlaceholder: "Projekt",
				other: "„Sonstige“-Tab hinzufügen",
				otherDesc: "Ein letzter Tab für die Aufgaben, auf die kein Tab dieser Zeile passt.",
				all: "„Alle“-Tab hinzufügen",
				allDesc: "Ein erster Tab, der die Auswahl dieser Zeile aufhebt. Empfohlen.",
				remove: "Diese Zeile entfernen",
				moveUp: "Nach oben",
				moveDown: "Nach unten",
				unsupported: (facet: string) => `Diese Quelle kennt keine ${facet} für Tabs.`,
				layoutNote:
					"Tab-Zeilen erscheinen in den Layouts Liste und Board. Die Matrix behält ihre eigenen " +
					"Prioritäten und ignoriert sie.",
				tuiHelp: "t  Tab-Zeilen",
			},
			source: "Quelle",
			sourceDesc:
				"Markdown-Checkboxen funktionieren überall. TaskNotes liest die " +
				"Aufgaben-Notizen dieses Plugins über Frontmatter (Feldnamen konfigurierbar unter " +
				"Einstellungen → Hearth, da TaskNotes keine API für Abfragen durch andere Plugins bietet). " +
				"Kanban liest eine einzelne Board-Notiz des Kanban-Plugins, eine Spalte pro Überschrift. " +
				"Das Tasks-Plugin liest die Aufgaben dieses Plugins — seine Status und " +
				"sein Aufgabenformat — von Hearth gezeichnet, mit Umschalten, Bearbeiten und Erstellen des Plugins.",
			sourceCheckbox: "Markdown-Checkboxen",
			sourceTaskNotes: "TaskNotes-Plugin",
			sourceKanban: "Kanban-Plugin",
			sourceObsidianTasks: "Tasks-Plugin",
			tasksQuery: "Tasks-Abfrage",
			tasksQueryDesc:
				"Zusätzliche Tasks-Anweisungen, angehängt nach den obigen Zeilen für " +
				"Bereich, Erledigung und Aufgabenanzahl — in der Abfragesprache des " +
				"Tasks-Plugins (z. B. „sort by due“). Leer lassen für die Vorgaben der Karte.",
			tasksQueryPlaceholder: "z. B. sort by due",
			tasksDestination: "Neue Aufgaben kommen nach",
			tasksDestinationDesc:
				"Wohin der Erstellen-Dialog des Tasks-Plugins eine neue Aufgabe legt: " +
				"in die heutige Tagesnotiz (wird bei Bedarf erstellt) oder in eine bestimmte Notiz.",
			tasksDestinationDaily: "Heutige Tagesnotiz",
			tasksDestinationNote: "Eine bestimmte Notiz",
			tasksDestinationNoteDesc: "Die Notiz, an die neue Aufgaben angehängt werden.",
			tasksDestinationNotePlaceholder: "z. B. Notizen/Aufgaben.md",
			pickNote: "Notiz wählen",
			kanbanBoard: "Board-Notiz",
			kanbanBoardDesc:
				"Das zu lesende Board des Kanban-Plugins. Leer lassen, um die erste " +
				"Notiz im Bereich mit einem „kanban-plugin“-Frontmatter-Schlüssel automatisch zu erkennen.",
			kanbanBoardPlaceholder: "Automatisch erkennen",
			pickBoard: "Kanban-Board wählen",
			kanbanExtended: "Termine & Prioritäten",
			kanbanExtendedDesc:
				"Liest die Termine, Priorität und Wiederholungsmarkierungen auf jeder Karte " +
				"(kompatibel mit dem obsidian-tasks-Plugin), damit sie als " +
				"Indikatoren erscheinen, die Liste sortieren und von der Karte aus " +
				"bearbeitet werden können. Aus liest Karten als reinen Text.",
			checkboxExtended: "Termine & Prioritäten",
			checkboxExtendedDesc:
				"Liest die Termine, Priorität und Wiederholungsmarkierungen direkt an jeder " +
				"Checkbox (kompatibel mit dem obsidian-tasks-Plugin), damit sie als " +
				"Indikatoren erscheinen, die Liste sortieren und über das " +
				"Rechtsklick-Menü des Eintrags bearbeitet werden können. Aus liest Checkboxen als reinen Text.",
			checkboxStatuses: "Aufgabenstatus (Board-Spalten)",
			checkboxStatusesDesc:
				"Die Checkbox-Status, die als Spalten auf einem Kanban-Board gezeigt werden, einer pro Zeile " +
				"als „[symbol] Label“ - das Symbol ist das Zeichen in „- [ ]“. " +
				"„(done)“ hinzufügen, um einen Status als abgeschlossen zu markieren. Das Ziehen " +
				"einer Karte in eine Spalte schreibt dessen Symbol. Leer lassen für die Standardauswahl (Offen, In Bearbeitung, Erledigt).",
			quickView: "Schnellansicht bei Klick",
			quickViewDesc:
				"Ein Klick auf eine Aufgabe öffnet ein kompaktes Popover - dessen Metadaten und " +
				"Beschreibung, direkt bearbeitbar, mit Schaltflächen zum Öffnen der vollständigen Notiz " +
				"oder Löschen der Aufgabe - statt die Notiz sofort zu öffnen. Aus " +
				"öffnet die Notiz bei Klick.",
			convertTemplate: "Notizvorlage",
			convertTemplateDesc:
				"Die Notiz startet mit dieser Vorlage. Eine Templater-Vorlage läuft über " +
				"Templater, wenn es installiert ist; sonst werden {{title}}, {{date}} und " +
				"{{time}} ersetzt. Leer lassen für eine leere Notiz.",
			convertTemplatePlaceholder: "z. B. Templates/Task.md",
			pickTemplate: "Vorlagen-Notiz wählen",
			convertScrape: "Metadaten in Frontmatter übernehmen",
			convertScrapeDesc:
				"Beim Umwandeln einer Karte in eine Notiz deren Termine, Priorität und " +
				"Wiederholungsmarkierungen in das YAML-Frontmatter der neuen Notiz verschieben, statt " +
				"die Emoji-Markierungen auf dem Board-Link zu lassen.",
			newTaskAsNote: "Neue Aufgaben als Notizen",
			newTaskAsNoteDesc:
				"Jede neue Karte sofort als eigene Notiz erstellen (ein Link auf dem Board), " +
				"statt als Inline-Checkbox - mit Ordner, Vorlage und " +
				"Frontmatter-Optionen unter „Notizen aus Aufgaben“, genau wie „In Notiz umwandeln“.",
			layout: "Layout",
			layoutDesc:
				"Liste oder ein nach Status gruppiertes Kanban-Board. Auf dem Board Karten " +
				"zwischen Spalten ziehen, Spaltenköpfe zum Sortieren ziehen, mit dem " +
				"Augen-Symbol einer Spalte sie ausblenden und mit dem Häkchen-Symbol Aufgaben automatisch " +
				"abschließen lassen. Eine Karte rechtsklicken, um sie in eine eigene Notiz umzuwandeln. In der Eisenhower-Matrix Aufgaben zwischen Quadranten ziehen, um ihre Priorität zu ändern.",
			layoutDescReadonly:
				"Liste, ein nach den Status des Tasks-Plugins gruppiertes Kanban-Board oder " +
				"eine Eisenhower-Matrix nach Priorität. Board und Matrix gruppieren die " +
				"Aufgaben des Plugins, bleiben aber schreibgeschützt — Ziehen zwischen Status " +
				"oder Quadranten würde die Zeile am Plugin vorbei umschreiben — während die " +
				"Liste über das Plugin selbst abhakt, bearbeitet und erstellt.",
			layoutList: "Liste",
			layoutKanban: "Kanban-Board",
			layoutMatrix: "Eisenhower-Matrix",
			matrixLayout: "Aufbau des Kreuzes",
			matrixUrgency: "Dringlichkeit verläuft",
			matrixUrgencyDesc: "Welche Achse dringend von nicht dringend trennt; die Wichtigkeit nimmt die andere.",
			matrixUrgencyColumns: "Quer (Spalten)",
			matrixUrgencyRows: "Senkrecht (Zeilen)",
			matrixUrgentSide: "Seite für dringend",
			matrixImportantSide: "Seite für wichtig",
			matrixSideLeft: "Links",
			matrixSideRight: "Rechts",
			matrixSideTop: "Oben",
			matrixSideBottom: "Unten",
			matrixNames: "Achsennamen",
			matrixNamesDesc: "Wie die Enden der Achsen und die Leiste der nicht zugeordneten Aufgaben auf der Karte heißen. Leer nimmt den eingebauten Namen.",
			matrixAxisName: {
				urgent: "Dringend",
				notUrgent: "Nicht dringend",
				important: "Wichtig",
				notImportant: "Nicht wichtig",
				unsorted: "Leiste „Nicht zugeordnet“",
			},
			matrixQuadrants: "Quadranten",
			matrixQuadrantsDesc:
				"Name jedes Quadranten und die Prioritäten, die eine Aufgabe hineinbringen. " +
				"Ein Name lässt sich auch auf der Karte per Doppelklick ändern.",
			matrixName: "Name",
			matrixHeading: "Eisenhower-Matrix",
			matrixDesc:
				"Wie die vier Quadranten ihre Aufgaben bekommen und wie Achsen und " +
				"Quadranten heißen.",
			matrixUrgencyFrom: "Dringlichkeit kommt von",
			matrixUrgencyFromDesc:
				"Priorität — jeder Quadrant enthält eine Gruppe von Prioritäten (die " +
				"klassische Matrix). Frist — eine Aufgabe ist dringend, wenn ihre Frist " +
				"nahe ist; die Quadranten kreuzen das mit der Wichtigkeit.",
			matrixUrgencyFromPriority: "Priorität",
			matrixUrgencyFromDeadline: "Die Frist",
			matrixUrgentWithin: "Dringend innerhalb (Tage)",
			matrixUrgentWithinDesc:
				"Eine Aufgabe ist dringend, wenn ihre Frist — das Fälligkeitsdatum oder, " +
				"ohne Fälligkeit, das geplante Datum — heute, bereits vorbei oder " +
				"höchstens so viele Tage entfernt ist. Aufgaben ohne beides sind nicht dringend.",
			matrixDeadlineNote:
				"Mit der Dringlichkeit aus Fristen ist die Matrix schreibgeschützt: der " +
				"Platz einer Aufgabe folgt aus Datum und Priorität, ein Ablegen müsste " +
				"eines erfinden. Klicke eine Aufgabe an, um sie zu ändern.",
			matrixImportance: "Wichtigkeit",
			matrixImportanceDesc:
				"Welche Prioritäten als wichtig gelten. Eine Priorität in keiner Gruppe " +
				"lässt ihre Aufgaben in der Leiste „Nicht zugeordnet“.",
			matrixImportant: "Wichtig",
			matrixNotImportant: "Nicht wichtig",
			matrixQuadrantsDescDeadline:
				"Name und Farbe jedes Quadranten. Welche Aufgaben hineinkommen, folgt " +
				"aus den Prioritätsgruppen oben und der Frist.",
			matrixQuadrant: {
				do: "Erledigen – dringend & wichtig",
				schedule: "Planen – wichtig, nicht dringend",
				delegate: "Delegieren – dringend, nicht wichtig",
				eliminate: "Streichen – weder noch",
			},
			matrixQuadrantWrites: (priority: string) => `Eine hier abgelegte Aufgabe bekommt: ${priority}.`,
			matrixQuadrantEmpty: "Keine Priorität gewählt – dieser Quadrant bleibt leer und nimmt nichts an.",
			matrixChipElsewhere: (quadrant: string) => `Zurzeit in „${quadrant}“ – klicken, um sie hierher zu verschieben`,
			matrixShowUnsorted: "Nicht zugeordnete Aufgaben zeigen",
			matrixShowUnsortedDesc:
				"Eine Leiste unter der Matrix mit den Aufgaben, die kein Quadrant enthält. " +
				"Eine dort abgelegte Aufgabe verliert ihre Priorität.",
			matrixReset: "Matrix auf Standard zurücksetzen",
			matrixQuadrantColour: "Farbe",
			matrixQuadrantColourDesc: "Die Farbe dieses Quadranten auf der Karte. Leer folgt dem Theme.",
			matrixQuadrantColourReset: "Zurück zur Theme-Farbe",
			noteFromTask: "Notizen aus Aufgaben",
			noteFromTaskDesc:
				"Was die Schaltfläche „Notiz erstellen“ einer Aufgabe und „In Notiz " +
				"umwandeln“ im Rechtsklick-Menü anlegen: eine nach der Aufgabe benannte " +
				"Notiz in diesem Ordner aus dieser Vorlage. Die Aufgabe wird zu einem Link darauf.",
			convertFolder: "Ordner",
			convertFolderDesc:
				"Wo die Notiz angelegt wird; ein fehlender Ordner wird erstellt. Leer " +
				"lassen für Obsidians Standardort für neue Notizen.",
			convertFolderPlaceholder: "z. B. Projekte/Aufgaben",
			pickFolder: "Ordner wählen",
			display: "Anzeige",
			kanbanColumns: "Kanban-Spalten",
			kanbanHidden: (columns: string) => `Ausgeblendet: ${columns}`,
			kanbanDoneColumns: (columns: string) => `Auto-Abschluss: ${columns}`,
			kanbanCustomOrder: "Benutzerdefinierte Spaltenreihenfolge ist festgelegt.",
			showAll: "Alle anzeigen",
			resetColumns: "Spaltenreihenfolge, Sichtbarkeit & Abschluss-Spalten zurücksetzen",
			doneStatuses: "Als abgeschlossen gewertete Status",
			doneStatusesDesc:
				"TaskNotes-Quelle: welche Statuswerte als abgeschlossen gelten (ausgeblendet, " +
				"außer „Erledigte anzeigen“ ist an, und durchgestrichen, wenn angezeigt), einer pro " +
				"Zeile. Leer lassen, um nur den Erledigt-Wert aus Einstellungen → Hearth zu verwenden. " +
				"Z. B. „canceled“ hinzufügen, um abgebrochene Aufgaben ebenfalls als abgeschlossen zu werten.",
			doneStatusesPlaceholder: "done\ncanceled",
			fields: "Felder",
			fieldsFollowGlobal:
				"Folgt den Feldern aus Einstellungen → Hearth → Integrationen. Einschalten, " +
				"um dieser Karte eigene zu geben.",
			fieldsOwnDesc:
				"Diese Quelle folgt nicht der vaultweiten TaskNotes-Liste. Einschalten, " +
				"um dieser Karte eigene Felder zu geben — ausgehend von dem, was die Karte " +
				"schon immer gezeigt hat.",
			fieldsCustomize: "Anpassen…",
			fieldBroken: "Dieses Feld konnte nicht angezeigt werden",
			fieldsTitle: "Aufgabenfelder",
			fieldsHint:
				"Alles, was eine Aufgabe zeigt, der Reihe nach. Ein Feld definierst du selbst: " +
				"benenne es, wähle die Darstellung und gib die Schlüssel an, die es liest.",
			fieldsEmpty: "Noch keine Felder - Aufgaben zeigen nur ihren Text.",
			fieldsNone: "Keine - Aufgaben zeigen nur ihren Text.",
			fieldsApplyClose: "Übernehmen & schließen",
			fieldsApplyDesc: "Übernehmen ohne zu schließen, um weiter anzupassen.",
			fieldsReset: "Alle Felder entfernen",
			fieldUnnamed: "Unbenanntes Feld",
			fieldDefaultName: (n: number) => `Feld ${n}`,
			fieldAdd: "Feld hinzufügen",
			fieldEdit: "Feld bearbeiten",
			fieldRemove: "Feld entfernen",
			fieldMoveUp: "Nach oben",
			fieldMoveDown: "Nach unten",
			fieldExpand: "Erweitern",
			fieldCollapse: "Einklappen",
			fieldName: "Name",
			fieldNameDesc: "Wie dieses Feld heißt. Nur auf Aufgaben gezeigt, wenn du es unten verlangst.",
			fieldNamePlaceholder: "z. B. Priorität",
			fieldShowName: "Namen auf Aufgaben zeigen",
			fieldShowNameDesc: "Jeden Wert mit dem Feldnamen einleiten („Priorität: Dringend“).",
			fieldDisplay: "Darstellung",
			fieldDisplayDesc:
				"Wie die Werte dieses Felds gezeichnet werden. Die letzten beiden zeigen nichts auf der " +
				"Aufgabe und färben stattdessen die ganze Zeile oder Karte, und nur ein Feld kann " +
				"sie verwenden. „Farbiger Punkt mit Label“ ist die eigene Form der Priorität und wird " +
				"Feldern angeboten, die eine lesen. Eine Beschreibung ist immer ein eigener Block " +
				"aus Unterpunkten.",
			fieldAmbientTaken: (name: string) =>
				`Einfärben und Leuchten werden bereits von „${name}“ verwendet. Eine Aufgabe hat einen Hintergrund ` +
				`und einen Ring, daher kann nur ein Feld sie übernehmen.`,
			fieldAmbientIgnored: (name: string) =>
				`Dieses Feld färbt nichts: „${name}“ färbt oder umringt die Aufgabe bereits, ` +
				`und nur ein Feld kann das. Gib einem davon eine andere Darstellung.`,
			fieldStyles: {
				pill: "Chip",
				dot: "Farbiger Punkt",
				dotlabel: "Farbiger Punkt mit Label",
				text: "Reiner Text",
				hue: "Ganze Aufgabe einfärben",
				glow: "Leuchten um die Aufgabe",
				hidden: "Ausgeblendet",
			},
			fieldOpacity: "Stärke",
			fieldOpacityDesc:
				"Wie stark die Farbe aufgetragen wird. Nur die Farbe des Werts wird verwendet - " +
				"ein Wert ohne gesetzte Farbe lässt die Aufgabe unverändert.",
			fieldKeys: "Schlüssel",
			fieldKeysDesc:
				"Woher dieses Feld liest. Jeder Schlüssel mit Wert zeigt einen an, " +
				"sodass ein Feld mehrere Metadaten unter einem Namen sammeln kann.",
			fieldKeysEmpty: "Noch keine Schlüssel - dieses Feld zeigt nichts.",
			fieldNoKeys: "Keine Schlüssel",
			fieldAddKey: "Schlüssel hinzufügen",
			fieldAddKeyDesc:
				"Hearths eigene Werte erreichen die Priorität einer Checkbox-Zeile, eine Board-Spalte " +
				"und die erkannten Termine; eine Eigenschaft liest alles in deinem Frontmatter.",
			fieldAddBuiltin: "Was Hearth liest",
			fieldAddProperty: "Frontmatter-Eigenschaft",
			fieldAddKeyTyped: "Eigenschaftsnamen tippen…",
			fieldAddKeyPlaceholder: "Eigenschaftsname",
			fieldRemoveKey: "Schlüssel entfernen",
			fieldPickProperty: "In deinen Notizen gefundene Eigenschaften",
			fieldPickBuiltin: "Werte, die Hearth selbst erkennt",
			fieldKeyAlreadyAdded: (key: string) => `„${key}“ ist bereits ein Schlüssel auf diesem Feld.`,
			fieldMapValues: "Werte & Farben",
			fieldMappedValues: (n: number) => `${n} Wert(e) zugeordnet`,
			fieldNoMappings: "Werte werden wie geschrieben gezeigt",
			fieldMapHint:
				"Zeige für jeden Wert ein schöneres Label und eine Farbe. Werte, die du nicht zuordnest, " +
				"erscheinen trotzdem, als sie selbst.",
			fieldMapEmpty: "Noch keine Werte zugeordnet.",
			fieldEmptyTitle: "Wenn leer",
			fieldEmptyDesc:
				"Gezeigt, wenn die Aufgabe für diesen Schlüssel keinen Wert hat — zum Beispiel " +
				"ein „Normal“-Chip bei einer nicht gesetzten Priorität. Nur wenn das ganze Feld nichts gezeichnet hat.",
			fieldEmptyPlaceholder: "Anzuzeigende Bezeichnung, z. B. Normal",
			fieldDateKey: "Als Datum gezeigt",
			fieldIsDate: "Als Datum behandeln",
			fieldIsDateDesc:
				"Diese Eigenschaft als relatives Datum zeigen („Morgen“), je nachdem einfärben, ob " +
				"der Termin vergangen ist, heute oder bevorsteht, und mit einem Kalender bearbeiten.",
			fieldDateHint:
				"Ein Datum hat keine festen Werte zum Zuordnen, daher wird es nach seiner Lage " +
				"gefärbt. Ein Label ist optional - leer lassen, um das Datum selbst zu behalten.",
			fieldDateLabelPlaceholder: "Anzeigen als (optional)",
			dateRelations: {
				"<today": "Vor heute",
				today: "Heute",
				">today": "Nach heute",
			},
			fieldNotMappable:
				"Dieser Schlüssel hat keine festen Werte zum Zuordnen - er behält sein eigenes Format.",
			fieldMatchPlaceholder: "z. B. hoch",
			fieldLabelPlaceholder: "Optional",
			fieldValueColumn: "Wert in deinen Notizen",
			fieldWhenColumn: "Lage des Datums",
			fieldShownColumn: "Auf der Aufgabe gezeigt als",
			fieldColorColumn: "Farbe",
			fieldAddMapping: "Wert hinzufügen",
			fieldValuesFound: (n: number) => `Aus deinen Notizen (${n})`,
			fieldRemoveMapping: "Wert entfernen",
			fieldPickValue: "Werte, die dieser Schlüssel anderswo in deinem Vault annimmt",
			fieldLineValuesHint:
				"Diese Werte stammen aus Aufgabenzeilen — tippe sie ein, um Bezeichnung oder Farbe zuzuordnen.",
			fieldColor: "Farbe",
			fieldColorCustom: "Eigene Farbe",
			fieldColorClear: "Keine Farbe",
			colorNames: {
				"--color-red": "Rot",
				"--color-orange": "Orange",
				"--color-yellow": "Gelb",
				"--color-green": "Grün",
				"--color-cyan": "Cyan",
				"--color-blue": "Blau",
				"--color-purple": "Violett",
				"--color-pink": "Pink",
			},
			sourceNames: {
				status: "Status (TaskNotes)",
				column: "Board-Spalte (Kanban)",
				priority: "Priorität",
				start: "Startdatum",
				scheduled: "Geplantes Datum",
				due: "Fälligkeitsdatum",
				doneDate: "Erledigt-Datum",
				description: "Beschreibung",
				note: "Notiz",
				tags: "Tags",
				id: "Task-ID",
				dependsOn: "Hängt ab von",
				onCompletion: "Bei Abschluss",
				createdDate: "Erstellt",
				cancelledDate: "Abgebrochen",
				recurrence: "Wiederholung",
			},
			showCompleted: "Abgeschlossene anzeigen",
			showCompletedKanbanDesc:
				"Abgeschlossene Aufgaben erscheinen auf einem Kanban-Board immer in der Erledigt-Spalte.",
			maxTasks: "Max. gezeigte Aufgaben",
			maxTasksDesc: "Sortiert nach Fälligkeitsdatum (überfällige/zuerst fällige zuerst), dann nach Datei.",
			folders: "Ordner",
			scope: "Bereich",
			scopeAll: "Gesamter Vault",
			scopeWhitelist: "Nur diese Ordner",
			scopeBlacklist: "Überall außer diesen Ordnern",
			foldersDesc: "Ein Ordnerpfad pro Zeile.",
		},
		favorites: {
			display: "Darstellung",
			displayDesc: "Eine kompakte Liste von Zeilen oder ein Raster aus Kacheln mit dem Symbol über dem Namen.",
			displayList: "Liste",
			displayTiles: "Kacheln",
			titleAdvanced: "Erweitert",
			titleAdvancedDesc:
				"Notizen nach einer Frontmatter-Eigenschaft benennen statt nach dem Dateinamen - " +
				"aliases, oder ein title, den dein Vault dafür führt. Notizen ohne die " +
				"Eigenschaft behalten ihren Dateinamen. Aus zeigt Dateinamen.",
			titleProperty: "Titel aus einer Eigenschaft",
			titlePropertyDesc:
				"Eine Eigenschaft, deren erster nicht leerer Eintrag die Notiz benennt. Namen " +
				"werden ohne Rücksicht auf Groß- und Kleinschreibung verglichen; Notizen ohne " +
				"sie erscheinen mit ihrem Dateinamen.",
			titlePropertyPlaceholder: "aliases",
			heading: "Favoriten",
			headingDesc: "Notizen, die jede Favoriten-Karte zeigt.",
			ownList: "Dieser Karte eine eigene Liste geben",
			ownListOn:
				"Diese Karte zeigt ihre eigenen Notizen und ignoriert die vaultweite Liste. Ausschalten, um wieder den Favoriten des Vaults zu folgen - die Liste unten wird verworfen.",
			ownListOff:
				"Diese Karte folgt den vaultweiten Favoriten, wie jede andere Favoriten-Karte. Einschalten, um ihr eine eigene Liste zu geben, ausgehend von der aktuell gezeigten.",
			moveUp: "Nach oben",
			moveDown: "Nach unten",
			remove: "Entfernen",
			addFavorite: "Favorit hinzufügen",
		},
		clock: {
			style: "Stil",
			styleDigital: "Digital",
			styleAnalog: "Analog",
			styleStacked: "Gestapelt",
			styleFlip: "Klappzahlen",
			styleRing: "Ringe",
			styleShapes: "Formen (Expressive)",
			styleOrbit: "Orbit (Expressive)",
			styleExpressiveDesc: "Das Expressive-Design (Tab Stil) bringt die Zifferblätter Formen und Orbit mit.",
			styleFallbackDesc: (face: string) =>
				`Dieses Zifferblatt gehört zum Expressive-Design (Tab Stil); eine klassische Karte zeigt stattdessen ${face}.`,
			hourFormat: "Zeitformat",
			hourFormatAuto: "Automatisch (Gebietsschema)",
			hourFormat12: "12 Stunden",
			hourFormat24: "24 Stunden",
			showSeconds: "Sekunden anzeigen",
			showGreeting: "Begrüßung anzeigen",
			playful: "Verspielte Begrüßungen",
			playfulDesc: "Freche, zufällige Begrüßungen statt der schlichten.",
			greetingOverride: "Begrüßung überschreiben",
			greetingOverrideDesc: "Leer lassen für die automatische Begrüßung.",
			date: "Datum",
			dateFull: "Wochentag, Tag Monat",
			dateLong: "Wochentag, Tag Monat Jahr",
			dateShort: "Kurz (Gebietsschema)",
			dateIso: "ISO (2026-06-29)",
			dateWeekday: "Nur Wochentag",
			dateCustom: "Eigenes Format…",
			dateNone: "Ausgeblendet",
			customFormat: "Eigenes Datumsformat",
			customFormatDesc: "Ein moment.js-Format, z. B. ddd D MMM oder YYYY/MM/DD.",
			customFormatPlaceholder: "ddd D MMM",
		},
		countdown: {
			label: "Beschriftung",
			labelDesc: "Steht mittig über dem Countdown. Leer lassen für keine — der Kartentitel oben bleibt getrennt.",
			labelPlaceholder: "Lauras Geburtstag",
			target: "Zieltermin",
			targetDesc: "Zählt bis zu diesem Zeitpunkt in der lokalen Zeit deines Geräts herunter.",
			clearTarget: "Löschen",
			clearTargetDesc: "Das Datum entfernen und den leeren Zustand der Karte zeigen.",
			style: "Stil",
			styleDesc: "Worum die Karte gebaut ist: die Zahl, eine Reihe von Einheitenblöcken, die Kalenderseite des Ziels oder eine einzelne Zeile.",
			styleBig: "Große Zahl",
			styleBlocks: "Blöcke",
			styleCalendar: "Kalenderseite",
			styleMinimal: "Eine Zeile",
			format: "Zeigt",
			formatDesc: "Wie viel der verbleibenden Zeit ausgeschrieben wird. Sekunden brauchen Bewegung, daher entfallen sie auf den Stufen Reduziert und Minimal.",
			formatAuto: "Die größte Einheit (9 Monate, 14 Tage, 10 Stunden)",
			formatMonthsDays: "Monate und Tage",
			formatDaysHours: "Tage und Stunden",
			formatDaysHoursMinutes: "Tage, Stunden und Minuten",
			formatFull: "Tage, Stunden, Minuten und Sekunden",
			showTarget: "Zieldatum anzeigen",
			clickSwitch: "Klicken wechselt das Format",
			clickSwitchDesc: "Ein Klick auf die Karte schaltet durch die fünf Formate. Die Einstellung bleibt unverändert; die Wahl gilt bis zum Neuaufbau des Boards.",
		},
		calculator: {
			angleUnit: "Winkeleinheit",
			angleUnitDesc: "Einheit, die Winkelfunktionen wie sin und cos annehmen.",
			degrees: "Grad",
			radians: "Radiant",
			keypad: "Tastenfeld",
			keypadDesc:
				"Bildschirm-Tastenfeld auf der Karte zeigen: einfach (Ziffern und Operationen) oder wissenschaftlich (zusätzlich Funktionen, Potenzen und Konstanten).",
			keypadNone: "Ausgeblendet",
			keypadBasic: "Einfach",
			keypadScientific: "Wissenschaftlich",
			separator: "Zahlenformat",
			separatorDesc: "Dezimaltrennzeichen für die Ergebnisse dieser Karte und für die Dezimaltaste des Tastenfelds. Folgt Einstellungen → Suchleiste, sofern hier nichts anderes gewählt ist.",
			separatorDot: "1,234.5 (Punkt)",
			separatorComma: "1 234,5 (Komma)",
		},
		dataview: {
			language: "Abfragetyp",
			languageDesc:
				"Dataview Query Language (TABLE / LIST / TASK) oder DataviewJS-Code.",
			languageDql: "Dataview-Abfrage (DQL)",
			languageJs: "DataviewJS",
			query: "Abfrage",
			queryDqlDesc:
				"Eine Dataview-Abfrage, geschrieben genau wie in einem ```dataview-Codeblock " +
				"(ohne die Zäune). Läuft ohne „current note“, daher funktionieren globale Abfragen " +
				"vollständig, aber this.file-relative Abfragen haben keine Datei zum Auflösen.",
			queryJsDesc:
				"DataviewJS-Code, wie in einem ```dataviewjs-Block (ohne die Zäune). " +
				"Die dv-API ist verfügbar. Führt beliebigen JavaScript-Code aus - nur Code verwenden, dem du vertraust.",
			queryDqlPlaceholder:
				'TABLE file.mtime AS "Modified" FROM #project SORT file.mtime DESC',
			queryJsPlaceholder: "dv.list(dv.pages('#project').file.link)",
		},
		datacore: {
			language: "Abfragetyp",
			languageDesc:
				"Eine Datacore-Abfrage, als Live-Liste dargestellt, oder ein Datacore-Skript, das seine eigene Ansicht zeichnet.",
			languageQuery: "Datacore-Abfrage",
			languageJsx: "Skript (JSX)",
			languageJs: "Skript (JS)",
			languageTsx: "Skript (TSX)",
			languageTs: "Skript (TS)",
			query: "Abfrage",
			queryDesc:
				"Eine Datacore-Abfrage, z. B. @page and #project. Hearth stellt die Treffer als " +
				"Live-Liste aus Links dar. Läuft ohne „current note“, daher funktionieren globale Abfragen " +
				"vollständig, aber dateirelative haben keine Datei zum Auflösen.",
			queryPlaceholder: "@page and #project",
			script: "Skript",
			scriptDesc:
				"Ein Datacore-Skript, wie in einem ```datacorejsx-Block (ohne die Zäune). " +
				"Die dc-API ist verfügbar und das Skript gibt die zu rendernde Ansicht zurück. Führt " +
				"beliebigen Code aus - nur Code verwenden, dem du vertraust.",
			scriptPlaceholder:
				"return function View() {\n\tconst pages = dc.useQuery(\"@page and #project\");\n\treturn <dc.List rows={pages} renderer={(p) => <dc.Link link={p.$link} />} />;\n}",
			pageSize: "Zeilen pro Seite",
			pageSizeDesc: "Die erzeugte Liste mit so vielen Zeilen seitenweise anzeigen. 0 zeigt alle Treffer auf einmal.",
		},
		git: {
			missing: "Das Git-Plugin ist nicht aktiviert",
			missingDesc:
				"Diese Karte ist ein Fenster zum Git-Community-Plugin - installiere und aktiviere " +
				"es und verweise es auf ein Repository, damit die Karte etwas anzeigt.",
			sections: "Bereiche",
			actions: "Schaltflächen",
			destructive: "Kann nicht rückgängig gemacht werden.",
			removeAction: "Diese Schaltfläche entfernen",
			addAction: "Schaltfläche hinzufügen",
			addActionPlaceholder: "Wählen…",
			actionStyle: "Schaltflächenstil",
			actionStyleDesc: "Nur Symbole sind kompakt; Labels machen eine breite Karte lesbar.",
			actionStyles: {
				icon: "Nur Symbol",
				labelled: "Symbol und Label",
			},
			committing: "Commit",
			commitScope: "Was committet wird",
			commitScopeDesc:
				"Welche Dateien die Schaltflächen „Commit“ und „Commit-and-sync“ einschließen.",
			commitScopes: {
				smart: "Bereitgestellte Dateien, wenn welche bereitgestellt sind, sonst alles",
				all: "Alles",
				staged: "Nur bereitgestellte Dateien",
			},
			askForMessage: "Nach Nachricht fragen",
			askForMessageDesc:
				"Das Git-Plugin jedes Mal nach einer Commit-Nachricht fragen lassen, genau wie seine " +
				"Befehle „…with specific message“.",
			commitMessage: "Commit-Nachricht",
			commitMessageDesc:
				"Wird von den Commit-Schaltflächen dieser Karte verwendet. Leer lassen, um die " +
				"eigene Commit-Nachrichten-Vorlage des Git-Plugins zu verwenden.",
			commitMessagePlaceholder: "Vault-Sicherung: {{date}}",
			skipConfirm: "Bestätigungen überspringen",
			skipConfirmDesc:
				"Verwerfende Aktionen sofort ausführen statt zuerst zu fragen. Verworfene " +
				"Änderungen können nicht wiederhergestellt werden.",
			display: "Anzeige",
			changeLimit: "Gezeigte geänderte Dateien",
			changeLimitDesc: "0 listet jede geänderte Datei.",
			showPaths: "Ordner anzeigen",
			showPathsDesc: "Den Ordner jeder geänderten Datei unter ihrem Namen anzeigen.",
			logLimit: "Gezeigte Commits",
			logLimitDesc: "Wie viele neuere Commits der Log-Bereich auflistet.",
			refresh: "Neu einlesen alle",
			refreshDesc:
				"Minuten zwischen zusätzlichen Lesevorgängen des Repositorys, zusätzlich zum Folgen der " +
				"eigenen Aktualisierungen des Git-Plugins. 0 - die Voreinstellung - folgt nur diesen Aktualisierungen, " +
				"was bereits alles in Obsidian Erledigte abdeckt.",
		},
		operon: {
			view: "Ansicht",
			viewDesc: "Was diese Karte aus Operon zeichnet.",
			viewList: "Aufgabenliste",
			viewBoard: "Status-Board",
			viewAgenda: "Agenda",
			viewTimer: "Timer",
			scope: "Bereich",
			scopeDesc:
				"Eine der eigenen Bereichsansichten von Operon verwenden oder die Filter unten anwenden. " +
				"Operon entscheidet, was als überfällig oder heute anstehend gilt, damit seine " +
				"Bereiche korrekt bleiben, wenn sich seine Regeln weiterentwickeln.",
			scopeQuery: "Eigene Filter",
			scopeNormal: "Alle Aufgaben",
			scopeToday: "Heute anstehend",
			scopeOverdue: "Überfällig",
			scopeRecent: "Zuletzt bearbeitet",
			createAs: "Neue Aufgaben",
			createAsDesc:
				"Was das „+“ der Karte Operon erstellen lässt. Operons Standard folgt seinen eigenen " +
				"Einstellungen; die anderen beiden wählen, welches seiner konfigurierten Ziele verwendet wird - " +
				"nützlich, wenn eines davon nicht aufgelöst werden kann. Wohin die Aufgabe tatsächlich geht, " +
				"entscheidet so oder so Operon.",
			createAsDefault: "Operons Standard",
			createAsInline: "Inline, in einer Notiz",
			createAsFile: "Eigene Notiz",
			agendaDays: "Tage im Voraus",
			agendaDaysDesc: "Wie viele Tage die Agenda abdeckt, einschließlich heute.",
			count: "Gezeigte Aufgaben",
			countDesc: "Maximale Aufgaben in der Liste oder pro Board-Spalte.",
			pipelines: "Pipelines",
			pipelinesDesc: "Auf diese Operon-Pipelines beschränken. Keine Auswahl bedeutet alle.",
			statuses: "Status",
			statusesDesc: "Auf diese Operon-Status beschränken. Keine Auswahl bedeutet alle.",
			priorities: "Prioritäten",
			prioritiesDesc: "Auf diese Operon-Prioritäten beschränken. Keine Auswahl bedeutet alle.",
			checkbox: "Abschluss",
			checkboxDesc: "Welche Abschlusszustände eingeschlossen werden. Standardmäßig nur offene Aufgaben.",
			checkboxOpen: "Offen",
			checkboxDone: "Erledigt",
			checkboxCancelled: "Abgebrochen",
			text: "Texttreffer",
			textDesc: "Nur Aufgaben, deren Beschreibung diesen Text enthält.",
			sort: "Sortierung",
			sortDesc:
				"Reihenfolge der Liste und jeder Board-Spalte. Offene Aufgaben stehen immer " +
				"vor abgeschlossenen. Der Schalter kehrt die Richtung um.",
			sortSmart: "Smart (Datum, Priorität, Alter)",
			sortDue: "Datum",
			sortPriority: "Priorität",
			sortCreated: "Erstellt",
			sortAlpha: "Alphabetisch",
			showDue: "Termine anzeigen",
			showPriority: "Priorität anzeigen",
			showStatus: "Status anzeigen",
			showRecurrence: "Wiederholungsmarkierung anzeigen",
			showTracker: "Markierung für laufenden Timer anzeigen",
			showPinned: "Markierung für angeheftete Aufgaben anzeigen",
			showFile: "Notiznamen anzeigen",
			noOptions: "Füge zuerst eine Operon-Karte zum Board hinzu, um diese Optionen zu laden",
		},
		clip: {
			name: "Notizname",
			nameDesc: "Der Name der neuen Notiz. Jedes Feld hier versteht {{Variablen}}.",
			folder: "Ordner",
			folderDesc: "Wohin neue Notizen kommen. Auch hier gehen Variablen, z. B. Clippings/{{feed}}. Leer = Tresor-Wurzel.",
			folderPlaceholder: "Tresor-Wurzel",
			pickFolder: "Ordner wählen",
			properties: "Eigenschaften",
			propertiesDesc: "Jeder Wert ist eine Vorlage. Eine Eigenschaft, die leer herauskommt, fehlt in der Notiz.",
			propertyName: "Name",
			propertyValue: "Wert, z. B. {{title}}",
			addProperty: "Eigenschaft hinzufügen",
			removeProperty: "Eigenschaft entfernen",
			resetProperties: "Zurück zu den Standard-Eigenschaften",
			types: {
				text: "Text",
				list: "Liste",
				number: "Zahl",
				checkbox: "Kontrollkästchen",
				date: "Datum",
				datetime: "Datum & Uhrzeit",
			},
			body: "Notizinhalt",
			bodyDesc: "Der Text der Notiz.",
			resetBody: "Zurück zum Standardinhalt",
			template: "Vorlagennotiz",
			templateDesc: "Optional. Ihr Text eröffnet den Inhalt, mit denselben Variablen gefüllt.",
			pickTemplate: "Vorlagennotiz wählen",
			clearTemplate: "Vorlage entfernen",
			linkKey: "Verknüpfungs-Eigenschaft",
			linkKeyDesc: "Merkt sich, woraus die Notiz entstand, damit dasselbe Element seine Notiz öffnet statt eine weitere anzulegen. Leer: immer eine neue Notiz.",
			variables: "Variablen",
			variablesHint: "Klicke eine an, um sie an der Cursorposition einzufügen.",
			filters: "Filter",
			filtersHint: "Filter mit | an eine Variable hängen, z. B. {{published|date:\"D. MMMM YYYY\"}} oder {{title|lower|truncate:40}}.",
			vars: {
				title: "Der Titel",
				date: "Der Tag, an dem es stattfindet",
				start: "Wann es beginnt",
				end: "Wann es endet",
				location: "Wo es stattfindet",
				description: "Die Beschreibung",
				url: "Der Link",
				calendar: "Der Name des Kalenders",
				uid: "Die ID des Termins",
				link: "Die Webadresse des Eintrags",
				content: "Der volle Text, als Markdown",
				html: "Der volle Text, wie der Feed ihn schickt (HTML)",
				excerpt: "Eine kurze Zusammenfassung als Text",
				published: "Wann er erschien",
				author: "Wer ihn schrieb",
				feed: "Der Name des Feeds",
				feedUrl: "Die Adresse des Feeds",
				categories: "Seine Kategorien, als Liste",
				image: "Die Adresse seines Bildes",
				id: "Die ID des Eintrags im Feed",
				today: "Das heutige Datum",
				now: "Datum und Uhrzeit jetzt",
			},
			filterDocs: {
				date: { syntax: "date:\"YYYY-MM-DD\"", desc: "Datum formatieren (moment.js-Kürzel)" },
				lower: { syntax: "lower", desc: "kleinschreibung" },
				upper: { syntax: "upper", desc: "GROSSSCHREIBUNG" },
				title: { syntax: "title", desc: "Jedes Wort Groß" },
				capitalize: { syntax: "capitalize", desc: "Erster Buchstabe groß" },
				trim: { syntax: "trim", desc: "Leerzeichen an den Enden entfernen" },
				truncate: { syntax: "truncate:80", desc: "Auf eine Länge kürzen, mit …" },
				replace: { syntax: "replace:\"a\",\"b\"", desc: "Jedes a durch b ersetzen" },
				default: { syntax: "default:\"Text\"", desc: "Dies nehmen, wenn der Wert leer ist" },
				split: { syntax: "split:\",\"", desc: "Text in eine Liste teilen" },
				join: { syntax: "join:\", \"", desc: "Liste zu Text verbinden" },
				first: { syntax: "first", desc: "Erstes Element einer Liste" },
				last: { syntax: "last", desc: "Letztes Element einer Liste" },
				list: { syntax: "list", desc: "Markdown-Aufzählung" },
				wikilink: { syntax: "wikilink", desc: "Jedes Element als [[Link]]" },
				link: { syntax: "link:\"Bezeichnung\"", desc: "Markdown-Link auf die Adresse" },
				blockquote: { syntax: "blockquote", desc: "Jede Zeile mit > zitieren" },
				safe_name: { syntax: "safe_name", desc: "Zeichen entfernen, die kein Dateiname enthalten darf" },
			},
			preview: "Vorschau",
			previewOf: (name: string) => `Gefüllt aus „${name}“.`,
			previewSample: "Gefüllt aus einem erfundenen Beispiel.",
			previewTemplate: (path: string) => `(zuerst der Text von ${path})`,
			copied: (text: string) => `${text} kopiert`,
			sampleEvent: {
				title: "Projektstart",
				location: "Raum 4",
				description: "Agenda: Ziele, Verantwortliche, erster Meilenstein.",
				calendar: "Arbeit",
			},
			sampleEntry: {
				title: "Wochenrückblick Nr. 42",
				feed: "Beispiel-Newsletter",
				author: "Erika Mustermann",
				content: "Diese Woche: drei Dinge, die sich zu lesen lohnen, und eines, das man auslassen kann.",
			},
		},
		rss: {
			feeds: "Feeds",
			namePlaceholder: "Name (optional)",
			urlPlaceholder: "https://example.com/feed.xml",
			addFeed: "Feed hinzufügen",
			removeFeed: "Feed entfernen",
			github: "Von GitHub hinzufügen",
			githubDesc:
				"Gib ein Repository als owner/repo ein (oder füge dessen URL ein) und wähle, was du verfolgen willst - Hearth erstellt den Atom-Feed für dich.",
			githubPlaceholder: "owner/repo",
			githubReleases: "Releases",
			githubCommits: "Commits",
			githubBoth: "Releases & Commits",
			githubAdd: "Repo hinzufügen",
			githubInvalid: "Gib ein Repository als owner/repo ein.",
			githubReleasesName: "{repo} releases",
			githubCommitsName: "{repo} commits",
			mergeAll: "Kombinierter „Alle“-Tab",
			mergeAllDesc:
				"Einen führenden Tab hinzufügen, der jeden Feed zu einem Strom vereint, neueste zuerst.",
			display: "Anzeige",
			layout: "Layout",
			layoutDesc: "Wie jeder Eintrag gezeigt wird.",
			layoutList: "Liste (Titel + Datum)",
			layoutCards: "Karten (Auszug + Bild)",
			layoutCompact: "Kompakt (Schlagzeilen)",
			itemLimit: "Einträge pro Feed",
			itemLimitDesc: "Wie viele neuere Einträge gezeigt werden.",
			refresh: "Automatisch aktualisieren (Minuten)",
			refreshDesc: "Wie oft Feeds erneut abgerufen werden. 0 = nur beim Öffnen.",
			showImages: "Bilder anzeigen",
			showImagesDesc: "Vorschaubilder der Einträge zeigen, wenn der Feed sie liefert.",
			showExcerpt: "Auszug anzeigen",
			showExcerptDesc: "Einen kurzen Textausschnitt unter jedem Eintrag zeigen.",
			showDate: "Datum anzeigen",
			showDateDesc: "Die Veröffentlichungszeit jedes Eintrags zeigen.",
			reading: "Lesen",
			openIn: "Einträge öffnen in",
			openInDesc: "Wohin ein Klick auf einen Eintrag führt. Ein Eintrag ohne Webseite – etwa ein Newsletter – öffnet sich immer im Leser von Hearth.",
			openInBrowser: "Browser",
			openInDialog: "Leser (Dialog)",
			openInTab: "Leser (Tab)",
			readerImages: "Bilder im Leser",
			readerImagesDesc: "Ein Bild wird vom Server des Absenders geladen, und der erfährt so, dass du den Eintrag geöffnet hast – Newsletter rechnen damit. „Fragen“ zeigt eine Schaltfläche zum Laden.",
			imagesAsk: "Fragen",
			imagesAlways: "Immer laden",
			imagesNever: "Nie laden",
			unreadOnly: "Nur ungelesene",
			unreadOnlyDesc: "Nur Einträge zeigen, die du noch nicht geöffnet hast. Der Filterknopf auf der Karte schaltet das ebenfalls.",
			noteHeading: "Als Notiz speichern",
			noteDesc: "Was „Als Notiz speichern“ im Leser aus einem Eintrag macht – eine Vorlage wie beim Obsidian Web Clipper: jedes Feld versteht {{Variablen}}, Filter formen sie.",
			noteEnabled: "„Als Notiz speichern“ anbieten",
			noteEnabledDesc: "Die Aktion im Leser und im Menü eines Eintrags zeigen.",
		},
		market: {
			symbols: "Symbole",
			symbolsDesc: "Was die Karte verfolgt, in der Reihenfolge, in der es gezeichnet wird. Stile für ein Instrument zeigen das erste.",
			noSymbols: "Noch nichts – suche unten oder tippe ein Symbol und füge es so hinzu.",
			moveUp: "Nach oben",
			moveDown: "Nach unten",
			remove: "Entfernen",
			holding: "Bestand",
			quantity: "Anteile",
			cost: "Einstandskurs",
			search: "Hinzufügen",
			searchDesc:
				"Nach Name oder Symbol suchen oder eines eintippen und direkt hinzufügen: AAPL, 0700.HK, 510300, EUR/USD, BTC-USD, fund:161725, cg:bitcoin.",
			searchDisabled: "Die Suche ist aus, solange externe Aufrufe deaktiviert sind. Ein getipptes Symbol lässt sich trotzdem hinzufügen.",
			searchPlaceholder: "Apple, 沪深300, EUR/USD…",
			searchEmpty: "Gib zuerst einen Namen oder ein Symbol ein",
			searchButton: "Suchen",
			addTyped: "So hinzufügen",
			noResults: "Nichts gefunden. Versuch es mit dem Symbol selbst oder füge es so hinzu.",
			add: "Hinzufügen",
			added: "Hinzugefügt",
			appearance: "Darstellung",
			style: "Stil",
			styleDesc: "Minimal, Spotlight und Chart zeigen ein Instrument, die anderen alle.",
			styles: {
				minimal: "Minimal – Kurs und Veränderung",
				spotlight: "Spotlight – Kurs, Chart und Kennzahlen",
				chart: "Chart – randlos",
				list: "Watchlist",
				tiles: "Kacheln",
				ticker: "Laufband",
				portfolio: "Portfolio",
				lookup: "Suche – direkt auf der Karte",
			},
			design: "Design",
			designDesc: "Klassisch oder Material 3 Expressive: Chips, Tonflächen in deiner Akzentfarbe und weiche Formen.",
			designClassic: "Klassisch",
			designExpressive: "Expressive",
			upColor: "Farbe für Anstieg",
			upColorDesc: "Grün für einen Anstieg in den meisten Ländern, Rot in China, Japan und Korea. Automatisch folgt der Sprache von Obsidian.",
			upColorAuto: "Automatisch",
			upColorGreen: "Grün hoch, Rot runter",
			upColorRed: "Rot hoch, Grün runter",
			range: "Chart-Zeitraum",
			rangeDesc: "Der Zeitraum der Sparklines.",
			rangeDescSingle: "Der Zeitraum, mit dem der Chart startet. Die Chips auf der Karte wechseln ihn.",
			change: "Veränderung zeigen als",
			changePercent: "Prozent",
			changeAbsolute: "Betrag",
			changeBoth: "Beides",
			baseCurrency: "Portfoliowährung",
			baseCurrencyDesc: "Summen werden zu den täglichen EZB-Kursen umgerechnet.",
			baseCurrencyAuto: "Automatisch (die meisten Positionen)",
			animate: "Laufband bewegen",
			animateDesc: "Aus steht das Band still und lässt sich von Hand scrollen. Auf einer reduzierten Leistungsstufe immer aus.",
			display: "Was angezeigt wird",
			showName: "Namen",
			showSparkline: "Sparklines",
			showStats: "Kennzahlen",
			showMarketState: "Börse geöffnet oder geschlossen",
			showUpdated: "Zuletzt aktualisiert",
			refresh: "Aktualisieren alle (Minuten)",
			refreshDesc: "0 aktualisiert nur beim Öffnen des Boards. Kurse werden zwischen Karten geteilt, eine geschlossene Börse wird höchstens halbstündlich geprüft.",
		},
		tension: {
			about: "Kagi News · World Tension",
			aboutDesc:
				"Kagi News lässt ein Sprachmodell die Weltnachrichten des Tages lesen und die globale Spannung von 0 (ruhig) bis 100 (in Flammen) bewerten. Das ist die Einschätzung eines Modells, keine Messung. Ein Klick auf die Karte öffnet den Index bei Kagi News.",
			appearance: "Darstellung",
			style: "Stil",
			styleDesc: "Minimal zeigt den Wert und seine Lage auf der Skala; Künstlerisch malt ein Dorf, das mit steigendem Wert vom Frieden in den Krieg gerät.",
			styleMinimal: "Minimal",
			styleArtistic: "Künstlerisch",
			animate: "Animieren",
			animateDesc: "Das Diorama bewegt sich: die Windmühle, der Rauch, die Flugzeuge. Leistungsstufe und reduzierte Bewegung können es trotzdem anhalten.",
			display: "Was angezeigt wird",
			showBand: "Stufe (Kühl … Brennend)",
			showSummary: "KI-Erklärung",
			showSummaryDesc: "Was das Sprachmodell von Kagi dazu schreibt, warum der Wert so steht.",
			summaryLength: "Länge der Erklärung",
			summarySentence: "Erster Satz",
			summaryFull: "Vollständig",
			showScale: "Skala",
			showChange: "Veränderung seit gestern",
			showChangeDesc: "Um wie viele Punkte sich der Wert seit dem Vortag bewegt hat.",
			showHistory: "Verlauf",
			historyDays: "Verlauf über",
			days: (n: number) => `${n} Tage`,
			showUpdated: "Zuletzt aktualisiert",
			refresh: "Prüfen alle (Minuten)",
			refreshDesc: "Kagi veröffentlicht einmal am Tag einen neuen Index, daher fragt eine Karte nichts, bis seit dem letzten ein Tag vergangen ist; danach prüft sie so oft, bis der neue da ist. 0 prüft nur beim Öffnen des Boards.",
		},
		weather: {
			location: "Ort",
			search: "Ort suchen",
			searchDesc:
				"Nach Namen suchen - Hearth speichert die Koordinaten auf der Karte, daher " +
				"findet diese Suche nur einmal statt.",
			searchDisabled:
				"Die Ortssuche ist nicht verfügbar, solange externe Aufrufe in den " +
				"Hearth-Einstellungen deaktiviert sind. Du kannst unten trotzdem Koordinaten eingeben.",
			searchPlaceholder: "Prag, Lissabon, Kyoto…",
			searchButton: "Suchen",
			searchEmpty: "Gib einen Ortsnamen zum Suchen ein.",
			searchNoResults: "Keine Orte passen zu diesem Namen.",
			usePlace: "Verwenden",
			reuse: "Ort wiederverwenden",
			reuseDesc: "Ein Ort, der bereits auf einer deiner Wetter-Karten gesetzt ist.",
			reusePick: "Ort wählen…",
			unnamedPlace: "(unbenannter Ort)",
			clearPlace: "Ort entfernen",
			coordinates: "Koordinaten",
			coordinatesDesc: "Breiten- und Längengrad in Dezimalgrad, wenn du lieber nicht suchen willst.",
			latPlaceholder: "50.08",
			lonPlaceholder: "14.44",
			placeName: "Bezeichnung",
			placeNameDesc: "Wie die Karte diesen Ort nennt.",
			placeNamePlaceholder: "Zuhause",

			appearance: "Erscheinungsbild",
			style: "Stil",
			styleDesc: "Wie viel der Vorhersage die Karte anzeigt.",
			styleMinimal: "Minimal (Symbol + Temperatur)",
			styleCompact: "Kompakt (eine Zeile)",
			styleDetailed: "Detailliert (Kennzahlenraster)",
			styleForecast: "Vorhersage (Stundenkurve)",
			styleArtistic: "Künstlerisch (gemalter Himmel)",
			styleMoon: "Mond (heutige Phase)",
			design: "Design",
			designDesc:
				"Klassische Liniensymbole und ein gemalter Himmel oder Material 3 Expressive: flache Wetterbilder, Chips und Flächen in deiner Akzentfarbe.",
			designClassic: "Klassisch",
			designExpressive: "Expressive",
			styleDaylight: "Tageslicht (Sonnenbogen)",
			animate: "Himmel animieren",
			animateDesc:
				"Ziehende Wolken, fallender Regen und funkelnde Sterne. Im Stromsparmodus immer aus.",
			animateMoonDesc:
				"Der Mond steigt auf und schwebt, seine Form dreht sich, die Sterne funkeln. Im Stromsparmodus immer aus.",
			animateSunDesc:
				"Die Sonne wandert ihren Bogen bis zur aktuellen Stunde und dreht sich dort. Im Stromsparmodus immer aus.",
			moonLayout: "Aufbau",
			moonLayoutDesc: "Alles über den heutigen Mond oder nur der Mond und wo er im Monat steht.",
			moonLayoutFull: "Vollständig (Nachthimmel und Details)",
			moonLayoutClean: "Schlicht (Mond und Monat)",

			units: "Einheiten",
			tempUnit: "Temperatur",
			tempUnitC: "Celsius (°C)",
			tempUnitF: "Fahrenheit (°F)",
			windUnit: "Windgeschwindigkeit",
			windUnitKmh: "Kilometer pro Stunde (km/h)",
			windUnitMs: "Meter pro Sekunde (m/s)",
			windUnitMph: "Meilen pro Stunde (mph)",
			windUnitKn: "Knoten (kn)",
			precipUnit: "Niederschlag",
			precipUnitMm: "Millimeter (mm)",
			precipUnitInch: "Zoll (in)",
			hourFormat: "Zeitformat",
			hourFormatAuto: "Automatisch (Gebietsschema)",
			hourFormat12: "12 Stunden",
			hourFormat24: "24 Stunden",

			display: "Was gezeigt wird",
			showLocation: "Ortsname",
			showCondition: "Wetterlage",
			showFeelsLike: "Gefühlt",
			showHighLow: "Heutige Höchst- und Tiefstwerte",
			showHumidity: "Luftfeuchtigkeit",
			showWind: "Wind",
			showPrecip: "Niederschlag",
			showPrecipDesc: "Regenwahrscheinlichkeit und gefallene Menge, plus stündliche Wahrscheinlichkeiten.",
			showUv: "UV-Index",
			showPressure: "Luftdruck",
			showSun: "Sonnenauf- und -untergang",
			showUpdated: "Zuletzt aktualisiert",
			hourlyCount: "Stunden im Voraus",
			hourlyCountDesc: "Wie viele Stunden der Stundenstreifen abdeckt. 0 blendet ihn aus.",
			dailyCount: "Tage im Voraus",
			dailyCountDesc: "Wie viele Tage die Tagesvorhersage abdeckt. 0 blendet sie aus.",
			refresh: "Automatisch aktualisieren (Minuten)",
			refreshDesc: "Wie oft die Vorhersage erneut abgerufen wird. 0 = nur beim Öffnen.",
		},
		jira: {
			host: "Jira-Host",
			hostDesc: "Die Adresse der Jira-Site. HTTPS ist erforderlich, wenn ein persönlicher Zugangstoken gesendet wird.",
			hostPlaceholder: "https://jira.example.com",
			pat: "Persönlicher Zugangstoken",
			patDesc: "Bearer-PAT für diese Karte. In den Plugin-Daten von Hearth gespeichert.",
			apiBase: "API-Basispfad",
			apiBaseDesc: "Ein relativer Jira-REST-Pfad. Vollständige URLs werden abgelehnt.",
			apiBasePlaceholder: "/rest/api/latest",
			savedFilter: "Gespeicherter Filter",
			savedFilterDesc: "Lade deine favorisierten Jira-Filter und wähle einen.",
			selectedFilter: (name: string) => `Ausgewählt: ${name}`,
			loadFilters: "Favorisierte Filter laden",
			chooseFilter: "Filter wählen…",
			noFavoriteFilters: "Jira hat keine favorisierten Filter zurückgegeben.",
			loadFailed: "Jira-Filter konnten nicht geladen werden. Prüfe Host, API-Pfad und Token.",
			externalCallsDisabled:
				"Favorisierte Filter können nicht geladen werden, solange externe Aufrufe in den Hearth-Einstellungen deaktiviert sind.",
			controls: "Filtersteuerung",
			maxResults: "Max. Ergebnisse",
			maxResultsDesc: "Die meisten anzuzeigenden Vorgänge, bis zu 200.",
			refresh: "Automatisch aktualisieren (Minuten)",
			refreshDesc: "Wie oft Jira aktualisiert wird. 0 = nur beim Öffnen oder manuellem Aktualisieren.",
			cache: "Cache-Intervall (Minuten)",
			cacheDesc: "Wie lange erfolgreiche Jira-Antworten im Speicher bleiben. 0 deaktiviert das Caching.",
		},
		leaf: {
			view: "Zu hostende Ansicht",
			viewDesc:
				"Eine registrierte Seitenleisten-Ansicht aus einem Kern- oder Community-Plugin " +
				"(Kalender, Outline, Tag-Bereich, Kanban…). Die Liste hängt davon ab, welche " +
				"Plugins aktiviert sind.",
			pickPlaceholder: "Ansicht wählen…",
			none: "Keine hostbaren Ansichten gefunden. Aktiviere ein Plugin, das eine Seitenleisten-Ansicht bereitstellt.",
			file: "Anzuzeigende Datei",
			fileDesc:
				"Optional. Eine bestimmte Vault-Datei in der gehosteten Ansicht öffnen - eine " +
				"Excalidraw-Zeichnung, ein Canvas, eine Notiz. Leer lassen, um die Ansicht " +
				"ohne Datei zu hosten (manche Ansichten zeigen dann einen leeren oder „new file“-Bildschirm).",
			filePlaceholder: "z. B. Drawings/Sketch.excalidraw.md",
			pickFile: "Datei wählen",
			clearFile: "Datei entfernen",
			hideHeader: "Ansichtskopf ausblenden",
			hideHeaderDesc:
				"Den eigenen Kopf der gehosteten Ansicht ausblenden - deren Breadcrumbs, " +
				"Zurück-/Vorwärts-Pfeile und Menü. Praktisch, wenn die Karte eine einzelne Datei zeigt.",
			perfLabel: "Leistung",
			perfNote:
				"Dies ist bei Weitem die schwerste Karte, die Hearth hat. Sie führt die vollständige " +
				"Ansicht eines anderen Plugins live im Dashboard aus und hält dessen eigene " +
				"Timer, Listener und Rendering am Laufen, solange das Board geöffnet ist " +
				"- jede dieser Karten kostet erneut. Höchstens eine oder zwei verwenden und auf schwächerer " +
				"Hardware ein langsameres Dashboard erwarten.",
			perfNoteTier:
				"Du hast die Leistungsstufe heruntergesetzt. Sie kann diese " +
				"Karte nicht verlangsamen - eine gehostete Ansicht verwaltet sich selbst - daher ist dies die eine Karte, " +
				"die du entfernen solltest, wenn sich das Dashboard noch schwer anfühlt.",
			note: "Beta",
			noteDesc:
				"Hostet die Ansicht eines anderen Plugins in der Karte. Manche Ansichten erwarten eine " +
				"Seitenleiste und werden hier möglicherweise seltsam dargestellt oder skaliert.",
		},
		pet: {
			species: "Tier",
			name: "Name",
			nameDesc: "Wie es heißen soll. Leer lassen, um den Namen des Tiers zu verwenden.",
			colors: "Farben",
			colorsDesc:
				"Körper und Akzent. Kontur, Schattierung und Bauch werden aus " +
				"der Körperfarbe abgeleitet.",
			colorsReset: "Zurück zu den Farben dieses Tiers",
			size: "Größe",
			sizeSmall: "Klein",
			sizeMedium: "Mittel",
			sizeLarge: "Groß",
			metric: "Füttern mit",
			metricDesc: "Welcher Vault-Aktivität die Stimmung des Tiers folgt.",
			metricModified: "Notizen bearbeitet",
			metricCreated: "Notizen erstellt",
			moods: "Stimmungen",
			moodsDesc:
				"Wo jede Stimmung beginnt. Nichts hier kann das Tier krank machen oder " +
				"verlieren - ein stiller Vault schickt es nur schlafen, und jedes Schreiben " +
				"weckt es sofort wieder auf.",
			moodsReset: "Zurück zu den Standardstimmungen",
			excitedAt: "Vor Freude hüpfend ab",
			excitedAtDesc: "Heute berührte Notizen, oder mehr.",
			happyAt: "Glücklich ab",
			happyAtDesc: "Heute berührte Notizen - dein guter Tag.",
			contentAt: "Zufrieden ab",
			contentAtDesc: "Heute berührte Notizen. Darunter langweilt sich das Tier.",
			sleepyAfter: "Schläft ein nach",
			sleepyAfterDesc:
				"Minuten, in denen nirgends im Vault etwas berührt wurde. Das Tier schläft, " +
				"egal wie seine Stimmung ist und wie gut der Tag war, und jede Aktivität weckt " +
				"es wieder dort, wo der Tag stehen geblieben ist.",
			pettedFor: "Ein Streicheln dauert",
			pettedForDesc: "Minuten garantierten Glücks, nachdem du das Tier angeklickt hast.",
			nightSleep: "Nachts",
			nightSleepDesc:
				"Was die Uhr darf. Auch eine sehr kurze Stunde zählt als volle Stunde und nicht als Vernachlässigung - ein guter Tag bleibt weiterhin ein guter Tag, und Streicheln weckt das Tier immer, egal was du hier einstellst.",
			nightOff: "Nichts - nur der Vault zählt",
			nightQuiet: "Ein gelangweiltes oder zufriedenes Tier schläft stattdessen",
			nightAlways: "Nachts immer schlafend",
			nightWindow: "Nacht läuft von",
			nightWindowDesc: "Deine lokale Zeit. Das Fenster darf Mitternacht überschreiten.",
			eyesFollow: "Augen folgen dem Zeiger",
			eyesFollowDesc: "Ein schlafendes Tier hält die Augen geschlossen, egal was du hier einstellst.",
			eyesOff: "Nie",
			eyesCard: "Auf der eigenen Karte",
			eyesBoard: "Überall auf dem Dashboard",
			showName: "Namen anzeigen",
			showMood: "Stimmung anzeigen",
			showActivity: "Heutige Aktivität anzeigen",
		},
		vaultPet: {
			missing: "Vault Pet ist nicht installiert",
			missingDesc:
				"Diese Karte beherbergt das Community-Plugin Vault Pet. Installiere und " +
				"aktiviere es, und die Karte füllt sich von selbst - diese Einstellungen " +
				"bleiben so oder so erhalten.",
			display: "Anzeigen",
			displayDesc:
				"Beides stammt von Vault Pet selbst: die kleine Karte, die es in eine " +
				"Notiz einfügen kann, oder seine Haus-Ansicht, hier statt in der " +
				"Seitenleiste eingebettet.",
			displayPet: "Das Haustier",
			displayHouse: "Das Haustierhaus",
			showHeader: "Titelleiste des Hauses behalten",
			showHeaderDesc:
				"Die eigene Kopfzeile der eingebetteten Ansicht ist standardmäßig " +
				"ausgeblendet - die Karte hat bereits eine.",
			openButton: "Schaltfläche „Haustierhaus öffnen“",
			openButtonDesc:
				"Eine Schaltfläche in der Ecke der Karte, die das Haus von Vault Pet in " +
				"der Seitenleiste öffnet - wie sein Symbol in der Seitenleiste.",
		},
		taskchute: {
			missing: "TaskChute Plus ist nicht installiert",
			missingDesc: "Diese Karte liest TaskChutes eigene Aufgaben und Aufzeichnungen. Installiere und aktiviere das Plugin, dann füllt sie sich — die Auswahl unten bleibt erhalten.",
			view: "Anzeigen",
			viewDesc: "Drei Ansichten von TaskChute, klein gezeichnet: heutige Aufgaben mit Start und Stopp, eine Wochenübersicht oder die Aktivitäts-Heatmap.",
			viewTasks: "Heutige Aufgaben",
			viewOverview: "Übersicht",
			viewHeatmap: "Heatmap",
		},
		design: {
			name: "Design",
			desc: "Klassisch oder Material 3 Expressive: tonale Flächen in deiner Akzentfarbe, Pillen und weiche Formen.",
			classic: "Klassisch",
			expressive: "Expressive",
			followDefault: (design: string) => `Voreinstellung (${design})`,
		},
		colors: {
			heading: "Farben",
			headingDesc: "Akzent und Hintergrundtönung für diese Karte.",
			clearAccent: "Akzent entfernen",
			clearBackground: "Hintergrund entfernen",
			cardOpacity: "Kartendeckkraft",
			cardOpacityDesc:
				"Transparente Kartenoberfläche (überschreibt die Dashboard-Voreinstellung).",
			cardBlur: "Karten-Weichzeichner",
			cardBlurDesc:
				"Milchglas-Weichzeichner hinter dieser Karte (überschreibt die Dashboard-Voreinstellung). Braucht eine Deckkraft unter 100 %.",
			cardBorderWidth: "Kartenrahmen",
			cardBorderWidthDesc:
				"Rahmendicke für diese Karte (überschreibt die Dashboard-Voreinstellung). 0 entfernt den Rahmen und die Linie unter dem Titel.",
			useDashboardDefault: "Dashboard-Voreinstellung verwenden",
		},
		size: {
			heading: "Größe",
			headingDesc:
				"Breite (% des Boards) und Höhe (Pixel). Oder einfach eine Kante oder Ecke der Karte ziehen.",
			widthAria: "Breite in Prozent des Boards",
			heightAria: "Höhe in Pixeln",
		},
		pin: {
			heading: "Auf allen Dashboards anheften",
			headingDesc:
				"Diese Karte auf jedem Dashboard zeigen, mit einer gemeinsamen Definition und Position.",
		},
		sidebar: {
			heading: "In der Seitenleiste öffnen",
			headingDesc:
				"Diese Karte in der rechten Seitenleiste von Obsidian neben deinen Notizen anzeigen. Es bleibt dieselbe Karte — Änderungen hier erscheinen dort.",
		},
		command: {
			heading: "Zum Befehlsmenü hinzufügen",
			headingDesc:
				"Dieser Karte einen eigenen Befehl geben, damit sie über die Befehlspalette oder das /-Menü des Editors geöffnet werden kann — in einem schwebenden Dialog.",
		},
		copy: {
			heading: "Auf Dashboard kopieren",
			headingDesc:
				"Ein Duplikat dieser Karte am Ende eines anderen Dashboards hinzufügen.",
			copy: "Kopieren",
			copyTooltip: "Diese Karte auf das gewählte Dashboard kopieren",
		},
	},
	// ---- Karteninhalte (dargestellter Inhalt) --------------------------------
	cards: {
		taskchute: {
			open: "TaskChute öffnen",
			start: "Diese Aufgabe starten",
			stop: "Stoppen und abschließen",
			done: "Erledigt",
			today: "Heute",
			noTime: "Ohne Zeit",
			previousDay: "Vorheriger Tag",
			nextDay: "Nächster Tag",
			changeTime: "Uhrzeit ändern…",
			dropHere: "Aufgabe hierher ziehen",
			progress: (done: number, total: number) => `${done}/${total} erledigt`,
			minutesToday: "Min. heute",
			weekDone: "erledigt · 7 Tage",
			weekMinutes: "gesamt · 7 Tage",
			heatmapHeading: "Aktivität",
			addTask: "Aufgabe hinzufügen",
			more: "Aufgabenaktionen",
			moveUp: "Nach oben",
			moveDown: "Nach unten",
			moveToDate: "Auf Datum verschieben…",
			duplicate: "Duplizieren",
			delete: "Löschen",
			deleteTitle: "Diese Aufgabe löschen?",
			deleteMessage: (name: string) => `„${name}“ wird aus TaskChute entfernt.`,
			moveDateTitle: "Aufgabe auf ein Datum verschieben",
			moveDateLabel: "Datum",
			moveDateSave: "Verschieben",
			legendLess: "Weniger",
			legendMore: "Mehr",
			noTasks: "Für heute nichts geplant",
			loading: "TaskChute wird geladen…",
		},
		music: {
			play: "Abspielen",
			pause: "Pause",
			next: "Nächster Titel",
			previous: "Vorheriger Titel",
			shuffle: "Zufällig",
			repeat: "Wiederholen",
			repeatNone: "Wiederholen: aus",
			repeatAll: "Wiederholen: ganze Warteschlange",
			repeatOne: "Wiederholen: dieser Titel",
			volume: "Lautstärke",
			seek: "Wiedergabeposition",
			nothingPlaying: "Nichts wird abgespielt",
			queueEmpty: "Warteschlange leer",
			openAlbum: "Album öffnen",
			allAlbums: "Alle Alben",
			looseTracks: "Einzelne Titel",
			trackCount: (count: number) => `${count} Titel`,
			stereoIdle: "In Stereo etwas einreihen",
			moreTracks: (shown: number, total: number) => `${shown} von ${total} Titeln`,
			errorMissing: "Diese Datei ist nicht mehr im Vault",
			errorPlayback: "Diese Datei lässt sich hier nicht abspielen",
		},
		empty: {
			musicEmpty: "Titel in den Karteneinstellungen hinzufügen",
			musicFolderEmpty: "Keine Audiodateien in diesem Ordner",
			musicStereoMissing:
				"Stereo-Plugin installieren und aktivieren, um von Navidrome oder Subsonic abzuspielen",
			musicStereoUnconfigured: "Serveradresse in den Stereo-Einstellungen eintragen",
			searchNoQuery: "Lege eine Abfrage in den Karteneinstellungen fest",
			searchNoMatches: "Keine Treffer",
			embedPickFile: "Wähle eine Datei zum Einbetten in den Einstellungen",
			embedSectionMissing: (section: string) => `Abschnitt nicht gefunden: ${section}`,
			slideshowEmpty: "Füge Bilder in den Karteneinstellungen hinzu",
			slideshowFolderEmpty: "Keine Bilder in diesem Ordner",
			slideshowNotesEmpty: "Keine Notizen in diesem Ordner",
			embedEnableBases: "Aktiviere das Kern-Plugin Bases, um .base-Dateien einzubetten",
			embedEnableCanvas: "Aktiviere das Kern-Plugin Canvas, um Canvases einzubetten",
			embedInstallExcalidraw: "Installiere das Excalidraw-Plugin, um Zeichnungen einzubetten",
			dailyEnable: "Aktiviere das Kern-Plugin für Tagesnotizen",
			periodicInstall: "Installiere das Periodic Notes-Plugin",
			journalsInstall: "Installiere das Journals-Plugin",
			scheduleNoSources:
				"Aktiviere das Kern-Plugin für Tagesnotizen oder abonniere einen Kalender in den Einstellungen dieser Karte",
			webNoUrl: "Lege eine Web-URL in den Einstellungen fest",
			bookmarksEnable: "Aktiviere das Kern-Plugin Lesezeichen",
			bookmarksEmpty: "Noch keine Lesezeichen",
			favoritesEmpty: "Füge Favoriten in den Einstellungen hinzu",
			recentEmpty: "Keine kürzlich verwendeten Dateien",
			recentModifiedEmpty: "Noch keine Dateien bearbeitet",
			folderEmpty: "Dieser Ordner ist leer",
			folderMissing: (path: string) =>
				path ? `Kein Ordner unter „${path}“` : "Ordner in den Karteneinstellungen wählen",
			linksEmpty: "Füge Links in den Einstellungen hinzu",
			templaterEnable: "Aktiviere das Templater-Plugin, um Notizen aus Vorlagen zu erstellen",
			templaterEmpty: "Füge eine Vorlage in den Karteneinstellungen hinzu",
			tasksEnable:
				"Aktiviere das TaskNotes-Plugin oder wechsle die Quelle zu Checkboxen",
			tasksPluginEnable:
				"Aktiviere das Tasks-Plugin, um seine Aufgaben hier zu lesen — oder stelle die Quelle dieser Karte auf Markdown-Checkboxen um",
			tasksPluginSwitch: "Zu Checkboxen wechseln",
			tasksPluginTextOnly:
				"Das Tasks-Plugin zeichnet diese Karte in Obsidian — Textansichten können seine Ergebnisse nicht zeigen",
			tasksPluginQueryFailed: "Das Tasks-Plugin konnte seine Ergebnisse hier nicht darstellen",
			tasksEmpty: "Keine offenen Aufgaben",
			tasksNoMatch: "Keine Aufgaben entsprechen dem Filter oder den Tabs",
			matrixNeedsPriorities:
				"Die Matrix ordnet Aufgaben nach Priorität – schalte „Termine & Prioritäten“ " +
				"in den Einstellungen dieser Karte ein, damit sie sie lesen kann.",
			kanbanNoBoard:
				"Kein Kanban-Board gefunden - wähle eine Board-Notiz in den Karteneinstellungen oder erstelle eine mit dem Kanban-Plugin",
			dataviewEnable: "Aktiviere das Dataview-Plugin, um Abfragen auszuführen",
			dataviewNoQuery: "Lege eine Dataview-Abfrage in den Karteneinstellungen fest",
			datacoreEnable: "Aktiviere das Datacore-Plugin, um Abfragen auszuführen",
			datacoreNoQuery: "Lege eine Datacore-Abfrage in den Karteneinstellungen fest",
			datacoreBadQuery: "Datacore konnte diese Abfrage nicht lesen",
			datacoreOneQuery:
				"Eine Karte führt eine Abfrage aus - das sieht nach mehreren aus. Behalte nur die gewünschte, ohne Kommentar danach.",
			datacoreFailed: "Datacore konnte diese Karte nicht ausführen",
			gitEnable: "Aktiviere das Git-Plugin, um das Repository deines Vaults zu verwalten",
			gitNotReady: "Noch kein Repository geöffnet - richte eines im Git-Plugin ein",
			rssNoSources: "Füge einen Feed in den Karteneinstellungen hinzu",
			weatherNoLocation: "Wähle einen Ort in den Karteneinstellungen",
			marketNoSymbols: "Füge in den Karteneinstellungen eine Aktie, einen Fonds, eine Währung oder einen Coin hinzu",
			renderFailed: "Diese Karte konnte nicht gezeichnet werden - Details findest du in der Konsole",
			leafPickView: "Wähle eine Plugin-Ansicht in den Karteneinstellungen",
			boardPickView: "Wähle eine Ansicht für dieses Board in den Dashboard-Einstellungen",
			boardPickCard: "Dieses Board hat noch keine Karte — füge eine hinzu",
			boardNeedsFile: "Wähle eine Datei für dieses Board in den Dashboard-Einstellungen",
			leafViewMissing:
				"Diese Ansicht ist nicht verfügbar - aktiviere das Plugin, das sie bereitstellt",
			vaultPetInstall:
				"Installiere das Plugin Vault Pet, um hier ein Haustier zu halten",
			vaultPetNoHouse:
				"Das Haus von Vault Pet ist nicht verfügbar - aktiviere oder aktualisiere das Plugin",
			taskChuteInstall: "Installiere TaskChute Plus, um seinen Tag hier zu zeigen",
			taskChuteUnsupported: "TaskChutes Ansicht gibt nicht preis, was diese Karte braucht — aktualisiere TaskChute Plus",
			taskChuteNoData: "Noch keine TaskChute-Aufzeichnungen — führe eine Aufgabe aus und komm zurück",
			operonEnable: "Aktiviere das Operon-Plugin, um seine Aufgaben anzuzeigen",
			operonDisabled:
				"Die Operon-Integration ist aus - schalte sie unter Einstellungen → Hearth → Integrations ein",
			operonUnsupported:
				"Operons Developer-API läuft nur auf dem Desktop und braucht Obsidian 1.12.2 oder neuer",
			operonPending:
				"Bestätige Hearth unter Einstellungen → Operon → Core → General → Developer API Integrations",
			operonSuspended:
				"Operon hat den Zugriff von Hearth pausiert - prüfe ihn in Operons Developer API Integrations",
			operonRevoked:
				"Der Operon-Zugriff wurde entzogen - erteile ihn erneut in Operons Developer API Integrations",
			operonBooting: "Operon startet noch",
			operonError: "Operon hat die Verbindung abgelehnt",
			operonNoTasks: "Keine passenden Operon-Aufgaben",
			operonNoAgenda: "Nichts in diesem Zeitraum geplant",
			operonNoColumns: "Keine Operon-Status anzuzeigen - wähle eine Pipeline in den Karteneinstellungen",
		},
		folder: {
			browse: "Diesen Ordner durchsehen",
			/** The card's last row: what it isn't showing. */
			more: (n: number) => `${n} weitere…`,
			missing: "Diesen Ordner gibt es im Vault nicht mehr.",
			/** The path row's back arrow, and the vault's own name in it. */
			up: (name: string) => `Zurück zu ${name}`,
			vaultRoot: "Vault-Wurzel",
			/** The browser's own controls, beside the breadcrumb. */
			showList: "Als Liste zeigen",
			showTiles: "Als Kacheln zeigen",
			openInTab: "In neuem Tab öffnen",
			/** Folding a subfolder's section in the browser, one or all of them. */
			collapse: (name: string) => `${name} einklappen`,
			expand: (name: string) => `${name} ausklappen`,
			collapseAll: "Alle Ordner einklappen",
			expandAll: "Alle Ordner ausklappen",
		},
		operon: {
			loading: "Lese Operon…",
			untitled: "Unbenannte Aufgabe",
			settling: "Wird abgeglichen…",
			timerIdle: "Kein Timer läuft",
			timerStarting: "Startet…",
			timerStopping: "Stoppt…",
			timerUnassigned: "Nicht zugeordnete Zeit",
			truncated: (shown: number, total: number) => `Zeige ${shown} von ${total}`,
			readFailed: (reason: string) => `Operon konnte nicht antworten: ${reason}`,
			/** Operons eigene Worte, wörtlich unter einem Leerzustand gezeigt, damit
			 * das Problem diagnostizierbar bleibt statt geraten. */
			errorDetail: (code: string, reason: string) => (reason ? `${code} - ${reason}` : code),
			addTask: "Aufgabe hinzufügen",
			moveTo: "Verschieben nach",
			targetDaily: "Operon ist so eingestellt, dass neue Inline-Aufgaben in der heutigen Tagesnotiz landen.",
			targetFile: (path: string) => `Operon ist so eingestellt, dass neue Inline-Aufgaben in ${path} landen.`,
			targetActive: "Operon ist so eingestellt, dass neue Inline-Aufgaben in der aktiven Datei landen.",
			targetAsk:
				"Operon ist so eingestellt, dass es bei jeder neuen Inline-Aufgabe nach dem Ziel fragt, was eine Dashboard-Karte nicht beantworten kann - wähle stattdessen „Eigene Notiz“ auf dieser Karte.",
			targetNote: (folder: string) =>
				folder
					? `Operon ist so eingestellt, dass neue Aufgaben als Notizen in ${folder} erstellt werden.`
					: "Operon ist so eingestellt, dass neue Aufgaben als eigene Notizen erstellt werden.",
			addTaskPlaceholder: "Was ist zu tun?",
			addTaskDue: "Fälligkeitsdatum",
			confirmTitle: "Operon braucht eine Bestätigung",
			/** Operon hat die Änderung bewertet und um Zustimmung gebeten; seine eigene
			 * Zusammenfassung dessen, was passieren würde, wird gezeigt statt Hearths Vermutung. */
			confirmMessage: (risk: string, effects: string) =>
				effects
					? `Operon bewertet diese Änderung als ${risk}: ${effects}`
					: `Operon bewertet diese Änderung als ${risk}.`,
			confirmApply: "Anwenden",
		},
		templater: {
			untitledTile: "Neue Notiz",
			vaultRoot: "Standardspeicherort",
			untitledNote: "Unbenannt",
			createsIn: (destination: string) => `Erstellt ${destination}`,
			promptTitle: "Benenne die neue Notiz",
			promptPlaceholder: "Worum geht es?",
		},
		pet: {
			species: {
				cat: "Katze",
				dog: "Hund",
				bird: "Vogel",
				fox: "Fuchs",
				frog: "Frosch",
				blob: "Blob",
			},
			moodExcited: "Vor Freude hüpfend",
			moodHappy: "Glücklich",
			moodContent: "Zufrieden",
			moodBored: "Etwas gelangweilt",
			moodSleepy: "Fest eingeschlafen",
			moodNight: "Schläft für die Nacht",
			petHint: "Klicken zum Streicheln",
			todayCount: (count: number, metric: "modified" | "created") =>
				metric === "created"
					? `${count} neue Notiz${count === 1 ? "" : "en"} heute`
					: `${count} Notiz${count === 1 ? "" : "en"} heute`,
			streak: (days: number) => `${days}-Tage-Serie`,
		},
		vaultPet: {
			openHouse: "Haustierhaus öffnen",
		},
		embed: {
			openFile: "Diese Datei öffnen",
			editHint: "Doppelklicken zum Bearbeiten",
			emptyNotePlaceholder: "Leere Notiz…",
			emptyNoteHint: "Leere Notiz - doppelklicken zum Bearbeiten",
		},
		slideshow: {
			previous: "Vorheriges Bild",
			next: "Nächstes Bild",
			pause: "Diashow pausieren",
			play: "Diashow fortsetzen",
			openImage: "Dieses Bild öffnen",
			openNote: "Diese Notiz öffnen",
			jump: "Zu einem Bild springen",
		},
		text: {
			placeholder: "Etwas notieren…",
		},
		calculator: {
			placeholder: "2 + 2, 10 km in Meilen, 10 € in USD…",
			copyResult: "Ergebnis kopieren",
			copied: (value: string) => `Kopiert: ${value}`,
			copyFailed: "Kopieren in die Zwischenablage fehlgeschlagen",
		},
		rss: {
			allTab: "Alle",
			untitled: "(unbenannt)",
			loading: "Lade Feed…",
			empty: "Keine Einträge in diesem Feed",
			error: "Dieser Feed konnte nicht geladen werden",
			disabled: "Feeds sind aus (externe Aufrufe deaktiviert)",
			refresh: "Aktualisieren",
			nothingToOpen: "Dieser Eintrag hat weder Link noch Text zum Öffnen.",
			allFeeds: "Alle Feeds",
			allRead: "Alles gelesen",
			unreadOnly: "Nur ungelesene zeigen",
			showAll: "Alle Einträge zeigen",
			markAllRead: "Alle als gelesen markieren",
			markRead: "Als gelesen markieren",
			markUnread: "Als ungelesen markieren",
			readHere: "In Hearth lesen",
			openTab: "In neuem Tab lesen",
			openBrowser: "Im Browser öffnen",
			saveNote: "Als Notiz speichern",
			openNote: "Gespeicherte Notiz öffnen",
			copyLink: "Link kopieren",
			linkCopied: "Link kopiert",
			reader: {
				title: "Leser",
				gone: "Diese Feed-Karte gibt es nicht mehr.",
				noItems: "Hier gibt es nichts zu lesen.",
				toggleList: "Liste ein- oder ausblenden",
				prevFeed: "Vorheriger Feed",
				nextFeed: "Nächster Feed",
				popOut: "In einem Tab öffnen",
				prev: "Zurück",
				next: "Weiter",
				position: (at: number, of: number) => `${at} von ${of}`,
				keys: "← → Einträge · [ ] Feeds · o öffnen · s speichern · u ungelesen · i Bilder · l Liste",
				imagesBlocked: (n: number) => (n === 1 ? "1 Bild nicht geladen." : `${n} Bilder nicht geladen.`),
				loadImages: "Bilder laden",
				noteSaved: (path: string) => `Gespeichert als ${path}`,
				noteFailed: "Die Notiz konnte nicht erstellt werden.",
			},
		},
		market: {
			types: {
				equity: "Aktie",
				etf: "ETF",
				fund: "Fonds",
				index: "Index",
				currency: "Devisen",
				crypto: "Krypto",
				future: "Future",
				other: "",
			},
			states: {
				open: "Geöffnet",
				pre: "Vorbörslich",
				post: "Nachbörslich",
				closed: "Geschlossen",
			},
			ranges: {
				"1d": "1T",
				"5d": "5T",
				"1mo": "1M",
				"6mo": "6M",
				"1y": "1J",
				"5y": "5J",
			},
			rangeNames: {
				"1d": "Ein Tag",
				"5d": "Fünf Tage",
				"1mo": "Ein Monat",
				"6mo": "Sechs Monate",
				"1y": "Ein Jahr",
				"5y": "Fünf Jahre",
			},
			sources: {
				yahoo: "Yahoo Finance",
				tencent: "Tencent",
				eastmoney: "Eastmoney",
				coingecko: "CoinGecko",
				frankfurter: "EZB (Frankfurter)",
			},
			updated: (time: string) => `Aktualisiert ${time}`,
			loadingShort: "Lädt…",
			unavailable: "Nicht verfügbar",
			disabled: "Externe Aufrufe sind aus – Kurse können nicht geladen werden",
			noChart: "Kein Chart für diesen Zeitraum",
			dayRange: "Tagesspanne",
			yearRange: "52-Wochen-Spanne",
			open: "Eröffnung",
			prevClose: "Vortagesschluss",
			volume: "Volumen",
			currency: "Währung",
			source: "Quelle",
			asOf: "Stand",
			totalValue: "Gesamtwert",
			noHoldings: "Trage in den Karteneinstellungen ein, wie viele Anteile du hältst",
			today: "Heute",
			totalGain: "Gesamt",
			notConverted: (n: number) =>
				n === 1 ? "1 Position ausgelassen: kein Wechselkurs für ihre Währung" : `${n} Positionen ausgelassen: kein Wechselkurs für ihre Währung`,
			units: (n: number) => `${n.toLocaleString()} Anteile`,
			position: "Deine Position",
			unitsLabel: "Anteile",
			value: "Wert",
			avgCost: "Einstandskurs",
			costBasis: "Einstandswert",
			openInBrowser: "Im Browser öffnen",
			refresh: "Aktualisieren",
			searchPlaceholder: "Aktie, Fonds, Währung oder Coin suchen",
			searchDisabled: "Die Suche ist aus, solange externe Aufrufe deaktiviert sind",
			searching: "Suche…",
			noResults: "Nichts gefunden",
			lookupHint: "Suche oben nach allem – Name, Ticker, Fondsnummer, Währungspaar – und füge es mit einem Klick hinzu.",
			back: "Zurück",
			addToCard: "Zur Karte hinzufügen",
			onCard: "Auf der Karte",
			added: (name: string) => `${name} hinzugefügt`,
		},
		tension: {
			title: "Weltspannung",
			bands: {
				cool: "Kühl",
				mild: "Mild",
				warm: "Warm",
				hot: "Heiß",
				burning: "Brennend",
			},
			loading: "Nachrichten werden gelesen…",
			error: "Der World-Tension-Index konnte nicht geladen werden",
			disabled: "Weltspannung ist aus (externe Aufrufe deaktiviert)",
			none: "Kagi hat gerade keinen World-Tension-Index veröffentlicht",
			open: "Den World-Tension-Index bei Kagi News öffnen",
			aria: (score: number, band: string) => `Weltspannung ${score} von 100, ${band}`,
			source: "KI-Einschätzung · Kagi News",
			updated: (when: string) => `Aktualisiert ${when}`,
			historyTip: (days: number, lo: number, hi: number) => `Letzte ${days} Tage: ${lo}–${hi}`,
			changeTip: "Veränderung seit dem Vortag",
		},
		weather: {
			loading: "Lade Vorhersage…",
			error: "Die Vorhersage konnte nicht geladen werden",
			disabled: "Wetter ist aus (externe Aufrufe deaktiviert)",
			now: "Jetzt",
			todayLabel: "Heute",
			feelsLike: (temp: string) => `Gefühlt ${temp}`,
			highLow: (high: string, low: string) => `Max ${high} · Min ${low}`,
			updated: (time: string) => `Aktualisiert ${time}`,
			humidity: "Luftfeuchtigkeit",
			wind: "Wind",
			precip: "Niederschlag",
			uv: "UV",
			pressure: "Luftdruck",
			sunrise: "Sonnenaufgang",
			sunset: "Sonnenuntergang",
			/** Himmelsrichtungen, im Uhrzeigersinn ab Norden. Über das Achtel
			 * der Peilung indextiert - alle acht behalten, in dieser Reihenfolge. */
			compass: ["N", "NO", "O", "SO", "S", "SW", "W", "NW"],
			duration: (h: number, m: number) => (h ? `${h} Std. ${m} Min.` : `${m} Min.`),
			moon: {
				label: "Mond",
				phases: {
					new: "Neumond",
					waxingCrescent: "Zunehmende Sichel",
					firstQuarter: "Erstes Viertel",
					waxingGibbous: "Zunehmender Mond",
					full: "Vollmond",
					waningGibbous: "Abnehmender Mond",
					lastQuarter: "Letztes Viertel",
					waningCrescent: "Abnehmende Sichel",
				},
				illuminated: (percent: string) => `${percent} beleuchtet`,
				age: (days: number) => `Tag ${days} von 29`,
				nextFull: "Vollmond",
				nextNew: "Neumond",
				moonrise: "Mondaufgang",
				moonset: "Monduntergang",
				inDays: (days: number) =>
					days <= 0 ? "Heute" : days === 1 ? "Morgen" : `In ${days} Tagen`,
				cycle: "Wo die heutige Nacht im Mondmonat steht",
			},
			daylight: {
				until: (span: string) => `in ${span}`,
				dayLength: (span: string) => `${span} Tageslicht`,
				polarDay: "Die Sonne geht heute nicht unter",
				polarNight: "Die Sonne geht heute nicht auf",
				arc: "Der Weg der Sonne von Aufgang bis Untergang",
			},
			/** Der Vollvorhersage-Dialog, den eine Wetterkarte per Klick öffnet:
			 * alle Messwerte aus der Antwort, egal was die Karte zeigt. */
			detail: {
				title: "Vorhersage",
				open: "Vollständige Vorhersage öffnen",
				now: "Gerade jetzt",
				days: "Die kommende Woche",
				hoursFor: (day: string) => `Stunde für Stunde · ${day}`,
				selectDay: (day: string) => `Zeige ${day} Stunde für Stunde`,
				noHours: "Keine Stunden mehr an diesem Tag",
				refresh: "Aktualisieren",
				source: "Open-Meteo",
				feelsLikeLabel: "Gefühlt",
				gust: "Böen",
				cloudCover: "Wolkenbedeckung",
				precipChance: "Regenwahrscheinlichkeit",
				precipHour: "Regen in dieser Stunde",
				precipTotal: "Regen gesamt",
				windMax: "Stärkster Wind",
				uvMax: "UV-Maximum",
				columnTime: "Zeit",
				columnCondition: "Wetterlage",
				columnTemp: "Temp.",
				columnFeels: "Gefühlt",
				columnPrecip: "Regen",
				columnWind: "Wind",
				columnHumidity: "Luftfeuchtigkeit",
				columnUv: "UV",
			},
			/** Einer pro WMO-Wettercode-Gruppe; siehe `weatherLabelKey`. */
			conditions: {
				clear: "Klar",
				mainlyClear: "Überwiegend klar",
				partlyCloudy: "Teils bewölkt",
				overcast: "Bedeckt",
				fog: "Nebel",
				rimeFog: "Gefrierender Nebel",
				drizzle: "Nieselregen",
				freezingDrizzle: "Gefrierender Nieselregen",
				rain: "Regen",
				heavyRain: "Starker Regen",
				freezingRain: "Gefrierender Regen",
				showers: "Regenschauer",
				snow: "Schnee",
				heavySnow: "Starker Schneefall",
				snowGrains: "Schneegriesel",
				snowShowers: "Schneeschauer",
				thunderstorm: "Gewitter",
				thunderstormHail: "Gewitter mit Hagel",
				unknown: "Unbekannt",
			},
		},
		jira: {
			controls: {
				status: "Status",
				assignee: "Zuständig",
				priority: "Priorität",
				issueType: "Vorgangstyp",
				sprint: "Sprint",
				fixVersion: "Fix-Version",
			},
			controlCount: (label: string, count: number) => `${label} (${count})`,
			searchPlaceholder: "Optionen suchen…",
			searchAria: (label: string) => `Suche ${label}-Optionen`,
			noOptions: "Keine Optionen",
			noMatchingOptions: "Keine passenden Optionen",
			refresh: "Jira-Vorgänge aktualisieren",
			loading: "Lade Jira-Vorgänge…",
			error: "Jira-Vorgänge konnten nicht geladen werden",
			empty: "Keine Vorgänge passen zu diesen Filtern",
			disabled: "Jira ist aus (externe Aufrufe deaktiviert)",
			notConfigured: "Lege Jira-Host, Token und gespeicherten Filter in den Karteneinstellungen fest",
		},
		git: {
			sections: {
				status: "Repository-Status",
				actions: "Schaltflächen",
				changes: "Geänderte Dateien",
				log: "Letzte Commits",
			},
			actions: {
				commitAndSync: "Commit und Sync",
				commit: "Commit",
				push: "Push",
				pull: "Pull",
				fetch: "Fetch",
				stageAll: "Alle bereitstellen",
				unstageAll: "Alle Bereitstellungen aufheben",
				discardAll: "Alle Änderungen verwerfen",
				switchBranch: "Branch wechseln",
				sourceControl: "Quellcodeverwaltung öffnen",
				history: "Verlauf öffnen",
			},
			refresh: "Repository erneut einlesen",
			noBranch: "Kein Branch",
			noUpstream: "Kein Upstream-Branch",
			staged: "bereitgestellt",
			unstaged: "geändert",
			conflicted: "in Konflikt",
			unpushed: "ungepushte Commits",
			clean: "Alles ist committet",
			noChanges: "Nichts geändert",
			noCommits: "Noch keine Commits",
			noMessage: "(keine Nachricht)",
			lastCommit: (when: string) => `Letzter Commit ${when}`,
			more: (count: number) => `${count} weitere…`,
			openSourceControl: "Quellcodeverwaltung öffnen",
			openHistory: "Verlauf öffnen",
			openDiff: "Diff öffnen",
			stageFile: "Bereitstellen",
			unstageFile: "Bereitstellung aufheben",
			discardFile: "Änderungen verwerfen",
			confirmTitle: "Änderungen verwerfen?",
			confirmDiscard:
				"Alle uncommitteten Änderungen im Vault werden verworfen. Das kann nicht rückgängig gemacht werden.",
			confirmDiscardFile: (name: string) =>
				`Uncommittete Änderungen an „${name}“ werden verworfen. Das kann nicht rückgängig gemacht werden.`,
			confirmDiscardButton: "Verwerfen",
			unsupported: "Diese Version des Git-Plugins unterstützt das nicht",
		},
		daily: {
			createToday: "Heutige Notiz erstellen",
			openToday: "Heutige Notiz öffnen",
			noNoteYet: "Noch keine Notiz für heute",
		},
		periodic: {
			/** Die aktuelle Periode, so wie sie in den Sätzen unten steht. */
			period: {
				day: "heute",
				week: "diese Woche",
				month: "diesen Monat",
				quarter: "dieses Quartal",
				year: "dieses Jahr",
			},
			noNoteYet: (period: string) => `Noch keine Notiz für ${period}`,
			create: (period: string) => `Notiz für ${period} erstellen`,
			open: (period: string) => `Notiz für ${period} öffnen`,
			notEnabled: (granularity: string) =>
				`Schalte ${granularity}-Notizen in Periodic Notes ein`,
			loading: "Notiz des Journals wird gesucht\u2026",
			pickJournal: "Wähle in den Einstellungen dieser Karte ein Journal",
			noSuchJournal: (journal: string) => `Kein Journal namens \u201e${journal}\u201c`,
			noJournalNoteYet: (journal: string) => `Noch keine aktuelle Notiz in ${journal}`,
			createJournalNote: "Erstellen",
			openJournalNote: (journal: string) => `Aktuelle Notiz von ${journal} öffnen`,
		},
		heatmap: {
			less: "Weniger",
			more: "Mehr",
			unitModified: "Notizen bearbeitet",
			unitCreated: "Notizen erstellt",
			unitNotes: "Notizen",
			dayValue: (date: string, value: string, unit: string) => `${date}: ${value} ${unit}`,
		},
		calendar: {
			previousMonth: "Vorheriger Monat",
			nextMonth: "Nächster Monat",
			backToToday: "Zurück zu heute",
			dayEdited: (date: string, count: number) => `${date}: ${count} bearbeitet`,
			dayTasks: (date: string, count: number) =>
				count === 1 ? `${date}: 1 Aufgabe` : `${date}: ${count} Aufgaben`,
			dayMetric: (date: string, count: number, metric: string) =>
				`${date}: ${count} ${metric}`,
			dayEvents: (date: string, count: number) =>
				`${date}: ${count} ${count === 1 ? "Ereignis" : "Ereignisse"}`,
			agendaNoNote: "Keine Notiz",
			allDay: "Ganztägig",
			untitledEvent: "(Ohne Titel)",
			openDailyNote: "Tagesnotiz öffnen",
			createDailyNote: "Tagesnotiz erstellen",
			eventsHeading: "Ereignisse",
			eventNotes: "Notizen",
			createEventNote: "Notiz erstellen",
			openEventNote: "Notiz öffnen",
			taskNotesSource: "TaskNotes",
			checkboxSource: "Aufgaben",
			taskDue: "Fällig",
			taskTimeblock: "Zeitblock",
			taskComplete: "Abschließen",
			taskReopen: "Erneut öffnen",
			taskEstimate: (minutes: number) =>
				minutes >= 60
					? `${Math.floor(minutes / 60)}h${minutes % 60 ? ` ${minutes % 60}m` : ""}`
					: `${minutes}m`,
			openTaskLine: "In Notiz öffnen",
			openTaskNote: "Aufgabe öffnen",
		},
		schedule: {
			previous: "Zurück",
			next: "Weiter",
			today: "Heute",
			views: {
				month: "Monat",
				week: "Woche",
				day: "Tag",
				list: "Liste",
			},
			more: (count: number) => `+${count} weitere`,
			listEmpty: (days: number) => `Nichts in den nächsten ${days} Tagen`,
		},
		stats: {
			notes: "Notizen",
			attachments: "Anhänge",
			folders: "Ordner",
			tags: "Tags",
			dayStreak: "Tage-Serie",
			daysUsing: "Tage mit Obsidian",
		},
		web: {
			openInBrowser: "Im Browser öffnen",
			mayRefuse: "Diese Seite lässt sich vielleicht nicht einbetten.",
		},
		bookmarks: {
			untitled: "Unbenannt",
			needsSearch: "Aktiviere das Kern-Plugin „Suche“, um eine gespeicherte Suche zu öffnen",
			needsGraph: "Aktiviere das Kern-Plugin „Graphansicht“, um einen gespeicherten Graphen zu öffnen",
		},
		tasks: {
			tabs: {
				title: "Tab-Zeilen",
				all: "Alle",
				other: "Sonstige",
				none: "Keine",
				more: "Ausgeblendete Tabs",
				facets: {
					tag: "Tags",
					project: "Projekte",
					context: "Kontexte",
					priority: "Priorität",
					status: "Status",
				},
				tuiHelp: "t  Tab-Zeilen",
			},
			createNewTask: "Neue Aufgabe erstellen",
			toDo: "Offen",
			done: "Erledigt",
			statusInProgress: "In Bearbeitung",
			noStatus: "Kein Status",
			hideColumn: (label: string) => `Spalte „${label}“ ausblenden`,
			markOccurrence: "Heutiges Vorkommen als erledigt markieren",
			recurring: "Wiederkehrend",
			addCard: "Karte hinzufügen",
			addCardPlaceholder: "Kartentext…",
			createAsNote: "Als Notiz erstellen",
			noteBody: "Notizinhalt",
			convertToNote: "In Notiz umwandeln",
			editMetadata: "Termine und Priorität bearbeiten",
			editInTasksPlugin: "Im Tasks-Plugin bearbeiten",
			deleteCard: "Karte löschen",
			openNote: "Notiz öffnen",
			deleteTask: "Aufgabe löschen",
			deleteTaskConfirm: "Diese Aufgabe löschen? Sie wird aus der Notiz entfernt.",
			noMetadata: "Keine Termine oder Priorität festgelegt.",
			save: "Speichern",
			cancel: "Abbrechen",
			setDoneColumn: (label: string) => `„${label}“ als Erledigt-Spalte markieren`,
			unsetDoneColumn: (label: string) =>
				`Automatisches Abschließen für „${label}“ beenden`,
			dueDate: "Fälligkeitsdatum",
			startDate: "Startdatum",
			scheduledDate: "Geplantes Datum",
			doneDate: "Erledigt-Datum",
			recurrenceLabel: "Wiederholen",
			recurrenceNever: "Nie",
			recurrenceEvery: "alle",
			recurrenceInterval: "Wiederholungsintervall",
			recurrenceUnits: {
				day: "Täglich",
				week: "Wöchentlich",
				month: "Monatlich",
				year: "Jährlich",
			},
			taskCount: (n: number) => (n === 1 ? "1 Aufgabe" : `${n} Aufgaben`),
			description: "Beschreibung",
			descriptionPlaceholder: "Ein Punkt pro Zeile – **fett**, [[Links]] und #Tags gehen",
			descHelp: {
				summary: "Welche Formatierung geht hier?",
				intro:
					"Jede Zeile wird ein Aufzählungspunkt unter der Aufgabe; leere Zeilen " +
					"entfallen. Formatierung innerhalb der Zeile bleibt – alles, was einen " +
					"eigenen Block braucht, nicht.",
				works: "Geht",
				fails: "Geht nicht",
				worksItems: [
					["**fett**", "Fett"],
					["*kursiv*", "Kursiv"],
					["~~durch~~", "Durchgestrichen"],
					["==markiert==", "Hervorhebung"],
					["`Code`", "Code in der Zeile"],
					["[[Notiz]]", "Link auf eine Notiz"],
					["[Seite](https://example.com)", "Weblink"],
					["#tag", "Tag"],
				],
				failsItems: [
					["# Überschrift", "Überschriften"],
					["- [ ] Schritt", "Checkboxen – sie werden zur Unteraufgabe"],
					["> Zitat", "Zitate"],
					["```", "Codeblöcke"],
					["| a | b |", "Tabellen"],
					["![[bild.png]]", "Einbettungen und Bilder"],
					["  eingerückt", "Einrückung – Zeilen werden flach"],
				],
				issues: {
					heading: "Überschriften bleiben nicht – sie erscheint als Text mit #.",
					checkbox: "eine Checkbox macht die Zeile zur Unteraufgabe statt zur Beschreibung.",
					quote: "Zitate bleiben nicht – sie erscheint als Text mit >.",
					codeblock: "Codeblöcke bleiben nicht – jede Zeile wird ein eigener Punkt.",
					table: "Tabellen bleiben nicht – jede Zeile wird ein eigener Punkt.",
					rule: "eine Trennlinie erscheint als einfache Striche.",
					embed: "Einbettungen erscheinen als Linktext, nicht als Bild oder Notiz.",
					indent: "die Einrückung entfällt – alle Zeilen stehen auf einer Ebene.",
				},
				issueLine: (line: number, message: string) => `Zeile ${line}: ${message}`,
				moreIssues: (n: number) => `…und ${n} weitere`,
			},
			createNote: "Notiz erstellen",
			createNoteSaveFirst: "Erst die Änderungen speichern – das Erstellen der Notiz schreibt die Aufgabe aus der Datei neu.",
			createNoteDefaultFolder: "dem Standardordner",
			createNoteTooltip: (folder: string) => `Aus dieser Aufgabe eine Notiz in ${folder} machen und hier verlinken`,
			createNoteTooltipTemplate: (folder: string, template: string) =>
				`Aus dieser Aufgabe eine Notiz in ${folder} aus ${template} machen und hier verlinken`,
			matrix: {
				do: "Erledigen",
				schedule: "Planen",
				delegate: "Delegieren",
				eliminate: "Streichen",
				urgent: "Dringend",
				notUrgent: "Nicht dringend",
				important: "Wichtig",
				notImportant: "Nicht wichtig",
				unsorted: "Nicht zugeordnet",
				unsortedHint: "Kein Quadrant enthält ihre Priorität – in die Matrix ziehen",
				empty: "Aufgaben hier ablegen",
				moveTo: (quadrant: string) => `Verschieben nach ${quadrant}`,
				renameHint: "Doppelklick zum Umbenennen",
			},
			tags: "Tags",
			tagsPlaceholder: "#arbeit #zuhause/besorgungen",
			renameColumnHint: "Doppelklicken zum Umbenennen",
			editTitle: "Titel bearbeiten",
			editTitleHint: "Doppelklicken zum Bearbeiten",
			titlePlaceholder: "Kartentitel…",
			priority: "Priorität",
			priorityNone: "Keine Priorität",
			priorityHighest: "Höchste Priorität",
			priorityHigh: "Hohe Priorität",
			priorityMedium: "Mittlere Priorität",
			priorityLow: "Niedrige Priorität",
			priorityLowest: "Niedrigste Priorität",
			sort: "Sortieren",
			sortReverse: "Reihenfolge umkehren",
			sortLabels: {
				smart: "Smart",
				due: "Fälligkeitsdatum",
				scheduled: "Geplantes Datum",
				start: "Startdatum",
				priority: "Priorität",
				created: "Erstelldatum",
				alpha: "Alphabetisch",
			},
			sortCustom: "Benutzerdefiniert",
			sortCustomOption: "Benutzerdefiniert sortieren…",
			sortTitle: "Benutzerdefinierte Sortierung",
			sortHint:
				"Sortiere Aufgaben nach diesen Regeln der Reihe nach - die erste ist die Hauptsortierung, jede weitere entscheidet bei Gleichstand.",
			sortFields: {
				due: "Fälligkeitsdatum",
				scheduled: "Geplantes Datum",
				start: "Startdatum",
				priority: "Priorität",
				created: "Erstelldatum",
				alpha: "Alphabetisch",
				status: "Status",
			},
			sortAscending: "Aufsteigend",
			sortDescending: "Absteigend",
			sortLevelFirst: "Sortieren nach",
			sortLevelNext: "dann nach",
			sortAddRule: "Regel hinzufügen",
			sortRemoveRule: "Regel entfernen",
			sortMoveUp: "Nach oben",
			sortMoveDown: "Nach unten",
			sortEmpty: "Noch keine Regeln - füge eine hinzu, sonst gilt die Standard-Sortierung Smart.",
			filter: "Filter",
			filterTitle: "Aufgaben filtern",
			filterPresets: {
				overdue: "Überfällig",
				today: "Heute",
				week: "Diese Woche",
				highPriority: "Hohe Priorität",
				noDate: "Kein Datum",
			},
			filterDue: "Datum",
			filterDueDesc: "Trifft auf Fälligkeits- oder geplantes Datum einer Aufgabe zu.",
			filterDueAny: "Beliebig",
			filterDueHasDate: "Hat ein Datum",
			filterPriority: "Priorität",
			filterPriorityLevels: {
				highest: "Höchste",
				high: "Hoch",
				medium: "Mittel",
				low: "Niedrig",
				lowest: "Niedrigste",
				none: "Keine",
			},
			filterStatus: "Status",
			filterContexts: "Kontexte",
			filterProjects: "Projekte",
			filterTags: "Tags",
			filterText: "Text enthält",
			filterTextPlaceholder: "Aufgabentext suchen…",
			filterApply: "Anwenden",
			filterClear: "Zurücksetzen",
			valueChange: "Wert ändern",
			dateTitle: "Datum festlegen",
			dateOn: "Datum",
			dateToday: "Heute",
			dateTomorrow: "Morgen",
			dateNextWeek: "Nächste Woche",
			dateClear: "Datum löschen",
			valueCustom: "Anderer Wert…",
			valueCustomTitle: "Wert festlegen",
			valueClear: "Wert löschen",
		},
	},
	// ---- Relative Daten (Aufgabenkarte) -----------------------------------
	dates: {
		today: "Heute",
		tomorrow: "Morgen",
		yesterday: "Gestern",
		daysAgo: (n: number) => `vor ${n} Tagen`,
		nextWeekday: (weekday: string) => `Nächsten ${weekday}`,
		lastWeekday: (weekday: string) => `Letzten ${weekday}`,
	},

	// ---- Wiederholungsregel-Labels (Aufgabenkarte) ---------------------------
	recurrence: {
		repeats: "Wiederholt sich",
		units: {
			day: "Tag",
			week: "Woche",
			month: "Monat",
			year: "Jahr",
		},
		everyOne: (unit: string) => `Wiederholt sich ${ADVERB_UNIT[unit] ?? `pro ${unit}`}`,
		everyMany: (count: number, unit: string) =>
			`Wiederholt sich alle ${count} ${pluralUnit(unit)}`,
	},

	// ---- Uhr-Begrüßungen -----------------------------------------------
	clock: {
		greetingMorning: "Guten Morgen",
		greetingAfternoon: "Guten Nachmittag",
		greetingEvening: "Guten Abend",
		// Ein Array pro Tageszeit (siehe greetingBucket in cards.ts):
		// späte Nacht, früher Morgen, Morgen, Nachmittag, Abend, später Abend.
		playfulGreetings: [
			[
				"Noch wach?",
				"Brennst du noch Mitternachtsöl?",
				"Der Vault schläft nie, was?",
				"Du solltest wahrscheinlich schlafen.",
			],
			[
				"Schon so früh am Arbeiten?",
				"Mit der Sonne aufgestanden, was?",
				"Erst mal Kaffee, oder?",
				"Mutig, schon wach zu sein.",
			],
			[
				"Morgen. Tun wir mal so, als wären wir produktiv.",
				"Die Notizen haben dich vermisst.",
				"Weiter geht's.",
				"Neuer Tag, neuer Vault.",
			],
			[
				"Der Nachmittagstrott.",
				"Immer noch dabei?",
				"Produktiv nach dem Mittagessen - ehrgeizig.",
				"Halb geschafft, wahrscheinlich.",
			],
			[
				"Du schon wieder?",
				"Abend. Hörst du auf oder fängst du erst an?",
				"Noch eine Notiz, dann?",
				"Der Tag klingt aus. Du nicht.",
			],
			[
				"Schon wieder spät?",
				"Der Tag ist vorbei, die Ideen nicht.",
				"Solltest du dich nicht ausruhen?",
				"Du brennst die Kerze an beiden Enden ab.",
			],
		] as string[][],
	},

	// ---- Countdown -----------------------------------------------------
	countdown: {
		now: "Jetzt",
		ago: (text: string) => `vor ${text}`,
		year: (n: number) => (n === 1 ? "Jahr" : "Jahre"),
		month: (n: number) => (n === 1 ? "Monat" : "Monate"),
		day: (n: number) => (n === 1 ? "Tag" : "Tage"),
		hour: (n: number) => (n === 1 ? "Stunde" : "Stunden"),
		minute: (n: number) => (n === 1 ? "Minute" : "Minuten"),
		second: (n: number) => (n === 1 ? "Sekunde" : "Sekunden"),
		short: { year: "J", month: "Mon", day: "T", hour: "Std", minute: "Min", second: "Sek" },
		noTarget: "Noch kein Datum",
		noTargetHint: "Datum und Uhrzeit in den Einstellungen dieser Karte wählen.",
	},

	// ---- Kartenvorlagen (Menü Karte hinzufügen) --------------------------------
	templates: {
		music: "Musik",
		"music-stereo": "Musik (Stereo)",
		note: "Eingebettete Notiz",
		image: "Eingebettetes Bild",
		slideshow: "Diashow",
		"slideshow-notes": "Notizen-Diashow",
		base: "Eingebettete Base",
		excalidraw: "Excalidraw-Zeichnung",
		canvas: "Eingebettetes Canvas",
		daily: "Tagesnotiz (heute)",
		periodic: "Periodische Notiz",
		journal: "Journalnotiz",
		web: "Webseite (iframe)",
		bookmarks: "Lesezeichen",
		favorites: "Favoriten",
		recent: "Zuletzt verwendete Dateien",
		"recent-modified": "Zuletzt bearbeitet",
		folder: "Ordner",
		links: "Links / Zentrale",
		templater: "Neue Notiz aus Vorlage",
		clock: "Uhr & Begrüßung",
		countdown: "Countdown",
		tasks: "Aufgaben",
		calendar: "Minikalender",
		schedule: "Kalender",
		stats: "Vault-Statistiken",
		search: "Abfrage",
		searchbar: "Suchleiste",
			heatmap: "Aktivitätskarte",
		text: "Text / Kurznotiz",
		calculator: "Rechner",
		dataview: "Dataview-Abfrage",
		datacore: "Datacore-Abfrage",
		rss: "RSS-Feed",
		jira: "Jira-Filter",
		weather: "Wetter",
		market: "Börse",
		tension: "Weltspannung",
		git: "Git",
		"operon-tasks": "Operon-Aufgaben",
		"operon-board": "Operon-Board",
		"operon-agenda": "Operon-Agenda",
		"operon-timer": "Operon-Timer",
		leaf: "Plugin-Ansicht (Beta)",
		graph: "Graph",
		pet: "Haustier",
		"vault-pet": "Vault Pet",
		"vault-pet-house": "Vault-Pet-Haus",
		taskchute: "TaskChute",
		"taskchute-overview": "TaskChute-Übersicht",
		"taskchute-heatmap": "TaskChute-Heatmap",
	},

	/** Eine Zeile pro Vorlage, gezeigt unter ihrem Namen in der Kartenauswahl und
	 * mit durchsucht. Sage, was die Karte *zeigt* - der Name sagt schon,
	 * wie sie heißt. */
	templateDescriptions: {
		music: "Spielt die Audiodateien eines Vault-Ordners ab, mit Warteschlange auf der Karte",
		"music-stereo": "Fernbedienung für den Navidrome-Player des Stereo-Plugins",
		note: "Jede Notiz, live auf dem Board dargestellt",
		image: "Ein Bild aus dem Vault, randlos",
		slideshow: "Bilder aus einer Liste oder einem Ordner oder die Notizen eines Ordners, im Wechsel per Timer",
		"slideshow-notes": "Die Notizen eines Ordners, Seite für Seite",
		base: "Eine .base-Datei, dargestellt durch Obsidians Bases",
		excalidraw: "Eine Excalidraw-Zeichnung mit nativem Verschieben und Zoomen",
		canvas: "Ein Canvas, in dem du direkt schwenken kannst",
		daily: "Immer die heutige Notiz, beim ersten Klick erstellt",
		periodic: "Die Notiz dieser Woche, dieses Monats oder Jahres, aus Periodic Notes",
		journal: "Die aktuelle Notiz eines Journals, aus dem Journals-Plugin",
		web: "Eine Webseite in einem iframe, per Timer aktualisiert",
		bookmarks: "Deine Obsidian-Lesezeichen, einen Klick entfernt",
		favorites: "Die Notizen, die du in Hearth markiert hast",
		recent: "Die Dateien, die du zuletzt geöffnet hast",
		"recent-modified": "Die Dateien, die du zuletzt geändert hast",
		folder: "Was in einem Ordner liegt, eine Ebene tief, mit Browser dahinter",
		links: "Eine Zentrale für Links, Notizen, Befehle und Ordner",
		templater: "Schaltflächen, die aus einer Templater-Vorlage eine Notiz in einem Ordner deiner Wahl erstellen",
		clock: "Uhrzeit, Datum und Begrüßung",
		countdown: "Ein laufender Countdown bis zu einem Datum und einer Uhrzeit deiner Wahl",
		tasks: "Kontrollkästchen aus deinem Vault, als Liste oder Board",
		calendar: "Ein Monat im Überblick, mit deinen Notizen darauf",
		schedule: "Monat, Woche, Tag und Liste, mit deinen Terminen darin",
		stats: "Notiz-, Wort- und Dateianzahl für den Vault",
		search: "Eine gespeicherte Abfrage, live gehalten",
		searchbar: "Ein Suchfeld auf dem Board, mit oder ohne Rahmen",
		heatmap: "Ein Jahr Vault-Aktivität, Tag für Tag",
		text: "Ein Notizzettel, der auf dem Dashboard lebt",
		calculator: "Summen, Einheitenumrechnung und Wechselkurse",
		dataview: "Eine DQL- oder DataviewJS-Abfrage, dargestellt von Dataview",
		datacore: "Eine Datacore-Abfrage oder ein Skript",
		rss: "Schlagzeilen aus den Feeds, denen du folgst",
		jira: "Vorgänge aus einem Jira-Filter oder einer JQL-Suche",
		weather: "Die Vorhersage für einen Ort deiner Wahl",
		market: "Aktien, Fonds, Devisen und Krypto, live",
		tension: "Die KI-Einschätzung von Kagi News, wie angespannt die Welt ist",
		git: "Repository-Status, mit Commit, Pull und Push",
		"operon-tasks": "Deine Operon-Aufgaben, gefiltert nach deinen Wünschen",
		"operon-board": "Operons Pipeline-Status als Board-Spalten",
		"operon-agenda": "Die nächsten Tage Operon-Arbeit, Tag für Tag",
		"operon-timer": "Operons laufende Zeiterfassung, live tickend",
		leaf: "Die Seitenleiste eines anderen Plugins, eingebettet in einer Karte",
		graph: "Obsidians Graph-Ansicht, eingebettet in einer Karte",
		pet: "Ein kleiner Begleiter, der auf deinem Board lebt",
		"vault-pet": "Das Haustier des Vault-Pet-Plugins, das mit dem Schreiben wächst",
		"vault-pet-house": "Das Haus von Vault Pet - Quests, Dex, Abzeichen und Statistik",
		taskchute: "Die heutigen TaskChute-Aufgaben — starten, stoppen, sehen was als Nächstes kommt",
		"taskchute-overview": "Eine Woche TaskChute: erledigt, Minuten, Tag für Tag",
		"taskchute-heatmap": "TaskChute-Aktivität als Heatmap der Minuten pro Tag",
	},

	// ---- Kartenauswahl -----------------------------------------------
	cardPicker: {
		title: "Karte hinzufügen",
		searchPlaceholder: "Karten suchen…",
		allCards: "Alle Karten",
		noMatches: "Keine Karte passt dazu.",
		/** Abzeichen auf einer Karte, deren Plugin (oder andere Abhängigkeit) fehlt. */
		requires: (name: string) => `Braucht ${name}`,
		missingNotice: (name: string) =>
			`${name} ist nicht verfügbar - die Karte zeigt bis dahin einen Hinweis.`,
		installLink: (name: string) => `${name} installieren`,
		categories: {
			notes: "Notizen & Dateien",
			planning: "Planung",
			vault: "Vault-Einblicke",
			tools: "Werkzeuge",
			integrations: "Integrationen",
			fun: "Spaß",
		},
		request: {
			railLabel: "Karte vorschlagen",
			heading: "Karte vorschlagen",
			intro:
				"Fehlt dir etwas? Beschreibe die Karte, die du dir in Hearth wünschst - was sie " +
				"zeigen soll und woher ihre Daten kommen.",
			footPrompt: "Nicht das, was du gesucht hast?",
			footLink: "Karte vorschlagen",
			githubTitle: "GitHub-Issue eröffnen",
			githubDesc:
				"Öffentlich, durchsuchbar und der beste Ort, um die Idee zu diskutieren. Braucht ein GitHub-Konto.",
			githubAction: "GitHub öffnen",
			emailTitle: "E-Mail senden",
			emailDesc: "Direkt an den Maintainer, wenn du GitHub lieber nicht nutzt. Öffnet dein Mailprogramm.",
			emailAction: "E-Mail öffnen",
			prefilledNote:
				"Beide öffnen vorausgefüllt mit ein paar Fragen und deinen Hearth- und Obsidian-Versionen - bearbeite alles vor dem Senden.",
		},
	},

	// ---- Dateityp-Filterlabels ---------------------------------------
	fileTypes: {
		folders: "Ordner",
		markdown: "Notizen",
		excalidraw: "Excalidraw",
		canvas: "Canvas",
		bases: "Bases",
		images: "Bilder",
		videos: "Videos",
		audio: "Audio",
		pdf: "PDF",
		documents: "Dokumente",
		spreadsheets: "Tabellen",
		presentations: "Folien",
		threeD: "3D",
		other: "Sonstiges",
	},

	// ---- Export / Import (portable Pakete) ---------------------------
	portable: {
		exportModal: {
			title: "Dashboard teilen",
			saveFile: "Datei speichern",
			publishRemovesTitle: "Entfernt, bevor es diesen Vault verlässt",
			/** Verweist auf die Details darunter, die dieselben Gruppen mit
			 * den tatsächlichen Werten darunter auflisten - damit beide als eines lesbar sind und nicht
			 * als zwei Listen, die sich widersprechen könnten. */
			publishRemovesTune:
				"Die Details unten listen dieselben Gruppen, mit den genauen Werten darunter, und lassen dich ändern, was mitgeht.",
			/** Einzeln benannt statt zusammengefasst. „Deine privaten
			 * Informationen werden entfernt“ ist ein Versprechen; dies ist eine Liste, die jemand
			 * prüfen kann, und der Details-Bereich unten listet die tatsächlichen Werte. */
			// Formuliert passend zu `groups` unten, eins zu eins, weil es
			// dieselben vier Dinge sind und wer beides liest das erkennen soll.
			publishRemoves: [
				"Notiz- und Ordnerpfade - alles, worauf das Board in deinem Vault zeigt",
				"Kalender-Feeds, private Hosts, dein Standort und Bestände",
				"Text, den du auf dem Board getippt hast - der Inhalt einer Textkarte, die letzte Summe eines Rechners",
				"Zugangsdaten - ein Jira-Token und alles andere, was eine Karte enthalten kann",
			],
			publishKeeps:
				"Bleibt erhalten, weil es das Board ausmacht: das Layout, das Styling, die Farben, die Bilder, die Karteneinstellungen, Suchen und Abfragen sowie jede öffentliche Seite oder jeder Feed, die es zeigt. Öffne die Details unten, um die genauen Werte zu sehen und zu ändern, was mitgeht.",
			intro:
				"Speichert dieses eine Dashboard als Datei. Alles, was sein Aussehen betrifft, reist mit, damit es in einem anderen Vault gleich aussieht.",
			name: "Name",
			nameDesc: "Wie dieses Dashboard in der Datei heißt. Standard ist der eigene Name des Boards.",
			description: "Beschreibung",
			descriptionDesc: "Optional. Ein oder zwei Zeilen dazu, wofür dieses Dashboard gedacht ist.",
			snapshot: "Bild dieses Boards",
			snapshotDesc:
				"Ein Screenshot des Boards, wie es gerade aussieht - durchgescrollt, sodass ein langes Board vollständig erfasst wird. Was in deinen Karten steht, wird zuerst unkenntlich gemacht; Kopfzeile, Werkzeugleiste und der eigene Titel jeder Karte bleiben, ebenso eine Karte ohne Inhalte von dir, wie eine Uhr.",
			/** Wird gezeigt, sobald es ein Bild gibt. Das Einzige, worum der
			 * Autor gebeten wird, gesagt wie es ist: schau es dir an. */
			snapshotCheck:
				"Schau es dir an, bevor du veröffentlichst. Alles, was du darin lesen kannst, kann jeder - klicke darauf, um es in voller Größe zu sehen.",
			snapshotTake: "Bild aufnehmen",
			snapshotRetake: "Nochmals aufnehmen",
			snapshotWorking: "Nehme Bild auf…",
			snapshotEnlarge: "Bild in voller Größe öffnen",
			snapshotTaken: (kb: number) =>
				`${kb} KB - genau das wird veröffentlicht, und genau das sehen alle, die die Galerie durchstöbern.`,
			/** Die Hürde vor dem Veröffentlichen. Benannt als Frage zu diesem
			 * Bild, weil es genau das ist: das Schwärzen ist eine Regel, und
			 * nur der Autor kann sagen, ob es dieses Board richtig gelesen hat. */
			snapshotConfirm: "Ich habe geschaut - nichts Privates ist darin lesbar",
			snapshotConfirmDesc:
				"Klicke auf das Bild, um es in voller Größe zu sehen und zu lesen. Kartentitel, Kopfzeile und alles, was eine Karte zeigt und nicht von dir ist, soll da sein; der Text einer Notiz, eine Aufgabe, ein Dateiname, ein Termin, eine Zahl aus deinem Leben nicht. Das Veröffentlichen wartet, bis du es gesagt hast.",
			snapshotConfirmRequired:
				"Schau dir zuerst das Bild an, dann schalte „Ich habe geschaut“ ein.",
			/** Was zu tun ist, wenn die Antwort nein lautet. Gesagt in derselben Form wie die
			 * „Dieses Board wird öffentlich“-Warnung oben, etwas fester:
			 * nicht „trotzdem veröffentlichen“, denn ein Bild, das durch das Schwärzen kam,
			 * ist ein Fehler, und die nächste Person, der es passiert, schaut nicht hin. */
			snapshotLeak:
				"Wenn etwas von dir darin lesbar ist, veröffentliche dieses Board nicht: Das Bild lässt sich nicht zurückholen, sobald es jemand installiert hat. Sag uns stattdessen Bescheid - das ist ein Fehler im Schwärzen, und es lohnt sich, ihn zu beheben, bevor es jemand anderem passiert.",
			snapshotLeakReport: "Auf GitHub melden",
			snapshotFailed: "Hearth konnte kein Bild des Boards aufnehmen.",
			snapshotRequired:
				"Ein Galerieeintrag braucht ein Bild des Boards. Nimm zuerst eines auf - du kannst es dir ansehen, bevor es rausgeht.",
			snapshotUnavailable:
				"Zum Veröffentlichen braucht es ein Bild des Boards, und dieser Build kann keines aufnehmen - Screenshots brauchen die Desktop-App. Du kannst das Dashboard trotzdem als Datei speichern und aus einem Desktop-Vault veröffentlichen.",
			snapshotNotActive:
				"Zum Veröffentlichen braucht es ein Bild des Boards, und Hearth kann nur das geöffnete Board fotografieren. Wechsle zuerst zu diesem Dashboard, dann veröffentliche es.",
			theme: "Empfohlen mit meinem Theme",
			themeDesc: (name: string) =>
				`Sagt, dass das Board für ${name} gedacht ist, das Theme, das du nutzt. Es ist ein Hinweis für alle, die es installieren - auf ihrer Seite wird nichts installiert oder geändert.`,
			themeNone:
				"Du nutzt Obsidians Standardaussehen, also gibt es kein Theme zu empfehlen. Wechsle zuerst zu einem Community-Theme, wenn das Board für eines gebaut ist.",
			tags: "Tags",
			tagsDesc: "Optional, per Komma getrennt. Nützlich, wenn das Dashboard dorthin geht, wo man es durchstöbern kann.",
			tagsPlaceholder: "schreiben, minimal, dunkel",

			// ---- Identität ----
			identity: "Veröffentlicht als",
			identityDesc:
				"Für dich erstellt aus einem Schlüssel, der in diesem Vault bleibt. Es ist dieselbe Kennung bei allem, " +
				"was du veröffentlichst, und sie sagt nichts darüber, wer du bist, und weil jede Datei mit " +
				"diesem Schlüssel signiert ist, kann niemand sonst darunter veröffentlichen. Kopiere den Schlüssel, um die Kennung auf " +
				"eine andere Installation mitzunehmen.",
			identityNew:
				"Du hast noch keinen. Es ist eine anonyme Kennung aus einem Schlüssel, der diesen " +
				"Vault nie verlässt - kein Konto, keine E-Mail, nichts darüber, wer du bist.",
			identityCreate: "Meine Kennung erstellen",
			identityCreated: (handle: string) =>
				`Du veröffentlichst als ${handle}. Kopiere deinen Wiederherstellungsschlüssel und bewahre ihn sicher auf - es ist der einzige Weg, diese Kennung zurückzubekommen.`,
			identityCopy: "Meinen Wiederherstellungsschlüssel kopieren",
			identityUnsaved:
				"Speichere deinen Wiederherstellungsschlüssel sicher, bevor du ihn brauchst. Er liegt nirgendwo außer in diesem " +
				"Vault, also gibt es bei Verlust kein Zurücksetzen und niemanden zu fragen - die Kennung und alles, " +
				"was du darunter veröffentlicht hast, wäre weg.",
			identityCopied:
				"Wiederherstellungsschlüssel kopiert. Bewahre ihn sicher auf - es ist der einzige Weg, diese Kennung zurückzubekommen.",
			identityCopyFailed: (key: string) => `Dein Wiederherstellungsschlüssel: ${key}`,
			identityRestore: "Schlüssel aus einer anderen Installation verwenden",
			identityReplaceTitle: "Deine Kennung ersetzen?",
			identityReplaceWarning:
				"Du hast deinen aktuellen Wiederherstellungsschlüssel noch nicht kopiert, und einen anderen darüber einzufügen lässt sich nicht rückgängig machen - dieser Vault hält die einzige Kopie. Alles, was du bereits unter der aktuellen Kennung veröffentlicht hast, bliebe veröffentlicht, aber du könntest nie wieder darunter posten. Kopiere den Schlüssel zuerst, falls du ihn zurückhaben willst.",
			identityReplaceConfirm: "Ersetzen",
			identityRestoreLabel: "Wiederherstellungsschlüssel",
			identityRestored: (name: string) => `Du veröffentlichst jetzt als ${name}.`,
			identityRestoreFailed: "Das ist kein Hearth-Wiederherstellungsschlüssel.",

			// ---- Was mitgeht ----
			contents: "Was enthalten sein soll",
			embedAssets: "Hintergrund und Bilder einbetten",
			embedAssetsDesc:
				"Trägt das Hintergrundbild des Boards, alle Bildsymbole und alle festen Diashow-Bilder in der Datei mit, damit es in einem Vault richtig aussieht, der sie nie gesehen hat. Macht die Datei größer. Schalte es aus für eine Sicherung deines eigenen Vaults, wo die Bilder schon vorhanden sind.",
			referenceNote: (paths: number, feeds: number) => {
				const parts: string[] = [];
				if (paths > 0) {
					parts.push(paths === 1 ? "1 Pfad aus diesem Vault" : `${paths} Pfade aus diesem Vault`);
				}
				if (feeds > 0) {
					parts.push(feeds === 1 ? "1 Kalender-Feed-URL" : `${feeds} Kalender-Feed-URLs`);
				}
				return `So wie es ist, wird diese Datei ${parts.join(" und ")} erwähnen. Das macht sie als eigene Sicherung funktionsfähig - und was der Schalter oben für ein Board herausnimmt, das du veröffentlichst.`;
			},
			stripPrivate: "Meine privaten Informationen weglassen",
			stripPrivateDesc:
				"Entfernt die Teile dieses Boards, die dich betreffen statt das Design: die Notiz- und Ordnerpfade, auf die es zeigt, Kalender-Feed-Links, deinen Standort und alles, was du auf eine Textkarte getippt hast. Das Board sieht weiter genau gleich aus - die Karten kommen nur an und zeigen auf nichts, was ohnehin jeder ausfüllen muss, der es lädt. Lass es aus für eine Kopie deines eigenen Boards, die ihre Pfade braucht, um weiter zu funktionieren.",

			// ---- Die Details-Offenlegung ----
			detailsSummary: "Genau sehen und anpassen, was mitgeht",
			flatten: "Erscheinungsbild-Einstellungen dieses Vaults auf das Dashboard kopieren",
			flattenDesc:
				"Das meiste, was ein Board ausmacht - Raster, Abstände, Kartenflächen, Hintergrund, Kopfzeile - ist eine vaultweite Einstellung, und das Board speichert nur, was es überschreibt. Dies schreibt die aufgelösten Werte auf das Dashboard selbst, damit es im Vault einer anderen Person gleich aussieht, statt dessen Einstellungen zu übernehmen. Schalte es aus, und das Board trägt nur seine eigenen Überschreibungen und passt sich an, wo es landet.",
			/** Steht an jeder angehefteten Zeile, wo sich der Schalter nicht bewegen lässt. */
			groupPinned: "Wird beim Veröffentlichen immer entfernt.",
			stripIntro:
				"Jede Gruppe unten kommt aus der Datei heraus. Was sie entfernt, steht darunter - das ist die tatsächliche Liste, gelesen aus diesem Board.",
			carriedIntro:
				"Es wird nichts weggelassen, dies ist also alles, was in der Datei nach außen zeigt. Schalte oben „Meine privaten Informationen weglassen“ ein, um die ersten drei Gruppen zu entfernen.",
			carriedNothing: "Dieses Board zeigt auf nichts außerhalb seiner selbst.",
			// Dieselben vier Namen, die die Veröffentlichungs-Zusammenfassung oben nutzt, plus die zwei,
			// die sie nicht entfernt. Wer beide Listen vergleicht, soll sie
			// ohne Rätseln zuordnen können, ob sie dasselbe meinen.
			// Benannt als *Aktion*, nicht als Gegenstand. „Notiz- und Ordnerpfade“
			// neben einem eingeschalteten Schalter liest sich genauso leicht wie „Notiz-
			// und Ordnerpfade einschließen“, was das Gegenteil dessen ist, was er tut - und
			// niemand soll die Richtung eines Datenschutz-Schalters
			// aus einer Überschrift zwei Zeilen darüber ableiten müssen.
			groups: {
				paths: "Notiz- und Ordnerpfade entfernen",
				private: "Kalender-Feeds, private Hosts, deinen Standort und Bestände entfernen",
				content: "Text entfernen, den du auf dem Board getippt hast",
				queries: "Suchen und Dataview-Abfragen entfernen",
				plugins: "Befehls-IDs und Ansichtstypen entfernen",
			},
			groupDesc: {
				paths: "Alles, worauf dieses Board in deinem Vault zeigt, und der Ordner, aus dem jedes eingebettete Bild kam. Die Bilder selbst reisen weiter mit, wenn der Hintergrund-Schalter oben an ist - es ist der Ordner, in dem sie lagen, der geht.",
				private: "ICS-Kalender-Links (wer einen hat, kann diesen Kalender lesen), ein interner Jira-Host, der Ort, auf den eine Wetterkarte eingestellt ist, sowie Anteile und Einstandskurse eines Portfolios.",
				content: "Der Inhalt einer Textkarte und die letzte Eingabe eines Rechners - was auch immer du auf dein eigenes Dashboard gekritzelt hast.",
				queries: "Standardmäßig aus: Ein Board ohne seine Abfragen tut nichts mehr. Lohnt sich einzuschalten, wenn eine Abfrage einen privaten Ordner nennt.",
				plugins: "Standardmäßig aus: Diese nennen Plugins, nicht dich. Sie zu entfernen lässt die Schaltflächen, die sie ausführten, ohne Funktion.",
			},
			groupEmpty: "Nichts auf diesem Board.",
			stripTotal: (n: number) =>
				n === 0
					? "Es würde nichts von diesem Board entfernt."
					: n === 1
						? "1 Wert wird entfernt."
						: `${n} Werte werden entfernt.`,
			stripResidual: (n: number) =>
				`Exportiert, aber ${n} Wert${n === 1 ? "" : "e"} sehen weiter wie Vault-Pfade aus. Lohnt sich, die Datei zu öffnen, bevor du sie teilst.`,

			signFailed:
				"Exportiert, aber es konnte nicht signiert werden, also wird es ohne Autor importiert. Dein Wiederherstellungsschlüssel ist vielleicht beschädigt - versuche, ihn erneut einzufügen.",
			exportButton: "Exportieren",
			assetsSkipped: (paths: string) =>
				`Exportiert, aber diese Bilder wurden weggelassen (zu groß oder nicht mehr im Vault): ${paths}`,
		},
		importModal: {
			title: "Importieren",
			kinds: {
				dashboard: "Ein Dashboard",
				layout: "Ein Dashboard-Layout",
				settings: "Eine vollständige Einstellungs-Sicherung",
			},
			by: (author: string) => `von ${author}`,
			signatureInvalid:
				"Diese Datei nennt einen Autor, aber ihre Signatur stimmt nicht - sie wurde entweder nach " +
				"dem Signieren bearbeitet, oder jemand hat die Kennung eines anderen Erstellers darauf gesetzt. Sie wird ohne " +
				"Autor gezeigt. Alles andere am Import ist unberührt.",
			madeWith: (version: string) => `Hearth ${version}`,
			cardCount: (n: number) => (n === 1 ? "1 Kartenart" : `${n} Kartenarten`),
			assetCount: (n: number) =>
				n === 1 ? "Bringt 1 Bild mit" : `Bringt ${n} Bilder mit`,
			pathCount: (n: number) =>
				n === 1 ? "Zeigt auf 1 Pfad in einem Vault" : `Zeigt auf ${n} Pfade in einem Vault`,
			needsPlugins: (plugins: string) => `Braucht diese Plugins: ${plugins}`,
			mode: "Wie es importiert werden soll",
			modeDesc: "Hinzufügen lässt alle deine eigenen Einstellungen unberührt.",
			modeAdd: "Als neues Dashboard hinzufügen",
			modeAddBoards: "Seine Dashboards zu meinen hinzufügen",
			modeReplaceBoard: (name: string) => `„${name}“ an Ort und Stelle aktualisieren`,
			modeReplaceAll: "Alle meine Einstellungen ersetzen",
			replaceAllWarning:
				"Dies ersetzt deine Dashboards und jede Hearth-Einstellung durch die aus dieser Datei. Es lässt sich nicht rückgängig machen.",
			heads: "Wissenswert",
			missingPlugins: (plugins: string) =>
				`Hier nicht installiert oder nicht aktiviert: ${plugins}. Diese Karten bleiben leer, bis sie es sind.`,
			missingPaths: (n: number, sample: string) =>
				`${n} Notiz${n === 1 ? "" : "en"} oder Ordner, worauf dieses Board zeigt, ${n === 1 ? "ist" : "sind"} nicht in deinem Vault (${sample}${n > 3 ? ", …" : ""}).`,
			remoteContent: (n: number) =>
				n === 1
					? "Es lädt 1 Sache aus dem Internet, wenn du es öffnest."
					: `Es lädt ${n} Sachen aus dem Internet, wenn du es öffnest.`,
			missingFine:
				"Nichts davon stoppt den Import - die Karten kommen durch und du kannst sie auf deine eigenen Notizen zeigen lassen.",
			importButton: "Importieren",
			addedOne: (name: string) => `„${name}“ hinzugefügt.`,
			addedMany: (n: number) => `${n} Dashboards hinzugefügt.`,
			replacedOne: (name: string) => `„${name}“ aktualisiert.`,
			restored: "Einstellungen wiederhergestellt.",
			assetsWritten: (n: number) =>
				n === 1 ? "1 Bild in deinem Vault gespeichert." : `${n} Bilder in deinem Vault gespeichert.`,
			warnMissingPaths: (n: number) =>
				`${n} referenzierte${n === 1 ? "r" : ""} Pfad${n === 1 ? "" : "e"} hier nicht gefunden.`,
			warnMissingPlugins: (n: number) =>
				`${n} Plugin${n === 1 ? ", das es will, ist" : "e, die es will, sind"} nicht aktiviert.`,
			warnTaskFields:
				"Seine Aufgabenkarten nutzen eigene Felder - schalte die Aufgabenfeld-Anpassung in Einstellungen → Integrationen ein, um sie zu sehen.",
			warnUnknownCards: "Manche Karten brauchen ein neueres Hearth und wurden weggelassen.",
			warnAssets: "Manche seiner Bilder fehlten in der Datei.",
		},
	},

	// ---- Dashboard-Galerie ---------------------------------------------
	gallery: {
		/** Die geschlossene Liste in `src/gallery/categories.ts`. Ids werden gespeichert, also darf ein
		 * Name frei umformuliert werden, eine Id aber nie. */
		categories: {
			productivity: "Dinge erledigen",
			planning: "Planung & Kalender",
			study: "Lernen & Recherche",
			writing: "Schreiben & Tagebuch",
			work: "Arbeit & Projekte",
			personal: "Privat & Zuhause",
			minimal: "Minimal",
			dense: "Informationsdicht",
			other: "Alles andere",
		},
		sorts: {
			trending: "Im Trend",
			top: "Bestbewertet",
			new: "Neueste",
			downloads: "Meistinstalliert",
		},
		browse: {
			title: "Dashboard-Galerie",
			openLabel: "Galerie",
			openAria: "Dashboard-Galerie durchstöbern",
			searchPlaceholder: "Dashboards suchen…",
			all: "Alle Dashboards",
			mine: "Von mir veröffentlicht",
			scopeLabel: "Kategorie",
			sortLabel: "Sortieren nach",
			refresh: "Aktualisieren",
			publish: "Dashboard veröffentlichen",
			loading: "Lädt…",
			empty: "Hier ist noch nichts.",
			emptySearch: (query: string) => `Nichts passt zu „${query}“.`,
			emptyMine:
				"Du hast noch nichts veröffentlicht. Veröffentliche ein Board und es erscheint hier.",
			results: (shown: number, total: number) =>
				total > shown ? `${shown} von ${total}` : `${shown} Dashboard${shown === 1 ? "" : "s"}`,
			more: "Mehr anzeigen",
			byAuthor: (handle: string) => `von ${handle}`,
			anonymous: "ohne Angabe",
			downloads: (n: number) => `${n} Installation${n === 1 ? "" : "en"}`,
			score: (n: number) => `${n > 0 ? "+" : ""}${n}`,
			cardCount: (n: number) => `${n} Karte${n === 1 ? "" : "n"}`,
			pluginBoard: "Beherbergt eine Plugin-Ansicht",
			noPicture: "Kein Bild",
			needsIdentity:
				"Du kannst ohne einen stöbern und installieren, aber Abstimmen und Veröffentlichen brauchen eine Kennung. Hearth erstellt dir eine anonyme aus einem Schlüssel, der diesen Vault nie verlässt.",
			needsIdentityVote:
				"Abstimmen braucht eine Kennung. Hearth erstellt dir eine anonyme aus einem Schlüssel, der diesen Vault nie verlässt - kein Konto und nichts darüber, wer du bist. Jetzt einen erstellen?",
		},
		detail: {
			install: "Installieren",
			installing: "Lädt herunter…",
			installAria: (name: string) => `${name} installieren`,
			enlarge: "Bild in voller Größe öffnen",
			profile: (handle: string) => `Alles von ${handle} ansehen`,
			upvoteAria: "Hochwählen",
			downvoteAria: "Runterwählen",
			published: (when: string) => `Veröffentlicht ${when}`,
			updated: (when: string) => `Aktualisiert ${when}`,
			version: (v: string) => `Version des Autors ${v}`,
			theme: (name: string) => `Empfohlen mit dem Theme ${name}`,
			madeWith: (v: string) => `Erstellt mit Hearth ${v}`,
			contents: "Was auf diesem Board ist",
			requires: "Was es braucht",
			requiresPlugins: "Plugins",
			requiresViews: "Gehostete Ansichten",
			requiresSettings: "Einstellungen",
			nothingRequired: "Nichts außer Hearth selbst.",
			size: (kb: number) => `${kb} KB`,
			remote: (n: number) =>
				n === 1
					? "Eine Sache auf diesem Board wird aus dem Internet geladen."
					: `${n} Sachen auf diesem Board werden aus dem Internet geladen.`,
			noRemote: "Nichts auf diesem Board wird aus dem Internet geladen.",
			unverified:
				"Dieses Board kam ohne prüfbare Signatur an, also lässt sich nicht feststellen, wer es erstellt hat.",
			tags: "Tags",
		},
		profile: {
			title: (handle: string) => handle,
			subtitle:
				"Eine anonyme Kennung, abgeleitet aus einem Signierschlüssel. Sie sagt nichts darüber, wer jemand ist - nur, dass dieselbe Hand all dies erstellt hat.",
			karma: "Karma",
			karmaHint: "Jede positive Bewertung über alles, was sie veröffentlicht haben, minus jede negative Bewertung.",
			totalDownloads: "Installationen",
			published: (n: number) => `${n} Dashboard${n === 1 ? "" : "s"}`,
			firstSeen: (when: string) => `Zuerst veröffentlicht ${when}`,
			empty: "Nichts unter dieser Kennung veröffentlicht.",
		},
		comments: {
			heading: (n: number) => (n === 1 ? "1 Kommentar" : `${n} Kommentare`),
			headingEmpty: "Kommentare",
			none: "Noch nichts. Sag das Erste.",
			placeholder: "Frag etwas oder sag, wie es bei dir funktioniert hat…",
			post: "Posten",
			remove: "Diesen Kommentar entfernen",
		},
		publish: {
			title: "In der Galerie veröffentlichen",
			intro:
				"Stellt dieses Dashboard in die Galerie, wo jeder, der diese Hearth-Galerie nutzt, es finden und installieren kann.",
			category: "Kategorie",
			categoryDesc: "Wofür dieses Board gedacht ist. So finden es die Leute.",
			button: "Veröffentlichen",
			publishing: "Wird veröffentlicht…",
			/** Gesagt vor dem Hochladen, nicht danach: Ein veröffentlichtes Board wird von
			 * Fremden kopiert, und weder ein Zurückziehen noch eine Bearbeitung erreicht die Kopien. */
			warning:
				"Dieses Board wird öffentlich: Jeder, der diese Galerie nutzt, kann es finden und installieren. Du kannst es jederzeit zurückziehen, doch wer es bereits installiert hat, behält seine Kopie.",
			needsName: "Gib dem Dashboard einen Namen, bevor du es veröffentlichst.",
			residual: (n: number) =>
				`Zurückgehalten: ${n} Wert${n === 1 ? "" : "e"} sehen nach dem Entfernen weiter wie Pfade aus deinem Vault aus. Prüfe den Details-Bereich vor dem Veröffentlichen.`,
			done: (name: string) => `„${name}“ in der Galerie veröffentlicht.`,
			/** Die Galerie hat es angenommen, hält es aber zurück - ihre eigene Prüfung sah
			 * etwas, das weiter wie ein Pfad aus deinem Vault aussieht. */
			doneHeld: (name: string) =>
				`Die Galerie hat „${name}“ angenommen, hält es aber zur Prüfung zurück - etwas darin sieht weiter wie ein Pfad aus deinem Vault aus. Es wird erst gelistet, wenn dort jemand draufgeschaut hat.`,
			doneUpdate: (name: string) => `„${name}“ in der Galerie aktualisiert.`,
			/** Neben dem Entfernen-Knopf bei deinem eigenen Eintrag: Veröffentliche das Board
			 * erneut, über diesen Eintrag statt daneben. */
			update: "Aktualisieren",
			/** Während der Eintrag gelesen wird, um festzustellen, welches Board es ist. */
			updateChecking: "Prüfe…",
			updateDesc: "Veröffentliche dieses Board erneut, über diesen Eintrag.",
			updateMissing:
				"Dieser Vault hat das Board nicht, von dem aus dies veröffentlicht wurde - es wurde gelöscht oder es lebt in einem anderen Vault. Von hier zu veröffentlichen würde einen zweiten Eintrag erzeugen, also gibt es nichts zu aktualisieren.",
			/** Noch hat nichts gesagt, welches Board dies ist - ein Eintrag, veröffentlicht
			 * bevor Hearth die Notiz behielt, oder an eine Galerie, die zu alt zum Fragen ist.
			 * Der Knopf funktioniert trotzdem: Drücken liest den Eintrag, um es herauszufinden. */
			updateUnknown:
				"Hearth weiß noch nicht, welches deiner Boards dieser Eintrag ist. Drücke Aktualisieren und es liest den Eintrag, um es herauszufinden.",
			unpublish: "Aus der Galerie entfernen",
			unpublishConfirm: (name: string) =>
				`„${name}“ aus der Galerie entfernen? Wer es bereits installiert hat, behält seine Kopie; niemand Neues kann es finden.`,
			unpublished: "Aus der Galerie entfernt.",
		},
		settings: {
			heading: "Dashboard-Galerie",
			host: "Galerieadresse",
			hostDesc:
				"Die Galerie, in der Hearth stöbert und wohin es veröffentlicht. Nichts wird abgerufen, bis du sie öffnest, und nichts gesendet, bis du veröffentlichst. Leere dieses Feld, um die Galerie ganz auszuschalten - sie bleibt aus. Nur https (oder http auf localhost, für eine Galerie, die du selbst betreibst).",
			hostPlaceholder: "https://gallery.example.com",
			hostInvalid: "Das ist keine Adresse, mit der Hearth spricht. Nutze https oder http auf localhost.",
			hostCleared: "Galerie ausgeschaltet.",
			hostSet: (host: string) => `Galerie gesetzt auf ${host}.`,
			browse: "Galerie durchstöbern",
			browseDesc: "Dashboards, die andere veröffentlicht haben, und die, die du selbst veröffentlicht hast.",
			browseButton: "Galerie öffnen",
		},
		errors: {
			noHost:
				"Keine Galerie eingerichtet. Trage eine Galerieadresse in Hearths Einstellungen ein, unter Dashboard-Galerie.",
			externalCallsOff:
				"Die Galerie ist ein Server im Internet, und dieser Vault hat \u201eExterne Aufrufe deaktivieren\u201c eingeschaltet. Schalte das aus, um zu stöbern oder zu veröffentlichen.",
			offline: "Die Galerie war nicht erreichbar. Sie ist vielleicht ausgefallen, oder dieses Gerät ist offline.",
			badResponse: "Diese Adresse hat geantwortet, aber nicht wie eine Hearth-Galerie.",
			unauthorized: "Die Galerie hat die Identität dieses Vaults nicht akzeptiert.",
			forbidden: "Die Galerie hat dieser Vault-Identität das nicht erlaubt.",
			rateLimited: "Die Galerie bittet dich, es langsamer anzugehen. Versuche es in ein paar Minuten erneut.",
			tooLarge: "Dieses Dashboard ist zu groß für diese Galerie. Schalte den Hintergrund aus oder verkleinere ihn.",
			rejected: (why: string) => `Die Galerie hat es abgelehnt: ${why}`,
			notFound: "Die Galerie hat das nicht.",
			server: "Die Galerie hatte ein Problem mit dieser Anfrage.",
			unsigned:
				"Hearth konnte die Datei nicht signieren, also wurde sie nicht veröffentlicht - ein unsigniertes Board hat keinen nachweisbaren Autor.",
		},
	},

	// ---- Layout-Importfehler ------------------------------------------
	layout: {
		invalidJson: "Das ist kein gültiges JSON.",
		notAnObject: "Das Layout muss ein JSON-Objekt sein.",
		noValidDashboards: "Das Layout enthielt keine gültigen Dashboards.",
		noValidCards: "Das Layout enthielt keine gültigen Karten.",
		notAHearthLayout:
			'Kein Hearth-Layout - kein „dashboards“- oder „cards“-Array gefunden.',
		notHearthSettings:
			'Keine Hearth-Einstellungs-Sicherung - kein „hearthSettings“-Marker oder Layout gefunden.',
	},

	// ---- Karten mit Ansichten (#385, src/cardviews.ts) ---------------------
	views: {
		switcherAria: "Ansichten",
		switchTo: (label: string) => `Wechseln zu ${label}`,
		chooseView: "Ansicht wählen",
		nextViewAria: (label: string) => `Nächste Ansicht zeigen (${label})`,
		merged: "Zusammengeführt. In den Einstellungen der Karte unter Ansichten lässt sie sich wieder herauslösen.",
		tuiHelp: "Nächste oder vorige Ansicht einer Karte mit Ansichten",
		editor: {
			tab: "Ansichten",
			heading: "Ansichten",
			headingDesc:
				"Eine Karte kann mehrere Ansichten enthalten – jede eine Karte beliebigen Typs – und zwischen ihnen wechseln. Jede Ansicht behält ihren eigenen Inhalt; Größe, Farben und Fläche gehören der Karte.",
			kindShown: (kind: string) => `${kind} · wird angezeigt`,
			edit: "Inhalt dieser Ansicht bearbeiten",
			show: "Diese Ansicht auf der Karte zeigen",
			moveUp: "Nach oben",
			moveDown: "Nach unten",
			detach: "Als eigene Karte herauslösen",
			detached: "Als eigene Karte auf das Board gelegt.",
			remove: "Diese Ansicht löschen",
			removeTitle: "Diese Ansicht löschen?",
			removeMessage: (label: string) => `„${label}“ und ihr Inhalt werden aus dieser Karte gelöscht.`,
			removeConfirm: "Löschen",
			add: "Ansicht hinzufügen",
			addDesc: "Eine neue Karte beliebigen Typs als nächste Ansicht dieser Karte.",
			addNew: "Neue Ansicht…",
			merge: "Eine Karte hier einfügen",
			mergeDesc:
				"Eine Karte, die schon auf diesem Board liegt, wird zur nächsten Ansicht dieser Karte und behält ihren Inhalt. Beim Anordnen eine Karte über einer anderen halten und loslassen bewirkt dasselbe.",
			mergeButton: "Einfügen",
			withViews: (name: string, count: number) => `${name}, ${count} Ansichten`,
			split: "In einzelne Karten aufteilen",
			splitDesc: "Jede Ansicht kommt als eigene Karte zurück auf das Board.",
			splitButton: "Aufteilen",
			splitTitle: "Diese Karte aufteilen?",
			splitMessage: (count: number) => `Ihre ${count} Ansichten werden zu ${count} einzelnen Karten auf dem Board.`,
			splitConfirm: "Aufteilen",
			editing: "Bearbeitete Ansicht",
			editingDesc: "Welche Ansicht die Einstellungen darunter ändern.",
			label: "Beschriftung im Umschalter",
			labelDesc: "Leer benennt der Umschalter die Ansicht nach ihrem Inhalt oder Typ.",
			icon: "Symbol im Umschalter",
			iconDesc: "Ein Lucide-Symbolname. Leer entscheidet der Typ der Ansicht.",
			switcher: "Umschalter",
			placement: "Position",
			placementDesc:
				"Wo der Umschalter sitzt. Automatisch setzt ihn bei einer Karte mit Titel in die Kopfzeile und bei einer ohne Titel in die obere rechte Ecke.",
			placements: {
				auto: "Automatisch",
				header: "In der Kopfzeile",
				"header-tabs": "In der Kopfzeile neben dem Titel",
				"header-replace": "Statt der Kopfzeile",
				"top-left": "Ecke oben links",
				"top-center": "Oben mittig",
				"top-right": "Ecke oben rechts",
				"bottom-left": "Ecke unten links",
				"bottom-right": "Ecke unten rechts",
				hidden: "Ausgeblendet",
			},
			hiddenNote: "Es wird kein Umschalter gezeichnet. Ansichten wechseln per Wischen, per Rotation oder in den Einstellungen der Karte.",
			style: "Stil",
			styleDesc: "Wie die Auswahl gezeichnet wird. Ein Ausklappmenü passt zu vielen Ansichten auf einer schmalen Karte.",
			styles: {
				tabs: "Reiter",
				dropdown: "Ausklappmenü",
				dots: "Punkte",
				icons: "Symbole",
			},
			labelStyle: "Reiter zeigen",
			labelStyleDesc: "Was jeder Reiter trägt.",
			labels: {
				label: "Beschriftung",
				icon: "Symbol",
				both: "Symbol und Beschriftung",
			},
			reveal: "Umschalter zeigen",
			revealDesc: "Ein Umschalter in einer Ecke kann unsichtbar bleiben, bis der Zeiger über der Karte ist.",
			reveals: {
				always: "Immer",
				hover: "Beim Überfahren",
			},
			rotate: "Rotieren alle (Sekunden)",
			rotateDesc:
				"Nach einem Zeitplan zur nächsten Ansicht wechseln, pausiert, solange der Zeiger auf der Karte ist oder darin getippt wird. Leer ist aus; mindestens 3 Sekunden.",
			rotateOff: "Aus",
			swipe: "Wischen zum Wechseln",
			swipeDesc: "Auf einem Touchscreen wechselt ein seitliches Wischen über die Karte zur nächsten oder vorigen Ansicht.",
			remember: "Angezeigte Ansicht merken",
			rememberDesc:
				"Mit der zuletzt gezeigten Ansicht beginnen, auch nach einem Neustart. Jeder Wechsel wird dann gespeichert, was ein synchronisierter Vault als Änderung erhält.",
			narrow: "Auf einem schmalen Board",
			narrowDesc: "Den Umschalter behalten oder jede Ansicht als eigene Karte untereinander zeigen.",
			narrows: {
				switcher: "Umschalter behalten",
				split: "Eine Karte pro Ansicht",
			},
		},
	},

	fileMenu: {
		newNote: "Neue Notiz",
		newFolder: "Neuer Ordner",
		rename: "Umbenennen …",
		makeCopy: "Kopie erstellen",
		delete: "Löschen",
		untitled: "Unbenannt",
		folderName: "Ordnername",
		newName: "Neuer Name",
		exists: (name: string) => `„${name}“ existiert bereits.`,
		invalidName: "Ein Name darf weder / noch \\ oder : enthalten.",
	},

	// ---- Terminalmodus (src/tui/) -----------------------------------------
	tui: {
		boardLabel: "Dashboard, Terminalmodus",
		cardMenu: "Kartenmenü",
		removeCard: "Karte entfernen",
		resize: "Zum Ändern der Größe ziehen",
		moveUp: "Nach oben",
		moveDown: "Nach unten",
		moveBoardLeft: "Board nach links",
		moveBoardRight: "Board nach rechts",
		moreBoards: (n: number) => (n === 1 ? "1 weiteres Board — alle Boards auflisten" : `${n} weitere Boards — alle Boards auflisten`),
		emptyBoard: "Dieses Board ist leer.",
		emptyBoardHint: "F7 oder n fügt eine Karte hinzu.",
		moved: (title: string) => `${title} verschoben`,
		scroll: (first: number, total: number) => `${first}/${total}`,
		arrangeFoot: "Pfeile verschieben · Umschalt+Pfeile ändern die Größe · x entfernt",
		arrangeHint: "Einen Rahmen ziehen verschiebt ihn, seine Ecke ändert die Größe.",
		arranging: "Anordnen",
		arrange: "Anordnen",
		doneArranging: "Fertig",
		arrangeOn: "Anordnen. Pfeile verschieben die fokussierte Karte; F2 beendet.",
		arrangeOff: "Layout gespeichert.",
		menuDetail: "Größere Ansicht öffnen",
		menuZoom: "Zoomen",
		menuRefresh: "Aktualisieren",
		menuSettings: "Karteneinstellungen",
		menuPin: "An jedes Board anheften",
		menuUnpin: "Von jedem Board lösen",
		menuDuplicate: "Duplizieren",
		menuRemove: "Karte entfernen",
		searchLabel: "Suche:",
		restingHint: "Tab wechselt die Karte · ↑↓ darin · Enter öffnet · m Menü · F1 Hilfe",
		cardCount: (n: number) => (n === 1 ? "1 Karte" : `${n} Karten`),
		refreshed: (n: number) => (n === 1 ? "1 Karte aktualisiert." : `${n} Karten aktualisiert.`),
		noSearch: "Der Suchbereich ist auf diesem Board ausgeblendet.",
		noFilter: "Die fokussierte Karte hat keinen Filter.",
		noSort: "Die fokussierte Karte hat nichts zu sortieren.",
		schemeSet: (name: string) => `Farbschema: ${name}`,
		schemes: {
			theme: "Obsidian-Theme",
			htop: "Htop",
			hearth: "Hearth",
			amber: "Bernstein",
			paper: "Papier",
		},
		quitTitle: "Terminalmodus verlassen?",
		quitMessage:
			"Hearth kehrt zu seinem grafischen Design zurück. Der Terminalmodus lässt sich unter Einstellungen → Hearth → Darstellung wieder einschalten.",
		quitConfirm: "Terminalmodus verlassen",
		fn: {
			help: "Hilfe",
			arrange: "Anordnen",
			search: "Suche",
			filter: "Filter",
			refresh: "Aktual.",
			sort: "Sortieren",
			add: "Karte",
			board: "Board",
			scheme: "Farben",
			quit: "Ende",
		},
		open: "Öffnen",
		openNewTab: "In neuem Tab öffnen",
		openSplit: "Rechts daneben öffnen",
		cards: {
			filesFoot: "Enter öffnet · Rechtsklick für das Dateimenü",
			launchFoot: "Pfeile wählen · Enter führt aus",
			statsEmpty: "Keine Statistiken ausgewählt. Wähle welche in den Karteneinstellungen.",
			heatTotal: (total: string, weeks: number) => `${total} in ${weeks} Wochen`,
			heatFoot: "Pfeile bewegen den Tag · Enter öffnet seine Tagesnotiz",
			heatFootNoDaily: "Pfeile bewegen den Tag",
			calcFoot: "Rechnung tippen · Enter markiert sie",
			loading: "Wird geladen…",
			tick: "Abhaken",
			untick: "Haken entfernen",
			noteFoot: "Leertaste hakt ab · Enter folgt einem Link · o öffnet die Notiz",
			noteFootEdit: "i bearbeitet · Leertaste hakt ab · Enter folgt einem Link · o öffnet die Notiz",
			sectionEmpty: "Unter dieser Überschrift steht noch nichts.",
			editing: "Bearbeiten",
			editingFoot: "Esc oder Strg+Enter beendet · wird beim Tippen gespeichert",
			edit: "Bearbeiten",
			notFound: (path: string) => `Nicht gefunden: ${path}`,
			due: "FÄLLIG",
			task: "AUFGABE",
			tasksFoot: "Leertaste hakt ab · Enter öffnet · f Filter · s Sortieren · b Board · m Matrix · + neu",
			tasksOpen: (n: number) => `${n} offen`,
			tasksNoAdd: "Die Quelle dieser Karte hat kein schnelles Hinzufügen. Füge stattdessen einer Notiz eine Checkbox hinzu.",
			tasksAddTo: (column: string) => `Neue Karte in ${column}`,
			columnLeft: "Spalte nach links",
			columnRight: "Spalte nach rechts",
			boardNoColumns: "Alle Spalten sind ausgeblendet. Blende sie in den Karteneinstellungen wieder ein.",
			boardFoot: "Pfeile bewegen · Umschalt+Pfeile verschieben die Karte · Leertaste hakt ab · f Filter · b Liste · m Matrix",
			boardHint: (cards: number, columns: number) => `${cards} in ${columns}`,
			showList: "Als Liste zeigen",
			showBoard: "Als Board zeigen",
			matrixFoot: "Pfeile bewegen · Umschalt+Pfeile verschieben die Aufgabe in einen Quadranten · Leertaste hakt ab · Enter öffnet · m Liste",
			matrixFootDeadline: "Pfeile bewegen · Leertaste hakt ab · Enter öffnet · m Liste",
			matrixMore: (n: number) => `+ ${n} weitere`,
			showMatrix: "Als Matrix zeigen",
			calNothing: "Nichts geplant. Enter öffnet die tägliche Notiz.",
			calNothingNoNotes: "Nichts geplant.",
			calEvents: (n: number) => (n === 1 ? "1 Termin" : `${n} Termine`),
			calFoot: "Pfeile wechseln den Tag · Bild auf/ab Monat · Enter öffnet · Pos1 heute",
			agendaFoot: "Pfeile wählen · Enter öffnet",
			schedFoot: "[ ] oder Bild auf/ab blättern · v Ansicht · Pfeile wechseln den Tag · Enter öffnet · Pos1 heute",
			allDayShort: "ganz",
			weatherFoot: "Pfeile wählen einen Tag · Enter zeigt ihn Stunde für Stunde",
			weatherCardFoot: "Enter öffnet die ganze Vorhersage",
			tensionFoot: "Enter öffnet den Index bei Kagi News",
			mkName: "NAME",
			mkSymbol: "SYMBOL",
			mkPrice: "KURS",
			mkChange: "ÄNDERUNG",
			mkOpen: "Groß öffnen",
			mkListFoot: "Enter öffnet · [ ] Zeitraum · r aktualisiert",
			mkSingleFoot: "Enter öffnet · ←/→ Wert · [ ] Zeitraum · r aktualisiert",
			mkDetailFoot: "[ ] Zeitraum · r aktualisiert · Rücktaste zurück",
			mkLookupFoot: "[ ] Zeitraum · Enter wählt",
			mkResultsFoot: "Enter zeigt ihn · Leertaste fügt ihn der Karte hinzu",
			gitFoot: "Enter öffnet · Leertaste stagt · Entf verwirft · r liest neu",
			rssOpen: "Im Browser öffnen",
			copyLink: "Link kopieren",
			rssFoot: "Enter öffnet · u gelesen/ungelesen · A alle gelesen · f nur ungelesene · r aktualisieren",
			rssFootTabs: "Enter öffnet · ←/→ Quelle · u gelesen/ungelesen · A alle gelesen · f nur ungelesene · r aktualisieren",
			jiraKey: "SCHLÜSSEL",
			jiraType: "TYP",
			jiraPriority: "PRIORITÄT",
			jiraSummary: "ZUSAMMENFASSUNG",
			jiraStatus: "STATUS",
			jiraClear: "Zurücksetzen",
			jiraFoot: "Enter öffnet den Vorgang · Pfeile erreichen die Filter · r aktualisiert",
			opFlags: "^ angeheftet · ~ wiederholt · * Timer läuft · # blockiert",
			opReload: "Neu lesen",
			opListFoot: "Enter öffnet · + fügt hinzu · r liest neu",
			opReadFoot: "Enter öffnet · r liest neu",
			opAgendaFoot: "Enter öffnet · r liest neu",
			opBoardFoot: "Pfeile bewegen · Umschalt+←/→ verschiebt die Aufgabe · + fügt hinzu · r liest neu",
			folderFoot: "Enter öffnet · Leertaste klappt einen Ordner · o durchsucht",
			bookmarksFoot: "Enter öffnet · Leertaste klappt eine Gruppe",
			dvNoResults: "Keine Ergebnisse",
			dvError: "Dataview konnte diese Abfrage nicht ausführen",
			petFoot: "Enter oder Leertaste streichelt es",
		},
		settings: {
			name: "Terminal",
			experimental: "Experimentell",
			desc: "Ganz Hearth als Text: ein Zeichenraster, mit Linien gezeichnete Karten und Tasten für alles, wie ein Terminalprogramm. Leicht genug für jeden Rechner.",
			heading: "Terminalmodus",
			headingDesc: "Wie die Textoberfläche aussieht. Solange er an ist, wird jedes Board darin gezeichnet.",
			scheme: "Farbschema",
			schemeDesc: "Obsidian-Theme übernimmt jede Farbe aus deinem Theme; die anderen sind feste Paletten.",
			fontSize: "Schriftgröße",
			fontSizeDesc: "Die Größe der Terminalschrift in Pixeln. Jede Karte behält ihren Platz im Raster.",
			overrides: "Was der Terminalmodus übergeht",
			overridesDesc:
				"Hintergrundbild, Milchglas, Kartenflächen und Animationen werden nicht gezeichnet, und die Wahl zwischen Klassisch und Expressiv jedes Boards und jeder Karte ruht, bis der Terminalmodus ausgeschaltet wird. Karten, die Bilder oder die Ansicht eines anderen Plugins sind, erscheinen wie sie sind, in einem Terminalrahmen. Einstellungen, die solange nichts ändern würden — der Tab „Stil“ einer Karte, Hintergrundbild, Kartenflächen, Symbol und Größen der Kopfzeile —, sind ausgeblendet, außer ein Plugin-Board, das der Terminalmodus unverändert lässt, nutzt sie noch.",
		},
		helpTitle: "Tasten",
		help: {
			nextCard: "Nächste oder vorige Karte",
			moveSelection: "Durch die fokussierte Karte bewegen",
			moveSideways: "In der Karte bewegen, oder zur Karte daneben",
			open: "Das Ausgewählte öffnen",
			toggle: "Aufgabe abhaken, Ordner auf- und zuklappen, Karte auf dem Board verschieben",
			menu: "Kartenmenü (auch Rechtsklick oder das ≡ am Rahmen)",
			zoom: "Karte in voller Größe",
			detail: "Größere Ansicht der Karte",
			settings: "Karteneinstellungen",
			escape: "Ein Feld verlassen oder den Fokus abgeben",
			search: "Den Vault durchsuchen",
			boards: "Board wechseln",
			stepBoards: "Vorheriges oder nächstes Board",
			arrange: "Board anordnen",
			add: "Karte hinzufügen",
			filter: "Die fokussierte Karte filtern",
			sort: "Die fokussierte Karte sortieren",
			refresh: "Jede Karte aktualisieren",
			board: "Board-Einstellungen",
			scheme: "Nächstes Farbschema",
			help: "Diese Liste",
			quit: "Terminalmodus verlassen",
			arrangeNote:
				"Beim Anordnen verschieben die Pfeile die fokussierte Karte und Umschalt+Pfeile ändern ihre Größe; ein Rahmen lässt sich auch ziehen und an seiner Ecke vergrößern.",
		},
	},
};
