# D07 · 짧은 버튼 문구와 가격

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**수리 동작·가격 8·폭 제한을 함께 통과한 문구가 기본 지시 0/6에서 조건과 예시를 준 뒤 6/6으로 늘었다.**

| A · 간단한 지시 | B · 동작·가격·폭 지정 |
|---|---|
| ![간단한 지시](./before.png) | ![동작·가격·폭 지정](./after.png) |

## 측정 범위

가중치는 대문자 8, 소문자 7, 숫자 6, 기호와 공백 4다. 표시 이미지는 설명용이다. 정확한 글리프 폭을 쓰지 않았다. 예시 답안이 프롬프트에 들어 있어 이 시험은 양식 준수만 확인한다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[dialogue.json](../../inputs/briefs/dialogue.json)

**코드**　[motion.mjs](../../src/motion.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/motion.mjs D07
~~~

## 참고한 문제와 방법

- [Godot 포럼 · 번역 후 버튼 크기가 맞지 않는 현상](<https://forum.godotengine.org/t/buttons-dont-always-shrink-to-fit-text-when-using-translations/22814>)
- [Reddit gamedev · 네 언어로 옮기면서 잘린 버튼](<https://www.reddit.com/r/gamedev/comments/1s2cyej>)
- [Godot Font 문서 · 문자열 표시 폭 구하기](<https://docs.godotengine.org/en/4.0/classes/class_font.html>)

[← D06](../D06/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[E01 →](../E01/)
