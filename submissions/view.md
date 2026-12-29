# 타이머 화면

- 화면 시험이 모두 통과한다: `npm run test:view` 실행 결과 4개 모두 통과, 실패 0개.
- 누를 수 없는 버튼의 모양이 CSS에 따로 정해져 있다: `src/view.css`의 `.timer-button:disabled`에 회색 바탕, 점선 테두리, 흐리게, 금지 커서를 정해 둔 것을 확인.

## 새로 정한 것
- 시간 고르기 버튼의 글씨: 1분, 3분, 5분, 10분
- 화면의 클래스 이름은 모두 `timer`로 시작 (`timer`, `timer-time`, `timer-controls`, `timer-choices`, `timer-button` 등)
