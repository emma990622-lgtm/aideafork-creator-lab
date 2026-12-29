# C06 · 모노에서 작아지는 종소리

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**같은 종소리에 오른쪽 채널의 극성 오류를 넣어 봤다. 모노 합산에 따른 감소 폭이 10.64dB에서 0.39dB가 됐다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 한 채널 극성 반전 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 극성 복구 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C06**를 선택하세요.

| A · 한 채널 극성 반전 | B · 극성 복구 |
|---|---|
| ![한 채널 극성 반전](./before.png) | ![극성 복구](./after.png) |

## 측정 범위

원본의 오른쪽 표본 부호만 반전했다. 좌우 상관계수는 −0.8415와 +0.8415다. 각 조건의 합산 전 RMS와 평균 신호의 RMS를 비교했다. 모노 파일의 양쪽은 같은 파형이다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [bell.wav](../../inputs/audio/bell.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C06
python src/encode.py C06
node src/waves.mjs C06
~~~

## 참고한 문제와 방법

- [Gearspace · 스테레오 소리의 모노 호환성 질문](<https://gearspace.com/threads/most-common-causes-of-mono-incompatibility.711670/>)　(검색 발췌 확인)
- [Musiker-Board · 스테레오 피아노를 합칠 때의 상쇄](<https://www.musiker-board.de/threads/der-mono-pianosound.322457/>)
- [Hispasonic · 모노 믹스 검사에 대한 토론](<https://www.hispasonic.com/foros/como-mezcla-mono/257751>)
- [Audacity 매뉴얼 · 극성 반전과 상쇄](<https://manual.audacityteam.org/man/invert.html>)

[← C05](../C05/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C07 →](../C07/)
