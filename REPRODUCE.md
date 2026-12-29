# 다시 실행하기

[실험 48개로 돌아가기](README.md)

## 보는 데 필요한 것

GitHub의 각 폴더에서 두 이미지와 코드, 측정값을 바로 볼 수 있습니다. 전체 ZIP을 내려받은 경우 먼저 압축을 풀고 index.html을 여세요. 별도 서버 없이 같은 폴더의 자료를 읽습니다. 오디오를 들을 때는 볼륨을 작게 시작하세요. MP4는 무음이고 GIF는 동작을 살펴보는 용도입니다. D03~D06의 속도 기준은 MP4입니다.

## 어떤 실험인가요

- Blender에서 항구의 소품을 만들고 GLB와 OBJ를 다시 읽었습니다. A06의 움직임은 애니메이션이 들어 있는 GLB에도 담았습니다. 사진풍 장면 A08은 A01을 입력으로 한 이미지 생성과 눈으로 확인한 부품 수입니다.
- 로컬 Qwen3 4B Instruct 2507 Q4_K_M 출력 162개를 보관했습니다. 미술·게임 설정 50개, 게임·문서 판단 96개, 한국어 글쓰기 16개입니다. 입력 세트와 시드를 반복한 소규모 실험입니다. 같은 모델의 출력들이므로 서로 다른 사람의 평가로 보지 마세요.
- 이미지 생성본은 A08, B08, D01, E07에 있습니다. prompts.json과 원본 시안을 함께 보관했습니다. B08 최종 아이콘은 코드로 다시 그렸습니다. E07 표는 직접 지은 수치입니다.
- C01~C10에 쓰인 음악과 소리는 Sound로 직접 생성했습니다. [생성 조건](inputs/audio/recipe.json)과 WAV 11개를 넣었습니다. 반복·강조·필터 실험에 동일한 소스가 다시 쓰입니다. 음악적 선호를 검증한 청취자 연구는 수행하지 않았습니다.
- 나머지 예제 중 일부는 원인을 한 가지씩 격리하기 위해 잘못된 설정, 잡점, 위상 반전, 흔들림을 직접 넣었습니다. 각 실험의 측정 범위를 함께 읽어 주세요.

## 환경과 순서

재현용 새 사본에서 실행하세요. 출력 명령은 같은 이름의 결과를 다시 씁니다. 명령의 기준 경로는 이 파일이 있는 폴더입니다. 확인 환경은 Windows, Node.js 26.13.1, Python 3.13.18, Blender 5.3.0입니다. 글자 렌더링에는 시스템의 Arial과 맑은 고딕 또는 Noto Sans CJK KR을 씁니다. 글꼴과 렌더러가 다르면 글자 폭, 윤곽, 파일 바이트가 달라질 수 있습니다.

### 1. 의존성

Node와 npm이 필요합니다. Python은 별도 가상 환경을 권장합니다. 아래 python은 그 환경에서 실행합니다. 소리와 영상에는 imageio-ffmpeg가 제공하는 FFmpeg 바이너리를 사용합니다.

~~~sh
npm ci --ignore-scripts --no-audit --no-fund
python -m pip install -r requirements.txt
~~~

### 2. 이미 들어 있는 결과부터 검사

~~~sh
node src/verify.mjs
python src/check_media.py
~~~

첫 명령은 폴더, 원본, 로컬 링크, 이미지와 메시, 일부 대표 지표를 읽습니다. 두 번째는 미디어를 다시 디코딩하고 runs/frames.png와 runs/decoded.json을 만듭니다. D04의 압축 후 정지 패치 값도 여기서 계산합니다.

### 3. 다시 만들기

아래 순서를 따르세요. 3D를 건너뛰면 A01~A07과 A06의 GIF는 기존 파일을 그대로 봅니다. blender가 명령 경로에 없으면 해당 실행 파일의 경로를 사용하세요.

~~~sh
blender -b -t 5 --factory-startup --python-exit-code 1 -P src/models.py
node src/hinge.mjs
node src/pixels.mjs
node src/layout.mjs
node src/motion.mjs
node src/audit.mjs
node src/workshop.mjs
python src/listen.py
python src/encode.py
node src/waves.mjs
node src/build.mjs
node src/verify.mjs
python src/check_media.py
~~~

각 실험 폴더의 README에서 하나씩 돌리는 순서도 볼 수 있습니다. A08의 눈으로 센 부품 수는 자동 재생성 대상에서 제외했습니다. C01·C09·C10의 편집하지 않은 테이크는 입력 WAV를 그대로 복사합니다. 오디오 정렬과 음량의 수치는 WAV 기준입니다. MP3는 미리듣기용으로 인코딩합니다.

### 4. 선택 사항 · 모델 다시 실행

기본 재현에는 모델이 필요 없습니다. 모델이 준비돼 있다면 node-llama-cpp 3.22.4가 설치된 폴더를 AI_LIB_DIR, Qwen3-4B-Instruct-2507-Q4_K_M.gguf 경로를 QWEN_MODEL로 지정할 수 있습니다. 스크립트가 기대하는 모델의 SHA-256은 각 파일 첫 부분에서 확인할 수 있습니다. 모델 파일이나 인증 정보는 저장소에 없습니다.

[미술·게임 설정](src/direct.mjs), [게임·문서 판단](src/logic.mjs), [한국어 글쓰기](src/write.mjs)에서 받은 첫 인수가 출력 폴더입니다. 원본 보관을 위해 아래 경로처럼 새 결과를 분리하세요.

~~~sh
node src/direct.mjs runs/briefs
node src/logic.mjs runs/logic
node src/write.mjs runs/writing
~~~

이 결과를 기존 inputs와 비교해 보세요. 새 출력은 자동 반영되지 않습니다. 같은 시드여도 하드웨어나 모델 실행 환경에 따라 달라질 수 있습니다. 새 출력으로 계산할 때는 별도 사본을 만들고, 그 사본의 inputs에서 해당 폴더만 바꾸세요. catalog.json에 쓴 요약과 README는 이 저장소의 원본에 대응합니다. 조건을 변경한 뒤에는 새 metrics.json의 숫자를 읽고 요약도 다시 확인해야 합니다.

## 결과 해석

실험의 목표는 다른 제작자가 같은 질문을 자기 파일에 적용해 보도록 돕는 것입니다. 입증한 범위는 함께 제공한 합성 장면과 출력에 한정됩니다. 논문은 방법의 근거 또는 관련 연구이고 같은 모델, 데이터셋, 평가 절차를 모두 재현한 결과로 표시하지 않습니다. 출처 링크는 온라인에서 열립니다. 원문을 확인하기 어려워 검색 발췌를 활용한 항목은 각 실험에서 표시합니다.

같은 PC의 분리된 사본에서 48개 측정 JSON을 대조했습니다. Blender가 내보낸 삼각형 순서를 무시하고 방향을 유지해 대조하니 면 구성과 꼭짓점 위치가 일치했습니다. 일부 UV는 약 0.00000012 이내로 달랐고 다시 렌더한 화분 그림의 채널 값은 8비트 기준 최대 1만큼 달랐습니다. 같은 파일 바이트가 필요한 경우에는 저장소의 원본을 사용하세요.
