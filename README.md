# 남산 인사분쟁 지원센터 (namsancase.com)

## 2026-12-26 명칭 변경 (대표 지시)
- 남산 개별분쟁 지원센터 → **남산 인사분쟁 지원센터**(부제 유지). 옛 명칭 두 개는 구조화 데이터 alternateName과 llms.txt에만 유지

## 2026-12-17 명칭·대상 변경 (대표 지시)
- 명칭: 남산 인사분쟁 해결센터 → **남산 개별분쟁 지원센터**(부제: 징계·괴롭힘·노동위원회 대응). site.js의 center·centerSub로 관리
- 대상: 기업 전용 → **기업·근로자 모두 상담**. 같은 사건에서 상대방을 대리·자문하는 경우 수임하지 않는다는 이해충돌 원칙을 메인에 명시
- 구조화 데이터 alternateName에 옛 명칭 유지


노무법인 남산의 기업 측 인사분쟁 홈페이지. 남산PAY(namsanpay.com)와 같은 11ty 구조.

- 원고: 공용드라이브 '남산AI공용자료실 > 컨텐츠원고'의 ChatGPT 제작지시서·1차 콘텐츠원고(2026-12-06)를 문구 그대로 반영
- 서비스 11개: `src/_data/svc.js` / 실무 Q&A: `src/insights/*.md` (draft: true면 비공개) / 근거 링크: `src/_data/sources.js`
- 연락처·분류: `src/_data/site.js`
- 빌드: `npm install && npx eleventy` → `_site/`
- IndexNow 키: a62d1c199abcf5bdaf5991f846bc490f (src/<키>.txt)
- 배포(예정): 별도 저장소의 main 브랜치에 `_site` 내용을 올리고 GitHub Pages + CNAME(namsancase.com)

## 2026-12-06 디자인 개편 (최종 확정안 기준)
- 기준 시안: 공용드라이브 컨텐츠원고 '남산_인사분쟁해결센터_메인화면_최종확정안_ChatGPT_20261206.png'
- 명칭: 남산 인사분쟁 해결센터 (영문 보조표기 NAMSAN DISPUTE RESOLUTION CENTER)
- 로고: 노무법인 남산 CI 원본(nam_ver1.ai)에서 추출 — assets/brand/namsan-logo-white.png, namsan-logo-color.png
- 메인 사진: assets/img/namsan-hero.(webp|jpg), 모바일 namsan-hero-m.webp — 교체 시 같은 파일명으로 덮어쓰기
- 주요 업무 6개: src/_data/home.js / 아이콘: src/_includes/icon.njk

## 2026-12-06 v2.1 원고 개편 (대표 승인 전, 브랜치 v2-content-20261206)
- 기준: 컨텐츠원고 'NAMSAN_CASE_홈페이지전문원고_v2_ChatGPT_20261206.md', 'NAMSAN_CASE_클로드_개편지시서_v2_ChatGPT_20261206.md' + Claude 보완본(공용드라이브 Google 문서)
- 6대 업무: src/_data/svc.js (괴롭힘 외부조사, 비위·외부 징계조사, 징계·해고·인사위원회, 인력관리·조직 갈등, 근로자성·특수고용직, 노동위원회 사건 대리). 메인 카드는 svc.js에서 자동 생성
- 제외: 성희롱 외부조사, 저성과자·PIP, 구조조정 — 페이지 미생성(404), 관련 Q&A 5편 draft + permalink false
- 통합: /dismissal/termination/ → /dismissal/disciplinary/, /prevention/ → /personnel/ (src/_data/moved.js, meta refresh + canonical + noindex)
- 배포: 대표 승인 후 이 브랜치를 source에 병합하고 _site를 main에 올림

## 2026-12-17 개별 페이지 생성
- src/case-item.njk: cases.js 항목마다 개별 페이지 자동 생성 — 수행사례 /cases/{id}/, 판례 해설·인사노무 Q&A /insights/{id}/
- 목록·업무 페이지·사이트맵·llms.txt가 개별 페이지로 연결됨. Q&A는 FAQPage, 그 외는 Article 구조화 데이터

## 2026-12-17 메뉴 개편·Q&A 범위 축소 (대표 지시)
- 2026-12-18: 'Q&A' 표기 '인사노무 Q&A' → '징계 Q&A'로 변경, 목록의 업무 분야 선택 칸 삭제(업무 페이지 링크의 ?area= 걸러 보기는 유지)
- 메뉴: '사례·해설' → '수행사례'(/cases/, 수행사례 카드만) + '해설'(/insights/, 판례 해설·실무 해설·인사노무 Q&A)
- 인사노무 Q&A는 센터 업무와 관련된 **73~95번(징계·해고·사직·휴직·병가·산재)만** 게재. 1~72번, 96~100번은 namsancase에 올리지 않음(본사에만 게시)
- 73~95번 23건은 2026-12-17 원고(Drive ID 19RLF5aK9LXlyMQNXRYtW-4kkKPIzbid5) 기준으로 일괄 게재. 본사 원문이 아직 없어 src 없이 게시 → 본사에 해당 번호가 게시되면 src만 추가
- area: 73~82 ["S04"], 83~90 ["S04","S10"], 91~95 ["S09"]
- **매일 본사 게시분을 namsancase에 요약 카드로 옮기던 작업은 중단.** 할 일은 본사에 73~95번이 올라올 때 해당 카드에 src를 채우는 것뿐
- 카드 src가 없으면 '전문 보기' 링크는 표시되지 않음(cases.njk, insights.njk)

## (종전) 2026-12-09 인사노무 Q&A 100선 요약 카드 — 2026-12-17부로 위 기준으로 대체
 (대표 승인: 견본 형식)
- 원고: 공용드라이브 원고자료 '노무법인남산자문100선_통합본_검토반영.docx' (Drive ID 15tmP1Gj2MooTJjkzFg5sgCXD190zEINx) → 2026-12-10 보강본 '노무법인남산자문100선_통합본_검토반영_징계판례보완.docx'(ID 19RLF5aK9LXlyMQNXRYtW-4kkKPIzbid5)로 교체됨(기존 파일은 휴지통)
- 본사(namsanhr.com)에 그록봇이 매일 오전 10시 전후 5편씩 게시 → 게시된 글만 요약 카드로 src/_data/cases.js 끝에 추가
- 카드: id "q{번호}", type "인사노무 Q&A", forum = 장 이름(예: "연차휴가"), title = 원고 질문 문장(★ 제외), summary 2~3문장, point 1~2문장, src = 본사 원문 주소
- area: 73~82 ["S04"], 83~90 ["S04","S10"], 91~95 ["S09"], 그 외 []
- 요약은 원고 핵심 답변·체크포인트를 바탕으로 새로 씀(원문 복사 금지). 본사에 원문이 없는 카드는 올리지 않음
- 본사 게시판: bo_table=success (업무사례 '인사관리, 직장 내 괴롭힘•성희롱', 구분 '인사노무 자문·컨설팅', 제목 "인사노무 Q&A | 축약 제목") — q1~q5 = wr_id 95~99, q6~q10 = wr_id 100~104(본사 게시 2026-12-11), q11~q15 = wr_id 105~109(2026-12-14 반영), q16~q20 = wr_id 110~114(2026-12-15 반영), q21~q25 = wr_id 115~119(2026-12-16 반영). 다음부터 이 게시판을 먼저 확인
- '인사노무 Q&A' 필터 버튼은 해당 카드가 1건 이상 있을 때만 표시(src/cases.njk)

## 2026-12-24 인사발령 해설 추가·수행사례 목록 개편 (대표 지시)
- 신규 해설: /insights/reorganization-transfer-demotion-employer-defense/ (Q026)
- 실무 해설(.md) 앞머리에 faq: [{q, a}]를 넣으면 본문 아래 FAQ와 FAQPage 구조화 데이터가 함께 생성됨(post.njk)
- /cases/: 분야별 필터 버튼, 실적 요약, 하단 상담 버튼 추가. 건수는 cases.js의 area·forum에서 자동 계산
- 목록 페이지를 고치면 site.js의 boardUpdatedISO를 수정일로 변경(sitemap lastmod)
