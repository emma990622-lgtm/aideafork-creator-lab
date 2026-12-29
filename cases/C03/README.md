# C03 · 파도 소리의 반복 경계

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**9초 소리의 양끝을 0.75초 겹쳤다. 반복 경계의 최대 표본 차이가 0.00870에서 0.00031로 줄었다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 원음 반복 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 0.75초 겹침 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C03**를 선택하세요.

| A · 원음 반복 | B · 0.75초 겹침 |
|---|---|
| ![원음 반복](./before.png) | ![0.75초 겹침](./after.png) |

[B 경계 파형](./after-detail.png) · [A 경계 파형](./before-detail.png) · [반복용 WAV · 8.25초](./loop.wav)

| 경계 A | 경계 B |
|---|---|
| ![A 확대](./before-detail.png) | ![B 확대](./after-detail.png) |

## 측정 범위

경계 수치는 공통 청취용 증폭을 하기 전 최대 채널 절댓값이다. 새 내부 접점의 표본 차이도 기록했다. 청취용 A/B 파일은 앞뒤 1.7초씩이며, loop.wav에는 시작과 끝에 별도의 페이드가 없다. 반복은 WAV에서 확인한다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [shore.wav](../../inputs/audio/shore.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C03
python src/encode.py C03
node src/waves.mjs C03
~~~

## 참고한 문제와 방법

- [Godot 포럼 · 반복 지점의 튀는 소리](<https://forum.godotengine.org/t/how-can-i-smooth-out-my-looped-sound/17876>)
- [독일어 음악 포럼 · 이음새가 들리는지 확인하는 사례](<https://www.musiker-board.de/threads/saumloser-loop-sound-knacksen-im-ton.770883/>)
- [Audacity 포럼 · 게임용 지속음 만들기](<https://forum.audacityteam.org/t/making-a-seamless-loopable-continuous-audio-for-games/19206>)
- [Audacity 문서 · 크로스페이드 만들기](<https://manual.audacityteam.org/man/creating_a_crossfade.html>)

[← C02](../C02/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C04 →](../C04/)
