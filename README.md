<p align="center">
  <img src="assets/repo-logo.svg" alt="conference_field logo" width="100%">
</p>

# 🎓 Top-Tier Conference Deadlines & Journal Explorer

 

각 뷰로 바로 접속할 수 있는 주소:

- 🗓️ 달력: **https://leemgs.github.io/conference_field/#calendar**
- 📋 목록: **https://leemgs.github.io/conference_field/#list**
- 📊 대시보드: **https://leemgs.github.io/conference_field/#dashboard**
- 📚 저널: **https://leemgs.github.io/conference_field/#journals**
- 🎓 AI Expert: **https://leemgs.github.io/conference_field/#aiexpert**

**12개 분야 탑티어 학회**(ICML, AAAI, CVPR, SOSP, SIGCOMM, CHI, PLDI 등)의 논문 제출 마감일과 **8개 분야 309개 최우수·우수 저널**의 등급·SJR 정보를 한곳에서 조회할 수 있는 웹사이트입니다.

## ✨ 주요 기능

- **🗓️ 월별 달력 뷰** — 마감일을 달력 그리드에 분야별 색상으로 표시
- **📋 목록 뷰** — 다가오는 마감을 D-day 카운트다운과 함께 정렬, 지난 마감·미확인 학회는 접이식 분리
- **🗂️ 연도별 컨퍼런스 목록** — Field (industry view) 기준 2024년, 2025년, 2026년 및 2026년 하반기 목록을 선택 조회
- **🔍 검색·필터** — 학회 약어·전체 이름 검색, 결과별 인터넷 검색 팝업 / 분야 12종(시스템·AI·데이터·네트워크·보안·PL/SE·HCI·이론·HW·AR/VR·헬스·기타) / 상태(✅ 확정 · 🔮 예상)
- **🏆 등급 배지** — `data/list_conf.csv` 기준 최우수/우수 등급 표시
- **📚 저널 탐색** — Field (industry view) 목록의 8개 분야, 309개 최우수/우수 저널을 분야·등급·이름으로 검색하고 SJR 확인. **기준 연도 메뉴**로 연도별(2026년 하반기·2025년) 저널 목록을 선택 조회하고, **정렬**(SJR 높은순·저널명순·분야순)을 바꿀 수 있습니다 (컨퍼런스 연도별 목록과 동일한 방식)
- **⭐ 관심 학회(즐겨찾기)** — 학회 카드·검색 결과·상세 모달의 ☆를 누르면 브라우저(`localStorage`)에 저장되고, `★ 관심 학회만` 필터로 즐겨찾기한 학회의 마감만 모아 볼 수 있습니다
- **⬇ CSV 내려받기** — 목록 뷰에서 현재 검색·분야 필터가 적용된 학회 목록을 CSV로 내려받습니다
- **📊 대시보드 뷰** — **기준 연도 메뉴**로 요약 타일(전체/최우수/우수 학회 수)과 ① 카테고리(도메인)별 등급 현황을 연도별(기본 2026년 하반기·77개 / 2026·2025·2024 / 전체 마감일 추적 183개)로 선택 조회. ② 향후 12개월 월별 마감 현황(월 클릭 시 해당 월 목록) ③ 🇰🇷 한국 개최 학회 현황 및 🇯🇵 일본 개최 학회 현황(연도별: 학회명·제출마감일·개최지·학회 일정·학회 사이트) ④ 매년 학회별 등재 논문 수 차트는 마감일 정보가 있는 **마감일 추적 전체 목록** 기준입니다. 모든 차트는 표 뷰·툴팁·키보드 접근을 지원
- **🎓 AI Expert 뷰** — AI 전문가 인증 대상 **13개 최상위 학회**(ICML, ICLR, AAAI, NeurIPS, IJCAI, CVPR, ICCV, ECCV, ACL, EMNLP, NAACL, ICASSP, INTERSPEECH)를 조회. **기준 연도 메뉴**로 연도별 대상 리스트를 선택하고, 대상 학회 **검색**과 선택 연도의 **컨퍼런스 리스트 등재/미등재**를 요약(예: 2026년 하반기 기준 ICASSP·INTERSPEECH 미등재)하며, 13개 학회의 **월별 제출 일정**을 함께 열람 (데이터: [`docs/data/ai_expert.json`](docs/data/ai_expert.json))
- **🇰🇷🇯🇵 특별 관리 학회(빨간색 표기, 13개)** — ICML, ICLR, AAAI, NeurIPS, IJCAI, CVPR, ICCV, ECCV, ACL, EMNLP, NAACL, ICASSP, INTERSPEECH가 한국·일본에서 개최되면 대시보드 한국/일본 개최 표에 빨간색으로 강조됩니다 (목록 수정: `docs/assets/app.js`의 `KOREA_WATCH_IDS`, 개최지 판별: `KOREA_RE`·`JAPAN_RE`)
- **📅 ICS 구독 피드** — [`docs/conferences.ics`](docs/conferences.ics)를 구글 캘린더 등에서 URL로 구독
- **➕ 구글 캘린더 추가** — 학회 상세 모달에서 다음 마감을 원클릭 등록
- **🌙 다크모드** — 시스템 설정에 따라 자동 전환

> ⚠️ 마감일은 각 학회 공지 기준(대부분 AoE, UTC-12)입니다. `🔮 예상` 일정은 직전 개최
> 패턴 기반 추정치이므로 투고 전 반드시 공식 사이트에서 확인하세요.

## 📁 저장소 구조

```
conference_field/
├── data/
│   ├── list_conf.csv        # 학회 목록·분야·등급 (진실의 원천 ①)
│   └── list_journal.csv     # 2026년 하반기 저널 목록·분야·등급·SJR
├── field-conference-list-v37-20260820_200532.docx # 연도별 컨퍼런스 원본 문서
├── docs/                    # GitHub Pages 정적 사이트
│   ├── index.html           # 메인 페이지 (달력/목록 뷰)
│   ├── assets/
│   │   ├── style.css        # 스타일 (다크모드 지원)
│   │   ├── app.js           # 캘린더 렌더링/필터/모달 로직
│   │   ├── i18n.js          # 언어 전환
│   │   └── site.js          # 사이트 공통 로직
│   ├── data/
│   │   ├── conferences.json # 마감일 데이터 (빌드 산출물, 진실의 원천 ②)
│   │   ├── journals.json    # 저널 탐색용 데이터 (최신 기준 연도)
│   │   ├── journal_history.json # 연도별(2026 하반기·2025) 저널 목록
│   │   ├── ai_expert.json       # 연도별 AI Expert 대상 학회(13개) 목록
│   │   ├── conference_history.json # 2024~2026 연도별 컨퍼런스 목록
│   │   ├── paper_stats.json # 학회별 연도별 논문 수 (대시보드용)
│   │   └── paper_countries.json # OpenAlex 제1저자 소속 국가 분포
│   └── conferences.ics      # 구독용 ICS 피드 (자동 생성물)
├── scripts/
│   ├── build_data.py        # CSV + ccfddl → conferences.json 생성
│   ├── build_paper_stats.py # DBLP → paper_stats.json 갱신
│   ├── build_paper_countries.py # OpenAlex → paper_countries.json 갱신
│   ├── build_conference_history.py # DOCX → 연도별 컨퍼런스 JSON 생성
│   └── generate_ics.py      # conferences.json → ICS 피드 생성
├── tests/                  # 오프라인 회귀 테스트
└── README.md
```

## 🔧 마감일 데이터 갱신 방법

마감일은 커뮤니티가 관리하는 [ccfddl/ccf-deadlines](https://github.com/ccfddl/ccf-deadlines)
데이터셋과 CSV를 매칭해 생성합니다.

```bash
# 1. ccfddl 데이터셋 받기
git clone --depth 1 https://github.com/ccfddl/ccf-deadlines.git /tmp/ccfddl

# Python 3.12 + PyYAML 설치 (CI와 동일)
python3 -m pip install "PyYAML>=6"

# 2. 데이터 빌드 (docs/data/conferences.json 생성)
python3 scripts/build_data.py --ccfddl /tmp/ccfddl/conference

# 3. ICS 피드 재생성
python3 scripts/generate_ics.py
```

- 학회 추가/삭제/등급 변경은 `data/list_conf.csv`를 수정한 뒤 위 과정을 다시 실행합니다.
- ccfddl에 아직 없는 공식 확정 일정은 `scripts/build_data.py`의 `OVERRIDES`에 추가합니다. 현재 날짜 이후 일정이 있는 수동 항목만 자동 데이터에 적용되며, 공식 확정 미래 일정이 있으면 덮어쓰지 않습니다.
- 원본 디렉터리가 없거나 비어 있으면 빌드는 실패하고 기존 JSON을 보존합니다.
- ccfddl과 매칭되지 않는 일부 학회(ISSCC, LREC 등 30여 개)는 "마감일 미확인"으로 표시됩니다.

## 📊 논문 수 데이터 갱신 방법 (대시보드)

대시보드의 "매년 학회별 등재 논문 수"는 [`docs/data/paper_stats.json`](docs/data/paper_stats.json)을
사용합니다. 초기 시드는 학회 공식 발표 기반 **근사치**이며, 아래 스크립트로 DBLP 등재
기준 실측치로 갱신할 수 있습니다.

```bash
python3 scripts/build_paper_stats.py            # 최근 6개년
python3 scripts/build_paper_stats.py --from 2018 --to 2025
```

- 학회를 추가하려면 `paper_stats.json`의 `venues`에 `{"id", "label", "dblp"}` 항목을 넣고
  스크립트를 다시 실행합니다 (`id`는 `conferences.json`의 id, `dblp`는 `conf/nips` 형태의 DBLP 스트림 키).

## 📚 저널 데이터 갱신 방법

저널 목록은 `data/list_journal.csv`(진실의 원천)와 뷰용 산출물
[`docs/data/journals.json`](docs/data/journals.json)·
[`docs/data/journal_history.json`](docs/data/journal_history.json)로 관리합니다.

- **최신 목록 갱신**: `list_journal.csv`(및 동일 내용의 `journals.json`)를 수정합니다.
- **연도별(기준 연도) 목록**: 저널 뷰의 `기준 연도` 메뉴는 `journal_history.json`을 사용합니다.
  구조는 컨퍼런스의 `conference_history.json`과 동일하게 `versions` 배열이며,
  각 항목은 `{"key", "label", "note", "journals": [...]}` 형태입니다
  (예: `key: "2026-h2"`, `label: "2026년 하반기"`). 새 연도 에디션을 추가하려면
  `versions` 맨 앞(최신순)에 새 항목을 넣습니다. `key`가 매칭되면 뷰가 해당 목록을 표시하고,
  이력이 없으면 `journals.json`으로 폴백합니다.

## 🚀 로컬 실행

```bash
python3 -m http.server 8000 --directory docs
# http://localhost:8000 접속
```

## 🧪 오프라인 검증

```bash
python3 -m unittest discover -s tests -v
python3 -m compileall -q scripts
node --check docs/assets/app.js
node --check docs/assets/i18n.js
node --check docs/assets/site.js
```

테스트는 임시 파일과 예제 YAML만 사용하며 외부 데이터 API에 요청하지 않습니다.

## 🌐 GitHub Pages 배포

저장소 **Settings → Pages → Source**에서 `main` 브랜치의 `/docs` 폴더를 지정하면
https://leemgs.github.io/conference_field/ 로 서비스됩니다.

> 💡 `docs/assets/`의 CSS·JS를 수정해 배포할 때는 `docs/index.html`의
> `?v=YYYYMMDD` 버전 쿼리를 함께 올려 주세요. 브라우저가 이전 버전을 캐시하고
> 있어도 새 파일을 강제로 다시 받게 됩니다.
