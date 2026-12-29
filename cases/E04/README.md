# E04 · 회의록에서 미정인 담당자

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**담당자가 미정인 가상 업무 네 개에서 이름이 잘못 들어간 건수가 4건에서 1건으로 줄었다. 한 건은 여전히 확인이 필요하다.**

| A · 이름만 선택 가능 | B · 미정과 수락 조건 추가 |
|---|---|
| ![이름만 선택 가능](./before.png) | ![미정과 수락 조건 추가](./after.png) |

## 측정 범위

실제 회의 기록은 쓰지 않았다. 사람 이름만 고르게 한 양식은 구조적으로 미정을 맞힐 수 없다. 두 번째 조건은 선택지와 지시를 함께 바꾼 실험이다. 전체 정답은 4/8에서 7/8이었다. 근거 줄을 사람이 점검하는 절차는 추가 권고다.

[측정값 전체](./metrics.json)

Maynez 등의 요약 연구를 참고해 근거가 있는 정보와 추정을 나눴습니다. 회의록의 담당자가 원문에서 실제로 일을 맡았는지가 이번 기준입니다.

## 다시 해 보기

**입력**　[notes.json](../../inputs/logic/notes.json)

**코드**　[audit.mjs](../../src/audit.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/audit.mjs E04
~~~

## 참고한 문제와 방법

- [Reddit · AI 회의록이 화자와 담당자를 혼동한 경험](<https://www.reddit.com/r/Notion/comments/1s1dr9n>)
- [note 일본 · 미정인 업무의 담당자가 생기는 사례](<https://note.com/enasan7/n/n513cad471380>)
- [note 일본 · 제안과 확정된 사안을 나누는 방법](<https://note.com/ymtr_app/n/n3bf95e5759c5>)
- [JSON Schema · 선택 가능한 값을 제한하는 enum](<https://json-schema.org/understanding-json-schema/reference/enum>)
- [논문 · Maynez 외 · 요약이 입력 자료에 충실한지 평가한 연구](<https://aclanthology.org/2020.acl-main.173/>)

[← E03](../E03/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[E05 →](../E05/)
