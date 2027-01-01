/**
 * Hungarian (Magyar) locale.
 *
 * Typed against {@link Translations} (`typeof en`), so TypeScript flags any
 * missing or misspelled key at build time. Keys and function signatures match
 * `en.ts` exactly - only the values are translated. Hungarian puts a noun in
 * the singular after a number ("3 kártya"), so most count functions need no
 * plural branch. The search-bar instant-answer examples stay in English, since
 * the phrase rules do not read Hungarian yet. See `README.md` in this folder.
 */
import type { Translations } from "./index";

/**
 * The Hungarian definite article for an interpolated word: "az" before a vowel
 * sound, "a" otherwise. Numbers are read aloud first, so 1 (egy), 5 (öt), 50,
 * 500 and 1000–1999 (ezer…) take "az": `az 1. tábla`, `a 3. tábla`.
 */
const az = (word: string | number): string => {
	const w = String(word).trim().replace(/^[„"'(]+/, "").toLowerCase();
	const digits = /^\d+/.exec(w);
	if (digits) {
		const n = Number(digits[0]);
		return n === 1 || digits[0].startsWith("5") || (n >= 1000 && n < 2000) ? "az" : "a";
	}
	return /^[aáeéiíoóöőuúüű]/.test(w) ? "az" : "a";
};
/** {@link az}, capitalised for the start of a sentence. */
const Az = (word: string | number): string => (az(word) === "az" ? "Az" : "A");

export const hu: Translations = {
	// ---- Commands (command palette) & ribbon ---------------------------
	commands: {
		openHome: "Kezdőtábla megnyitása",
		focusSearch: "Ugrás a tábla keresőjébe",
		newNote: "Új jegyzet létrehozása (alapértelmezett helyen)",
		newDrawing: "Új Excalidraw-rajz létrehozása",
		recordVoice: "Hangfelvétel indítása/leállítása",
		openDailyNote: "A mai napi jegyzet megnyitása",
		runSetup: "Hearth beállítása (első indítási varázsló)",
		searchTips: "Keresési tippek megjelenítése",
		switchDashboard: (n: number) => `Váltás ${az(n)} ${n}. táblára`,
		openDashboard: (n: number) => `${Az(n)} ${n}. tábla megnyitása`,
		nextDashboard: "Következő tábla",
		previousDashboard: "Előző tábla",
	},
	ribbon: {
		openHome: "Hearth kezdőtábla megnyitása",
	},

	// ---- Notices (transient toasts) ------------------------------------
	notices: {
		couldNotCreateNote: "Hearth: nem sikerült új jegyzetet létrehozni.",
		operonTaskMissing:
			"Hearth: az Operon-feladat jegyzete már nincs a széfben.",
		operonRechecked: "Hearth: az Operon-kapcsolat újraellenőrizve.",
		operonWriteFailed: (reason: string) => `Hearth: az Operon elutasította a módosítást — ${reason}`,
		/** A refused create, with the Operon setting that decided the target —
		 * the error alone names a configured target without saying which one. */
		operonCreateFailed: (reason: string, where: string) =>
			`Hearth: az Operon elutasította a feladat létrehozását — ${reason} ${where} ` +
			"Módosítsd az Operon beállításaiban, vagy válassz másik célt az „Új feladatok” részben " +
			"a kártya beállításaiban.",
		/** The mutation may have landed. Hearth has already spent its one legal
		 * recovery attempt, so the honest report is "unknown", not "failed" —
		 * and never an offer to retry, which could apply the change twice. */
		operonWriteUnknown: (reason: string) =>
			`Hearth: az Operon nem tudta megerősíteni, hogy a módosítás érvényesült-e (${reason}). ` +
			"A kártya újra be lett olvasva — nézd meg a feladatot, mielőtt újrapróbálod.",
		enableExcalidraw:
			"Hearth: rajzok készítéséhez kapcsold be az Excalidraw bővítményt.",
		excalidrawCommandMissing:
			"Hearth: nem található az Excalidraw „new drawing” parancsa.",
		enableAudioRecorder: "Hearth: kapcsold be a Hangrögzítő alapbővítményt.",
		couldNotRecordVoice: "Hearth: nem sikerült elindítani a hangfelvételt.",
		enableDailyNotes: "Hearth: kapcsold be a Napi jegyzetek alapbővítményt.",
		couldNotOpenDaily: "Hearth: nem sikerült megnyitni a mai napi jegyzetet.",
		couldNotOpenPeriodic: "Hearth: a Periodic Notes nem tudta létrehozni ezt a jegyzetet.",
		couldNotCreateJournalNote: "Hearth: a Journals nem tudta létrehozni ezt a jegyzetet.",
		commandNotFound: (id: string) => `Hearth: a parancs nem található: ${id}`,
		couldNotCreateNoteForDay: (day: string) =>
			`Hearth: nem sikerült jegyzetet létrehozni ehhez a naphoz: ${day}.`,
		couldNotCreateEventNote: "Hearth: nem sikerült jegyzetet létrehozni ehhez az eseményhez.",
		taskNotesCreateFailed: "Hearth: nem sikerült futtatni ezt: TaskNotes: Create new task.",
		tasksPluginCreateFailed: "Hearth: nem sikerült megnyitni a Tasks bővítmény feladatlétrehozó ablakát.",
		tasksPluginNoTarget: "Hearth: a kártya beállításaiban add meg, hová kerüljenek az új feladatok.",
		tasksPluginNoDailyNotes:
			"Hearth: kapcsold be a Napi jegyzetek alapbővítményt, vagy válassz jegyzetet az új feladatoknak a kártya beállításaiban.",
		tasksPluginNoteMissing: (path: string) =>
			`Hearth: nincs jegyzet itt: „${path}” az új feladatokhoz — válassz másikat a kártya beállításaiban.`,
		taskChangedOnDisk: "Hearth: a feladat megváltozott a lemezen — frissítve.",
		couldNotOpenTaskNote: "Hearth: nem sikerült megnyitni a feladat jegyzetét.",
		couldNotUpdateTaskStatus: "Hearth: nem sikerült frissíteni a feladat állapotát.",
		couldNotCompleteRecurring:
			"Hearth: nem sikerült késznek jelölni az ismétlődő feladat példányát.",
		couldNotUndoRecurring:
			"Hearth: nem sikerült visszavonni az ismétlődő feladat teljesítését.",
		couldNotAddKanbanCard: "Hearth: nem sikerült hozzáadni a kártyát a Kanban-táblához.",
		couldNotConvertCard: "Hearth: nem sikerült jegyzetté alakítani a kártyát.",
		templaterNoTemplate: (path: string) =>
			`Hearth: a sablon nem található: ${path}`,
		templaterFailed: (name: string) =>
			`Hearth: a Templater nem hozott létre jegyzetet ebből: ${name}.`,
		templaterCreated: (path: string) => `Hearth: létrehozva: ${path}`,
		newNoteTemplaterMissing:
			"Hearth: az „Új jegyzet” gomb Templater-sablonra van állítva, de " +
			"a Templater nincs bekapcsolva — helyette üres jegyzet készül.",
		exported: "Hearth: exportálva.",
		layoutExported: "Hearth: elrendezés exportálva.",
		layoutImported: "Hearth: elrendezés importálva.",
		layoutImportError: (error: string) => `Hearth: ${error}`,
		exportedToVault: (file: string) =>
			`Hearth: ${file} elmentve a széf gyökérmappájába.`,
		exportFailed: "Hearth: nem sikerült menteni az exportfájlt.",
		cardCopied: "Kártya a táblára másolva.",
	},

	// ---- The home view -------------------------------------------------
	view: {
		displayName: "Kezdőtábla",
	},

	// ---- Header / search bar -------------------------------------------
	header: {
		newNote: "Új jegyzet",
		newNoteAria: "Új jegyzet létrehozása",
		searchOnline: "Keresés a weben",
		searchOnlineAria: "Az aktuális keresés a weben",
		searchOnlinePickAria: "Keresőmotor választása",
		searchEngineDefault: (name: string) => `${name} (alapértelmezett)`,
	},
	search: {
		placeholder: "Keresés a széfben",
		noMatches: "Nincs találat",
		noMatchingCommands: "Nincs ilyen parancs",
		tips: {
			title: "Mire képes a keresősáv",
			intro: "Írd be ezek bármelyikét egy Hearth-keresősávba.",
			introTry: "Kattints egy példára a kipróbáláshoz.",
			findHeading: "Jegyzetek keresése",
			answersHeading: "Azonnali válaszok",
			off: "Ki",
			settingsHint:
				"A válaszokat a Beállítások → Keresés alatt, táblánként a tábla beállításaiban, vagy keresősáv-kártyánként kapcsolhatod be vagy ki.",
			tryAria: (example: string) => `„${example}” kipróbálása`,
			openRow: "Keresési tippek",
			openRowDesc: "Minden, amire a keresősáv képes",
			newHint: "Új: a keresősáv kérdésekre is válaszol",
			newHintDesc: "Számolás, pénznemek, részvények, időjárás, Wikipedia és még sok más — nézd meg, mire képes",
			dismiss: "Elrejtés",
			find: {
				name: {
					title: "Nevek és útvonalak",
					desc: "Bármilyen szöveg név alapján megtalálja a jegyzeteket, fájlokat és mappákat, kihagyott betűkkel is.",
					examples: ["meeting", "proj/notes"],
				},
				tag: { title: "Címkék", desc: "Kezdd #-tel, ha címke alapján keresel jegyzetet.", examples: ["#project"] },
				property: {
					title: "Tulajdonságok",
					desc: "A kulcs:érték alak tulajdonság alapján keres jegyzeteket.",
					examples: ["status:done", "author:ada"],
				},
				command: {
					title: "Parancsok",
					desc: "Kezdd >-lel bármely parancs futtatásához.",
					examples: [">daily note", ">toggle"],
				},
			},
			features: {
				calc: {
					title: "Számológép",
					desc: "Műveletek, százalékok, mértékegységek és számrendszerek. Kezdd =-lel, ha mindenképp számolni akarsz.",
					examples: ["1+1", "20% of 150", "10 km to mi", "FF hex to decimal"],
				},
				currency: {
					title: "Pénznemek",
					desc: "Átváltás a mai árfolyamon, a devizapár grafikonjával.",
					examples: ["20 CZK to EUR", "100 euros in dollars", "eur/usd"],
				},
				market: {
					title: "Részvények, alapok és kripto",
					desc: "Élő árfolyam és grafikon. Használj $ jelet, vagy egy olyan szót, mint a stock vagy a price.",
					examples: ["$AAPL", "apple stock", "bitcoin price"],
				},
				weather: {
					title: "Időjárás",
					desc: "Az időjárás most és a következő napokban, bárhol.",
					examples: ["weather Prague", "london forecast"],
				},
				wiki: {
					title: "Wikipedia",
					desc: "Egy szócikk összefoglalója. A :de, :cs… toldalékkal választhatod ki a wiki nyelvét.",
					examples: ["wiki Alan Turing", "wiki:de Prag"],
				},
				chance: {
					title: "Pénzfeldobás, kocka és véletlenszámok",
					desc: "Az Enter újra sorsol.",
					examples: ["coin flip", "roll 2d6", "random 1-10"],
				},
				date: {
					title: "Dátumok",
					desc: "Napok számolása és dátumműveletek.",
					examples: ["days until 2026-12-24", "today + 45 days", "next friday"],
				},
				time: {
					title: "Idő máshol",
					desc: "Egy város pontos ideje, és hogy mennyivel jár előrébb vagy hátrébb.",
					examples: ["time in Tokyo", "new york time"],
				},
			},
		},
		instant: {
			copyHint: "Enter: másolás",
			openHint: "Enter: részletek",
			copied: (value: string) => `Másolva: ${value}`,
			copyFailed: "Nem sikerült a vágólapra másolni",
			loading: "Betöltés…",
			invalid: "Érvénytelen kifejezés",
			noQuote: (query: string) => `Nincs piaci adat erre: „${query}”`,
			externalOff: "A külső hívások ki vannak kapcsolva a Hearth beállításaiban",
			rate: (from: string, rate: string, to: string) => `1 ${from} = ${rate} ${to}`,
			days: (n: number) => `${n} nap`,
			today: "Ma",
			inDays: (n: number) => (n === 1 ? "Holnap" : `${n} nap múlva`),
			daysAgo: (n: number) => (n === 1 ? "Tegnap" : `${n} napja`),
			week: (n: number) => `${n}. hét`,
			sameTime: "Ugyanannyi, mint itt",
			offset: (hours: string) => `${hours} ó az itteni időhöz képest`,
			noPlace: (place: string) => `Nincs „${place}” nevű hely`,
			noArticle: (query: string) => `Nincs Wikipedia-szócikk erre: „${query}”`,
			heads: "Fej",
			tails: "Írás",
			coin: "Pénzfeldobás",
			between: (min: string, max: string) => `Véletlenszám ${min} és ${max} között`,
			againHint: "Enter: újradobás",
		},
	},

	// ---- Shared confirm dialog -----------------------------------------
	confirm: {
		confirm: "Megerősítés",
		cancel: "Mégse",
		ok: "OK",
	},

	// ---- "What's new" release-notes dialog -----------------------------
	whatsNew: {
		title: "Újdonságok a Hearth-ben",
		intro: "Köszönjük, hogy frissítettél! Ez változott, mióta utoljára néztél.",
		/** Shown instead of {@link intro} when there are headlines to click. */
		introHint:
			"Köszönjük, hogy frissítettél! Ez változott, mióta utoljára néztél — " +
			"kattints bármelyik sorra a részletekért.",
		close: "Értem",
		footer: "A teljes részletek a bővítmény README-jében találhatók.",
		/** The Added / Changed / Fixed group labels. */
		kinds: {
			added: "Új",
			changed: "Módosult",
			fixed: "Javítva",
			removed: "Eltávolítva",
			deprecated: "Elavult",
			security: "Biztonság",
			other: "Egyéb",
		},
		filterPlaceholder: "Változások szűrése…",
		expandAll: "Összes kibontása",
		collapseAll: "Összes összecsukása",
		noMatches: (query: string) => `Itt semmi sem említi ezt: „${query}”.`,
		/** Tooltip on a version's compare/release link. */
		releaseNotes: (version: string) => `${Az(version)} ${version} kiadási jegyzetei a GitHubon`,
		/** Label for the header row that folds a release away. */
		releaseToggle: (version: string) => `${Az(version)} ${version} változásainak megjelenítése vagy elrejtése`,
		/** Tooltip on the `#123` link beside a change. */
		issue: (n: string) => `#${n} issue a GitHubon`,
	},

	// ---- First-run setup wizard ----------------------------------------
	setup: {
		/** Short labels on the progress rail. */
		stepNames: {
			purpose: "Mire",
			look: "Megjelenés",
			finish: "A táblád",
		},
		/** The heading at the top of each step. */
		stepTitles: {
			purpose: "Mire használod a széfed?",
			look: "Válassz megjelenést",
			finish: "Íme a kezdőképernyőd",
		},
		/** The line under each heading. */
		stepDescs: {
			purpose:
				"Válassz ki annyit, amennyit szeretnél, a kártyákat a Hearth választja hozzá. Három gyors lépés, " +
				"és később mindent módosíthatsz.",
			look: "Az épülő táblára vonatkozik. A többi tábla megtartja a saját megjelenését.",
			finish: "Még semmi sem változott. Ez fog elkészülni.",
		},
		nav: {
			back: "Vissza",
			next: "Tovább",
			finish: "Tábla elkészítése",
			skip: "Beállítás kihagyása",
		},
		vault: {
			title: "Cím",
			titleDesc: "Nagy betűkkel jelenik meg a tábla tetején.",
			showTitle: "Cím megjelenítése",
			showTitleDesc: "Kapcsold ki, ha egyáltalán nem kell fejléc a táblára.",
			titleIcon: "Címikon",
			titleIconDesc:
				"Egy emoji, néhány karakter, egy Lucide-ikonazonosító, egy képútvonal a széfben vagy " +
				"egy kép URL-je, a cím mellett. Hagyd üresen a Hearth-kristályhoz.",
			themeColor: "A téma kiemelőszínének követése",
			themeColorDesc: "A márkajel mely részei kapják meg a téma színét.",
			themeColorOptions: {
				none: "Egyik sem",
				icon: "Az ikon",
				title: "A cím",
				both: "Mindkettő",
			},
			showSearch: "Keresősáv megjelenítése",
			showSearchDesc: "A cím alatti kereső- és parancsmező.",
		},
		look: {
			designHeading: "Dizájn",
			designNote: "Ez az egész Hearth-re vonatkozik, nem csak erre a táblára. Bármikor módosíthatod: Beállítások → Hearth → Megjelenés.",
			terminalNote: "A terminál mód az egész Hearth-re és minden táblára vonatkozik. Nem rajzol háttérképet és kártyafelületet, így itt nincs több választanivaló. Kísérleti funkció: bármikor kikapcsolhatod a Beállítások → Hearth → Megjelenés alatt, és a táblák visszatérnek az alatta lévő dizájnnal.",
			surfaceHeading: "Kártyák",
			backgroundHeading: "Háttér",
			color: "Szín",
			colorDesc: "A tábla mögé festett egyszínű háttér.",
			weatherDesc:
				"Élő égbolt egy adott helyről, vagy egy kitűzött, rögzített időjárás. Lent választhatod ki, " +
				"honnan származzon.",
			layout: "Hová kerüljön a háttér",
			layoutDesc:
				"Az egész tábla mögé, vagy szalagképként a tetejére, alatta pedig a " +
				"kártyák a téma saját felületén.",
			layoutFull: "Minden mögé",
			layoutBanner: "Szalagkép felül",
			spacing: "Térköz",
			spacingDesc:
				"Mekkora térközt hagyjon a tábla a kártyák körül és az " +
				"oldal szélein.",
		},
		surfaces: {
			glass: {
				icon: "layers",
				name: "Matt üveg",
				desc: "Áttetsző kártyák, mögöttük lágyan elmosott háttérrel.",
			},
			solid: {
				icon: "square",
				name: "Tömör",
				desc: "Átlátszatlan panelek. Zsúfolt fotó fölött ez a legolvashatóbb.",
			},
			minimal: {
				icon: "minus",
				name: "Minimális",
				desc: "Semmilyen kártyafelület — a tartalom a háttér fölött lebeg.",
			},
		},
		designs: {
			classic: {
				icon: "square",
				name: "Klasszikus",
				desc: "A Hearth, ahogy mindig is kinézett: visszafogott felületek, finom keretek.",
			},
			expressive: {
				icon: "shapes",
				name: "Expressive",
				desc: "Material 3 Expressive az egész Hearth-ben — kártyák, gombok, menük, párbeszédablakok és beállítások — a kiemelőszíned árnyalataiban.",
			},
			terminal: {
				icon: "terminal",
				name: "Terminál",
				desc: "Minden tábla szövegként, karakterrácsban, vonalrajzos kártyákkal és mindenhez billentyűkkel. Kísérleti: néhány kártya még képként jelenik meg.",
			},
		},
		backgrounds: {
			default: {
				icon: "image",
				name: "A Hearth háttérképe",
				desc: "A Hearth által rajzolt dombok, nappal vagy éjjel, a témádhoz igazodva.",
			},
			harbour: {
				icon: "anchor",
				name: "Kikötőváros",
				desc: "Világítótorony, hajók és házak a dombon, lapos Expressive formákkal, a kiemelőszínedben.",
			},
			weather: {
				icon: "cloud-sun",
				name: "Élő égbolt",
				desc: "Az ott lévő időjárásból rajzolt égbolt, ahol vagy — vagy egy általad kitűzött.",
			},
			color: {
				icon: "paintbrush",
				name: "Egyszínű háttér",
				desc: "Egy szín, kép nélkül. A legkönnyebb lehetőség.",
			},
			none: {
				icon: "ban",
				name: "Nincs",
				desc: "A téma saját háttere, érintetlenül.",
			},
		},
		purposes: {
			daily: {
				name: "Napi jegyzetek és naplózás",
				desc: "A mai jegyzet a középpontban, naptárral a napok közötti váltáshoz.",
			},
			tasks: {
				name: "Feladatok és teendők",
				desc: "Feladatlista a jelölőnégyzeteidből vagy egy feladatkezelő bővítményből.",
			},
			planning: {
				name: "Tervezés és naptár",
				desc: "Teljes havi/heti/napi naptár, a feliratkozott naptárakkal együtt.",
			},
			browsing: {
				name: "Jegyzeteim megtalálása",
				desc: "Amihez nemrég hozzányúltál, plusz egy polc a kedvencekkel.",
			},
			capture: {
				name: "Gyors rögzítés és indítás",
				desc: "Gyorsműveletek sora: új jegyzet, keresés, parancspaletta.",
			},
			insights: {
				name: "Széfstatisztika",
				desc: "Mekkora a széf, és mennyire voltál aktív.",
			},
			reading: {
				name: "Olvasás és hírcsatornák",
				desc: "RSS-kártya egy általad követett oldalhoz.",
			},
			ambience: {
				name: "Egy kis élet",
				desc: "Az időjárás ott, ahol vagy, és egy kis kisállat, aki a tábládon lakik.",
			},
		},
		purpose: {
			count: (n: number) =>
				n === 1 ? "Eddig 1 kártya." : `Eddig ${n} kártya.`,
			integrationsHeading: "A széfedben találtuk",
			feed: "Követendő hírcsatorna",
			feedDesc: "Egy olvasott oldal RSS- vagy Atom-címe. Továbbiakat a kártyán adhatsz hozzá.",
			feedMissing: "Adj meg egy hírcsatornacímet, és az Olvasás kártya felkerül a táblára.",
			weatherPlace: "Időjárás helye",
			weatherMissing: "Válassz egy helyet, és az Időjárás kártya felkerül a táblára.",
		},
		integrations: {
			lead:
				"Minden itt bekapcsolt elem egy kártyát ad ehhez a táblához, a Hearth beállítja neked — " +
				"a másik bővítményben semmit nem telepít és nem módosít, és " +
				"ezen a táblán kívül semmihez nem nyúl.",
			recommended: "Ajánlott",
			effects: {
				tasknotes:
					"Feladatok kártya a TaskNotes-feladataidból, a TaskNotesban beállított mezőnevekkel és " +
					"kész állapotokkal, magán a kártyán tárolva.",
				kanban: "Feladatok kártya, amely oszlopokként mutatja a Kanban-tábládat, és az oszlopok között húzhatod a kártyákat.",
				dataview: "Dataview-kártya egy szerkeszthető kezdő lekérdezéssel.",
				datacore: "Datacore-kártya, lekérdezésre készen.",
				templater:
					"Gombokból álló kártya — minden meglévő sablonodhoz egy —, amelyek egy kattintással " +
					"jegyzetet készítenek belőle.",
				git: "Git-kártya a tároló állapotával, commit és szinkronizálás gombokkal.",
				operon:
					"Operon-feladatkártya, amely az Operon Developer API-ján keresztül olvas. " +
					"Amikor a kártya először betöltődik, jóvá kell hagynod a Hearth-öt az Operon saját beállításaiban; " +
					"addig a kártya kiírja, mire vár.",
				bases: "Kártya, amely egy Bases-adatbázist ágyaz be a széfedből.",
				dailyNotes: "Kártya a mai napi jegyzettel, helyben szerkeszthetően.",
				bookmarks: "Kártya a könyvjelzőid listájával.",
			},
			taskNotesTitle: "A TaskNotes beállításaidból átvéve, erre a kártyára",
			taskNotesStatus: "Állapotmező",
			taskNotesDue: "Esedékességi mező",
			taskNotesPriority: "Prioritásmező",
			taskNotesDone: "Késznek számít",
			taskNotesDoneNone: "nincs megadva — a Hearth a „done” értéket használja",
		},
		finish: {
			empty:
				"Nincs kiválasztott kártya. Így is befejezheted — a tábla üres lesz, és " +
				"a tábla Elrendezés gombjával adhatsz hozzá kártyákat.",
			target: "Hová kerüljön ez a tábla",
			targetDesc:
				"Lecseréli a jelenlegi táblát, vagy újként hozzáadja, amelyre átválthatsz.",
			targetReplace: "A jelenlegi tábla lecserélése",
			targetNew: "Hozzáadás új táblaként",
			targetForcedNew:
				"Ez új táblaként kerül hozzáadásra. Minden meglévő táblád " +
				"pontosan úgy marad, ahogy van — semmi sem cserélődik le és semmi sem törlődik.",
			name: "Tábla neve",
			nameDesc: "A táblaváltóban jelenik meg.",
			/** Seed for the new dashboard's name; numbered if already taken. */
			defaultName: "Kezdőtábla",
			calloutTitle: "Kiindulópont, nem előbeállítás",
			calloutHint:
				"Minden kártya áthelyezhető, átméretezhető, átállítható vagy eltávolítható az Elrendezés gombbal " +
				"(a tábla jobb felső sarkában); a többi a Beállítások → Hearth alatt van. Ezt a varázslót " +
				"bármikor újra futtathatod a Beállítások → Névjegy alól.",
			clock: "Óra",
			clockDesc: "Kis óra és üdvözlés az oldalsó oszlop tetején.",
			more: "Cím és fejléc",
			why: "Miért ezek a kártyák",
		},
		plan: {
			/** Fallback names for planned cards that carry no title of their own. */
			names: {
				clock: "Óra és üdvözlés",
				daily: "Mai jegyzet",
				tasks: "Feladatok",
				schedule: "Naptár",
				calendar: "Mininaptár",
				recent: "Legutóbbi fájlok",
				favorites: "Kedvencek",
				bookmarks: "Könyvjelzők",
				links: "Linkek",
				stats: "Széfstatisztika",
				heatmap: "Aktivitás",
				rss: "Olvasás",
				weather: "Időjárás",
				pet: "Kisállat",
				dataview: "Dataview",
				datacore: "Datacore",
				git: "Git",
				base: "Base",
			},
			/** The Quick actions card's seeded buttons. */
			actions: {
				newNote: "Új jegyzet",
				today: "Mai jegyzet",
				switcher: "Gyorsváltó",
				search: "Keresés",
				palette: "Parancsok",
			},
			/** Why each card is on the board, shown beside it in the review list. */
			reasons: {
				clock: "Kértél egy órát",
				daily: "Napi jegyzetek és naplózás",
				dailyNotes: "A Napi jegyzetek be van kapcsolva",
				tasks: "Feladatok és teendők",
				tasknotes: "TaskNoteshoz beállítva",
				kanban: "A Kanban-tábládat olvassa",
				planning: "Tervezés és naptár",
				browsing: "Jegyzeteim megtalálása",
				bookmarks: "A Könyvjelzők be van kapcsolva",
				capture: "Gyors rögzítés és indítás",
				insights: "Széfstatisztika",
				reading: "Olvasás és hírcsatornák",
				ambience: "Egy kis élet",
				dataview: "A Dataview telepítve van",
				datacore: "A Datacore telepítve van",
				templater: "Templater-sablonokat találtunk",
				git: "A Git telepítve van",
				operon: "Az Operon fejlesztői API-ja elérhető",
				bases: "Bases-adatbázist találtunk a széfedben",
			},
		},
		notice: {
			done: (n: number) =>
				n === 1
					? "Hearth: a táblád elkészült — 1 kártya hozzáadva."
					: `Hearth: a táblád elkészült — ${n} kártya hozzáadva.`,
		},
	},

	// ---- File pickers --------------------------------------------------
	pickers: {
		fileToEmbed: "Válassz beágyazandó fájlt…",
		command: "Válassz parancsot…",
		noteToFavorite: "Válassz jegyzetet a kedvencekhez…",
		folder: "Válassz mappát…",
		image: "Válassz képet…",
		icon: "Lucide-ikonok keresése…",
		iconPlaceholder: "Lucide-ikonazonosító",
		iconBrowse: "Lucide-ikonok böngészése",
		iconClear: "Ikon törlése",
		titleIconPlaceholder: "Ikonazonosító, emoji, képútvonal vagy URL",
		titleIconBrowseImage: "Kép választása a széfből",
	},

	// ---- Dashboard toolbar & card controls -----------------------------
	cardPane: {
		missing: "Ez a kártya már nem létezik.",
		choose: "Másik kártya választása",
		choosePlaceholder: "Válassz kártyát…",
		settings: "Kártyabeállítások",
		close: "Panel bezárása",
	},
	dashboard: {
		addCard: "Kártya hozzáadása",
		addCardAria: "Kártya hozzáadása a táblához",
		dashboardSettings: "Táblabeállítások",
		dashboardSettingsAria: "A tábla beállításainak megnyitása",
		showTitles: "Címek megjelenítése",
		hideTitles: "Címek elrejtése",
		showCardHeaders: "Kártyafejlécek megjelenítése",
		hideCardHeaders: "Kártyafejlécek elrejtése",
		doneArranging: "Elrendezés kész",
		finishArranging: "Kártyák elrendezésének befejezése",
		moveResize: "Kártyák mozgatása és átméretezése",
		cardSettings: "Kártyabeállítások",
		removeCard: "Kártya eltávolítása",
		removeCardTitle: "Eltávolítod a kártyát?",
		removeCardMessage: (name: string) => `Eltávolítod ${az(name)} „${name}” kártyát a tábláról?`,
		removeCardConfirm: "Eltávolítás",
		thisCard: "ez a kártya",
		expandCard: "Kártya kibontása",
		collapseCard: "Kártya összecsukása",
		phonePreview: "Előnézet telefonszélességben",
		phonePreviewOff: "Kilépés a telefonos előnézetből",
		moveCardUp: "Kártya feljebb",
		moveCardDown: "Kártya lejjebb",
		hideOnNarrow: "Elrejtés keskeny táblán",
		showOnNarrow: "Megjelenítés keskeny táblán",
	},

	// ---- Dashboard switcher & per-dashboard settings -------------------
	dashboards: {
		newDashboard: "Új tábla",
		defaultName: (n: number) => `${n}. tábla`,
		copySuffix: (name: string) => `${name} másolata`,
		fallbackName: "Tábla",
		menu: {
			settings: "Táblabeállítások…",
			duplicate: "Duplikálás",
			exportBoard: "Tábla exportálása…",
			importBoard: "Tábla importálása…",
			delete: "Törlés",
		},
		deleteTitle: "Törlöd a táblát?",
		deleteMessage: (name: string, count: number) =>
			`Törlöd ${az(name)} „${name}” táblát és a rajta lévő ${count} kártyát? Ez nem vonható vissza.`,
		deleteConfirm: "Törlés",
		modal: {
			title: "Táblabeállítások",
			deleteDashboard: "Tábla törlése",
			/** Tabs across the top of the dashboard settings modal. */
			tabs: {
				general: "Általános",
				plugin: "Bővítménynézet",
				single: "Kártya",
				header: "Fejléc",
				layout: "Elrendezés",
				style: "Stílus",
				background: "Háttér",
			},
			name: "Név",
			mode: "Tábla típusa",
			modeDesc:
				"Hearth-kártyákból álló tábla, egyetlen, az egész táblát kitöltő Hearth-kártya, vagy az egész tábla egy bővítmény nézetének átadva. Típusváltáskor a tábla kártyái megmaradnak — ha visszaváltasz, visszatérnek.",
			modeOptions: {
				cards: "Kártyák",
				single: "Egyetlen kártya",
				plugin: "Bővítménynézet",
			},
			modePickViewHint:
				"Ennek a táblának még nincs nézete — válassz egyet a Bővítménynézet fülön.",
			modePickCardHint: "Ennek a táblának még nincs kártyája — adj hozzá egyet a Kártya fülön.",
			singleCard: "Kártya",
			singleCardDesc:
				"A tábla melyik kártyája töltse ki. A többi a táblán marad, és visszatér, ha visszaváltasz kártyákra.",
			singleCardEdit: "Kártya szerkesztése",
			singleCardAdd: "Új kártya hozzáadása",
			pluginViewType: "Nézet",
			pluginViewTypeDesc:
				"Melyik regisztrált nézet töltse ki a táblát. A lista az alkalmazás összes jelenlegi nézetét tartalmazza, így követi, mely bővítmények vannak bekapcsolva.",
			pluginViewTypeNone: "Válassz nézetet…",
			pluginViewFile: "Fájl",
			pluginViewFileDesc:
				"A nézet megnyitása egy adott fájlon — vásznon, Excalidraw-rajzon. Hagyd üresen, ha a nézet önmagában fusson.",
			pluginViewFileRequiredDesc:
				"Ennek a nézetnek kell egy megjelenítendő fájl. Válaszd ki a jegyzetet, PDF-et vagy képet, amelyet ez a tábla megnyit.",
			pluginViewHideHeader: "A nézet saját fejlécének elrejtése",
			pluginViewHideHeaderDesc:
				"Elrejti a beágyazott nézet morzsamenüjét, előre/vissza nyilait és hárompontos menüjét. A saját eszköztárai és fülei érintetlenek maradnak.",
			pluginViewKeepMounted: "Futás a háttérben",
			pluginViewKeepMountedDesc:
				"Betöltve marad, amíg egy másik tábla látszik, így a visszatérés azonnali, nem kell újratölteni. Kapcsold ki egy nehéz bővítménynél, amelyet nem hagynál futni. Egyszerre csak néhány tábla marad betöltve.",
			pluginViewFocusable: "A nézet megkaphatja a fókuszt (kísérleti)",
			pluginViewFocusableDesc:
				"Ez lesz az aktív panel, amíg benne dolgozol, így a bővítmény saját parancsai és gyorsbillentyűi megtalálják. Az Obsidian is az aktív panelben nyitja meg a jegyzeteket, ezért egy rákattintott hivatkozás lecserélheti a nézetet, amíg nem váltasz táblát.",
			pluginViewPerfNote:
				"A beágyazott nézet a bővítmény teljes működése, nem csak előnézet — annyiba kerül, mint magának a bővítménynek a megnyitása. Ami a saját fülén lassú, az itt is lassú lesz.",
			switcherIcon: "Váltóikon",
			switcherIconDesc:
				"Emoji vagy rövid szöveg a váltógombon. Üres = szám.",
			switcherLucide: "Váltó Lucide-ikonja",
			switcherLucideDesc:
				"Egy Lucide-ikon (pl. „home”, „star”, „layout-dashboard”) — böngészd a készletet, vagy írj be egy azonosítót. Elsőbbséget élvez a fenti emojival szemben.",
			linkedWorkspace: "Társított munkaterület",
			linkedWorkspaceDesc:
				"Automatikus váltás erre a táblára, amikor ez a munkaterület betöltődik. A Munkaterületek alapbővítmény szükséges hozzá.",
			linkedWorkspaceNone: "Nincs",
			mobileDefault: "Alapértelmezett mobilon",
			mobileDefaultDesc:
				"Ez a tábla nyílik meg, amikor a Hearth telefonon vagy táblagépen betöltődik. Csak egy tábla lehet a mobilos alapértelmezett; ha ezt bekapcsolod, a többin kikapcsol.",
			titleVisibility: "Cím láthatósága",
			titleVisibilityDesc:
				"Csak a címblokk megjelenítése vagy elrejtése ezen a táblán. Felülírja a globális beállítást.",
			titleVisibilityDefault: (state: string) => `Globális alapértelmezés (${state})`,
			searchVisibility: "Kereső láthatósága",
			searchVisibilityDesc:
				"A kereső- és parancssáv megjelenítése vagy elrejtése a találatokkal és szűrőgombokkal együtt ezen a táblán. Felülírja a globális beállítást.",
			searchVisibilityShow: "Kereső megjelenítése",
			searchVisibilityHide: "Kereső elrejtése",
			searchPlaceholder: "Kereső helykitöltő szövege",
			searchPlaceholderDesc:
				"A tábla keresőmezőjében halványan látszó szöveg. Hagyd üresen a beépített szöveghez.",
			newNoteButton: "Gomb a kereső mellett",
			newNoteButtonDesc:
				"A tábla keresőmezője melletti gomb megjelenítése vagy elrejtése.",
			newNoteButtonStateOn: "látható",
			newNoteButtonStateOff: "rejtett",
			newNoteButtonMode: "Mit csinál a gomb",
			newNoteButtonModeDesc:
				"Új jegyzetet hoz létre, vagy a weben keres arra, ami a keresőmezőben van.",
			newNoteButtonModeOptions: {
				newNote: "Új jegyzet",
				searchOnline: "Keresés a weben",
			},
			newNoteButtonLabel: "Gomb felirata",
			newNoteButtonLabelDesc:
				"A gomb szövege ezen a táblán. Hagyd üresen a beépített szöveghez.",
			hiddenFilters: "Szűrőgombok",
			hiddenFiltersDesc:
				"Válaszd ki, mely fájltípus-szűrők jelenjenek meg ezen a táblán a keresősáv alatt, a széfszintű beállítás helyett.",
			hiddenFiltersFollowing: (count: number) =>
				count === 0
					? "A széfszintű beállítást követi, amely egyet sem rejt el."
					: `A széfszintű beállítást követi, amely ${count} szűrőt rejt el.`,
			strictFilters: "Csak ezek a típusok",
			strictFiltersDesc:
				"Csak azokban a fájltípusokban keres, amelyek szűrői ezen a táblán látszanak. A széfszintű " +
				"beállítás követésével a tábla igazodik a Beállítások → Keresés értékeihez.",
			strictFiltersOptionOn: "Csak a szűrők típusai",
			strictFiltersOptionOff: "Minden típus",
			strictFiltersStateOn: "csak a szűrők típusai",
			strictFiltersStateOff: "minden típus",
			hiddenInstant: "Azonnali válaszok",
			hiddenInstantDesc: "A válaszok kikapcsolása a tábla keresősávjaiban. A széfszinten kikapcsolt válaszok kikapcsolva maradnak.",
			hiddenInstantOffVault: "Széfszinten kikapcsolva a Beállítások → Keresés alatt.",
			hiddenInstantVaultOff: "Az azonnali válaszok széfszinten ki vannak kapcsolva a Beállítások → Keresés alatt.",
			stackOnNarrow: "Egymás alá rendezés keskeny nézetben",
			stackOnNarrowDesc:
				"A tábla egyetlen, teljes szélességű oszlopba rendeződik, ha a panel túl keskeny a szabad elrendezéshez — telefonon vagy keskeny osztott nézetben.",
			stackOnNarrowStateOn: "egymás alá",
			stackOnNarrowStateOff: "elrendezés megtartása",
			stackOnNarrowOptionOn: "Egy oszlopba rendezés",
			stackOnNarrowOptionOff: "A méretezett elrendezés megtartása",
			narrowWidth: "Keskeny ez alatt",
			arrangeVisibility: "Elrendezés gomb",
			arrangeVisibilityDesc:
				"Az Elrendezés gomb mindig látható legyen ezen a táblán, vagy csak rámutatáskor jelenjen meg.",
			switcherVisibility: "Táblaváltó",
			switcherVisibilityDesc:
				"A táblaváltó mindig látható legyen, amíg ez a tábla látszik, vagy csak rámutatáskor jelenjen meg.",
			chromeOptions: {
				always: "Mindig látható",
				hover: "Rámutatáskor látható",
			},
			chromeStates: {
				always: "mindig látható",
				hover: "rámutatáskor",
			},
			skyAnimate: "Égbolt animálása",
			skyAnimateDesc:
				"A tábla festett időjárása sodródhat, hullhat és csilloghat. A teljesítményszint és a csökkentett mozgás beállítás ettől még megállíthatja.",
			skyAnimateStateOn: "animált",
			skyAnimateStateOff: "álló",
			skyAnimateOptionOn: "Animálás",
			skyAnimateOptionOff: "Mozdulatlan",
			cardDesign: "Dizájn",
			cardDesignDesc:
				"Hogyan jelenjen meg ez a tábla — a kártyái, gombjai és a róla megnyitott párbeszédablakok és menük —, hacsak egy kártya nem dönt maga: Klasszikus vagy Material 3 Expressive.",
			skyDesign: "Háttér dizájnja",
			skyDesignDesc:
				"A klasszikus festett égbolt vagy a lapos Material 3 Expressive égbolt ezen a táblán.",
			wallpaperDesignDesc:
				"A Hearth háttérképe ezen a táblán: klasszikus dombok vagy lapos Material 3 Expressive formák a kiemelőszínedben.",
			visibilityDefaultPlugin: (state: string) =>
				`Alapértelmezés bővítménytáblán (${state})`,
			visibilityDefaultSingle: (state: string) =>
				`Alapértelmezés egykártyás táblán (${state})`,
			visibilityShown: "látható",
			visibilityHidden: "rejtett",
			visibilityShow: "Cím megjelenítése",
			visibilityHide: "Cím elrejtése",
			titleText: "Cím szövege",
			titleTextDesc: "A globális cím felülírása ezen a táblán.",
			titleIcon: "Címikon",
			titleIconDesc:
				"A tábla címe melletti jel: Lucide-ikonazonosító, emoji vagy rövid szöveg, képútvonal a széfben vagy kép URL-je. Töröld, hogy csak ezen a táblán a Hearth-kristály jelenjen meg.",
			titleAlign: "Cím igazítása",
			titleAlignDesc:
				"Csak a címblokk igazítása. A keresősáv megtartja a saját elrendezését.",
			alignDefault: "Alapértelmezett (középre)",
			alignLeft: "Balra",
			alignCenter: "Középre",
			alignRight: "Jobbra",
			titleSize: "Cím mérete",
			titleIconSize: "Címikon mérete",
			titleTopMargin: "Cím felső margója",
			headerSpacingBelow: "Térköz a cím/fejléc alatt",
			contentWidth: "Tartalom szélessége",
			fullWidth: "Teljes szélesség",
			fullWidthDesc: "A szélességkorlát felülírása ezen a táblán.",
			fullWidthDefault: (state: string) => `Globális alapértelmezés (${state})`,
			fullWidthOptionOn: "A panel kitöltése",
			fullWidthOptionOff: "Szélesség korlátozása",
			fullWidthStateOn: "panel kitöltése",
			fullWidthStateOff: "korlátozott",
			fitToPage: "Oldalhoz igazítás",
			fitToPageDesc: "A görgetés felülírása ezen a táblán.",
			fitDefault: (state: string) => `Globális alapértelmezés (${state})`,
			fitStateFit: "igazítás",
			fitStateScroll: "görgetés",
			fitOptionFit: "Egy oldalra igazítás",
			fitOptionScroll: "Görgetés engedélyezése",
			fitToPagePluginNote:
				"A bővítménytábla mindig kitölti a panelt — a beágyazott nézet kitölti, és maga görget.",
			fitToPageSingleNote:
				"Az egykártyás tábla mindig kitölti a panelt — a kártya kitölti, és maga görget.",
			themeColorTarget: "Kiemelőszín a címen",
			themeColorTargetDesc:
				"A tábla márkajelének mely részei kövessék a téma ikonszínét. Ezen a táblán felülírja a globális beállítást; a Hearth fül- és szalagikonjai továbbra is a globálisat követik.",
			themeColorTargetDefault: (state: string) => `Globális alapértelmezés (${state})`,
			themeColorTargetOptions: {
				none: "Egyik sem",
				icon: "Az ikon",
				title: "A cím",
				both: "Mindkettő",
			},
			spacing: "Térköz",
			spacingDesc: "A globális térköz felülírása ezen a táblán.",
			spacingDefault: (state: string) => `Globális alapértelmezés (${state})`,
			cardOpacity: "Kártya átlátszatlansága",
			cardBlur: "Kártya elmosása",
			cardRadius: "Kártya sarokkerekítése",
			cardBorderWidth: "Kártya kerete",
			done: "Kész",
			overriding: "Felülírja a globális alapértelmezést.",
			usingGlobal: (value: number | string) =>
				`Globális alapértelmezés (${value}).`,
			usingDefault: (value: number | string) =>
				`Alapértelmezés (${value}).`,
			usingDefaultText: (value: string) =>
				`Alapértelmezés (${value}).`,
			background: "Háttér",
			backgroundDesc: "A globális háttér felülírása ezen a táblán.",
			backgroundValue: "Háttér értéke",
			opacity: "Átlátszatlanság",
			blur: "Elmosás",
			backgroundLayout: "Háttér elrendezése",
			bannerHeight: "Szalagkép magassága",
			bannerFade: "Alsó szél elhalványítása",
			bannerFullWidth: "Teljes szélesség",
			clearOverride: "A globális beállítás követése",
		},
		useGlobal: "Globális alapértelmezés",
		on: "be",
		off: "ki",
		backgroundLayoutOptions: {
			full: "Teljes háttér",
			banner: "Szalagkép",
		},
		backgroundOptions: {
			default: "Globális alapértelmezés",
			none: "Nincs",
			hdefault: "Hearth alapértelmezés",
			harbour: "Kikötőváros",
			color: "Egyszínű",
			image: "Kép a széfből",
			url: "Kép URL-je",
			video: "Videó a széfből",
			weather: "Élő időjárás-égbolt",
		},
		backgroundValueDesc: {
			color: "Egy CSS-szín, pl. #1e1e2e.",
			image: "Egy kép útvonala a széfben, pl. Attachments/bg.png.",
			url: "Egy kép közvetlen URL-je.",
			video: "Egy videó útvonala a széfben, pl. Attachments/loop.mp4.",
		},
	},

	// ---- Plugin settings tab -------------------------------------------
	settings: {
		/** Shared across every slider/section control. */
		resetSlider: "Alapértelmezés visszaállítása",
		/** Reset button next to text fields whose factory default is meaningful. */
		resetField: "Alapértelmezés visszaállítása",
		/** Strapline under the plugin name on the settings index. */
		indexSub: "Kezdőképernyő a széfedhez — keresés, tábla és indítópult egyben.",
		/** Accessible name of the back link on a category page; the visible label is
		 * the plugin's own name. */
		backToIndex: "Vissza az összes beállításhoz",
		/** Headings that group the categories on the index. */
		indexGroups: {
			lookFeel: "Megjelenés",
			howItWorks: "Működés",
			data: "Adatok és bővítmények",
			etc: "Egyéb",
		},
		/** One line per category, shown on its index row and again at the top of
		 * its page: what a reader will find if they open it. */
		tabDescs: {
			appearance: "Dizájn, cím, címikon, háttér és energiatakarékos mód.",
			search: "A keresősáv és az általa kínált találatok.",
			dashboard: "Rács, kártyafelület és a tábla körüli vezérlők.",
			behaviour: "Indítás, a jegyzetek megnyitása és adatvédelem.",
			mobile: "Az egymás alá rendezett elrendezés telefonon és a műveletsáv.",
			integrations: "TaskNotes, fájlikonok és minden bővítmény, amelyet a Hearth olvas.",
			backup: "Az elrendezés és a beállítások exportálása és importálása.",
			about: "Verzió, újdonságok, és hol jelezhetsz hibát.",
		},
		/** Shown in place of a settings section (or tab) whose render threw, so a
		 * single failing section can no longer blank the whole settings pane. */
		sectionError: (name: string) => `${Az(name)} „${name}” szakasz nem jeleníthető meg.`,
		sectionErrorHint:
			"Nyisd meg a fejlesztői konzolt (Cmd/Ctrl+Option+I) a hiba megtekintéséhez, majd kérlek, jelezd a GitHubon. A többi beállítást ez nem érinti.",
		/** Category ribbon at the top of the settings tab. */
		tabs: {
			appearance: "Megjelenés",
			search: "Keresés",
			dashboard: "Tábla",
			behaviour: "Működés",
			mobile: "Mobil",
			integrations: "Integrációk",
			backup: "Biztonsági mentés",
			about: "Névjegy",
		},
		/** Sub-section headings used to group settings within a tab. */
		sections: {
			performance: "Teljesítmény",
			performanceDesc:
				"Mennyit áldozz a díszítésre. Cseréld a vizuális effekteket hosszabb akkuidőre és gördülékenyebb működésre lassabb gépeken.",
			home: "Kezdőtábla",
			homeDesc:
				"Cím, cím- és fülikonok, a keresés láthatósága és a tartalom teljes szélessége.",
			searchBar: "Keresősáv",
			searchBarDesc: "Hogyan néz ki a keresőmező, és mit csinál.",
			grid: "Rács és térközök",
			gridDesc: "A kártyarács mérete és térközei.",
			dashboardControls: "Táblavezérlők",
			dashboardControlsDesc: "A tábla körüli vezérlők láthatósága.",
			cardSurface: "Kártyafelület",
			cardSurfaceDesc:
				"Minden kártyára alkalmazott átlátszóság és matt üveg elmosás.",
			startup: "Indítás és fülek",
			startupDesc: "Mikor és hol nyílik meg a kezdőnézet.",
			opening: "Jegyzetek megnyitása",
			openingDesc: "Hol nyílik meg egy jegyzet, ha a Hearthben rákattintasz.",
			mobileMode: "Elrendezés",
			mobileModeDesc:
				"Hogyan rendeződik el a tábla, ha a képernyő túl keskeny a saját elrendezéséhez.",
			privacy: "Adatvédelem és hálózat",
			privacyDesc: "Szabályozd, milyen kimenő kéréseket indíthat a Hearth.",
		},
		about: {
			heading: "A Hearth névjegye",
			headingDesc: "Projekthivatkozások, támogatás és verzió.",
			setup: "A Hearth beállítása",
			setupDesc:
				"Válaszolj néhány kérdésre arról, hogyan dolgozol és mi van telepítve, és a Hearth " +
				"ehhez illő táblát épít. Új táblaként kerül hozzáadásra — semmi, ami már " +
				"megvan, nem változik.",
			setupAgain: "Tábla építése",
			setupAgainDesc:
				"Futtasd újra a beállítási varázslót egy újabb tábla létrehozásához. Mindig " +
				"új táblaként kerül hozzáadásra, így a meglévő tábláidhoz sosem nyúl — " +
				"és minden, amit beállít, arra az egy táblára vonatkozik, nem a széf egészére " +
				"érvényes beállításaidra.",
			setupButton: "Beállítás indítása",
			whatsNew: "Újdonságok",
			whatsNewDesc: "Olvasd el ennek és minden korábbi verziónak a kiadási jegyzeteit.",
			whatsNewButton: "Változásnapló megtekintése",
			github: "GitHub-tároló",
			githubDesc: "Böngészd a forráskódot, adj csillagot a projektnek, vagy olvasd el a változásnaplót.",
			githubButton: "GitHub megnyitása",
			reportIssue: "Hiba jelentése",
			reportIssueDesc:
				"Hibába futottál, vagy van egy funkcióötleted? Nyiss egy issue-t a GitHubon.",
			reportIssueButton: "Hiba jelentése",
			kofi: "A Hearth támogatása",
			kofiDesc:
				"A Hearth ingyenes, és mindig az is marad. Ha kiérdemelte a helyét a " +
				"kezdőképernyődön, adhatsz borravalót — teljesen önkéntes, semmilyen funkció nincs lezárva.",
			/** Shared by every surface that shows the tip button: this row, the
			 * "What's new" dialog and the card picker's request page. */
			kofiButton: "Borravaló a Ko-fin",
			version: (v: string) => `Verzió: ${v}`,
			versionDesc: "A Hearth általad futtatott buildje.",
		},
		appearance: {
			heading: "Megjelenés",
			headingDesc: "Cím, címikon, keresősáv és a tartalom teljes szélessége.",
			showTitle: "Cím megjelenítése",
			showTitleDesc: "A nagy cím és ikonja megjelenítése felül.",
			showSearch: "Keresőszakasz megjelenítése",
			showSearchDesc:
				"A kereső- és parancssáv megjelenítése a találataival és szűrőgombjaival. " +
				"Az egyes táblák ezt a saját beállításaikban felülbírálhatják.",
			title: "Cím",
			titleDesc: "A kezdőnézet tetején megjelenő címszöveg.",
			titleIcon: "Címikon",
			titleIconDesc:
				"A cím mellé rajzolt jel. Bármelyiket elfogadja: egy Lucide ikonazonosítót " +
				"(a készletet a 🔍 gombbal böngészheted), egy emojit vagy néhány " +
				"karaktert, egy kép útvonalát a széfben (📷 gomb), vagy egy webes " +
				"kép URL-jét. Hagyd üresen a Hearth-kristályhoz. Minden " +
				"tábla felülbírálhatja a saját beállításaiban.",
			tabTitle: "Fül címe",
			tabTitleDesc:
				"A Hearth fülén megjelenő szöveg. Hagyd üresen az alapértelmezéshez, " +
				"amely az Obsidian nyelvétől függ. Egy cím az összes táblához.",
			tabIcon: "Fülikon",
			tabIconDesc:
				"Egy Lucide ikon a Hearth fülfejlécéhez és szalaggombjához a " +
				"Hearth-kristály helyett. Böngészd a készletet, vagy írj be egy azonosítót; hagyd üresen a kristályhoz.",
			themeColorTarget: "A téma ikonszínének követése",
			themeColorTargetDesc:
				"A kristályikon és/vagy a címszöveg rajzolása a témád ikonszínével " +
				"az alapértelmezett lila kristály és a normál szöveg helyett.",
			themeColorNone: "Ki",
			themeColorIcon: "Ikon",
			themeColorTitle: "Cím",
			themeColorBoth: "Ikon és cím",
			searchPlaceholder: "Keresőmező helykitöltője",
			searchInstantAnswers: "Azonnali válaszok",
			searchInstantAnswersDesc:
				"Magára a keresésre válaszol a jegyzetek fölött — összeg, árfolyam, részvény, " +
				"időjárás, Wikipedia-összefoglaló és még sok más. Lent választhatod ki, melyik válaszokat kéred. " +
				"Az online válaszokat csak az azokat igénylő keresésekhez kéri le.",
			searchTips: "Keresési tippek",
			searchTipsDesc: "Minden, amit a keresősáv megért, példákkal.",
			searchTipsButton: "Megjelenítés",
			searchContents: "Keresés a jegyzetek tartalmában",
			searchContentsDesc:
				"A jegyzetek szövegében is keres, nem csak a nevekben, címkékben és " +
				"tulajdonságokban. A szövegtalálatok a névtalálatok után jelennek meg, egy részlettel.",
			searchScrollToMatch: "Görgetés a találathoz",
			searchScrollToMatchDesc:
				"Ha a keresési találatokból nyitsz meg egy jegyzetet, ugorjon az első találatra " +
				"a jegyzet szövegében, és emelje ki.",
			searchEngine: "Keresőmotor",
			searchEngineDesc:
				"Melyik motor hajtja a keresősávot. A Gyorsváltó úgy keres, ahogy " +
				"az Obsidian Gyorsváltója: csak fájlokat, az álneveket is beleértve. " +
				"Az Omnisearch használatához telepíteni és engedélyezni kell " +
				"az Omnisearch közösségi bővítményt.",
			searchEngineBuiltin: "Hearth (beépített)",
			searchEngineOmnisearch: "Omnisearch",
			searchEngineQuickSwitcher: "Gyorsváltó",
			numberFormat: "Számformátum",
			numberFormatDesc: "Hogyan íródnak a számok a számológép-kártyán és a keresősávok válaszaiban: az 1,234.5 tizedespontot használ, az 1 234,5 tizedesvesszőt. Egy számológép-kártya sajátot is választhat.",
			numberFormatDot: "1,234.5 (pont)",
			numberFormatComma: "1 234,5 (vessző)",
			omnisearchMissing:
				"Az Omnisearch nincs telepítve vagy engedélyezve. Telepítsd és engedélyezd, " +
				"majd válaszd ki újra.",
			omnisearchInstallLink: "Omnisearch megnyitása a közösségi bővítmények között",
			showNewNoteButton: "„Új jegyzet” gomb megjelenítése",
			showNewNoteButtonDesc: "A műveletgomb megjelenítése a keresőmező mellett.",
			newNoteButtonMode: "Keresősáv-gomb",
			newNoteButtonModeDesc:
				"Mit csinál a keresősáv melletti gomb: új jegyzetet hoz létre, vagy " +
				"a weben keres a keresőmező aktuális tartalmára.",
			newNoteButtonModeNewNote: "Új jegyzet",
			newNoteButtonModeSearchOnline: "Keresés online",
			webSearchEngine: "Online keresőmotor",
			webSearchEngineDesc:
				"Melyik keresőt nyitja meg a „Keresés online” gomb. A gomb melletti nyíllal " +
				"egy-egy keresésnél bármelyik másikkal kereshetsz, anélkül hogy " +
				"ez a választás megváltozna.",
			newNoteHeading: "Az „Új jegyzet” gomb",
			newNoteHeadingDesc:
				"Mit hoz létre a gomb, és hová. Ugyanezek a beállítások vezérlik a " +
				"keresősáv melletti gombot, a keresősáv-kártyán lévőt, és " +
				"a Hearth „Új jegyzet létrehozása” parancsát.",
			newNoteButtonLabel: "Gomb szövege",
			newNoteButtonLabelDesc:
				"A gombon megjelenő szöveg. Hagyd üresen az „Új jegyzet” felirathoz.",
			newNoteTemplate: "Sablon",
			newNoteTemplateDesc:
				"A jegyzet egy Templater-sablonból készüljön üres helyett. " +
				"A sablonkezelést a Templater végzi — a felhasználói szkriptjeid, " +
				"a tp.system.prompt() párbeszédablakok és a kurzor elhelyezése mind úgy működnek, ahogy " +
				"a saját parancsából.",
			newNoteTemplateNone: "Üres jegyzet",
			newNoteTemplatePick: "Sablon kiválasztása…",
			newNoteTemplateClear: "Üres jegyzet használata",
			newNoteTemplaterMissing:
				"A Templater nincs engedélyezve. Telepítsd és engedélyezd, hogy sablont használhass " +
				"itt; addig a gomb üres jegyzetet hoz létre.",
			newNoteFolder: "Hely",
			newNoteFolderDesc:
				"A mappa, ahová az új jegyzet kerül; ha még nem létezik, létrejön. " +
				"Az „Alapértelmezett hely” azt jelenti, ahová az Obsidian az új jegyzeteket teszi.",
			newNoteFolderClear: "Az alapértelmezett hely használata",
			newNoteFilename: "Fájlnév",
			newNoteFilenameDesc:
				"Az új jegyzet neve kiterjesztés nélkül. A {{date}}, " +
				"{{date:FMT}}, {{time}}, {{time:FMT}} és {{prompt}} helyére " +
				"behelyettesítés kerül — a {{prompt}} minden kattintáskor megkérdezi a nevet. " +
				"Hagyd üresen a „Névtelen” névhez.",
			newNoteFilenamePlaceholder: "Névtelen",
			newNoteDestination: (destination: string) => `Létrehozza: ${destination}`,
			contentWidth: "Tartalom szélessége",
			contentWidthDesc:
				"A kezdőtartalom legnagyobb szélessége pixelben. Ez egy felső határ, " +
				"nem pontos szélesség — a tartalom továbbra is összehúzódik, hogy elférjen egy keskenyebb panelben.",
			fullWidth: "Teljes szélesség",
			fullWidthDesc:
				"A tartalom töltse ki a panelt, ahelyett hogy megállna a lenti " +
				"szélességnél. A kártyák megtartják arányaikat, ahogy a panel szélesedik, de a szöveg " +
				"nem nő velük, így egy nagyon széles tábla ritkásabbnak hat.",
		},
		performance: {
			tier: "Teljesítményszint",
			tierDesc:
				"Minden lépés lefelé kikapcsolja a tábla következő legköltségesebb funkcióját. " +
				"Semmi nem íródik felül — a beállításaid pontosan úgy térnek vissza, ahogy " +
				"voltak, amikor visszalépsz felfelé.",
			tierFull: "Teljes — minden bekapcsolva",
			tierBalanced: "Kiegyensúlyozott — könnyebb égbolt",
			tierReduced: "Csökkentett — semmi nem mozog",
			tierMinimal: "Minimális — egyszerű és mozdulatlan",
			/** One line per tier, shown under the dropdown for the selected one. */
			tierFullDesc:
				"Minden effekt teljes erővel. A festett időjárás-égbolt a legköltségesebb " +
				"itt: ha a tábla felmelegíti a gépedet, ezen " +
				"a beállításon érdemes lejjebb lépni.",
			tierBalancedDesc:
				"A festett égbolt fele sűrűséggel rajzolódik — kevesebb esőcsepp, csillag, " +
				"felhő és ködfoszlány. Semmi nincs kikapcsolva, és semmi nem áll meg; " +
				"egyszerűen kevesebb van belőle, nagyjából harmadával kevesebb munkáért.",
			tierReducedDesc:
				"A táblán semmi nem mozog, és a kártyák mögötti matt üveg " +
				"ki van kapcsolva. A háttérkép marad, a kártyák áttetszők maradnak, és minden kártya " +
				"továbbra is frissül az időzítője szerint — a tábla csak mozdulatlan.",
			tierMinimalDesc:
				"A takarékos véglet: egyszínű háttér a háttérkép helyett, átlátszatlan " +
				"kártyák, semmi mozgás, és egyik kártya sem frissül magától időzítve.",
			pauseWhenUnfocused: "Animáció szüneteltetése, ha az Obsidian nincs előtérben",
			pauseWhenUnfocusedDesc:
				"Minden animáció megáll, amíg egy másik alkalmazásban vagy " +
				"másik ablakban dolgozol. Egy másik fül mögé rejtett Hearth-fül eleve " +
				"semmibe sem kerül; ez a látható táblára vonatkozik egy olyan ablakban, amelyet nem " +
				"használsz — böngésző mellett vagy egy második képernyőn. Kapcsold ki, ha " +
				"a táblát egy második kijelzőn futtatod folyamatosan.",
			color: "Minimális háttér",
			colorDesc:
				"A minimális szinten a kezdőnézet mögött megjelenő egyszínű háttér. " +
				"Bármilyen CSS-szín, pl. #4a4459.",
			/** Bullet list of what the selected tier changes, shown under the dropdown. */
			effects: "Ezen a szinten:",
			effectSkyHalf: "a festett időjárás-égbolt fele sűrűséggel rajzolódik",
			effectBackground: "a háttér egyszínű — nincs kép, GIF, átlátszósági réteg vagy elmosás",
			effectOpaque: "a kártyák átlátszatlanok, nem áttetszők",
			effectFrost: "nincs matt üveg elmosás a kártyák mögött",
			effectMotion: "az átmenetek, a rámutatáskori kiemelkedés, az árnyékok és az animációk ki vannak kapcsolva",
			effectRefresh:
				"a web-, RSS-, naptár-feliratkozás- és Jira-kártyák nem frissülnek időzítve (a kézi frissítés továbbra is működik)",
			effectLiveRefresh: "a tábla nem épül újra a széf változásakor",
			effectClock: "az órakártyák nem mutatják a másodperceket és a söprő másodpercmutatót",
			effectSlideshow: "a diavetítés-kártyák egy képen maradnak, nem váltanak",
			/** Shown beside the card blur when Obsidian's translucent window is on
			 * and the blur is therefore being withheld (#272). */
			vibrancyFrost:
				"A matt üveg ki van kapcsolva, amíg az Obsidian áttetsző ablaka be van kapcsolva: az " +
				"elmosás és a macOS vibrancy egymáshoz keveri újra az egész ablakot, " +
				"ami villogtatja a fülsávot. Az elmosás-beállításod megmarad, és " +
				"visszatér, amint kikapcsolod az áttetsző ablakot.",
			/** Shown in the sections whose settings the tier currently overrides. */
			overridden:
				"Ezeket jelenleg a teljesítményszint felülbírálja. Megmaradnak úgy, " +
				"ahogy vannak, és újra érvénybe lépnek, amikor visszalépsz felfelé.",
		},
		background: {
			heading: "Háttér",
			headingDesc:
				"A kezdőnézet mögötti háttér, és mennyire látszik át.",
			type: "Háttér típusa",
			typeDesc: "Mi jelenjen meg a kezdőnézet mögött.",
			value: "Háttér értéke",
			valueColorDesc: "Egy CSS-szín, pl. #1e1e2e vagy rgb(30,30,46).",
			valueImageDesc: "Egy kép útvonala a széfben, pl. Attachments/bg.png.",
			valueUrlDesc: "Egy kép közvetlen URL-je.",
			valueVideoDesc: "Egy videó útvonala a széfedben, pl. Attachments/loop.mp4. Némítva, ismétlődve játszódik le.",
			videoNote:
				"A videóháttér a legnehezebb dolog, amit a Hearth megjeleníthet — amíg a tábla nyitva van, folyamatosan képkockákat dekódol. Csak a Teljes teljesítményszinten játszódik le; a Kiegyensúlyozottól lefelé az első képkockán áll.",
			externalCallsDisabled:
				"Nem jelenik meg, amíg a Működés lapon be van kapcsolva a \u201eKülső hívások tiltása\u201d: " +
				"ez a háttér a webről töltődik le. Válassz helyette egy képet a széfből, " +
				"vagy kapcsold ki a beállítást.",
			opacity: "Átlátszatlanság",
			opacityDesc:
				"Mennyire látszik át a háttér. Az alacsonyabb érték visszafogottabb.",
			blur: "Elmosás",
			blurDesc: "A háttér elmosása pixelben.",
			layout: "Háttér elrendezése",
			layoutDesc:
				"A háttér kitöltheti az egész nézetet, vagy szalagképként jelenhet meg — " +
				"egy sávként a tábla tetején, ahogy egy borítókép áll " +
				"egy jegyzet fölött —, alatta a kártyákkal a téma saját felületén. " +
				"Minden tábla felülbírálhatja ezt a saját beállításaiban.",
			layoutLabels: {
				full: "Teljes háttér",
				banner: "Szalagkép",
			},
			bannerHeight: "Szalagkép magassága",
			bannerHeightDesc: "Milyen magas a szalagkép sávja, pixelben.",
			bannerFade: "Az alsó szél elhalványítása",
			bannerFadeDesc:
				"A szalagkép olvadjon bele az oldalba, ahelyett hogy éles vonallal végződne.",
			bannerFullWidth: "Teljes szélesség",
			bannerFullWidthDesc:
				"A szalagkép érjen széltől szélig, ahelyett hogy az alatta lévő tartalomhoz igazodna.",
			labels: {
				default: "Hearth alapértelmezés",
				harbour: "Kikötőváros",
				none: "Nincs",
				color: "Egyszínű",
				image: "Kép a széfből",
				url: "Kép URL-je",
				video: "Videó a széfből",
				weather: "Élő időjárás-égbolt",
			},
			weatherHeading: "Időjárás-égbolt",
			weatherDesc:
				"A tábla háttere festett égbolttá válik — ugyanazzá, amelyet az időjárás-" +
				"kártya művészi stílusa használ, az egész ablakra kiterítve. Követheti egy hely " +
				"valós időjárását (az Open-Meteóból; csak a koordináták kerülnek " +
				"elküldésre, és kikapcsolt külső hívások mellett semmi nem töltődik le), vagy kitűzhetsz egy " +
				"égboltot, és megtarthatod — ehhez nem kell hely, és soha nem megy online.",
			weatherNoPlace: "Válassz lent egy helyet az égbolt megfestéséhez.",
			skySource: "Égbolt",
			skySourceDesc:
				"Kövesse valahol a valós időjárást, vagy maradjon egy égbolt, bármi is történik odakint.",
			skySourceLive: "Élő időjárás",
			skySourceFixed: "Rögzített égbolt",
			skyCondition: "Időjárási helyzet",
			skyConditionDesc: "Az időjárás, amelyet ez az égbolt mindig mutat.",
			skyDaylight: "Napszak",
			skyDaylightDesc: "Az égbolt kövesse az órádat, vagy maradjon mindig nappal vagy éjszaka.",
			skyDaylightAuto: "Az óra követése",
			skyDaylightDay: "Mindig nappal",
			skyDaylightNight: "Mindig éjszaka",
			skyAnimate: "Az égbolt animálása",
			skyAnimateDesc:
				"Sodródó felhők, hulló eső és pislákoló csillagok a tábla mögött. Energiatakarékos " +
				"módban mindig ki van kapcsolva, és azoknál is, akiknek a rendszere csökkentett mozgást kér.",
			skyDesign: "Dizájn",
			skyDesignDesc:
				"A klasszikus festett égbolt, vagy egy lapos Material 3 Expressive égbolt dombokkal, buborékos felhőkkel és forgó nappal.",
			wallpaperDesignDesc:
				"Klasszikus dombok egy kunyhóval — reggel világos témában, holdfényes éjszaka sötétben — " +
				"vagy lapos Material 3 Expressive formák a kiemelőszíned árnyalataiban. A Hearth rajzolja, " +
				"így semmit nem kell letölteni.",
			skyDesignClassic: "Klasszikus (festett)",
			skyDesignExpressive: "Expressive (lapos)",
		},
		behaviour: {
			heading: "Működés",
			headingDesc:
				"Mikor és hol nyílik meg a Hearth, valamint a telefonos/tabletes csak-keresés mód.",
			openOnStartup: "Megnyitás indításkor",
			openOnStartupDesc: "A kezdőnézet megnyitása a széf betöltésekor.",
			replaceNewTabs: "Új fülek lecserélése",
			replaceNewTabsDesc: "Üres új fül helyett a kezdőnézet megjelenítése.",
			focusSearchOnOpen: "Fókusz a keresőre megnyitáskor",
			focusSearchOnOpenDesc:
				"A kurzor a keresőmezőbe kerül, valahányszor megnyílik egy kezdőnézet, így " +
				"azonnal gépelhetsz. Csak asztali gépen.",
			liveRefresh: "Élő frissítés a széf változásakor",
			liveRefreshDesc:
				"A megnyitott kezdőnézet naprakész marad, ahogy a széf változik — a Legutóbbiak, a Könyvjelzők " +
				"és a mentett lekérdezés-kártyák frissülnek a fül újranyitása nélkül. A Hearth-fülre " +
				"visszaváltva az mindig frissül, ettől a beállítástól függetlenül.",
			liveSettingsSync: "Szinkronizált változások átvétele",
			liveSettingsSyncDesc:
				"Egy másik eszközön végzett táblamódosítások alkalmazása, amint a szinkronizálás " +
				"áthozza őket, nem csak az Obsidian következő újraindításakor. Hagyd bekapcsolva, hacsak " +
				"nem zavar, hogy egy tábla munka közben újratöltődik.",
			deviceLocalState: "Nézetállapot tárolása ezen az eszközön",
			deviceLocalStateDesc:
				"Az aktív tábla és a görgetési pozíció megjegyzése csak ezen az eszközön, " +
				"így a táblaváltás nem módosítja a data.json fájlt, a görgetés pedig nem " +
				"írja újra a workspace.json fájlt. Hasznos, ha a széfet Gittel szinkronizálod. " +
				"A görgetési pozíciók ilyenkor elvesznek az Obsidian újraindításakor.",
			legacyTag: "Régi",
			mobileSearchOnly: "Mobil mód (csak keresés)",
			mobileSearchOnlyDesc:
				"Telefonon és tableten elrejti a táblát, és csak a keresőmezőt mutatja. " +
				"Asztali gépen nincs hatása.",
			stackOnNarrow: "Kártyák egymás alá rendezése keskeny képernyőn",
			stackOnNarrowDesc:
				"Ha a tábla túl keskeny az elrendezéséhez — telefonon, vagy egy keskeny " +
				"panelben asztali gépen —, a kártyák egyetlen teljes szélességű oszlopban jelennek meg " +
				"helyette. Az elrendezésed érintetlen marad, és teljes szélességnél visszatér. " +
				"Minden kártya a saját beállításaiban elrejthető, átrendezhető, átméretezhető vagy összecsukható ehhez " +
				"az oszlophoz.",
			narrowWidth: "Keskeny ez alatt",
			narrowWidthDesc:
				"Az a szélesség pixelben, amely alatt a tábla keskenynek számít. Növeld, " +
				"ha azt szeretnéd, hogy egy félképernyős ablak a keskeny elrendezésre váltson; csökkentsd, " +
				"ha szűkebb panelekben is a szabad elrendezést szeretnéd megtartani. Az egyes " +
				"táblák ezt felülbírálhatják.",
			mobilePerformanceTier: "Teljesítményszint mobilon",
			mobilePerformanceTierDesc:
				"A telefonon és tableten használt szint, ahol az animált égbolt és " +
				"a matt üveg a legkisebb képernyőn rajzolódik, és az árát az " +
				"akkumulátor fizeti meg. Az asztali szinted külön tárolódik, és nem változik.",
			mobileTierMatch: "Mint az asztalin",
			disableExternalCalls: "Külső hívások tiltása",
			disableExternalCallsDesc:
				"A Hearth összes kimenő hálózati kérésének blokkolása, beleértve a Jirát, " +
				"a külső naptárakat, az RSS-hírcsatornákat, a számológép árfolyam-lekérdezését, " +
				"valamint a webcímmel megadott háttérképeket és címikonokat — ezek " +
				"helyett nem lesz kép, illetve a Hearth-kristály jelenik meg.",
			openIn: "Jegyzetek megnyitása itt",
			openInDesc:
				"Hová kerül egy jegyzet, amikor a Hearthből nyitod meg. Az „Aktuális fül” lecseréli " +
				"a kezdőnézetet, így a Hearth bármely más fülként viselkedik. A Ctrl/Cmd-kattintás ettől " +
				"függetlenül mindig új fülön nyit.",
			openInModes: {
				tab: "Új fül",
				same: "Az aktuális fül (a Hearth lecserélése)",
				split: "Osztott panel",
				window: "Új ablak",
			},
			/** The extra choice each per-source dropdown offers on top of the four
			 * destinations: follow whatever "Open notes in" is set to. */
			openInFollow: "Mint fent",
			openInSources: {
				link: "Hivatkozások",
				linkDesc: "Hivatkozások a jegyzetekben, a feladatokban és a Hivatkozások kártyán.",
				search: "Keresési találatok",
				searchDesc: "Találatok a keresősávból és a Keresés kártyáról.",
				card: "Jegyzetek a kártyákon",
				cardDesc:
					"A Legutóbbiak, Könyvjelzők, Kedvencek, Naptár, Hőtérkép és " +
					"Feladatok kártyák által listázott jegyzetek, valamint a mobil műveletgombok.",
				newNote: "A Hearth által létrehozott jegyzetek",
				newNoteDesc: "Új jegyzetek, napi jegyzetek és eseményjegyzetek, létrehozáskor megnyitva.",
			},
			openFromOutside: "A Hearthen kívülről megnyitott jegyzetek",
			openFromOutsideDesc:
				"A fájlkezelő, a gyorsváltó, a gráf — és bármi, amit egy kártya " +
				"beágyaz, és maga nyit meg hivatkozásokat. Az Obsidian ezeket annak a fülnek adja át, amelyik " +
				"fókuszban van, így egy Hearth-fület átvesznek. Válaszd az „Új fül” lehetőséget, hogy megmaradjon " +
				"a Hearth-fül; a fájlkezelő ekkor nem követi, amit megnyitsz.",
			openFromOutsideModes: {
				same: "Az aktuális fül (a Hearth lecserélése)",
				tab: "Új fül (a Hearth nyitva marad)",
			},
		},
		mobileActions: {
			heading: "Mobil műveletsáv",
			headingDesc:
				"Mobil módban (csak keresés) ez a gombsor váltja fel a " +
				"keresősáv melletti „Új jegyzet” gombot, és a " +
				"keresőmező és a szűrők alatt jelenik meg. Minden gomb futtathat egy parancsot, " +
				"megnyithat egy jegyzetet vagy fájlt, vagy egy URL-t — akárcsak egy indítópult-csempe.",
			showActionBar: "Műveletsáv megjelenítése",
			showActionBarDesc:
				"A műveletgombok sorának megjelenítése a keresőmező alatt Mobil módban.",
			labelPlaceholder: "Felirat",
			iconPlaceholder: "Ikon",
			commandTooltip: (id: string) => `Parancs: ${id}`,
			pickCommand: "Parancs kiválasztása",
			moveUp: "Mozgatás fel",
			moveDown: "Mozgatás le",
			removeButton: "Gomb eltávolítása",
			addButton: "Gomb hozzáadása",
			resetDefaults: "Alapértelmezések visszaállítása",
		},
		/** The full catalogue shown at the top of the Integrations tab. Every
		 * integration is listed here whether or not it has a setting and whether
		 * or not the plugin is installed — see `src/integrations.ts`. */
		integrations: {
			heading: "Összes integráció",
			headingDesc:
				"Minden, amivel a Hearth együtt tud működni, akár telepítve van, akár nem. " +
				"A legtöbb integráció nem igényel beállítást — amelyik igen, annál " +
				"ott áll, hol találod a beállításait.",
			groups: {
				plugin: "Közösségi bővítmények",
				pluginDesc: "A Hearth ezeket automatikusan felismeri, amint be vannak kapcsolva.",
				core: "Obsidian alapbővítmények",
				coreDesc:
					"Az Obsidian része. Kapcsold be őket a Beállítások → Alapbővítmények alatt, ha egy " +
					"kártya jelzi, hogy valamelyik hiányzik.",
				service: "Külső szolgáltatások",
				serviceDesc:
					"Hálózaton át adatot lekérő kártyák. Mindegyiket egyszerre elnémítja " +
					"a „Külső hívások tiltása” a Viselkedés → Adatvédelem és hálózat alatt.",
			},
			status: {
				enabled: "Bekapcsolva",
				disabled: "Kikapcsolva",
				missing: "Nincs telepítve",
				external: "Hálózat",
				always: "Mindig elérhető",
			},
			/** Tooltip on the status pill, spelling out what it means for Hearth. */
			statusTooltip: {
				enabled: "Telepítve és bekapcsolva — a Hearth használja.",
				disabled: "Telepítve, de kikapcsolva, így a Hearth most nem tudja használni.",
				missing: "Nincs telepítve. A Hearth minden más része működik nélküle is.",
				external: "Kimenő kérés, nem bővítmény.",
				always: "Nincs mit telepíteni.",
			},
			/** Where this integration's settings live, shown under the description. */
			where: {
				section: "Beállítások lejjebb, ezen a fülön.",
				tab: (tab: string) => `Beállítások itt: ${tab}.`,
				card: "Magán a kártyán állítható be, a tábládon.",
				pluginSettings: "A bővítmény saját beállításait használja — a Hearthben nincs mit beállítani.",
				none: "Nincs mit beállítani.",
			},
			/** Row buttons. */
			install: "Telepítés",
			installTooltip: "A bővítmény megnyitása az Obsidian közösségi bővítményböngészőjében.",
			goToSection: "Mutasd",
			goToTab: "Megnyitás",
			/** One entry per id in `INTEGRATIONS`. */
			items: {
				tasksPlugin: {
					name: "Tasks",
					desc:
						"A Feladatok kártya be tudja olvasni a Tasks bővítmény saját feladatait — " +
						"állapotait (az egyénieket is) és feladatformátumát —, a Hearth rajzolja ki " +
						"a saját szűrésével, rendezésével és mezőivel, a kipipálás, szerkesztés és " +
						"létrehozás pedig a bővítményen keresztül történik, a napi jegyzetbe vagy egy " +
						"általad választott jegyzetbe.",
				},
				taskchute: {
					name: "TaskChute Plus",
					desc:
						"A TaskChute kártyák a bővítmény saját feladatait és naplóbejegyzéseit olvassák — " +
						"a mai listát indítással és leállítással, a heti áttekintést és annak " +
						"aktivitási hőtérképét. A feladatok, rutinok és a napló a TaskChute-nál maradnak.",
				},
				stereo: {
					name: "Stereo",
					desc:
						"A Zene kártya vezérelheti a Stereo bővítmény Navidrome/Subsonic " +
						"lejátszóját — az éppen szóló zeneszámot, a lejátszási sort és a vezérlőket.",
				},
				omnisearch: {
					name: "Omnisearch",
					desc:
						"A keresősávot az Omnisearch hibatűrő, teljes szöveges indexére állítja át " +
						"a Hearth beépített motorja helyett. A motort a " +
						"Keresés → Keresősáv alatt választhatod ki; a választás csak addig él, amíg az Omnisearch be van kapcsolva.",
				},
				tasknotes: {
					name: "TaskNotes",
					desc:
						"A Feladatok kártyák olvashatják a TaskNotes feladatonként egy jegyzetes széfjeit — állapot, " +
						"esedékesség és prioritás egyenesen a tulajdonságokból.",
				},
				dataview: {
					name: "Dataview",
					desc:
						"A Dataview kártya DQL-lekérdezéseket és DataviewJS-blokkokat futtat, és " +
						"a Dataview saját megjelenítőivel rajzolja ki őket, az index változásakor frissítve.",
				},
				datacore: {
					name: "Datacore",
					desc:
						"A Dataview utódja. A Datacore kártya egy Datacore-lekérdezést — vagy egy " +
						"JS/JSX/TS/TSX szkriptet — futtat, és a Datacore saját élő nézeteivel jeleníti meg.",
				},
				templater: {
					name: "Templater",
					desc:
						"Az „Új jegyzet sablonból” kártya gombokká alakítja a Templater-sablonjaidat: " +
						"minden csempének saját sablonja, célmappája és " +
						"fájlnévmintája van, egy kattintás pedig létrehozza a jegyzetet. A sablonozást a " +
						"Templater végzi — a felhasználói szkriptjeid, a tp.system.prompt() párbeszédablakok és a kurzor " +
						"elhelyezése mind ugyanúgy működik, mint a saját parancsából.",
				},
				periodicNotes: {
					name: "Periodic Notes",
					desc:
						"Az Időszakos jegyzet kártya az e heti, havi, negyedéves vagy " +
						"éves jegyzetet mutatja, amelyet maga a Periodic Notes keres meg — és hoz létre, " +
						"a saját sablonodból.",
				},
				journals: {
					name: "Journals",
					desc:
						"Ugyanez a kártya a Journals bővítményből is olvas: válaszd ki az egyik naplódat, " +
						"és megmutatja annak aktuális jegyzetét, amelyet a Journals bővítmény " +
						"saját API-ja keres meg — és hoz létre, a saját sablonjával és kérdéseivel " +
						"együtt.",
				},
				git: {
					name: "Git",
					desc:
						"A Git kártya mutatja a tárolód ágát, változásait és legutóbbi " +
						"commitjait, a commitolást, szinkronizálást, push-t és pull-t pedig magán a Git " +
						"bővítményen keresztül végzi — a távoli tároló, a hitelesítő adatok és a commitüzenet-" +
						"sablon mind változatlanul érvényesek.",
				},
				operon: {
					name: "Operon",
					desc:
						"Az Operon kártyák — feladatok, tábla, napirend és időzítő — az " +
						"Operon saját Developer API-ján át olvasnak, így az állapotokat, prioritásokat és " +
						"ismétlődéseket továbbra is az Operon határozza meg. Csak asztali gépen, Obsidian 1.12.2 " +
						"vagy újabb kell hozzá, és az Operonnak jóvá kell hagynia a Hearth olvasási kérését.",
				},
				iconic: {
					name: "Iconic",
					desc:
						"Az Iconickal beállított fájlonkénti ikonok mindenhol megjelennek, ahol a Hearth fájlt listáz — " +
						"Legutóbbiak, Kedvencek, mentett keresések és keresési találatok.",
				},
				iconize: {
					name: "Iconize",
					desc:
						"Ugyanez az Iconize-hoz (korábban Obsidian Icon Folder), beleértve a " +
						"tulajdonságon keresztül beállított ikonokat is.",
				},
				frontMatterTitle: {
					name: "Front Matter Title",
					desc:
						"A Mappa kártyák és a mappaböngésző azokkal a címekkel listázzák a jegyzeteket, amelyeket a Front " +
						"Matter Title a fájlkezelőben mutat nekik, a " +
						"fájlnevük helyett.",
				},
				vaultPet: {
					name: "Vault Pet",
					desc:
						"A Vault Pet kártya helyet ad a bővítménynek a tábládon — vagy a " +
						"saját kisállat-kártyáját, élőben és kattinthatóan, vagy a teljes kisállatházát " +
						"küldetésekkel, gyűjteménnyel, jelvényekkel és statisztikákkal. A kisállat, az XP-je és minden, " +
						"amit felold, a Vault Peté marad; a Hearth csak a helyet adja.",
				},
				excalidraw: {
					name: "Excalidraw",
					desc:
						"A Beágyazás kártyák élőben jelenítik meg az Excalidraw-rajzokat, az „Új rajz” " +
						"művelet pedig az Excalidraw saját parancsával hoz létre egyet.",
				},
				bases: {
					name: "Bases",
					desc: "A Beágyazás kártyák egy Bases (.base) nézetet is mutathatnak a táblán.",
				},
				canvas: {
					name: "Canvas",
					desc: "A Beágyazás kártyák vásznat is mutathatnak, interaktívan és széltől szélig.",
				},
				dailyNotes: {
					name: "Napi jegyzetek",
					desc:
						"A Napi jegyzet, a Mininaptár és a Széfstatisztika kártya a mai " +
						"jegyzetet a Napi jegyzetek bővítmény saját mappája, dátumformátuma és sablonja alapján keresi meg.",
				},
				bookmarks: {
					name: "Könyvjelzők",
					desc: "A Könyvjelzők kártya listázza az Obsidian-könyvjelzőidet, csoportokkal együtt.",
				},
				globalSearch: {
					name: "Keresés",
					desc:
						"Átadja a lekérdezést az Obsidian saját keresőpaneljének, ha a " +
						"teljes találati listát kéred.",
				},
				fileExplorer: {
					name: "Fájlkezelő",
					desc: "Ez működteti a „Megjelenítés a fájlkezelőben” műveletet a Hearth keresési találatainál.",
				},
				workspaces: {
					name: "Munkaterületek",
					desc: "Egy tábla megnyitáskor átválthat egy mentett munkaterületre.",
				},
				audioRecorder: {
					name: "Hangrögzítő",
					desc:
						"A mobilos „Hangfelvétel” műveletgomb az Obsidian saját " +
						"hangrögzítőjét indítja és állítja le.",
				},
				leafViews: {
					name: "Bármely bővítmény oldalpanellel",
					desc:
						"A Bővítménynézet kártya egy másik bővítmény regisztrált nézetét jeleníti meg — " +
						"naptárakat, kanban táblákat, vázlatokat, címkepaneleket — közvetlenül egy kártyán belül. " +
						"Ami telepítve van, az megjelenik a kártya nézetválasztójában.",
				},
				jira: {
					name: "Jira",
					desc:
						"A Jira kártyák a Jira Cloud vagy Server példányodból kérik le a jegyeket " +
						"annak REST API-ján keresztül, a kártyán megadott hitelesítő adatokkal.",
				},
				rss: {
					name: "RSS- és Atom-hírcsatornák",
					desc: "Az RSS kártyák bármely RSS 2.0 vagy Atom hírcsatornát lekérnek és feldolgoznak, amit megadsz nekik.",
				},
				ics: {
					name: "iCalendar-hírcsatornák",
					desc:
						"A Mininaptár kártyák feliratkozhatnak külső ICS/webcal naptárakra — " +
						"Google, iCloud, Fastmail, Nextcloud és társaik.",
				},
				currency: {
					name: "Árfolyamok",
					desc:
						"A Számológép kártya és a keresősáv az EKB saját napi " +
						"referencia-árfolyamaival vált át pénznemeket, amelyeket egyenesen az Európai " +
						"Központi Banktól kér le; a Frankfurter tükröt csak akkor kérdezi, ha ez nem sikerül.",
				},
				markets: {
					name: "Tőzsdei árfolyamok",
					desc: "A Piacok kártyák ingyenes, kulcs nélküli forrásokból olvassák az árfolyamokat: a Yahoo Finance-ból a világ legtöbb tőzsdéjére, a devizákra és a kriptovalutákra; a Tencentből a sanghaji, sencseni, pekingi és hongkongi jegyzésekre; az Eastmoney-ból a kínai tőzsdén kívüli alapokra; a CoinGeckóból az érmékre; és az EKB-ból a Frankfurteren át a devizapárokra. Egyik sem hivatalos API, ezért ha az egyik forrás nem válaszol, a kártya egy másikra vált. Csak a kártyáidon szereplő szimbólumokat küldi el.",
				},
				weather: {
					name: "Időjárás-előrejelzés",
					desc:
						"Az Időjárás kártyák — és az élő időjárás-égbolt háttér — az Open-Meteóról kérik le " +
						"az időjárást: ingyenes, kulcs nélküli, fiók sem kell. Csak az általad választott " +
						"koordináták kerülnek elküldésre, az egy állapotra rögzített égbolthoz pedig " +
						"egyáltalán nem kell helyszín.",
				},
				tension: {
					name: "Világfeszültség",
					desc:
						"A Világfeszültség kártyák a Kagi News World Tension indexét olvassák — egy nyelvi " +
						"modell 0–100-as értékelését a nap világhíreiről — a kite.kagi.com-ról: " +
						"ingyenes, kulcs nélküli, fiók sem kell. Rólad vagy a széfedről semmi nem kerül elküldésre.",
				},
				webSearch: {
					name: "Webes keresés",
					desc:
						"A keresősáv gombja a DuckDuckGo-nak is elküldheti a lekérdezést " +
						"jegyzet létrehozása helyett. A Keresés → Keresősáv alatt állíthatod át.",
				},
			},
		},
		tasks: {
			heading: "Tasks / TaskNotes",
			headingDesc:
				"A Feladatok kártyák által TaskNotes módban olvasott mezőnevek. A TaskNotes nem ad " +
				"stabil API-t más bővítményeknek, ezért ez közvetlenül a tulajdonságait olvassa " +
				"— igazítsd ezeket ahhoz, amire a TaskNotes saját beállításai leképezik őket " +
				"(az alábbi alapértékek a TaskNotes saját alapértékei).",
			statusField: "Állapot mező",
			statusFieldDesc: "A feladat állapotához olvasott tulajdonság.",
			dueField: "Esedékesség mező",
			dueFieldDesc: "A feladat esedékességi dátumához olvasott tulajdonság.",
			priorityField: "Prioritás mező",
			priorityFieldDesc:
				"A feladat prioritásjelzőjéhez olvasott tulajdonság.",
			doneValue: "„Kész” állapotérték",
			doneValueDesc: "Az az állapotérték, amely egy TaskNotes-feladatot késznek jelöl.",
			fieldsEnable: "Feladatmezők testreszabása",
			fieldsEnableDesc:
				"A Feladatok kártyák rögzített metaadatai helyett saját magad által megadott mezőket " +
				"mutat — bármely tulajdonságot vagy bármit, amit a Hearth olvas, tetszés szerint elnevezve, " +
				"színezve és sorba rendezve. Alapból ki van kapcsolva, és a feladatok " +
				"megtartják a szokásos kinézetüket, amíg be nem kapcsolod. Bekapcsoláskor " +
				"tiszta lappal indul: a feladatok csak az általad hozzáadott mezőket mutatják.",
			fields: "Feladaton megjelenő mezők",
			fieldsDesc:
				"A mezők, amelyeket minden Feladatok kártya mutat. Egy-egy kártya ehelyett saját mezőket " +
				"is megadhat a kártya beállításaiban.",
		},
		fileIcons: {
			heading: "Fájlikonok / Iconic / Iconize",
			headingDesc:
				"Az Iconic vagy Iconize bővítménnyel beállított fájlonkénti ikonok használata " +
				"mindenhol, ahol a Hearth fájlt mutat — Legutóbbiak, Kedvencek, mentett " +
				"keresések és a keresősáv. A Lucide ikonok és az emojik megjelennek; " +
				"a letöltött ikoncsomagból származó ikont használó fájlok a Hearth saját " +
				"fájltípus-ikonját kapják.",
			enable: "Ikonok használata az Iconicból / Iconize-ból",
			enableDesc:
				"Kikapcsolva minden fájl a Hearth fájltípus-ikonját kapja, mindkét bővítményt figyelmen kívül hagyva.",
			enableDescNoPlugin:
				"Sem az Iconic, sem az Iconize nincs most bekapcsolva, így minden fájl " +
				"a Hearth fájltípus-ikonját mutatja, hacsak a lenti tulajdonság-opció " +
				"nincs bekapcsolva. Ez maradhat bekapcsolva — amint valamelyiket " +
				"telepíted, érvénybe lép.",
			property: "Iconize tulajdonság",
			propertyDesc:
				"A tulajdonság, amelyben az Iconize a jegyzet ikonját tárolja, ha az ikont " +
				"tulajdonságon át, nem a menüjéből állítod be. Vesszővel elválasztott lista is " +
				"megadható, így egy másik bővítmény által írt tulajdonság is hozzáadható " +
				"utána. Igazítsd az Iconize saját beállításához, ha átnevezted " +
				"(az alapértéke „icon”).",
			frontmatterWithoutPlugin: "Tulajdonságbeli ikonok olvasása ikonbővítmény nélkül",
			frontmatterWithoutPluginDesc:
				"A jegyzet tulajdonságaiban megadott ikon megjelenítése akkor is, ha sem az Iconic, " +
				"sem az Iconize nincs telepítve — hasznos, ha egy másik bővítmény (Notebook " +
				"Navigator, Pretty Properties, AutoIcon) vagy te magad írod bele. " +
				"Alapból ki van kapcsolva: az „icon” gyakori tulajdonságnév, és egy széf, " +
				"amely másra használja, azt látná, hogy ezek az értékek ikonként " +
				"jelennek meg. Csak az emojik és az Obsidian által ismert ikonazonosítók jelennek meg; minden " +
				"más a Hearth fájltípus-ikonját kapja.",
		},
		frontMatterTitle: {
			heading: "Front Matter Title",
			headingDesc:
				"A jegyzetek úgy jelennek meg, ahogy a fájlkezelőben, ha a Front Matter Title " +
				"bővítmény címet ad nekik: a Mappa kártyák és a mappaböngésző " +
				"minden jegyzetet ezzel a címmel listáznak a fájlnév helyett. A " +
				"bővítmény saját fájlkezelő-beállítását követi — amíg annak fájlkezelő-funkciója ki van kapcsolva, " +
				"a fájlnevek jelennek meg.",
			enable: "Címek használata a Front Matter Title-ből",
			enableDesc: "Kikapcsolva minden jegyzet a fájlnevével jelenik meg, a bővítményt figyelmen kívül hagyva.",
			enableDescNoPlugin:
				"A Front Matter Title most nincs bekapcsolva, így a jegyzetek a " +
				"fájlnevükkel jelennek meg. Ez maradhat bekapcsolva — amint a " +
				"bővítményt telepíted, érvénybe lép.",
		},
		operon: {
			heading: "Operon",
			headingDesc:
				"Feladatok, táblák, napirendek és a futó időzítő olvasása az Operon " +
				"bővítményből, annak saját fejlesztői API-ján át — hogy mi számít feladatnak, azt " +
				"továbbra is az Operon határozza meg, a Hearth csak megjeleníti, amit visszaad.",
			enable: "Kapcsolódás az Operonhoz",
			enableDesc:
				"A kikapcsolás vészfék: az Operon kártyák nem olvasnak, és a Hearth soha nem " +
				"kér hozzáférést az Operontól. Semmilyen kérés nem megy ki, amíg nincs Operon kártya " +
				"egy táblán.",
			status: "Kapcsolat",
			statusAbsent: "Az Operon nincs telepítve vagy bekapcsolva.",
			statusUnsupported:
				"Az Operon fejlesztői API-ja csak asztali gépen érhető el, és Obsidian 1.12.2 vagy újabb kell hozzá.",
			statusBooting: "Az Operon fut, de még indul.",
			statusPending:
				"Jóváhagyásra vár. Nyisd meg a Beállítások → Operon → Core → General → " +
				"Developer API Integrations menüt, és hagyd jóvá a Hearth-öt.",
			statusSuspended:
				"A hozzáférés fel van függesztve. Nézd át a Hearth függőben lévő jogosultságait az Operon " +
				"Developer API Integrations részében.",
			statusRevoked:
				"A hozzáférést visszavonták. Add meg újra az Operon Developer API Integrations részében.",
			statusReady: "Kapcsolódva — az Operon kártyák olvashatják a feladatokat.",
			statusIdle: "Még nincs kapcsolat. Adj hozzá egy Operon kártyát a munkamenet megnyitásához.",
			statusOff: "Az integráció ki van kapcsolva, így a Hearth semmit nem olvas az Operonból.",
			statusError: "Az Operon elutasította a kapcsolatot.",
			detail: "Az Operon jelentése",
			install: "Operon megnyitása a közösségi bővítmények között",
			writes: "Módosítások engedélyezése",
			writesDesc:
				"A tábla kártyán húzással másik állapotba teheted a feladatot, és " +
				"megjelenik egy „+” új feladat létrehozásához. Hogy hová kerül az új feladat, és " +
				"hogy egy áthelyezés megengedett-e, azt az Operon dönti el; a Hearth csak kér. Bekapcsolásával bővül, " +
				"amit a Hearth kér, ezért újra jóvá kell hagynod az Operon " +
				"Developer API Integrations részében. Kikapcsolva a Hearth csak olvasni tud.",
			writesPending:
				"Az olvasás működik, de a módosítási jogosultságokat még nem adtad meg — " +
				"hagyd jóvá újra a Hearth-öt az Operon Developer API Integrations részében. Addig " +
				"a kártyák csak olvashatók.",
			capabilities: "Kért hozzáférés",
			capabilitiesDesc:
				"A Hearth mindet egyszerre kéri, mert az Operon nem nyit " +
				"részben jóváhagyott munkamenetet. Csak olvasás, hacsak a „Módosítások engedélyezése” nincs bekapcsolva, ami " +
				"hozzáadja a feladat-áthelyezési és feladat-létrehozási jogosultságokat.",
			missing: (names: string) => `Még nincs megadva: ${names}`,
			recheck: "Újraellenőrzés",
			recheckDesc:
				"A kapcsolat újranyitása az Operon jóváhagyása, visszavonása vagy újratöltése után.",
			recheckAction: "Ellenőrzés most",
		},
		filters: {
			heading: "Szűrőgombok",
			headingDesc:
				"A szűrőgombokat a széfedben lévő fájltípusokból ismeri fel automatikusan. Rejtsd el, " +
				"amelyikre nincs szükséged, és döntsd el, hogy az elrejtés a találatokból is kiveszi-e az adott típust.",
			strict: "Keresés csak a látható típusokban",
			strictDesc:
				"Kikapcsolva: a szűrőgomb elrejtése csak a sorból veszi ki, a keresés továbbra is minden " +
				"típust megtalál. Bekapcsolva: a találatok a látható szűrőgombok típusaira korlátozódnak — minden gomb " +
				"kiválasztottnak számít, így egy kikapcsolása tovább szűkíti a keresést.",
		},
		dashboard: {
			heading: "Tábla",
			headingDesc:
				"A kártyarács méretezése és átlátszósága. Magukat a kártyákat a táblán adhatod hozzá és állíthatod be.",
			fitToPage: "Igazítás az oldalhoz",
			fitToPageDesc:
				"A tábla egy képernyőn marad görgetés helyett.",
			spacing: "Térköz",
			spacingDesc:
				"Mekkora helyet hagy a tábla a kártyák körül és az oldal " +
				"szélein.",
			spacingOptions: {
				roomy: "Tágas",
				compact: "Tömör",
				flush: "Hézagmentes",
			},
			arrangeButtonVisibility: "Elrendezés gomb láthatósága",
			arrangeButtonVisibilityDesc:
				"Az elrendezés/szerkesztés gomb mindig látható legyen, vagy csak akkor jelenjen meg, ha a területe fölé viszed az egeret.",
			dashboardSwitcherVisibility: "Táblaváltó láthatósága",
			dashboardSwitcherVisibilityDesc:
				"A bal felső táblagombok mindig láthatók legyenek, vagy csak akkor jelenjenek meg, ha a területük fölé viszed az egeret.",
			visibilityOptions: {
				always: "Mindig látható",
				hover: "Megjelenítés rámutatáskor",
			},
			cardOpacity: "Kártya átlátszatlansága",
			cardOpacityDesc:
				"Áttetsző kártyahátterek, hogy átlátsszon a tábla háttere.",
			cardBlur: "Kártya elmosása",
			cardBlurDesc:
				"Matt üveg hatású elmosás az áttetsző kártyák mögött. Csak 100% alatti kártya-átlátszatlanságnál látszik. 0 = ki.",
			cardRadius: "Kártya sarokkerekítése",
			cardRadiusDesc:
				"Mennyire kerekek a kártyák sarkai, pixelben. Az alapérték 14; kisebb értéknél élesebbek a sarkok.",
			cardBorderWidth: "Kártyakeret",
			cardBorderWidthDesc:
				"A kártyakeret és a fejléc elválasztóvonalának vastagsága, pixelben. 0 elrejti a keretet.",
			cardSurfaceExpressive:
				"Az Expressive kártyák átlátszatlan, tónusos felületen állnak nagy, lekerekített sarkokkal, így az átlátszatlanság, az elmosás, a sarokkerekítés és a keret csak a Classic kártyákra vonatkozik.",
			cardDesign: "Dizájn",
			cardDesignDesc:
				"Hogyan rajzolódik ki a Hearth: Classic vagy Material 3 Expressive — tónusos tárolók a kiemelőszínedben, kapszulák és lágy formák, vastagabb betűk. Az Expressive a Hearth teljes felületére kiterjed: a kártyákra, a tábla gombjaira, minden párbeszédablakra és menüre, és erre a beállításpanelre is. Egy tábla vagy egy kártya ettől függetlenül dönthet saját magáról; a saját tartalmat mutató kártyák (jegyzetek, beágyazások, weboldalak) a tartalmukat változatlanul hagyják, és csak az Expressive keretet kapják meg.",
			designClassicDesc: "Visszafogott felületek és vékony keretek — a Hearth, ahogy mindig is kinézett.",
			designExpressiveDesc: "Material 3 Expressive mindenhol: tónusos színek a kiemelőszínedből, kapszulák és lágy formák, félkövér betűk.",
			designInUse: "Használatban",
			cards: "Kártyák",
			cardsDesc:
				"A kártyákat magán a táblán adhatod hozzá és állíthatod be: nyisd meg a kezdőnézetet, " +
				"kattints az Elrendezés gombra, majd használd a Kártya hozzáadása, a Tábla beállításai és az egyes kártyák " +
				"beállítások gombját.",
		},
		layout: {
			heading: "Importálás / exportálás",
			headingDesc:
				"Ossz meg egy táblát, vagy ments el biztonsági másolatként a teljes beállításodat JSON-fájlként.",
			exportDashboard: "Ez a tábla exportálása",
			exportDashboardDesc:
				"A jelenlegi tábla mentése fájlba, amelyet mások importálhatnak. Minden, ami a kinézetét meghatározza, vele megy, és eldöntheted, hogy a háttérképét is belefoglalod-e.",
			exportDashboardButton: "Tábla exportálása…",
			importAny: "Importálás",
			importAnyDesc:
				"Hearth-fájl megnyitása — egy tábla, egy elrendezés vagy egy teljes biztonsági másolat. Mielőtt bármi változna, megmutatja, mi van benne, és egy önálló tábla a sajátjaid mellé kerül, nem cserél le semmit.",
			export: "Elrendezés exportálása",
			exportDesc:
				"Az összes tábla, valamint a rács- és elrendezés-beállítások letöltése JSON-fájlként.",
			exportButton: "Fájl exportálása",
			exportMobileTooltip:
				"Mobilon a fájl a széfed gyökérmappájába kerül.",
			importButton: "Fájl importálása",
			exportSettings: "Beállítások exportálása",
			exportSettingsDesc:
				"Az összes Hearth-beállítás letöltése — a teljes elrendezés, valamint a fejléc, a háttér, " +
				"a viselkedés, a megjelenés és a TaskNotes beállításai — JSON biztonsági másolatként.",
		},
	},

	// ---- Card settings editor ------------------------------------------
	editors: {
		music: {
			source: "Forrás",
			sourceDesc: "Honnan veszi a kártya a zenét.",
			sources: {
				folder: "Széfmappa",
				list: "Széffájlok (lista)",
				stereo: "Stereo (Navidrome/Subsonic)",
			},
			folder: "Mappa",
			folderDesc: "A mappa minden hangfájlja zeneszám lesz.",
			folderPlaceholder: "Music/Albums",
			pickFolder: "Mappa kiválasztása",
			includeSubfolders: "Almappákkal együtt",
			includeSubfoldersDesc: "Az ezen belüli mappákból is vegyen zeneszámokat.",
			albums: "Albumok megjelenítése",
			albumsDesc:
				"Az almappák megnyitható albumokként jelennek meg, egyetlen, minden zeneszámot tartalmazó lejátszási sor " +
				"helyett. Egy album megnyitása mutatja a zeneszámait; ha kiválasztasz egyet, az album szólal meg.",
			found: (count: number) => `${count} zeneszám található`,
			noTracks: "Még nincs zeneszám — adj hozzá egyet lent.",
			addTrack: "Zeneszám hozzáadása",
			pickTrack: "Hangfájl kiválasztása",
			missingTrack: "Ez a fájl már nincs a széfben",
			remove: "Eltávolítás",
			playbackHeading: "Lejátszás",
			look: "Most szól stílus",
			lookDesc: "Hogyan rajzolja ki a kártya az éppen szóló zenét.",
			looks: { plain: "Klasszikus", medium: "Közepes", cover: "Teljes borító", panel: "Nagy borító" },
			showQueue: "Lejátszási sor megjelenítése",
			showQueueDesc: "A zeneszámok listája a vezérlők alatt.",
			stereoHeading: "Stereo bővítmény",
			stereoMissing:
				"A Stereo nincs telepítve. Add hozzá a közösségi bővítményböngészőből, " +
				"majd válaszd ki újra ezt a forrást.",
			stereoUnconfigured:
				"A Stereo telepítve van, de még nincs szervere — add meg a Navidrome vagy " +
				"Subsonic címedet a beállításaiban.",
			stereoReady:
				"Kapcsolódva a Stereóhoz. Tegyél zenét a Stereo lejátszási sorába, és ez a kártya vezérli, " +
				"mi szól.",
			openStereo: "Stereo megnyitása",
			browsePlugins: "Beállítások megnyitása",
		},
		title: "Kártyabeállítások",
		/** Shown as the tooltip on tile icon fields (launchpad, templater). */
		iconHelp:
			"Adj meg egy Lucide ikonazonosítót (pl. „home”, „star”, „calendar”) — böngészd őket itt: " +
			"lucide.dev/icons. Megadhatsz egy képútvonalat is a széfből (pl. " +
			"Attachments/icon.png), hogy a saját képed legyen az ikon.",
		/** Tabs across the top of the card settings modal. */
		tabs: {
			content: "Tartalom",
			style: "Stílus",
			layout: "Elrendezés",
		},
		type: "Típus",
		typeDesc: "Mit mutat ez a kártya.",
		cardTitle: "Cím",
		cardTitleDesc:
			"A kártya fejlécében jelenik meg. Hagyd üresen a fejléc nélküli kártyához.",
		cardTitlePlaceholder: "Cím",
		mobile: {
			heading: "Keskeny táblán",
			hidden: "Elrejtés",
			hiddenDesc:
				"A kártya kimarad, amikor a tábla egy oszlopba rendeződik. Azoknál a kártyáknál, amelyeknek szélesség kell az értelmezhetőséghez — egy széles táblázat, egy táblanézet —, az elrejtés jobb, mint az összenyomás.",
			collapsed: "Összecsukva indul",
			collapsedDesc:
				"Csak a kártya címsora látszik, és a kártya akkor épül fel, amikor rákoppintva kinyitod. Egy kártya, amelyet senki nem nyit meg, egy sort foglal, és semmit nem futtat.",
			height: "Magasság",
			heightDesc:
				"Magasság pixelben egymás alá rendezett nézetben. Üresen hagyva a kártya megtartja a saját magasságát, korlátozva, hogy egy magas kártya egymagában ne tölthesse ki a képernyőt.",
			order: "Pozíció",
			orderDesc:
				"Hányadik helyre kerül ez a kártya a sorban, 0-tól számolva. Üresen hagyva a tábla olvasási sorrendjét követi — fentről lefelé, balról jobbra.",
			autoPlaceholder: "Automatikus",
		},
		resetSize: "Alapméret visszaállítása",
		removeCard: "Kártya eltávolítása",
		removeCardTitle: "Eltávolítod a kártyát?",
		removeCardMessage: (name: string) => `Eltávolítod ${az(name)} „${name}” kártyát a tábláról?`,
		removeCardConfirm: "Eltávolítás",
		thisCard: "ez a kártya",
		done: "Kész",
		kinds: {
			music: "Zene",
			embed: "Beágyazás (jegyzet / kép / base)",
			slideshow: "Diavetítés",
			daily: "Napi jegyzet (ma)",
			periodic: "Időszakos jegyzet / napló",
			web: "Weboldal (iframe)",
			bookmarks: "Könyvjelzők",
			favorites: "Kedvencek",
			text: "Szöveg / gyorsjegyzet",
			recent: "Legutóbbi fájlok",
			"recent-modified": "Nemrég módosított",
			folder: "Mappa tartalma",
			links: "Hivatkozások / indítópult",
			templater: "Új jegyzet sablonból",
			clock: "Óra és üdvözlés",
			countdown: "Visszaszámláló",
			tasks: "Feladatok",
			calendar: "Mininaptár",
			schedule: "Naptár",
			stats: "Széfstatisztika",
			search: "Lekérdezés",
			searchbar: "Keresősáv",
			heatmap: "Aktivitási hőtérkép",
			calculator: "Számológép",
			dataview: "Dataview-lekérdezés",
			datacore: "Datacore-lekérdezés",
			rss: "RSS-hírcsatorna",
			jira: "Jira-szűrő",
			weather: "Időjárás",
			market: "Piacok",
			tension: "Világfeszültség",
			git: "Git",
			operon: "Operon",
			leaf: "Bővítménynézet (béta)",
			taskchute: "TaskChute",
			pet: "Kisállat",
			vaultpet: "Vault Pet",
		},
		linkTypes: {
			note: "Jegyzet",
			url: "URL",
			command: "Parancs",
			folder: "Mappa",
		},
		embed: {
		section: "Szakasz",
		sectionDesc:
			"A jegyzetnek csak egy része jelenik meg: egy címsor (mindazzal, ami alatta van) vagy egyetlen blokk. Hagyd üresen a teljes jegyzethez.",
		sectionPlaceholder: "#Címsor vagy #^blokk-azonosító",
		sectionPick: "Címsor vagy blokk kiválasztása",
		sectionPickerPlaceholder: "Válassz egy címsort vagy blokkot ebből a jegyzetből",
		sectionMissing: (section: string) =>
			`Ebben a jegyzetben nincs „${section}” — válassz másik címsort vagy blokkot.`,
		sectionHeading: "Szakaszcímsor megjelenítése",
		sectionHeadingDesc:
			"A szakasz saját címsora is megjelenik a kártyán belül. Kapcsold ki, ha a kártya címe már elárulja, mit mutat.",
		sectionReadOnly:
			"A szakasz csak olvasható módban jelenik meg — a jelölőnégyzetei továbbra is kipipálhatók a jegyzetben. Töröld a szakaszt, ha a kártyán szerkesztenéd a jegyzetet.",
			file: "Beágyazandó fájl",
			fileDesc: "Egy jegyzet, kép, vászon vagy .base fájl a széfedben.",
			filePlaceholder: "A beágyazandó fájl útvonala",
			pickFile: "Fájl kiválasztása",
			baseView: "Base nézet",
			baseViewDesc: "Válassz nézetet ebből a .base fájlból, vagy használd az alapnézetet.",
			baseViewDefault: "Alapnézet",
			baseViewFileMissing: "A kiválasztott .base fájl nem található.",
			baseViewLoadError: "Nem sikerült beolvasni a .base fájl nézeteit. Az alapnézet lesz használva.",
			baseViewNoViews: "Ebben a .base fájlban nincs elnevezett nézet. Az alapnézet lesz használva.",
			baseViewUnsupported: (count: number) =>
				`${count} nem támogatott wikilink-karaktereket tartalmazó nézet elrejtve.`,
			zoom: "Nagyítás",
			zoomDesc:
				"A beágyazott tartalom méretezése. Az ablak bezárásakor lép érvénybe.",
			zoomImageDesc:
				"A kép nagyítása azon a kereten belül, amelyhez igazították — egy " +
				"levágott kép nagyítása tovább vágja. Az ablak bezárásakor lép érvénybe.",
			imageFit: "Képillesztés",
			imageFitDesc:
				"Hogyan tölti ki a kép a kártyát. Az első kivételével minden mód " +
				"a teljes kártyát adja neki, széltől szélig.",
			imageFits: {
				natural: "Eredeti méret",
				contain: "A teljes kép beillesztése",
				cover: "A kártya kitöltése (vágással)",
				stretch: "Nyújtás a kártyára",
				width: "Szélességhez igazítás (görgetéssel)",
			},
			imagePosition: "Kép pozíciója",
			imagePositionDesc: "Hol helyezkedik el a kép a kártyán.",
			imagePositionCropDesc: "A kép melyik részét tartja meg a vágás.",
			imagePositions: {
				"top-left": "Bal felül",
				top: "Felül",
				"top-right": "Jobb felül",
				left: "Balra",
				center: "Középen",
				right: "Jobbra",
				"bottom-left": "Bal alul",
				bottom: "Alul",
				"bottom-right": "Jobb alul",
			},
			editable: "Szerkeszthető",
			editableDesc:
				"A beágyazott jegyzet szövegének helyben szerkesztése (csak Markdown-jegyzeteknél).",
			livePreview: "Élő előnézet",
			livePreviewDesc:
				"Szerkesztés az Obsidian saját Élő előnézet szerkesztőjében a sima " +
				"nyers Markdown-mező helyett, így a formázás gépelés közben megjelenik. Kikapcsolva a " +
				"nyers Markdown-forrás látszik, dupla kattintásra szerkeszthető.",
			hideBaseHeader: "Base fejléc elrejtése",
			hideBaseHeaderDesc:
				"Beágyazott .base fájloknál elrejti a Bases nézet saját eszköztárát (nézetváltó és szűrő-/tulajdonság-vezérlők), így csak a találatok látszanak.",
			openButton: "Megnyitás gomb",
			openButtonDesc:
				"Egy gomb, amely saját fülön nyitja meg a beágyazott fájlt. Alapból ki van kapcsolva.",
		},
		slideshow: {
			source: "Diák forrása",
			sourceDesc:
				"Egy képenként összeválogatott lista, egy mappa összes képe vagy egy mappa összes jegyzete.",
			sourceList: "Képek listája",
			sourceFolder: "Egy mappa képei",
			sourceNotes: "Egy mappa jegyzetei",
			picturesHeading: "Képek",
			picturesEmpty: "Még nincs kép — adj hozzá egyet lent.",
			picturePlaceholder: "Kép útvonala",
			captionPlaceholder: "Képaláírás (nem kötelező)",
			pickPicture: "Kép kiválasztása",
			addPicture: "Kép hozzáadása",
			addFolderPictures: "Egy mappa képeinek hozzáadása",
			removePicture: "Kép eltávolítása",
			moveUp: "Feljebb",
			moveDown: "Lejjebb",
			folder: "Mappa",
			folderDesc: "A mappa minden képe megjelenik. Hagyd üresen a széf gyökeréhez.",
			folderPlaceholder: "Attachments/Photos",
			pickFolder: "Mappa kiválasztása",
			includeSubfolders: "Almappákkal együtt",
			includeSubfoldersDesc: "A mappa almappáiban lévő képek is megjelennek.",
			folderCount: (count: number) =>
				count === 1 ? "Jelenleg 1 kép található itt." : `Jelenleg ${count} kép található itt.`,
			notesFolder: "Jegyzetmappa",
			notesFolderDesc:
				"A mappa minden jegyzete megjelenik, oldalanként egy. Hagyd üresen a széf gyökeréhez.",
			notesCount: (count: number) =>
				count === 1 ? "Jelenleg 1 jegyzet található itt." : `Jelenleg ${count} jegyzet található itt.`,
			playbackHeading: "Lejátszás",
			order: "Sorrend",
			orderDesc: "A képek megjelenítési sorrendje.",
			orders: {
				manual: "Lista sorrendje",
				name: "Név (A → Z)",
				nameDesc: "Név (Z → A)",
				created: "Létrehozás dátuma (legrégebbi elöl)",
				createdDesc: "Létrehozás dátuma (legújabb elöl)",
				modified: "Módosítás dátuma (legrégebbi elöl)",
				modifiedDesc: "Módosítás dátuma (legújabb elöl)",
				random: "Véletlenszerű",
			},
			advance: "Képváltás",
			advanceDesc:
				"Mi lépteti tovább a kártyát: időzítő, a naptár, vagy csak a " +
				"vezérlők. A napi kártya a mai dátumból számolja ki a képét, így " +
				"egész nap ugyanaz marad, akárhányszor rajzolódik újra a tábla — és ez, valamint " +
				"a kézi kártya is megjegyzi, hol tartott.",
			advances: {
				timer: "Időzítővel",
				daily: "Naponta egyszer",
				manual: "Csak kézzel",
			},
			interval: "Másodperc képenként",
			intervalDesc:
				"Meddig látszik egy-egy kép. A 0 az első képen marad, és kikapcsolja a " +
				"váltogatást; energiatakarékos módban is szünetel.",
			intervalAria: "Ennyi másodpercig látszik egy-egy kép",
			days: "Nap képenként",
			daysDesc:
				"Hány napig marad egy kép, mielőtt a következő átveszi a helyét. " +
				"1 esetén éjfélkor vált; 7-tel a hét képét kapod.",
			daysAria: "Ennyi napig látszik egy-egy kép",
			transition: "Átmenet",
			transitionDesc: "Hogyan adja át egyik kép a helyét a következőnek.",
			transitions: {
				none: "Vágás (animáció nélkül)",
				fade: "Áttűnés",
				slide: "Csúsztatás",
				zoom: "Nagyítás",
			},
			transitionSpeed: "Átmenet hossza",
			transitionSpeedDesc: "Meddig tart az átmenet, ezredmásodpercben.",
			kenBurns: "Lassú nagyítás",
			kenBurnsDesc:
				"Lassú ráközelítés minden képre, amíg látszik (a „Ken Burns”-effektus).",
			displayHeading: "Megjelenítés",
			fit: "Illesztés",
			fitDesc: "Hogyan tölti ki egy-egy kép a kártyát.",
			fits: {
				cover: "A kártya kitöltése (vágással)",
				contain: "A teljes kép beillesztése",
			},
			controls: "Vezérlők",
			controlsDesc:
				"Előző / szünet / következő gombok és a pozíció megjelenítése rámutatáskor. Alapból be van kapcsolva.",
			caption: "Képaláírás",
			captionDesc:
				"Minden kép képaláírásának megjelenítése a képen, ennek hiányában a fájlnevéé.",
			pauseOnHover: "Szünet rámutatáskor",
			pauseOnHoverDesc: "Az aktuális kép marad, amíg a mutató a kártya fölött van.",
			openButton: "Megnyitás gomb",
			openButtonDesc:
				"Egy gomb, amely saját fülön nyitja meg az éppen látható képet. Alapból ki van kapcsolva.",
		},
		daily: {
			editable: "Szerkeszthető",
			editableDesc:
				"A mai jegyzet helyben szerkeszthető, nem csak olvasható. A széfbe ment.",
			openButton: "Megnyitás gomb",
			openButtonDesc: "Egy gomb, amely a szerkesztőben nyitja meg a mai jegyzetet.",
			info: "Napi jegyzetek",
			infoDesc:
				"A mai jegyzetet a Napi jegyzetek alapbővítmény dátumformátuma és mappája alapján keresi meg. A kártya szerkesztés közben élőben frissül.",
		},
		periodic: {
			source: "Forrás",
			sourceDesc: "Melyik bővítményből veszi a kártya a jegyzetét.",
			sources: {
				periodicNotes: "Periodic Notes",
				journals: "Journals",
			},
			journal: "Napló",
			journalDesc:
				"Melyik naplót követi ez a kártya. Mindig a napló " +
				"aktuális jegyzetét mutatja, így az időszak végén magától továbblép.",
			chooseJournal: "Válassz naplót",
			noJournals: "Még nincs napló",
			granularity: "Időszak",
			granularityDesc:
				"Melyik időszakos jegyzetet mutatja ez a kártya. Mindig az aktuálisat, így " +
				"a kártya az időszak végén magától továbblép.",
			granularities: {
				day: "Napi",
				week: "Heti",
				month: "Havi",
				quarter: "Negyedéves",
				year: "Éves",
			},
			editable: "Szerkeszthető",
			editableDesc:
				"A jegyzet helyben szerkeszthető, nem csak olvasható. A széfbe ment.",
			openButton: "Megnyitás gomb",
			openButtonDesc: "Egy gomb, amely a szerkesztőben nyitja meg a jegyzetet.",
			info: "Periodic Notes",
			infoDesc:
				"A jegyzetet a Periodic Notes bővítmény saját mappája, dátumformátuma " +
				"és sablonja alapján keresi meg, a hiányzót pedig maga a Periodic Notes " +
				"hozza létre. A kártya szerkesztés közben élőben frissül.",
			missingDesc:
				"Ehhez a kártyához a Periodic Notes közösségi bővítmény kell. Telepítsd és kapcsold be, " +
				"majd kapcsold be benne a kívánt jegyzettípust.",
			journalsInfo: "Journals",
			journalsInfoDesc:
				"A jegyzetet a napló saját mappája, névsablonja és " +
				"jegyzetsablonja alapján keresi meg, a hiányzót pedig maga a Journals hozza létre — " +
				"a kérdésekkel együtt. A kártya szerkesztés közben élőben frissül.",
			journalsMissingDesc:
				"Ehhez a kártyához a Journals közösségi bővítmény kell. Telepítsd és kapcsold be, " +
				"majd hozz létre egy naplót, amelyet itt követhetsz.",
		},
		web: {
			url: "URL",
			urlPlaceholder: "https://example.com",
			trusted: "Megbízható oldal",
			trustedDesc:
				"Azonos eredetű hozzáférést ad az oldalnak (sütik, tárhely). Csak " +
				"megbízható oldalaknál kapcsold be: lazít az iframe sandboxán.",
			autoRefresh: "Automatikus frissítés",
			autoRefreshDesc:
				"A kártya N másodpercenként újrarajzolódik, hogy átvegye a változásokat. 0 = ki.",
			refreshIntervalAria: "Frissítési időköz másodpercben",
		},
		recent: {
			display: "Megjelenítés",
			displayDesc: "Tömör sorlista, vagy csempékből álló rács, a név fölött az ikonnal.",
			displayList: "Lista",
			displayTiles: "Csempék",
			titleAdvanced: "Speciális",
			titleAdvancedDesc:
				"A jegyzetek nevét egy tulajdonság adja a fájlnév helyett: aliasok, " +
				"vagy egy cím, amelyet a széfed erre a célra tárol. Az ilyen tulajdonság nélküli " +
				"jegyzetek a fájlnevükön maradnak. Kikapcsolva a fájlnevek látszanak.",
			titleProperty: "Cím tulajdonságból",
			titlePropertyDesc:
				"Egy tulajdonság, amelynek első nem üres értéke adja a jegyzet nevét. A neveket " +
				"kis- és nagybetűtől függetlenül egyezteti; a tulajdonság nélküli jegyzet a fájlnevén szerepel.",
			titlePropertyPlaceholder: "aliases",
			fit: "Igazítás a kártya magasságához",
			fitDesc:
				"Annyi fájlt listáz, amennyi a kártya magasságába belefér, rögzített " +
				"szám helyett. A kártya átméretezése megváltoztatja, hány látszik.",
			count: "Fájlok száma",
			countDesc: (max: number) =>
				`Hány nemrég megnyitott fájlt listázzon: legfeljebb ${max}, ennyire ` +
				`nyúlik vissza a Hearth legutóbbi fájljainak előzménye.`,
			types: "Fájltípusok",
			typesDesc: "Csak a kiválasztott típusú fájlokat listázza. Bármilyen kombináció választható; ha egyik sincs kiválasztva, minden típus látszik.",
		},
		recentModified: {
			display: "Megjelenítés",
			displayDesc: "Tömör sorlista, vagy csempékből álló rács, a név fölött az ikonnal.",
			displayList: "Lista",
			displayTiles: "Csempék",
			titleAdvanced: "Speciális",
			titleAdvancedDesc:
				"A jegyzetek nevét egy tulajdonság adja a fájlnév helyett: aliasok, " +
				"vagy egy cím, amelyet a széfed erre a célra tárol. Az ilyen tulajdonság nélküli " +
				"jegyzetek a fájlnevükön maradnak. Kikapcsolva a fájlnevek látszanak.",
			titleProperty: "Cím tulajdonságból",
			titlePropertyDesc:
				"Egy tulajdonság, amelynek első nem üres értéke adja a jegyzet nevét. A neveket " +
				"kis- és nagybetűtől függetlenül egyezteti; a tulajdonság nélküli jegyzet a fájlnevén szerepel.",
			titlePropertyPlaceholder: "aliases",
			fit: "Igazítás a kártya magasságához",
			fitDesc:
				"Annyi fájlt listáz, amennyi a kártya magasságába belefér, rögzített " +
				"szám helyett. A kártya átméretezése megváltoztatja, hány látszik.",
			count: "Fájlok száma",
			countDesc: (max: number) =>
				`Hány nemrég módosított fájlt listázzon: legfeljebb ${max}.`,
			types: "Fájltípusok",
			typesDesc: "Csak a kiválasztott típusú fájlokat listázza. Bármilyen kombináció választható; ha egyik sincs kiválasztva, minden típus látszik.",
		},
		bookmarks: {
			heading: "Mappa-könyvjelzők",
			folderTarget: "Mappa-könyvjelző megnyitása",
			folderTargetDesc:
				"A Hearth mappaböngészőjében, vagy az Obsidian saját fájlkezelőjében " +
				"az oldalsávon.",
		},
		folder: {
			folder: "Mappa",
			folderDesc: "A mappa, amelyet ez a kártya listáz. Hagyd üresen a széf gyökeréhez.",
			folderPlaceholder: "Projects/2026",
			pickFolder: "Mappa kiválasztása",
			sort: "Sorrend",
			sortDesc:
				"Hogyan legyen rendezve a tartalom. A Hearth saját sorrendjeinél a mappák " +
				"állnak elöl, név szerint rendezve, ahogy a fájlkezelőben.",
			sorts: {
				explorer: "Ugyanaz, mint a fájlkezelőben",
				name: "Név (A–Z)",
				nameDesc: "Név (Z–A)",
				modified: "Módosítva (legújabb elöl)",
				modifiedAsc: "Módosítva (legrégebbi elöl)",
				created: "Létrehozva (legújabb elöl)",
				createdAsc: "Létrehozva (legrégebbi elöl)",
			},
			show: "Megjelenítés",
			showDesc: "A mappa tartalmából mit listázzon a kártya.",
			showAll: "Mappák és fájlok",
			showFolders: "Csak mappák",
			showFiles: "Csak fájlok",
			display: "Megjelenítés",
			displayDesc: "Sorlista, vagy ikoncsempékből álló rács.",
			displayList: "Lista",
			displayTiles: "Csempék",
			count: "Elemek száma",
			countDesc:
				"Hány elemet listázzon a kártya, mielőtt jelzi, mennyi maradt még. Az általa " +
				"megnyitott böngészőnek nincs korlátja.",
			counts: "Elemszámok",
			countsDesc: "Mutassa, hány elem van az egyes almappákban.",
			navigate: "Almappa megnyitása",
			navigateDesc:
				"Párbeszédablakban, magában a kártyában (ilyenkor egy útvonalsor jelenik meg " +
				"rajta, amellyel visszaléphetsz, és ott marad, ahol hagytad), vagy " +
				"az Obsidian saját fájlkezelőjében az oldalsávon.",
			navigateModal: "A mappaböngészőben",
			navigateCard: "A kártyában",
			navigateExplorer: "A fájlkezelőben",
			browse: "Böngésző megnyitása a kártyáról",
			browseDesc:
				"A kártya üres részére (vagy a mappagombjára) kattintva a mappa " +
				"egy morzsamenüs böngészőben nyílik meg, ahol bármelyik mappába " +
				"beléphetsz.",
			browseIn: "Böngésző megnyitása",
			browseInDesc:
				"Párbeszédablakban a tábla fölött (egy gombbal, amely fülre helyezi át), " +
				"vagy rögtön egy saját fülön, ahol a mappa az egész oldalt kapja.",
			browseInModal: "Párbeszédablakban",
			browseInTab: "Új fülön",
			browserView: "Böngésző elrendezése",
			browserViewDesc:
				"Hogyan mutassa a böngésző a mappát, a kártyától függetlenül: sorlista, " +
				"vagy nagyobb csempék az egyes jegyzetek előnézetével.",
			preview: "Jegyzet-előnézetek",
			previewDesc: "A csempén megjelenik a jegyzet szövegének első néhány sora, a tulajdonságok nélkül.",
			previewSize: "Előnézeti szöveg mérete",
			previewSizeDesc: "Pixelben. Alapból kicsi, épp elég ahhoz, hogy felismerd a jegyzetet.",
			images: "Kép-előnézetek",
			imagesDesc:
				"A képek a saját csempéjükön látszanak, a jegyzet pedig az első " +
				"beágyazott képét mutatja borítóként. Csak a Teljes teljesítményszinten: egy " +
				"kép a teljes dekódolt fájl, amit a könnyebb szintek épp elkerülnének.",
		},
		calendar: {
			view: "Elrendezés",
			viewDesc: "A hónap rácsot mutat, a napirendlista a következő napokat listázza.",
			viewMonth: "Havi rács",
			viewAgenda: "Napirendlista",
			agendaDays: "Napok előre",
			agendaDaysDesc: "Hány napot listázzon a napirendlista, a mai naptól kezdve.",
			weekNumbers: "Hetek sorszáma",
			weekNumbersDesc: "ISO hétszám-oszlop a bal szélen.",
			heatmap: "Hőtérkép",
			heatmapDesc: "Minden nap színezése az aznapi jegyzetaktivitás szerint.",
			heatmapCounts: "Hőtérkép-számok",
			externalCalendars: "Külső naptárak",
			externalCalendarsDesc:
				"Feliratkozás ICS/iCal hírcsatornákra (Google, iCloud, Fastmail, Nextcloud…). Az események színes pöttyökként jelennek meg a rácson, és a napirendlistában is szerepelnek.",
			operonTasks: "Operon-feladatok megjelenítése",
			operonTasksDesc:
				"Megjelöli azokat a napokat, amelyeken Operon-feladat esedékes, és ezeket a " +
				"napirendlistában is felsorolja. Az Operon fejlesztői API-ján keresztül olvas, ezért az Operont " +
				"jóvá kell hagyni itt: Beállítások → Hearth → Integrációk. A csak ütemezett " +
				"(határidő nélküli) feladatok nem szerepelnek.",
			operonTaskColor: "Operon-feladatok színe",
			operonTaskColorDesc: "A feladatjelölők színe. Alapból a kiemelőszín.",
			sourceNamePlaceholder: "Név",
			sourceUrlPlaceholder: "ICS/iCal URL (https:// vagy webcal://)",
			sourceShow: "Naptár megjelenítése",
			sourceHide: "Naptár elrejtése",
			sourceRemove: "Naptár eltávolítása",
			addCalendar: "Naptár hozzáadása",
			refresh: "Frissítés gyakorisága",
			refreshDesc: "Milyen gyakran töltse le újra a naptárakat, percben. 0 esetén csak megnyitáskor.",
			eventNoteHeading: "Eseményjegyzetek",
			eventNoteDesc:
				"Az a jegyzet, amelyet az eseményablak „Jegyzet létrehozása” gombja készít. Úgy működik, mint egy Obsidian Web Clipper-sablon: név, mappa, típusos tulajdonságok és törzs, mindegyikben {{változók}} és szűrők használhatók.",
			eventNoteEnabled: "„Jegyzet létrehozása” megjelenítése",
			eventNoteEnabledDesc: "Jegyzetlétrehozó gomb az esemény részleteit mutató ablakban.",
			chipsHeading: "Bejegyzés részletei",
			chipsDesc:
				"Válaszd ki, mit mutasson a napirendlista minden bejegyzése a címe mellett. Kapcsold ki, amire nincs szükséged: keskeny kártyán a jelölők a címmel versengenek a helyért.",
			chipTime: "Időpont",
			chipTimeDesc: "A kezdés időpontja, vagy „Egész nap”.",
			chipSource: "Naptár neve",
			chipSourceDesc: "Melyik naptárból jön a bejegyzés. Csak akkor látszik, ha egynél több forrás van.",
			chipStatus: "Állapot",
			chipStatusDesc: "A feladat TaskNotes-állapota, pl. „Folyamatban”. Alapból ki van kapcsolva.",
			chipPriority: "Prioritás",
			chipPriorityDesc: "A feladat TaskNotes-prioritása, pl. „Magas”.",
			chipDue: "Esedékesség-jelölő",
			chipDueDesc: "Az „Esedékes” jelvény a határidős bejegyzéseken.",
			chipRecurring: "Ismétlődés-jelölő",
			chipRecurringDesc: "Az „Ismétlődik” jelvény az ismétlődő feladatokon.",
			chipTimeblock: "Időblokk-jelölő",
			chipTimeblockDesc: "Az „Időblokk” jelvény az időblokkokon.",
			checkboxHeading: "Jelölőnégyzetes feladatok",
			checkboxDesc:
				"A Markdown jelölőnégyzetes feladatokat (- [ ] …) a rájuk írt, Tasks formátumú dátumok szerint rajzolja a naptárra: 📅 határidő és ⏳ ütemezett. A dátum nélküli feladatok nem látszanak.",
			checkboxEnabled: "Jelölőnégyzetes feladatok használata",
			checkboxEnabledDesc: "A dátummal ellátott jelölőnégyzetes feladatok beolvasása a jegyzeteidből.",
			checkboxScheduled: "Ütemezett dátum",
			checkboxScheduledDesc: "A feladat a ⏳ ütemezett dátumánál jelenik meg.",
			checkboxDue: "Határidő",
			checkboxDueDesc: "A feladat a 📅 határidejénél jelenik meg.",
			checkboxCompletedDesc: "A kipipált feladatok áthúzva a naptáron maradnak.",
			checkboxCompleteDesc: "Minden feladaton jelölőnégyzet, amely a jegyzetében is kipipálja.",
			checkboxFolders: "Mappák",
			checkboxFoldersDesc: "Csak az ezekben a mappákban lévő jegyzeteket olvassa (vesszővel elválasztva). Üresen az egész széfet.",
			checkboxColor: "Szín",
			checkboxColorDesc: "A jelölőnégyzetes feladatok bejegyzéseinek színe.",
			taskNotesHeading: "TaskNotes",
			taskNotesDesc:
				"A TaskNotes használata eseményforrásként. A kártya azt mutatja, amit a TaskNotes saját naptára: ütemezett feladatokat, határidőket, ismétlődő előfordulásokat, időblokkokat és a TaskNotes-ban előfizetett naptárakat, a TaskNotes saját mezőneveivel, állapotaival és színeivel.",
			taskNotesMissing:
				"A TaskNotes nincs bekapcsolva ebben a széfben. Telepítsd és kapcsold be, hogy naptárforrásként használhasd.",
			taskNotesEnabled: "TaskNotes használata",
			taskNotesEnabledDesc: "A TaskNotes elemeinek megjelenítése ezen a naptáron.",
			tasksCard: "Feladatkártya",
			standaloneTasks: "Önálló források használata",
			missingTasksCard: "A feladatkártya nem érhető el",
			tasksCardRangeDesc: "A nem ismétlődő feladatok a kezdő vagy ütemezett dátumtól a határidőig látszanak. Órás tervezéshez adj meg két dátum-időt, vagy írj a sorfeladat elé 08:00–19:00 formát.",
			taskNotesDateRange: "Feladatok a teljes dátumtartományukon",
			taskNotesDateRangeDesc: "Ha az ütemezett feladatok és a határidők is látszanak, a nem ismétlődő feladatoknál a közöttük lévő összes napot megjelöli.",
			taskNotesScheduled: "Ütemezett feladatok",
			taskNotesScheduledDesc:
				"A feladatok az ütemezett dátumuknál, a becsült időtartamuknak megfelelő méretben.",
			taskNotesDue: "Határidők",
			taskNotesDueDesc: "A feladatok a határidejüknél.",
			taskNotesRecurring: "Ismétlődő feladatok",
			taskNotesRecurringDesc:
				"Az ismétlődő feladat minden előfordulása külön bejegyzést kap. Kikapcsolva csak a következő dátuma látszik.",
			taskNotesTimeblocks: "Időblokkok",
			taskNotesTimeblocksDesc: "A napi jegyzeteidbe írt időblokkok.",
			taskNotesFollows: (on: boolean) =>
				`A TaskNotes-ban ez jelenleg ${on ? "be" : "ki"} van kapcsolva.`,
			taskNotesFollowReset: "TaskNotes követése",
			taskNotesCompleted: "Befejezettek megjelenítése",
			taskNotesCompletedDesc: "A befejezett feladatok áthúzva a naptáron maradnak.",
			taskNotesArchived: "Archiváltak megjelenítése",
			taskNotesArchivedDesc: "A TaskNotes archiválási címkéjét viselő feladatok is szerepelnek.",
			taskNotesComplete: "Befejezés a naptárból",
			taskNotesCompleteDesc:
				"Minden feladaton befejezés-jelölő, amely pontosan azt írja vissza, amit a TaskNotes (ismétlődő feladatoknál előfordulásonként).",
			taskNotesSubscriptions: "TaskNotes-naptárak",
			taskNotesSubscriptionsDesc: (count: number) =>
				`A TaskNotes-ban előfizetett ${count} naptár megjelenítése is.`,
			taskNotesSubscriptionsNone: "A TaskNotes-ban nincs megjeleníthető naptár-előfizetés.",
			taskNotesSubLoaded: (count: number) =>
				`${count} esemény betöltve.`,
			taskNotesSubPending: "Még nincs betöltve: frissítsd lent.",
			taskNotesSubDisabled: "A TaskNotes-ban ki van kapcsolva.",
			taskNotesSubBlocked: "Nincs letöltve: a külső hívások ki vannak kapcsolva a Hearth beállításaiban.",
			taskNotesSubFailed: (reason: string) => `Nem sikerült betölteni: ${reason}`,
			taskNotesSubNotCalendar: "a válasz nem iCalendar hírcsatorna volt.",
			taskNotesSubMissingFile: "ez a fájl nincs a széfben.",
			taskNotesSubRefresh: "Naptárak frissítése",
			taskNotesColorBy: "Színezés alapja",
			taskNotesColorByDesc: "Honnan kapja a színét az egyes feladat.",
			taskNotesColorStatus: "TaskNotes-állapot",
			taskNotesColorPriority: "TaskNotes-prioritás",
			taskNotesColorFixed: "Egyetlen rögzített szín",
			taskNotesColor: "Feladatszín",
			taskNotesColorDesc: "A rögzített színhez, és ha a TaskNotes nem ad meg színt.",
			taskNotesDueColor: "Határidő színe",
			taskNotesDueColorDesc: "Opcionális külön szín a határidős bejegyzésekhez.",
			taskNotesTimeblockColor: "Időblokk színe",
			taskNotesTimeblockColorDesc: "A saját szín nélküli időblokkokhoz.",
		},
		schedule: {
			view: "Megnyitási nézet",
			viewDesc:
				"A nézet, amelyet a kártya a tábla megnyitásakor mutat. Magán a kártyán bármikor válthatsz nézetet.",
			views: "Elérhető nézetek",
			viewsDesc:
				"Mely nézeteket kínálja a kártya nézetváltója. Ha mind a négyet bekapcsolva hagyod, mindegyik egy kattintásra van; egyetlen nézetnél a váltó teljesen eltűnik.",
			toolbar: "Eszköztár",
			toolbarDesc:
				"A navigációs sor megjelenítése: vissza, ma, előre, a megjelenített időszak és a nézetváltó. Kikapcsolva a kártya az aktuális időszakhoz rögzül.",
			dailyNotes: "Napi jegyzetek",
			dailyNotesDesc:
				"Megjelöli azokat a napokat, amelyekhez már van napi jegyzet, és egy napra kattintva megnyitja (vagy felajánlja a létrehozását). Kikapcsolva ez tisztán eseménynaptár.",
			weekHeading: "A hét",
			firstDay: "A hét első napja",
			firstDayDesc: "Melyik nappal kezdődjön a havi és a heti rács.",
			firstDayLocale: (day: string) => `Az Obsidian nyelve szerint (${day})`,
			hideWeekends: "Hétvégék elrejtése",
			hideWeekendsDesc: "A szombat és a vasárnap kimarad a havi és a heti rácsból.",
			weekNumbers: "Hetek sorszáma",
			weekNumbersDesc: "Hétszám-oszlop a bal szélen.",
			clock: "Óra",
			clockDesc: "Hogyan jelenjenek meg az események időpontjai.",
			clockLocale: "Az Obsidian nyelve szerint",
			clock12: "12 órás (9:00 AM)",
			clock24: "24 órás (09:00)",
			monthHeading: "Havi nézet",
			monthStyle: "Események megjelenése",
			monthStyleDesc:
				"A névvel ellátott címkék egy pillantással olvashatók egy tágas kártyán; a pöttyök kis kártyához illenek, ahogy a mininaptár is rajzolja őket.",
			monthStyleChips: "Névvel ellátott címkék",
			monthStyleDots: "Pöttyök",
			maxPerDay: "Események naponta",
			maxPerDayDesc:
				"Hány eseményt listázzon egy napcella, mielőtt a többi egy „+N további” linkbe csukódik. 0 esetén mindet listázza, és a cella görgethető.",
			gridHeading: "Heti és napi nézet",
			gridDesc:
				"Az idősáv alapból az egész napot megrajzolja, és az első eseményhez görgetve nyílik meg, így semmi sem eshet a látható órákon kívülre. Szűkítsd az órákat, ha inkább csak a nap egy részét látnád.",
			hours: "Megjelenített órák",
			hoursDesc:
				"A rács első és utolsó órája. Ami ezeken kívül esik, nem tűnik el, hanem a fölötte lévő egész napos sávba kerül.",
			hoursMidnight: "Éjfél",
			hourHeight: "Óra magassága",
			hourHeightDesc: "Milyen magas egy óra, pixelben. Magasabban több részlet látszik; alacsonyabban több fér el a napból.",
			nowLine: "Aktuális idő vonala",
			nowLineDesc: "Vonal a mai oszlopon az aktuális időpontnál.",
			listHeading: "Listanézet",
			listDays: "Listázott napok",
			listDaysDesc: "Meddig ér előre a lista, a megjelenített naptól kezdve.",
		},
		heatmap: {
			metric: "Mérőszám",
			weeks: "Hetek",
			weeksDesc: "Hány hétnyi előzményt mutasson.",
			advanced: "Speciális",
			advancedDesc:
				"Saját mérőszám összeállítása: a nap egy dátum-tulajdonságból jön, a jegyzetek számlálása helyett " +
				"egy számot adsz össze, és kiválasztod, mely jegyzetek számítanak egyáltalán. " +
				"Kikapcsolva minden jegyzet a fájldátuma szerint számít.",
			metricHeading: "Mit számoljon",
			rangeHeading: "Tartomány",
			source: "A nap forrása",
			sourceDesc: "Melyik dátum dönti el, melyik négyzetbe kerül a jegyzet.",
			sourceOptions: {
				modified: "Módosítás dátuma",
				created: "Létrehozás dátuma",
				property: "Dátum-tulajdonság",
			},
			dateProperty: "Dátum-tulajdonság",
			datePropertyDesc:
				"A dátumot tartalmazó tulajdonság kulcsa: date, due, published. Elfogad " +
				"dátumot, dátumot időponttal, vagy [[napi jegyzet]] hivatkozást; egy lista minden " +
				"eleme egyszer számít. Az ilyen tulajdonság nélküli jegyzetek kimaradnak.",
			datePropertyPlaceholder: "date",
			value: "Egy jegyzet hozzájárulása",
			valueDesc: "Jegyzetenként egy, vagy egy tulajdonság értéke: olvasott percek, megírt oldalak, lefutott kilométerek.",
			valueOptions: {
				count: "1 (jegyzetek számlálása)",
				sum: "Szám egy tulajdonságból",
			},
			valueProperty: "Érték-tulajdonság",
			valuePropertyDesc:
				"A hozzáadandó számot tartalmazó tulajdonság kulcsa. Azok a jegyzetek, amelyeknél az érték nem " +
				"szám, kimaradnak, nem egyként számítanak.",
			valuePropertyPlaceholder: "minutes",
			unit: "Mértékegység",
			unitDesc: 'Minek nevezzen egy egységet egy nap leírásakor, pl. „5 edzés”. Üresen a mérőszámot követi.',
			unitPlaceholder: "szerkesztett jegyzet",
			rules: "Mely jegyzetek számítanak",
			rulesDesc: "Feltételek, amelyeknek egy jegyzetnek meg kell felelnie, hogy számítson. Szabályok nélkül minden jegyzet számít.",
			match: "Egyezés",
			matchOptions: {
				all: "Minden szabály (ÉS)",
				any: "Bármelyik szabály (VAGY)",
			},
			fieldOptions: {
				property: "Tulajdonság",
				tag: "Címke",
				folder: "Mappa",
				path: "Útvonal",
			},
			opOptions: {
				is: "egyenlő",
				isNot: "nem egyenlő",
				contains: "tartalmazza",
				notContains: "nem tartalmazza",
				gt: "nagyobb mint",
				lt: "kisebb mint",
				exists: "meg van adva",
				missing: "nincs megadva",
			},
			keyPlaceholder: "tulajdonság",
			valuePlaceholder: "érték",
			addRule: "Szabály hozzáadása",
			removeRule: "Szabály eltávolítása",
			gridHeading: "Rács",
			gridColor: "Szín",
			gridColorDesc:
				"A négyzetek színezése saját színnel a téma kiemelőszíne helyett. Hasznos, ha a kettő túl közel van egymáshoz, vagy ha több rács különböző dolgokat követ.",
			gridColorReset: "A téma kiemelőszínének követése",
		},
		stats: {
			advanced: "Speciális",
			advancedDesc:
				"Válaszd ki, mely statisztikák látszódjanak, bontsd a mellékleteket fájltípus szerint, és adj hozzá " +
				"egyéni számlálókat. Kikapcsolva az alapkészlet látszik.",
			builtins: "Megjelenített statisztikák",
			builtinsDesc: "Mely beépített statisztikák jelenjenek meg. A napi sorozat csak akkor látszik, ha a napi jegyzetek be vannak állítva.",
			attachmentTypes: "Mellékletek bontása",
			attachmentTypesDesc: "Külön számlálócsempe minden kiválasztott fájltípushoz (képek, PDF-ek, …).",
			customCounts: "Egyéni számlálók",
			customCountsDesc:
				"Minden sor megszámolja a lekérdezésnek megfelelő fájlokat, és az összeget csempeként mutatja. " +
				"A lekérdezés szintaxisa ugyanaz, mint a keresősávé: #címke, key:value egy tulajdonsághoz, vagy sima szöveg.",
			labelPlaceholder: "Felirat",
			iconPlaceholder: "Ikon",
			queryPlaceholder: "#project vagy status:active",
			addCount: "Számláló hozzáadása",
			removeCount: "Számláló eltávolítása",
		},
		metricOptions: {
			modified: "Szerkesztett jegyzetek",
			created: "Létrehozott jegyzetek",
		},
		savedSearch: {
			query: "Lekérdezés",
			queryDesc:
				"Ugyanaz a szintaxis, mint a keresősávban: sima szöveg a nevekhez/tartalomhoz, #címke a " +
				"címkékhez, vagy key:value egy tulajdonsághoz.",
			queryPlaceholder: "#project vagy status:active vagy megbeszélés",
			display: "Megjelenítés",
			displayDesc: "A találatok tömör listaként vagy csempékként jelennek meg.",
			displayList: "Lista",
			displayTiles: "Csempék",
			maxResults: "Találatok legnagyobb száma",
			maxResultsDesc: "Egyszerre legfeljebb ennyi találat látszik.",
			variables: "Változók",
			variablesHint:
				"Kattints egyre, hogy a kurzor helyére beszúrd. Dátumszűrővel módosíthatod a formátumot, pl. {{today|date:\"YYYY-MM\"}}.",
			vars: {
				today: "Mai dátum (YYYY-MM-DD)",
				now: "A mostani dátum és idő",
				yesterday: "Tegnapi dátum",
				tomorrow: "Holnapi dátum",
			},
		},
		searchBar: {
			placeholder: "Helykitöltő szöveg",
			placeholderDesc:
				"Az üres mezőben megjelenő szöveg. Hagyd üresen, hogy a " +
				"Beállítások → Keresés alatti legyen érvényes.",
			filters: "Szűrősor",
			filtersDesc:
				"A fájltípus-címkék megjelenítése a mező alatt, ugyanazoké, amelyeket a fejléc " +
				"keresősávja kínál. Ezekhez magasabb kártya kell.",
			filterTypes: "Szűrőgombok",
			filterTypesDesc:
				"Mely címkéket kínálja ez a kártya. Egy címke csak akkor jelenik meg, ha a széfben " +
				"tényleg van ilyen fajta fájl.",
			strictFilters: "Csak ezek a típusok",
			strictFiltersDesc:
				"Csak azokban a fájltípusokban keres, amelyeknek a címkéjét ez a sáv mutatja: minden címke " +
				"kiválasztottnak számít, így egyet kikapcsolva tovább szűkül a keresés.",
			strictFiltersAbove:
				"Már be van kapcsolva ehhez a táblához vagy az egész széfre a Beállítások → Keresés alatt, ezért itt nem " +
				"kapcsolható ki.",
			filterTypeGlobalOff: "Minden keresősávban rejtve: Beállítások → Keresés → Szűrőgombok.",
			instantAnswers: "Azonnali válaszok",
			instantAnswersDesc:
				"Az azonnali válaszok kikapcsolása ennél a keresősávnál. A táblán vagy az egész széfre kikapcsolt válaszok itt is kikapcsolva maradnak.",
			instantAnswerOff: "Kikapcsolva ezen a táblán vagy az egész széfre.",
			instantAnswersVaultOff: "Az azonnali válaszok az egész széfre ki vannak kapcsolva a Beállítások → Keresés alatt.",
			button: "Gomb",
			buttonDesc:
				"Műveletgomb a mező mellett: új jegyzet létrehozása, vagy webes keresés " +
				"arra, ami a mezőbe be van írva.",
			buttonNone: "Nincs",
			buttonNewNote: "Új jegyzet",
			buttonSearchOnline: "Keresés online",
			seamless: "Keret nélküli",
			seamlessDesc:
				"Elhagyja a kártya keretét (szegély, háttér és címsor nélkül), így ez " +
				"önálló keresősávnak látszik a táblán.",
			sizeNote:
				"A mező olyan vastag, amilyen magas a kártya: húzd a kártya szélét " +
				"Elrendezés módban, hogy a sáv vaskosabb vagy karcsúbb legyen.",
		},
		tiles: {
			heading: "Gombok",
			sizing: "Gombméretezés",
			sizingDesc:
				"A gombok kitöltik-e a kártyát (ilyenkor mindegyik látszik, akármekkora " +
				"a kártya, és vele együtt nőnek és zsugorodnak), vagy rögzített pixelméretűek, " +
				"így a mindegyiküknek túl kicsi kártya görgethető. A kitöltő gombok nem " +
				"zsugorodnak tovább, ha már túl kicsik lennének a használathoz, egyik irányban sem, és a " +
				"hozzájuk ekkora méretben is túl kicsi kártya szintén görgethető. A beállítás " +
				"megjelenése előtt készült kártyák a rögzített stílusban maradnak, amíg át nem váltod őket; " +
				"mindkét stílus megőrzi a saját méreteit, így a visszaváltás visszaállítja, ami " +
				"volt.",
			sizingScale: "Kártya kitöltése",
			sizingFixed: "Rögzített méret (régi)",
			across: "Gombok egy sorban",
			acrossDesc:
				"Hány gomb széles a kártya, és így milyen széles egy gomb: a kártya egy " +
				"tört része, egészen a gomb minimális méretéig. A " +
				"magasságuk ugyanígy működik (a sorok egymás közt osztják el a kártya " +
				"magasságát), így alacsonyabb kártyán alacsonyabbak a gombok, nem pedig " +
				"rejtve maradnak. Egy gomb továbbra is lehet két vagy három cella széles " +
				"(vagy magas), ha a jobb alsó sarkát húzod elrendezés módban, vagy " +
				"fél cella, mivel a rács mindkét irányban fél lépésekkel dolgozik.",
			minSize: "Minimális gombméret",
			minSizeDesc:
				"Mekkorára zsugorodhat egy egész gomb, pixelben, mielőtt a kártya görgethetővé válik " +
				"ahelyett, hogy tovább kicsinyítené őket; a fél cellás gomb ennek " +
				"a felénél áll meg. Alapból alacsony, hogy a gombok inkább beférjenek, mint hogy " +
				"görgetősáv jelenjen meg; emeld meg, hogy kényelmesek maradjanak egy gyakran " +
				"kicsire vett kártyán, és a kártya görgethető lesz, ha már nem férnek el.",
		},
		links: {
			heading: "Hivatkozások",
			autoShift: "Csempék automatikus tolása (béta)",
			autoShiftDesc:
				"Bekapcsolva a csempék félretolják egymást, amikor egyet húzol (mint a telefonos " +
				"widgetek). Alapból ki van kapcsolva: a csempék teljesen szabadon mozognak, és átfedhetik egymást.",
			labelPlaceholder: "Felirat",
			iconPlaceholder: "Ikon",
			pickCommand: "Parancs kiválasztása…",
			targetUrl: "Cél (URL)",
			targetNote: "Cél (jegyzet útvonala)",
			targetFolder: "Cél (mappa útvonala)",
			folderTarget: "Mappagomb megnyitása",
			folderTargetDesc:
				"A Hearth mappaböngészőjében, vagy az Obsidian saját fájlkezelőjében " +
				"az oldalsávon.",
			moveUp: "Mozgatás fel",
			moveDown: "Mozgatás le",
			removeLink: "Hivatkozás eltávolítása",
			addLink: "Hivatkozás hozzáadása",
			addCommand: "Parancs hozzáadása",
			buttonSize: "Gombméret",
			buttonSizeDesc:
				"A gombok alapértelmezett mérete. Egy gombot a jobb alsó sarkának húzásával " +
				"méretezhetsz át elrendezés módban.",
		},
		templater: {
			missing: "A Templater nincs bekapcsolva",
			missingDesc:
				"Ez a kártya a Templater bővítmény hívásával hoz létre jegyzeteket: telepítsd és " +
				"kapcsold be, és ezek a csempék működni kezdenek. Addig itt semmi mást nem kell " +
				"módosítani.",
			autoShift: "Csempék automatikus tolása (béta)",
			autoShiftDesc:
				"Bekapcsolva a csempék félretolják egymást, amikor egyet húzol (mint a telefonos " +
				"widgetek). Alapból ki van kapcsolva: a csempék teljesen szabadon mozognak, és átfedhetik egymást.",
			buttonSize: "Gombméret",
			buttonSizeDesc:
				"A csempék alapértelmezett mérete. Egy csempét a jobb alsó sarkának " +
				"húzásával méretezhetsz át.",
			heading: "Sablonok",
			labelPlaceholder: "Felirat",
			pickTemplate: "Sablon kiválasztása…",
			pickTemplateTooltip: "Válaszd ki a Templater-sablont, amelyet ez a csempe futtat",
			pickFolderTooltip:
				"Válaszd ki a mappát, amelybe az új jegyzet kerül. A széf gyökere azt jelenti: „ahová " +
				"az Obsidian az új jegyzeteket teszi”.",
			filenamePlaceholder: "Fájlnév",
			filenameTooltip:
				"Az új jegyzet neve, kiterjesztés nélkül. A {{date}}, {{date:FMT}}, " +
				"{{time}}, {{time:FMT}} és {{prompt}} behelyettesítődik. Hagyd üresen, hogy " +
				"a Templater nevezze el.",
			openOn: "Megnyitja az új jegyzetet; kattints, hogy inkább csendben elmentse",
			openOff: "Csendben elmenti az új jegyzetet; kattints, hogy inkább megnyissa",
			removeTile: "Csempe eltávolítása",
			addTile: "Sablon hozzáadása",
			tokensHelp:
				"A fájlnevekben használható a {{date}}, {{date:YYYY-MM}}, {{time}}, {{time:HH-mm}} " +
				"és a {{prompt}}, amely a jegyzet létrehozása előtt bekéri a név többi " +
				"részét. Minden, ami magában a sablonban van (<% tp.* %>, a saját " +
				"szkriptjeid, tp.system.prompt()), a Templater sajátja, és pontosan úgy fut, ahogy " +
				"a Templater parancsából.",
			tokensHelpScoped: (folder: string) =>
				`A választó ${az(folder)} „${folder}” mappa sablonjait listázza, ez a Templater saját ` +
				"sablonmappája. A fájlnevekben használható a {{date}}, {{date:YYYY-MM}}, {{time}}, " +
				"{{time:HH-mm}} és a {{prompt}}, amely a jegyzet létrehozása előtt bekéri a név " +
				"többi részét. Minden, ami magában a sablonban van " +
				"(<% tp.* %>, a saját szkriptjeid, tp.system.prompt()), a Templater sajátja, " +
				"és pontosan úgy fut, ahogy a Templater parancsából.",
		},
		tasks: {
			tabs: {
				heading: "Fülsorok",
				headingDesc:
					"Fülsorok a feladatok fölött. Minden sor azt szűri, amit a fölötte lévők " +
					"meghagytak: az első sorban válassz projektet, a másodikban azon belül " +
					"prioritást. A választást csak erre a munkamenetre jegyzi meg; " +
					"a fülváltás sosem írja át a széfed.",
				add: "Sor hozzáadása",
				addDesc: (count: number) => `Egy kártyán legfeljebb ${count} sor lehet.`,
				empty: "Nincsenek fülsorok. A kártya a feladatait szűretlenül mutatja.",
				untitled: (n: number) => `${n}. sor`,
				facet: "A fülek forrása",
				facetDesc:
					"Mit olvas a sor egyes fülei. Automatikus módban csak a kártya feladataiban előforduló értékek " +
					"kapnak fület; a rögzített sor pontosan a felsorolt értékeket mutatja, akkor is, ha egyik sem illeszkedik.",
				mode: "Mely fülek",
				modeDesc: "Minden érték, ami a feladatokban előfordul, vagy csak az általad felsoroltak, a te sorrendedben.",
				modeAuto: "Minden talált érték",
				modeFixed: "Csak az általam felsorolt értékek",
				values: "Értékek",
				valuesDesc: "Vesszővel elválasztva, a fülek sorrendjében. Címkéknél a kezdő # elhagyható.",
				valuesPlaceholder: "munka, otthon, mellékprojekt",
				label: "Sorfelirat",
				labelDesc: "A fülek előtt jelenik meg. Üresen csak a sor ikonja látszik.",
				labelPlaceholder: "Projekt",
				other: "„Egyéb” fül hozzáadása",
				otherDesc: "Egy utolsó fül azokkal a feladatokkal, amelyekre a sor egyik füle sem illik.",
				all: "„Mind” fül hozzáadása",
				allDesc: "Egy első fül, amely visszavonja a sor választását. Ajánlott.",
				remove: "Sor eltávolítása",
				moveUp: "Feljebb",
				moveDown: "Lejjebb",
				unsupported: (facet: string) => `Ebben a forrásban nincs ${facet}, ami szerint fülekre bonthatnál.`,
				layoutNote:
					"A fülsorok a lista és a tábla elrendezésben jelennek meg. A mátrix a saját " +
					"prioritásait követi, és figyelmen kívül hagyja őket.",
				tuiHelp: "t  fülsorok",
			},
			source: "Forrás",
			sourceDesc:
				"A Markdown-jelölőnégyzetek bárhol működnek. A TaskNotes az adott bővítmény " +
				"feladatjegyzeteit olvassa a tulajdonságokon át (a mezőnevek a Beállítások → " +
				"Hearth alatt állíthatók, mert a TaskNotes-nak nincs API-ja más bővítmények számára). " +
				"A Kanban egyetlen Kanban-bővítményes táblajegyzetet olvas, címsoronként egy oszlopot. " +
				"A Tasks bővítmény a saját feladatait olvassa (állapotait és " +
				"feladatformátumát), a Hearth rajzolja ki őket, a bővítmény saját kipipálási, szerkesztési és " +
				"létrehozási élményével.",
			sourceCheckbox: "Markdown-jelölőnégyzetek",
			sourceTaskNotes: "TaskNotes bővítmény",
			sourceKanban: "Kanban bővítmény",
			sourceObsidianTasks: "Tasks bővítmény",
			tasksQuery: "Tasks-lekérdezés",
			tasksQueryDesc:
				"További Tasks-utasítások, a fenti hatókör-, teljesítés- és " +
				"feladatszám-sorok után, a Tasks bővítmény saját lekérdezőnyelvén " +
				"(pl. „sort by due”). Üresen a kártya alapbeállításai érvényesek.",
			tasksQueryPlaceholder: "pl. sort by due",
			tasksDestination: "Az új feladatok helye",
			tasksDestinationDesc:
				"Hova teszi a Tasks bővítmény létrehozó ablaka az új feladatot: a mai " +
				"napi jegyzetbe (ha hiányzik, létrehozza), vagy egy megadott jegyzetbe.",
			tasksDestinationDaily: "Mai napi jegyzet",
			tasksDestinationNote: "Megadott jegyzet",
			tasksDestinationNoteDesc: "A jegyzet, amelynek a végére az új feladatok kerülnek.",
			tasksDestinationNotePlaceholder: "pl. Notes/Tasks.md",
			pickNote: "Jegyzet kiválasztása",
			kanbanBoard: "Táblajegyzet",
			kanbanBoardDesc:
				"A beolvasandó Kanban-bővítményes tábla. Üresen automatikusan az első olyan " +
				"jegyzetet keresi a hatókörben, amelynek „kanban-plugin” tulajdonsága van.",
			kanbanBoardPlaceholder: "Automatikus felismerés",
			pickBoard: "Kanban-tábla kiválasztása",
			kanbanExtended: "Dátumok és prioritások",
			kanbanExtendedDesc:
				"Beolvassa a kártyákra írt dátumokat, prioritást és ismétlődésjelöléseket " +
				"(az obsidian-tasks bővítménnyel kompatibilisen), így jelzésként megjelennek, " +
				"rendezik a listát, és a kártyáról szerkeszthetők. Kikapcsolva " +
				"a kártyákat egyszerű szövegként olvassa.",
			checkboxExtended: "Dátumok és prioritások",
			checkboxExtendedDesc:
				"Beolvassa az egyes jelölőnégyzetek sorába írt dátumokat, prioritást és ismétlődésjelöléseket " +
				"(az obsidian-tasks bővítménnyel kompatibilisen), így jelzésként megjelennek, " +
				"rendezik a listát, és az elem jobb gombos menüjéből " +
				"szerkeszthetők. Kikapcsolva a jelölőnégyzeteket egyszerű szövegként olvassa.",
			checkboxStatuses: "Feladatállapotok (táblaoszlopok)",
			checkboxStatusesDesc:
				"A Kanban-tábla oszlopaiként megjelenő jelölőnégyzet-állapotok, soronként egy, " +
				"„[szimbólum] Felirat” alakban; a szimbólum a „- [ ]” belsejében álló karakter. A " +
				"„(done)” hozzáírásával jelölheted késznek az állapotot. Ha egy kártyát oszlopba húzol, " +
				"annak szimbóluma íródik be. Üresen az alapkészlet érvényes (Teendő, Folyamatban, Kész).",
			quickView: "Gyorsnézet kattintásra",
			quickViewDesc:
				"A feladatra kattintva egy kompakt felugró ablak nyílik: a metaadatai és " +
				"leírása, helyben szerkeszthetően, gombokkal a teljes jegyzet megnyitásához " +
				"vagy a feladat törléséhez, ahelyett hogy azonnal megnyílna a jegyzet. Kikapcsolva " +
				"kattintásra a jegyzet nyílik meg.",
			convertTemplate: "Jegyzetsablon",
			convertTemplateDesc:
				"A jegyzet ebből a sablonból indul. A Templater-sablont a Templater dolgozza fel, " +
				"ha telepítve van; különben a {{title}}, {{date}} és " +
				"{{time}} helyére kerül az érték. Üresen üres jegyzet készül.",
			convertTemplatePlaceholder: "pl. Templates/Task.md",
			pickTemplate: "Sablonjegyzet kiválasztása",
			convertScrape: "Metaadatok áthelyezése a tulajdonságokba",
			convertScrapeDesc:
				"Amikor egy kártyából jegyzet lesz, a dátumai, prioritása és " +
				"ismétlődésjelölései az új jegyzet YAML-tulajdonságaiba kerülnek, ahelyett hogy " +
				"az emojijelölők a tábla hivatkozásán maradnának.",
			newTaskAsNote: "Új feladatok jegyzetként",
			newTaskAsNoteDesc:
				"Minden új kártya azonnal saját jegyzetként jön létre (a táblán hivatkozásként), " +
				"nem soron belüli jelölőnégyzetként, a „Jegyzetek feladatokból” alatti mappa-, sablon- és " +
				"tulajdonságbeállításokkal, pont mint a Jegyzetté alakításnál.",
			layout: "Elrendezés",
			layoutDesc:
				"Lista, vagy állapot szerint csoportosított Kanban-tábla. A táblán húzd a kártyákat " +
				"az oszlopok között, húzd az oszlopfejlécet az átrendezéshez, az oszlop szem " +
				"ikonjával elrejtheted, a pipa ikonjával pedig automatikusan késznek jelöli a kártyákat. " +
				"Kattints jobb gombbal egy kártyára, hogy saját jegyzetté alakítsd. Az Eisenhower-mátrixban a feladatokat a negyedek között húzva módosíthatod a prioritásukat.",
			layoutDescReadonly:
				"Lista, a Tasks bővítmény állapotai szerint csoportosított Kanban-tábla, vagy " +
				"prioritás szerinti Eisenhower-mátrix. A tábla és a mátrix csoportosítja a " +
				"bővítmény feladatait, de csak olvasható: az állapotok vagy " +
				"negyedek közti húzás a bővítményen kívül írná át a sort, míg a " +
				"lista magán a bővítményen át pipál ki, szerkeszt és hoz létre.",
			layoutList: "Lista",
			layoutKanban: "Kanban-tábla",
			layoutMatrix: "Eisenhower-mátrix",
			matrixLayout: "A kereszt elrendezése",
			matrixUrgency: "A sürgősség iránya",
			matrixUrgencyDesc: "Melyik tengely választja el a sürgőset a nem sürgőstől; a fontosság a másikra kerül.",
			matrixUrgencyColumns: "Vízszintesen (oszlopok)",
			matrixUrgencyRows: "Függőlegesen (sorok)",
			matrixUrgentSide: "Sürgős oldal",
			matrixImportantSide: "Fontos oldal",
			matrixSideLeft: "Bal",
			matrixSideRight: "Jobb",
			matrixSideTop: "Felső",
			matrixSideBottom: "Alsó",
			matrixNames: "Tengelynevek",
			matrixNamesDesc: "Hogyan nevezze a kártya a tengelyek végeit és a besorolatlan sávot. Üresen a beépített név érvényes.",
			matrixAxisName: {
				urgent: "Sürgős",
				notUrgent: "Nem sürgős",
				important: "Fontos",
				notImportant: "Nem fontos",
				unsorted: "Besorolatlan sáv",
			},
			matrixQuadrants: "Negyedek",
			matrixQuadrantsDesc:
				"Az egyes negyedek neve és a prioritások, amelyek oda sorolnak egy feladatot. A nevet " +
				"a kártyán is átírhatod, ha duplán kattintasz rá.",
			matrixName: "Név",
			matrixHeading: "Eisenhower-mátrix",
			matrixDesc:
				"Hogyan kapják a feladataikat a negyedek, és hogyan hívják a tengelyeket és a " +
				"negyedeket.",
			matrixUrgencyFrom: "A sürgősség forrása",
			matrixUrgencyFromDesc:
				"Prioritás: minden negyed a prioritások egy csoportját tartalmazza (a klasszikus " +
				"mátrix). Határidő: egy feladat akkor sürgős, ha közel a határideje, és " +
				"a negyedek ezt keresztezik a fontossággal.",
			matrixUrgencyFromPriority: "Prioritás",
			matrixUrgencyFromDeadline: "A határidő",
			matrixUrgentWithin: "Sürgős, ha ennyin belül (nap)",
			matrixUrgentWithinDesc:
				"Egy feladat akkor sürgős, ha a határideje (az esedékesség dátuma, vagy ha az nincs, az ütemezett " +
				"dátum) ma van, már elmúlt, vagy legfeljebb " +
				"ennyi nap múlva jön. Amelyik feladatnak egyik dátuma sincs, az nem sürgős.",
			matrixDeadlineNote:
				"Ha a sürgősség a határidőkből jön, a mátrix csak olvasható: egy feladat helye " +
				"a dátumából és prioritásából következik, így a ledobásnak ki kellene találnia egyet. " +
				"Kattints egy feladatra, hogy módosítsd őket.",
			matrixImportance: "Fontosság",
			matrixImportanceDesc:
				"Mely prioritások számítanak fontosnak. Az egyik csoportba sem tartozó prioritás " +
				"feladatai a besorolatlan sávba kerülnek.",
			matrixImportant: "Fontos",
			matrixNotImportant: "Nem fontos",
			matrixQuadrantsDescDeadline:
				"Az egyes negyedek neve és színe. Hogy mely feladatok kerülnek bele, az " +
				"a fenti prioritáscsoportokból és a határidőből következik.",
			matrixQuadrant: {
				do: "Csináld: sürgős és fontos",
				schedule: "Ütemezd: fontos, nem sürgős",
				delegate: "Delegáld: sürgős, nem fontos",
				eliminate: "Hagyd el: egyik sem",
			},
			matrixQuadrantWrites: (priority: string) => `Az ide ledobott feladat ezt kapja: ${priority}.`,
			matrixQuadrantEmpty: "Nincs kiválasztott prioritás: ez a negyed üres marad, és nem fogad ledobást.",
			matrixChipElsewhere: (quadrant: string) => `Most itt: „${quadrant}”. Kattints, hogy ide helyezd át`,
			matrixShowUnsorted: "Besorolatlan feladatok mutatása",
			matrixShowUnsortedDesc:
				"Egy sáv a mátrix alatt azokkal a feladatokkal, amelyek egyik negyedbe sem tartoznak. Ha " +
				"ide dobsz egy feladatot, törlődik a prioritása.",
			matrixReset: "A mátrix visszaállítása alapértelmezettre",
			matrixQuadrantColour: "Szín",
			matrixQuadrantColourDesc: "A negyed színe a kártyán. Üresen a témát követi.",
			matrixQuadrantColourReset: "Vissza a téma színére",
			noteFromTask: "Jegyzetek feladatokból",
			noteFromTaskDesc:
				"Mit hoz létre a feladat „Jegyzet létrehozása” gombja és a jobb gombos „Jegyzetté " +
				"alakítás”: a feladatról elnevezett jegyzetet, ebben a mappában, ebből a " +
				"sablonból. A feladat hivatkozássá válik rá.",
			convertFolder: "Mappa",
			convertFolderDesc:
				"Ahol a jegyzet létrejön; a hiányzó mappát létrehozza. Üresen " +
				"az Obsidian új jegyzetekhez beállított alapértelmezett helye.",
			convertFolderPlaceholder: "pl. Projects/Tasks",
			pickFolder: "Mappa kiválasztása",
			display: "Megjelenítés",
			kanbanColumns: "Kanban-oszlopok",
			kanbanHidden: (columns: string) => `Rejtett: ${columns}`,
			kanbanDoneColumns: (columns: string) => `Automatikus kész: ${columns}`,
			kanbanCustomOrder: "Egyéni oszlopsorrend van beállítva.",
			showAll: "Összes mutatása",
			resetColumns: "Oszlopsorrend, láthatóság és kész oszlopok visszaállítása",
			doneStatuses: "Késznek számító állapotok",
			doneStatusesDesc:
				"TaskNotes-forrás: mely állapotértékek számítanak késznek (rejtve vannak, " +
				"hacsak nincs bekapcsolva a „Befejezettek mutatása”, és áthúzva jelennek meg), soronként " +
				"egy. Üresen csak a Beállítások → Hearth alatti kész értéket használja. " +
				"Add hozzá pl. a „canceled” értéket, hogy a megszakított feladatok is késznek számítsanak.",
			doneStatusesPlaceholder: "done\ncanceled",
			fields: "Mezők",
			fieldsFollowGlobal:
				"A Beállítások → Hearth → Integrációk alatti mezőket követi. Kapcsold be, " +
				"hogy ez a kártya sajátokat kapjon.",
			fieldsOwnDesc:
				"Ez a forrás nem követi a széf egészére érvényes TaskNotes-listát. Kapcsold be, " +
				"hogy ez a kártya saját mezőket kapjon, abból kiindulva, amit a kártya " +
				"eddig is mutatott.",
			fieldsCustomize: "Testreszabás…",
			fieldBroken: "Ezt a mezőt nem sikerült megjeleníteni",
			fieldsTitle: "Feladatmezők",
			fieldsHint:
				"Minden, amit egy feladat mutat, sorrendben. A mezőt te határozod meg: nevezd " +
				"el, válaszd ki, hogyan jelenjen meg, és add meg a kulcsokat, amelyeket olvas.",
			fieldsEmpty: "Még nincsenek mezők: a feladatok csak a szövegüket mutatják.",
			fieldsNone: "Nincs: a feladatok csak a szövegüket mutatják.",
			fieldsApplyClose: "Alkalmazás és bezárás",
			fieldsApplyDesc: "Alkalmazás bezárás nélkül, a további finomításhoz.",
			fieldsReset: "Összes mező eltávolítása",
			fieldUnnamed: "Névtelen mező",
			fieldDefaultName: (n: number) => `${n}. mező`,
			fieldAdd: "Mező hozzáadása",
			fieldEdit: "Mező szerkesztése",
			fieldRemove: "Mező eltávolítása",
			fieldMoveUp: "Feljebb",
			fieldMoveDown: "Lejjebb",
			fieldExpand: "Kibontás",
			fieldCollapse: "Összecsukás",
			fieldName: "Név",
			fieldNameDesc: "A mező neve. A feladatokon csak akkor látszik, ha lent kéred.",
			fieldNamePlaceholder: "pl. Prioritás",
			fieldShowName: "A név mutatása a feladatokon",
			fieldShowNameDesc: "Minden érték elé odaírja a mező nevét („Prioritás: Sürgős”).",
			fieldDisplay: "Megjelenítés",
			fieldDisplayDesc:
				"Hogyan jelennek meg a mező értékei. Az utolsó kettő semmit sem mutat a " +
				"feladaton, helyette az egész sort vagy kártyát színezi, és csak egy mező " +
				"használhatja őket. A „Színes pont felirattal” a prioritás saját formája, azoknak " +
				"a mezőknek kínálja, amelyek prioritást olvasnak. A leírás mindig külön " +
				"alpontokból álló blokk.",
			fieldAmbientTaken: (name: string) =>
				`A színezést és a ragyogást már ${az(name)} „${name}” használja. Egy feladatnak egy háttere ` +
				`és egy kerete van, így csak egy mező kaphatja meg őket.`,
			fieldAmbientIgnored: (name: string) =>
				`Ez a mező semmit sem színez: ${az(name)} „${name}” már színezi vagy keretezi a feladatot, ` +
				`és erre csak egy mező képes. Adj valamelyiküknek más megjelenítést.`,
			fieldStyles: {
				pill: "Címkegomb",
				dot: "Színes pont",
				dotlabel: "Színes pont felirattal",
				text: "Egyszerű szöveg",
				hue: "Az egész feladat színezése",
				glow: "Ragyogás a feladat körül",
				hidden: "Rejtett",
			},
			fieldOpacity: "Erősség",
			fieldOpacityDesc:
				"Milyen erősen kerüljön fel a szín. Csak az érték színét használja: " +
				"a szín nélküli érték a feladatot érintetlenül hagyja.",
			fieldKeys: "Kulcsok",
			fieldKeysDesc:
				"Honnan olvas ez a mező. Minden kulcs, amelynek van értéke, megjelenít egyet, " +
				"így egy mező több metaadatot is összegyűjthet egy név alatt.",
			fieldKeysEmpty: "Még nincsenek kulcsok: ez a mező semmit sem mutat.",
			fieldNoKeys: "Nincsenek kulcsok",
			fieldAddKey: "Kulcs hozzáadása",
			fieldAddKeyDesc:
				"A Hearth saját értékei elérik a jelölőnégyzetes sor prioritását, a táblaoszlopot " +
				"és a beolvasott dátumokat; a tulajdonság bármit olvas a tulajdonságaid közül.",
			fieldAddBuiltin: "Amit a Hearth olvas",
			fieldAddProperty: "Tulajdonság",
			fieldAddKeyTyped: "Írd be a tulajdonság nevét…",
			fieldAddKeyPlaceholder: "Tulajdonságnév",
			fieldRemoveKey: "Kulcs eltávolítása",
			fieldPickProperty: "A jegyzeteidben talált tulajdonságok",
			fieldPickBuiltin: "A Hearth által saját maga beolvasott értékek",
			fieldKeyAlreadyAdded: (key: string) => `${Az(key)} „${key}” már kulcsa ennek a mezőnek.`,
			fieldMapValues: "Értékek és színek",
			fieldMappedValues: (n: number) => `${n} érték hozzárendelve`,
			fieldNoMappings: "Az értékek változatlanul jelennek meg",
			fieldMapHint:
				"Mutass szebb feliratot és színt minden értékhez. A hozzá nem rendelt értékek " +
				"is megjelennek, önmagukként.",
			fieldMapEmpty: "Még nincs hozzárendelt érték.",
			fieldEmptyTitle: "Ha üres",
			fieldEmptyDesc:
				"Akkor jelenik meg, ha a feladatnak nincs értéke ehhez a kulcshoz, például egy „Normál” " +
				"címkegomb egy senki által be nem állított prioritáson. Csak ha az egész mező semmit sem rajzolt.",
			fieldEmptyPlaceholder: "Megjelenő felirat, pl. Normál",
			fieldDateKey: "Dátumként jelenik meg",
			fieldIsDate: "Kezelés dátumként",
			fieldIsDateDesc:
				"A tulajdonságot relatív dátumként mutatja („Holnap”), aszerint színezi, " +
				"hogy elmúlt, ma van vagy közeleg, és naptárral szerkeszthető.",
			fieldDateHint:
				"A dátumnak nincsenek rögzített, hozzárendelhető értékei, ezért aszerint színeződik, hogy mikorra " +
				"esik. A felirat opcionális: hagyd üresen, hogy maga a dátum látsszon.",
			fieldDateLabelPlaceholder: "Megjelenítés így (opcionális)",
			dateRelations: {
				"<today": "Ma előtt",
				today: "Ma",
				">today": "Ma után",
			},
			fieldNotMappable:
				"Ennek a kulcsnak nincsenek különálló, hozzárendelhető értékei: megtartja a saját formátumát.",
			fieldMatchPlaceholder: "pl. high",
			fieldLabelPlaceholder: "Opcionális",
			fieldValueColumn: "Érték a jegyzeteidben",
			fieldWhenColumn: "Mikorra esik a dátum",
			fieldShownColumn: "A feladaton így jelenik meg",
			fieldColorColumn: "Szín",
			fieldAddMapping: "Érték hozzáadása",
			fieldValuesFound: (n: number) => `A jegyzeteidből (${n})`,
			fieldRemoveMapping: "Érték eltávolítása",
			fieldPickValue: "Az értékek, amelyeket ez a kulcs máshol felvesz a széfedben",
			fieldLineValuesHint:
				"Ezek az értékek a feladatsorokból jönnek: írd be őket, hogy feliratot vagy színt rendelj hozzájuk.",
			fieldColor: "Szín",
			fieldColorCustom: "Egyéni szín",
			fieldColorClear: "Nincs szín",
			colorNames: {
				"--color-red": "Piros",
				"--color-orange": "Narancs",
				"--color-yellow": "Sárga",
				"--color-green": "Zöld",
				"--color-cyan": "Ciánkék",
				"--color-blue": "Kék",
				"--color-purple": "Lila",
				"--color-pink": "Rózsaszín",
			},
			sourceNames: {
				status: "Állapot (TaskNotes)",
				column: "Táblaoszlop (Kanban)",
				priority: "Prioritás",
				start: "Kezdés dátuma",
				scheduled: "Ütemezett dátum",
				due: "Esedékesség dátuma",
				doneDate: "Befejezés dátuma",
				description: "Leírás",
				note: "Jegyzet",
				tags: "Címkék",
				id: "Feladatazonosító",
				dependsOn: "Függ ettől",
				onCompletion: "Befejezéskor",
				createdDate: "Létrehozva",
				cancelledDate: "Megszakítva",
				recurrence: "Ismétlődés",
			},
			showCompleted: "Befejezettek mutatása",
			showCompletedKanbanDesc:
				"A Kanban-táblán a befejezett feladatok mindig a Kész oszlopban jelennek meg.",
			maxTasks: "Legfeljebb megjelenő feladat",
			maxTasksDesc: "Esedékesség szerint rendezve (lejárt/legközelebbi elöl), aztán fájl szerint.",
			folders: "Mappák",
			scope: "Hatókör",
			scopeAll: "Teljes széf",
			scopeWhitelist: "Csak ezek a mappák",
			scopeBlacklist: "Mindenhol, kivéve ezeket a mappákat",
			foldersDesc: "Soronként egy mappaútvonal.",
		},
		favorites: {
			display: "Megjelenítés",
			displayDesc: "Sorok tömör listája, vagy csempék rácsa, az ikonnal a név fölött.",
			displayList: "Lista",
			displayTiles: "Csempék",
			titleAdvanced: "Haladó",
			titleAdvancedDesc:
				"A jegyzetek elnevezése tulajdonság alapján a fájlnév helyett: álnevek (aliases), " +
				"vagy egy cím, amelyet a széfed erre a célra tárol. Az ilyen tulajdonság nélküli jegyzetek a " +
				"fájlnevüket tartják meg. Kikapcsolva fájlneveket mutat.",
			titleProperty: "Cím tulajdonságból",
			titlePropertyDesc:
				"Tulajdonság, amelynek első nem üres bejegyzése adja a jegyzet nevét. A neveket " +
				"kis- és nagybetűtől függetlenül illeszti; az ilyen tulajdonság nélküli jegyzet a fájlnevén szerepel.",
			titlePropertyPlaceholder: "aliases",
			heading: "Kedvencek",
			headingDesc: "A jegyzetek, amelyeket minden kedvenckártya mutat.",
			ownList: "Saját lista ennek a kártyának",
			ownListOn:
				"Ez a kártya a saját jegyzeteit mutatja, és figyelmen kívül hagyja a széf egészére érvényes listát. Kapcsold ki, hogy újra a széf kedvenceit kövesse; ekkor az alábbi lista elvész.",
			ownListOff:
				"Ez a kártya a széf egészére érvényes kedvenceket követi, mint minden más kedvenckártya. Kapcsold be, hogy saját listát kapjon, abból kiindulva, amit most mutat.",
			moveUp: "Feljebb",
			moveDown: "Lejjebb",
			remove: "Eltávolítás",
			addFavorite: "Kedvenc hozzáadása",
		},
		clock: {
			style: "Stílus",
			styleDigital: "Digitális",
			styleAnalog: "Analóg",
			styleStacked: "Egymás alatti",
			styleFlip: "Lapozós",
			styleRing: "Gyűrűk",
			styleShapes: "Formák (Expressive)",
			styleOrbit: "Pálya (Expressive)",
			styleExpressiveDesc: "Az Expressive dizájn (Stílus fül) hozza a Formák és a Pálya számlapot.",
			styleFallbackDesc: (face: string) =>
				`Ez a számlap az Expressive dizájnnal jár (Stílus fül); a Classic kártya helyette ezt rajzolja: ${face}.`,
			hourFormat: "Időformátum",
			hourFormatAuto: "Automatikus (területi beállítás)",
			hourFormat12: "12 órás",
			hourFormat24: "24 órás",
			showSeconds: "Másodpercek mutatása",
			showGreeting: "Üdvözlés mutatása",
			playful: "Játékos üdvözlések",
			playfulDesc: "Szemtelen, véletlenszerű üdvözlések a sima helyett.",
			greetingOverride: "Egyéni üdvözlés",
			greetingOverrideDesc: "Üresen az automatikus üdvözlés jelenik meg.",
			date: "Dátum",
			dateFull: "Hét napja, hónap nap",
			dateLong: "Év hónap nap, hét napja",
			dateShort: "Rövid (területi beállítás)",
			dateIso: "ISO (2026-06-29)",
			dateWeekday: "Csak a hét napja",
			dateCustom: "Egyéni formátum…",
			dateNone: "Rejtett",
			customFormat: "Egyéni dátumformátum",
			customFormatDesc: "moment.js-formátum, pl. ddd D MMM vagy YYYY/MM/DD.",
			customFormatPlaceholder: "ddd D MMM",
		},
		countdown: {
			label: "Felirat",
			labelDesc: "A visszaszámláló fölött, középre igazítva jelenik meg. Üresen nincs felirat; a kártya saját fejléccíme ettől független.",
			labelPlaceholder: "Laura születésnapja",
			target: "Céldátum és időpont",
			targetDesc: "Eddig a pillanatig számol vissza, az eszközöd helyi idejében.",
			clearTarget: "Törlés",
			clearTargetDesc: "A dátum eltávolítása, a kártya üres állapotát mutatja.",
			style: "Stílus",
			styleDesc: "Mire épül a kártya: a számra, egységblokkok sorára, a céldátum naptárlapjára, vagy egyetlen sorra.",
			styleBig: "Nagy szám",
			styleBlocks: "Blokkok",
			styleCalendar: "Naptárlap",
			styleMinimal: "Egy sor",
			format: "Megjelenítés",
			formatDesc: "A hátralévő időből mennyit írjon ki. A másodpercekhez mozgás kell, ezért a Csökkentett és a Minimális teljesítményszint elhagyja őket.",
			formatAuto: "A legnagyobb egység (9 hónap, 14 nap, 10 óra)",
			formatMonthsDays: "Hónapok és napok",
			formatDaysHours: "Napok és órák",
			formatDaysHoursMinutes: "Napok, órák és percek",
			formatFull: "Napok, órák, percek és másodpercek",
			showTarget: "A céldátum mutatása",
			clickSwitch: "Formátumváltás kattintásra",
			clickSwitchDesc: "A kártyára kattintva végiglépkedsz az öt formátumon. A kártya beállítása nem változik, és a választás visszaáll, amikor a tábla újraépül.",
		},
		calculator: {
			angleUnit: "Szögegység",
			angleUnitDesc: "A szögfüggvények (pl. sin és cos) által feltételezett egység.",
			degrees: "Fok",
			radians: "Radián",
			keypad: "Billentyűzet",
			keypadDesc:
				"Képernyős billentyűzet a kártyán: alap (számjegyek és műveletek) vagy tudományos (függvényekkel, hatványokkal és állandókkal).",
			keypadNone: "Rejtett",
			keypadBasic: "Alap",
			keypadScientific: "Tudományos",
			separator: "Számformátum",
			separatorDesc: "Tizedesjel a kártya eredményeihez és ahhoz, amit a billentyűzet tizedesbillentyűje beír. A Beállítások → Keresősáv beállítását követi, hacsak itt nem választasz.",
			separatorDot: "1,234.5 (pont)",
			separatorComma: "1 234,5 (vessző)",
		},
		dataview: {
			language: "Lekérdezés típusa",
			languageDesc:
				"Dataview Query Language (TABLE / LIST / TASK) vagy DataviewJS-kód.",
			languageDql: "Dataview-lekérdezés (DQL)",
			languageJs: "DataviewJS",
			query: "Lekérdezés",
			queryDqlDesc:
				"Dataview-lekérdezés, pontosan úgy, ahogy egy ```dataview kódblokkban írnád " +
				"(a kerítések nélkül). „Aktuális jegyzet” nélkül fut, így a globális lekérdezések " +
				"teljesen működnek, de a this.file-hoz viszonyított lekérdezéseknek nincs fájljuk, amihez igazodjanak.",
			queryJsDesc:
				"DataviewJS-kód, ahogy egy ```dataviewjs blokkban (a kerítések nélkül). " +
				"A dv API elérhető. Tetszőleges JavaScriptet futtat: csak megbízható kódot használj.",
			queryDqlPlaceholder:
				'TABLE file.mtime AS "Modified" FROM #project SORT file.mtime DESC',
			queryJsPlaceholder: "dv.list(dv.pages('#project').file.link)",
		},
		datacore: {
			language: "Lekérdezés típusa",
			languageDesc:
				"Élő listaként megjelenített Datacore-lekérdezés, vagy saját nézetet rajzoló Datacore-szkript.",
			languageQuery: "Datacore-lekérdezés",
			languageJsx: "Szkript (JSX)",
			languageJs: "Szkript (JS)",
			languageTsx: "Szkript (TSX)",
			languageTs: "Szkript (TS)",
			query: "Lekérdezés",
			queryDesc:
				"Datacore-lekérdezés, pl. @page and #project. A Hearth a találatokat hivatkozások " +
				"élő listájaként jeleníti meg. „Aktuális jegyzet” nélkül fut, így a globális lekérdezések " +
				"teljesen működnek, de a fájlhoz viszonyítottaknak nincs fájljuk, amihez igazodjanak.",
			queryPlaceholder: "@page and #project",
			script: "Szkript",
			scriptDesc:
				"Datacore-szkript, ahogy egy ```datacorejsx blokkban (a kerítések nélkül). " +
				"A dc API elérhető, és a szkript a megjelenítendő nézetet adja vissza. Tetszőleges " +
				"kódot futtat: csak megbízható kódot használj.",
			scriptPlaceholder:
				"return function View() {\n\tconst pages = dc.useQuery(\"@page and #project\");\n\treturn <dc.List rows={pages} renderer={(p) => <dc.Link link={p.$link} />} />;\n}",
			pageSize: "Sor oldalanként",
			pageSizeDesc: "A generált listát ennyi soronként lapozza. 0 esetén minden találat egyszerre látszik.",
		},
		git: {
			missing: "A Git bővítmény nincs engedélyezve",
			missingDesc:
				"Ez a kártya a Git közösségi bővítmény ablaka: telepítsd és engedélyezd " +
				"azt, és állítsd be egy tárolóra, hogy a kártya bármit mutasson.",
			sections: "Szakaszok",
			actions: "Gombok",
			destructive: "Nem vonható vissza.",
			removeAction: "Gomb eltávolítása",
			addAction: "Gomb hozzáadása",
			addActionPlaceholder: "Válassz…",
			actionStyle: "Gombstílus",
			actionStyleDesc: "A csak ikonos gomb tömör; a felirat olvashatóbbá teszi a széles kártyát.",
			actionStyles: {
				icon: "Csak ikon",
				labelled: "Ikon és felirat",
			},
			committing: "Commitolás",
			commitScope: "Mit commitoljon",
			commitScopeDesc:
				"Mely fájlokat vegye bele a Commit és a Commit és szinkronizálás gomb.",
			commitScopes: {
				smart: "A stage-elt fájlokat, ha van ilyen, különben mindent",
				all: "Mindent",
				staged: "Csak a stage-elt fájlokat",
			},
			askForMessage: "Üzenet bekérése",
			askForMessageDesc:
				"A Git bővítmény minden alkalommal kérjen commitüzenetet, pontosan úgy, ahogy a " +
				"„…with specific message” parancsai teszik.",
			commitMessage: "Commitüzenet",
			commitMessageDesc:
				"A kártya commitgombjai használják. Üresen a Git bővítmény " +
				"saját commitüzenet-sablonja érvényes.",
			commitMessagePlaceholder: "vault backup: {{date}}",
			skipConfirm: "Megerősítések kihagyása",
			skipConfirmDesc:
				"Az elvető műveletek kérdezés nélkül, azonnal lefutnak. Az elvetett " +
				"változtatások nem állíthatók vissza.",
			display: "Megjelenítés",
			changeLimit: "Megjelenő módosított fájlok",
			changeLimitDesc: "0 esetén minden módosított fájl szerepel.",
			showPaths: "Mappák mutatása",
			showPathsDesc: "Minden módosított fájl mappáját kiírja a neve alá.",
			logLimit: "Megjelenő commitok",
			logLimitDesc: "Hány friss commitot listázzon a napló szakasz.",
			refresh: "Újraolvasás gyakorisága",
			refreshDesc:
				"Percek a tároló plusz beolvasásai között, azon felül, hogy követi a " +
				"Git bővítmény saját frissítéseit. A 0 (alapértelmezett) csak azokat követi, " +
				"ami már lefed mindent, ami az Obsidianon belül történik.",
		},
		operon: {
			view: "Nézet",
			viewDesc: "Mit rajzol ez a kártya az Operonból.",
			viewList: "Feladatlista",
			viewBoard: "Állapottábla",
			viewAgenda: "Napirendlista",
			viewTimer: "Időzítő",
			scope: "Hatókör",
			scopeDesc:
				"Használd az Operon egyik saját hatókörös nézetét, vagy alkalmazd a lenti szűrőket. " +
				"Az Operon dönti el, mi számít lejártnak vagy mainak, így a " +
				"hatókörei akkor is helyesek maradnak, ha a szabályai változnak.",
			scopeQuery: "Egyéni szűrők",
			scopeNormal: "Összes feladat",
			scopeToday: "Ma esedékes",
			scopeOverdue: "Lejárt",
			scopeRecent: "Nemrég módosított",
			createAs: "Új feladatok",
			createAsDesc:
				"Mit kérjen a kártya „+” gombja az Operontól. Az Operon alapértelmezése a saját " +
				"beállításait követi; a másik kettő kiválasztja, melyik beállított célját használja, " +
				"ami akkor hasznos, ha valamelyik nem oldható fel. Hogy a feladat végül hova kerül, " +
				"azt mindenképp az Operon dönti el.",
			createAsDefault: "Az Operon alapértelmezése",
			createAsInline: "Soron belül, egy jegyzetben",
			createAsFile: "Saját jegyzet",
			agendaDays: "Napok előre",
			agendaDaysDesc: "Hány napot fed le a teendőrend, a mait is beleértve.",
			count: "Megjelenő feladatok",
			countDesc: "Legfeljebb ennyi feladat a listában, vagy táblaoszloponként.",
			pipelines: "Folyamatok",
			pipelinesDesc: "Szűkítés ezekre az Operon-folyamatokra. Ha egy sincs kiválasztva, mindegyik.",
			statuses: "Állapotok",
			statusesDesc: "Szűkítés ezekre az Operon-állapotokra. Ha egy sincs kiválasztva, mindegyik.",
			priorities: "Prioritások",
			prioritiesDesc: "Szűkítés ezekre az Operon-prioritásokra. Ha egy sincs kiválasztva, mindegyik.",
			checkbox: "Teljesítés",
			checkboxDesc: "Mely teljesítési állapotokat vegye bele. Alapból csak a nyitott feladatokat.",
			checkboxOpen: "Nyitott",
			checkboxDone: "Kész",
			checkboxCancelled: "Megszakítva",
			text: "Szövegegyezés",
			textDesc: "Csak azok a feladatok, amelyek leírása tartalmazza ezt a szöveget.",
			sort: "Rendezés",
			sortDesc:
				"A lista és az egyes táblaoszlopok sorrendje. A nyitott feladatok mindig " +
				"a befejezettek előtt állnak. A kapcsoló megfordítja az irányt.",
			sortSmart: "Okos (dátum, prioritás, kor)",
			sortDue: "Dátum",
			sortPriority: "Prioritás",
			sortCreated: "Létrehozás",
			sortAlpha: "Betűrend",
			showDue: "Dátumok mutatása",
			showPriority: "Prioritás mutatása",
			showStatus: "Állapot mutatása",
			showRecurrence: "Ismétlődésjelölő mutatása",
			showTracker: "Futó időzítő jelölőjének mutatása",
			showPinned: "Kitűzésjelölő mutatása",
			showFile: "Jegyzetnév mutatása",
			noOptions: "Előbb adj egy Operon-kártyát a táblához, hogy ezek a beállítások betöltődjenek",
		},
		clip: {
			name: "Jegyzet neve",
			nameDesc: "Az új jegyzet neve. Itt minden mező elfogad {{…}} változókat.",
			folder: "Mappa",
			folderDesc: "Ahova az új jegyzetek kerülnek. Változók itt is működnek, pl. Clippings/{{feed}}. Üres = a széf gyökere.",
			folderPlaceholder: "A széf gyökere",
			pickFolder: "Mappa kiválasztása",
			properties: "Tulajdonságok",
			propertiesDesc: "Minden érték egy sablon. Az üresen maradó tulajdonság kimarad a jegyzetből.",
			propertyName: "Név",
			propertyValue: "Érték, pl. {{title}}",
			addProperty: "Tulajdonság hozzáadása",
			removeProperty: "Tulajdonság eltávolítása",
			resetProperties: "Vissza az alapértelmezett tulajdonságokra",
			types: {
				text: "Szöveg",
				list: "Lista",
				number: "Szám",
				checkbox: "Jelölőnégyzet",
				date: "Dátum",
				datetime: "Dátum és idő",
			},
			body: "Jegyzet tartalma",
			bodyDesc: "A jegyzet törzse.",
			resetBody: "Vissza az alapértelmezett tartalomra",
			template: "Sablonjegyzet",
			templateDesc: "Opcionális. A szövege nyitja a törzset, ugyanazokkal a kitöltött változókkal.",
			pickTemplate: "Sablonjegyzet kiválasztása",
			clearTemplate: "Sablon törlése",
			linkKey: "Hivatkozás-tulajdonság",
			linkKeyDesc:
				"Megjegyzi, miből készült a jegyzet, így ugyanaz az elem a meglévő jegyzetét nyitja meg, nem készít újat. Üresen: mindig új jegyzet készül.",
			variables: "Változók",
			variablesHint: "Kattints egyre, hogy a kurzor helyére kerüljön.",
			filters: "Szűrők",
			filtersHint:
				"A változó után |-jellel fűzhetsz szűrőket, pl. {{published|date:\"D MMMM YYYY\"}} vagy {{title|lower|truncate:40}}.",
			vars: {
				title: "A cím",
				date: "Az esemény napja",
				start: "Mikor kezdődik",
				end: "Mikor ér véget",
				location: "Hol zajlik",
				description: "A leírása",
				url: "A linkje",
				calendar: "A naptár neve",
				uid: "Az esemény azonosítója",
				link: "A bejegyzés webcíme",
				content: "A teljes szöveg Markdownként",
				html: "A teljes szöveg úgy, ahogy a hírcsatorna küldte (HTML)",
				excerpt: "Rövid, egyszerű szöveges összefoglaló",
				published: "Mikor jelent meg",
				author: "Ki írta",
				feed: "A hírcsatorna neve",
				feedUrl: "A hírcsatorna címe",
				categories: "A kategóriái, listaként",
				image: "A képének címe",
				id: "A bejegyzés azonosítója a hírcsatornában",
				today: "A mai dátum",
				now: "A mostani dátum és idő",
			},
			filterDocs: {
				date: { syntax: "date:\"YYYY-MM-DD\"", desc: "Dátum formázása (moment.js-tokenek)" },
				lower: { syntax: "lower", desc: "kisbetűs" },
				upper: { syntax: "upper", desc: "NAGYBETŰS" },
				title: { syntax: "title", desc: "Minden Szó Nagy Kezdőbetűvel" },
				capitalize: { syntax: "capitalize", desc: "Nagy kezdőbetű" },
				trim: { syntax: "trim", desc: "Szóközök levágása mindkét végéről" },
				truncate: { syntax: "truncate:80", desc: "Megadott hosszra vágás, …-tal" },
				replace: { syntax: "replace:\"a\",\"b\"", desc: "Minden a cseréje b-re" },
				default: { syntax: "default:\"text\"", desc: "Ezt használja, ha az érték üres" },
				split: { syntax: "split:\",\"", desc: "Szövegből lista" },
				join: { syntax: "join:\", \"", desc: "Listából szöveg" },
				first: { syntax: "first", desc: "A lista első eleme" },
				last: { syntax: "last", desc: "A lista utolsó eleme" },
				list: { syntax: "list", desc: "Markdown felsorolás" },
				wikilink: { syntax: "wikilink", desc: "Minden elem [[Hivatkozás]] lesz" },
				link: { syntax: "link:\"label\"", desc: "Markdown-link a címre" },
				blockquote: { syntax: "blockquote", desc: "Minden sor idézése >-jellel" },
				safe_name: { syntax: "safe_name", desc: "A fájlnévben nem megengedett karakterek elhagyása" },
			},
			preview: "Előnézet",
			previewOf: (name: string) => `Kitöltve ebből: „${name}”.`,
			previewSample: "Kitöltve egy kitalált példából.",
			previewTemplate: (path: string) => `(előbb ${az(path)} ${path} szövege)`,
			copied: (text: string) => `Másolva: ${text}`,
			sampleEvent: {
				title: "Projektindító megbeszélés",
				location: "4-es terem",
				description: "Napirend: célok, felelősök, első mérföldkő.",
				calendar: "Munka",
			},
			sampleEntry: {
				title: "Heti összefoglaló #42",
				feed: "Példa hírlevél",
				author: "Kovács Anna",
				content: "Ezen a héten: három dolog, amit érdemes elolvasni, és egy, amit nyugodtan kihagyhatsz.",
			},
		},
		rss: {
			feeds: "Hírcsatornák",
			namePlaceholder: "Név (opcionális)",
			urlPlaceholder: "https://example.com/feed.xml",
			addFeed: "Hírcsatorna hozzáadása",
			removeFeed: "Hírcsatorna eltávolítása",
			github: "Hozzáadás GitHubról",
			githubDesc:
				"Add meg a tárolót owner/repo alakban (vagy illeszd be az URL-jét), és válaszd ki, mit követsz: a Hearth elkészíti hozzá az Atom-hírcsatornát.",
			githubPlaceholder: "owner/repo",
			githubReleases: "Kiadások",
			githubCommits: "Commitok",
			githubBoth: "Kiadások és commitok",
			githubAdd: "Tároló hozzáadása",
			githubInvalid: "Add meg a tárolót owner/repo alakban.",
			githubReleasesName: "{repo} – kiadások",
			githubCommitsName: "{repo} – commitok",
			mergeAll: "Összevont „Mind” fül",
			mergeAllDesc:
				"Egy első fül, amely minden hírcsatornát egy folyamba von össze, a legújabbal kezdve.",
			display: "Megjelenítés",
			layout: "Elrendezés",
			layoutDesc: "Hogyan jelenjen meg az egyes elem.",
			layoutList: "Lista (cím + dátum)",
			layoutCards: "Kártyák (kivonat + kép)",
			layoutCompact: "Tömör (főcímek)",
			itemLimit: "Elemek hírcsatornánként",
			itemLimitDesc: "Hány friss elemet mutasson.",
			refresh: "Automatikus frissítés (perc)",
			refreshDesc: "Milyen gyakran töltse újra a hírcsatornákat. 0 = csak megnyitáskor.",
			showImages: "Képek mutatása",
			showImagesDesc: "Az elemek bélyegképeit mutatja, ha a hírcsatorna megadja őket.",
			showExcerpt: "Kivonat mutatása",
			showExcerptDesc: "Rövid szövegrészlet minden elem alatt.",
			showDate: "Dátum mutatása",
			showDateDesc: "Minden elem megjelenési idejét mutatja.",
			reading: "Olvasás",
			openIn: "Bejegyzések megnyitása itt",
			openInDesc:
				"Hova visz a kattintás egy bejegyzésre. A weboldal nélküli bejegyzés (például egy hírlevél) mindig a Hearth olvasójában nyílik meg.",
			openInBrowser: "Böngésző",
			openInDialog: "Olvasó (ablak)",
			openInTab: "Olvasó (fül)",
			readerImages: "Képek az olvasóban",
			readerImagesDesc:
				"A kép a küldő szerveréről töltődik le, ami elárulja neki, hogy megnyitottad a bejegyzést; a hírlevelek számítanak erre. A Kérdezzen beállítás egy gombot mutat a betöltésükhöz.",
			imagesAsk: "Kérdezzen",
			imagesAlways: "Mindig betölt",
			imagesNever: "Soha nem tölt be",
			unreadOnly: "Csak olvasatlanok",
			unreadOnlyDesc: "Csak a még meg nem nyitott bejegyzéseket listázza. A kártyán lévő szűrőgomb is ezt kapcsolja.",
			noteHeading: "Mentés jegyzetként",
			noteDesc:
				"Mit készít a „Mentés jegyzetként” az olvasóban egy bejegyzésből: egy sablont, mint az Obsidian Web Clipperé; minden mező elfogad {{…}} változókat, és a szűrők alakítják őket.",
			noteEnabled: "„Mentés jegyzetként” felkínálása",
			noteEnabledDesc: "A művelet megjelenik az olvasóban és a bejegyzés menüjében.",
		},
		market: {
			symbols: "Szimbólumok",
			symbolsDesc: "Mit követ a kártya, a megjelenítés sorrendjében. Az egyeszközös stílusok az elsőt mutatják.",
			noSymbols: "Még semmi: keress lent, vagy írj be egy szimbólumot, és add hozzá úgy, ahogy van.",
			moveUp: "Feljebb",
			moveDown: "Lejjebb",
			remove: "Eltávolítás",
			holding: "Állomány",
			quantity: "Darab",
			cost: "Átlagos bekerülési ár",
			search: "Hozzáadás",
			searchDesc:
				"Keress név vagy szimbólum alapján, vagy írj be egyet, és add hozzá úgy, ahogy beírtad: AAPL, 0700.HK, 510300, EUR/USD, BTC-USD, fund:161725, cg:bitcoin.",
			searchDisabled: "A keresés ki van kapcsolva, amíg a külső hívások tiltva vannak. Beírt szimbólumot így is hozzáadhatsz.",
			searchPlaceholder: "Apple, 沪深300, EUR/USD…",
			searchEmpty: "Előbb írj be egy nevet vagy szimbólumot",
			searchButton: "Keresés",
			addTyped: "Hozzáadás beírt formában",
			noResults: "Nincs találat. Próbáld magát a szimbólumot, vagy add hozzá beírt formában.",
			add: "Hozzáadás",
			added: "Hozzáadva",
			appearance: "Megjelenés",
			style: "Stílus",
			styleDesc: "A Minimál, a Reflektor és a Grafikon egy eszközt mutat; a többi mindet.",
			styles: {
				minimal: "Minimál: az ár és a változása",
				spotlight: "Reflektor: ár, grafikon és adatok",
				chart: "Grafikon: széltől szélig",
				list: "Figyelőlista",
				tiles: "Csempék",
				ticker: "Futószalag",
				portfolio: "Portfólió",
				lookup: "Kereső: keresés a kártyán",
			},
			design: "Dizájn",
			designDesc: "Classic, vagy Material 3 Expressive: címkegombok, tónusos tárolók a kiemelőszínedben és lágy formák.",
			designClassic: "Classic",
			designExpressive: "Expressive",
			upColor: "Emelkedés színe",
			upColorDesc: "A világ nagy részén zöld jelzi az emelkedést; Kínában, Japánban és Koreában piros. Az Automatikus az Obsidian nyelvét követi.",
			upColorAuto: "Automatikus",
			upColorGreen: "Zöld fel, piros le",
			upColorRed: "Piros fel, zöld le",
			range: "Grafikon időtávja",
			rangeDesc: "Az időszak, amelyet a mini grafikonok lefednek.",
			rangeDescSingle: "Az időtáv, amellyel a grafikon megnyílik. A kártyán lévő címkegombokkal váltható.",
			change: "A változás megjelenítése",
			changePercent: "Százalék",
			changeAbsolute: "Összeg",
			changeBoth: "Mindkettő",
			baseCurrency: "Portfólió pénzneme",
			baseCurrencyDesc: "Az összesítéseket erre váltja át az EKB napi árfolyamain.",
			baseCurrencyAuto: "Automatikus (a legtöbb állomány szerint)",
			animate: "A szalag görgetése",
			animateDesc: "Kikapcsolva a szalag áll, és kézzel görgethető. Csökkentett teljesítményszinten mindig ki van kapcsolva.",
			display: "Mi jelenjen meg",
			showName: "Nevek",
			showSparkline: "Mini grafikonok",
			showStats: "Adatok",
			showMarketState: "Nyitva vagy zárva van a piac",
			showUpdated: "Utolsó frissítés",
			refresh: "Frissítés gyakorisága (perc)",
			refreshDesc: "0 esetén csak a tábla megnyitásakor frissít. Az árfolyamokon a kártyák osztoznak, a zárt piacot pedig legfeljebb félóránként ellenőrzi.",
		},
		tension: {
			about: "Kagi News · Világfeszültség",
			aboutDesc:
				"A Kagi News egy nyelvi modellel olvastatja el a nap világhíreit, és 0-tól (nyugalom) 100-ig (lángokban áll a világ) pontozza a globális feszültséget. Ez egy modell értékelése a hírekről, nem mérés. A kártyára kattintva megnyílik az index a Kagi Newson.",
			appearance: "Megjelenés",
			style: "Stílus",
			styleDesc: "A minimalista a pontszámot és annak helyét mutatja a skálán; a művészi egy falut fest, amely a pontszám emelkedésével a békéből háborúba fordul.",
			styleMinimal: "Minimalista",
			styleArtistic: "Művészi",
			animate: "Animáció",
			animateDesc: "Mozogjon a dioráma: a szélmalom, a füst, a repülők. A teljesítményszint és a csökkentett mozgás ettől még megállíthatja.",
			display: "Mi jelenjen meg",
			showBand: "Sáv (Hűvös … Izzó)",
			showSummary: "AI-magyarázat",
			showSummaryDesc: "Amit a Kagi nyelvi modellje írt arról, miért ott áll a pontszám, ahol.",
			summaryLength: "Magyarázat hossza",
			summarySentence: "Első mondat",
			summaryFull: "Teljes",
			showScale: "Skála",
			showChange: "Változás tegnap óta",
			showChangeDesc: "Hány pontot mozdult a pontszám az előző nap óta.",
			showHistory: "Előzmények",
			historyDays: "Előzmények időtávja",
			days: (n: number) => `${n} nap`,
			showUpdated: "Utolsó frissítés",
			refresh: "Ellenőrzés gyakorisága (perc)",
			refreshDesc: "A Kagi naponta egyszer tesz közzé új indexet, ezért a kártya addig nem kérdez semmit, amíg el nem telt egy nap az utolsó óta; utána ilyen gyakran ellenőriz, amíg az új meg nem érkezik. 0 esetén csak a tábla megnyitásakor ellenőriz.",
		},
		weather: {
			location: "Helyszín",
			search: "Hely keresése",
			searchDesc:
				"Keresés név alapján — a Hearth a kártyán tárolja a koordinátákat, így ez " +
				"a keresés csak egyszer történik meg.",
			searchDisabled:
				"A helykeresés nem érhető el, amíg a külső hívások ki vannak kapcsolva a Hearth " +
				"beállításaiban. A koordinátákat lent így is megadhatod.",
			searchPlaceholder: "Prága, Lisszabon, Kiotó…",
			searchButton: "Keresés",
			searchEmpty: "Írd be a keresett hely nevét.",
			searchNoResults: "Egy hely sem egyezik ezzel a névvel.",
			usePlace: "Használat",
			reuse: "Helyszín újrahasználása",
			reuseDesc: "Egy hely, amely már be van állítva valamelyik időjárás-kártyádon.",
			reusePick: "Válassz helyszínt…",
			unnamedPlace: "(névtelen hely)",
			clearPlace: "Helyszín törlése",
			coordinates: "Koordináták",
			coordinatesDesc: "Szélesség és hosszúság tizedes fokban, ha inkább nem keresnél.",
			latPlaceholder: "50.08",
			lonPlaceholder: "14.44",
			placeName: "Címke",
			placeNameDesc: "Minek nevezze a kártya ezt a helyet.",
			placeNamePlaceholder: "Otthon",

			appearance: "Megjelenés",
			style: "Stílus",
			styleDesc: "Mennyit mutasson a kártya az előrejelzésből.",
			styleMinimal: "Minimalista (ikon + hőmérséklet)",
			styleCompact: "Tömör (egy sor)",
			styleDetailed: "Részletes (mérőszámok rácsa)",
			styleForecast: "Előrejelzés (óránkénti görbe)",
			styleArtistic: "Művészi (festett égbolt)",
			styleMoon: "Hold (ma éjjeli fázis)",
			design: "Dizájn",
			designDesc:
				"Klasszikus vonalas ikonok és festett égbolt, vagy Material 3 Expressive: lapos időjárás-rajzok, chipek és tónusos tárolók a kiemelőszínedben.",
			designClassic: "Klasszikus",
			designExpressive: "Expresszív",
			styleDaylight: "Nappal (a nap íve)",
			animate: "Égbolt animálása",
			animateDesc:
				"Sodródó felhők, hulló eső és pislákoló csillagok. Energiatakarékos módban mindig ki van kapcsolva.",
			animateMoonDesc:
				"A hold a helyére emelkedik és lebeg, alakja fordul, a csillagok pislákolnak. Energiatakarékos módban mindig ki van kapcsolva.",
			animateSunDesc:
				"A nap végigjárja az ívét az aktuális óráig, és ott megfordul. Energiatakarékos módban mindig ki van kapcsolva.",
			moonLayout: "Elrendezés",
			moonLayoutDesc: "Minden a ma éjjeli holdról, vagy csak a hold és az, hogy hol tart a hónapban.",
			moonLayoutFull: "Teljes (éjszakai égbolt és részletek)",
			moonLayoutClean: "Letisztult (hold és hónap)",

			units: "Mértékegységek",
			tempUnit: "Hőmérséklet",
			tempUnitC: "Celsius (°C)",
			tempUnitF: "Fahrenheit (°F)",
			windUnit: "Szélsebesség",
			windUnitKmh: "Kilométer per óra (km/h)",
			windUnitMs: "Méter per másodperc (m/s)",
			windUnitMph: "Mérföld per óra (mph)",
			windUnitKn: "Csomó (kn)",
			precipUnit: "Csapadék",
			precipUnitMm: "Milliméter (mm)",
			precipUnitInch: "Hüvelyk (in)",
			hourFormat: "Időformátum",
			hourFormatAuto: "Automatikus (területi beállítás)",
			hourFormat12: "12 órás",
			hourFormat24: "24 órás",

			display: "Mi jelenjen meg",
			showLocation: "Helynév",
			showCondition: "Időjárási állapot",
			showFeelsLike: "Hőérzet",
			showHighLow: "Mai legmagasabb és legalacsonyabb",
			showHumidity: "Páratartalom",
			showWind: "Szél",
			showPrecip: "Csapadék",
			showPrecipDesc: "Az eső esélye és a lehullott mennyiség, plusz óránkénti esélyek.",
			showUv: "UV-index",
			showPressure: "Légnyomás",
			showSun: "Napkelte és napnyugta",
			showUpdated: "Utolsó frissítés",
			hourlyCount: "Órák előre",
			hourlyCountDesc: "Hány órát fed le az óránkénti sáv. 0 esetén elrejti.",
			dailyCount: "Napok előre",
			dailyCountDesc: "Hány napot fed le a napi előrejelzés. 0 esetén elrejti.",
			refresh: "Automatikus frissítés (perc)",
			refreshDesc: "Milyen gyakran töltse le újra az előrejelzést. 0 = csak megnyitáskor.",
		},
		jira: {
			host: "Jira-kiszolgáló",
			hostDesc: "A Jira-oldal originje. Személyes hozzáférési token küldésekor HTTPS szükséges.",
			hostPlaceholder: "https://jira.example.com",
			pat: "Személyes hozzáférési token",
			patDesc: "A kártyához használt Bearer PAT. A Hearth bővítményadataiban tárolódik.",
			apiBase: "API-alapútvonal",
			apiBaseDesc: "Relatív Jira REST-útvonal. A teljes URL-eket elutasítja.",
			apiBasePlaceholder: "/rest/api/latest",
			savedFilter: "Mentett szűrő",
			savedFilterDesc: "Töltsd be a kedvenc Jira-szűrőidet, majd válassz egyet.",
			selectedFilter: (name: string) => `Kiválasztva: ${name}`,
			loadFilters: "Kedvenc szűrők betöltése",
			chooseFilter: "Válassz szűrőt…",
			noFavoriteFilters: "A Jira nem adott vissza kedvenc szűrőt.",
			loadFailed: "Nem sikerült betölteni a Jira-szűrőket. Ellenőrizd a kiszolgálót, az API-útvonalat és a tokent.",
			externalCallsDisabled:
				"A kedvenc szűrők nem tölthetők be, amíg a külső hívások ki vannak kapcsolva a Hearth beállításaiban.",
			controls: "Szűrővezérlők",
			maxResults: "Találatok maximális száma",
			maxResultsDesc: "A megjelenítendő szűrt jegyek legnagyobb száma, legfeljebb 200.",
			refresh: "Automatikus frissítés (perc)",
			refreshDesc: "Milyen gyakran frissüljön a Jira. 0 = csak megnyitáskor vagy kézi frissítéskor.",
			cache: "Gyorsítótár-időköz (perc)",
			cacheDesc: "Meddig maradjanak a memóriában a sikeres Jira-válaszok. 0 kikapcsolja a gyorsítótárat.",
		},
		leaf: {
			view: "Befogadott nézet",
			viewDesc:
				"Egy alap- vagy közösségi bővítmény regisztrált oldalpanel-nézete " +
				"(naptár, vázlat, címkepanel, kanban…). A lista attól függ, mely " +
				"bővítmények vannak bekapcsolva.",
			pickPlaceholder: "Válassz nézetet…",
			none: "Nem található befogadható nézet. Kapcsolj be egy bővítményt, amely oldalpanel-nézetet biztosít.",
			file: "Megjelenítendő fájl",
			fileDesc:
				"Nem kötelező. Egy adott széfbeli fájl megnyitása a befogadott nézetben — egy " +
				"Excalidraw-rajz, egy vászon, egy jegyzet. Hagyd üresen, ha a nézetet " +
				"fájl nélkül szeretnéd megjeleníteni (egyes nézetek ekkor üres vagy „új fájl” képernyőt mutatnak).",
			filePlaceholder: "pl. Drawings/Sketch.excalidraw.md",
			pickFile: "Fájl kiválasztása",
			clearFile: "Fájl törlése",
			hideHeader: "Nézet fejlécének elrejtése",
			hideHeaderDesc:
				"A befogadott nézet saját fejlécének elrejtése — a morzsamenü, az előre/vissza " +
				"nyilak és a menü. Hasznos, ha a kártya egyetlen fájlt mutat.",
			perfLabel: "Teljesítmény",
			perfNote:
				"Ez messze a Hearth legnehezebb kártyája. Egy másik bővítmény " +
				"teljes nézetét futtatja élőben a táblán belül, így annak a " +
				"bővítménynek a saját időzítői, figyelői és renderelése addig futnak, amíg " +
				"a tábla nyitva van — minden ilyen kártya újra ennyibe kerül. Legfeljebb egyet-kettőt " +
				"használj, és szerényebb hardveren számíts lassabb táblára.",
			perfNoteTier:
				"Lejjebb vetted a teljesítményszintet. Ez a kártyát nem tudja " +
				"lelassítani — a befogadott nézet maga kezeli magát —, így ez az egyetlen kártya, " +
				"amelyet érdemes eltávolítani, ha a tábla még mindig nehéznek tűnik.",
			note: "Béta",
			noteDesc:
				"Egy másik bővítmény nézetét jeleníti meg a kártyán belül. Egyes nézetek " +
				"oldalsávra számítanak, és itt furcsán jelenhetnek meg vagy méreteződhetnek.",
		},
		pet: {
			species: "Állat",
			name: "Név",
			nameDesc: "Hogy hívják. Hagyd üresen, és az állat nevét kapja.",
			colors: "Színek",
			colorsDesc:
				"Test és kiemelés. A körvonal, az árnyékolás és a has a test " +
				"színéből származik.",
			colorsReset: "Vissza az állat saját színeihez",
			size: "Méret",
			sizeSmall: "Kicsi",
			sizeMedium: "Közepes",
			sizeLarge: "Nagy",
			metric: "Mivel eteted",
			metricDesc: "Melyik széfbeli tevékenységet követi a kisállat hangulata.",
			metricModified: "Szerkesztett jegyzetek",
			metricCreated: "Létrehozott jegyzetek",
			moods: "Hangulatok",
			moodsDesc:
				"Hol kezdődnek az egyes hangulatok. Semmi nem teheti itt beteggé a kisállatot, és " +
				"nem is veszítheted el — egy csendes széf csak elaltatja, és bármilyen írás " +
				"azonnal felébreszti.",
			moodsReset: "Vissza az alapértelmezett hangulatokhoz",
			excitedAt: "Ugrál örömében ennyitől",
			excitedAtDesc: "Ma érintett jegyzetek, vagy több.",
			happyAt: "Boldog ennyitől",
			happyAtDesc: "Ma érintett jegyzetek — a jó napod.",
			contentAt: "Elégedett ennyitől",
			contentAtDesc: "Ma érintett jegyzetek. Ez alatt a kisállat unatkozik.",
			sleepyAfter: "Elalszik ennyi után",
			sleepyAfterDesc:
				"Percek, amikor semmi nem változott sehol a széfben. A kisállat " +
				"hangulatától és attól függetlenül elalszik, milyen jó volt a nap, és bármilyen tevékenység " +
				"ott ébreszti fel újra, ahol a nap abbahagyta.",
			pettedFor: "Egy simogatás ennyi ideig tart",
			pettedForDesc: "Garantált boldogság percekben, miután a kisállatra kattintasz.",
			nightSleep: "Éjszaka",
			nightSleepDesc:
				"Mit tehet az óra. A csendes hajnali óra az óra miatt van, nem " +
				"elhanyagolás — egy jó nap így is jó napnak látszik, és a simogatás " +
				"felébreszti a kisállatot, bármit állítasz itt be.",
			nightOff: "Semmit — csak a széf számít",
			nightQuiet: "Az unatkozó vagy elégedett kisállat inkább alszik",
			nightAlways: "Éjszaka mindig alszik",
			nightWindow: "Az éjszaka tartama",
			nightWindowDesc: "Helyi idő szerint. Az időszak átnyúlhat éjfélen.",
			eyesFollow: "A szeme követi a mutatót",
			eyesFollowDesc: "Az alvó kisállat csukva tartja a szemét, bármit állítasz itt be.",
			eyesOff: "Soha",
			eyesCard: "A saját kártyáján",
			eyesBoard: "Bárhol a táblán",
			showName: "Név megjelenítése",
			showMood: "Hangulat megjelenítése",
			showActivity: "Mai tevékenység megjelenítése",
		},
		vaultPet: {
			missing: "A Vault Pet nincs telepítve",
			missingDesc:
				"Ez a kártya a Vault Pet közösségi bővítménynek ad otthont. Telepítsd és kapcsold be, " +
				"és a kártya magától megtelik — ezek a beállítások mindenképp megmaradnak.",
			display: "Megjelenítés",
			displayDesc:
				"Mindkettő a Vault Pet sajátja: a kis kártya, amelyet jegyzetbe tud szúrni, " +
				"vagy a házikó-nézete, itt megjelenítve az oldalsáv helyett.",
			displayPet: "A kisállat",
			displayHouse: "A kisállat házikója",
			showHeader: "A házikó címsorának megtartása",
			showHeaderDesc:
				"A befogadott nézet saját fejléce alapból rejtett — a kártyának már " +
				"van egy.",
			openButton: "„Kisállat házikójának megnyitása” gomb",
			openButtonDesc:
				"Egy gomb a kártya sarkában, amely megnyitja a Vault Pet házikóját az " +
				"oldalsávban, ugyanúgy, mint a szalagikonja.",
		},
		taskchute: {
			missing: "A TaskChute Plus nincs telepítve",
			missingDesc:
				"Ez a kártya a TaskChute saját feladatait és naplóit olvassa. Telepítsd és kapcsold be " +
				"a bővítményt, és a kártya magától megtelik — a lenti választás mindenképp " +
				"megmarad.",
			view: "Megjelenítés",
			viewDesc:
				"A TaskChute három saját felülete kicsiben: a mai feladatok " +
				"indítással és leállítással, egy heti áttekintés vagy a tevékenységi hőtérkép.",
			viewTasks: "Mai feladatok",
			viewOverview: "Áttekintés",
			viewHeatmap: "Hőtérkép",
		},
		design: {
			name: "Dizájn",
			desc: "Klasszikus, vagy Material 3 Expressive: tónusos tárolók a kiemelőszínedben, pirulák és lágy formák.",
			classic: "Klasszikus",
			expressive: "Expresszív",
			followDefault: (design: string) => `Alapértelmezett (${design})`,
		},
		colors: {
			heading: "Színek",
			headingDesc: "A kártya kiemelőszíne és háttérárnyalata.",
			clearAccent: "Kiemelőszín törlése",
			clearBackground: "Háttér törlése",
			cardOpacity: "Kártya átlátszatlansága",
			cardOpacityDesc:
				"Átlátszó kártyafelület (felülírja a tábla alapértelmezését).",
			cardBlur: "Kártya elmosása",
			cardBlurDesc:
				"Matt üveg hatású elmosás a kártya mögött (felülírja a tábla alapértelmezését). 100% alatti átlátszatlanság kell hozzá.",
			cardBorderWidth: "Kártya szegélye",
			cardBorderWidthDesc:
				"A kártya szegélyvastagsága (felülírja a tábla alapértelmezését). 0 eltávolítja a szegélyt és a cím alatti vonalat.",
			useDashboardDefault: "A tábla alapértelmezésének használata",
		},
		size: {
			heading: "Méret",
			headingDesc:
				"Szélesség (a tábla %-ában) és magasság (pixelben). Vagy egyszerűen húzd a kártya bármelyik szélét vagy sarkát.",
			widthAria: "Szélesség a tábla százalékában",
			heightAria: "Magasság pixelben",
		},
		pin: {
			heading: "Kitűzés minden táblára",
			headingDesc:
				"A kártya megjelenítése minden táblán, közös definícióval és pozícióval.",
		},
		sidebar: {
			heading: "Megnyitás oldalsávban",
			headingDesc:
				"A kártya megjelenítése az Obsidian jobb oldalsávjában, a jegyzeteid mellett. Ugyanaz a kártya marad — az itt végzett változtatások ott is megjelennek.",
		},
		command: {
			heading: "Hozzáadás a parancsmenühöz",
			headingDesc:
				"Saját parancs a kártyának, így futtatható a parancspalettáról vagy a szerkesztő / menüjéből, és lebegő ablakban nyílik meg.",
		},
		copy: {
			heading: "Másolás táblára",
			headingDesc:
				"A kártya másolatának hozzáadása egy másik tábla végéhez.",
			copy: "Másolás",
			copyTooltip: "A kártya másolása a kiválasztott táblára",
		},
	},

	// ---- Card bodies (rendered content) --------------------------------
	cards: {
		music: {
			play: "Lejátszás",
			pause: "Szünet",
			next: "Következő zeneszám",
			previous: "Előző zeneszám",
			shuffle: "Keverés",
			repeat: "Ismétlés",
			repeatNone: "Ismétlés: ki",
			repeatAll: "Ismétlés: teljes lejátszási sor",
			repeatOne: "Ismétlés: ez a zeneszám",
			volume: "Hangerő",
			seek: "Lejátszási pozíció",
			nothingPlaying: "Nincs lejátszás",
			queueEmpty: "Üres a lejátszási sor",
			openAlbum: "Album megnyitása",
			allAlbums: "Összes album",
			looseTracks: "Albumon kívüli zeneszámok",
			trackCount: (count: number) => `${count} zeneszám`,
			stereoIdle: "Tegyél valamit a lejátszási sorba a Stereóban",
			moreTracks: (shown: number, total: number) => `${shown} / ${total} zeneszám látható`,
			errorMissing: "Ez a fájl már nincs a széfben",
			errorPlayback: "Ez a fájl itt nem játszható le",
		},
		empty: {
			musicEmpty: "Adj hozzá zeneszámokat a kártya beállításaiban",
			musicFolderEmpty: "Nincs hangfájl ebben a mappában",
			musicStereoMissing:
				"Telepítsd és kapcsold be a Stereo bővítményt a Navidrome-ról vagy Subsonicról való lejátszáshoz",
			musicStereoUnconfigured: "Add meg a szervered címét a Stereo beállításaiban",
			searchNoQuery: "Adj meg lekérdezést a kártya beállításaiban",
			searchNoMatches: "Nincs találat",
			embedPickFile: "Válaszd ki a beágyazandó fájlt a beállításokban",
			embedSectionMissing: (section: string) => `Szakasz nem található: ${section}`,
			slideshowEmpty: "Adj hozzá képeket a kártya beállításaiban",
			slideshowFolderEmpty: "Nincs kép ebben a mappában",
			slideshowNotesEmpty: "Nincs jegyzet ebben a mappában",
			embedEnableBases: "Kapcsold be a Bases alapbővítményt a .base fájlok beágyazásához",
			embedEnableCanvas: "Kapcsold be a Canvas alapbővítményt a vásznak beágyazásához",
			embedInstallExcalidraw: "Telepítsd az Excalidraw bővítményt a rajzok beágyazásához",
			dailyEnable: "Kapcsold be a Daily notes alapbővítményt",
			periodicInstall: "Telepítsd a Periodic Notes bővítményt",
			journalsInstall: "Telepítsd a Journals bővítményt",
			scheduleNoSources:
				"Kapcsold be a Daily notes alapbővítményt, vagy iratkozz fel egy naptárra a kártya beállításaiban",
			webNoUrl: "Adj meg webes URL-t a beállításokban",
			bookmarksEnable: "Kapcsold be a Bookmarks alapbővítményt",
			bookmarksEmpty: "Még nincsenek könyvjelzők",
			favoritesEmpty: "Adj hozzá kedvenceket a beállításokban",
			recentEmpty: "Nincsenek legutóbbi fájlok",
			recentModifiedEmpty: "Még egy fájl sem módosult",
			folderEmpty: "Ez a mappa üres",
			folderMissing: (path: string) =>
				path ? `Nincs mappa itt: „${path}”` : "Válassz mappát a kártya beállításaiban",
			linksEmpty: "Adj hozzá linkeket a beállításokban",
			templaterEnable: "Kapcsold be a Templater bővítményt, hogy sablonokból hozhass létre jegyzeteket",
			templaterEmpty: "Adj hozzá sablont a kártya beállításaiban",
			tasksEnable:
				"Kapcsold be a TaskNotes bővítményt, vagy válts jelölőnégyzetes forrásra",
			tasksPluginEnable:
				"Kapcsold be a Tasks bővítményt, hogy itt olvashasd a feladatait — vagy állítsd a kártya forrását Markdown-jelölőnégyzetekre",
			tasksPluginSwitch: "Váltás jelölőnégyzetekre",
			tasksPluginTextOnly:
				"A Tasks bővítmény az Obsidianban rajzolja meg ezt a kártyát — a szöveges nézetek nem tudják megjeleníteni az eredményeit",
			tasksPluginQueryFailed: "A Tasks bővítmény nem tudta itt megrajzolni az eredményeit",
			tasksEmpty: "Nincsenek nyitott feladatok",
			tasksNoMatch: "Egy feladat sem felel meg a szűrőnek vagy a füleknek",
			matrixNeedsPriorities:
				"A mátrix prioritás szerint rendezi a feladatokat — kapcsold be a „Dátumok és prioritások” opciót " +
				"a kártya beállításaiban, hogy ki tudja olvasni őket.",
			kanbanNoBoard:
				"Nem található Kanban-tábla — válassz egy tábla-jegyzetet a kártya beállításaiban, vagy hozz létre egyet a Kanban bővítménnyel",
			dataviewEnable: "Kapcsold be a Dataview bővítményt a lekérdezések futtatásához",
			dataviewNoQuery: "Adj meg Dataview-lekérdezést a kártya beállításaiban",
			datacoreEnable: "Kapcsold be a Datacore bővítményt a lekérdezések futtatásához",
			datacoreNoQuery: "Adj meg Datacore-lekérdezést a kártya beállításaiban",
			datacoreBadQuery: "A Datacore nem tudta értelmezni ezt a lekérdezést",
			datacoreOneQuery:
				"Egy kártya egy lekérdezést futtat — ez többnek tűnik. Csak azt az egyet tartsd meg, amelyiket szeretnéd, utána megjegyzés nélkül.",
			datacoreFailed: "A Datacore nem tudta futtatni ezt a kártyát",
			gitEnable: "Kapcsold be a Git bővítményt a széfed tárolójának kezeléséhez",
			gitNotReady: "Még nincs megnyitott tároló — állíts be egyet a Git bővítményben",
			rssNoSources: "Adj hozzá hírcsatornát a kártya beállításaiban",
			weatherNoLocation: "Válassz helyszínt a kártya beállításaiban",
			marketNoSymbols: "Adj hozzá részvényt, alapot, devizát vagy kriptót a kártya beállításaiban",
			renderFailed: "Ezt a kártyát nem sikerült megrajzolni — a részleteket lásd a konzolon",
			leafPickView: "Válassz bővítménynézetet a kártya beállításaiban",
			boardPickView: "Válassz nézetet ehhez a táblához a tábla beállításaiban",
			boardPickCard: "Ezen a táblán még nincs kártya — adj hozzá egyet a kitöltéséhez",
			boardNeedsFile: "Válassz fájlt ehhez a táblához a tábla beállításaiban",
			leafViewMissing:
				"Ez a nézet nem érhető el — kapcsold be az azt biztosító bővítményt",
			vaultPetInstall: "Telepítsd a Vault Pet bővítményt, hogy itt tarthass kisállatot",
			vaultPetNoHouse:
				"A Vault Pet házikója nem érhető el — kapcsold be a bővítményt, vagy frissítsd",
			taskChuteInstall: "Telepítsd a TaskChute Plust, hogy itt mutassa a napodat",
			taskChuteUnsupported:
				"A TaskChute nézete nem adta át, amire ennek a kártyának szüksége van — frissítsd a TaskChute Plust",
			taskChuteNoData:
				"Még nincsenek TaskChute-naplók — futtass egy feladatot a TaskChute-ban, aztán gyere vissza",
			operonEnable: "Kapcsold be az Operon bővítményt a feladatai megjelenítéséhez",
			operonDisabled:
				"Az Operon-integráció ki van kapcsolva — kapcsold be itt: Beállítások → Hearth → Integrációk",
			operonUnsupported:
				"Az Operon fejlesztői API-ja csak asztali gépen érhető el, és Obsidian 1.12.2 vagy újabb kell hozzá",
			operonPending:
				"Hagyd jóvá a Hearth-öt itt: Beállítások → Operon → Core → General → Developer API Integrations",
			operonSuspended:
				"Az Operon felfüggesztette a Hearth hozzáférését — nézd át az Operon Developer API Integrations részében",
			operonRevoked:
				"Az Operon-hozzáférést visszavonták — add meg újra az Operon Developer API Integrations részében",
			operonBooting: "Az Operon még indul",
			operonError: "Az Operon elutasította a kapcsolatot",
			operonNoTasks: "Egy Operon-feladat sem felel meg",
			operonNoAgenda: "Ebben az időablakban nincs semmi ütemezve",
			operonNoColumns: "Nincs megjeleníthető Operon-állapot — válassz folyamatot a kártya beállításaiban",
		},
		folder: {
			browse: "Mappa böngészése",
			/** The card's last row: what it isn't showing. */
			more: (n: number) => `Még ${n}…`,
			missing: "Ez a mappa már nincs a széfben.",
			/** The path row's back arrow, and the vault's own name in it. */
			up: (name: string) => `Fel ide: ${name}`,
			vaultRoot: "a széf gyökere",
			/** The browser's own controls, beside the breadcrumb. */
			showList: "Megjelenítés listaként",
			showTiles: "Megjelenítés csempékként",
			openInTab: "Megnyitás új fülön",
			/** Folding a subfolder's section in the browser, one or all of them. */
			collapse: (name: string) => `${name} összecsukása`,
			expand: (name: string) => `${name} kibontása`,
			collapseAll: "Minden mappa összecsukása",
			expandAll: "Minden mappa kibontása",
		},
		operon: {
			loading: "Operon olvasása…",
			untitled: "Névtelen feladat",
			settling: "Az Operon még rendeződik",
			timerIdle: "Nem fut időmérő",
			timerStarting: "Indítás…",
			timerStopping: "Leállítás…",
			timerUnassigned: "Hozzá nem rendelt idő",
			truncated: (shown: number, total: number) => `${shown} / ${total} látható`,
			readFailed: (reason: string) => `Az Operon nem tudott válaszolni: ${reason}`,
			/** Operon's own words, shown verbatim under an empty state so the
			 * problem is diagnosable instead of guessed at. */
			errorDetail: (code: string, reason: string) => (reason ? `${code} — ${reason}` : code),
			addTask: "Feladat hozzáadása",
			moveTo: "Áthelyezés ide",
			targetDaily: "Az Operon úgy van beállítva, hogy az új soron belüli feladatokat a mai napi jegyzetbe tegye.",
			targetFile: (path: string) => `Az Operon úgy van beállítva, hogy az új soron belüli feladatokat ide tegye: ${path}.`,
			targetActive: "Az Operon úgy van beállítva, hogy az új soron belüli feladatokat az aktív fájlba tegye.",
			targetAsk:
				"Az Operon úgy van beállítva, hogy minden új soron belüli feladatnál megkérdezze, hová kerüljön, amire egy tábla " +
				"kártyája nem tud válaszolni — válaszd inkább a „Saját jegyzet” lehetőséget ezen a kártyán.",
			targetNote: (folder: string) =>
				folder
					? `Az Operon úgy van beállítva, hogy az új feladatokat jegyzetként hozza létre itt: ${folder}.`
					: "Az Operon úgy van beállítva, hogy az új feladatokat saját jegyzetként hozza létre.",
			addTaskPlaceholder: "Mit kell megcsinálni?",
			addTaskDue: "Esedékesség dátuma",
			confirmTitle: "Az Operon megerősítést kér",
			/** Operon assessed the change and asked for consent; its own summary
			 * of what would happen is shown rather than Hearth's guess at it. */
			confirmMessage: (risk: string, effects: string) =>
				effects
					? `Az Operon szerint a változtatás kockázata: ${risk}. ${effects}`
					: `Az Operon szerint a változtatás kockázata: ${risk}.`,
			confirmApply: "Alkalmazás",
		},
		templater: {
			untitledTile: "Új jegyzet",
			vaultRoot: "Alapértelmezett hely",
			untitledNote: "Névtelen",
			createsIn: (destination: string) => `Létrehozás helye: ${destination}`,
			promptTitle: "Az új jegyzet neve",
			promptPlaceholder: "Miről szól?",
		},
		pet: {
			species: {
				cat: "Macska",
				dog: "Kutya",
				bird: "Madár",
				fox: "Róka",
				frog: "Béka",
				blob: "Paca",
			},
			moodExcited: "Ugrál örömében",
			moodHappy: "Boldog",
			moodContent: "Elégedett",
			moodBored: "Kicsit unatkozik",
			moodSleepy: "Mélyen alszik",
			moodNight: "Éjszakára elaludt",
			petHint: "Kattints a simogatáshoz",
			todayCount: (count: number, metric: "modified" | "created") =>
				metric === "created"
					? `Ma ${count} új jegyzet`
					: `Ma ${count} jegyzet`,
			streak: (days: number) => `${days} napos sorozat`,
		},
		vaultPet: {
			openHouse: "Kisállat házikójának megnyitása",
		},
		taskchute: {
			open: "TaskChute megnyitása",
			start: "Feladat indítása",
			stop: "Feladat leállítása és befejezése",
			done: "Kész",
			today: "Ma",
			noTime: "Nincs időpont",
			previousDay: "Előző nap",
			nextDay: "Következő nap",
			changeTime: "Időpont módosítása…",
			dropHere: "Dobj ide egy feladatot",
			progress: (done: number, total: number) => `${done}/${total} kész`,
			minutesToday: "perc ma",
			weekDone: "kész · 7 nap",
			weekMinutes: "összesen · 7 nap",
			heatmapHeading: "Tevékenység",
			addTask: "Feladat hozzáadása",
			more: "Feladatműveletek",
			moveUp: "Mozgatás fel",
			moveDown: "Mozgatás le",
			moveToDate: "Áthelyezés dátumra…",
			duplicate: "Megkettőzés",
			delete: "Törlés",
			deleteTitle: "Törlöd ezt a feladatot?",
			deleteMessage: (name: string) => `${Az(name)} „${name}” törlődik a TaskChute-ból.`,
			moveDateTitle: "Feladat áthelyezése dátumra",
			moveDateLabel: "Dátum",
			moveDateSave: "Áthelyezés",
			legendLess: "Kevesebb",
			legendMore: "Több",
			noTasks: "Mára nincs semmi ütemezve",
			loading: "TaskChute betöltése…",
		},
		embed: {
			openFile: "Fájl megnyitása",
			editHint: "Dupla kattintás a szerkesztéshez",
			emptyNotePlaceholder: "Üres jegyzet…",
			emptyNoteHint: "Üres jegyzet — dupla kattintás a szerkesztéshez",
		},
		slideshow: {
			previous: "Előző kép",
			next: "Következő kép",
			pause: "Diavetítés szüneteltetése",
			play: "Diavetítés folytatása",
			openImage: "Kép megnyitása",
			openNote: "Jegyzet megnyitása",
			jump: "Ugrás egy képre",
		},
		text: {
			placeholder: "Jegyezz fel valamit…",
		},
		calculator: {
			placeholder: "2 + 2, 10 km to miles, 10 € to USD…",
			copyResult: "Eredmény másolása",
			copied: (value: string) => `Másolva: ${value}`,
			copyFailed: "Nem sikerült a vágólapra másolni",
		},
		rss: {
			allTab: "Összes",
			untitled: "(cím nélkül)",
			loading: "Hírcsatorna betöltése…",
			empty: "Nincs elem ebben a hírcsatornában",
			error: "Nem sikerült betölteni ezt a hírcsatornát",
			disabled: "A hírcsatornák ki vannak kapcsolva (külső hívások letiltva)",
			refresh: "Frissítés",
			nothingToOpen: "Ennek a bejegyzésnek nincs megnyitható linkje vagy szövege.",
			allFeeds: "Összes hírcsatorna",
			allRead: "Mindent elolvastál",
			unreadOnly: "Csak az olvasatlanok",
			showAll: "Összes bejegyzés megjelenítése",
			markAllRead: "Összes megjelölése olvasottként",
			markRead: "Megjelölés olvasottként",
			markUnread: "Megjelölés olvasatlanként",
			readHere: "Olvasás a Hearth-ben",
			openTab: "Olvasás új fülön",
			openBrowser: "Megnyitás böngészőben",
			saveNote: "Mentés jegyzetként",
			openNote: "Mentett jegyzet megnyitása",
			copyLink: "Link másolása",
			linkCopied: "Link másolva",
			reader: {
				title: "Olvasó",
				gone: "Ez a hírcsatorna-kártya már nem létezik.",
				noItems: "Itt nincs mit olvasni.",
				toggleList: "Lista megjelenítése vagy elrejtése",
				prevFeed: "Előző hírcsatorna",
				nextFeed: "Következő hírcsatorna",
				popOut: "Megnyitás fülön",
				prev: "Előző",
				next: "Következő",
				position: (at: number, of: number) => `${at} / ${of}`,
				keys: "← → bejegyzések · [ ] hírcsatornák · o megnyitás · s mentés · u olvasatlan · i képek · l lista",
				imagesBlocked: (n: number) => (n === 1 ? "1 kép nincs betöltve." : `${n} kép nincs betöltve.`),
				loadImages: "Képek betöltése",
				noteSaved: (path: string) => `Mentve ide: ${path}`,
				noteFailed: "Nem sikerült létrehozni a jegyzetet.",
			},
		},
		market: {
			types: {
				equity: "Részvény",
				etf: "ETF",
				fund: "Alap",
				index: "Index",
				currency: "Deviza",
				crypto: "Kripto",
				future: "Határidős",
				other: "",
			},
			states: {
				open: "Nyitva",
				pre: "Nyitás előtt",
				post: "Zárás után",
				closed: "Zárva",
			},
			/** The range switcher's chips — keep them short. */
			ranges: {
				"1d": "1N",
				"5d": "5N",
				"1mo": "1H",
				"6mo": "6H",
				"1y": "1É",
				"5y": "5É",
			},
			rangeNames: {
				"1d": "Egy nap",
				"5d": "Öt nap",
				"1mo": "Egy hónap",
				"6mo": "Hat hónap",
				"1y": "Egy év",
				"5y": "Öt év",
			},
			sources: {
				yahoo: "Yahoo Finance",
				tencent: "Tencent",
				eastmoney: "Eastmoney",
				coingecko: "CoinGecko",
				frankfurter: "EKB (Frankfurter)",
			},
			updated: (time: string) => `Frissítve: ${time}`,
			loadingShort: "Betöltés…",
			unavailable: "Nem elérhető",
			disabled: "A külső hívások ki vannak kapcsolva — az árfolyamok nem kérhetők le",
			noChart: "Ehhez az időtávhoz nincs grafikon",
			dayRange: "Napi sáv",
			yearRange: "52 hetes sáv",
			open: "Nyitó",
			prevClose: "Előző záró",
			volume: "Forgalom",
			currency: "Deviza",
			source: "Forrás",
			asOf: "Időpont",
			totalValue: "Teljes érték",
			noHoldings: "Add meg a kártya beállításaiban, hány egységed van",
			today: "Ma",
			totalGain: "Összesen",
			notConverted: (n: number) =>
				n === 1 ? "1 tétel kimaradt: nincs árfolyam a devizájához" : `${n} tétel kimaradt: nincs árfolyam a devizájukhoz`,
			units: (n: number) => `${n.toLocaleString()} egység`,
			position: "A pozíciód",
			unitsLabel: "Egységek",
			value: "Érték",
			avgCost: "Átlagos bekerülési ár",
			costBasis: "Bekerülési érték",
			openInBrowser: "Megnyitás böngészőben",
			refresh: "Frissítés",
			searchPlaceholder: "Részvény, alap, deviza vagy kripto keresése",
			searchDisabled: "A keresés ki van kapcsolva, amíg a külső hívások le vannak tiltva",
			searching: "Keresés…",
			noResults: "Nincs találat",
			lookupHint: "Keress bármire fent — névre, tickerre, alapkódra, devizapárra —, és add hozzá egy kattintással.",
			back: "Vissza",
			addToCard: "Hozzáadás a kártyához",
			onCard: "A kártyán",
			added: (name: string) => `Hozzáadva: ${name}`,
		},
		tension: {
			title: "Világfeszültség",
			bands: {
				cool: "Hűvös",
				mild: "Enyhe",
				warm: "Meleg",
				hot: "Forró",
				burning: "Izzó",
			},
			loading: "Hírek olvasása…",
			error: "Nem sikerült betölteni a Világfeszültség-indexet",
			disabled: "A világfeszültség ki van kapcsolva (külső hívások letiltva)",
			none: "A Kagi jelenleg nem tett közzé Világfeszültség-indexet",
			open: "A Világfeszültség-index megnyitása a Kagi Newson",
			aria: (score: number, band: string) => `Világfeszültség: ${score}/100, ${band}`,
			source: "AI-értékelés · Kagi News",
			updated: (when: string) => `Frissítve: ${when}`,
			historyTip: (days: number, lo: number, hi: number) => `Utolsó ${days} nap: ${lo}–${hi}`,
			changeTip: "Változás az előző nap óta",
		},
		weather: {
			loading: "Előrejelzés betöltése…",
			error: "Nem sikerült betölteni az előrejelzést",
			disabled: "Az időjárás ki van kapcsolva (külső hívások letiltva)",
			now: "Most",
			todayLabel: "Ma",
			feelsLike: (temp: string) => `Hőérzet: ${temp}`,
			highLow: (high: string, low: string) => `Max ${high} · Min ${low}`,
			updated: (time: string) => `Frissítve: ${time}`,
			humidity: "Páratartalom",
			wind: "Szél",
			precip: "Csapadék",
			uv: "UV",
			pressure: "Légnyomás",
			sunrise: "Napkelte",
			sunset: "Napnyugta",
			/** Compass points, clockwise from north. Indexed by the bearing's
			 * eighth — keep all eight, in this order. */
			compass: ["É", "ÉK", "K", "DK", "D", "DNy", "Ny", "ÉNy"],
			/** A span of time: "3 h 12 min", or just "40 min" under an hour. */
			duration: (h: number, m: number) => (h ? `${h} ó ${m} p` : `${m} p`),
			/** The moon style, and the moon's line in the full forecast. */
			moon: {
				label: "Hold",
				/** One per phase; see `moonPhaseKey`. */
				phases: {
					new: "Újhold",
					waxingCrescent: "Növő sarló",
					firstQuarter: "Első negyed",
					waxingGibbous: "Növő hold",
					full: "Telihold",
					waningGibbous: "Fogyó hold",
					lastQuarter: "Utolsó negyed",
					waningCrescent: "Fogyó sarló",
				},
				illuminated: (percent: string) => `${percent} megvilágítva`,
				age: (days: number) => `A holdhónap ${days}. napja (29-ből)`,
				nextFull: "Telihold",
				nextNew: "Újhold",
				moonrise: "Holdkelte",
				moonset: "Holdnyugta",
				inDays: (days: number) =>
					days <= 0 ? "Ma" : days === 1 ? "Holnap" : `${days} nap múlva`,
				cycle: "Hol tart ma éjjel a holdhónap",
			},
			/** The daylight style: the sun on its arc. */
			daylight: {
				until: (span: string) => `${span} múlva`,
				dayLength: (span: string) => `${span} nappali fény`,
				polarDay: "Ma nem nyugszik le a nap",
				polarNight: "Ma nem kel fel a nap",
				arc: "A nap útja napkeltétől napnyugtáig",
			},
			/** The full-forecast dialog a weather card opens when it is clicked:
			 * every reading the response carries, whatever the card shows. */
			detail: {
				title: "Előrejelzés",
				open: "A teljes előrejelzés megnyitása",
				now: "Jelenleg",
				days: "A következő hét",
				hoursFor: (day: string) => `Óránként · ${day}`,
				selectDay: (day: string) => `${day} óránkénti megjelenítése`,
				noHours: "Erre a napra már nincs több óra",
				refresh: "Frissítés",
				source: "Open-Meteo",
				feelsLikeLabel: "Hőérzet",
				gust: "Széllökések",
				cloudCover: "Felhőzet",
				precipChance: "Esővalószínűség",
				precipHour: "Eső ebben az órában",
				precipTotal: "Összes eső",
				windMax: "Legerősebb szél",
				uvMax: "Max. UV",
				columnTime: "Idő",
				columnCondition: "Időkép",
				columnTemp: "Hőm.",
				columnFeels: "Hőérzet",
				columnPrecip: "Eső",
				columnWind: "Szél",
				columnHumidity: "Pára",
				columnUv: "UV",
			},
			/** One per WMO weather code group; see `weatherLabelKey`. */
			conditions: {
				clear: "Derült",
				mainlyClear: "Többnyire derült",
				partlyCloudy: "Részben felhős",
				overcast: "Borult",
				fog: "Köd",
				rimeFog: "Zúzmarás köd",
				drizzle: "Szitálás",
				freezingDrizzle: "Ónos szitálás",
				rain: "Eső",
				heavyRain: "Heves eső",
				freezingRain: "Ónos eső",
				showers: "Záporok",
				snow: "Havazás",
				heavySnow: "Erős havazás",
				snowGrains: "Szemcsés hó",
				snowShowers: "Hózáporok",
				thunderstorm: "Zivatar",
				thunderstormHail: "Zivatar jégesővel",
				unknown: "Ismeretlen",
			},
		},
		jira: {
			controls: {
				status: "Állapot",
				assignee: "Felelős",
				priority: "Prioritás",
				issueType: "Jegytípus",
				sprint: "Sprint",
				fixVersion: "Javító verzió",
			},
			controlCount: (label: string, count: number) => `${label} (${count})`,
			searchPlaceholder: "Opciók keresése…",
			searchAria: (label: string) => `Keresés ezek között: ${label}`,
			noOptions: "Nincsenek opciók",
			noMatchingOptions: "Nincs egyező opció",
			refresh: "Jira-jegyek frissítése",
			loading: "Jira-jegyek betöltése…",
			error: "Nem sikerült betölteni a Jira-jegyeket",
			empty: "Egy jegy sem felel meg ezeknek a szűrőknek",
			disabled: "A Jira ki van kapcsolva (külső hívások letiltva)",
			notConfigured: "Add meg a Jira-kiszolgálót, a tokent és a mentett szűrőt a kártya beállításaiban",
		},
		git: {
			sections: {
				status: "Tároló állapota",
				actions: "Gombok",
				changes: "Módosított fájlok",
				log: "Legutóbbi commitok",
			},
			actions: {
				commitAndSync: "Commit és szinkronizálás",
				commit: "Commit",
				push: "Push",
				pull: "Pull",
				fetch: "Fetch",
				stageAll: "Minden előkészítése",
				unstageAll: "Minden előkészítésének visszavonása",
				discardAll: "Minden módosítás elvetése",
				switchBranch: "Ágváltás",
				sourceControl: "Verziókezelés megnyitása",
				history: "Előzmények megnyitása",
			},
			refresh: "Tároló újraolvasása",
			noBranch: "Nincs ág",
			noUpstream: "Nincs upstream ág",
			staged: "előkészítve",
			unstaged: "módosítva",
			conflicted: "ütközés",
			unpushed: "nem pusholt commit",
			clean: "Minden commitolva van",
			noChanges: "Semmi sem változott",
			noCommits: "Még nincs commit",
			noMessage: "(nincs üzenet)",
			lastCommit: (when: string) => `Utolsó commit: ${when}`,
			more: (count: number) => `még ${count}…`,
			openSourceControl: "Verziókezelés megnyitása",
			openHistory: "Előzmények megnyitása",
			openDiff: "Eltérések megnyitása",
			stageFile: "Előkészítés",
			unstageFile: "Előkészítés visszavonása",
			discardFile: "Módosítások elvetése",
			confirmTitle: "Elveted a módosításokat?",
			confirmDiscard:
				"A széf minden nem commitolt módosítása elvész. Ez nem vonható vissza.",
			confirmDiscardFile: (name: string) =>
				`${Az(name)} „${name}” nem commitolt módosításai elvesznek. Ez nem vonható vissza.`,
			confirmDiscardButton: "Elvetés",
			unsupported: "A Git bővítmény ezen verziója ezt nem támogatja",
		},
		daily: {
			createToday: "Mai jegyzet létrehozása",
			openToday: "Mai jegyzet megnyitása",
			noNoteYet: "Még nincs mai jegyzet",
		},
		periodic: {
			/** The current period, as it reads inside the sentences below. */
			period: {
				day: "mai",
				week: "e heti",
				month: "e havi",
				quarter: "e negyedévi",
				year: "idei",
			},
			noNoteYet: (period: string) => `Még nincs ${period} jegyzet`,
			create: (period: string) => `A ${period} jegyzet létrehozása`,
			open: (period: string) => `A ${period} jegyzet megnyitása`,
			notEnabled: (granularity: string) =>
				`Kapcsold be ${az(granularity)} ${granularity} jegyzeteket a Periodic Notes bővítményben`,
			loading: "A napló jegyzetének keresése\u2026",
			pickJournal: "Válassz naplót a kártya beállításaiban",
			noSuchJournal: (journal: string) => `Nincs \u201e${journal}\u201d nevű napló`,
			noJournalNoteYet: (journal: string) => `Még nincs aktuális jegyzet ebben: ${journal}`,
			createJournalNote: "Létrehozás",
			openJournalNote: (journal: string) => `Aktuális jegyzet megnyitása: ${journal}`,
		},
		heatmap: {
			less: "Kevesebb",
			more: "Több",
			unitModified: "szerkesztett jegyzet",
			unitCreated: "létrehozott jegyzet",
			unitNotes: "jegyzet",
			dayValue: (date: string, value: string, unit: string) => `${date}: ${value} ${unit}`,
		},
		calendar: {
			previousMonth: "Előző hónap",
			nextMonth: "Következő hónap",
			backToToday: "Vissza a mai naphoz",
			dayEdited: (date: string, count: number) => `${date}: ${count} szerkesztve`,
			dayTasks: (date: string, count: number) =>
				count === 1 ? `${date}: 1 feladat` : `${date}: ${count} feladat`,
			dayMetric: (date: string, count: number, metric: string) =>
				`${date}: ${count} ${metric}`,
			dayEvents: (date: string, count: number) =>
				`${date}: ${count} esemény`,
			agendaNoNote: "Nincs jegyzet",
			allDay: "Egész nap",
			untitledEvent: "(Nincs cím)",
			openDailyNote: "Napi jegyzet megnyitása",
			createDailyNote: "Napi jegyzet létrehozása",
			eventsHeading: "Események",
			eventNotes: "Jegyzetek",
			createEventNote: "Jegyzet létrehozása",
			openEventNote: "Jegyzet megnyitása",
			taskNotesSource: "TaskNotes",
			checkboxSource: "Feladatok",
			taskDue: "Esedékes",
			taskTimeblock: "Idősáv",
			taskComplete: "Kész",
			taskReopen: "Újranyitás",
			taskEstimate: (minutes: number) =>
				minutes >= 60
					? `${Math.floor(minutes / 60)}ó${minutes % 60 ? ` ${minutes % 60}p` : ""}`
					: `${minutes}p`,
			openTaskLine: "Megnyitás a jegyzetben",
			openTaskNote: "Feladat megnyitása",
		},
		schedule: {
			previous: "Előző",
			next: "Következő",
			today: "Ma",
			views: {
				month: "Hónap",
				week: "Hét",
				day: "Nap",
				list: "Lista",
			},
			more: (count: number) => `még ${count}`,
			listEmpty: (days: number) => `A következő ${days} napban nincs semmi`,
		},
		stats: {
			notes: "Jegyzetek",
			attachments: "Mellékletek",
			folders: "Mappák",
			tags: "Címkék",
			dayStreak: "Napos sorozat",
			daysUsing: "Napja használod az Obsidiant",
		},
		web: {
			openInBrowser: "Megnyitás böngészőben",
			mayRefuse: "Ez az oldal megtagadhatja a beágyazást.",
		},
		bookmarks: {
			untitled: "Névtelen",
			needsSearch: "Kapcsold be a Keresés alapbővítményt a mentett keresés megnyitásához",
			needsGraph: "Kapcsold be a Gráfnézet alapbővítményt a mentett gráf megnyitásához",
		},
		tasks: {
			tabs: {
				title: "Fülsorok",
				all: "Mind",
				other: "Egyéb",
				none: "Nincs",
				more: "Nem látható fülek",
				facets: {
					tag: "Címkék",
					project: "Projektek",
					context: "Kontextusok",
					priority: "Prioritás",
					status: "Állapot",
				},
				tuiHelp: "t  fülsorok",
			},
			createNewTask: "Új feladat létrehozása",
			toDo: "Teendő",
			done: "Kész",
			statusInProgress: "Folyamatban",
			noStatus: "Nincs állapot",
			hideColumn: (label: string) => `${Az(label)} „${label}” oszlop elrejtése`,
			markOccurrence: "A mai előfordulás késznek jelölése",
			recurring: "Ismétlődő",
			addCard: "Kártya hozzáadása",
			addCardPlaceholder: "Kártya szövege…",
			createAsNote: "Létrehozás jegyzetként",
			noteBody: "Jegyzet törzse",
			convertToNote: "Átalakítás jegyzetté",
			editMetadata: "Dátumok és prioritás szerkesztése",
			editInTasksPlugin: "Szerkesztés a Tasks bővítményben",
			deleteCard: "Kártya törlése",
			openNote: "Jegyzet megnyitása",
			deleteTask: "Feladat törlése",
			deleteTaskConfirm: "Törlöd ezt a feladatot? Ezzel kikerül a jegyzetből.",
			noMetadata: "Nincs beállítva dátum vagy prioritás.",
			save: "Mentés",
			cancel: "Mégse",
			setDoneColumn: (label: string) => `${Az(label)} „${label}” megjelölése kész oszlopként`,
			unsetDoneColumn: (label: string) =>
				`${Az(label)} „${label}” ne jelölje késznek a kártyákat`,
			dueDate: "Határidő",
			startDate: "Kezdés dátuma",
			scheduledDate: "Ütemezett dátum",
			doneDate: "Befejezés dátuma",
			recurrenceLabel: "Ismétlődés",
			recurrenceNever: "Soha",
			recurrenceEvery: "minden",
			recurrenceInterval: "Ismétlődési időköz",
			recurrenceUnits: {
				day: "Naponta",
				week: "Hetente",
				month: "Havonta",
				year: "Évente",
			},
			taskCount: (n: number) => (n === 1 ? "1 feladat" : `${n} feladat`),
			description: "Leírás",
			descriptionPlaceholder: "Soronként egy felsoláspont — a **félkövér**, a [[hivatkozások]] és a #címkék működnek",
			descHelp: {
				summary: "Milyen formázás működik itt?",
				intro:
					"Minden sor egy felsoláspont lesz a feladat alatt; az üres sorok kimaradnak. " +
					"A soron belüli formázás megmarad — ami saját blokkot igényel, az nem.",
				works: "Működik",
				fails: "Nem működik",
				worksItems: [
					["**bold**", "Félkövér"],
					["*italic*", "Dőlt"],
					["~~struck~~", "Áthúzott"],
					["==marked==", "Kiemelés"],
					["`code`", "Soron belüli kód"],
					["[[Note]]", "Hivatkozás jegyzetre"],
					["[site](https://example.com)", "Webes link"],
					["#tag", "Címke"],
				],
				failsItems: [
					["# Heading", "Címsorok"],
					["- [ ] step", "Jelölőnégyzetek — ezekből alfeladat lesz"],
					["> quote", "Idézetek"],
					["```", "Kódblokkok"],
					["| a | b |", "Táblázatok"],
					["![[image.png]]", "Beágyazások és képek"],
					["  nested", "Behúzás — a sorok egy szintre kerülnek"],
				],
				issues: {
					heading: "a címsorok nem maradnak meg — #-tel kezdődő szövegként jelenik meg.",
					checkbox: "a jelölőnégyzet miatt ez a sor alfeladat lesz, nem a leírás része.",
					quote: "az idézetek nem maradnak meg — >-lel kezdődő szövegként jelenik meg.",
					codeblock: "a kódblokkok nem maradnak meg — minden sor külön felsoláspont lesz.",
					table: "a táblázatok nem maradnak meg — minden sor külön felsoláspont lesz.",
					rule: "az elválasztó vonal sima kötőjelekként jelenik meg.",
					embed: "a beágyazások hivatkozásszövegként jelennek meg, nem képként vagy jegyzetként.",
					indent: "a behúzás eltűnik — minden sor egy szintre kerül.",
				},
				issueLine: (line: number, message: string) => `${line}. sor: ${message}`,
				moreIssues: (n: number) => `…és még ${n}`,
			},
			createNote: "Jegyzet létrehozása",
			createNoteSaveFirst: "Előbb mentsd a módosításaidat — a jegyzet létrehozása a fájlból újraírja a feladatot.",
			createNoteDefaultFolder: "az alapértelmezett mappa",
			createNoteTooltip: (folder: string) => `A feladatból jegyzet lesz itt: ${folder}, és ide kerül a hivatkozása`,
			createNoteTooltipTemplate: (folder: string, template: string) =>
				`A feladatból jegyzet lesz itt: ${folder}, ebből a sablonból: ${template}, és ide kerül a hivatkozása`,
			matrix: {
				do: "Csináld",
				schedule: "Ütemezd",
				delegate: "Delegáld",
				eliminate: "Hagyd el",
				urgent: "Sürgős",
				notUrgent: "Nem sürgős",
				important: "Fontos",
				notImportant: "Nem fontos",
				unsorted: "Besorolatlan",
				unsortedHint: "A prioritásuk egyik negyedbe sem illik — húzz egyet a mátrixba",
				empty: "Húzd ide a feladatokat",
				moveTo: (quadrant: string) => `Áthelyezés ide: ${quadrant}`,
				renameHint: "Dupla kattintás az átnevezéshez",
			},
			tags: "Címkék",
			tagsPlaceholder: "#work #home/errands",
			renameColumnHint: "Dupla kattintás az átnevezéshez",
			editTitle: "Cím szerkesztése",
			editTitleHint: "Dupla kattintás a szerkesztéshez",
			titlePlaceholder: "Kártya címe…",
			priority: "Prioritás",
			priorityNone: "Nincs prioritás",
			priorityHighest: "Legmagasabb prioritás",
			priorityHigh: "Magas prioritás",
			priorityMedium: "Közepes prioritás",
			priorityLow: "Alacsony prioritás",
			priorityLowest: "Legalacsonyabb prioritás",
			sort: "Rendezés",
			sortReverse: "Fordított sorrend",
			sortLabels: {
				smart: "Okos",
				due: "Határidő",
				scheduled: "Ütemezett dátum",
				start: "Kezdés dátuma",
				priority: "Prioritás",
				created: "Létrehozás dátuma",
				alpha: "Betűrend",
			},
			sortCustom: "Egyéni",
			sortCustomOption: "Egyéni rendezés…",
			sortTitle: "Egyéni rendezés",
			sortHint:
				"A feladatok ezen szabályok szerint, sorrendben rendeződnek — az első az elsődleges rendezés, a következők a döntetleneket döntik el.",
			sortFields: {
				due: "Határidő",
				scheduled: "Ütemezett dátum",
				start: "Kezdés dátuma",
				priority: "Prioritás",
				created: "Létrehozás dátuma",
				alpha: "Betűrend",
				status: "Állapot",
			},
			sortAscending: "Növekvő",
			sortDescending: "Csökkenő",
			sortLevelFirst: "Rendezés ez alapján:",
			sortLevelNext: "majd ez alapján:",
			sortAddRule: "Szabály hozzáadása",
			sortRemoveRule: "Szabály eltávolítása",
			sortMoveUp: "Feljebb",
			sortMoveDown: "Lejjebb",
			sortEmpty: "Még nincs szabály — adj hozzá egyet, különben az alapértelmezett okos rendezés érvényes.",
			filter: "Szűrés",
			filterTitle: "Feladatok szűrése",
			filterPresets: {
				overdue: "Lejárt",
				today: "Ma",
				week: "Ezen a héten",
				highPriority: "Magas prioritás",
				noDate: "Nincs dátum",
			},
			filterDue: "Dátum",
			filterDueDesc: "A feladat határidejére vagy ütemezett dátumára illeszkedik.",
			filterDueAny: "Bármely",
			filterDueHasDate: "Van dátuma",
			filterPriority: "Prioritás",
			filterPriorityLevels: {
				highest: "Legmagasabb",
				high: "Magas",
				medium: "Közepes",
				low: "Alacsony",
				lowest: "Legalacsonyabb",
				none: "Nincs",
			},
			filterStatus: "Állapot",
			filterContexts: "Kontextusok",
			filterProjects: "Projektek",
			filterTags: "Címkék",
			filterText: "Szöveg tartalmazza",
			filterTextPlaceholder: "Keresés a feladatok szövegében…",
			filterApply: "Alkalmazás",
			filterClear: "Törlés",
			valueChange: "Érték módosítása",
			dateTitle: "Dátum beállítása",
			dateOn: "Dátum",
			dateToday: "Ma",
			dateTomorrow: "Holnap",
			dateNextWeek: "Jövő hét",
			dateClear: "Dátum törlése",
			valueCustom: "Más érték…",
			valueCustomTitle: "Érték beállítása",
			valueClear: "Érték törlése",
		},
	},

	// ---- Relative dates (tasks card) -----------------------------------
	dates: {
		today: "Ma",
		tomorrow: "Holnap",
		yesterday: "Tegnap",
		daysAgo: (n: number) => `${n} napja`,
		nextWeekday: (weekday: string) => `Jövő ${weekday}`,
		lastWeekday: (weekday: string) => `Múlt ${weekday}`,
	},

	// ---- Recurrence rule labels (tasks card) ---------------------------
	recurrence: {
		repeats: "Ismétlődik",
		units: {
			day: "nap",
			week: "hét",
			month: "hónap",
			year: "év",
		},
		everyOne: (unit: string) => `Ismétlődik minden ${unit}`,
		everyMany: (count: number, unit: string) =>
			`Ismétlődik minden ${count}. ${unit}`,
	},

	// ---- Clock greetings -----------------------------------------------
	clock: {
		greetingMorning: "Jó reggelt",
		greetingAfternoon: "Szép délutánt",
		greetingEvening: "Jó estét",
		// One array per time-of-day bucket (see greetingBucket in cards.ts):
		// late night, early morning, morning, afternoon, evening, late evening.
		playfulGreetings: [
			[
				"Éjszakai műszak?",
				"Éjfél után is pörögsz?",
				"A széf sosem alszik, mi?",
				"Neked már rég aludnod kéne.",
			],
			[
				"Már ilyen korán dolgozol?",
				"Korán kelő vagy, mi?",
				"Előbb egy kávé, ugye?",
				"Merész dolog ilyenkor fent lenni.",
			],
			[
				"Reggelt. Tegyünk úgy, mintha hatékonyak lennénk.",
				"A jegyzeteid hiányoltak.",
				"Újra munkában.",
				"Új nap, új széf.",
			],
			[
				"Délutáni hajtás.",
				"Még mindig bírod?",
				"Ebéd utáni produktivitás — merész.",
				"Félúton vagyunk, valószínűleg.",
			],
			[
				"Már megint te?",
				"Estét. Zárás, vagy most kezded?",
				"Még egy jegyzet, jó?",
				"A nap már lecsendesedik. Te nem.",
			],
			[
				"Megint későn?",
				"A napnak vége, az ötleteknek nem.",
				"Nem kéne már pihenned?",
				"Két végén égeted a gyertyát.",
			],
		] as string[][],
	},

	// ---- Countdown -----------------------------------------------------
	countdown: {
		now: "Most",
		ago: (text: string) => `${text} ezelőtt`,
		year: (_n: number): string => "év",
		month: (_n: number): string => "hónap",
		day: (_n: number): string => "nap",
		hour: (_n: number): string => "óra",
		minute: (_n: number): string => "perc",
		second: (_n: number): string => "másodperc",
		/** Short forms for the Blocks style. */
		short: { year: "é", month: "hó", day: "n", hour: "ó", minute: "p", second: "mp" },
		noTarget: "Még nincs dátum",
		noTargetHint: "Válaszd ki a dátumot és az időt a kártya beállításaiban.",
	},

	// ---- Card templates (Add card menu) --------------------------------
	templates: {
		music: "Zene",
		"music-stereo": "Zene (Stereo)",
		note: "Beágyazott jegyzet",
		image: "Beágyazott kép",
		slideshow: "Diavetítés",
		"slideshow-notes": "Jegyzet-diavetítés",
		base: "Beágyazott Base",
		excalidraw: "Excalidraw-rajz",
		canvas: "Beágyazott vászon",
		daily: "Napi jegyzet (mai)",
		periodic: "Időszakos jegyzet",
		journal: "Naplójegyzet",
		web: "Weboldal (iframe)",
		bookmarks: "Könyvjelzők",
		favorites: "Kedvencek",
		recent: "Legutóbbi fájlok",
		"recent-modified": "Legutóbb módosított",
		folder: "Mappa",
		links: "Hivatkozások / indítópult",
		templater: "Új jegyzet sablonból",
		clock: "Óra és üdvözlés",
		countdown: "Visszaszámláló",
		tasks: "Feladatok",
		calendar: "Mininaptár",
		schedule: "Naptár",
		stats: "Széfstatisztika",
		search: "Lekérdezés",
		searchbar: "Keresősáv",
		heatmap: "Aktivitási hőtérkép",
		text: "Szöveg / jegyzetlap",
		calculator: "Számológép",
		dataview: "Dataview-lekérdezés",
		datacore: "Datacore-lekérdezés",
		rss: "RSS-hírcsatorna",
		jira: "Jira-szűrő",
		weather: "Időjárás",
		market: "Piacok",
		tension: "Világfeszültség",
		git: "Git",
		"operon-tasks": "Operon-feladatok",
		"operon-board": "Operon-tábla",
		"operon-agenda": "Operon-napirend",
		"operon-timer": "Operon-időmérő",
		leaf: "Bővítménynézet (béta)",
		graph: "Gráf",
		pet: "Kisállat",
		"vault-pet": "Vault Pet",
		"vault-pet-house": "Vault Pet-ház",
		taskchute: "TaskChute",
		"taskchute-overview": "TaskChute-áttekintés",
		"taskchute-heatmap": "TaskChute-hőtérkép",
	},

	/** One line per template, shown under its name in the add-card picker and
	 * searched alongside it. Say what the card *shows* — the name already says
	 * what it is called. */
	templateDescriptions: {
		music: "Lejátssza egy széfbeli mappa hangfájljait, a lejátszási sorral a kártyán",
		"music-stereo": "Távirányító a Stereo bővítmény Navidrome-lejátszójához",
		note: "Bármely jegyzet, élőben megjelenítve a táblán",
		image: "Egy kép a széfből, széltől szélig",
		slideshow: "Képek egy listából vagy mappából, vagy egy mappa jegyzetei, időzítve váltakozva",
		"slideshow-notes": "Egy mappa jegyzetei, egyszerre egy oldal",
		base: "Egy .base fájl, az Obsidian Bases megjelenítésében",
		excalidraw: "Excalidraw-rajz natív mozgatással és nagyítással",
		canvas: "Vászon, amelyet helyben mozgathatsz",
		daily: "Mindig a mai jegyzet, első kattintásra létrejön",
		periodic: "Az e heti, e havi vagy idei jegyzet a Periodic Notes bővítményből",
		journal: "Egy napló aktuális jegyzete a Journals bővítményből",
		web: "Weboldal iframe-ben, időzítve frissítve",
		bookmarks: "Az Obsidian-könyvjelzőid, egy kattintásnyira",
		favorites: "A Hearth-ben csillagozott jegyzeteid",
		recent: "A legutóbb megnyitott fájlok",
		"recent-modified": "A legutóbb módosított fájlok",
		folder: "Egy mappa tartalma egy szint mélységig, mögötte tallózóval",
		links: "Indítópult hivatkozásokhoz, jegyzetekhez, parancsokhoz és mappákhoz",
		templater: "Gombok, amelyek Templater-sablonból jegyzetet hoznak létre egy általad választott mappában",
		clock: "Az idő, a dátum és egy üdvözlés",
		countdown: "Élő visszaszámlálás egy általad választott dátumig és időpontig",
		tasks: "Jelölőnégyzetek a széfedből, listaként vagy táblaként",
		calendar: "Egy hónap egy pillantással, rajta a jegyzeteiddel",
		schedule: "Havi, heti, napi és listanézet, rajtuk az eseményeiddel",
		stats: "A széf jegyzet-, szó- és fájlszámai",
		search: "Mentett lekérdezés, élőben frissítve",
		searchbar: "Keresőmező a táblán, kerettel vagy anélkül",
		heatmap: "Egy év széfaktivitása, napról napra",
		text: "Jegyzetlap, amely a táblán él",
		calculator: "Számítások, mértékegység-átváltás és árfolyamok",
		dataview: "DQL- vagy DataviewJS-lekérdezés a Dataview megjelenítésében",
		datacore: "Datacore-lekérdezés vagy -szkript",
		rss: "Főcímek a követett hírcsatornákból",
		jira: "Jegyek egy Jira-szűrőből vagy JQL-keresésből",
		weather: "Időjárás-előrejelzés egy általad választott helyre",
		market: "Részvények, alapok, deviza és kripto, élőben",
		tension: "A Kagi News MI-alapú becslése arról, mennyire feszült a világ",
		git: "A tároló állapota commit, pull és push lehetőséggel",
		"operon-tasks": "Az Operon-feladataid, úgy szűrve, ahogy szeretnéd",
		"operon-board": "Az Operon folyamatállapotai táblaoszlopokként",
		"operon-agenda": "Az Operon-munka következő néhány napja, napról napra",
		"operon-timer": "Az Operon futó időmérője, élőben ketyegve",
		leaf: "Egy másik bővítmény oldalpanelje kártyában",
		graph: "Az Obsidian gráfnézete kártyában",
		pet: "Kis társ, aki a tábládon lakik",
		"vault-pet": "A Vault Pet bővítmény kisállata, amely nő, ahogy írsz",
		"vault-pet-house": "A Vault Pet háza — küldetések, gyűjtemény, jelvények és statisztikák",
		taskchute: "A mai TaskChute-feladatok — indítás, leállítás, és mi jön ezután",
		"taskchute-overview": "Egy hét TaskChute-munka: befejezett feladatok, percek, napról napra",
		"taskchute-heatmap": "A TaskChute-aktivitás hőtérképként, napi percekben",
	},

	// ---- Add-card picker -----------------------------------------------
	cardPicker: {
		title: "Kártya hozzáadása",
		searchPlaceholder: "Kártyák keresése…",
		allCards: "Összes kártya",
		noMatches: "Egy kártya sem felel meg ennek.",
		/** Badge on a card whose plugin (or other dependency) is missing. */
		requires: (name: string) => `Szükséges: ${name}`,
		missingNotice: (name: string) =>
			`${name} nem érhető el — amíg nem lesz, a kártya egy figyelmeztetést mutat.`,
		installLink: (name: string) => `${name} telepítése`,
		categories: {
			notes: "Jegyzetek és fájlok",
			planning: "Tervezés",
			vault: "Széfelemzés",
			tools: "Eszközök",
			integrations: "Integrációk",
			fun: "Szórakozás",
		},
		request: {
			railLabel: "Kártya kérése",
			heading: "Kártya kérése",
			intro:
				"Hiányzik valami? Írd le, milyen kártyát szeretnél a Hearth-ben — mit " +
				"mutasson, és honnan jönnének az adatai.",
			footPrompt: "Nem ezt kerested?",
			footLink: "Kártya kérése",
			githubTitle: "GitHub-issue nyitása",
			githubDesc:
				"Nyilvános, kereshető, és itt a legjobb megvitatni az ötletet. GitHub-fiók kell hozzá.",
			githubAction: "GitHub megnyitása",
			emailTitle: "E-mail küldése",
			emailDesc: "Egyenesen a karbantartónak, ha inkább nem használnád a GitHubot. Megnyitja a levelezőprogramodat.",
			emailAction: "E-mail megnyitása",
			prefilledNote:
				"Mindkettő előre kitöltve nyílik meg néhány kérdéssel és a Hearth- és Obsidian-verzióiddal — küldés előtt bármit átírhatsz.",
		},
	},
	// ---- File-type filter labels ---------------------------------------
	fileTypes: {
		folders: "Mappák",
		markdown: "Jegyzetek",
		excalidraw: "Excalidraw",
		canvas: "Vászon",
		bases: "Bases",
		images: "Képek",
		videos: "Videók",
		audio: "Hang",
		pdf: "PDF",
		documents: "Dokumentumok",
		spreadsheets: "Táblázatok",
		presentations: "Diák",
		threeD: "3D",
		other: "Egyéb",
	},

	// ---- Export / import (portable packages) ---------------------------
	portable: {
		exportModal: {
			title: "Tábla megosztása",
			saveFile: "Mentés fájlba",
			publishRemovesTitle: "Kikerül, mielőtt elhagyja ezt a széfet",
			/** Points at the disclosure below, which lists the same groups with
			 * the actual values under each — so the two read as one thing rather
			 * than as two lists that might disagree. */
			publishRemovesTune:
				"A lenti részletek ugyanezeket a csoportokat sorolják fel, alattuk a pontos értékekkel, és ott azt is módosíthatod, mi kerüljön bele.",
			/** Named one by one rather than summarised. "Your private
			 * information is removed" is a promise; this is a list somebody can
			 * check, and the details section below lists the actual values. */
			// Worded to match `groups` below one for one, because they are the
			// same four things and somebody reading both should be able to tell.
			publishRemoves: [
				"Jegyzet- és mappaútvonalak – minden, amire a tábla a széfedben mutat",
				"Naptárfeedek, privát hosztok, a helyed és a befektetéseid",
				"A táblára gépelt szöveg – egy szövegkártya tartalma, egy számológép utolsó művelete",
				"Hitelesítő adatok – egy Jira-token és bármi más, amit egy kártya tárolhat",
			],
			publishKeeps:
				"Megmarad, mert ez maga a tábla: az elrendezés, a stílus, a színek, a képek, a kártyabeállítások, a keresések és lekérdezések, valamint minden nyilvános oldal vagy feed, amit megjelenít. Nyisd meg a lenti részleteket a pontos értékekért, és ott azt is módosíthatod, mi kerüljön bele.",
			intro:
				"Ezt az egy táblát fájlba menti. Minden, ami a kinézetét adja, vele utazik, így egy másik széfben is ugyanúgy jelenik meg.",
			name: "Név",
			nameDesc: "A tábla neve a fájlban. Alapértelmezetten a tábla saját neve.",
			description: "Leírás",
			descriptionDesc: "Nem kötelező. Egy-két sor arról, mire való ez a tábla.",
			snapshot: "Kép erről a tábláról",
			snapshotDesc:
				"Képernyőkép a tábláról a mostani állapotában – végiggörgetve, így egy hosszú tábla is egészben rákerül. A kártyáid tartalmát előbb kitakarja; a fejléc, az eszköztár és az egyes kártyák címe megmarad, ahogy az olyan kártya is, amelyben nincs semmi tőled, például egy óra.",
			/** Shown once there is a picture. The one thing being asked of the
			 * author, said as the thing it is: look at it. */
			snapshotCheck:
				"Nézd meg, mielőtt közzéteszed. Amit te el tudsz olvasni rajta, azt mindenki – kattints rá a teljes méretű nézethez.",
			snapshotTake: "Kép készítése",
			snapshotRetake: "Új kép készítése",
			snapshotWorking: "Kép készítése…",
			snapshotEnlarge: "Kép megnyitása teljes méretben",
			snapshotTaken: (kb: number) =>
				`${kb} KB – pontosan ez kerül közzétételre, és ezt látja mindenki, aki a galériát böngészi.`,
			/** The gate in front of publishing. Named as a question about this
			 * picture, because that is what it is: the redaction is a rule, and
			 * the author is the only one who can tell whether it read this board
			 * right. */
			snapshotConfirm: "Megnéztem – semmi privát nem olvasható rajta",
			snapshotConfirmDesc:
				"Kattints a képre, hogy teljes méretben lásd és elolvasd. A kártyacímek, a fejléc és minden, amit egy kártya mutat, de nem a tiéd, nyugodtan ott lehet; egy jegyzet szövege, egy feladat, egy fájlnév, egy esemény vagy egy szám az életedből viszont nem. A közzététel addig vár, amíg ezt meg nem erősíted.",
			snapshotConfirmRequired:
				"Előbb nézd meg a képet, aztán kapcsold be a „Megnéztem” kapcsolót.",
			/** What to do when the answer is no. Said in the same shape as the
			 * "this board becomes public" warning above, a little more firmly:
			 * not "publish anyway", because a picture that got past the blanking
			 * is a bug, and the next person it happens to won't be looking. */
			snapshotLeak:
				"Ha valami tőled olvasható rajta, ne tedd közzé ezt a táblát: a képet nem lehet visszavonni, miután mások telepítették. Inkább szólj nekünk – ez a kitakarás hibája, és érdemes kijavítani, mielőtt valaki mással is megtörténik.",
			snapshotLeakReport: "Bejelentés a GitHubon",
			snapshotFailed: "A Hearth nem tudott képet készíteni a tábláról.",
			snapshotRequired:
				"Egy galériabejegyzéshez kép kell a tábláról. Előbb készíts egyet – megnézheted, mielőtt elküldöd.",
			snapshotUnavailable:
				"A közzétételhez kép kell a tábláról, ez a változat viszont nem tud ilyet készíteni – a képernyőképhez az asztali alkalmazás kell. A táblát így is elmentheted fájlba, és közzéteheted egy asztali széfből.",
			snapshotNotActive:
				"A közzétételhez kép kell a tábláról, a Hearth viszont csak a megnyitott tábláról tud képet készíteni. Előbb válts erre a táblára, aztán tedd közzé.",
			theme: "Ajánlott a témámmal",
			themeDesc: (name: string) =>
				`Jelzi, hogy a táblát ${az(name)} ${name} témával érdemes nézni, amit te is használsz. Ez csak egy megjegyzés annak, aki telepíti – nála semmi nem települ és semmi nem változik.`,
			themeNone:
				"Az Obsidian alapértelmezett kinézetét használod, így nincs ajánlható téma. Ha a tábla egy közösségi témához készült, előbb válts arra.",
			tags: "Címkék",
			tagsDesc: "Nem kötelező, vesszővel elválasztva. Hasznos, ha a tábla olyan helyre kerül, ahol böngészni lehet.",
			tagsPlaceholder: "írás, minimál, sötét",

			// ---- Identity ----
			identity: "Közzétéve mint",
			identityDesc:
				"Egy kulcsból készült neked, amely ebben a széfben marad. Ugyanez az álnév szerepel mindenen, " +
				"amit közzéteszel, semmit nem árul el arról, ki vagy, és mivel minden fájl ezzel a kulccsal " +
				"van aláírva, senki más nem tehet közzé a nevében. Másold ki a kulcsot, hogy az álnevet " +
				"egy másik telepítésbe is átvidd.",
			identityNew:
				"Még nincs álneved. Ez egy névtelen álnév, amely egy kulcsból készül, és a kulcs soha nem hagyja el " +
				"ezt a széfet – nincs fiók, nincs e-mail, semmi arról, ki vagy.",
			identityCreate: "Álnév létrehozása",
			identityCreated: (handle: string) =>
				`A közzétételeid álneve: ${handle}. Másold ki a helyreállítási kulcsot, és tartsd biztonságos helyen – csak ezzel kaphatod vissza ezt az álnevet.`,
			identityCopy: "Helyreállítási kulcs másolása",
			identityUnsaved:
				"Mentsd el a helyreállítási kulcsot biztonságos helyre, mielőtt szükséged lenne rá. Sehol máshol nincs meg, csak ebben a " +
				"széfben, így ha elveszíted, nincs visszaállítás és nincs kitől kérdezni – az álnév és minden, " +
				"amit alatta közzétettél, elveszne.",
			identityCopied:
				"Helyreállítási kulcs kimásolva. Tartsd biztonságos helyen – csak ezzel kaphatod vissza ezt az álnevet.",
			identityCopyFailed: (key: string) => `A helyreállítási kulcsod: ${key}`,
			identityRestore: "Kulcs használata egy másik telepítésből",
			identityReplaceTitle: "Lecseréled az álneved?",
			identityReplaceWarning:
				"Még nem másoltad ki a jelenlegi helyreállítási kulcsodat, és ha egy másikat illesztesz be a helyére, az nem vonható vissza – ez a széf tárolja az egyetlen példányt. Amit a jelenlegi álnév alatt már közzétettél, közzétéve marad, de ezzel az álnévvel többé nem tehetsz közzé semmit. Ha esetleg vissza akarnád kapni, előbb másold ki a kulcsot.",
			identityReplaceConfirm: "Csere",
			identityRestoreLabel: "Helyreállítási kulcs",
			identityRestored: (name: string) => `Mostantól ezzel az álnévvel teszel közzé: ${name}.`,
			identityRestoreFailed: "Ez nem egy Hearth helyreállítási kulcs.",

			// ---- What travels ----
			contents: "Mi kerüljön bele",
			embedAssets: "Háttérkép és képek hozzáadása",
			embedAssetsDesc:
				"A tábla háttérképét, a képikonokat és a kifejezetten megadott diavetítés-képeket a fájlba csomagolja, így olyan széfben is jól néz ki, amely még sosem látta őket. Nagyobb lesz tőle a fájl. Kapcsold ki, ha a saját széfed mentéséről van szó, ahol a képek már a helyükön vannak.",
			referenceNote: (paths: number, feeds: number) => {
				const parts: string[] = [];
				if (paths > 0) {
					parts.push(paths === 1 ? "1 útvonalat ebből a széfből" : `${paths} útvonalat ebből a széfből`);
				}
				if (feeds > 0) {
					parts.push(feeds === 1 ? "1 naptárfeed-URL-t" : `${feeds} naptárfeed-URL-t`);
				}
				return `A mostani állapotában a fájl ${parts.join(" és ")} tartalmaz. Ettől működik a saját mentésedként – és ezt veszi ki a fenti kapcsoló egy közzéteendő táblából.`;
			},
			stripPrivate: "Privát adataim kihagyása",
			stripPrivateDesc:
				"Eltávolítja a táblának azokat a részeit, amelyek rólad szólnak, nem a dizájnról: a jegyzet- és mappaútvonalakat, amelyekre mutat, a naptárfeed-linkeket, a helyedet és mindent, amit egy szövegkártyára gépeltél. A tábla pontosan ugyanúgy néz ki – a kártyák csak üresen érkeznek, és ezeket a letöltőnek amúgy is ki kell töltenie. Hagyd kikapcsolva, ha a saját táblád másolatáról van szó, amelynek az útvonalaira szüksége van a működéshez.",

			// ---- The details disclosure ----
			detailsSummary: "Pontosan mi utazik – megtekintés és finomhangolás",
			flatten: "A széf megjelenési beállításainak másolása a táblára",
			flattenDesc:
				"Egy tábla kinézetének nagy része – a rács, a térközök, a kártyafelületek, a háttér, a fejléc – széfszintű beállítás, és a tábla csak azt tárolja, amiben eltér tőle. Ez a végleges értékeket magára a táblára írja, így valaki más széfjében is ugyanúgy néz ki, nem az övéit veszi át. Kapcsold ki, és a tábla csak a saját eltéréseit viszi magával, és alkalmazkodik oda, ahová kerül.",
			/** Said on each pinned row, where the switch cannot be moved. */
			groupPinned: "Közzétételkor mindig eltávolítva.",
			stripIntro:
				"Az alábbi csoportok mindegyike kikerül a fájlból. Alattuk látod, mit távolít el – ez a tényleges lista, ebből a táblából kiolvasva.",
			carriedIntro:
				"Semmi nem marad ki, így ez a fájlban minden, ami rajta kívülre mutat. Kapcsold be fent a „Privát adataim kihagyása” kapcsolót az első három csoport eltávolításához.",
			carriedNothing: "Ez a tábla semmire nem mutat önmagán kívül.",
			// The same four names the publish summary above uses, plus the two
			// it doesn't remove. A reader comparing the two lists should be able
			// to line them up without wondering whether they mean the same thing.
			// Named as the *action*, not as the subject. "Note and folder paths"
			// beside a switch that is on reads just as easily as "include note
			// and folder paths", which is the opposite of what it does — and
			// nobody should have to infer the direction of a privacy control
			// from a heading two rows above it.
			groups: {
				paths: "Jegyzet- és mappaútvonalak eltávolítása",
				private: "Naptárfeedek, privát hosztok, a helyed és a befektetéseid eltávolítása",
				content: "A táblára gépelt szöveg eltávolítása",
				queries: "Keresések és Dataview-lekérdezések eltávolítása",
				plugins: "Parancsazonosítók és nézettípusok eltávolítása",
			},
			groupDesc: {
				paths: "Minden, amire ez a tábla a széfedben mutat, és a mappa, ahonnan az egyes beágyazott képek származnak. Maguk a képek továbbra is utaznak, ha a fenti háttérkép-kapcsoló be van kapcsolva – csak a mappájuk kerül ki.",
				private: "ICS-naptárlinkek (aki birtokolja, el tudja olvasni azt a naptárat), egy belső Jira-hoszt, az időjárás-kártyán beállított hely, valamint egy portfólió mennyiségei és költségei.",
				content: "Egy szövegkártya tartalma és egy számológép utolsó bevitele – bármi, amit épp felfirkantottál a saját tábládra.",
				queries: "Alapból kikapcsolva: a lekérdezései nélkül egy tábla nem csinál semmit. Érdemes bekapcsolni, ha egy lekérdezés privát mappát nevez meg.",
				plugins: "Alapból kikapcsolva: ezek bővítményeket neveznek meg, nem téged. Ha eltávolítod őket, az őket futtató gombok nem csinálnak semmit.",
			},
			groupEmpty: "Ezen a táblán nincs ilyen.",
			stripTotal: (n: number) =>
				n === 0
					? "Ebből a táblából semmi nem kerülne ki."
					: n === 1
						? "1 érték lesz eltávolítva."
						: `${n} érték lesz eltávolítva.`,
			stripResidual: (n: number) =>
				`Exportálva, de ${n} érték még mindig széfútvonalnak tűnik. Érdemes megnyitni a fájlt, mielőtt megosztod.`,

			signFailed:
				"Exportálva, de nem sikerült aláírni, így szerző nélkül lesz importálva. Lehet, hogy sérült a helyreállítási kulcsod – próbáld újra beilleszteni.",
			exportButton: "Exportálás",
			assetsSkipped: (paths: string) =>
				`Exportálva, de ezek a képek kimaradtak (túl nagyok, vagy már nincsenek a széfben): ${paths}`,
		},
		importModal: {
			title: "Importálás",
			kinds: {
				dashboard: "Egy tábla",
				layout: "Egy táblaelrendezés",
				settings: "Teljes beállításmentés",
			},
			by: (author: string) => `készítette: ${author}`,
			signatureInvalid:
				"Ez a fájl szerzőt jelöl meg, de az aláírása nem stimmel – vagy módosították az aláírás " +
				"után, vagy valaki más készítő álnevét tette rá. Szerző nélkül jelenik meg. " +
				"Az importálás minden más része változatlan.",
			madeWith: (version: string) => `Hearth ${version}`,
			cardCount: (n: number) => (n === 1 ? "1 fajta kártya" : `${n} fajta kártya`),
			assetCount: (n: number) =>
				n === 1 ? "1 képet hoz magával" : `${n} képet hoz magával`,
			pathCount: (n: number) =>
				n === 1 ? "1 széfbeli útvonalra mutat" : `${n} széfbeli útvonalra mutat`,
			needsPlugins: (plugins: string) => `Ezeket a bővítményeket igényli: ${plugins}`,
			mode: "Az importálás módja",
			modeDesc: "A hozzáadás egyetlen saját beállításodhoz sem nyúl.",
			modeAdd: "Hozzáadás új táblaként",
			modeAddBoards: "A tábláinak hozzáadása az enyéimhez",
			modeReplaceBoard: (name: string) => `„${name}” frissítése helyben`,
			modeReplaceAll: "Összes beállításom cseréje",
			replaceAllWarning:
				"Ez a tábláidat és minden Hearth-beállításodat a fájlban lévőkre cseréli. Nem vonható vissza.",
			heads: "Jó tudni",
			missingPlugins: (plugins: string) =>
				`Itt nincs telepítve vagy nincs bekapcsolva: ${plugins}. Ezek a kártyák üresek maradnak, amíg nem lesznek.`,
			missingPaths: (n: number, sample: string) =>
				`${n} jegyzet vagy mappa, amelyre ez a tábla mutat, nincs a széfedben (${sample}${n > 3 ? ", …" : ""}).`,
			remoteContent: (n: number) =>
				n === 1
					? "Megnyitáskor 1 dolgot tölt be az internetről."
					: `Megnyitáskor ${n} dolgot tölt be az internetről.`,
			missingFine:
				"Ezek egyike sem akadályozza az importálást – a kártyák megérkeznek, és a saját jegyzeteidre irányíthatod őket.",
			importButton: "Importálás",
			addedOne: (name: string) => `„${name}” hozzáadva.`,
			addedMany: (n: number) => `${n} tábla hozzáadva.`,
			replacedOne: (name: string) => `„${name}” frissítve.`,
			restored: "Beállítások visszaállítva.",
			assetsWritten: (n: number) =>
				n === 1 ? "1 kép elmentve a széfedbe." : `${n} kép elmentve a széfedbe.`,
			warnMissingPaths: (n: number) =>
				`${n} hivatkozott útvonal nem található itt.`,
			warnMissingPlugins: (n: number) =>
				`${n} igényelt bővítmény nincs bekapcsolva.`,
			warnTaskFields:
				"A feladatkártyái egyéni mezőket használnak – kapcsold be a feladatmezők testreszabását a Beállítások → Integrációk alatt, hogy lásd őket.",
			warnUnknownCards: "Néhány kártyához újabb Hearth kell, ezért kimaradtak.",
			warnAssets: "Néhány képe hiányzott a fájlból.",
		},
	},

	// ---- Dashboard gallery ---------------------------------------------
	gallery: {
		/** The closed list in `src/gallery/categories.ts`. Ids are stored, so a
		 * name may be reworded freely but an id may never be. */
		categories: {
			productivity: "Feladatok elvégzése",
			planning: "Tervezés és naptár",
			study: "Tanulás és kutatás",
			writing: "Írás és naplózás",
			work: "Munka és projektek",
			personal: "Személyes és otthon",
			minimal: "Minimalista",
			dense: "Információsűrű",
			other: "Minden más",
		},
		sorts: {
			trending: "Felkapott",
			top: "Legjobbra értékelt",
			new: "Legújabb",
			downloads: "Legtöbbet telepített",
		},
		browse: {
			title: "Táblagaléria",
			openLabel: "Galéria",
			openAria: "A táblagaléria böngészése",
			searchPlaceholder: "Táblák keresése…",
			all: "Összes tábla",
			mine: "Általam közzétett",
			scopeLabel: "Kategória",
			sortLabel: "Rendezés",
			refresh: "Frissítés",
			publish: "Tábla közzététele",
			loading: "Betöltés…",
			empty: "Itt még nincs semmi.",
			emptySearch: (query: string) => `Semmi nem felel meg ennek: „${query}”.`,
			emptyMine:
				"Még nem tettél közzé semmit. Tegyél közzé egy táblát, és itt megjelenik.",
			results: (shown: number, total: number) =>
				total > shown ? `${shown} / ${total}` : `${shown} tábla`,
			more: "Továbbiak",
			byAuthor: (handle: string) => `készítette: ${handle}`,
			anonymous: "szerző nélkül",
			downloads: (n: number) => `${n} telepítés`,
			score: (n: number) => `${n > 0 ? "+" : ""}${n}`,
			cardCount: (n: number) => `${n} kártya`,
			pluginBoard: "Bővítménynézetet tartalmaz",
			noPicture: "Nincs kép",
			needsIdentity:
				"Böngészni és telepíteni álnév nélkül is tudsz, de a szavazáshoz és a közzétételhez kell egy. A Hearth készít neked egy névtelent egy kulcsból, amely soha nem hagyja el ezt a széfet.",
			needsIdentityVote:
				"A szavazáshoz álnév kell. A Hearth készít neked egy névtelent egy kulcsból, amely soha nem hagyja el ezt a széfet – nincs fiók, és semmi arról, ki vagy. Létrehozod most?",
		},
		detail: {
			install: "Telepítés",
			installing: "Letöltés…",
			installAria: (name: string) => `${name} telepítése`,
			enlarge: "Kép megnyitása teljes méretben",
			profile: (handle: string) => `${handle} összes munkája`,
			upvoteAria: "Pozitív szavazat",
			downvoteAria: "Negatív szavazat",
			published: (when: string) => `Közzétéve: ${when}`,
			updated: (when: string) => `Frissítve: ${when}`,
			version: (v: string) => `Szerzői verzió: ${v}`,
			theme: (name: string) => `Ajánlott téma: ${name}`,
			madeWith: (v: string) => `Készült: Hearth ${v}`,
			contents: "Mi van ezen a táblán",
			requires: "Mire van szüksége",
			requiresPlugins: "Bővítmények",
			requiresViews: "Beágyazott nézetek",
			requiresSettings: "Beállítások",
			nothingRequired: "Semmire a Hearth-ön kívül.",
			size: (kb: number) => `${kb} KB`,
			remote: (n: number) =>
				n === 1
					? "Ezen a táblán egy dolog az internetről töltődik be."
					: `Ezen a táblán ${n} dolog az internetről töltődik be.`,
			noRemote: "Ezen a táblán semmi nem töltődik be az internetről.",
			unverified:
				"Ez a tábla ellenőrizhető aláírás nélkül érkezett, így nem állapítható meg, ki készítette.",
			tags: "Címkék",
		},
		profile: {
			title: (handle: string) => handle,
			subtitle:
				"Névtelen álnév, egy aláírókulcsból származtatva. Semmit nem árul el arról, ki az illető – csak azt, hogy mindezt ugyanaz a kéz készítette.",
			karma: "Karma",
			karmaHint: "Az összes közzétett munkájára kapott pozitív szavazatok, mínusz a negatívak.",
			totalDownloads: "Telepítések",
			published: (n: number) => `${n} tábla`,
			firstSeen: (when: string) => `Első közzététel: ${when}`,
			empty: "Ezzel az álnévvel még semmi nincs közzétéve.",
		},
		comments: {
			heading: (n: number) => (n === 1 ? "1 hozzászólás" : `${n} hozzászólás`),
			headingEmpty: "Hozzászólások",
			none: "Még nincs semmi. Szólj hozzá elsőként.",
			placeholder: "Kérdezz valamit, vagy írd meg, hogyan vált be…",
			post: "Küldés",
			remove: "Hozzászólás törlése",
		},
		publish: {
			title: "Közzététel a galériában",
			intro:
				"Felteszi ezt a táblát a galériába, ahol bárki, aki ezt a Hearth-galériát használja, megtalálhatja és telepítheti.",
			category: "Kategória",
			categoryDesc: "Mire való ez a tábla. Így találnak rá mások.",
			button: "Közzététel",
			publishing: "Közzététel…",
			/** Said before the upload, not after: a published board is copied by
			 * strangers, and neither an unpublish nor an edit reaches the copies. */
			warning:
				"Ez a tábla nyilvános lesz: bárki, aki ezt a galériát használja, megtalálhatja és telepítheti. Bármikor visszavonhatod, de akik már telepítették, megtartják a saját példányukat.",
			needsName: "Adj nevet a táblának, mielőtt közzéteszed.",
			residual: (n: number) =>
				`Visszatartva: a kihagyás után ${n} érték még mindig a széfed útvonalának tűnik. Közzététel előtt nézd meg a részleteket.`,
			done: (name: string) => `„${name}” közzétéve a galériában.`,
			/** The gallery took it but is holding it back — its own check saw
			 * something that still looks like a path from your vault. */
			doneHeld: (name: string) =>
				`A galéria átvette ${az(name)} „${name}” táblát, de ellenőrzésig visszatartja – valami benne még mindig a széfed útvonalának tűnik. Addig nem jelenik meg a listában, amíg ott valaki át nem nézi.`,
			doneUpdate: (name: string) => `„${name}” frissítve a galériában.`,
			/** Beside the remove button on your own entry: publish the board
			 * again, over this listing rather than beside it. */
			update: "Frissítés",
			/** While it is reading the entry to work out which board it is. */
			updateChecking: "Ellenőrzés…",
			updateDesc: "A tábla újbóli közzététele ennek a bejegyzésnek a helyére.",
			updateMissing:
				"Ebben a széfben nincs meg a tábla, amelyből ez készült – törölték, vagy egy másik széfben van. Innen közzétéve egy második bejegyzés jönne létre, így nincs mit frissíteni.",
			/** Nothing has said which board this is yet — an entry published
			 * before Hearth kept the note, or to a gallery too old to be asked.
			 * The button still works: pressing it reads the entry to find out. */
			updateUnknown:
				"A Hearth még nem tudja, melyik táblád ez a bejegyzés. Nyomd meg a Frissítés gombot, és kiolvassa a bejegyzésből.",
			unpublish: "Eltávolítás a galériából",
			unpublishConfirm: (name: string) =>
				`Eltávolítod ${az(name)} „${name}” táblát a galériából? Akik már telepítették, megtartják a példányukat; új felhasználók nem találják meg.`,
			unpublished: "Eltávolítva a galériából.",
		},
		settings: {
			heading: "Táblagaléria",
			host: "Galéria címe",
			hostDesc:
				"A galéria, amelyet a Hearth böngész, és ahová közzétesz. Semmi nem töltődik le, amíg meg nem nyitod, és semmi nem megy el, amíg nem teszel közzé valamit. Ürítsd ki ezt a mezőt a galéria teljes kikapcsolásához – kikapcsolva marad. Csak https (vagy http localhoston, saját futtatású galériához).",
			hostPlaceholder: "https://gallery.example.com",
			hostInvalid: "Ezzel a címmel a Hearth nem kommunikál. Használj https-t, vagy http-t localhoston.",
			hostCleared: "Galéria kikapcsolva.",
			hostSet: (host: string) => `Galéria beállítva: ${host}.`,
			browse: "Galéria böngészése",
			browseDesc: "Mások által közzétett táblák, és azok, amelyeket te tettél közzé.",
			browseButton: "Galéria megnyitása",
		},
		errors: {
			noHost:
				"Nincs beállítva galéria. Adj meg egy galériacímet a Hearth beállításaiban, a Táblagaléria alatt.",
			externalCallsOff:
				"A galéria egy internetes szerver, és ebben a széfben be van kapcsolva a \u201eKülső hívások tiltása\u201d. Kapcsold ki a böngészéshez vagy a közzétételhez.",
			offline: "Nem érhető el a galéria. Lehet, hogy nem működik, vagy ez az eszköz offline.",
			badResponse: "Ez a cím válaszolt, de nem úgy, mint egy Hearth-galéria.",
			unauthorized: "A galéria nem fogadta el ennek a széfnek az identitását.",
			forbidden: "A galéria ezt nem engedte meg ennek a széfnek az identitásával.",
			rateLimited: "A galéria lassításra kér. Próbáld újra néhány perc múlva.",
			tooLarge: "Ez a tábla túl nagy ehhez a galériához. Kapcsold ki a háttérképet, vagy kicsinyítsd le.",
			rejected: (why: string) => `A galéria elutasította: ${why}`,
			notFound: "Ez nincs meg a galériában.",
			server: "A galériának gondja akadt ezzel a kéréssel.",
			unsigned:
				"A Hearth nem tudta aláírni a fájlt, így nem lett közzétéve – egy aláíratlan táblának nincs igazolható szerzője.",
		},
	},

	// ---- Layout import errors ------------------------------------------
	layout: {
		invalidJson: "Ez nem érvényes JSON.",
		notAnObject: "Az elrendezésnek JSON-objektumnak kell lennie.",
		noValidDashboards: "Az elrendezésben nem volt érvényes tábla.",
		noValidCards: "Az elrendezésben nem volt érvényes kártya.",
		notAHearthLayout:
			'Nem Hearth-elrendezés – nem található "dashboards" vagy "cards" tömb.',
		notHearthSettings:
			'Nem Hearth-beállításmentés – nem található "hearthSettings" jelölő vagy elrendezés.',
	},

	// ---- A vault item's menu (src/filemenu.ts) ----------------------------
	// ---- Cards with views (#385, src/cardviews.ts) -------------------------
	views: {
		switcherAria: "Nézetek",
		switchTo: (label: string) => `Váltás erre: ${label}`,
		chooseView: "Nézet kiválasztása",
		nextViewAria: (label: string) => `Következő nézet megjelenítése (${label})`,
		merged: "Összevonva. A kártya beállításaiban, a Nézetek alatt, újra kiemelheted.",
		tuiHelp: "Nézetekkel rendelkező kártya következő vagy előző nézete",
		editor: {
			tab: "Nézetek",
			heading: "Nézetek",
			headingDesc:
				"Egy kártya több nézetet is tartalmazhat, mindegyik bármilyen típusú kártya lehet, és válthatsz köztük. Minden nézet megtartja a saját tartalmát; a méret, a színek és a felület a kártyáé.",
			kindShown: (kind: string) => `${kind} · látható`,
			edit: "A nézet tartalmának szerkesztése",
			show: "A nézet megjelenítése a kártyán",
			moveUp: "Mozgatás fel",
			moveDown: "Mozgatás le",
			detach: "Kiemelés önálló kártyaként",
			detached: "Önálló kártyaként kikerült a táblára.",
			remove: "Nézet törlése",
			removeTitle: "Törlöd ezt a nézetet?",
			removeMessage: (label: string) => `„${label}” és a tartalma törlődik erről a kártyáról.`,
			removeConfirm: "Törlés",
			add: "Nézet hozzáadása",
			addDesc: "Egy új, bármilyen típusú kártya, ennek a következő nézeteként.",
			addNew: "Új nézet…",
			merge: "Kártya összevonása ezzel",
			mergeDesc:
				"Egy, a táblán már meglévő kártya ennek a következő nézetévé válik, a tartalmát megtartva. Ugyanez történik, ha elrendezés közben egy kártyát egy másik fölé húzol és elengeded.",
			mergeButton: "Összevonás",
			withViews: (name: string, count: number) => `${name}, ${count} nézet`,
			split: "Szétbontás külön kártyákra",
			splitDesc: "Minden nézet önálló kártyaként visszakerül a táblára.",
			splitButton: "Szétbontás",
			splitTitle: "Szétbontod ezt a kártyát?",
			splitMessage: (count: number) => `A ${count} nézetéből ${count} külön kártya lesz a táblán.`,
			splitConfirm: "Szétbontás",
			editing: "Szerkesztett nézet",
			editingDesc: "Melyik nézetet módosítják az alábbi beállítások.",
			label: "Felirat a váltóban",
			labelDesc: "Üresen hagyva a váltó a nézetet a tartalmáról vagy a típusáról nevezi el.",
			icon: "Ikon a váltóban",
			iconDesc: "Egy Lucide ikonnév. Üresen hagyva a nézet típusa dönt.",
			switcher: "Váltó",
			placement: "Pozíció",
			placementDesc:
				"Hol helyezkedjen el a váltó. Az Automatikus címmel rendelkező kártyán a fejlécbe, cím nélküli kártyán a jobb felső sarokba teszi.",
			placements: {
				auto: "Automatikus",
				header: "A fejlécben",
				"header-tabs": "A fejlécben, a cím mellett",
				"header-replace": "A fejléc helyett",
				"top-left": "Bal felső sarok",
				"top-center": "Fent középen",
				"top-right": "Jobb felső sarok",
				"bottom-left": "Bal alsó sarok",
				"bottom-right": "Jobb alsó sarok",
				hidden: "Rejtett",
			},
			hiddenNote: "Nem jelenik meg váltó. A nézetek húzással, automatikus váltással vagy a kártya beállításaiból változnak.",
			style: "Stílus",
			styleDesc: "Hogyan jelennek meg a választási lehetőségek. Sok nézethez keskeny kártyán a legördülő menü illik.",
			styles: {
				tabs: "Fülek",
				dropdown: "Legördülő menü",
				dots: "Pöttyök",
				icons: "Ikonok",
			},
			labelStyle: "A füleken látható",
			labelStyleDesc: "Mi szerepeljen az egyes füleken.",
			labels: {
				label: "Felirat",
				icon: "Ikon",
				both: "Ikon és felirat",
			},
			reveal: "Váltó megjelenítése",
			revealDesc: "A sarokban lévő váltó rejtve maradhat, amíg a mutató nincs a kártya fölött.",
			reveals: {
				always: "Mindig",
				hover: "Rámutatáskor",
			},
			rotate: "Automatikus váltás (másodperc)",
			rotateDesc:
				"Időzítve a következő nézetre vált, és szünetel, amíg a kártyára mutatsz vagy gépelsz bele. Üresen kikapcsolva; legalább 3 másodperc.",
			rotateOff: "Ki",
			swipe: "Váltás húzással",
			swipeDesc: "Érintőképernyőn a kártyán végighúzott oldalirányú mozdulat a következő vagy előző nézetre vált.",
			remember: "A látható nézet megjegyzése",
			rememberDesc:
				"Az utoljára mutatott nézettel indul, újraindítás után is. Ilyenkor minden váltás mentésre kerül, amit egy szinkronizált széf változásként kap meg.",
			narrow: "Keskeny táblán",
			narrowDesc: "A váltó megtartása, vagy minden nézet önálló kártyaként, egymás alatt.",
			narrows: {
				switcher: "Váltó megtartása",
				split: "Nézetenként egy kártya",
			},
		},
	},

	fileMenu: {
		newNote: "Új jegyzet",
		newFolder: "Új mappa",
		rename: "Átnevezés…",
		makeCopy: "Másolat készítése",
		delete: "Törlés",
		untitled: "Névtelen",
		folderName: "Mappa neve",
		newName: "Új név",
		exists: (name: string) => `„${name}” már létezik.`,
		invalidName: "A név nem tartalmazhat / \\ vagy : karaktert.",
	},

	// ---- Terminal mode (src/tui/) -----------------------------------------
	tui: {
		boardLabel: "Tábla, terminál mód",
		cardMenu: "Kártyamenü",
		removeCard: "Kártya eltávolítása",
		resize: "Húzd az átméretezéshez",
		moveUp: "Mozgatás fel",
		moveDown: "Mozgatás le",
		moveBoardLeft: "Tábla mozgatása balra",
		moveBoardRight: "Tábla mozgatása jobbra",
		moreBoards: (n: number) => (n === 1 ? "még 1 tábla – összes tábla listázása" : `még ${n} tábla – összes tábla listázása`),
		emptyBoard: "Ez a tábla üres.",
		emptyBoardHint: "Nyomd meg az F7-et vagy az n-t egy kártya hozzáadásához.",
		moved: (title: string) => `Áthelyezve: ${title}`,
		scroll: (first: number, total: number) => `${first}/${total}`,
		arrangeFoot: "nyilak: mozgatás · shift+nyilak: átméretezés · x: eltávolítás",
		arrangeHint: "Húzz egy keretet a mozgatáshoz, a sarkát az átméretezéshez.",
		arranging: "Elrendezés",
		arrange: "Elrendezés",
		doneArranging: "Kész",
		arrangeOn: "Elrendezés. A nyilak a kijelölt kártyát mozgatják; az F2 befejezi.",
		arrangeOff: "Elrendezés mentve.",
		menuDetail: "Nagyobb nézet megnyitása",
		menuZoom: "Nagyítás",
		menuRefresh: "Frissítés",
		menuSettings: "Kártyabeállítások",
		menuPin: "Kitűzés minden táblára",
		menuUnpin: "Kitűzés megszüntetése minden tábláról",
		menuDuplicate: "Megkettőzés",
		menuRemove: "Kártya eltávolítása",
		searchLabel: "Keresés:",
		restingHint: "Tab: kártyák között · ↑↓: kártyán belül · Enter: megnyitás · m: menü · F1: súgó",
		cardCount: (n: number) => (n === 1 ? "1 kártya" : `${n} kártya`),
		refreshed: (n: number) => (n === 1 ? "1 kártya frissítve." : `${n} kártya frissítve.`),
		noSearch: "A keresés szakasz el van rejtve ezen a táblán.",
		noFilter: "A kijelölt kártyának nincs szűrője.",
		noSort: "A kijelölt kártyán nincs mit rendezni.",
		schemeSet: (name: string) => `Színséma: ${name}`,
		schemes: {
			theme: "Obsidian-téma",
			htop: "Htop",
			hearth: "Hearth",
			amber: "Borostyán",
			paper: "Papír",
		},
		quitTitle: "Kilépsz a terminál módból?",
		quitMessage:
			"A Hearth visszatér a grafikus megjelenéshez. A terminál mód újra bekapcsolható a Beállítások → Hearth → Megjelenés alatt.",
		quitConfirm: "Kilépés a terminál módból",
		fn: {
			help: "Súgó",
			arrange: "Elrendez",
			search: "Keresés",
			filter: "Szűrő",
			refresh: "Frissít",
			sort: "Rendez",
			add: "Hozzáad",
			board: "Tábla",
			scheme: "Színek",
			quit: "Kilépés",
		},
		open: "Megnyitás",
		openNewTab: "Megnyitás új fülön",
		openSplit: "Megnyitás jobbra",
		cards: {
			filesFoot: "enter: megnyitás · jobb klikk: fájlmenü",
			launchFoot: "nyilak: választás · enter: futtatás",
			statsEmpty: "Nincs kiválasztott statisztika. Válassz néhányat a kártya beállításaiban.",
			heatTotal: (total: string, weeks: number) => `${total} / ${weeks} hét`,
			heatFoot: "nyilak: nap léptetése · enter: a napi jegyzet megnyitása",
			heatFootNoDaily: "nyilak: nap léptetése",
			calcFoot: "írj be egy műveletet · enter: kijelölés",
			loading: "Betöltés…",
			tick: "Kipipálás",
			untick: "Pipa törlése",
			noteFoot: "szóköz: pipa · enter: hivatkozás követése · o: jegyzet megnyitása",
			noteFootEdit: "i: szerkesztés · szóköz: pipa · enter: hivatkozás követése · o: jegyzet megnyitása",
			sectionEmpty: "Ebben a szakaszban még nincs semmi.",
			editing: "Szerkesztés",
			editingFoot: "esc vagy ctrl+enter: befejezés · gépelés közben mentve",
			edit: "Szerkesztés",
			notFound: (path: string) => `Nem található: ${path}`,
			due: "ESEDÉKES",
			task: "FELADAT",
			tasksFoot: "szóköz: pipa · enter: megnyitás · f: szűrő · s: rendezés · b: tábla · m: mátrix · +: hozzáadás",
			tasksOpen: (n: number) => (n === 1 ? "1 nyitott" : `${n} nyitott`),
			tasksNoAdd: "Ennek a kártyának a forrása nem támogatja a gyors hozzáadást. Adj inkább egy jelölőnégyzetet egy jegyzethez.",
			tasksAddTo: (column: string) => `Új kártya ide: ${column}`,
			columnLeft: "Oszlop mozgatása balra",
			columnRight: "Oszlop mozgatása jobbra",
			boardNoColumns: "Minden oszlop rejtve van. A kártya beállításaiban újra megjelenítheted őket.",
			boardFoot: "nyilak: mozgás · shift+nyilak: kártya mozgatása · szóköz: pipa · f: szűrő · b: lista · m: mátrix",
			boardHint: (cards: number, columns: number) => `${cards} / ${columns} oszlop`,
			showList: "Megjelenítés listaként",
			showBoard: "Megjelenítés táblaként",
			matrixFoot: "nyilak: mozgás · shift+nyilak: feladat negyedbe mozgatása · szóköz: pipa · enter: megnyitás · m: lista",
			matrixFootDeadline: "nyilak: mozgás · szóköz: pipa · enter: megnyitás · m: lista",
			matrixMore: (n: number) => `+ még ${n}`,
			showMatrix: "Megjelenítés mátrixként",
			calNothing: "Nincs semmi tervezve. Az Enter megnyitja a napi jegyzetet.",
			calNothingNoNotes: "Nincs semmi tervezve.",
			calEvents: (n: number) => (n === 1 ? "1 esemény" : `${n} esemény`),
			calFoot: "nyilak: nap léptetése · pgup/pgdn: hónap · enter: megnyitás · home: ma",
			agendaFoot: "nyilak: választás · enter: megnyitás",
			schedFoot: "[ ] vagy pgup/pgdn: léptetés · v: nézet · nyilak: nap léptetése · enter: megnyitás · home: ma",
			allDayShort: "egész",
			weatherFoot: "nyilak: nap választása · enter: óránkénti bontás",
			weatherCardFoot: "enter: a teljes előrejelzés megnyitása",
			tensionFoot: "enter: az index megnyitása a Kagi Newson",
			mkName: "NÉV",
			mkSymbol: "JEL",
			mkPrice: "ÁR",
			mkChange: "VÁLTOZÁS",
			mkOpen: "Megnyitás nagyban",
			mkListFoot: "enter: megnyitás · [ ]: időtáv · r: frissítés",
			mkSingleFoot: "enter: megnyitás · ←/→: instrumentum · [ ]: időtáv · r: frissítés",
			mkDetailFoot: "[ ]: időtáv · r: frissítés · backspace: vissza",
			mkLookupFoot: "[ ]: időtáv · enter: kiválasztás",
			mkResultsFoot: "enter: megjelenítés · szóköz: hozzáadás a kártyához",
			gitFoot: "enter: megnyitás · szóköz: stage · del: elvetés · r: újraolvasás",
			rssOpen: "Megnyitás böngészőben",
			copyLink: "Link másolása",
			rssFoot: "enter: megnyitás · u: olvasott/olvasatlan · A: mind olvasott · f: csak olvasatlan · r: frissítés",
			rssFootTabs: "enter: megnyitás · ←/→: forrás · u: olvasott/olvasatlan · A: mind olvasott · f: csak olvasatlan · r: frissítés",
			jiraKey: "KULCS",
			jiraType: "TÍPUS",
			jiraPriority: "PRIORITÁS",
			jiraSummary: "ÖSSZEFOGLALÓ",
			jiraStatus: "ÁLLAPOT",
			jiraClear: "Törlés",
			jiraFoot: "enter: a jegy megnyitása · nyilak: szűrők elérése · r: frissítés",
			opFlags: "^ kitűzött · ~ ismétlődik · * időzítő fut · # blokkolt",
			opReload: "Újraolvasás",
			opListFoot: "enter: megnyitás · +: hozzáadás · r: újraolvasás",
			opReadFoot: "enter: megnyitás · r: újraolvasás",
			opAgendaFoot: "enter: megnyitás · r: újraolvasás",
			opBoardFoot: "nyilak: mozgás · shift+←/→: feladat mozgatása · +: hozzáadás · r: újraolvasás",
			folderFoot: "enter: megnyitás · szóköz: mappa be-/kicsukása · o: böngészés",
			bookmarksFoot: "enter: megnyitás · szóköz: csoport be-/kicsukása",
			dvNoResults: "Nincs találat",
			dvError: "A Dataview nem tudta futtatni ezt a lekérdezést",
			petFoot: "enter vagy szóköz: simogatás",
		},
		settings: {
			name: "Terminál",
			experimental: "Kísérleti",
			desc: "Az egész Hearth szövegként: karakterrács, vonalrajzolt kártyák és billentyű mindenre, ahogy egy terminálos eszköz kinéz. Bármilyen gépen elfut.",
			heading: "Terminál mód",
			headingDesc: "Hogyan néz ki a szöveges felület. Amíg be van kapcsolva, minden tábla így jelenik meg.",
			scheme: "Színséma",
			schemeDesc: "Az Obsidian-téma minden színt a témádból vesz; a többi rögzített paletta.",
			fontSize: "Betűméret",
			fontSizeDesc: "A terminál szövegének mérete pixelben. Minden kártya megtartja a helyét a rácson.",
			overrides: "Mit írja felül a terminál mód",
			overridesDesc:
				"A háttérkép, a matt üveg, a kártyafelületek és az animációk nem jelennek meg, és az egyes táblák és kártyák Klasszikus vagy Kifejező beállítása félre van téve, amíg a terminál mód ki nem kapcsol. A képet vagy más bővítmény nézetét tartalmazó kártyák változatlanul jelennek meg, egy terminálkereten belül. Azok a beállítások, amelyek közben semmit nem változtatnának – egy kártya Stílus füle, a háttérkép, a kártyafelületek, a fejléc ikonja és méretei –, rejtve maradnak, hacsak egy bővítménytábla, amelyet a terminál mód érintetlenül hagy, még használja őket.",
		},
		helpTitle: "Billentyűk",
		help: {
			nextCard: "Következő vagy előző kártya",
			moveSelection: "Mozgás a kijelölt kártyán belül",
			moveSideways: "Mozgás a kártyán belül vagy a mellette lévő kártyára",
			open: "A kijelölt elem megnyitása",
			toggle: "Feladat kipipálása, mappa be-/kicsukása, táblakártya mozgatása",
			menu: "Kártyamenü (jobb klikkel vagy a kereten lévő ≡ jellel is)",
			zoom: "A kártya nagyítása teljes méretre",
			detail: "A kártya nagyobb nézetének megnyitása",
			settings: "Kártyabeállítások",
			escape: "Kilépés a mezőből, vagy a kijelölés megszüntetése",
			search: "Keresés a széfben",
			boards: "Táblaváltás",
			stepBoards: "Előző vagy következő tábla",
			arrange: "A tábla elrendezése",
			add: "Kártya hozzáadása",
			filter: "A kijelölt kártya szűrése",
			sort: "A kijelölt kártya rendezése",
			refresh: "Minden kártya frissítése",
			board: "Táblabeállítások",
			scheme: "Következő színséma",
			help: "Ez a lista",
			quit: "Kilépés a terminál módból",
			arrangeNote:
				"Elrendezés közben a nyilak a kijelölt kártyát mozgatják, a Shift+nyilak átméretezik; egy keret húzással is mozgatható, és a sarkánál fogva átméretezhető.",
		},
	},
};
