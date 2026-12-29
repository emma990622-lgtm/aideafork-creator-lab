# D04 · 장면 전환을 보존한 밝기 보정

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**같은 장면 안에서 밝기 변화 평균이 9.74에서 2.02로 줄었다. 낮에서 밤으로 바뀌는 편집점은 남겼다.**

[전체 프레임 MP4](./compare.mp4) · [가벼운 GIF](./compare.gif)　영상에는 소리가 없습니다. 아래 GIF는 두 프레임에 한 장씩 표시합니다.

![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)

| A · 노출 변동 | B · 장면별 보정 |
|---|---|
| ![노출 변동](./before.png) | ![장면별 보정](./after.png) |

## 측정 범위

직접 만든 합성 노출 변동을 넣었다. 측정값은 회색 패치의 8비트 코드값이다. 24fps의 48장 중 컷에 해당하는 한 쌍을 제외한 46쌍을 평균했다. 움직임이 바뀌거나 프레임의 형상이 달라지는 문제는 범위 밖이다. 압축 후 재검사는 src/check_media.py로 합니다. 두 화면의 16×16 영역에서 RGB 평균을 구한 후 이웃 프레임의 절대 차이를 냈다. 각 장면이 바뀌는 지점의 값은 73.086과 78.091이다. VBench 공식 점수로 사용할 수 없다.

[측정값 전체](./metrics.json)

VBench에서 정적인 화면의 변화를 따로 보는 방법을 참고해 압축된 MP4도 다시 확인했습니다. 회색 영역 안쪽 16×16픽셀에서 같은 장면 안의 평균 변화는 9.80에서 1.87로 줄었어요. 이 수치는 제 영상의 측정값입니다.

## 다시 해 보기

**코드**　[motion.mjs](../../src/motion.mjs) · [encode.py](../../src/encode.py) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/motion.mjs D04
python src/encode.py D04
~~~

## 참고한 문제와 방법

- [Reddit StableDiffusion · 영상 변환 중 시간적 일관성](<https://www.reddit.com/r/StableDiffusion/comments/11zeb17>)
- [LRTimelapse · 기준 영역을 골라도 남는 밝기 흔들림](<https://forum.lrtimelapse.com/Thread-can-t-get-rid-of-a-slight-flicker?pid=55187>)
- [FFmpeg 문서 · deflicker와 프레임 필터](<https://ffmpeg.org/ffmpeg-filters.html#deflicker>)
- [논문 · Huang 외 · VBench의 시간적 깜빡임 평가](<https://arxiv.org/abs/2311.17982>)

[← D03](../D03/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[D05 →](../D05/)
