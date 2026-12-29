# C01 · 후렴이 커지는 시간표

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**곡 가운데 4초가 양 끝 중 큰 쪽보다 얼마나 큰지 쟀다. 구간 지시를 붙인 세 쌍 모두 차이가 커졌다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 분위기 지시 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 4초씩 구간 지시 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C01**를 선택하세요.

| A · 분위기 지시 | B · 4초씩 구간 지시 |
|---|---|
| ![분위기 지시](./before.png) | ![4초씩 구간 지시](./after.png) |

## 측정 범위

12초씩 세 쌍을 48kHz 스테레오로 생성했다. 시드는 731284, 56082, 812307이다. 신호의 두 채널 표본 전체로 RMS를 구한다. 고정 시드는 같은 멜로디를 보장하지 않는다. 모든 생성 설정과 여섯 WAV는 inputs/audio에서 확인할 수 있다.

[측정값 전체](./metrics.json)

Music ControlNet 연구는 시간에 따라 달라지는 강약과 리듬을 별도 신호로 넣습니다. 여기서는 일반 글로 시간표를 적었을 때 어디까지 되는지 봤어요.

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [harbor-a.wav](../../inputs/audio/harbor-a.wav) · [harbor-b.wav](../../inputs/audio/harbor-b.wav) · [bay-a.wav](../../inputs/audio/bay-a.wav) · [bay-b.wav](../../inputs/audio/bay-b.wav) · [dock-a.wav](../../inputs/audio/dock-a.wav) · [dock-b.wav](../../inputs/audio/dock-b.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C01
python src/encode.py C01
node src/waves.mjs C01
~~~

## 참고한 문제와 방법

- [디시인사이드 수노 AI · 구간별로 연주를 지시한 경험](<https://gall.dcinside.com/mgallery/board/view/?id=sunoai&no=2957>)　(검색 발췌 확인)
- [Reddit SunoAI · 편곡 흐름을 조정하려는 질문](<https://www.reddit.com/r/SunoAI/comments/1sd254m>)
- [note 일본 · 의도한 구간과 다른 편곡 문제](<https://note.com/uzuki_create/n/n43b72d365cf5>)
- [Suno 도움말 · 구간을 편집하는 기능과 용어](<https://help.suno.com/en/articles/6141505>)
- [논문 · Music ControlNet · 시점별 리듬과 강약을 입력하는 방법](<https://arxiv.org/abs/2311.07069>)

[← B08](../B08/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C02 →](../C02/)
