import { de } from "./de";
import { en } from "./en";
import { ko } from "./ko";
import { fr } from "./fr";
import { hu } from "./hu";
import { ru } from "./ru";
import { zh } from "./zh";
import { zhTW } from "./zh-tw";

/**
 * The shape every locale must implement. English is the source of truth: a new
 * locale is an object typed as `Translations`, so TypeScript flags any missing
 * or misspelled key at build time.
 */
export type Translations = typeof en;

/**
 * Registry of available locales, keyed by lowercase language code (matching
 * Obsidian's own codes, e.g. `"en"`, `"de"`, `"zh"`, `"pt-br"`).
 *
 * To add a language: create `./xx.ts` exporting a `const` typed as
 * `Translations`, import it here, and add it to this map. See
 * `src/locales/README.md` for the full walkthrough.
 */
export const LOCALES: Record<string, Translations> = {
	en,
	ko,
	de,
	fr,
	hu,
	ru,
	zh,
	"zh-tw": zhTW,
};
