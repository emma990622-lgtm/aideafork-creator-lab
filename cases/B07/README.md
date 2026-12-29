# B07 · 픽셀 그림 확대와 보간

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**같은 48×48 원본을 12배 확대했다. 캔버스 보간을 끄자 12색이 그대로 남았다.**

| A · 보간 켜기 | B · 보간 끄기 |
|---|---|
| ![보간 켜기](./before.png) | ![보간 끄기](./after.png) |

[처음 사용한 그림](./source.png)

### 처음 사용한 그림

![처음 사용한 그림](./source.png)

## 측정 범위

@napi-rs/canvas의 낮은 보간 품질 설정과 보간 해제를 비교했다. 불투명 이미지라 RGBA와 RGB 고유 개수가 일치한다. 표시 배율과 실제 저장된 확대 파일을 구분한다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[pixels.mjs](../../src/pixels.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/pixels.mjs B07
~~~

## 참고한 문제와 방법

- [OpenClassrooms · 웹에서 8비트 배경을 키울 때의 흐림](<https://openclassrooms.com/forum/sujet/image-8-bit-en-backround-css-f72dd>)　(검색 발췌 확인)
- [Godot 커뮤니티 · 카메라 확대 시 뭉개지는 스프라이트](<https://forum.godotengine.org/t/blurry-fuzzy-pixel-art-when-camera-zoomed-in/79762>)
- [MDN · 캔버스의 imageSmoothingEnabled](<https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/imageSmoothingEnabled>)
- [Godot 문서 · 정수 배율과 해상도](<https://docs.godotengine.org/en/4.4/tutorials/rendering/multiple_resolutions.html>)

[← B06](../B06/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[B08 →](../B08/)
