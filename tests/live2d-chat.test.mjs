import assert from "node:assert/strict";
import test from "node:test";
import { onRequestOptions, onRequestPost } from "../functions/api/live2d-chat.js";

test("backup endpoint allows only the blog frontends", () => {
	for (const origin of ["https://blog.thdeb.us.ci", "https://touhoudebian.github.io", "https://example.com"]) {
		const request = new Request("https://thdeb-blog.pages.dev/api/live2d-chat", {
			method: "OPTIONS", headers: { origin },
		});
		const result = onRequestOptions({ request });
		assert.equal(result.headers.get("access-control-allow-origin"), origin.endsWith("example.com") ? null : origin);
	}
});

const answer = (content, finish_reason = "stop") =>
	Response.json({ choices: [{ message: { content }, finish_reason }] });

for (const [name, failures, expected] of [
	["gateway error", [new Response(null, { status: 502 })], 200],
	["plain text answer", [answer("测试成功")], 200],
	["empty and truncated JSON", [answer(" "), answer('{"reply":', "length")], 200],
	["network disconnect", [new Error("disconnect")], 200],
	["invalid key", [new Response(null, { status: 401 })], 502],
	["long rate limit", [new Response(null, { status: 429, headers: { "Retry-After": "60" } })], 502],
	["persistent outage", [503, 503, 503].map(status => new Response(null, { status })), 502],
]) {
	test(name, async (t) => {
		let calls = 0;
		t.mock.method(globalThis, "fetch", async (_, options) => {
			const params = JSON.parse(options.body);
			assert.equal(params.thinking.type, "disabled");
			assert.match(params.messages[0].content, /正文样本/);
			assert.equal(params.messages[1].role, "user");
			if (calls < 2) assert.equal(JSON.parse(params.messages[2].content).reply, "上次回复");
			const failure = failures[calls++];
			if (failure instanceof Error) throw failure;
			return failure ?? answer('{"reply":"测试成功","mood":"happy"}');
		});
		const response = await onRequestPost({
			env: { DEEPSEEK_API_KEY: "test" },
			request: new Request("https://example.org/api/live2d-chat", {
				method: "POST",
				body: JSON.stringify({ message: "解读文章", article: { title: "测试", text: "正文样本" },
					history: [{role:"assistant",content:"问候"}, {role:"user",content:"你好"}, {role:"assistant",content:"上次回复"}] }),
			}),
		});
		assert.equal(response.status, expected);
		assert.equal(calls, failures.length + Number(expected === 200 && name !== "plain text answer"));
		const body = await response.json();
		if (expected === 200) assert.match(body.reply, /测试成功/);
		else assert.equal(body.retryable, false);
	});
}
