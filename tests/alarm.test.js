import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { createAlarm } from "../src/alarm.js";
const make = () => { const { window } = new JSDOM("<div></div>"); globalThis.document = window.document; const root = window.document.querySelector("div"); const shown = () => [...root.querySelectorAll('[role="alert"]')].filter((e) => !e.hidden && e.textContent.trim()); return { root, alarm: createAlarm(root), shown }; };
test("처음에는 보이지 않는다", () => assert.equal(make().shown().length, 0));
test("소리를 못 내도 글은 보여 준다", () => { delete globalThis.AudioContext; const { alarm, shown } = make(); alarm.fire(); assert.match(shown()[0].textContent, /시간이 다 됐어요/); });
test("소리가 막혀 있어도 오류가 없다", () => { globalThis.AudioContext = class { constructor() { throw new Error("막힘"); } }; const { alarm, shown } = make(); alarm.fire(); assert.equal(shown().length, 1); alarm.stop(); delete globalThis.AudioContext; });
test("여러 번 불러도 하나, 멈추면 사라진다", () => { const { alarm, shown } = make(); alarm.stop(); alarm.fire(); alarm.fire(); assert.equal(shown().length, 1); alarm.stop(); assert.equal(shown().length, 0); alarm.fire(); assert.equal(shown().length, 1); });
