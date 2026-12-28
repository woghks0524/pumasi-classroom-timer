import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { mountView } from "../src/view.js";
const make = () => {
  const { window } = new JSDOM("<main></main>"); globalThis.document = window.document;
  const calls = []; const root = window.document.querySelector("main"); const on = (n) => (...a) => calls.push([n, ...a]);
  const view = mountView(root, { onStart: on("start"), onPause: on("pause"), onReset: on("reset"), onSetSeconds: on("set") });
  return { root, view, calls, role: (r) => root.querySelector(`[data-role="${r}"]`) };
};
test("분과 초를 두 자리로 보여 준다", () => { const { view, role } = make(); for (const [left, text] of [[300, "05:00"], [59, "00:59"], [0, "00:00"], [5999, "99:59"]]) { view.render({ status: "ready", left }); assert.equal(role("time").textContent.trim(), text); } });
test("버튼이 약속한 함수를 부른다", () => { const { root, view, calls, role } = make(); view.render({ status: "ready", left: 60 }); role("start").click(); role("reset").click(); for (const s of [60, 180, 300, 600]) root.querySelector(`[data-seconds="${s}"]`).click(); view.render({ status: "running", left: 60 }); role("pause").click(); assert.deepEqual(calls, [["start"], ["reset"], ["set", 60], ["set", 180], ["set", 300], ["set", 600], ["pause"]]); });
test("상태에 맞게 버튼을 켜고 끈다", () => { const { root, view, role } = make(); for (const [status, start, pause, set] of [["ready", 1, 0, 1], ["running", 0, 1, 0], ["paused", 1, 0, 1], ["done", 0, 0, 1]]) { view.render({ status, left: 1 }); assert.equal(!role("start").disabled, !!start, status); assert.equal(!role("pause").disabled, !!pause, status); assert.equal(role("reset").disabled, false); for (const b of root.querySelectorAll("[data-seconds]")) assert.equal(!b.disabled, !!set, status); } });
test("버튼 글씨", () => { const { role } = make(); assert.deepEqual(["start", "pause", "reset"].map((r) => role(r).textContent.trim()), ["시작", "멈춤", "처음으로"]); });
