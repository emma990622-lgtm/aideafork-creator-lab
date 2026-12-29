# E06 · 항해 이야기의 날짜 계산

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**도착일과 축제일을 모두 맞힌 항해 이야기가 직접 날짜 작성 3/8에서 기간 추출 후 달력 계산 8/8로 늘었다.**

| A · 날짜 직접 작성 | B · 기간 추출 후 달력 연산 |
|---|---|
| ![날짜 직접 작성](./before.png) | ![기간 추출 후 달력 연산](./after.png) |

## 측정 범위

직접 입력한 기간으로 정답을 계산해 두 날짜가 모두 맞아야 통과로 쳤다. 날짜 직접 출력과 기간 추출은 입력 형식도 다르다. 일정한 길이의 하루와 그레고리력을 가정했으며 시간대 변경, 모호한 자연어와 가상 달력은 시험하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[story.json](../../inputs/logic/story.json)

**코드**　[audit.mjs](../../src/audit.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/audit.mjs E06
~~~

## 참고한 문제와 방법

- [note 일본 · AI 소설의 시간 순서 모순 검증](<https://note.com/88te88te/n/n77261f83b136>)
- [Reddit · 장과 날짜를 연결하는 연속성 관리](<https://www.reddit.com/r/writingadvice/comments/1vw2ns5>)
- [note 일본 · 설정을 먼저 추출한 뒤 대조하는 방법](<https://note.com/settei_check/n/nddb0362c2dfa>)
- [MDN · UTC 기준 날짜 변경](<https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCDate>)

[← E05](../E05/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[E07 →](../E07/)
