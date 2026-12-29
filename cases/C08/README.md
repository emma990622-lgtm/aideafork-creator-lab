# C08 · 파도 아래의 낮은 울림

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**60Hz 아래의 에너지는 약 29.88dB 줄었고 300Hz~5kHz 대역의 변화는 0.01dB 미만이었다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 원본 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 저역 필터 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C08**를 선택하세요.

| A · 원본 | B · 저역 필터 |
|---|---|
| ![원본](./before.png) | ![저역 필터](./after.png) |

## 측정 범위

4차 버터워스 필터를 SOS로 만들고 앞뒤 방향으로 한 번씩 적용했다. 수치는 전체 파형에서 청취용 페이드와 증폭 전 측정했다. 주파수 대역은 이 샘플에 대한 점검 구간으로 정했다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [shore.wav](../../inputs/audio/shore.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C08
python src/encode.py C08
node src/waves.mjs C08
~~~

## 참고한 문제와 방법

- [Reddit fieldrecording · 자연음 녹음에 섞인 낮은 울림](<https://www.reddit.com/r/fieldrecording/comments/1r4o03i>)
- [note 일본 · 믹스에서 로컷을 결정하는 과정](<https://note.com/masatsumu/n/n6b974d1386fd>)
- [Audacity 포럼 · 새와 자연음을 위한 하이패스 사용 경험](<https://forum.audacityteam.org/t/can-i-improve-on-what-i-already-do/22772>)
- [Audacity 매뉴얼 · 하이패스 필터](<https://manual.audacityteam.org/man/high_pass_filter.html>)
- [SciPy 문서 · 양방향 SOS 필터](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.sosfiltfilt.html>)

[← C07](../C07/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C09 →](../C09/)
