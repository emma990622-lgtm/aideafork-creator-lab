# A04 · 뒤집힌 면과 게임 속 구멍

Blender 모델과 재가져오기 실험　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**구명환 일부의 면 방향을 뒤집어 GLB로 옮겼다. 다시 불러온 삼각형 중 안쪽을 향한 1,200개가 0개가 됐다.**

[A 모델 · GLB](./before.glb)　[B 모델 · GLB](./after.glb)　Blender로 가져와 각도를 바꿔 보세요.

| A · 면 일부 반전 | B · 바깥쪽으로 정렬 |
|---|---|
| ![면 일부 반전](./before.png) | ![바깥쪽으로 정렬](./after.png) |

## 측정 범위

단면 표시를 렌더에 모사했다. GLB에는 뒷면 제거를 유지했다. 검사식은 각 삼각형 중심에 가장 가까운 원형 중심선 위의 점에서 삼각형으로 향하는 벡터와 면 법선의 내적을 쓴다. 임의 메시 전체에 통용되는 공식은 아니다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[models.py](../../src/models.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py -- A04
~~~

## 참고한 문제와 방법

- [Godot 포럼 · 블렌더에서 가져온 체스 말이 반만 보이는 사례](<https://forum.godotengine.org/t/blender-import-half-the-object-is-missing/146249>)
- [Blender Artists · 내보낸 뒤 반대로 보이는 법선](<https://blenderartists.org/t/1-of-my-models-has-normals-inverted-after-export/346856>)
- [디시인사이드 블렌더 · 면 방향 확인법](<https://gall.dcinside.com/mgallery/board/view/?id=blender&no=2696>)
- [Blender 매뉴얼 · 법선 재계산](<https://docs.blender.org/manual/en/latest/modeling/meshes/editing/mesh/normals.html>)　(검색 발췌 확인)

[← A03](../A03/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[A05 →](../A05/)
