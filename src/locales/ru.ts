/**
 * Russian (Русский) locale.
 *
 * Typed against {@link Translations} (`typeof en`), so TypeScript flags any
 * missing or misspelled key at build time. Keys and function signatures match
 * `en.ts` exactly - only the values are translated. See `README.md` in this
 * folder for the walkthrough.
 */
import type { Translations } from "./index";

/**
 * Russian plural form for a count: `plural(3, "день", "дня", "дней")` → "дня".
 * Returns the word only, without the number. Russian has three forms
 * (1 день, 2 дня, 5 дней; 21 день, 22 дня, 25 дней; 11–14 дней); a fractional
 * count takes the second one ("1,5 дня").
 */
const plural = (n: number, one: string, few: string, many: string): string => {
	const abs = Math.abs(n);
	if (!Number.isInteger(abs)) return few;
	const mod10 = abs % 10;
	const mod100 = abs % 100;
	if (mod10 === 1 && mod100 !== 11) return one;
	if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
	return many;
};

export const ru: Translations = {
	// ---- Commands (command palette) & ribbon ---------------------------
	commands: {
		openHome: "Открыть главную доску",
		focusSearch: "Перейти в строку поиска доски",
		newNote: "Создать заметку (в папке по умолчанию)",
		newDrawing: "Создать рисунок Excalidraw",
		recordVoice: "Начать или остановить голосовую запись",
		openDailyNote: "Открыть сегодняшнюю ежедневную заметку",
		runSetup: "Настроить Hearth (мастер настройки)",
		searchTips: "Показать подсказки по поиску",
		switchDashboard: (n: number) => `Переключиться на доску ${n}`,
		openDashboard: (n: number) => `Открыть доску ${n}`,
		nextDashboard: "Следующая доска",
		previousDashboard: "Предыдущая доска",
	},
	ribbon: {
		openHome: "Открыть главную Hearth",
	},

	// ---- Notices (transient toasts) ------------------------------------
	notices: {
		couldNotCreateNote: "Hearth: не удалось создать заметку.",
		operonTaskMissing:
			"Hearth: заметки этой задачи Operon больше нет в хранилище.",
		operonRechecked: "Hearth: подключение к Operon проверено заново.",
		operonWriteFailed: (reason: string) => `Hearth: Operon отклонил изменение — ${reason}`,
		/** A refused create, with the Operon setting that decided the target —
		 * the error alone names a configured target without saying which one. */
		operonCreateFailed: (reason: string, where: string) =>
			`Hearth: Operon отказался создать задачу — ${reason} ${where} ` +
			"Измените это в настройках Operon или выберите другое место в разделе «Новые задачи» " +
			"в настройках этой карточки.",
		/** The mutation may have landed. Hearth has already spent its one legal
		 * recovery attempt, so the honest report is "unknown", not "failed" —
		 * and never an offer to retry, which could apply the change twice. */
		operonWriteUnknown: (reason: string) =>
			`Hearth: Operon не смог подтвердить, применено ли изменение (${reason}). ` +
			"Карточка прочитана заново — проверьте задачу, прежде чем повторять.",
		enableExcalidraw:
			"Hearth: чтобы создавать рисунки, включите плагин Excalidraw.",
		excalidrawCommandMissing:
			"Hearth: не удалось найти команду Excalidraw «новый рисунок».",
		enableAudioRecorder: "Hearth: включите встроенный плагин «Запись аудио».",
		couldNotRecordVoice: "Hearth: не удалось начать голосовую запись.",
		enableDailyNotes: "Hearth: включите встроенный плагин «Ежедневные заметки».",
		couldNotOpenDaily: "Hearth: не удалось открыть сегодняшнюю ежедневную заметку.",
		couldNotOpenPeriodic: "Hearth: Periodic Notes не смог создать эту заметку.",
		couldNotCreateJournalNote: "Hearth: Journals не смог создать эту заметку.",
		commandNotFound: (id: string) => `Hearth: команда не найдена: ${id}`,
		couldNotCreateNoteForDay: (day: string) =>
			`Hearth: не удалось создать заметку на ${day}.`,
		couldNotCreateEventNote: "Hearth: не удалось создать заметку для этого события.",
		taskNotesCreateFailed: "Hearth: не удалось выполнить команду TaskNotes: Create new task.",
		tasksPluginCreateFailed: "Hearth: не удалось открыть окно создания задачи плагина Tasks.",
		tasksPluginNoTarget: "Hearth: выберите в настройках этой карточки, куда добавлять новые задачи.",
		tasksPluginNoDailyNotes:
			"Hearth: включите встроенный плагин «Ежедневные заметки» или выберите заметку для новых задач в настройках этой карточки.",
		tasksPluginNoteMissing: (path: string) =>
			`Hearth: заметки для новых задач нет по пути «${path}» — выберите другую в настройках этой карточки.`,
		taskChangedOnDisk: "Hearth: эта задача изменилась на диске — данные обновлены.",
		couldNotOpenTaskNote: "Hearth: не удалось открыть заметку этой задачи.",
		couldNotUpdateTaskStatus: "Hearth: не удалось обновить статус задачи.",
		couldNotCompleteRecurring:
			"Hearth: не удалось отметить повторяющуюся задачу выполненной.",
		couldNotUndoRecurring:
			"Hearth: не удалось отменить выполнение повторяющейся задачи.",
		couldNotAddKanbanCard: "Hearth: не удалось добавить карточку на доску Kanban.",
		couldNotConvertCard: "Hearth: не удалось превратить карточку в заметку.",
		templaterNoTemplate: (path: string) =>
			`Hearth: шаблон не найден: ${path}`,
		templaterFailed: (name: string) =>
			`Hearth: Templater не создал заметку из шаблона ${name}.`,
		templaterCreated: (path: string) => `Hearth: создано: ${path}`,
		newNoteTemplaterMissing:
			"Hearth: для кнопки «Новая заметка» выбран шаблон Templater, но " +
			"Templater не включён — создана пустая заметка.",
		exported: "Hearth: экспорт выполнен.",
		layoutExported: "Hearth: раскладка экспортирована.",
		layoutImported: "Hearth: раскладка импортирована.",
		layoutImportError: (error: string) => `Hearth: ${error}`,
		exportedToVault: (file: string) =>
			`Hearth: файл ${file} сохранён в корневую папку хранилища.`,
		exportFailed: "Hearth: не удалось сохранить файл экспорта.",
		cardCopied: "Карточка скопирована на доску.",
	},

	// ---- The home view -------------------------------------------------
	view: {
		displayName: "Главная",
	},

	// ---- Header / search bar -------------------------------------------
	header: {
		newNote: "Новая заметка",
		newNoteAria: "Создать заметку",
		searchOnline: "Искать в интернете",
		searchOnlineAria: "Искать текущий запрос в интернете",
		searchOnlinePickAria: "Выбрать поисковую систему",
		searchEngineDefault: (name: string) => `${name} (по умолчанию)`,
	},
	search: {
		placeholder: "Поиск по хранилищу",
		noMatches: "Совпадений нет",
		noMatchingCommands: "Подходящих команд нет",
		tips: {
			title: "Что умеет строка поиска",
			intro: "Введите любой из этих запросов в строку поиска Hearth.",
			introTry: "Нажмите на пример, чтобы попробовать.",
			findHeading: "Поиск заметок",
			answersHeading: "Мгновенные ответы",
			off: "Выкл.",
			settingsHint:
				"Включать и отключать ответы можно в разделе «Настройки → Поиск», для каждой доски — в её настройках, а также для каждой карточки со строкой поиска.",
			tryAria: (example: string) => `Попробовать «${example}»`,
			openRow: "Подсказки по поиску",
			openRowDesc: "Всё, что умеет строка поиска",
			newHint: "Новое: строка поиска отвечает на вопросы",
			newHintDesc: "Суммы, валюты, котировки, погода, Wikipedia и многое другое — посмотрите, что она умеет",
			dismiss: "Закрыть",
			find: {
				name: {
					title: "Названия и пути",
					desc: "Любой текст находит заметки, файлы и папки по названию, даже если пропущены буквы.",
					examples: ["meeting", "proj/notes"],
				},
				tag: { title: "Теги", desc: "Начните с #, чтобы найти заметки по тегу.", examples: ["#project"] },
				property: {
					title: "Свойства",
					desc: "key:value находит заметки по свойству frontmatter.",
					examples: ["status:done", "author:ada"],
				},
				command: {
					title: "Команды",
					desc: "Начните с >, чтобы выполнить любую команду.",
					examples: [">daily note", ">toggle"],
				},
			},
			features: {
				calc: {
					title: "Калькулятор",
					desc: "Суммы, проценты, единицы измерения и системы счисления. Начните с =, чтобы включить его принудительно.",
					examples: ["1+1", "20% of 150", "10 km to mi", "FF hex to decimal"],
				},
				currency: {
					title: "Валюты",
					desc: "Конвертация по текущим курсам и график пары.",
					examples: ["20 CZK to EUR", "100 euros in dollars", "eur/usd"],
				},
				market: {
					title: "Акции, фонды и криптовалюты",
					desc: "Текущая котировка и график. Поставьте $ или добавьте слово вроде stock или price.",
					examples: ["$AAPL", "apple stock", "bitcoin price"],
				},
				weather: {
					title: "Погода",
					desc: "Погода сейчас и на ближайшие дни в любом месте.",
					examples: ["weather Prague", "london forecast"],
				},
				wiki: {
					title: "Wikipedia",
					desc: "Краткое содержание статьи. Добавьте :de, :cs… — так выбирается язык Wikipedia.",
					examples: ["wiki Alan Turing", "wiki:de Prag"],
				},
				chance: {
					title: "Монета, кубики и случайные числа",
					desc: "Enter — бросить ещё раз.",
					examples: ["coin flip", "roll 2d6", "random 1-10"],
				},
				date: {
					title: "Даты",
					desc: "Количество дней и сложение дат.",
					examples: ["days until 2026-12-24", "today + 45 days", "next friday"],
				},
				time: {
					title: "Время в других местах",
					desc: "Время в городе и на сколько оно опережает ваше или отстаёт от него.",
					examples: ["time in Tokyo", "new york time"],
				},
			},
		},
		instant: {
			copyHint: "Enter — скопировать",
			openHint: "Enter — подробности",
			copied: (value: string) => `Скопировано: ${value}`,
			copyFailed: "Не удалось скопировать в буфер обмена",
			loading: "Загрузка…",
			invalid: "Некорректное выражение",
			noQuote: (query: string) => `Нет рыночных данных по запросу «${query}»`,
			externalOff: "Внешние запросы отключены в настройках Hearth",
			rate: (from: string, rate: string, to: string) => `1 ${from} = ${rate} ${to}`,
			days: (n: number) => `${n} ${plural(n, "день", "дня", "дней")}`,
			today: "Сегодня",
			inDays: (n: number) => (n === 1 ? "Завтра" : `Через ${n} ${plural(n, "день", "дня", "дней")}`),
			daysAgo: (n: number) => (n === 1 ? "Вчера" : `${n} ${plural(n, "день", "дня", "дней")} назад`),
			week: (n: number) => `Неделя ${n}`,
			sameTime: "То же время, что и у вас",
			offset: (hours: string) => `${hours} ч относительно вашего времени`,
			noPlace: (place: string) => `Место «${place}» не найдено`,
			noArticle: (query: string) => `Нет статьи в Wikipedia по запросу «${query}»`,
			heads: "Орёл",
			tails: "Решка",
			coin: "Бросок монеты",
			between: (min: string, max: string) => `Случайное число от ${min} до ${max}`,
			againHint: "Enter — бросить ещё раз",
		},
	},

	// ---- Shared confirm dialog -----------------------------------------
	confirm: {
		confirm: "Подтвердить",
		cancel: "Отмена",
		ok: "OK",
	},

	// ---- "What's new" release-notes dialog -----------------------------
	whatsNew: {
		title: "Что нового в Hearth",
		intro: "Спасибо, что обновились! Вот что изменилось с вашего последнего визита.",
		/** Shown instead of {@link intro} when there are headlines to click. */
		introHint:
			"Спасибо, что обновились! Вот что изменилось с вашего последнего визита — " +
			"нажмите на любую строку, чтобы прочитать подробности.",
		close: "Понятно",
		footer: "Полное описание — в README плагина.",
		/** The Added / Changed / Fixed group labels. */
		kinds: {
			added: "Новое",
			changed: "Изменено",
			fixed: "Исправлено",
			removed: "Удалено",
			deprecated: "Устарело",
			security: "Безопасность",
			other: "Также",
		},
		filterPlaceholder: "Фильтр изменений…",
		expandAll: "Развернуть все",
		collapseAll: "Свернуть все",
		noMatches: (query: string) => `Ничего не найдено по запросу «${query}».`,
		/** Tooltip on a version's compare/release link. */
		releaseNotes: (version: string) => `Описание версии ${version} на GitHub`,
		/** Label for the header row that folds a release away. */
		releaseToggle: (version: string) => `Показать или скрыть изменения в версии ${version}`,
		/** Tooltip on the `#123` link beside a change. */
		issue: (n: string) => `Задача #${n} на GitHub`,
	},

	// ---- First-run setup wizard ----------------------------------------
	setup: {
		/** Short labels on the progress rail. */
		stepNames: {
			purpose: "Для чего",
			look: "Оформление",
			finish: "Ваша доска",
		},
		/** The heading at the top of each step. */
		stepTitles: {
			purpose: "Для чего вам хранилище?",
			look: "Выберите оформление",
			finish: "Вот ваш главный экран",
		},
		/** The line under each heading. */
		stepDescs: {
			purpose:
				"Выберите сколько угодно вариантов, и Hearth подберёт карточки. Три быстрых шага, " +
				"и всё это можно изменить позже.",
			look: "Для создаваемой доски. У каждой другой доски своё оформление.",
			finish: "Пока ничего не изменено. Вот что будет создано.",
		},
		nav: {
			back: "Назад",
			next: "Далее",
			finish: "Создать мою доску",
			skip: "Пропустить настройку",
		},
		vault: {
			title: "Заголовок",
			titleDesc: "Крупно отображается в верхней части доски.",
			showTitle: "Показывать заголовок",
			showTitleDesc: "Отключите, чтобы на доске не было заголовка вообще.",
			titleIcon: "Значок заголовка",
			titleIconDesc:
				"Эмодзи, пара символов, идентификатор значка Lucide, путь к изображению в хранилище или " +
				"URL изображения — отображается рядом с заголовком. Оставьте пустым, чтобы показывался кристалл Hearth.",
			themeColor: "Брать акцентный цвет темы",
			themeColorDesc: "Какие части фирменного знака окрашиваются в цвет вашей темы.",
			themeColorOptions: {
				none: "Никакие",
				icon: "Значок",
				title: "Заголовок",
				both: "Оба",
			},
			showSearch: "Показывать строку поиска",
			showSearchDesc: "Поле поиска и команд под заголовком.",
		},
		look: {
			designHeading: "Дизайн",
			designNote: "Этот параметр действует на весь Hearth, а не только на эту доску. Его можно изменить в любой момент в разделе «Настройки → Hearth → Оформление».",
			terminalNote: "Терминальный режим действует на весь Hearth и все доски. В нём нет обоев и фона карточек, поэтому выбирать здесь больше нечего. Режим экспериментальный: его можно отключить в любой момент в разделе «Настройки → Hearth → Оформление», и доски вернутся к прежнему дизайну.",
			surfaceHeading: "Карточки",
			backgroundHeading: "Фон",
			color: "Цвет",
			colorDesc: "Однотонный цвет за доской.",
			weatherDesc:
				"Живое небо для выбранного места или одна закреплённая погода. Откуда брать " +
				"данные — выберите ниже.",
			layout: "Где показывать фон",
			layoutDesc:
				"За всей доской или полосой-баннером вверху, а карточки лежат " +
				"под ней на собственной поверхности темы.",
			layoutFull: "За всем содержимым",
			layoutBanner: "Баннер вверху",
			spacing: "Отступы",
			spacingDesc:
				"Сколько места доска оставляет вокруг карточек и " +
				"по краям страницы.",
		},
		surfaces: {
			glass: {
				icon: "layers",
				name: "Матовое стекло",
				desc: "Полупрозрачные карточки с мягким размытием фона за ними.",
			},
			solid: {
				icon: "square",
				name: "Сплошные",
				desc: "Непрозрачные панели. Удобнее всего читать поверх пёстрой фотографии.",
			},
			minimal: {
				icon: "minus",
				name: "Минимальные",
				desc: "Без поверхности карточек — содержимое словно парит над фоном.",
			},
		},
		designs: {
			classic: {
				icon: "square",
				name: "Классический",
				desc: "Hearth таким, каким он был всегда: спокойные поверхности, тонкие границы.",
			},
			expressive: {
				icon: "shapes",
				name: "Expressive",
				desc: "Material 3 Expressive во всём Hearth — карточки, кнопки, меню, окна и настройки — в оттенках вашего акцентного цвета.",
			},
			terminal: {
				icon: "terminal",
				name: "Терминал",
				desc: "Каждая доска в виде текста: сетка символов, карточки в рамках из символов и клавиши на все действия. Экспериментально: часть карточек пока рисуется картинками.",
			},
		},
		backgrounds: {
			default: {
				icon: "image",
				name: "Обои Hearth",
				desc: "Холмы, нарисованные Hearth, днём или ночью — в зависимости от темы.",
			},
			harbour: {
				icon: "anchor",
				name: "Портовый городок",
				desc: "Маяк, лодки и дома на холме — плоские формы Expressive в вашем акцентном цвете.",
			},
			weather: {
				icon: "cloud-sun",
				name: "Живое небо",
				desc: "Небо по погоде там, где вы находитесь, или по закреплённой погоде.",
			},
			color: {
				icon: "paintbrush",
				name: "Однотонный цвет",
				desc: "Один цвет, без изображения. Самый лёгкий вариант.",
			},
			none: {
				icon: "ban",
				name: "Нет",
				desc: "Собственный фон вашей темы без изменений.",
			},
		},
		purposes: {
			daily: {
				name: "Ежедневные заметки и дневник",
				desc: "Сегодняшняя заметка на виду и календарь для перехода между днями.",
			},
			tasks: {
				name: "Задачи и дела",
				desc: "Список задач — из ваших флажков или из плагина задач.",
			},
			planning: {
				name: "Планирование и календарь",
				desc: "Полный календарь на месяц, неделю и день, включая подписки на внешние календари.",
			},
			browsing: {
				name: "Поиск своих заметок",
				desc: "С чем вы недавно работали, и полка избранного.",
			},
			capture: {
				name: "Быстрая запись и запуск",
				desc: "Ряд быстрых действий: новая заметка, поиск, палитра команд.",
			},
			insights: {
				name: "Статистика хранилища",
				desc: "Насколько велико хранилище и как вы им пользуетесь.",
			},
			reading: {
				name: "Чтение и ленты",
				desc: "Карточка RSS для сайта, за которым вы следите.",
			},
			ambience: {
				name: "Немного жизни",
				desc: "Погода там, где вы находитесь, и маленький питомец, живущий на вашей доске.",
			},
		},
		purpose: {
			count: (n: number) =>
				`Пока ${n} ${plural(n, "карточка", "карточки", "карточек")}.`,
			integrationsHeading: "Найдено в вашем хранилище",
			feed: "Лента для подписки",
			feedDesc: "Адрес RSS или Atom сайта, который вы читаете. Другие можно добавить на самой карточке.",
			feedMissing: "Добавьте адрес ленты, и карточка «Чтение» появится на доске.",
			weatherPlace: "Погода для",
			weatherMissing: "Выберите место, и карточка «Погода» появится на доске.",
		},
		integrations: {
			lead:
				"Каждая интеграция, которую Hearth включает здесь, добавляет на эту доску карточку, " +
				"уже настроенную для вас. Ничего не устанавливается и не меняется в другом плагине, " +
				"и ничего за пределами этой доски не затрагивается.",
			recommended: "Рекомендуется",
			effects: {
				tasknotes:
					"Добавить карточку задач, которая читает ваши задачи TaskNotes; названия полей и " +
					"статусы выполнения из настроек TaskNotes сохраняются в самой карточке.",
				kanban: "Добавить карточку задач, показывающую вашу доску Kanban столбцами, между которыми можно перетаскивать.",
				dataview: "Добавить карточку Dataview с примером запроса, который можно изменить.",
				datacore: "Добавить карточку Datacore, готовую к запросу.",
				templater:
					"Добавить карточку с кнопками — по одной на каждый имеющийся шаблон, — которые " +
					"создают заметку из него в один клик.",
				git: "Добавить карточку Git со статусом репозитория и кнопками коммита и синхронизации.",
				operon:
					"Добавить карточку задач Operon, которая читает данные через Developer API Operon. " +
					"При первой загрузке карточки вас попросят одобрить Hearth в настройках " +
					"самого Operon; пока этого не сделано, карточка сообщает, чего она ждёт.",
				bases: "Добавить карточку со вставкой базы из вашего хранилища.",
				dailyNotes: "Добавить карточку с сегодняшней ежедневной заметкой, которую можно править прямо в ней.",
				bookmarks: "Добавить карточку со списком ваших закладок.",
			},
			taskNotesTitle: "Прочитано из настроек TaskNotes и перенесено на эту карточку",
			taskNotesStatus: "Поле статуса",
			taskNotesDue: "Поле срока",
			taskNotesPriority: "Поле приоритета",
			taskNotesDone: "Считается выполненным",
			taskNotesDoneNone: "не задано — Hearth будет использовать «done»",
		},
		finish: {
			empty:
				"Ни одной карточки не выбрано. Завершить всё равно можно — доска будет пустой, " +
				"а карточки можно добавить кнопкой «Расставить карточки» на доске.",
			target: "Куда поместить эту доску",
			targetDesc:
				"Заменить текущую доску или добавить эту как новую, на которую можно переключаться.",
			targetReplace: "Заменить мою текущую доску",
			targetNew: "Добавить как новую доску",
			targetForcedNew:
				"Эта доска будет добавлена как новая. Все уже имеющиеся у вас доски " +
				"остаются как есть — ничего не заменяется и не удаляется.",
			name: "Название доски",
			nameDesc: "Отображается в переключателе досок.",
			/** Seed for the new dashboard's name; numbered if already taken. */
			defaultName: "Главная",
			calloutTitle: "Отправная точка, а не готовый шаблон",
			calloutHint:
				"Любую карточку можно переместить, изменить размер, перенастроить или удалить в режиме расстановки " +
				"(кнопка «Расставить карточки» вверху справа на доске); остальное — в разделе «Настройки → Hearth». Мастер " +
				"настройки можно запустить снова в любой момент из раздела «Настройки → О плагине».",
			clock: "Часы",
			clockDesc: "Маленькие часы и приветствие вверху боковой колонки.",
			more: "Заголовок и шапка",
			why: "Почему эти карточки",
		},
		plan: {
			/** Fallback names for planned cards that carry no title of their own. */
			names: {
				clock: "Часы и приветствие",
				daily: "Сегодняшняя заметка",
				tasks: "Задачи",
				schedule: "Календарь",
				calendar: "Мини-календарь",
				recent: "Недавние файлы",
				favorites: "Избранное",
				bookmarks: "Закладки",
				links: "Ссылки",
				stats: "Статистика хранилища",
				heatmap: "Активность",
				rss: "Чтение",
				weather: "Погода",
				pet: "Питомец",
				dataview: "Dataview",
				datacore: "Datacore",
				git: "Git",
				base: "База",
			},
			/** The Quick actions card's seeded buttons. */
			actions: {
				newNote: "Новая заметка",
				today: "Сегодняшняя заметка",
				switcher: "Быстрый переход",
				search: "Поиск",
				palette: "Команды",
			},
			/** Why each card is on the board, shown beside it in the review list. */
			reasons: {
				clock: "Вы попросили часы",
				daily: "Ежедневные заметки и дневник",
				dailyNotes: "Включён плагин «Ежедневные заметки»",
				tasks: "Задачи и дела",
				tasknotes: "Настроено для TaskNotes",
				kanban: "Чтение вашей доски Kanban",
				planning: "Планирование и календарь",
				browsing: "Поиск своих заметок",
				bookmarks: "Включён плагин «Закладки»",
				capture: "Быстрая запись и запуск",
				insights: "Статистика хранилища",
				reading: "Чтение и ленты",
				ambience: "Немного жизни",
				dataview: "Установлен Dataview",
				datacore: "Установлен Datacore",
				templater: "Найдены шаблоны Templater",
				git: "Установлен Git",
				operon: "Доступен Developer API Operon",
				bases: "В вашем хранилище найдена база",
			},
		},
		notice: {
			done: (n: number) =>
				`Hearth: доска готова — ${plural(n, "добавлена", "добавлено", "добавлено")} ${n} ${plural(n, "карточка", "карточки", "карточек")}.`,
		},
	},

	// ---- File pickers --------------------------------------------------
	pickers: {
		fileToEmbed: "Выберите файл для вставки…",
		command: "Выберите команду…",
		noteToFavorite: "Выберите заметку для избранного…",
		folder: "Выберите папку…",
		image: "Выберите изображение…",
		icon: "Поиск значков Lucide…",
		iconPlaceholder: "Идентификатор значка Lucide",
		iconBrowse: "Обзор значков Lucide",
		iconClear: "Очистить значок",
		titleIconPlaceholder: "Идентификатор значка, эмодзи, путь к изображению или URL",
		titleIconBrowseImage: "Выбрать изображение из хранилища",
	},

	// ---- Dashboard toolbar & card controls -----------------------------
	cardPane: {
		missing: "Этой карточки больше нет.",
		choose: "Выбрать другую карточку",
		choosePlaceholder: "Выберите карточку…",
		settings: "Настройки карточки",
		close: "Закрыть эту панель",
	},
	dashboard: {
		addCard: "Добавить карточку",
		addCardAria: "Добавить карточку на доску",
		dashboardSettings: "Настройки доски",
		dashboardSettingsAria: "Открыть настройки этой доски",
		showTitles: "Показать заголовки",
		hideTitles: "Скрыть заголовки",
		showCardHeaders: "Показать шапки карточек",
		hideCardHeaders: "Скрыть шапки карточек",
		doneArranging: "Завершить расстановку",
		finishArranging: "Завершить расстановку карточек",
		moveResize: "Расставить карточки",
		cardSettings: "Настройки карточки",
		removeCard: "Удалить карточку",
		removeCardTitle: "Удалить карточку?",
		removeCardMessage: (name: string) => `Удалить карточку «${name}» с доски?`,
		removeCardConfirm: "Удалить",
		thisCard: "эту карточку",
		expandCard: "Развернуть карточку",
		collapseCard: "Свернуть карточку",
		phonePreview: "Предпросмотр в ширину телефона",
		phonePreviewOff: "Выйти из предпросмотра на телефоне",
		moveCardUp: "Переместить карточку вверх",
		moveCardDown: "Переместить карточку вниз",
		hideOnNarrow: "Скрывать на узкой доске",
		showOnNarrow: "Показывать на узкой доске",
	},

	// ---- Dashboard switcher & per-dashboard settings -------------------
	dashboards: {
		newDashboard: "Новая доска",
		defaultName: (n: number) => `Доска ${n}`,
		copySuffix: (name: string) => `${name} (копия)`,
		fallbackName: "Доска",
		menu: {
			settings: "Настройки доски…",
			duplicate: "Дублировать",
			exportBoard: "Экспорт доски…",
			importBoard: "Импорт доски…",
			delete: "Удалить",
		},
		deleteTitle: "Удалить доску?",
		deleteMessage: (name: string, count: number) =>
			`Удалить доску «${name}» и ${count} ${plural(count, "карточку", "карточки", "карточек")}? Это нельзя отменить.`,
		deleteConfirm: "Удалить",
		modal: {
			title: "Настройки доски",
			deleteDashboard: "Удалить доску",
			/** Tabs across the top of the dashboard settings modal. */
			tabs: {
				general: "Основное",
				plugin: "Вид плагина",
				single: "Карточка",
				header: "Шапка",
				layout: "Раскладка",
				style: "Стиль",
				background: "Фон",
			},
			name: "Название",
			mode: "Тип доски",
			modeDesc:
				"Доска из карточек Hearth, одна карточка Hearth на всю доску или вся доска, отданная под вид одного плагина. При смене типа карточки этой доски сохраняются — вернитесь к прежнему типу, и они снова появятся.",
			modeOptions: {
				cards: "Карточки",
				single: "Одна карточка",
				plugin: "Вид плагина",
			},
			modePickViewHint:
				"У этой доски ещё нет вида — выберите его на вкладке «Вид плагина».",
			modePickCardHint: "На этой доске ещё нет карточки — добавьте её на вкладке «Карточка».",
			singleCard: "Карточка",
			singleCardDesc:
				"Какая из карточек этой доски занимает её целиком. Остальные остаются на доске и вернутся, если переключить её обратно на карточки.",
			singleCardEdit: "Изменить карточку",
			singleCardAdd: "Добавить новую карточку",
			pluginViewType: "Вид",
			pluginViewTypeDesc:
				"Какой из зарегистрированных видов занимает эту доску. В списке все виды, доступные приложению сейчас, поэтому он зависит от того, какие плагины включены.",
			pluginViewTypeNone: "Выберите вид…",
			pluginViewFile: "Файл",
			pluginViewFileDesc:
				"Открыть вид для конкретного файла — холста, рисунка Excalidraw. Оставьте пустым, чтобы вид работал сам по себе.",
			pluginViewFileRequiredDesc:
				"Этому виду нужен файл для показа. Выберите заметку, PDF или изображение, которое откроет эта доска.",
			pluginViewHideHeader: "Скрыть собственную шапку вида",
			pluginViewHideHeaderDesc:
				"Убрать у вида навигационную цепочку, стрелки назад и вперёд и меню с тремя точками. Его панели инструментов и вкладки останутся.",
			pluginViewKeepMounted: "Держать в фоне",
			pluginViewKeepMountedDesc:
				"Оставаться загруженным, пока показана другая доска, — тогда возврат происходит мгновенно, без перезагрузки. Отключите для тяжёлого плагина, который не хочется оставлять работать. Одновременно в памяти держится лишь несколько досок.",
			pluginViewFocusable: "Разрешить виду получать фокус (экспериментально)",
			pluginViewFocusableDesc:
				"Делать эту панель активной, пока вы работаете в ней, чтобы команды и горячие клавиши самого плагина её находили. Obsidian также открывает заметки в активной панели, поэтому ссылка, на которую вы нажмёте, может заменить вид до переключения досок.",
			pluginViewPerfNote:
				"Вид плагина здесь — это плагин, который работает в полную силу, а не его предпросмотр: он требует столько же ресурсов, сколько открытие этого плагина. Виды, медленные в собственной вкладке, будут медленными и здесь.",
			switcherIcon: "Значок в переключателе",
			switcherIconDesc:
				"Эмодзи или короткий текст на кнопке переключателя. Пусто — номер.",
			switcherLucide: "Значок Lucide в переключателе",
			switcherLucideDesc:
				"Значок Lucide (например, «home», «star», «layout-dashboard») — выберите из набора или введите идентификатор. Имеет приоритет над эмодзи выше.",
			linkedWorkspace: "Связанное рабочее пространство",
			linkedWorkspaceDesc:
				"Автоматически переключаться на эту доску при загрузке этого рабочего пространства. Требуется встроенный плагин «Рабочие пространства».",
			linkedWorkspaceNone: "Нет",
			mobileDefault: "По умолчанию на телефоне",
			mobileDefaultDesc:
				"Открывать эту доску, когда Hearth загружается на телефоне или планшете. По умолчанию на телефоне может быть только одна доска; при включении этого параметра он снимается с остальных.",
			titleVisibility: "Показ заголовка",
			titleVisibilityDesc:
				"Показать или скрыть только блок заголовка на этой доске. Переопределяет общую настройку.",
			titleVisibilityDefault: (state: string) => `Как в общих настройках (${state})`,
			searchVisibility: "Показ строки поиска",
			searchVisibilityDesc:
				"Показать или скрыть на этой доске строку поиска и команд с результатами и кнопками фильтров. Переопределяет общую настройку.",
			searchVisibilityShow: "Показать поиск",
			searchVisibilityHide: "Скрыть поиск",
			searchPlaceholder: "Подсказка в строке поиска",
			searchPlaceholderDesc:
				"Серый текст в поле поиска этой доски. Оставьте поле пустым, чтобы использовать стандартную формулировку.",
			newNoteButton: "Кнопка рядом с поиском",
			newNoteButtonDesc:
				"Показать или скрыть кнопку рядом с полем поиска этой доски.",
			newNoteButtonStateOn: "показана",
			newNoteButtonStateOff: "скрыта",
			newNoteButtonMode: "Что делает эта кнопка",
			newNoteButtonModeDesc:
				"Создаёт новую заметку или ищет в интернете то, что введено в поле поиска.",
			newNoteButtonModeOptions: {
				newNote: "Новая заметка",
				searchOnline: "Искать в интернете",
			},
			newNoteButtonLabel: "Подпись кнопки",
			newNoteButtonLabelDesc:
				"Текст на этой кнопке на данной доске. Оставьте пустым, чтобы использовать стандартную формулировку.",
			hiddenFilters: "Чипы фильтров",
			hiddenFiltersDesc:
				"Выберите, какие чипы типов файлов эта доска показывает под строкой поиска, вместо выбора, общего для хранилища.",
			hiddenFiltersFollowing: (count: number) =>
				count === 0
					? "Как в хранилище: ничего не скрыто."
					: `Как в хранилище: скрыто ${count}.`,
			strictFilters: "Только эти типы",
			strictFiltersDesc:
				"Искать только среди типов файлов, метки которых показывает эта доска. Вариант " +
				"«как в хранилище» согласует эту доску с разделом «Настройки → Поиск».",
			strictFiltersOptionOn: "Только типы с метками",
			strictFiltersOptionOff: "Все типы",
			strictFiltersStateOn: "только типы с метками",
			strictFiltersStateOff: "все типы",
			hiddenInstant: "Мгновенные ответы",
			hiddenInstantDesc: "Отключить ответы в строках поиска этой доски. Ответы, отключённые для всего хранилища, остаются отключёнными.",
			hiddenInstantOffVault: "Отключено для всего хранилища в разделе «Настройки → Поиск».",
			hiddenInstantVaultOff: "Мгновенные ответы отключены для всего хранилища в разделе «Настройки → Поиск».",
			stackOnNarrow: "В одну колонку на узкой доске",
			stackOnNarrowDesc:
				"Перестраивать эту доску в одну колонку на всю ширину, когда панель слишком узкая для свободной раскладки — на телефоне или в узком разделённом окне.",
			stackOnNarrowStateOn: "в одну колонку",
			stackOnNarrowStateOff: "сохранять раскладку",
			stackOnNarrowOptionOn: "Собирать в одну колонку",
			stackOnNarrowOptionOff: "Сохранять масштабированную раскладку",
			narrowWidth: "Узкая, если меньше",
			arrangeVisibility: "Кнопка «Расставить карточки»",
			arrangeVisibilityDesc:
				"Остаётся ли кнопка «Расставить карточки» на этой доске всегда видимой или плавно появляется при наведении.",
			switcherVisibility: "Переключатель досок",
			switcherVisibilityDesc:
				"Остаётся ли переключатель досок видимым, пока показана эта доска, или плавно появляется при наведении.",
			chromeOptions: {
				always: "Всегда видна",
				hover: "Показывать при наведении",
			},
			chromeStates: {
				always: "всегда видна",
				hover: "при наведении",
			},
			skyAnimate: "Анимировать небо",
			skyAnimateDesc:
				"Позволить нарисованной погоде на этой доске плыть, падать и мерцать. Уровень производительности и системная настройка уменьшения движения всё равно могут её остановить.",
			skyAnimateStateOn: "анимировано",
			skyAnimateStateOff: "неподвижно",
			skyAnimateOptionOn: "Анимировать",
			skyAnimateOptionOff: "Не двигать",
			cardDesign: "Дизайн",
			cardDesignDesc:
				"Как рисуется эта доска — её карточки, кнопки, а также окна и меню, открытые из неё, — если карточка не выбирает сама: классический или Material 3 Expressive.",
			skyDesign: "Дизайн фона",
			skyDesignDesc:
				"Классическое нарисованное небо или плоское небо Material 3 Expressive на этой доске.",
			wallpaperDesignDesc:
				"Обои Hearth на этой доске: классические холмы или плоские формы Material 3 Expressive в вашем акцентном цвете.",
			visibilityDefaultPlugin: (state: string) =>
				`По умолчанию для доски с плагином (${state})`,
			visibilityDefaultSingle: (state: string) =>
				`По умолчанию для доски с одной карточкой (${state})`,
			visibilityShown: "показан",
			visibilityHidden: "скрыт",
			visibilityShow: "Показать заголовок",
			visibilityHide: "Скрыть заголовок",
			titleText: "Текст заголовка",
			titleTextDesc: "Заменить общий текст заголовка для этой доски.",
			titleIcon: "Значок заголовка",
			titleIconDesc:
				"Знак рядом с заголовком этой доски: идентификатор значка Lucide, эмодзи или короткий текст, путь к изображению в хранилище или URL изображения. Очистите поле, чтобы кристалл Hearth отображался только на этой доске.",
			titleAlign: "Выравнивание заголовка",
			titleAlignDesc:
				"Выравнивает только блок заголовка. Строка поиска сохраняет собственную раскладку.",
			alignDefault: "По умолчанию (по центру)",
			alignLeft: "По левому краю",
			alignCenter: "По центру",
			alignRight: "По правому краю",
			titleSize: "Размер заголовка",
			titleIconSize: "Размер значка заголовка",
			titleTopMargin: "Верхний отступ заголовка",
			headerSpacingBelow: "Отступ под заголовком и шапкой",
			contentWidth: "Ширина содержимого",
			fullWidth: "Во всю ширину",
			fullWidthDesc: "Заменить ограничение ширины для этой доски.",
			fullWidthDefault: (state: string) => `Как в общих настройках (${state})`,
			fullWidthOptionOn: "Заполнять панель",
			fullWidthOptionOff: "Ограничить ширину",
			fullWidthStateOn: "заполняет панель",
			fullWidthStateOff: "ограничена",
			fitToPage: "Уместить на странице",
			fitToPageDesc: "Заменить настройку прокрутки для этой доски.",
			fitDefault: (state: string) => `Как в общих настройках (${state})`,
			fitStateFit: "умещается",
			fitStateScroll: "прокручивается",
			fitOptionFit: "Уместить на одной странице",
			fitOptionScroll: "Разрешить прокрутку",
			fitToPagePluginNote:
				"Доска с плагином всегда умещается в панель — вид занимает её целиком и прокручивается сам.",
			fitToPageSingleNote:
				"Доска с одной карточкой всегда умещается в панель — карточка занимает её целиком и прокручивается сама.",
			themeColorTarget: "Акцентный цвет на заголовке",
			themeColorTargetDesc:
				"Какие части фирменного знака этой доски следуют цвету значков темы. Переопределяет общую настройку для этой доски; значки Hearth на вкладке и в ленте по-прежнему следуют общей настройке.",
			themeColorTargetDefault: (state: string) => `Как в общих настройках (${state})`,
			themeColorTargetOptions: {
				none: "Никакие",
				icon: "Значок",
				title: "Заголовок",
				both: "Оба",
			},
			spacing: "Отступы",
			spacingDesc: "Заменить общие отступы для этой доски.",
			spacingDefault: (state: string) => `Как в общих настройках (${state})`,
			cardOpacity: "Непрозрачность карточек",
			cardBlur: "Размытие карточек",
			cardRadius: "Скругление углов карточек",
			cardBorderWidth: "Граница карточек",
			done: "Готово",
			overriding: "Заменяет общее значение по умолчанию.",
			usingGlobal: (value: number | string) =>
				`Используется общее значение по умолчанию (${value}).`,
			usingDefault: (value: number | string) =>
				`Используется значение по умолчанию (${value}).`,
			usingDefaultText: (value: string) =>
				`Используется значение по умолчанию (${value}).`,
			background: "Фон",
			backgroundDesc: "Заменить общий фон для этой доски.",
			backgroundValue: "Значение фона",
			opacity: "Непрозрачность",
			blur: "Размытие",
			backgroundLayout: "Раскладка фона",
			bannerHeight: "Высота баннера",
			bannerFade: "Плавно гасить нижний край",
			bannerFullWidth: "Во всю ширину",
			clearOverride: "Следовать общей настройке",
		},
		useGlobal: "Как в общих настройках",
		on: "вкл.",
		off: "выкл.",
		backgroundLayoutOptions: {
			full: "Фон на всю доску",
			banner: "Баннер",
		},
		backgroundOptions: {
			default: "Как в общих настройках",
			none: "Нет",
			hdefault: "Фон Hearth по умолчанию",
			harbour: "Портовый городок",
			color: "Однотонный цвет",
			image: "Изображение из хранилища",
			url: "URL изображения",
			video: "Видео из хранилища",
			weather: "Живое небо по погоде",
		},
		backgroundValueDesc: {
			color: "Цвет CSS, например #1e1e2e.",
			image: "Путь к изображению в хранилище, например Attachments/bg.png.",
			url: "Прямой URL изображения.",
			video: "Путь к видео в хранилище, например Attachments/loop.mp4.",
		},
	},

	// ---- Plugin settings tab -------------------------------------------
	settings: {
		/** Shared across every slider/section control. */
		resetSlider: "Сбросить по умолчанию",
		/** Reset button next to text fields whose factory default is meaningful. */
		resetField: "Сбросить по умолчанию",
		/** Strapline under the plugin name on the settings index. */
		indexSub: "Главный экран для хранилища: поиск, доска и панель запуска в одном.",
		/** Accessible name of the back link on a category page; the visible label is
		 * the plugin's own name. */
		backToIndex: "Назад ко всем настройкам",
		/** Headings that group the categories on the index. */
		indexGroups: {
			lookFeel: "Внешний вид",
			howItWorks: "Как это работает",
			data: "Данные и плагины",
			etc: "Прочее",
		},
		/** One line per category, shown on its index row and again at the top of
		 * its page: what a reader will find if they open it. */
		tabDescs: {
			appearance: "Дизайн, заголовок, значок заголовка, фон и режим низкого энергопотребления.",
			search: "Строка поиска и то, какие результаты она предлагает.",
			dashboard: "Сетка, поверхность карточек и элементы управления вокруг доски.",
			behaviour: "Запуск, способ открытия заметок и конфиденциальность.",
			mobile: "Раскладка в одну колонку на телефоне и панель действий.",
			integrations: "TaskNotes, значки файлов и все плагины, которые читает Hearth.",
			backup: "Экспорт и импорт раскладки и настроек.",
			about: "Версия, что нового и куда сообщать о проблемах.",
		},
		/** Shown in place of a settings section (or tab) whose render threw, so a
		 * single failing section can no longer blank the whole settings pane. */
		sectionError: (name: string) => `Не удалось показать раздел «${name}».`,
		sectionErrorHint:
			"Откройте консоль разработчика (Cmd/Ctrl+Option+I), чтобы увидеть ошибку, и сообщите о ней на GitHub. Остальные настройки это не затрагивает.",
		/** Category ribbon at the top of the settings tab. */
		tabs: {
			appearance: "Оформление",
			search: "Поиск",
			dashboard: "Доска",
			behaviour: "Поведение",
			mobile: "Телефон",
			integrations: "Интеграции",
			backup: "Резервная копия",
			about: "О плагине",
		},
		/** Sub-section headings used to group settings within a tab. */
		sections: {
			performance: "Производительность",
			performanceDesc:
				"Сколько ресурсов тратить на украшения. Обменяйте визуальные эффекты на заряд батареи и плавность на слабом железе.",
			home: "Главная",
			homeDesc:
				"Заголовок, значки заголовка и вкладки, видимость поиска и общая ширина содержимого.",
			searchBar: "Строка поиска",
			searchBarDesc: "Как выглядит поле поиска и что оно делает.",
			grid: "Сетка и отступы",
			gridDesc: "Размеры и отступы сетки карточек.",
			dashboardControls: "Элементы управления доской",
			dashboardControlsDesc: "Видимость элементов управления вокруг доски.",
			cardSurface: "Поверхность карточек",
			cardSurfaceDesc:
				"Прозрачность и размытие матового стекла, применяемые ко всем карточкам.",
			startup: "Запуск и вкладки",
			startupDesc: "Когда и где открывается главная страница.",
			opening: "Открытие заметок",
			openingDesc: "Где открывается заметка, когда вы нажимаете на неё в Hearth.",
			mobileMode: "Раскладка",
			mobileModeDesc:
				"Как выглядит доска, когда экран слишком узкий для её собственной раскладки.",
			privacy: "Конфиденциальность и сеть",
			privacyDesc: "Управление исходящими запросами, которые разрешено делать Hearth.",
		},
		about: {
			heading: "О плагине Hearth",
			headingDesc: "Ссылки на проект, поддержка и версия.",
			setup: "Настроить Hearth",
			setupDesc:
				"Ответьте на несколько вопросов о том, как вы работаете и что установлено, " +
				"и Hearth соберёт подходящую доску. Она добавляется как новая доска — " +
				"то, что у вас уже есть, не меняется.",
			setupAgain: "Собрать доску",
			setupAgainDesc:
				"Запустите мастер настройки ещё раз, чтобы создать ещё одну доску. Она " +
				"всегда добавляется как новая, поэтому существующие доски не затрагиваются, " +
				"а всё, что мастер задаёт, относится только к этой доске, а не к настройкам " +
				"всего хранилища.",
			setupButton: "Начать настройку",
			whatsNew: "Что нового",
			whatsNewDesc: "Заметки о выпуске для этой и всех прошлых версий.",
			whatsNewButton: "Открыть список изменений",
			github: "Репозиторий GitHub",
			githubDesc: "Исходный код, звезда проекту или список изменений.",
			githubButton: "Открыть GitHub",
			reportIssue: "Сообщить о проблеме",
			reportIssueDesc:
				"Нашли ошибку или есть идея? Создайте обращение на GitHub.",
			reportIssueButton: "Сообщить о проблеме",
			kofi: "Поддержать Hearth",
			kofiDesc:
				"Hearth бесплатен и всегда будет таким. Если он занял место на вашем " +
				"главном экране, можно оставить чаевые — это совершенно необязательно, " +
				"никакие функции не закрыты.",
			/** Shared by every surface that shows the tip button: this row, the
			 * "What's new" dialog and the card picker's request page. */
			kofiButton: "Угостить автора на Ko-fi",
			version: (v: string) => `Версия ${v}`,
			versionDesc: "Установленная сборка Hearth.",
		},
		appearance: {
			heading: "Оформление",
			headingDesc: "Заголовок, значок заголовка, строка поиска и общая ширина содержимого.",
			showTitle: "Показывать заголовок",
			showTitleDesc: "Показывать вверху крупный заголовок и его значок.",
			showSearch: "Показывать блок поиска",
			showSearchDesc:
				"Показывать строку поиска и команд с результатами и кнопками фильтров. " +
				"Отдельные доски могут переопределить это в своих настройках.",
			title: "Заголовок",
			titleDesc: "Текст заголовка вверху главной страницы.",
			titleIcon: "Значок заголовка",
			titleIconDesc:
				"Знак рядом с заголовком. Подойдёт любой из вариантов: идентификатор " +
				"значка Lucide (набор можно просмотреть кнопкой 🔍), эмодзи или " +
				"пара символов, путь к изображению в хранилище (кнопка 📷) или " +
				"адрес изображения в интернете. Оставьте пустым, чтобы показывать " +
				"кристалл Hearth. Каждая доска может переопределить это в своих " +
				"настройках.",
			tabTitle: "Название вкладки",
			tabTitleDesc:
				"Текст на вкладке Hearth. Оставьте пустым, чтобы использовать " +
				"значение по умолчанию — оно зависит от языка Obsidian. Одно название для всех досок.",
			tabIcon: "Значок вкладки",
			tabIconDesc:
				"Значок Lucide для заголовка вкладки Hearth и кнопки в ленте вместо " +
				"кристалла Hearth. Просмотрите набор или введите идентификатор; оставьте пустым ради кристалла.",
			themeColorTarget: "Цвет значков из темы",
			themeColorTargetDesc:
				"Рисовать значок-кристалл и (или) текст заголовка цветом значков вашей " +
				"темы вместо фиолетового кристалла и обычного текста.",
			themeColorNone: "Выкл.",
			themeColorIcon: "Значок",
			themeColorTitle: "Заголовок",
			themeColorBoth: "Значок и заголовок",
			searchPlaceholder: "Подсказка в строке поиска",
			searchInstantAnswers: "Мгновенные ответы",
			searchInstantAnswersDesc:
				"Отвечать на сам запрос над списком заметок — сумма, валюта, котировка, " +
				"погода, краткая справка из Википедии и другое. Какие ответы нужны, " +
				"выберите ниже. Ответы из интернета запрашиваются только для запросов, " +
				"которые их требуют.",
			searchTips: "Советы по поиску",
			searchTipsDesc: "Всё, что понимает строка поиска, с примерами.",
			searchTipsButton: "Показать",
			searchContents: "Искать по содержимому заметок",
			searchContentsDesc:
				"Находить также текст внутри заметок, а не только названия, теги и " +
				"свойства. Совпадения в тексте идут после совпадений в названиях, " +
				"с фрагментом.",
			searchScrollToMatch: "Прокручивать к совпадению",
			searchScrollToMatchDesc:
				"При открытии заметки из результатов поиска переходить к первому " +
				"совпадению в тексте заметки и выделять его.",
			searchEngine: "Поисковый движок",
			searchEngineDesc:
				"Какой движок обслуживает строку поиска. «Быстрый переход» работает так " +
				"же, как быстрый переход в Obsidian: только файлы, включая псевдонимы. " +
				"Для Omnisearch нужно установить и включить сторонний плагин Omnisearch.",
			searchEngineBuiltin: "Hearth (встроенный)",
			searchEngineOmnisearch: "Omnisearch",
			searchEngineQuickSwitcher: "Быстрый переход",
			numberFormat: "Формат чисел",
			numberFormatDesc: "Как записываются числа в карточке калькулятора и в ответах строк поиска: 1,234.5 — десятичная точка, 1 234,5 — запятая. Карточка калькулятора может выбрать свой формат.",
			numberFormatDot: "1,234.5 (точка)",
			numberFormatComma: "1 234,5 (запятая)",
			omnisearchMissing:
				"Omnisearch не установлен или не включён. Установите и включите его, " +
				"затем выберите снова.",
			omnisearchInstallLink: "Открыть Omnisearch в сторонних плагинах",
			showNewNoteButton: "Показывать кнопку «Новая заметка»",
			showNewNoteButtonDesc: "Показывать кнопку действия рядом с полем поиска.",
			newNoteButtonMode: "Кнопка у строки поиска",
			newNoteButtonModeDesc:
				"Что делает кнопка рядом со строкой поиска: создаёт новую заметку или " +
				"ищет в интернете то, что введено в поле поиска.",
			newNoteButtonModeNewNote: "Новая заметка",
			newNoteButtonModeSearchOnline: "Поиск в интернете",
			webSearchEngine: "Поисковая система в интернете",
			webSearchEngineDesc:
				"Какую систему открывает кнопка «Поиск в интернете». Стрелка рядом " +
				"с кнопкой ищет любой из остальных систем по одному запросу, " +
				"не меняя этот выбор.",
			newNoteHeading: "Кнопка «Новая заметка»",
			newNoteHeadingDesc:
				"Что создаёт кнопка и где. Эти же настройки управляют " +
				"кнопкой рядом со строкой поиска, кнопкой на карточке строки поиска и " +
				"командой Hearth «Создать новую заметку».",
			newNoteButtonLabel: "Текст кнопки",
			newNoteButtonLabelDesc:
				"Текст на кнопке. Оставьте пустым, чтобы было «Новая заметка».",
			newNoteTemplate: "Шаблон",
			newNoteTemplateDesc:
				"Создавать заметку из шаблона Templater вместо пустой. " +
				"Шаблонизацию выполняет Templater — ваши пользовательские скрипты, " +
				"диалоги tp.system.prompt() и положение курсора работают так же, " +
				"как при запуске его собственной команды.",
			newNoteTemplateNone: "Пустая заметка",
			newNoteTemplatePick: "Выбрать шаблон…",
			newNoteTemplateClear: "Использовать пустую заметку",
			newNoteTemplaterMissing:
				"Templater не включён. Установите и включите его, чтобы использовать " +
				"здесь шаблон; пока этого нет, кнопка создаёт пустую заметку.",
			newNoteFolder: "Расположение",
			newNoteFolderDesc:
				"Папка для новой заметки; создаётся, если её ещё нет. " +
				"«Расположение по умолчанию» — туда, куда Obsidian кладёт новые заметки.",
			newNoteFolderClear: "Использовать расположение по умолчанию",
			newNoteFilename: "Имя файла",
			newNoteFilenameDesc:
				"Имя новой заметки без расширения. Подставляются {{date}}, " +
				"{{date:FMT}}, {{time}}, {{time:FMT}} и {{prompt}} — " +
				"{{prompt}} спрашивает имя при каждом нажатии. " +
				"Оставьте пустым, чтобы было «Untitled».",
			newNoteFilenamePlaceholder: "Untitled",
			newNoteDestination: (destination: string) => `Будет создано: ${destination}`,
			contentWidth: "Ширина содержимого",
			contentWidthDesc:
				"Максимальная ширина содержимого главной страницы в пикселях. Это " +
				"предел, а не ширина: в более узкой панели содержимое всё равно сожмётся.",
			fullWidth: "На всю ширину",
			fullWidthDesc:
				"Растягивать содержимое на всю панель, а не останавливаться на ширине " +
				"выше. Карточки сохраняют пропорции при расширении панели, а текст " +
				"не растёт вместе с ними, поэтому очень широкая доска выглядит реже.",
		},
		performance: {
			tier: "Уровень производительности",
			tierDesc:
				"Каждый шаг вниз отключает следующую по затратности возможность доски. " +
				"Ничего из перечисленного ниже не перезаписывается — при возврате вверх " +
				"настройки вернутся в прежнем виде.",
			tierFull: "Полный — всё включено",
			tierBalanced: "Сбалансированный — небо полегче",
			tierReduced: "Сниженный — ничего не движется",
			tierMinimal: "Минимальный — просто и неподвижно",
			/** One line per tier, shown under the dropdown for the selected one. */
			tierFullDesc:
				"Все эффекты в полную силу. Нарисованное небо с погодой — самое " +
				"затратное из всего этого: если доска нагревает компьютер, " +
				"сначала снизьте именно этот уровень.",
			tierBalancedDesc:
				"Нарисованное небо рисуется вполовину плотности — меньше капель дождя, звёзд, " +
				"облаков и клочьев тумана. Ничего не отключено и всё продолжает " +
				"двигаться; просто всего меньше, а нагрузка ниже примерно на треть.",
			tierReducedDesc:
				"На доске ничего не движется, а матовое стекло за карточками " +
				"отключено. Обои остаются, карточки остаются полупрозрачными, и каждая " +
				"карточка по-прежнему обновляется по таймеру — доска просто стоит на месте.",
			tierMinimalDesc:
				"Самый экономный вариант: однотонный цвет вместо обоев, непрозрачные " +
				"карточки, никакого движения и никаких обновлений карточек по таймеру.",
			pauseWhenUnfocused: "Останавливать анимацию, когда Obsidian не на переднем плане",
			pauseWhenUnfocusedDesc:
				"Приостанавливать все анимации, пока вы работаете в другом приложении " +
				"или другом окне. Вкладка Hearth, скрытая за другой вкладкой, уже " +
				"ничего не стоит; это касается видимой доски в окне, которым вы не " +
				"пользуетесь, — рядом с браузером или на втором экране. Выключите, если " +
				"держите доску запущенной на втором мониторе.",
			color: "Фон на минимальном уровне",
			colorDesc:
				"Однотонный цвет за главной страницей на минимальном уровне. " +
				"Любой цвет CSS, например #4a4459.",
			/** Bullet list of what the selected tier changes, shown under the dropdown. */
			effects: "На этом уровне:",
			effectSkyHalf: "нарисованное небо с погодой рисуется вполовину плотности",
			effectBackground: "фон — однотонный цвет: без изображения, GIF, слоя прозрачности и размытия",
			effectOpaque: "карточки непрозрачные, а не полупрозрачные",
			effectFrost: "нет размытия матового стекла за карточками",
			effectMotion: "переходы, подъём при наведении, тени и анимации отключены",
			effectRefresh:
				"карточки сайтов, RSS, подписок на календари и Jira перестают обновляться по таймеру (ручное обновление работает)",
			effectLiveRefresh: "доска перестаёт перестраиваться при изменениях в хранилище",
			effectClock: "карточки часов теряют секунды и плавную секундную стрелку",
			effectSlideshow: "карточки слайд-шоу показывают одну картинку вместо смены",
			/** Shown beside the card blur when Obsidian's translucent window is on
			 * and the blur is therefore being withheld (#272). */
			vibrancyFrost:
				"Матовое стекло отключено, пока включено прозрачное окно Obsidian: " +
				"размытие и вибрация macOS заново смешивают всё окно друг с другом, " +
				"из-за чего мерцает панель вкладок. Ваша настройка размытия сохраняется " +
				"и вернётся, как только вы выключите прозрачное окно.",
			/** Shown in the sections whose settings the tier currently overrides. */
			overridden:
				"Сейчас уровень производительности переопределяет эти настройки. Они " +
				"сохраняются как есть и снова вступят в силу при возврате вверх.",
		},
		background: {
			heading: "Фон",
			headingDesc:
				"Подложка за главной страницей и степень её просвечивания.",
			type: "Тип фона",
			typeDesc: "Что показывать за главной страницей.",
			value: "Значение фона",
			valueColorDesc: "Цвет CSS, например #1e1e2e или rgb(30,30,46).",
			valueImageDesc: "Путь к изображению в хранилище, например Attachments/bg.png.",
			valueUrlDesc: "Прямой адрес изображения.",
			valueVideoDesc: "Путь к видео в хранилище, например Attachments/loop.mp4. Воспроизводится без звука по кругу.",
			videoNote:
				"Видеофон — самое тяжёлое, что умеет рисовать Hearth: кадр декодируется всё время, пока доска открыта. Он воспроизводится только на полном уровне производительности; начиная со сбалансированного замирает на первом кадре.",
			externalCallsDisabled:
				"Не показывается, пока в разделе «Поведение» включено «Отключить внешние запросы»: " +
				"этот фон загружается из интернета. Выберите изображение из хранилища " +
				"или выключите настройку.",
			opacity: "Непрозрачность",
			opacityDesc:
				"Насколько фон просвечивает. Чем меньше, тем незаметнее.",
			blur: "Размытие",
			blurDesc: "Размытие фона в пикселях.",
			layout: "Раскладка фона",
			layoutDesc:
				"Заливать фоном всё окно или носить его как баннер — " +
				"полосу вдоль верха доски, как обложка над " +
				"заметкой, — а карточки расположатся под ним на собственной поверхности темы. " +
				"Каждая доска может переопределить это в своих настройках.",
			layoutLabels: {
				full: "Фон на всё окно",
				banner: "Баннер",
			},
			bannerHeight: "Высота баннера",
			bannerHeightDesc: "Высота полосы баннера в пикселях.",
			bannerFade: "Затухание нижнего края",
			bannerFadeDesc:
				"Пусть баннер растворяется в странице, а не заканчивается резкой линией.",
			bannerFullWidth: "На всю ширину",
			bannerFullWidthDesc:
				"Растянуть баннер от края до края, а не выравнивать по содержимому ниже.",
			labels: {
				default: "Hearth по умолчанию",
				harbour: "Портовый город",
				none: "Нет",
				color: "Сплошной цвет",
				image: "Изображение из хранилища",
				url: "Адрес изображения",
				video: "Видео из хранилища",
				weather: "Небо с живой погодой",
			},
			weatherHeading: "Небо с погодой",
			weatherDesc:
				"Фон доски становится нарисованным небом — тем же, что использует " +
				"художественный стиль карточки погоды, растянутым на всё окно. Оно может " +
				"следовать реальной погоде в выбранном месте (данные Open-Meteo; " +
				"отправляются только координаты, а пока внешние запросы отключены, ничего " +
				"не загружается) или показывать одно выбранное небо, которому не нужно " +
				"местоположение и выход в интернет.",
			weatherNoPlace: "Выберите место ниже, чтобы нарисовать небо.",
			skySource: "Небо",
			skySourceDesc:
				"Следовать реальной погоде где-то или держать одно небо независимо от того, что за окном.",
			skySourceLive: "Живая погода",
			skySourceFixed: "Постоянное небо",
			skyCondition: "Погодные условия",
			skyConditionDesc: "Погода, которую это небо всегда показывает.",
			skyDaylight: "Время суток",
			skyDaylightDesc: "Следует ли небо вашим часам или всегда остаётся дневным или ночным.",
			skyDaylightAuto: "По часам",
			skyDaylightDay: "Всегда день",
			skyDaylightNight: "Всегда ночь",
			skyAnimate: "Анимировать небо",
			skyAnimateDesc:
				"Плывущие облака, падающий дождь и мерцающие звёзды за доской. Всегда " +
				"выключено в режиме низкого энергопотребления и для тех, чья система просит уменьшить движение.",
			skyDesign: "Дизайн",
			skyDesignDesc:
				"Классическое нарисованное небо или плоское в стиле Material 3 Expressive с холмами, пухлыми облаками и вращающимся солнцем.",
			wallpaperDesignDesc:
				"Классические холмы с домиком — утро в светлой теме, лунная ночь в тёмной — " +
				"или плоские формы Material 3 Expressive в оттенках вашего акцентного цвета. " +
				"Рисуются самим Hearth, поэтому ничего не загружается.",
			skyDesignClassic: "Классический (нарисованный)",
			skyDesignExpressive: "Expressive (плоский)",
		},
		behaviour: {
			heading: "Поведение",
			headingDesc:
				"Когда и где открывается Hearth, а также режим только поиска на телефоне и планшете.",
			openOnStartup: "Открывать при запуске",
			openOnStartupDesc: "Открывать главную страницу при загрузке хранилища.",
			replaceNewTabs: "Заменять новые вкладки",
			replaceNewTabsDesc: "Показывать главную страницу вместо пустой новой вкладки.",
			focusSearchOnOpen: "Фокус на поиск при открытии",
			focusSearchOnOpenDesc:
				"Ставить курсор в поле поиска при каждом открытии главной страницы, чтобы " +
				"сразу начать печатать. Только на компьютере.",
			liveRefresh: "Обновлять при изменениях в хранилище",
			liveRefreshDesc:
				"Поддерживать открытую главную страницу актуальной при изменениях в хранилище — " +
				"карточки «Недавние», «Закладки» и сохранённых запросов обновляются без " +
				"повторного открытия вкладки. При возврате на вкладку Hearth она " +
				"обновляется всегда, независимо от этой настройки.",
			liveSettingsSync: "Подхватывать синхронизированные изменения",
			liveSettingsSyncDesc:
				"Применять изменения доски, сделанные на другом устройстве, сразу, как только " +
				"синхронизация их принесёт, а не при следующем перезапуске Obsidian. Оставьте " +
				"включённым, если вас не раздражает перезагрузка доски посреди сеанса.",
			deviceLocalState: "Хранить состояние вида на этом устройстве",
			deviceLocalStateDesc:
				"Запоминать активную доску и положение прокрутки только на этом устройстве, " +
				"чтобы переключение досок не меняло data.json, а прокрутка не " +
				"переписывала workspace.json. Полезно, когда хранилище синхронизируется через Git. " +
				"Положения прокрутки при этом забываются при перезапуске Obsidian.",
			legacyTag: "Устаревшее",
			mobileSearchOnly: "Режим телефона (только поиск)",
			mobileSearchOnlyDesc:
				"На телефонах и планшетах скрывать доску и показывать только поле " +
				"поиска. На компьютере не действует.",
			stackOnNarrow: "Карточки в одну колонку на узких экранах",
			stackOnNarrowDesc:
				"Когда доска слишком узкая для своей раскладки — на телефоне или в узкой " +
				"панели на компьютере — показывать карточки одной колонкой " +
				"на всю ширину. Ваша раскладка не затрагивается и вернётся при полной ширине. " +
				"Каждую карточку можно скрыть, переставить, изменить размер или " +
				"свернуть для этой колонки в её собственных настройках.",
			narrowWidth: "Узкая доска — меньше",
			narrowWidthDesc:
				"Ширина в пикселях, при которой доска считается узкой. Увеличьте её, " +
				"чтобы окно в половину экрана переходило на узкую раскладку; уменьшите, " +
				"чтобы в более тесных панелях сохранялась свободная раскладка. Отдельные " +
				"доски могут переопределить это.",
			mobilePerformanceTier: "Уровень производительности на телефоне",
			mobilePerformanceTierDesc:
				"Уровень для телефонов и планшетов, где анимированное небо и " +
				"матовое стекло рисуются на самом маленьком экране за счёт " +
				"батареи. Уровень для компьютера хранится отдельно и не меняется.",
			mobileTierMatch: "Как на компьютере",
			disableExternalCalls: "Отключить внешние запросы",
			disableExternalCallsDesc:
				"Блокировать все исходящие сетевые запросы Hearth, включая Jira, " +
				"внешние календари, ленты RSS, получение курсов валют для калькулятора, " +
				"а также фоновые изображения и значки заголовка, заданные веб-адресом, — " +
				"вместо них не будет картинки и останется кристалл Hearth.",
			openIn: "Открывать заметки",
			openInDesc:
				"Куда попадает заметка, когда вы открываете её из Hearth. «В текущей вкладке» заменяет " +
				"главную страницу, так что Hearth ведёт себя как любая другая вкладка. Нажатие с Ctrl/Cmd всегда " +
				"открывает новую вкладку независимо от выбора.",
			openInModes: {
				tab: "В новой вкладке",
				same: "В текущей вкладке (вместо Hearth)",
				split: "В разделённой панели",
				window: "В новом окне",
			},
			/** The extra choice each per-source dropdown offers on top of the four
			 * destinations: follow whatever "Open notes in" is set to. */
			openInFollow: "Как выше",
			openInSources: {
				link: "Ссылки",
				linkDesc: "Ссылки внутри заметок, задач и карточки «Ссылки».",
				search: "Результаты поиска",
				searchDesc: "Совпадения из строки поиска и карточки «Поиск».",
				card: "Заметки в карточках",
				cardDesc:
					"Заметки из карточек «Недавние», «Закладки», «Избранное», «Календарь», «Тепловая карта» и " +
					"«Задачи», а также из кнопок действий на телефоне.",
				newNote: "Заметки, созданные Hearth",
				newNoteDesc: "Новые заметки, ежедневные заметки и заметки событий открываются сразу после создания.",
			},
			openFromOutside: "Заметки, открытые не из Hearth",
			openFromOutsideDesc:
				"Проводник файлов, быстрый переход, граф — и всё, что вставка в карточке " +
				"открывает по ссылкам сама. Obsidian передаёт их той вкладке, " +
				"которая в фокусе, поэтому вкладка Hearth перехватывается. Выберите «в новой вкладке», чтобы " +
				"сохранить вкладку Hearth; тогда проводник файлов перестанет следовать за открытым.",
			openFromOutsideModes: {
				same: "В текущей вкладке (вместо Hearth)",
				tab: "В новой вкладке (Hearth остаётся открытым)",
			},
		},
		mobileActions: {
			heading: "Панель действий на телефоне",
			headingDesc:
				"В режиме телефона (только поиск) этот ряд кнопок заменяет " +
				"кнопку «Новая заметка» рядом со строкой поиска и появляется под " +
				"полем поиска и фильтрами. Каждая кнопка может выполнить команду, " +
				"открыть заметку или файл либо открыть URL — как плитка панели запуска.",
			showActionBar: "Показывать панель действий",
			showActionBarDesc:
				"Показывать ряд кнопок действий под полем поиска в режиме телефона.",
			labelPlaceholder: "Подпись",
			iconPlaceholder: "Значок",
			commandTooltip: (id: string) => `Команда: ${id}`,
			pickCommand: "Выбрать команду",
			moveUp: "Переместить вверх",
			moveDown: "Переместить вниз",
			removeButton: "Удалить кнопку",
			addButton: "Добавить кнопку",
			resetDefaults: "Сбросить по умолчанию",
		},
		/** The full catalogue shown at the top of the Integrations tab. Every
		 * integration is listed here whether or not it has a setting and whether
		 * or not the plugin is installed — see `src/integrations.ts`. */
		integrations: {
			heading: "Все интеграции",
			headingDesc:
				"Всё, с чем умеет работать Hearth, — независимо от того, установлено оно или нет. " +
				"Большинству интеграций настройка не нужна, а у тех, которым она нужна, " +
				"указано, где она находится.",
			groups: {
				plugin: "Сторонние плагины",
				pluginDesc: "Hearth подхватывает их автоматически, как только они включены.",
				core: "Встроенные плагины Obsidian",
				coreDesc:
					"Встроены в Obsidian. Если карточка сообщает, что плагина не хватает, " +
					"включите его в разделе «Настройки → Встроенные плагины».",
				service: "Внешние сервисы",
				serviceDesc:
					"Карточки, которые загружают данные из сети. Все они отключаются разом " +
					"параметром «Отключить внешние запросы» в разделе «Поведение → Конфиденциальность и сеть».",
			},
			status: {
				enabled: "Включён",
				disabled: "Выключен",
				missing: "Не установлен",
				external: "Сеть",
				always: "Всегда доступно",
			},
			/** Tooltip on the status pill, spelling out what it means for Hearth. */
			statusTooltip: {
				enabled: "Установлен и включён — Hearth его использует.",
				disabled: "Установлен, но выключен, поэтому Hearth сейчас не может им пользоваться.",
				missing: "Не установлен. Всё остальное в Hearth работает и без него.",
				external: "Исходящий запрос, а не плагин.",
				always: "Устанавливать ничего не нужно.",
			},
			/** Where this integration's settings live, shown under the description. */
			where: {
				section: "Настройки ниже на этой вкладке.",
				tab: (tab: string) => `Настройки — на вкладке «${tab}».`,
				card: "Настраивается на самой карточке, на вашей доске.",
				pluginSettings: "Использует собственные настройки этого плагина — в Hearth настраивать нечего.",
				none: "Настраивать нечего.",
			},
			/** Row buttons. */
			install: "Установить",
			installTooltip: "Открыть этот плагин в каталоге сторонних плагинов Obsidian.",
			goToSection: "Показать",
			goToTab: "Открыть",
			/** One entry per id in `INTEGRATIONS`. */
			items: {
				tasksPlugin: {
					name: "Tasks",
					desc:
						"Карточка задач может читать задачи самого плагина Tasks — его " +
						"статусы (в том числе пользовательские) и формат задач. Hearth " +
						"показывает их со своими фильтром, сортировкой и полями, а " +
						"отмечать, править и создавать задачи можно через плагин — в " +
						"ежедневной заметке или в выбранной вами заметке.",
				},
				taskchute: {
					name: "TaskChute Plus",
					desc:
						"Карточки TaskChute читают задачи и записи самого плагина: " +
						"список на сегодня с запуском и остановкой, обзор недели и " +
						"тепловую карту активности. Задачи, повторы и журнал остаются за TaskChute.",
				},
				stereo: {
					name: "Stereo",
					desc:
						"Позволяет карточке музыки управлять плеером Navidrome/Subsonic " +
						"из плагина Stereo: текущим треком, очередью и воспроизведением.",
				},
				omnisearch: {
					name: "Omnisearch",
					desc:
						"Переключает строку поиска на нечёткий полнотекстовый индекс Omnisearch " +
						"вместо встроенного поискового движка Hearth. Движок выбирается в разделе " +
						"«Поиск → Строка поиска»; выбор действует, только пока включён Omnisearch.",
				},
				tasknotes: {
					name: "TaskNotes",
					desc:
						"Позволяет карточкам задач читать хранилища TaskNotes, где каждая задача — " +
						"отдельная заметка: статус, срок и приоритет берутся прямо из свойств.",
				},
				dataview: {
					name: "Dataview",
					desc:
						"Карточка Dataview выполняет запросы DQL и блоки DataviewJS и " +
						"отображает их собственными средствами Dataview, обновляясь вместе с его индексом.",
				},
				datacore: {
					name: "Datacore",
					desc:
						"Преемник Dataview. Карточка Datacore выполняет запрос Datacore — или " +
						"скрипт JS/JSX/TS/TSX — и отображает результат живыми представлениями Datacore.",
				},
				templater: {
					name: "Templater",
					desc:
						"Карточка «Новая заметка из шаблона» превращает ваши шаблоны Templater в " +
						"кнопки: у каждой плитки свой шаблон, своя папка назначения и свой " +
						"шаблон имени файла, а заметка создаётся одним щелчком. Шаблонизацию " +
						"выполняет Templater — ваши пользовательские скрипты, диалоги " +
						"tp.system.prompt() и положение курсора работают так же, как при " +
						"запуске его собственной команды.",
				},
				periodicNotes: {
					name: "Periodic Notes",
					desc:
						"Карточка периодической заметки показывает заметку текущей недели, " +
						"месяца, квартала или года; находит её и создаёт из вашего шаблона " +
						"сам Periodic Notes.",
				},
				journals: {
					name: "Journals",
					desc:
						"Та же карточка умеет читать и Journals: выберите один из своих " +
						"журналов, и она покажет его текущую заметку; находит её и создаёт — " +
						"со своим шаблоном и запросами — через собственный API плагина " +
						"Journals.",
				},
				git: {
					name: "Git",
					desc:
						"Карточка Git показывает ветку, изменения и последние коммиты " +
						"вашего репозитория, а коммиты, синхронизацию, отправку и получение " +
						"выполняет через сам плагин Git — его удалённый репозиторий, учётные " +
						"данные и шаблон сообщения коммита действуют без изменений.",
				},
				operon: {
					name: "Operon",
					desc:
						"Карточки Operon — задачи, доска, повестка и таймер — читают данные " +
						"через собственный API разработчика Operon, поэтому статусы, " +
						"приоритеты и повторы определяет только он. Только для компьютера, " +
						"нужен Obsidian 1.12.2 или новее, а Operon должен одобрить запрос " +
						"Hearth на чтение.",
				},
				iconic: {
					name: "Iconic",
					desc:
						"Значки файлов, заданные в Iconic, показываются везде, где Hearth " +
						"выводит файлы, — в недавних, избранном, сохранённых поисках и " +
						"результатах поиска.",
				},
				iconize: {
					name: "Iconize",
					desc:
						"То же для Iconize (прежнее название — Obsidian Icon Folder), включая " +
						"значки, заданные через свойство.",
				},
				frontMatterTitle: {
					name: "Front Matter Title",
					desc:
						"Карточки папок и обзор папок перечисляют заметки по заголовкам, " +
						"которые Front Matter Title показывает для них в проводнике файлов, " +
						"а не по именам файлов.",
				},
				vaultPet: {
					name: "Vault Pet",
					desc:
						"Карточка Vault Pet размещает плагин на вашей доске — либо его " +
						"собственную карточку питомца, живую и интерактивную, либо весь " +
						"дом питомца с заданиями, определителем, значками и статистикой. " +
						"Питомец, его опыт и всё, что он открывает, остаются за Vault Pet; " +
						"Hearth лишь предоставляет место.",
				},
				excalidraw: {
					name: "Excalidraw",
					desc:
						"Карточки-вставки показывают рисунки Excalidraw вживую, а действие " +
						"«Новый рисунок» создаёт рисунок через собственную команду Excalidraw.",
				},
				bases: {
					name: "Базы",
					desc: "Карточки-вставки могут показывать на доске представление Баз (.base).",
				},
				canvas: {
					name: "Холст",
					desc: "Карточки-вставки могут показывать холст — интерактивный и во всю ширину карточки.",
				},
				dailyNotes: {
					name: "Ежедневные заметки",
					desc:
						"Карточки «Ежедневная заметка», «Мини-календарь» и «Статистика хранилища» " +
						"находят сегодняшнюю заметку по папке, формату даты и шаблону " +
						"из плагина «Ежедневные заметки».",
				},
				bookmarks: {
					name: "Закладки",
					desc: "Карточка «Закладки» перечисляет ваши закладки Obsidian вместе с группами.",
				},
				globalSearch: {
					name: "Поиск",
					desc:
						"Передаёт запрос в панель поиска Obsidian, когда вы просите показать " +
						"все результаты.",
				},
				fileExplorer: {
					name: "Проводник файлов",
					desc: "Обеспечивает действие «Показать в проводнике файлов» для результатов поиска Hearth.",
				},
				workspaces: {
					name: "Рабочие пространства",
					desc: "Доска может переключаться на сохранённое рабочее пространство при открытии.",
				},
				audioRecorder: {
					name: "Запись аудио",
					desc:
						"Кнопка действия «Записать голос» на телефоне запускает и останавливает " +
						"встроенную запись Obsidian.",
				},
				leafViews: {
					name: "Любой плагин с боковой панелью",
					desc:
						"Карточка «Представление плагина» размещает зарегистрированное " +
						"представление другого плагина — календари, канбан-доски, структуры, " +
						"панели тегов — прямо внутри карточки. Всё, что установлено, " +
						"появляется в списке представлений карточки.",
				},
				jira: {
					name: "Jira",
					desc:
						"Карточки Jira загружают задачи из вашего экземпляра Jira Cloud или " +
						"Server через его REST API, используя учётные данные, которые вы " +
						"вводите на карточке.",
				},
				rss: {
					name: "Ленты RSS и Atom",
					desc: "Карточки RSS загружают и разбирают любую ленту RSS 2.0 или Atom, на которую вы их направите.",
				},
				ics: {
					name: "Ленты iCalendar",
					desc:
						"Карточки мини-календаря могут подписываться на внешние календари " +
						"ICS/webcal — Google, iCloud, Fastmail, Nextcloud и другие.",
				},
				currency: {
					name: "Курсы валют",
					desc:
						"Калькулятор и строка поиска конвертируют валюты по ежедневным " +
						"справочным курсам ЕЦБ, которые загружаются напрямую из " +
						"Европейского центрального банка; зеркало Frankfurter запрашивается, " +
						"только если это не удалось.",
				},
				markets: {
					name: "Котировки",
					desc: "Карточки рынка читают котировки из бесплатных источников без ключей: Yahoo Finance — для большинства мировых бирж, валютного рынка и криптовалют; Tencent — для листингов Шанхая, Шэньчжэня, Пекина и Гонконга; Eastmoney — для китайских внебиржевых фондов; CoinGecko — для монет; ЕЦБ через Frankfurter — для валютных пар. Ни один из них не является официальным API, поэтому при сбое карточка переключается на другой источник. Отправляются только символы с ваших карточек.",
				},
				weather: {
					name: "Прогноз погоды",
					desc:
						"Карточки погоды — и живой фон «небо по погоде» — загружают данные " +
						"из Open-Meteo: бесплатно, без ключей и без учётной записи. " +
						"Отправляются только выбранные вами координаты, а небо, закреплённое " +
						"за одним состоянием погоды, не требует местоположения вообще.",
				},
				tension: {
					name: "Мировое напряжение",
					desc:
						"Карточки «Мировое напряжение» читают индекс World Tension от Kagi News — " +
						"оценку мировых новостей дня по шкале 0–100, которую выставляет языковая " +
						"модель, — с kite.kagi.com: бесплатно, без ключей и без учётной " +
						"записи. Ничего о вас и вашем хранилище не отправляется.",
				},
				webSearch: {
					name: "Поиск в интернете",
					desc:
						"Кнопка строки поиска может отправлять ваш запрос в DuckDuckGo вместо " +
						"создания заметки. Переключается в разделе «Поиск → Строка поиска».",
				},
			},
		},
		tasks: {
			heading: "Tasks / TaskNotes",
			headingDesc:
				"Имена полей, которые читают карточки задач в режиме TaskNotes. У TaskNotes " +
				"нет стабильного API для других плагинов, поэтому свойства читаются " +
				"напрямую — укажите те же, что назначены в настройках самого TaskNotes " +
				"(ниже стоят значения TaskNotes по умолчанию).",
			statusField: "Поле статуса",
			statusFieldDesc: "Свойство, из которого читается статус задачи.",
			dueField: "Поле срока",
			dueFieldDesc: "Свойство, из которого читается срок задачи.",
			priorityField: "Поле приоритета",
			priorityFieldDesc:
				"Свойство, из которого читается индикатор приоритета задачи.",
			doneValue: "Значение статуса «Выполнено»",
			doneValueDesc: "Значение статуса, которым отмечается выполненная задача TaskNotes.",
			fieldsEnable: "Настроить поля задачи",
			fieldsEnableDesc:
				"Заменить фиксированные метаданные, которые показывают карточки задач, " +
				"полями, заданными вами, — любым свойством или чем угодно из того, что " +
				"читает Hearth, с вашими названиями, цветами и порядком. По умолчанию " +
				"выключено, и задачи выглядят как обычно, пока вы не включите это. После " +
				"включения всё начинается с чистого листа: задачи показывают только " +
				"добавленные вами поля.",
			fields: "Поля, показываемые в задаче",
			fieldsDesc:
				"Поля, которые показывает каждая карточка задач. Отдельная карточка " +
				"может задать свои в собственных настройках.",
		},
		fileIcons: {
			heading: "Значки файлов / Iconic / Iconize",
			headingDesc:
				"Использовать значки файлов, заданные в плагинах Iconic или Iconize, " +
				"везде, где Hearth показывает файл, — в недавних, избранном, сохранённых " +
				"поисках и строке поиска. Показываются значки Lucide и эмодзи; у файлов " +
				"со значком из загруженного набора остаётся собственный значок типа " +
				"файла Hearth.",
			enable: "Использовать значки из Iconic / Iconize",
			enableDesc:
				"Если выключено, для каждого файла показывается значок типа файла Hearth, а оба плагина игнорируются.",
			enableDescNoPlugin:
				"Сейчас не включён ни Iconic, ни Iconize, поэтому у каждого файла " +
				"показывается значок типа файла Hearth, если не включён параметр " +
				"про свойство ниже. Это можно оставить включённым — оно вступит в " +
				"силу, как только будет установлен любой из этих плагинов.",
			property: "Свойство Iconize со значком",
			propertyDesc:
				"Свойство, в котором Iconize хранит значок заметки, — для значков, " +
				"заданных через свойство, а не через меню. Допускается список через " +
				"запятую, так что после него можно добавить свойство, которое пишет " +
				"другой плагин. Если вы переименовали его в Iconize, укажите то же " +
				"имя (по умолчанию — «icon»).",
			frontmatterWithoutPlugin: "Читать значки из свойств без плагина значков",
			frontmatterWithoutPluginDesc:
				"Показывать значок, названный в свойстве заметки, даже если не " +
				"установлен ни Iconic, ни Iconize, — удобно, когда его записывает " +
				"другой плагин (Notebook Navigator, Pretty Properties, AutoIcon) или " +
				"вы сами. По умолчанию выключено: «icon» — частое имя свойства, и в " +
				"хранилище, где оно используется для другого, эти значения были бы " +
				"нарисованы как значки. Показываются только эмодзи и идентификаторы " +
				"значков, известные Obsidian; для остальных остаётся значок типа " +
				"файла Hearth.",
		},
		frontMatterTitle: {
			heading: "Front Matter Title",
			headingDesc:
				"Показывать заметки так, как это делает проводник файлов, когда плагин " +
				"Front Matter Title задаёт им заголовок: карточки папок и обзор папок " +
				"перечисляют каждую заметку по этому заголовку, а не по имени файла. " +
				"Следует собственной настройке проводника в плагине — пока его функция " +
				"для проводника выключена, показываются имена файлов.",
			enable: "Использовать заголовки из Front Matter Title",
			enableDesc: "Если выключено, каждая заметка перечисляется по имени файла, а плагин игнорируется.",
			enableDescNoPlugin:
				"Front Matter Title сейчас не включён, поэтому заметки перечисляются " +
				"по именам файлов. Это можно оставить включённым — оно вступит в силу, " +
				"как только плагин будет установлен.",
		},
		operon: {
			heading: "Operon",
			headingDesc:
				"Читать задачи, доски, повестки и работающий таймер из плагина Operon " +
				"через его собственный API разработчика — Operon остаётся источником " +
				"истины о том, что такое задача, а Hearth лишь показывает то, что он вернул.",
			enable: "Подключиться к Operon",
			enableDesc:
				"Если выключено — это аварийный выключатель: карточки Operon перестают " +
				"читать данные, а Hearth никогда не запрашивает у Operon доступ. Пока " +
				"на доске нет карточки Operon, ничего не запрашивается.",
			status: "Подключение",
			statusAbsent: "Operon не установлен или не включён.",
			statusUnsupported:
				"API разработчика Operon работает только на компьютере и требует Obsidian 1.12.2 или новее.",
			statusBooting: "Operon запущен, но ещё загружается.",
			statusPending:
				"Ожидается одобрение. Откройте «Настройки → Operon → Core → General → " +
				"Developer API Integrations» и одобрите Hearth.",
			statusSuspended:
				"Доступ приостановлен. Проверьте ожидающие права Hearth в Developer API " +
				"Integrations в Operon.",
			statusRevoked:
				"Доступ отозван. Предоставьте его снова в Developer API Integrations в Operon.",
			statusReady: "Подключено — карточки Operon могут читать задачи.",
			statusIdle: "Пока не подключено. Добавьте карточку Operon, чтобы открыть сеанс.",
			statusOff: "Интеграция выключена, поэтому Hearth ничего не читает из Operon.",
			statusError: "Operon отклонил подключение.",
			detail: "Ответ Operon",
			install: "Открыть Operon в сторонних плагинах",
			writes: "Разрешить изменения",
			writesDesc:
				"Позволяет карточке доски переносить задачу в другой статус " +
				"перетаскиванием и добавляет «+» для создания задачи. Куда попадёт " +
				"новая задача и допустим ли перенос, решает Operon; Hearth только " +
				"запрашивает. Включение расширяет то, что запрашивает Hearth, поэтому " +
				"его нужно будет одобрить заново в Developer API Integrations в Operon. " +
				"Если выключено, Hearth может только читать.",
			writesPending:
				"Чтение работает, но права на изменения ещё не выданы — одобрите " +
				"Hearth снова в Developer API Integrations в Operon. До тех пор " +
				"карточки остаются только для чтения.",
			capabilities: "Запрашиваемый доступ",
			capabilitiesDesc:
				"Hearth запрашивает всё это сразу, потому что Operon не открывает " +
				"частично одобренный сеанс. Только чтение, если не включено «Разрешить " +
				"изменения» — оно добавляет права на смену статуса и создание задач.",
			missing: (names: string) => `Ещё не выдано: ${names}`,
			recheck: "Проверить снова",
			recheckDesc:
				"Заново открыть подключение после одобрения, отзыва или перезагрузки Operon.",
			recheckAction: "Проверить сейчас",
		},
		filters: {
			heading: "Чипы фильтров",
			headingDesc:
				"Чипы определяются автоматически по типам файлов в вашем хранилище. Скройте " +
				"ненужные и выберите, убирает ли скрытие этот тип и из результатов.",
			strict: "Искать только среди показанных типов",
			strictDesc:
				"Выключено: скрытие чипа лишь убирает его из ряда, а поиск по-прежнему находит " +
				"все типы. Включено: результаты ограничены типами, чипы которых показаны, — " +
				"каждый чип считается выбранным, поэтому отключение одного сужает поиск ещё сильнее.",
		},
		dashboard: {
			heading: "Доска",
			headingDesc:
				"Размеры и прозрачность сетки карточек. Сами карточки добавляются и настраиваются на доске.",
			fitToPage: "Вписать в страницу",
			fitToPageDesc:
				"Уместить доску на одном экране, не допуская прокрутки.",
			spacing: "Отступы",
			spacingDesc:
				"Сколько места доска оставляет вокруг карточек и по краям " +
				"страницы.",
			spacingOptions: {
				roomy: "Просторные",
				compact: "Компактные",
				flush: "Без отступов",
			},
			arrangeButtonVisibility: "Видимость кнопки расстановки",
			arrangeButtonVisibilityDesc:
				"Выберите, всегда ли видна кнопка расстановки и правки или она появляется при наведении на её область.",
			dashboardSwitcherVisibility: "Видимость переключателя досок",
			dashboardSwitcherVisibilityDesc:
				"Выберите, всегда ли видны кнопки досок в левом верхнем углу или они появляются при наведении на их область.",
			visibilityOptions: {
				always: "Всегда видна",
				hover: "Показывать при наведении",
			},
			cardOpacity: "Непрозрачность карточек",
			cardOpacityDesc:
				"Прозрачный фон карточек, чтобы сквозь него был виден фон доски.",
			cardBlur: "Размытие карточек",
			cardBlurDesc:
				"Размытие матового стекла за полупрозрачными карточками. Заметно, только если непрозрачность карточек ниже 100 %. 0 — выключено.",
			cardRadius: "Скругление углов карточек",
			cardRadiusDesc:
				"Насколько скруглены углы карточек, в пикселях. По умолчанию — 14; чем меньше, тем острее углы.",
			cardBorderWidth: "Рамка карточек",
			cardBorderWidthDesc:
				"Толщина рамки карточки и разделителя заголовка, в пикселях. 0 скрывает рамку.",
			cardSurfaceExpressive:
				"Карточки Expressive лежат на непрозрачной тональной поверхности с крупными скруглёнными углами, поэтому непрозрачность, размытие, скругление углов и рамка действуют только на карточки Classic.",
			cardDesign: "Дизайн",
			cardDesignDesc:
				"Как рисуется Hearth: классический вид или Material 3 Expressive — тональные контейнеры в акцентном цвете, «таблетки» и мягкие формы, более плотный шрифт. Expressive охватывает весь интерфейс Hearth: карточки, кнопки доски, все диалоги и меню и эту панель настроек. Доска или карточка по-прежнему может выбрать своё; у карточек, содержимое которых ваше (заметки, вставки, веб-страницы), содержимое остаётся как есть, а от Expressive берётся только рамка.",
			designClassicDesc: "Спокойные поверхности и тонкие рамки — Hearth таким, каким он был всегда.",
			designExpressiveDesc: "Material 3 Expressive повсюду: тональные цвета из акцентного, «таблетки» и мягкие формы, жирный шрифт.",
			designInUse: "Используется",
			cards: "Карточки",
			cardsDesc:
				"Добавляйте и настраивайте карточки прямо на доске: откройте главную " +
				"доску, нажмите «Расставить карточки», затем используйте «Добавить карточку», " +
				"«Настройки доски» и кнопку настроек каждой карточки.",
		},
		layout: {
			heading: "Импорт / экспорт",
			headingDesc:
				"Поделитесь одной доской или сохраните резервную копию всей настройки в виде файла JSON.",
			exportDashboard: "Экспортировать эту доску",
			exportDashboardDesc:
				"Сохранить текущую доску в файл, который смогут импортировать другие. Вместе с ней переносится всё, что касается её внешнего вида, а включать ли её обои, вы выбираете сами.",
			exportDashboardButton: "Экспортировать доску…",
			importAny: "Импорт",
			importAnyDesc:
				"Откройте файл Hearth — одну доску, раскладку или полную резервную копию. Прежде чем что-либо изменится, он покажет, что внутри, а отдельная доска добавляется рядом с вашими и ничего не заменяет.",
			export: "Экспорт раскладки",
			exportDesc:
				"Скачать все доски вместе с настройками сетки и раскладки в виде файла JSON.",
			exportButton: "Экспортировать файл",
			exportMobileTooltip:
				"На телефоне файл сохраняется в корневую папку вашего хранилища.",
			importButton: "Импортировать файл",
			exportSettings: "Экспорт настроек",
			exportSettingsDesc:
				"Скачать все настройки Hearth — полную раскладку, а также шапку, фон, " +
				"поведение, оформление и параметры TaskNotes — в виде резервного файла JSON.",
		},
	},

	// ---- Card settings editor ------------------------------------------
	editors: {
		music: {
			source: "Источник",
			sourceDesc: "Откуда карточка берёт музыку.",
			sources: {
				folder: "Папка хранилища",
				list: "Файлы хранилища (список)",
				stereo: "Stereo (Navidrome/Subsonic)",
			},
			folder: "Папка",
			folderDesc: "Каждый аудиофайл в этой папке становится треком.",
			folderPlaceholder: "Music/Albums",
			pickFolder: "Выбрать папку",
			includeSubfolders: "Включая вложенные папки",
			includeSubfoldersDesc: "Брать треки и из папок внутри этой.",
			albums: "Показывать альбомы",
			albumsDesc:
				"Показывать вложенные папки как альбомы, которые можно открыть, а не одну " +
				"очередь из всех треков. Открытый альбом показывает свои треки; выбор альбома запускает его целиком.",
			found: (count: number) => `${plural(count, "Найден", "Найдено", "Найдено")} ${count} ${plural(count, "трек", "трека", "треков")}`,
			noTracks: "Треков пока нет — добавьте ниже.",
			addTrack: "Добавить трек",
			pickTrack: "Выбрать аудиофайл",
			missingTrack: "Этого файла больше нет в хранилище",
			remove: "Удалить",
			playbackHeading: "Воспроизведение",
			look: "Вид проигрывателя",
			lookDesc: "Как карточка показывает то, что играет сейчас.",
			looks: { plain: "Классический", medium: "Средний", cover: "Обложка на всю карточку", panel: "Крупная обложка" },
			showQueue: "Показывать очередь",
			showQueueDesc: "Список треков под кнопками управления.",
			stereoHeading: "Плагин Stereo",
			stereoMissing:
				"Stereo не установлен. Установите его из каталога сторонних плагинов, " +
				"затем снова выберите этот источник.",
			stereoUnconfigured:
				"Stereo установлен, но сервер ещё не указан — добавьте адрес Navidrome или " +
				"Subsonic в его настройках.",
			stereoReady:
				"Подключено к Stereo. Ставьте музыку в очередь в Stereo, а эта карточка " +
				"управляет её воспроизведением.",
			openStereo: "Открыть Stereo",
			browsePlugins: "Открыть настройки",
		},
		title: "Настройки карточки",
		/** Shown as the tooltip on tile icon fields (launchpad, templater). */
		iconHelp:
			"Введите id значка Lucide (например, «home», «star», «calendar») — их список на " +
			"lucide.dev/icons. Можно также ввести путь к изображению в хранилище (например, " +
			"Attachments/icon.png), чтобы использовать собственную картинку как значок.",
		/** Tabs across the top of the card settings modal. */
		tabs: {
			content: "Содержимое",
			style: "Стиль",
			layout: "Раскладка",
		},
		type: "Тип",
		typeDesc: "Что показывает эта карточка.",
		cardTitle: "Заголовок",
		cardTitleDesc:
			"Показывается в шапке карточки. Оставьте пустым, чтобы карточка была без шапки.",
		cardTitlePlaceholder: "Заголовок",
		mobile: {
			heading: "На узкой доске",
			hidden: "Скрыть",
			hiddenDesc:
				"Не показывать эту карточку, когда доска складывается в одну колонку. Для карточек, которым нужна ширина, — широкой таблицы, вида базы — скрыть лучше, чем сжимать.",
			collapsed: "Сворачивать при открытии",
			collapsedDesc:
				"Показывать только строку заголовка, а саму карточку собирать, когда её раскроют касанием. Карточка, которую никто не открывает, занимает одну строку и ничего не запускает.",
			height: "Высота",
			heightDesc:
				"Высота в пикселях, когда доска сложена в одну колонку. Если пусто, карточка сохраняет свою высоту, но не больше предела, чтобы высокая карточка не занимала весь экран.",
			order: "Позиция",
			orderDesc:
				"Место карточки в колонке, считая с 0. Если пусто, она идёт в порядке чтения доски — сверху вниз, слева направо.",
			autoPlaceholder: "Авто",
		},
		resetSize: "Вернуть размер по умолчанию",
		removeCard: "Удалить карточку",
		removeCardTitle: "Удалить карточку?",
		removeCardMessage: (name: string) => `Удалить карточку «${name}» с доски?`,
		removeCardConfirm: "Удалить",
		thisCard: "эта карточка",
		done: "Готово",
		kinds: {
			music: "Музыка",
			embed: "Вставка (заметка / изображение / база)",
			slideshow: "Слайд-шоу",
			daily: "Ежедневная заметка (сегодня)",
			periodic: "Периодическая заметка / журнал",
			web: "Веб-страница (iframe)",
			bookmarks: "Закладки",
			favorites: "Избранное",
			text: "Текст / быстрые записи",
			recent: "Недавние файлы",
			"recent-modified": "Недавно изменённые",
			folder: "Содержимое папки",
			links: "Ссылки / панель запуска",
			templater: "Новая заметка из шаблона",
			clock: "Часы и приветствие",
			countdown: "Обратный отсчёт",
			tasks: "Задачи",
			calendar: "Мини-календарь",
			schedule: "Календарь",
			stats: "Статистика хранилища",
			search: "Запрос",
			searchbar: "Строка поиска",
			heatmap: "Тепловая карта активности",
			calculator: "Калькулятор",
			dataview: "Запрос Dataview",
			datacore: "Запрос Datacore",
			rss: "Лента RSS",
			jira: "Фильтр Jira",
			weather: "Погода",
			market: "Котировки",
			tension: "Мировая напряжённость",
			git: "Git",
			operon: "Operon",
			leaf: "Вид плагина (бета)",
			taskchute: "TaskChute",
			pet: "Питомец",
			vaultpet: "Vault Pet",
		},
		linkTypes: {
			note: "Заметка",
			url: "URL",
			command: "Команда",
			folder: "Папка",
		},
		embed: {
		section: "Раздел",
		sectionDesc:
			"Показать только часть заметки: заголовок (со всем, что под ним) или один блок. Оставьте пустым, чтобы показать всю заметку.",
		sectionPlaceholder: "#Заголовок или #^block-id",
		sectionPick: "Выбрать заголовок или блок",
		sectionPickerPlaceholder: "Выберите заголовок или блок этой заметки",
		sectionMissing: (section: string) =>
			`В этой заметке нет «${section}» — выберите другой заголовок или блок.`,
		sectionHeading: "Показывать заголовок раздела",
		sectionHeadingDesc:
			"Рисовать собственный заголовок раздела внутри карточки. Выключите, если заголовок карточки уже говорит, что она показывает.",
		sectionReadOnly:
			"Раздел показывается только для чтения — флажки в нём всё равно отмечаются в заметке. Очистите раздел, чтобы править заметку в карточке.",
			file: "Файл для вставки",
			fileDesc: "Заметка, изображение, холст или файл .base из вашего хранилища.",
			filePlaceholder: "Путь к файлу для вставки",
			pickFile: "Выбрать файл",
			baseView: "Вид базы",
			baseViewDesc: "Выберите вид из этого файла .base или используйте вид по умолчанию.",
			baseViewDefault: "Вид по умолчанию",
			baseViewFileMissing: "Выбранный файл .base не найден.",
			baseViewLoadError: "Не удалось прочитать виды файла .base. Будет использован вид по умолчанию.",
			baseViewNoViews: "В этом файле .base нет именованных видов. Будет использован вид по умолчанию.",
			baseViewUnsupported: (count: number) =>
				`Скрыто видов с неподдерживаемыми символами вики-ссылок: ${count}.`,
			zoom: "Масштаб",
			zoomDesc:
				"Масштабировать вставленное содержимое. Применяется при закрытии этого окна.",
			zoomImageDesc:
				"Масштабировать картинку внутри рамки, в которую она вписана — увеличение " +
				"обрезанной картинки обрезает её ещё сильнее. Применяется при закрытии этого окна.",
			imageFit: "Вписывание картинки",
			imageFitDesc:
				"Как картинка заполняет карточку. Все режимы, кроме первого, отдают ей " +
				"всю карточку от края до края.",
			imageFits: {
				natural: "Исходный размер",
				contain: "Вписать картинку целиком",
				cover: "Заполнить карточку (с обрезкой)",
				stretch: "Растянуть на карточку",
				width: "Вписать по ширине (с прокруткой)",
			},
			imagePosition: "Положение картинки",
			imagePositionDesc: "Где картинка находится в карточке.",
			imagePositionCropDesc: "Какую часть картинки оставляет обрезка.",
			imagePositions: {
				"top-left": "Сверху слева",
				top: "Сверху",
				"top-right": "Сверху справа",
				left: "Слева",
				center: "По центру",
				right: "Справа",
				"bottom-left": "Снизу слева",
				bottom: "Снизу",
				"bottom-right": "Снизу справа",
			},
			editable: "Можно редактировать",
			editableDesc:
				"Править текст вставленной заметки прямо в карточке (только заметки Markdown).",
			livePreview: "Живой предпросмотр",
			livePreviewDesc:
				"Править во встроенном редакторе Obsidian «Живой предпросмотр», а не в простом " +
				"поле с исходным Markdown, чтобы форматирование отображалось по мере набора. Если выключено, показывается " +
				"исходный Markdown, который правится двойным щелчком.",
			hideBaseHeader: "Скрыть шапку базы",
			hideBaseHeaderDesc:
				"Для вставленных файлов .base скрывать собственную панель инструментов вида Баз (переключатель видов и элементы фильтров и свойств), чтобы были видны только результаты.",
			openButton: "Кнопка «Открыть»",
			openButtonDesc:
				"Показывать кнопку, которая открывает вставленный файл в отдельной вкладке. По умолчанию выключено.",
		},
		slideshow: {
			source: "Слайды из",
			sourceDesc:
				"Список, который вы собираете по одной картинке, все изображения из папки или все заметки из папки.",
			sourceList: "Список картинок",
			sourceFolder: "Папка с картинками",
			sourceNotes: "Заметки из папки",
			picturesHeading: "Картинки",
			picturesEmpty: "Картинок пока нет — добавьте ниже.",
			picturePlaceholder: "Путь к изображению",
			captionPlaceholder: "Подпись (необязательно)",
			pickPicture: "Выбрать изображение",
			addPicture: "Добавить картинку",
			addFolderPictures: "Добавить картинки из папки",
			removePicture: "Удалить картинку",
			moveUp: "Переместить вверх",
			moveDown: "Переместить вниз",
			folder: "Папка",
			folderDesc: "Показываются все изображения из этой папки. Оставьте пустым для корня хранилища.",
			folderPlaceholder: "Attachments/Photos",
			pickFolder: "Выбрать папку",
			includeSubfolders: "Включая вложенные папки",
			includeSubfoldersDesc: "Показывать также изображения из вложенных папок.",
			folderCount: (count: number) =>
				`${plural(count, "Найдено", "Найдено", "Найдено")} сейчас: ${count} ${plural(count, "изображение", "изображения", "изображений")}.`,
			notesFolder: "Папка с заметками",
			notesFolderDesc:
				"Показываются все заметки из этой папки, по одной на страницу. Оставьте пустым для корня хранилища.",
			notesCount: (count: number) =>
				`${plural(count, "Найдено", "Найдено", "Найдено")} сейчас: ${count} ${plural(count, "заметка", "заметки", "заметок")}.`,
			playbackHeading: "Воспроизведение",
			order: "Порядок",
			orderDesc: "В каком порядке показываются картинки.",
			orders: {
				manual: "Как в списке",
				name: "Имя (А → Я)",
				nameDesc: "Имя (Я → А)",
				created: "Дата создания (сначала старые)",
				createdDesc: "Дата создания (сначала новые)",
				modified: "Дата изменения (сначала старые)",
				modifiedDesc: "Дата изменения (сначала новые)",
				random: "Случайный",
			},
			advance: "Смена картинки",
			advanceDesc:
				"Что переключает карточку: таймер, календарь или только " +
				"кнопки управления. Карточка с ежедневной сменой вычисляет картинку по сегодняшней дате, поэтому " +
				"остаётся на месте весь день, сколько бы раз ни перерисовывалась доска, — и она, и " +
				"карточка с ручной сменой запоминают, где остановились.",
			advances: {
				timer: "По таймеру",
				daily: "Раз в день",
				manual: "Только вручную",
			},
			interval: "Секунд на картинку",
			intervalDesc:
				"Сколько показывается каждая картинка. 0 оставляет первую картинку и выключает " +
				"смену; режим низкого энергопотребления тоже приостанавливает её.",
			intervalAria: "Сколько секунд показывается каждая картинка",
			days: "Дней на картинку",
			daysDesc:
				"Сколько дней картинка остаётся, прежде чем её сменит следующая. " +
				"1 — смена в полночь; 7 — картинка недели.",
			daysAria: "Сколько дней показывается каждая картинка",
			transition: "Переход",
			transitionDesc: "Как одна картинка уступает место следующей.",
			transitions: {
				none: "Резкая смена (без анимации)",
				fade: "Плавное растворение",
				slide: "Сдвиг",
				zoom: "Масштаб",
			},
			transitionSpeed: "Длительность перехода",
			transitionSpeedDesc: "Сколько длится переход, в миллисекундах.",
			kenBurns: "Медленное приближение",
			kenBurnsDesc:
				"Медленно приближаться к каждой картинке, пока она показана (эффект «Кена Бёрнса»).",
			displayHeading: "Отображение",
			fit: "Вписывание",
			fitDesc: "Как каждая картинка заполняет карточку.",
			fits: {
				cover: "Заполнить карточку (с обрезкой)",
				contain: "Вписать картинку целиком",
			},
			controls: "Кнопки управления",
			controlsDesc:
				"Показывать при наведении кнопки «назад», «пауза», «вперёд» и номер картинки. По умолчанию включено.",
			caption: "Подпись",
			captionDesc:
				"Показывать подпись поверх каждой картинки, а если её нет — имя файла.",
			pauseOnHover: "Пауза при наведении",
			pauseOnHoverDesc: "Не менять картинку, пока указатель над карточкой.",
			openButton: "Кнопка «Открыть»",
			openButtonDesc:
				"Показывать кнопку, которая открывает показанную картинку в отдельной вкладке. По умолчанию выключено.",
		},
		daily: {
			editable: "Можно редактировать",
			editableDesc:
				"Править сегодняшнюю заметку прямо в карточке, а не только читать. Сохраняется в хранилище.",
			openButton: "Кнопка «Открыть»",
			openButtonDesc: "Показывать кнопку, которая открывает сегодняшнюю заметку в редакторе.",
			info: "Ежедневные заметки",
			infoDesc:
				"Сегодняшняя заметка определяется по формату даты и папке встроенного плагина «Ежедневные заметки». Карточка обновляется по мере правки.",
		},
		periodic: {
			source: "Источник",
			sourceDesc: "Из какого плагина карточка берёт заметку.",
			sources: {
				periodicNotes: "Periodic Notes",
				journals: "Journals",
			},
			journal: "Журнал",
			journalDesc:
				"За каким журналом следит карточка. Она всегда показывает " +
				"текущую заметку этого журнала, поэтому с концом периода переключается сама.",
			chooseJournal: "Выбрать журнал",
			noJournals: "Журналов пока нет",
			granularity: "Период",
			granularityDesc:
				"Какую периодическую заметку показывает карточка. Это всегда текущая заметка, поэтому " +
				"с концом периода карточка переключается сама.",
			granularities: {
				day: "Ежедневная",
				week: "Еженедельная",
				month: "Ежемесячная",
				quarter: "Ежеквартальная",
				year: "Ежегодная",
			},
			editable: "Можно редактировать",
			editableDesc:
				"Править заметку прямо в карточке, а не только читать. Сохраняется в хранилище.",
			openButton: "Кнопка «Открыть»",
			openButtonDesc: "Показывать кнопку, которая открывает заметку в редакторе.",
			info: "Periodic Notes",
			infoDesc:
				"Заметка определяется по собственной папке, формату даты и " +
				"шаблону плагина Periodic Notes, а отсутствующую заметку создаёт " +
				"сам Periodic Notes. Карточка обновляется по мере правки.",
			missingDesc:
				"Для этой карточки нужен сторонний плагин Periodic Notes. Установите и включите " +
				"его, затем включите здесь нужный тип заметок.",
			journalsInfo: "Journals",
			journalsInfoDesc:
				"Заметка определяется по собственной папке журнала, шаблону имени и " +
				"шаблону заметки, а отсутствующую заметку создаёт сам Journals — " +
				"вместе с подсказками. Карточка обновляется по мере правки.",
			journalsMissingDesc:
				"Для этой карточки нужен сторонний плагин Journals. Установите и включите его, " +
				"затем создайте журнал, за которым она будет следить.",
		},
		web: {
			url: "URL",
			urlPlaceholder: "https://example.com",
			trusted: "Доверенный сайт",
			trustedDesc:
				"Разрешить странице доступ в пределах своего источника (cookie, хранилище). Включайте " +
				"только для сайтов, которым доверяете, — это ослабляет изоляцию iframe.",
			autoRefresh: "Автообновление",
			autoRefreshDesc:
				"Перерисовывать карточку каждые N секунд, чтобы подхватывать изменения. 0 — выключено.",
			refreshIntervalAria: "Интервал обновления в секундах",
		},
		recent: {
			display: "Отображение",
			displayDesc: "Компактный список строк или сетка плиток со значком над названием.",
			displayList: "Список",
			displayTiles: "Плитки",
			titleAdvanced: "Дополнительно",
			titleAdvancedDesc:
				"Называть заметки по свойству, а не по имени файла — по псевдонимам " +
				"или по заголовку, который ваше хранилище ведёт для этого. Заметки без него сохраняют " +
				"имя файла. Если выключено, показываются имена файлов.",
			titleProperty: "Заголовок из свойства",
			titlePropertyDesc:
				"Свойство, первое непустое значение которого становится названием заметки. Имена " +
				"сопоставляются без учёта регистра; заметка без него указывается под именем файла.",
			titlePropertyPlaceholder: "aliases",
			fit: "По высоте карточки",
			fitDesc:
				"Показывать столько файлов, сколько помещается по высоте карточки, а не " +
				"фиксированное число. При изменении размера карточки число показанных файлов меняется.",
			count: "Число файлов",
			countDesc: (max: number) =>
				`Сколько недавно открытых файлов показывать — не больше ${max}: ` +
				`дальше история недавних файлов Hearth не уходит.`,
			types: "Типы файлов",
			typesDesc: "Показывать только файлы выбранных типов. Можно выбрать любое сочетание; если ничего не выбрано, показываются все типы.",
		},
		recentModified: {
			display: "Отображение",
			displayDesc: "Компактный список строк или сетка плиток со значком над названием.",
			displayList: "Список",
			displayTiles: "Плитки",
			titleAdvanced: "Дополнительно",
			titleAdvancedDesc:
				"Называть заметки по свойству, а не по имени файла — по псевдонимам " +
				"или по заголовку, который ваше хранилище ведёт для этого. Заметки без него сохраняют " +
				"имя файла. Если выключено, показываются имена файлов.",
			titleProperty: "Заголовок из свойства",
			titlePropertyDesc:
				"Свойство, первое непустое значение которого становится названием заметки. Имена " +
				"сопоставляются без учёта регистра; заметка без него указывается под именем файла.",
			titlePropertyPlaceholder: "aliases",
			fit: "По высоте карточки",
			fitDesc:
				"Показывать столько файлов, сколько помещается по высоте карточки, а не " +
				"фиксированное число. При изменении размера карточки число показанных файлов меняется.",
			count: "Число файлов",
			countDesc: (max: number) =>
				`Сколько недавно изменённых файлов показывать — не больше ${max}.`,
			types: "Типы файлов",
			typesDesc: "Показывать только файлы выбранных типов. Можно выбрать любое сочетание; если ничего не выбрано, показываются все типы.",
		},
		bookmarks: {
			heading: "Закладки на папки",
			folderTarget: "Открытие закладки на папку",
			folderTargetDesc:
				"В обозревателе папок Hearth или в собственном проводнике файлов Obsidian " +
				"на боковой панели.",
		},
		folder: {
			folder: "Папка",
			folderDesc: "Папка, содержимое которой показывает карточка. Оставьте пустым для корня хранилища.",
			folderPlaceholder: "Projects/2026",
			pickFolder: "Выбрать папку",
			sort: "Порядок",
			sortDesc:
				"Как упорядочено содержимое. В собственных порядках Hearth папки идут " +
				"первыми и сортируются по имени, как в проводнике файлов.",
			sorts: {
				explorer: "Как в проводнике файлов",
				name: "Имя (А–Я)",
				nameDesc: "Имя (Я–А)",
				modified: "Изменено (сначала новые)",
				modifiedAsc: "Изменено (сначала старые)",
				created: "Создано (сначала новые)",
				createdAsc: "Создано (сначала старые)",
			},
			show: "Показывать",
			showDesc: "Что из содержимого папки показывает карточка.",
			showAll: "Папки и файлы",
			showFolders: "Только папки",
			showFiles: "Только файлы",
			display: "Отображение",
			displayDesc: "Список строк или сетка плиток со значками.",
			displayList: "Список",
			displayTiles: "Плитки",
			count: "Число элементов",
			countDesc:
				"Сколько элементов карточка показывает, прежде чем сообщит, сколько осталось. Обозреватель, " +
				"который она открывает, не ограничен.",
			counts: "Количество элементов",
			countsDesc: "Показывать, сколько объектов в каждой вложенной папке.",
			navigate: "Открытие вложенной папки",
			navigateDesc:
				"В диалоге, в самой карточке — тогда в ней появляется строка пути " +
				"с переходом наверх, и она запоминает, где вы остановились, — или в " +
				"собственном проводнике файлов Obsidian на боковой панели.",
			navigateModal: "В обозревателе папок",
			navigateCard: "В карточке",
			navigateExplorer: "В проводнике файлов",
			browse: "Открывать обозреватель из карточки",
			browseDesc:
				"Щелчок по пустому месту карточки — или по её кнопке папки — открывает " +
				"папку в обозревателе с навигационной цепочкой, где можно " +
				"заходить в любую папку.",
			browseIn: "Открывать обозреватель",
			browseInDesc:
				"В диалоге поверх доски — с кнопкой, которая переносит его во вкладку, — " +
				"или сразу в отдельной вкладке, где папке отдана вся страница.",
			browseInModal: "В диалоге",
			browseInTab: "В новой вкладке",
			browserView: "Раскладка обозревателя",
			browserViewDesc:
				"Как обозреватель показывает папку, независимо от карточки: списком " +
				"строк или крупными плитками с предпросмотром каждой заметки.",
			preview: "Предпросмотр заметок",
			previewDesc: "Показывать на плитке первые строки текста заметки без её свойств.",
			previewSize: "Размер текста предпросмотра",
			previewSizeDesc: "В пикселях. По умолчанию небольшой — чтобы узнать заметку.",
			images: "Предпросмотр изображений",
			imagesDesc:
				"Картинки показываются на своих плитках, а заметка показывает первое " +
				"вставленное изображение как обложку. Только на уровне производительности «Полная»: " +
				"картинка — это целиком декодированный файл, а более лёгкий уровень существует, чтобы этого избежать.",
		},
		calendar: {
			view: "Раскладка",
			viewDesc: "Месяц показывает сетку; повестка — список ближайших дней.",
			viewMonth: "Сетка месяца",
			viewAgenda: "Повестка",
			agendaDays: "Дней вперёд",
			agendaDaysDesc: "Сколько дней показывает повестка, начиная с сегодняшнего.",
			weekNumbers: "Номера недель",
			weekNumbersDesc: "Показывать столбец с номерами недель по ISO у левого края.",
			heatmap: "Тепловая карта",
			heatmapDesc: "Подкрашивать каждый день по активности в заметках в этот день.",
			heatmapCounts: "Числа на тепловой карте",
			externalCalendars: "Внешние календари",
			externalCalendarsDesc:
				"Подписка на ленты ICS/iCal (Google, iCloud, Fastmail, Nextcloud…). События отображаются цветными точками на сетке и перечисляются в повестке.",
			operonTasks: "Показывать задачи Operon",
			operonTasksDesc:
				"Отмечать дни, на которые назначен срок задачи Operon, и перечислять эти задачи в " +
				"повестке. Данные читаются через API разработчика Operon, поэтому Operon должен быть " +
				"одобрен в разделе «Настройки → Hearth → Интеграции». Задачи, у которых есть только " +
				"запланированная дата (без срока), не включаются.",
			operonTaskColor: "Цвет задач Operon",
			operonTaskColorDesc: "Цвет маркеров задач. По умолчанию — акцентный цвет.",
			sourceNamePlaceholder: "Название",
			sourceUrlPlaceholder: "URL ICS/iCal (https:// или webcal://)",
			sourceShow: "Показать этот календарь",
			sourceHide: "Скрыть этот календарь",
			sourceRemove: "Удалить календарь",
			addCalendar: "Добавить календарь",
			refresh: "Обновлять каждые",
			refreshDesc: "Как часто заново загружать календари, в минутах. 0 — загружать только при открытии.",
			eventNoteHeading: "Заметки о событиях",
			eventNoteDesc:
				"Заметка, которую создаёт «Создать заметку» во всплывающем окне события. Работает как шаблон Obsidian Web Clipper: название, папка, типизированные свойства и текст, и каждое поле принимает {{переменные}} и фильтры.",
			eventNoteEnabled: "Показывать «Создать заметку»",
			eventNoteEnabledDesc: "Предлагать кнопку создания заметки во всплывающем окне с подробностями события.",
			chipsHeading: "Подробности записи",
			chipsDesc:
				"Выберите, что показывать у каждой записи повестки рядом с названием. Отключите ненужное — на узкой карточке маркеры конкурируют с самим названием.",
			chipTime: "Время",
			chipTimeDesc: "Время начала или «Весь день».",
			chipSource: "Название календаря",
			chipSourceDesc: "Из какого календаря пришла запись. Показывается, только если источников больше одного.",
			chipStatus: "Статус",
			chipStatusDesc: "Статус задачи в TaskNotes, например «В работе». По умолчанию выключено.",
			chipPriority: "Приоритет",
			chipPriorityDesc: "Приоритет задачи в TaskNotes, например «Высокий».",
			chipDue: "Маркер срока",
			chipDueDesc: "Значок «Срок» у записи со сроком.",
			chipRecurring: "Маркер повторения",
			chipRecurringDesc: "Значок «Повторяется» у повторяющейся задачи.",
			chipTimeblock: "Маркер тайм-блока",
			chipTimeblockDesc: "Значок «Тайм-блок» у тайм-блока.",
			checkboxHeading: "Задачи с флажками",
			checkboxDesc:
				"Рисовать на календаре задачи Markdown с флажками (- [ ] …) по датам, записанным в них в формате Tasks: 📅 срок и ⏳ запланировано. Задачи без даты не показываются.",
			checkboxEnabled: "Использовать задачи с флажками",
			checkboxEnabledDesc: "Читать из ваших заметок задачи с флажками и датами.",
			checkboxScheduled: "Запланированная дата",
			checkboxScheduledDesc: "Рисовать задачу на её запланированной дате ⏳.",
			checkboxDue: "Срок",
			checkboxDueDesc: "Рисовать задачу на её сроке 📅.",
			checkboxCompletedDesc: "Оставлять выполненные задачи на календаре зачёркнутыми.",
			checkboxCompleteDesc: "Показывать у каждой задачи флажок, который отмечает её выполненной в заметке.",
			checkboxFolders: "Папки",
			checkboxFoldersDesc: "Читать только заметки из этих папок (через запятую). Если пусто, читается всё хранилище.",
			checkboxColor: "Цвет",
			checkboxColorDesc: "Цвет записей задач с флажками.",
			taskNotesHeading: "TaskNotes",
			taskNotesDesc:
				"Использовать TaskNotes как источник событий. Карточка повторяет то, что показывает собственный календарь TaskNotes, — запланированные задачи, сроки, повторяющиеся вхождения, тайм-блоки и календари, на которые подписан TaskNotes, — с теми же названиями полей, статусами и цветами, что и в TaskNotes.",
			taskNotesMissing:
				"TaskNotes не включён в этом хранилище. Установите и включите его, чтобы использовать как источник календаря.",
			taskNotesEnabled: "Использовать TaskNotes",
			taskNotesEnabledDesc: "Рисовать элементы TaskNotes на этом календаре.",
			tasksCard: "Карточка задач",
			standaloneTasks: "Использовать отдельные источники",
			missingTasksCard: "Карточка задач недоступна",
			tasksCardRangeDesc: "Показывать неповторяющиеся задачи от даты начала или запланированной даты до срока. Для почасового планирования укажите две даты со временем или добавьте к задаче в строке время, например 08:00–19:00.",
			taskNotesDateRange: "Показывать задачи на всём их промежутке",
			taskNotesDateRangeDesc: "Если видны запланированные даты и сроки, отмечать каждый день между ними для неповторяющихся задач.",
			taskNotesScheduled: "Запланированные задачи",
			taskNotesScheduledDesc:
				"Задачи на их запланированной дате, по размеру соответствуют оценке времени.",
			taskNotesDue: "Сроки",
			taskNotesDueDesc: "Задачи на их сроке.",
			taskNotesRecurring: "Повторяющиеся задачи",
			taskNotesRecurringDesc:
				"Раскладывать повторяющуюся задачу на отдельную запись для каждого вхождения. Если выключено, показывается только её ближайшая дата.",
			taskNotesTimeblocks: "Тайм-блоки",
			taskNotesTimeblocksDesc: "Тайм-блоки, записанные в ваших ежедневных заметках.",
			taskNotesFollows: (on: boolean) =>
				`Сейчас в TaskNotes это ${on ? "включено" : "выключено"}.`,
			taskNotesFollowReset: "Как в TaskNotes",
			taskNotesCompleted: "Показывать выполненные",
			taskNotesCompletedDesc: "Оставлять завершённые задачи на календаре зачёркнутыми.",
			taskNotesArchived: "Показывать архивные",
			taskNotesArchivedDesc: "Включать задачи с тегом архива TaskNotes.",
			taskNotesComplete: "Выполнять из календаря",
			taskNotesCompleteDesc:
				"Показывать у каждой задачи флажок выполнения, который записывает ровно то, что записывает TaskNotes (для повторяющихся задач — по вхождениям).",
			taskNotesSubscriptions: "Календари TaskNotes",
			taskNotesSubscriptionsDesc: (count: number) =>
				`Показывать также ${count} ${plural(count, "календарь", "календаря", "календарей")} из подписок TaskNotes.`,
			taskNotesSubscriptionsNone: "В TaskNotes нет подписок на календари для показа.",
			taskNotesSubLoaded: (count: number) =>
				`Загружено: ${count} ${plural(count, "событие", "события", "событий")}.`,
			taskNotesSubPending: "Ещё не загружено — обновите ниже.",
			taskNotesSubDisabled: "Отключено в TaskNotes.",
			taskNotesSubBlocked: "Не загружено: внешние запросы отключены в настройках Hearth.",
			taskNotesSubFailed: (reason: string) => `Не удалось загрузить: ${reason}`,
			taskNotesSubNotCalendar: "ответ не является лентой iCalendar.",
			taskNotesSubMissingFile: "этого файла нет в хранилище.",
			taskNotesSubRefresh: "Обновить календари",
			taskNotesColorBy: "Окрашивать по",
			taskNotesColorByDesc: "Откуда берётся цвет каждой задачи.",
			taskNotesColorStatus: "Статусу TaskNotes",
			taskNotesColorPriority: "Приоритету TaskNotes",
			taskNotesColorFixed: "Один фиксированный цвет",
			taskNotesColor: "Цвет задач",
			taskNotesColorDesc: "Используется для фиксированного цвета и когда TaskNotes не задаёт цвет.",
			taskNotesDueColor: "Цвет сроков",
			taskNotesDueColorDesc: "Необязательный отдельный цвет для записей со сроком.",
			taskNotesTimeblockColor: "Цвет тайм-блоков",
			taskNotesTimeblockColorDesc: "Используется для тайм-блоков, у которых нет собственного цвета.",
		},
		schedule: {
			view: "Открывается в режиме",
			viewDesc:
				"Режим, в котором карточка показывается при открытии доски. Переключать режимы можно в самой карточке в любой момент.",
			views: "Доступные режимы",
			viewsDesc:
				"Какие режимы перечислены в переключателе карточки. Оставьте включёнными все четыре, чтобы каждый был под рукой; если оставить один режим, переключатель скрывается совсем.",
			toolbar: "Панель инструментов",
			toolbarDesc:
				"Показывать строку навигации: назад, сегодня, вперёд, показываемый период и переключатель режимов. Если выключить, карточка остаётся на текущем периоде.",
			dailyNotes: "Ежедневные заметки",
			dailyNotesDesc:
				"Отмечать дни, для которых уже есть ежедневная заметка, и открывать её (или предлагать создать) по щелчку на дне. Если выключить, карточка станет просто календарём событий.",
			weekHeading: "Неделя",
			firstDay: "Неделя начинается с",
			firstDayDesc: "С какого дня начинаются сетки месяца и недели.",
			firstDayLocale: (day: string) => `Как в языке Obsidian (${day})`,
			hideWeekends: "Скрыть выходные",
			hideWeekendsDesc: "Не показывать субботу и воскресенье в сетках месяца и недели.",
			weekNumbers: "Номера недель",
			weekNumbersDesc: "Показывать столбец с номерами недель вдоль левого края.",
			clock: "Часы",
			clockDesc: "В каком формате записывается время событий.",
			clockLocale: "Как в языке Obsidian",
			clock12: "12-часовой (9:00 AM)",
			clock24: "24-часовой (09:00)",
			monthHeading: "Режим «Месяц»",
			monthStyle: "События показываются как",
			monthStyleDesc:
				"Плашки с названиями читаются с первого взгляда, если в карточке хватает места; точки подходят для маленькой карточки — так их рисует мини-календарь.",
			monthStyleChips: "Плашки с названиями",
			monthStyleDots: "Точки",
			maxPerDay: "Событий в день",
			maxPerDayDesc:
				"Сколько событий ячейка дня перечисляет, прежде чем остальные свернутся в ссылку «+N ещё». При 0 показываются все, а ячейка прокручивается.",
			gridHeading: "Режимы «Неделя» и «День»",
			gridDesc:
				"Сетка времени по умолчанию охватывает весь день и открывается прокрученной к первому событию, поэтому ничто не окажется за пределами видимых часов. Сузьте часы, если хотите видеть только часть дня.",
			hours: "Отображаемые часы",
			hoursDesc:
				"Первый и последний час сетки. Всё, что за их пределами, переносится в полосу «весь день» над сеткой, а не пропадает.",
			hoursMidnight: "Полночь",
			hourHeight: "Высота часа",
			hourHeightDesc: "Высота одного часа в пикселях. Больше — подробнее; меньше — в карточку помещается больше часов дня.",
			nowLine: "Линия текущего времени",
			nowLineDesc: "Рисовать линию через столбец сегодняшнего дня на уровне текущего времени.",
			listHeading: "Режим «Список»",
			listDays: "Дней в списке",
			listDaysDesc: "На сколько дней вперёд заглядывает список, начиная с показываемого дня.",
		},
		heatmap: {
			metric: "Показатель",
			weeks: "Недели",
			weeksDesc: "Сколько недель истории показывать.",
			advanced: "Расширенные",
			advancedDesc:
				"Соберите свой показатель: берите день из даты в свойстве, суммируйте " +
				"число вместо подсчёта заметок и выбирайте, какие заметки вообще " +
				"учитываются. Если выключить, считаются все заметки по дате файла.",
			metricHeading: "Что считать",
			rangeHeading: "Период",
			source: "День берётся из",
			sourceDesc: "Какая дата определяет квадрат, в который попадает заметка.",
			sourceOptions: {
				modified: "Даты изменения",
				created: "Даты создания",
				property: "Даты в свойстве",
			},
			dateProperty: "Свойство с датой",
			datePropertyDesc:
				"Ключ свойства с датой — date, due, published. Принимает " +
				"дату, дату со временем или ссылку на [[ежедневную заметку]]; список " +
				"учитывается по одному разу на каждый элемент. Заметки без него " +
				"пропускаются.",
			datePropertyPlaceholder: "date",
			value: "Каждая заметка добавляет",
			valueDesc: "Единицу за заметку или число из свойства — минуты чтения, написанные страницы, пробег в километрах.",
			valueOptions: {
				count: "1 (считать заметки)",
				sum: "Число из свойства",
			},
			valueProperty: "Свойство со значением",
			valuePropertyDesc:
				"Ключ свойства с числом для сложения. Заметки, у которых значение — не " +
				"число, пропускаются, а не считаются за единицу.",
			valuePropertyPlaceholder: "minutes",
			unit: "Единица",
			unitDesc: 'Как называется одна единица в описании дня — «5 тренировок». Если пусто, берётся название показателя.',
			unitPlaceholder: "изменённых заметок",
			rules: "Какие заметки считаются",
			rulesDesc: "Условия, которым должна отвечать заметка, чтобы попасть в подсчёт. Без правил считаются все заметки.",
			match: "Совпадение",
			matchOptions: {
				all: "Все правила (И)",
				any: "Любое правило (ИЛИ)",
			},
			fieldOptions: {
				property: "Свойство",
				tag: "Тег",
				folder: "Папка",
				path: "Путь",
			},
			opOptions: {
				is: "равно",
				isNot: "не равно",
				contains: "содержит",
				notContains: "не содержит",
				gt: "больше",
				lt: "меньше",
				exists: "задано",
				missing: "не задано",
			},
			keyPlaceholder: "свойство",
			valuePlaceholder: "значение",
			addRule: "Добавить правило",
			removeRule: "Удалить правило",
			gridHeading: "Сетка",
			gridColor: "Цвет",
			gridColorDesc:
				"Окрасить квадраты своим цветом вместо акцентного цвета темы — удобно, когда они слишком похожи или когда несколько сеток отслеживают разное.",
			gridColorReset: "Использовать акцентный цвет темы",
		},
		stats: {
			advanced: "Расширенные",
			advancedDesc:
				"Выберите, какие показатели выводить, разбейте вложения по типам файлов и " +
				"добавьте собственные подсчёты. Если выключить, показывается набор по умолчанию.",
			builtins: "Показатели",
			builtinsDesc: "Выберите, какие встроенные показатели выводить. Серия дней показывается, только если настроены ежедневные заметки.",
			attachmentTypes: "Разбивка вложений",
			attachmentTypesDesc: "Добавить отдельную плитку со счётчиком для каждого выбранного типа файлов (изображения, PDF, …).",
			customCounts: "Свои подсчёты",
			customCountsDesc:
				"Каждая строка считает файлы, подходящие под запрос, и показывает итог плиткой. " +
				"Синтаксис запроса — как в строке поиска: #тег, key:value для свойства или обычный текст.",
			labelPlaceholder: "Подпись",
			iconPlaceholder: "Значок",
			queryPlaceholder: "#project or status:active",
			addCount: "Добавить подсчёт",
			removeCount: "Удалить подсчёт",
		},
		metricOptions: {
			modified: "Изменённые заметки",
			created: "Созданные заметки",
		},
		savedSearch: {
			query: "Запрос",
			queryDesc:
				"Тот же синтаксис, что и в строке поиска: обычный текст для названий и " +
				"содержимого, #тег для тегов или key:value для свойства.",
			queryPlaceholder: "#project or status:active or meeting notes",
			display: "Отображение",
			displayDesc: "Показывать совпадения компактным списком или плитками.",
			displayList: "Список",
			displayTiles: "Плитки",
			maxResults: "Максимум результатов",
			maxResultsDesc: "Наибольшее число совпадений, показываемых сразу.",
			variables: "Переменные",
			variablesHint:
				"Нажмите на переменную, чтобы вставить её в место курсора. Добавьте фильтр даты, чтобы изменить формат, например {{today|date:\"YYYY-MM\"}}.",
			vars: {
				today: "Сегодняшняя дата (YYYY-MM-DD)",
				now: "Текущие дата и время",
				yesterday: "Вчерашняя дата",
				tomorrow: "Завтрашняя дата",
			},
		},
		searchBar: {
			placeholder: "Подсказка в поле",
			placeholderDesc:
				"Текст в пустом поле. Оставьте пустым, чтобы использовать текст из " +
				"«Настройки → Поиск».",
			filters: "Строка фильтров",
			filtersDesc:
				"Показывать под полем чипы типов файлов — те же, что предлагает " +
				"строка поиска в шапке. Для них нужна более высокая карточка.",
			filterTypes: "Чипы фильтров",
			filterTypesDesc:
				"Какие чипы предлагает эта карточка. Чип появляется, только если " +
				"в хранилище действительно есть файлы такого типа.",
			strictFilters: "Только эти типы",
			strictFiltersDesc:
				"Искать только среди типов файлов, чипы которых показывает эта строка, — каждый чип " +
				"считается выбранным, поэтому выключение одной сужает поиск ещё сильнее.",
			strictFiltersAbove:
				"Уже включено для этой доски или для всего хранилища в «Настройки → Поиск», " +
				"поэтому здесь выключить нельзя.",
			filterTypeGlobalOff: "Скрыто для всех строк поиска в «Настройки → Поиск → Чипы фильтров».",
			instantAnswers: "Мгновенные ответы",
			instantAnswersDesc:
				"Отключить ответы для этой строки поиска. Если ответы отключены для доски или для всего хранилища, здесь они тоже остаются выключенными.",
			instantAnswerOff: "Отключено для этой доски или для всего хранилища.",
			instantAnswersVaultOff: "Мгновенные ответы отключены для всего хранилища в «Настройки → Поиск».",
			button: "Кнопка",
			buttonDesc:
				"Кнопка действия рядом с полем: создать новую заметку или найти в " +
				"интернете то, что введено в поле.",
			buttonNone: "Нет",
			buttonNewNote: "Новая заметка",
			buttonSearchOnline: "Искать в интернете",
			seamless: "Без рамки",
			seamlessDesc:
				"Убрать рамку карточки — границу, фон и строку заголовка, — чтобы " +
				"она выглядела как отдельная строка поиска на доске.",
			sizeNote:
				"Толщина поля равна высоте карточки — потяните край карточки в " +
				"режиме расстановки, чтобы сделать строку крупнее или тоньше.",
		},
		tiles: {
			heading: "Кнопки",
			sizing: "Размер кнопок",
			sizingDesc:
				"Заполняют ли кнопки всю карточку — все они видны при любом размере " +
				"карточки и растут и уменьшаются вместе с ней — или сохраняют " +
				"фиксированный размер в пикселях, и тогда слишком маленькая карточка " +
				"прокручивается. Кнопки, заполняющие карточку, перестают " +
				"уменьшаться, когда становятся слишком мелкими для использования, " +
				"в любую сторону, а карточка, в которую они при таком размере не " +
				"помещаются, тоже прокручивается. Карточки, созданные до появления " +
				"этой настройки, остаются на фиксированном размере, пока вы не " +
				"переключите их; у каждого варианта свои размеры, поэтому " +
				"возвращение назад восстанавливает прежние.",
			sizingScale: "Заполнять карточку",
			sizingFixed: "Фиксированный размер (устаревший)",
			across: "Кнопок в ряду",
			acrossDesc:
				"Сколько кнопок помещается по ширине карточки, а значит, и какой " +
				"ширины одна кнопка: доля карточки, но не меньше минимального " +
				"размера кнопки. Высота определяется так же — ряды делят между " +
				"собой всю высоту карточки, — поэтому у более низкой карточки " +
				"кнопки становятся ниже, а не прячутся. Кнопку по-прежнему можно " +
				"сделать шире или выше на две-три клетки, потянув её правый " +
				"нижний угол в режиме расстановки, — или на полклетки, так как " +
				"сетка допускает половинные шаги в обоих направлениях.",
			minSize: "Минимальный размер кнопки",
			minSizeDesc:
				"Насколько мала может стать целая кнопка (в пикселях), прежде чем " +
				"карточка начнёт прокручиваться, а не уменьшать кнопки дальше; " +
				"кнопка в полклетки останавливается на половине этого значения. " +
				"По умолчанию значение небольшое, чтобы кнопки умещались и не " +
				"появлялась полоса прокрутки; увеличьте его, чтобы кнопки " +
				"оставались удобными в карточке, которую вы часто делаете " +
				"маленькой, — тогда карточка прокручивается, когда они не помещаются.",
		},
		links: {
			heading: "Ссылки",
			autoShift: "Автосдвиг плиток (бета)",
			autoShiftDesc:
				"Если включено, плитки расталкивают друг друга при перетаскивании " +
				"(как виджеты на телефоне). По умолчанию выключено — плитки " +
				"размещаются свободно и могут перекрываться.",
			labelPlaceholder: "Подпись",
			iconPlaceholder: "Значок",
			pickCommand: "Выбрать команду…",
			targetUrl: "Цель (URL)",
			targetNote: "Цель (путь к заметке)",
			targetFolder: "Цель (путь к папке)",
			folderTarget: "Открытие кнопки-папки",
			folderTargetDesc:
				"В обозревателе папок Hearth или в собственном проводнике файлов " +
				"Obsidian на боковой панели.",
			moveUp: "Переместить вверх",
			moveDown: "Переместить вниз",
			removeLink: "Удалить ссылку",
			addLink: "Добавить ссылку",
			addCommand: "Добавить команду",
			buttonSize: "Размер кнопки",
			buttonSizeDesc:
				"Размер кнопок по умолчанию. Чтобы изменить размер одной кнопки, потяните её " +
				"правый нижний угол в режиме расстановки.",
		},
		templater: {
			missing: "Templater не включён",
			missingDesc:
				"Эта карточка создаёт заметки через плагин Templater — установите " +
				"и включите его, и эти плитки заработают. Больше ничего менять " +
				"пока не нужно.",
			autoShift: "Автосдвиг плиток (бета)",
			autoShiftDesc:
				"Если включено, плитки расталкивают друг друга при перетаскивании " +
				"(как виджеты на телефоне). По умолчанию выключено — плитки " +
				"размещаются свободно и могут перекрываться.",
			buttonSize: "Размер кнопки",
			buttonSizeDesc:
				"Размер плиток по умолчанию. Чтобы изменить размер отдельной плитки, " +
				"потяните её правый нижний угол.",
			heading: "Шаблоны",
			labelPlaceholder: "Подпись",
			pickTemplate: "Выбрать шаблон…",
			pickTemplateTooltip: "Выберите шаблон Templater, который запускает эта плитка",
			pickFolderTooltip:
				"Выберите папку для новой заметки. Корень хранилища означает «туда, " +
				"куда Obsidian кладёт новые заметки».",
			filenamePlaceholder: "Имя файла",
			filenameTooltip:
				"Название новой заметки без расширения. Подставляются {{date}}, {{date:FMT}}, " +
				"{{time}}, {{time:FMT}} и {{prompt}}. Оставьте пустым, чтобы " +
				"название выбрал Templater.",
			openOn: "Открывает новую заметку — нажмите, чтобы вместо этого убирать её молча",
			openOff: "Молча убирает новую заметку — нажмите, чтобы вместо этого открывать её",
			removeTile: "Удалить плитку",
			addTile: "Добавить шаблон",
			tokensHelp:
				"В именах файлов можно использовать {{date}}, {{date:YYYY-MM}}, {{time}}, {{time:HH-mm}} " +
				"и {{prompt}} — он перед созданием заметки спросит у вас остальную часть " +
				"названия. Всё внутри самого шаблона — <% tp.* %>, ваши пользовательские " +
				"скрипты, tp.system.prompt() — относится к Templater и выполняется " +
				"точно так же, как при запуске командой Templater.",
			tokensHelpScoped: (folder: string) =>
				`Выбор показывает шаблоны из папки «${folder}» — собственной папки шаблонов Templater. ` +
				"В именах файлов можно использовать {{date}}, {{date:YYYY-MM}}, {{time}}, " +
				"{{time:HH-mm}} и {{prompt}} — он перед созданием заметки спросит у вас " +
				"остальную часть названия. Всё внутри самого шаблона — " +
				"<% tp.* %>, ваши пользовательские скрипты, tp.system.prompt() — относится к Templater " +
				"и выполняется точно так же, как при запуске командой Templater.",
		},
		tasks: {
			tabs: {
				heading: "Ряды вкладок",
				headingDesc:
					"Ряды вкладок над задачами. Каждый ряд отбирает из того, что оставили ряды " +
					"выше: в первом выберите проект, во втором — приоритет внутри этого " +
					"проекта. Выбор запоминается только на этот сеанс; " +
					"переключение вкладки ничего не меняет в хранилище.",
				add: "Добавить ряд",
				addDesc: (count: number) => `В карточке может быть до ${count} ${plural(count, "ряда", "рядов", "рядов")}.`,
				empty: "Рядов вкладок нет. Карточка показывает задачи как есть.",
				untitled: (n: number) => `Ряд ${n}`,
				facet: "Вкладки строятся по",
				facetDesc:
					"Что читает каждая вкладка этого ряда. В автоматическом режиме вкладку получают только значения, " +
					"которые есть у задач карточки; фиксированный ряд показывает ровно перечисленные значения, даже если совпадений нет.",
				mode: "Какие вкладки",
				modeDesc: "Все значения, которые есть у задач, или только перечисленные — в вашем порядке.",
				modeAuto: "Все найденные значения",
				modeFixed: "Только перечисленные значения",
				values: "Значения",
				valuesDesc: "Через запятую, в порядке вкладок. Для тегов # в начале необязателен.",
				valuesPlaceholder: "работа, дом, свой-проект",
				label: "Подпись ряда",
				labelDesc: "Показывается перед вкладками. Если пусто — только значок ряда.",
				labelPlaceholder: "Проект",
				other: "Добавить вкладку «Прочее»",
				otherDesc: "Последняя вкладка с задачами, не подошедшими ни к одной вкладке ряда.",
				all: "Добавить вкладку «Все»",
				allDesc: "Первая вкладка, отменяющая выбор в этом ряду. Рекомендуется.",
				remove: "Удалить ряд",
				moveUp: "Переместить вверх",
				moveDown: "Переместить вниз",
				unsupported: (facet: string) => `В этом источнике нет данных для вкладок («${facet}»).`,
				layoutNote:
					"Ряды вкладок показываются в раскладках «список» и «доска». Матрица использует " +
					"собственные приоритеты и не учитывает их.",
				tuiHelp: "t  ряды вкладок",
			},
			source: "Источник",
			sourceDesc:
				"Флажки Markdown работают везде. TaskNotes читает заметки-задачи этого " +
				"плагина через свойства (имена полей настраиваются в «Настройки → " +
				"Hearth», так как у TaskNotes нет API, через который другие плагины " +
				"могли бы к нему обращаться). Kanban читает одну заметку-доску плагина Kanban, " +
				"по колонке на заголовок. Плагин Tasks читает собственные задачи " +
				"этого плагина — его статусы и формат задач — и Hearth рисует их, " +
				"сохраняя переключение, правку и создание так, как это делает плагин.",
			sourceCheckbox: "Флажки Markdown",
			sourceTaskNotes: "Плагин TaskNotes",
			sourceKanban: "Плагин Kanban",
			sourceObsidianTasks: "Плагин Tasks",
			tasksQuery: "Запрос Tasks",
			tasksQueryDesc:
				"Дополнительные инструкции Tasks, добавляемые после строк области, " +
				"выполнения и числа задач выше, — на собственном языке запросов " +
				"плагина Tasks (например, «sort by due»). Оставьте пустым, чтобы " +
				"использовать значения карточки по умолчанию.",
			tasksQueryPlaceholder: "например, sort by due",
			tasksDestination: "Новые задачи попадают в",
			tasksDestinationDesc:
				"Куда диалог создания плагина Tasks помещает новую задачу: в " +
				"сегодняшнюю ежедневную заметку (создаётся, если её нет) или в одну " +
				"определённую заметку.",
			tasksDestinationDaily: "Сегодняшняя ежедневная заметка",
			tasksDestinationNote: "Определённая заметка",
			tasksDestinationNoteDesc: "Заметка, в конец которой добавляются новые задачи.",
			tasksDestinationNotePlaceholder: "например, Notes/Tasks.md",
			pickNote: "Выбрать заметку",
			kanbanBoard: "Заметка-доска",
			kanbanBoardDesc:
				"Доска плагина Kanban, которую нужно читать. Оставьте пустым, чтобы " +
				"автоматически взять первую заметку в области со свойством " +
				"«kanban-plugin».",
			kanbanBoardPlaceholder: "Определять автоматически",
			pickBoard: "Выбрать доску Kanban",
			kanbanExtended: "Даты и приоритеты",
			kanbanExtendedDesc:
				"Читать даты, приоритет и отметки повтора, записанные в каждой карточке " +
				"(совместимо с плагином obsidian-tasks), чтобы они показывались " +
				"индикаторами, сортировали список и правились прямо в карточке. Если " +
				"выключить, карточки читаются как обычный текст.",
			checkboxExtended: "Даты и приоритеты",
			checkboxExtendedDesc:
				"Читать даты, приоритет и отметки повтора, записанные в строке каждого " +
				"флажка (совместимо с плагином obsidian-tasks), чтобы они показывались " +
				"индикаторами, сортировали список и правились из контекстного " +
				"меню элемента. Если выключить, флажки читаются как обычный текст.",
			checkboxStatuses: "Состояния задач (колонки доски)",
			checkboxStatusesDesc:
				"Состояния флажков, показываемые колонками на доске Kanban, по одному в " +
				"строке в виде «[символ] Название» — символ это знак внутри «- [ ]». " +
				"Добавьте «(done)», чтобы пометить состояние как завершённое. " +
				"Перетаскивание карточки в колонку записывает её символ. Оставьте " +
				"пустым, чтобы использовать набор по умолчанию (К выполнению, В работе, Готово).",
			quickView: "Быстрый просмотр по щелчку",
			quickViewDesc:
				"Щелчок по задаче открывает компактное окошко — с её свойствами и " +
				"описанием, которые правятся на месте, и кнопками открытия полной " +
				"заметки или удаления задачи — вместо немедленного открытия " +
				"заметки. Если выключить, щелчок открывает заметку.",
			convertTemplate: "Шаблон заметки",
			convertTemplateDesc:
				"Заметка создаётся из этого шаблона. Шаблон Templater выполняется " +
				"через Templater, если он установлен; иначе подставляются {{title}}, {{date}} и " +
				"{{time}}. Оставьте пустым, чтобы создавать пустую заметку.",
			convertTemplatePlaceholder: "например, Templates/Task.md",
			pickTemplate: "Выбрать заметку-шаблон",
			convertScrape: "Переносить метаданные в свойства",
			convertScrapeDesc:
				"При превращении карточки в заметку переносить её даты, приоритет и " +
				"отметки повтора в YAML-свойства новой заметки, а не оставлять " +
				"эмодзи-маркеры в ссылке на доске.",
			newTaskAsNote: "Новые задачи как заметки",
			newTaskAsNoteDesc:
				"Сразу создавать каждую новую карточку отдельной заметкой (ссылкой на " +
				"доске), а не строкой с флажком — с учётом параметров папки, шаблона и " +
				"свойств из раздела «Заметки из задач», как при превращении в заметку.",
			layout: "Раскладка",
			layoutDesc:
				"Список или доска Kanban, сгруппированная по статусам. На доске " +
				"перетаскивайте карточки между колонками, перетаскивайте заголовки " +
				"колонок, чтобы менять их порядок, скрывайте колонку значком глаза, " +
				"а значком галочки включайте автозавершение карточек. " +
				"Щёлкните карточку правой кнопкой, чтобы превратить её в отдельную заметку. В матрице Эйзенхауэра перетаскивайте задачи между квадрантами, чтобы менять их приоритет.",
			layoutDescReadonly:
				"Список, доска Kanban, сгруппированная по статусам плагина Tasks, или " +
				"матрица Эйзенхауэра по приоритету. Доска и матрица группируют " +
				"задачи плагина, но остаются только для чтения — перетаскивание между " +
				"статусами или квадрантами переписало бы строку в обход плагина, — " +
				"а список отмечает, правит и создаёт задачи через сам плагин.",
			layoutList: "Список",
			layoutKanban: "Доска Kanban",
			layoutMatrix: "Матрица Эйзенхауэра",
			matrixLayout: "Расположение креста",
			matrixUrgency: "Срочность идёт",
			matrixUrgencyDesc: "Какая ось отличает срочное от несрочного; важность занимает другую.",
			matrixUrgencyColumns: "Вдоль (по колонкам)",
			matrixUrgencyRows: "Вниз (по строкам)",
			matrixUrgentSide: "Сторона срочных",
			matrixImportantSide: "Сторона важных",
			matrixSideLeft: "Слева",
			matrixSideRight: "Справа",
			matrixSideTop: "Сверху",
			matrixSideBottom: "Снизу",
			matrixNames: "Названия осей",
			matrixNamesDesc: "Как в карточке называются концы осей и полоса неразобранного. Если пусто, используется встроенное название.",
			matrixAxisName: {
				urgent: "Срочно",
				notUrgent: "Не срочно",
				important: "Важно",
				notImportant: "Не важно",
				unsorted: "Полоса неразобранного",
			},
			matrixQuadrants: "Квадранты",
			matrixQuadrantsDesc:
				"Название каждого квадранта и приоритеты, по которым задача в него " +
				"попадает. Название можно также изменить в карточке двойным щелчком.",
			matrixName: "Название",
			matrixHeading: "Матрица Эйзенхауэра",
			matrixDesc:
				"Как задачи попадают в четыре квадранта и как называются оси и " +
				"квадранты.",
			matrixUrgencyFrom: "Срочность определяется по",
			matrixUrgencyFromDesc:
				"Приоритет — каждый квадрант содержит группу приоритетов (классическая " +
				"матрица). Срок — задача срочная, когда её срок близок, а " +
				"квадранты совмещают это с важностью.",
			matrixUrgencyFromPriority: "Приоритету",
			matrixUrgencyFromDeadline: "Сроку",
			matrixUrgentWithin: "Срочно в пределах (дней)",
			matrixUrgentWithinDesc:
				"Задача срочная, когда её срок — дата срока, а если её нет, запланированная " +
				"дата — сегодня, уже прошёл или наступит не позже чем через " +
				"столько дней. Задачи без обеих дат не срочные.",
			matrixDeadlineNote:
				"Когда срочность берётся из сроков, матрица только для чтения: место задачи " +
				"следует из её даты и приоритета, и при перетаскивании их пришлось бы выдумывать. " +
				"Чтобы изменить их, нажмите на задачу.",
			matrixImportance: "Важность",
			matrixImportanceDesc:
				"Какие приоритеты считаются важными. Задачи с приоритетом вне обеих групп " +
				"остаются в полосе неразобранных.",
			matrixImportant: "Важно",
			matrixNotImportant: "Не важно",
			matrixQuadrantsDescDeadline:
				"Название и цвет каждого квадранта. Какие задачи в него попадают, следует из " +
				"групп приоритетов выше и срока.",
			matrixQuadrant: {
				do: "Сделать — срочно и важно",
				schedule: "Запланировать — важно, не срочно",
				delegate: "Делегировать — срочно, не важно",
				eliminate: "Исключить — ни то ни другое",
			},
			matrixQuadrantWrites: (priority: string) => `Брошенная сюда задача получает приоритет: ${priority}.`,
			matrixQuadrantEmpty: "Приоритет не выбран — этот квадрант остаётся пустым и не принимает задачи.",
			matrixChipElsewhere: (quadrant: string) => `Сейчас в квадранте «${quadrant}» — нажмите, чтобы переместить сюда`,
			matrixShowUnsorted: "Показывать неразобранные задачи",
			matrixShowUnsortedDesc:
				"Полоса под матрицей с задачами, которые не попали ни в один квадрант. " +
				"Если бросить на неё задачу, её приоритет сбрасывается.",
			matrixReset: "Сбросить матрицу к значениям по умолчанию",
			matrixQuadrantColour: "Цвет",
			matrixQuadrantColourDesc: "Цвет этого квадранта на карточке. Если пусто — как в теме.",
			matrixQuadrantColourReset: "Вернуть цвет темы",
			noteFromTask: "Заметки из задач",
			noteFromTaskDesc:
				"Что создают кнопка задачи «Создать заметку» и пункт контекстного меню " +
				"«Превратить в заметку»: заметку с названием задачи в этой папке по " +
				"этому шаблону. Задача становится ссылкой на неё.",
			convertFolder: "Папка",
			convertFolderDesc:
				"Где создаётся заметка; отсутствующая папка создаётся. Оставьте пустым, " +
				"чтобы использовать место для новых заметок, заданное в Obsidian по умолчанию.",
			convertFolderPlaceholder: "например, Projects/Tasks",
			pickFolder: "Выбрать папку",
			display: "Отображение",
			kanbanColumns: "Колонки Kanban",
			kanbanHidden: (columns: string) => `Скрыто: ${columns}`,
			kanbanDoneColumns: (columns: string) => `Автозавершение: ${columns}`,
			kanbanCustomOrder: "Задан свой порядок колонок.",
			showAll: "Показать все",
			resetColumns: "Сбросить порядок, видимость и колонки выполненных",
			doneStatuses: "Статусы, считающиеся завершёнными",
			doneStatusesDesc:
				"Источник TaskNotes: какие значения статуса считаются завершёнными (скрыты, " +
				"пока не включено «Показывать выполненные», а когда показаны — зачёркнуты), по одному в " +
				"строке. Оставьте пустым, чтобы использовать только значение выполненной задачи из «Настройки → Hearth». " +
				"Добавьте, например, «canceled», чтобы отменённые задачи тоже считались завершёнными.",
			doneStatusesPlaceholder: "done\ncanceled",
			fields: "Поля",
			fieldsFollowGlobal:
				"Используются поля из «Настройки → Hearth → Интеграции». Включите, " +
				"чтобы задать этой карточке свои.",
			fieldsOwnDesc:
				"Этот источник не следует общему для хранилища списку TaskNotes. Включите, " +
				"чтобы задать этой карточке свои поля, начав с того, что " +
				"карточка показывала всегда.",
			fieldsCustomize: "Настроить…",
			fieldBroken: "Не удалось показать это поле",
			fieldsTitle: "Поля задачи",
			fieldsHint:
				"Всё, что показывает задача, по порядку. Поле определяете вы сами: " +
				"назовите его, выберите, как оно рисуется, и задайте ключи, из которых оно читает.",
			fieldsEmpty: "Полей пока нет — задачи показывают только текст.",
			fieldsNone: "Нет — задачи показывают только текст.",
			fieldsApplyClose: "Применить и закрыть",
			fieldsApplyDesc: "Применить, не закрывая, чтобы продолжить настройку.",
			fieldsReset: "Удалить все поля",
			fieldUnnamed: "Поле без названия",
			fieldDefaultName: (n: number) => `Поле ${n}`,
			fieldAdd: "Добавить поле",
			fieldEdit: "Изменить поле",
			fieldRemove: "Удалить поле",
			fieldMoveUp: "Переместить вверх",
			fieldMoveDown: "Переместить вниз",
			fieldExpand: "Развернуть",
			fieldCollapse: "Свернуть",
			fieldName: "Название",
			fieldNameDesc: "Как называется это поле. В задачах показывается, только если включить ниже.",
			fieldNamePlaceholder: "например, Приоритет",
			fieldShowName: "Показывать название в задачах",
			fieldShowNameDesc: "Ставить перед каждым значением название поля («Приоритет: Срочно»).",
			fieldDisplay: "Отображение",
			fieldDisplayDesc:
				"Как рисуются значения этого поля. Последние два вида ничего не показывают в " +
				"задаче, а окрашивают всю строку или карточку, и использовать их " +
				"может только одно поле. «Цветная точка с подписью» — собственная форма " +
				"приоритета, она доступна полям, которые его читают. Описание всегда " +
				"выводится отдельным блоком вложенных пунктов.",
			fieldAmbientTaken: (name: string) =>
				`Оттенок и свечение уже заняты полем «${name}». У задачи один фон ` +
				`и одно кольцо, поэтому занять их может только одно поле.`,
			fieldAmbientIgnored: (name: string) =>
				`Это поле ничего не окрашивает: поле «${name}» уже задаёт оттенок или кольцо задачи, ` +
				`а такое может только одно поле. Выберите одному из них другое отображение.`,
			fieldStyles: {
				pill: "Плашка",
				dot: "Цветная точка",
				dotlabel: "Цветная точка с подписью",
				text: "Обычный текст",
				hue: "Оттенок всей задачи",
				glow: "Свечение вокруг задачи",
				hidden: "Скрыто",
			},
			fieldOpacity: "Интенсивность",
			fieldOpacityDesc:
				"Насколько сильно накладывается цвет. Используется только цвет значения — " +
				"значение без цвета оставляет задачу как есть.",
			fieldKeys: "Ключи",
			fieldKeysDesc:
				"Откуда это поле читает данные. Каждый ключ, у которого есть значение, " +
				"показывает его, поэтому поле может собрать несколько метаданных под одним названием.",
			fieldKeysEmpty: "Ключей пока нет — это поле ничего не показывает.",
			fieldNoKeys: "Нет ключей",
			fieldAddKey: "Добавить ключ",
			fieldAddKeyDesc:
				"Собственные значения Hearth дают приоритет строки с флажком, колонку доски " +
				"и разобранные даты; свойство читает всё, что есть в ваших свойствах.",
			fieldAddBuiltin: "Что читает Hearth",
			fieldAddProperty: "Свойство заметки",
			fieldAddKeyTyped: "Введите название свойства…",
			fieldAddKeyPlaceholder: "Название свойства",
			fieldRemoveKey: "Удалить ключ",
			fieldPickProperty: "Свойства, найденные в ваших заметках",
			fieldPickBuiltin: "Значения, которые Hearth разбирает сам",
			fieldKeyAlreadyAdded: (key: string) => `«${key}» уже есть среди ключей этого поля.`,
			fieldMapValues: "Значения и цвета",
			fieldMappedValues: (n: number) => `Сопоставлено значений: ${n}`,
			fieldNoMappings: "Значения показываются как есть",
			fieldMapHint:
				"Показывайте для каждого значения более удобную подпись и цвет. Значения, " +
				"которые вы не сопоставили, всё равно показываются — как они есть.",
			fieldMapEmpty: "Значения пока не сопоставлены.",
			fieldEmptyTitle: "Если пусто",
			fieldEmptyDesc:
				"Показывается, когда у задачи нет значения для этого ключа, — например, чип «Обычный» " +
				"у приоритета, который никто не задал. Только если всё поле ничего не вывело.",
			fieldEmptyPlaceholder: "Подпись, например «Обычный»",
			fieldDateKey: "Показывается как дата",
			fieldIsDate: "Считать датой",
			fieldIsDateDesc:
				"Показывать это свойство как относительную дату («Завтра»), окрашивать его " +
				"по тому, прошла она, сегодня или впереди, и править через календарь.",
			fieldDateHint:
				"У даты нет фиксированных значений для сопоставления, поэтому она " +
				"окрашивается по своему положению. Подпись необязательна — оставьте её пустой, чтобы показывалась сама дата.",
			fieldDateLabelPlaceholder: "Показывать как (необязательно)",
			dateRelations: {
				"<today": "До сегодняшнего дня",
				today: "Сегодня",
				">today": "После сегодняшнего дня",
			},
			fieldNotMappable:
				"У этого ключа нет отдельных значений для сопоставления — он сохраняет свой формат.",
			fieldMatchPlaceholder: "например, high",
			fieldLabelPlaceholder: "Необязательно",
			fieldValueColumn: "Значение в ваших заметках",
			fieldWhenColumn: "Когда выпадает дата",
			fieldShownColumn: "Показывается в задаче как",
			fieldColorColumn: "Цвет",
			fieldAddMapping: "Добавить значение",
			fieldValuesFound: (n: number) => `Из ваших заметок (${n})`,
			fieldRemoveMapping: "Удалить значение",
			fieldPickValue: "Значения, которые этот ключ принимает в других местах хранилища",
			fieldLineValuesHint:
				"Эти значения читаются из строк задач — введите их, чтобы сопоставить подпись или цвет.",
			fieldColor: "Цвет",
			fieldColorCustom: "Свой цвет",
			fieldColorClear: "Без цвета",
			colorNames: {
				"--color-red": "Красный",
				"--color-orange": "Оранжевый",
				"--color-yellow": "Жёлтый",
				"--color-green": "Зелёный",
				"--color-cyan": "Голубой",
				"--color-blue": "Синий",
				"--color-purple": "Фиолетовый",
				"--color-pink": "Розовый",
			},
			sourceNames: {
				status: "Статус (TaskNotes)",
				column: "Колонка доски (Kanban)",
				priority: "Приоритет",
				start: "Дата начала",
				scheduled: "Запланированная дата",
				due: "Срок",
				doneDate: "Дата выполнения",
				description: "Описание",
				note: "Заметка",
				tags: "Теги",
				id: "Идентификатор задачи",
				dependsOn: "Зависит от",
				onCompletion: "По завершении",
				createdDate: "Создана",
				cancelledDate: "Отменена",
				recurrence: "Повторение",
			},
			showCompleted: "Показывать выполненные",
			showCompletedKanbanDesc:
				"Выполненные задачи всегда показываются в колонке «Готово» на доске Kanban.",
			maxTasks: "Максимум показываемых задач",
			maxTasksDesc: "Сортировка по сроку (сначала просроченные и ближайшие), затем по файлу.",
			folders: "Папки",
			scope: "Область",
			scopeAll: "Всё хранилище",
			scopeWhitelist: "Только эти папки",
			scopeBlacklist: "Везде, кроме этих папок",
			foldersDesc: "Один путь к папке в строке.",
		},
		favorites: {
			display: "Отображение",
			displayDesc: "Компактный список строк или сетка плиток со значком над названием.",
			displayList: "Список",
			displayTiles: "Плитки",
			titleAdvanced: "Дополнительно",
			titleAdvancedDesc:
				"Называть заметки по свойству frontmatter, а не по имени файла — по " +
				"псевдонимам или по заголовку, который хранится в вашем хранилище для " +
				"этой цели. Заметки без него остаются под именем файла. Если выключено, " +
				"показываются имена файлов.",
			titleProperty: "Заголовок из свойства",
			titlePropertyDesc:
				"Свойство, первая непустая запись которого становится названием заметки. " +
				"Регистр в названиях не учитывается; заметка без него показывается под " +
				"именем файла.",
			titlePropertyPlaceholder: "aliases",
			heading: "Избранное",
			headingDesc: "Заметки, которые показывают все карточки избранного.",
			ownList: "Отдельный список для этой карточки",
			ownListOn:
				"Карточка показывает собственные заметки и не использует общий список хранилища. Выключите, чтобы снова следовать избранному хранилища — список ниже будет удалён.",
			ownListOff:
				"Карточка следует общему избранному хранилища, как и все остальные карточки избранного. Включите, чтобы дать ей собственный список — он начнётся с того, что она показывает сейчас.",
			moveUp: "Выше",
			moveDown: "Ниже",
			remove: "Удалить",
			addFavorite: "Добавить в избранное",
		},
		clock: {
			style: "Стиль",
			styleDigital: "Цифровые",
			styleAnalog: "Стрелочные",
			styleStacked: "В столбик",
			styleFlip: "Перекидные",
			styleRing: "Кольца",
			styleShapes: "Фигуры (Expressive)",
			styleOrbit: "Орбита (Expressive)",
			styleExpressiveDesc: "Дизайн Expressive (вкладка «Стиль») добавляет циферблаты «Фигуры» и «Орбита».",
			styleFallbackDesc: (face: string) =>
				`Этот циферблат входит в дизайн Expressive (вкладка «Стиль»); классическая карточка вместо него рисует вариант: ${face}.`,
			hourFormat: "Формат времени",
			hourFormatAuto: "Автоматически (по региону)",
			hourFormat12: "12-часовой",
			hourFormat24: "24-часовой",
			showSeconds: "Показывать секунды",
			showGreeting: "Показывать приветствие",
			playful: "Шутливые приветствия",
			playfulDesc: "Дерзкие случайные приветствия вместо обычных.",
			greetingOverride: "Своё приветствие",
			greetingOverrideDesc: "Оставьте пустым для автоматического приветствия.",
			date: "Дата",
			dateFull: "День недели, число месяц",
			dateLong: "День недели, число месяц год",
			dateShort: "Короткая (по региону)",
			dateIso: "ISO (2026-06-29)",
			dateWeekday: "Только день недели",
			dateCustom: "Свой формат…",
			dateNone: "Скрыта",
			customFormat: "Свой формат даты",
			customFormatDesc: "Формат moment.js, например ddd D MMM или YYYY/MM/DD.",
			customFormatPlaceholder: "ddd D MMM",
		},
		countdown: {
			label: "Подпись",
			labelDesc: "Показывается над отсчётом, по центру. Оставьте пустым, если не нужна, — заголовок в шапке карточки задаётся отдельно.",
			labelPlaceholder: "День рождения Лауры",
			target: "Дата и время",
			targetDesc: "Отсчёт идёт до этого момента по местному времени устройства.",
			clearTarget: "Очистить",
			clearTargetDesc: "Убрать дату и показать пустое состояние карточки.",
			style: "Стиль",
			styleDesc: "Вокруг чего строится карточка: число, ряд блоков с единицами, лист календаря с датой или одна строка.",
			styleBig: "Крупное число",
			styleBlocks: "Блоки",
			styleCalendar: "Лист календаря",
			styleMinimal: "Одна строка",
			format: "Показывать",
			formatDesc: "Насколько подробно расписано оставшееся время. Секундам нужна анимация, поэтому на уровнях производительности «Сокращённый» и «Минимальный» они скрываются.",
			formatAuto: "Самую крупную единицу (9 месяцев, 14 дней, 10 часов)",
			formatMonthsDays: "Месяцы и дни",
			formatDaysHours: "Дни и часы",
			formatDaysHoursMinutes: "Дни, часы и минуты",
			formatFull: "Дни, часы, минуты и секунды",
			showTarget: "Показывать дату события",
			clickSwitch: "Менять формат по нажатию",
			clickSwitchDesc: "Нажатие на карточку перебирает пять форматов. Настройка карточки при этом не меняется, а выбор сбрасывается при пересборке доски.",
		},
		calculator: {
			angleUnit: "Единица измерения углов",
			angleUnitDesc: "Единица, которую по умолчанию используют тригонометрические функции вроде sin и cos.",
			degrees: "Градусы",
			radians: "Радианы",
			keypad: "Клавиатура",
			keypadDesc:
				"Показывать на карточке экранную клавиатуру: простую (цифры и операции) или инженерную (добавляет функции, степени и константы).",
			keypadNone: "Скрыта",
			keypadBasic: "Простая",
			keypadScientific: "Инженерная",
			separator: "Формат чисел",
			separatorDesc: "Десятичный разделитель в результатах этой карточки и для десятичной клавиши на клавиатуре. Если не выбрать его здесь, берётся из «Настройки → Строка поиска».",
			separatorDot: "1,234.5 (точка)",
			separatorComma: "1 234,5 (запятая)",
		},
		dataview: {
			language: "Тип запроса",
			languageDesc:
				"Язык запросов Dataview (TABLE / LIST / TASK) или код DataviewJS.",
			languageDql: "Запрос Dataview (DQL)",
			languageJs: "DataviewJS",
			query: "Запрос",
			queryDqlDesc:
				"Запрос Dataview точно в том виде, как внутри блока кода ```dataview " +
				"(без ограждающих строк). Выполняется без «текущей заметки», поэтому " +
				"глобальные запросы работают полностью, а запросам с this.file не к " +
				"чему обращаться.",
			queryJsDesc:
				"Код DataviewJS, как внутри блока ```dataviewjs (без ограждающих строк). " +
				"API dv доступен. Выполняет произвольный JavaScript — используйте только код, которому доверяете.",
			queryDqlPlaceholder:
				'TABLE file.mtime AS "Modified" FROM #project SORT file.mtime DESC',
			queryJsPlaceholder: "dv.list(dv.pages('#project').file.link)",
		},
		datacore: {
			language: "Тип запроса",
			languageDesc:
				"Запрос Datacore, показанный живым списком, или скрипт Datacore, который сам рисует своё представление.",
			languageQuery: "Запрос Datacore",
			languageJsx: "Скрипт (JSX)",
			languageJs: "Скрипт (JS)",
			languageTsx: "Скрипт (TSX)",
			languageTs: "Скрипт (TS)",
			query: "Запрос",
			queryDesc:
				"Запрос Datacore, например @page and #project. Hearth показывает " +
				"совпадения живым списком ссылок. Выполняется без «текущей заметки», " +
				"поэтому глобальные запросы работают полностью, а запросам, привязанным " +
				"к файлу, не к чему обращаться.",
			queryPlaceholder: "@page and #project",
			script: "Скрипт",
			scriptDesc:
				"Скрипт Datacore, как внутри блока ```datacorejsx (без ограждающих строк). " +
				"API dc доступен, а скрипт возвращает представление для отображения. " +
				"Выполняет произвольный код — используйте только код, которому доверяете.",
			scriptPlaceholder:
				"return function View() {\n\tconst pages = dc.useQuery(\"@page and #project\");\n\treturn <dc.List rows={pages} renderer={(p) => <dc.Link link={p.$link} />} />;\n}",
			pageSize: "Строк на странице",
			pageSizeDesc: "Разбивать созданный список на страницы по стольку строк. 0 показывает все совпадения сразу.",
		},
		git: {
			missing: "Плагин Git не включён",
			missingDesc:
				"Эта карточка — окно в сторонний плагин Git: установите и включите " +
				"его и укажите ему репозиторий, чтобы карточка что-нибудь показала.",
			sections: "Разделы",
			actions: "Кнопки",
			destructive: "Отменить нельзя.",
			removeAction: "Удалить эту кнопку",
			addAction: "Добавить кнопку",
			addActionPlaceholder: "Выбрать…",
			actionStyle: "Стиль кнопок",
			actionStyleDesc: "Одни значки занимают мало места; подписи делают широкую карточку понятнее.",
			actionStyles: {
				icon: "Только значок",
				labelled: "Значок и подпись",
			},
			committing: "Коммиты",
			commitScope: "Что включать в коммит",
			commitScopeDesc:
				"Какие файлы попадают в коммит по кнопкам «Коммит» и «Коммит и синхронизация».",
			commitScopes: {
				smart: "Проиндексированные, если они есть, иначе всё",
				all: "Всё",
				staged: "Только проиндексированные файлы",
			},
			askForMessage: "Запрашивать сообщение",
			askForMessageDesc:
				"Пусть плагин Git каждый раз спрашивает сообщение коммита — так же, как " +
				"его команды «…with specific message».",
			commitMessage: "Сообщение коммита",
			commitMessageDesc:
				"Используется кнопками коммита этой карточки. Оставьте пустым, чтобы " +
				"применять собственный шаблон сообщения плагина Git.",
			commitMessagePlaceholder: "vault backup: {{date}}",
			skipConfirm: "Без подтверждений",
			skipConfirmDesc:
				"Выполнять действия, отбрасывающие изменения, сразу, не спрашивая. " +
				"Отброшенные изменения не восстановить.",
			display: "Отображение",
			changeLimit: "Сколько изменённых файлов показывать",
			changeLimitDesc: "0 выводит все изменённые файлы.",
			showPaths: "Показывать папки",
			showPathsDesc: "Выводить папку изменённого файла под его именем.",
			logLimit: "Сколько коммитов показывать",
			logLimitDesc: "Сколько последних коммитов выводит раздел журнала.",
			refresh: "Перечитывать каждые",
			refreshDesc:
				"Минут между дополнительными чтениями репозитория — помимо обновлений " +
				"самого плагина Git. 0 (по умолчанию) — следовать только его обновлениям, " +
				"а они уже охватывают всё, что делается внутри Obsidian.",
		},
		operon: {
			view: "Вид",
			viewDesc: "Что эта карточка берёт из Operon.",
			viewList: "Список задач",
			viewBoard: "Доска статусов",
			viewAgenda: "Повестка",
			viewTimer: "Таймер",
			scope: "Область",
			scopeDesc:
				"Используйте одну из собственных областей Operon или примените " +
				"фильтры ниже. Что считать просроченным или происходящим сегодня, " +
				"решает Operon, поэтому его области остаются верными, когда " +
				"меняются его правила.",
			scopeQuery: "Свои фильтры",
			scopeNormal: "Все задачи",
			scopeToday: "На сегодня",
			scopeOverdue: "Просрочено",
			scopeRecent: "Недавно тронутые",
			createAs: "Новые задачи",
			createAsDesc:
				"Что Operon создаёт по кнопке «+» на карточке. Вариант Operon по умолчанию " +
				"следует его собственным настройкам; два других выбирают, какую из " +
				"настроенных целей использовать — это полезно, когда одну из них не " +
				"удаётся определить. Куда в итоге попадёт задача, в любом случае решает Operon.",
			createAsDefault: "По умолчанию в Operon",
			createAsInline: "Строкой в заметке",
			createAsFile: "Отдельной заметкой",
			agendaDays: "Дней вперёд",
			agendaDaysDesc: "Сколько дней охватывает повестка, включая сегодня.",
			count: "Сколько задач показывать",
			countDesc: "Наибольшее число задач в списке или в каждом столбце доски.",
			pipelines: "Конвейеры",
			pipelinesDesc: "Ограничить этими конвейерами Operon. Если ничего не выбрано — все.",
			statuses: "Статусы",
			statusesDesc: "Ограничить этими статусами Operon. Если ничего не выбрано — все.",
			priorities: "Приоритеты",
			prioritiesDesc: "Ограничить этими приоритетами Operon. Если ничего не выбрано — все.",
			checkbox: "Завершение",
			checkboxDesc: "Какие состояния завершения включать. По умолчанию — только открытые задачи.",
			checkboxOpen: "Открыта",
			checkboxDone: "Выполнена",
			checkboxCancelled: "Отменена",
			text: "Совпадение с текстом",
			textDesc: "Только задачи, в описании которых есть этот текст.",
			sort: "Сортировка",
			sortDesc:
				"Порядок списка и каждого столбца доски. Открытые задачи всегда " +
				"идут перед завершёнными. Переключатель меняет направление.",
			sortSmart: "Умная (дата, приоритет, возраст)",
			sortDue: "Дата",
			sortPriority: "Приоритет",
			sortCreated: "Создана",
			sortAlpha: "По алфавиту",
			showDue: "Показывать даты",
			showPriority: "Показывать приоритет",
			showStatus: "Показывать статус",
			showRecurrence: "Показывать значок повторения",
			showTracker: "Показывать значок идущего таймера",
			showPinned: "Показывать значок закрепления",
			showFile: "Показывать название заметки",
			noOptions: "Чтобы загрузить эти варианты, сначала добавьте на доску карточку Operon",
		},
		clip: {
			name: "Название заметки",
			nameDesc: "Название новой заметки. В каждом поле здесь можно использовать {{variables}}.",
			folder: "Папка",
			folderDesc: "Куда попадают новые заметки. Переменные работают и здесь, например Clippings/{{feed}}. Пусто — корень хранилища.",
			folderPlaceholder: "Корень хранилища",
			pickFolder: "Выбрать папку",
			properties: "Свойства",
			propertiesDesc: "Каждое значение — шаблон. Свойство, которое получилось пустым, в заметку не попадает.",
			propertyName: "Название",
			propertyValue: "Значение, например {{title}}",
			addProperty: "Добавить свойство",
			removeProperty: "Удалить свойство",
			resetProperties: "Вернуть свойства по умолчанию",
			types: {
				text: "Текст",
				list: "Список",
				number: "Число",
				checkbox: "Флажок",
				date: "Дата",
				datetime: "Дата и время",
			},
			body: "Содержимое заметки",
			bodyDesc: "Основной текст заметки.",
			resetBody: "Вернуть содержимое по умолчанию",
			template: "Заметка-шаблон",
			templateDesc: "Необязательно. Её текст открывает тело заметки, а переменные в нём подставляются так же.",
			pickTemplate: "Выбрать заметку-шаблон",
			clearTemplate: "Убрать шаблон",
			linkKey: "Свойство ссылки",
			linkKeyDesc:
				"Запоминает, из чего создана заметка, чтобы тот же элемент открывал свою заметку, а не создавал новую. Пусто: всегда создавать новую заметку.",
			variables: "Переменные",
			variablesHint: "Нажмите на переменную, чтобы вставить её туда, где стоит курсор.",
			filters: "Фильтры",
			filtersHint:
				"Добавляйте фильтры после переменной через |, например {{published|date:\"D MMMM YYYY\"}} или {{title|lower|truncate:40}}.",
			vars: {
				title: "Заголовок",
				date: "День, когда это происходит",
				start: "Когда начинается",
				end: "Когда заканчивается",
				location: "Где происходит",
				description: "Описание",
				url: "Ссылка",
				calendar: "Название календаря",
				uid: "Идентификатор события",
				link: "Веб-адрес записи",
				content: "Полный текст в формате Markdown",
				html: "Полный текст в том виде, как его прислала лента (HTML)",
				excerpt: "Краткое изложение простым текстом",
				published: "Когда опубликовано",
				author: "Кто написал",
				feed: "Название ленты",
				feedUrl: "Адрес ленты",
				categories: "Категории списком",
				image: "Адрес картинки",
				id: "Идентификатор записи в ленте",
				today: "Сегодняшняя дата",
				now: "Текущие дата и время",
			},
			filterDocs: {
				date: { syntax: "date:\"YYYY-MM-DD\"", desc: "Отформатировать дату (обозначения moment.js)" },
				lower: { syntax: "lower", desc: "строчные буквы" },
				upper: { syntax: "upper", desc: "ПРОПИСНЫЕ БУКВЫ" },
				title: { syntax: "title", desc: "Каждое Слово С Заглавной" },
				capitalize: { syntax: "capitalize", desc: "Первая буква заглавная" },
				trim: { syntax: "trim", desc: "Убрать пробелы по краям" },
				truncate: { syntax: "truncate:80", desc: "Обрезать до длины с …" },
				replace: { syntax: "replace:\"a\",\"b\"", desc: "Заменить каждое a на b" },
				default: { syntax: "default:\"text\"", desc: "Подставить это, если значение пусто" },
				split: { syntax: "split:\",\"", desc: "Превратить текст в список" },
				join: { syntax: "join:\", \"", desc: "Превратить список в текст" },
				first: { syntax: "first", desc: "Первый элемент списка" },
				last: { syntax: "last", desc: "Последний элемент списка" },
				list: { syntax: "list", desc: "Маркированный список Markdown" },
				wikilink: { syntax: "wikilink", desc: "Сделать каждый элемент ссылкой [[Link]]" },
				link: { syntax: "link:\"label\"", desc: "Ссылка Markdown на адрес" },
				blockquote: { syntax: "blockquote", desc: "Процитировать каждую строку с >" },
				safe_name: { syntax: "safe_name", desc: "Убрать символы, недопустимые в имени файла" },
			},
			preview: "Предпросмотр",
			previewOf: (name: string) => `Заполнено по: «${name}».`,
			previewSample: "Заполнено по вымышленному примеру.",
			previewTemplate: (path: string) => `(сначала текст из ${path})`,
			copied: (text: string) => `Скопировано: ${text}`,
			sampleEvent: {
				title: "Старт проекта",
				location: "Переговорная 4",
				description: "Повестка: цели, ответственные, первая веха.",
				calendar: "Работа",
			},
			sampleEntry: {
				title: "Недельная сводка №42",
				feed: "Пример рассылки",
				author: "Анна Иванова",
				content: "На этой неделе: три материала, которые стоит прочесть, и один, который можно пропустить.",
			},
		},
		rss: {
			feeds: "Ленты",
			namePlaceholder: "Название (необязательно)",
			urlPlaceholder: "https://example.com/feed.xml",
			addFeed: "Добавить ленту",
			removeFeed: "Удалить ленту",
			github: "Добавить из GitHub",
			githubDesc:
				"Введите репозиторий в виде owner/repo (или вставьте его URL) и выберите, за чем следить — Hearth сам построит ленту Atom.",
			githubPlaceholder: "owner/repo",
			githubReleases: "Релизы",
			githubCommits: "Коммиты",
			githubBoth: "Релизы и коммиты",
			githubAdd: "Добавить репозиторий",
			githubInvalid: "Введите репозиторий в виде owner/repo.",
			githubReleasesName: "{repo}: релизы",
			githubCommitsName: "{repo}: коммиты",
			mergeAll: "Общая вкладка «Все»",
			mergeAllDesc:
				"Добавить первой вкладку, которая сливает все ленты в один поток, сначала новые.",
			display: "Отображение",
			layout: "Раскладка",
			layoutDesc: "Как показывается каждая запись.",
			layoutList: "Список (заголовок и дата)",
			layoutCards: "Карточки (отрывок и картинка)",
			layoutCompact: "Компактно (заголовки)",
			itemLimit: "Записей на ленту",
			itemLimitDesc: "Сколько последних записей показывать.",
			refresh: "Автообновление (минуты)",
			refreshDesc: "Как часто заново загружать ленты. 0 — только при открытии.",
			showImages: "Показывать картинки",
			showImagesDesc: "Показывать миниатюры записей, если лента их предоставляет.",
			showExcerpt: "Показывать отрывок",
			showExcerptDesc: "Показывать короткий фрагмент текста под каждой записью.",
			showDate: "Показывать дату",
			showDateDesc: "Показывать время публикации каждой записи.",
			reading: "Чтение",
			openIn: "Открывать записи в",
			openInDesc:
				"Куда ведёт щелчок по записи. Запись без веб-страницы — например, рассылка — всегда открывается в читалке Hearth.",
			openInBrowser: "Браузере",
			openInDialog: "Читалке (диалог)",
			openInTab: "Читалке (вкладка)",
			readerImages: "Картинки в читалке",
			readerImagesDesc:
				"Картинка загружается с сервера отправителя, и он узнаёт, что вы открыли запись — на этом строятся рассылки. Вариант «Спрашивать» показывает кнопку для загрузки.",
			imagesAsk: "Спрашивать",
			imagesAlways: "Всегда загружать",
			imagesNever: "Никогда не загружать",
			unreadOnly: "Только непрочитанные",
			unreadOnlyDesc: "Показывать только записи, которые вы не открывали. Кнопка фильтра на карточке тоже переключает это.",
			noteHeading: "Сохранить как заметку",
			noteDesc:
				"Что делает из записи «Сохранить как заметку» в читалке — это шаблон, как у Obsidian Web Clipper: в каждом поле можно использовать {{variables}}, а фильтры придают им нужную форму.",
			noteEnabled: "Предлагать «Сохранить как заметку»",
			noteEnabledDesc: "Показывать это действие в читалке и в меню записи.",
		},
		market: {
			symbols: "Тикеры",
			symbolsDesc: "За чем следит карточка, в порядке отрисовки. Стили с одним инструментом показывают первый.",
			noSymbols: "Пока ничего — найдите ниже или введите тикер и добавьте как есть.",
			moveUp: "Выше",
			moveDown: "Ниже",
			remove: "Удалить",
			holding: "Позиция",
			quantity: "Количество",
			cost: "Средняя цена покупки",
			search: "Добавить",
			searchDesc:
				"Ищите по названию или тикеру либо введите тикер и добавьте как набрано: AAPL, 0700.HK, 510300, EUR/USD, BTC-USD, fund:161725, cg:bitcoin.",
			searchDisabled: "Поиск выключен, пока отключены внешние запросы. Набранный тикер всё равно можно добавить.",
			searchPlaceholder: "Apple, 沪深300, EUR/USD…",
			searchEmpty: "Сначала введите название или тикер",
			searchButton: "Найти",
			addTyped: "Добавить как набрано",
			noResults: "Ничего не найдено. Попробуйте сам тикер или добавьте как набрано.",
			add: "Добавить",
			added: "Добавлено",
			appearance: "Оформление",
			style: "Стиль",
			styleDesc: "«Минимальный», «В центре внимания» и «График» показывают один инструмент; остальные — все.",
			styles: {
				minimal: "Минимальный — цена и её изменение",
				spotlight: "В центре внимания — цена, график и показатели",
				chart: "График — во всю карточку",
				list: "Список наблюдения",
				tiles: "Плитки",
				ticker: "Бегущая строка",
				portfolio: "Портфель",
				lookup: "Поиск — строка поиска на карточке",
			},
			design: "Дизайн",
			designDesc: "Классический или Material 3 Expressive: чипы, тональные контейнеры в акцентном цвете и мягкие формы.",
			designClassic: "Классический",
			designExpressive: "Expressive",
			upColor: "Цвет роста",
			upColorDesc: "Зелёный для роста в большинстве стран мира; красный — в Китае, Японии и Корее. Автоматически выбирается по языку Obsidian.",
			upColorAuto: "Автоматически",
			upColorGreen: "Рост зелёным, падение красным",
			upColorRed: "Рост красным, падение зелёным",
			range: "Период графика",
			rangeDesc: "Промежуток, который охватывают миниграфики.",
			rangeDescSingle: "Период, с которого открывается график. Переключается кнопками на карточке.",
			change: "Показывать изменение как",
			changePercent: "Проценты",
			changeAbsolute: "Сумму",
			changeBoth: "И то и другое",
			baseCurrency: "Валюта портфеля",
			baseCurrencyDesc: "Итоги пересчитываются в неё по ежедневным курсам ЕЦБ.",
			baseCurrencyAuto: "Автоматически (большинство позиций)",
			animate: "Прокручивать строку",
			animateDesc: "Если выключено, строка стоит на месте и прокручивается вручную. На сниженном уровне производительности всегда выключено.",
			display: "Что показывать",
			showName: "Названия",
			showSparkline: "Миниграфики",
			showStats: "Показатели",
			showMarketState: "Рынок открыт или закрыт",
			showUpdated: "Время обновления",
			refresh: "Обновлять каждые (минуты)",
			refreshDesc: "0 — обновлять только при открытии доски. Котировки общие для карточек, а закрытый рынок проверяется не чаще раза в полчаса.",
		},
		tension: {
			about: "Kagi News · World Tension",
			aboutDesc:
				"Языковая модель Kagi News читает мировые новости дня и оценивает глобальную напряжённость от 0 (спокойно) до 100 (всё в огне). Это оценка новостей моделью, а не измерение. Щелчок по карточке открывает индекс в Kagi News.",
			appearance: "Оформление",
			style: "Стиль",
			styleDesc: "«Минимальный» — оценка и её место на шкале; «Художественный» рисует деревню, которая по мере роста оценки переходит от мира к войне.",
			styleMinimal: "Минимальный",
			styleArtistic: "Художественный",
			animate: "Анимация",
			animateDesc: "Оживить диораму: мельницу, дым, самолёты. Уровень производительности и режим уменьшенного движения всё равно могут её остановить.",
			display: "Что показывать",
			showBand: "Уровень (Cool … Burning)",
			showSummary: "Пояснение ИИ",
			showSummaryDesc: "Что языковая модель Kagi написала о том, почему оценка именно такая.",
			summaryLength: "Длина пояснения",
			summarySentence: "Первое предложение",
			summaryFull: "Целиком",
			showScale: "Шкала",
			showChange: "Изменение со вчера",
			showChangeDesc: "На сколько пунктов оценка сдвинулась с предыдущего дня.",
			showHistory: "История",
			historyDays: "История за",
			days: (n: number) => `${n} ${plural(n, "день", "дня", "дней")}`,
			showUpdated: "Время обновления",
			refresh: "Проверять каждые (минуты)",
			refreshDesc: "Kagi публикует новый индекс раз в сутки, поэтому карточка ничего не запрашивает, пока с прошлого не пройдёт день; затем проверяет с этой частотой, пока не появится новый. 0 — проверять только при открытии доски.",
		},
		weather: {
			location: "Место",
			search: "Найти место",
			searchDesc:
				"Ищите по названию — Hearth сохраняет координаты на карточке, " +
				"поэтому поиск выполняется один раз.",
			searchDisabled:
				"Поиск места недоступен, пока в настройках Hearth отключены внешние " +
				"вызовы. Координаты ниже по-прежнему можно ввести.",
			searchPlaceholder: "Прага, Лиссабон, Киото…",
			searchButton: "Найти",
			searchEmpty: "Введите название места для поиска.",
			searchNoResults: "Мест с таким названием не найдено.",
			usePlace: "Выбрать",
			reuse: "Взять готовое место",
			reuseDesc: "Место, уже заданное на одной из ваших карточек погоды.",
			reusePick: "Выберите место…",
			unnamedPlace: "(место без названия)",
			clearPlace: "Очистить место",
			coordinates: "Координаты",
			coordinatesDesc: "Широта и долгота в десятичных градусах, если не хотите искать.",
			latPlaceholder: "50.08",
			lonPlaceholder: "14.44",
			placeName: "Подпись",
			placeNameDesc: "Как карточка называет это место.",
			placeNamePlaceholder: "Дом",

			appearance: "Оформление",
			style: "Стиль",
			styleDesc: "Какую часть прогноза карточка выводит на экран.",
			styleMinimal: "Минимальный (значок и температура)",
			styleCompact: "Компактный (одна строка)",
			styleDetailed: "Подробный (сетка показателей)",
			styleForecast: "Прогноз (кривая по часам)",
			styleArtistic: "Художественный (нарисованное небо)",
			styleMoon: "Луна (фаза этой ночью)",
			design: "Дизайн",
			designDesc:
				"Классические линейные значки и нарисованное небо или Material 3 Expressive: плоские рисунки погоды, чипы и тональные контейнеры в акцентном цвете.",
			designClassic: "Классический",
			designExpressive: "Expressive",
			styleDaylight: "Световой день (дуга солнца)",
			animate: "Оживить небо",
			animateDesc:
				"Плывущие облака, падающий дождь и мерцающие звёзды. В режиме экономии энергии всегда выключено.",
			animateMoonDesc:
				"Луна поднимается на место и плывёт, её форма поворачивается, а звёзды мерцают. В режиме экономии энергии всегда выключено.",
			animateSunDesc:
				"Солнце проходит свою дугу до текущего часа и замирает там. В режиме экономии энергии всегда выключено.",
			moonLayout: "Раскладка",
			moonLayoutDesc: "Всё о луне этой ночью или только луна и её место в месяце.",
			moonLayoutFull: "Полная (ночное небо и подробности)",
			moonLayoutClean: "Чистая (луна и месяц)",

			units: "Единицы",
			tempUnit: "Температура",
			tempUnitC: "Градусы Цельсия (°C)",
			tempUnitF: "Градусы Фаренгейта (°F)",
			windUnit: "Скорость ветра",
			windUnitKmh: "Километры в час (km/h)",
			windUnitMs: "Метры в секунду (m/s)",
			windUnitMph: "Мили в час (mph)",
			windUnitKn: "Узлы (kn)",
			precipUnit: "Осадки",
			precipUnitMm: "Миллиметры (mm)",
			precipUnitInch: "Дюймы (in)",
			hourFormat: "Формат времени",
			hourFormatAuto: "Автоматически (по региону)",
			hourFormat12: "12-часовой",
			hourFormat24: "24-часовой",

			display: "Что показывать",
			showLocation: "Название места",
			showCondition: "Состояние",
			showFeelsLike: "Ощущается как",
			showHighLow: "Максимум и минимум сегодня",
			showHumidity: "Влажность",
			showWind: "Ветер",
			showPrecip: "Осадки",
			showPrecipDesc: "Вероятность дождя и сколько его выпало, а также вероятность по часам.",
			showUv: "УФ-индекс",
			showPressure: "Давление",
			showSun: "Восход и закат",
			showUpdated: "Время обновления",
			hourlyCount: "Часов вперёд",
			hourlyCountDesc: "Сколько часов охватывает почасовая полоса. 0 скрывает её.",
			dailyCount: "Дней вперёд",
			dailyCountDesc: "Сколько дней охватывает прогноз по дням. 0 скрывает его.",
			refresh: "Автообновление (минуты)",
			refreshDesc: "Как часто заново загружать прогноз. 0 — только при открытии.",
		},
		jira: {
			host: "Хост Jira",
			hostDesc: "Адрес сайта Jira. При отправке персонального токена доступа требуется HTTPS.",
			hostPlaceholder: "https://jira.example.com",
			pat: "Персональный токен доступа",
			patDesc: "Токен Bearer PAT для этой карточки. Хранится в данных плагина Hearth.",
			apiBase: "Базовый путь API",
			apiBaseDesc: "Относительный путь REST Jira. Полные URL отклоняются.",
			apiBasePlaceholder: "/rest/api/latest",
			savedFilter: "Сохранённый фильтр",
			savedFilterDesc: "Загрузите избранные фильтры Jira и выберите один.",
			selectedFilter: (name: string) => `Выбран: ${name}`,
			loadFilters: "Загрузить избранные фильтры",
			chooseFilter: "Выберите фильтр…",
			noFavoriteFilters: "Jira не вернула избранных фильтров.",
			loadFailed: "Не удалось загрузить фильтры Jira. Проверьте хост, путь API и токен.",
			externalCallsDisabled:
				"Избранные фильтры нельзя загрузить, пока в настройках Hearth отключены внешние запросы.",
			controls: "Управление фильтром",
			maxResults: "Максимум результатов",
			maxResultsDesc: "Наибольшее число отобранных задач для показа, не более 200.",
			refresh: "Автообновление (минуты)",
			refreshDesc: "Как часто обновлять данные Jira. 0 — только при открытии или ручном обновлении.",
			cache: "Время кэша (минуты)",
			cacheDesc: "Как долго успешные ответы Jira хранятся в памяти. 0 отключает кэширование.",
		},
		leaf: {
			view: "Какое представление встроить",
			viewDesc:
				"Зарегистрированное представление боковой панели от встроенного или " +
				"стороннего плагина (календарь, структура, панель тегов, канбан…). " +
				"Список зависит от того, какие плагины включены.",
			pickPlaceholder: "Выберите представление…",
			none: "Подходящих представлений не найдено. Включите плагин, который даёт представление для боковой панели.",
			file: "Какой файл показать",
			fileDesc:
				"Необязательно. Откройте в встроенном представлении определённый файл " +
				"хранилища — рисунок Excalidraw, холст, заметку. Оставьте пустым, чтобы " +
				"встроить представление без файла (некоторые представления тогда " +
				"покажут пустой экран или экран «новый файл»).",
			filePlaceholder: "например, Drawings/Sketch.excalidraw.md",
			pickFile: "Выбрать файл",
			clearFile: "Убрать файл",
			hideHeader: "Скрыть заголовок представления",
			hideHeaderDesc:
				"Скрыть собственный заголовок встроенного представления — его " +
				"навигационную цепочку, стрелки «назад» и «вперёд» и меню. Удобно, " +
				"когда карточка показывает один файл.",
			perfLabel: "Производительность",
			perfNote:
				"Это самая тяжёлая карточка Hearth. Она запускает полное " +
				"представление другого плагина прямо внутри доски, поэтому его " +
				"таймеры, обработчики и отрисовка работают, пока доска открыта, — " +
				"и каждая такая карточка обходится дороже. Используйте одну-две, " +
				"не больше, и на скромном железе ждите замедления доски.",
			perfNoteTier:
				"Вы понизили уровень производительности. Он не может замедлить эту " +
				"карточку — встроенное представление управляет собой само, — так что " +
				"если доска всё ещё тормозит, стоит убрать именно эту карточку.",
			note: "Бета",
			noteDesc:
				"Встраивает представление другого плагина в карточку. Некоторые " +
				"представления рассчитывают на боковую панель и могут здесь " +
				"отображаться или менять размер странно.",
		},
		pet: {
			species: "Животное",
			name: "Имя",
			nameDesc: "Как его называть. Оставьте пустым, чтобы использовать название животного.",
			colors: "Цвета",
			colorsDesc:
				"Основной и акцентный. Контур, тени и брюшко получаются из " +
				"основного цвета.",
			colorsReset: "Вернуть цвета этого животного",
			size: "Размер",
			sizeSmall: "Маленький",
			sizeMedium: "Средний",
			sizeLarge: "Большой",
			metric: "Чем кормить",
			metricDesc: "За какой активностью в хранилище следует настроение питомца.",
			metricModified: "Изменённые заметки",
			metricCreated: "Созданные заметки",
			moods: "Настроения",
			moodsDesc:
				"С какого значения начинается каждое настроение. Здесь ничего не " +
				"может сделать питомца больным или потерять его — тихое хранилище " +
				"лишь отправляет его спать, а любая запись сразу будит.",
			moodsReset: "Вернуть настроения по умолчанию",
			excitedAt: "Прыгает от радости при",
			excitedAtDesc: "Заметок тронуто сегодня или больше.",
			happyAt: "Счастлив при",
			happyAtDesc: "Заметок тронуто сегодня — хороший день.",
			contentAt: "Доволен при",
			contentAtDesc: "Заметок тронуто сегодня. Ниже этого питомцу становится скучно.",
			sleepyAfter: "Засыпает через",
			sleepyAfterDesc:
				"Минут без единого прикосновения к хранилищу. Питомец спит " +
				"при любом настроении и каким бы хорошим ни был день, а любая " +
				"активность снова будит его там, где день его оставил.",
			pettedFor: "Ласка длится",
			pettedForDesc: "Минут гарантированного счастья после щелчка по питомцу.",
			nightSleep: "Ночью",
			nightSleepDesc:
				"Что позволено делать часам. Ранний час — это просто час, а не " +
				"заброшенность: хороший день всё равно виден как хороший, а ласка " +
				"будит питомца, что бы вы здесь ни выбрали.",
			nightOff: "Ничего — важно только хранилище",
			nightQuiet: "Скучающий или довольный питомец вместо этого спит",
			nightAlways: "Ночью всегда спит",
			nightWindow: "Ночь с",
			nightWindowDesc: "Ваше местное время. Промежуток может переходить через полночь.",
			eyesFollow: "Глаза следят за указателем",
			eyesFollowDesc: "Спящий питомец держит глаза закрытыми, что бы вы здесь ни выбрали.",
			eyesOff: "Никогда",
			eyesCard: "На своей карточке",
			eyesBoard: "Где угодно на доске",
			showName: "Показывать имя",
			showMood: "Показывать настроение",
			showActivity: "Показывать активность за сегодня",
		},
		vaultPet: {
			missing: "Vault Pet не установлен",
			missingDesc:
				"Эта карточка вмещает сторонний плагин Vault Pet. Установите и " +
				"включите его, и карточка заполнится сама — эти настройки " +
				"сохраняются в любом случае.",
			display: "Показывать",
			displayDesc:
				"И то и другое — от самого Vault Pet: маленькая карточка, которую " +
				"он может вставить в заметку, или его домик, встроенный сюда " +
				"вместо боковой панели.",
			displayPet: "Питомца",
			displayHouse: "Домик питомца",
			showHeader: "Оставить строку заголовка домика",
			showHeaderDesc:
				"Собственный заголовок встроенного представления по умолчанию скрыт — " +
				"у карточки он уже есть.",
			openButton: "Кнопка «Открыть домик питомца»",
			openButtonDesc:
				"Кнопка в углу карточки, которая открывает домик Vault Pet в " +
				"боковой панели — так же, как его значок в ленте.",
		},
		taskchute: {
			missing: "TaskChute Plus не установлен",
			missingDesc:
				"Эта карточка читает собственные задачи и записи TaskChute. Установите " +
				"и включите плагин, и карточка заполнится сама — выбор ниже " +
				"сохраняется в любом случае.",
			view: "Показывать",
			viewDesc:
				"Три собственных раздела TaskChute в уменьшенном виде: задачи на " +
				"сегодня с запуском и остановкой, обзор недели или тепловая карта активности.",
			viewTasks: "Задачи на сегодня",
			viewOverview: "Обзор",
			viewHeatmap: "Тепловая карта",
		},
		design: {
			name: "Дизайн",
			desc: "Классический или Material 3 Expressive: тональные контейнеры в акцентном цвете, «таблетки» и мягкие формы.",
			classic: "Классический",
			expressive: "Expressive",
			followDefault: (design: string) => `По умолчанию (${design})`,
		},
		colors: {
			heading: "Цвета",
			headingDesc: "Акцент и оттенок фона для этой карточки.",
			clearAccent: "Сбросить акцент",
			clearBackground: "Сбросить фон",
			cardOpacity: "Непрозрачность карточки",
			cardOpacityDesc:
				"Прозрачная поверхность карточки (переопределяет значение доски по умолчанию).",
			cardBlur: "Размытие карточки",
			cardBlurDesc:
				"Размытие матового стекла за этой карточкой (переопределяет значение доски по умолчанию). Требует непрозрачности ниже 100%.",
			cardBorderWidth: "Рамка карточки",
			cardBorderWidthDesc:
				"Толщина рамки этой карточки (переопределяет значение доски по умолчанию). 0 убирает рамку и линию под заголовком.",
			useDashboardDefault: "Использовать значение доски",
		},
		size: {
			heading: "Размер",
			headingDesc:
				"Ширина (% от доски) и высота (в пикселях). Или просто потяните любой край либо угол карточки.",
			widthAria: "Ширина в процентах от доски",
			heightAria: "Высота в пикселях",
		},
		pin: {
			heading: "Закрепить на всех досках",
			headingDesc:
				"Показывать эту карточку на каждой доске с одним общим описанием и положением.",
		},
		sidebar: {
			heading: "Открыть в боковой панели",
			headingDesc:
				"Показывать эту карточку в правой боковой панели Obsidian рядом с заметками. Это та же карточка — изменения, сделанные здесь, видны и там.",
		},
		command: {
			heading: "Добавить в меню команд",
			headingDesc:
				"Дать этой карточке собственную команду, чтобы её можно было запустить из палитры команд или из меню «/» редактора; она открывается в плавающем диалоге.",
		},
		copy: {
			heading: "Скопировать на доску",
			headingDesc:
				"Добавить копию этой карточки в конец другой доски.",
			copy: "Скопировать",
			copyTooltip: "Скопировать эту карточку на выбранную доску",
		},
	},

	// ---- Card bodies (rendered content) --------------------------------
	cards: {
		music: {
			play: "Воспроизвести",
			pause: "Пауза",
			next: "Следующий трек",
			previous: "Предыдущий трек",
			shuffle: "Перемешать",
			repeat: "Повтор",
			repeatNone: "Повтор: выкл.",
			repeatAll: "Повтор: вся очередь",
			repeatOne: "Повтор: этот трек",
			volume: "Громкость",
			seek: "Позиция воспроизведения",
			nothingPlaying: "Ничего не играет",
			queueEmpty: "Очередь пуста",
			openAlbum: "Открыть альбом",
			allAlbums: "Все альбомы",
			looseTracks: "Отдельные треки",
			trackCount: (count: number) => `${count} ${plural(count, "трек", "трека", "треков")}`,
			stereoIdle: "Добавьте что-нибудь в очередь в Stereo",
			moreTracks: (shown: number, total: number) => `Показано ${shown} из ${total} треков`,
			errorMissing: "Этого файла больше нет в хранилище",
			errorPlayback: "Этот файл нельзя воспроизвести здесь",
		},
		empty: {
			musicEmpty: "Добавьте треки в настройках карточки",
			musicFolderEmpty: "В этой папке нет аудиофайлов",
			musicStereoMissing:
				"Установите и включите плагин Stereo, чтобы играть из Navidrome или Subsonic",
			musicStereoUnconfigured: "Укажите адрес сервера в настройках Stereo",
			searchNoQuery: "Задайте запрос в настройках карточки",
			searchNoMatches: "Ничего не найдено",
			recentModifiedEmpty: "Пока нет изменённых файлов",
			embedPickFile: "Выберите файл для вставки в настройках",
			embedSectionMissing: (section: string) => `Раздел не найден: ${section}`,
			slideshowEmpty: "Добавьте картинки в настройках карточки",
			slideshowFolderEmpty: "В этой папке нет изображений",
			slideshowNotesEmpty: "В этой папке нет заметок",
			embedEnableBases: "Включите встроенный плагин «Базы», чтобы вставлять файлы .base",
			embedEnableCanvas: "Включите встроенный плагин «Холст», чтобы вставлять холсты",
			embedInstallExcalidraw: "Установите плагин Excalidraw, чтобы вставлять рисунки",
			dailyEnable: "Включите встроенный плагин «Ежедневные заметки»",
			periodicInstall: "Установите плагин Periodic Notes",
			journalsInstall: "Установите плагин Journals",
			scheduleNoSources:
				"Включите встроенный плагин «Ежедневные заметки» или подпишитесь на календарь в настройках этой карточки",
			webNoUrl: "Укажите веб-адрес в настройках",
			bookmarksEnable: "Включите встроенный плагин «Закладки»",
			bookmarksEmpty: "Закладок пока нет",
			favoritesEmpty: "Добавьте избранное в настройках",
			recentEmpty: "Нет недавних файлов",
			folderEmpty: "Эта папка пуста",
			folderMissing: (path: string) =>
				path ? `Папки «${path}» нет` : "Выберите папку в настройках карточки",
			linksEmpty: "Добавьте ссылки в настройках",
			templaterEnable: "Включите плагин Templater, чтобы создавать заметки из шаблонов",
			templaterEmpty: "Добавьте шаблон в настройках карточки",
			tasksEnable:
				"Включите плагин TaskNotes или переключите источник на чекбоксы",
			tasksPluginEnable:
				"Включите плагин Tasks, чтобы читать его задачи здесь, или переключите источник этой карточки на чекбоксы Markdown",
			tasksPluginSwitch: "Переключить на чекбоксы",
			tasksPluginTextOnly:
				"Плагин Tasks рисует эту карточку в Obsidian — текстовые виды не могут показать его результаты",
			tasksPluginQueryFailed: "Плагин Tasks не смог показать здесь свои результаты",
			tasksEmpty: "Нет открытых задач",
			tasksNoMatch: "Нет задач, подходящих под фильтр или вкладки",
			matrixNeedsPriorities:
				"Матрица сортирует задачи по приоритету — включите «Даты и приоритеты» в " +
				"настройках этой карточки, чтобы она могла их читать.",
			kanbanNoBoard:
				"Доска Kanban не найдена — выберите заметку с доской в настройках карточки или создайте её плагином Kanban",
			dataviewEnable: "Включите плагин Dataview, чтобы выполнять запросы",
			dataviewNoQuery: "Задайте запрос Dataview в настройках карточки",
			datacoreEnable: "Включите плагин Datacore, чтобы выполнять запросы",
			datacoreNoQuery: "Задайте запрос Datacore в настройках карточки",
			datacoreBadQuery: "Datacore не смог прочитать этот запрос",
			datacoreOneQuery:
				"Карточка выполняет один запрос — здесь, похоже, их несколько. Оставьте только нужный, без комментария после него.",
			datacoreFailed: "Datacore не смог выполнить эту карточку",
			gitEnable: "Включите плагин Git, чтобы управлять репозиторием хранилища",
			gitNotReady: "Репозиторий ещё не открыт — настройте его в плагине Git",
			rssNoSources: "Добавьте ленту в настройках карточки",
			weatherNoLocation: "Выберите место в настройках карточки",
			marketNoSymbols: "Добавьте акцию, фонд, валюту или монету в настройках карточки",
			renderFailed: "Не удалось отобразить эту карточку — подробности в консоли",
			leafPickView: "Выберите вид плагина в настройках карточки",
			boardPickView: "Выберите вид для этой доски в настройках доски",
			boardPickCard: "На этой доске пока нет карточки — добавьте её, чтобы заполнить",
			boardNeedsFile: "Выберите файл для этой доски в настройках доски",
			leafViewMissing:
				"Этот вид недоступен — включите плагин, который его предоставляет",
			vaultPetInstall: "Установите плагин Vault Pet, чтобы завести здесь питомца",
			vaultPetNoHouse:
				"Домик Vault Pet недоступен — включите плагин или обновите его",
			taskChuteInstall: "Установите TaskChute Plus, чтобы показать здесь его день",
			taskChuteUnsupported:
				"Вид TaskChute не отдал то, что нужно этой карточке, — обновите TaskChute Plus",
			taskChuteNoData:
				"Записей TaskChute пока нет — выполните задачу в TaskChute и вернитесь",
			operonEnable: "Включите плагин Operon, чтобы показать его задачи",
			operonDisabled:
				"Интеграция с Operon выключена — включите её в разделе «Настройки → Hearth → Интеграции»",
			operonUnsupported:
				"API разработчика Operon работает только на компьютере и требует Obsidian 1.12.2 или новее",
			operonPending:
				"Разрешите Hearth в разделе «Настройки → Operon → Core → General → Developer API Integrations»",
			operonSuspended:
				"Operon приостановил доступ Hearth — проверьте это в Operon: Developer API Integrations",
			operonRevoked:
				"Доступ Operon отозван — выдайте его снова в Operon: Developer API Integrations",
			operonBooting: "Operon ещё запускается",
			operonError: "Operon отклонил соединение",
			operonNoTasks: "Нет подходящих задач Operon",
			operonNoAgenda: "В этом окне ничего не запланировано",
			operonNoColumns: "Нет статусов Operon для показа — выберите конвейер в настройках карточки",
		},
		folder: {
			browse: "Просмотр папки",
			/** The card's last row: what it isn't showing. */
			more: (n: number) => `Ещё ${n}…`,
			missing: "Этой папки больше нет в хранилище.",
			/** The path row's back arrow, and the vault's own name in it. */
			up: (name: string) => `Наверх: ${name}`,
			vaultRoot: "корень хранилища",
			/** The browser's own controls, beside the breadcrumb. */
			showList: "Показать списком",
			showTiles: "Показать плитками",
			openInTab: "Открыть в новой вкладке",
			/** Folding a subfolder's section in the browser, one or all of them. */
			collapse: (name: string) => `Свернуть: ${name}`,
			expand: (name: string) => `Развернуть: ${name}`,
			collapseAll: "Свернуть все папки",
			expandAll: "Развернуть все папки",
		},
		operon: {
			loading: "Чтение данных Operon…",
			untitled: "Задача без названия",
			settling: "Operon ещё приходит в себя",
			timerIdle: "Таймер не запущен",
			timerStarting: "Запуск…",
			timerStopping: "Остановка…",
			timerUnassigned: "Время без задачи",
			truncated: (shown: number, total: number) => `Показано ${shown} из ${total}`,
			readFailed: (reason: string) => `Operon не смог ответить: ${reason}`,
			/** Operon's own words, shown verbatim under an empty state so the
			 * problem is diagnosable instead of guessed at. */
			errorDetail: (code: string, reason: string) => (reason ? `${code} — ${reason}` : code),
			addTask: "Добавить задачу",
			moveTo: "Переместить в",
			targetDaily: "Operon помещает новые встроенные задачи в сегодняшнюю ежедневную заметку.",
			targetFile: (path: string) => `Operon помещает новые встроенные задачи в ${path}.`,
			targetActive: "Operon помещает новые встроенные задачи в активный файл.",
			targetAsk:
				"Operon спрашивает, куда поместить каждую новую встроенную задачу, а карточка " +
				"доски ответить не может — выберите на этой карточке «Отдельная заметка».",
			targetNote: (folder: string) =>
				folder
					? `Operon создаёт новые задачи как заметки. Папка: ${folder}.`
					: "Operon создаёт новые задачи как отдельные заметки.",
			addTaskPlaceholder: "Что нужно сделать?",
			addTaskDue: "Срок",
			confirmTitle: "Operon просит подтверждение",
			/** Operon assessed the change and asked for consent; its own summary
			 * of what would happen is shown rather than Hearth's guess at it. */
			confirmMessage: (risk: string, effects: string) =>
				effects
					? `Риск изменения по оценке Operon: ${risk} — ${effects}`
					: `Риск изменения по оценке Operon: ${risk}.`,
			confirmApply: "Применить",
		},
		templater: {
			untitledTile: "Новая заметка",
			vaultRoot: "Расположение по умолчанию",
			untitledNote: "Без названия",
			createsIn: (destination: string) => `Будет создано: ${destination}`,
			promptTitle: "Назовите новую заметку",
			promptPlaceholder: "О чём она?",
		},
		pet: {
			species: {
				cat: "Кот",
				dog: "Собака",
				bird: "Птица",
				fox: "Лиса",
				frog: "Лягушка",
				blob: "Комочек",
			},
			moodExcited: "Прыгает от радости",
			moodHappy: "Счастлив",
			moodContent: "Доволен",
			moodBored: "Немного скучает",
			moodSleepy: "Крепко спит",
			moodNight: "Спит до утра",
			petHint: "Щёлкните, чтобы погладить",
			todayCount: (count: number, metric: "modified" | "created") =>
				metric === "created"
					? `${count} ${plural(count, "новая заметка", "новые заметки", "новых заметок")} сегодня`
					: `${count} ${plural(count, "заметка", "заметки", "заметок")} сегодня`,
			streak: (days: number) => `Серия: ${days} ${plural(days, "день", "дня", "дней")}`,
		},
		vaultPet: {
			openHouse: "Открыть домик питомца",
		},
		taskchute: {
			open: "Открыть TaskChute",
			start: "Начать эту задачу",
			stop: "Остановить и завершить задачу",
			done: "Готово",
			today: "Сегодня",
			noTime: "Без времени",
			previousDay: "Предыдущий день",
			nextDay: "Следующий день",
			changeTime: "Изменить время…",
			dropHere: "Перетащите задачу сюда",
			progress: (done: number, total: number) => `${done}/${total} выполнено`,
			minutesToday: "мин сегодня",
			weekDone: "выполнено · 7 дней",
			weekMinutes: "всего · 7 дней",
			heatmapHeading: "Активность",
			addTask: "Добавить задачу",
			more: "Действия с задачей",
			moveUp: "Вверх",
			moveDown: "Вниз",
			moveToDate: "Перенести на дату…",
			duplicate: "Дублировать",
			delete: "Удалить",
			deleteTitle: "Удалить эту задачу?",
			deleteMessage: (name: string) => `Задача «${name}» будет удалена из TaskChute.`,
			moveDateTitle: "Перенести задачу на дату",
			moveDateLabel: "Дата",
			moveDateSave: "Перенести",
			legendLess: "Меньше",
			legendMore: "Больше",
			noTasks: "На сегодня ничего не запланировано",
			loading: "Загрузка TaskChute…",
		},
		embed: {
			openFile: "Открыть этот файл",
			editHint: "Дважды щёлкните, чтобы изменить",
			emptyNotePlaceholder: "Пустая заметка…",
			emptyNoteHint: "Пустая заметка — дважды щёлкните, чтобы изменить",
		},
		slideshow: {
			previous: "Предыдущая картинка",
			next: "Следующая картинка",
			pause: "Приостановить слайд-шоу",
			play: "Продолжить слайд-шоу",
			openImage: "Открыть эту картинку",
			openNote: "Открыть эту заметку",
			jump: "Перейти к картинке",
		},
		text: {
			placeholder: "Запишите что-нибудь…",
		},
		calculator: {
			placeholder: "2 + 2, 10 km to miles, 10 € to USD…",
			copyResult: "Копировать результат",
			copied: (value: string) => `Скопировано: ${value}`,
			copyFailed: "Не удалось скопировать в буфер обмена",
		},
		rss: {
			allTab: "Все",
			untitled: "(без названия)",
			loading: "Загрузка ленты…",
			empty: "В этой ленте нет записей",
			error: "Не удалось загрузить ленту",
			disabled: "Ленты выключены (внешние запросы отключены)",
			refresh: "Обновить",
			nothingToOpen: "У этой записи нет ссылки или текста, которые можно открыть.",
			allFeeds: "Все ленты",
			allRead: "Всё прочитано",
			unreadOnly: "Только непрочитанные",
			showAll: "Показать все записи",
			markAllRead: "Отметить все как прочитанные",
			markRead: "Отметить как прочитанное",
			markUnread: "Отметить как непрочитанное",
			readHere: "Читать в Hearth",
			openTab: "Читать в новой вкладке",
			openBrowser: "Открыть в браузере",
			saveNote: "Сохранить как заметку",
			openNote: "Открыть сохранённую заметку",
			copyLink: "Копировать ссылку",
			linkCopied: "Ссылка скопирована",
			reader: {
				title: "Чтение",
				gone: "Этой карточки с лентой больше нет.",
				noItems: "Здесь нечего читать.",
				toggleList: "Показать или скрыть список",
				prevFeed: "Предыдущая лента",
				nextFeed: "Следующая лента",
				popOut: "Открыть во вкладке",
				prev: "Назад",
				next: "Далее",
				position: (at: number, of: number) => `${at} из ${of}`,
				keys: "← → записи · [ ] ленты · o открыть · s сохранить · u непрочитанное · i картинки · l список",
				imagesBlocked: (n: number) => `${plural(n, "Не загружена", "Не загружены", "Не загружено")} ${n} ${plural(n, "картинка", "картинки", "картинок")}.`,
				loadImages: "Загрузить картинки",
				noteSaved: (path: string) => `Сохранено: ${path}`,
				noteFailed: "Не удалось создать заметку.",
			},
		},
		market: {
			types: {
				equity: "Акция",
				etf: "ETF",
				fund: "Фонд",
				index: "Индекс",
				currency: "Валюта",
				crypto: "Крипто",
				future: "Фьючерс",
				other: "",
			},
			states: {
				open: "Открыт",
				pre: "До открытия",
				post: "После закрытия",
				closed: "Закрыт",
			},
			/** The range switcher's chips — keep them short. */
			ranges: {
				"1d": "1д",
				"5d": "5д",
				"1mo": "1м",
				"6mo": "6м",
				"1y": "1г",
				"5y": "5л",
			},
			rangeNames: {
				"1d": "Один день",
				"5d": "Пять дней",
				"1mo": "Один месяц",
				"6mo": "Шесть месяцев",
				"1y": "Один год",
				"5y": "Пять лет",
			},
			sources: {
				yahoo: "Yahoo Finance",
				tencent: "Tencent",
				eastmoney: "Eastmoney",
				coingecko: "CoinGecko",
				frankfurter: "ECB (Frankfurter)",
			},
			updated: (time: string) => `Обновлено ${time}`,
			loadingShort: "Загрузка…",
			unavailable: "Недоступно",
			disabled: "Внешние запросы отключены — котировки не загрузить",
			noChart: "Нет графика за этот период",
			dayRange: "Диапазон за день",
			yearRange: "Диапазон за 52 недели",
			open: "Открытие",
			prevClose: "Предыдущее закрытие",
			volume: "Объём",
			currency: "Валюта",
			source: "Источник",
			asOf: "На момент",
			totalValue: "Общая стоимость",
			noHoldings: "Укажите в настройках карточки, сколько единиц у вас есть",
			today: "Сегодня",
			totalGain: "Всего",
			notConverted: (n: number) =>
				`Не учтено: ${n} ${plural(n, "позиция", "позиции", "позиций")} — нет курса для валюты`,
			units: (n: number) => `${n.toLocaleString()} ${plural(n, "единица", "единицы", "единиц")}`,
			position: "Ваша позиция",
			unitsLabel: "Количество",
			value: "Стоимость",
			avgCost: "Средняя цена",
			costBasis: "Стоимость приобретения",
			openInBrowser: "Открыть в браузере",
			refresh: "Обновить",
			searchPlaceholder: "Найти акцию, фонд, валюту или монету",
			searchDisabled: "Поиск выключен, пока отключены внешние запросы",
			searching: "Поиск…",
			noResults: "Ничего не найдено",
			lookupHint: "Ищите что угодно выше — название, тикер, код фонда, валютную пару — и добавляйте одним щелчком.",
			back: "Назад",
			addToCard: "Добавить на карточку",
			onCard: "На карточке",
			added: (name: string) => `Добавлено: ${name}`,
		},
		tension: {
			title: "Мировая напряжённость",
			bands: {
				cool: "Прохладно",
				mild: "Умеренно",
				warm: "Тепло",
				hot: "Жарко",
				burning: "Пылает",
			},
			loading: "Чтение новостей…",
			error: "Не удалось загрузить индекс мировой напряжённости",
			disabled: "Мировая напряжённость выключена (внешние запросы отключены)",
			none: "У Kagi сейчас нет опубликованного индекса мировой напряжённости",
			open: "Открыть индекс мировой напряжённости в Kagi News",
			aria: (score: number, band: string) => `Мировая напряжённость: ${score} из 100, ${band}`,
			source: "Оценка ИИ · Kagi News",
			updated: (when: string) => `Обновлено ${when}`,
			historyTip: (days: number, lo: number, hi: number) => `За ${days} ${plural(days, "день", "дня", "дней")}: ${lo}–${hi}`,
			changeTip: "Изменение с предыдущего дня",
		},
		weather: {
			loading: "Загрузка прогноза…",
			error: "Не удалось загрузить прогноз",
			disabled: "Погода выключена (внешние запросы отключены)",
			now: "Сейчас",
			todayLabel: "Сегодня",
			feelsLike: (temp: string) => `Ощущается как ${temp}`,
			highLow: (high: string, low: string) => `Макс. ${high} · мин. ${low}`,
			updated: (time: string) => `Обновлено ${time}`,
			humidity: "Влажность",
			wind: "Ветер",
			precip: "Осадки",
			uv: "УФ",
			pressure: "Давление",
			sunrise: "Восход",
			sunset: "Закат",
			/** Compass points, clockwise from north. Indexed by the bearing's
			 * eighth — keep all eight, in this order. */
			compass: ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"],
			/** A span of time: "3 h 12 min", or just "40 min" under an hour. */
			duration: (h: number, m: number) => (h ? `${h} ч ${m} мин` : `${m} мин`),
			/** The moon style, and the moon's line in the full forecast. */
			moon: {
				label: "Луна",
				/** One per phase; see `moonPhaseKey`. */
				phases: {
					new: "Новолуние",
					waxingCrescent: "Растущий серп",
					firstQuarter: "Первая четверть",
					waxingGibbous: "Прибывающая Луна",
					full: "Полнолуние",
					waningGibbous: "Убывающая Луна",
					lastQuarter: "Последняя четверть",
					waningCrescent: "Убывающий серп",
				},
				illuminated: (percent: string) => `Освещено: ${percent}`,
				age: (days: number) => `${days}-й день из 29`,
				nextFull: "Полнолуние",
				nextNew: "Новолуние",
				moonrise: "Восход Луны",
				moonset: "Закат Луны",
				inDays: (days: number) =>
					days <= 0 ? "Сегодня" : days === 1 ? "Завтра" : `Через ${days} ${plural(days, "день", "дня", "дней")}`,
				cycle: "Место этой ночи в лунном месяце",
			},
			/** The daylight style: the sun on its arc. */
			daylight: {
				until: (span: string) => `через ${span}`,
				dayLength: (span: string) => `Световой день: ${span}`,
				polarDay: "Сегодня солнце не садится",
				polarNight: "Сегодня солнце не встаёт",
				arc: "Путь солнца от восхода до заката",
			},
			/** The full-forecast dialog a weather card opens when it is clicked:
			 * every reading the response carries, whatever the card shows. */
			detail: {
				title: "Прогноз",
				open: "Открыть полный прогноз",
				now: "Прямо сейчас",
				days: "Неделя вперёд",
				hoursFor: (day: string) => `По часам · ${day}`,
				selectDay: (day: string) => `Показать по часам: ${day}`,
				noHours: "В этом дне не осталось часов",
				refresh: "Обновить",
				source: "Open-Meteo",
				feelsLikeLabel: "Ощущается как",
				gust: "Порывы",
				cloudCover: "Облачность",
				precipChance: "Вероятность дождя",
				precipHour: "Дождь за этот час",
				precipTotal: "Дождя всего",
				windMax: "Сильнейший ветер",
				uvMax: "Макс. УФ",
				columnTime: "Время",
				columnCondition: "Погода",
				columnTemp: "Темп.",
				columnFeels: "Ощущ.",
				columnPrecip: "Дождь",
				columnWind: "Ветер",
				columnHumidity: "Влажность",
				columnUv: "УФ",
			},
			/** One per WMO weather code group; see `weatherLabelKey`. */
			conditions: {
				clear: "Ясно",
				mainlyClear: "Преимущественно ясно",
				partlyCloudy: "Переменная облачность",
				overcast: "Пасмурно",
				fog: "Туман",
				rimeFog: "Ледяной туман",
				drizzle: "Морось",
				freezingDrizzle: "Ледяная морось",
				rain: "Дождь",
				heavyRain: "Сильный дождь",
				freezingRain: "Ледяной дождь",
				showers: "Ливни",
				snow: "Снег",
				heavySnow: "Сильный снегопад",
				snowGrains: "Снежная крупа",
				snowShowers: "Снегопады",
				thunderstorm: "Гроза",
				thunderstormHail: "Гроза с градом",
				unknown: "Неизвестно",
			},
		},
		jira: {
			controls: {
				status: "Статус",
				assignee: "Исполнитель",
				priority: "Приоритет",
				issueType: "Тип задачи",
				sprint: "Спринт",
				fixVersion: "Версия исправления",
			},
			controlCount: (label: string, count: number) => `${label} (${count})`,
			searchPlaceholder: "Поиск вариантов…",
			searchAria: (label: string) => `Поиск по вариантам: ${label}`,
			noOptions: "Нет вариантов",
			noMatchingOptions: "Нет подходящих вариантов",
			refresh: "Обновить задачи Jira",
			loading: "Загрузка задач Jira…",
			error: "Не удалось загрузить задачи Jira",
			empty: "Нет задач, подходящих под эти фильтры",
			disabled: "Jira выключена (внешние запросы отключены)",
			notConfigured: "Укажите в настройках карточки адрес Jira, токен и сохранённый фильтр",
		},
		git: {
			sections: {
				status: "Состояние репозитория",
				actions: "Кнопки",
				changes: "Изменённые файлы",
				log: "Недавние коммиты",
			},
			actions: {
				commitAndSync: "Закоммитить и синхронизировать",
				commit: "Коммит",
				push: "Push",
				pull: "Pull",
				fetch: "Fetch",
				stageAll: "Добавить все в индекс",
				unstageAll: "Убрать все из индекса",
				discardAll: "Отбросить все изменения",
				switchBranch: "Сменить ветку",
				sourceControl: "Открыть управление версиями",
				history: "Открыть историю",
			},
			refresh: "Перечитать репозиторий",
			noBranch: "Нет ветки",
			noUpstream: "Нет внешней ветки",
			staged: "в индексе",
			unstaged: "изменено",
			conflicted: "конфликты",
			unpushed: "неотправленных коммитов",
			clean: "Всё закоммичено",
			noChanges: "Изменений нет",
			noCommits: "Коммитов пока нет",
			noMessage: "(без сообщения)",
			lastCommit: (when: string) => `Последний коммит: ${when}`,
			more: (count: number) => `Ещё ${count}…`,
			openSourceControl: "Открыть управление версиями",
			openHistory: "Открыть историю",
			openDiff: "Открыть различия",
			stageFile: "В индекс",
			unstageFile: "Из индекса",
			discardFile: "Отбросить изменения",
			confirmTitle: "Отбросить изменения?",
			confirmDiscard:
				"Все незакоммиченные изменения в хранилище будут потеряны. Это нельзя отменить.",
			confirmDiscardFile: (name: string) =>
				`Незакоммиченные изменения в файле «${name}» будут потеряны. Это нельзя отменить.`,
			confirmDiscardButton: "Отбросить",
			unsupported: "Эта версия плагина Git этого не поддерживает",
		},
		daily: {
			createToday: "Создать сегодняшнюю заметку",
			openToday: "Открыть сегодняшнюю заметку",
			noNoteYet: "Заметки на сегодня пока нет",
		},
		periodic: {
			/** The current period, as it reads inside the sentences below. */
			period: {
				day: "сегодня",
				week: "эту неделю",
				month: "этот месяц",
				quarter: "этот квартал",
				year: "этот год",
			},
			noNoteYet: (period: string) => `Заметки на ${period} пока нет`,
			create: (period: string) => `Создать заметку на ${period}`,
			open: (period: string) => `Открыть заметку на ${period}`,
			notEnabled: (granularity: string) =>
				`Включите в Periodic Notes: ${granularity}`,
			loading: "Поиск заметки журнала…",
			pickJournal: "Выберите журнал в настройках этой карточки",
			noSuchJournal: (journal: string) => `Нет журнала «${journal}»`,
			noJournalNoteYet: (journal: string) => `В журнале «${journal}» пока нет текущей заметки`,
			createJournalNote: "Создать",
			openJournalNote: (journal: string) => `Открыть текущую заметку: ${journal}`,
		},
		heatmap: {
			less: "Меньше",
			more: "Больше",
			unitModified: "заметок изменено",
			unitCreated: "заметок создано",
			unitNotes: "заметок",
			dayValue: (date: string, value: string, unit: string) => `${date}: ${value} ${unit}`,
		},
		calendar: {
			previousMonth: "Предыдущий месяц",
			nextMonth: "Следующий месяц",
			backToToday: "К сегодняшнему дню",
			dayEdited: (date: string, count: number) => `${date}: изменено ${count}`,
			dayTasks: (date: string, count: number) =>
				`${date}: ${count} ${plural(count, "задача", "задачи", "задач")}`,
			dayMetric: (date: string, count: number, metric: string) =>
				`${date}: ${count} ${metric}`,
			dayEvents: (date: string, count: number) =>
				`${date}: ${count} ${plural(count, "событие", "события", "событий")}`,
			agendaNoNote: "Нет заметки",
			allDay: "Весь день",
			untitledEvent: "(Без названия)",
			openDailyNote: "Открыть ежедневную заметку",
			createDailyNote: "Создать ежедневную заметку",
			eventsHeading: "События",
			eventNotes: "Заметки",
			createEventNote: "Создать заметку",
			openEventNote: "Открыть заметку",
			taskNotesSource: "TaskNotes",
			checkboxSource: "Tasks",
			taskDue: "Срок",
			taskTimeblock: "Блок времени",
			taskComplete: "Выполнить",
			taskReopen: "Вернуть в работу",
			taskEstimate: (minutes: number) =>
				minutes >= 60
					? `${Math.floor(minutes / 60)} ч${minutes % 60 ? ` ${minutes % 60} мин` : ""}`
					: `${minutes} мин`,
			openTaskLine: "Открыть в заметке",
			openTaskNote: "Открыть задачу",
		},
		schedule: {
			previous: "Назад",
			next: "Вперёд",
			today: "Сегодня",
			views: {
				month: "Месяц",
				week: "Неделя",
				day: "День",
				list: "Список",
			},
			more: (count: number) => `+ещё ${count}`,
			listEmpty: (days: number) => `Ничего на ${days} ${plural(days, "день вперёд", "дня вперёд", "дней вперёд")}`,
		},
		stats: {
			notes: "Заметки",
			attachments: "Вложения",
			folders: "Папки",
			tags: "Теги",
			dayStreak: "Серия дней",
			daysUsing: "Дней с Obsidian",
		},
		web: {
			openInBrowser: "Открыть в браузере",
			mayRefuse: "Этот сайт может не разрешать встраивание.",
		},
		bookmarks: {
			untitled: "Без названия",
			needsSearch: "Включите встроенный плагин «Поиск», чтобы открыть сохранённый поиск",
			needsGraph: "Включите встроенный плагин «Граф связей», чтобы открыть сохранённый граф",
		},
		tasks: {
			tabs: {
				title: "Ряды вкладок",
				all: "Все",
				other: "Прочее",
				none: "Нет",
				more: "Вкладки вне видимой области",
				facets: {
					tag: "Теги",
					project: "Проекты",
					context: "Контексты",
					priority: "Приоритет",
					status: "Статус",
				},
				tuiHelp: "t  ряды вкладок",
			},
			createNewTask: "Создать задачу",
			toDo: "К выполнению",
			done: "Выполнено",
			statusInProgress: "В работе",
			noStatus: "Без статуса",
			hideColumn: (label: string) => `Скрыть столбец «${label}»`,
			markOccurrence: "Отметить сегодняшнее повторение выполненным",
			recurring: "Повторяется",
			addCard: "Добавить карточку",
			addCardPlaceholder: "Текст карточки…",
			createAsNote: "Создать как заметку",
			noteBody: "Текст заметки",
			convertToNote: "Преобразовать в заметку",
			editMetadata: "Изменить даты и приоритет",
			editInTasksPlugin: "Изменить в плагине Tasks",
			deleteCard: "Удалить карточку",
			openNote: "Открыть заметку",
			deleteTask: "Удалить задачу",
			deleteTaskConfirm: "Удалить эту задачу? Она будет удалена из заметки.",
			noMetadata: "Даты и приоритет не заданы.",
			save: "Сохранить",
			cancel: "Отмена",
			setDoneColumn: (label: string) => `Считать столбец «${label}» выполненным`,
			unsetDoneColumn: (label: string) =>
				`Не завершать карточки автоматически в столбце «${label}»`,
			dueDate: "Срок",
			startDate: "Дата начала",
			scheduledDate: "Запланированная дата",
			doneDate: "Дата выполнения",
			recurrenceLabel: "Повтор",
			recurrenceNever: "Никогда",
			recurrenceEvery: "каждые",
			recurrenceInterval: "Интервал повтора",
			recurrenceUnits: {
				day: "Ежедневно",
				week: "Еженедельно",
				month: "Ежемесячно",
				year: "Ежегодно",
			},
			taskCount: (n: number) => `${n} ${plural(n, "задача", "задачи", "задач")}`,
			description: "Описание",
			descriptionPlaceholder: "Один пункт на строку — работают **жирный**, [[ссылки]] и #теги",
			descHelp: {
				summary: "Какое форматирование здесь работает?",
				intro:
					"Каждая строка становится пунктом списка под задачей; пустые строки отбрасываются. " +
					"Форматирование внутри строки сохраняется, а всё, что требует отдельного блока, — нет.",
				works: "Работает",
				fails: "Не работает",
				worksItems: [
					["**bold**", "Жирный"],
					["*italic*", "Курсив"],
					["~~struck~~", "Зачёркнутый"],
					["==marked==", "Выделение"],
					["`code`", "Код в строке"],
					["[[Note]]", "Ссылка на заметку"],
					["[site](https://example.com)", "Ссылка на сайт"],
					["#tag", "Тег"],
				],
				failsItems: [
					["# Heading", "Заголовки"],
					["- [ ] step", "Чекбоксы — становятся подзадачей"],
					["> quote", "Цитаты"],
					["```", "Блоки кода"],
					["| a | b |", "Таблицы"],
					["![[image.png]]", "Вставки и картинки"],
					["  nested", "Отступы — строки выравниваются"],
				],
				issues: {
					heading: "заголовки не сохраняются — строка покажется текстом, начинающимся с #.",
					checkbox: "из-за чекбокса эта строка станет подзадачей, а не частью описания.",
					quote: "цитаты не сохраняются — строка покажется текстом, начинающимся с >.",
					codeblock: "блоки кода не сохраняются — каждая строка станет отдельным пунктом.",
					table: "таблицы не сохраняются — каждая строка таблицы станет отдельным пунктом.",
					rule: "разделитель покажется простыми дефисами.",
					embed: "вставки показываются текстом ссылки, а не картинкой или заметкой.",
					indent: "отступы убираются — все строки на одном уровне.",
				},
				issueLine: (line: number, message: string) => `Строка ${line}: ${message}`,
				moreIssues: (n: number) => `…и ещё ${n}`,
			},
			createNote: "Создать заметку",
			createNoteSaveFirst: "Сначала сохраните изменения — при создании заметки задача перечитывается из файла.",
			createNoteDefaultFolder: "по умолчанию",
			createNoteTooltip: (folder: string) => `Сделать эту задачу заметкой и привязать её сюда. Папка: ${folder}`,
			createNoteTooltipTemplate: (folder: string, template: string) =>
				`Сделать эту задачу заметкой и привязать её сюда. Папка: ${folder}, шаблон: ${template}`,
			matrix: {
				do: "Сделать",
				schedule: "Запланировать",
				delegate: "Поручить",
				eliminate: "Исключить",
				urgent: "Срочно",
				notUrgent: "Не срочно",
				important: "Важно",
				notImportant: "Не важно",
				unsorted: "Не разобрано",
				unsortedHint: "Ни один квадрант не соответствует их приоритету — перетащите задачу в матрицу",
				empty: "Перетащите сюда задачи",
				moveTo: (quadrant: string) => `Переместить: ${quadrant}`,
				renameHint: "Дважды щёлкните, чтобы переименовать",
			},
			tags: "Теги",
			tagsPlaceholder: "#работа #дом/дела",
			renameColumnHint: "Дважды щёлкните, чтобы переименовать",
			editTitle: "Изменить заголовок",
			editTitleHint: "Дважды щёлкните, чтобы изменить",
			titlePlaceholder: "Заголовок карточки…",
			priority: "Приоритет",
			priorityNone: "Без приоритета",
			priorityHighest: "Наивысший приоритет",
			priorityHigh: "Высокий приоритет",
			priorityMedium: "Средний приоритет",
			priorityLow: "Низкий приоритет",
			priorityLowest: "Наименьший приоритет",
			sort: "Сортировка",
			sortReverse: "Обратный порядок",
			sortLabels: {
				smart: "Умная",
				due: "По сроку",
				scheduled: "По запланированной дате",
				start: "По дате начала",
				priority: "По приоритету",
				created: "По дате создания",
				alpha: "По алфавиту",
			},
			sortCustom: "Своя",
			sortCustomOption: "Своя сортировка…",
			sortTitle: "Своя сортировка",
			sortHint:
				"Задачи сортируются по этим правилам по порядку: первое — основное, каждое следующее упорядочивает задачи, равные по предыдущим.",
			sortFields: {
				due: "Срок",
				scheduled: "Запланированная дата",
				start: "Дата начала",
				priority: "Приоритет",
				created: "Дата создания",
				alpha: "По алфавиту",
				status: "Статус",
			},
			sortAscending: "По возрастанию",
			sortDescending: "По убыванию",
			sortLevelFirst: "Сортировать по",
			sortLevelNext: "затем по",
			sortAddRule: "Добавить правило",
			sortRemoveRule: "Удалить правило",
			sortMoveUp: "Вверх",
			sortMoveDown: "Вниз",
			sortEmpty: "Правил пока нет — добавьте правило, иначе действует умная сортировка по умолчанию.",
			filter: "Фильтр",
			filterTitle: "Фильтр задач",
			filterPresets: {
				overdue: "Просрочено",
				today: "Сегодня",
				week: "На этой неделе",
				highPriority: "Высокий приоритет",
				noDate: "Без даты",
			},
			filterDue: "Дата",
			filterDueDesc: "Совпадает со сроком задачи или с её запланированной датой.",
			filterDueAny: "Любая",
			filterDueHasDate: "Есть дата",
			filterPriority: "Приоритет",
			filterPriorityLevels: {
				highest: "Наивысший",
				high: "Высокий",
				medium: "Средний",
				low: "Низкий",
				lowest: "Наименьший",
				none: "Нет",
			},
			filterStatus: "Статус",
			filterContexts: "Контексты",
			filterProjects: "Проекты",
			filterTags: "Теги",
			filterText: "Текст содержит",
			filterTextPlaceholder: "Поиск по тексту задач…",
			filterApply: "Применить",
			filterClear: "Сбросить",
			valueChange: "Изменить значение",
			dateTitle: "Задать дату",
			dateOn: "Дата",
			dateToday: "Сегодня",
			dateTomorrow: "Завтра",
			dateNextWeek: "На следующей неделе",
			dateClear: "Убрать дату",
			valueCustom: "Другое значение…",
			valueCustomTitle: "Задать значение",
			valueClear: "Убрать значение",
		},
	},

	// ---- Relative dates (tasks card) -----------------------------------
	dates: {
		today: "Сегодня",
		tomorrow: "Завтра",
		yesterday: "Вчера",
		daysAgo: (n: number) => `${n} ${plural(n, "день", "дня", "дней")} назад`,
		nextWeekday: (weekday: string) => {
			const day = String(weekday).toLowerCase();
			const word = day.endsWith("а") ? "Следующая" : day.endsWith("е") ? "Следующее" : "Следующий";
			return `${word} ${day}`;
		},
		lastWeekday: (weekday: string) => {
			const day = String(weekday).toLowerCase();
			const word = day.endsWith("а") ? "Прошлая" : day.endsWith("е") ? "Прошлое" : "Прошлый";
			return `${word} ${day}`;
		},
	},

	// ---- Recurrence rule labels (tasks card) ---------------------------
	recurrence: {
		repeats: "Повтор",
		units: {
			day: "день",
			week: "неделя",
			month: "месяц",
			year: "год",
		},
		everyOne: (unit: string) => {
			const forms: Record<string, string> = {
				"день": "каждый день",
				"неделя": "каждую неделю",
				"месяц": "каждый месяц",
				"год": "каждый год",
			};
			return `Повторяется ${forms[unit] ?? `каждый: ${unit}`}`;
		},
		everyMany: (count: number, unit: string) => {
			const forms: Record<string, [string, string, string, string]> = {
				"день": ["день", "дня", "дней", "каждый"],
				"неделя": ["неделю", "недели", "недель", "каждую"],
				"месяц": ["месяц", "месяца", "месяцев", "каждый"],
				"год": ["год", "года", "лет", "каждый"],
			};
			const f = forms[unit];
			if (!f) {
				return `Повторяется: каждые ${count} × ${unit}`;
			}
			return `Повторяется ${plural(count, f[3], "каждые", "каждые")} ${count} ${plural(count, f[0], f[1], f[2])}`;
		},
	},

	// ---- Clock greetings -----------------------------------------------
	clock: {
		greetingMorning: "Доброе утро",
		greetingAfternoon: "Добрый день",
		greetingEvening: "Добрый вечер",
		// One array per time-of-day bucket (see greetingBucket in cards.ts):
		// late night, early morning, morning, afternoon, evening, late evening.
		playfulGreetings: [
			[
				"Сидим за полночь?",
				"Жжём полуночную лампу?",
				"Хранилище не спит, да?",
				"Вам бы уже спать.",
			],
			[
				"Уже за работой в такую рань?",
				"Встаём вместе с солнцем?",
				"Сначала кофе, да?",
				"Смело — так рано вставать.",
			],
			[
				"Утро. Сделаем вид, что мы продуктивны.",
				"Заметки скучали по вам.",
				"Снова в деле.",
				"Новый день — новое хранилище.",
			],
			[
				"Дневная рутина.",
				"Всё ещё в строю?",
				"Продуктивность после обеда — амбициозно.",
				"Похоже, полдела уже сделано.",
			],
			[
				"Опять вы?",
				"Вечер. Заканчиваем или только начинаем?",
				"Ещё одну заметку — и всё?",
				"День подходит к концу. А вы — нет.",
			],
			[
				"Снова допоздна?",
				"День закончился, а идеи — нет.",
				"Не пора ли отдохнуть?",
				"Жжёте свечу с двух концов.",
			],
		] as string[][],
	},

	// ---- Countdown -----------------------------------------------------
	countdown: {
		now: "Сейчас",
		ago: (text: string) => `${text} назад`,
		year: (n: number): string => plural(n, "год", "года", "лет"),
		month: (n: number): string => plural(n, "месяц", "месяца", "месяцев"),
		day: (n: number): string => plural(n, "день", "дня", "дней"),
		hour: (n: number): string => plural(n, "час", "часа", "часов"),
		minute: (n: number): string => plural(n, "минута", "минуты", "минут"),
		second: (n: number): string => plural(n, "секунда", "секунды", "секунд"),
		/** Short forms for the Blocks style. */
		short: { year: "г", month: "мес", day: "д", hour: "ч", minute: "мин", second: "с" },
		noTarget: "Дата не задана",
		noTargetHint: "Выберите дату и время в настройках этой карточки.",
	},

	// ---- Card templates (Add card menu) --------------------------------
	templates: {
		music: "Музыка",
		"music-stereo": "Музыка (Stereo)",
		note: "Вставленная заметка",
		image: "Вставленное изображение",
		slideshow: "Слайд-шоу",
		"slideshow-notes": "Слайд-шоу заметок",
		base: "Вставленная база",
		excalidraw: "Рисунок Excalidraw",
		canvas: "Вставленный холст",
		daily: "Ежедневная заметка (сегодня)",
		periodic: "Периодическая заметка",
		journal: "Заметка из журнала",
		web: "Веб-страница (iframe)",
		bookmarks: "Закладки",
		favorites: "Избранное",
		recent: "Недавние файлы",
		"recent-modified": "Недавно изменённые",
		folder: "Папка",
		links: "Ссылки / панель запуска",
		templater: "Новая заметка из шаблона",
		clock: "Часы и приветствие",
		countdown: "Обратный отсчёт",
		tasks: "Задачи",
		calendar: "Мини-календарь",
		schedule: "Календарь",
		stats: "Статистика хранилища",
		search: "Запрос",
		searchbar: "Строка поиска",
		heatmap: "Тепловая карта активности",
		text: "Текст / быстрые записи",
		calculator: "Калькулятор",
		dataview: "Запрос Dataview",
		datacore: "Запрос Datacore",
		rss: "Лента RSS",
		jira: "Фильтр Jira",
		weather: "Погода",
		market: "Котировки",
		tension: "Мировая напряжённость",
		git: "Git",
		"operon-tasks": "Задачи Operon",
		"operon-board": "Доска Operon",
		"operon-agenda": "Повестка Operon",
		"operon-timer": "Таймер Operon",
		leaf: "Вид плагина (бета)",
		graph: "Граф",
		pet: "Питомец",
		"vault-pet": "Vault Pet",
		"vault-pet-house": "Дом Vault Pet",
		taskchute: "TaskChute",
		"taskchute-overview": "Обзор TaskChute",
		"taskchute-heatmap": "Тепловая карта TaskChute",
	},

	/** One line per template, shown under its name in the add-card picker and
	 * searched alongside it. Say what the card *shows* — the name already says
	 * what it is called. */
	templateDescriptions: {
		music: "Играет аудиофайлы из папки хранилища, очередь видна на карточке",
		"music-stereo": "Пульт для проигрывателя Navidrome из плагина Stereo",
		note: "Любая заметка, живой предпросмотр прямо на доске",
		image: "Картинка из хранилища, от края до края",
		slideshow: "Картинки из списка или папки либо заметки из папки, листаются по таймеру",
		"slideshow-notes": "Заметки из папки, по одной странице за раз",
		base: "Файл .base, отображаемый Базами Obsidian",
		excalidraw: "Рисунок Excalidraw с родными перемещением и масштабом",
		canvas: "Холст, по которому можно перемещаться прямо на месте",
		daily: "Всегда сегодняшняя заметка, создаётся по первому щелчку",
		periodic: "Заметка текущей недели, месяца или года из Periodic Notes",
		journal: "Текущая заметка журнала из плагина Journals",
		web: "Веб-страница в iframe, обновляется по таймеру",
		bookmarks: "Ваши закладки Obsidian — в один щелчок",
		favorites: "Заметки, которые вы отметили звёздочкой в Hearth",
		recent: "Файлы, которые вы открывали последними",
		"recent-modified": "Файлы, которые вы изменяли последними",
		folder: "Содержимое папки на один уровень вниз, с обозревателем за ним",
		links: "Панель запуска для ссылок, заметок, команд и папок",
		templater: "Кнопки, которые создают заметку из шаблона Templater в выбранной вами папке",
		clock: "Время, дата и приветствие",
		countdown: "Обратный отсчёт до выбранных даты и времени",
		tasks: "Флажки из вашего хранилища — списком или доской",
		calendar: "Месяц одним взглядом, с вашими заметками",
		schedule: "Месяц, неделя, день и список — с вашими событиями",
		stats: "Число заметок, слов и файлов в хранилище",
		search: "Сохранённый запрос, всегда актуальный",
		searchbar: "Поле поиска на доске — в рамке или без",
		heatmap: "Год активности в хранилище, день за днём",
		text: "Блокнот, который живёт на доске",
		calculator: "Вычисления, перевод единиц и курсы валют",
		dataview: "Запрос DQL или DataviewJS, отображаемый Dataview",
		datacore: "Запрос или скрипт Datacore",
		rss: "Заголовки из лент, на которые вы подписаны",
		jira: "Задачи из фильтра Jira или поиска JQL",
		weather: "Прогноз для выбранного места",
		market: "Акции, фонды, валюта и криптовалюта в реальном времени",
		tension: "Оценка Kagi News с помощью ИИ: насколько напряжена обстановка в мире",
		git: "Состояние репозитория с коммитом, pull и push",
		"operon-tasks": "Ваши задачи Operon, отфильтрованные как вам удобно",
		"operon-board": "Статусы конвейера Operon в виде столбцов доски",
		"operon-agenda": "Работа Operon на ближайшие дни, день за днём",
		"operon-timer": "Запущенный таймер учёта времени Operon, тикает в реальном времени",
		leaf: "Боковая панель другого плагина внутри карточки",
		graph: "Граф Obsidian внутри карточки",
		pet: "Маленький спутник, живущий на вашей доске",
		"vault-pet": "Питомец из плагина Vault Pet, растёт вместе с вашими записями",
		"vault-pet-house": "Дом Vault Pet — задания, справочник, значки и статистика",
		taskchute: "Сегодняшние задачи TaskChute — запускайте, останавливайте и смотрите, что дальше",
		"taskchute-overview": "Неделя работы в TaskChute: завершено, минуты, день за днём",
		"taskchute-heatmap": "Активность TaskChute в виде тепловой карты минут по дням",
	},

	// ---- Add-card picker -----------------------------------------------
	cardPicker: {
		title: "Добавить карточку",
		searchPlaceholder: "Поиск карточек…",
		allCards: "Все карточки",
		noMatches: "Подходящих карточек нет.",
		/** Badge on a card whose plugin (or other dependency) is missing. */
		requires: (name: string) => `Требуется: ${name}`,
		missingNotice: (name: string) =>
			`Недоступно: ${name} — до тех пор карточка будет показывать подсказку.`,
		installLink: (name: string) => `Установить: ${name}`,
		categories: {
			notes: "Заметки и файлы",
			planning: "Планирование",
			vault: "Обзор хранилища",
			tools: "Инструменты",
			integrations: "Интеграции",
			fun: "Развлечения",
		},
		request: {
			railLabel: "Предложить карточку",
			heading: "Предложить карточку",
			intro:
				"Не хватает чего-то? Опишите карточку, которая, по-вашему, нужна Hearth: что " +
				"она должна показывать и откуда брать данные.",
			footPrompt: "Не то, что вы искали?",
			footLink: "Предложить карточку",
			githubTitle: "Открыть задачу на GitHub",
			githubDesc:
				"Публично, доступно для поиска и лучше всего подходит для обсуждения идеи. Нужна учётная запись GitHub.",
			githubAction: "Открыть GitHub",
			emailTitle: "Отправить письмо",
			emailDesc: "Напрямую автору, если вы не хотите пользоваться GitHub. Откроется ваша почтовая программа.",
			emailAction: "Открыть почту",
			prefilledNote:
				"В обоих случаях откроется заготовка с несколькими подсказками и версиями Hearth и Obsidian — перед отправкой можно изменить что угодно.",
		},
	},

	// ---- File-type filter labels ---------------------------------------
	fileTypes: {
		folders: "Папки",
		markdown: "Заметки",
		excalidraw: "Excalidraw",
		canvas: "Холст",
		bases: "Базы",
		images: "Изображения",
		videos: "Видео",
		audio: "Аудио",
		pdf: "PDF",
		documents: "Документы",
		spreadsheets: "Таблицы",
		presentations: "Презентации",
		threeD: "3D",
		other: "Прочее",
	},

	// ---- Export / import (portable packages) ---------------------------
	portable: {
		exportModal: {
			title: "Поделиться доской",
			saveFile: "Сохранить файл",
			publishRemovesTitle: "Удаляется до того, как доска покинет это хранилище",
			/** Points at the disclosure below, which lists the same groups with
			 * the actual values under each — so the two read as one thing rather
			 * than as two lists that might disagree. */
			publishRemovesTune:
				"Подробности ниже перечисляют те же группы с точными значениями и позволяют изменить, что будет удалено.",
			/** Named one by one rather than summarised. "Your private
			 * information is removed" is a promise; this is a list somebody can
			 * check, and the details section below lists the actual values. */
			// Worded to match `groups` below one for one, because they are the
			// same four things and somebody reading both should be able to tell.
			publishRemoves: [
				"Пути к заметкам и папкам — всё, на что доска указывает в вашем хранилище",
				"Ленты календарей, закрытые хосты, ваше местоположение и активы",
				"Текст, который вы ввели на доске — содержимое текстовой карточки, последняя сумма калькулятора",
				"Учётные данные — токен Jira и всё остальное, что может хранить карточка",
			],
			publishKeeps:
				"Остаётся то, из чего состоит доска: раскладка, оформление, цвета, картинки, настройки карточек, поиски и запросы, а также любая публичная страница или лента, которую она показывает. Откройте подробности ниже, чтобы увидеть точные значения и изменить, что будет удалено.",
			intro:
				"Сохраняет эту доску в файл. Всё, что определяет её вид, переносится вместе с ней, поэтому в другом хранилище она выглядит так же.",
			name: "Название",
			nameDesc: "Как эта доска называется в файле. По умолчанию — собственное название доски.",
			description: "Описание",
			descriptionDesc: "Необязательно. Строка-другая о том, для чего эта доска.",
			snapshot: "Снимок этой доски",
			snapshotDesc:
				"Снимок доски в её нынешнем виде — с прокруткой, поэтому длинная доска снимается целиком. Содержимое карточек предварительно скрывается; шапка, панель инструментов и названия карточек остаются, как и карточки, в которых нет ничего вашего, например часы.",
			/** Shown once there is a picture. The one thing being asked of the
			 * author, said as the thing it is: look at it. */
			snapshotCheck:
				"Посмотрите на него перед публикацией. Всё, что можно прочитать на снимке, смогут прочитать все — щёлкните по нему, чтобы увидеть в полном размере.",
			snapshotTake: "Сделать снимок",
			snapshotRetake: "Сделать заново",
			snapshotWorking: "Делаю снимок…",
			snapshotEnlarge: "Открыть снимок в полном размере",
			snapshotTaken: (kb: number) =>
				`${kb} КБ — именно это будет опубликовано и именно это увидят все, кто просматривает галерею.`,
			/** The gate in front of publishing. Named as a question about this
			 * picture, because that is what it is: the redaction is a rule, and
			 * the author is the only one who can tell whether it read this board
			 * right. */
			snapshotConfirm: "Я посмотрел(а) — ничего личного на снимке не прочитать",
			snapshotConfirmDesc:
				"Щёлкните по снимку, чтобы увидеть его в полном размере и прочитать. Названия карточек, шапка и всё, что карточка показывает не из ваших данных, там быть должно; текст заметки, задача, имя файла, событие, число из вашей жизни — нет. Публикация ждёт вашего подтверждения.",
			snapshotConfirmRequired:
				"Сначала посмотрите на снимок, затем включите «Я посмотрел(а)».",
			/** What to do when the answer is no. Said in the same shape as the
			 * "this board becomes public" warning above, a little more firmly:
			 * not "publish anyway", because a picture that got past the blanking
			 * is a bug, and the next person it happens to won't be looking. */
			snapshotLeak:
				"Если на снимке можно прочитать что-то ваше, не публикуйте эту доску: снимок нельзя будет вернуть, когда люди её установят. Лучше сообщите нам — это ошибка в скрытии содержимого, и её стоит исправить, пока она не коснулась кого-то ещё.",
			snapshotLeakReport: "Сообщить на GitHub",
			snapshotFailed: "Hearth не удалось сделать снимок доски.",
			snapshotRequired:
				"Для записи в галерее нужен снимок доски. Сначала сделайте его — вы сможете посмотреть на него до отправки.",
			snapshotUnavailable:
				"Для публикации нужен снимок доски, а эта сборка не умеет его делать — снимки требуют приложения для компьютера. Вы всё равно можете сохранить доску в файл и опубликовать её из хранилища на компьютере.",
			snapshotNotActive:
				"Для публикации нужен снимок доски, а Hearth может снять только открытую доску. Сначала переключитесь на эту доску, затем публикуйте.",
			theme: "Рекомендуется с моей темой",
			themeDesc: (name: string) =>
				`Указать, что доска рассчитана на тему «${name}», которой вы пользуетесь. Это пометка для того, кто её установит, — на его стороне ничего не устанавливается и не меняется.`,
			themeNone:
				"Вы используете стандартный вид Obsidian, поэтому рекомендовать нечего. Если доска сделана под какую-то тему, сначала переключитесь на стороннюю тему.",
			tags: "Теги",
			tagsDesc: "Необязательно, через запятую. Полезно, если доска попадёт туда, где её можно просматривать.",
			tagsPlaceholder: "писательство, минимализм, тёмная",

			// ---- Identity ----
			identity: "Опубликовано как",
			identityDesc:
				"Создаётся для вас из ключа, который остаётся в этом хранилище. Это один и тот же " +
				"псевдоним для всего, что вы публикуете; он ничего не говорит о том, кто вы, и, " +
				"поскольку каждый файл подписывается этим ключом, никто другой не может " +
				"публиковать под ним. Скопируйте ключ, чтобы перенести псевдоним на " +
				"другую установку.",
			identityNew:
				"У вас его ещё нет. Это анонимный псевдоним, созданный из ключа, который никогда не " +
				"покидает это хранилище, — без учётной записи и почты, ничего о том, кто вы.",
			identityCreate: "Создать мой псевдоним",
			identityCreated: (handle: string) =>
				`Вы публикуете как ${handle}. Скопируйте ключ восстановления и храните его в надёжном месте — это единственный способ вернуть этот псевдоним.`,
			identityCopy: "Скопировать мой ключ восстановления",
			identityUnsaved:
				"Сохраните ключ восстановления в надёжном месте, пока он не понадобился. Он хранится " +
				"только в этом хранилище, поэтому, если вы его потеряете, сбросить его нельзя и " +
				"спросить не у кого — псевдоним и всё, что вы под ним опубликовали, будет " +
				"потеряно.",
			identityCopied:
				"Ключ восстановления скопирован. Храните его в надёжном месте — это единственный способ вернуть этот псевдоним.",
			identityCopyFailed: (key: string) => `Ваш ключ восстановления: ${key}`,
			identityRestore: "Использовать ключ с другой установки",
			identityReplaceTitle: "Заменить ваш псевдоним?",
			identityReplaceWarning:
				"Вы ещё не скопировали нынешний ключ восстановления, а вставка другого поверх него необратима — единственная копия хранится в этом хранилище. Всё, что вы уже опубликовали под нынешним псевдонимом, останется опубликованным, но публиковать под ним вы больше не сможете. Если ключ может понадобиться, сначала скопируйте его.",
			identityReplaceConfirm: "Заменить",
			identityRestoreLabel: "Ключ восстановления",
			identityRestored: (name: string) => `Теперь вы публикуете как ${name}.`,
			identityRestoreFailed: "Это не ключ восстановления Hearth.",

			// ---- What travels ----
			contents: "Что включить",
			embedAssets: "Включить фон и изображения",
			embedAssetsDesc:
				"Переносит в файле фоновую картинку доски, значки-изображения и все явно заданные картинки слайд-шоу, чтобы доска выглядела правильно в хранилище, где их никогда не было. Файл становится больше. Отключите для резервной копии собственного хранилища, где картинки и так на месте.",
			referenceNote: (paths: number, feeds: number) => {
				const parts: string[] = [];
				if (paths > 0) {
					parts.push(`${paths} ${plural(paths, "путь", "пути", "путей")} из этого хранилища`);
				}
				if (feeds > 0) {
					parts.push(`${feeds} ${plural(feeds, "ссылка", "ссылки", "ссылок")} на ленту календаря`);
				}
				return `В нынешнем виде в файле будут упоминаться: ${parts.join(" и ")}. Именно поэтому он годится как ваша резервная копия — и именно это убирает переключатель выше для публикуемой доски.`;
			},
			stripPrivate: "Не включать мои личные данные",
			stripPrivateDesc:
				"Удаляет части доски, которые относятся к вам, а не к оформлению: пути к заметкам и папкам, ссылки на ленты календарей, ваше местоположение и всё, что вы ввели в текстовой карточке. Доска выглядит точно так же — карточки просто приходят ни на что не указывая, а тот, кто скачает доску, всё равно должен это заполнить. Оставьте выключенным для копии собственной доски, которой нужны её пути.",

			// ---- The details disclosure ----
			detailsSummary: "Посмотреть и настроить, что именно переносится",
			flatten: "Скопировать настройки оформления этого хранилища на доску",
			flattenDesc:
				"Большая часть внешнего вида доски — сетка, отступы, поверхности карточек, фон, шапка — это настройки всего хранилища, а доска хранит только то, что переопределяет. Эта настройка записывает итоговые значения прямо на доску, чтобы она выглядела одинаково в чужом хранилище, а не подхватывала его оформление. Если выключить, доска несёт только свои переопределения и подстраивается под то место, куда попадёт.",
			/** Said on each pinned row, where the switch cannot be moved. */
			groupPinned: "При публикации всегда удаляется.",
			stripIntro:
				"Каждая группа ниже удаляется из файла. Под ней перечислено, что именно будет удалено, — это настоящий список, составленный по этой доске.",
			carriedIntro:
				"Ничего не исключено, поэтому здесь всё, что в файле указывает наружу. Включите «Не включать мои личные данные» выше, чтобы удалить первые три группы.",
			carriedNothing: "Эта доска ни на что за своими пределами не указывает.",
			// The same four names the publish summary above uses, plus the two
			// it doesn't remove. A reader comparing the two lists should be able
			// to line them up without wondering whether they mean the same thing.
			// Named as the *action*, not as the subject. "Note and folder paths"
			// beside a switch that is on reads just as easily as "include note
			// and folder paths", which is the opposite of what it does — and
			// nobody should have to infer the direction of a privacy control
			// from a heading two rows above it.
			groups: {
				paths: "Удалить пути к заметкам и папкам",
				private: "Удалить ленты календарей, закрытые хосты, ваше местоположение и активы",
				content: "Удалить текст, введённый на доске",
				queries: "Удалить поиски и запросы Dataview",
				plugins: "Удалить идентификаторы команд и типы видов",
			},
			groupDesc: {
				paths: "Всё, на что эта доска указывает в вашем хранилище, и папка, из которой взята каждая вставленная картинка. Сами картинки по-прежнему переносятся, если включён переключатель про фон выше, — удаляется папка, в которой они лежали.",
				private: "Ссылки на календари ICS (любой, у кого она есть, может читать этот календарь), внутренний хост Jira, место, заданное в карточке погоды, а также единицы и стоимость в портфеле.",
				content: "Содержимое текстовой карточки и последний ввод калькулятора — всё, что вы набросали на своей доске.",
				queries: "По умолчанию выключено: доска без своих запросов перестаёт что-либо делать. Стоит включить, если в запросе указана закрытая папка.",
				plugins: "По умолчанию выключено: здесь названы плагины, а не вы. Если их удалить, кнопки, которые их запускали, ничего не будут делать.",
			},
			groupEmpty: "На этой доске ничего нет.",
			stripTotal: (n: number) =>
				n === 0
					? "С этой доски ничего не будет удалено."
					: `Будет удалено: ${n} ${plural(n, "значение", "значения", "значений")}.`,
			stripResidual: (n: number) =>
				`Экспортировано, но значений, похожих на пути хранилища, ещё осталось: ${n}. Лучше открыть файл, прежде чем делиться им.`,

			signFailed:
				"Экспортировано, но подписать не удалось, поэтому при импорте файл будет без автора. Возможно, ваш ключ восстановления повреждён — попробуйте вставить его снова.",
			exportButton: "Экспорт",
			assetsSkipped: (paths: string) =>
				`Экспортировано, но эти картинки не вошли (слишком большие или их больше нет в хранилище): ${paths}`,
		},
		importModal: {
			title: "Импорт",
			kinds: {
				dashboard: "Одна доска",
				layout: "Раскладка доски",
				settings: "Полная резервная копия настроек",
			},
			by: (author: string) => `автор: ${author}`,
			signatureInvalid:
				"Этот файл называет автора, но его подпись не сходится — либо его изменили " +
				"после подписания, либо кто-то поставил на нём псевдоним другого автора. Он " +
				"показан без автора. На остальной импорт это не влияет.",
			madeWith: (version: string) => `Hearth ${version}`,
			cardCount: (n: number) => `${n} ${plural(n, "тип карточки", "типа карточек", "типов карточек")}`,
			assetCount: (n: number) =>
				`Вместе с ним ${plural(n, "приходит", "приходят", "приходят")} ${n} ${plural(n, "картинка", "картинки", "картинок")}`,
			pathCount: (n: number) =>
				`Указывает на ${n} ${plural(n, "путь", "пути", "путей")} в хранилище`,
			needsPlugins: (plugins: string) => `Нужны плагины: ${plugins}`,
			mode: "Как импортировать",
			modeDesc: "При добавлении ваши собственные настройки остаются нетронутыми.",
			modeAdd: "Добавить как новую доску",
			modeAddBoards: "Добавить её доски к моим",
			modeReplaceBoard: (name: string) => `Обновить «${name}» на месте`,
			modeReplaceAll: "Заменить все мои настройки",
			replaceAllWarning:
				"Ваши доски и все настройки Hearth будут заменены теми, что в этом файле. Это нельзя отменить.",
			heads: "Стоит знать",
			missingPlugins: (plugins: string) =>
				`Не установлены или не включены здесь: ${plugins}. Эти карточки будут пустыми, пока их не будет.`,
			missingPaths: (n: number, sample: string) =>
				`В вашем хранилище нет ${n} ${plural(n, "заметки или папки", "заметок или папок", "заметок или папок")}, на которые указывает эта доска (${sample}${n > 3 ? ", …" : ""}).`,
			remoteContent: (n: number) =>
				`При открытии из интернета ${plural(n, "загружается", "загружаются", "загружаются")} ${n} ${plural(n, "объект", "объекта", "объектов")}.`,
			missingFine:
				"Ничто из этого не мешает импорту — карточки перенесутся, и вы сможете указать им свои заметки.",
			importButton: "Импортировать",
			addedOne: (name: string) => `Добавлено: «${name}».`,
			addedMany: (n: number) => `Добавлено досок: ${n}.`,
			replacedOne: (name: string) => `Обновлено: «${name}».`,
			restored: "Настройки восстановлены.",
			assetsWritten: (n: number) =>
				`${n} ${plural(n, "картинка сохранена", "картинки сохранены", "картинок сохранено")} в вашем хранилище.`,
			warnMissingPaths: (n: number) =>
				`Не найдено путей, указанных в файле: ${n}.`,
			warnMissingPlugins: (n: number) =>
				`Не включено плагинов, которые нужны доске: ${n}.`,
			warnTaskFields:
				"Его карточки задач используют настраиваемые поля — включите настройку полей задач в «Настройки → Интеграции», чтобы их увидеть.",
			warnUnknownCards: "Некоторым карточкам нужна более новая версия Hearth, поэтому они не вошли.",
			warnAssets: "Некоторых картинок не оказалось в файле.",
		},
	},

	// ---- Dashboard gallery ---------------------------------------------
	gallery: {
		/** The closed list in `src/gallery/categories.ts`. Ids are stored, so a
		 * name may be reworded freely but an id may never be. */
		categories: {
			productivity: "Продуктивность",
			planning: "Планирование и календарь",
			study: "Учёба и исследования",
			writing: "Тексты и дневник",
			work: "Работа и проекты",
			personal: "Личное и дом",
			minimal: "Минимализм",
			dense: "Много информации",
			other: "Всё остальное",
		},
		sorts: {
			trending: "В тренде",
			top: "С лучшими оценками",
			new: "Новые",
			downloads: "Самые установленные",
		},
		browse: {
			title: "Галерея досок",
			openLabel: "Галерея",
			openAria: "Открыть галерею досок",
			searchPlaceholder: "Поиск досок…",
			all: "Все доски",
			mine: "Опубликованные мной",
			scopeLabel: "Категория",
			sortLabel: "Сортировка",
			refresh: "Обновить",
			publish: "Опубликовать доску",
			loading: "Загрузка…",
			empty: "Пока ничего нет.",
			emptySearch: (query: string) => `Ничего не найдено по запросу «${query}».`,
			emptyMine:
				"Вы пока ничего не опубликовали. Опубликуйте доску, и она появится здесь.",
			results: (shown: number, total: number) =>
				total > shown ? `${shown} из ${total}` : `${shown} ${plural(shown, "доска", "доски", "досок")}`,
			more: "Показать ещё",
			byAuthor: (handle: string) => `автор: ${handle}`,
			anonymous: "без автора",
			downloads: (n: number) => `${n} ${plural(n, "установка", "установки", "установок")}`,
			score: (n: number) => `${n > 0 ? "+" : ""}${n}`,
			cardCount: (n: number) => `${n} ${plural(n, "карточка", "карточки", "карточек")}`,
			pluginBoard: "Содержит вид плагина",
			noPicture: "Нет картинки",
			needsIdentity:
				"Просматривать и устанавливать можно и без него, но для голосования и публикации нужен псевдоним. Hearth создаст анонимный по ключу, который не покидает это хранилище.",
			needsIdentityVote:
				"Для голосования нужен псевдоним. Hearth создаст анонимный по ключу, который не покидает это хранилище: без учётной записи и без сведений о вас. Создать сейчас?",
		},
		detail: {
			install: "Установить",
			installing: "Загрузка…",
			installAria: (name: string) => `Установить: ${name}`,
			enlarge: "Открыть картинку в полном размере",
			profile: (handle: string) => `Всё от автора ${handle}`,
			upvoteAria: "Проголосовать за",
			downvoteAria: "Проголосовать против",
			published: (when: string) => `Опубликовано: ${when}`,
			updated: (when: string) => `Обновлено: ${when}`,
			version: (v: string) => `Версия автора: ${v}`,
			theme: (name: string) => `Рекомендуется с темой «${name}»`,
			madeWith: (v: string) => `Создано в Hearth ${v}`,
			contents: "Что на этой доске",
			requires: "Что требуется",
			requiresPlugins: "Плагины",
			requiresViews: "Встроенные виды",
			requiresSettings: "Настройки",
			nothingRequired: "Ничего, кроме самого Hearth.",
			size: (kb: number) => `${kb} КБ`,
			remote: (n: number) =>
				n === 1
					? "Один элемент на этой доске загружается из интернета."
					: `${n} ${plural(n, "элемент", "элемента", "элементов")} на этой доске ${plural(n, "загружается", "загружаются", "загружаются")} из интернета.`,
			noRemote: "Ничего на этой доске не загружается из интернета.",
			unverified:
				"У этой доски нет проверяемой подписи, поэтому установить автора невозможно.",
			tags: "Теги",
		},
		profile: {
			title: (handle: string) => handle,
			subtitle:
				"Анонимный псевдоним, созданный из ключа подписи. Он ничего не говорит о том, кто это, — только что всё это сделал один и тот же автор.",
			karma: "Карма",
			karmaHint: "Все голоса «за» по всему, что опубликовал автор, минус все голоса «против».",
			totalDownloads: "Установки",
			published: (n: number) => `${n} ${plural(n, "доска", "доски", "досок")}`,
			firstSeen: (when: string) => `Первая публикация: ${when}`,
			empty: "Под этим псевдонимом ничего не опубликовано.",
		},
		comments: {
			heading: (n: number) => `${n} ${plural(n, "комментарий", "комментария", "комментариев")}`,
			headingEmpty: "Комментарии",
			none: "Пока ничего. Напишите первым.",
			placeholder: "Задайте вопрос или расскажите, как это сработало у вас…",
			post: "Отправить",
			remove: "Удалить комментарий",
		},
		publish: {
			title: "Публикация в галерее",
			intro:
				"Помещает эту доску в галерею, где её сможет найти и установить любой пользователь этой галереи Hearth.",
			category: "Категория",
			categoryDesc: "Для чего эта доска. По ней её находят.",
			button: "Опубликовать",
			publishing: "Публикация…",
			/** Said before the upload, not after: a published board is copied by
			 * strangers, and neither an unpublish nor an edit reaches the copies. */
			warning:
				"Эта доска станет общедоступной: любой пользователь этой галереи сможет найти и установить её. Вы можете отозвать её в любой момент, но у тех, кто уже установил, копия останется.",
			needsName: "Дайте доске название, прежде чем публиковать её.",
			residual: (n: number) =>
				`Задержано: после очистки ${n} ${plural(n, "значение", "значения", "значений")} ${plural(n, "всё ещё похоже", "всё ещё похожи", "всё ещё похожи")} на пути из вашего хранилища. Проверьте раздел с подробностями перед публикацией.`,
			done: (name: string) => `«${name}» опубликована в галерее.`,
			/** The gallery took it but is holding it back — its own check saw
			 * something that still looks like a path from your vault. */
			doneHeld: (name: string) =>
				`Галерея приняла «${name}», но задержала для проверки: что-то в ней всё ещё похоже на путь из вашего хранилища. Пока это не проверят, доска не появится в списке.`,
			doneUpdate: (name: string) => `«${name}» обновлена в галерее.`,
			/** Beside the remove button on your own entry: publish the board
			 * again, over this listing rather than beside it. */
			update: "Обновить",
			/** While it is reading the entry to work out which board it is. */
			updateChecking: "Проверка…",
			updateDesc: "Опубликовать эту доску заново поверх этой записи.",
			updateMissing:
				"В этом хранилище нет доски, из которой это было опубликовано: она удалена или находится в другом хранилище. Публикация отсюда создала бы вторую запись, поэтому обновлять нечего.",
			/** Nothing has said which board this is yet — an entry published
			 * before Hearth kept the note, or to a gallery too old to be asked.
			 * The button still works: pressing it reads the entry to find out. */
			updateUnknown:
				"Hearth пока не знает, какая из ваших досок соответствует этой записи. Нажмите «Обновить», и он прочитает запись, чтобы это выяснить.",
			unpublish: "Удалить из галереи",
			unpublishConfirm: (name: string) =>
				`Удалить «${name}» из галереи? У тех, кто уже установил её, копия останется; новые пользователи её не найдут.`,
			unpublished: "Удалено из галереи.",
		},
		settings: {
			heading: "Галерея досок",
			host: "Адрес галереи",
			hostDesc:
				"Галерея, которую Hearth просматривает и в которую публикует. Ничего не загружается, пока вы её не откроете, и ничего не отправляется, пока вы не опубликуете. Очистите это поле, чтобы полностью отключить галерею — она останется выключенной. Только https (или http на localhost для галереи, которую вы запускаете сами).",
			hostPlaceholder: "https://gallery.example.com",
			hostInvalid: "Hearth не будет обращаться по такому адресу. Используйте https или http на localhost.",
			hostCleared: "Галерея отключена.",
			hostSet: (host: string) => `Адрес галереи: ${host}.`,
			browse: "Открыть галерею",
			browseDesc: "Доски, опубликованные другими людьми, и ваши собственные.",
			browseButton: "Открыть галерею",
		},
		errors: {
			noHost:
				"Галерея не настроена. Укажите адрес галереи в настройках Hearth, в разделе «Галерея досок».",
			externalCallsOff:
				"Галерея — это сервер в интернете, а в этом хранилище включён параметр «Отключить внешние запросы». Выключите его, чтобы просматривать галерею или публиковать в ней.",
			offline: "Не удалось связаться с галереей. Возможно, она недоступна или это устройство не в сети.",
			badResponse: "Этот адрес ответил, но не как галерея Hearth.",
			unauthorized: "Галерея не приняла идентификатор этого хранилища.",
			forbidden: "Галерея не разрешила этому хранилищу такое действие.",
			rateLimited: "Галерея просит вас не торопиться. Повторите через несколько минут.",
			tooLarge: "Эта доска слишком велика для галереи. Отключите обои или уменьшите их.",
			rejected: (why: string) => `Галерея отклонила запрос: ${why}`,
			notFound: "В галерее этого нет.",
			server: "При обработке запроса в галерее возникла ошибка.",
			unsigned:
				"Hearth не смог подписать файл, поэтому доска не опубликована: у неподписанной доски нет доказуемого автора.",
		},
	},

	// ---- Layout import errors ------------------------------------------
	layout: {
		invalidJson: "Это не корректный JSON.",
		notAnObject: "Раскладка должна быть объектом JSON.",
		noValidDashboards: "В раскладке нет ни одной корректной доски.",
		noValidCards: "В раскладке нет ни одной корректной карточки.",
		notAHearthLayout:
			'Это не раскладка Hearth: нет массива "dashboards" или "cards".',
		notHearthSettings:
			'Это не резервная копия настроек Hearth: нет метки "hearthSettings" или раскладки.',
	},

	// ---- A vault item's menu (src/filemenu.ts) ----------------------------
	// ---- Cards with views (#385, src/cardviews.ts) -------------------------
	views: {
		switcherAria: "Виды",
		switchTo: (label: string) => `Переключить на: ${label}`,
		chooseView: "Выберите вид",
		nextViewAria: (label: string) => `Показать следующий вид (${label})`,
		merged: "Объединено. Вернуть обратно можно в настройках карточки, в разделе «Виды».",
		tuiHelp: "Следующий или предыдущий вид карточки с видами",
		editor: {
			tab: "Виды",
			heading: "Виды",
			headingDesc:
				"В карточке может быть несколько видов, каждый — карточка любого типа, и между ними можно переключаться. У каждого вида своё содержимое; размер, цвета и поверхность общие, они принадлежат карточке.",
			kindShown: (kind: string) => `${kind} · показан`,
			edit: "Изменить содержимое этого вида",
			show: "Показать этот вид в карточке",
			moveUp: "Выше",
			moveDown: "Ниже",
			detach: "Вынести в отдельную карточку",
			detached: "Вынесено на доску как отдельная карточка.",
			remove: "Удалить этот вид",
			removeTitle: "Удалить этот вид?",
			removeMessage: (label: string) => `«${label}» и его содержимое будут удалены из этой карточки.`,
			removeConfirm: "Удалить",
			add: "Добавить вид",
			addDesc: "Новая карточка любого типа как следующий вид этой.",
			addNew: "Новый вид…",
			merge: "Объединить карточку с этой",
			mergeDesc:
				"Карточка, уже лежащая на этой доске, становится следующим видом этой, сохраняя своё содержимое. То же происходит, если в режиме расстановки удержать карточку над другой и отпустить.",
			mergeButton: "Объединить",
			withViews: (name: string, count: number) => `${name}, ${count} ${plural(count, "вид", "вида", "видов")}`,
			split: "Разделить на отдельные карточки",
			splitDesc: "Каждый вид возвращается на доску как отдельная карточка.",
			splitButton: "Разделить",
			splitTitle: "Разделить эту карточку?",
			splitMessage: (count: number) => `Её ${count} ${plural(count, "вид станет отдельной карточкой", "вида станут отдельными карточками", "видов станут отдельными карточками")} на доске.`,
			splitConfirm: "Разделить",
			editing: "Редактируемый вид",
			editingDesc: "Какой вид меняют настройки ниже.",
			label: "Подпись в переключателе",
			labelDesc: "Если пусто, переключатель назовёт вид по его содержимому или типу.",
			icon: "Значок в переключателе",
			iconDesc: "Название значка Lucide. Если пусто, значок выбирается по типу вида.",
			switcher: "Переключатель",
			placement: "Положение",
			placementDesc:
				"Где находится переключатель. «Автоматически» помещает его в заголовок карточки с названием и в правый верхний угол карточки без названия.",
			placements: {
				auto: "Автоматически",
				header: "В заголовке",
				"header-tabs": "В заголовке, рядом с названием",
				"header-replace": "Вместо заголовка",
				"top-left": "Левый верхний угол",
				"top-center": "Сверху по центру",
				"top-right": "Правый верхний угол",
				"bottom-left": "Левый нижний угол",
				"bottom-right": "Правый нижний угол",
				hidden: "Скрыт",
			},
			hiddenNote: "Переключатель не отображается. Виды меняются смахиванием, по таймеру или из настроек карточки.",
			style: "Стиль",
			styleDesc: "Как показаны варианты. Список лучше подходит для многих видов на узкой карточке.",
			styles: {
				tabs: "Вкладки",
				dropdown: "Список",
				dots: "Точки",
				icons: "Значки",
			},
			labelStyle: "На вкладках",
			labelStyleDesc: "Что показано на каждой вкладке.",
			labels: {
				label: "Подпись",
				icon: "Значок",
				both: "Значок и подпись",
			},
			reveal: "Показывать переключатель",
			revealDesc: "Переключатель в углу может не мешать, пока указатель не окажется над карточкой.",
			reveals: {
				always: "Всегда",
				hover: "При наведении",
			},
			rotate: "Менять каждые (секунд)",
			rotateDesc:
				"Переходить к следующему виду по таймеру; пауза, пока на карточку наведён указатель или в ней идёт ввод. Пусто — выключено; не меньше 3 секунд.",
			rotateOff: "Выкл.",
			swipe: "Переключение смахиванием",
			swipeDesc: "На сенсорном экране смахивание вбок по карточке переходит к следующему или предыдущему виду.",
			remember: "Запоминать показанный вид",
			rememberDesc:
				"Начинать с последнего показанного вида, в том числе после перезапуска. Тогда каждое переключение сохраняется, а синхронизируемое хранилище получает это как изменение.",
			narrow: "На узкой доске",
			narrowDesc: "Оставить переключатель или показать каждый вид отдельной карточкой, одну под другой.",
			narrows: {
				switcher: "Оставить переключатель",
				split: "Карточка на каждый вид",
			},
		},
	},

	fileMenu: {
		newNote: "Новая заметка",
		newFolder: "Новая папка",
		rename: "Переименовать…",
		makeCopy: "Создать копию",
		delete: "Удалить",
		untitled: "Без названия",
		folderName: "Название папки",
		newName: "Новое название",
		exists: (name: string) => `«${name}» уже существует.`,
		invalidName: "Название не может содержать / \\ или :.",
	},

	// ---- Terminal mode (src/tui/) -----------------------------------------
	tui: {
		boardLabel: "Доска, терминальный режим",
		cardMenu: "Меню карточки",
		removeCard: "Удалить карточку",
		resize: "Потяните для изменения размера",
		moveUp: "Выше",
		moveDown: "Ниже",
		moveBoardLeft: "Доску влево",
		moveBoardRight: "Доску вправо",
		moreBoards: (n: number) => `Ещё ${n} ${plural(n, "доска", "доски", "досок")} — список всех`,
		emptyBoard: "Эта доска пуста.",
		emptyBoardHint: "Нажмите F7 или n, чтобы добавить карточку.",
		moved: (title: string) => `Перемещено: ${title}`,
		scroll: (first: number, total: number) => `${first}/${total}`,
		arrangeFoot: "стрелки — перемещение · shift+стрелки — размер · x — удалить",
		arrangeHint: "Потяните рамку, чтобы переместить, или её угол, чтобы изменить размер.",
		arranging: "Расстановка",
		arrange: "Расстановка",
		doneArranging: "Готово",
		arrangeOn: "Расстановка. Стрелки двигают выбранную карточку; F2 — завершить.",
		arrangeOff: "Раскладка сохранена.",
		menuDetail: "Открыть крупно",
		menuZoom: "Во весь размер",
		menuRefresh: "Обновить",
		menuSettings: "Настройки карточки",
		menuPin: "Закрепить на всех досках",
		menuUnpin: "Открепить от всех досок",
		menuDuplicate: "Дублировать",
		menuRemove: "Удалить карточку",
		searchLabel: "Поиск:",
		restingHint: "Tab — между карточками · ↑↓ внутри · Enter — открыть · m — меню · F1 — справка",
		cardCount: (n: number) => `${n} ${plural(n, "карточка", "карточки", "карточек")}`,
		refreshed: (n: number) => `${plural(n, "Обновлена", "Обновлено", "Обновлено")} ${n} ${plural(n, "карточка", "карточки", "карточек")}.`,
		noSearch: "На этой доске строка поиска скрыта.",
		noFilter: "У выбранной карточки нет фильтра.",
		noSort: "В выбранной карточке нечего сортировать.",
		schemeSet: (name: string) => `Цветовая схема: ${name}`,
		schemes: {
			theme: "Тема Obsidian",
			htop: "Htop",
			hearth: "Hearth",
			amber: "Янтарная",
			paper: "Бумага",
		},
		quitTitle: "Выйти из терминального режима?",
		quitMessage:
			"Hearth вернётся к графическому оформлению. Терминальный режим можно снова включить в разделе «Настройки → Hearth → Оформление».",
		quitConfirm: "Выйти из терминального режима",
		fn: {
			help: "Справка",
			arrange: "Расстан.",
			search: "Поиск",
			filter: "Фильтр",
			refresh: "Обновить",
			sort: "Сортир.",
			add: "Добавить",
			board: "Доска",
			scheme: "Цвета",
			quit: "Выход",
		},
		open: "Открыть",
		openNewTab: "Открыть в новой вкладке",
		openSplit: "Открыть справа",
		cards: {
			filesFoot: "enter — открыть · правый клик — меню файла",
			launchFoot: "стрелки — выбор · enter — запуск",
			statsEmpty: "Статистика не выбрана. Выберите её в настройках карточки.",
			heatTotal: (total: string, weeks: number) => `${total} за ${weeks} ${plural(weeks, "неделю", "недели", "недель")}`,
			heatFoot: "стрелки — день · enter — ежедневная заметка",
			heatFootNoDaily: "стрелки — день",
			calcFoot: "введите выражение · enter — выбрать",
			loading: "Загрузка…",
			tick: "Отметить",
			untick: "Снять отметку",
			noteFoot: "space — отметка · enter — по ссылке · o — открыть заметку",
			noteFootEdit: "i — правка · space — отметка · enter — по ссылке · o — открыть заметку",
			sectionEmpty: "В этом разделе пока ничего нет.",
			editing: "Правка",
			editingFoot: "esc или ctrl+enter — завершить · сохраняется при вводе",
			edit: "Правка",
			notFound: (path: string) => `Не найдено: ${path}`,
			due: "СРОК",
			task: "ЗАДАЧА",
			tasksFoot: "space — отметка · enter — открыть · f — фильтр · s — сортировка · b — доска · m — матрица · + — добавить",
			tasksOpen: (n: number) => `Открыто: ${n}`,
			tasksNoAdd: "У источника этой карточки нет быстрого добавления. Добавьте флажок в заметку.",
			tasksAddTo: (column: string) => `Новая карточка в колонке: ${column}`,
			columnLeft: "Колонку влево",
			columnRight: "Колонку вправо",
			boardNoColumns: "Все колонки скрыты. Покажите их в настройках карточки.",
			boardFoot: "стрелки — ход · shift+стрелки — карточку · space — отметка · f — фильтр · b — список · m — матрица",
			boardHint: (cards: number, columns: number) => `${cards} в ${columns}`,
			showList: "Показать списком",
			showBoard: "Показать доской",
			matrixFoot: "стрелки — ход · shift+стрелки — задачу в квадрант · space — отметка · enter — открыть · m — список",
			matrixFootDeadline: "стрелки — ход · space — отметка · enter — открыть · m — список",
			matrixMore: (n: number) => `+ ещё ${n}`,
			showMatrix: "Показать матрицей",
			calNothing: "Ничего не запланировано. Enter открывает ежедневную заметку.",
			calNothingNoNotes: "Ничего не запланировано.",
			calEvents: (n: number) => `${n} ${plural(n, "событие", "события", "событий")}`,
			calFoot: "стрелки — день · pgup/pgdn — месяц · enter — открыть · home — сегодня",
			agendaFoot: "стрелки — выбор · enter — открыть",
			schedFoot: "[ ] или pgup/pgdn — шаг · v — вид · стрелки — день · enter — открыть · home — сегодня",
			allDayShort: "всё",
			weatherFoot: "стрелки — день · enter — по часам",
			weatherCardFoot: "enter — полный прогноз",
			tensionFoot: "enter — открыть индекс на Kagi News",
			mkName: "НАЗВАНИЕ",
			mkSymbol: "ТИКЕР",
			mkPrice: "ЦЕНА",
			mkChange: "ИЗМ.",
			mkOpen: "Открыть крупно",
			mkListFoot: "enter — открыть · [ ] — период · r — обновить",
			mkSingleFoot: "enter — открыть · ←/→ — инструмент · [ ] — период · r — обновить",
			mkDetailFoot: "[ ] — период · r — обновить · backspace — назад",
			mkLookupFoot: "[ ] — период · enter — выбрать",
			mkResultsFoot: "enter — показать · space — добавить в карточку",
			gitFoot: "enter — открыть · space — в индекс · del — отменить · r — перечитать",
			rssOpen: "Открыть в браузере",
			copyLink: "Копировать ссылку",
			rssFoot: "enter — открыть · u — прочитано/нет · A — всё прочитано · f — только новые · r — обновить",
			rssFootTabs: "enter — открыть · ←/→ — источник · u — прочитано/нет · A — всё прочитано · f — только новые · r — обновить",
			jiraKey: "КЛЮЧ",
			jiraType: "ТИП",
			jiraPriority: "ПРИОРИТЕТ",
			jiraSummary: "ТЕМА",
			jiraStatus: "СТАТУС",
			jiraClear: "Очистить",
			jiraFoot: "enter — открыть задачу · стрелки — к фильтрам · r — обновить",
			opFlags: "^ закреплена · ~ повторяется · * идёт таймер · # заблокирована",
			opReload: "Перечитать",
			opListFoot: "enter — открыть · + — добавить · r — перечитать",
			opReadFoot: "enter — открыть · r — перечитать",
			opAgendaFoot: "enter — открыть · r — перечитать",
			opBoardFoot: "стрелки — ход · shift+←/→ — задачу · + — добавить · r — перечитать",
			folderFoot: "enter — открыть · space — свернуть папку · o — обзор",
			bookmarksFoot: "enter — открыть · space — свернуть группу",
			dvNoResults: "Нет результатов",
			dvError: "Dataview не смог выполнить этот запрос",
			petFoot: "enter или space — погладить",
		},
		settings: {
			name: "Терминал",
			experimental: "Экспериментально",
			desc: "Весь Hearth в виде текста: сетка символов, карточки из рамок и клавиши на все случаи, как в терминальных программах. Достаточно лёгкий для любого компьютера.",
			heading: "Терминальный режим",
			headingDesc: "Как выглядит текстовый интерфейс. Пока он включён, в нём рисуются все доски.",
			scheme: "Цветовая схема",
			schemeDesc: "«Тема Obsidian» берёт все цвета из вашей темы; остальные — фиксированные палитры.",
			fontSize: "Размер шрифта",
			fontSizeDesc: "Размер текста терминала в пикселях. Каждая карточка сохраняет своё место на сетке.",
			overrides: "Что терминальный режим переопределяет",
			overridesDesc:
				"Обои, матовое стекло, поверхности карточек и анимации не рисуются, а выбор «Классический» или «Expressive» для каждой доски и карточки откладывается, пока терминальный режим не выключен. Карточки-картинки и виды других плагинов показываются как есть, внутри терминальной рамки. Настройки, которые за это время ничего бы не изменили, — вкладка «Стиль» карточки, обои, поверхности карточек, значок и размеры в заголовке — скрыты, если только их не использует доска плагина, которую терминальный режим оставляет как есть.",
		},
		helpTitle: "Клавиши",
		help: {
			nextCard: "Следующая или предыдущая карточка",
			moveSelection: "Перемещение по выбранной карточке",
			moveSideways: "Перемещение внутри карточки или к соседней",
			open: "Открыть выбранное",
			toggle: "Отметить задачу, свернуть папку, переместить карточку доски",
			menu: "Меню карточки (также правый клик или ≡ на рамке)",
			zoom: "Развернуть карточку на весь размер",
			detail: "Открыть крупный вид карточки",
			settings: "Настройки карточки",
			escape: "Выйти из поля или снять выделение",
			search: "Поиск по хранилищу",
			boards: "Переключить доску",
			stepBoards: "Предыдущая или следующая доска",
			arrange: "Расставить карточки на доске",
			add: "Добавить карточку",
			filter: "Фильтр выбранной карточки",
			sort: "Сортировка выбранной карточки",
			refresh: "Обновить все карточки",
			board: "Настройки доски",
			scheme: "Следующая цветовая схема",
			help: "Этот список",
			quit: "Выйти из терминального режима",
			arrangeNote:
				"При расстановке стрелки двигают выбранную карточку, а Shift+стрелки меняют её размер; рамку также можно перетащить, а размер изменить за угол.",
		},
	},
};
