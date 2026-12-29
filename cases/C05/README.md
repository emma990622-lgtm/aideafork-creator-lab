# C05 · 음악에 묻힌 알림음

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**알림이 나는 첫 260ms에서 음량 차이를 −16.15dB에서 −7.15dB로 바꿨다. 알림 파일 자체의 레벨은 고정했다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 음악 고정 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 알림 때 음악 감쇠 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C05**를 선택하세요.

| A · 음악 고정 | B · 알림 때 음악 감쇠 |
|---|---|
| ![음악 고정](./before.png) | ![알림 때 음악 감쇠](./after.png) |

## 측정 범위

알림음 소스는 bell, 반주 소스는 dock-b이다. 각각의 트랙에서 같은 시간 구간의 RMS를 비교했다. 청취자가 알림을 알아맞히는 비율은 측정하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [dock-b.wav](../../inputs/audio/dock-b.wav) · [bell.wav](../../inputs/audio/bell.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C05
python src/encode.py C05
node src/waves.mjs C05
~~~

## 참고한 문제와 방법

- [Epic 개발자 커뮤니티 · 배경음이 다른 소리를 덮는 문제](<https://forums.unrealengine.com/t/how-to-stop-background-music-drowning-out-game-audio/113878>)
- [Godot 포럼 · 효과음 재생 때 달라지는 음악](<https://forum.godotengine.org/t/why-do-my-sound-effects-make-my-music-quiter/18661>)
- [Audacity 매뉴얼 · 자동 덕킹](<https://manual.audacityteam.org/man/auto_duck.html>)
- [Godot 문서 · 버스와 오디오 효과](<https://docs.godotengine.org/en/stable/tutorials/audio/audio_effects.html>)

[← C04](../C04/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C06 →](../C06/)
