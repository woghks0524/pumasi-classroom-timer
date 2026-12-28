// 세 조각을 잇는 부분. 게시자가 만들며 참여자는 고치지 않는다.
import { createTimer } from "./timer.js";
import { mountView } from "./view.js";
import { createAlarm } from "./alarm.js";

export function startApp({ viewRoot, alarmRoot, now = () => Date.now() }) {
  const timer = createTimer(300, now);
  const alarm = createAlarm(alarmRoot);
  let before = "ready";
  const tick = () => {
    const state = timer.state();
    if (state.status === "done" && before !== "done") alarm.fire();
    if (state.status !== "done" && before === "done") alarm.stop();
    before = state.status;
    view.render(state);
  };
  const then = (fn) => (...args) => { fn(...args); tick(); };
  const view = mountView(viewRoot, {
    onStart: then(timer.start), onPause: then(timer.pause), onReset: then(timer.reset), onSetSeconds: then(timer.setSeconds),
  });
  tick();
  return { tick };
}
