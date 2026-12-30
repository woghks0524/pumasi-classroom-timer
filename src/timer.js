// 시간 재기: 남은 시간은 now()의 차이로만 계산한다. 약속은 common/contract.md에 있다.
export function createTimer(seconds, now) {
  let total = seconds * 1000; // 정해 둔 시간(밀리초)
  let remaining = total; // 마지막으로 시작하거나 멈춘 때의 남은 시간(밀리초)
  let startedAt = 0;
  let status = "ready";

  // 지금 남은 밀리초를 구하고, 다 됐으면 끝남으로 바꾼다.
  const update = () => {
    if (status !== "running") return remaining;
    const left = remaining - Math.max(0, now() - startedAt);
    if (left > 0) return left;
    status = "done";
    remaining = 0;
    return 0;
  };

  const start = () => {
    if (status !== "ready" && status !== "paused") return;
    startedAt = now();
    status = "running";
  };

  const pause = () => {
    const left = update();
    if (status !== "running") return;
    remaining = left;
    status = "paused";
  };

  const reset = () => {
    remaining = total;
    status = "ready";
  };

  const setSeconds = (n) => {
    update();
    if (status === "running" || !Number.isInteger(n) || n < 1 || n > 5999) return;
    total = n * 1000;
    reset();
  };

  const state = () => {
    const left = Math.ceil(update() / 1000);
    return { status, left };
  };

  return { start, pause, reset, setSeconds, state };
}
