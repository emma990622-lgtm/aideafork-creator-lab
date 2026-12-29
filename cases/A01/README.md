# A01 · 라디오에 빛이 맺히는 모서리

Blender 모델과 재가져오기 실험　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**같은 라디오의 외함 모서리를 0mm와 5mm로 비교했다. 내보낸 삼각형 수는 38,268개에서 39,932개가 됐다.**

[A 모델 · GLB](./before.glb)　[B 모델 · GLB](./after.glb)　Blender로 가져와 각도를 바꿔 보세요.

| A · 날카로운 외함 | B · 5mm 모서리 |
|---|---|
| ![날카로운 외함](./before.png) | ![5mm 모서리](./after.png) |

## 측정 범위

폭 300mm 모델의 조정 대상은 외함과 앞뒤 판이다. 손잡이와 다이얼의 기존 마감은 유지했다. 같은 Cycles 설정으로 렌더하고 GLB를 빈 장면에 다시 불러와 표면 비용을 셌다. 미적 선호 점수는 매기지 않았다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[radio.json](../../inputs/briefs/radio.json) · [finish.json](../../inputs/briefs/finish.json)

**코드**　[models.py](../../src/models.py)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py -- A01
~~~

## 참고한 문제와 방법

- [디시인사이드 AI 게임 개발 · 생성 메시를 실제 게임에 쓰는 과정](<https://gall.dcinside.com/mgallery/board/view/?id=aidevelop&no=6185>)　(검색 발췌 확인)
- [Blender Artists · 지나치게 날카로운 모서리와 반사](<https://blenderartists.org/t/who-has-tips-for-photo-realism-in-cycles/1132314/53>)
- [Blender Stack Exchange · 각진 기하 모델의 현실감](<https://blender.stackexchange.com/questions/247/how-can-i-make-sharp-geometric-3d-models-look-more-realistic/681>)
- [Blender 매뉴얼 · 베벨 폭과 분할](<https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/bevel.html>)　(검색 발췌 확인)

[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[A02 →](../A02/)
