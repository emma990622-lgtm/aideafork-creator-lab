# F06 · 세로 영상 자막과 조작부

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**가로 360, 세로 640인 예시에서 자막 상자와 조작부가 겹친 면적이 87.76%에서 0%로 줄었다.**

| A · 하단 정렬 | B · 충돌 영역 피하기 |
|---|---|
| ![하단 정렬](./before.png) | ![충돌 영역 피하기](./after.png) |

## 측정 범위

가상의 조작부를 올린 정지 화면이다. 두 사각형의 합집합과 자막 상자의 교집합을 자막 상자 전체 면적으로 나눴다. 실제 서비스의 고정 규격으로 쓸 수 없다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[workshop.mjs](../../src/workshop.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/workshop.mjs F06
~~~

## 참고한 문제와 방법

- [Reddit CapCut · 릴스 편집에서 버튼과 설명을 피할 영역](<https://www.reddit.com/r/CapCut/comments/1h4swn6>)
- [note · 세로 영상 위에 조작부 위치를 겹쳐 확인하기](<https://note.com/kaka_digital/n/ndb3722e34987>)
- [YouTube 도움말 · Shorts 편집 시 시각 가이드](<https://support.google.com/youtube/answer/16215842?hl=en>)

[← F05](../F05/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[F07 →](../F07/)
