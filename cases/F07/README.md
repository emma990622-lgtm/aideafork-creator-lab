# F07 · AI가 줄인 문장의 숫자와 의미

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**한국어 작업 일지 8건에서 두 조건 모두 지정 단어와 숫자를 유지했다. 평균 길이는 43자에서 25.63자로 줄었지만 뜻이 달라진 문장이 있었다.**

| A · 자유로운 첫 문장 | B · 입력 사실과 길이 제한 |
|---|---|
| ![자유로운 첫 문장](./before.png) | ![입력 사실과 길이 제한](./after.png) |

[원기록을 보며 다시 쓴 문장](./corrected.png)

### 원기록을 보며 다시 쓴 문장

![원기록을 보며 다시 쓴 문장](./corrected.png)

## 측정 범위

고정된 여덟 기록에 각 조건을 한 번씩 실행했다. 문자의 수와 두 문자열의 포함 여부를 따로 쟀다. corrected.png는 원기록을 참고해 Codex가 다시 쓴 예문이다.

[측정값 전체](./metrics.json)

## 다시 해 보기

**입력**　[opening.json](../../inputs/writing/opening.json)

**코드**　[workshop.mjs](../../src/workshop.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/workshop.mjs F07
~~~

## 참고한 문제와 방법

- [Reddit conversas · 비슷해지는 개인 글에 대한 이야기](<https://www.reddit.com/r/conversas/comments/1v9n08k>)
- [V2EX · AI 초안과 글쓴이의 구체적인 표현](<https://www.v2ex.com/t/1246003>)
- [Habr · 반복 문구와 글의 리듬을 손본 경험](<https://habr.com/ru/articles/1090616/>)
- [note · 문장 교정 후에도 어색함이 남는 사례](<https://note.com/shinyat603/n/n615ebc9d743c>)
- [GOV.UK · 독자가 바로 이해할 수 있는 구체적인 표현](<https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/right-tone/>)

[← F06](../F06/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[F08 →](../F08/)
