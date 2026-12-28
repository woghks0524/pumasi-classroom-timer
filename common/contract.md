# 조각끼리의 약속

교실 앞 큰 화면에 띄우는 타이머다. 세 조각은 아래 약속으로만 만난다. 이름과 모양을 바꾸지 않는다. 바깥 라이브러리, 인터넷 주소, 저장 기능은 쓰지 않는다. 색은 `src/common.css`의 변수를 쓴다.

## 상태
`{ status, left }`
- `status`: `"ready"`(시작 전), `"running"`(가는 중), `"paused"`(멈춤), `"done"`(끝남)
- `left`: 남은 초. 0 이상의 정수이며 소수는 올림한다.

## 시간 재기 `src/timer.js`
`createTimer(seconds, now)`는 `{ start, pause, reset, setSeconds, state }`를 돌려준다.
- `now()`는 지금 시각을 밀리초로 알려 준다. 시간은 반드시 `now()`의 차이로 계산한다.
- `start()`: 시작 전이거나 멈춤일 때 간다. 가는 중이거나 끝났으면 아무 일도 없다.
- `pause()`: 가는 중일 때만 멈춘다.
- `reset()`: 정해 둔 시간으로 돌아가 시작 전이 된다.
- `setSeconds(n)`: 1~5999의 정수일 때만 받는다. 가는 중이면 무시한다. 받으면 그 시간으로 시작 전이 된다.
- `state()`: 지금 상태를 돌려준다. 남은 시간이 0이면 `done`이다.
- 다섯 함수는 `this` 없이 따로 떼어 불러도 되어야 한다.

## 타이머 화면 `src/view.js`, `src/view.css`
`mountView(root, actions)`는 `root` 안에 화면을 만들고 `{ render }`를 돌려준다.
- `actions`: `{ onStart, onPause, onReset, onSetSeconds }`. 화면은 시간을 계산하지 않고 이 함수만 부른다.
- 시간: `data-role="time"`인 요소에 `분:초`를 두 자리씩 보여 준다(300초는 `05:00`).
- 버튼: `data-role="start"`, `"pause"`, `"reset"`. 글씨는 시작, 멈춤, 처음으로.
- 시간 고르기: `data-seconds`가 60, 180, 300, 600인 버튼. 누르면 `onSetSeconds(숫자)`를 부른다.
- `render(state)`: 시간을 바꾸고 버튼을 켜고 끈다. 시작은 `ready`, `paused`에서만, 멈춤은 `running`에서만, 시간 고르기는 `running`이 아닐 때만 누를 수 있다. 처음으로는 늘 누를 수 있다.

## 끝났을 때 알림 `src/alarm.js`, `src/alarm.css`
`createAlarm(root)`은 `{ fire, stop }`을 돌려준다.
- `fire()`: `root` 안에 `role="alert"`인 요소로 "시간이 다 됐어요"를 보여 주고 짧은 소리를 낸다. 소리는 `globalThis.AudioContext`로 만들고, 그것이 없거나 막혀 있어도 오류 없이 글은 보여 준다.
- 여러 번 불러도 알림은 하나다.
- `stop()`: 알림을 없애고 소리를 멈춘다. 알림이 없을 때 불러도 괜찮다.
- 알림은 타이머의 버튼을 가리지 않는다.
