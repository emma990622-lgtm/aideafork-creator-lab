# D01 · 타이틀에 메뉴 자리 남기기

AI 생성 이미지와 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**왼쪽 메뉴 영역 228,852픽셀에서 남색 글자와 대비가 4.5대 1 미만인 배경 비율이 54.345%에서 0%가 됐다.**

| A · 중앙의 주인공 | B · 왼쪽에 물안개 |
|---|---|
| ![중앙의 주인공](./before.png) | ![왼쪽에 물안개](./after.png) |

## 측정 범위

가로 1,672×세로 941인 두 생성 이미지에서 같은 사각형을 검사했다. 상대 휘도로 각 배경 픽셀과 글자색을 대조한다. 4.5는 일반 텍스트의 참고 기준으로 택했다. 화면 전체의 접근성 적합성 평가는 아니다. 저장소 갤러리에서 메뉴를 겹쳐 볼 수 있다.

[측정값 전체](./metrics.json)

ControlNet처럼 위치를 정하는 입력이 있는 도구라면 메뉴 영역과 캐릭터 위치를 스케치로 줄 수도 있습니다. 이번 실험에서는 첫 그림과 글로 구도를 주문했습니다.

## 다시 해 보기

**입력**　[prompts.json](../../cases/D01/prompts.json)

**코드**　[layout.mjs](../../src/layout.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/layout.mjs
~~~

이미 생성한 시안이 포함돼 있습니다. 명령은 보관된 이미지에서 측정과 도안 작업을 재현합니다. 새 그림을 만들 때에는 prompts.json에서 사용한 요청을 확인하세요.

## 참고한 문제와 방법

- [note 일본 · 생성 그림의 구도와 여백을 설명하는 법](<https://note.com/setsuna_labo/n/n0e57f80b197c>)
- [Reddit PromptEngineering · 빈 공간을 조용한 표면으로 설명하는 방법](<https://www.reddit.com/r/PromptEngineering/comments/1yume28/describe_a_quiet_surface_instead_of_asking_image/>)
- [Graphic Design Stack Exchange · 사진 위 글자 가독성](<https://graphicdesign.stackexchange.com/questions/18968/what-is-the-best-way-to-write-text-over-a-photo-so-that-it-can-easily-be-read>)
- [W3C · 일반 글자 대비 기준과 계산법](<https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum>)
- [논문 · Zhang 외 · ControlNet의 위치 조건과 경계·깊이 입력](<https://arxiv.org/abs/2302.05543>)

[← C10](../C10/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[D02 →](../D02/)
