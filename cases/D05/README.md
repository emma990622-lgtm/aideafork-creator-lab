# D05 · 공격 모션의 예고와 회복

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**여섯 시드 모두 18프레임 예고를 지켰지만 전체 40프레임은 지키지 못했다. 남은 길이를 회복 구간에 배정해 해결했다.**

[전체 프레임 MP4](./compare.mp4) · [가벼운 GIF](./compare.gif)　영상에는 소리가 없습니다. 아래 GIF는 두 프레임에 한 장씩 표시합니다.

![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)

| A · 모델이 정한 시간 | B · 고정 길이에서 역산 |
|---|---|
| ![모델이 정한 시간](./before.png) | ![고정 길이에서 역산](./after.png) |

## 측정 범위

시드 41을 영상 예로 선택하고 6개 시드 전체를 수록했다. MP4는 60fps, 예고 전과 회복 후 대기를 포함해 총 60장이다. GIF는 확인용으로 두 프레임마다 추출했다. 왼쪽은 최초 지시이고 오른쪽은 제약을 붙인 뒤 남은 회복 구간을 계산했다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[impact.json](../../inputs/briefs/impact.json)

**코드**　[motion.mjs](../../src/motion.mjs) · [encode.py](../../src/encode.py) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/motion.mjs D05
python src/encode.py D05
~~~

## 참고한 문제와 방법

- [Reddit gamedesign · 지나치게 긴 공격 예고가 만드는 혼동](<https://www.reddit.com/r/gamedesign/comments/1cgrzpa>)
- [note 일본 · 적의 공격 간격과 전조 설계](<https://note.com/tamutamu_0312/n/n538f64f98952>)
- [디시인사이드 인디 게임 개발 · 타격 연출 개선 기록](<https://gall.dcinside.com/mgallery/board/view/?id=game_dev&no=238611>)　(검색 발췌 확인)
- [Godot 매뉴얼 · 애니메이션 트랙의 시점 지정](<https://docs.godotengine.org/en/4.1/tutorials/animation/animation_track_types.html>)

[← D04](../D04/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[D06 →](../D06/)
