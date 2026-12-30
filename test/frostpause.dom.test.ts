/**
 * @vitest-environment jsdom
 *
 * The frosted-glass layers pause while the board is resizing or a card is being
 * dragged (#462). `is-frost-paused` on the grid hides the layers through CSS
 * (styles.css), and updateFrostLayers must not rebuild their masks while they
 * are hidden; once the class is lifted the next rebuild brings them back with
 * the current geometry and blur.
 */
import { beforeEach, describe, expect, it } from "vitest";
import { installObsidianDom } from "./support/obsidian-dom";

let updateFrostLayers: typeof import("../src/grid").updateFrostLayers;

beforeEach(async () => {
	document.body.innerHTML = "";
	installObsidianDom();
	({ updateFrostLayers } = await import("../src/grid"));
});

function board(): { grid: HTMLElement; card: HTMLElement } {
	const grid = document.body.createDiv("hearth-grid");
	const card = grid.createDiv("hearth-card has-blur");
	card.dataset.blur = "8";
	return { grid, card };
}

describe("updateFrostLayers paused", () => {
	it("builds nothing while the board is paused, and builds on resume", () => {
		const { grid } = board();
		grid.addClass("is-frost-paused");
		updateFrostLayers(grid);
		expect(grid.querySelector(".hearth-frost-root")).toBeNull();

		grid.removeClass("is-frost-paused");
		updateFrostLayers(grid);
		const layer = grid.querySelector<HTMLElement>(".hearth-frost");
		expect(layer).not.toBeNull();
		expect(layer!.style.getPropertyValue("--hearth-frost-blur")).toBe("8px");
	});

	it("leaves existing layers alone while paused, then rebuilds them on resume", () => {
		const { grid, card } = board();
		updateFrostLayers(grid);
		expect(grid.querySelectorAll(".hearth-frost")).toHaveLength(1);

		grid.addClass("is-frost-paused");
		card.dataset.blur = "12";
		updateFrostLayers(grid);
		// Still the old layer: the CSS is what hides it, not a rebuild.
		expect(grid.querySelector<HTMLElement>(".hearth-frost")!.style.getPropertyValue("--hearth-frost-blur")).toBe("8px");

		grid.removeClass("is-frost-paused");
		updateFrostLayers(grid);
		expect(grid.querySelector<HTMLElement>(".hearth-frost")!.style.getPropertyValue("--hearth-frost-blur")).toBe("12px");
	});

	it("still drops the root when the last blurred card is gone, paused or not", () => {
		const { grid, card } = board();
		updateFrostLayers(grid);
		expect(grid.querySelector(".hearth-frost-root")).not.toBeNull();

		grid.addClass("is-frost-paused");
		card.removeClass("has-blur");
		updateFrostLayers(grid);
		expect(grid.querySelector(".hearth-frost-root")).toBeNull();
	});
});
