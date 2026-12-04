import { beforeAll, describe, expect, it } from "vitest";

let tasksCard: typeof import("../src/cards/tasks").tasksCard;

beforeAll(async () => {
	// Seed the module graph through the registry, the same way the other card
	// tests do: importing cards/tasks first evaluates a half-initialised cycle.
	await import("../src/cards/index");
	({ tasksCard } = await import("../src/cards/tasks"));
});

/** The Tasks card a user gets from Add card today. */
function newTasksCard() {
	const template = tasksCard.templates.find((t) => t.id === "tasks");
	if (!template) throw new Error("the Tasks template is missing");
	return template.build();
}

describe("new Tasks cards", () => {
	it("start with urgency from deadlines", () => {
		expect(newTasksCard().tasks?.matrix).toEqual({ urgencyFrom: "deadline" });
	});

	it("get a fresh matrix config, so two cards never share one", () => {
		expect(newTasksCard().tasks?.matrix).not.toBe(newTasksCard().tasks?.matrix);
	});
});
