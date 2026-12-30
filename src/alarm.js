// 끝났을 때 알림: 화면 위쪽의 글과 짧은 소리. 약속은 common/contract.md에 있다.
const BEEPS = [0, 0.4, 0.8]; // 소리가 시작하는 때(초). 마지막 소리까지 1.4초 안에 끝난다
const LENGTH = 0.3;

/** 소리를 내고, 멈추는 함수를 돌려준다 */
function ring() {
  const audio = new globalThis.AudioContext();
  const close = () => { if (audio.state !== "closed") audio.close().catch(() => {}); };
  try {
    const begin = audio.currentTime + 0.05;
    BEEPS.forEach((at, i) => {
      const tone = audio.createOscillator(), volume = audio.createGain(), start = begin + at;
      tone.frequency.value = 880;
      // 갑자기 켜고 끄면 딱딱거리는 소리가 나서 조금씩 키우고 줄인다
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(0.4, start + 0.02);
      volume.gain.setValueAtTime(0.4, start + LENGTH - 0.05);
      volume.gain.linearRampToValueAtTime(0, start + LENGTH);
      tone.connect(volume).connect(audio.destination);
      tone.start(start);
      tone.stop(start + LENGTH);
      if (i === BEEPS.length - 1) tone.onended = close;
    });
  } catch (e) {
    close();
    throw e;
  }
  return close;
}

export function createAlarm(root) {
  let notice = null;
  let silence = null;
  return {
    fire() {
      if (notice) return;
      notice = root.ownerDocument.createElement("div");
      notice.className = "alarm";
      notice.setAttribute("role", "alert");
      notice.textContent = "시간이 다 됐어요";
      root.append(notice);
      // 소리를 낼 수 없는 곳에서도 글은 보여 준다
      try { silence = ring(); } catch { silence = null; }
    },
    stop() {
      notice?.remove();
      silence?.();
      notice = silence = null;
    },
  };
}
