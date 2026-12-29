# F08 · 프레임 속도가 다른 세 척의 배

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**30·60·120fps에서 1초 이동 거리가 각각 60·120·240픽셀이었다. 초당 속도와 경과 시간으로 계산하자 모두 120픽셀이 됐다.**

![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)

| A · 갱신당 거리 | B · 초당 속도와 경과 시간 |
|---|---|
| ![갱신당 거리](./before.png) | ![초당 속도와 경과 시간](./after.png) |

## 측정 범위

동일한 1초를 균일한 간격의 갱신으로 나눴다. GIF는 계산한 위치를 25개 시점에 그린 설명용 비교 화면이다. 기기의 실제 프레임 속도나 충돌 해석을 측정하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[workshop.mjs](../../src/workshop.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/workshop.mjs F08
~~~

## 참고한 문제와 방법

- [Technopat · Unity 캐릭터 속도가 FPS에 따라 달라지는 사례](<https://www.technopat.net/sosyal/konu/unity-oyundaki-karakterin-hizi-fpse-gore-degisiyor.1543950/>)　(검색 발췌 확인)
- [GameDev.ru · 패키징 뒤 빨라진 캐릭터](<https://gamedev.ru/unreal/forum/?id=267634>)　(검색 발췌 확인)
- [Godot 포럼 · 화면 갱신마다 이동 거리를 계산하는 방법](<https://forum.godotengine.org/t/movement-values-change-based-on-screen-resolutions/102391/2>)
- [Godot · 화면 처리와 고정 물리 갱신](<https://docs.godotengine.org/en/3.6/tutorials/scripting/idle_and_physics_processing.html>)

[← F07](../F07/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)
