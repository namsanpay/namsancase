// 홈페이지 기본 정보 — 빈 값("")인 항목은 화면에 표시되지 않습니다.
// 연락처는 노무법인 남산 공식 대표 연락처(남산PAY와 동일). 사건 담당 노무사가 정해지면 contact.name 등을 채웁니다.
export default {
  name: "노무법인 남산",
  center: "남산 인사분쟁 지원센터",
  centerSub: "징계·괴롭힘·노동위원회 대응",
  centerEn: "NAMSAN DISPUTE RESOLUTION CENTER",
  url: "https://namsancase.com",
  updated: "2026. 12. 26.",
  hotline: "010-7561-3800", // 법인 상담 휴대폰(듀얼번호)
  kakao: "https://pf.kakao.com/_jYxhxmX", // 카카오톡 채널 (비즈니스 심사 중, 2026.12.6)
  // 본사 구성원 프로필(namsanhr.com 구성원 페이지 기준, 2026-12-17 확인)
  profiles: {
    "정규형": { title: "대표노무사", url: "https://www.namsanhr.com/page/member_view.php?wr_id=1" },
    "임동환": { title: "부대표", url: "https://www.namsanhr.com/page/member_view.php?wr_id=2" },
    "서동운": { title: "부대표", url: "https://www.namsanhr.com/page/member_view.php?wr_id=3" },
    "김민주": { title: "공인노무사", url: "https://www.namsanhr.com/page/member_view.php?wr_id=4" },
    "배민지": { title: "공인노무사", url: "https://www.namsanhr.com/page/member_view.php?wr_id=5" },
    "박주희": { title: "공인노무사", url: "https://www.namsanhr.com/page/member_view.php?wr_id=7" },
    "조현주": { title: "공인노무사", url: "https://www.namsanhr.com/page/member_view.php?wr_id=9" },
  },
  team: [
    { name: "정규형", title: "대표노무사", area: "노동위원회 사건, 집단적 노사관계", url: "/labor-commission/" },
    { name: "임동환", title: "부대표 · 공인노무사", area: "직장 내 괴롭힘 외부조사", url: "/investigation/harassment/" },
    { name: "서동운", title: "부대표 · 공인노무사", area: "임직원 비위 및 외부 징계조사", url: "/investigation/disciplinary/" },
    { name: "김민주", title: "공인노무사", area: "징계·해고 및 인사위원회 자문", url: "/dismissal/disciplinary/" },
    { name: "배민지", title: "공인노무사", area: "노동위원회 사건 대리", url: "/labor-commission/" },
    { name: "박주희", title: "공인노무사", area: "근로자성 및 특수고용직 분쟁", url: "/employment-status/" },
    { name: "조현주", title: "공인노무사", area: "인력관리 및 조직 내 갈등 대응", url: "/personnel/" },
  ],

  updatedISO: "2026-12-26",
  boardUpdatedISO: "2026-12-24", // 수행사례·해설 목록(/cases/, /insights/) 최종 수정일 — sitemap lastmod
  title: "남산 인사분쟁 지원센터 | 노동위원회·부당해고·부당징계·직장 내 괴롭힘 조사 전문 노무법인 – 노무법인 남산",
  tagline: "노동위원회·부당해고·부당징계·직장 내 괴롭힘 조사 전문 노무법인.",
  description: "노무법인 남산은 노동위원회 부당해고·부당징계 구제신청, 직장 내 괴롭힘 외부조사, 징계위원회 운영 및 노동청 진정 사건을 수행하는 인사노무 분쟁 전문 노무법인입니다. 초기 대응부터 지방·중앙노동위원회 사건 대리까지 체계적으로 수행합니다.",

  phone: "02-585-7747~8",
  email: "namsan@namsanhr.com",
  fax: "02-585-7743",
  hours: "평일 09:00 – 18:00 (점심 12:00 – 13:00)",
  contact: { name: "", phone: "", email: "" }, // 사건 상담 담당 노무사 — 대표 확인 후 기재
  mainSite: "https://www.namsanhr.com",
  paySite: "https://namsanpay.com",
  ceo: "정규형",
  bizNo: "",
  offices: [
    { label: "서울 본사", region: "서울특별시", locality: "중구", street: "삼일대로 363 장교빌딩 2601호", address: "서울특별시 중구 삼일대로 363 장교빌딩 2601호, 2602호 (서울지방고용노동청 26층)", phone: "02-585-7747~8", fax: "02-585-7743" },
    { label: "당진 지사", region: "충청남도", locality: "당진시", street: "무수동로 20 홍헌빌딩 3층", address: "충남 당진시 무수동로 20 홍헌빌딩 3층", phone: "041-357-7955~6", fax: "041-357-7743" },
  ],

  categories: ["괴롭힘", "징계조사", "근로자성", "노동위원회"],

  privacyOfficer: "",
  privacyRetention: "",
  naverVerification: "713d31e83eb98eb3c65e6e36bc8ba576b67f7d94",
  googleVerification: "",
  bingVerification: "7EBB47AF8C942B10F1826FFCE3DFAB1E",
  ga4Id: "",
};
