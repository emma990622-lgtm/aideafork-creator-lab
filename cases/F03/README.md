# F03 · 길어지는 버튼의 나사

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**가로 104픽셀짜리 버튼을 272픽셀로 늘렸다. 네 모서리에서 바뀐 픽셀이 784개 중 517개에서 0개로 줄었다.**

| A · 통째로 늘리기 | B · 아홉 조각으로 늘리기 |
|---|---|
| ![통째로 늘리기](./before.png) | ![아홉 조각으로 늘리기](./after.png) |

[버튼 스킨](./skin.png)

## 측정 범위

높이 40픽셀을 그대로 두고 가로만 늘렸다. 모서리 변화는 글자를 얹기 전 같은 배경에 놓은 네 영역을 비교한 값이다. 원본 버튼 스킨도 포함했다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[workshop.mjs](../../src/workshop.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/workshop.mjs F03
~~~

## 참고한 문제와 방법

- [Godot 포럼 · 너비가 달라도 무늬를 보존하는 버튼](<https://forum.godotengine.org/t/buttons-whose-texture-doesnt-stretch-but-can-become-longer-or-shorter-like-minecraft/114429>)
- [Qiita · Figma에서 Unity로 9슬라이스 가져오기](<https://qiita.com/sune2/items/b87adb88c61e205bec74>)
- [Godot · NinePatchRect의 테두리와 가운데 영역](<https://docs.godotengine.org/en/stable/classes/class_ninepatchrect.html>)

[← F02](../F02/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[F04 →](../F04/)
