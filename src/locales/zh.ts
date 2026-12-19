/**
 * Simplified Chinese (简体中文) locale.
 *
 * Typed against {@link Translations} (`typeof en`), so TypeScript flags any
 * missing or misspelled key at build time. Keys and function signatures match
 * `en.ts` exactly — only the values are translated. See `README.md` in this
 * folder for the walkthrough.
 */
import type { Translations } from "./index";

export const zh: Translations = {
	// ---- Commands (command palette) & ribbon ---------------------------
	commands: {
		openHome: "打开主控面板",
		focusSearch: "聚焦面板搜索框",
		newNote: "新建笔记（默认位置）",
		newDrawing: "新建 Excalidraw 绘图",
		recordVoice: "开始/停止录音",
		openDailyNote: "打开今天的日记",
		runSetup: "设置 Hearth（首次运行向导）",
		searchTips: "显示搜索技巧",
		switchDashboard: (n: number) => `切换到面板 ${n}`,
		openDashboard: (n: number) => `打开面板 ${n}`,
		nextDashboard: "下一个面板",
		previousDashboard: "上一个面板",
	},
	ribbon: {
		openHome: "打开 Hearth 主页",
	},

	// ---- Notices (transient toasts) ------------------------------------
	notices: {
		couldNotCreateNote: "Hearth：无法新建笔记。",
		operonTaskMissing: "Hearth：该 Operon 任务的笔记已不在仓库中。",
		operonRechecked: "Hearth：已重新检查 Operon 连接。",
		operonWriteFailed: (reason: string) => `Hearth：Operon 拒绝了此更改 — ${reason}`,
		/** A refused create, with the Operon setting that decided the target —
		 * the error alone names a configured target without saying which one. */
		operonCreateFailed: (reason: string, where: string) =>
			`Hearth：Operon 拒绝创建该任务 — ${reason} ${where} ` +
			"请在 Operon 的设置中修改，或在此卡片设置的“新任务”下选择其他目标。",
		/** The mutation may have landed. Hearth has already spent its one legal
		 * recovery attempt, so the honest report is "unknown", not "failed" —
		 * and never an offer to retry, which could apply the change twice. */
		operonWriteUnknown: (reason: string) =>
			`Hearth：Operon 无法确认更改是否已应用（${reason}）。` +
			"卡片已重新读取 — 请先检查该任务再重试。",
		enableExcalidraw: "Hearth：请启用 Excalidraw 插件以创建绘图。",
		excalidrawCommandMissing: "Hearth：找不到 Excalidraw 的“新建绘图”命令。",
		enableAudioRecorder: "Hearth：请启用核心插件“录音机”。",
		couldNotRecordVoice: "Hearth：无法开始录音。",
		enableDailyNotes: "Hearth：请启用核心插件“日记”。",
		couldNotOpenDaily: "Hearth：无法打开今天的日记。",
		couldNotOpenPeriodic: "Hearth：Periodic Notes 无法创建该笔记。",
		couldNotCreateJournalNote: "Hearth：Journals 无法创建该笔记。",
		commandNotFound: (id: string) => `Hearth：找不到命令：${id}`,
		couldNotCreateNoteForDay: (day: string) => `Hearth：无法为 ${day} 创建笔记。`,
		couldNotCreateEventNote: "Hearth：无法为该事件创建笔记。",
		taskNotesCreateFailed: "Hearth：无法运行 TaskNotes：新建任务。",
		tasksPluginCreateFailed: "Hearth：无法打开 Tasks 插件的创建任务对话框。",
		tasksPluginNoTarget: "Hearth：请在此卡片设置中选择新任务的去向。",
		tasksPluginNoDailyNotes: "Hearth：请启用核心“日记”插件，或在此卡片设置中为新任务选择一篇笔记。",
		tasksPluginNoteMissing: (path: string) =>
			`Hearth：在“${path}”没有找到用于新任务的笔记 — 请在此卡片设置中另选一篇。`,
		taskChangedOnDisk: "Hearth：该任务在磁盘上已更改 — 已刷新。",
		couldNotOpenTaskNote: "Hearth：无法打开该任务的笔记。",
		couldNotUpdateTaskStatus: "Hearth：无法更新任务状态。",
		couldNotCompleteRecurring: "Hearth：无法将该重复任务标记为完成。",
		couldNotUndoRecurring: "Hearth：无法撤销该重复任务的完成状态。",
		couldNotAddKanbanCard: "Hearth：无法将卡片添加到看板。",
		couldNotConvertCard: "Hearth：无法将卡片转换为笔记。",
		templaterNoTemplate: (path: string) => `Hearth：找不到模板：${path}`,
		templaterFailed: (name: string) => `Hearth：Templater 未能从 ${name} 创建笔记。`,
		templaterCreated: (path: string) => `Hearth：已创建 ${path}`,
		newNoteTemplaterMissing:
			"Hearth：“新建笔记”按钮指向一个 Templater 模板，但 Templater 未启用 — " +
			"改为创建空白笔记。",
		exported: "Hearth：已导出。",
		layoutExported: "Hearth：布局已导出。",
		layoutImported: "Hearth：布局已导入。",
		layoutImportError: (error: string) => `Hearth：${error}`,
		exportedToVault: (file: string) => `Hearth：已将 ${file} 保存到仓库根目录。`,
		exportFailed: "Hearth：无法保存导出文件。",
		cardCopied: "卡片已复制到面板。",
	},

	// ---- The home view -------------------------------------------------
	view: {
		displayName: "主页",
	},

	// ---- Header / search bar -------------------------------------------
	header: {
		newNote: "新建笔记",
		newNoteAria: "新建笔记",
		searchOnline: "在线搜索",
		searchOnlineAria: "用当前关键词搜索网络",
		searchOnlinePickAria: "选择搜索引擎",
		searchEngineDefault: (name: string) => `${name}（默认）`,
	},
	search: {
		placeholder: "搜索仓库",
		noMatches: "无匹配项",
		noMatchingCommands: "无匹配命令",
		tips: {
			title: "搜索栏能做什么",
			intro: "在任意 Hearth 搜索栏中输入以下内容。",
			introTry: "点击示例即可试用。",
			findHeading: "查找笔记",
			answersHeading: "即时答案",
			off: "已关闭",
			settingsHint: "可在 设置 → 搜索 中开关答案，也可在看板设置或搜索栏卡片中单独设置。",
			tryAria: (example: string) => `试用“${example}”`,
			openRow: "搜索技巧",
			openRowDesc: "搜索栏能做的一切",
			newHint: "新功能：搜索栏可以回答问题",
			newHintDesc: "计算、货币、股票、天气、维基百科等——看看它能做什么",
			dismiss: "关闭",
			find: {
				name: {
					title: "名称和路径",
					desc: "任意文字都会按名称查找笔记、文件和文件夹，漏字也能找到。",
					examples: ["会议", "项目/笔记"],
				},
				tag: { title: "标签", desc: "以 # 开头按标签查找笔记。", examples: ["#项目"] },
				property: {
					title: "属性",
					desc: "键:值 按 frontmatter 属性查找笔记。",
					examples: ["status:done"],
				},
				command: { title: "命令", desc: "以 > 开头运行任意命令。", examples: [">日记"] },
			},
			features: {
				calc: {
					title: "计算器",
					desc: "算式、百分比、单位和进制。以 = 开头可强制计算。",
					examples: ["1+1", "20% of 150", "10 km to mi"],
				},
				currency: {
					title: "货币",
					desc: "按今日汇率换算，并显示货币对走势图。",
					examples: ["20美元换成人民币", "100 欧元兑换成日元", "usd/cny"],
				},
				market: {
					title: "股票、基金和加密货币",
					desc: "实时行情和走势图。使用 $ 或“股价”“行情”等词。",
					examples: ["$AAPL", "茅台股价", "510300 行情"],
				},
				weather: { title: "天气", desc: "任何地方的当前天气和未来几天。", examples: ["北京天气", "天气 上海"] },
				wiki: {
					title: "维基百科",
					desc: "条目摘要。加 :en、:de… 可选择语言。",
					examples: ["维基 布拉格", "wiki:en Beijing"],
				},
				chance: {
					title: "硬币、骰子和随机数",
					desc: "按 Enter 重新抽取。",
					examples: ["抛硬币", "掷 2d6", "随机数 1-10"],
				},
				date: {
					title: "日期",
					desc: "计算天数和日期。",
					examples: ["距离2026-12-24还有几天", "今天+45天", "3天后"],
				},
				time: { title: "其他地方的时间", desc: "某个城市的时间及时差。", examples: ["东京时间", "纽约现在几点"] },
			},
		},
		instant: {
			copyHint: "按 Enter 复制",
			openHint: "按 Enter 查看详情",
			copied: (value: string) => `已复制 ${value}`,
			copyFailed: "无法复制到剪贴板",
			loading: "加载中…",
			invalid: "不是有效的表达式",
			noQuote: (query: string) => `没有“${query}”的行情数据`,
			externalOff: "Hearth 设置中已禁用外部请求",
			rate: (from: string, rate: string, to: string) => `1 ${from} = ${rate} ${to}`,
			days: (n: number) => `${n} 天`,
			today: "今天",
			inDays: (n: number) => (n === 1 ? "明天" : `${n} 天后`),
			daysAgo: (n: number) => (n === 1 ? "昨天" : `${n} 天前`),
			week: (n: number) => `第 ${n} 周`,
			sameTime: "与本地时间相同",
			offset: (hours: string) => `与本地相差 ${hours} 小时`,
			noPlace: (place: string) => `找不到名为“${place}”的地点`,
			noArticle: (query: string) => `没有关于“${query}”的维基百科条目`,
			heads: "正面",
			tails: "反面",
			coin: "抛硬币",
			between: (min: string, max: string) => `${min} 到 ${max} 之间的随机数`,
			againHint: "按 Enter 重新抽取",
		},
	},

	// ---- Shared confirm dialog -----------------------------------------
	confirm: {
		confirm: "确认",
		cancel: "取消",
		ok: "确定",
	},

	// ---- "What's new" release-notes dialog -----------------------------
	whatsNew: {
		title: "Hearth 更新内容",
		intro: "感谢更新！以下是您上次查看以来的变化。",
		/** Shown instead of {@link intro} when there are headlines to click. */
		introHint:
			"感谢更新！以下是您上次查看以来的变化 — 点击任意条目查看详情。",
		close: "知道了",
		footer: "完整说明请见插件的 README。",
		/** The Added / Changed / Fixed group labels. */
		kinds: {
			added: "新增",
			changed: "变更",
			fixed: "修复",
			removed: "移除",
			deprecated: "弃用",
			security: "安全",
			other: "其他",
		},
		filterPlaceholder: "筛选变更…",
		expandAll: "全部展开",
		collapseAll: "全部折叠",
		noMatches: (query: string) => `这里没有提到“${query}”。`,
		/** Tooltip on a version's compare/release link. */
		releaseNotes: (version: string) => `在 GitHub 上查看 ${version} 的发布说明`,
		/** Label for the header row that folds a release away. */
		releaseToggle: (version: string) => `显示或隐藏 ${version} 的变更内容`,
		/** Tooltip on the `#123` link beside a change. */
		issue: (n: string) => `GitHub 上的 issue #${n}`,
	},

	// ---- First-run setup wizard ----------------------------------------
	setup: {
		/** Short labels on the progress rail. */
		stepNames: {
			purpose: "用途",
			look: "外观",
			finish: "您的面板",
		},
		/** The heading at the top of each step. */
		stepTitles: {
			purpose: "您用仓库做什么？",
			look: "选择外观",
			finish: "这就是您的主屏幕",
		},
		/** The line under each heading. */
		stepDescs: {
			purpose: "可任选多项，Hearth 会据此挑选卡片。只需三步，之后一切都可以修改。",
			look: "只作用于正在搭建的面板，其他面板保留各自的外观。",
			finish: "目前尚未更改任何内容。以下就是将要搭建的面板。",
		},
		nav: {
			back: "上一步",
			next: "下一步",
			finish: "搭建我的面板",
			skip: "跳过设置",
		},
		vault: {
			title: "标题",
			titleDesc: "以大字显示在面板顶部。",
			showTitle: "显示标题",
			showTitleDesc: "关闭后面板将完全没有标题。",
			titleIcon: "标题图标",
			titleIconDesc:
				"标题旁显示的表情、一两个字符、Lucide 图标 id、仓库图片路径或图片网址。留空则使用 Hearth 水晶图标。",
			themeColor: "跟随主题的强调色",
			themeColorDesc: "品牌标识的哪些部分采用主题的颜色。",
			themeColorOptions: {
				none: "都不",
				icon: "图标",
				title: "标题",
				both: "两者",
			},
			showSearch: "显示搜索栏",
			showSearchDesc: "标题下方的搜索与命令输入框。",
		},
		look: {
			designHeading: "设计",
			designNote: "此选项适用于整个 Hearth，而不仅是此面板。可随时在 设置 → Hearth → 外观 中更改。",
			terminalNote: "终端模式适用于整个 Hearth 和所有仪表板。它不绘制壁纸和卡片底色，因此这里没有其他可选项。这是实验性功能：可随时在 设置 → Hearth → 外观 中关闭，仪表板会恢复为其下的设计。",
			surfaceHeading: "卡片",
			backgroundHeading: "背景",
			color: "颜色",
			colorDesc: "面板背后的纯色。",
			weatherDesc:
				"某地的实时天空，或固定保持某种天况。请在下方选择来源。",
			layout: "背景显示的位置",
			layoutDesc:
				"铺满整个面板，或作为顶部的横幅条，下方的卡片使用主题自身的表面。",
			layoutFull: "铺满整个面板",
			layoutBanner: "顶部横幅",
			spacing: "间距",
			spacingDesc: "看板在卡片周围和页面边缘留出的内边距。",
		},
		surfaces: {
			glass: {
				icon: "layers",
				name: "毛玻璃",
				desc: "半透明卡片，背后的背景带有柔和模糊。",
			},
			solid: {
				icon: "square",
				name: "实色",
				desc: "不透明面板。在繁杂的照片上最易阅读。",
			},
			minimal: {
				icon: "minus",
				name: "极简",
				desc: "完全没有卡片表面 — 内容直接浮在背景上。",
			},
		},
		designs: {
			classic: {
				icon: "square",
				name: "经典",
				desc: "Hearth 一贯的样子：安静的表面，细边框。",
			},
			expressive: {
				icon: "shapes",
				name: "Expressive",
				desc: "整个 Hearth 使用 Material 3 Expressive——卡片、按钮、菜单、对话框和设置——采用强调色的色调。",
			},
			terminal: {
				icon: "terminal",
				name: "终端",
				desc: "所有仪表板都以文本显示：字符网格、线框绘制的卡片，一切皆可用按键操作。实验性：部分卡片仍以图形显示。",
			},
		},
		backgrounds: {
			default: {
				icon: "image",
				name: "Hearth 壁纸",
				desc: "由 Hearth 绘制的山丘，随主题呈现白天或夜晚。",
			},
			harbour: {
				icon: "anchor",
				name: "港口小镇",
				desc: "灯塔、船只和山坡上的房屋，以强调色的扁平 Expressive 形状绘制。",
			},
			weather: {
				icon: "cloud-sun",
				name: "实时天空",
				desc: "根据您所在地的天气绘制的天空 — 也可以固定一种。",
			},
			color: {
				icon: "paintbrush",
				name: "纯色",
				desc: "单一颜色，无图片。最轻量的选项。",
			},
			none: {
				icon: "ban",
				name: "无",
				desc: "保持主题自身的背景不变。",
			},
		},
		purposes: {
			daily: {
				name: "日记与随笔",
				desc: "今天的笔记居于正中，并配有可在日期间切换的日历。",
			},
			tasks: {
				name: "任务与待办",
				desc: "任务列表，读取自您的复选框或任务插件。",
			},
			planning: {
				name: "计划与日历",
				desc: "完整的月/周/日日历，包含所有已订阅的日历源。",
			},
			browsing: {
				name: "查找我的笔记",
				desc: "您最近打开过的内容，以及一排收藏。",
			},
			capture: {
				name: "快速记录与启动",
				desc: "一排快捷操作：新建笔记、搜索、命令面板。",
			},
			insights: {
				name: "仓库统计",
				desc: "仓库有多大，以及您有多活跃。",
			},
			reading: {
				name: "阅读与订阅",
				desc: "一张订阅您关注网站的 RSS 卡片。",
			},
			ambience: {
				name: "一点生机",
				desc: "您所在地的天气，以及一只住在面板上的小宠物。",
			},
		},
		purpose: {
			count: (n: number) => `目前共 ${n} 张卡片。`,
			integrationsHeading: "在您的仓库中找到",
			feed: "要订阅的源",
			feedDesc: "您常读网站的 RSS 或 Atom 地址。之后可在卡片上添加更多。",
			feedMissing: "填入订阅地址后，阅读卡片就会加入面板。",
			weatherPlace: "天气地点",
			weatherMissing: "选择一个地点后，天气卡片就会加入面板。",
		},
		integrations: {
			lead:
				"这里每开启一项，Hearth 都会为此面板添加一张已配置好的卡片 — " +
				"不会安装或改动其他插件，也不会影响此面板之外的任何内容。",
			recommended: "推荐",
			effects: {
				tasknotes:
					"添加一张任务卡片读取您的 TaskNotes 任务，并把 TaskNotes 当前设置的" +
					"字段名和完成状态一并存入卡片本身。",
				kanban: "添加一张任务卡片，将看板显示为可拖动的列。",
				dataview: "添加一张 Dataview 卡片，并预置一条可编辑的查询。",
				datacore: "添加一张 Datacore 卡片，等待填入查询。",
				templater:
					"添加一张按钮卡片 — 每个现有模板一个按钮 — 一键即可据此创建笔记。",
				git: "添加一张 Git 卡片显示仓库状态，并带有提交与同步按钮。",
				operon:
					"添加一张 Operon 任务卡片，通过 Operon 的开发者 API 读取数据。" +
					"卡片首次加载时，需要您在 Operon 自己的设置中批准 Hearth；" +
					"在此之前，卡片会说明它在等什么。",
				bases: "添加一张卡片，嵌入仓库中的某个 base。",
				dailyNotes: "添加一张卡片显示今天的日记，可就地编辑。",
				bookmarks: "添加一张卡片列出您的书签。",
			},
			taskNotesTitle: "从您的 TaskNotes 设置读取到此卡片",
			taskNotesStatus: "状态字段",
			taskNotesDue: "到期字段",
			taskNotesPriority: "优先级字段",
			taskNotesDone: "视为已完成",
			taskNotesDoneNone: "未定义 — Hearth 将使用 “done”",
		},
		finish: {
			empty:
				"未选择任何卡片。您仍然可以完成 — 面板会是空的，之后可用面板的" +
				"“排列”按钮添加卡片。",
			target: "此面板的落点",
			targetDesc: "替换当前所在的面板，或作为一个可切换的新面板添加。",
			targetReplace: "替换我当前的面板",
			targetNew: "作为新面板添加",
			targetForcedNew:
				"这将作为新面板添加。您已有的每个面板都会原样保留 — 不会被替换或删除。",
			name: "面板名称",
			nameDesc: "显示在面板切换器中。",
			/** Seed for the new dashboard's name; numbered if already taken. */
			defaultName: "主页",
			calloutTitle: "这是起点，不是预设",
			calloutHint:
				"每张卡片都可以通过“排列”（面板右上角）移动、缩放、重新配置或删除；" +
				"其余内容在 设置 → Hearth 中。您随时可以从 设置 → 关于 再次运行此向导。",
			clock: "时钟",
			clockDesc: "侧栏顶部的一个小时钟和问候语。",
			more: "标题与页眉",
			why: "为什么是这些卡片",
		},
		plan: {
			/** Fallback names for planned cards that carry no title of their own. */
			names: {
				clock: "时钟与问候",
				daily: "今天的笔记",
				tasks: "任务",
				schedule: "日历",
				calendar: "迷你日历",
				recent: "最近文件",
				favorites: "收藏",
				bookmarks: "书签",
				links: "链接",
				stats: "仓库统计",
				heatmap: "活跃度",
				rss: "阅读",
				weather: "天气",
				pet: "宠物",
				dataview: "Dataview",
				datacore: "Datacore",
				git: "Git",
				base: "Base",
			},
			/** The Quick actions card's seeded buttons. */
			actions: {
				newNote: "新建笔记",
				today: "今天的笔记",
				switcher: "快速切换",
				search: "搜索",
				palette: "命令",
			},
			/** Why each card is on the board, shown beside it in the review list. */
			reasons: {
				clock: "您选择了时钟",
				daily: "日记与随笔",
				dailyNotes: "已启用日记插件",
				tasks: "任务与待办",
				tasknotes: "已为 TaskNotes 配置",
				kanban: "读取您的看板",
				planning: "计划与日历",
				browsing: "查找我的笔记",
				bookmarks: "已启用书签插件",
				capture: "快速记录与启动",
				insights: "仓库统计",
				reading: "阅读与订阅",
				ambience: "一点生机",
				dataview: "已安装 Dataview",
				datacore: "已安装 Datacore",
				templater: "找到了 Templater 模板",
				git: "已安装 Git",
				operon: "Operon 的开发者 API 可用",
				bases: "在仓库中找到了一个 base",
			},
		},
		notice: {
			done: (n: number) => `Hearth：面板已就绪 — 添加了 ${n} 张卡片。`,
		},
	},

	// ---- File pickers --------------------------------------------------
	pickers: {
		fileToEmbed: "选择要嵌入的文件…",
		command: "选择一个命令…",
		noteToFavorite: "选择要收藏的笔记…",
		folder: "选择一个文件夹…",
		image: "选择一张图片…",
		icon: "搜索 Lucide 图标…",
		iconPlaceholder: "Lucide 图标 id",
		iconBrowse: "浏览 Lucide 图标",
		iconClear: "清除图标",
		titleIconPlaceholder: "图标 id、表情、图片路径或网址",
		titleIconBrowseImage: "从仓库中选择图片",
	},

	// ---- Dashboard toolbar & card controls -----------------------------
	cardPane: {
		missing: "此卡片已不存在。",
		choose: "选择其他卡片",
		choosePlaceholder: "选择卡片…",
		settings: "卡片设置",
		close: "关闭此面板",
	},
	dashboard: {
		addCard: "添加卡片",
		addCardAria: "向面板添加卡片",
		dashboardSettings: "面板设置",
		dashboardSettingsAria: "打开此面板的设置",
		showTitles: "显示标题",
		hideTitles: "隐藏标题",
		showCardHeaders: "显示卡片标题栏",
		hideCardHeaders: "隐藏卡片标题栏",
		doneArranging: "排列完成",
		finishArranging: "结束卡片排列",
		moveResize: "移动与缩放卡片",
		cardSettings: "卡片设置",
		removeCard: "移除卡片",
		removeCardTitle: "移除卡片？",
		removeCardMessage: (name: string) => `要从面板中移除“${name}”吗？`,
		removeCardConfirm: "移除",
		thisCard: "此卡片",
		expandCard: "展开卡片",
		collapseCard: "折叠卡片",
		phonePreview: "以手机宽度预览",
		phonePreviewOff: "退出手机预览",
		moveCardUp: "上移卡片",
		moveCardDown: "下移卡片",
		hideOnNarrow: "在窄屏布局中隐藏",
		showOnNarrow: "在窄屏布局中显示",
	},

	// ---- Dashboard switcher & per-dashboard settings -------------------
	dashboards: {
		newDashboard: "新建面板",
		defaultName: (n: number) => `面板 ${n}`,
		copySuffix: (name: string) => `${name} 副本`,
		fallbackName: "面板",
		menu: {
			settings: "面板设置…",
			duplicate: "复制",
			exportBoard: "导出仪表板…",
			importBoard: "导入仪表板…",
			delete: "删除",
		},
		deleteTitle: "删除面板？",
		deleteMessage: (name: string, count: number) =>
			`要删除“${name}”及其 ${count} 张卡片吗？此操作无法撤销。`,
		deleteConfirm: "删除",
		modal: {
			title: "面板设置",
			deleteDashboard: "删除面板",
			/** Tabs across the top of the dashboard settings modal. */
			tabs: {
				general: "通用",
				plugin: "插件视图",
				single: "卡片",
				header: "顶部",
				layout: "布局",
				style: "样式",
				background: "背景",
			},
			name: "名称",
			mode: "仪表板类型",
			modeDesc:
				"由 Hearth 卡片组成的面板、铺满整个面板的单张 Hearth 卡片，或将整个面板交给某个插件的视图。切换类型会保留此面板的卡片——切换回来即可恢复。",
			modeOptions: {
				cards: "卡片",
				single: "单张卡片",
				plugin: "插件视图",
			},
			modePickViewHint: "此面板尚未选择视图——请在“插件视图”标签页中选择。",
			modePickCardHint: "此面板还没有卡片——请在“卡片”标签页中添加。",
			singleCard: "卡片",
			singleCardDesc:
				"由此面板的哪张卡片铺满面板。其他卡片仍保留在面板上，切换回卡片模式时会重新出现。",
			singleCardEdit: "编辑卡片",
			singleCardAdd: "添加新卡片",
			pluginViewType: "视图",
			pluginViewTypeDesc:
				"由哪个已注册的视图铺满本面板。列表为当前应用中的全部视图，因此取决于启用了哪些插件。",
			pluginViewTypeNone: "选择一个视图…",
			pluginViewFile: "文件",
			pluginViewFileDesc:
				"在指定文件上打开该视图——如 Canvas 白板、Excalidraw 绘图。留空则单独承载该视图。",
			pluginViewFileRequiredDesc:
				"此视图需要一个文件才能显示内容。请选择本面板要打开的笔记、PDF 或图片。",
			pluginViewHideHeader: "隐藏视图自带的标题栏",
			pluginViewHideHeaderDesc:
				"去掉所承载视图的面包屑、前进/后退箭头和三点菜单。视图自身的工具栏与标签页不受影响。",
			pluginViewKeepMounted: "在后台保持运行",
			pluginViewKeepMountedDesc:
				"显示其他仪表板时仍保持加载，切换回来即刻可用，无需重新加载。若插件较重、不想让它常驻，可关闭此项。同时保持加载的面板数量始终有限。",
			pluginViewFocusable: "允许视图获得焦点（实验性）",
			pluginViewFocusableDesc:
				"在其中操作时将其设为活动面板，使插件自身的命令与快捷键能够找到它。Obsidian 也会把打开的笔记放入活动面板，因此点击链接可能会替换该视图，直到你切换面板为止。",
			pluginViewPerfNote:
				"所承载的视图是插件在完整运行，而非预览——开销与直接打开该插件相同。在自己标签页里慢的视图，在这里同样慢。",
			switcherIcon: "切换器图标",
			switcherIconDesc: "显示在切换按钮上的表情或短文本。留空则显示编号。",
			switcherLucide: "切换器 Lucide 图标",
			switcherLucideDesc:
				"一个 Lucide 图标（例如 “home”、“star”、“layout-dashboard”）— 可浏览图标集，或直接输入 id。优先于上面的表情。",
			linkedWorkspace: "关联的工作区",
			linkedWorkspaceDesc:
				"该工作区加载时自动切换到此面板。需要核心插件“工作区”。",
			linkedWorkspaceNone: "无",
			mobileDefault: "移动端默认",
			mobileDefaultDesc:
				"在手机或平板上加载 Hearth 时打开此面板。只能有一个面板作为移动端默认；开启此项会清除其他面板的设置。",
			titleVisibility: "标题可见性",
			titleVisibilityDesc:
				"仅针对此面板显示或隐藏标题/图标区块。覆盖全局设置。",
			titleVisibilityDefault: (state: string) => `使用全局默认（${state}）`,
			searchVisibility: "搜索可见性",
			searchVisibilityDesc:
				"在此面板上显示或隐藏搜索与命令栏及其结果和筛选按钮。覆盖全局设置。",
			searchVisibilityShow: "显示搜索",
			searchVisibilityHide: "隐藏搜索",
			searchPlaceholder: "搜索占位文字",
			searchPlaceholderDesc: "本仪表板搜索框中的灰色提示文字。留空则使用内置文案。",
			newNoteButton: "搜索框旁的按钮",
			newNoteButtonDesc: "显示或隐藏本仪表板搜索框旁边的按钮。",
			newNoteButtonStateOn: "显示",
			newNoteButtonStateOff: "隐藏",
			newNoteButtonMode: "该按钮的作用",
			newNoteButtonModeDesc: "新建笔记，或用搜索框中的内容进行网页搜索。",
			newNoteButtonModeOptions: {
				newNote: "新建笔记",
				searchOnline: "在线搜索",
			},
			newNoteButtonLabel: "按钮文字",
			newNoteButtonLabelDesc: "本仪表板上该按钮的文字。留空则使用内置文案。",
			hiddenFilters: "筛选标签",
			hiddenFiltersDesc:
				"选择本仪表板在搜索栏下显示哪些文件类型标签，而不跟随全库设置。",
			hiddenFiltersFollowing: (count: number) =>
				count === 0 ? "跟随全库设置（未隐藏任何标签）。" : `跟随全库设置（已隐藏 ${count} 个）。`,
			strictFilters: "仅这些类型",
			strictFiltersDesc:
				"仅搜索此看板显示筛选标签的文件类型。跟随仓库会与“设置 → 搜索”保持一致。",
			strictFiltersOptionOn: "仅标签中的类型",
			strictFiltersOptionOff: "所有类型",
			strictFiltersStateOn: "仅标签中的类型",
			strictFiltersStateOff: "所有类型",
			hiddenInstant: "即时答案",
			hiddenInstantDesc: "为此看板的搜索栏关闭部分答案。在整个库中关闭的答案保持关闭。",
			hiddenInstantOffVault: "已在 设置 → 搜索 中对整个库关闭。",
			hiddenInstantVaultOff: "即时答案已在 设置 → 搜索 中对整个库关闭。",
			stackOnNarrow: "变窄时堆叠",
			stackOnNarrowDesc:
				"当窗格窄到无法容纳自由布局时（手机，或窄分栏），将本仪表板重排为单列全宽。",
			stackOnNarrowStateOn: "堆叠",
			stackOnNarrowStateOff: "保持布局",
			stackOnNarrowOptionOn: "堆叠为单列",
			stackOnNarrowOptionOff: "保持缩放后的布局",
			narrowWidth: "窄屏阈值",
			arrangeVisibility: "排列按钮",
			arrangeVisibilityDesc: "本仪表板上的“排列”按钮是始终可见，还是悬停时淡入。",
			switcherVisibility: "仪表板切换器",
			switcherVisibilityDesc:
				"显示本仪表板时，切换器是始终可见，还是悬停时淡入。",
			chromeOptions: {
				always: "始终可见",
				hover: "悬停时显示",
			},
			chromeStates: {
				always: "始终可见",
				hover: "悬停时显示",
			},
			skyAnimate: "天空动画",
			skyAnimateDesc:
				"让本仪表板绘制的天气飘动、落下与闪烁。性能档位与读者的“减少动态效果”设置仍可将其静止。",
			skyAnimateStateOn: "动画",
			skyAnimateStateOff: "静止",
			skyAnimateOptionOn: "启用动画",
			skyAnimateOptionOff: "保持静止",
			cardDesign: "设计",
			cardDesignDesc:
				"此面板的绘制方式——其卡片、按钮以及从它打开的对话框和菜单——卡片未单独指定时生效：经典，或 Material 3 Expressive。",
			skyDesign: "背景设计",
			skyDesignDesc: "在此面板上使用经典手绘天空，或 Material 3 Expressive 风格的扁平天空。",
			wallpaperDesignDesc: "此面板上的 Hearth 壁纸：经典山丘，或以你的强调色绘制的 Material 3 Expressive 扁平图形。",
			visibilityDefaultPlugin: (state: string) => `插件视图面板的默认值（${state}）`,
			visibilityDefaultSingle: (state: string) =>
				`单卡片面板的默认值（${state}）`,
			visibilityShown: "显示",
			visibilityHidden: "隐藏",
			visibilityShow: "显示标题",
			visibilityHide: "隐藏标题",
			titleText: "标题文本",
			titleTextDesc: "为此面板覆盖全局标题文本。",
			titleIcon: "标题图标",
			titleIconDesc:
				"此面板标题旁的标识：Lucide 图标 id、表情或短文本、仓库图片路径，或图片网址。清空后，仅此面板会显示 Hearth 水晶图标。",
			titleAlign: "标题对齐",
			titleAlignDesc: "仅对齐标题/图标区块。搜索栏保持自身布局。",
			alignDefault: "默认（居中）",
			alignLeft: "左对齐",
			alignCenter: "居中",
			alignRight: "右对齐",
			titleSize: "标题大小",
			titleIconSize: "标题图标大小",
			titleTopMargin: "标题上边距",
			headerSpacingBelow: "标题/顶部下方间距",
			contentWidth: "内容宽度",
			fullWidth: "全宽",
			fullWidthDesc: "为此面板覆盖宽度上限。",
			fullWidthDefault: (state: string) => `使用全局默认（${state}）`,
			fullWidthOptionOn: "填满窗格",
			fullWidthOptionOff: "限制宽度",
			fullWidthStateOn: "填满窗格",
			fullWidthStateOff: "限制宽度",
			fitToPage: "适应页面",
			fitToPageDesc: "为此面板覆盖滚动行为。",
			fitDefault: (state: string) => `使用全局默认（${state}）`,
			fitStateFit: "适应",
			fitStateScroll: "滚动",
			fitOptionFit: "适应单页",
			fitOptionScroll: "允许滚动",
			fitToPagePluginNote: "插件视图面板始终铺满窗格——所承载的视图会填满它并自行滚动。",
			fitToPageSingleNote:
				"单卡片面板始终铺满窗格——卡片会填满它并自行滚动。",
			themeColorTarget: "标题上的强调色",
			themeColorTargetDesc:
				"此面板品牌标识的哪些部分跟随主题的图标颜色。仅为此面板覆盖全局设置；Hearth 的标签页与侧边栏图标仍跟随全局设置。",
			themeColorTargetDefault: (state: string) => `使用全局默认（${state}）`,
			themeColorTargetOptions: {
				none: "都不",
				icon: "图标",
				title: "标题",
				both: "两者",
			},
			spacing: "间距",
			spacingDesc: "为此面板覆盖全局间距。",
			spacingDefault: (state: string) => `使用全局默认（${state}）`,
			cardOpacity: "卡片不透明度",
			cardBlur: "卡片模糊",
			cardRadius: "卡片圆角半径",
			cardBorderWidth: "卡片边框",
			done: "完成",
			overriding: "正在覆盖全局默认值。",
			usingGlobal: (value: number | string) => `使用全局默认（${value}）。`,
			usingDefault: (value: number | string) => `使用默认值（${value}）。`,
			usingDefaultText: (value: string) => `使用默认值（${value}）。`,
			background: "背景",
			backgroundDesc: "为此面板覆盖全局背景。",
			backgroundValue: "背景值",
			opacity: "不透明度",
			blur: "模糊",
			backgroundLayout: "背景布局",
			bannerHeight: "横幅高度",
			bannerFade: "淡出下边缘",
			bannerFullWidth: "全宽",
			clearOverride: "跟随全局设置",
		},
		useGlobal: "使用全局默认",
		on: "开",
		off: "关",
		backgroundLayoutOptions: {
			full: "完整背景",
			banner: "横幅",
		},
		backgroundOptions: {
			default: "使用全局默认",
			none: "无",
			hdefault: "Hearth 默认",
			harbour: "港口小镇",
			color: "纯色",
			image: "仓库图片",
			url: "图片 URL",
			video: "仓库视频",
			weather: "实时天气天空",
		},
		backgroundValueDesc: {
			color: "一个 CSS 颜色值，例如 #1e1e2e。",
			image: "仓库内的图片路径，例如 Attachments/bg.png。",
			url: "图片的直链 URL。",
			video: "仓库内的视频路径，例如 Attachments/loop.mp4。",
		},
	},

	// ---- Plugin settings tab -------------------------------------------
	settings: {
		/** Shared across every slider/section control. */
		resetSlider: "重置为默认值",
		/** Reset button next to text fields whose factory default is meaningful. */
		resetField: "重置为默认值",
		/** Strapline under the plugin name on the settings index. */
		indexSub: "为您的仓库打造的主屏幕 — 搜索、面板与启动器合于一处。",
		/** Accessible name of the back link on a category page; the visible label is
		 * the plugin's own name. */
		backToIndex: "返回所有设置",
		/** Headings that group the categories on the index. */
		indexGroups: {
			lookFeel: "外观与感受",
			howItWorks: "工作方式",
			data: "数据与插件",
			etc: "其他",
		},
		/** One line per category, shown on its index row and again at the top of
		 * its page: what a reader will find if they open it. */
		tabDescs: {
			appearance: "设计、标题、图标、背景与低功耗模式。",
			search: "搜索栏及其提供的结果。",
			dashboard: "网格、卡片表面与面板周围的控件。",
			behaviour: "启动、笔记打开方式与隐私。",
			mobile: "手机上的堆叠布局，以及操作栏。",
			integrations: "TaskNotes、文件图标，以及 Hearth 读取的每个插件。",
			backup: "导出与导入您的布局和设置。",
			about: "版本、更新内容，以及问题反馈渠道。",
		},
		/** Shown in place of a settings section (or tab) whose render threw, so a
		 * single failing section can no longer blank the whole settings pane. */
		sectionError: (name: string) => `无法显示“${name}”部分。`,
		sectionErrorHint:
			"请打开开发者控制台（Cmd/Ctrl+Option+I）查看错误，然后在 GitHub 上反馈。其他设置不受影响。",
		/** Category ribbon at the top of the settings tab. */
		tabs: {
			appearance: "外观",
			search: "搜索",
			dashboard: "面板",
			behaviour: "行为",
			mobile: "移动端",
			integrations: "集成",
			backup: "备份",
			about: "关于",
		},
		/** Sub-section headings used to group settings within a tab. */
		sections: {
			performance: "性能",
			performanceDesc:
				"愿意为装饰付出多少代价。在较慢的硬件上，用视觉效果换取续航与流畅度。",
			home: "主页",
			homeDesc: "标题、图标、标题与标签页图标、搜索可见性以及整体内容宽度。",
			searchBar: "搜索栏",
			searchBarDesc: "搜索框的外观及其功能。",
			grid: "网格与间距",
			gridDesc: "卡片网格的尺寸与间距。",
			dashboardControls: "面板控件",
			dashboardControlsDesc: "面板周围各控件的可见性。",
			cardSurface: "卡片表面",
			cardSurfaceDesc: "应用于每张卡片的透明度与毛玻璃模糊。",
			startup: "启动与标签页",
			startupDesc: "主页视图何时、在何处打开。",
			opening: "打开笔记",
			openingDesc: "在 Hearth 中点击笔记时它在哪里打开。",
			mobileMode: "布局",
			mobileModeDesc: "当屏幕宽度不足以容纳面板自身布局时，面板如何排布。",
			privacy: "隐私与网络",
			privacyDesc: "控制 Hearth 允许发出的对外请求。",
		},
		about: {
			heading: "关于 Hearth",
			headingDesc: "项目链接、支持与版本。",
			setup: "设置 Hearth",
			setupDesc:
				"回答几个关于您工作方式和已装插件的问题，Hearth 就会搭建一个匹配的面板。" +
				"它会作为新面板添加 — 您已有的内容都不会改变。",
			setupAgain: "搭建一个面板",
			setupAgainDesc:
				"再次运行设置向导以生成另一个面板。它始终作为新面板添加，因此您现有的" +
				"面板绝不会被改动 — 它设定的一切都落在那一个面板上，而不是仓库的全局设置。",
			setupButton: "开始设置",
			whatsNew: "更新内容",
			whatsNewDesc: "查看本版本及历史每个版本的发布说明。",
			whatsNewButton: "查看更新日志",
			github: "GitHub 仓库",
			githubDesc: "浏览源码、为项目点星，或阅读更新日志。",
			githubButton: "打开 GitHub",
			reportIssue: "反馈问题",
			reportIssueDesc: "遇到 bug 或有功能想法？请在 GitHub 上提交 issue。",
			reportIssueButton: "反馈问题",
			kofi: "支持 Hearth",
			kofiDesc:
				"Hearth 是免费的，并且永远免费。如果它值得留在您的主屏幕上，" +
				"欢迎打赏 — 完全自愿，不会锁定任何功能。",
			kofiButton: "在 Ko-fi 上打赏",
			version: (v: string) => `版本 ${v}`,
			versionDesc: "您正在运行的 Hearth 构建版本。",
		},
		appearance: {
			heading: "外观",
			headingDesc: "标题、图标、搜索栏与整体内容宽度。",
			showTitle: "显示标题",
			showTitleDesc: "在顶部显示大标题/图标。",
			showSearch: "显示搜索区域",
			showSearchDesc:
				"显示搜索与命令栏及其结果和筛选按钮。各个面板可在自己的设置中覆盖此项。",
			title: "标题",
			titleDesc: "显示在主页视图顶部的标题文本。",
			titleIcon: "标题图标",
			titleIconDesc:
				"标题旁绘制的标识。可以是 Lucide 图标 id（用 🔍 按钮浏览图标集）、" +
				"表情或一两个字符、仓库中图片的路径（📷 按钮），或网络图片的网址。" +
				"留空则使用 Hearth 水晶图标。每个面板都可以在自己的设置中覆盖此项。",
			tabTitle: "标签页标题",
			tabTitleDesc:
				"Hearth 标签页上显示的文字。留空则使用默认值，该默认值取决于 Obsidian 的语言。" +
				"所有面板共用同一个标题。",
			tabIcon: "标签页图标",
			tabIconDesc:
				"用于 Hearth 标签页标题栏和侧边栏按钮的 Lucide 图标，取代 Hearth 水晶图标。" +
				"可浏览图标集或输入 id；留空则使用水晶图标。",
			themeColorTarget: "跟随主题图标颜色",
			themeColorTargetDesc:
				"用主题的图标颜色绘制水晶图标和/或标题文本，取代默认的紫色水晶与普通文本。",
			themeColorNone: "关闭",
			themeColorIcon: "图标",
			themeColorTitle: "标题",
			themeColorBoth: "图标与标题",
			searchPlaceholder: "搜索占位文本",
			searchInstantAnswers: "即时答案",
			searchInstantAnswersDesc:
				"在笔记上方直接回答查询——计算、货币、股票、天气、维基百科等。" +
				"在下方选择要启用的答案。在线答案仅在查询需要时获取。",
			searchTips: "搜索技巧",
			searchTipsDesc: "搜索栏能理解的所有内容，附示例。",
			searchTipsButton: "显示",
			searchContents: "搜索笔记内容",
			searchContentsDesc:
				"除名称、标签和属性外，也匹配笔记正文中的文本。正文匹配会带摘要显示在" +
				"名称匹配之后。",
			searchScrollToMatch: "滚动到搜索匹配",
			searchScrollToMatchDesc:
				"从搜索结果打开笔记时，跳转到正文中的首个匹配并高亮显示。",
			searchEngine: "搜索引擎",
			searchEngineDesc:
				"为搜索栏提供支持的引擎。快速切换会像 Obsidian 的快速切换一样匹配：仅文件，包含别名。" +
				"Omnisearch 需要安装并启用 Omnisearch 社区插件。",
			searchEngineBuiltin: "Hearth（内置）",
			searchEngineOmnisearch: "Omnisearch",
			searchEngineQuickSwitcher: "快速切换",
			numberFormat: "数字格式",
			numberFormatDesc: "计算器卡片和搜索栏答案中数字的写法：1,234.5 使用点为小数点，1 234,5 使用逗号。计算器卡片可单独选择。",
			numberFormatDot: "1,234.5（点）",
			numberFormatComma: "1 234,5（逗号）",
			omnisearchMissing:
				"Omnisearch 未安装或未启用。请先安装并启用，然后再次选择。",
			omnisearchInstallLink: "在社区插件中打开 Omnisearch",
			showNewNoteButton: "显示“新建笔记”按钮",
			showNewNoteButtonDesc: "在搜索框旁显示操作按钮。",
			newNoteButtonMode: "搜索栏按钮",
			newNoteButtonModeDesc:
				"搜索栏旁的按钮做什么：新建笔记，或用搜索框中的内容搜索网络。",
			newNoteButtonModeNewNote: "新建笔记",
			newNoteButtonModeSearchOnline: "在线搜索",
			webSearchEngine: "在线搜索引擎",
			webSearchEngineDesc:
				"“在线搜索”按钮打开哪个引擎。按钮旁的箭头可以用其他引擎搜索一次，" +
				"而不会改变这里的选择。",
			newNoteHeading: "“新建笔记”按钮",
			newNoteHeadingDesc:
				"它创建什么、创建在哪里。同一组设置同时驱动搜索栏旁的按钮、" +
				"搜索栏卡片上的按钮，以及 Hearth 的“新建笔记”命令。",
			newNoteButtonLabel: "按钮文本",
			newNoteButtonLabelDesc: "按钮上的文本。留空则显示“新建笔记”。",
			newNoteTemplate: "模板",
			newNoteTemplateDesc:
				"用 Templater 模板创建笔记，而不是空白笔记。" +
				"模板处理由 Templater 完成 — 您的用户脚本、tp.system.prompt() 对话框" +
				"和光标定位的行为都与从它自己的命令调用时一致。",
			newNoteTemplateNone: "空白笔记",
			newNoteTemplatePick: "选择一个模板…",
			newNoteTemplateClear: "使用空白笔记",
			newNoteTemplaterMissing:
				"Templater 未启用。请安装并启用它才能在此使用模板；" +
				"在此之前该按钮会创建空白笔记。",
			newNoteFolder: "位置",
			newNoteFolderDesc:
				"新笔记所在的文件夹，若不存在则自动创建。" +
				"“默认位置”表示 Obsidian 放置新笔记的位置。",
			newNoteFolderClear: "使用默认位置",
			newNoteFilename: "文件名",
			newNoteFilenameDesc:
				"新笔记的名称，不含扩展名。{{date}}、{{date:FMT}}、{{time}}、" +
				"{{time:FMT}} 和 {{prompt}} 会被替换 — {{prompt}} 会在每次点击时" +
				"询问名称。留空则使用“Untitled”。",
			newNoteFilenamePlaceholder: "Untitled",
			newNoteDestination: (destination: string) => `将创建于 ${destination}`,
			contentWidth: "内容宽度",
			contentWidthDesc:
				"主页内容可以扩展到的最大宽度（像素）。这只是上限，而非固定宽度 — " +
				"在较窄的窗格中内容仍会自动收缩。",
			fullWidth: "全宽",
			fullWidthDesc:
				"让内容填满整个窗格，而不停在下方设置的宽度处。窗格变宽时卡片会按比例" +
				"放大，但文字不会随之变大，因此非常宽的面板看起来会比较稀疏。",
		},
		performance: {
			tier: "性能档位",
			tierDesc:
				"每降一档，就关掉面板上下一项最耗资源的效果。下方的设置不会被覆盖 — " +
				"当您调回更高档位时，它们会原样恢复。",
			tierFull: "完整 — 全部开启",
			tierBalanced: "均衡 — 更轻的天空",
			tierReduced: "精简 — 静止不动",
			tierMinimal: "最简 — 朴素静止",
			/** One line per tier, shown under the dropdown for the selected one. */
			tierFullDesc:
				"所有效果全强度开启。绘制的天气天空是其中最耗资源的部分：" +
				"如果面板让机器发热，就从这一项开始降档。",
			tierBalancedDesc:
				"绘制的天空以一半密度呈现 — 更少的雨滴、星星、云与雾丝。" +
				"没有任何效果被关闭，也没有任何东西停止运动；只是数量更少，" +
				"工作量约减少三分之一。",
			tierReducedDesc:
				"面板上不再有任何动画，卡片背后的毛玻璃也已关闭。壁纸保留，" +
				"卡片保持半透明，每张卡片仍按计时器刷新 — 只是面板静止了。",
			tierMinimalDesc:
				"最节省的一端：用纯色取代壁纸、卡片不透明、无动画，" +
				"卡片也不再按计时器自动刷新。",
			pauseWhenUnfocused: "Obsidian 不在前台时暂停动画",
			pauseWhenUnfocusedDesc:
				"当您在另一个应用或另一个窗口工作时，暂停所有动画。" +
				"被其他标签页挡住的 Hearth 标签页本身就不消耗资源；此项针对的是" +
				"在您并未使用的窗口中仍可见的面板 — 例如与浏览器并排，或在第二块屏幕上。" +
				"如果您让面板常驻第二块显示器，请关闭此项。",
			color: "最简模式背景",
			colorDesc:
				"最简档位下主页视图背后的纯色。任何 CSS 颜色，例如 #4a4459。",
			/** Bullet list of what the selected tier changes, shown under the dropdown. */
			effects: "在此档位下：",
			effectSkyHalf: "绘制的天气天空以一半密度呈现",
			effectBackground: "背景为纯色 — 无图片、GIF、不透明层或模糊",
			effectOpaque: "卡片不透明，而非半透明",
			effectFrost: "卡片背后没有毛玻璃模糊",
			effectMotion: "过渡、悬停浮起、阴影与动画均关闭",
			effectRefresh:
				"网页、RSS、日历订阅和 Jira 卡片不再按计时器刷新（手动刷新仍然可用）",
			effectLiveRefresh: "面板不再因仓库变化而自行重建",
			effectClock: "时钟卡片不显示秒数与走动的秒针",
			effectSlideshow: "幻灯片卡片固定显示一张图片，不再轮播",
			/** Shown in the sections whose settings the tier currently overrides. */
			vibrancyFrost:
				"启用 Obsidian 的「半透明窗口」时，毛玻璃效果会关闭：模糊与 macOS 的" +
				"半透明材质会让整个窗口互相重新混合，导致标签栏闪烁。你的模糊设置会保留，" +
				"关闭半透明窗口后即可恢复。",
			overridden:
				"当前性能档位覆盖了这些设置。它们会原样保留，并在您调回更高档位时重新生效。",
		},
		background: {
			heading: "背景",
			headingDesc: "主页视图背后的背景，以及它透出的程度。",
			type: "背景类型",
			typeDesc: "在主页视图背后显示什么。",
			value: "背景值",
			valueColorDesc: "一个 CSS 颜色值，例如 #1e1e2e 或 rgb(30,30,46)。",
			valueImageDesc: "仓库内的图片路径，例如 Attachments/bg.png。",
			valueUrlDesc: "图片的直链 URL。",
			valueVideoDesc: "仓库内的视频路径，例如 Attachments/loop.mp4。它会静音循环播放。",
			videoNote:
				"视频背景是 Hearth 能绘制的最耗资源的一种——看板打开期间它一直在解码画面。它只在“完整”性能档位下播放；从“均衡”往下会停留在第一帧。",
			externalCallsDisabled:
				"“行为”中的“禁用对外调用”已开启，因此不会显示：该背景需要从网络获取。" +
				"请改用仓库内的图片，或关闭该设置。",
			opacity: "不透明度",
			opacityDesc: "背景透出的程度。数值越低越含蓄。",
			blur: "模糊",
			blurDesc: "背景模糊半径（像素）。",
			layout: "背景布局",
			layoutDesc:
				"让背景铺满整个视图，或作为横幅呈现 — 面板顶部的一条区域，" +
				"就像笔记上方的封面图那样 — 下方的卡片使用主题自身的表面。" +
				"每个面板都可以在自己的设置中覆盖此项。",
			layoutLabels: {
				full: "完整背景",
				banner: "横幅",
			},
			bannerHeight: "横幅高度",
			bannerHeightDesc: "横幅区域的高度（像素）。",
			bannerFade: "淡出下边缘",
			bannerFadeDesc: "让横幅溶入页面，而不是以一条硬边结束。",
			bannerFullWidth: "全宽",
			bannerFullWidthDesc: "让横幅横贯窗口两端，而不是与下方内容对齐。",
			labels: {
				default: "Hearth 默认",
				harbour: "港口小镇",
				none: "无",
				color: "纯色",
				image: "仓库图片",
				url: "图片 URL",
				video: "仓库视频",
				weather: "实时天气天空",
			},
			weatherHeading: "天气天空",
			weatherDesc:
				"面板的背景变成一幅绘制的天空 — 与天气卡片的艺术风格相同，铺满整个窗口。" +
				"可以跟随某地的真实天况（数据来自 Open-Meteo；仅发送坐标，" +
				"且在关闭对外调用时不会请求任何数据），也可以固定一种天空，" +
				"这样无需位置信息，也永不联网。",
			weatherNoPlace: "请在下方选择一个位置以绘制天空。",
			skySource: "天空",
			skySourceDesc: "跟随某地的真实天气，或不论外面如何都保持一种天空。",
			skySourceLive: "实时天气",
			skySourceFixed: "固定天空",
			skyCondition: "天况",
			skyConditionDesc: "此天空始终显示的天气。",
			skyDaylight: "时段",
			skyDaylightDesc: "天空是跟随您的时钟，还是固定为白天或夜晚。",
			skyDaylightAuto: "跟随时钟",
			skyDaylightDay: "始终白天",
			skyDaylightNight: "始终夜晚",
			skyAnimate: "让天空动起来",
			skyAnimateDesc:
				"面板背后飘动的云、落下的雨与闪烁的星。在低功耗模式下，" +
				"以及系统要求减少动态效果的用户处，始终关闭。",
			skyDesign: "设计",
			skyDesignDesc: "经典的手绘天空，或 Material 3 Expressive 风格的扁平天空：山丘、圆润的云与旋转的太阳。",
			wallpaperDesignDesc:
				"经典山丘与小屋——浅色主题下是清晨，深色主题下是月夜——或以强调色色调绘制的 Material 3 Expressive 扁平图形。由 Hearth 绘制，无需下载任何内容。",
			skyDesignClassic: "经典（手绘）",
			skyDesignExpressive: "Expressive（扁平）",
		},
		behaviour: {
			heading: "行为",
			headingDesc: "Hearth 何时、在何处打开，以及手机/平板的“仅搜索”模式。",
			openOnStartup: "启动时打开",
			openOnStartupDesc: "仓库加载时打开主页视图。",
			replaceNewTabs: "替换新标签页",
			replaceNewTabsDesc: "显示主页视图，取代空白新标签页。",
			focusSearchOnOpen: "打开时聚焦搜索框",
			focusSearchOnOpenDesc:
				"每次打开主页视图时把光标放进搜索框，让您可以立即开始输入。仅桌面端。",
			liveRefresh: "随仓库变化实时刷新",
			liveRefreshDesc:
				"仓库变化时保持已打开的主页视图为最新 — 最近、书签和已保存查询卡片" +
				"无需重新打开标签页即会更新。无论此设置如何，切回 Hearth 标签页时总会刷新。",
			liveSettingsSync: "接收同步的更改",
			liveSettingsSyncDesc:
				"同步送达其他设备上所做的面板更改后立即应用，而不必等到下次重启 " +
				"Obsidian。除非面板在使用过程中重新加载会造成困扰，否则请保持开启。",
			deviceLocalState: "仅在本设备保存视图状态",
			deviceLocalStateDesc:
				"仅在本设备上记住当前面板和滚动位置，切换面板不会修改 data.json，" +
				"滚动也不会重写 workspace.json。适合用 Git 同步仓库时使用。" +
				"开启后，滚动位置会在 Obsidian 重启时丢失。",
			legacyTag: "旧版",
			mobileSearchOnly: "移动模式（仅搜索）",
			mobileSearchOnlyDesc:
				"在手机和平板上隐藏面板，仅显示搜索框。对桌面端无影响。",
			stackOnNarrow: "窄屏时堆叠卡片",
			stackOnNarrowDesc:
				"当面板宽度不足以容纳其布局时——手机，或桌面端的窄窗格——改为将卡片显示为" +
				"单列通栏。你的布局不会被修改，恢复宽度后即照旧。每张卡片都可以在自身设置" +
				"中为该单列单独设置隐藏、排序、高度或折叠。",
			narrowWidth: "窄屏宽度阈值",
			narrowWidthDesc:
				"面板宽度低于该像素值即视为窄屏。调高它，半屏窗口也会切换到窄屏布局；" +
				"调低它，则在更窄的窗格中仍保持自由布局。各个面板可以单独覆盖此设置。",
			mobilePerformanceTier: "移动端性能档位",
			mobilePerformanceTierDesc:
				"在手机和平板上使用的档位——那里动画天空与毛玻璃绘制在最小的屏幕上，却要由" +
				"电池来买单。桌面端的档位单独保存，不会被改变。",
			mobileTierMatch: "与桌面一致",
			disableExternalCalls: "禁用对外调用",
			disableExternalCallsDesc:
				"阻止 Hearth 发出的所有对外网络请求，包括 Jira、外部日历、RSS 源、" +
				"计算器的汇率查询，以及以网址给出的背景图片和标题图标——它们会" +
				"分别回退为不显示图片和 Hearth 水晶。",
			openIn: "笔记打开位置",
			openInDesc:
				"从 Hearth 打开笔记时它去哪里。“当前标签页”会替换主页视图，" +
				"使 Hearth 表现得像任何其他标签页。无论如何，Ctrl/Cmd 点击总会打开新标签页。",
			openInModes: {
				tab: "新标签页",
				same: "当前标签页（替换 Hearth）",
				split: "分割窗格",
				window: "新窗口",
			},
			/** The extra choice each per-source dropdown offers on top of the four
			 * destinations: follow whatever "Open notes in" is set to. */
			openInFollow: "同上",
			openInSources: {
				link: "链接",
				linkDesc: "笔记、任务和链接卡片中的链接。",
				search: "搜索结果",
				searchDesc: "来自搜索栏和搜索卡片的结果。",
				card: "卡片中的笔记",
				cardDesc:
					"由最近、书签、收藏、日历、热力图和任务卡片列出的笔记，以及移动端操作按钮。",
				newNote: "Hearth 创建的笔记",
				newNoteDesc: "新笔记、日记和事件笔记，在创建时随即打开。",
			},
			openFromOutside: "从 Hearth 之外打开的笔记",
			openFromOutsideDesc:
				"文件浏览器、快速切换器、关系图 — 以及卡片嵌入的、自行打开链接的内容。" +
				"Obsidian 会把它们交给当前聚焦的标签页，因此 Hearth 标签页会被占用。" +
				"选择“新标签页”可保留 Hearth 标签页；此时文件浏览器将不再跟随您打开的文件。",
			openFromOutsideModes: {
				same: "当前标签页（替换 Hearth）",
				tab: "新标签页（保留 Hearth）",
			},
		},
		mobileActions: {
			heading: "移动操作栏",
			headingDesc:
				"在移动模式（仅搜索）下，这一排按钮取代搜索栏旁的“新建笔记”按钮，" +
				"改为出现在搜索框和筛选按钮下方。每个按钮都可以运行命令、" +
				"打开笔记或文件，或打开一个网址 — 就像启动台磁贴一样。",
			showActionBar: "显示操作栏",
			showActionBarDesc: "在移动模式下于搜索框下方显示这排操作按钮。",
			labelPlaceholder: "标签",
			iconPlaceholder: "图标",
			commandTooltip: (id: string) => `命令：${id}`,
			pickCommand: "选择一个命令",
			moveUp: "上移",
			moveDown: "下移",
			removeButton: "移除按钮",
			addButton: "添加按钮",
			resetDefaults: "重置为默认",
		},
		/** The full catalogue shown at the top of the Integrations tab. Every
		 * integration is listed here whether or not it has a setting and whether
		 * or not the plugin is installed — see `src/integrations.ts`. */
		integrations: {
			heading: "所有集成",
			headingDesc:
				"Hearth 可以配合使用的一切，无论是否已安装都列在这里。" +
				"多数集成无需设置 — 需要设置的会说明其设置所在的位置。",
			groups: {
				plugin: "社区插件",
				pluginDesc: "这些插件一旦启用，Hearth 就会自动识别。",
				core: "Obsidian 核心插件",
				coreDesc:
					"内置于 Obsidian。如果某张卡片提示缺少其中之一，请在 设置 → 核心插件 中启用。",
				service: "外部服务",
				serviceDesc:
					"通过网络获取数据的卡片。行为 → 隐私与网络 下的“禁用对外调用”可一次性全部静默。",
			},
			status: {
				enabled: "已启用",
				disabled: "已禁用",
				missing: "未安装",
				external: "网络",
				always: "始终可用",
			},
			/** Tooltip on the status pill, spelling out what it means for Hearth. */
			statusTooltip: {
				enabled: "已安装并启用 — Hearth 正在使用它。",
				disabled: "已安装但已关闭，因此 Hearth 目前无法使用它。",
				missing: "未安装。Hearth 的其他一切在没有它的情况下也能正常工作。",
				external: "这是一次对外请求，而不是插件。",
				always: "无需安装。",
			},
			/** Where this integration's settings live, shown under the description. */
			where: {
				section: "设置就在本页下方。",
				tab: (tab: string) => `设置位于 ${tab} 下。`,
				card: "在面板上的卡片本身进行配置。",
				pluginSettings: "使用该插件自己的设置 — Hearth 中无需设置。",
				none: "无需配置。",
			},
			/** Row buttons. */
			install: "安装",
			installTooltip: "在 Obsidian 的社区插件浏览器中打开此插件。",
			goToSection: "显示",
			goToTab: "打开",
			/** One entry per id in `INTEGRATIONS`. */
			items: {

				taskchute: {
					name: "TaskChute Plus",
					desc: "TaskChute 卡片读取插件自带的任务与记录——今日列表（可开始/停止）、一周概览和活动热力图。任务、例行与日志始终归 TaskChute 所有。",
				},				tasksPlugin: {
					name: "Tasks",
					desc:
						"任务卡片可以读取 Tasks 插件自身的任务——它的状态（含自定义状态）与任务格式——" +
						"由 Hearth 绘制并支持筛选、排序与字段，经由插件勾选、编辑，在日记或自选笔记中创建任务。",
				},				stereo: {
					name: "Stereo",
					desc:
						"让音乐卡片控制 Stereo 插件的 Navidrome/Subsonic 播放器——当前曲目、" +
						"队列和播放控制。",
				},
				omnisearch: {
					name: "Omnisearch",
					desc:
						"把搜索栏切换到 Omnisearch 的模糊全文索引，取代 Hearth 的内置引擎。" +
						"请在 搜索 → 搜索栏 下选择引擎；该选择仅在 Omnisearch 启用时保持有效。",
				},
				tasknotes: {
					name: "TaskNotes",
					desc:
						"让任务卡片读取 TaskNotes 的“一任务一笔记”仓库 — 状态、到期日和优先级" +
						"直接来自 frontmatter。",
				},
				dataview: {
					name: "Dataview",
					desc:
						"Dataview 卡片运行 DQL 查询和 DataviewJS 代码块，使用 Dataview 自己的" +
						"渲染器呈现，并随其索引变化刷新。",
				},
				datacore: {
					name: "Datacore",
					desc:
						"Dataview 的后继者。Datacore 卡片运行 Datacore 查询 — 或 JS/JSX/TS/TSX " +
						"脚本 — 并用 Datacore 自己的实时视图渲染。",
				},
				templater: {
					name: "Templater",
					desc:
						"“从模板新建笔记”卡片把您的 Templater 模板变成按钮：每个磁贴携带" +
						"自己的模板、目标文件夹和文件名格式，一键即可创建笔记。" +
						"模板处理由 Templater 完成 — 您的用户脚本、tp.system.prompt() 对话框" +
						"和光标定位的行为都与从它自己的命令调用时一致。",
				},
				periodicNotes: {
					name: "Periodic Notes",
					desc:
						"“周期笔记”卡片显示本周、本月、本季度或本年的笔记 — " +
						"定位由 Periodic Notes 完成，缺失的笔记也由它按您自己的模板创建。",
				},
				journals: {
					name: "Journals",
					desc:
						"同一张卡片也可以读取 Journals：选择您的某个日志，它就会显示该日志" +
						"当前周期的笔记 — 定位与创建都通过 Journals 插件自身的 API 完成，" +
						"沿用它的模板与创建提问。",
				},
				git: {
					name: "Git",
					desc:
						"Git 卡片显示仓库的分支、变更和最近提交，并通过 Git 插件本身进行" +
						"提交、同步、推送和拉取 — 它的远端、凭据和提交信息模板都原样适用。",
				},
				operon: {
					name: "Operon",
					desc:
						"Operon 卡片 — 任务、看板、日程和计时器 — 通过 Operon 自己的开发者 API " +
						"读取数据，因此状态、优先级和重复规则仍由它定义。仅桌面端，" +
						"需要 Obsidian 1.12.2 或更新版本，且 Operon 必须批准 Hearth 的读取请求。",
				},
				iconic: {
					name: "Iconic",
					desc:
						"用 Iconic 设置的按文件图标会出现在 Hearth 列出文件的任何位置 — " +
						"最近、收藏、已保存搜索和搜索结果。",
				},
				iconize: {
					name: "Iconize",
					desc:
						"对 Iconize（原 Obsidian Icon Folder）同样适用，包括通过 frontmatter " +
						"属性设置的图标。",
				},
				frontMatterTitle: {
					name: "Front Matter Title",
					desc: "文件夹卡片和文件夹浏览页会用 Front Matter Title 在文件列表中显示的标题来列出笔记，而不是文件名。",
				},
				vaultPet: {
					name: "Vault Pet",
					desc:
						"Vault Pet 卡片把该插件安置在您的面板上：既可以是它自己的宠物卡片，" +
						"活生生且可点击，也可以是它完整的小屋，含任务、图鉴、徽章与统计。" +
						"宠物、经验以及解锁的一切都属于 Vault Pet，Hearth 只提供空间。",
				},
				excalidraw: {
					name: "Excalidraw",
					desc:
						"嵌入卡片可实时渲染 Excalidraw 绘图，“新建绘图”操作则通过 Excalidraw " +
						"自己的命令创建。",
				},
				bases: {
					name: "Bases",
					desc: "嵌入卡片可以在面板上显示 Bases（.base）视图。",
				},
				canvas: {
					name: "白板",
					desc: "嵌入卡片可以显示白板，可交互且铺满整张卡片。",
				},
				dailyNotes: {
					name: "日记",
					desc:
						"日记、迷你日历和仓库统计卡片会依据日记插件自己的文件夹、日期格式" +
						"和模板来定位今天的笔记。",
				},
				bookmarks: {
					name: "书签",
					desc: "书签卡片列出您的 Obsidian 书签，分组一并显示。",
				},
				globalSearch: {
					name: "搜索",
					desc: "当您需要完整结果时，把查询交给 Obsidian 自己的搜索面板。",
				},
				fileExplorer: {
					name: "文件浏览器",
					desc: "为 Hearth 搜索结果上的“在文件浏览器中显示”提供支持。",
				},
				workspaces: {
					name: "工作区",
					desc: "打开某个面板时，它可以切换到一个已保存的工作区。",
				},
				audioRecorder: {
					name: "录音机",
					desc: "“录音”移动操作按钮用于启动和停止 Obsidian 自己的录音机。",
				},
				leafViews: {
					name: "任何带侧边面板的插件",
					desc:
						"插件视图卡片可以在卡片内承载另一个插件注册的视图 — 日历、看板、" +
						"大纲、标签面板等。凡是已安装的都会出现在卡片的视图选择器中。",
				},
				jira: {
					name: "Jira",
					desc:
						"Jira 卡片通过 REST API 从您的 Jira Cloud 或 Server 实例获取事项，" +
						"使用您在卡片上填入的凭据。",
				},
				rss: {
					name: "RSS 与 Atom 订阅",
					desc: "RSS 卡片可获取并解析您指定的任何 RSS 2.0 或 Atom 源。",
				},
				ics: {
					name: "iCalendar 订阅",
					desc:
						"迷你日历卡片可订阅外部 ICS/webcal 日历 — Google、iCloud、Fastmail、" +
						"Nextcloud 等。",
				},
				currency: {
					name: "汇率",
					desc:
						"计算器卡片和搜索栏使用欧洲央行每日发布的参考汇率进行换算，汇率直接取自欧洲中央银行；" +
						"只有在无法访问时才会改用 Frankfurter 镜像。",
				},
				markets: {
					name: "行情报价",
					desc: "行情卡片从免费、无需密钥的来源读取报价：Yahoo Finance 覆盖全球大多数交易所、外汇和加密货币；腾讯覆盖沪深京及港股；天天基金（东方财富）提供场外基金估值；CoinGecko 提供加密货币；Frankfurter 提供欧洲央行汇率。这些都不是官方 API，因此某个来源失败时卡片会自动改用另一个来源。只会发送卡片上的代码。",
				},
				weather: {
					name: "天气预报",
					desc:
						"天气卡片 — 以及实时天气天空背景 — 从 Open-Meteo 获取天况：" +
						"免费、无需密钥、无需账号。仅会发送您选择的坐标，" +
						"而固定为某一天况的天空则完全不需要位置信息。",
				},
				tension: {
					name: "世界紧张度",
					desc:
						"世界紧张度卡片从 kite.kagi.com 读取 Kagi News 的 World Tension 指数——" +
						"由语言模型根据当天的世界新闻给出的 0–100 评分。免费、无需密钥和账户，" +
						"不会发送任何关于你或你的库的信息。",
				},
				webSearch: {
					name: "网络搜索",
					desc:
						"搜索栏的按钮可以把查询发送到 DuckDuckGo，而不是创建笔记。" +
						"可在 搜索 → 搜索栏 下切换。",
				},
			},
		},
		tasks: {
			heading: "任务 / TaskNotes",
			headingDesc:
				"任务卡片在 TaskNotes 模式下读取的字段名。TaskNotes 没有面向其他插件的" +
				"稳定 API，因此这里直接读取其 frontmatter — 请让这些与 TaskNotes 自己" +
				"设置中映射的名称一致（下面的默认值就是 TaskNotes 自己的默认值）。",
			statusField: "状态字段",
			statusFieldDesc: "读取任务状态所用的 frontmatter 字段。",
			dueField: "到期日字段",
			dueFieldDesc: "读取任务到期日所用的 frontmatter 字段。",
			priorityField: "优先级字段",
			priorityFieldDesc: "读取任务优先级标识所用的 frontmatter 字段。",
			doneValue: "“已完成”状态值",
			doneValueDesc: "标记 TaskNotes 任务已完成的状态值。",
			fieldsEnable: "自定义任务字段",
			fieldsEnableDesc:
				"用您自己定义的字段取代任务卡片显示的固定元数据 — 任何 frontmatter 属性" +
				"或 Hearth 能读取的内容，名称、颜色和顺序都由您决定。默认关闭，" +
				"在您开启之前任务保持通常的样式。开启后从空白开始：任务只显示您添加的字段。",
			fields: "任务上显示的字段",
			fieldsDesc:
				"每张任务卡片显示的字段。单张卡片可以在自己的设置中定义另一套。",
		},
		fileIcons: {
			heading: "文件图标 / Iconic / Iconize",
			headingDesc:
				"在 Hearth 显示文件的任何位置 — 最近、收藏、已保存搜索和搜索栏 — " +
				"使用您通过 Iconic 或 Iconize 插件设置的按文件图标。支持显示 Lucide 图标" +
				"和表情；使用下载图标包中图标的文件仍会显示 Hearth 自己的文件类型图标。",
			enable: "使用来自 Iconic / Iconize 的图标",
			enableDesc: "关闭后所有文件都显示 Hearth 的文件类型图标，忽略这两个插件。",
			enableDescNoPlugin:
				"目前 Iconic 与 Iconize 都未启用，因此除非下方 frontmatter 选项已开启，" +
				"所有文件都显示 Hearth 的文件类型图标。此项可以保持开启 — 一旦其中之一被安装即会生效。",
			property: "Iconize frontmatter 属性",
			propertyDesc:
				"Iconize 存放笔记图标的属性，用于通过 frontmatter 而非菜单设置的图标。" +
				"可以用逗号分隔多个属性，以便加入其他插件写入的属性。" +
				"如果您重命名过，请与 Iconize 自己的设置保持一致（其默认值为 “icon”）。",
			frontmatterWithoutPlugin: "无需图标插件也读取 frontmatter 图标",
			frontmatterWithoutPluginDesc:
				"即使没有安装 Iconic 或 Iconize，也显示笔记 frontmatter 中指定的图标 — " +
				"适用于其他插件（Notebook Navigator、Pretty Properties、AutoIcon）或手动写入的图标。" +
				"默认关闭：“icon” 是很常见的属性名，用它表示其他含义的库会把这些值显示成图标。" +
				"只显示表情和 Obsidian 已知的图标 ID，其他情况保留 Hearth 的文件类型图标。",
		},
		frontMatterTitle: {
			heading: "Front Matter Title",
			headingDesc:
				"当 Front Matter Title 插件为笔记设置了标题时，按文件列表的方式显示笔记：" +
				"文件夹卡片和文件夹浏览页会用该标题而不是文件名来列出每篇笔记。" +
				"跟随该插件自身的文件列表设置——其文件列表功能关闭时，显示文件名。",
			enable: "使用 Front Matter Title 的标题",
			enableDesc: "关闭后，每篇笔记都按文件名列出，忽略该插件。",
			enableDescNoPlugin: "Front Matter Title 当前未启用，因此笔记按文件名列出。此项可以保持开启——插件安装后即会生效。",
		},
		operon: {
			heading: "Operon",
			headingDesc:
				"通过 Operon 插件自己的开发者 API 读取任务、看板、日程和正在运行的计时器 — " +
				"任务的定义仍以 Operon 为准，Hearth 只显示它返回的内容。",
			enable: "连接到 Operon",
			enableDesc:
				"关闭即为总开关：Operon 卡片停止读取，Hearth 也绝不会向 Operon 请求访问。" +
				"在面板上出现 Operon 卡片之前不会发起任何请求。",
			status: "连接",
			statusAbsent: "Operon 未安装或未启用。",
			statusUnsupported:
				"Operon 的开发者 API 仅支持桌面端，且需要 Obsidian 1.12.2 或更新版本。",
			statusBooting: "Operon 正在运行，但仍在启动中。",
			statusPending:
				"等待批准。请打开 设置 → Operon → Core → General → Developer API " +
				"Integrations 并批准 Hearth。",
			statusSuspended:
				"访问已暂停。请在 Operon 的 Developer API Integrations 中查看 Hearth 待批的权限范围。",
			statusRevoked:
				"访问已被撤销。请在 Operon 的 Developer API Integrations 中重新授予。",
			statusReady: "已连接 — Operon 卡片可以读取任务。",
			statusIdle: "尚未连接。添加一张 Operon 卡片即可开启会话。",
			statusOff: "该集成已关闭，因此 Hearth 不会从 Operon 读取任何内容。",
			statusError: "Operon 拒绝了连接。",
			detail: "Operon 报告",
			install: "在社区插件中打开 Operon",
			writes: "允许更改",
			writesDesc:
				"允许看板卡片通过拖动把任务移到另一个状态，并添加一个用于创建任务的“+”。" +
				"新任务放在哪里、某次移动是否合法都由 Operon 决定；Hearth 只是发起请求。" +
				"开启此项会扩大 Hearth 请求的权限范围，因此您需要在 Operon 的 " +
				"Developer API Integrations 中重新批准。关闭则表示 Hearth 只能读取。",
			writesPending:
				"读取正常，但更改权限尚未授予 — 请在 Operon 的 Developer API Integrations " +
				"中重新批准 Hearth。在此之前卡片保持只读。",
			capabilities: "请求的访问权限",
			capabilitiesDesc:
				"Hearth 一次性请求全部权限，因为 Operon 不会开启部分批准的会话。" +
				"除非开启“允许更改”（会追加任务状态流转与任务创建权限），否则均为只读。",
			missing: (names: string) => `尚未授予：${names}`,
			recheck: "重新检查",
			recheckDesc: "在批准、撤销或重新加载 Operon 后重新建立连接。",
			recheckAction: "立即重新检查",
		},
		filters: {
			heading: "筛选标签",
			headingDesc:
				"筛选项根据仓库中的文件类型自动检测。可隐藏不需要的项，并选择隐藏时是否同时把这些类型从结果中排除。",
			strict: "仅搜索显示的类型",
			strictDesc:
				"关闭：隐藏筛选标签只会把它从栏中移除，搜索仍会查找所有类型。开启：结果仅限显示筛选标签的类型——每个标签都视为已选中，关闭其中一个会进一步收窄搜索。",
		},
		dashboard: {
			heading: "面板",
			headingDesc:
				"卡片网格的尺寸与透明度。卡片本身在面板上添加和配置。",
			fitToPage: "适应页面",
			fitToPageDesc: "把面板限制在一屏内，而不是允许滚动。",
			spacing: "间距",
			spacingDesc: "看板在卡片周围和页面边缘留出的内边距。",
			spacingOptions: {
				roomy: "宽松",
				compact: "紧凑",
				flush: "无内边距",
			},
			arrangeButtonVisibility: "排列按钮可见性",
			arrangeButtonVisibilityDesc:
				"选择排列/编辑按钮是始终可见，还是在鼠标悬停其区域时显示。",
			dashboardSwitcherVisibility: "面板切换器可见性",
			dashboardSwitcherVisibilityDesc:
				"选择左上角的面板按钮是始终可见，还是在鼠标悬停其区域时显示。",
			visibilityOptions: {
				always: "始终可见",
				hover: "悬停时显示",
			},
			cardOpacity: "卡片不透明度",
			cardOpacityDesc: "让卡片背景半透明，使面板背景透出。",
			cardBlur: "卡片模糊",
			cardBlurDesc:
				"半透明卡片背后的毛玻璃模糊。需要卡片不透明度低于 100% 才可见。0 = 关闭。",
			cardRadius: "卡片圆角半径",
			cardRadiusDesc:
				"卡片圆角的半径（像素）。默认为 14；数值越小圆角越锐利。",
			cardBorderWidth: "卡片边框",
			cardBorderWidthDesc:
				"卡片边框和标题栏分隔线的粗细（像素）。0 表示隐藏边框。",
			cardSurfaceExpressive:
				"Expressive 卡片使用不透明的色调表面和大圆角，因此不透明度、模糊、圆角半径和边框只作用于经典卡片。",
			cardDesign: "设计",
			cardDesignDesc:
				"Hearth 的绘制方式：经典，或 Material 3 Expressive——强调色的色调容器、胶囊与柔和形状、更粗的字体。Expressive 适用于 Hearth 的整个界面：卡片、面板按钮、所有对话框和菜单，以及此设置页面。面板或卡片仍可单独指定；内容来自你自己的卡片（笔记、嵌入、网页）内容保持不变，只采用 Expressive 的卡片外框。",
			designClassicDesc: "安静的表面与细边框——Hearth 一贯的样子。",
			designExpressiveDesc: "处处 Material 3 Expressive：源自强调色的色调、胶囊与柔和形状、醒目的字体。",
			designInUse: "使用中",
			cards: "卡片",
			cardsDesc:
				"卡片在面板上添加和配置：打开主页视图，点击“排列”，" +
				"然后使用“添加卡片”、“面板设置”以及每张卡片的设置按钮。",
		},
		layout: {
			heading: "导入 / 导出",
			headingDesc: "以 JSON 文件分享单个仪表板，或备份您的整套配置。",
			exportDashboard: "导出当前仪表板",
			exportDashboardDesc:
				"把您正在使用的仪表板保存为他人可导入的文件。它的外观会一并带走，并可选择是否包含壁纸。",
			exportDashboardButton: "导出仪表板…",
			importAny: "导入",
			importAnyDesc:
				"打开一个 Hearth 文件——单个仪表板、一份布局或一份完整备份。在任何改动之前会先告诉您文件内容；单个仪表板会添加到您现有面板旁边，而不会替换任何内容。",
			export: "导出布局",
			exportDesc: "将所有仪表板以及网格和布局设置下载为 JSON 文件。",
			exportButton: "导出文件",
			exportMobileTooltip: "在移动端，文件会保存到仓库的根目录。",
			importButton: "导入文件",
			exportSettings: "导出设置",
			exportSettingsDesc:
				"将全部 Hearth 设置 — 完整布局加上顶部、背景、行为、外观和 TaskNotes 选项 — " +
				"下载为 JSON 备份文件。",
		},
	},

	// ---- Card settings editor ------------------------------------------
	editors: {
		music: {
			source: "来源",
			sourceDesc: "卡片从哪里取音乐。",
			sources: {
				folder: "库文件夹",
				list: "库文件（列表）",
				stereo: "Stereo（Navidrome/Subsonic）",
			},
			folder: "文件夹",
			folderDesc: "此文件夹里的每个音频文件都会成为一首曲目。",
			folderPlaceholder: "音乐/专辑",
			pickFolder: "选择文件夹",
			includeSubfolders: "包含子文件夹",
			includeSubfoldersDesc: "也取用其子文件夹里的曲目。",
			albums: "显示专辑",
			albumsDesc:
				"把子文件夹列成可以打开的专辑，而不是把所有曲目排成一条队列。" +
				"打开专辑即可看到它的曲目；选一首就开始播放这张专辑。",
			found: (count: number) => `找到 ${count} 首曲目`,
			noTracks: "还没有曲目——在下面添加一首。",
			addTrack: "添加曲目",
			pickTrack: "选择音频文件",
			missingTrack: "该文件已不在库中",
			remove: "移除",
			playbackHeading: "播放",
			look: "正在播放的样式",
			lookDesc: "卡片如何绘制当前播放的内容。",
			looks: { plain: "经典", medium: "中等", cover: "全封面", panel: "大封面" },
			showQueue: "显示队列",
			showQueueDesc: "在控制按钮下方列出曲目。",
			stereoHeading: "Stereo 插件",
			stereoMissing:
				"未安装 Stereo。请从社区插件浏览器安装，然后重新选择此来源。",
			stereoUnconfigured:
				"Stereo 已安装但还没有服务器——在它的设置里填写 Navidrome/Subsonic 地址。",
			stereoReady: "已连接到 Stereo。在 Stereo 里播放音乐，这张卡片负责控制。",
			openStereo: "打开 Stereo",
			browsePlugins: "打开设置",
		},
		title: "卡片设置",
		/** Shown as the tooltip on tile icon fields (launchpad, templater). */
		iconHelp:
			"输入 Lucide 图标 id（例如 “home”、“star”、“calendar”）— 可在 " +
			"lucide.dev/icons 浏览。也可以输入仓库中的图片路径（例如 " +
			"Attachments/icon.png）来用自己的图片作为图标。",
		/** Tabs across the top of the card settings modal. */
		tabs: {
			content: "内容",
			style: "样式",
			layout: "布局",
		},
		type: "类型",
		typeDesc: "此卡片显示什么。",
		cardTitle: "标题",
		cardTitleDesc: "显示在卡片标题栏中。留空则卡片不带标题栏。",
		cardTitlePlaceholder: "标题",
		mobile: {
			heading: "窄屏面板上",
			hidden: "隐藏",
			hiddenDesc:
				"当面板堆叠为单列时不显示此卡片。对于需要宽度才有意义的卡片（宽表格、看板视图），隐藏比压缩更好。",
			collapsed: "默认折叠",
			collapsedDesc:
				"只显示卡片的标题行，点击展开时才构建卡片。未被展开的卡片只占一行，且不会运行任何内容。",
			height: "高度",
			heightDesc:
				"堆叠时的高度（像素）。留空则沿用卡片自身的高度，并加以限制，避免过高的卡片独占整屏。",
			order: "位置",
			orderDesc:
				"此卡片在堆叠中的位置，从 0 开始。留空则按面板的阅读顺序排列——从上到下、从左到右。",
			autoPlaceholder: "自动",
		},
		resetSize: "重置为默认尺寸",
		removeCard: "移除卡片",
		removeCardTitle: "移除卡片？",
		removeCardMessage: (name: string) => `要从面板中移除“${name}”吗？`,
		removeCardConfirm: "移除",
		thisCard: "此卡片",
		done: "完成",
		kinds: {
			music: "音乐",
			embed: "嵌入（笔记 / 图片 / base）",
			slideshow: "幻灯片",
			daily: "日记（今天）",
			periodic: "周期笔记 / 日志",
			web: "网页（iframe）",
			bookmarks: "书签",
			favorites: "收藏",
			text: "文本 / 速记",
			recent: "最近文件",
			"recent-modified": "最近修改",
			folder: "文件夹内容",
			links: "链接 / 启动台",
			templater: "从模板新建笔记",
			clock: "时钟与问候",
			countdown: "倒计时",
			tasks: "任务",
			calendar: "迷你日历",
			schedule: "日历",
			stats: "仓库统计",
			search: "查询",
			searchbar: "搜索栏",
			heatmap: "活跃度热力图",
			calculator: "计算器",
			dataview: "Dataview 查询",
			datacore: "Datacore 查询",
			rss: "RSS 订阅",
			jira: "Jira 筛选器",
			weather: "天气",
			market: "行情",
			tension: "世界紧张度",
			git: "Git",
			operon: "Operon",
			leaf: "插件视图（测试版）",
			taskchute: "TaskChute",
			pet: "宠物",
			vaultpet: "Vault Pet",
		},
		linkTypes: {
			note: "笔记",
			url: "网址",
			command: "命令",
			folder: "文件夹",
		},
		embed: {
		section: "片段",
		sectionDesc: "只显示笔记的一部分:某个标题(及其下全部内容)或单个块。留空则显示整篇笔记。",
		sectionPlaceholder: "#标题 或 #^块 ID",
		sectionPick: "选择标题或块",
		sectionPickerPlaceholder: "选择此笔记的标题或块",
		sectionMissing: (section: string) => `此笔记中没有“${section}”——请选择其他标题或块。`,
		sectionHeading: "显示片段标题",
		sectionHeadingDesc: "在卡片内显示片段自身的标题。若卡片标题已说明所显示的内容,可关闭。",
		sectionReadOnly: "片段以只读方式显示——其中的勾选框仍会写回笔记。清空片段即可在卡片内编辑笔记。",
			file: "要嵌入的文件",
			fileDesc: "仓库中的笔记、图片、白板或 .base 文件。",
			filePlaceholder: "要嵌入的文件路径",
			pickFile: "选择文件",
			baseView: "Base 视图",
			baseViewDesc: "从此 .base 文件中选择一个视图，或使用默认视图。",
			baseViewDefault: "默认视图",
			baseViewFileMissing: "找不到所选的 .base 文件。",
			baseViewLoadError: "无法读取该 .base 文件的视图。将使用默认视图。",
			baseViewNoViews: "此 .base 文件中未找到命名视图。将使用默认视图。",
			baseViewUnsupported: (count: number) =>
				`已隐藏 ${count} 个含不受支持的 wikilink 字符的视图。`,
			zoom: "缩放",
			zoomDesc: "缩放嵌入的内容。关闭此对话框后生效。",
			zoomImageDesc:
				"在图片被适配到的框内缩放它 — 放大已裁剪的图片会进一步裁剪。" +
				"关闭此对话框后生效。",
			imageFit: "图片适配",
			imageFitDesc:
				"图片如何填充卡片。除第一种之外的每种模式都会把整张卡片交给图片，铺满两端。",
			imageFits: {
				natural: "原始尺寸",
				contain: "完整显示图片",
				cover: "填满卡片（裁剪）",
				stretch: "拉伸到卡片大小",
				width: "适应宽度（可滚动）",
			},
			imagePosition: "图片位置",
			imagePositionDesc: "图片在卡片中的位置。",
			imagePositionCropDesc: "裁剪时保留图片的哪一部分。",
			imagePositions: {
				"top-left": "左上",
				top: "上",
				"top-right": "右上",
				left: "左",
				center: "中",
				right: "右",
				"bottom-left": "左下",
				bottom: "下",
				"bottom-right": "右下",
			},
			editable: "可编辑",
			editableDesc: "就地编辑嵌入笔记的文本（仅 Markdown 笔记）。",
			livePreview: "实时预览",
			livePreviewDesc:
				"使用 Obsidian 自己的实时预览编辑器，而不是纯原始 Markdown 输入框，" +
				"这样格式会随输入即时渲染。关闭则显示原始 Markdown 源码，双击编辑。",
			hideBaseHeader: "隐藏 base 标题栏",
			hideBaseHeaderDesc:
				"对于嵌入的 .base 文件，隐藏 Bases 视图自己的工具栏（视图切换器与筛选/属性控件），只显示结果。",
			openButton: "打开按钮",
			openButtonDesc: "显示一个按钮，在独立标签页中打开嵌入的文件。默认关闭。",
		},
		slideshow: {
			source: "幻灯片来源",
			sourceDesc: "由您逐张挑选的列表、某个文件夹中的所有图片，或某个文件夹中的所有笔记。",
			sourceList: "图片列表",
			sourceFolder: "图片文件夹",
			sourceNotes: "文件夹中的笔记",
			picturesHeading: "图片",
			picturesEmpty: "还没有图片 — 请在下方添加。",
			picturePlaceholder: "图片路径",
			captionPlaceholder: "说明文字（可选）",
			pickPicture: "选择图片",
			addPicture: "添加图片",
			addFolderPictures: "添加某个文件夹的图片",
			removePicture: "移除图片",
			moveUp: "上移",
			moveDown: "下移",
			folder: "文件夹",
			folderDesc: "此文件夹中的所有图片都会显示。留空则使用仓库根目录。",
			folderPlaceholder: "Attachments/Photos",
			pickFolder: "选择文件夹",
			includeSubfolders: "包含子文件夹",
			includeSubfoldersDesc: "同时显示此文件夹子文件夹中的图片。",
			folderCount: (count: number) => `此处当前找到 ${count} 张图片。`,
			notesFolder: "笔记文件夹",
			notesFolderDesc: "此文件夹中的每篇笔记都会逐页显示。留空则使用仓库根目录。",
			notesCount: (count: number) => `此处当前找到 ${count} 篇笔记。`,
			playbackHeading: "播放",
			order: "顺序",
			orderDesc: "图片的显示顺序。",
			orders: {
				manual: "列表顺序",
				name: "名称（A → Z）",
				nameDesc: "名称（Z → A）",
				created: "创建日期（最早在前）",
				createdDesc: "创建日期（最新在前）",
				modified: "修改日期（最早在前）",
				modifiedDesc: "修改日期（最新在前）",
				random: "随机",
			},
			advance: "切换图片的方式",
			advanceDesc:
				"由什么来推进卡片：定时器、日历，或仅由控件操作。“每天一张”会根据当天日期" +
				"推算出要显示的图片，因此无论看板重绘多少次，它整天都保持不变 —— 它与" +
				"“仅手动”都会记住上次停留的位置。",
			advances: {
				timer: "按定时器",
				daily: "每天一张",
				manual: "仅手动",
			},
			interval: "每张图片秒数",
			intervalDesc:
				"每张图片显示的时长。0 表示固定显示第一张并关闭轮播；低功耗模式也会暂停它。",
			intervalAria: "每张图片显示的秒数",
			days: "每张图片天数",
			daysDesc: "每张图片保留多少天后换成下一张。1 表示每天午夜更换；7 则是每周一张。",
			daysAria: "每张图片显示的天数",
			transition: "过渡",
			transitionDesc: "一张图片如何切换到下一张。",
			transitions: {
				none: "直切（无动画）",
				fade: "交叉淡入淡出",
				slide: "滑动",
				zoom: "缩放",
			},
			transitionSpeed: "过渡时长",
			transitionSpeedDesc: "过渡持续的毫秒数。",
			kenBurns: "缓慢推近",
			kenBurnsDesc: "在图片显示期间缓缓推近（“肯·伯恩斯”效果）。",
			displayHeading: "显示",
			fit: "适配",
			fitDesc: "每张图片如何填充卡片。",
			fits: {
				cover: "填满卡片（裁剪）",
				contain: "完整显示图片",
			},
			controls: "控件",
			controlsDesc: "悬停时显示上一张 / 暂停 / 下一张按钮以及位置指示。默认开启。",
			caption: "说明文字",
			captionDesc: "在图片上显示其说明文字，没有则回退为文件名。",
			pauseOnHover: "悬停时暂停",
			pauseOnHoverDesc: "指针位于卡片上方时保持当前图片。",
			openButton: "打开按钮",
			openButtonDesc: "显示一个按钮，在独立标签页中打开当前图片。默认关闭。",
		},
		daily: {
			editable: "可编辑",
			editableDesc: "就地编辑今天的笔记，而非只读。更改会保存到仓库。",
			openButton: "打开按钮",
			openButtonDesc: "显示一个按钮，在编辑器中打开今天的笔记。",
			info: "日记",
			infoDesc:
				"今天的笔记依据核心插件“日记”的日期格式和文件夹定位。卡片会随您的编辑实时更新。",
		},
		periodic: {
			source: "来源",
			sourceDesc: "此卡片从哪个插件获取笔记。",
			sources: {
				periodicNotes: "Periodic Notes",
				journals: "Journals",
			},
			journal: "日志",
			journalDesc:
				"此卡片跟随哪个日志。它始终显示该日志当前周期的笔记，因此周期结束后卡片会自动切换。",
			chooseJournal: "选择一个日志",
			noJournals: "还没有日志",
			granularity: "周期",
			granularityDesc:
				"此卡片显示哪一种周期笔记。始终是当前的那一篇，因此周期结束后卡片会自动切换。",
			granularities: {
				day: "每日",
				week: "每周",
				month: "每月",
				quarter: "每季度",
				year: "每年",
			},
			editable: "可编辑",
			editableDesc: "就地编辑该笔记，而非只读。更改会保存到仓库。",
			openButton: "打开按钮",
			openButtonDesc: "显示一个按钮，在编辑器中打开该笔记。",
			info: "Periodic Notes",
			infoDesc:
				"该笔记依据 Periodic Notes 插件自身的文件夹、日期格式和模板定位，" +
				"缺失时也由 Periodic Notes 创建。卡片会随您的编辑实时更新。",
			missingDesc:
				"此卡片需要社区插件 Periodic Notes。请安装并启用它，然后在其中开启您想要的笔记类型。",
			journalsInfo: "Journals",
			journalsInfoDesc:
				"该笔记依据日志自身的文件夹、命名模板和笔记模板定位，缺失时也由 Journals " +
				"创建 — 包括它的创建提问。卡片会随您的编辑实时更新。",
			journalsMissingDesc:
				"此卡片需要社区插件 Journals。请安装并启用它，然后创建一个供其跟随的日志。",
		},
		web: {
			url: "网址",
			urlPlaceholder: "https://example.com",
			trusted: "受信任的站点",
			trustedDesc:
				"允许页面获得同源访问权限（cookie、存储）。请只为您信任的站点开启 — " +
				"这会放宽 iframe 沙箱。",
			autoRefresh: "自动刷新",
			autoRefreshDesc: "每 N 秒重新渲染此卡片以获取变化。0 = 关闭。",
			refreshIntervalAria: "刷新间隔（秒）",
		},
		recent: {
			display: "显示方式",
			displayDesc: "紧凑的列表行，或图标位于名称上方的磁贴网格。",
			displayList: "列表",
			displayTiles: "磁贴",
			titleAdvanced: "高级",
			titleAdvancedDesc:
				"用 Frontmatter 属性代替文件名来命名笔记——例如 aliases，或你的库专门用作标题的 title。" +
				"没有该属性的笔记仍显示文件名；关闭时显示文件名。",
			titleProperty: "从属性获取标题",
			titlePropertyDesc:
				"用该属性的第一个非空值作为笔记名称。属性名不区分大小写；没有该属性的笔记按文件名显示。",
			titlePropertyPlaceholder: "aliases",
			fit: "适应卡片高度",
			fitDesc:
				"按卡片高度能容纳的数量列出文件，而不是固定数量。调整卡片大小会改变显示数量。",
			count: "文件数量",
			countDesc: (max: number) =>
				`列出多少个最近打开的文件 — 最多 ${max} 个，这也是 Hearth 最近文件历史的上限。`,
			types: "文件类型",
			typesDesc: "只列出所选类型的文件。可任意组合；不选则显示所有类型。",
		},
		recentModified: {
			display: "显示方式",
			displayDesc: "紧凑的列表行，或图标位于名称上方的磁贴网格。",
			displayList: "列表",
			displayTiles: "磁贴",
			titleAdvanced: "高级",
			titleAdvancedDesc:
				"用 Frontmatter 属性代替文件名来命名笔记——例如 aliases，或你的库专门用作标题的 title。" +
				"没有该属性的笔记仍显示文件名；关闭时显示文件名。",
			titleProperty: "从属性获取标题",
			titlePropertyDesc:
				"用该属性的第一个非空值作为笔记名称。属性名不区分大小写；没有该属性的笔记按文件名显示。",
			titlePropertyPlaceholder: "aliases",
			fit: "适应卡片高度",
			fitDesc:
				"按卡片高度能容纳的数量列出文件，而不是固定数量。调整卡片大小会改变显示数量。",
			count: "文件数量",
			countDesc: (max: number) =>
				`列出最近修改的文件数量 — 最多 ${max} 个。`,
			types: "文件类型",
			typesDesc: "只列出所选类型的文件。可任意组合；不选则显示所有类型。",
		},
		bookmarks: {
			heading: "文件夹书签",
			folderTarget: "打开文件夹书签时",
			folderTargetDesc: "在 Hearth 的文件夹浏览页中打开，或在侧边栏的 Obsidian 文件浏览器中显示。",
		},
		folder: {
			folder: "文件夹",
			folderDesc: "此卡片列出的文件夹。留空表示库的根目录。",
			folderPlaceholder: "项目/2026",
			pickFolder: "选择文件夹",
			sort: "排序",
			sortDesc: "内容的排列顺序。使用 Hearth 自带的排序时，文件夹排在前面并按名称排列，与文件管理器一致。",
			sorts: {
				explorer: "与文件管理器一致",
				name: "名称（A–Z）",
				nameDesc: "名称（Z–A）",
				modified: "修改时间（最新在前）",
				modifiedAsc: "修改时间（最早在前）",
				created: "创建时间（最新在前）",
				createdAsc: "创建时间（最早在前）",
			},
			show: "显示",
			showDesc: "卡片列出该文件夹中的哪些内容。",
			showAll: "文件夹和文件",
			showFolders: "仅文件夹",
			showFiles: "仅文件",
			display: "显示方式",
			displayDesc: "列表行，或图标磁贴网格。",
			displayList: "列表",
			displayTiles: "磁贴",
			count: "条目数量",
			countDesc: "卡片在提示还剩多少条之前列出的数量。它打开的浏览页不受此限制。",
			counts: "条目计数",
			countsDesc: "显示每个子文件夹包含多少条目。",
			navigate: "打开子文件夹时",
			navigateDesc: "在对话框中打开，或在卡片内打开——卡片会显示一行路径和返回上级的按钮，并保持在您离开时的位置；也可以显示在侧边栏的 Obsidian 文件浏览器中。",
			navigateModal: "在文件夹浏览页中",
			navigateCard: "在卡片内",
			navigateExplorer: "在文件浏览器中",
			browse: "从卡片打开浏览页",
			browseDesc: "点击卡片的空白处（或其文件夹按钮）会打开带面包屑导航的浏览页，其中每个文件夹都可以继续进入。",
			browseIn: "打开浏览页",
			browseInDesc: "在看板上方的对话框中打开（带有一个移到标签页的按钮），或直接在单独的标签页中打开，让文件夹占据整个页面。",
			browseInModal: "在对话框中",
			browseInTab: "在新标签页中",
			browserView: "浏览页布局",
			browserViewDesc: "浏览页如何显示文件夹，与卡片分开设置：行列表，或带有每篇笔记预览的较大磁贴。",
			preview: "笔记预览",
			previewDesc: "在磁贴上显示每篇笔记正文的前几行，不含其属性。",
			previewSize: "预览文字大小",
			previewSizeDesc: "单位为像素。默认较小——足以认出一篇笔记。",
			images: "图片预览",
			imagesDesc: "图片会显示在自己的磁贴上，笔记会以其第一张嵌入图片作为封面。仅在“完整”性能档位下显示：一张图片就是解码后的整个文件，而较轻的档位正是为了避免这种开销。",
		},
		calendar: {
			view: "布局",
			viewDesc: "“月”显示网格；“日程”列出接下来的日子。",
			viewMonth: "月视图网格",
			viewAgenda: "日程",
			agendaDays: "未来天数",
			agendaDaysDesc: "日程从今天起列出多少天。",
			weekNumbers: "周数",
			weekNumbersDesc: "在左侧显示一列 ISO 周数。",
			heatmap: "热力图",
			heatmapDesc: "按当天的笔记活跃度为每一天着色。",
			heatmapCounts: "热力图计数",
			externalCalendars: "外部日历",
			externalCalendarsDesc:
				"订阅 ICS/iCal 源（Google、iCloud、Fastmail、Nextcloud…）。事件会以彩色圆点显示在网格上，并列入日程视图。",
			operonTasks: "显示 Operon 任务",
			operonTasksDesc:
				"标记有 Operon 任务到期的日期，并在日程中列出这些任务。" +
				"通过 Operon 的开发者 API 读取，因此需要在 设置 → Hearth → 集成 中" +
				"批准 Operon。仅有计划时间（无到期日）的任务不包含在内。",
			operonTaskColor: "Operon 任务颜色",
			operonTaskColorDesc: "任务标记的颜色。默认使用强调色。",
			sourceNamePlaceholder: "名称",
			sourceUrlPlaceholder: "ICS/iCal 网址（https:// 或 webcal://）",
			sourceShow: "显示此日历",
			sourceHide: "隐藏此日历",
			sourceRemove: "移除日历",
			addCalendar: "添加日历",
			refresh: "刷新间隔",
			refreshDesc: "多久重新获取一次日历（分钟）。0 表示仅在打开时获取。",
			eventNoteHeading: "事件笔记",
			eventNoteDesc:
				"事件弹窗中“创建笔记”所生成的笔记。它的用法与 Obsidian Web Clipper 的模板相同：名称、文件夹、带类型的属性和正文，每一项都可以使用 {{变量}} 和过滤器。",
			eventNoteEnabled: "显示“创建笔记”",
			eventNoteEnabledDesc: "在事件详情弹窗中提供创建笔记按钮。",
			chipsHeading: "条目详情",
			chipsDesc:
				"选择每条日程条目在标题旁显示什么。不需要的请关闭 — 在窄卡片上这些标记会与标题本身争夺空间。",
			chipTime: "时间",
			chipTimeDesc: "开始时间，或“全天”。",
			chipSource: "日历名称",
			chipSourceDesc: "条目来自哪个日历。仅在有多个来源时显示。",
			chipStatus: "状态",
			chipStatusDesc: "任务的 TaskNotes 状态，例如“进行中”。默认关闭。",
			chipPriority: "优先级",
			chipPriorityDesc: "任务的 TaskNotes 优先级，例如“高”。",
			chipDue: "到期标记",
			chipDueDesc: "到期日条目上的“到期”标记。",
			chipRecurring: "重复标记",
			chipRecurringDesc: "重复任务上的“重复”标记。",
			chipTimeblock: "时间块标记",
			chipTimeblockDesc: "时间块上的“时间块”标记。",
			checkboxHeading: "复选框任务",
			checkboxDesc:
				"按 Tasks 格式写在任务上的日期（📅 截止、⏳ 计划）在日历上显示 Markdown 复选框任务（- [ ] …）。没有日期的任务不会显示。",
			checkboxEnabled: "使用复选框任务",
			checkboxEnabledDesc: "从笔记中读取带日期的复选框任务。",
			checkboxScheduled: "计划日期",
			checkboxScheduledDesc: "在任务的 ⏳ 计划日期显示它。",
			checkboxDue: "截止日期",
			checkboxDueDesc: "在任务的 📅 截止日期显示它。",
			checkboxCompletedDesc: "已勾选的任务以删除线保留在日历上。",
			checkboxCompleteDesc: "在每个任务上显示一个复选框，可在其笔记中勾选完成。",
			checkboxFolders: "文件夹",
			checkboxFoldersDesc: "只读取这些文件夹中的笔记（以逗号分隔）。留空则读取整个库。",
			checkboxColor: "颜色",
			checkboxColorDesc: "复选框任务条目的颜色。",
			taskNotesHeading: "TaskNotes",
			taskNotesDesc:
				"把 TaskNotes 作为事件来源。此卡片会镜像 TaskNotes 自己的日历所显示的内容 — 计划任务、到期日、重复发生、时间块以及在 TaskNotes 内订阅的日历 — 并使用 TaskNotes 自己的字段名、状态和颜色。",
			taskNotesMissing:
				"此仓库中未启用 TaskNotes。请安装并启用它，才能将其作为日历来源。",
			taskNotesEnabled: "使用 TaskNotes",
			taskNotesEnabledDesc: "在此日历上绘制 TaskNotes 条目。",
			tasksCard: "关联 Tasks 卡片",
			standaloneTasks: "使用独立任务来源",
			missingTasksCard: "Tasks 卡片不可用",
			tasksCardRangeDesc: "非重复任务从开始日或计划日显示至到期日。按小时规划时，可填写两个日期时间，或在行任务标题前添加 08:00–19:00。",
			taskNotesDateRange: "按日期范围显示任务",
			taskNotesDateRangeDesc: "同时显示计划任务和到期日时，非重复任务从计划日到到期日每天都有标记。",
			taskNotesScheduled: "计划任务",
			taskNotesScheduledDesc: "任务显示在其计划日期上，长度按其时间估算确定。",
			taskNotesDue: "到期日",
			taskNotesDueDesc: "任务显示在其到期日上。",
			taskNotesRecurring: "重复任务",
			taskNotesRecurringDesc:
				"把重复任务展开为每次发生一个条目。关闭则只显示它的下一个日期。",
			taskNotesTimeblocks: "时间块",
			taskNotesTimeblocksDesc: "写在您日记中的时间块。",
			taskNotesFollows: (on: boolean) =>
				`TaskNotes 目前将此项设为${on ? "开启" : "关闭"}。`,
			taskNotesFollowReset: "跟随 TaskNotes",
			taskNotesCompleted: "显示已完成",
			taskNotesCompletedDesc: "把已完成的任务保留在日历上，加删除线显示。",
			taskNotesArchived: "显示已归档",
			taskNotesArchivedDesc: "包含带有 TaskNotes 归档标签的任务。",
			taskNotesComplete: "从日历上完成任务",
			taskNotesCompleteDesc:
				"在每个任务上提供完成复选框，写回的内容与 TaskNotes 完全一致（重复任务按每次发生处理）。",
			taskNotesSubscriptions: "TaskNotes 日历",
			taskNotesSubscriptionsDesc: (count: number) =>
				`同时显示在 TaskNotes 内订阅的 ${count} 个日历。`,
			taskNotesSubscriptionsNone: "TaskNotes 没有可显示的日历订阅。",
			taskNotesSubLoaded: (count: number) => `已加载 ${count} 个事件。`,
			taskNotesSubPending: "尚未加载 — 请在下方刷新。",
			taskNotesSubDisabled: "已在 TaskNotes 中禁用。",
			taskNotesSubBlocked: "未获取：Hearth 的设置中已禁用对外调用。",
			taskNotesSubFailed: (reason: string) => `无法加载：${reason}`,
			taskNotesSubNotCalendar: "返回的内容不是 iCalendar 源。",
			taskNotesSubMissingFile: "该文件不在仓库中。",
			taskNotesSubRefresh: "刷新日历",
			taskNotesColorBy: "着色依据",
			taskNotesColorByDesc: "每个任务的颜色来自哪里。",
			taskNotesColorStatus: "TaskNotes 状态",
			taskNotesColorPriority: "TaskNotes 优先级",
			taskNotesColorFixed: "单一固定颜色",
			taskNotesColor: "任务颜色",
			taskNotesColorDesc: "用于固定颜色，以及 TaskNotes 未定义颜色时。",
			taskNotesDueColor: "到期颜色",
			taskNotesDueColorDesc: "为到期日条目单独指定的可选颜色。",
			taskNotesTimeblockColor: "时间块颜色",
			taskNotesTimeblockColorDesc: "用于本身没有颜色的时间块。",
		},
		schedule: {
			view: "打开时显示",
			viewDesc:
				"面板打开时卡片显示的视图。您随时可以在卡片上切换视图。",
			views: "提供的视图",
			viewsDesc:
				"卡片切换器列出哪些视图。四个全开可让每个视图都只需一次点击；只留一个视图则会完全隐藏切换器。",
			toolbar: "工具栏",
			toolbarDesc:
				"显示导航行：后退、今天、前进、当前显示的时间段以及视图切换器。关闭则把卡片固定在当前时间段。",
			dailyNotes: "日记",
			dailyNotesDesc:
				"标记已有日记的日期，并在点击某一天时打开它（或提示创建）。关闭后这就是一个纯事件日历。",
			weekHeading: "一周",
			firstDay: "一周开始于",
			firstDayDesc: "月视图和周视图网格从哪一天开始。",
			firstDayLocale: (day: string) => `跟随 Obsidian 的语言（${day}）`,
			hideWeekends: "隐藏周末",
			hideWeekendsDesc: "在月视图和周视图网格中不显示周六和周日。",
			weekNumbers: "周数",
			weekNumbersDesc: "在左侧显示一列周数。",
			clock: "时制",
			clockDesc: "事件时间的书写方式。",
			clockLocale: "跟随 Obsidian 的语言",
			clock12: "12 小时制（9:00 AM）",
			clock24: "24 小时制（09:00）",
			monthHeading: "月视图",
			monthStyle: "事件显示为",
			monthStyleDesc:
				"带名称的标签在空间充裕的卡片上一目了然；圆点适合小卡片，就像迷你日历的画法。",
			monthStyleChips: "带名称的标签",
			monthStyleDots: "圆点",
			maxPerDay: "每天事件数",
			maxPerDayDesc:
				"一个日期格最多列出多少事件，其余折叠为“+N 更多”链接。0 表示全部列出并允许该格滚动。",
			gridHeading: "周视图与日视图",
			gridDesc:
				"时间网格默认绘制一整天，并在打开时滚动到第一个事件 — 因此不会有事件落在可见时段之外。如果您只想看一天中的一部分，可以缩小时段范围。",
			hours: "绘制的时段",
			hoursDesc:
				"网格的起始与结束小时。范围之外的内容会移到上方的全天区域，而不会消失。",
			hoursMidnight: "午夜",
			hourHeight: "每小时高度",
			hourHeightDesc:
				"一小时的高度（像素）。越高细节越多；越矮则能容纳一天中更多时间。",
			nowLine: "当前时间线",
			nowLineDesc: "在今天的列上按当前时间画一条线。",
			listHeading: "列表视图",
			listDays: "列出天数",
			listDaysDesc: "列表从所显示的那一天起向后延伸多少天。",
		},
		heatmap: {
			metric: "指标",
			weeks: "周数",
			weeksDesc: "显示多少周的历史。",
			advanced: "高级",
			advancedDesc:
				"自定义指标：用属性中的日期决定格子、把属性里的数字累加起来代替计数，" +
				"并挑选哪些笔记参与统计。关闭时按文件日期统计全部笔记。",
			metricHeading: "统计什么",
			rangeHeading: "范围",
			source: "日期来源",
			sourceDesc: "由哪个日期决定笔记落在哪一格。",
			sourceOptions: {
				modified: "修改日期",
				created: "创建日期",
				property: "属性中的日期",
			},
			dateProperty: "日期属性",
			datePropertyDesc:
				"存放日期的属性名，例如 date、due、published。可以是日期、日期时间或 " +
				"[[日记]] 链接；列表中的每一项各算一次。没有该属性的笔记会被跳过。",
			datePropertyPlaceholder: "date",
			value: "每篇笔记计入",
			valueDesc: "每篇算 1，或累加某个属性中的数字——阅读分钟数、写作页数、跑步公里数。",
			valueOptions: {
				count: "1（统计笔记数）",
				sum: "属性中的数字",
			},
			valueProperty: "数值属性",
			valuePropertyDesc: "存放待累加数字的属性名。数值不是数字的笔记会被跳过，而不是按 1 计入。",
			valuePropertyPlaceholder: "minutes",
			unit: "单位",
			unitDesc: "描述某一天时使用的单位名称——“5 次锻炼”。留空则跟随指标。",
			unitPlaceholder: "篇已编辑",
			rules: "哪些笔记参与统计",
			rulesDesc: "笔记需要满足的条件。没有规则时，所有笔记都参与统计。",
			match: "匹配方式",
			matchOptions: {
				all: "满足全部规则（AND）",
				any: "满足任一规则（OR）",
			},
			fieldOptions: {
				property: "属性",
				tag: "标签",
				folder: "文件夹",
				path: "路径",
			},
			opOptions: {
				is: "等于",
				isNot: "不等于",
				contains: "包含",
				notContains: "不包含",
				gt: "大于",
				lt: "小于",
				exists: "已设置",
				missing: "未设置",
			},
			keyPlaceholder: "属性名",
			valuePlaceholder: "值",
			addRule: "添加规则",
			removeRule: "删除规则",
			gridHeading: "网格",
			gridColor: "颜色",
			gridColorDesc: "用自选颜色代替主题强调色给方块上色 —— 当两者过于接近难以区分，或几张网格追踪不同内容时很有用。",
			gridColorReset: "跟随主题强调色",
		},
		stats: {
			advanced: "高级",
			advancedDesc:
				"选择显示哪些统计项、按文件类型拆分附件，并添加自定义计数。关闭则显示默认组合。",
			builtins: "显示的统计项",
			builtinsDesc: "选择显示哪些内置统计项。连续天数仅在已配置日记时显示。",
			attachmentTypes: "附件细分",
			attachmentTypesDesc: "为每种选定的文件类型（图片、PDF…）添加单独的计数磁贴。",
			customCounts: "自定义计数",
			customCountsDesc:
				"每一行统计匹配某个查询的文件数，并以磁贴显示总数。" +
				"查询语法与搜索栏一致：#标签、key:value 表示属性，或纯文本。",
			labelPlaceholder: "标签",
			iconPlaceholder: "图标",
			queryPlaceholder: "#project 或 status:active",
			addCount: "添加计数",
			removeCount: "移除计数",
		},
		metricOptions: {
			modified: "编辑的笔记",
			created: "创建的笔记",
		},
		savedSearch: {
			query: "查询",
			queryDesc:
				"与搜索栏语法相同：纯文本匹配名称/正文，#标签 匹配标签，" +
				"key:value 匹配 frontmatter 属性。",
			queryPlaceholder: "#project 或 status:active 或 会议记录",
			display: "显示方式",
			displayDesc: "以紧凑列表或磁贴显示匹配结果。",
			displayList: "列表",
			displayTiles: "磁贴",
			maxResults: "最大结果数",
			maxResultsDesc: "一次最多显示多少条匹配。",
			variables: "变量",
			variablesHint: "点击即可插入到光标处。加上日期过滤器可改变格式，例如 {{today|date:\"YYYY-MM\"}}。",
			vars: {
				today: "今天的日期（YYYY-MM-DD）",
				now: "当前的日期和时间",
				yesterday: "昨天的日期",
				tomorrow: "明天的日期",
			},
		},
		searchBar: {
			placeholder: "占位文本",
			placeholderDesc:
				"输入框为空时显示的文本。留空则使用 设置 → 搜索 中的设定。",
			filters: "筛选行",
			filtersDesc:
				"在输入框下方显示文件类型标签，与顶部搜索栏提供的相同。它们需要更高的卡片来容纳。",
			filterTypes: "筛选标签",
			filterTypesDesc:
				"此卡片提供哪些标签。只有仓库中确实存在该类文件时，对应标签才会出现。",
			strictFilters: "仅这些类型",
			strictFiltersDesc:
				"仅搜索此搜索栏显示筛选标签的文件类型——每个标签都视为已选中，关闭其中一个会进一步收窄搜索。",
			strictFiltersAbove: "此看板或整个仓库已在“设置 → 搜索”中开启，此处无法关闭。",
			filterTypeGlobalOff: "已在 设置 → 搜索 → 筛选标签 中对所有搜索栏隐藏。",
			instantAnswers: "即时答案",
			instantAnswersDesc: "为此搜索栏关闭部分答案。在看板或整个库中关闭的答案在这里也保持关闭。",
			instantAnswerOff: "已在此看板或整个库中关闭。",
			instantAnswersVaultOff: "即时答案已在 设置 → 搜索 中对整个库关闭。",
			button: "按钮",
			buttonDesc:
				"输入框旁的操作按钮：新建笔记，或用框中输入的内容搜索网络。",
			buttonNone: "无",
			buttonNewNote: "新建笔记",
			buttonSearchOnline: "在线搜索",
			seamless: "无边框",
			seamlessDesc:
				"去掉卡片外框 — 无边框、无背景、无标题行 — 让它在面板上看起来就是一个独立的搜索栏。",
			sizeNote:
				"输入框的粗细与卡片高度一致 — 在“排列”模式下拖动卡片边缘即可让搜索栏更粗或更细。",
		},
		tiles: {
			heading: "按钮",
			sizing: "按钮尺寸方式",
			sizingDesc:
				"按钮是铺满整张卡片——随卡片一起缩放，无论卡片多大每个按钮都完整可见——" +
				"还是保持固定的像素尺寸，于是放不下时卡片就会滚动。铺满模式下按钮在横竖两个方向上都不会小到不便使用，" +
				"到了这个下限就不再继续变小；此时卡片若仍装不下也会出现滚动条。在此设置出现之前创建的卡片会继续使用固定方式，" +
				"直到你手动切换；两种方式各自保留自己的尺寸，因此切换回去后原来的样子会完好如初。",
			sizingScale: "铺满卡片",
			sizingFixed: "固定尺寸（旧版）",
			across: "每行按钮数",
			acrossDesc:
				"卡片横向能放几个按钮，也就决定了单个按钮有多宽：它始终是卡片宽度的一个固定比例，直到触及按钮的最小尺寸。" +
				"高度同理——各行平分卡片的高度——所以卡片变矮只会让按钮变矮，而不会把按钮藏起来。" +
				"在排列模式下拖动右下角，仍可把一个按钮做成两三格宽（或高），也可以只占半格——横竖两个方向都能按半格调整，且始终对齐网格。",
			minSize: "按钮最小尺寸",
			minSizeDesc:
				"一个整格按钮最小可以缩到多少像素；再小下去卡片就会改为滚动，而不再继续压缩按钮（半格按钮则停在这个值的一半）。" +
				"默认值较低，以便尽量让按钮都放得下、不出现滚动条；如果某张卡片你经常缩得很小，" +
				"可以把它调高以保证按钮好按，此时放不下时卡片就会滚动。",
		},
		links: {
			heading: "链接",
			autoShift: "磁贴自动避让（测试版）",
			autoShiftDesc:
				"开启后，拖动一个磁贴时其他磁贴会互相推开（类似手机小组件）。" +
				"默认关闭 — 磁贴完全自由摆放，可能相互重叠。",
			labelPlaceholder: "标签",
			iconPlaceholder: "图标",
			pickCommand: "选择命令…",
			targetUrl: "目标（网址）",
			targetNote: "目标（笔记路径）",
			targetFolder: "目标（文件夹路径）",
			folderTarget: "打开文件夹按钮时",
			folderTargetDesc: "在 Hearth 的文件夹浏览页中打开，或在侧边栏的 Obsidian 文件浏览器中显示。",
			moveUp: "上移",
			moveDown: "下移",
			removeLink: "移除链接",
			addLink: "添加链接",
			addCommand: "添加命令",
			buttonSize: "按钮大小",
			buttonSizeDesc:
				"磁贴的默认大小。在排列模式下拖动某个磁贴的右下角可单独调整大小。",
		},
		templater: {
			missing: "Templater 未启用",
			missingDesc:
				"此卡片通过调用 Templater 插件来创建笔记 — 安装并启用它，这些磁贴即可工作。" +
				"在此之前，这里的其他设置无需改动。",
			autoShift: "磁贴自动避让（测试版）",
			autoShiftDesc:
				"开启后，拖动一个磁贴时其他磁贴会互相推开（类似手机小组件）。" +
				"默认关闭 — 磁贴完全自由摆放，可能相互重叠。",
			buttonSize: "按钮大小",
			buttonSizeDesc:
				"磁贴的默认大小。拖动某个磁贴的右下角可单独调整其大小。",
			heading: "模板",
			labelPlaceholder: "标签",
			pickTemplate: "选择一个模板…",
			pickTemplateTooltip: "选择此磁贴要运行的 Templater 模板",
			pickFolderTooltip:
				"选择新笔记所在的文件夹。仓库根目录表示“Obsidian 放置新笔记的位置”。",
			filenamePlaceholder: "文件名",
			filenameTooltip:
				"新笔记的名称，不含扩展名。{{date}}、{{date:FMT}}、{{time}}、" +
				"{{time:FMT}} 和 {{prompt}} 会被替换。留空则由 Templater 命名。",
			openOn: "会打开新笔记 — 点击改为静默归档",
			openOff: "静默归档新笔记 — 点击改为打开它",
			removeTile: "移除磁贴",
			addTile: "添加一个模板",
			tokensHelp:
				"文件名中可以使用 {{date}}、{{date:YYYY-MM}}、{{time}}、{{time:HH-mm}} " +
				"和 {{prompt}}，{{prompt}} 会在创建笔记前询问名称的其余部分。" +
				"模板内部的一切 — <% tp.* %>、您的用户脚本、tp.system.prompt() — " +
				"都属于 Templater 自己，其运行方式与从 Templater 的命令调用时完全一致。",
			tokensHelpScoped: (folder: string) =>
				`选择器列出的是“${folder}”中的模板，也就是 Templater 自己的模板文件夹。` +
				"文件名中可以使用 {{date}}、{{date:YYYY-MM}}、{{time}}、{{time:HH-mm}} " +
				"和 {{prompt}}，{{prompt}} 会在创建笔记前询问名称的其余部分。" +
				"模板内部的一切 — <% tp.* %>、您的用户脚本、tp.system.prompt() — " +
				"都属于 Templater 自己，其运行方式与从 Templater 的命令调用时完全一致。",
		},
		tasks: {
			tabs: {
				heading: "标签页行",
				headingDesc:
					"任务上方的标签页行。每一行都会进一步筛选上面各行留下的任务——在第一行选择一个项目，" +
					"再在第二行选择该项目中的某个优先级。选择仅在本次会话中记住；" +
					"切换标签页绝不会改写你的仓库。",
				add: "添加一行",
				addDesc: (count: number) => `一张卡片最多可容纳 ${count} 行。`,
				empty: "没有标签页行。卡片将按原样显示任务。",
				untitled: (n: number) => `行 ${n}`,
				facet: "标签页依据",
				facetDesc:
					"本行每个标签页读取的内容。自动模式下只有卡片任务携带的值" +
					"才会有标签页；固定行会显示你列出的全部值，即使没有任何匹配。",
				mode: "显示哪些标签页",
				modeDesc: "显示任务携带的全部值，或仅显示你列出的值——按你的顺序。",
				modeAuto: "找到的全部值",
				modeFixed: "仅显示我列出的值",
				values: "值",
				valuesDesc: "以逗号分隔，按标签页顺序排列。标签开头的 # 可加可不加。",
				valuesPlaceholder: "工作, 家庭, 副业",
				label: "行标题",
				labelDesc: "显示在标签页之前。留空则只显示该行的图标。",
				labelPlaceholder: "项目",
				other: "添加“其他”标签页",
				otherDesc: "最后一个标签页，收纳本行其他标签页都未命中的任务。",
				all: "添加“全部”标签页",
				allDesc: "第一个标签页，用于取消本行的选择。建议开启。",
				remove: "删除本行",
				moveUp: "上移",
				moveDown: "下移",
				unsupported: (facet: string) => `此来源没有可用于分组标签页的${facet}。`,
				layoutNote:
					"标签页行显示在列表和看板布局中。矩阵使用自身的" +
					"优先级，会忽略它们。",
				tuiHelp: "t  标签页行",
			},
			source: "来源",
			sourceDesc:
				"Markdown 复选框在任何地方都可用。TaskNotes 通过 frontmatter 读取该插件的" +
				"任务笔记（字段名可在 设置 → Hearth 中配置，因为 TaskNotes 没有供其他插件" +
				"查询的 API）。Kanban 读取单个 Kanban 插件的看板笔记，每个标题作为一列。" +
				"Tasks 插件读取该插件自身的任务——它的状态与任务格式——由 Hearth 绘制，" +
				"并使用该插件的勾选、编辑和创建体验。",
			sourceCheckbox: "Markdown 复选框",
			sourceTaskNotes: "TaskNotes 插件",
			sourceKanban: "Kanban 插件",
			sourceObsidianTasks: "Tasks 插件",
			tasksQuery: "Tasks 查询",
			tasksQueryDesc:
				"附加的 Tasks 指令，会加在上面的范围、完成状态和任务数量行之后——" +
				"使用 Tasks 插件自身的查询语言（例如“sort by due”）。留空则使用卡片默认设置。",
			tasksQueryPlaceholder: "例如 sort by due",
			tasksDestination: "新任务去向",
			tasksDestinationDesc:
				"Tasks 插件创建对话框放置新任务的位置：今日日记（不存在则创建），" +
				"或某一篇指定笔记。",
			tasksDestinationDaily: "今日日记",
			tasksDestinationNote: "指定笔记",
			tasksDestinationNoteDesc: "新任务将被追加到的笔记。",
			tasksDestinationNotePlaceholder: "例如 Notes/Tasks.md",
			pickNote: "选择笔记",
			kanbanBoard: "看板笔记",
			kanbanBoardDesc:
				"要读取的 Kanban 插件看板。留空则自动检测范围内第一篇带有 “kanban-plugin” " +
				"frontmatter 键的笔记。",
			kanbanBoardPlaceholder: "自动检测",
			pickBoard: "选择一个 Kanban 看板",
			kanbanExtended: "日期与优先级",
			kanbanExtendedDesc:
				"读取每张卡片上写的日期、优先级和重复标记（兼容 obsidian-tasks 插件），" +
				"使它们显示为指示标记、参与列表排序，并可从卡片上编辑。" +
				"关闭则把卡片当作纯文本读取。",
			checkboxExtended: "日期与优先级",
			checkboxExtendedDesc:
				"读取每个复选框行内写的日期、优先级和重复标记（兼容 obsidian-tasks 插件），" +
				"使它们显示为指示标记、参与列表排序，并可从条目的右键菜单编辑。" +
				"关闭则把复选框当作纯文本读取。",
			checkboxStatuses: "任务状态（看板列）",
			checkboxStatusesDesc:
				"在看板上作为列显示的复选框状态，每行一个，格式为“[符号] 标签” — " +
				"符号即 “- [ ]” 中间的那个字符。加上“(done)”表示该状态为已完成。" +
				"把卡片拖到某一列会写入该列的符号。留空则使用默认组合（待办、进行中、已完成）。",
			quickView: "点击时快速查看",
			quickViewDesc:
				"点击任务会打开一个紧凑弹窗 — 其元数据和描述可就地编辑，并带有打开完整笔记" +
				"或删除任务的按钮 — 而不是直接打开笔记。关闭则点击即打开笔记。",
			convertTemplate: "笔记模板",
			convertTemplateDesc:
				"笔记以此模板开始。若已安装 Templater，Templater 模板会交由 Templater 处理；" +
				"否则会替换 {{title}}、{{date}} 和 {{time}}。留空则创建空白笔记。",
			convertTemplatePlaceholder: "例如 Templates/Task.md",
			pickTemplate: "选择一篇模板笔记",
			convertScrape: "把元数据提取到 frontmatter",
			convertScrapeDesc:
				"把卡片转换为笔记时，将其日期、优先级和重复标记移入新笔记的 YAML " +
				"frontmatter，而不是把表情标记留在看板链接上。",
			newTaskAsNote: "新任务作为笔记",
			newTaskAsNoteDesc:
				"直接把每张新卡片创建为独立笔记（看板上留一个链接），而不是行内复选框 — " +
				"并应用“由任务创建笔记”中的文件夹、模板与 frontmatter 选项，就像“转换为笔记”一样。",
			layout: "布局",
			layoutDesc:
				"列表，或按状态分组的看板。在看板上可以在列之间拖动卡片、拖动列标题重排、" +
				"用某列的眼睛图标隐藏它，用勾选图标让它自动完成卡片。" +
				"右键卡片可将其转换为独立笔记。在艾森豪威尔矩阵中，在象限之间拖动任务即可更改其优先级。",
			layoutDescReadonly:
				"列表、按 Tasks 插件状态分组的看板，或按优先级的艾森豪威尔矩阵。" +
				"看板与矩阵仅对插件任务做分组、保持只读——在状态或象限之间拖动会绕过插件改写行——" +
				"而列表经由插件本身勾选、编辑和创建。",
			layoutList: "列表",
			layoutKanban: "看板",
			layoutMatrix: "艾森豪威尔矩阵",
			matrixLayout: "十字布局",
			matrixUrgency: "紧急程度方向",
			matrixUrgencyDesc: "用哪条轴区分紧急与不紧急；重要程度使用另一条轴。",
			matrixUrgencyColumns: "横向（列）",
			matrixUrgencyRows: "纵向（行）",
			matrixUrgentSide: "紧急所在侧",
			matrixImportantSide: "重要所在侧",
			matrixSideLeft: "左",
			matrixSideRight: "右",
			matrixSideTop: "上",
			matrixSideBottom: "下",
			matrixNames: "轴名称",
			matrixNamesDesc: "卡片上轴两端和未分类栏的名称。留空则使用内置名称。",
			matrixAxisName: {
				urgent: "紧急",
				notUrgent: "不紧急",
				important: "重要",
				notImportant: "不重要",
				unsorted: "未分类栏",
			},
			matrixQuadrants: "象限",
			matrixQuadrantsDesc: "每个象限的名称，以及会把任务放入其中的优先级。也可以在卡片上双击名称来修改。",
			matrixName: "名称",
			matrixHeading: "艾森豪威尔矩阵",
			matrixDesc: "四个象限如何获得任务，以及两条轴和各象限的名称。",
			matrixUrgencyFrom: "紧急度来源",
			matrixUrgencyFromDesc:
				"优先级——每个象限包含一组优先级（经典矩阵）。截止日期——任务的截止日期" +
				"临近时即为紧急，象限再与重要性交叉。",
			matrixUrgencyFromPriority: "优先级",
			matrixUrgencyFromDeadline: "截止日期",
			matrixUrgentWithin: "紧急范围（天）",
			matrixUrgentWithinDesc:
				"当任务的截止日期——到期日，若没有到期日则用计划日期——是今天、已经过去或" +
				"距今不超过这么多天时，任务即为紧急。两个日期都没有的任务不算紧急。",
			matrixDeadlineNote:
				"紧急度来自截止日期时，矩阵为只读：任务的位置由日期和优先级决定，拖放就得" +
				"凭空造一个日期。点击任务即可修改。",
			matrixImportance: "重要性",
			matrixImportanceDesc:
				"哪些优先级算作重要。不属于任何一组的优先级，其任务会留在未分类栏。",
			matrixImportant: "重要",
			matrixNotImportant: "不重要",
			matrixQuadrantsDescDeadline:
				"各象限的名称和颜色。哪些任务进入其中，由上面的优先级分组和截止日期决定。",
			matrixQuadrant: {
				do: "立即做——紧急且重要",
				schedule: "计划——重要但不紧急",
				delegate: "委派——紧急但不重要",
				eliminate: "删除——既不紧急也不重要",
			},
			matrixQuadrantWrites: (priority: string) => `拖到这里的任务会设为：${priority}。`,
			matrixQuadrantEmpty: "未选择优先级——此象限保持为空，不接受拖放。",
			matrixChipElsewhere: (quadrant: string) => `当前在“${quadrant}”——点击移到这里`,
			matrixShowUnsorted: "显示未分类任务",
			matrixShowUnsortedDesc: "矩阵下方的一栏，列出没有象限包含的任务。把任务拖到这里会清除其优先级。",
			matrixReset: "将矩阵恢复为默认设置",
			matrixQuadrantColour: "颜色",
			matrixQuadrantColourDesc: "此象限在卡片上的颜色。留空则跟随主题。",
			matrixQuadrantColourReset: "恢复主题颜色",
			noteFromTask: "由任务创建笔记",
			noteFromTaskDesc:
				"任务的“创建笔记”按钮和右键“转换为笔记”会生成：以任务命名、位于此文件夹、" +
				"基于此模板的笔记。任务会变成指向它的链接。",
			convertFolder: "文件夹",
			convertFolderDesc: "笔记创建的位置；不存在的文件夹会被创建。留空则使用 Obsidian 新笔记的默认位置。",
			convertFolderPlaceholder: "例如 项目/任务",
			pickFolder: "选择文件夹",
			display: "显示",
			kanbanColumns: "看板列",
			kanbanHidden: (columns: string) => `已隐藏：${columns}`,
			kanbanDoneColumns: (columns: string) => `自动完成：${columns}`,
			kanbanCustomOrder: "已设置自定义列顺序。",
			showAll: "全部显示",
			resetColumns: "重置列顺序、可见性与完成列",
			doneStatuses: "视为已完成的状态",
			doneStatusesDesc:
				"TaskNotes 来源：哪些状态值被视为已完成（除非开启“显示已完成”，否则隐藏；" +
				"显示时加删除线），每行一个。留空则仅使用 设置 → Hearth 中的完成值。" +
				"例如加上 “canceled” 可把已取消的任务也算作已完成。",
			doneStatusesPlaceholder: "done\ncanceled",
			fields: "字段",
			fieldsFollowGlobal:
				"当前跟随 设置 → Hearth → 集成 中的字段。开启后可为此卡片单独设定。",
			fieldsOwnDesc:
				"此来源不跟随全库 TaskNotes 列表。开启后可为此卡片配置自有字段，" +
				"从卡片一向显示的内容开始。",
			fieldsCustomize: "自定义…",
			fieldBroken: "此字段无法显示",
			fieldsTitle: "任务字段",
			fieldsHint:
				"任务显示的一切，按顺序排列。字段由您定义：命名它、选择呈现方式，" +
				"并指定它读取的键。",
			fieldsEmpty: "还没有字段 — 任务只显示其文本。",
			fieldsNone: "无 — 任务只显示其文本。",
			fieldsApplyClose: "应用并关闭",
			fieldsApplyDesc: "应用但不关闭，以便继续调整。",
			fieldsReset: "移除所有字段",
			fieldUnnamed: "未命名字段",
			fieldDefaultName: (n: number) => `字段 ${n}`,
			fieldAdd: "添加字段",
			fieldEdit: "编辑字段",
			fieldRemove: "移除字段",
			fieldMoveUp: "上移",
			fieldMoveDown: "下移",
			fieldExpand: "展开",
			fieldCollapse: "折叠",
			fieldName: "名称",
			fieldNameDesc: "此字段的名称。仅在您于下方要求时才显示在任务上。",
			fieldNamePlaceholder: "例如 优先级",
			fieldShowName: "在任务上显示名称",
			fieldShowNameDesc: "在每个值前加上字段名（“优先级：紧急”）。",
			fieldDisplay: "呈现方式",
			fieldDisplayDesc:
				"此字段的值如何绘制。最后两种不在任务上显示任何内容，而是为整行或整张卡片" +
				"着色，且只能有一个字段使用它们。“带标签的彩色圆点”是优先级本身的形式，" +
				"提供给读取优先级的字段。描述始终自成一组子项。",
			fieldAmbientTaken: (name: string) =>
				`染色与光晕已被“${name}”占用。一个任务只有一个背景和一个外圈，` +
				`因此只能有一个字段使用它们。`,
			fieldAmbientIgnored: (name: string) =>
				`此字段不会着色："${name}"已经在为任务染色或加外圈，而这只能有一个字段使用。` +
				`请为其中之一改用其他呈现方式。`,
			fieldStyles: {
				pill: "标签",
				dot: "彩色圆点",
				dotlabel: "带标签的彩色圆点",
				text: "纯文本",
				hue: "为整个任务染色",
				glow: "任务周围光晕",
				hidden: "隐藏",
			},
			fieldOpacity: "强度",
			fieldOpacityDesc:
				"颜色施加的强度。只使用值本身的颜色 — 未设置颜色的值不会影响任务。",
			fieldKeys: "键",
			fieldKeysDesc:
				"此字段从哪里读取。每个有值的键都会显示一项，因此一个字段可以把若干条" +
				"元数据归到同一个名称下。",
			fieldKeysEmpty: "还没有键 — 此字段不会显示任何内容。",
			fieldNoKeys: "无键",
			fieldAddKey: "添加一个键",
			fieldAddKeyDesc:
				"Hearth 自己的值可以取到复选框行的优先级、看板列以及解析出的日期；" +
				"属性则读取 frontmatter 中的任何内容。",
			fieldAddBuiltin: "Hearth 读取的内容",
			fieldAddProperty: "Frontmatter 属性",
			fieldAddKeyTyped: "输入属性名…",
			fieldAddKeyPlaceholder: "属性名",
			fieldRemoveKey: "移除键",
			fieldPickProperty: "在您的笔记中找到的属性",
			fieldPickBuiltin: "Hearth 自行解析的值",
			fieldKeyAlreadyAdded: (key: string) => `“${key}”已经是此字段的一个键。`,
			fieldMapValues: "值与颜色",
			fieldMappedValues: (n: number) => `已映射 ${n} 个值`,
			fieldNoMappings: "值按原样显示",
			fieldMapHint:
				"为每个值指定更好看的标签和颜色。未映射的值仍会按原样显示。",
			fieldMapEmpty: "尚未映射任何值。",
			fieldEmptyTitle: "无值时显示",
			fieldEmptyDesc:
				"当任务在此键上没有任何值时显示——例如在未设置优先级的字段上显示“普通”徽章。仅在整个字段未绘制任何内容时显示。",
			fieldEmptyPlaceholder: "要显示的标签，例如“普通”",
			fieldDateKey: "作为日期显示",
			fieldIsDate: "视为日期",
			fieldIsDateDesc:
				"将此属性显示为相对日期（“明天”），按其是过去、今天还是将来着色，" +
				"并用日历进行编辑。",
			fieldDateHint:
				"日期没有固定的值可映射，因此按它落在何时着色。标签是可选的 — " +
				"留空则保留日期本身。",
			fieldDateLabelPlaceholder: "显示为（可选）",
			dateRelations: {
				"<today": "今天之前",
				today: "今天",
				">today": "今天之后",
			},
			fieldNotMappable: "此键没有可映射的离散值 — 它保留自身的格式。",
			fieldMatchPlaceholder: "例如 high",
			fieldLabelPlaceholder: "可选",
			fieldValueColumn: "您笔记中的值",
			fieldWhenColumn: "日期落在何时",
			fieldShownColumn: "在任务上显示为",
			fieldColorColumn: "颜色",
			fieldAddMapping: "添加一个值",
			fieldValuesFound: (n: number) => `来自您的笔记（${n}）`,
			fieldRemoveMapping: "移除值",
			fieldPickValue: "此键在仓库其他位置取过的值",
			fieldLineValuesHint: "这些值来自任务行——请手动输入以映射标签或颜色。",
			fieldColor: "颜色",
			fieldColorCustom: "自定义颜色",
			fieldColorClear: "无颜色",
			colorNames: {
				"--color-red": "红色",
				"--color-orange": "橙色",
				"--color-yellow": "黄色",
				"--color-green": "绿色",
				"--color-cyan": "青色",
				"--color-blue": "蓝色",
				"--color-purple": "紫色",
				"--color-pink": "粉色",
			},
			sourceNames: {
				status: "状态（TaskNotes）",
				column: "看板列（Kanban）",
				priority: "优先级",
				start: "开始日期",
				scheduled: "计划日期",
				due: "到期日",
				doneDate: "完成日期",
				description: "描述",
				note: "笔记",
				tags: "标签",
				id: "任务 ID",
				dependsOn: "依赖于",
				onCompletion: "完成时",
				createdDate: "创建日期",
				cancelledDate: "取消日期",
				recurrence: "重复",
			},
			showCompleted: "显示已完成",
			showCompletedKanbanDesc: "在看板上，已完成的任务始终出现在“已完成”列中。",
			maxTasks: "最多显示任务数",
			maxTasksDesc: "按到期日排序（逾期/最近的在前），然后按文件排序。",
			folders: "文件夹",
			scope: "范围",
			scopeAll: "整个仓库",
			scopeWhitelist: "仅这些文件夹",
			scopeBlacklist: "除这些文件夹之外的所有位置",
			foldersDesc: "每行一个文件夹路径。",
		},
		favorites: {
			display: "显示方式",
			displayDesc: "紧凑的列表行，或图标位于名称上方的磁贴网格。",
			displayList: "列表",
			displayTiles: "磁贴",
			titleAdvanced: "高级",
			titleAdvancedDesc:
				"用 Frontmatter 属性代替文件名来命名笔记——例如 aliases，或你的库专门用作标题的 title。" +
				"没有该属性的笔记仍显示文件名；关闭时显示文件名。",
			titleProperty: "从属性获取标题",
			titlePropertyDesc:
				"用该属性的第一个非空值作为笔记名称。属性名不区分大小写；没有该属性的笔记按文件名显示。",
			titlePropertyPlaceholder: "aliases",
			heading: "收藏",
			headingDesc: "每张收藏卡片显示的笔记。",
			ownList: "为这张卡片单独设置列表",
			ownListOn: "这张卡片显示自己的笔记，不再使用全库列表。关闭后将重新跟随全库收藏，下面的列表会被丢弃。",
			ownListOff: "这张卡片跟随全库收藏，和其他收藏卡片一样。开启后可为它单独设置一份列表，初始内容就是它当前显示的。",
			moveUp: "上移",
			moveDown: "下移",
			remove: "移除",
			addFavorite: "添加收藏",
		},
		clock: {
			style: "样式",
			styleDigital: "数字",
			styleAnalog: "指针",
			styleStacked: "堆叠",
			styleFlip: "翻页",
			styleRing: "圆环",
			styleShapes: "形状（Expressive）",
			styleOrbit: "轨道（Expressive）",
			styleExpressiveDesc: "Expressive 设计（样式标签页）另有「形状」和「轨道」两种表盘。",
			styleFallbackDesc: (face: string) =>
				`此表盘属于 Expressive 设计（样式标签页）；经典卡片会改为显示「${face}」。`,
			hourFormat: "时间格式",
			hourFormatAuto: "自动（区域设置）",
			hourFormat12: "12 小时制",
			hourFormat24: "24 小时制",
			showSeconds: "显示秒",
			showGreeting: "显示问候语",
			playful: "俏皮问候语",
			playfulDesc: "使用随机、俏皮的问候语，取代平实的那些。",
			greetingOverride: "自定义问候语",
			greetingOverrideDesc: "留空则使用自动问候语。",
			date: "日期",
			dateFull: "星期，日 月",
			dateLong: "星期，日 月 年",
			dateShort: "短格式（区域设置）",
			dateIso: "ISO（2026-06-29）",
			dateWeekday: "仅星期",
			dateCustom: "自定义格式…",
			dateNone: "隐藏",
			customFormat: "自定义日期格式",
			customFormatDesc: "moment.js 格式，例如 ddd D MMM 或 YYYY/MM/DD。",
			customFormatPlaceholder: "ddd D MMM",
		},
		countdown: {
			label: "标签",
			labelDesc: "在倒计时上方居中显示。留空则不显示——卡片自身的标题另在其上。",
			labelPlaceholder: "劳拉的生日",
			target: "目标日期和时间",
			targetDesc: "倒数到这个时刻，按您设备的本地时间计算。",
			clearTarget: "清除",
			clearTargetDesc: "移除日期，显示卡片的空白状态。",
			style: "样式",
			styleDesc: "卡片围绕什么来画：数字、一排单位块、目标的日历页，或单独一行。",
			styleBig: "大数字",
			styleBlocks: "方块",
			styleCalendar: "日历页",
			styleMinimal: "一行",
			format: "显示",
			formatDesc: "写出多少剩余时间。秒需要动效，因此“降低”和“最小”性能档会去掉秒。",
			formatAuto: "最大的单位（9 个月、14 天、10 小时）",
			formatMonthsDays: "月和天",
			formatDaysHours: "天和小时",
			formatDaysHoursMinutes: "天、小时和分钟",
			formatFull: "天、小时、分钟和秒",
			showTarget: "显示目标日期",
			clickSwitch: "点击切换格式",
			clickSwitchDesc: "点击卡片会在五种格式之间切换。卡片自身的设置保持不变；重新构建看板后恢复原设置。",
		},
		calculator: {
			angleUnit: "角度单位",
			angleUnitDesc: "sin、cos 等三角函数假定的单位。",
			degrees: "度",
			radians: "弧度",
			keypad: "键盘",
			keypadDesc:
				"在卡片上显示屏幕键盘：基础（数字与运算）或科学（增加函数、幂和常数）。",
			keypadNone: "隐藏",
			keypadBasic: "基础",
			keypadScientific: "科学",
			separator: "数字格式",
			separatorDesc: "此卡片结果和键盘小数点键使用的分隔符。未在此选择时跟随“设置 → 搜索栏”。",
			separatorDot: "1,234.5（点）",
			separatorComma: "1 234,5（逗号）",
		},
		dataview: {
			language: "查询类型",
			languageDesc: "Dataview 查询语言（TABLE / LIST / TASK）或 DataviewJS 代码。",
			languageDql: "Dataview 查询（DQL）",
			languageJs: "DataviewJS",
			query: "查询",
			queryDqlDesc:
				"一条 Dataview 查询，写法与 ```dataview 代码块内部完全相同（不含围栏）。" +
				"运行时没有“当前笔记”，因此全局查询完全可用，但相对 this.file 的查询" +
				"没有可解析的文件。",
			queryJsDesc:
				"DataviewJS 代码，如同写在 ```dataviewjs 块内（不含围栏）。dv API 在作用域内。" +
				"会运行任意 JavaScript — 请只使用您信任的代码。",
			queryDqlPlaceholder:
				'TABLE file.mtime AS "Modified" FROM #project SORT file.mtime DESC',
			queryJsPlaceholder: "dv.list(dv.pages('#project').file.link)",
		},
		datacore: {
			language: "查询类型",
			languageDesc:
				"渲染为实时列表的 Datacore 查询，或自行绘制视图的 Datacore 脚本。",
			languageQuery: "Datacore 查询",
			languageJsx: "脚本（JSX）",
			languageJs: "脚本（JS）",
			languageTsx: "脚本（TSX）",
			languageTs: "脚本（TS）",
			query: "查询",
			queryDesc:
				"一条 Datacore 查询，例如 @page and #project。Hearth 会把匹配项渲染为" +
				"实时链接列表。运行时没有“当前笔记”，因此全局查询完全可用，" +
				"但相对文件的查询没有可解析的文件。",
			queryPlaceholder: "@page and #project",
			script: "脚本",
			scriptDesc:
				"一段 Datacore 脚本，如同写在 ```datacorejsx 块内（不含围栏）。" +
				"dc API 在作用域内，脚本返回要渲染的视图。会运行任意代码 — " +
				"请只使用您信任的代码。",
			scriptPlaceholder:
				"return function View() {\n\tconst pages = dc.useQuery(\"@page and #project\");\n\treturn <dc.List rows={pages} renderer={(p) => <dc.Link link={p.$link} />} />;\n}",
			pageSize: "每页行数",
			pageSizeDesc: "以此行数对生成的列表分页。0 表示一次显示所有匹配项。",
		},
		git: {
			missing: "Git 插件未启用",
			missingDesc:
				"此卡片是 Git 社区插件的一个窗口 — 请安装并启用它，并让它指向一个仓库，" +
				"卡片才能显示内容。",
			sections: "区块",
			actions: "按钮",
			destructive: "无法撤销。",
			removeAction: "移除此按钮",
			addAction: "添加一个按钮",
			addActionPlaceholder: "请选择…",
			actionStyle: "按钮样式",
			actionStyleDesc: "仅图标更紧凑；带文字则让宽卡片更易读。",
			actionStyles: {
				icon: "仅图标",
				labelled: "图标与文字",
			},
			committing: "提交",
			commitScope: "提交内容",
			commitScopeDesc: "“提交”和“提交并同步”按钮包含哪些文件。",
			commitScopes: {
				smart: "有已暂存文件时提交暂存内容，否则提交全部",
				all: "全部",
				staged: "仅已暂存的文件",
			},
			askForMessage: "询问提交信息",
			askForMessageDesc:
				"让 Git 插件每次都提示输入提交信息，与它的“…并指定信息”命令完全一致。",
			commitMessage: "提交信息",
			commitMessageDesc:
				"供此卡片的提交按钮使用。留空则使用 Git 插件自己的提交信息模板。",
			commitMessagePlaceholder: "vault backup: {{date}}",
			skipConfirm: "跳过确认",
			skipConfirmDesc:
				"直接执行放弃更改的操作，而不先询问。被放弃的更改无法恢复。",
			display: "显示",
			changeLimit: "显示的变更文件数",
			changeLimitDesc: "0 表示列出所有变更文件。",
			showPaths: "显示文件夹",
			showPathsDesc: "在每个变更文件名下显示其所在文件夹。",
			logLimit: "显示的提交数",
			logLimitDesc: "日志区块列出多少条最近提交。",
			refresh: "重新读取间隔",
			refreshDesc:
				"除跟随 Git 插件自身的更新之外，额外读取仓库的间隔（分钟）。" +
				"0 — 默认值 — 表示仅跟随那些更新，这已覆盖在 Obsidian 内完成的所有操作。",
		},
		operon: {
			view: "视图",
			viewDesc: "此卡片从 Operon 绘制什么。",
			viewList: "任务列表",
			viewBoard: "状态看板",
			viewAgenda: "日程",
			viewTimer: "计时器",
			scope: "范围",
			scopeDesc:
				"使用 Operon 自己的某个范围视图，或应用下方的筛选条件。" +
				"什么算逾期、什么算今天发生由 Operon 决定，因此随着其规则演进，" +
				"这些范围仍然正确。",
			scopeQuery: "自定义筛选",
			scopeNormal: "所有任务",
			scopeToday: "今天发生",
			scopeOverdue: "已逾期",
			scopeRecent: "最近处理过",
			createAs: "新任务",
			createAsDesc:
				"卡片上的“+”请求 Operon 创建什么。“Operon 默认”遵循它自己的设置；" +
				"另外两项则指定使用它已配置的哪个目标 — 当其中之一无法解析时很有用。" +
				"无论如何，任务最终放在哪里都由 Operon 决定。",
			createAsDefault: "Operon 默认",
			createAsInline: "行内，写在笔记中",
			createAsFile: "独立笔记",
			agendaDays: "未来天数",
			agendaDaysDesc: "日程覆盖多少天，包括今天。",
			count: "显示的任务数",
			countDesc: "列表中或每个看板列中的最大任务数。",
			pipelines: "流程",
			pipelinesDesc: "限定为这些 Operon 流程。不选则表示全部。",
			statuses: "状态",
			statusesDesc: "限定为这些 Operon 状态。不选则表示全部。",
			priorities: "优先级",
			prioritiesDesc: "限定为这些 Operon 优先级。不选则表示全部。",
			checkbox: "完成情况",
			checkboxDesc: "包含哪些完成状态。默认仅未完成的任务。",
			checkboxOpen: "未完成",
			checkboxDone: "已完成",
			checkboxCancelled: "已取消",
			text: "文本匹配",
			textDesc: "仅显示描述中包含此文本的任务。",
			sort: "排序",
			sortDesc:
				"列表以及每个看板列的顺序。未完成的任务始终排在已完成的之前。" +
				"开关可反转方向。",
			sortSmart: "智能（日期、优先级、时长）",
			sortDue: "日期",
			sortPriority: "优先级",
			sortCreated: "创建时间",
			sortAlpha: "按字母",
			showDue: "显示日期",
			showPriority: "显示优先级",
			showStatus: "显示状态",
			showRecurrence: "显示重复标记",
			showTracker: "显示运行中的计时器标记",
			showPinned: "显示置顶标记",
			showFile: "显示笔记名称",
			noOptions: "请先在面板上添加一张 Operon 卡片以加载这些选项",
		},
		clip: {
			name: "笔记名称",
			nameDesc: "新笔记的名称。这里的每个字段都可以使用 {{变量}}。",
			folder: "文件夹",
			folderDesc: "新笔记存放的位置。这里也可以使用变量，例如 Clippings/{{feed}}。留空 = 仓库根目录。",
			folderPlaceholder: "仓库根目录",
			pickFolder: "选择文件夹",
			properties: "属性",
			propertiesDesc: "每个值都是一个模板。结果为空的属性不会写入笔记。",
			propertyName: "名称",
			propertyValue: "值，例如 {{title}}",
			addProperty: "添加属性",
			removeProperty: "删除属性",
			resetProperties: "恢复默认属性",
			types: {
				text: "文本",
				list: "列表",
				number: "数字",
				checkbox: "复选框",
				date: "日期",
				datetime: "日期和时间",
			},
			body: "笔记内容",
			bodyDesc: "笔记的正文。",
			resetBody: "恢复默认内容",
			template: "模板笔记",
			templateDesc: "可选。它的文本放在正文开头，并填入相同的变量。",
			pickTemplate: "选择模板笔记",
			clearTemplate: "清除模板",
			linkKey: "关联属性",
			linkKeyDesc: "记住笔记的来源，这样再次打开同一项目时会打开它的笔记，而不是新建一篇。留空：总是新建笔记。",
			variables: "变量",
			variablesHint: "点击一个变量，将其插入光标所在处。",
			filters: "过滤器",
			filtersHint: "在变量后用 | 串联过滤器，例如 {{published|date:\"YYYY年M月D日\"}} 或 {{title|lower|truncate:40}}。",
			vars: {
				title: "标题",
				date: "发生的日期",
				start: "开始时间",
				end: "结束时间",
				location: "地点",
				description: "描述",
				url: "链接",
				calendar: "日历名称",
				uid: "事件 ID",
				link: "条目的网址",
				content: "全文（Markdown）",
				html: "订阅源发送的全文（HTML）",
				excerpt: "简短的纯文本摘要",
				published: "发布时间",
				author: "作者",
				feed: "订阅源名称",
				feedUrl: "订阅源地址",
				categories: "分类（列表）",
				image: "图片地址",
				id: "条目在订阅源中的 ID",
				today: "今天的日期",
				now: "当前日期和时间",
			},
			filterDocs: {
				date: { syntax: "date:\"YYYY-MM-DD\"", desc: "格式化日期（moment.js 格式）" },
				lower: { syntax: "lower", desc: "转为小写" },
				upper: { syntax: "upper", desc: "转为大写" },
				title: { syntax: "title", desc: "每个单词首字母大写" },
				capitalize: { syntax: "capitalize", desc: "首字母大写" },
				trim: { syntax: "trim", desc: "去掉首尾空格" },
				truncate: { syntax: "truncate:80", desc: "截断到指定长度并加 …" },
				replace: { syntax: "replace:\"a\",\"b\"", desc: "把每个 a 替换为 b" },
				default: { syntax: "default:\"文本\"", desc: "值为空时使用此文本" },
				split: { syntax: "split:\",\"", desc: "把文本拆成列表" },
				join: { syntax: "join:\", \"", desc: "把列表合成文本" },
				first: { syntax: "first", desc: "列表的第一项" },
				last: { syntax: "last", desc: "列表的最后一项" },
				list: { syntax: "list", desc: "Markdown 项目列表" },
				wikilink: { syntax: "wikilink", desc: "每项变为 [[链接]]" },
				link: { syntax: "link:\"标签\"", desc: "指向该地址的 Markdown 链接" },
				blockquote: { syntax: "blockquote", desc: "每行加 > 引用" },
				safe_name: { syntax: "safe_name", desc: "去掉文件名中不允许的字符" },
			},
			preview: "预览",
			previewOf: (name: string) => `用“${name}”填充。`,
			previewSample: "用一个虚构的示例填充。",
			previewTemplate: (path: string) => `（先放 ${path} 的文本）`,
			copied: (text: string) => `已复制 ${text}`,
			sampleEvent: {
				title: "项目启动会",
				location: "4 号会议室",
				description: "议程：目标、负责人、第一个里程碑。",
				calendar: "工作",
			},
			sampleEntry: {
				title: "每周摘要第 42 期",
				feed: "示例简报",
				author: "张三",
				content: "本周：三篇值得一读的文章，和一篇可以跳过的。",
			},
		},
		rss: {
			feeds: "订阅源",
			namePlaceholder: "名称（可选）",
			urlPlaceholder: "https://example.com/feed.xml",
			addFeed: "添加订阅源",
			removeFeed: "移除订阅源",
			github: "从 GitHub 添加",
			githubDesc:
				"以 owner/repo 形式输入仓库（或粘贴其网址）并选择要关注的内容 — Hearth 会为您构建 Atom 源。",
			githubPlaceholder: "owner/repo",
			githubReleases: "发布",
			githubCommits: "提交",
			githubBoth: "发布与提交",
			githubAdd: "添加仓库",
			githubInvalid: "请以 owner/repo 形式输入仓库。",
			githubReleasesName: "{repo} 发布",
			githubCommitsName: "{repo} 提交",
			mergeAll: "合并的“全部”标签",
			mergeAllDesc: "在最前面添加一个标签，把所有订阅源合并为一个流，最新在前。",
			display: "显示",
			layout: "布局",
			layoutDesc: "每个条目的显示方式。",
			layoutList: "列表（标题 + 日期）",
			layoutCards: "卡片（摘要 + 图片）",
			layoutCompact: "紧凑（仅标题）",
			itemLimit: "每个源的条目数",
			itemLimitDesc: "显示多少条最近条目。",
			refresh: "自动刷新（分钟）",
			refreshDesc: "多久重新获取一次订阅源。0 = 仅在打开时获取。",
			showImages: "显示图片",
			showImagesDesc: "当源提供缩略图时显示它们。",
			showExcerpt: "显示摘要",
			showExcerptDesc: "在每个条目下显示一小段文本摘要。",
			showDate: "显示日期",
			showDateDesc: "显示每个条目的发布时间。",
			reading: "阅读",
			openIn: "打开条目于",
			openInDesc: "点击条目后去往何处。没有网页的条目（例如简报）总是在 Hearth 阅读器中打开。",
			openInBrowser: "浏览器",
			openInDialog: "阅读器（对话框）",
			openInTab: "阅读器（标签页）",
			readerImages: "阅读器中的图片",
			readerImagesDesc: "图片从发件方的服务器加载，对方因此会知道你打开了条目——简报正依赖这一点。“询问”会显示一个加载按钮。",
			imagesAsk: "询问",
			imagesAlways: "总是加载",
			imagesNever: "从不加载",
			unreadOnly: "仅未读",
			unreadOnlyDesc: "只列出尚未打开的条目。卡片上的筛选按钮也可以切换。",
			noteHeading: "保存为笔记",
			noteDesc: "阅读器中“保存为笔记”会把条目变成什么——一个类似 Obsidian Web Clipper 的模板：每个字段都可以使用 {{变量}}，并用过滤器加工。",
			noteEnabled: "提供“保存为笔记”",
			noteEnabledDesc: "在阅读器和条目菜单中显示此操作。",
		},
		market: {
			symbols: "代码",
			symbolsDesc: "卡片关注的品种，按绘制顺序排列。单品种样式显示第一个。",
			noSymbols: "还没有品种——在下方搜索，或直接输入代码添加。",
			moveUp: "上移",
			moveDown: "下移",
			remove: "移除",
			holding: "持仓",
			quantity: "份额",
			cost: "成本价",
			search: "添加",
			searchDesc:
				"按名称或代码搜索，或直接输入代码：AAPL、0700.HK、510300、EUR/USD、BTC-USD、fund:161725（场外基金）、cg:bitcoin。",
			searchDisabled: "已禁用外部请求，无法搜索，但仍可直接添加代码。",
			searchPlaceholder: "沪深300、Apple、EUR/USD…",
			searchEmpty: "请先输入名称或代码",
			searchButton: "搜索",
			addTyped: "按输入添加",
			noResults: "未找到结果。试试直接输入代码添加。",
			add: "添加",
			added: "已添加",
			appearance: "外观",
			style: "样式",
			styleDesc: "极简、聚焦和走势图显示单个品种，其余样式显示全部。",
			styles: {
				minimal: "极简——价格与涨跌",
				spotlight: "聚焦——价格、走势图与数据",
				chart: "走势图——铺满卡片",
				list: "自选列表",
				tiles: "磁贴",
				ticker: "滚动行情条",
				portfolio: "投资组合",
				lookup: "查询——在卡片上搜索",
			},
			design: "设计",
			designDesc: "经典，或 Material 3 Expressive：标签、强调色的色调容器和柔和的形状。",
			designClassic: "经典",
			designExpressive: "Expressive",
			upColor: "上涨颜色",
			upColorDesc: "中国、日本和韩国以红色表示上涨，其他地区多用绿色。自动会跟随 Obsidian 的界面语言。",
			upColorAuto: "自动",
			upColorGreen: "绿涨红跌",
			upColorRed: "红涨绿跌",
			range: "走势区间",
			rangeDesc: "迷你走势图覆盖的时间范围。",
			rangeDescSingle: "走势图默认显示的区间，可用卡片上的按钮切换。",
			change: "涨跌显示为",
			changePercent: "百分比",
			changeAbsolute: "金额",
			changeBoth: "两者",
			baseCurrency: "组合币种",
			baseCurrencyDesc: "总额按欧洲央行每日汇率换算为此币种。",
			baseCurrencyAuto: "自动（多数持仓的币种）",
			animate: "滚动行情条",
			animateDesc: "关闭后行情条静止，可手动滚动。在低性能档位下始终关闭。",
			display: "显示内容",
			showName: "名称",
			showSparkline: "迷你走势图",
			showStats: "数据",
			showMarketState: "开盘或收盘状态",
			showUpdated: "更新时间",
			refresh: "刷新间隔（分钟）",
			refreshDesc: "0 表示仅在打开面板时刷新。卡片之间共享报价，已收盘的市场最多每半小时检查一次。",
		},
		tension: {
			about: "Kagi News · World Tension",
			aboutDesc:
				"Kagi News 让语言模型阅读当天的世界头条，并为全球紧张程度打分：0 为平静，100 为战火。这是模型对新闻的判断，而非测量。点击卡片会在 Kagi News 上打开该指数。",
			appearance: "外观",
			style: "样式",
			styleDesc: "简约样式显示分数及其在刻度上的位置；艺术样式画出一座村庄，随着分数升高从和平走向战争。",
			styleMinimal: "简约",
			styleArtistic: "艺术",
			animate: "动画",
			animateDesc: "让立体场景动起来：风车、烟雾、飞机。性能档位和减少动态效果仍可让它静止。",
			display: "显示内容",
			showBand: "级别（凉爽…燃烧）",
			showSummary: "AI 解释",
			showSummaryDesc: "Kagi 的语言模型对分数原因的说明。",
			summaryLength: "解释长度",
			summarySentence: "第一句",
			summaryFull: "全部",
			showScale: "刻度",
			showChange: "较昨日变化",
			showChangeDesc: "分数比前一天变化了多少分。",
			showHistory: "历史",
			historyDays: "历史范围",
			days: (n: number) => `${n} 天`,
			showUpdated: "上次更新",
			refresh: "检查间隔（分钟）",
			refreshDesc: "Kagi 每天发布一次新指数，因此在距上次发布满一天之前卡片不会发出任何请求；之后按此间隔检查，直到新指数发布。0 表示仅在打开面板时检查。",
		},
		weather: {
			location: "位置",
			search: "查找地点",
			searchDesc:
				"按名称搜索 — Hearth 会把坐标存在卡片上，因此这次查询只发生一次。",
			searchDisabled:
				"Hearth 设置中已禁用对外调用，地点搜索不可用。您仍可在下方输入坐标。",
			searchPlaceholder: "布拉格、里斯本、京都…",
			searchButton: "搜索",
			searchEmpty: "请输入要搜索的地名。",
			searchNoResults: "没有匹配该名称的地点。",
			usePlace: "使用",
			reuse: "复用某个位置",
			reuseDesc: "您某张天气卡片上已设置的地点。",
			reusePick: "选择一个位置…",
			unnamedPlace: "（未命名地点）",
			clearPlace: "清除位置",
			coordinates: "坐标",
			coordinatesDesc: "以十进制度表示的纬度和经度，如果您不想搜索的话。",
			latPlaceholder: "50.08",
			lonPlaceholder: "14.44",
			placeName: "标签",
			placeNameDesc: "卡片如何称呼此地点。",
			placeNamePlaceholder: "家",

			appearance: "外观",
			style: "样式",
			styleDesc: "卡片在屏幕上呈现多少预报内容。",
			styleMinimal: "极简（图形 + 温度）",
			styleCompact: "紧凑（一行）",
			styleDetailed: "详细（指标网格）",
			styleForecast: "预报（逐小时曲线）",
			styleArtistic: "艺术（绘制的天空）",
			styleMoon: "月亮（今晚的月相）",
			design: "设计",
			designDesc: "经典线条图标与手绘天空，或 Material 3 Expressive：扁平天气插画、标签与强调色色块。",
			designClassic: "经典",
			designExpressive: "Expressive",
			styleDaylight: "日照（太阳的轨迹）",
			animate: "让天空动起来",
			animateDesc: "飘动的云、落下的雨与闪烁的星。低功耗模式下始终关闭。",
			animateMoonDesc: "月亮升起并轻轻浮动，背后的形状缓缓旋转，星星闪烁。低功耗模式下始终关闭。",
			animateSunDesc: "太阳沿轨迹走到当前时刻，并在那里缓缓旋转。低功耗模式下始终关闭。",
			moonLayout: "布局",
			moonLayoutDesc: "显示今晚月亮的全部信息，或只显示月亮及其在月中的位置。",
			moonLayoutFull: "完整（夜空与详情）",
			moonLayoutClean: "简洁（月亮与月相进度）",

			units: "单位",
			tempUnit: "温度",
			tempUnitC: "摄氏度（°C）",
			tempUnitF: "华氏度（°F）",
			windUnit: "风速",
			windUnitKmh: "千米每小时（km/h）",
			windUnitMs: "米每秒（m/s）",
			windUnitMph: "英里每小时（mph）",
			windUnitKn: "节（kn）",
			precipUnit: "降水量",
			precipUnitMm: "毫米（mm）",
			precipUnitInch: "英寸（in）",
			hourFormat: "时间格式",
			hourFormatAuto: "自动（区域设置）",
			hourFormat12: "12 小时制",
			hourFormat24: "24 小时制",

			display: "显示内容",
			showLocation: "地名",
			showCondition: "天况",
			showFeelsLike: "体感温度",
			showHighLow: "今日最高与最低",
			showHumidity: "湿度",
			showWind: "风",
			showPrecip: "降水",
			showPrecipDesc: "降雨概率与已降水量，以及逐小时概率。",
			showUv: "紫外线指数",
			showPressure: "气压",
			showSun: "日出与日落",
			showUpdated: "最后更新时间",
			hourlyCount: "未来小时数",
			hourlyCountDesc: "逐小时条覆盖多少小时。0 表示隐藏。",
			dailyCount: "未来天数",
			dailyCountDesc: "逐日预报覆盖多少天。0 表示隐藏。",
			refresh: "自动刷新（分钟）",
			refreshDesc: "多久重新获取一次预报。0 = 仅在打开时获取。",
		},
		jira: {
			host: "Jira 主机",
			hostDesc: "Jira 站点的源地址。发送个人访问令牌时必须使用 HTTPS。",
			hostPlaceholder: "https://jira.example.com",
			pat: "个人访问令牌",
			patDesc: "此卡片使用的 Bearer PAT。存储在 Hearth 的插件数据中。",
			apiBase: "API 基础路径",
			apiBaseDesc: "Jira REST 的相对路径。完整 URL 会被拒绝。",
			apiBasePlaceholder: "/rest/api/latest",
			savedFilter: "已保存的筛选器",
			savedFilterDesc: "加载您收藏的 Jira 筛选器，然后选择其中一个。",
			selectedFilter: (name: string) => `已选择：${name}`,
			loadFilters: "加载收藏的筛选器",
			chooseFilter: "选择一个筛选器…",
			noFavoriteFilters: "Jira 未返回任何收藏的筛选器。",
			loadFailed: "无法加载 Jira 筛选器。请检查主机、API 路径和令牌。",
			externalCallsDisabled:
				"Hearth 设置中已禁用对外调用，无法加载收藏的筛选器。",
			controls: "筛选控件",
			maxResults: "最大结果数",
			maxResultsDesc: "最多显示多少条筛选后的事项，上限 200。",
			refresh: "自动刷新（分钟）",
			refreshDesc: "多久刷新一次 Jira。0 = 仅在打开或手动刷新时。",
			cache: "缓存间隔（分钟）",
			cacheDesc: "成功的 Jira 响应在内存中保留多久。0 表示禁用缓存。",
		},
		leaf: {
			view: "要承载的视图",
			viewDesc:
				"来自核心或社区插件的已注册侧边面板视图（日历、大纲、标签面板、看板…）。" +
				"可选列表取决于启用了哪些插件。",
			pickPlaceholder: "选择一个视图…",
			none: "未找到可承载的视图。请启用一个提供侧边面板视图的插件。",
			file: "要显示的文件",
			fileDesc:
				"可选。在承载的视图中打开仓库中的特定文件 — Excalidraw 绘图、白板、笔记。" +
				"留空则承载不带文件的视图（某些视图此时会显示空白或“新建文件”界面）。",
			filePlaceholder: "例如 Drawings/Sketch.excalidraw.md",
			pickFile: "选择文件",
			clearFile: "清除文件",
			hideHeader: "隐藏视图标题栏",
			hideHeaderDesc:
				"隐藏所承载视图自己的标题栏 — 面包屑、前进/后退箭头和菜单。" +
				"当卡片只显示单个文件时很实用。",
			perfLabel: "性能",
			perfNote:
				"这是 Hearth 中开销最大的卡片。它在面板内实时运行另一个插件的完整视图，" +
				"因此只要面板处于打开状态，该插件自己的计时器、监听器和渲染就会一直运行 — " +
				"每多一张这样的卡片就再多一份开销。最多使用一两张，" +
				"并预期在配置一般的硬件上面板会变慢。",
			perfNoteTier:
				"您已降低性能档位。它无法让此卡片变慢 — 承载的视图自行管理 — " +
				"因此如果面板仍然吃力，这就是最值得移除的一张卡片。",
			note: "测试版",
			noteDesc:
				"在卡片内承载另一个插件的视图。某些视图预期自己在侧边栏中，" +
				"在这里可能渲染或尺寸异常。",
		},
		pet: {
			species: "动物",
			name: "名字",
			nameDesc: "怎么称呼它。留空则使用该动物的名称。",
			colors: "颜色",
			colorsDesc: "身体色与点缀色。轮廓、阴影和腹部由身体色推导得出。",
			colorsReset: "恢复此动物的原本颜色",
			size: "大小",
			sizeSmall: "小",
			sizeMedium: "中",
			sizeLarge: "大",
			metric: "以什么喂养",
			metricDesc: "宠物的心情跟随哪一项仓库活动。",
			metricModified: "编辑的笔记",
			metricCreated: "创建的笔记",
			moods: "心情",
			moodsDesc:
				"每种心情从哪里开始。这里的任何设置都不会让宠物生病或丢失 — " +
				"安静的仓库只会让它睡着，而任何写作都会立刻把它唤醒。",
			moodsReset: "恢复默认心情",
			excitedAt: "欢欣雀跃于",
			excitedAtDesc: "今天触及的笔记数达到或超过此值。",
			happyAt: "开心于",
			happyAtDesc: "今天触及的笔记数 — 您状态不错的一天。",
			contentAt: "满足于",
			contentAtDesc: "今天触及的笔记数。低于此值宠物就会觉得无聊。",
			sleepyAfter: "多久后入睡",
			sleepyAfterDesc:
				"仓库中任何位置都无改动的分钟数。无论心情如何、这一天多么美好，" +
				"宠物都会睡去，而任何活动都会把它唤醒并回到当天的状态。",
			pettedFor: "抚摸持续",
			pettedForDesc: "点击宠物后保证开心的分钟数。",
			nightSleep: "夜间",
			nightSleepDesc:
				"允许时钟做什么。深夜的清淡是时辰使然，而非被忽视 — " +
				"美好的一天仍会显示为美好的一天，而无论此处如何设置，抚摸都能唤醒宠物。",
			nightOff: "不做任何事 — 只看仓库",
			nightQuiet: "无聊或满足的宠物改为入睡",
			nightAlways: "夜间始终睡觉",
			nightWindow: "夜间开始于",
			nightWindowDesc: "使用您的本地时间。时段可以跨越午夜。",
			eyesFollow: "眼睛跟随指针",
			eyesFollowDesc: "无论此处如何设置，睡着的宠物都会闭着眼。",
			eyesOff: "从不",
			eyesCard: "仅在它自己的卡片上",
			eyesBoard: "面板上任何位置",
			showName: "显示名字",
			showMood: "显示心情",
			showActivity: "显示今天的活跃度",
		},
		vaultPet: {
			missing: "尚未安装 Vault Pet",
			missingDesc:
				"这张卡片用来承载 Vault Pet 社区插件。安装并启用后卡片会自行填充 —— " +
				"无论如何这些设置都会保留。",
			display: "显示",
			displayDesc:
				"两者都来自 Vault Pet 自身：它可以插入笔记的小卡片，或它的小屋视图，" +
				"承载在这里而不是侧边栏。",
			displayPet: "宠物",
			displayHouse: "宠物小屋",
			showHeader: "保留小屋的标题栏",
			showHeaderDesc: "承载视图自带的标题栏默认隐藏 —— 卡片本身已经有一个。",
			openButton: "“打开宠物小屋”按钮",
			openButtonDesc: "卡片角落的一个按钮，像它的功能区图标一样在侧边栏打开 Vault Pet 的小屋。",
		},
		taskchute: {
			missing: "未安装 TaskChute Plus",
			missingDesc: "此卡片读取 TaskChute 自带的任务与记录。安装并启用插件后卡片即会填充——下面的选择会被保留。",
			view: "显示",
			viewDesc: "TaskChute 的三种视图，缩小绘制：今日任务（可开始/停止）、一周概览，或活动热力图。",
			viewTasks: "今日任务",
			viewOverview: "概览",
			viewHeatmap: "热力图",
		},
		design: {
			name: "设计",
			desc: "经典，或 Material 3 Expressive：强调色的色调容器、胶囊与柔和形状。",
			classic: "经典",
			expressive: "Expressive",
			followDefault: (design: string) => `默认（${design}）`,
		},
		colors: {
			heading: "颜色",
			headingDesc: "此卡片的强调色和背景色调。",
			clearAccent: "清除强调色",
			clearBackground: "清除背景",
			cardOpacity: "卡片不透明度",
			cardOpacityDesc: "半透明的卡片表面（覆盖面板默认值）。",
			cardBlur: "卡片模糊",
			cardBlurDesc:
				"此卡片背后的毛玻璃模糊（覆盖面板默认值）。需要不透明度低于 100%。",
			cardBorderWidth: "卡片边框",
			cardBorderWidthDesc:
				"此卡片的边框粗细（覆盖面板默认值）。0 表示移除边框以及标题下方的分隔线。",
			useDashboardDefault: "使用面板默认值",
		},
		size: {
			heading: "尺寸",
			headingDesc:
				"宽度（占面板的百分比）与高度（像素）。也可以直接拖动卡片的任意边或角。",
			widthAria: "宽度（占面板的百分比）",
			heightAria: "高度（像素）",
		},
		pin: {
			heading: "固定到所有面板",
			headingDesc: "在每个面板上显示此卡片，共享同一份定义和位置。",
		},
		sidebar: {
			heading: "在侧边栏中打开",
			headingDesc:
				"在 Obsidian 右侧边栏中显示此卡片，与笔记并排。它仍是同一张卡片——此处所做的更改会同步显示。",
		},
		command: {
			heading: "添加到命令菜单",
			headingDesc:
				"为此卡片添加独立命令，可从命令面板或编辑器的 / 菜单运行，并在浮动窗口中打开。",
		},
		copy: {
			heading: "复制到面板",
			headingDesc: "把此卡片的副本添加到另一个面板的末尾。",
			copy: "复制",
			copyTooltip: "把此卡片复制到所选面板",
		},
	},

	// ---- Card bodies (rendered content) --------------------------------
	cards: {
		taskchute: {
			open: "打开 TaskChute",
			start: "开始此任务",
			stop: "停止并完成",
			done: "已完成",
			today: "今天",
			noTime: "未安排时间",
			previousDay: "前一天",
			nextDay: "后一天",
			changeTime: "更改时间…",
			dropHere: "将任务拖到这里",
			progress: (done: number, total: number) => `${done}/${total} 已完成`,
			minutesToday: "今日分钟",
			weekDone: "完成 · 7 天",
			weekMinutes: "总计 · 7 天",
			heatmapHeading: "活动",
			addTask: "添加任务",
			more: "任务操作",
			moveUp: "上移",
			moveDown: "下移",
			moveToDate: "移至日期…",
			duplicate: "复制",
			delete: "删除",
			deleteTitle: "删除此任务？",
			deleteMessage: (name: string) => `“${name}”将从 TaskChute 中移除。`,
			moveDateTitle: "将任务移至某个日期",
			moveDateLabel: "日期",
			moveDateSave: "移动",
			legendLess: "较少",
			legendMore: "较多",
			noTasks: "今天没有安排",
			loading: "正在加载 TaskChute…",
		},
		music: {
			play: "播放",
			pause: "暂停",
			next: "下一首",
			previous: "上一首",
			shuffle: "随机播放",
			repeat: "循环",
			repeatNone: "循环：关闭",
			repeatAll: "循环：整个队列",
			repeatOne: "循环：当前曲目",
			volume: "音量",
			seek: "播放进度",
			nothingPlaying: "未在播放",
			queueEmpty: "队列为空",
			openAlbum: "打开专辑",
			allAlbums: "所有专辑",
			looseTracks: "散落的曲目",
			trackCount: (count: number) => `${count} 首曲目`,
			stereoIdle: "在 Stereo 里添加一些音乐",
			moreTracks: (shown: number, total: number) => `显示 ${shown} / ${total} 首`,
			errorMissing: "该文件已不在库中",
			errorPlayback: "此文件无法在这里播放",
		},
		empty: {
			musicEmpty: "在卡片设置里添加曲目",
			musicFolderEmpty: "此文件夹里没有音频文件",
			musicStereoMissing: "安装并启用 Stereo 插件，才能从 Navidrome 或 Subsonic 播放",
			musicStereoUnconfigured: "在 Stereo 的设置里填写服务器地址",
			searchNoQuery: "请在卡片设置中设定查询",
			searchNoMatches: "无匹配项",
			embedPickFile: "请在设置中选择要嵌入的文件",
			embedSectionMissing: (section: string) => `找不到片段:${section}`,
			slideshowEmpty: "请在卡片设置中添加图片",
			slideshowFolderEmpty: "此文件夹中没有图片",
			slideshowNotesEmpty: "此文件夹中没有笔记",
			embedEnableBases: "请启用核心插件 Bases 以嵌入 .base 文件",
			embedEnableCanvas: "请启用核心插件“白板”以嵌入白板",
			embedInstallExcalidraw: "请安装 Excalidraw 插件以嵌入绘图",
			dailyEnable: "请启用核心插件“日记”",
			periodicInstall: "请安装 Periodic Notes 插件",
			journalsInstall: "请安装 Journals 插件",
			scheduleNoSources:
				"请启用核心插件“日记”，或在此卡片的设置中订阅一个日历",
			webNoUrl: "请在设置中设定网址",
			bookmarksEnable: "请启用核心插件“书签”",
			bookmarksEmpty: "还没有书签",
			favoritesEmpty: "请在设置中添加收藏",
			recentEmpty: "没有最近文件",
			recentModifiedEmpty: "尚未有文件被修改",
			folderEmpty: "此文件夹为空",
			folderMissing: (path: string) =>
				path ? `找不到文件夹“${path}”` : "请在卡片设置中选择文件夹",
			linksEmpty: "请在设置中添加链接",
			templaterEnable: "请启用 Templater 插件以从模板创建笔记",
			templaterEmpty: "请在卡片设置中添加一个模板",
			tasksEnable: "请启用 TaskNotes 插件，或把来源切换为复选框",
			tasksPluginEnable: "请启用 Tasks 插件以在此处读取其任务——或将此卡片的来源切换为 Markdown 复选框",
			tasksPluginSwitch: "切换为复选框",
			tasksPluginTextOnly: "Tasks 插件在 Obsidian 中绘制此卡片——文本视图无法显示其结果",
			tasksPluginQueryFailed: "Tasks 插件无法在此处绘制其结果",
			tasksEmpty: "没有未完成的任务",
			tasksNoMatch: "没有符合筛选条件或标签页的任务",
			matrixNeedsPriorities: "矩阵按优先级排列任务——请在此卡片设置中开启“日期与优先级”以便读取。",
			kanbanNoBoard:
				"未找到 Kanban 看板 — 请在卡片设置中选择一篇看板笔记，或用 Kanban 插件创建一个",
			dataviewEnable: "请启用 Dataview 插件以运行查询",
			dataviewNoQuery: "请在卡片设置中设定 Dataview 查询",
			datacoreEnable: "请启用 Datacore 插件以运行查询",
			datacoreNoQuery: "请在卡片设置中设定 Datacore 查询",
			datacoreBadQuery: "Datacore 无法读取此查询",
			datacoreOneQuery:
				"一张卡片只运行一条查询 — 这里看起来有多条。请只保留想要的那一条，后面不要跟注释。",
			datacoreFailed: "Datacore 无法运行此卡片",
			gitEnable: "请启用 Git 插件以管理仓库的 Git 存储库",
			gitNotReady: "尚未打开任何存储库 — 请在 Git 插件中配置一个",
			rssNoSources: "请在卡片设置中添加订阅源",
			weatherNoLocation: "请在卡片设置中选择一个位置",
			marketNoSymbols: "请在卡片设置中添加股票、基金、货币或加密货币",
			renderFailed: "此卡片无法绘制 — 详情请查看控制台",
			leafPickView: "请在卡片设置中选择一个插件视图",
			boardPickView: "请在仪表板设置中为本面板选择一个视图",
			boardPickCard: "此面板还没有卡片——添加一张来铺满它",
			boardNeedsFile: "请在仪表板设置中为本面板选择一个文件",
			leafViewMissing: "此视图不可用 — 请启用提供它的插件",
			vaultPetInstall: "安装 Vault Pet 插件即可在此养一只宠物",
			vaultPetNoHouse: "Vault Pet 的小屋不可用 — 请启用或更新该插件",
			taskChuteInstall: "安装 TaskChute Plus 即可在此查看它的一天",
			taskChuteUnsupported: "TaskChute 的视图未提供此卡片所需的内容——请更新 TaskChute Plus",
			taskChuteNoData: "还没有 TaskChute 记录——先在 TaskChute 中执行一项任务",
			operonEnable: "请启用 Operon 插件以显示其任务",
			operonDisabled: "Operon 集成已关闭 — 请在 设置 → Hearth → 集成 中开启",
			operonUnsupported:
				"Operon 的开发者 API 仅支持桌面端，且需要 Obsidian 1.12.2 或更新版本",
			operonPending:
				"请在 设置 → Operon → Core → General → Developer API Integrations 中批准 Hearth",
			operonSuspended:
				"Operon 暂停了 Hearth 的访问权限 — 请在 Operon 的 Developer API Integrations 中查看",
			operonRevoked:
				"Operon 访问权限已被撤销 — 请在 Operon 的 Developer API Integrations 中重新授予",
			operonBooting: "Operon 仍在启动中",
			operonError: "Operon 拒绝了连接",
			operonNoTasks: "没有匹配的 Operon 任务",
			operonNoAgenda: "此时段内没有安排",
			operonNoColumns: "没有可显示的 Operon 状态 — 请在卡片设置中选择一个流程",
		},
		folder: {
			browse: "浏览此文件夹",
			/** The card's last row: what it isn't showing. */
			more: (n: number) => `还有 ${n} 项…`,
			missing: "库中已不存在此文件夹。",
			/** The path row's back arrow, and the vault's own name in it. */
			up: (name: string) => `返回 ${name}`,
			vaultRoot: "库根目录",
			/** The browser's own controls, beside the breadcrumb. */
			showList: "以列表显示",
			showTiles: "以磁贴显示",
			openInTab: "在新标签页中打开",
			/** Folding a subfolder's section in the browser, one or all of them. */
			collapse: (name: string) => `折叠 ${name}`,
			expand: (name: string) => `展开 ${name}`,
			collapseAll: "折叠所有文件夹",
			expandAll: "展开所有文件夹",
		},
		operon: {
			loading: "正在读取 Operon…",
			untitled: "未命名任务",
			settling: "Operon 仍在就绪中",
			timerIdle: "没有正在运行的计时器",
			timerStarting: "正在启动…",
			timerStopping: "正在停止…",
			timerUnassigned: "未归属的时间",
			truncated: (shown: number, total: number) => `显示 ${shown} / ${total}`,
			readFailed: (reason: string) => `Operon 无法响应：${reason}`,
			/** Operon's own words, shown verbatim under an empty state so the
			 * problem is diagnosable instead of guessed at. */
			errorDetail: (code: string, reason: string) => (reason ? `${code} — ${reason}` : code),
			addTask: "添加任务",
			moveTo: "移动到",
			targetDaily: "Operon 设定为把新的行内任务放进今天的日记。",
			targetFile: (path: string) => `Operon 设定为把新的行内任务放进 ${path}。`,
			targetActive: "Operon 设定为把新的行内任务放进当前活动的文件。",
			targetAsk:
				"Operon 设定为每次询问新行内任务的去处，而面板卡片无法回答 — " +
				"请在此卡片上改选“独立笔记”。",
			targetNote: (folder: string) =>
				folder
					? `Operon 设定为把新任务创建为 ${folder} 中的笔记。`
					: "Operon 设定为把新任务创建为独立笔记。",
			addTaskPlaceholder: "需要做什么？",
			addTaskDue: "到期日",
			confirmTitle: "Operon 需要确认",
			/** Operon assessed the change and asked for consent; its own summary
			 * of what would happen is shown rather than Hearth's guess at it. */
			confirmMessage: (risk: string, effects: string) =>
				effects
					? `Operon 将此更改评定为 ${risk}：${effects}`
					: `Operon 将此更改评定为 ${risk}。`,
			confirmApply: "应用",
		},
		templater: {
			untitledTile: "新建笔记",
			vaultRoot: "默认位置",
			untitledNote: "Untitled",
			createsIn: (destination: string) => `将创建于 ${destination}`,
			promptTitle: "为新笔记命名",
			promptPlaceholder: "它是关于什么的？",
		},
		pet: {
			species: {
				cat: "猫",
				dog: "狗",
				bird: "鸟",
				fox: "狐狸",
				frog: "青蛙",
				blob: "软软",
			},
			moodExcited: "欢欣雀跃",
			moodHappy: "开心",
			moodContent: "满足",
			moodBored: "有点无聊",
			moodSleepy: "睡得香甜",
			moodNight: "已进入夜间睡眠",
			petHint: "点击抚摸",
			todayCount: (count: number, metric: "modified" | "created") =>
				metric === "created"
					? `今天新建了 ${count} 篇笔记`
					: `今天有 ${count} 篇笔记`,
			streak: (days: number) => `连续 ${days} 天`,
		},
		vaultPet: {
			openHouse: "打开宠物小屋",
		},
		embed: {
			openFile: "打开此文件",
			editHint: "双击以编辑",
			emptyNotePlaceholder: "空笔记…",
			emptyNoteHint: "空笔记 — 双击以编辑",
		},
		slideshow: {
			previous: "上一张图片",
			next: "下一张图片",
			pause: "暂停幻灯片",
			play: "继续播放幻灯片",
			openImage: "打开此图片",
			openNote: "打开此笔记",
			jump: "跳转到图片",
		},
		text: {
			placeholder: "随手记点什么…",
		},
		calculator: {
			placeholder: "2 + 2、10 km to miles、10 € to USD…",
			copyResult: "复制结果",
			copied: (value: string) => `已复制 ${value}`,
			copyFailed: "无法复制到剪贴板",
		},
		rss: {
			allTab: "全部",
			untitled: "（无标题）",
			loading: "正在加载订阅源…",
			empty: "此订阅源没有条目",
			error: "无法加载此订阅源",
			disabled: "订阅源已关闭（对外调用被禁用）",
			refresh: "刷新",
			nothingToOpen: "此条目没有可打开的链接或正文。",
			allFeeds: "全部订阅源",
			allRead: "全部已读",
			unreadOnly: "仅显示未读",
			showAll: "显示全部条目",
			markAllRead: "全部标为已读",
			markRead: "标为已读",
			markUnread: "标为未读",
			readHere: "在 Hearth 中阅读",
			openTab: "在新标签页中阅读",
			openBrowser: "在浏览器中打开",
			saveNote: "保存为笔记",
			openNote: "打开已保存的笔记",
			copyLink: "复制链接",
			linkCopied: "已复制链接",
			reader: {
				title: "阅读器",
				gone: "这张订阅源卡片已不存在。",
				noItems: "这里没有可读的内容。",
				toggleList: "显示或隐藏列表",
				prevFeed: "上一个订阅源",
				nextFeed: "下一个订阅源",
				popOut: "在标签页中打开",
				prev: "上一篇",
				next: "下一篇",
				position: (at: number, of: number) => `第 ${at} / ${of} 篇`,
				keys: "← → 条目 · [ ] 订阅源 · o 打开 · s 保存 · u 未读 · i 图片 · l 列表",
				imagesBlocked: (n: number) => (n === 1 ? "有 1 张图片未加载。" : `有 ${n} 张图片未加载。`),
				loadImages: "加载图片",
				noteSaved: (path: string) => `已保存为 ${path}`,
				noteFailed: "无法创建笔记。",
			},
		},
		market: {
			types: {
				equity: "股票",
				etf: "ETF",
				fund: "基金",
				index: "指数",
				currency: "外汇",
				crypto: "加密货币",
				future: "期货",
				other: "",
			},
			states: {
				open: "交易中",
				pre: "盘前",
				post: "盘后",
				closed: "已收盘",
			},
			ranges: {
				"1d": "1日",
				"5d": "5日",
				"1mo": "1月",
				"6mo": "6月",
				"1y": "1年",
				"5y": "5年",
			},
			rangeNames: {
				"1d": "一天",
				"5d": "五天",
				"1mo": "一个月",
				"6mo": "六个月",
				"1y": "一年",
				"5y": "五年",
			},
			sources: {
				yahoo: "Yahoo Finance",
				tencent: "腾讯",
				eastmoney: "东方财富",
				coingecko: "CoinGecko",
				frankfurter: "欧洲央行（Frankfurter）",
			},
			updated: (time: string) => `更新于 ${time}`,
			loadingShort: "加载中…",
			unavailable: "暂无数据",
			disabled: "已禁用外部请求，无法获取行情",
			noChart: "此区间暂无走势图",
			dayRange: "日内区间",
			yearRange: "52 周区间",
			open: "开盘",
			prevClose: "昨收",
			volume: "成交量",
			currency: "币种",
			source: "来源",
			asOf: "时间",
			totalValue: "总市值",
			noHoldings: "请在卡片设置中填写持有份额",
			today: "今日",
			totalGain: "累计",
			notConverted: (n: number) => `${n} 项持仓未计入：缺少其币种的汇率`,
			units: (n: number) => `${n.toLocaleString()} 份`,
			position: "我的持仓",
			unitsLabel: "份额",
			value: "市值",
			avgCost: "成本价",
			costBasis: "持仓成本",
			openInBrowser: "在浏览器中打开",
			refresh: "刷新",
			searchPlaceholder: "搜索股票、基金、外汇或加密货币",
			searchDisabled: "已禁用外部请求，无法搜索",
			searching: "搜索中…",
			noResults: "未找到结果",
			lookupHint: "在上方搜索名称、代码、基金代码或货币对，一键添加到卡片。",
			back: "返回",
			addToCard: "添加到卡片",
			onCard: "已在卡片上",
			added: (name: string) => `已添加 ${name}`,
		},
		tension: {
			title: "世界紧张度",
			bands: {
				cool: "凉爽",
				mild: "温和",
				warm: "温热",
				hot: "炎热",
				burning: "燃烧",
			},
			loading: "正在阅读新闻…",
			error: "无法加载 World Tension 指数",
			disabled: "世界紧张度已关闭（已禁用外部请求）",
			none: "Kagi 目前没有发布 World Tension 指数",
			open: "在 Kagi News 上打开 World Tension 指数",
			aria: (score: number, band: string) => `世界紧张度 ${score}/100，${band}`,
			source: "AI 评估 · Kagi News",
			updated: (when: string) => `更新于 ${when}`,
			historyTip: (days: number, lo: number, hi: number) => `最近 ${days} 天：${lo}–${hi}`,
			changeTip: "较前一天的变化",
		},
		weather: {
			loading: "正在加载预报…",
			error: "无法加载预报",
			disabled: "天气已关闭（对外调用被禁用）",
			now: "现在",
			todayLabel: "今天",
			feelsLike: (temp: string) => `体感 ${temp}`,
			highLow: (high: string, low: string) => `最高 ${high} · 最低 ${low}`,
			updated: (time: string) => `更新于 ${time}`,
			humidity: "湿度",
			wind: "风",
			precip: "降水",
			uv: "紫外线",
			pressure: "气压",
			sunrise: "日出",
			sunset: "日落",
			/** Compass points, clockwise from north. Indexed by the bearing's
			 * eighth — keep all eight, in this order. */
			compass: ["北", "东北", "东", "东南", "南", "西南", "西", "西北"],
			duration: (h: number, m: number) => (h ? `${h} 小时 ${m} 分钟` : `${m} 分钟`),
			moon: {
				label: "月亮",
				phases: {
					new: "新月",
					waxingCrescent: "蛾眉月",
					firstQuarter: "上弦月",
					waxingGibbous: "盈凸月",
					full: "满月",
					waningGibbous: "亏凸月",
					lastQuarter: "下弦月",
					waningCrescent: "残月",
				},
				illuminated: (percent: string) => `照亮 ${percent}`,
				age: (days: number) => `第 ${days} 天（共 29 天）`,
				nextFull: "满月",
				nextNew: "新月",
				moonrise: "月出",
				moonset: "月落",
				inDays: (days: number) =>
					days <= 0 ? "今天" : days === 1 ? "明天" : `${days} 天后`,
				cycle: "今晚在朔望月中的位置",
			},
			daylight: {
				until: (span: string) => `${span}后`,
				dayLength: (span: string) => `日照 ${span}`,
				polarDay: "今天太阳不落",
				polarNight: "今天太阳不升",
				arc: "太阳从日出到日落的轨迹",
			},
			/** The full-forecast dialog a weather card opens when it is clicked:
			 * every reading the response carries, whatever the card shows. */
			detail: {
				title: "天气预报",
				open: "打开完整预报",
				now: "此刻",
				days: "未来一周",
				hoursFor: (day: string) => `逐小时 · ${day}`,
				selectDay: (day: string) => `查看${day}的逐小时预报`,
				noHours: "这一天已没有剩余的小时",
				refresh: "刷新",
				source: "Open-Meteo",
				feelsLikeLabel: "体感温度",
				gust: "阵风",
				cloudCover: "云量",
				precipChance: "降水概率",
				precipHour: "本小时降水",
				precipTotal: "降水总量",
				windMax: "最大风速",
				uvMax: "紫外线最高值",
				columnTime: "时间",
				columnCondition: "天气",
				columnTemp: "气温",
				columnFeels: "体感",
				columnPrecip: "降水",
				columnWind: "风",
				columnHumidity: "湿度",
				columnUv: "紫外线",
			},
			/** One per WMO weather code group; see `weatherLabelKey`. */
			conditions: {
				clear: "晴",
				mainlyClear: "大致晴朗",
				partlyCloudy: "局部多云",
				overcast: "阴",
				fog: "雾",
				rimeFog: "冻雾",
				drizzle: "小雨",
				freezingDrizzle: "冻雨（毛毛雨）",
				rain: "雨",
				heavyRain: "大雨",
				freezingRain: "冻雨",
				showers: "阵雨",
				snow: "雪",
				heavySnow: "大雪",
				snowGrains: "米雪",
				snowShowers: "阵雪",
				thunderstorm: "雷暴",
				thunderstormHail: "雷暴伴有冰雹",
				unknown: "未知",
			},
		},
		jira: {
			controls: {
				status: "状态",
				assignee: "负责人",
				priority: "优先级",
				issueType: "事项类型",
				sprint: "迭代",
				fixVersion: "修复版本",
			},
			controlCount: (label: string, count: number) => `${label}（${count}）`,
			searchPlaceholder: "搜索选项…",
			searchAria: (label: string) => `搜索 ${label} 选项`,
			noOptions: "没有选项",
			noMatchingOptions: "没有匹配的选项",
			refresh: "刷新 Jira 事项",
			loading: "正在加载 Jira 事项…",
			error: "无法加载 Jira 事项",
			empty: "没有事项符合这些筛选条件",
			disabled: "Jira 已关闭（对外调用被禁用）",
			notConfigured: "请在卡片设置中配置 Jira 主机、令牌和已保存的筛选器",
		},
		git: {
			sections: {
				status: "存储库状态",
				actions: "按钮",
				changes: "变更文件",
				log: "最近提交",
			},
			actions: {
				commitAndSync: "提交并同步",
				commit: "提交",
				push: "推送",
				pull: "拉取",
				fetch: "获取",
				stageAll: "全部暂存",
				unstageAll: "全部取消暂存",
				discardAll: "放弃所有更改",
				switchBranch: "切换分支",
				sourceControl: "打开源代码管理",
				history: "打开历史",
			},
			refresh: "重新读取存储库",
			noBranch: "无分支",
			noUpstream: "无上游分支",
			staged: "已暂存",
			unstaged: "已更改",
			conflicted: "有冲突",
			unpushed: "未推送的提交",
			clean: "所有内容都已提交",
			noChanges: "没有任何更改",
			noCommits: "还没有提交",
			noMessage: "（无提交信息）",
			lastCommit: (when: string) => `最后提交于 ${when}`,
			more: (count: number) => `还有 ${count} 个文件…`,
			openSourceControl: "打开源代码管理",
			openHistory: "打开历史",
			openDiff: "打开差异",
			stageFile: "暂存",
			unstageFile: "取消暂存",
			discardFile: "放弃更改",
			confirmTitle: "放弃更改？",
			confirmDiscard:
				"仓库中所有未提交的更改都将被丢弃。此操作无法撤销。",
			confirmDiscardFile: (name: string) =>
				`对“${name}”的未提交更改将被丢弃。此操作无法撤销。`,
			confirmDiscardButton: "放弃",
			unsupported: "当前版本的 Git 插件不支持该操作",
		},
		daily: {
			createToday: "创建今天的笔记",
			openToday: "打开今天的笔记",
			noNoteYet: "今天还没有笔记",
		},
		periodic: {
			/** 当前周期，用于下面的句子。 */
			period: {
				day: "今天",
				week: "本周",
				month: "本月",
				quarter: "本季度",
				year: "今年",
			},
			noNoteYet: (period: string) => `${period}还没有笔记`,
			create: (period: string) => `创建${period}的笔记`,
			open: (period: string) => `打开${period}的笔记`,
			notEnabled: (granularity: string) =>
				`请在 Periodic Notes 中开启${granularity}笔记`,
			loading: "正在查找该日志的笔记\u2026",
			pickJournal: "请在此卡片的设置中选择一个日志",
			noSuchJournal: (journal: string) => `没有名为“${journal}”的日志`,
			noJournalNoteYet: (journal: string) => `${journal}还没有当前周期的笔记`,
			createJournalNote: "创建",
			openJournalNote: (journal: string) => `打开${journal}当前周期的笔记`,
		},
		heatmap: {
			less: "少",
			more: "多",
			unitModified: "篇已编辑",
			unitCreated: "篇已创建",
			unitNotes: "篇笔记",
			dayValue: (date: string, value: string, unit: string) => `${date}：${value} ${unit}`,
		},
		calendar: {
			previousMonth: "上个月",
			nextMonth: "下个月",
			backToToday: "回到今天",
			dayEdited: (date: string, count: number) => `${date}：编辑了 ${count} 篇笔记`,
			dayTasks: (date: string, count: number) => `${date}：${count} 个任务`,
			dayMetric: (date: string, count: number, metric: string) =>
				`${date}：${metric} ${count} 篇`,
			dayEvents: (date: string, count: number) => `${date}：${count} 个事件`,
			agendaNoNote: "无笔记",
			allDay: "全天",
			untitledEvent: "（无标题）",
			openDailyNote: "打开日记",
			createDailyNote: "创建日记",
			eventsHeading: "事件",
			eventNotes: "笔记",
			createEventNote: "创建笔记",
			openEventNote: "打开笔记",
			taskNotesSource: "TaskNotes",
			checkboxSource: "任务",
			taskDue: "到期",
			taskTimeblock: "时间块",
			taskComplete: "完成",
			taskReopen: "重新打开",
			taskEstimate: (minutes: number) =>
				minutes >= 60
					? `${Math.floor(minutes / 60)} 小时${minutes % 60 ? ` ${minutes % 60} 分` : ""}`
					: `${minutes} 分`,
			openTaskLine: "在笔记中打开",
			openTaskNote: "打开任务",
		},
		schedule: {
			previous: "上一个",
			next: "下一个",
			today: "今天",
			views: {
				month: "月",
				week: "周",
				day: "日",
				list: "列表",
			},
			more: (count: number) => `+${count} 项`,
			listEmpty: (days: number) => `未来 ${days} 天没有任何安排`,
		},
		stats: {
			notes: "笔记",
			attachments: "附件",
			folders: "文件夹",
			tags: "标签",
			dayStreak: "连续天数",
			daysUsing: "使用 Obsidian 的天数",
		},
		web: {
			openInBrowser: "在浏览器中打开",
			mayRefuse: "此站点可能拒绝被嵌入。",
		},
		bookmarks: {
			untitled: "未命名",
			needsSearch: "请启用核心插件「搜索」以打开已保存的搜索",
			needsGraph: "请启用核心插件「关系图谱」以打开已保存的图谱",
		},
		tasks: {
			tabs: {
				title: "标签页行",
				all: "全部",
				other: "其他",
				none: "无",
				more: "未显示的标签页",
				facets: {
					tag: "标签",
					project: "项目",
					context: "上下文",
					priority: "优先级",
					status: "状态",
				},
				tuiHelp: "t  标签页行",
			},
			createNewTask: "新建任务",
			toDo: "待办",
			done: "已完成",
			statusInProgress: "进行中",
			noStatus: "无状态",
			hideColumn: (label: string) => `隐藏“${label}”列`,
			markOccurrence: "将今天这次标记为已完成",
			recurring: "重复",
			addCard: "添加卡片",
			addCardPlaceholder: "卡片文本…",
			createAsNote: "创建为笔记",
			noteBody: "笔记正文",
			convertToNote: "转换为笔记",
			editMetadata: "编辑日期与优先级",
			editInTasksPlugin: "在 Tasks 插件中编辑",
			deleteCard: "删除卡片",
			openNote: "打开笔记",
			deleteTask: "删除任务",
			deleteTaskConfirm: "要删除此任务吗？这会将它从笔记中移除。",
			noMetadata: "未设置日期或优先级。",
			save: "保存",
			cancel: "取消",
			setDoneColumn: (label: string) => `把“${label}”标记为完成列`,
			unsetDoneColumn: (label: string) => `不再让“${label}”自动完成卡片`,
			dueDate: "到期日",
			startDate: "开始日期",
			scheduledDate: "计划日期",
			doneDate: "完成日期",
			recurrenceLabel: "重复",
			recurrenceNever: "从不",
			recurrenceEvery: "间隔",
			recurrenceInterval: "重复间隔",
			recurrenceUnits: {
				day: "每天",
				week: "每周",
				month: "每月",
				year: "每年",
			},
			taskCount: (n: number) => `${n} 个任务`,
			description: "描述",
			descriptionPlaceholder: "每行一个要点——支持 **粗体**、[[链接]] 和 #标签",
			descHelp: {
				summary: "这里支持哪些格式？",
				intro: "每一行都会成为任务下的一个要点；空行会被丢弃。行内格式会保留，需要独立块的内容则不会。",
				works: "支持",
				fails: "不支持",
				worksItems: [
					["**粗体**", "粗体"],
					["*斜体*", "斜体"],
					["~~删除~~", "删除线"],
					["==高亮==", "高亮"],
					["`代码`", "行内代码"],
					["[[笔记]]", "笔记链接"],
					["[网站](https://example.com)", "网页链接"],
					["#标签", "标签"],
				],
				failsItems: [
					["# 标题", "标题"],
					["- [ ] 步骤", "复选框——会变成子任务"],
					["> 引用", "引用"],
					["```", "代码块"],
					["| a | b |", "表格"],
					["![[图片.png]]", "嵌入和图片"],
					["  缩进", "缩进——所有行会被拉平"],
				],
				issues: {
					heading: "标题不会保留——会显示为以 # 开头的文本。",
					checkbox: "复选框会让这一行变成子任务，而不是描述的一部分。",
					quote: "引用不会保留——会显示为以 > 开头的文本。",
					codeblock: "代码块不会保留——每一行都会变成单独的要点。",
					table: "表格不会保留——每一行都会变成单独的要点。",
					rule: "分隔线会显示为普通的短横线。",
					embed: "嵌入会显示为链接文本，而不是图片或笔记。",
					indent: "缩进会被移除——所有行都在同一层级。",
				},
				issueLine: (line: number, message: string) => `第 ${line} 行：${message}`,
				moreIssues: (n: number) => `…还有 ${n} 处`,
			},
			createNote: "创建笔记",
			createNoteSaveFirst: "请先保存更改——创建笔记会根据文件重写任务。",
			createNoteDefaultFolder: "默认文件夹",
			createNoteTooltip: (folder: string) => `将此任务在 ${folder} 中创建为笔记并在此链接`,
			createNoteTooltipTemplate: (folder: string, template: string) =>
				`基于 ${template} 将此任务在 ${folder} 中创建为笔记并在此链接`,
			matrix: {
				do: "立即做",
				schedule: "计划",
				delegate: "委派",
				eliminate: "删除",
				urgent: "紧急",
				notUrgent: "不紧急",
				important: "重要",
				notImportant: "不重要",
				unsorted: "未分类",
				unsortedHint: "没有象限包含其优先级——拖入矩阵即可",
				empty: "将任务拖到这里",
				moveTo: (quadrant: string) => `移动到${quadrant}`,
				renameHint: "双击重命名",
			},
			tags: "标签",
			tagsPlaceholder: "#工作 #家庭/杂事",
			renameColumnHint: "双击以重命名",
			editTitle: "编辑标题",
			editTitleHint: "双击以编辑",
			titlePlaceholder: "卡片标题…",
			priority: "优先级",
			priorityNone: "无优先级",
			priorityHighest: "最高优先级",
			priorityHigh: "高优先级",
			priorityMedium: "中优先级",
			priorityLow: "低优先级",
			priorityLowest: "最低优先级",
			sort: "排序",
			sortReverse: "反转顺序",
			sortLabels: {
				smart: "智能",
				due: "到期日",
				scheduled: "计划日期",
				start: "开始日期",
				priority: "优先级",
				created: "创建日期",
				alpha: "按字母",
			},
			sortCustom: "自定义",
			sortCustomOption: "自定义排序…",
			sortTitle: "自定义排序",
			sortHint:
				"按这些规则依次排序 — 第一条为主排序，之后每一条用于打破平局。",
			sortFields: {
				due: "到期日",
				scheduled: "计划日期",
				start: "开始日期",
				priority: "优先级",
				created: "创建日期",
				alpha: "按字母",
				status: "状态",
			},
			sortAscending: "升序",
			sortDescending: "降序",
			sortLevelFirst: "排序依据",
			sortLevelNext: "然后依据",
			sortAddRule: "添加规则",
			sortRemoveRule: "移除规则",
			sortMoveUp: "上移",
			sortMoveDown: "下移",
			sortEmpty: "还没有规则 — 请添加一条，否则将使用默认的智能排序。",
			filter: "筛选",
			filterTitle: "筛选任务",
			filterPresets: {
				overdue: "已逾期",
				today: "今天",
				week: "本周",
				highPriority: "高优先级",
				noDate: "无日期",
			},
			filterDue: "日期",
			filterDueDesc: "匹配任务的到期日或计划日期。",
			filterDueAny: "任意",
			filterDueHasDate: "有日期",
			filterPriority: "优先级",
			filterPriorityLevels: {
				highest: "最高",
				high: "高",
				medium: "中",
				low: "低",
				lowest: "最低",
				none: "无",
			},
			filterStatus: "状态",
			filterContexts: "上下文",
			filterProjects: "项目",
			filterTags: "标签",
			filterText: "文本包含",
			filterTextPlaceholder: "搜索任务文本…",
			filterApply: "应用",
			filterClear: "清除",
			valueChange: "更改值",
			dateTitle: "设置日期",
			dateOn: "日期",
			dateToday: "今天",
			dateTomorrow: "明天",
			dateNextWeek: "下周",
			dateClear: "清除日期",
			valueCustom: "其他值…",
			valueCustomTitle: "设置值",
			valueClear: "清除值",
		},
	},

	// ---- Relative dates (tasks card) -----------------------------------
	dates: {
		today: "今天",
		tomorrow: "明天",
		yesterday: "昨天",
		daysAgo: (n: number) => `${n} 天前`,
		nextWeekday: (weekday: string) => `下${weekday}`,
		lastWeekday: (weekday: string) => `上${weekday}`,
	},

	// ---- Recurrence rule labels (tasks card) ---------------------------
	recurrence: {
		repeats: "重复",
		units: {
			day: "天",
			week: "周",
			month: "个月",
			year: "年",
		},
		everyOne: (unit: string) => `每${unit}重复`,
		everyMany: (count: number, unit: string) => `每 ${count} ${unit}重复`,
	},

	// ---- Clock greetings -----------------------------------------------
	clock: {
		greetingMorning: "早上好",
		greetingAfternoon: "下午好",
		greetingEvening: "晚上好",
		// One array per time-of-day bucket (see greetingBucket in cards.ts):
		// late night, early morning, morning, afternoon, evening, late evening.
		playfulGreetings: [
			[
				"深夜加班？",
				"熬到这个点了？",
				"仓库从不睡觉，是吧？",
				"你其实该去睡了。",
			],
			[
				"这么早就开工了？",
				"跟太阳一起起床？",
				"总得先来杯咖啡吧？",
				"这个点还起得来，佩服。",
			],
			[
				"早。我们就假装很有效率吧。",
				"笔记想你了。",
				"又回来干活了。",
				"新的一天，还是这个仓库。",
			],
			[
				"下午的苦干时间。",
				"还在忙？",
				"午饭后还想高产 — 挺有志气。",
				"大概过了一半了吧。",
			],
			[
				"又是你？",
				"晚上好。收尾了，还是才刚开始？",
				"再写一条就好，对吧？",
				"这一天要结束了。你还没有。",
			],
			[
				"又熬夜了？",
				"一天结束了，想法还没有。",
				"你不是该休息了吗？",
				"两头点蜡烛，可真够拼的。",
			],
		] as string[][],
	},

	// ---- Countdown -----------------------------------------------------
	countdown: {
		now: "现在",
		ago: (text: string) => `${text}前`,
		year: (_n: number) => "年",
		month: (_n: number) => "个月",
		day: (_n: number) => "天",
		hour: (_n: number) => "小时",
		minute: (_n: number) => "分钟",
		second: (_n: number) => "秒",
		short: { year: "年", month: "月", day: "天", hour: "时", minute: "分", second: "秒" },
		noTarget: "还没有日期",
		noTargetHint: "在这张卡片的设置中选择日期和时间。",
	},

	// ---- Card templates (Add card menu) --------------------------------
	templates: {
		music: "音乐",
		"music-stereo": "音乐（Stereo）",
		note: "嵌入笔记",
		image: "嵌入图片",
		slideshow: "幻灯片",
		"slideshow-notes": "笔记幻灯片",
		base: "嵌入 base",
		excalidraw: "Excalidraw 绘图",
		canvas: "嵌入白板",
		daily: "日记（今天）",
		periodic: "周期笔记",
		journal: "日志笔记",
		web: "网页（iframe）",
		bookmarks: "书签",
		favorites: "收藏",
		recent: "最近文件",
		"recent-modified": "最近修改",
		folder: "文件夹",
		links: "链接 / 启动台",
		templater: "从模板新建笔记",
		clock: "时钟与问候",
		countdown: "倒计时",
		tasks: "任务",
		calendar: "迷你日历",
		schedule: "日历",
		stats: "仓库统计",
		search: "查询",
		searchbar: "搜索栏",
		heatmap: "活跃度热力图",
		text: "文本 / 速记",
		calculator: "计算器",
		dataview: "Dataview 查询",
		datacore: "Datacore 查询",
		rss: "RSS 订阅",
		jira: "Jira 筛选器",
		weather: "天气",
		market: "行情",
		tension: "世界紧张度",
		git: "Git",
		"operon-tasks": "Operon 任务",
		"operon-board": "Operon 看板",
		"operon-agenda": "Operon 日程",
		"operon-timer": "Operon 计时器",
		leaf: "插件视图（测试版）",
		graph: "关系图谱",
		pet: "宠物",
		"vault-pet": "Vault Pet",
		"vault-pet-house": "Vault Pet 小屋",
		taskchute: "TaskChute",
		"taskchute-overview": "TaskChute 概览",
		"taskchute-heatmap": "TaskChute 热力图",
	},

	/** One line per template, shown under its name in the add-card picker and
	 * searched alongside it. Say what the card *shows* — the name already says
	 * what it is called. */
	templateDescriptions: {
		music: "播放库中某个文件夹里的音频，并把队列显示在卡片上",
		"music-stereo": "控制 Stereo 插件 Navidrome 播放器的遥控卡片",
		note: "任意笔记，在面板上实时渲染",
		image: "仓库中的一张图片，铺满整张卡片",
		slideshow: "来自列表或文件夹的图片，或文件夹中的笔记，按计时器轮播",
		"slideshow-notes": "文件夹中的笔记，一页一页轮播",
		base: "一个 .base 文件，由 Obsidian 的 Bases 渲染",
		excalidraw: "一幅 Excalidraw 绘图，支持原生平移与缩放",
		canvas: "一块可以就地平移的白板",
		daily: "始终是今天的笔记，首次点击时创建",
		periodic: "来自 Periodic Notes 的本周、本月或本年笔记",
		journal: "来自 Journals 插件的某个日志的当前笔记",
		web: "iframe 中的网页，按计时器刷新",
		bookmarks: "您的 Obsidian 书签，一键可达",
		favorites: "您在 Hearth 中标星的笔记",
		recent: "您最近打开的文件",
		"recent-modified": "您最近修改的文件",
		folder: "文件夹下一层的内容，并可继续展开浏览",
		links: "链接、笔记、命令与文件夹的启动台",
		templater: "从 Templater 模板在您指定的文件夹中创建笔记的按钮",
		clock: "时间、日期与一句问候",
		countdown: "到你选择的一个日期和时间的实时倒计时",
		tasks: "来自仓库的复选框，以列表或看板呈现",
		calendar: "一个月一目了然，并显示您的笔记",
		schedule: "月、周、日和列表视图，并显示您的事件",
		stats: "仓库的笔记数、字数和文件数",
		search: "一条保持实时的已保存查询",
		searchbar: "面板上的搜索框，带框或无框",
		heatmap: "一整年的仓库活跃度，逐日呈现",
		text: "常驻面板上的草稿本",
		calculator: "计算、单位换算与汇率",
		dataview: "一条 DQL 或 DataviewJS 查询，由 Dataview 渲染",
		datacore: "一条 Datacore 查询或脚本",
		rss: "您关注的订阅源的头条",
		jira: "来自 Jira 筛选器或 JQL 搜索的事项",
		weather: "您所选地点的天气预报",
		market: "股票、基金、外汇与加密货币实时行情",
		tension: "Kagi News 用 AI 解读的世界紧张程度",
		git: "存储库状态，并可提交、拉取和推送",
		"operon-tasks": "您的 Operon 任务，按您的喜好筛选",
		"operon-board": "把 Operon 的流程状态作为看板列",
		"operon-agenda": "接下来几天的 Operon 工作，逐日呈现",
		"operon-timer": "Operon 正在运行的时间追踪，实时跳动",
		leaf: "在卡片中承载另一个插件的侧边面板",
		graph: "在卡片中承载 Obsidian 的关系图谱",
		pet: "住在您面板上的小伙伴",
		"vault-pet": "Vault Pet 插件的宠物，随着您的写作成长",
		"vault-pet-house": "Vault Pet 的小屋 —— 任务、图鉴、徽章与统计",
		taskchute: "今天的 TaskChute 任务——开始、停止，看清下一步",
		"taskchute-overview": "一周的 TaskChute 工作：完成数、分钟数，按天查看",
		"taskchute-heatmap": "以每日分钟数热力图呈现 TaskChute 活动",
	},

	// ---- Add-card picker -----------------------------------------------
	cardPicker: {
		title: "添加卡片",
		searchPlaceholder: "搜索卡片…",
		allCards: "所有卡片",
		noMatches: "没有匹配的卡片。",
		/** Badge on a card whose plugin (or other dependency) is missing. */
		requires: (name: string) => `需要 ${name}`,
		missingNotice: (name: string) =>
			`${name} 不可用 — 在它可用之前，卡片会显示一条提示。`,
		installLink: (name: string) => `安装 ${name}`,
		categories: {
			notes: "笔记与文件",
			planning: "计划",
			vault: "仓库洞察",
			tools: "工具",
			integrations: "集成",
			fun: "趣味",
		},
		request: {
			railLabel: "申请一种卡片",
			heading: "申请一种卡片",
			intro:
				"缺了什么？请描述您希望 Hearth 拥有的卡片 — 它应该显示什么，" +
				"数据又从哪里来。",
			footPrompt: "没找到您想要的？",
			footLink: "申请一种卡片",
			githubTitle: "提交 GitHub issue",
			githubDesc:
				"公开、可检索，也是讨论这个想法的最佳场所。需要 GitHub 账号。",
			githubAction: "打开 GitHub",
			emailTitle: "发送邮件",
			emailDesc: "如果您不想用 GitHub，可以直接发给维护者。会打开您的邮件应用。",
			emailAction: "打开邮件",
			prefilledNote:
				"两种方式都会预填几个提示问题以及您的 Hearth 和 Obsidian 版本 — 发送前可任意修改。",
		},
	},

	// ---- File-type filter labels ---------------------------------------
	fileTypes: {
		folders: "文件夹",
		markdown: "笔记",
		excalidraw: "Excalidraw",
		canvas: "白板",
		bases: "Bases",
		images: "图片",
		videos: "视频",
		audio: "音频",
		pdf: "PDF",
		documents: "文档",
		spreadsheets: "表格",
		presentations: "幻灯片",
		threeD: "3D",
		other: "其他",
	},

	// ---- 导出 / 导入（可移植包） ----------------------------------------
	portable: {
		exportModal: {
			title: "分享仪表板",
			saveFile: "保存为文件",
			publishRemovesTitle: "离开这个库之前会被移除",
			publishRemovesTune: "下方的详情会按同样的分组列出具体的值，也可以在那里调整移除的范围。",
			publishRemoves: [
				"笔记与文件夹路径——面板在你库中指向的一切",
				"日历订阅源、内网主机、你的所在地，以及持仓",
				"你在面板上写的文字——文本卡片的内容、计算器最后一次的算式",
				"凭据——Jira 令牌，以及卡片可能保存的其他凭据",
			],
			publishKeeps:
				"会保留的是面板本身：布局、样式、配色、图片、卡片设置、搜索与查询，以及它展示的公开页面或订阅源。展开下方的详情可以看到具体的值，也可以调整移除的范围。",
			intro: "将这一个仪表板保存为文件。它的外观会一并带走，因此在其他库中也会呈现相同的样子。",
			name: "名称",
			nameDesc: "文件中该仪表板的名称。默认使用面板自身的名称。",
			description: "描述",
			descriptionDesc: "可选。用一两句话说明这个仪表板的用途。",
			snapshot: "这个面板的截图",
			snapshotDesc:
				"截取面板当前的样子——会滚动截取，长面板也能完整拍下。卡片内部的内容会先被涂掉；标题栏、工具栏和每张卡片自己的标题会保留，像时钟这样完全不含你的信息的卡片也会原样保留。",
			snapshotCheck: "发布前请先看一眼。图里你能读到的东西，所有人都能读到——点击可查看大图。",
			snapshotTake: "截图",
			snapshotRetake: "重新截图",
			snapshotWorking: "正在截图……",
			snapshotEnlarge: "查看大图",
			snapshotTaken: (kb: number) => `${kb} KB——这就是将要发布的图片，也是所有浏览画廊的人看到的样子。`,
			snapshotConfirm: "我看过了——图里没有我的隐私内容",
			snapshotConfirmDesc:
				"点击图片查看大图，逐处读一遍。卡片标题、标题栏，以及卡片中本就不属于你的内容可以保留；笔记正文、任务、文件名、日程、和你生活有关的数字则不应出现。确认之后才能发布。",
			snapshotConfirmRequired: "请先看过图片，再打开“我看过了”。",
			snapshotLeak:
				"如果图里能读到你的内容，请不要发布这个面板：别人一旦安装，这张图就再也收不回来了。也请告诉我们——这是涂抹功能的缺陷，最好在它落到别人身上之前修好。",
			snapshotLeakReport: "去 GitHub 反馈",
			snapshotFailed: "Hearth 无法截取面板图片。",
			snapshotRequired: "画廊条目需要一张面板截图。请先截图——发布前你可以先检查它。",
			snapshotUnavailable:
				"发布需要一张面板截图，而当前版本无法截图——截图需要桌面版应用。你仍然可以把仪表板保存为文件，再从桌面端的库发布。",
			snapshotNotActive:
				"发布需要一张面板截图，而 Hearth 只能拍摄当前打开的面板。请先切换到这个仪表板，再发布它。",
			theme: "推荐搭配我的主题",
			themeDesc: (name: string) =>
				`标明这个面板适合在 ${name}（你正在使用的主题）下查看。这只是给安装者的提示——不会在对方那边安装或更改任何东西。`,
			themeNone:
				"你正在使用 Obsidian 的默认外观，因此没有可推荐的主题。如果这个面板是为某个社区主题设计的，请先切换过去。",
			tags: "标签",
			tagsDesc: "可选，用逗号分隔。若仪表板会被公开浏览，标签会很有用。",
			tagsPlaceholder: "写作, 极简, 深色",

			// ---- 身份 ----
			identity: "发布身份",
			identityDesc:
				"由一把始终留在本库中的密钥生成。你发布的所有内容都使用同一个代号，" +
				"它不会透露你是谁；而且每个文件都用该密钥签名，因此别人无法冒用。" +
				"复制密钥即可把这个代号带到另一处安装。",
			identityNew:
				"你还没有代号。它由一把永不离开本库的密钥生成，完全匿名——不需要账号、邮箱，也不涉及你的任何身份信息。",
			identityCreate: "生成我的代号",
			identityCreated: (handle: string) =>
				`你的发布身份是 ${handle}。请复制恢复密钥并妥善保存——这是找回这个代号的唯一方式。`,
			identityCopy: "复制我的恢复密钥",
			identityUnsaved:
				"请在需要之前就把恢复密钥保存到安全的地方。它只存在于本库中，一旦丢失就无法重置、也无处可问——" +
				"这个代号以及你以它发布的一切都会随之消失。",
			identityCopied: "恢复密钥已复制。请妥善保存——这是找回该代号的唯一方式。",
			identityCopyFailed: (key: string) => `你的恢复密钥：${key}`,
			identityRestore: "使用来自其他安装的密钥",
			identityReplaceTitle: "要替换你的代号吗？",
			identityReplaceWarning:
				"你还没有复制当前的恢复密钥，而粘贴另一把密钥覆盖它的操作无法撤销——本库是唯一的保存处。你已用当前代号发布的内容会继续存在，但你将再也无法以它的身份发布。如果以后可能还需要，请先复制密钥。",
			identityReplaceConfirm: "替换",
			identityRestoreLabel: "恢复密钥",
			identityRestored: (name: string) => `现在你的发布身份是 ${name}。`,
			identityRestoreFailed: "这不是一把 Hearth 恢复密钥。",

			// ---- 包含哪些内容 ----
			contents: "包含哪些内容",
			embedAssets: "包含壁纸与图片",
			embedAssetsDesc:
				"把面板的背景图片、图片图标以及幻灯片中明确指定的图片一起放进文件，这样在从未见过这些文件的库中也能正确显示。文件会变大。若只是备份自己的库，可以关闭——图片本来就在那里。",
			referenceNote: (paths: number, feeds: number) => {
				const parts: string[] = [];
				if (paths > 0) parts.push(`${paths} 个本库路径`);
				if (feeds > 0) parts.push(`${feeds} 个日历订阅地址`);
				return `按当前设置，该文件将包含 ${parts.join(" 和 ")}。这正是它能作为你自己备份的原因——若要公开分享，打开上面的开关即可移除它们。`;
			},
			stripPrivate: "不包含我的私人信息",
			stripPrivateDesc:
				"移除这个面板中关于你、而非关于设计的部分：它指向的笔记与文件夹路径、日历订阅链接、你的位置，以及你在文本卡片上写下的内容。面板的外观完全不变——只是这些卡片到达时不指向任何东西，而下载的人本来也要自己填。若是备份自己的面板，请保持关闭：它需要这些路径才能继续工作。",

			// ---- 详情 ----
			detailsSummary: "查看并调整具体带走哪些内容",
			flatten: "把本库的外观设置写入该仪表板",
			flattenDesc:
				"面板外观的大部分——网格、间距、卡片表面、背景、标题——都是全库设置，面板只保存自己覆盖的部分。开启后会把解析出的实际数值写入仪表板自身，使它在别人的库中保持同样的样子，而不是套用对方的设置。关闭后，面板只带走自己的覆盖项，并适应它所落地的地方。",
			stripIntro: "下列每一组都会从文件中移除。每组下面列出的就是将被移除的实际内容，直接读取自这个面板。",
			carriedIntro:
				"当前没有移除任何内容，以下是文件中所有指向外部的信息。开启上面的“不包含我的私人信息”即可移除前三组。",
			carriedNothing: "这个面板没有指向任何外部内容。",
			groups: {
				paths: "移除笔记与文件夹路径",
				private: "移除日历订阅、内部主机、你的位置与持仓",
				content: "移除你在面板上写下的文字",
				queries: "移除搜索与 Dataview 查询",
				plugins: "移除命令 ID 与视图类型",
			},
			groupPinned: "发布时始终会移除。",
			groupDesc: {
				paths: "该面板在你库中指向的一切，以及每张内嵌图片的来源文件夹。若上面的壁纸开关是打开的，图片本身仍会随文件一起带走——被移除的只是它们所在的文件夹。",
				private: "ICS 日历链接（拿到链接的人即可读取该日历）、内部 Jira 主机、天气卡片设定的地点，以及投资组合中的份额和成本价。",
				content: "文本卡片的正文与计算器最后一次输入——你随手写在自己仪表板上的内容。",
				queries: "默认关闭：没有查询的面板将无事可做。若查询中出现私密文件夹名，值得开启。",
				plugins: "默认关闭：它们指向插件而非你本人。移除后，运行它们的按钮将不起作用。",
			},
			groupEmpty: "该面板中没有这类内容。",
			stripTotal: (n: number) =>
				n === 0 ? "该面板不会移除任何内容。" : `将移除 ${n} 项内容。`,
			stripResidual: (n: number) =>
				`已导出，但仍有 ${n} 项内容看起来像库路径。分享之前值得打开文件确认一下。`,

			signFailed: "已导出，但未能签名，因此导入时不会显示作者。你的恢复密钥可能已损坏——请尝试重新粘贴。",
			exportButton: "导出",
			assetsSkipped: (paths: string) =>
				`已导出，但以下图片未包含（过大，或已不在库中）：${paths}`,
		},
		importModal: {
			title: "导入",
			kinds: {
				dashboard: "一个仪表板",
				layout: "一份仪表板布局",
				settings: "一份完整设置备份",
			},
			by: (author: string) => `作者：${author}`,
			signatureInvalid:
				"该文件声明了作者，但签名校验不通过——可能是签名之后被修改过，" +
				"也可能是有人把别人的代号放在了上面。因此它以“无作者”显示。导入的其他部分不受影响。",
			madeWith: (version: string) => `Hearth ${version}`,
			cardCount: (n: number) => `${n} 种卡片`,
			assetCount: (n: number) => `随附 ${n} 张图片`,
			pathCount: (n: number) => `指向 ${n} 个库内路径`,
			needsPlugins: (plugins: string) => `需要这些插件：${plugins}`,
			mode: "如何导入",
			modeDesc: "选择“添加”不会改动你自己的任何设置。",
			modeAdd: "作为新仪表板添加",
			modeAddBoards: "把它的仪表板添加到我的库",
			modeReplaceBoard: (name: string) => `就地更新“${name}”`,
			modeReplaceAll: "替换我的全部设置",
			replaceAllWarning: "这会用文件中的内容替换你的仪表板和每一项 Hearth 设置，且无法撤销。",
			heads: "需要留意",
			missingPlugins: (plugins: string) =>
				`此处未安装或未启用：${plugins}。在启用之前，这些卡片会是空的。`,
			missingPaths: (n: number, sample: string) =>
				`该面板指向的 ${n} 个笔记或文件夹不在你的库中（${sample}${n > 3 ? "，…" : ""}）。`,
			remoteContent: (n: number) => `打开时它会从互联网加载 ${n} 项内容。`,
			missingFine: "这些都不会阻止导入——卡片会照常导入，你可以把它们指向自己的笔记。",
			importButton: "导入",
			addedOne: (name: string) => `已添加“${name}”。`,
			addedMany: (n: number) => `已添加 ${n} 个仪表板。`,
			replacedOne: (name: string) => `已更新“${name}”。`,
			restored: "设置已恢复。",
			assetsWritten: (n: number) => `已将 ${n} 张图片保存到你的库中。`,
			warnMissingPaths: (n: number) => `有 ${n} 个引用路径在此处找不到。`,
			warnMissingPlugins: (n: number) => `它需要的 ${n} 个插件未启用。`,
			warnTaskFields:
				"它的任务卡片使用了自定义字段——请在“设置 → 集成”中开启任务字段自定义才能看到。",
			warnUnknownCards: "部分卡片需要更新版本的 Hearth，已被略过。",
			warnAssets: "文件中缺少它的部分图片。",
		},
	},

	// ---- 仪表板画廊 ------------------------------------------------------
	gallery: {
		categories: {
			productivity: "高效执行",
			planning: "计划与日历",
			study: "学习与研究",
			writing: "写作与日志",
			work: "工作与项目",
			personal: "个人与生活",
			minimal: "极简",
			dense: "信息密集",
			other: "其他",
		},
		sorts: {
			trending: "热门",
			top: "评分最高",
			new: "最新",
			downloads: "安装最多",
		},
		browse: {
			title: "仪表板画廊",
			openLabel: "画廊",
			openAria: "浏览仪表板画廊",
			searchPlaceholder: "搜索仪表板……",
			all: "全部仪表板",
			mine: "我发布的",
			scopeLabel: "分类",
			sortLabel: "排序方式",
			refresh: "刷新",
			publish: "发布仪表板",
			loading: "加载中……",
			empty: "这里还什么都没有。",
			emptySearch: (query: string) => `没有与“${query}”匹配的内容。`,
			emptyMine: "你还没有发布过任何内容。发布一个面板后就会出现在这里。",
			results: (shown: number, total: number) =>
				total > shown ? `${shown} / ${total}` : `${shown} 个仪表板`,
			more: "显示更多",
			byAuthor: (handle: string) => `作者 ${handle}`,
			anonymous: "无法确认作者",
			downloads: (n: number) => `${n} 次安装`,
			score: (n: number) => `${n > 0 ? "+" : ""}${n}`,
			cardCount: (n: number) => `${n} 张卡片`,
			pluginBoard: "承载插件视图",
			noPicture: "没有图片",
			needsIdentity:
				"浏览和安装无需代号，但投票和发布需要。Hearth 会用一把永不离开本库的密钥为你生成一个匿名代号。",
			needsIdentityVote:
				"投票需要一个代号。Hearth 会用一把永不离开本库的密钥为你生成匿名代号——不需要账号，也不涉及你的任何身份信息。现在就生成吗？",
		},
		detail: {
			install: "安装",
			installing: "下载中……",
			installAria: (name: string) => `安装 ${name}`,
			enlarge: "查看大图",
			profile: (handle: string) => `查看 ${handle} 的全部作品`,
			upvoteAria: "赞成",
			downvoteAria: "反对",
			published: (when: string) => `发布于 ${when}`,
			updated: (when: string) => `更新于 ${when}`,
			version: (v: string) => `作者版本 ${v}`,
			theme: (name: string) => `推荐搭配 ${name} 主题`,
			madeWith: (v: string) => `使用 Hearth ${v} 制作`,
			contents: "这个面板上有什么",
			requires: "它需要什么",
			requiresPlugins: "插件",
			requiresViews: "承载的视图",
			requiresSettings: "设置",
			nothingRequired: "除 Hearth 本身外无需其他。",
			size: (kb: number) => `${kb} KB`,
			remote: (n: number) => `这个面板上有 ${n} 处内容来自互联网。`,
			noRemote: "这个面板不会从互联网加载任何内容。",
			unverified: "这个面板没有可校验的签名，无法确认由谁制作。",
			tags: "标签",
		},
		profile: {
			title: (handle: string) => handle,
			subtitle:
				"一个由签名密钥推导出的匿名 handle。它不会透露任何人的身份，只说明这些作品出自同一双手。",
			karma: "Karma",
			karmaHint: "他们发布的所有内容收到的全部赞减去全部踩。",
			totalDownloads: "安装数",
			published: (n: number) => `${n} 个仪表板`,
			firstSeen: (when: string) => `首次发布于 ${when}`,
			empty: "这个 handle 下没有发布过内容。",
		},
		comments: {
			heading: (n: number) => `${n} 条评论`,
			headingEmpty: "评论",
			none: "还没有评论。来说第一句吧。",
			placeholder: "提个问题，或说说你的使用体验……",
			post: "发布",
			remove: "删除这条评论",
		},
		publish: {
			title: "发布到画廊",
			intro: "把这个仪表板放进画廊，任何使用这个 Hearth 画廊的人都能找到并安装它。",
			category: "分类",
			categoryDesc: "这个面板是做什么用的。别人靠它找到你。",
			button: "发布",
			publishing: "发布中……",
			warning:
				"这个面板将会公开：任何使用这个画廊的人都能找到并安装它。你随时可以撤下它，不过已经安装的人仍然保留自己的副本。",
			needsName: "发布前请先给仪表板起个名字。",
			residual: (n: number) =>
				`已暂缓：移除后仍有 ${n} 处值看起来像你库中的路径。发布前请查看详情部分。`,
			done: (name: string) => `已将“${name}”发布到画廊。`,
			doneHeld: (name: string) =>
				`画廊已收到“${name}”，但先暂缓列出——其中仍有内容看起来像你库中的路径。等对方查看之后才会出现在列表中。`,
			doneUpdate: (name: string) => `已更新画廊中的“${name}”。`,
			update: "更新",
			updateChecking: "正在检查……",
			updateDesc: "把这个面板重新发布一次，覆盖当前这个条目。",
			updateMissing:
				"这个库里没有当初用来发布它的面板——可能已被删除，或者它在另一个库里。从这里发布只会新建一个条目，所以没有可更新的对象。",
			updateUnknown:
				"Hearth 还不知道这个条目对应你的哪个面板。点击“更新”，它会读取条目来确认。",
			unpublish: "从画廊移除",
			unpublishConfirm: (name: string) =>
				`要把“${name}”从画廊移除吗？已经安装的人仍然保留副本，但新的人再也找不到它。`,
			unpublished: "已从画廊移除。",
		},
		settings: {
			heading: "仪表板画廊",
			host: "画廊地址",
			hostDesc:
				"Hearth 浏览与发布仪表板的画廊。打开画廊之前不会拉取任何内容，发布之前也不会发送任何内容。清空此项即可彻底关闭画廊，并且会一直保持关闭。只接受 https（自建画廊也可用 localhost 上的 http）。",
			hostPlaceholder: "https://gallery.example.com",
			hostInvalid: "这不是 Hearth 会连接的地址。请使用 https，或 localhost 上的 http。",
			hostCleared: "已关闭画廊。",
			hostSet: (host: string) => `画廊已设为 ${host}。`,
			browse: "浏览画廊",
			browseDesc: "别人发布的仪表板，以及你自己发布的。",
			browseButton: "打开画廊",
		},
		errors: {
			noHost: "尚未设置画廊。请在 Hearth 设置的“仪表板画廊”中填写画廊地址。",
			externalCallsOff:
				"画廊是互联网上的服务器，而此库启用了“禁用外部调用”。要浏览或发布，请先关闭该设置。",
			offline: "无法连接画廊。它可能已下线，或此设备当前离线。",
			badResponse: "该地址有响应，但不像是一个 Hearth 画廊。",
			unauthorized: "画廊没有接受这个库的身份。",
			forbidden: "画廊不允许这个库的身份执行该操作。",
			rateLimited: "画廊请求你放慢速度。请几分钟后再试。",
			tooLarge: "这个仪表板对该画廊来说太大了。请关闭壁纸，或将它缩小。",
			rejected: (why: string) => `画廊拒绝了它：${why}`,
			notFound: "画廊里没有这个内容。",
			server: "画廊在处理该请求时出错了。",
			unsigned: "Hearth 无法为文件签名，因此没有发布——未签名的面板无法证明作者是谁。",
		},
	},

	// ---- Layout import errors ------------------------------------------
	layout: {
		invalidJson: "这不是有效的 JSON。",
		notAnObject: "布局必须是一个 JSON 对象。",
		noValidDashboards: "布局中没有有效的面板。",
		noValidCards: "布局中没有有效的卡片。",
		notAHearthLayout: '这不是 Hearth 布局 — 未找到 "dashboards" 或 "cards" 数组。',
		notHearthSettings:
			'这不是 Hearth 设置备份 — 未找到 "hearthSettings" 标记或布局。',
	},

	// ---- 多视图卡片（#385，src/cardviews.ts）---------------------------------
	views: {
		switcherAria: "视图",
		switchTo: (label: string) => `切换到 ${label}`,
		chooseView: "选择视图",
		nextViewAria: (label: string) => `显示下一个视图（${label}）`,
		merged: "已合并。可在卡片设置的“视图”中将其移出。",
		tuiHelp: "多视图卡片的下一个或上一个视图",
		editor: {
			tab: "视图",
			heading: "视图",
			headingDesc:
				"一张卡片可以包含多个视图——每个视图都是任意类型的卡片——并在它们之间切换。每个视图保留自己的内容；尺寸、颜色和表面属于卡片本身。",
			kindShown: (kind: string) => `${kind} · 正在显示`,
			edit: "编辑此视图的内容",
			show: "在卡片上显示此视图",
			moveUp: "上移",
			moveDown: "下移",
			detach: "移出为独立卡片",
			detached: "已作为独立卡片放到看板上。",
			remove: "删除此视图",
			removeTitle: "删除此视图？",
			removeMessage: (label: string) => `“${label}”及其内容将从此卡片中删除。`,
			removeConfirm: "删除",
			add: "添加视图",
			addDesc: "新建一张任意类型的卡片，作为此卡片的下一个视图。",
			addNew: "新建视图…",
			merge: "将卡片合并到此卡片",
			mergeDesc:
				"此看板上已有的卡片会成为此卡片的下一个视图，并保留其内容。整理时把一张卡片按住在另一张卡片上再松开，效果相同。",
			mergeButton: "合并",
			withViews: (name: string, count: number) => `${name}，${count} 个视图`,
			split: "拆分为独立卡片",
			splitDesc: "每个视图都会作为独立卡片回到看板上。",
			splitButton: "拆分",
			splitTitle: "拆分此卡片？",
			splitMessage: (count: number) => `它的 ${count} 个视图将成为看板上的 ${count} 张独立卡片。`,
			splitConfirm: "拆分",
			editing: "正在编辑的视图",
			editingDesc: "下方设置所修改的视图。",
			label: "切换器中的标签",
			labelDesc: "留空时，切换器按视图的内容或类型命名。",
			icon: "切换器中的图标",
			iconDesc: "Lucide 图标名称。留空时由视图类型决定。",
			switcher: "切换器",
			placement: "位置",
			placementDesc: "切换器所在的位置。“自动”在有标题的卡片上放在标题栏，在无标题的卡片上放在右上角。",
			placements: {
				auto: "自动",
				header: "标题栏中",
				"header-tabs": "标题栏中，紧挨标题",
				"header-replace": "代替标题栏",
				"top-left": "左上角",
				"top-center": "顶部居中",
				"top-right": "右上角",
				"bottom-left": "左下角",
				"bottom-right": "右下角",
				hidden: "隐藏",
			},
			hiddenNote: "不绘制切换器。可通过滑动、轮播或卡片设置切换视图。",
			style: "样式",
			styleDesc: "选项的绘制方式。视图较多而卡片较窄时，下拉菜单更合适。",
			styles: {
				tabs: "标签页",
				dropdown: "下拉菜单",
				dots: "圆点",
				icons: "图标",
			},
			labelStyle: "标签页显示",
			labelStyleDesc: "每个标签页显示的内容。",
			labels: {
				label: "标签",
				icon: "图标",
				both: "图标和标签",
			},
			reveal: "显示切换器",
			revealDesc: "角落里的切换器可以在指针移到卡片上之前保持隐藏。",
			reveals: {
				always: "始终",
				hover: "悬停时",
			},
			rotate: "轮播间隔（秒）",
			rotateDesc: "按时切换到下一个视图；指针停留在卡片上或正在输入时暂停。留空为关闭；至少 3 秒。",
			rotateOff: "关闭",
			swipe: "滑动切换",
			swipeDesc: "在触摸屏上，横向滑过卡片可切换到下一个或上一个视图。",
			remember: "记住正在显示的视图",
			rememberDesc: "从上次显示的视图开始，重启后也是如此。每次切换都会被保存，同步的仓库会将其视为一次更改。",
			narrow: "在窄看板上",
			narrowDesc: "保留切换器，或将每个视图作为独立卡片上下排列显示。",
			narrows: {
				switcher: "保留切换器",
				split: "每个视图一张卡片",
			},
		},
	},

	fileMenu: {
		newNote: "新建笔记",
		newFolder: "新建文件夹",
		rename: "重命名…",
		makeCopy: "创建副本",
		delete: "删除",
		untitled: "未命名",
		folderName: "文件夹名称",
		newName: "新名称",
		exists: (name: string) => `“${name}”已存在。`,
		invalidName: "名称不能包含 /、\\ 或 :。",
	},

	// ---- 终端模式 (src/tui/) ---------------------------------------------
	tui: {
		boardLabel: "仪表板，终端模式",
		cardMenu: "卡片菜单",
		removeCard: "移除卡片",
		resize: "拖动以调整大小",
		moveUp: "上移",
		moveDown: "下移",
		moveBoardLeft: "仪表板左移",
		moveBoardRight: "仪表板右移",
		moreBoards: (n: number) => `还有 ${n} 个仪表板——列出全部仪表板`,
		emptyBoard: "此仪表板是空的。",
		emptyBoardHint: "按 F7 或 n 添加卡片。",
		moved: (title: string) => `已移动 ${title}`,
		scroll: (first: number, total: number) => `${first}/${total}`,
		arrangeFoot: "方向键移动 · Shift+方向键调整大小 · x 移除",
		arrangeHint: "拖动边框可移动，拖动角可调整大小。",
		arranging: "排列",
		arrange: "排列",
		doneArranging: "完成",
		arrangeOn: "正在排列。方向键移动当前卡片；F2 结束。",
		arrangeOff: "布局已保存。",
		menuDetail: "打开大视图",
		menuZoom: "放大",
		menuRefresh: "刷新",
		menuSettings: "卡片设置",
		menuPin: "固定到所有仪表板",
		menuUnpin: "从所有仪表板取消固定",
		menuDuplicate: "复制",
		menuRemove: "移除卡片",
		searchLabel: "搜索:",
		restingHint: "Tab 切换卡片 · ↑↓ 卡内移动 · Enter 打开 · m 菜单 · F1 帮助",
		cardCount: (n: number) => `${n} 张卡片`,
		refreshed: (n: number) => `已刷新 ${n} 张卡片。`,
		noSearch: "此仪表板隐藏了搜索栏。",
		noFilter: "当前卡片没有筛选。",
		noSort: "当前卡片没有可排序的内容。",
		schemeSet: (name: string) => `配色：${name}`,
		schemes: {
			theme: "Obsidian 主题",
			htop: "Htop",
			hearth: "Hearth",
			amber: "琥珀",
			paper: "纸张",
		},
		quitTitle: "退出终端模式？",
		quitMessage: "Hearth 将回到图形设计。可在 设置 → Hearth → 外观 中再次开启终端模式。",
		quitConfirm: "退出终端模式",
		fn: {
			help: "帮助",
			arrange: "排列",
			search: "搜索",
			filter: "筛选",
			refresh: "刷新",
			sort: "排序",
			add: "添加",
			board: "面板",
			scheme: "配色",
			quit: "退出",
		},
		open: "打开",
		openNewTab: "在新标签页中打开",
		openSplit: "在右侧打开",
		cards: {
			filesFoot: "Enter 打开 · 右键打开文件菜单",
			launchFoot: "方向键选择 · Enter 运行",
			statsEmpty: "未选择任何统计项。请在卡片设置中选择。",
			heatTotal: (total: string, weeks: number) => `${weeks} 周内共 ${total}`,
			heatFoot: "方向键移动日期 · Enter 打开当日日记",
			heatFootNoDaily: "方向键移动日期",
			calcFoot: "输入算式 · Enter 选中",
			loading: "加载中…",
			tick: "勾选",
			untick: "取消勾选",
			noteFoot: "空格勾选 · Enter 打开链接 · o 打开笔记",
			noteFootEdit: "i 编辑 · 空格勾选 · Enter 打开链接 · o 打开笔记",
			sectionEmpty: "此标题下暂无内容。",
			editing: "编辑中",
			editingFoot: "Esc 或 Ctrl+Enter 结束 · 输入即保存",
			edit: "编辑",
			notFound: (path: string) => `未找到：${path}`,
			due: "截止",
			task: "任务",
			tasksFoot: "空格勾选 · Enter 打开 · f 筛选 · s 排序 · b 看板 · m 矩阵 · + 添加",
			tasksOpen: (n: number) => `${n} 项未完成`,
			tasksNoAdd: "此卡片的来源不支持快速添加。请在笔记中添加复选框。",
			tasksAddTo: (column: string) => `在 ${column} 中新建卡片`,
			columnLeft: "列左移",
			columnRight: "列右移",
			boardNoColumns: "所有列都已隐藏。请在卡片设置中重新显示。",
			boardFoot: "方向键移动 · Shift+方向键移动卡片 · 空格勾选 · f 筛选 · b 列表 · m 矩阵",
			boardHint: (cards: number, columns: number) => `${columns} 列 ${cards} 张`,
			showList: "以列表显示",
			showBoard: "以看板显示",
			matrixFoot: "方向键移动 · Shift+方向键把任务移到象限 · 空格勾选 · Enter 打开 · m 列表",
			matrixFootDeadline: "方向键移动 · 空格勾选 · Enter 打开 · m 列表",
			matrixMore: (n: number) => `+ 还有 ${n} 项`,
			showMatrix: "以矩阵显示",
			calNothing: "暂无安排。按 Enter 打开日记。",
			calNothingNoNotes: "暂无安排。",
			calEvents: (n: number) => `${n} 个事件`,
			calFoot: "方向键切换日期 · PgUp/PgDn 切换月份 · Enter 打开 · Home 今天",
			agendaFoot: "方向键选择 · Enter 打开",
			schedFoot: "[ ] 或 PgUp/PgDn 翻页 · v 切换视图 · 方向键切换日期 · Enter 打开 · Home 今天",
			allDayShort: "全天",
			weatherFoot: "方向键选择日期 · Enter 查看逐小时预报",
			weatherCardFoot: "Enter 打开完整预报",
			tensionFoot: "Enter 在 Kagi News 上打开该指数",
			mkName: "名称",
			mkSymbol: "代码",
			mkPrice: "价格",
			mkChange: "涨跌",
			mkOpen: "放大查看",
			mkListFoot: "Enter 打开 · [ ] 切换区间 · r 刷新",
			mkSingleFoot: "Enter 打开 · ←/→ 切换品种 · [ ] 切换区间 · r 刷新",
			mkDetailFoot: "[ ] 切换区间 · r 刷新 · Backspace 返回",
			mkLookupFoot: "[ ] 切换区间 · Enter 选择",
			mkResultsFoot: "Enter 查看 · 空格 添加到卡片",
			gitFoot: "Enter 打开 · 空格 暂存 · Del 丢弃 · r 重新读取",
			rssOpen: "在浏览器中打开",
			copyLink: "复制链接",
			rssFoot: "enter 打开 · u 已读/未读 · A 全部已读 · f 仅未读 · r 刷新",
			rssFootTabs: "enter 打开 · ←/→ 来源 · u 已读/未读 · A 全部已读 · f 仅未读 · r 刷新",
			jiraKey: "编号",
			jiraType: "类型",
			jiraPriority: "优先级",
			jiraSummary: "摘要",
			jiraStatus: "状态",
			jiraClear: "清除",
			jiraFoot: "Enter 打开事务 · 方向键选择筛选 · r 刷新",
			opFlags: "^ 已置顶 · ~ 重复 · * 计时中 · # 被阻塞",
			opReload: "重新读取",
			opListFoot: "Enter 打开 · + 添加 · r 重新读取",
			opReadFoot: "Enter 打开 · r 重新读取",
			opAgendaFoot: "Enter 打开 · r 重新读取",
			opBoardFoot: "方向键移动 · Shift+←/→ 移动任务 · + 添加 · r 重新读取",
			folderFoot: "Enter 打开 · 空格 折叠文件夹 · o 浏览",
			bookmarksFoot: "Enter 打开 · 空格 折叠分组",
			dvNoResults: "没有结果",
			dvError: "Dataview 无法运行此查询",
			petFoot: "Enter 或空格 抚摸它",
		},
		settings: {
			name: "终端",
			experimental: "实验性",
			desc: "把整个 Hearth 画成文字：字符网格、线框卡片、一切皆有按键，就像终端工具一样。任何机器都跑得动。",
			heading: "终端模式",
			headingDesc: "文字界面的外观。开启时每个仪表板都以它绘制。",
			scheme: "配色",
			schemeDesc: "Obsidian 主题从你的主题取色；其他为固定调色板。",
			fontSize: "字号",
			fontSizeDesc: "终端文字的大小（像素）。每张卡片在网格上的位置保持不变。",
			overrides: "终端模式会覆盖什么",
			overridesDesc:
				"不绘制壁纸、毛玻璃、卡片底色和动画；每个仪表板和卡片的经典/Expressive 选择会暂时搁置，直到关闭终端模式。图片卡片或其他插件视图卡片保持原样，显示在终端边框中。在此期间不会产生任何效果的设置（卡片的“样式”标签页、壁纸、卡片底色、标题图标和尺寸）会被隐藏，除非仍有插件仪表板（终端模式不改变它）在使用它们。",
		},
		helpTitle: "按键",
		help: {
			nextCard: "下一张或上一张卡片",
			moveSelection: "在当前卡片中移动",
			moveSideways: "在卡片内移动，或移到旁边的卡片",
			open: "打开所选项",
			toggle: "勾选任务、折叠文件夹、移动看板卡片",
			menu: "卡片菜单（也可右键或点击边框上的 ≡）",
			zoom: "将卡片放大到全尺寸",
			detail: "打开卡片的大视图",
			settings: "卡片设置",
			escape: "离开输入框，或取消焦点",
			search: "搜索库",
			boards: "切换仪表板",
			stepBoards: "上一个或下一个仪表板",
			arrange: "排列仪表板",
			add: "添加卡片",
			filter: "筛选当前卡片",
			sort: "排序当前卡片",
			refresh: "刷新所有卡片",
			board: "仪表板设置",
			scheme: "下一个配色",
			help: "本列表",
			quit: "退出终端模式",
			arrangeNote: "排列时，方向键移动当前卡片，Shift+方向键调整大小；也可以拖动边框移动，拖动其角调整大小。",
		},
	},
};
