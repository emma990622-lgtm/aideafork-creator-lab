# B01 · 네 가지 색과 명도 간격

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**시드 6개 중 지시 전 0개, 수치 지시 후 3개가 기준을 통과했다. 나머지는 허용 색상 중 가장 작은 변경으로 맞췄다.**

| A · 첫 색 제안 | B · 조건 지정 후 보정 |
|---|---|
| ![첫 색 제안](./before.png) | ![조건 지정 후 보정](./after.png) |

[B 실제 크기](./after-native.png) · [A 실제 크기](./before-native.png)

## 측정 범위

CIELAB의 L*를 단계로 삼고 D65, a*=-10, b*=-7을 고정했다. 표시한 숫자는 8비트 sRGB로 변환하기 전 설계값이다. 모델명과 모든 제안은 inputs/briefs/ramp.json에서 확인할 수 있다.

[측정값 전체](./metrics.json)

PixelBench 연구는 코드로 그린 결과를 사람이 평가하는 절차도 둡니다. 여기서는 밝기 조건 통과 여부까지만 쟀어요.

## 다시 해 보기

**입력**　[ramp.json](../../inputs/briefs/ramp.json)

**코드**　[pixels.mjs](../../src/pixels.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/pixels.mjs B01
~~~

## 참고한 문제와 방법

- [Qiita · 도트 변환에 맞는 팔레트 생성 실험](<https://qiita.com/Hiyameshi_8bit/items/f97e016ec4f05ad7b4b4>)
- [Aseprite 커뮤니티 · 작은 스프라이트의 배색 조언](<https://community.aseprite.org/t/first-few-sprites-advice-welcomed/22337>)
- [Reddit · 어두운 캐릭터의 가독성](<https://www.reddit.com/r/PixelArt/comments/1mxy52b>)
- [W3C CSS Color · Lab 밝기와 색 변환](<https://www.w3.org/TR/css-color-4/#lab-colors>)
- [논문 · PixelBench · 코드로 도트를 그리고 사람이 품질을 평가하는 연구](<https://arxiv.org/abs/2611.20628>)

[← A08](../A08/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[B02 →](../B02/)
