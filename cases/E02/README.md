# E02 · 배가 통과할 수 있는 수로

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**네 개의 수문을 지나는 8개 지도에서 출구에 닿은 경우가 0개에서 8개가 됐다. 각 경로를 코드로 확인했다.**

| A · 통과를 요청 | B · 이웃 수문 조건 추가 |
|---|---|
| ![통과를 요청](./before.png) | ![이웃 수문 조건 추가](./after.png) |

## 측정 범위

출발점 (0,1), 목적지 (5,8)이다. 수문 위치와 상하좌우 경로를 독립적으로 확인했다. 첫 번째 조건은 길이 있어야 한다는 요청만, 두 번째는 이 구조에서 성립하는 이웃 통로 조건을 함께 사용했다.

[측정값 전체](./metrics.json)

MarioGPT 논문은 에이전트가 생성한 스테이지를 직접 통과하는지 시험합니다. 제 수로에서는 중력과 점프가 없으니 이동 가능한 칸을 모두 방문하는 검사로 충분했어요.

## 다시 해 보기

**입력**　[canal.json](../../inputs/logic/canal.json)

**코드**　[audit.mjs](../../src/audit.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/audit.mjs E02
~~~

## 참고한 문제와 방법

- [GameDev Stack Exchange · 절차 생성한 지도에서 닿지 않는 방](<https://gamedev.stackexchange.com/questions/135204/avoid-unreachable-rooms-in-duengons/135205>)
- [Qiita · 던전 설계와 구역 간 연결](<https://qiita.com/kyooooooooma/items/a8ee1157b89b7f744098>)
- [Godot 커뮤니티 · 텍스트로 만든 던전 플러그인 사례](<https://forum.godotengine.org/t/genmap-plugin-que-genera-mazmorras-2d-desde-un-prompt-con-ia-local-gratis-sin-api-keys/145104>)
- [Godot 매뉴얼 · 격자 경로와 이동 방식](<https://docs.godotengine.org/en/4.2/classes/class_astargrid2d.html>)
- [논문 · MarioGPT 4.2절 · 경로 탐색으로 생성한 지도의 플레이 가능성 확인](<https://arxiv.org/abs/2302.05981>)

[← E01](../E01/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[E03 →](../E03/)
