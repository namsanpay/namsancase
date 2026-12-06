# 남산 인사분쟁 해결센터 (namsancase.com)

노무법인 남산의 기업 측 개별분쟁 홈페이지. 남산PAY(namsanpay.com)와 같은 11ty 구조.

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
