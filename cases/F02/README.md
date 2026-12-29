# F02 · 작은 PNG와 펼친 텍스처 크기

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**2048에서 512로 줄이자 RGBA8 버퍼가 16MiB에서 1MiB가 됐다. 128픽셀 미리보기에서는 170픽셀이 달라졌다.**

| A · 2048×2048 | B · 512×512 |
|---|---|
| ![2048×2048](./before.png) | ![512×512](./after.png) |

[B 텍스처](./after-texture.png) · [A 텍스처](./before-texture.png) · [차이가 있는 위치](./difference.png)

### 차이가 있는 위치

![차이가 있는 위치](./difference.png)

## 측정 범위

128×128 미리보기의 배경과 샘플링 방법을 고정했다. 차이 지도는 수치가 달라진 위치만 나타낸다. 밉맵 전체의 산술 합은 약 21.33MiB와 1.33MiB다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[workshop.mjs](../../src/workshop.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/workshop.mjs F02
~~~

## 참고한 문제와 방법

- [Godot 포럼 · 작은 PNG와 비디오 메모리의 차이](<https://forum.godotengine.org/t/why-is-a-50kb-png-spritesheet-using-over-18-mib-of-video-ram/6887>)
- [Qiita · Unity 텍스처 크기와 형식 비교](<https://qiita.com/Syy12345-Unity/items/2a04ed8281db58be3624>)
- [Godot · 해상도와 압축 방식별 메모리 추정](<https://docs.godotengine.org/en/latest/tutorials/assets_pipeline/importing_images.html>)

[← F01](../F01/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[F03 →](../F03/)
