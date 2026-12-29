# F04 · 타일 끝에 묻은 옆 그림의 색

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**물과 벽돌을 나란히 둔 띠에서 경계를 가로로 4배 확대했다. 이웃색을 읽은 표본이 8,192개 중 128개에서 0개가 됐다.**

| A · 붙어 있는 타일 | B · 가장자리 한 칸 복사 |
|---|---|
| ![붙어 있는 타일](./before.png) | ![가장자리 한 칸 복사](./after.png) |

[B 아틀라스](./after-atlas.png) · [A 아틀라스](./before-atlas.png)

## 측정 범위

가로 선형 보간을 계산한 결과를 64줄에 반복했다. 투명 여백을 넣는 경우나 카메라 반올림 문제는 포함하지 않았다. 두 가지 소스 아틀라스도 저장했다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[workshop.mjs](../../src/workshop.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/workshop.mjs F04
~~~

## 참고한 문제와 방법

- [Game Development Stack Exchange · 타일 가장자리의 이웃색](<https://gamedev.stackexchange.com/questions/200449/how-to-fix-texture-atlas-border-bleeding>)
- [Qiita · 2D 스프라이트 사이의 선과 색 번짐](<https://qiita.com/kyasu/items/2148ed33b56745a6518a>)
- [Godot 포럼 · 캐릭터 애니메이션의 아틀라스 여백](<https://forum.godotengine.org/t/problem-with-player-animation-using-texture-filter-nearest/74787>)
- [Unity · 아틀라스 패딩 설정](<https://docs.unity3d.com/cn/6000.0/ScriptReference/Sprites.AtlasSettings-paddingPower.html>)

[← F03](../F03/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[F05 →](../F05/)
