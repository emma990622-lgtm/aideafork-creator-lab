# A03 · 바닥과 소품 사이의 틈

Blender 모델과 재가져오기 실험　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**발 네 개가 달린 라디오의 최저점을 월드 좌표로 검사했다. 바닥과의 간격은 22mm에서 0mm로 줄었다.**

[A 모델 · GLB](./before.glb)　[B 모델 · GLB](./after.glb)　Blender로 가져와 각도를 바꿔 보세요.

| A · 공중에 뜬 소품 | B · 최저점과 바닥 정렬 |
|---|---|
| ![공중에 뜬 소품](./before.png) | ![최저점과 바닥 정렬](./after.png) |

## 측정 범위

바닥 평면은 Z=0이다. 테스트 모델에는 부모와 자식 관계가 없는 부품만 있다. 계층 구조가 있는 모델에서는 부모와 자식 양쪽에 이동량을 중복 적용하지 않도록 루트만 이동한다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[radio.json](../../inputs/briefs/radio.json) · [finish.json](../../inputs/briefs/finish.json)

**코드**　[models.py](../../src/models.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py -- A03
~~~

## 참고한 문제와 방법

- [Technopat · 물체가 바닥에 놓인 것처럼 보이게 하는 조명과 배치](<https://www.technopat.net/sosyal/konu/blender-3d-ile-cizilen-modelin-gercekci-fotografini-alma.1523783/>)　(검색 발췌 확인)
- [Blender Stack Exchange · 여러 물체의 최저점 정렬](<https://blender.stackexchange.com/questions/271573/put-objects-from-collection-on-floor-with-geometry-nodes-alignment-of-objects>)
- [teratail · 캐릭터가 지면에서 뜨는 사례](<https://teratail.com/questions/53774>)
- [Blender 매뉴얼 · 표면에 스냅하기](<https://docs.blender.org/manual/en/latest/editors/3dview/controls/snapping.html>)　(검색 발췌 확인)

[← A02](../A02/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[A04 →](../A04/)
