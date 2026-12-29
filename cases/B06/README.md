# B06 · 카메라와 캐릭터의 1px 떨림

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**상대 거리가 일정한 40프레임에서 표시 좌표가 28번 바뀌었다. 차이를 구한 뒤 한 번만 반올림하자 변화가 사라졌다.**

![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)

| A · 각각 반올림 | B · 거리만 반올림 |
|---|---|
| ![각각 반올림](./before.png) | ![거리만 반올림](./after.png) |

## 측정 범위

정지한 포즈를 사용해 걷기 애니메이션의 움직임을 배제했다. 1픽셀 변화가 눈에 보이도록 정수 배율로 확대했다. 움직이는 배경은 시각적 단서로만 사용한다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[pixels.mjs](../../src/pixels.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/pixels.mjs B06
~~~

## 참고한 문제와 방법

- [GameDev.ru · 2D 스프라이트 떨림과 좌표 반올림](<https://gamedev.ru/code/forum/?id=205502>)　(검색 발췌 확인)
- [Godot Forums · 부드러운 카메라와 픽셀 정렬](<https://godotforums.org/d/42248-smooth-camera-in-a-pixel-art-game>)
- [GameDev Stack Exchange · 캐릭터와 카메라 이동의 떨림](<https://gamedev.stackexchange.com/questions/178442/moving-my-character-camera-makes-environnement-jerky/178448>)
- [Godot 문서 · 2D 렌더 좌표 정렬 설정](<https://docs.godotengine.org/en/latest/classes/class_renderingserver.html>)

[← B05](../B05/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[B07 →](../B07/)
