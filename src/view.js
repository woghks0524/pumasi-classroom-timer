// 타이머 화면. 시간은 계산하지 않고, 받은 상태를 보여 주고 버튼을 누르면 알려 준다.
const CHOICES = [60, 180, 300, 600];
const CONTROLS = [["start", "시작"], ["pause", "멈춤"], ["reset", "처음으로"]];

const two = (n) => String(n).padStart(2, "0");

export function mountView(root, actions) {
  const doc = root.ownerDocument;
  const make = (tag, className, text = "") => {
    const el = doc.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  };
  const button = (className, text, onClick) => {
    const el = make("button", className, text);
    el.type = "button";
    el.addEventListener("click", onClick);
    return el;
  };

  const screen = make("div", "timer");
  const time = make("div", "timer-time", "00:00");
  time.dataset.role = "time";

  const controls = make("div", "timer-controls");
  const handlers = { start: actions.onStart, pause: actions.onPause, reset: actions.onReset };
  const buttons = {};
  for (const [role, label] of CONTROLS) {
    const el = button(`timer-button timer-${role}`, label, () => handlers[role]());
    el.dataset.role = role;
    buttons[role] = el;
    controls.append(el);
  }

  const choices = make("div", "timer-choices");
  const choiceButtons = CHOICES.map((seconds) => {
    const el = button("timer-button timer-choice", `${seconds / 60}분`, () => actions.onSetSeconds(seconds));
    el.dataset.seconds = String(seconds);
    choices.append(el);
    return el;
  });

  screen.append(time, controls, choices);
  root.replaceChildren(screen);

  return {
    render({ status, left }) {
      time.textContent = `${two(Math.floor(left / 60))}:${two(left % 60)}`;
      buttons.start.disabled = status !== "ready" && status !== "paused";
      buttons.pause.disabled = status !== "running";
      for (const el of choiceButtons) el.disabled = status === "running";
    },
  };
}
