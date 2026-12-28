// 빈 껍데기. '시간 재기' 조각에서 채운다.
export function createTimer(seconds) {
  return { start() {}, pause() {}, reset() {}, setSeconds() {}, state: () => ({ status: "ready", left: seconds }) };
}
