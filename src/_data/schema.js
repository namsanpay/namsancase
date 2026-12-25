// 구조화 데이터(JSON-LD) — 실제 화면 내용과 일치하는 것만 넣습니다.
import site from "./site.js";
const tel = (s) => (s || "").split("~")[0];
export default {
  org: {
    "@context": "https://schema.org",
    "@type": ["Organization", "LegalService"],
    "@id": `${site.url}/#org`,
    name: site.center,
    alternateName: ["노무법인 남산 인사분쟁 지원센터", "남산 개별분쟁 지원센터", "남산 인사분쟁 해결센터", site.centerEn],
    parentOrganization: { "@type": "Organization", name: site.name, url: site.mainSite },
    url: `${site.url}/`,
    logo: `${site.url}/assets/brand/namsan-logo-color.png`,
    image: `${site.url}/assets/brand/og.png`,
    description: site.description,
    telephone: tel(site.phone),
    email: site.email,
    sameAs: [site.mainSite, site.paySite, site.kakao].filter(Boolean),
    areaServed: { "@type": "Country", name: "대한민국" },
    address: {
      "@type": "PostalAddress", addressCountry: "KR",
      addressRegion: site.offices[0].region, addressLocality: site.offices[0].locality, streetAddress: site.offices[0].street,
    },
    knowsAbout: ["직장 내 괴롭힘 외부조사", "임직원 비위 및 외부 징계조사", "징계·해고 및 인사위원회 자문", "인력관리 및 조직 내 갈등 대응", "근로자성 및 특수고용직 분쟁", "노동위원회 사건 대리"],
  },
};
