// 메인 화면 업무 분야 카드 — 2026-12-06 v2.1. 제목·설명·순서는 svc.js에서 가져옵니다.
import svc from "./svc.js";
export default svc.map((s) => ({ icon: s.icon, title: s.title, lines: s.card, url: s.url }));
