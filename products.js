// ============================================================
//  판매 품목 목록 (구매 페이지와 주문서 페이지가 함께 사용)
//  - 품목 추가·수정은 이 파일만 고치면 됩니다.
//  - price: 숫자만 (원 단위, 쉼표 없이). 0 이면 "견적 문의" 품목이 되어
//           카드 결제 대신 메일 견적으로만 진행됩니다.
//  - id: 품목마다 서로 달라야 합니다.
// ============================================================
const PRODUCTS = [
  // ▼ 자체 제작 품목 (카드 결제 가능)
  {
    id: "CFRTP",
    name: "탄소섬유강화 열가소성 복합재",
    en: "Carbon Fiber Reinforced Thermoplastic",
    desc: "오토클레이브로 제작한 연속 탄소섬유강화 플라스틱입니다.",
    specs: ["적층 [0/45/90/-45]2s", "두께 약 2 mm", "Single lap shear 시험 규격"],
    price: 180000
  },
  {
    id: "PET-FOAM",
    name: "PET 폼코어",
    en: "PET Foam for Sandwich Composite",
    desc: "샌드위치 복합재 제작에 쓰는 폼코어입니다.",
    specs: ["100 × 150 mm", "Airex 사 제품", "연두색"],
    price: 60000
  },
  {
    id: "ABS-JIG",
    name: "3D 프린팅 지그",
    en: "ABS 3D Printed Jig",
    desc: "비파괴검사 수행을 위한 지그(Bath)입니다.",
    specs: ["Single lap shear 시험편 규격", "ABS", "진회색"],
    price: 330000
  },
  {
    id: "GFRTP",
    name: "유리섬유강화 열가소성 복합재",
    en: "Glass Fiber Reinforced Thermoplastic",
    desc: "Hot-press로 제작한 연속 유리섬유강화 플라스틱입니다.",
    specs: ["적층 [0/45/90/-45]2s", "두께 약 2 mm", "100 × 100 mm"],
    price: 100000
  },

  // ▼ Thorlabs 품목 (견적 문의)
  {
    id: "CS505MUP",
    name: "편광 이미징 카메라",
    en: "Kiralux® Polarization CMOS Camera, 5.0 MP",
    desc: "센서 위 편광 필터 배열로 한 번 촬영에 4방향 편광 영상을 얻습니다. 복합재·투명 소재의 잔류응력과 응력집중 분포 관찰에 적합합니다.",
    specs: ["5.0 MP 모노크롬 CMOS", "0° / 45° / 90° / 135° 편광 동시 취득", "USB 3.0"],
    price: 0
  },
  {
    id: "CS505MU",
    name: "고해상도 과학용 카메라",
    en: "Kiralux® 5.0 MP Monochrome CMOS Camera",
    desc: "낮은 노이즈의 고해상도 카메라로, 디지털 이미지 상관법(DIC) 기반 변형률 측정과 균열 진전 모니터링에 활용할 수 있습니다.",
    specs: ["5.0 MP 모노크롬 CMOS", "글로벌 셔터", "USB 3.0"],
    price: 0
  },
  {
    id: "CS165MU",
    name: "소형 CMOS 카메라",
    en: "Zelux® 1.6 MP Compact CMOS Camera",
    desc: "손바닥만 한 크기로 시험기·지그 주변 좁은 공간에 설치하기 좋습니다. 장시간 구조 모니터링용 보조 카메라로 추천합니다.",
    specs: ["1.6 MP 모노크롬 CMOS", "초소형 하우징", "USB 3.0"],
    price: 0
  },
  {
    id: "CS2100M-USB",
    name: "저노이즈 sCMOS 카메라",
    en: "Quantalux® 2.1 MP Monochrome sCMOS Camera",
    desc: "매우 낮은 판독 노이즈로 약한 신호도 선명하게 담습니다. 적외선·형광 기반 결함 검출 등 저조도 비파괴검사에 적합합니다.",
    specs: ["2.1 MP 모노크롬 sCMOS", "초저 판독 노이즈", "USB 3.0"],
    price: 0
  },
  {
    id: "MVL25M23",
    name: "C-마운트 고정 초점 렌즈",
    en: "25 mm EFL, f/1.4 Machine Vision Lens",
    desc: "위 카메라들과 바로 결합되는 C-마운트 렌즈입니다. 시편 표면 검사용 표준 화각 렌즈로 사용합니다.",
    specs: ["초점거리 25 mm", "최대 조리개 f/1.4", "C-마운트"],
    price: 0
  },
  {
    id: "MVL12M23",
    name: "C-마운트 광각 렌즈",
    en: "12 mm EFL, f/1.4 Machine Vision Lens",
    desc: "넓은 영역을 한 번에 담는 광각 렌즈로, 대형 패널이나 구조물 전체 촬영에 사용합니다.",
    specs: ["초점거리 12 mm", "최대 조리개 f/1.4", "C-마운트"],
    price: 0
  }
];

// 공용 도우미
function won(n) { return "₩" + Number(n).toLocaleString("ko-KR"); }
function findProduct(id) { return PRODUCTS.find(p => p.id === id); }
function escHtml(s) {
  const d = document.createElement("div");
  d.textContent = s == null ? "" : String(s);
  return d.innerHTML;
}
