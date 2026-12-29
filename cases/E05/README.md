# E05 · 인터뷰 원문 인용과 관련성

로컬 Qwen3 4B 출력과 코드 검사　|　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)

**원문과 일치한 인용은 7/8에서 8/8로 늘었다. 질문에 맞는 문장까지 고른 건수는 두 조건 모두 7/8이었다.**

| A · 인용문 직접 출력 | B · 줄 번호로 원문 추출 |
|---|---|
| ![인용문 직접 출력](./before.png) | ![줄 번호로 원문 추출](./after.png) |

## 측정 범위

각 묶음은 직접 작성한 세 문장과 질문 한 개로 구성했다. 첫 조건에서 반환된 문장이 세 문장 중 하나와 완전히 같아야 원문 일치로 인정했다. 관련성은 미리 지정한 문장과 비교했다. 실제 운영에는 ‘근거 없음’ 선택지도 필요하다.

[측정값 전체](./metrics.json)

ALCE 논문에서도 답의 정확성과 인용 품질을 나눠 평가합니다. 저는 짧은 인터뷰에 맞게 원문 일치와 질문 적합성 두 칸을 만들었습니다.

## 다시 해 보기

**입력**　[quote.json](../../inputs/logic/quote.json)

**코드**　[audit.mjs](../../src/audit.mjs)

[준비 과정](../../REPRODUCE.md)을 마친 새 사본에서 저장소 최상위 폴더를 기준으로 실행합니다.

~~~sh
node src/audit.mjs E05
~~~

## 참고한 문제와 방법

- [OpenAI 개발자 커뮤니티 · 직접 인용과 출처를 맞추는 질문](<https://community.openai.com/t/force-chatgpt-to-not-lie-about-direct-quotes/27435>)
- [Reddit · 책 속에서 찾을 수 없는 인용문에 대한 경험](<https://www.reddit.com/r/Bard/comments/1apgmxm>)
- [JSON Schema · 줄 번호 후보 제한](<https://json-schema.org/understanding-json-schema/reference/enum>)
- [논문 · Gao 외 · ALCE에서 답의 정확성과 인용 품질을 나누는 기준](<https://aclanthology.org/2023.emnlp-main.398/>)

[← E04](../E04/)　[실험 목차로 돌아가기](../../README.md) · [실행 환경](../../REPRODUCE.md)　[E06 →](../E06/)
