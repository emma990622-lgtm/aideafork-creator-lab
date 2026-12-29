# B03 · 밤 배경에서 캐릭터 살리기

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**야간 배경에서 분리가 약한 경계가 178곳 중 177곳에서 0곳으로 줄었다. 기준은 실험용 3대 1이다.**

| A · 고정 윤곽선 | B · 야간 윤곽선 |
|---|---|
| ![고정 윤곽선](./before.png) | ![야간 윤곽선](./after.png) |

## 측정 범위

원래 윤곽의 각 경계에서 캐릭터와 인접 픽셀, 인접 픽셀과 원래 배경의 대비 중 큰 쪽을 썼다. 흑백 잉크를 자유롭게 고를 수 있는 고정 장면이므로 결과가 좋은 조건이다. 시간적 안정성은 별도 시험이 필요하다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[pixels.mjs](../../src/pixels.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/pixels.mjs B03
~~~

## 참고한 문제와 방법

- [GameDev Stack Exchange · 배경에 따라 달라지는 1픽셀 외곽선](<https://gamedev.stackexchange.com/questions/87131/achieving-1-pixel-outline-around-sprites-which-changes-colour-depending-on-the-b/87166>)
- [itch.io · 검은색에서 다른 색으로 윤곽선을 바꾼 사례](<https://itch.io/t/3501830/how-does-my-pixel-art-look>)
- [Lospec · 도트 아웃라인의 사용과 변형](<https://lospec.com/articles/pixel-art-outlines>)

[← B02](../B02/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[B04 →](../B04/)
