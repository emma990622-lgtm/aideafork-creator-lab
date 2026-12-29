# D02 · 흑백에서도 읽히는 세 신호

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**밝기가 같은 세 신호를 흑백으로 만들었다. 기호 추가 후 구별되는 중앙 모양이 하나에서 세 개가 됐다.**

| A · 색만 사용 | B · 기호 추가 |
|---|---|
| ![색만 사용](./before.png) | ![기호 추가](./after.png) |

## 측정 범위

세 색은 이 시험을 위해 일부러 유사한 휘도로 정했다. 흑백 중심부 56×56의 픽셀 패턴 수만 비교했다. 사람을 대상으로 한 판독률 시험이나 색각 유형별 시뮬레이션은 포함하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[motion.mjs](../../src/motion.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/motion.mjs D02
~~~

## 참고한 문제와 방법

- [Godot 포럼 · 색으로 진행하는 미니게임의 접근성](<https://forum.godotengine.org/t/color-blind-friendly-palette/49668>)
- [GameDev Stack Exchange · 게임에서 색을 여러 의미로 쓰는 문제](<https://gamedev.stackexchange.com/questions/131961/game-design-colour-units-per-team-or-per-unit-type/131963>)
- [W3C · 정보 전달에 색 이외의 단서 제공하기](<https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html>)

[← D01](../D01/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[D03 →](../D03/)
