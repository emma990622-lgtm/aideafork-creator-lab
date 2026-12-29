# F05 · 재사용하는 이펙트의 초기화

직접 만든 합성 조건으로 재현　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**효과 1,920개를 띄울 때 새로 만든 효과 객체는 1,920개에서 120개로 줄었다. 181회 갱신에서 위치·색·투명도와 ID가 일치했다.**

| A · 매번 새 객체 | B · 회수하고 다시 사용 |
|---|---|
| ![매번 새 객체](./before.png) | ![회수하고 다시 사용](./after.png) |

## 측정 범위

자바스크립트 예제는 0~159번에만 입자를 생성하고 180번까지 상태를 대조한다. 효과 레코드만 세며 배열이나 검사용 기록의 할당은 세지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**코드**　[workshop.mjs](../../src/workshop.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/workshop.mjs F05
~~~

## 참고한 문제와 방법

- [Godot 포럼 · 반복적으로 생기고 사라지는 탄환](<https://forum.godotengine.org/t/adding-and-removings-hundred-of-objects-potentially-per-frame-good-or-bad/79238>)
- [Qiita · Unity 파티클 시스템을 재사용하는 과정](<https://qiita.com/KeichiMizutani/items/fc22a6037447d840adc2>)
- [Game Development Stack Exchange · 재사용 시 남는 입자 상태](<https://gamedev.stackexchange.com/questions/60706/particleeffectpool-obtain-not-resetting-particles/70005>)
- [Unity · ObjectPool.Get과 파티클 반환 예제](<https://docs.unity3d.com/ja/6000.0/ScriptReference/Pool.ObjectPool_1.Get.html>)

[← F04](../F04/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[F06 →](../F06/)
