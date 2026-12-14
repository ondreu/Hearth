import { sanitizeTaskMatrix } from "./taskmatrix";
import { sanitizeTaskTabRows } from "./tasktabs";
import {
	COUNTDOWN_FORMATS,
	COUNTDOWN_STYLES,
	type CountdownConfig,
	type CountdownFormat,
	type CountdownStyle,
	normalizeCountdownTarget,
} from "./countdown";
import {
	type BackgroundConfig,
	type BackgroundKind,
	BOARD_DENSITIES,
	type BoardDensity,
	type CalculatorConfig,
	type CalendarConfig,
	type CardKind,
	CLOCK_FACES,
	type ClockConfig,
	type ClockFace,
	type Dashboard,
	type DashboardCard,
	type MobileCardOptions,
	type DatacoreConfig,
	type DataviewConfig,
	type EmbedImageFit,
	type EmbedImagePosition,
	type GitConfig,
	type HeatmapConfig,
	type HomeSettings,
	type LeafViewConfig,
	legacyTitleIcon,
	type LinkItem,
	type MobileActionButton,
	type MusicConfig,
	type MusicLook,
	type MusicSource,
	type OperonConfig,
	type JiraConfig,
	type JiraControl,
	newDashboardId,
	OPEN_IN_MODES,
	OPEN_OUTSIDE_RULES,
	OPEN_SOURCES,
	type OpenIn,
	type OpenInRule,
	type OpenOutsideRule,
	type RssConfig,
	type RssSource,
	type PetConfig,
	type PetSpecies,
	type PeriodicCardConfig,
	type FolderCardConfig,
	type SavedSearchConfig,
	type ScheduleConfig,
	type ScheduleView,
	type SearchBarConfig,
	type SlideshowAdvance,
	type SlideshowConfig,
	type SlideshowOrder,
	type SlideshowSlide,
	type SlideshowTransition,
	type TaskFieldDef,
	type TaskFieldKey,
	type TaskValueMap,
	type TaskFilterConfig,
	type TaskSortRule,
	type TasksConfig,
	type TaskNotesSourceConfig,
	type TaskChuteConfig,
	type TemplaterConfig,
	type TemplaterItem,
	type TileGeometry,
	type CalendarChipConfig,
	type CalendarSourcesConfig,
	type IcsSource,
	type StatId,
	type StatsConfig,
	type StatsQuery,
	type WeatherConfig,
	type WeatherPlace,
	type WeatherStyle,
	type MarketConfig,
	type MarketItem,
	type MarketProviderId,
	type MarketRange,
	type MarketStyle,
	ALL_STATS,
	activeDashboard,
	CARD_BORDER_WIDTH_MAX,
	CONTENT_WIDTH_MAX,
	CONTENT_WIDTH_MIN,
	clampBannerHeight,
	NARROW_WIDTH_MAX,
	NARROW_WIDTH_MIN,
	PERFORMANCE_TIERS,
	type PerformanceTier,
} from "./types";
import { CARD_KINDS } from "./cards";
import { tileCols, tileMinSize } from "./tiles";
import { commandsCardAsLaunchpad } from "./launchpadmigration";
import { sanitizeViewSwitcher, secondViewAsView, stripFrame } from "./cardviews";
import { isEmbeddableBaseViewName } from "./bases";
import { EMBED_IMAGE_FITS, EMBED_IMAGE_POSITIONS } from "./embedimage";
import {
	SLIDESHOW_ADVANCES,
	SLIDESHOW_MAX_DAY_COUNT,
	SLIDESHOW_MAX_INTERVAL_SEC,
	SLIDESHOW_MAX_TRANSITION_MS,
	SLIDESHOW_ORDERS,
	SLIDESHOW_TRANSITIONS,
} from "./slideshow";
import { MUSIC_LOOKS, MUSIC_SOURCES } from "./music";
import { DATACORE_LANGUAGES, type DatacoreLanguage } from "./datacore";
import { asFolderSort } from "./foldercontents";
import { previewSize } from "./notepreview";
import { CLIP_PROPERTY_TYPES, type ClipProperty, type ClipPropertyType, type ClipTemplate } from "./clip";
import {
	type EventField,
	type EventFieldAction,
	type EventNoteConfig,
	type EventNoteFieldRule,
} from "./eventnote";
import { GRANULARITIES, type Granularity } from "./periodic";
import { FILE_TYPE_GROUPS } from "./filetypes";
import { PET_SPECIES } from "./cards/pet";
import {
	GIT_ACTION_STYLES,
	GIT_COMMIT_SCOPES,
	gitActions,
	gitSections,
	type GitActionStyle,
	type GitCommitScope,
} from "./git";
import { t } from "./i18n";
import { isWebSearchEngineId } from "./websearch";
import { isInstantFeature } from "./instant";

/** Current dashboard-layout export schema version. v2 carries every dashboard
 * (with per-board overrides and backgrounds) plus pinned cards and globals;
 * v1 (a single `cards` array) is still imported for backward compatibility. */
export const LAYOUT_SCHEMA = 2;

/** Current full-settings export schema version. A settings export is a superset
 * of a layout export: it embeds the whole layout (so it imports cleanly through
 * `importLayout` too) plus every other configurable Hearth setting. */
export const SETTINGS_SCHEMA = 1;

/** The portable subset of settings that describes the whole dashboard setup. */
export interface LayoutExport {
	hearthLayout: number;
	dashboards: Dashboard[];
	activeDashboardId: string;
	pinnedCards: DashboardCard[];
	gridColumns: number;
	rowHeight: number;
	fitToPage: boolean;
	maxWidth: number;
	fullWidth: boolean;
	favorites: string[];
}

/** Value ranges enforced on import so a malformed/hostile layout can't set
 * values the settings UI could never produce. Mirror the sliders in settings. */
const RANGE = {
	gridColumns: { min: 4, max: 16 },
	rowHeight: { min: 32, max: 160 },
	maxWidth: { min: CONTENT_WIDTH_MIN, max: CONTENT_WIDTH_MAX },
	narrowWidth: { min: NARROW_WIDTH_MIN, max: NARROW_WIDTH_MAX },
	cardW: { min: 1, max: 16 },
	cardH: { min: 1, max: 60 },
	cardBlur: { min: 0, max: 24 },
	cardRadius: { min: 0, max: 14 },
	cardBorderWidth: { min: 0, max: CARD_BORDER_WIDTH_MAX },
	headerScale: { min: 0.6, max: 1.8 },
	headerMarginTop: { min: 0, max: 96 },
	headerSpacingBelow: { min: 0, max: 96 },
};

/**
 * A card with its credentials taken out.
 *
 * SECURITY-REVIEW: Jira PATs authenticate outbound requests and must never be
 * copied into a portable artifact. Only the affected card and config objects are
 * cloned, so the live settings keep their credentials unchanged.
 *
 * Exported because every kind of export has to go through it: the layout and
 * settings payloads below, and — since a board can be exported on its own — the
 * dashboard capture in `src/portable/capture.ts` as well. One scrub, called from
 * everywhere, rather than one per export path.
 */
export function scrubCard(card: DashboardCard): DashboardCard {
	const own =
		card.jira?.pat === undefined ? card : { ...card, jira: { ...card.jira, pat: undefined } };
	// A view is a whole card and can be a Jira card with its own token (#385).
	if (!card.views?.some((v) => v.jira?.pat !== undefined)) return own;
	return { ...own, views: card.views.map(scrubCard) };
}

/** Build the portable layout payload (the dashboard setup and its globals).
 *
 * Exported for `src/portable/`, which wraps it as the payload of a `layout`
 * package rather than re-deriving it. */
export function layoutPayload(s: HomeSettings): LayoutExport {
	const dashboards = s.dashboards.map((dashboard) => ({
		...dashboard,
		cards: dashboard.cards.map(scrubCard),
	}));
	return {
		hearthLayout: LAYOUT_SCHEMA,
		dashboards,
		activeDashboardId: s.activeDashboardId,
		pinnedCards: s.pinnedCards.map(scrubCard),
		gridColumns: s.gridColumns,
		rowHeight: s.rowHeight,
		fitToPage: s.fitToPage,
		maxWidth: s.maxWidth,
		fullWidth: s.fullWidth,
		favorites: s.favorites,
	};
}

/** Serialize the whole dashboard setup to a pretty JSON string. */
export function exportLayout(s: HomeSettings): string {
	return JSON.stringify(layoutPayload(s), null, 2);
}

/** Serialize every configurable Hearth setting — the full layout plus header,
 * background, behaviour, appearance, filters and TaskNotes field mappings — to a
 * pretty JSON string. Internal bookkeeping (e.g. `lastSeenVersion`) is omitted
 * so a shared backup can't rewind another vault's "What's new" state. */
export function exportSettings(s: HomeSettings): string {
	return JSON.stringify(exportSettingsPayload(s), null, 2);
}

/**
 * The full-settings payload as an object.
 *
 * Split out from {@link exportSettings} so `src/portable/` can embed it in a
 * package without serializing and re-parsing it, and so `test/portable.test.ts`
 * can check it against `DEFAULT_SETTINGS` key by key — which is how the eleven
 * settings this function used to forget were found.
 */
export function exportSettingsPayload(s: HomeSettings): Record<string, unknown> {
	return {
		hearthSettings: SETTINGS_SCHEMA,
		...layoutPayload(s),

		// Header
		title: s.title,
		showTitle: s.showTitle,
		titleIcon: s.titleIcon,
		tabTitle: s.tabTitle,
		tabIcon: s.tabIcon,
		themeColorTarget: s.themeColorTarget,
		showSearch: s.showSearch,
		searchPlaceholder: s.searchPlaceholder,
		showNewNoteButton: s.showNewNoteButton,
		newNoteButtonMode: s.newNoteButtonMode,
		newNoteButtonLabel: s.newNoteButtonLabel,
		newNoteTemplate: s.newNoteTemplate,
		newNoteFolder: s.newNoteFolder,
		newNoteFilename: s.newNoteFilename,
		searchContents: s.searchContents,
		searchScrollToMatch: s.searchScrollToMatch,
		searchInstantAnswers: s.searchInstantAnswers,
		hiddenInstantAnswers: s.hiddenInstantAnswers,
		searchEngine: s.searchEngine,
		numberFormat: s.numberFormat,
		webSearchEngine: s.webSearchEngine,

		// Background
		backgroundKind: s.backgroundKind,
		backgroundValue: s.backgroundValue,
		backgroundOpacity: s.backgroundOpacity,
		backgroundBlur: s.backgroundBlur,
		backgroundLayout: s.backgroundLayout,
		bannerHeight: s.bannerHeight,
		bannerFade: s.bannerFade,
		bannerFullWidth: s.bannerFullWidth,
		// The performance tier overrides the four above rather than replacing
		// them, so it has to travel with them — otherwise an export taken on a
		// lower tier would describe a look the importing vault doesn't show.
		performanceTier: s.performanceTier,
		// The mobile tier travels with the desktop one for the same reason: a
		// backup that restored only half the pair would describe a look the
		// restoring device doesn't show.
		mobilePerformanceTier: s.mobilePerformanceTier,
		lowPowerBackgroundColor: s.lowPowerBackgroundColor,
		pauseWhenUnfocused: s.pauseWhenUnfocused,
		backgroundSkyAnimate: s.backgroundSkyAnimate,
		backgroundSkyDesign: s.backgroundSkyDesign,

		// Behaviour
		openOnStartup: s.openOnStartup,
		replaceNewTabs: s.replaceNewTabs,
		focusSearchOnOpen: s.focusSearchOnOpen,
		liveRefresh: s.liveRefresh,
		liveSettingsSync: s.liveSettingsSync,
		deviceLocalState: s.deviceLocalState,
		mobileSearchOnly: s.mobileSearchOnly,
		stackOnNarrow: s.stackOnNarrow,
		narrowWidth: s.narrowWidth,
		showMobileActionBar: s.showMobileActionBar,
		mobileActionButtons: s.mobileActionButtons,
		disableExternalCalls: s.disableExternalCalls,
		openIn: s.openIn,
		openInOverrides: s.openInOverrides,
		openFromOutside: s.openFromOutside,

		// Appearance
		density: s.density,
		arrangeButtonVisibility: s.arrangeButtonVisibility,
		dashboardSwitcherVisibility: s.dashboardSwitcherVisibility,
		cardOpacity: s.cardOpacity,
		cardBlur: s.cardBlur,
		cardRadius: s.cardRadius,
		cardBorderWidth: s.cardBorderWidth,
		cardDesign: s.cardDesign,

		// Search filters
		hiddenFilters: s.hiddenFilters,
		strictFilters: s.strictFilters,

		// Tasks / TaskNotes field mappings
		taskNotesStatusField: s.taskNotesStatusField,
		taskNotesDueField: s.taskNotesDueField,
		taskNotesPriorityField: s.taskNotesPriorityField,
		taskNotesDoneValue: s.taskNotesDoneValue,
		taskFieldsEnabled: s.taskFieldsEnabled,
		taskFields: s.taskFields,

		// File icons (Iconic / Iconize)
		customFileIcons: s.customFileIcons,
		iconizeIconProperty: s.iconizeIconProperty,
		frontmatterIconsWithoutPlugin: s.frontmatterIconsWithoutPlugin,

		// Front Matter Title
		frontMatterTitles: s.frontMatterTitles,

		// Operon
		operonIntegration: s.operonIntegration,
		operonWrites: s.operonWrites,
	};
}

function num(value: unknown, fallback: number): number {
	return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function clampNum(
	value: unknown,
	min: number,
	max: number,
	fallback: number,
): number {
	return Math.max(min, Math.min(max, Math.round(num(value, fallback))));
}

function clampFloat(
	value: unknown,
	min: number,
	max: number,
	fallback: number,
): number {
	return Math.max(min, Math.min(max, num(value, fallback)));
}

function str(value: unknown): string | undefined {
	return typeof value === "string" ? value : undefined;
}

function sanitizeBaseViewName(raw: unknown): string | undefined {
	if (typeof raw !== "string") return undefined;
	const name = raw.trim();
	return isEmbeddableBaseViewName(name) ? name : undefined;
}

/** An embed's picture-fit mode, or undefined when the import names one Hearth
 * doesn't have (a newer file, or a hand-edited one). */
function sanitizeImageFit(raw: unknown): EmbedImageFit | undefined {
	return EMBED_IMAGE_FITS.includes(raw as EmbedImageFit)
		? (raw as EmbedImageFit)
		: undefined;
}

/** An embed's picture anchor point, or undefined when it isn't one of the nine. */
function sanitizeImagePosition(raw: unknown): EmbedImagePosition | undefined {
	return EMBED_IMAGE_POSITIONS.includes(raw as EmbedImagePosition)
		? (raw as EmbedImagePosition)
		: undefined;
}

/** Copy a tile's size and position across: both styles' fields, so an imported
 * layout keeps whichever the card is on — and the other one too, for when it is
 * switched back. See `TileGeometry` in types.ts. */
function readTileGeometry(tile: TileGeometry, r: Record<string, unknown>): void {
	if (typeof r.size === "number") tile.size = r.size;
	if (typeof r.sizeW === "number") tile.sizeW = r.sizeW;
	if (typeof r.sizeH === "number") tile.sizeH = r.sizeH;
	if (typeof r.spanW === "number" && r.spanW > 0) tile.spanW = halfCells(r.spanW);
	if (typeof r.spanH === "number" && r.spanH > 0) tile.spanH = halfCells(r.spanH);
	if (typeof r.col === "number" && r.col >= 0) tile.col = r.col;
	if (typeof r.row === "number" && r.row >= 0) tile.row = r.row;
	if (typeof r.scaleCol === "number" && r.scaleCol >= 0) tile.scaleCol = r.scaleCol;
	if (typeof r.scaleRow === "number" && r.scaleRow >= 0) tile.scaleRow = r.scaleRow;
}


/** A scaled span, snapped to the half cells its grid is drawn in — so an
 * imported half button stays half a button rather than being rounded up to a
 * whole one. See `TILE_SUBDIV` in tiles.ts. */
function halfCells(span: number): number {
	return Math.max(0.5, Math.round(span * 2) / 2);
}


function sanitizeLink(raw: unknown): LinkItem | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	const type =
		r.type === "url" || r.type === "command" || r.type === "folder" ? r.type : "note";
	const link: LinkItem = {
		id: str(r.id) ?? `link-${Math.random().toString(36).slice(2)}`,
		label: str(r.label) ?? "",
		icon: str(r.icon) ?? "link",
		target: str(r.target) ?? "",
		type,
	};
	readTileGeometry(link, r);
	return link;
}

/** The card's narrow-layout overrides, if it carries any readable ones.
 *
 * Every field is optional and every default is *absence*, so a value that
 * doesn't survive its type check is dropped rather than defaulted — an
 * unreadable `order` must leave the card following the derived reading order,
 * not pin it to position 0. Returns undefined when nothing readable is left, so
 * an imported card carries no empty block. */
function sanitizeMobileOptions(raw: unknown): MobileCardOptions | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	const mobile: MobileCardOptions = {};
	if (r.hidden === true) mobile.hidden = true;
	if (r.collapsed === true) mobile.collapsed = true;
	if (typeof r.order === "number" && Number.isFinite(r.order)) {
		mobile.order = Math.round(r.order);
	}
	if (typeof r.height === "number" && Number.isFinite(r.height)) {
		mobile.height = Math.max(0, Math.round(r.height));
	}
	return Object.keys(mobile).length > 0 ? mobile : undefined;
}

export function sanitizeCard(raw: unknown, index: number, asView = false): DashboardCard | null {
	if (!raw || typeof raw !== "object") return null;
	// A Commands card from before 3.4.0 arrives as the launchpad it became, the
	// same fold the settings migration applies on load (#388); an embed card's
	// old `secondView` arrives as the view it became (#385).
	const r = secondViewAsView(commandsCardAsLaunchpad(raw as Record<string, unknown>));
	const kind = CARD_KINDS.includes(r.kind as CardKind)
		? (r.kind as CardKind)
		: null;
	if (!kind) return null;

	const card: DashboardCard = {
		id: str(r.id) ?? `card-${Date.now().toString(36)}-${index}`,
		kind,
		x: num(r.x, -1),
		y: num(r.y, -1),
		w: clampNum(r.w, RANGE.cardW.min, RANGE.cardW.max, 4),
		h: clampNum(r.h, RANGE.cardH.min, RANGE.cardH.max, 2),
	};

	// Preserve the live free-form geometry so an exported layout round-trips
	// faithfully between devices. Without this the coordinates the board actually
	// renders with (fx/fy/fw/fh) were dropped on import and re-derived from the
	// legacy x/y/w/h grid units — which go stale the moment a card is dragged —
	// so a shared/synced layout reverted to its pre-arrange positions.
	// fx/fw are board-width fractions (0..1); fy/fh are absolute pixels (>= 0).
	if (typeof r.fx === "number" && Number.isFinite(r.fx)) {
		card.fx = Math.max(0, Math.min(1, r.fx));
	}
	if (typeof r.fw === "number" && Number.isFinite(r.fw)) {
		card.fw = Math.max(0.02, Math.min(1, r.fw));
	}
	if (typeof r.fy === "number" && Number.isFinite(r.fy)) {
		card.fy = Math.max(0, r.fy);
	}
	if (typeof r.fh === "number" && Number.isFinite(r.fh)) {
		card.fh = Math.max(0, r.fh);
	}

	// The stacked layout's per-card overrides ride along with the geometry above:
	// they are part of how a board is laid out, so a layout shared between
	// devices that dropped them would arrive stacked in the wrong order with the
	// cards its author had hidden showing again.
	const mobile = sanitizeMobileOptions(r.mobile);
	if (mobile) card.mobile = mobile;

	// Not part of the exported layout's shape until now; carried through so a
	// card that was given a command keeps it across import/export.
	if (typeof r.command === "boolean") card.command = r.command;
	const title = str(r.title);
	if (title !== undefined) card.title = title;
	const target = str(r.target);
	if (target !== undefined) card.target = target;
	const baseView = sanitizeBaseViewName(r.baseView);
	if (baseView !== undefined) card.baseView = baseView;
	const section = str(r.section);
	if (section !== undefined) card.section = section;
	if (typeof r.hideSectionHeading === "boolean")
		card.hideSectionHeading = r.hideSectionHeading;
	const url = str(r.url);
	if (url !== undefined) card.url = url;
	const text = str(r.text);
	if (text !== undefined) card.text = text;
	const accent = str(r.accent);
	if (accent !== undefined) card.accent = accent;
	const background = str(r.background);
	if (background !== undefined) card.background = background;
	if (typeof r.count === "number") card.count = r.count;
	if (typeof r.recentAuto === "boolean") card.recentAuto = r.recentAuto;
	if (r.fileView === "list" || r.fileView === "tiles") card.fileView = r.fileView;
	// A card's own name for its notes (#399). Kept as written: an empty string
	// is a card whose Advanced toggle is on with no property picked yet, which
	// draws file names either way, and trimming here would turn the user's
	// in-progress field into "off" behind their back on the next save.
	const titleProperty = str(r.titleProperty);
	if (titleProperty !== undefined) card.titleProperty = titleProperty;
	if (typeof r.scale === "number") card.scale = r.scale;
	const cardImageFit = sanitizeImageFit(r.imageFit);
	if (cardImageFit !== undefined) card.imageFit = cardImageFit;
	const cardImagePosition = sanitizeImagePosition(r.imagePosition);
	if (cardImagePosition !== undefined) card.imagePosition = cardImagePosition;
	if (typeof r.refreshSec === "number") card.refreshSec = r.refreshSec;
	if (typeof r.editable === "boolean") card.editable = r.editable;
	if (typeof r.livePreview === "boolean") card.livePreview = r.livePreview;
	if (typeof r.hideBaseHeader === "boolean")
		card.hideBaseHeader = r.hideBaseHeader;
	if (typeof r.tileSize === "number") card.tileSize = r.tileSize;
	if (r.tileSizing === "scale" || r.tileSizing === "fixed") card.tileSizing = r.tileSizing;
	if (typeof r.tileCols === "number") card.tileCols = tileCols(r.tileCols);
	if (typeof r.tileMinSize === "number") card.tileMinSize = tileMinSize(r.tileMinSize);
	if (typeof r.tileAutoFlow === "boolean") card.tileAutoFlow = r.tileAutoFlow;
	if (typeof r.showOpenButton === "boolean")
		card.showOpenButton = r.showOpenButton;
	if (typeof r.hideBaseHeader === "boolean")
		card.hideBaseHeader = r.hideBaseHeader;
	if (typeof r.sandboxTrusted === "boolean")
		card.sandboxTrusted = r.sandboxTrusted;
	if (typeof r.pinned === "boolean") card.pinned = r.pinned;
	if (typeof r.cardOpacity === "number") card.cardOpacity = r.cardOpacity;
	if (typeof r.cardBlur === "number") card.cardBlur = r.cardBlur;
	if (r.design === "classic" || r.design === "expressive") card.design = r.design;
	if (typeof r.cardBorderWidth === "number") {
		card.cardBorderWidth = clampNum(
			r.cardBorderWidth,
			RANGE.cardBorderWidth.min,
			RANGE.cardBorderWidth.max,
			RANGE.cardBorderWidth.min,
		);
	}
	if (Array.isArray(r.links)) {
		card.links = r.links
			.map(sanitizeLink)
			.filter((l): l is LinkItem => l !== null);
	}
	if (r.clock && typeof r.clock === "object") {
		card.clock = sanitizeClock(r.clock as Record<string, unknown>);
	}
	if (r.countdown && typeof r.countdown === "object") {
		card.countdown = sanitizeCountdown(r.countdown as Record<string, unknown>);
	}
	if (r.tasks && typeof r.tasks === "object") {
		card.tasks = sanitizeTasks(r.tasks as Record<string, unknown>);
	}
	if (r.calendar && typeof r.calendar === "object") {
		card.calendar = sanitizeCalendar(r.calendar as Record<string, unknown>);
	}
	if (r.schedule && typeof r.schedule === "object") {
		card.schedule = sanitizeSchedule(r.schedule as Record<string, unknown>);
	}
	if (r.periodic && typeof r.periodic === "object") {
		card.periodic = sanitizePeriodic(r.periodic as Record<string, unknown>);
	}
	if (r.templater && typeof r.templater === "object") {
		card.templater = sanitizeTemplater(r.templater as Record<string, unknown>);
	}
	if (r.searchBar && typeof r.searchBar === "object") {
		card.searchBar = sanitizeSearchBar(r.searchBar as Record<string, unknown>);
	}
	if (r.stats && typeof r.stats === "object") {
		card.stats = sanitizeStats(r.stats as Record<string, unknown>);
	}
	if (r.weather && typeof r.weather === "object") {
		card.weather = sanitizeWeather(r.weather as Record<string, unknown>);
	}
	if (r.market && typeof r.market === "object") {
		card.market = sanitizeMarket(r.market as Record<string, unknown>);
	}
	if (r.pet && typeof r.pet === "object") {
		card.pet = sanitizePet(r.pet as Record<string, unknown>);
	}
	const recentTypes = sanitizeFileTypeGroups(r.recentTypes);
	if (recentTypes) card.recentTypes = recentTypes;
	// A favourites card's own list, which only an import writes (see
	// `DashboardCard.favorites`). Undefined stays undefined, so a card that
	// follows the vault keeps following it.
	if (Array.isArray(r.favorites)) {
		card.favorites = r.favorites.filter((v): v is string => typeof v === "string");
	}
	if (r.folder && typeof r.folder === "object") {
		card.folder = sanitizeFolder(r.folder as Record<string, unknown>);
	}
	// Where a folder opens (#448): a bookmarks card's folder bookmark and a
	// launchpad's folder button share the field, so only the sidebar choice has
	// anything to carry — undefined is the browser.
	if (r.folderTarget === "explorer") card.folderTarget = "explorer";
	if (r.savedSearch && typeof r.savedSearch === "object") {
		card.savedSearch = sanitizeSavedSearch(
			r.savedSearch as Record<string, unknown>,
		);
	}
	if (r.heatmap && typeof r.heatmap === "object") {
		card.heatmap = sanitizeHeatmap(r.heatmap as Record<string, unknown>);
	}
	if (r.calculator && typeof r.calculator === "object") {
		card.calculator = sanitizeCalculator(
			r.calculator as Record<string, unknown>,
		);
	}
	if (r.rss && typeof r.rss === "object") {
		card.rss = sanitizeRss(r.rss as Record<string, unknown>);
	}
	if (r.slideshow && typeof r.slideshow === "object") {
		card.slideshow = sanitizeSlideshow(r.slideshow as Record<string, unknown>);
	}
	if (r.music && typeof r.music === "object") {
		card.music = sanitizeMusic(r.music as Record<string, unknown>);
	}
	if (r.jira !== undefined) {
		card.jira = sanitizeJira(r.jira);
	}
	if (r.dataview && typeof r.dataview === "object") {
		card.dataview = sanitizeDataview(r.dataview as Record<string, unknown>);
	}
	if (r.datacore && typeof r.datacore === "object") {
		card.datacore = sanitizeDatacore(r.datacore as Record<string, unknown>);
	}
	if (r.git && typeof r.git === "object") {
		card.git = sanitizeGit(r.git as Record<string, unknown>);
	}
	if (r.operon && typeof r.operon === "object") {
		card.operon = sanitizeOperon(r.operon as Record<string, unknown>);
	}
	if (r.leafView && typeof r.leafView === "object") {
		card.leafView = sanitizeLeafView(r.leafView as Record<string, unknown>);
	}
	if (r.taskchute && typeof r.taskchute === "object") {
		card.taskchute = sanitizeTaskChute(r.taskchute as Record<string, unknown>);
	}
	const viewLabel = str(r.viewLabel);
	if (viewLabel !== undefined) card.viewLabel = viewLabel;
	const viewIcon = str(r.viewIcon);
	if (viewIcon !== undefined) card.viewIcon = viewIcon;

	// A view is a card without a frame and without views of its own: one level
	// only, so a hostile or corrupt layout can't nest cards without end.
	if (asView) return stripFrame(card);
	if (Array.isArray(r.views)) {
		const taken = new Set([card.id]);
		const views = r.views
			.map((v, i) => sanitizeCard(v, i, true))
			.filter((v): v is DashboardCard => v !== null);
		for (const v of views) {
			// Ids key per-card memory, so a view must not share one with its
			// card or a sibling.
			if (taken.has(v.id)) v.id = `${card.id}-view-${taken.size + 1}`;
			while (taken.has(v.id)) v.id = `${v.id}-x`;
			taken.add(v.id);
		}
		if (views.length > 0) card.views = views;
	}
	if (card.views) {
		const viewSwitcher = sanitizeViewSwitcher(r.viewSwitcher);
		if (viewSwitcher) card.viewSwitcher = viewSwitcher;
		if (typeof r.activeView === "number" && Number.isInteger(r.activeView) && r.activeView > 0) {
			card.activeView = Math.min(r.activeView, card.views.length);
		}
	}

	return card;
}

function sanitizeClock(r: Record<string, unknown>): ClockConfig {
	const clock: ClockConfig = {};
	if (typeof r.mode === "string" && (CLOCK_FACES as readonly string[]).includes(r.mode)) {
		clock.mode = r.mode as ClockFace;
	}
	if (r.hourFormat === "auto" || r.hourFormat === "12" || r.hourFormat === "24") {
		clock.hourFormat = r.hourFormat;
	} else if (typeof r.use24Hour === "boolean") {
		// Migrate the pre-hourFormat boolean: true forced 24-hour, false meant
		// "follow the locale default" (now "auto").
		clock.hourFormat = r.use24Hour ? "24" : "auto";
	}
	if (typeof r.showSeconds === "boolean") clock.showSeconds = r.showSeconds;
	if (typeof r.showGreeting === "boolean") clock.showGreeting = r.showGreeting;
	if (typeof r.playfulGreetings === "boolean")
		clock.playfulGreetings = r.playfulGreetings;
	const greeting = str(r.greetingText);
	if (greeting !== undefined) clock.greetingText = greeting;
	const dateFormat = str(r.dateFormat);
	if (dateFormat !== undefined) clock.dateFormat = dateFormat;
	const modes = ["full", "long", "short", "iso", "weekday", "custom", "none"];
	if (typeof r.dateMode === "string" && modes.includes(r.dateMode)) {
		clock.dateMode = r.dateMode as NonNullable<ClockConfig["dateMode"]>;
	}
	return clock;
}

function sanitizeCountdown(r: Record<string, unknown>): CountdownConfig {
	const cfg: CountdownConfig = {};
	const target = normalizeCountdownTarget(r.target);
	if (target) cfg.target = target;
	if (typeof r.label === "string") cfg.label = r.label.slice(0, 200);
	if (COUNTDOWN_STYLES.includes(r.style as CountdownStyle)) cfg.style = r.style as CountdownStyle;
	if (COUNTDOWN_FORMATS.includes(r.format as CountdownFormat)) cfg.format = r.format as CountdownFormat;
	if (typeof r.showTarget === "boolean") cfg.showTarget = r.showTarget;
	if (typeof r.clickSwitch === "boolean") cfg.clickSwitch = r.clickSwitch;
	return cfg;
}

/** Keep only the strings from an unknown array (dropping non-strings). */
function strArray(value: unknown): string[] | undefined {
	if (!Array.isArray(value)) return undefined;
	return value.filter((v): v is string => typeof v === "string");
}

const TASK_SORT_KEYS = [
	"smart",
	"due",
	"priority",
	"created",
	"alpha",
] as const;
const TASK_SORT_FIELDS = [
	"due",
	"scheduled",
	"priority",
	"created",
	"alpha",
	"status",
] as const;
const TASK_PRIORITY_LEVELS = ["highest", "high", "medium", "low", "lowest", "none"] as const;
const TASK_DUE_FILTERS = [
	"overdue",
	"today",
	"week",
	"hasDate",
	"noDate",
] as const;

function sanitizeCheckboxStatuses(
	value: unknown,
): NonNullable<TasksConfig["checkboxStatuses"]> | undefined {
	if (!Array.isArray(value)) return undefined;
	const out = value
		.map((raw): { symbol: string; label: string; done?: boolean } | null => {
			if (!raw || typeof raw !== "object") return null;
			const r = raw as Record<string, unknown>;
			const symbol = str(r.symbol);
			const label = str(r.label);
			if (symbol === undefined || label === undefined) return null;
			const st: { symbol: string; label: string; done?: boolean } = {
				symbol,
				label,
			};
			if (typeof r.done === "boolean") st.done = r.done;
			return st;
		})
		.filter(
			(s): s is { symbol: string; label: string; done?: boolean } => s !== null,
		);
	return out;
}

function sanitizeSortRules(value: unknown): TaskSortRule[] | undefined {
	if (!Array.isArray(value)) return undefined;
	return value
		.map((raw): TaskSortRule | null => {
			if (!raw || typeof raw !== "object") return null;
			const r = raw as Record<string, unknown>;
			if (
				!TASK_SORT_FIELDS.includes(r.field as (typeof TASK_SORT_FIELDS)[number])
			)
				return null;
			const rule: TaskSortRule = { field: r.field as TaskSortRule["field"] };
			if (typeof r.reverse === "boolean") rule.reverse = r.reverse;
			return rule;
		})
		.filter((rule): rule is TaskSortRule => rule !== null);
}

function sanitizeKanbanColumnSort(
	value: unknown,
): NonNullable<TasksConfig["kanbanColumnSort"]> | undefined {
	if (!value || typeof value !== "object") return undefined;
	const out: NonNullable<TasksConfig["kanbanColumnSort"]> = {};
	for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
		if (!raw || typeof raw !== "object") continue;
		const r = raw as Record<string, unknown>;
		const entry: { key?: (typeof TASK_SORT_KEYS)[number]; reverse?: boolean } =
			{};
		if (TASK_SORT_KEYS.includes(r.key as (typeof TASK_SORT_KEYS)[number])) {
			entry.key = r.key as (typeof TASK_SORT_KEYS)[number];
		}
		if (typeof r.reverse === "boolean") entry.reverse = r.reverse;
		out[key] = entry;
	}
	return out;
}

const TASK_FIELD_STYLES = ["pill", "dot", "dotlabel", "text", "hue", "glow"] as const;

/** One key's value mappings. A mapping with no `match` matches nothing, so it
 * is dropped rather than kept as a row that can never fire. */
function sanitizeValueMaps(value: unknown): TaskValueMap[] | undefined {
	if (!Array.isArray(value)) return undefined;
	const out: TaskValueMap[] = [];
	for (const raw of value) {
		if (!raw || typeof raw !== "object") continue;
		const r = raw as Record<string, unknown>;
		const match = str(r.match)?.trim();
		if (!match) continue;
		const mapping: TaskValueMap = { match };
		const label = str(r.label);
		if (label !== undefined) mapping.label = label;
		const color = str(r.color);
		if (color !== undefined) mapping.color = color;
		out.push(mapping);
	}
	return out.length ? out : undefined;
}

/** A field's keys. Which sources are meaningful is `resolveTaskFields`' job at
 * render time; this only checks the shape, so a key written by a newer version
 * survives a round-trip through an older one. */
function sanitizeFieldKeys(value: unknown): TaskFieldKey[] {
	if (!Array.isArray(value)) return [];
	const out: TaskFieldKey[] = [];
	for (const raw of value) {
		if (!raw || typeof raw !== "object") continue;
		const r = raw as Record<string, unknown>;
		const source = str(r.source)?.trim();
		if (!source) continue;
		const key: TaskFieldKey = { source };
		if (r.isDate === true) key.isDate = true;
		const emptyLabel = str(r.emptyLabel)?.trim();
		if (emptyLabel) key.emptyLabel = emptyLabel;
		const emptyColor = str(r.emptyColor)?.trim();
		if (emptyColor) key.emptyColor = emptyColor;
		const values = sanitizeValueMaps(r.values);
		if (values) key.values = values;
		out.push(key);
	}
	return out;
}

/** The user-defined field list. An empty result is returned as an empty array
 * rather than undefined: "show nothing" is a real configuration and must not
 * be mistaken for "not configured". */
function sanitizeTaskFields(value: unknown): TaskFieldDef[] | undefined {
	if (!Array.isArray(value)) return undefined;
	const out: TaskFieldDef[] = [];
	value.forEach((raw, index) => {
		if (!raw || typeof raw !== "object") return;
		const r = raw as Record<string, unknown>;
		const field: TaskFieldDef = {
			id: str(r.id)?.trim() || `f-${index}`,
			name: str(r.name) ?? "",
			keys: sanitizeFieldKeys(r.keys),
		};
		if (r.showName === true) field.showName = true;
		if (typeof r.opacity === "number" && Number.isFinite(r.opacity)) {
			field.opacity = Math.max(1, Math.min(100, Math.round(r.opacity)));
		}
		if (
			TASK_FIELD_STYLES.includes(r.display as (typeof TASK_FIELD_STYLES)[number])
		) {
			field.display = r.display as TaskFieldDef["display"];
		}
		out.push(field);
	});
	return out;
}

function sanitizeTaskFilter(value: unknown): TaskFilterConfig | undefined {
	if (!value || typeof value !== "object") return undefined;
	const r = value as Record<string, unknown>;
	const cfg: TaskFilterConfig = {};
	const statuses = strArray(r.statuses);
	if (statuses) cfg.statuses = statuses;
	if (Array.isArray(r.priorities)) {
		cfg.priorities = r.priorities.filter(
			(p): p is (typeof TASK_PRIORITY_LEVELS)[number] =>
				TASK_PRIORITY_LEVELS.includes(
					p as (typeof TASK_PRIORITY_LEVELS)[number],
				),
		);
	}
	if (TASK_DUE_FILTERS.includes(r.due as (typeof TASK_DUE_FILTERS)[number])) {
		cfg.due = r.due as TaskFilterConfig["due"];
	}
	const contexts = strArray(r.contexts);
	if (contexts) cfg.contexts = contexts;
	const projects = strArray(r.projects);
	if (projects) cfg.projects = projects;
	const tags = strArray(r.tags);
	if (tags) cfg.tags = tags;
	const text = str(r.text);
	if (text !== undefined) cfg.text = text;
	return cfg;
}

function sanitizeTasks(r: Record<string, unknown>): TasksConfig {
	const cfg: TasksConfig = {};
	if (
		r.source === "checkbox" ||
		r.source === "tasknotes" ||
		r.source === "kanban" ||
		r.source === "obsidian-tasks"
	) {
		cfg.source = r.source;
	}
	const kanbanFile = str(r.kanbanFile);
	if (kanbanFile !== undefined) cfg.kanbanFile = kanbanFile;
	if (typeof r.kanbanExtended === "boolean")
		cfg.kanbanExtended = r.kanbanExtended;
	if (typeof r.checkboxExtended === "boolean")
		cfg.checkboxExtended = r.checkboxExtended;
	if (typeof r.taskQuickView === "boolean") cfg.taskQuickView = r.taskQuickView;
	const convertNoteFolder = str(r.convertNoteFolder);
	if (convertNoteFolder !== undefined) cfg.convertNoteFolder = convertNoteFolder;
	const convertNoteTemplate = str(r.convertNoteTemplate);
	if (convertNoteTemplate !== undefined)
		cfg.convertNoteTemplate = convertNoteTemplate;
	if (typeof r.convertMetadataToFrontmatter === "boolean") {
		cfg.convertMetadataToFrontmatter = r.convertMetadataToFrontmatter;
	}
	if (typeof r.newTaskAsNote === "boolean") cfg.newTaskAsNote = r.newTaskAsNote;
	const checkboxStatuses = sanitizeCheckboxStatuses(r.checkboxStatuses);
	if (checkboxStatuses) cfg.checkboxStatuses = checkboxStatuses;
	if (TASK_SORT_KEYS.includes(r.sortKey as (typeof TASK_SORT_KEYS)[number])) {
		cfg.sortKey = r.sortKey as TasksConfig["sortKey"];
	}
	if (typeof r.sortReverse === "boolean") cfg.sortReverse = r.sortReverse;
	const sortRules = sanitizeSortRules(r.sortRules);
	if (sortRules) cfg.sortRules = sortRules;
	const kanbanColumnSort = sanitizeKanbanColumnSort(r.kanbanColumnSort);
	if (kanbanColumnSort) cfg.kanbanColumnSort = kanbanColumnSort;
	if (
		r.folderScope === "all" ||
		r.folderScope === "whitelist" ||
		r.folderScope === "blacklist"
	) {
		cfg.folderScope = r.folderScope;
	}
	const folders = strArray(r.folders);
	if (folders) cfg.folders = folders;
	const taskNotesDoneStatuses = strArray(r.taskNotesDoneStatuses);
	if (taskNotesDoneStatuses) cfg.taskNotesDoneStatuses = taskNotesDoneStatuses;
	const taskNotesStatusField = str(r.taskNotesStatusField);
	if (taskNotesStatusField !== undefined) cfg.taskNotesStatusField = taskNotesStatusField;
	const taskNotesDueField = str(r.taskNotesDueField);
	if (taskNotesDueField !== undefined) cfg.taskNotesDueField = taskNotesDueField;
	const taskNotesPriorityField = str(r.taskNotesPriorityField);
	if (taskNotesPriorityField !== undefined)
		cfg.taskNotesPriorityField = taskNotesPriorityField;
	const taskNotesDoneValue = str(r.taskNotesDoneValue);
	if (taskNotesDoneValue !== undefined) cfg.taskNotesDoneValue = taskNotesDoneValue;
	const tasksQuery = str(r.tasksQuery);
	if (tasksQuery !== undefined) cfg.tasksQuery = tasksQuery;
	const tasksPluginNote = str(r.tasksPluginNote);
	if (tasksPluginNote !== undefined) cfg.tasksPluginNote = tasksPluginNote;
	if (typeof r.tasksPluginDailyNote === "boolean")
		cfg.tasksPluginDailyNote = r.tasksPluginDailyNote;
	const taskFilter = sanitizeTaskFilter(r.taskFilter);
	if (taskFilter) cfg.taskFilter = taskFilter;
	const tabRows = sanitizeTaskTabRows(r.tabRows);
	if (tabRows) cfg.tabRows = tabRows;
	if (typeof r.taskFieldsEnabled === "boolean")
		cfg.taskFieldsEnabled = r.taskFieldsEnabled;
	const taskFields = sanitizeTaskFields(r.taskFields);
	if (taskFields) cfg.taskFields = taskFields;
	if (typeof r.showCompleted === "boolean") cfg.showCompleted = r.showCompleted;
	if (typeof r.count === "number") cfg.count = r.count;
	if (r.layout === "list" || r.layout === "kanban" || r.layout === "matrix") cfg.layout = r.layout;
	const matrix = sanitizeTaskMatrix(r.matrix);
	if (matrix) cfg.matrix = matrix;
	const kanbanOrder = strArray(r.kanbanOrder);
	if (kanbanOrder) cfg.kanbanOrder = kanbanOrder;
	const kanbanHidden = strArray(r.kanbanHidden);
	if (kanbanHidden) cfg.kanbanHidden = kanbanHidden;
	const kanbanDoneColumns = strArray(r.kanbanDoneColumns);
	if (kanbanDoneColumns) cfg.kanbanDoneColumns = kanbanDoneColumns;
	return cfg;
}

function sanitizeCalendar(r: Record<string, unknown>): CalendarConfig {
	const cfg: CalendarConfig = {};
	sanitizeCalendarSources(cfg, r);
	if (r.view === "month" || r.view === "agenda") cfg.view = r.view;
	if (typeof r.agendaDays === "number") cfg.agendaDays = clampNum(r.agendaDays, 1, 365, 14);
	if (typeof r.showWeekNumbers === "boolean")
		cfg.showWeekNumbers = r.showWeekNumbers;
	if (typeof r.heatmap === "boolean") cfg.heatmap = r.heatmap;
	if (r.heatmapMetric === "modified" || r.heatmapMetric === "created") {
		cfg.heatmapMetric = r.heatmapMetric;
	}
	if (typeof r.operonTasks === "boolean") cfg.operonTasks = r.operonTasks;
	const operonTaskColor = str(r.operonTaskColor);
	if (operonTaskColor !== undefined) cfg.operonTaskColor = operonTaskColor;
	return cfg;
}

/**
 * Where a calendar-style card gets its events: the ICS feeds, the refresh, the
 * TaskNotes overlay, the chip set and the event-note routing.
 *
 * Shared by the mini calendar and the full Calendar card because they share the
 * config interface, and written out field by field like everything else here —
 * a card that arrives without its feeds is a card that arrives empty, which is
 * what an export is for.
 */
function sanitizeCalendarSources(
	cfg: CalendarSourcesConfig,
	r: Record<string, unknown>,
): void {
	if (Array.isArray(r.sources)) {
		cfg.sources = r.sources
			.map(sanitizeIcsSource)
			.filter((s): s is IcsSource => s !== null);
	}
	if (typeof r.refreshMin === "number" && r.refreshMin >= 0) {
		cfg.refreshMin = clampNum(r.refreshMin, 0, 24 * 60, 0);
	}
	const eventNote = sanitizeEventNote(r.eventNote);
	if (eventNote) cfg.eventNote = eventNote;
	if (typeof r.tasksCardId === "string" && r.tasksCardId) cfg.tasksCardId = r.tasksCardId;
	if (r.tasksCardRange === true) cfg.tasksCardRange = true;
	const taskNotes = sanitizeTaskNotesSource(r.taskNotes);
	if (taskNotes) cfg.taskNotes = taskNotes;
	const chips = sanitizeCalendarChips(r.chips);
	if (chips) cfg.chips = chips;
}

/** One subscribed ICS feed. A source with no URL is nothing, so it is dropped
 * rather than imported as an empty row. */
function sanitizeIcsSource(raw: unknown): IcsSource | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	const url = str(r.url);
	if (url === undefined || url.trim() === "") return null;
	const source: IcsSource = {
		id: str(r.id) ?? `ics-${Math.random().toString(36).slice(2)}`,
		name: str(r.name) ?? "",
		url,
	};
	const color = str(r.color);
	if (color !== undefined) source.color = color;
	if (typeof r.enabled === "boolean") source.enabled = r.enabled;
	return source;
}

const EVENT_FIELDS: readonly EventField[] = [
	"summary",
	"date",
	"start",
	"end",
	"location",
	"description",
	"url",
	"calendar",
];
const EVENT_FIELD_ACTIONS: readonly EventFieldAction[] = ["ignore", "frontmatter", "body"];

/** A note template (src/clip.ts): every field optional, properties kept
 * only when they have a name or a value and a known type. */
function sanitizeClipTemplate(raw: unknown): ClipTemplate | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	const cfg: ClipTemplate = {};
	if (typeof r.enabled === "boolean") cfg.enabled = r.enabled;
	for (const key of ["folder", "name", "body", "template", "linkKey"] as const) {
		const value = str(r[key]);
		if (value !== undefined) cfg[key] = value;
	}
	if (Array.isArray(r.properties)) {
		cfg.properties = r.properties.flatMap((p): ClipProperty[] => {
			if (!p || typeof p !== "object") return [];
			const q = p as Record<string, unknown>;
			const prop: ClipProperty = { name: str(q.name) ?? "", value: str(q.value) ?? "" };
			if (CLIP_PROPERTY_TYPES.includes(q.type as ClipPropertyType) && q.type !== "text") {
				prop.type = q.type as ClipPropertyType;
			}
			return [prop];
		});
	}
	return cfg;
}

function sanitizeEventNote(raw: unknown): EventNoteConfig | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	const cfg: EventNoteConfig = sanitizeClipTemplate(raw) ?? {};
	const filename = str(r.filename);
	if (filename !== undefined) cfg.filename = filename;
	if (Array.isArray(r.fields)) {
		cfg.fields = r.fields
			.map(sanitizeEventNoteField)
			.filter((f): f is EventNoteFieldRule => f !== null);
	}
	return cfg;
}

function sanitizeEventNoteField(raw: unknown): EventNoteFieldRule | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	if (!EVENT_FIELDS.includes(r.field as EventField)) return null;
	if (!EVENT_FIELD_ACTIONS.includes(r.action as EventFieldAction)) return null;
	const rule: EventNoteFieldRule = {
		field: r.field as EventField,
		action: r.action as EventFieldAction,
	};
	const key = str(r.key);
	if (key !== undefined) rule.key = key;
	const format = str(r.format);
	if (format !== undefined) rule.format = format;
	return rule;
}

function sanitizeTaskNotesSource(raw: unknown): TaskNotesSourceConfig | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	const cfg: TaskNotesSourceConfig = {};
	const flags = [
		"enabled",
		"scheduled",
		"due",
		"dateRange",
		"recurring",
		"timeblocks",
		"completed",
		"archived",
		"subscriptions",
		"allowComplete",
	] as const;
	for (const flag of flags) {
		if (typeof r[flag] === "boolean") cfg[flag] = r[flag];
	}
	if (r.colorBy === "status" || r.colorBy === "priority" || r.colorBy === "fixed") {
		cfg.colorBy = r.colorBy;
	}
	for (const key of ["color", "dueColor", "timeblockColor"] as const) {
		const value = str(r[key]);
		if (value !== undefined) cfg[key] = value;
	}
	return cfg;
}

function sanitizeCalendarChips(raw: unknown): CalendarChipConfig | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	const cfg: CalendarChipConfig = {};
	const chips = [
		"time",
		"source",
		"status",
		"priority",
		"due",
		"timeblock",
		"recurring",
	] as const;
	for (const chip of chips) {
		if (typeof r[chip] === "boolean") cfg[chip] = r[chip];
	}
	return cfg;
}

const SCHEDULE_VIEWS: readonly ScheduleView[] = ["month", "week", "day", "list"];

/** The full Calendar card: its views, its grid, and the sources it shares with
 * the mini calendar. Hours and heights are clamped to what the editor allows so
 * an imported card can't draw a grid nothing fits in. */
function sanitizeSchedule(r: Record<string, unknown>): ScheduleConfig {
	const cfg: ScheduleConfig = {};
	sanitizeCalendarSources(cfg, r);
	if (SCHEDULE_VIEWS.includes(r.view as ScheduleView)) cfg.view = r.view as ScheduleView;
	if (Array.isArray(r.views)) {
		const views = r.views.filter((v): v is ScheduleView =>
			SCHEDULE_VIEWS.includes(v as ScheduleView),
		);
		if (views.length) cfg.views = views;
	}
	if (typeof r.hideToolbar === "boolean") cfg.hideToolbar = r.hideToolbar;
	if (typeof r.firstDay === "number") cfg.firstDay = clampNum(r.firstDay, 0, 6, 0);
	if (typeof r.hideWeekends === "boolean") cfg.hideWeekends = r.hideWeekends;
	if (typeof r.weekNumbers === "boolean") cfg.weekNumbers = r.weekNumbers;
	if (typeof r.dayStart === "number") cfg.dayStart = clampNum(r.dayStart, 0, 23, 0);
	if (typeof r.dayEnd === "number") cfg.dayEnd = clampNum(r.dayEnd, 1, 24, 24);
	if (typeof r.hourHeight === "number") cfg.hourHeight = clampNum(r.hourHeight, 12, 240, 44);
	if (r.clock === "12" || r.clock === "24") cfg.clock = r.clock;
	if (typeof r.maxPerDay === "number") cfg.maxPerDay = clampNum(r.maxPerDay, 0, 50, 3);
	if (r.monthStyle === "chips" || r.monthStyle === "dots") cfg.monthStyle = r.monthStyle;
	if (typeof r.listDays === "number") cfg.listDays = clampNum(r.listDays, 1, 365, 14);
	if (typeof r.nowLine === "boolean") cfg.nowLine = r.nowLine;
	if (typeof r.dailyNotes === "boolean") cfg.dailyNotes = r.dailyNotes;
	return cfg;
}

/** Which period a "periodic" card follows. */
function sanitizePeriodic(r: Record<string, unknown>): PeriodicCardConfig {
	const cfg: PeriodicCardConfig = {};
	if (GRANULARITIES.includes(r.granularity as Granularity)) {
		cfg.granularity = r.granularity as Granularity;
	}
	return cfg;
}

/** A Templater tile: the template it runs and where the note it makes lands. */
function sanitizeTemplaterItem(raw: unknown): TemplaterItem | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	const template = str(r.template);
	if (template === undefined) return null;
	const item: TemplaterItem = {
		id: str(r.id) ?? `tpl-${Math.random().toString(36).slice(2)}`,
		label: str(r.label) ?? "",
		icon: str(r.icon) ?? "file-plus",
		template,
	};
	const folder = str(r.folder);
	if (folder !== undefined) item.folder = folder;
	const filename = str(r.filename);
	if (filename !== undefined) item.filename = filename;
	if (typeof r.open === "boolean") item.open = r.open;
	readTileGeometry(item, r);
	return item;
}

function sanitizeTemplater(r: Record<string, unknown>): TemplaterConfig {
	const cfg: TemplaterConfig = {};
	if (Array.isArray(r.items)) {
		cfg.items = r.items
			.map(sanitizeTemplaterItem)
			.filter((i): i is TemplaterItem => i !== null);
	}
	return cfg;
}

/** The in-card search field. `hiddenFilters` is checked against the real
 * file-type groups so a stale or invented id can't hide a chip nothing can
 * bring back. */
function sanitizeSearchBar(r: Record<string, unknown>): SearchBarConfig {
	const cfg: SearchBarConfig = {};
	if (typeof r.filters === "boolean") cfg.filters = r.filters;
	const hidden = sanitizeFileTypeGroups(r.hiddenFilters);
	if (hidden) cfg.hiddenFilters = hidden;
	if (typeof r.strictFilters === "boolean") cfg.strictFilters = r.strictFilters;
	const hiddenInstant = sanitizeInstantFeatures(r.hiddenInstantAnswers);
	if (hiddenInstant?.length) cfg.hiddenInstantAnswers = hiddenInstant;
	const placeholder = str(r.placeholder);
	if (placeholder !== undefined) cfg.placeholder = placeholder;
	if (r.button === "none" || r.button === "newNote" || r.button === "searchOnline") {
		cfg.button = r.button;
	}
	if (typeof r.seamless === "boolean") cfg.seamless = r.seamless;
	return cfg;
}

/** Instant-answer feature ids that actually exist, deduplicated, in the order
 * given; undefined when the value isn't a list at all. */
function sanitizeInstantFeatures(value: unknown): string[] | undefined {
	if (!Array.isArray(value)) return undefined;
	return [...new Set(value.filter(isInstantFeature))];
}

/** File-type group ids that actually exist, in the order given. */
function sanitizeFileTypeGroups(value: unknown): string[] | undefined {
	if (!Array.isArray(value)) return undefined;
	const known = new Set(FILE_TYPE_GROUPS.map((g) => g.id));
	return value.filter((v): v is string => typeof v === "string" && known.has(v));
}

function sanitizeStatsQuery(raw: unknown): StatsQuery | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	const query = str(r.query);
	if (query === undefined) return null;
	const stat: StatsQuery = {
		id: str(r.id) ?? `stat-${Math.random().toString(36).slice(2)}`,
		query,
	};
	const label = str(r.label);
	if (label !== undefined) stat.label = label;
	const icon = str(r.icon);
	if (icon !== undefined) stat.icon = icon;
	return stat;
}

function sanitizeStats(r: Record<string, unknown>): StatsConfig {
	const cfg: StatsConfig = {};
	if (typeof r.advanced === "boolean") cfg.advanced = r.advanced;
	if (Array.isArray(r.builtins)) {
		cfg.builtins = r.builtins.filter((v): v is StatId =>
			ALL_STATS.includes(v as StatId),
		);
	}
	const attachmentTypes = sanitizeFileTypeGroups(r.attachmentTypes);
	if (attachmentTypes) cfg.attachmentTypes = attachmentTypes;
	if (Array.isArray(r.queries)) {
		cfg.queries = r.queries
			.map(sanitizeStatsQuery)
			.filter((q): q is StatsQuery => q !== null);
	}
	return cfg;
}

const WEATHER_STYLES: readonly WeatherStyle[] = [
	"minimal",
	"compact",
	"detailed",
	"forecast",
	"artistic",
	"moon",
	"daylight",
];

/** The place a weather card is set to. Coordinates are the whole value here, so
 * a place without a usable pair is no place at all. */
function sanitizeWeatherPlace(raw: unknown): WeatherPlace | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	if (typeof r.lat !== "number" || !Number.isFinite(r.lat)) return undefined;
	if (typeof r.lon !== "number" || !Number.isFinite(r.lon)) return undefined;
	const place: WeatherPlace = {
		name: str(r.name) ?? "",
		lat: clampFloat(r.lat, -90, 90, 0),
		lon: clampFloat(r.lon, -180, 180, 0),
	};
	const region = str(r.region);
	if (region !== undefined) place.region = region;
	const timezone = str(r.timezone);
	if (timezone !== undefined) place.timezone = timezone;
	return place;
}

function sanitizeWeather(r: Record<string, unknown>): WeatherConfig {
	const cfg: WeatherConfig = {};
	const place = sanitizeWeatherPlace(r.place);
	if (place) cfg.place = place;
	if (WEATHER_STYLES.includes(r.style as WeatherStyle)) cfg.style = r.style as WeatherStyle;
	if (r.tempUnit === "c" || r.tempUnit === "f") cfg.tempUnit = r.tempUnit;
	if (r.windUnit === "kmh" || r.windUnit === "ms" || r.windUnit === "mph" || r.windUnit === "kn") {
		cfg.windUnit = r.windUnit;
	}
	if (r.precipUnit === "mm" || r.precipUnit === "inch") {
		cfg.precipUnit = r.precipUnit;
	}
	if (r.hourFormat === "auto" || r.hourFormat === "12" || r.hourFormat === "24") {
		cfg.hourFormat = r.hourFormat;
	}
	const flags = [
		"showLocation",
		"showCondition",
		"showFeelsLike",
		"showHighLow",
		"showHumidity",
		"showWind",
		"showPrecip",
		"showUv",
		"showPressure",
		"showSun",
		"showUpdated",
		"animate",
	] as const;
	for (const flag of flags) {
		if (typeof r[flag] === "boolean") cfg[flag] = r[flag];
	}
	if (r.moonLayout === "full" || r.moonLayout === "clean") cfg.moonLayout = r.moonLayout;
	if (r.design === "classic" || r.design === "expressive") cfg.design = r.design;
	if (typeof r.hourlyCount === "number") cfg.hourlyCount = clampNum(r.hourlyCount, 0, 48, 6);
	if (typeof r.dailyCount === "number") cfg.dailyCount = clampNum(r.dailyCount, 0, 16, 4);
	if (typeof r.refreshMin === "number") cfg.refreshMin = clampNum(r.refreshMin, 0, 24 * 60, 30);
	return cfg;
}

const MARKET_STYLES: readonly MarketStyle[] = [
	"minimal",
	"spotlight",
	"chart",
	"list",
	"tiles",
	"ticker",
	"portfolio",
	"lookup",
];
const MARKET_PROVIDERS: readonly MarketProviderId[] = ["yahoo", "tencent", "eastmoney", "coingecko", "frankfurter"];
const MARKET_RANGES: readonly MarketRange[] = ["1d", "5d", "1mo", "6mo", "1y", "5y"];
/** More than any board could draw; a bound on what an import can hand us. */
const MARKET_ITEMS_MAX = 200;

/** One instrument: a symbol is the whole of it, the rest is optional. A
 * holding is a finite number or nothing. */
function sanitizeMarketItem(raw: unknown): MarketItem | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	const symbol = str(r.symbol)?.trim().slice(0, 64);
	if (!symbol) return undefined;
	const item: MarketItem = { symbol };
	if (MARKET_PROVIDERS.includes(r.provider as MarketProviderId)) item.provider = r.provider as MarketProviderId;
	const name = str(r.name)?.slice(0, 200);
	if (name) item.name = name;
	if (typeof r.quantity === "number" && Number.isFinite(r.quantity)) item.quantity = r.quantity;
	if (typeof r.cost === "number" && Number.isFinite(r.cost)) item.cost = r.cost;
	return item;
}

function sanitizeMarket(r: Record<string, unknown>): MarketConfig {
	const cfg: MarketConfig = {};
	if (Array.isArray(r.items)) {
		cfg.items = r.items
			.slice(0, MARKET_ITEMS_MAX)
			.map(sanitizeMarketItem)
			.filter((item): item is MarketItem => item !== undefined);
	}
	if (MARKET_STYLES.includes(r.style as MarketStyle)) cfg.style = r.style as MarketStyle;
	if (r.design === "classic" || r.design === "expressive") cfg.design = r.design;
	if (r.upColor === "green" || r.upColor === "red") cfg.upColor = r.upColor;
	if (MARKET_RANGES.includes(r.range as MarketRange)) cfg.range = r.range as MarketRange;
	if (r.change === "percent" || r.change === "absolute" || r.change === "both") cfg.change = r.change;
	const flags = ["showName", "showSparkline", "showStats", "showMarketState", "showUpdated", "animate"] as const;
	for (const flag of flags) {
		if (typeof r[flag] === "boolean") cfg[flag] = r[flag];
	}
	const base = str(r.baseCurrency)?.trim().toLowerCase();
	if (base && /^[a-z]{3}$/.test(base)) cfg.baseCurrency = base;
	if (typeof r.refreshMin === "number") cfg.refreshMin = clampNum(r.refreshMin, 0, 24 * 60, 5);
	return cfg;
}

/** A pet card, its palette and the thresholds that decide its mood.
 * `lastPlayedAt` is the card's own working state and is deliberately not
 * carried: an imported pet starts from the vault it landed in, not from the
 * last time someone else patted it. */
function sanitizePet(r: Record<string, unknown>): PetConfig {
	const cfg: PetConfig = {};
	if (PET_SPECIES.includes(r.species as PetSpecies)) cfg.species = r.species as PetSpecies;
	const name = str(r.name);
	if (name !== undefined) cfg.name = name;
	const bodyColor = str(r.bodyColor);
	if (bodyColor !== undefined) cfg.bodyColor = bodyColor;
	const accentColor = str(r.accentColor);
	if (accentColor !== undefined) cfg.accentColor = accentColor;
	if (r.metric === "modified" || r.metric === "created") cfg.metric = r.metric;
	if (typeof r.dailyGoal === "number") cfg.dailyGoal = clampNum(r.dailyGoal, 1, 999, 3);
	if (typeof r.excitedAt === "number") cfg.excitedAt = clampNum(r.excitedAt, 1, 999, 6);
	if (typeof r.contentAt === "number") cfg.contentAt = clampNum(r.contentAt, 1, 999, 1);
	if (typeof r.sleepyAfterMin === "number") {
		cfg.sleepyAfterMin = clampNum(r.sleepyAfterMin, 1, 60 * 24 * 7, 360);
	}
	if (typeof r.pettedForMin === "number") {
		cfg.pettedForMin = clampNum(r.pettedForMin, 1, 60 * 24, 30);
	}
	if (r.eyesFollow === "off" || r.eyesFollow === "card" || r.eyesFollow === "board") {
		cfg.eyesFollow = r.eyesFollow;
	}
	if (r.nightSleep === "off" || r.nightSleep === "quiet" || r.nightSleep === "always") {
		cfg.nightSleep = r.nightSleep;
	}
	if (typeof r.nightFrom === "number") cfg.nightFrom = clampNum(r.nightFrom, 0, 23, 23);
	if (typeof r.nightTo === "number") cfg.nightTo = clampNum(r.nightTo, 0, 23, 7);
	if (r.size === "sm" || r.size === "md" || r.size === "lg") cfg.size = r.size;
	if (typeof r.showName === "boolean") cfg.showName = r.showName;
	if (typeof r.showMood === "boolean") cfg.showMood = r.showMood;
	if (typeof r.showActivity === "boolean") cfg.showActivity = r.showActivity;
	return cfg;
}

const OPERON_VIEWS = ["list", "board", "agenda", "timer"] as const;
const OPERON_SCOPES = ["query", "normal", "overdue", "happens-today", "recent"] as const;
const OPERON_CHECKBOX_STATES = ["open", "done", "cancelled"] as const;

/**
 * Operon card config. Everything here is either a fixed enum or a list of
 * Operon's own ids, so the whitelist copies ids through verbatim without
 * checking them against a taxonomy: an imported layout may well land in a vault
 * whose Operon is configured differently, and the card already falls back to
 * showing an id it can't resolve rather than dropping the filter silently.
 */
function sanitizeOperon(r: Record<string, unknown>): OperonConfig {
	const cfg: OperonConfig = {};
	if (OPERON_VIEWS.includes(r.view as (typeof OPERON_VIEWS)[number])) {
		cfg.view = r.view as OperonConfig["view"];
	}
	if (OPERON_SCOPES.includes(r.scope as (typeof OPERON_SCOPES)[number])) {
		cfg.scope = r.scope as OperonConfig["scope"];
	}
	const pipelineIds = strArray(r.pipelineIds);
	if (pipelineIds?.length) cfg.pipelineIds = pipelineIds;
	const statusIds = strArray(r.statusIds);
	if (statusIds?.length) cfg.statusIds = statusIds;
	const priorityIds = strArray(r.priorityIds);
	if (priorityIds?.length) cfg.priorityIds = priorityIds;
	const boardOrder = strArray(r.boardOrder);
	if (boardOrder?.length) cfg.boardOrder = boardOrder;
	const boardHidden = strArray(r.boardHidden);
	if (boardHidden?.length) cfg.boardHidden = boardHidden;
	const checkbox = strArray(r.checkbox)?.filter((v): v is (typeof OPERON_CHECKBOX_STATES)[number] =>
		OPERON_CHECKBOX_STATES.includes(v as (typeof OPERON_CHECKBOX_STATES)[number]),
	);
	if (checkbox?.length) cfg.checkbox = checkbox;
	const filePath = str(r.filePath);
	if (filePath !== undefined) cfg.filePath = filePath;
	const text = str(r.text);
	if (text !== undefined) cfg.text = text;
	if (typeof r.agendaDays === "number") cfg.agendaDays = r.agendaDays;
	if (typeof r.count === "number") cfg.count = r.count;
	if (TASK_SORT_KEYS.includes(r.sortKey as (typeof TASK_SORT_KEYS)[number])) {
		cfg.sortKey = r.sortKey as OperonConfig["sortKey"];
	}
	if (typeof r.sortReverse === "boolean") cfg.sortReverse = r.sortReverse;
	if (r.createAs === "inline" || r.createAs === "file") cfg.createAs = r.createAs;
	for (const key of [
		"showDue",
		"showPriority",
		"showStatus",
		"showRecurrence",
		"showTracker",
		"showPinned",
		"showFile",
	] as const) {
		if (typeof r[key] === "boolean") cfg[key] = r[key];
	}
	return cfg;
}

function sanitizeFolder(r: Record<string, unknown>): FolderCardConfig {
	const cfg: FolderCardConfig = {};
	const path = str(r.path);
	if (path !== undefined) cfg.path = path;
	const sort = asFolderSort(r.sort);
	if (sort !== undefined) cfg.sort = sort;
	if (r.show === "all" || r.show === "folders" || r.show === "files") cfg.show = r.show;
	if (typeof r.count === "number") cfg.count = r.count;
	if (r.view === "list" || r.view === "tiles") cfg.view = r.view;
	if (typeof r.counts === "boolean") cfg.counts = r.counts;
	if (typeof r.browse === "boolean") cfg.browse = r.browse;
	if (r.navigate === "card" || r.navigate === "explorer") cfg.navigate = r.navigate;
	if (r.browseIn === "tab") cfg.browseIn = "tab";
	if (r.browserView === "list" || r.browserView === "tiles") cfg.browserView = r.browserView;
	if (typeof r.preview === "boolean") cfg.preview = r.preview;
	if (typeof r.images === "boolean") cfg.images = r.images;
	if (typeof r.previewSize === "number" && Number.isFinite(r.previewSize)) {
		cfg.previewSize = previewSize(r.previewSize);
	}
	return cfg;
}

function sanitizeSavedSearch(r: Record<string, unknown>): SavedSearchConfig {
	const cfg: SavedSearchConfig = {};
	const query = str(r.query);
	if (query !== undefined) cfg.query = query;
	if (typeof r.count === "number") cfg.count = r.count;
	if (r.view === "list" || r.view === "tiles") cfg.view = r.view;
	return cfg;
}

function sanitizeHeatmap(r: Record<string, unknown>): HeatmapConfig {
	const cfg: HeatmapConfig = {};
	if (r.metric === "modified" || r.metric === "created") cfg.metric = r.metric;
	if (typeof r.weeks === "number") cfg.weeks = r.weeks;
	const color = str(r.color);
	if (color !== undefined) cfg.color = color;
	return cfg;
}

function sanitizeCalculator(r: Record<string, unknown>): CalculatorConfig {
	const cfg: CalculatorConfig = {};
	if (r.angleUnit === "deg" || r.angleUnit === "rad")
		cfg.angleUnit = r.angleUnit;
	if (r.keypad === "basic" || r.keypad === "scientific" || r.keypad === "none")
		cfg.keypad = r.keypad;
	if (r.decimalSeparator === "," || r.decimalSeparator === ".")
		cfg.decimalSeparator = r.decimalSeparator;
	const lastInput = str(r.lastInput);
	if (lastInput !== undefined) cfg.lastInput = lastInput;
	return cfg;
}

function sanitizeRssSource(raw: unknown): RssSource | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	const url = str(r.url);
	if (url === undefined) return null;
	return {
		id: str(r.id) ?? `rss-${Math.random().toString(36).slice(2)}`,
		name: str(r.name) ?? "",
		url,
	};
}

function sanitizeRss(r: Record<string, unknown>): RssConfig {
	const cfg: RssConfig = {};
	if (Array.isArray(r.sources)) {
		cfg.sources = r.sources
			.map(sanitizeRssSource)
			.filter((s): s is RssSource => s !== null);
	}
	if (r.layout === "list" || r.layout === "cards" || r.layout === "compact") {
		cfg.layout = r.layout;
	}
	if (typeof r.refreshMin === "number" && r.refreshMin >= 0) {
		cfg.refreshMin = r.refreshMin;
	}
	if (typeof r.itemLimit === "number" && r.itemLimit > 0) {
		cfg.itemLimit = r.itemLimit;
	}
	if (typeof r.showImages === "boolean") cfg.showImages = r.showImages;
	if (typeof r.showExcerpt === "boolean") cfg.showExcerpt = r.showExcerpt;
	if (typeof r.showDate === "boolean") cfg.showDate = r.showDate;
	if (typeof r.mergeAll === "boolean") cfg.mergeAll = r.mergeAll;
	if (r.openIn === "browser" || r.openIn === "dialog" || r.openIn === "tab") cfg.openIn = r.openIn;
	if (r.readerImages === "ask" || r.readerImages === "always" || r.readerImages === "never") {
		cfg.readerImages = r.readerImages;
	}
	if (typeof r.unreadOnly === "boolean") cfg.unreadOnly = r.unreadOnly;
	const note = sanitizeClipTemplate(r.note);
	if (note) cfg.note = note;
	return cfg;
}

function sanitizeSlide(raw: unknown): SlideshowSlide | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	const path = str(r.path);
	if (path === undefined) return null;
	const slide: SlideshowSlide = {
		id: str(r.id) ?? `slide-${Math.random().toString(36).slice(2)}`,
		path,
	};
	const caption = str(r.caption);
	if (caption !== undefined) slide.caption = caption;
	return slide;
}

/** Allowlist an imported music card configuration. Same stance as the slideshow
 * allowlist beside it: unknown keys are dropped, an unknown source or motif falls
 * back to the card's own default, and a track list that sanitizes down to nothing
 * is dropped entirely so the card isn't left pointing at an empty list. */
function sanitizeMusic(r: Record<string, unknown>): MusicConfig {
	const cfg: MusicConfig = {};
	if (MUSIC_SOURCES.includes(r.source as MusicSource)) cfg.source = r.source as MusicSource;
	const folder = str(r.folder);
	if (folder !== undefined) cfg.folder = folder;
	if (typeof r.includeSubfolders === "boolean") cfg.includeSubfolders = r.includeSubfolders;
	if (typeof r.albums === "boolean") cfg.albums = r.albums;
	if (Array.isArray(r.tracks)) {
		const tracks = r.tracks.filter(
			(entry): entry is string => typeof entry === "string" && entry !== "",
		);
		if (tracks.length > 0) cfg.tracks = tracks;
	}
	if (typeof r.showQueue === "boolean") cfg.showQueue = r.showQueue;
	if (MUSIC_LOOKS.includes(r.look as MusicLook)) cfg.look = r.look as MusicLook;
	return cfg;
}

/** Allowlist and clamp an imported slideshow card configuration. The numeric
 * fields are clamped to the same bounds the card itself enforces, so an imported
 * layout can't schedule a runaway timer or a minute-long transition. */
function sanitizeSlideshow(r: Record<string, unknown>): SlideshowConfig {
	const cfg: SlideshowConfig = {};
	if (r.source === "folder") cfg.source = "folder";
	if (r.source === "notes") cfg.source = "notes";
	if (Array.isArray(r.slides)) {
		cfg.slides = r.slides
			.map(sanitizeSlide)
			.filter((s): s is SlideshowSlide => s !== null);
	}
	const folder = str(r.folder);
	if (folder !== undefined) cfg.folder = folder;
	if (typeof r.includeSubfolders === "boolean") cfg.includeSubfolders = r.includeSubfolders;
	if (SLIDESHOW_ORDERS.includes(r.order as SlideshowOrder)) {
		cfg.order = r.order as SlideshowOrder;
	}
	if (SLIDESHOW_ADVANCES.includes(r.advance as SlideshowAdvance)) {
		cfg.advance = r.advance as SlideshowAdvance;
	}
	if (typeof r.intervalSec === "number" && Number.isFinite(r.intervalSec)) {
		cfg.intervalSec = clampNum(r.intervalSec, 0, SLIDESHOW_MAX_INTERVAL_SEC, 0);
	}
	if (typeof r.dayCount === "number" && Number.isFinite(r.dayCount)) {
		cfg.dayCount = clampNum(r.dayCount, 1, SLIDESHOW_MAX_DAY_COUNT, 0);
	}
	if (SLIDESHOW_TRANSITIONS.includes(r.transition as SlideshowTransition)) {
		cfg.transition = r.transition as SlideshowTransition;
	}
	if (typeof r.transitionMs === "number" && Number.isFinite(r.transitionMs)) {
		cfg.transitionMs = clampNum(r.transitionMs, 0, SLIDESHOW_MAX_TRANSITION_MS, 0);
	}
	if (typeof r.kenBurns === "boolean") cfg.kenBurns = r.kenBurns;
	if (r.fit === "contain" || r.fit === "cover") cfg.fit = r.fit;
	if (typeof r.controls === "boolean") cfg.controls = r.controls;
	if (typeof r.showCaption === "boolean") cfg.showCaption = r.showCaption;
	if (typeof r.pauseOnHover === "boolean") cfg.pauseOnHover = r.pauseOnHover;
	return cfg;
}

const JIRA_CONTROLS: JiraControl[] = [
	"status",
	"assignee",
	"priority",
	"issueType",
	"sprint",
	"fixVersion",
];

/** Allowlist and clamp an imported Jira card configuration. */
export function sanitizeJira(raw: unknown): JiraConfig {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
	const r = raw as Record<string, unknown>;
	const cfg: JiraConfig = {};
	const host = str(r.host)?.trim().replace(/\/+$/, "");
	if (host !== undefined) cfg.host = host;
	const pat = str(r.pat);
	if (pat !== undefined) cfg.pat = pat;
	const apiBasePath = str(r.apiBasePath);
	if (apiBasePath !== undefined) cfg.apiBasePath = apiBasePath;
	const filterId = str(r.filterId);
	if (filterId !== undefined) cfg.filterId = filterId;
	const filterName = str(r.filterName);
	if (filterName !== undefined) cfg.filterName = filterName;
	if (Array.isArray(r.controls)) {
		cfg.controls = r.controls.filter(
			(control): control is JiraControl =>
				typeof control === "string" &&
				JIRA_CONTROLS.includes(control as JiraControl),
		);
	}
	if (r.selections && typeof r.selections === "object" && !Array.isArray(r.selections)) {
		const rawSelections = r.selections as Record<string, unknown>;
		cfg.selections = {};
		for (const control of JIRA_CONTROLS) {
			const values = rawSelections[control];
			if (!Array.isArray(values)) continue;
			cfg.selections[control] = values.filter(
				(value): value is string => typeof value === "string",
			);
		}
	}
	if (typeof r.maxResults === "number" && Number.isFinite(r.maxResults)) {
		cfg.maxResults = Math.max(1, Math.min(200, Math.round(r.maxResults)));
	}
	if (typeof r.refreshMin === "number" && Number.isFinite(r.refreshMin)) {
		cfg.refreshMin = Math.max(0, Math.min(1440, Math.round(r.refreshMin)));
	}
	if (typeof r.cacheMin === "number" && Number.isFinite(r.cacheMin)) {
		cfg.cacheMin = Math.max(0, Math.min(1440, Math.round(r.cacheMin)));
	}
	return cfg;
}

function sanitizeDataview(r: Record<string, unknown>): DataviewConfig {
	const cfg: DataviewConfig = {};
	const query = str(r.query);
	if (query !== undefined) cfg.query = query;
	if (r.language === "dql" || r.language === "js") cfg.language = r.language;
	if (Array.isArray(r.columnWidths)) {
		cfg.columnWidths = r.columnWidths.filter(
			(w): w is number => typeof w === "number" && Number.isFinite(w),
		);
	}
	return cfg;
}

function sanitizeDatacore(r: Record<string, unknown>): DatacoreConfig {
	const cfg: DatacoreConfig = {};
	const query = str(r.query);
	if (query !== undefined) cfg.query = query;
	if (DATACORE_LANGUAGES.includes(r.language as DatacoreLanguage)) {
		cfg.language = r.language as DatacoreLanguage;
	}
	if (typeof r.pageSize === "number" && Number.isFinite(r.pageSize)) {
		cfg.pageSize = Math.max(0, Math.min(100, Math.round(r.pageSize)));
	}
	return cfg;
}

/** An imported Git card. The section and action lists are run through the same
 * normalizers the card uses, so an unknown id from a newer Hearth (or a hand
 * edit) is dropped rather than rendered as a dead button. */
function sanitizeGit(r: Record<string, unknown>): GitConfig {
	const cfg: GitConfig = {};
	if (Array.isArray(r.sections)) {
		cfg.sections = gitSections(r.sections.filter((v): v is string => typeof v === "string"));
	}
	if (Array.isArray(r.actions)) {
		cfg.actions = gitActions(r.actions.filter((v): v is string => typeof v === "string"));
	}
	if (GIT_ACTION_STYLES.includes(r.actionStyle as GitActionStyle)) {
		cfg.actionStyle = r.actionStyle as GitActionStyle;
	}
	if (GIT_COMMIT_SCOPES.includes(r.commitScope as GitCommitScope)) {
		cfg.commitScope = r.commitScope as GitCommitScope;
	}
	if (typeof r.changeLimit === "number" && Number.isFinite(r.changeLimit)) {
		cfg.changeLimit = Math.max(0, Math.min(50, Math.round(r.changeLimit)));
	}
	if (typeof r.logLimit === "number" && Number.isFinite(r.logLimit)) {
		cfg.logLimit = Math.max(1, Math.min(25, Math.round(r.logLimit)));
	}
	if (typeof r.refreshMin === "number" && Number.isFinite(r.refreshMin)) {
		cfg.refreshMin = Math.max(0, Math.min(180, Math.round(r.refreshMin)));
	}
	const message = str(r.commitMessage);
	if (message !== undefined) cfg.commitMessage = message;
	if (typeof r.showPaths === "boolean") cfg.showPaths = r.showPaths;
	if (typeof r.askForMessage === "boolean") cfg.askForMessage = r.askForMessage;
	if (typeof r.skipConfirm === "boolean") cfg.skipConfirm = r.skipConfirm;
	return cfg;
}

function sanitizeLeafView(r: Record<string, unknown>): LeafViewConfig {
	const cfg: LeafViewConfig = {};
	const viewType = str(r.viewType);
	if (viewType !== undefined) cfg.viewType = viewType;
	const file = str(r.file);
	if (file !== undefined) cfg.file = file;
	if (typeof r.hideHeader === "boolean") cfg.hideHeader = r.hideHeader;
	return cfg;
}

/** TaskChute card config: the three view ids are a closed set, and anything
 * else falls back to the task list at render time. */
function sanitizeTaskChute(r: Record<string, unknown>): TaskChuteConfig {
	const cfg: TaskChuteConfig = {};
	if (r.view === "tasks" || r.view === "overview" || r.view === "heatmap") {
		cfg.view = r.view;
	}
	return cfg;
}

function sanitizeBackground(raw: unknown): BackgroundConfig | undefined {
	if (!raw || typeof raw !== "object") return undefined;
	const r = raw as Record<string, unknown>;
	const kinds: BackgroundKind[] = ["none", "default", "harbour", "color", "image", "url", "video", "weather"];
	// "hdefault" is what the board settings once stored for "Hearth default" —
	// the dropdown's key for it rather than the kind — so read it as that.
	const kind = r.kind === "hdefault" ? "default" : r.kind;
	if (!kinds.includes(kind as BackgroundKind)) return undefined;
	return {
		kind: kind as BackgroundKind,
		value: str(r.value) ?? "",
		opacity: Math.max(0, Math.min(1, num(r.opacity, 0.15))),
		blur: Math.max(0, Math.min(40, num(r.blur, 0))),
	};
}

/** Read a board's banner overrides off an imported dashboard. Each stays absent
 * when the file has nothing for it, so an imported board falls back to the
 * global setting exactly as an unset override should. */
function applyBannerOverrides(dash: Dashboard, r: Record<string, unknown>): void {
	if (r.backgroundLayout === "banner" || r.backgroundLayout === "full") {
		dash.backgroundLayout = r.backgroundLayout;
	}
	if (typeof r.bannerHeight === "number") {
		dash.bannerHeight = clampBannerHeight(r.bannerHeight);
	}
	if (typeof r.bannerFade === "boolean") dash.bannerFade = r.bannerFade;
	if (typeof r.bannerFullWidth === "boolean") {
		dash.bannerFullWidth = r.bannerFullWidth;
	}
}

export function sanitizeDashboard(
	raw: unknown,
	s: HomeSettings,
	index: number,
	/** The export's vault-wide keys, so a board that overrode only one half of
	 * the pre-2.2.0 `logo`/`logoIcon` pair folds against the same fallback the
	 * settings migration uses (#252). Empty for a layout-only export, which
	 * carries no vault-wide header fields at all. */
	globals: Record<string, unknown> = {},
): Dashboard | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	const cards = Array.isArray(r.cards)
		? r.cards
				.map((c, i) => sanitizeCard(c, i))
				.filter((c): c is DashboardCard => c !== null)
		: [];
	const dash: Dashboard = {
		id: str(r.id) ?? newDashboardId(),
		name: str(r.name) ?? `Dashboard ${index + 1}`,
		cards,
	};
	const icon = str(r.icon);
	if (icon !== undefined && icon.trim()) dash.icon = icon;
	const iconLucide = str(r.iconLucide);
	if (iconLucide !== undefined && iconLucide.trim())
		dash.iconLucide = iconLucide;
	if (typeof r.gridColumns === "number") {
		dash.gridColumns = clampNum(
			r.gridColumns,
			RANGE.gridColumns.min,
			RANGE.gridColumns.max,
			s.gridColumns,
		);
	}
	if (typeof r.rowHeight === "number") {
		dash.rowHeight = clampNum(
			r.rowHeight,
			RANGE.rowHeight.min,
			RANGE.rowHeight.max,
			s.rowHeight,
		);
	}
	if (typeof r.fitToPage === "boolean") dash.fitToPage = r.fitToPage;
	if (typeof r.showSearch === "boolean") dash.showSearch = r.showSearch;
	if (BOARD_DENSITIES.includes(r.density as BoardDensity)) {
		dash.density = r.density as BoardDensity;
	} else if (typeof r.compact === "boolean") {
		// Pre-3.7 boards (and packages published then) stored the spacing as a
		// single boolean; fold it so an imported board keeps its look.
		dash.density = r.compact ? "compact" : "roomy";
	}
	// The chrome/search overrides. Each is read only when it type-checks, so a
	// board that carries none keeps following the importing vault — the same
	// contract the sliders above have. See the resolver block in types.ts.
	const searchPlaceholder = str(r.searchPlaceholder);
	if (searchPlaceholder !== undefined) dash.searchPlaceholder = searchPlaceholder;
	if (typeof r.showNewNoteButton === "boolean")
		dash.showNewNoteButton = r.showNewNoteButton;
	if (r.newNoteButtonMode === "newNote" || r.newNoteButtonMode === "searchOnline")
		dash.newNoteButtonMode = r.newNoteButtonMode;
	const newNoteButtonLabel = str(r.newNoteButtonLabel);
	if (newNoteButtonLabel !== undefined) dash.newNoteButtonLabel = newNoteButtonLabel;
	if (Array.isArray(r.hiddenFilters)) {
		dash.hiddenFilters = r.hiddenFilters.filter(
			(id): id is string => typeof id === "string",
		);
	}
	if (typeof r.strictFilters === "boolean") dash.strictFilters = r.strictFilters;
	const hiddenInstant = sanitizeInstantFeatures(r.hiddenInstantAnswers);
	if (hiddenInstant?.length) dash.hiddenInstantAnswers = hiddenInstant;
	if (typeof r.stackOnNarrow === "boolean") dash.stackOnNarrow = r.stackOnNarrow;
	if (typeof r.narrowWidth === "number") {
		dash.narrowWidth = clampNum(
			r.narrowWidth,
			RANGE.narrowWidth.min,
			RANGE.narrowWidth.max,
			s.narrowWidth,
		);
	}
	if (r.arrangeButtonVisibility === "always" || r.arrangeButtonVisibility === "hover")
		dash.arrangeButtonVisibility = r.arrangeButtonVisibility;
	if (
		r.dashboardSwitcherVisibility === "always" ||
		r.dashboardSwitcherVisibility === "hover"
	) {
		dash.dashboardSwitcherVisibility = r.dashboardSwitcherVisibility;
	}
	if (typeof r.backgroundSkyAnimate === "boolean")
		dash.backgroundSkyAnimate = r.backgroundSkyAnimate;
	if (r.backgroundSkyDesign === "classic" || r.backgroundSkyDesign === "expressive")
		dash.backgroundSkyDesign = r.backgroundSkyDesign;
	if (r.cardDesign === "classic" || r.cardDesign === "expressive") dash.cardDesign = r.cardDesign;
	// Only "plugin" is carried: anything else — including a mode from a newer
	// Hearth this build can't render — is left off, so the board imports as the
	// cards board it also is. Its `cards` came through above either way.
	if (r.mode === "plugin") dash.mode = "plugin";
	const rawPluginView = r.pluginView;
	if (rawPluginView && typeof rawPluginView === "object") {
		const pv = rawPluginView as Record<string, unknown>;
		const plugin: NonNullable<Dashboard["pluginView"]> = {};
		const viewType = str(pv.viewType);
		if (viewType !== undefined && viewType.trim()) plugin.viewType = viewType.trim();
		// The view a board hosts is portable; the file it opens is a path into
		// *this* vault, which may hold nothing of the sort. It is kept anyway
		// (dropping it silently would be worse than a board that says which file
		// it wants) — the board reports a missing file rather than breaking.
		const file = str(pv.file);
		if (file !== undefined && file.trim()) plugin.file = file.trim();
		if (typeof pv.hideHeader === "boolean") plugin.hideHeader = pv.hideHeader;
		if (typeof pv.keepMounted === "boolean") plugin.keepMounted = pv.keepMounted;
		if (typeof pv.focusable === "boolean") plugin.focusable = pv.focusable;
		if (Object.keys(plugin).length > 0) dash.pluginView = plugin;
	}
	// Held to the shape an export writes, since it is matched against boards
	// already in this vault. See `Dashboard.sourceId`.
	const sourceId = str(r.sourceId)?.trim();
	if (sourceId && /^[A-Za-z0-9_-]{1,64}$/.test(sourceId)) dash.sourceId = sourceId;
	const linkedWorkspace = str(r.linkedWorkspace);
	if (linkedWorkspace !== undefined && linkedWorkspace.trim())
		dash.linkedWorkspace = linkedWorkspace;
	const rawHeader = r.header;
	if (rawHeader && typeof rawHeader === "object") {
		const h = rawHeader as Record<string, unknown>;
		const header: NonNullable<Dashboard["header"]> = {};
		if (typeof h.showTitle === "boolean") header.showTitle = h.showTitle;
		const title = str(h.title);
		if (title !== undefined) header.title = title;
		// Kept even when empty: an empty override is a board that deliberately
		// wears the Hearth crystal, which is not the same as no override. An
		// export taken before 2.2.0 carries the old `logo`/`logoIcon` pair
		// instead, folded here the same way the settings migration folds it.
		const hadLegacy = typeof h.logo === "string" || typeof h.logoIcon === "string";
		const titleIcon =
			str(h.titleIcon) ?? (hadLegacy ? legacyTitleIcon(h, globals) : undefined);
		if (titleIcon !== undefined) header.titleIcon = titleIcon.trim();
		if (
			h.themeColorTarget === "none" ||
			h.themeColorTarget === "icon" ||
			h.themeColorTarget === "title" ||
			h.themeColorTarget === "both"
		) {
			header.themeColorTarget = h.themeColorTarget;
		}
		if (h.align === "left" || h.align === "center" || h.align === "right") {
			header.align = h.align;
		}
		if (typeof h.titleScale === "number") {
			header.titleScale = clampFloat(
				h.titleScale,
				RANGE.headerScale.min,
				RANGE.headerScale.max,
				1,
			);
		}
		if (typeof h.logoScale === "number") {
			header.logoScale = clampFloat(
				h.logoScale,
				RANGE.headerScale.min,
				RANGE.headerScale.max,
				1,
			);
		}
		if (typeof h.marginTop === "number") {
			header.marginTop = clampNum(
				h.marginTop,
				RANGE.headerMarginTop.min,
				RANGE.headerMarginTop.max,
				0,
			);
		}
		if (typeof h.spacingBelow === "number") {
			header.spacingBelow = clampNum(
				h.spacingBelow,
				RANGE.headerSpacingBelow.min,
				RANGE.headerSpacingBelow.max,
				0,
			);
		}
		if (Object.keys(header).length > 0) dash.header = header;
	}
	if (typeof r.maxWidth === "number") {
		dash.maxWidth = clampNum(
			r.maxWidth,
			RANGE.maxWidth.min,
			RANGE.maxWidth.max,
			s.maxWidth,
		);
	}
	if (typeof r.fullWidth === "boolean") dash.fullWidth = r.fullWidth;
	if (typeof r.cardOpacity === "number") {
		dash.cardOpacity = Math.max(0, Math.min(1, r.cardOpacity));
	}
	if (typeof r.cardBlur === "number") {
		dash.cardBlur = clampNum(
			r.cardBlur,
			RANGE.cardBlur.min,
			RANGE.cardBlur.max,
			s.cardBlur,
		);
	}
	if (typeof r.cardRadius === "number") {
		dash.cardRadius = clampNum(
			r.cardRadius,
			RANGE.cardRadius.min,
			RANGE.cardRadius.max,
			s.cardRadius,
		);
	}
	if (typeof r.cardBorderWidth === "number") {
		dash.cardBorderWidth = clampNum(
			r.cardBorderWidth,
			RANGE.cardBorderWidth.min,
			RANGE.cardBorderWidth.max,
			s.cardBorderWidth,
		);
	}
	const bg = sanitizeBackground(r.background);
	if (bg) dash.background = bg;
	applyBannerOverrides(dash, r);
	return dash;
}

/**
 * Parse and sanitize an exported layout, applying it onto the given settings.
 * Returns an error message on failure, or null on success. Supports both the
 * v2 multi-dashboard format and the legacy v1 single-`cards` format.
 */
export function importLayout(s: HomeSettings, json: string): string | null {
	let parsed: unknown;
	try {
		parsed = JSON.parse(json);
	} catch {
		return t().layout.invalidJson;
	}
	if (!parsed || typeof parsed !== "object") {
		return t().layout.notAnObject;
	}
	return applyLayout(s, parsed as Record<string, unknown>);
}

/** Apply the dashboard/layout portion of a parsed export onto `s`. Returns an
 * error message on failure, or null on success. Supports the v2 multi-dashboard
 * format and the legacy v1 single-`cards` format. */
/** Exported for `src/portable/`, which applies a layout/settings package
 * through exactly these sanitizers rather than a second set of its own. */
export function applyLayout(
	s: HomeSettings,
	data: Record<string, unknown>,
): string | null {
	// v2: a full multi-dashboard layout.
	if (Array.isArray(data.dashboards)) {
		const dashboards = data.dashboards
			.map((d, i) => sanitizeDashboard(d, s, i, data))
			.filter((d): d is Dashboard => d !== null);
		if (dashboards.length === 0) return t().layout.noValidDashboards;
		s.dashboards = dashboards;
		if (Array.isArray(data.pinnedCards)) {
			s.pinnedCards = data.pinnedCards
				.map((c, i) => sanitizeCard(c, i))
				.filter((c): c is DashboardCard => c !== null);
		}
		const activeId = str(data.activeDashboardId);
		s.activeDashboardId =
			activeId && dashboards.some((d) => d.id === activeId)
				? activeId
				: dashboards[0].id;
		applyGlobals(s, data);
		return null;
	}

	// v1 (legacy): a single active-board `cards` array.
	if (Array.isArray(data.cards)) {
		const cards = data.cards
			.map((c, i) => sanitizeCard(c, i))
			.filter((c): c is DashboardCard => c !== null);
		if (cards.length === 0) return t().layout.noValidCards;
		activeDashboard(s).cards = cards;
		applyGlobals(s, data);
		return null;
	}

	return t().layout.notAHearthLayout;
}

/**
 * Parse and apply a full settings export produced by {@link exportSettings}.
 * Returns an error message on failure, or null on success. A settings export
 * embeds the whole layout, so the dashboard portion is applied through the same
 * sanitizers as {@link importLayout}; every other setting is validated field by
 * field so a malformed/hostile backup can never write values the UI couldn't.
 */
export function importSettings(s: HomeSettings, json: string): string | null {
	let parsed: unknown;
	try {
		parsed = JSON.parse(json);
	} catch {
		return t().layout.invalidJson;
	}
	if (!parsed || typeof parsed !== "object") {
		return t().layout.notAnObject;
	}
	const data = parsed as Record<string, unknown>;

	const hasLayout = Array.isArray(data.dashboards) || Array.isArray(data.cards);
	if (!hasLayout && typeof data.hearthSettings !== "number") {
		return t().layout.notHearthSettings;
	}

	// Apply the embedded layout first so any malformed dashboards abort before we
	// touch the rest of the settings, keeping the import all-or-nothing.
	if (hasLayout) {
		const err = applyLayout(s, data);
		if (err) return err;
	}
	applySettings(s, data);
	return null;
}

/** Apply the global (non-per-board) settings carried by a layout, clamped. */
function applyGlobals(s: HomeSettings, data: Record<string, unknown>): void {
	s.gridColumns = clampNum(
		data.gridColumns,
		RANGE.gridColumns.min,
		RANGE.gridColumns.max,
		s.gridColumns,
	);
	if (typeof data.rowHeight === "number") {
		s.rowHeight = clampNum(
			data.rowHeight,
			RANGE.rowHeight.min,
			RANGE.rowHeight.max,
			s.rowHeight,
		);
	}
	s.maxWidth = clampNum(
		data.maxWidth,
		RANGE.maxWidth.min,
		RANGE.maxWidth.max,
		s.maxWidth,
	);
	if (typeof data.fitToPage === "boolean") s.fitToPage = data.fitToPage;
	// Absent from layouts exported before full width existed, and left alone
	// rather than defaulted so importing an old layout can't quietly re-impose a
	// ceiling the vault has already dropped.
	if (typeof data.fullWidth === "boolean") s.fullWidth = data.fullWidth;
	if (Array.isArray(data.favorites)) {
		s.favorites = data.favorites.filter(
			(p): p is string => typeof p === "string",
		);
	}
}

function sanitizeMobileActionButton(raw: unknown): MobileActionButton | null {
	if (!raw || typeof raw !== "object") return null;
	const r = raw as Record<string, unknown>;
	const id = str(r.id);
	if (!id) return null;
	const btn: MobileActionButton = {
		id,
		label: str(r.label) ?? "",
		icon: str(r.icon) ?? "",
	};
	if (r.type === "command" || r.type === "note" || r.type === "url")
		btn.type = r.type;
	const target = str(r.target);
	if (target !== undefined) btn.target = target;
	// Fold a legacy `commandId` (from a pre-1.9.0 backup) into `target` rather
	// than re-persisting the deprecated field, using the same rule as
	// migrateSettings so an imported backup never reintroduces `commandId`.
	const commandId = str(r.commandId);
	if (
		(btn.target === undefined || btn.target === "") &&
		commandId !== undefined &&
		commandId !== ""
	) {
		btn.target = commandId;
	}
	return btn;
}

/** Apply the non-layout settings carried by a full settings export, each field
 * validated/clamped so an untrusted backup can only set values the UI could. */
/** Where notes open (#106). The global choice and each per-source rule are
 * validated on their own, so a file from another version — or one hand-edited
 * into a partial map — imports what it can and leaves the rest alone. */
function applyOpenIn(s: HomeSettings, data: Record<string, unknown>): void {
	if (OPEN_IN_MODES.includes(data.openIn as OpenIn)) s.openIn = data.openIn as OpenIn;
	if (OPEN_OUTSIDE_RULES.includes(data.openFromOutside as OpenOutsideRule)) {
		s.openFromOutside = data.openFromOutside as OpenOutsideRule;
	}
	const raw = data.openInOverrides;
	if (!raw || typeof raw !== "object") return;
	const map = raw as Record<string, unknown>;
	const overrides = { ...s.openInOverrides };
	for (const source of OPEN_SOURCES) {
		const rule = map[source];
		if (rule === "default" || OPEN_IN_MODES.includes(rule as OpenIn)) {
			overrides[source] = rule as OpenInRule;
		}
	}
	s.openInOverrides = overrides;
}


export function applySettings(s: HomeSettings, data: Record<string, unknown>): void {
	// Header
	const title = str(data.title);
	if (title !== undefined) s.title = title;
	if (typeof data.showTitle === "boolean") s.showTitle = data.showTitle;
	// A pre-2.2.0 export carries `logo` and `logoIcon` rather than the merged
	// `titleIcon`; fold the pair exactly as the settings migration does (#252).
	const hadLegacyIcon = typeof data.logo === "string" || typeof data.logoIcon === "string";
	const titleIcon =
		str(data.titleIcon) ?? (hadLegacyIcon ? legacyTitleIcon(data) : undefined);
	if (titleIcon !== undefined) s.titleIcon = titleIcon.trim();
	const tabTitle = str(data.tabTitle);
	if (tabTitle !== undefined) s.tabTitle = tabTitle.trim();
	const tabIcon = str(data.tabIcon);
	if (tabIcon !== undefined) s.tabIcon = tabIcon.trim();
	if (
		data.themeColorTarget === "none" ||
		data.themeColorTarget === "icon" ||
		data.themeColorTarget === "title" ||
		data.themeColorTarget === "both"
	) {
		s.themeColorTarget = data.themeColorTarget;
	}
	if (typeof data.showSearch === "boolean") s.showSearch = data.showSearch;
	const searchPlaceholder = str(data.searchPlaceholder);
	if (searchPlaceholder !== undefined) s.searchPlaceholder = searchPlaceholder;
	if (typeof data.showNewNoteButton === "boolean")
		s.showNewNoteButton = data.showNewNoteButton;
	if (
		data.newNoteButtonMode === "newNote" ||
		data.newNoteButtonMode === "searchOnline"
	) {
		s.newNoteButtonMode = data.newNoteButtonMode;
	}
	const newNoteButtonLabel = str(data.newNoteButtonLabel);
	if (newNoteButtonLabel !== undefined) s.newNoteButtonLabel = newNoteButtonLabel;
	const newNoteTemplate = str(data.newNoteTemplate);
	if (newNoteTemplate !== undefined) s.newNoteTemplate = newNoteTemplate.trim();
	const newNoteFolder = str(data.newNoteFolder);
	if (newNoteFolder !== undefined) s.newNoteFolder = newNoteFolder.trim();
	const newNoteFilename = str(data.newNoteFilename);
	if (newNoteFilename !== undefined) s.newNoteFilename = newNoteFilename;
	if (typeof data.searchContents === "boolean")
		s.searchContents = data.searchContents;
	if (typeof data.searchScrollToMatch === "boolean")
		s.searchScrollToMatch = data.searchScrollToMatch;
	if (typeof data.searchInstantAnswers === "boolean")
		s.searchInstantAnswers = data.searchInstantAnswers;
	if (typeof data.strictFilters === "boolean") s.strictFilters = data.strictFilters;
	const hiddenInstant = sanitizeInstantFeatures(data.hiddenInstantAnswers);
	if (hiddenInstant) s.hiddenInstantAnswers = hiddenInstant;
	if (
		data.searchEngine === "builtin" ||
		data.searchEngine === "omnisearch" ||
		data.searchEngine === "quickswitcher"
	) {
		s.searchEngine = data.searchEngine;
	}
	if (data.numberFormat === "." || data.numberFormat === ",")
		s.numberFormat = data.numberFormat;
	if (isWebSearchEngineId(data.webSearchEngine)) s.webSearchEngine = data.webSearchEngine;

	// Background
	// "weather" belongs here as much as anywhere: it is a background kind like
	// the others, and leaving it out of this list meant a full-settings backup
	// taken on a vault with a painted sky restored without one.
	const bgKinds: BackgroundKind[] = [
		"none",
		"default",
		"harbour",
		"color",
		"image",
		"url",
		"video",
		"weather",
	];
	if (bgKinds.includes(data.backgroundKind as BackgroundKind)) {
		s.backgroundKind = data.backgroundKind as BackgroundKind;
	}
	const backgroundValue = str(data.backgroundValue);
	if (backgroundValue !== undefined) s.backgroundValue = backgroundValue;
	if (typeof data.backgroundOpacity === "number") {
		s.backgroundOpacity = Math.max(0, Math.min(1, data.backgroundOpacity));
	}
	if (typeof data.backgroundBlur === "number") {
		s.backgroundBlur = Math.max(0, Math.min(40, data.backgroundBlur));
	}
	if (data.backgroundLayout === "full" || data.backgroundLayout === "banner") {
		s.backgroundLayout = data.backgroundLayout;
	}
	if (typeof data.bannerHeight === "number") {
		s.bannerHeight = clampBannerHeight(data.bannerHeight);
	}
	if (typeof data.bannerFade === "boolean") s.bannerFade = data.bannerFade;
	if (typeof data.bannerFullWidth === "boolean") {
		s.bannerFullWidth = data.bannerFullWidth;
	}
	// A layout exported before the tiers carries the old boolean; fold it the
	// same way migrateSettings does so an old export still lands somewhere sane.
	const tier = str(data.performanceTier);
	if (PERFORMANCE_TIERS.includes(tier as PerformanceTier)) {
		s.performanceTier = tier as PerformanceTier;
	} else if (typeof data.lowPower === "boolean") {
		s.performanceTier = data.lowPower ? "minimal" : "full";
	}
	const mobileTier = str(data.mobilePerformanceTier);
	if (mobileTier === "match" || PERFORMANCE_TIERS.includes(mobileTier as PerformanceTier)) {
		s.mobilePerformanceTier = mobileTier as HomeSettings["mobilePerformanceTier"];
	}
	// Three-state: absent leaves the vault's own choice alone, `false` is a
	// deliberate "hold still", and `true` is stored as absence — which is how
	// settings.ts writes "yes" (see HomeSettings.backgroundSkyAnimate).
	if (typeof data.backgroundSkyAnimate === "boolean") {
		s.backgroundSkyAnimate = data.backgroundSkyAnimate ? undefined : false;
	}
	// Absent leaves the vault's choice alone; classic, the default, is stored as
	// absence.
	if (data.backgroundSkyDesign === "expressive") s.backgroundSkyDesign = "expressive";
	else if (data.backgroundSkyDesign === "classic") s.backgroundSkyDesign = undefined;
	if (data.cardDesign === "expressive") s.cardDesign = "expressive";
	else if (data.cardDesign === "classic") s.cardDesign = undefined;
	const lowPowerColor = str(data.lowPowerBackgroundColor)?.trim();
	if (lowPowerColor) s.lowPowerBackgroundColor = lowPowerColor;
	if (typeof data.pauseWhenUnfocused === "boolean") {
		s.pauseWhenUnfocused = data.pauseWhenUnfocused;
	}

	// Behaviour
	if (typeof data.openOnStartup === "boolean")
		s.openOnStartup = data.openOnStartup;
	if (typeof data.replaceNewTabs === "boolean")
		s.replaceNewTabs = data.replaceNewTabs;
	if (typeof data.focusSearchOnOpen === "boolean")
		s.focusSearchOnOpen = data.focusSearchOnOpen;
	if (typeof data.liveRefresh === "boolean") s.liveRefresh = data.liveRefresh;
	if (typeof data.liveSettingsSync === "boolean")
		s.liveSettingsSync = data.liveSettingsSync;
	if (typeof data.deviceLocalState === "boolean")
		s.deviceLocalState = data.deviceLocalState;
	if (typeof data.mobileSearchOnly === "boolean")
		s.mobileSearchOnly = data.mobileSearchOnly;
	if (typeof data.stackOnNarrow === "boolean")
		s.stackOnNarrow = data.stackOnNarrow;
	if (typeof data.narrowWidth === "number") {
		s.narrowWidth = clampNum(
			data.narrowWidth,
			RANGE.narrowWidth.min,
			RANGE.narrowWidth.max,
			s.narrowWidth,
		);
	}
	if (typeof data.showMobileActionBar === "boolean")
		s.showMobileActionBar = data.showMobileActionBar;
	if (Array.isArray(data.mobileActionButtons)) {
		s.mobileActionButtons = data.mobileActionButtons
			.map(sanitizeMobileActionButton)
			.filter((b): b is MobileActionButton => b !== null);
	}
	if (typeof data.disableExternalCalls === "boolean")
		s.disableExternalCalls = data.disableExternalCalls;
	applyOpenIn(s, data);

	// Appearance
	if (BOARD_DENSITIES.includes(data.density as BoardDensity)) {
		s.density = data.density as BoardDensity;
	} else if (typeof data.compact === "boolean") {
		// A pre-3.7 settings export carried the spacing as one boolean.
		s.density = data.compact ? "compact" : "roomy";
	}
	if (data.arrangeButtonVisibility === "always" || data.arrangeButtonVisibility === "hover") {
		s.arrangeButtonVisibility = data.arrangeButtonVisibility;
	}
	if (
		data.dashboardSwitcherVisibility === "always" ||
		data.dashboardSwitcherVisibility === "hover"
	) {
		s.dashboardSwitcherVisibility = data.dashboardSwitcherVisibility;
	}
	if (typeof data.cardOpacity === "number") {
		s.cardOpacity = Math.max(0, Math.min(1, data.cardOpacity));
	}
	if (typeof data.cardBlur === "number") {
		s.cardBlur = clampNum(
			data.cardBlur,
			RANGE.cardBlur.min,
			RANGE.cardBlur.max,
			s.cardBlur,
		);
	}
	if (typeof data.cardRadius === "number") {
		s.cardRadius = clampNum(
			data.cardRadius,
			RANGE.cardRadius.min,
			RANGE.cardRadius.max,
			s.cardRadius,
		);
	}
	if (typeof data.cardBorderWidth === "number") {
		s.cardBorderWidth = clampNum(
			data.cardBorderWidth,
			RANGE.cardBorderWidth.min,
			RANGE.cardBorderWidth.max,
			s.cardBorderWidth,
		);
	}

	// Search filters
	if (Array.isArray(data.hiddenFilters)) {
		s.hiddenFilters = data.hiddenFilters.filter(
			(f): f is string => typeof f === "string",
		);
	}

	// Tasks / TaskNotes field mappings
	const statusField = str(data.taskNotesStatusField);
	if (statusField !== undefined) s.taskNotesStatusField = statusField;
	const dueField = str(data.taskNotesDueField);
	if (dueField !== undefined) s.taskNotesDueField = dueField;
	const priorityField = str(data.taskNotesPriorityField);
	if (priorityField !== undefined) s.taskNotesPriorityField = priorityField;
	const doneValue = str(data.taskNotesDoneValue);
	if (doneValue !== undefined) s.taskNotesDoneValue = doneValue;

	// Task field customization (the global list every card follows).
	if (typeof data.taskFieldsEnabled === "boolean")
		s.taskFieldsEnabled = data.taskFieldsEnabled;
	const taskFields = sanitizeTaskFields(data.taskFields);
	if (taskFields) s.taskFields = taskFields;
	// File icons (Iconic / Iconize)
	if (typeof data.customFileIcons === "boolean")
		s.customFileIcons = data.customFileIcons;
	const iconizeProperty = str(data.iconizeIconProperty)?.trim();
	if (iconizeProperty) s.iconizeIconProperty = iconizeProperty;
	if (typeof data.frontmatterIconsWithoutPlugin === "boolean")
		s.frontmatterIconsWithoutPlugin = data.frontmatterIconsWithoutPlugin;
	// Front Matter Title
	if (typeof data.frontMatterTitles === "boolean")
		s.frontMatterTitles = data.frontMatterTitles;

	// Operon
	if (typeof data.operonIntegration === "boolean") {
		s.operonIntegration = data.operonIntegration;
	}
	// Restored faithfully, both ways. The flag only decides what Hearth *asks*
	// Operon for — the capability itself is granted or refused in Operon's own
	// settings — so a restore cannot widen access on its own, and a backup that
	// silently dropped the setting would be the worse failure.
	if (typeof data.operonWrites === "boolean") s.operonWrites = data.operonWrites;
}
