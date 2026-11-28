/**
 * @vitest-environment jsdom
 *
 * The stored-colour probe: named colours, `hsl()`, space-separated `rgb()`
 * and a defined `var()` resolve through computed style, while garbage and
 * an undefined `var()` stay unresolved so the picker keeps its theme
 * fallback.
 */
import { describe, expect, it } from "vitest";
import { probeColorToHex } from "../src/taskmatrix";

describe("probeColorToHex", () => {
	it("resolves colours the direct parser cannot", () => {
		expect(probeColorToHex("red", document)).toBe("#ff0000");
		expect(probeColorToHex("hsl(0, 100%, 50%)", document)).toBe("#ff0000");
		expect(probeColorToHex("rgb(229 72 77)", document)).toBe("#e5484d");
		expect(probeColorToHex("#ff000080", document)).toBe("#ff0000");
	});

	it("resolves a defined theme variable, not an undefined one", () => {
		document.body.style.setProperty("--hearth-probe-test", "#00ff00");
		try {
			expect(probeColorToHex("var(--hearth-probe-test)", document)).toBe("#00ff00");
		} finally {
			document.body.style.removeProperty("--hearth-probe-test");
		}
		expect(probeColorToHex("var(--hearth-probe-missing)", document)).toBeUndefined();
	});

	it("leaves garbage and empty values unresolved", () => {
		expect(probeColorToHex("nope", document)).toBeUndefined();
		expect(probeColorToHex("", document)).toBeUndefined();
		expect(probeColorToHex("red")).toBeUndefined();
	});
});
