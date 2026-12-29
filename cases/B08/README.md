# B08 · 랜턴을 실제 32×32·8색으로

AI 생성 이미지와 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**두 번째 생성 시안에도 RGB가 28,373종 있었다. 코드로 새로 그린 최종 아이콘은 실제 32×32, 8색이다.**

| A · 첫 생성 시안 | B · 격자를 요청한 시안 |
|---|---|
| ![첫 생성 시안](./before.png) | ![격자를 요청한 시안](./after.png) |

[32×32 결과 확대](./native-zoom.png) · [실제 8색 PNG](./native.png)

### 32×32 결과 확대

![32×32 결과 확대](./native-zoom.png)

## 측정 범위

두 생성 이미지는 그대로 보관했다. 보조 지표는 가로세로 32등분한 각 구역에서 가중 RGB 밝기의 최댓값과 최솟값 차이가 48을 넘는지 센다. 이는 자체 진단값이다. 마지막 도안은 수동 설계한 별도 픽셀 그림이다.

[측정값 전체](./metrics.json)

PAPify 논문은 생성 도중에 격자와 색을 제한합니다. 이번에는 생성이 끝난 파일을 검사하고 필요한 규격으로 다시 그렸어요.

## 다시 해 보기

**입력**　[prompts.json](../../cases/B08/prompts.json)

**코드**　[pixels.mjs](../../src/pixels.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/pixels.mjs B08
~~~

이미 생성한 시안이 포함돼 있습니다. 명령은 보관된 이미지에서 측정과 도안 작업을 재현합니다. 새 그림을 만들 때에는 prompts.json에서 사용한 요청을 확인하세요.

## 참고한 문제와 방법

- [디시인사이드 인디 게임 개발 · 여러 달 AI 도트를 제작한 후기](<https://gall.dcinside.com/mgallery/board/view/?id=game_dev&no=220726>)
- [Reddit StableDiffusion · 생성된 픽셀 그림의 불규칙한 격자](<https://www.reddit.com/r/StableDiffusion/comments/1ly66bz>)
- [V2EX · 32칸 캐릭터를 픽셀 단위로 생성하는 방법](<https://v2ex.com/t/1213013>)
- [바하무트 · 픽셀 캐릭터와 AI 그림을 오가며 겪은 시행착오](<https://forum.gamer.com.tw/C.php?bsn=77990&snA=300>)　(검색 발췌 확인)
- [MDN · 픽셀 미리보기 확대 설정](<https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/imageSmoothingEnabled>)
- [논문 · PAPify · 생성 과정에서 격자와 팔레트를 제한하는 연구](<https://arxiv.org/abs/2611.40102>)

[← B07](../B07/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[C01 →](../C01/)
