import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { startApp } from "../src/main.js";
test("고르고, 시작하고, 끝나면 알리고, 처음으로 돌아간다", () => {
  const { window } = new JSDOM('<main></main><div id="a"></div>'); globalThis.document = window.document;
  const [viewRoot, alarmRoot] = [window.document.querySelector("main"), window.document.querySelector("#a")];
  let t = 0; const app = startApp({ viewRoot, alarmRoot, now: () => t });
  const role = (r) => viewRoot.querySelector(`[data-role="${r}"]`); const time = () => role("time").textContent.trim();
  const alerts = () => [...alarmRoot.querySelectorAll('[role="alert"]')].filter((e) => !e.hidden && e.textContent.trim()).length;
  assert.equal(time(), "05:00"); viewRoot.querySelector('[data-seconds="60"]').click(); assert.equal(time(), "01:00");
  role("start").click(); t += 30_000; app.tick(); assert.equal(time(), "00:30"); role("pause").click(); t += 60_000; app.tick(); assert.equal(time(), "00:30"); assert.equal(alerts(), 0);
  role("start").click(); t += 30_000; app.tick(); assert.equal(time(), "00:00"); assert.equal(alerts(), 1);
  role("reset").click(); assert.equal(time(), "01:00"); assert.equal(alerts(), 0);
});
