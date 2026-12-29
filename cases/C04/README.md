# C04 · 발소리의 연속 중복

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**12걸음에서 똑같은 원본이 연달아 나오는 횟수를 11번에서 0번으로 줄였다. 새 묶음의 첫 소리까지 검사했다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 한 샘플 반복 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 중복 방지 셔플 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C04**를 선택하세요.

| A · 한 샘플 반복 | B · 중복 방지 셔플 |
|---|---|
| ![한 샘플 반복](./before.png) | ![중복 방지 셔플](./after.png) |

## 측정 범위

시작 위치는 0.245초, 1.44초, 2.69초, 4.035초다. 0.45초씩 잘라 양끝 8ms를 정리했다. 12걸음의 실제 선택 순서는 metrics.json에 저장했다. 같은 바닥 소리만 사용했다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [step.wav](../../inputs/audio/step.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C04
python src/encode.py C04
node src/waves.mjs C04
~~~

## 참고한 문제와 방법

- [Epic 개발자 커뮤니티 · 여러 발소리를 어색하지 않게 재생하기](<https://forums.unrealengine.com/t/how-to-add-2-or-more-footsteps-audio-to-play-randomly/440864>)
- [Reddit GameAudio · 재질별 발소리와 섞어서 재생하기](<https://www.reddit.com/r/GameAudio/comments/1rrogai>)
- [FMOD QA · 반복을 피하는 재생목록 동작](<https://qa.fmod.com/t/feature-request-avoid-repeating-last-x-played-and-max-instances-per-game-object/13067>)
- [Godot 문서 · AudioStreamRandomizer](<https://docs.godotengine.org/en/stable/classes/class_audiostreamrandomizer.html>)

[← C03](../C03/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C05 →](../C05/)
