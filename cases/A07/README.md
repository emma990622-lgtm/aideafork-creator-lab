# A07 · 화분 여덟 개의 반복감

Blender 모델과 재가져오기 실험　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**같은 화분 8개에 자리별 회전과 크기 변화를 줬다. 수정 후 화분 테두리 사이의 최소 여유는 31.66mm다.**

[A 모델 · GLB](./before.glb)　[B 모델 · GLB](./after.glb)　Blender로 가져와 각도를 바꿔 보세요.

| A · 똑같은 배치 | B · 자리별 회전과 크기 |
|---|---|
| ![똑같은 배치](./before.png) | ![자리별 회전과 크기](./after.png) |

## 측정 범위

독립 난수 시드는 720에 자리 번호를 더한 값이다. 각 화분의 반지름에 개별 배율을 적용한 뒤 두 중심 간 거리에서 반지름의 합을 뺐다. 새 메시를 생성하는 예라서 인스턴스 최적화는 시험하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[models.py](../../src/models.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py -- A07
~~~

## 참고한 문제와 방법

- [Blender Stack Exchange · 잎 인스턴스가 균일해 보이는 문제](<https://blender.stackexchange.com/questions/159431/randomizing-instanced-objects>)
- [Reddit blenderTutorials · 자연스러운 식생 분포에 대한 경험](<https://www.reddit.com/r/blenderTutorials/comments/1qf4eme/photorealistic_grass/>)
- [Reddit unrealengine · 반복되는 나무의 변형과 배치](<https://www.reddit.com/r/unrealengine/comments/10bvyjv>)
- [Blender 매뉴얼 · 개별 ID와 난수 시드](<https://docs.blender.org/manual/en/5.0/modeling/geometry_nodes/utilities/random_value.html>)　(검색 발췌 확인)

[← A06](../A06/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[A08 →](../A08/)
