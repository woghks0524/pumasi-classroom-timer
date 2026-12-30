# 시간 재기

- 시간 재기 시험이 모두 통과한다: `npm run test:timer` 실행 결과 8개 모두 통과, 실패 0개.
- 화면 요소와 setInterval을 쓰지 않는다: `src/timer.js`에서 `document`, `window`, `setInterval`, `setTimeout`을 찾아 하나도 없는 것을 확인.

## 새로 정한 것
- 멈출 때 1초보다 작은 시간도 버리지 않고 기억했다가 이어 간다 (보이는 숫자만 올림).
- 컴퓨터 시계가 시작한 때보다 뒤로 가면 시간이 흐르지 않은 것으로 본다.
