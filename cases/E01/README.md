# E01 · 게임 보상 지급과 장부 확인

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**가상 퀘스트 8개에서 지급 행동 오류가 대사만으로는 6개, 장부를 포함하면 1개였다. 규칙으로 판정한 결과도 대조했다.**

| A · 대사만 제공 | B · 게임 상태 추가 |
|---|---|
| ![대사만 제공](./before.png) | ![게임 상태 추가](./after.png) |

## 측정 범위

8개 상황을 만든 소규모 행동 선택 시험이다. 첫 조건에는 장부가 없다. 두 번째에는 장부와 명시적인 분기 기준을 넣었다. 최종 검사는 인벤토리의 규칙 자체를 사용하므로 AI 정확도 향상으로 해석할 수 없다. 실제 거래, 동시 요청 처리, 게임 서버 연동은 포함하지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[npc.json](../../inputs/logic/npc.json)

**코드**　[audit.mjs](../../src/audit.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/audit.mjs E01
~~~

## 참고한 문제와 방법

- [Reddit · AI RPG에서 사라진 설정과 되살아나는 NPC](<https://www.reddit.com/r/ChatGPTGaming/comments/1w9cc4h>)
- [Reddit · 퀘스트와 물체를 별도 게임 상태로 저장한 사례](<https://www.reddit.com/r/aigamedev/comments/1u89aye>)
- [V2EX · 역할극 서비스의 장기 기억과 상태 관리](<https://www.v2ex.com/t/1208164>)
- [Godot 매뉴얼 · 상태에 따른 행동 분리](<https://docs.godotengine.org/en/3.2/tutorials/misc/state_design_pattern.html>)

[← D07](../D07/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[E02 →](../E02/)
