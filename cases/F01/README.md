# F01 · 투명 스티커의 흰 테두리

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**반투명 가장자리 590픽셀을 고정했다. 어두운 배경에 합성할 때 채널당 평균 절대 오차가 24.97에서 0으로 줄었다.**

| A · 흰색이 섞인 가장자리 | B · 원색과 알파 분리 |
|---|---|
| ![흰색이 섞인 가장자리](./before.png) | ![원색과 알파 분리](./after.png) |

[B 투명 원본](./after-alpha.png) · [A 투명 원본](./before-alpha.png)

## 측정 범위

오염 원인을 분리하려고 직접 만든 80×80 도형에 동일한 알파 마스크를 사용했다. 오차는 8비트 RGB 값에서 정의한 합성식과의 차이다. 양쪽 투명 PNG의 색 바이트도 제공한다.

[측정값 전체](./metrics.json)

Porter와 Duff의 알파 합성 논문을 참고했습니다. 비교에서는 배경을 불투명하게 두고, 가장자리의 원색에 알파가 적용되는 시점을 바꿨어요.

## 다시 해 보기

**코드**　[workshop.mjs](../../src/workshop.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/workshop.mjs F01
~~~

## 참고한 문제와 방법

- [note · AI 일러스트 투명화와 여러 배경에서의 점검](<https://note.com/ai_hakase/n/ncee301dfcf86>)
- [Graphic Design Stack Exchange · 로고 주위의 흰 후광](<https://graphicdesign.stackexchange.com/questions/31163/how-to-remove-the-white-border-halo-from-my-logo>)
- [Godot · 가져오기 단계의 알파 경계 처리](<https://docs.godotengine.org/en/latest/tutorials/assets_pipeline/importing_images.html>)
- [논문 · Porter와 Duff · Compositing Digital Images의 알파 합성](<https://keithp.com/~keithp/porterduff/p253-porter.pdf>)

[← E07](../E07/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[F02 →](../F02/)
