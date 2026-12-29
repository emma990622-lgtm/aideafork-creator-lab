# A08 · AI 제품 사진의 부품 유지

3D 기준 모델과 AI 생성 이미지 대조　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**원본 렌더를 작업대 사진풍으로 바꾸고 반대 각도를 요청했다. 정면 부품과 단자 위치를 수작업으로 대조했다.**

| A · 3D 기준 렌더 | B · 작업대에 연출한 시안 |
|---|---|
| ![3D 기준 렌더](./before.png) | ![작업대에 연출한 시안](./after.png) |

[반대 각도 생성본](./reverse.png)

### 반대 각도 생성본

![반대 각도 생성본](./reverse.png)

## 측정 범위

before.png는 A01의 창작 모델 렌더다. after.png가 작업대 연출이고 reverse.png가 반대 각도다. 실제 카메라 촬영은 없었다. 프롬프트와 눈으로 확인한 목록을 포함했다. 원본과 작업장 장면 사이의 화소 일치는 요구하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[after.glb](../../cases/A01/after.glb) · [prompts.json](../../cases/A08/prompts.json)

**코드**　[models.py](../../src/models.py)

A01 모델의 앞면과 오른쪽을 기준으로 삼아 prompts.json에 적은 두 요청을 순서대로 적용했습니다. 세 그림의 그릴, 나사, 점, 노브와 단자 위치를 metrics.json의 표와 대조하세요. 이미지 생성 결과는 실행마다 달라질 수 있습니다.

## 참고한 문제와 방법

- [note 일본 · AI 광고에서 제품 세부가 변하는 문제](<https://note.com/webworkshop/n/nf36347a198b0>)　(검색 발췌 확인)
- [V2EX · 배경과 촬영 조건을 나눈 제품 시안 사례](<https://www.v2ex.com/t/1210598>)
- [Blender 매뉴얼 · 실제 모델을 기준으로 카메라 조정](<https://docs.blender.org/manual/en/5.3/render/cameras.html>)　(검색 발췌 확인)

[← A07](../A07/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[B01 →](../B01/)
