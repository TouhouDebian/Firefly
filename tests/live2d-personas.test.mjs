import assert from "node:assert/strict";
import test from "node:test";
import { onRequestPost } from "../functions/api/live2d-chat.js";
import { characters, modelOptions } from "../src/live2d/catalog.js";
import { personas } from "../src/live2d/personas.js";

test("each character has distinct bilingual lines and a matching expression", () => {
	const lines = new Set();
	assert.deepEqual(Object.keys(personas).sort(), characters.map(c => c.name.toLowerCase()).sort());
	for (const [id, { greetings, direction, style }] of Object.entries(personas)) {
		assert.equal(greetings.length, id === "reimu" ? 11 : 10, id);
		assert.ok(direction && style, id);
		for (const { mood, zh, en } of greetings) {
			assert.match(mood, /^(curious|happy|cute|annoyed|shy|proud)$/);
			assert.match(en, /[a-z]/i);
			for (const text of [zh, en]) {
				assert.ok(text && !lines.has(text), id);
				lines.add(text);
				if (id !== "marisa") assert.doesNotMatch(text, /DA☆ZE|哒ぜ|だぜ/);
			}
		}
	}
});

test("every outfit resolves to its character and locale in the server prompt", async t => {
	let prompt;
	t.mock.method(globalThis, "fetch", async (_, options) => {
		prompt = JSON.parse(options.body).messages[0].content;
		return Response.json({ choices: [{ message: { content: '{"reply":"ok","mood":"curious"}' } }] });
	});
	for (const { id, base } of modelOptions) {
		for (const language of ["zh", "en"]) {
			const response = await onRequestPost({
				env: { DEEPSEEK_API_KEY: "test" },
				request: new Request("https://example.org/api/live2d-chat", {
					method: "POST",
					body: JSON.stringify({ character: id, language, message: "Hi" }),
				}),
			});
			assert.equal((await response.json()).character, base);
			assert.ok(prompt.includes(personas[base].direction), id);
			assert.ok(prompt.includes(personas[base].greetings[0][language]), id);
		}
	}
});
