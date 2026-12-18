import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { modelOptions } from "../src/live2d/catalog.js";

const read = file => JSON.parse(readFileSync(file, "utf8"));
test("all costumes have a consistent starting hand pose", () => {
	assert.equal(new Set(modelOptions.map(m => m.id)).size, 84);
	for (const model of modelOptions) {
		const path = "public" + model.path;
		const files = Object.values(read(path).FileReferences.Motions).flat();
		const pose = files.find(m => /_10\.motion3\.json$/i.test(m.File));
		assert.ok(pose, model.id);
		const hands = motion => read(join(dirname(path), motion.File)).Curves
			.filter(c => c.Target === "PartOpacity" && /hand/i.test(c.Id));
		const start = hands(pose);
		const ids = new Set(start.map(c => c.Id));
		for (const curve of files.flatMap(hands)) assert.ok(ids.has(curve.Id), model.id);
		const visible = start.filter(c => c.Segments[1] > 0);
		assert.equal(visible.filter(c => /left_?hand|hand_?l/i.test(c.Id)).length, 1, model.id);
		assert.equal(visible.filter(c => /right_?hand|rghithand|hand_?r/i.test(c.Id)).length,
			model.base === "utsuho" ? 0 : 1, model.id);
	}
});
