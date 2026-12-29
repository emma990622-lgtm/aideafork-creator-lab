# B05 · 물결 타일의 이음매

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**32×32 물결 타일을 3×3으로 붙였다. 기준 패턴과 다른 639픽셀이 경계 처리 뒤 0픽셀이 됐다.**

| A · 중간에서 끊긴 타일 | B · 반복 주기 보정 |
|---|---|
| ![중간에서 끊긴 타일](./before.png) | ![반복 주기 보정](./after.png) |

[B 개별 타일](./after-tile.png) · [A 개별 타일](./before-tile.png)

## 측정 범위

부분 무늬를 잘라 내는 방식과 이웃 여덟 칸에서 넘어오는 복원본을 비교한다. 96×96 기준 도안은 같은 무늬 좌표를 타일 바깥까지 확장해 직접 그렸다. 픽셀 경계의 연속성과 반복 무늬가 눈에 띄는 정도는 다른 문제다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[pixels.mjs](../../src/pixels.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/pixels.mjs B05
~~~

## 참고한 문제와 방법

- [Aseprite 커뮤니티 · 여러 타일 가장자리의 자동 대조](<https://community.aseprite.org/t/tile-edge-check/15700>)
- [Godot 포럼 · 절차적으로 생성한 지형의 경계](<https://forum.godotengine.org/t/i-have-seams-in-the-terrain-textures-on-the-planet/105664>)
- [Aseprite 문서 · 타일 반복 보기](<https://aseprite.org/docs/tiled-mode/>)

[← B04](../B04/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[B06 →](../B06/)
