# B02 · 반짝임을 살리는 잡점 제거

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**26개 잡점을 지우는 실험에서 의도한 반짝임 두 칸을 보존하면서 원래 도안과의 차이를 0픽셀로 줄였다.**

| A · 잡점 26개 추가 | B · 예외를 둔 정리 |
|---|---|
| ![잡점 26개 추가](./before.png) | ![예외를 둔 정리](./after.png) |

[B 실제 크기](./after-native.png) · [A 실제 크기](./before-native.png) · [기준 그림](./target.png)

## 측정 범위

수정 전후와 에러가 없는 목표 도안을 함께 제공한다. 보호 위치는 (36,11)과 (7,40)이다. 시험은 배경이 균일한 상황으로 한정했다. 다색 그림에서의 자동 잡점 검출 정확도는 측정하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[pixels.mjs](../../src/pixels.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/pixels.mjs B02
~~~

## 참고한 문제와 방법

- [Pixel Joint · 색 덩어리가 형태를 만드는 방식](<https://pixeljoint.com/forum/forum_posts.asp?TID=25290>)
- [Condado Braveheart · 디더링이 화면을 어지럽히는 경우](<https://condadobraveheart.com/threads/pixel-art-alguem-ai-entende-ou-tem-tutorial-e-portugues-de-sombreamento.2081/>)
- [Reddit · AI 도트 후처리에 드는 수작업](<https://www.reddit.com/r/StableDiffusion/comments/1r5yf49>)
- [Pixel Joint · 고립점과 군집을 설명한 픽셀 아트 튜토리얼](<https://pixeljoint.com/forum/printer_friendly_posts.asp?TID=11299>)

[← B01](../B01/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[B03 →](../B03/)
