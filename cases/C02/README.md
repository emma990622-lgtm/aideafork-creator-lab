# C02 · 여섯 곡 사이의 음량 차이

직접 생성한 Sound 음원과 신호 분석　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**원본 전체의 통합 음량 차이가 12.98LU에서 표시값 기준 0LU가 됐다. 직접 듣는 파일은 같은 구간을 발췌한 비교본이다.**

| 들을 파일 | 원음 비교 | 미리듣기 |
|---|---|---|
| A · 원음에서 발췌 | [WAV](./before.wav) | [MP3](./before.mp3) |
| B · 통합 음량 조절 후 발췌 | [WAV](./after.wav) | [MP3](./after.mp3) |

작은 음량부터 들어 보세요. 실제 신호 측정에는 WAV를 사용했습니다. 소리 파일이 GitHub에서 열리지 않으면 파일 페이지의 다운로드를 이용하거나 압축을 푼 뒤 index.html에서 **C02**를 선택하세요.

| A · 원음에서 발췌 | B · 통합 음량 조절 후 발췌 |
|---|---|
| ![원음에서 발췌](./before.png) | ![통합 음량 조절 후 발췌](./after.png) |

## 측정 범위

pyloudnorm으로 각 곡 전체를 측정하고 전체 게인만 조절했다. 샘플 피크는 트루 피크와 다르다. 발췌본의 표시 LUFS와 full_tracks 항목을 구분한다. 원본 순서는 harbor, bay, dock 순으로 각각 A와 B다.

[측정값 전체](./metrics.json)

여섯 곡을 잴 때 쓴 도구는 Steinmetz와 Reiss가 소개한 pyloudnorm입니다. 짧은 미리듣기에서는 곡 전체와 다른 수치가 나올 수 있어요.

## 다시 해 보기

**입력**　[recipe.json](../../inputs/audio/recipe.json) · [harbor-a.wav](../../inputs/audio/harbor-a.wav) · [harbor-b.wav](../../inputs/audio/harbor-b.wav) · [bay-a.wav](../../inputs/audio/bay-a.wav) · [bay-b.wav](../../inputs/audio/bay-b.wav) · [dock-a.wav](../../inputs/audio/dock-a.wav) · [dock-b.wav](../../inputs/audio/dock-b.wav)

**코드**　[listen.py](../../src/listen.py) · [encode.py](../../src/encode.py) · [waves.mjs](../../src/waves.mjs) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
python src/listen.py C02
python src/encode.py C02
node src/waves.mjs C02
~~~

## 참고한 문제와 방법

- [Reddit SunoAI · 내보낸 곡 사이의 음량 차이](<https://www.reddit.com/r/SunoAI/comments/1razw4w>)
- [Audacity 포럼 · 음량 정규화와 곡 내부 강약](<https://forum.audacityteam.org/t/does-loudness-normalization-affect-dynamics-quality-of-sound/91054>)
- [Hispasonic · 플랫폼에 상관없이 한 수치를 써도 되는지](<https://www.hispasonic.com/foros/lufs-14-regla-obligatoria/545024/pagina2>)
- [Audacity 문서 · 통합 음량 정규화](<https://manual.audacityteam.org/man/loudness_normalization.html>)
- [pyloudnorm · 측정기 구현](<https://github.com/csteinmetz1/pyloudnorm/blob/master/pyloudnorm/meter.py>)
- [논문 · Steinmetz와 Reiss · pyloudnorm 통합 음량 측정기 논문](<https://csteinmetz1.github.io/pyloudnorm-eval/paper/pyloudnorm_preprint.pdf>)
- [ITU-R BS.1770 · 프로그램 음량과 트루 피크 측정 권고](<https://www.itu.int/rec/R-REC-BS.1770>)

[← C01](../C01/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C03 →](../C03/)
