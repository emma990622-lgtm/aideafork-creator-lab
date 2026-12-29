# B04 · 걸을 때 달라지는 모자

로컬 AI의 캐릭터 설정과 합성 프레임　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**8프레임 중 모자의 위치와 색이 달라진 5장을 찾아 같은 모자 도안으로 고정했다. 목도리와 발의 움직임은 남겼다.**

![왼쪽 A와 오른쪽 B를 동시에 재생](./compare.gif)

| A · 색·위치 변화 삽입 | B · 모자 도안 공유 |
|---|---|
| ![색·위치 변화 삽입](./before.png) | ![모자 도안 공유](./after.png) |

[B 아틀라스](./after-atlas.png) · [A 아틀라스](./before-atlas.png)

## 측정 범위

캐릭터 지정은 inputs/briefs/courier.json에 있다. 실제 작화는 코드로 했다. 44×44 셀 안의 30×11 영역을 몸의 상하 오프셋으로 보정해 비교한다. 고정 머리와 흔들리는 스카프는 별도 도형이다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[courier.json](../../inputs/briefs/courier.json)

**코드**　[pixels.mjs](../../src/pixels.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/pixels.mjs B04
~~~

## 참고한 문제와 방법

- [디시인사이드 · 격투 게임용 도트의 캐릭터 일관성 질문](<https://gall.dcinside.com/mgallery/board/view/?id=chatgpt&no=152890>)　(검색 발췌 확인)
- [Reddit gamedevbrasil · 첫 프레임을 직접 그린 뒤 AI를 활용한 사례](<https://www.reddit.com/r/JogosIndiesBR/comments/1yp0xfe/está_muito_ia_slop_isso_aqui/>)
- [Qiita · AI와 도트 걷기 애니메이션 제작 과정](<https://qiita.com/warotarock/items/c01a29e2b5f1bcf24df0>)
- [Aseprite 문서 · 스프라이트 구조](<https://aseprite.org/docs/sprite>)

[← B03](../B03/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[B05 →](../B05/)
