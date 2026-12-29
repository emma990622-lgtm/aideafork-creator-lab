# E03 · 정수로 표시하는 보상 확률

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**7개 보상 항목과 8가지 입력으로 비교했다. 두 번의 지시 방식 모두 100%를 맞춘 표가 없었고 정수 배분 계산은 8개가 맞았다.**

| A · 모델이 비율 계산 | B · 나머지 순서로 배분 |
|---|---|
| ![모델이 비율 계산](./before.png) | ![나머지 순서로 배분](./after.png) |

## 측정 범위

계산 입력은 모든 값이 양수인 합성 표 8개다. 응답 스키마상 각 값은 1~40이다. 실험에서는 가중치를 나눈 정확한 정수 나머지를 사용한다. 공정성이나 실제 추첨 분포에 대한 검증은 아니다.

[측정값 전체](./metrics.json)

JSONSchemaBench 논문처럼 형식 준수와 출력 품질을 따로 봤습니다. 각 숫자가 정수 범위에 드는지 확인한 뒤 일곱 숫자의 합계를 다시 계산했습니다.

## 다시 해 보기

**입력**　[loot.json](../../inputs/logic/loot.json)

**코드**　[audit.mjs](../../src/audit.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/audit.mjs E03
~~~

## 참고한 문제와 방법

- [Qiita · Unity에서 가중치로 추첨하기](<https://qiita.com/msm_dat/items/3ccc60dd0836240b7321>)
- [GameDev Stack Exchange · 가중 목록과 무작위 선택](<https://gamedev.stackexchange.com/questions/162976/how-do-i-create-a-weighted-collection-and-then-pick-a-random-element-from-it>)
- [OpenStax · 몫과 나머지를 이용한 해밀턴 배분법](<https://openstax.org/books/contemporary-mathematics/pages/11-4-apportionment-methods>)
- [Godot 문서 · 가중 무작위 선택](<https://docs.godotengine.org/en/latest/tutorials/math/random_number_generation.html>)
- [논문 · JSONSchemaBench · 출력 형식 준수와 결과 품질 평가](<https://arxiv.org/abs/2501.10868>)

[← E02](../E02/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[E04 →](../E04/)
