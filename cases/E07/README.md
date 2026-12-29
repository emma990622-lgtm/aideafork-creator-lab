# E07 · AI 막대그래프와 원본 표

AI 생성 이미지와 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**수정 전후 라벨은 모두 맞았다. 수정된 그림의 높이를 축으로 환산한 최대 오차는 약 0.26건, 데이터로 그린 버전은 이 측정 조건에서 0건이었다.**

| A · 두 값을 바꾼 생성 그림 | B · 같은 표를 읽어 다시 그림 |
|---|---|
| ![두 값을 바꾼 생성 그림](./before.png) | ![같은 표를 읽어 다시 그림](./after.png) |

[처음 사용한 그림](./source.png)

### 처음 사용한 그림

![처음 사용한 그림](./source.png)

## 측정 범위

source.png는 최초 생성본, before.png는 두 값을 바꾸도록 요청한 생성본, after.png는 수정된 표를 읽어 코드로 그린 그림이다. 이미지가 생성된 두 경우에 글자는 눈으로 대조했고 막대는 중앙 열의 색을 검사했다. 좌표와 색 임계치는 이 이미지에 맞춰 지정했다. 표본 한 쌍에서 일반 성능을 추정할 수 없다.

[측정값 전체](./metrics.json)

ChartQA 연구는 표의 값과 그래프의 시각 정보를 함께 다룹니다. 여기서는 이 둘이 일치하는지만 확인했어요.

## 다시 해 보기

**입력**　[prompts.json](../../cases/E07/prompts.json) · [data.json](../../cases/E07/data.json)

**코드**　[audit.mjs](../../src/audit.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/audit.mjs E07
~~~

이미 생성한 시안이 포함돼 있습니다. 명령은 보관된 이미지에서 측정과 도안 작업을 재현합니다. 새 그림을 만들 때에는 prompts.json에서 사용한 요청을 확인하세요.

## 참고한 문제와 방법

- [Reddit YouShouldKnow · AI 차트의 숫자와 그림을 함께 확인하자는 경험](<https://www.reddit.com/r/YouShouldKnow/comments/1rdml6i/ysk_aigenerated_charts_and_summaries_can_look/>)
- [note 일본 · 생성 차트의 눈금과 수치 불일치 논의](<https://note.com/super_bear8458/n/n3b17b9676e3d>)
- [Qiita · 그래프를 코드로 다듬는 작업기](<https://qiita.com/oichan00/items/680372e001249b261559>)
- [Matplotlib 예제 · 한 데이터 집합에서 막대와 라벨 그리기](<https://matplotlib.org/stable/gallery/lines_bars_and_markers/barchart.html>)
- [논문 · ChartQA · 시각 요소와 표를 함께 다루는 질문 응답 연구](<https://arxiv.org/abs/2203.10244>)

[← E06](../E06/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[F01 →](../F01/)
