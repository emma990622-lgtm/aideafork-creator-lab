# D03 · 충격 뒤에 밀려나는 카메라

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**같은 난수를 써서 흔들림을 기본 위치에 누적하거나 매번 분리했다. 종료 오차는 6.71픽셀에서 0이 됐다.**

[전체 프레임 MP4](./compare.mp4) · [가벼운 GIF](./compare.gif)　영상에는 소리가 없습니다. 아래 GIF는 두 프레임에 한 장씩 표시합니다.

![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)

| A · 흔들림 누적 | B · 원점과 흔들림 분리 |
|---|---|
| ![흔들림 누적](./before.png) | ![원점과 흔들림 분리](./after.png) |

## 측정 범위

30fps로 54장을 그렸다. 기본 위치가 정지한 테스트에서 같은 난수와 감쇠를 사용했다. 수치는 정수 표시 전 좌표의 거리다. 실제 엔진의 추적 보간과 물리 갱신 주기는 별도로 검사해야 한다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[motion.mjs](../../src/motion.mjs) · [encode.py](../../src/encode.py) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/motion.mjs D03
python src/encode.py D03
~~~

## 참고한 문제와 방법

- [Godot 포럼 · 이동 중 카메라 흔들기](<https://forum.godotengine.org/t/how-i-make-the-camera-shake-when-i-move-in-first-person/18015>)
- [GameDev Stack Exchange · 화면 흔들림을 구현하는 여러 방식](<https://gamedev.stackexchange.com/questions/159051/implementing-screen-shake>)
- [Godot Camera2D · 추적과 분리하는 offset 속성](<https://docs.godotengine.org/en/4.5/classes/class_camera2d.html>)

[← D02](../D02/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[D04 →](../D04/)
