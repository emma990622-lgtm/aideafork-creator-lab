# A02 · 황동·도장·고무의 반사

로컬 AI가 고른 매개변수와 Blender 렌더　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**재질의 거칠기 순서와 간격을 함께 검사했다. 기본 지시 0/6, 구체적인 지시 3/6.**

[A 모델 · GLB](./before.glb)　[B 모델 · GLB](./after.glb)　Blender로 가져와 각도를 바꿔 보세요.

| A · 분위기만 지시 | B · 거칠기 순서와 간격 지정 |
|---|---|
| ![분위기만 지시](./before.png) | ![거칠기 순서와 간격 지정](./after.png) |

## 측정 범위

비교 장면은 첫 시드 41을 고정했다. 황동·도장·고무의 거칠기가 각각 0.75·0.60·0.45에서 0.20·0.45·0.75로 바뀐다. 입력 조건에 베벨 범위도 함께 줬으며 양쪽 모두 5mm를 골랐다. 12개 응답과 렌더용 입력은 inputs/briefs/finish.json에 있다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[radio.json](../../inputs/briefs/radio.json) · [finish.json](../../inputs/briefs/finish.json)

**코드**　[models.py](../../src/models.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py -- A02
~~~

## 참고한 문제와 방법

- [Foro3D · 금속 식기를 사실적으로 표현하는 방법](<https://foro3d.com/antiguoforo/107480-C%C3%B3mo-lograr-renders-realistas-Gu%C3%ADa-de-texturas-y-t%C3%A9cnicas-esenciales.html>)
- [note 일본 · 플라스틱 재질과 셰이더 속성 비교](<https://note.com/kitaniosam/n/n7ed06f11d6e6>)
- [Blender Stack Exchange · 제품 렌더가 인공적으로 보이는 문제](<https://blender.stackexchange.com/questions/303233/adding-more-realism-to-my-rendering>)
- [Blender 매뉴얼 · Principled BSDF와 거칠기](<https://docs.blender.org/manual/en/5.0/render/shader_nodes/shader/principled.html>)　(검색 발췌 확인)

[← A01](../A01/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[A03 →](../A03/)
