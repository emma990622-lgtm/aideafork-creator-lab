# C09 · 120BPM 리듬의 첫 박

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**16박의 시점 오차는 최대 5ms였다. 마디 첫 박의 100ms 구간이 다른 세 박보다 크게 들리도록 레벨을 조절했다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 생성된 강약 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 첫 박 강조 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C09**를 선택하세요.

| A · 생성된 강약 | B · 첫 박 강조 |
|---|---|
| ![생성된 강약](./before.png) | ![첫 박 강조](./after.png) |

## 측정 범위

한 박의 목표 피크를 첫 박 0.61, 나머지 0.29로 잡은 편집이다. 각 반초 구간의 끝에서 원래 배율로 돌아온다. 5ms 구간 내부의 파형 시작 시각은 별도로 추정하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [beat.wav](../../inputs/audio/beat.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C09
python src/encode.py C09
node src/waves.mjs C09
~~~

## 참고한 문제와 방법

- [Reddit musictheory · 카운트 이후 박을 잃는 문제](<https://www.reddit.com/r/musictheory/comments/1658r36>)
- [Hispasonic · 빠르기를 유지하면서 강세를 다르게 주는 연습](<https://www.hispasonic.com/foros/ayuda-distintos-compases/40963>)
- [일본 Yahoo 지식인 · 메트로놈에 맞춰 연습하는 어려움](<https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q12324176337>)
- [Audacity 매뉴얼 · 리듬 트랙과 첫 박](<https://manual.audacityteam.org/man/rhythm_track.html>)

[← C08](../C08/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C10 →](../C10/)
