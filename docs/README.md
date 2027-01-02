# conference_field docs

> 이 폴더는 **탑티어 학회 마감일·저널 탐색기**의 GitHub Pages 사이트입니다. 한 페이지(`index.html`) 안의 5개 뷰가 `data/*.json` 7개를 읽어 달력·목록·대시보드·저널·AI Expert 화면을 그리고, 매일 GitHub Actions가 데이터와 ICS 피드를 갱신합니다.

사이트: <https://leemgs.github.io/conference_field/>

## 한눈에 보기

| 항목 | 값 | 근거 |
|---|---|---|
| HTML 페이지 | **1개** (`index.html`, 뷰 5개: `#calendar` `#list` `#dashboard` `#journals` `#aiexpert`) | `index.html` `data-view` |
| 마감일 추적 학회 | **183개** (최우수 66 · 우수 117), 12개 분야 | `data/conferences.json` |
| 저널 | **309개** (최우수 120 · 우수 189), 8개 분야 | `data/journals.json` |
| 연도별 컨퍼런스 목록 | 4판 — 2026 하반기 77 · 2026 99 · 2025 99 · 2024 93 | `data/conference_history.json` |
| AI Expert 대상 | 13개 학회, 연도판 4개 | `data/ai_expert.json` |
| ICS 피드 | `VEVENT` 229개 | `conferences.ics` |
| 데이터 갱신일 | 마감일·논문 수·국가 통계 2027-01-01 / 저널 2026-09-15 | 각 JSON의 `updated` |
| 자동 갱신 | 매일 18:00 UTC (한국시간 익일 03:00) | `.github/workflows/update.yml` |
| 접근 | 접속 코드 게이트 — 코드가 아니라 **SHA-256 해시만** 저장 | `config/access.json`, `assets/site.js` |

```mermaid
xychart-beta
    title "분야별 마감일 추적 학회 수 (conferences.json, 183개)"
    x-axis [ "ai", "hw", "sys", "sec", "net", "hci", "data", "plse", "theory", "health", "arvr", "etc" ]
    y-axis "학회" 0 --> 40
    bar [37, 23, 21, 19, 18, 17, 16, 13, 11, 4, 3, 1]
```

```mermaid
xychart-beta
    title "분야별 저널 수 (journals.json, 309개)"
    x-axis [ "Computer Sci.", "Materials", "Elec. Eng.", "Chemistry", "Etc", "Math", "Multidisc.", "Decision Sci." ]
    y-axis "저널" 0 --> 150
    bar [147, 50, 40, 33, 17, 11, 7, 4]
```

> [!NOTE]
> 막대 값은 JSON의 `field` 값을 센 것입니다(산출). 저널 분야 이름은 축에 맞게 줄였습니다 — 원문: Computer Science, Materials Science, Electrical and Electronic Engineering, Chemistry, Etc, Mathematics, Multidisciplinary, Decision Sciences _ Information Systems and Management.

## 페이지(뷰) 맵

| 뷰 (`index.html#…`) | 무엇을 보여 주나 | 읽는 데이터 |
|---|---|---|
| 🗓️ `#calendar` | 월별 달력에 마감일을 분야별 색으로 표시 | `conferences.json` |
| 📋 `#list` | 다가오는 마감 D-day 정렬, 지난 마감·미확인 접기, 연도별 목록 선택, CSV 내려받기 | `conferences.json`, `conference_history.json` |
| 📊 `#dashboard` | 요약 타일, 분야별 등급 현황, 향후 12개월 월별 마감, 한국·일본 개최 학회, 학회별 연도별 논문 수 | `conferences.json`, `conference_history.json`, `paper_stats.json`, `paper_countries.json` |
| 📚 `#journals` | 저널을 분야·등급·이름으로 검색, SJR, 기준 연도 선택, 정렬 | `journals.json`, `journal_history.json` |
| 🎓 `#aiexpert` | AI 전문가 인증 대상 13개 학회, 연도별 등재/미등재, 월별 제출 일정 | `ai_expert.json`, `conference_history.json`(등재 여부), `conferences.json` |

`<title>`: **탑티어 학회 마감일·저널 탐색기**. 스크립트는 `assets/site.js`(게이트) → `assets/i18n.js`(언어 전환) → `assets/app.js`(모든 뷰 렌더링) 순서로 불러옵니다.

## 데이터 흐름

```mermaid
flowchart LR
    subgraph SRC["📥 원천"]
        CSV[("data/list_conf.csv<br/>학회 · 분야 · 등급")]
        JCSV[("data/list_journal.csv<br/>저널 · SJR")]
        CCF[("ccfddl/ccf-deadlines<br/>마감일 YAML")]
        DBLP[("DBLP")]
        OA[("OpenAlex")]
        DOCX[("field-conference-list-v37 .docx")]
    end
    subgraph SCR["⚙️ scripts/"]
        BD["build_data.py"]
        ICS["generate_ics.py"]
        PS["build_paper_stats.py"]
        PC["build_paper_countries.py"]
        CH["build_conference_history.py"]
    end
    subgraph DATA["📁 docs/data"]
        CJ[("conferences.json")]
        PSJ[("paper_stats.json")]
        PCJ[("paper_countries.json")]
        CHJ[("conference_history.json")]
        JJ[("journals.json · journal_history.json")]
        AIJ[("ai_expert.json")]
    end
    FEED[("docs/conferences.ics")]
    CSV --> BD
    CCF --> BD --> CJ --> ICS --> FEED
    DBLP --> PS --> PSJ
    OA --> PC --> PCJ
    DOCX --> CH --> CHJ
    JCSV -.->|"수동 동기화"| JJ
    subgraph WEB["🌐 index.html + assets/app.js"]
        V["달력 · 목록 · 대시보드 · 저널 · AI Expert"]
    end
    CJ --> V
    PSJ --> V
    PCJ --> V
    CHJ --> V
    JJ --> V
    AIJ --> V
    WF["🤖 update.yml<br/>매일 18:00 UTC"] -->|"실행"| BD
    WF --> ICS
    WF --> PS
    WF --> PC
```

> [!NOTE]
> 매일 워크플로는 `build_data.py` → `generate_ics.py` → `build_paper_stats.py` → `build_paper_countries.py`를 돌리고, `docs/data`와 `docs/conferences.ics`에 변경이 있을 때만 커밋합니다. DBLP·OpenAlex 단계는 실패해도 나머지를 커밋합니다. `conference_history.json`·저널·AI Expert 데이터는 워크플로가 만들지 않습니다.

## 기능 카드

| | 기능 | 하는 일 | 근거 |
|---|---|---|---|
| 🔍 | 검색·필터 | 약어·전체 이름 검색, 분야 12종, 상태(✅ 확정 · 🔮 예상) | 루트 README "주요 기능" |
| 🏆 | 등급 배지 | `data/list_conf.csv` 기준 최우수/우수 | `conferences.json` `rating` |
| ⭐ | 관심 학회 | ☆로 즐겨찾기(`localStorage`), `★ 관심 학회만` 필터 | 루트 README |
| 🇰🇷🇯🇵 | 특별 관리 학회 | 13개 학회가 한국·일본에서 열리면 대시보드 표에 빨간색 강조 | `app.js` `KOREA_WATCH_IDS`, `KOREA_RE`, `JAPAN_RE` |
| 📅 | 캘린더 연동 | ICS 구독 피드, 상세 모달에서 구글 캘린더 추가 | `conferences.ics`, 루트 README |
| ♿ | 차트 접근성 | 모든 차트가 표 뷰·툴팁·키보드 접근 지원 | 루트 README "대시보드 뷰" |
| 🌙 | 다크모드 | 시스템 설정에 따라 자동 전환 | `assets/style.css` |

> [!WARNING]
> 마감일은 각 학회 공지 기준(대부분 AoE, UTC-12)입니다. `🔮 예상` 일정은 직전 개최 패턴 기반 추정치이니 투고 전 공식 사이트에서 확인하세요(루트 README).

## 어떻게 갱신하나

1. **자동**: 매일 `update.yml`이 실행됩니다. Actions 탭에서 수동 실행도 됩니다.
2. **학회 추가·삭제·등급 변경**: 루트 `data/list_conf.csv`를 고친 뒤 `python3 scripts/build_data.py --ccfddl /tmp/ccfddl/conference` → `python3 scripts/generate_ics.py`(ccfddl은 `git clone --depth 1`로 먼저 받기, `PyYAML>=6` 필요).
3. **공식 확정 일정이 ccfddl에 아직 없을 때**: `scripts/build_data.py`의 `OVERRIDES`에 추가합니다.
4. **논문 수**: `python3 scripts/build_paper_stats.py`(학회 추가는 `paper_stats.json`의 `venues`에 `{"id","label","dblp"}`).
5. **저널**: `list_journal.csv`와 `journals.json`을 함께 고치고, 새 연도판은 `journal_history.json`의 `versions` 맨 앞에 넣습니다.
6. **CSS·JS를 바꿨다면** `index.html`의 `?v=YYYYMMDD` 버전 쿼리를 올립니다. 점검: `python3 -m unittest discover -s tests -v`, `node --check docs/assets/app.js`.

## 어디서부터 읽을까

1. **다가오는 마감만** → `#list` → 분야 필터 → ⭐ 관심 학회.
2. **한 해 일정을 한눈에** → `#calendar` 또는 `conferences.ics` 구독.
3. **분야 현황 비교** → `#dashboard`.
4. **투고할 저널 찾기** → `#journals`(SJR 높은순 정렬).
5. **데이터를 고치려면** → 루트 README "마감일 데이터 갱신 방법" → `scripts/build_data.py`.

## 폴더 구조

```text
docs/                          ← GitHub Pages 사이트 (main /docs)
├── README.md                  ← 이 허브 문서
├── index.html                 ← 단일 페이지 (뷰 5개)
├── conferences.ics            ← 구독용 ICS 피드 (자동 생성)
├── assets/
│   ├── site.js                ← 접속 코드 게이트 · 공통
│   ├── i18n.js                ← 언어 전환
│   ├── app.js                 ← 달력 · 목록 · 대시보드 · 저널 · AI Expert 렌더링
│   └── style.css              ← 스타일 (다크모드)
├── config/access.json         ← 접속 코드 SHA-256 해시
└── data/
    ├── conferences.json       ← 마감일 (build_data.py)
    ├── conference_history.json← 연도별 컨퍼런스 목록 (build_conference_history.py)
    ├── journals.json · journal_history.json
    ├── ai_expert.json
    ├── paper_stats.json       ← DBLP 논문 수
    └── paper_countries.json   ← OpenAlex 제1저자 소속 국가
```
