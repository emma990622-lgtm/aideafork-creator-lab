# A06 · 상자 뚜껑의 회전축

Blender 모델과 재가져오기 실험　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**65도 회전에서 고정점의 최대 이탈은 91.037mm에서 0mm로 줄었다. 움직이는 GLB와 반복 영상이 있다.**

![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)

[A 모델 · GLB](./before.glb)　[B 모델 · GLB](./after.glb)　Blender로 가져와 각도를 바꿔 보세요.

| A · 중심축 회전 | B · 경첩축 회전 |
|---|---|
| ![중심축 회전](./before.png) | ![경첩축 회전](./after.png) |

## 측정 범위

재생 파일은 24fps의 1초 동작이고, GIF는 두 프레임마다 샘플링한 왕복 미리보기다. 저장 전 계산값과 재수입한 전체 프레임을 0.02mm 허용 오차로 대조한다. 힌지 이탈 검사와 충돌 검사는 별개다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[models.py](../../src/models.py) · [hinge.mjs](../../src/hinge.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py -- A06
node src/hinge.mjs
~~~

## 참고한 문제와 방법

- [Qiita · 문이 중앙을 중심으로 도는 현상](<https://qiita.com/kazuyuki_11E0/items/bd3c6870b649d4d1891b>)
- [Blender Stack Exchange · 움직이는 중간에 축이 이탈하는 질문](<https://blender.stackexchange.com/questions/106003/how-do-i-set-up-an-odd-angled-hinge>)
- [Blender Artists · 연결된 장면 속 문 애니메이션](<https://blenderartists.org/t/animating-a-simple-door-linked-into-a-larger-scene/461816>)
- [Blender 매뉴얼 · 원점과 회전](<https://docs.blender.org/manual/en/5.0/scene_layout/object/origin.html>)　(검색 발췌 확인)
- [Blender 매뉴얼 · glTF 애니메이션 내보내기](<https://docs.blender.org/manual/en/5.1/addons/import_export/scene_gltf2.html>)　(검색 발췌 확인)

[← A05](../A05/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[A07 →](../A07/)
