# D06 · 캐릭터를 가리는 불꽃

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**36프레임 동안 캐릭터가 가려진 최대 비율을 92.29%에서 0%로 줄였다. 같은 입자의 출발 반경만 바꿨다.**

[전체 프레임 MP4](./compare.mp4) · [가벼운 GIF](./compare.gif)　영상에는 소리가 없습니다. 아래 GIF는 두 프레임에 한 장씩 표시합니다.

![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)

| A · 중심에서 방출 | B · 몸 바깥에서 방출 |
|---|---|
| ![중심에서 방출](./before.png) | ![몸 바깥에서 방출](./after.png) |

## 측정 범위

알파 128 이상인 픽셀끼리 겹친 비율을 비교했다. 고정된 캐릭터 위치와 해당 입자 궤적에서의 결과다. 반투명 발광, 화면 전체의 혼잡도와 실제 타격감은 측정하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[motion.mjs](../../src/motion.mjs) · [encode.py](../../src/encode.py) · [check_media.py](../../src/check_media.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/motion.mjs D06
python src/encode.py D06
~~~

## 참고한 문제와 방법

- [Reddit Godot · 플레이 화면이 읽히지 않는다는 피드백](<https://www.reddit.com/r/godot/comments/149s0t0>)
- [note 일본 · AI와 공격 연출을 다듬을 때 동작이 가리는 문제](<https://note.com/pepolon2/n/n13bc991a5bc4>)
- [Real Time VFX · 게임 효과 작업과 피드백](<https://realtimevfx.com/t/health-pick-up/12893>)
- [Godot 문서 · 입자가 시작되는 모양과 범위](<https://docs.godotengine.org/en/4.4/tutorials/3d/particles/process_material_properties.html>)

[← D05](../D05/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[D07 →](../D07/)
