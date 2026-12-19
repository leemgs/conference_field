/* 다국어(한국어/English) 사전 및 전환 유틸리티 */
(function () {
  "use strict";

  window.I18N = {
    "app.title": { ko: "탑티어 학회 마감일·저널 탐색기", en: "Top-Tier Conference Deadlines & Journal Explorer" },
    "app.description": {
      ko: "12개 분야 탑티어 학회 마감일과 산업 분야 관점의 309개 최우수·우수 저널을 한곳에서 탐색하세요",
      en: "Explore top-tier conference deadlines across 12 fields and 309 industry-view top-tier and excellent journals in one place",
    },
    "brand.h1": { ko: "탑티어 학회 마감일·저널 탐색기", en: "Top-Tier Conference Deadlines & Journal Explorer" },
    "brand.home": { ko: "홈으로 이동", en: "Go to home" },
    "brand.tagline": {
      ko: "12개 분야 탑티어 학회 일정과 8개 분야 309개 최우수·우수 저널을 한곳에서",
      en: "Top-tier conference schedules across 12 fields and 309 selected journals across 8 fields, all in one place",
    },

    "header.ics": { ko: "📅 캘린더 구독 (ICS)", en: "📅 Subscribe (ICS)" },
    "header.ics.title": { ko: "구글 캘린더 등에서 URL로 구독할 수 있습니다", en: "Subscribe via URL in Google Calendar and similar apps" },
    "header.updated": { ko: "업데이트: {date}", en: "Updated: {date}" },

    "lang.switchTo": { ko: "EN", en: "한글" },
    "lang.toggleAria": { ko: "언어 전환: English로 보기", en: "Switch language: view in Korean" },

    "view.tablist": { ko: "보기 전환", en: "Switch view" },
    "view.calendar": { ko: "🗓️ 달력", en: "🗓️ Calendar" },
    "view.list": { ko: "📋 컨퍼런스", en: "📋 Conferences" },
    "view.journals": { ko: "📚 저널", en: "📚 Journals" },
    "view.dashboard": { ko: "📊 대시보드", en: "📊 Dashboard" },
    "view.aiexpert": { ko: "🎓 AI Expert", en: "🎓 AI Expert" },

    "ai.title": { ko: "🎓 AI Expert 대상 학회 리스트", en: "🎓 AI Expert Target Conferences" },
    "ai.sub": { ko: "AI 전문가 인증 대상 13개 최상위 학회", en: "The 13 flagship conferences for AI expert recognition" },
    "ai.searchPlaceholder": { ko: "학회명 검색 (예: NeurIPS, ICML)", en: "Search conferences (e.g. NeurIPS, ICML)" },
    "ai.summary.inlist": { ko: "컨퍼런스 리스트 등재", en: "In the conference list" },
    "ai.summary.notinlist": { ko: "컨퍼런스 리스트 미등재", en: "Not in the conference list" },
    "ai.summary.inlistDesc": {
      ko: "선택한 기준 연도({label})의 컨퍼런스 리스트에 포함된 대상 학회입니다.",
      en: "Target conferences included in the {label} conference list.",
    },
    "ai.summary.notinlistDesc": {
      ko: "선택한 기준 연도({label})의 컨퍼런스 리스트에 없는 대상 학회입니다.",
      en: "Target conferences missing from the {label} conference list.",
    },
    "ai.listTitle": { ko: "대상 학회 목록", en: "Target Conferences" },
    "ai.listSub": { ko: "선택한 기준 연도의 컨퍼런스 리스트 등재 여부를 함께 표시합니다", en: "Shows whether each is in the selected year's conference list" },
    "ai.th.no": { ko: "번호", en: "No." },
    "ai.th.abbr": { ko: "약칭", en: "Abbrev." },
    "ai.th.name": { ko: "학회명", en: "Conference" },
    "ai.th.inlist": { ko: "컨퍼런스 리스트", en: "Conference list" },
    "ai.th.nextdl": { ko: "다음 마감", en: "Next deadline" },
    "ai.badge.in": { ko: "✅ 등재", en: "✅ Listed" },
    "ai.badge.out": { ko: "➖ 미등재", en: "➖ Not listed" },
    "ai.noDeadline": { ko: "마감일 미확인", en: "Not announced" },
    "ai.est": { ko: "예상", en: "est." },
    "ai.monthTitle": { ko: "월별 제출 일정", en: "Monthly Submission Schedule" },
    "ai.monthSub": { ko: "현재 추적 중인 마감일을 월별로 정리했습니다 (AoE 기준)", en: "Currently tracked deadlines grouped by month (AoE)" },
    "ai.monthEmpty": { ko: "표시할 마감일이 없습니다.", en: "No deadlines to display." },
    "ai.sourceNote": {
      ko: "※ 대상 학회 리스트는 매년 갱신됩니다. 마감일은 각 학회 공지 기준이며 '예상'은 직전 개최 패턴 기반 추정치입니다.",
      en: "※ The target list is updated yearly. Deadlines follow each venue's announcement; 'estimated' items are projected from prior editions.",
    },
    "ai.searchEmpty": { ko: "검색어와 일치하는 대상 학회가 없습니다.", en: "No target conferences match your search." },
    "dash.kind.conference": { ko: "Conference", en: "Conference" },
    "dash.kind.journal": { ko: "Journal", en: "Journal" },
    "dash.journal.fieldTitle": { ko: "분야별 저널 등급 현황", en: "Journal Ratings by Field" },
    "dash.journal.fieldSub": { ko: "분야별 최우수·우수 저널 수", en: "Top-tier and excellent journals by field" },
    "dash.journal.sjrTitle": { ko: "SJR 상위 저널", en: "Top Journals by SJR" },
    "dash.journal.sjrSub": { ko: "2026년 하반기 목록의 SJR 기준 상위 15개 저널", en: "Top 15 journals by SJR in the 2026 H2 list" },

    "search.label": { ko: "검색", en: "Search" },
    "search.placeholder": { ko: "학회명 검색 (예: CVPR, Machine Learning)", en: "Search conferences (e.g. CVPR, Machine Learning)" },
    "search.clear": { ko: "검색어 지우기", en: "Clear search" },
    "search.heading": { ko: "학회 검색 결과", en: "Conference Search Results" },
    "search.heading.count": { ko: "학회 검색 결과 ({n}개)", en: "Conference Search Results ({n})" },
    "search.empty": { ko: "일치하는 학회 정보가 없습니다.", en: "No matching conferences found." },

    "fav.label": { ko: "관심", en: "Favorites" },
    "fav.only": { ko: "★ 관심 학회만", en: "★ Favorites only" },
    "fav.clear": { ko: "관심 모두 해제", en: "Clear favorites" },
    "fav.toggle": { ko: "관심 학회로 저장/해제", en: "Save / remove favorite" },
    "fav.empty": { ko: "관심 학회로 저장한 학회가 없습니다. 학회 카드의 ☆를 눌러 저장하세요.", en: "No favorite conferences yet. Tap ☆ on a conference card to save it." },


    "field.label": { ko: "분야", en: "Field" },
    "status.label": { ko: "상태", en: "Status" },
    "common.all": { ko: "전체", en: "All" },
    "status.confirmed": { ko: "✅ 확정", en: "✅ Confirmed" },
    "status.estimated": { ko: "🔮 예상", en: "🔮 Estimated" },
    "table.confirmed": { ko: "확정", en: "Confirmed" },
    "table.estimated": { ko: "예상", en: "Estimated" },

    "field.sys": { ko: "시스템/아키텍처", en: "Systems/Architecture" },
    "field.ai": { ko: "인공지능", en: "Artificial Intelligence" },
    "field.data": { ko: "데이터/웹", en: "Data/Web" },
    "field.net": { ko: "네트워크/통신", en: "Networking" },
    "field.sec": { ko: "보안", en: "Security" },
    "field.plse": { ko: "PL/SE", en: "PL/SE" },
    "field.hci": { ko: "HCI/그래픽스", en: "HCI/Graphics" },
    "field.theory": { ko: "알고리즘/이론", en: "Algorithms/Theory" },
    "field.hw": { ko: "HW/로보틱스", en: "HW/Robotics" },
    "field.arvr": { ko: "AR/VR", en: "AR/VR" },
    "field.health": { ko: "헬스/바이오", en: "Health/Bio" },
    "field.etc": { ko: "기타", en: "Other" },

    "weekday.sun": { ko: "일", en: "Sun" },
    "weekday.mon": { ko: "월", en: "Mon" },
    "weekday.tue": { ko: "화", en: "Tue" },
    "weekday.wed": { ko: "수", en: "Wed" },
    "weekday.thu": { ko: "목", en: "Thu" },
    "weekday.fri": { ko: "금", en: "Fri" },
    "weekday.sat": { ko: "토", en: "Sat" },

    "month.1": { ko: "1월", en: "Jan" },
    "month.2": { ko: "2월", en: "Feb" },
    "month.3": { ko: "3월", en: "Mar" },
    "month.4": { ko: "4월", en: "Apr" },
    "month.5": { ko: "5월", en: "May" },
    "month.6": { ko: "6월", en: "Jun" },
    "month.7": { ko: "7월", en: "Jul" },
    "month.8": { ko: "8월", en: "Aug" },
    "month.9": { ko: "9월", en: "Sep" },
    "month.10": { ko: "10월", en: "Oct" },
    "month.11": { ko: "11월", en: "Nov" },
    "month.12": { ko: "12월", en: "Dec" },

    "cal.prev": { ko: "이전 달", en: "Previous month" },
    "cal.next": { ko: "다음 달", en: "Next month" },
    "cal.today": { ko: "오늘", en: "Today" },
    "cal.moreCount": { ko: "+{n}개 더보기", en: "+{n} more" },
    "cal.title": { ko: "{year}년 {monthLabel}", en: "{monthLabel} {year}" },

    "type.abstract": { ko: "초록", en: "Abstract" },
    "type.paper": { ko: "논문", en: "Paper" },
    "type.other": { ko: "기타", en: "Other" },

    "rating.top": { ko: "최우수", en: "Top-tier" },
    "rating.good": { ko: "우수", en: "Excellent" },
    "rating.none": { ko: "미지정", en: "Unrated" },

    "confPeriod.tbd": { ko: "일정 미정", en: "TBD" },

    "list.heading": { ko: "다가오는 마감", en: "Upcoming Deadlines" },
    "list.pastSummary": { ko: "지난 마감 보기", en: "Show past deadlines" },
    "list.unknownSummary": { ko: "마감일 미확인 학회 보기", en: "Show conferences without confirmed deadlines" },
    "list.upcomingEmpty": { ko: "다가오는 마감이 없습니다.", en: "No upcoming deadlines." },
    "list.unknown": { ko: "미확인", en: "TBD" },

    "board.heading": { ko: "학회 목록", en: "Conference List" },
    "board.heading.count": { ko: "학회 목록 ({n}개)", en: "Conference List ({n})" },
    "board.perPage": { ko: "페이지당 표시", en: "Per page" },
    "board.year": { ko: "기준 연도", en: "Reference year" },
    "board.sourceNote": { ko: "{note} · Field (industry view) 기준", en: "{note} · Field (industry view) criteria" },
    "board.no": { ko: "번호", en: "No." },
    "board.cat": { ko: "대분야", en: "Category" },
    "board.subcat": { ko: "소분야", en: "Subfield" },
    "board.abbr": { ko: "약칭", en: "Abbr." },
    "board.name": { ko: "학회명", en: "Conference" },
    "board.rating": { ko: "등급", en: "Grade" },
    "board.note": { ko: "비고", en: "Notes" },
    "board.note.noDeadline": { ko: "마감일 미확인", en: "Deadline TBD" },
    "board.note.estimated": { ko: "🔮 예상 일정", en: "🔮 Estimated schedule" },
    "board.empty": { ko: "표시할 학회가 없습니다.", en: "No conferences to display." },
    "board.exportCsv": { ko: "⬇ CSV 내려받기", en: "⬇ Download CSV" },
    "board.exported": { ko: "{n}개 학회를 CSV로 내려받았습니다.", en: "Downloaded {n} conferences as CSV." },
    "board.exportEmpty": { ko: "내려받을 학회가 없습니다.", en: "No conferences to export." },
    "board.prev": { ko: "이전 페이지", en: "Previous page" },
    "board.next": { ko: "다음 페이지", en: "Next page" },
    "board.pagerAria": { ko: "페이지 이동", en: "Pagination" },

    "card.detailsBtn": { ko: "마감일 및 개최 정보 보기", en: "View deadlines & details" },
    "card.webSearchBtn": { ko: "🌐 인터넷에서 검색", en: "🌐 Search the web" },
    "card.fullNameLabel": { ko: "학회명", en: "Full Name" },
    "card.ratingLabel": { ko: "등급", en: "Rating" },

    "unit.count": { ko: "{n}개", en: "{n}" },
    "unit.cases": { ko: "{n}건", en: "{n}" },
    "unit.venues": { ko: "{n}곳", en: "{n}" },
    "unit.itemsParen": { ko: "({n}개)", en: "({n})" },
    "unit.journalsCount": { ko: "{n}개 저널", en: "{n} journals" },
    "unit.confCount": { ko: "{n}개 학회", en: "{n} conferences" },

    "journal.title": { ko: "최우수/우수 저널 목록", en: "Top-tier / Excellent Journals" },
    "journal.searchPlaceholder": { ko: "저널명 검색 (예: Nature, IEEE Transactions)", en: "Search journals (e.g. Nature, IEEE Transactions)" },
    "journal.field": { ko: "분야", en: "Field" },
    "journal.allFields": { ko: "전체 분야", en: "All fields" },
    "journal.rating": { ko: "등급", en: "Rating" },
    "journal.allRatings": { ko: "전체 등급", en: "All ratings" },
    "journal.sort": { ko: "정렬", en: "Sort" },
    "journal.sort.sjr": { ko: "SJR 높은순", en: "SJR (high → low)" },
    "journal.sort.title": { ko: "저널명순", en: "Journal title" },
    "journal.sort.field": { ko: "분야순", en: "Field" },
    "journal.empty": { ko: "조건에 맞는 저널이 없습니다.", en: "No journals match the filters." },
    "journal.th.title": { ko: "Journal Title", en: "Journal Title" },
    "journal.th.sjr": { ko: "SJR", en: "SJR" },
    "journal.basis": { ko: "Field (industry view) 기준 · {label}", en: "Field (industry view) basis · {label}" },
    "journal.source": {
      ko: "※ 제공된 「최우수/우수 저널 목록」(Field, industry view)을 기준으로 하며, 위의 기준 연도 메뉴에서 연도별 목록을 선택해 열람할 수 있습니다.",
      en: "※ Based on the provided Top-tier / Excellent Journals list (Field, industry view). Use the Reference year menu above to browse each year's list.",
    },
    "dash.jtile.total": { ko: "전체 저널", en: "Total Journals" },
    "dash.jtile.avgSjr": { ko: "평균 SJR", en: "Average SJR" },
    "dash.jtile.sjrProvided": { ko: "SJR 제공 {n}개", en: "{n} with SJR" },
    "aria.dashKind": { ko: "대시보드 종류", en: "Dashboard type" },
    "aria.journalFilter": { ko: "저널 필터", en: "Journal filters" },
    "aria.aiFilter": { ko: "AI Expert 필터", en: "AI Expert filters" },
    "dash.total": { ko: "합계", en: "Total" },
    "dash.confCount": { ko: "학회 수", en: "Conferences" },
    "dash.tableToggle": { ko: "표로 보기", en: "View as table" },

    "dash.tile.total": { ko: "전체 학회", en: "Total Conferences" },
    "dash.tile.top": { ko: "최우수 학회", en: "Top-Tier Conferences" },
    "dash.tile.good": { ko: "우수 학회", en: "Excellent Conferences" },
    "dash.tile.thisMonth": { ko: "이번 달 마감 ({monthLabel})", en: "This Month's Deadlines ({monthLabel})" },
    "dash.tile.fieldsCount": { ko: "{n}개 분야", en: "{n} fields" },
    "dash.tile.pctOfTotal": { ko: "전체의 {pct}%", en: "{pct}% of total" },
    "dash.tile.confirmedEstimated": { ko: "확정 {c} · 예상 {e}", en: "Confirmed {c} · Estimated {e}" },

    "dash.year.allOption": { ko: "전체 (마감일 추적)", en: "All (deadline-tracked)" },
    "dash.year.note": {
      ko: "요약·카테고리 차트는 선택한 기준 연도({label}) 기준입니다. 아래 월별 마감·한국 개최·논문 수 패널은 마감일 추적 전체 목록 기준입니다.",
      en: "The summary tiles and category chart reflect the selected year ({label}). The monthly-deadline, Korea-hosted, and paper-count panels below use the full deadline-tracked list.",
    },
    "dash.year.noteAll": {
      ko: "모든 패널이 마감일 추적 전체 목록 기준입니다.",
      en: "All panels use the full deadline-tracked list.",
    },
    "dash.domain.title": { ko: "카테고리별 학회 등급 현황", en: "Ratings by Category" },
    "dash.domain.sub": { ko: "도메인별 최우수·우수 학회 수 (전체 기간 기준)", en: "Top-tier/excellent counts by domain (all-time)" },
    "dash.domain.subOf": { ko: "도메인별 최우수·우수 학회 수 · {label} 기준", en: "Top-tier/excellent counts by domain · {label}" },
    "dash.domain.ariaBar": {
      ko: "{field}: 최우수 {top}개, 우수 {good}개, 합계 {total}개",
      en: "{field}: {top} top-tier, {good} excellent, {total} total",
    },

    "dash.month.title": { ko: "월별 학회 현황", en: "Monthly Overview" },
    "dash.month.sub": {
      ko: "향후 12개월 논문·초록 마감 건수 — 월을 누르면 해당 월 목록이 표시됩니다",
      en: "Paper/abstract deadlines for the next 12 months — click a month to see its list",
    },
    "dash.month.aria": {
      ko: "{year}년 {monthLabel}: 논문 마감 {paper}건, 초록 마감 {abstract}건 (학회 {confCount}곳)",
      en: "{monthLabel} {year}: {paper} paper, {abstract} abstract deadlines ({confCount} conferences)",
    },
    "dash.month.legend.paper": { ko: "논문 마감", en: "Paper deadlines" },
    "dash.month.legend.abstract": { ko: "초록 마감", en: "Abstract deadlines" },
    "dash.month.tip.confirmedEstimated": { ko: "확정 · 예상", en: "Confirmed · Estimated" },
    "dash.month.detailHeading": { ko: "{year}년 {monthLabel} 마감 목록 ({count}건)", en: "{monthLabel} {year} Deadlines ({count})" },
    "dash.month.detailEmpty": { ko: "이 달에는 등록된 마감이 없습니다.", en: "No deadlines this month." },
    "dash.month.table.month": { ko: "월", en: "Month" },
    "dash.month.table.count": { ko: "마감 건수", en: "Deadlines" },

    "dash.papers.title": { ko: "매년 학회별 등재 논문 수", en: "Accepted Papers per Year" },
    "dash.papers.selectLabel": { ko: "학회 선택", en: "Select conference" },
    "dash.papers.empty": {
      ko: "논문 수 데이터가 아직 없습니다. scripts/build_paper_stats.py 를 실행해 docs/data/paper_stats.json 을 생성하세요.",
      en: "Paper-count data isn't available yet. Run scripts/build_paper_stats.py to generate docs/data/paper_stats.json.",
    },
    "dash.papers.approx": { ko: "약 ", en: "approx. " },
    "dash.papers.aria": { ko: "{label} {year}년: {valueText}", en: "{label} {year}: {valueText}" },
    "dash.papers.tip.title": { ko: "{label} {year}년", en: "{label} {year}" },
    "dash.papers.tip.accepted": { ko: "등재 논문", en: "Accepted papers" },
    "dash.papers.table.year": { ko: "연도", en: "Year" },
    "dash.papers.table.count": { ko: "논문 수", en: "Papers" },
    "papers.valueWithUnit": { ko: "{approx}{n}편", en: "{approx}{n}" },

    "dash.papers.countries.detailHeading": { ko: "{label} {year}년 제1저자 국가별 논문 수", en: "{label} {year} Papers by First Author's Country" },
    "dash.papers.countries.empty": { ko: "{label} {year}에 대한 국가별 데이터가 아직 준비되지 않았습니다.", en: "Country breakdown not available yet for {label} {year}." },
    "dash.papers.countries.other": { ko: "기타", en: "Other" },
    "dash.papers.countries.unknownNote": { ko: "{n}편은 저자 소속 정보가 확인되지 않아 집계에서 제외되었습니다.", en: "{n} papers are excluded due to unavailable affiliation data." },
    "dash.papers.countries.ariaBar": { ko: "{country} {count}편 ({pct}%)", en: "{country}: {count} papers ({pct}%)" },
    "dash.papers.countries.tip.share": { ko: "{pct}% ({count}편)", en: "{pct}% ({count} papers)" },
    "dash.papers.countries.table.country": { ko: "국가", en: "Country" },
    "dash.papers.countries.table.count": { ko: "논문 수", en: "Papers" },

    "dash.korea.title": { ko: "🇰🇷 한국 개최 학회 현황", en: "🇰🇷 Conferences Held in Korea" },
    "dash.korea.sub": {
      ko: "개최지가 한국인 학회 — 국내 개최 학회에 논문을 제출하면 해외 출장 없이 발표할 수 있습니다",
      en: "Conferences hosted in Korea — submit to these and present without traveling abroad",
    },
    "dash.korea.yearHeading": { ko: "{year}년", en: "{year}" },
    "dash.korea.table.name": { ko: "학회명", en: "Conference" },
    "dash.korea.table.deadline": { ko: "제출마감일", en: "Submission Deadline" },
    "dash.korea.table.venue": { ko: "개최지", en: "Venue" },
    "dash.korea.table.schedule": { ko: "학회 일정", en: "Dates" },
    "dash.korea.table.site": { ko: "학회 사이트", en: "Website" },
    "dash.korea.siteLink": { ko: "바로가기 ↗", en: "Visit ↗" },
    "dash.korea.noSite": { ko: "미확인", en: "N/A" },
    "dash.korea.noDeadline": { ko: "마감일 미확인", en: "Not announced" },
    "dash.korea.pastDl": { ko: "지남", en: "past" },
    "dash.korea.watchBadge": { ko: "★ 관리", en: "★ Watch" },
    "dash.korea.watchTitle": { ko: "특별 관리 대상 학회", en: "Specially watched conference" },
    "dash.korea.watchNote": {
      ko: "🔴 빨간색은 특별 관리 대상 학회(13개)입니다: {list}",
      en: "🔴 Red marks the 13 specially watched conferences: {list}",
    },
    "dash.korea.empty": {
      ko: "현재 데이터에 한국 개최가 확정된 학회가 없습니다.",
      en: "No conferences currently confirmed to be held in Korea.",
    },
    "dash.korea.autoNote": {
      ko: "개최지가 미정(TBD)인 학회는 장소가 발표되어 데이터에 반영되는 대로 이 표에 자동 표시됩니다.",
      en: "Conferences with venues still TBD appear here automatically once their locations are announced in the data.",
    },

    "dash.japan.title": { ko: "🇯🇵 일본 개최 학회 현황", en: "🇯🇵 Conferences Held in Japan" },
    "dash.japan.sub": {
      ko: "개최지가 일본인 학회 — 인접국 개최라 이동 부담이 적고 출장 일정을 잡기 수월합니다",
      en: "Conferences hosted in Japan — a nearby destination with lighter travel and easier trip planning",
    },
    "dash.japan.watchNote": {
      ko: "🔴 빨간색은 특별 관리 대상 학회(13개)입니다: {list}",
      en: "🔴 Red marks the 13 specially watched conferences: {list}",
    },
    "dash.japan.empty": {
      ko: "현재 데이터에 일본 개최가 확정된 학회가 없습니다.",
      en: "No conferences currently confirmed to be held in Japan.",
    },
    "dash.japan.autoNote": {
      ko: "개최지가 미정(TBD)인 학회는 장소가 발표되어 데이터에 반영되는 대로 이 표에 자동 표시됩니다.",
      en: "Conferences with venues still TBD appear here automatically once their locations are announced in the data.",
    },

    "modal.close": { ko: "닫기", en: "Close" },
    "modal.location": { ko: "장소", en: "Location" },
    "modal.dates": { ko: "개최", en: "Dates" },
    "modal.tz": { ko: "기준시", en: "Timezone" },
    "modal.tzDefault": { ko: "학회 공지 참조", en: "See official site" },
    "modal.noDeadlines": { ko: "등록된 마감 일정이 없습니다.", en: "No deadlines listed." },
    "modal.addToGCal": { ko: "＋ 구글 캘린더에 추가", en: "＋ Add to Google Calendar" },
    "modal.officialSite": { ko: "공식 사이트 ↗", en: "Official site ↗" },
    "modal.gcalDetails": { ko: "AoE(UTC-12) 기준 마감", en: "Deadline in AoE (UTC-12)" },

    "footer.deadlineNote": {
      ko: "마감일은 각 학회 공지 기준(대부분 <strong>AoE, UTC-12</strong>)입니다.",
      en: "Deadlines follow each conference's own announcement (mostly <strong>AoE, UTC-12</strong>).",
    },
    "footer.estimatedNote": {
      ko: "표시 일정은 직전 개최 패턴 기반 추정치이므로 반드시 공식 사이트에서 확인하세요.",
      en: "marked schedules are estimates based on prior years — always verify on the official site.",
    },
    "footer.listLabel": { ko: "학회 목록·등급:", en: "Conference list & ratings:" },
    "footer.deadlineDataLabel": { ko: "마감일 데이터:", en: "Deadline data based on" },
    "footer.basedOn": { ko: "기반 ·", en: "·" },
    "footer.sourceLabel": { ko: "소스:", en: "Source:" },

    "empty.default": { ko: "표시할 학회 일정이 없습니다.", en: "No conference schedules to display." },
    "empty.fetchError": { ko: "데이터를 불러오지 못했습니다: {msg}", en: "Failed to load data: {msg}" },
  };

  window.I18N_LANG = localStorage.getItem("conf-lang") || "ko";

  window.t = function t(key, vars) {
    const entry = window.I18N[key];
    if (!entry) return key;
    let s = entry[window.I18N_LANG] || entry.ko;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]);
      });
    }
    return s;
  };

  window.setLang = function setLang(lang) {
    window.I18N_LANG = lang;
    localStorage.setItem("conf-lang", lang);
    document.documentElement.lang = lang;
  };

  window.applyTranslations = function applyTranslations(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel)); });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.setAttribute("title", t(el.dataset.i18nTitle)); });
    document.title = t("app.title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("app.description"));
  };

  applyTranslations(window.I18N_LANG);
})();
