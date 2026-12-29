# C07 · 음악을 자른 끝의 클릭

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**같은 표본에서 음악을 자르고 마지막 12ms만 감쇠했다. 무음으로 전환하는 순간의 단차가 0.0433에서 0으로 줄었다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 바로 자름 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 12ms 페이드 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C07**를 선택하세요.

| A · 바로 자름 | B · 12ms 페이드 |
|---|---|
| ![바로 자름](./before.png) | ![12ms 페이드](./after.png) |

[B 경계 파형](./after-detail.png) · [A 경계 파형](./before-detail.png)

| 경계 A | 경계 B |
|---|---|
| ![A 확대](./before-detail.png) | ![B 확대](./after-detail.png) |

## 측정 범위

두 파일의 앞 15ms에는 동일한 진입 페이드를 사용했다. 바뀐 부분은 컷 직전 12ms다. 48kHz에서 576표본이다. 무음으로 넘어갈 때의 표본 단차는 클릭이 들릴 가능성을 살피는 지표다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [dock-b.wav](../../inputs/audio/dock-b.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C07
python src/encode.py C07
node src/waves.mjs C07
~~~

## 참고한 문제와 방법

- [RMMedia · 오디오 분할 시 자동 페이드 질문](<https://rmmedia.ru/threads/148901/page-24>)
- [Audacity 포럼 · 잘라낸 녹음의 시작과 끝에서 나는 클릭](<https://forum.audacityteam.org/t/chop-audio-recordings/89921>)
- [Audacity 포럼 · 잘라낸 구간을 자연스럽게 연결하는 문제](<https://forum.audacityteam.org/t/how-to-connect-smoothly-after-cut-ctrl-x-noise-click-pop/66021>)
- [Audacity 매뉴얼 · 페이드 곡선](<https://manual.audacityteam.org/man/fades.html>)

[← C06](../C06/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C08 →](../C08/)
