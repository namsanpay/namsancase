// 내용을 다른 페이지로 통합한 옛 주소 — GitHub Pages는 서버 301을 지원하지 않아 meta refresh + canonical + noindex로 안내합니다.
// 제외 업무(성희롱 외부조사·저성과자·구조조정)는 유사 대체 페이지가 없으므로 여기에 넣지 않고 404로 둡니다(개편 지시서 v2.0 4항).
export default [
  { from: "/dismissal/termination/", to: "/dismissal/disciplinary/", label: "임원 해임·권고사직·계약 종료", toLabel: "징계·해고 및 인사위원회 자문" },
  { from: "/prevention/", to: "/personnel/", label: "인사규정 및 분쟁 예방 컨설팅", toLabel: "인력관리 및 조직 내 갈등 대응" },
  { from: "/investigation/", to: "/investigation/harassment/", label: "외부조사", toLabel: "직장 내 괴롭힘 외부조사" },
];
