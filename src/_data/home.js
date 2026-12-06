// 메인 화면 하단 6개 주요 업무 — 최종 디자인 확정안(2026-12-06) 문구 기준.
// 6번 설명은 원고(S10) 업무 범위에 맞춰 '부당해고·부당징계 등'으로 표기.
// url: 각 카드가 연결되는 독립 서비스 페이지
export default [
  { icon: "people", title: "직장 내 괴롭힘·성희롱 외부조사", lines: ["신고 접수부터 조사,", "결과 보고까지 공정한 외부조사"], url: "/investigation/" },
  { icon: "clipboard", title: "임직원 비위·징계조사", lines: ["비위사실 조사, 사실관계 확인,", "징계 절차 지원"], url: "/investigation/disciplinary/" },
  { icon: "gavel", title: "저성과자 관리 및 해고", lines: ["성과관리, 개선프로그램,", "징계·해고 절차 자문"], url: "/dismissal/performance/" },
  { icon: "scales", title: "근로자성 분쟁", lines: ["특수형태근로종사자·", "프리랜서 등의 근로자성 판단"], url: "/employment-status/" },
  { icon: "group", title: "인력 구조조정", lines: ["조직개편, 희망퇴직,", "정리해고 등 자문 및 지원"], url: "/restructuring/" },
  { icon: "court", title: "노동위원회 대응", lines: ["부당해고·부당징계 등", "기업 측 대리 및 자문"], url: "/labor-commission/" },
];
