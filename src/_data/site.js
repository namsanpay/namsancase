// 홈페이지 기본 정보 — 빈 값("")인 항목은 화면에 표시되지 않습니다.
// 연락처는 노무법인 남산 공식 대표 연락처(남산PAY와 동일). 사건 담당 노무사가 정해지면 contact.name 등을 채웁니다.
export default {
  name: "노무법인 남산",
  center: "남산 인사분쟁 해결센터",
  centerEn: "NAMSAN DISPUTE RESOLUTION CENTER",
  url: "https://namsancase.com",
  reviewer: "노무법인 남산 공인노무사", // 작성·검토 노무사 이름 — 대표 확정 후 기재
  updated: "2026. 12. 6.",
  updatedISO: "2026-12-06",
  title: "남산 인사분쟁 해결센터 | 노무법인 남산",
  tagline: "기업의 인사분쟁, 조사부터 해결까지.",
  description: "직장 내 괴롭힘 외부조사, 임직원 비위·징계조사, 징계·해고 자문, 인력관리 및 조직 내 갈등 대응, 근로자성 분쟁, 노동위원회 사건 대리.",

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
  naverVerification: "",
  googleVerification: "",
  ga4Id: "",
};
