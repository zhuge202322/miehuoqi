export type Product = {
  id: string;
  name: string;
  category: string;
  agent: string;
  format: string;
  image: string;
  sourceUrl: string;
  models: string[];
  standards: string[];
  temperature: string;
  pressure: string;
  charge: string;
  rating: string;
  summary: string;
};

export const company = {
  legalName: "Hebei Tezhi Fire Fighting Equipment Co., Ltd.",
  chineseName: "河北特治消防设备有限公司",
  phone: "+86 317 318 6119",
  telHref: "tel:+863173186119",
  address:
    "430m east of No. 3 Road, Hejian Economic Development Zone, Hebei, China",
  sourceProfile:
    "https://biz.cli.im/Pcview?name=https%3A%2F%2Fbiz.cli.im%2Ftest%2FHZ754984%3F&time=1",
  heroImages: [
    "/images/company/factory-hero.webp",
    "/images/company/factory-panel.webp"
  ],
  mapImage: "/images/company/map.jpg"
};

export const products: Product[] = [
  {
    id: "portable-dry-powder",
    name: "Portable Dry Powder Fire Extinguisher",
    category: "Handheld Series",
    agent: "ABC Dry Powder",
    format: "Portable",
    image: "/images/products/portable-dry-powder.jpg",
    sourceUrl: "https://biz.cli.im/sc/EU1435813?type=biz",
    models: ["MF/ABCE1", "MF/ABCE2", "MF/ABCE3", "MF/ABCE4", "MF/ABCE5", "MF/ABCE8"],
    standards: ["GB4351-2023"],
    temperature: "-20C to 60C",
    pressure: "1.2 MPa working pressure",
    charge: "0.95kg to 8.16kg",
    rating: "1A21BCE to 4A144BCE",
    summary:
      "Compact ABC dry powder extinguishers for commercial buildings, warehouses, vehicles and distributor programs."
  },
  {
    id: "wheeled-dry-powder",
    name: "Wheeled Dry Powder Fire Extinguisher",
    category: "Wheeled Series",
    agent: "ABC Dry Powder",
    format: "Wheeled",
    image: "/images/products/wheeled-dry-powder.jpg",
    sourceUrl: "https://biz.cli.im/sc/IS1435814?type=biz",
    models: ["MFT/ABCE20", "MFT/ABCE35", "MFT/ABCE50"],
    standards: ["GB8109-2023"],
    temperature: "-20C to 60C",
    pressure: "1.2 MPa working pressure",
    charge: "19.6kg to 51.0kg",
    rating: "6A183BCE to 10A233BCE",
    summary:
      "High-capacity wheeled units for fuel depots, production floors, logistics hubs and large-risk zones."
  },
  {
    id: "suspended-dry-powder",
    name: "Suspended Dry Powder Extinguishing Device",
    category: "Automatic Series",
    agent: "ABC Dry Powder",
    format: "Suspended",
    image: "/images/products/suspended-dry-powder.jpg",
    sourceUrl: "https://biz.cli.im/sc/IW1435815?type=biz",
    models: ["FZX-ACT4", "FZX-ACT6", "FZX-ACT8"],
    standards: ["Factory inspection", "Project configurable"],
    temperature: "Project dependent",
    pressure: "Stored-pressure automatic activation",
    charge: "4kg to 8kg class",
    rating: "Cabinet and equipment-room protection",
    summary:
      "Ceiling-mounted automatic dry powder protection for unattended electrical rooms and compact risk areas."
  },
  {
    id: "portable-co2",
    name: "Portable Carbon Dioxide Fire Extinguisher",
    category: "Handheld Series",
    agent: "CO2",
    format: "Portable",
    image: "/images/products/portable-co2.jpg",
    sourceUrl: "https://biz.cli.im/sc/HQ1438297?type=biz",
    models: ["MT/2", "MT/3", "MT/5", "MT/7"],
    standards: ["Factory inspection", "Pressure vessel control"],
    temperature: "-10C to 55C",
    pressure: "High-pressure CO2 cylinder",
    charge: "2kg to 7kg",
    rating: "Electrical and liquid fire scenarios",
    summary:
      "Clean-residue CO2 units for electrical panels, precision equipment, laboratories and office facilities."
  },
  {
    id: "wheeled-co2",
    name: "Wheeled Carbon Dioxide Fire Extinguisher",
    category: "Wheeled Series",
    agent: "CO2",
    format: "Wheeled",
    image: "/images/products/wheeled-co2.jpg",
    sourceUrl: "https://biz.cli.im/sc/IX1438299?type=biz",
    models: ["MTT/24", "MTT/30"],
    standards: ["Factory inspection", "Pressure vessel control"],
    temperature: "-10C to 55C",
    pressure: "High-pressure CO2 cylinder",
    charge: "24kg to 30kg",
    rating: "Large electrical and mechanical areas",
    summary:
      "Mobile CO2 suppression capacity for workshops, substations, generator rooms and technical facilities."
  },
  {
    id: "portable-water-based",
    name: "Portable Water-Based Fire Extinguisher",
    category: "Handheld Series",
    agent: "Water-Based",
    format: "Portable",
    image: "/images/products/portable-water-based.jpg",
    sourceUrl: "https://biz.cli.im/sc/MN1438300?type=biz",
    models: ["MSZ/3", "MSZ/6", "MSZ/9"],
    standards: ["Factory inspection", "Water-based formulation"],
    temperature: "0C to 55C",
    pressure: "Stored-pressure cylinder",
    charge: "3L to 9L",
    rating: "Class A and selected liquid fire use",
    summary:
      "Water-based extinguishers designed for everyday building safety and environmentally conscious programs."
  },
  {
    id: "wheeled-water-based",
    name: "Wheeled Water-Based Fire Extinguisher",
    category: "Wheeled Series",
    agent: "Water-Based",
    format: "Wheeled",
    image: "/images/products/wheeled-water-based.jpg",
    sourceUrl: "https://biz.cli.im/sc/KM1438301?type=biz",
    models: ["MST/25", "MST/45"],
    standards: ["Factory inspection", "Water-based formulation"],
    temperature: "0C to 55C",
    pressure: "Stored-pressure wheeled cylinder",
    charge: "25L to 45L",
    rating: "Large Class A fire load protection",
    summary:
      "Mobile water-based fire fighting capacity for factories, warehouses, public facilities and emergency teams."
  }
];

export const certifications = [
  "Qualification certificates",
  "Inspection reports",
  "Operation and maintenance manuals",
  "Emergency Management fire product review",
  "Quality supervision inspection"
];
