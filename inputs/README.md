# 직접 만든 실험 입력

- [audio](audio)에는 Sound로 생성한 48kHz 스테레오 WAV 11개와 [생성 조건](audio/recipe.json)이 있습니다. C01의 세 쌍은 harbor, bay, dock 순서이고 각 a는 첫 시도, b는 시간표를 더한 시도입니다.
- [briefs](briefs)에는 Qwen3 4B의 미술과 게임 설정 제안 50개가 들어 있습니다. radio와 courier는 공통 콘셉트 하나씩, 나머지 네 파일에는 각각 여섯 쌍의 결과가 있습니다.
- [logic](logic)에는 직접 만든 게임 상황, 회의 메모, 인터뷰, 이야기와 판단 결과 96개가 있습니다.
- [writing](writing)에는 가상의 작업 기록 여덟 개로 실행한 한국어 첫 문장 16개가 있습니다.
- 이미지 생성에 사용한 지시는 [A08](../cases/A08/prompts.json), [B08](../cases/B08/prompts.json), [D01](../cases/D01/prompts.json), [E07](../cases/E07/prompts.json) 폴더에서 확인할 수 있습니다.

모델 출력은 실험 데이터로만 읽어 주세요. [실험 목록으로](../README.md)
