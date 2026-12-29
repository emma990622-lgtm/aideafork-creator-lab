# C10 · 네 음이 도착하는 시간

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**목표 시점과 네 음의 평균 절대 오차를 318.75ms에서 21.25ms로 줄였다. 그만큼 음색과 여운도 달라졌다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 시점을 글로 지시 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 표본 재배치 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C10**를 선택하세요.

| A · 시점을 글로 지시 | B · 표본 재배치 |
|---|---|
| ![시점을 글로 지시](./before.png) | ![표본 재배치](./after.png) |

## 측정 범위

목표 대역은 각각 440, 523.251, 659.255, 880Hz 부근이다. 50ms 창을 5ms씩 옮기고 중심 ±16Hz에서 최대 크기의 25%에 처음 도달한 때를 센다. 이는 청각적 발음 시점의 근사값이다. 앞 세 음은 원본 첫 음을 재표본화했고 마지막은 원본의 겹친 잔향을 포함한다.

[측정값 전체](./metrics.json)

MusicGen 논문에서 설명하는 멜로디 입력을 지원하는 도구라면 네 음의 가이드도 함께 줄 수 있어요. 여기서 시험한 건 텍스트로 주문한 소리와 그 소리의 편집본입니다.

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [signature.wav](../../inputs/audio/signature.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C10
python src/encode.py C10
node src/waves.mjs C10
~~~

## 참고한 문제와 방법

- [Reddit SunoAI · 음표를 특정할 수 있는지에 대한 질문](<https://www.reddit.com/r/SunoAI/comments/1ynalg4/does_suno_have_an_understanding_of_notes/>)
- [RMMedia · 따로 만든 악기와 전체 곡의 박자 불일치](<https://rmmedia.ru/threads/157498/page-23>)
- [디시인사이드 수노 AI · 연주 구간과 코드 지정 실험](<https://gall.dcinside.com/mgallery/board/view/?id=sunoai&no=2957>)　(검색 발췌 확인)
- [Audacity 매뉴얼 · 속도와 음정의 관계](<https://manual.audacityteam.org/man/change_speed.html>)
- [SciPy 문서 · 다상 필터 재표본화](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.resample_poly.html>)
- [논문 · MusicGen · 텍스트와 멜로디 조건을 나누는 음악 생성 연구](<https://arxiv.org/abs/2306.05284>)

[← C09](../C09/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[D01 →](../D01/)
