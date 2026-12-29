# A05 · 구명환의 겹친 경계

Blender 모델과 재가져오기 실험　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**같은 구명환의 겹친 경계 48개를 0개로 고쳤다. 넓은 구멍을 임의로 메우지 않았다.**

[A 모델 · OBJ](./before.obj)　[B 모델 · OBJ](./after.obj)　Blender로 가져와 각도를 바꿔 보세요.

| A · 끊긴 이음매 | B · 겹친 점 병합 |
|---|---|
| ![끊긴 이음매](./before.png) | ![겹친 점 병합](./after.png) |

## 측정 범위

OBJ의 축은 Z가 위이고 단위는 m로 가정한다. 허용 거리는 0.00001m이다. 색을 입힌 진단선과 받침은 렌더에만 있다. 사례의 원본은 한 군데를 절개한 고리이며 면을 추가하지 않았다.

[측정값 전체](./metrics.json)

NeuManifold 연구에서도 여러 시점의 사진으로 표면을 복원할 때 연결 구조를 따로 다룹니다. 여기서는 만들어진 파일 한 개의 열린 모서리만 검사했어요.

## 다시 해 보기

**코드**　[models.py](../../src/models.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py -- A05
~~~

## 참고한 문제와 방법

- [Bambu Lab 커뮤니티 · 슬라이서에서 나온 비다양체 경고](<https://forum.bambulab.com/t/error-11376-non-manifold-edges/193492>)
- [Blender Stack Exchange · 거리로 병합할 때 형상이 달라진 문제](<https://blender.stackexchange.com/questions/229163/merging-vertices-by-distance-changes-geometry/229165>)
- [Qiita · 복잡해진 메시 정리](<https://qiita.com/SaitoTsutomu/items/5d0211d5ce4140be6b03>)
- [Blender 매뉴얼 · 메시 정리와 거리 병합](<https://docs.blender.org/manual/en/latest/modeling/meshes/editing/mesh/cleanup.html>)　(검색 발췌 확인)
- [논문 · NeuManifold · 생성 메시에서 구멍이 없는 표면과 연결 관계](<https://arxiv.org/abs/2305.17134>)

[← A04](../A04/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[A06 →](../A06/)
