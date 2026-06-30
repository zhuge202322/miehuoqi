export type ResourceCategory = "certificates" | "inspection-reports" | "manuals";

export type ResourceLink = {
  title: string;
  href: string;
  type: string;
  group?: string;
};

export type ManualSection = {
  title: string;
  body: string;
  bullets: string[];
};

export type MaintenanceManual = ResourceLink & {
  slug: string;
  sourceUrl: string;
  productFamily: string;
  format: string;
  agent: string;
  standards: string[];
  summary: string;
  operatingSteps: string[];
  sections: ManualSection[];
  maintenanceChecks: string[];
  safetyNotes: string[];
};

export type CertificateImage = {
  title: string;
  image: string;
  sourceUrl: string;
};

export const resourceOverview = [
  {
    id: "certificates",
    title: "Qualification Certificates",
    label: "资质证书",
    count: "23+",
    summary:
      "Certificate gallery covering company qualification documents and product 3C certificate images.",
    href: "/resources#certificates",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    id: "inspection-reports",
    title: "Inspection Reports",
    label: "检验报告",
    count: "23",
    summary:
      "Model-indexed inspection report library for water-based, CO2, dry powder and suspended series.",
    href: "/resources#inspection-reports",
    sourceUrl: "https://biz.cli.im/sc/CM1435811?type=biz"
  },
  {
    id: "manuals",
    title: "Operation & Maintenance Manuals",
    label: "使用维修说明",
    count: "7",
    summary:
      "English use and maintenance instructions grouped by portable, wheeled, CO2 and water-based extinguisher families.",
    href: "/resources#manuals",
    sourceUrl: "https://biz.cli.im/sc/AX1435812?type=biz"
  }
];

export const certificateImages: CertificateImage[] = [
  {
    title: "Qualification certificate 01",
    image: "/resources/certificates/certificate-01.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 02",
    image: "/resources/certificates/certificate-02.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 03",
    image: "/resources/certificates/certificate-03.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 04",
    image: "/resources/certificates/certificate-04.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 05",
    image: "/resources/certificates/certificate-05.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 06",
    image: "/resources/certificates/certificate-06.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 07",
    image: "/resources/certificates/certificate-07.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 08",
    image: "/resources/certificates/certificate-08.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 09",
    image: "/resources/certificates/certificate-09.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 10",
    image: "/resources/certificates/certificate-10.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Qualification certificate 11",
    image: "/resources/certificates/certificate-11.jpg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Low-temperature 3C certificate - 2L",
    image: "/resources/certificates/certificate-12.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Low-temperature 3C certificate - 3L",
    image: "/resources/certificates/certificate-13.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Normal-temperature 3C certificate - 3L",
    image: "/resources/certificates/certificate-14.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Low-temperature 3C certificate - 6L",
    image: "/resources/certificates/certificate-15.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Normal-temperature 3C certificate - 6L",
    image: "/resources/certificates/certificate-16.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "Low-temperature 3C certificate - 45L",
    image: "/resources/certificates/certificate-17.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "CO2 3C certificate - 2kg",
    image: "/resources/certificates/certificate-18.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "CO2 3C certificate - 3kg",
    image: "/resources/certificates/certificate-19.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "CO2 3C certificate - 5kg",
    image: "/resources/certificates/certificate-20.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "CO2 3C certificate - 7kg",
    image: "/resources/certificates/certificate-21.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "CO2 3C certificate - 24kg",
    image: "/resources/certificates/certificate-22.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  },
  {
    title: "CO2 3C certificate - 30kg",
    image: "/resources/certificates/certificate-23.jpeg",
    sourceUrl: "https://biz.cli.im/sc/AB1435716?type=biz"
  }
];

export const inspectionReports: ResourceLink[] = [
  { title: "MS ABEF2 I", href: "https://biz.cli.im/s/HR4140321?biz=1", type: "Water-based", group: "MS / MSTW" },
  { title: "MS ABEF3", href: "https://biz.cli.im/s/DL4140323?biz=1", type: "Water-based", group: "MS / MSTW" },
  { title: "MS ABEF3 I", href: "https://biz.cli.im/s/BY4140325?biz=1", type: "Water-based", group: "MS / MSTW" },
  { title: "MS ABEF6", href: "https://biz.cli.im/s/MS4140327?biz=1", type: "Water-based", group: "MS / MSTW" },
  { title: "MS ABEF6 I", href: "https://biz.cli.im/s/CP4140329?biz=1", type: "Water-based", group: "MS / MSTW" },
  { title: "MSTW ABEF45 I", href: "https://biz.cli.im/s/DW4140331?biz=1", type: "Wheeled water-based", group: "MS / MSTW" },
  { title: "MT BE2", href: "https://biz.cli.im/s/JM4140333?biz=1", type: "CO2", group: "MT / MTT" },
  { title: "MT BE3", href: "https://biz.cli.im/s/DN4140335?biz=1", type: "CO2", group: "MT / MTT" },
  { title: "MT BE5", href: "https://biz.cli.im/s/NQ4140337?biz=1", type: "CO2", group: "MT / MTT" },
  { title: "MT BE7", href: "https://biz.cli.im/s/IP4140339?biz=1", type: "CO2", group: "MT / MTT" },
  { title: "MTT BE24", href: "https://biz.cli.im/s/JR4140341?biz=1", type: "Wheeled CO2", group: "MT / MTT" },
  { title: "MTT BE30", href: "https://biz.cli.im/s/DT4140343?biz=1", type: "Wheeled CO2", group: "MT / MTT" },
  { title: "MF ABCE1", href: "https://biz.cli.im/s/NV4130438?biz=1", type: "Dry powder", group: "MF / MFT" },
  { title: "MF ABCE2", href: "https://biz.cli.im/s/KQ4130440?biz=1", type: "Dry powder", group: "MF / MFT" },
  { title: "MF ABCE3", href: "https://biz.cli.im/s/DK4130442?biz=1", type: "Dry powder", group: "MF / MFT" },
  { title: "MF ABCE4", href: "https://biz.cli.im/s/JU4130444?biz=1", type: "Dry powder", group: "MF / MFT" },
  { title: "MF ABCE5", href: "https://biz.cli.im/s/NX4130446?biz=1", type: "Dry powder", group: "MF / MFT" },
  { title: "MF ABCE8", href: "https://biz.cli.im/s/UW4130448?biz=1", type: "Dry powder", group: "MF / MFT" },
  { title: "MFT ABCE20", href: "https://biz.cli.im/s/AS4130450?biz=1", type: "Wheeled dry powder", group: "MF / MFT" },
  { title: "MFT ABCE35", href: "https://biz.cli.im/s/VX4130452?biz=1", type: "Wheeled dry powder", group: "MF / MFT" },
  { title: "MFT ABCE50", href: "https://biz.cli.im/s/KP4130454?biz=1", type: "Wheeled dry powder", group: "MF / MFT" },
  { title: "Superfine suspended extinguisher", href: "https://biz.cli.im/s/LN4130456?biz=1", type: "Suspended dry powder", group: "Suspended" },
  { title: "Standard suspended extinguisher", href: "https://biz.cli.im/s/MP4130458?biz=1", type: "Suspended dry powder", group: "Suspended" }
];

export const maintenanceManuals: MaintenanceManual[] = [
  {
    slug: "portable-dry-powder",
    title: "Portable dry powder extinguisher use and maintenance manual",
    href: "/resources/manuals/portable-dry-powder",
    sourceUrl: "https://biz.cli.im/s/BD4130464?biz=1",
    type: "Use + maintenance",
    group: "Dry powder",
    productFamily: "Portable dry powder extinguisher",
    format: "Portable",
    agent: "ABC dry powder",
    standards: ["GB4351-2023", "XF95-2015 maintenance reference", "GB50444 inspection reference"],
    summary:
      "English operating and maintenance guidance for handheld ABC dry powder extinguishers used in offices, hotels, malls, industrial plants, vehicles and general commercial sites.",
    operatingSteps: [
      "Carry the extinguisher to a safe upwind position near the fire.",
      "Pull out the safety pin and keep the cylinder upright.",
      "Aim the nozzle or hose at the base of the flame.",
      "Press the handle to discharge the ABC dry powder agent.",
      "Sweep the discharge stream across the fire base until the fire is extinguished."
    ],
    sections: [
      {
        title: "Product overview and application",
        body:
          "Portable ABC dry powder extinguishers are intended for first-response fire fighting. They are suitable for initial Class A, Class B and Class C fires and may be used around energized electrical equipment when the operator keeps a safe distance and follows the product label.",
        bullets: [
          "Typical locations include homes, offices, hotels, shopping areas, workshops and warehouses.",
          "The extinguisher is designed for trained initial response, not for large or spreading fires.",
          "For electrical incidents, disconnect power as soon as it is safe after extinguishment."
        ]
      },
      {
        title: "Main structure and working principle",
        body:
          "The unit is composed of a cylinder, valve head, pressure indicator, discharge hose or nozzle, ABC dry powder agent and driving gas. When the safety pin is removed and the handle is pressed, the valve opens and the pressurized driving gas expels the powder through the nozzle.",
        bullets: [
          "The pressure indicator must remain in the normal zone before use.",
          "The ABC powder stream forms a cloud over the flame base to interrupt combustion.",
          "Do not modify the valve, pressure gauge, cylinder or discharge assembly."
        ]
      },
      {
        title: "Storage and routine inspection",
        body:
          "Store the extinguisher in a dry, accessible and clearly marked position away from corrosive gases, rain, direct sun exposure and high temperature.",
        bullets: [
          "Check the pressure indicator, safety pin, seal, hose and cylinder appearance regularly.",
          "Keep the operating instructions and label legible.",
          "Remove from service if the cylinder is damaged, corroded, leaking or outside the pressure range."
        ]
      }
    ],
    maintenanceChecks: [
      "Send units requiring repair to the manufacturer or an authorized maintenance organization.",
      "Before disassembly, confirm that the extinguisher has no internal pressure.",
      "Inspect the cylinder, valve, pressure indicator, siphon tube, nozzle and hose before reassembly.",
      "Perform hydrostatic testing where required by the nameplate, GB50444 and local regulation.",
      "Replace seals, gaskets and other consumable sealing parts during service.",
      "Recharge only with approved ABC dry powder agent and the specified driving gas."
    ],
    safetyNotes: [
      "Do not operate the extinguisher upside down.",
      "During discharge, keep the cylinder tilt within 45 degrees from vertical.",
      "For energized equipment fires, keep at least 1 m distance and disconnect power after the fire is controlled.",
      "Do not expose the extinguisher to impact, unauthorized heating or unauthorized refilling."
    ]
  },
  {
    slug: "wheeled-dry-powder-20-35",
    title: "20/35 wheeled dry powder extinguisher use and maintenance manual",
    href: "/resources/manuals/wheeled-dry-powder-20-35",
    sourceUrl: "https://biz.cli.im/s/IN4130467?biz=1",
    type: "Use + maintenance",
    group: "Dry powder",
    productFamily: "20 kg / 35 kg wheeled dry powder extinguisher",
    format: "Wheeled",
    agent: "ABC dry powder",
    standards: ["GB8109-2023", "XF95-2015 maintenance reference", "GB50444 inspection reference"],
    summary:
      "English operating and maintenance guidance for 20 kg and 35 kg wheeled ABC dry powder extinguishers used in larger commercial and industrial risk areas.",
    operatingSteps: [
      "Move the wheeled extinguisher close to the fire and park it on stable ground.",
      "Remove the spray gun and pull out the discharge hose fully.",
      "Pull out the safety pin.",
      "Lift or open the valve handle to pressurize the discharge line.",
      "Aim the spray gun at the base of the flame and press the gun handle.",
      "Sweep the powder stream across the fire base until the fire is extinguished."
    ],
    sections: [
      {
        title: "Product overview and application",
        body:
          "Wheeled dry powder extinguishers provide larger agent capacity for first-response fire fighting in offices, hotels, malls, workshops, warehouses, fuel storage areas and production sites.",
        bullets: [
          "The 20 kg and 35 kg class units are intended for larger hazard points than portable units.",
          "ABC dry powder can address initial Class A, Class B and Class C fires.",
          "Use by trained personnel is recommended because hose handling and positioning affect performance."
        ]
      },
      {
        title: "Main structure and working principle",
        body:
          "The extinguisher includes a trolley frame, cylinder, valve head, pressure indicator, hose, spray gun, ABC dry powder agent and driving gas. Opening the valve allows the pressurized gas to drive powder through the hose and spray gun.",
        bullets: [
          "The hose should be fully extended before discharge.",
          "The trolley must stay stable during use.",
          "The spray gun controls direction and discharge at the fire base."
        ]
      },
      {
        title: "Storage and routine inspection",
        body:
          "Store the unit in a dry and accessible position. Protect it from rain, direct sunlight, corrosive gas and high temperature.",
        bullets: [
          "Check the wheels, frame, hose fixing device and spray gun holder.",
          "Verify the pressure indicator, seal, pin and nameplate condition.",
          "Keep the movement path clear so the unit can be deployed quickly."
        ]
      }
    ],
    maintenanceChecks: [
      "Use an authorized maintenance organization for repair and recharge.",
      "Inspect the cylinder interior after safe depressurization and disassembly.",
      "Check wheels, frame, hose, spray gun, valve, pressure indicator and all sealing parts.",
      "Hydrostatically test eligible pressure parts according to nameplate pressure and applicable standards.",
      "Replace damaged hoses, spray guns, seals, valve parts and pressure indicators.",
      "Recharge only with approved dry powder agent and specified driving gas."
    ],
    safetyNotes: [
      "Do not invert the cylinder during use.",
      "Keep the cylinder tilt within 45 degrees from vertical during discharge.",
      "Keep at least 1 m distance when fighting energized equipment fires, then disconnect power.",
      "Do not drag the hose across sharp edges or hot surfaces."
    ]
  },
  {
    slug: "wheeled-dry-powder-50",
    title: "50 wheeled dry powder extinguisher use and maintenance manual",
    href: "/resources/manuals/wheeled-dry-powder-50",
    sourceUrl: "https://biz.cli.im/s/EW4130470?biz=1",
    type: "Use + maintenance",
    group: "Dry powder",
    productFamily: "50 kg wheeled dry powder extinguisher",
    format: "Wheeled",
    agent: "ABC dry powder",
    standards: ["GB8109-2023", "XF95-2015 maintenance reference", "GB50444 inspection reference"],
    summary:
      "English operating and maintenance guidance for 50 kg wheeled ABC dry powder extinguishers for high-capacity industrial first-response protection.",
    operatingSteps: [
      "Move the extinguisher to a stable and safe operating position.",
      "Take out the spray gun and fully extend the hose.",
      "Pull out the safety pin.",
      "Open the valve handle to start agent delivery.",
      "Aim the spray gun at the base of the flames.",
      "Press the spray gun handle and sweep steadily across the fire base."
    ],
    sections: [
      {
        title: "Product overview and application",
        body:
          "The 50 kg wheeled dry powder extinguisher is used where larger agent capacity and longer discharge support are needed, such as factories, warehouses, fuel handling zones and logistics facilities.",
        bullets: [
          "ABC dry powder is suitable for initial Class A, Class B and Class C fires.",
          "The unit should be operated by personnel familiar with wheeled extinguisher deployment.",
          "It is intended for initial response before a fire becomes large or unsafe to approach."
        ]
      },
      {
        title: "Main structure and working principle",
        body:
          "The unit consists of a trolley frame, cylinder, valve head, pressure indicator, hose, spray gun, extinguishing agent and driving gas. Opening the valve releases pressurized powder through the hose and spray gun.",
        bullets: [
          "The cylinder and trolley frame provide mobility and large capacity.",
          "The spray gun allows controlled aiming at the fire base.",
          "The pressure system must not be altered or refilled without authorization."
        ]
      },
      {
        title: "Storage and routine inspection",
        body:
          "Keep the extinguisher in a dry, visible, unobstructed location away from corrosive atmosphere, rain, direct sunlight and high temperature.",
        bullets: [
          "Inspect wheels, axle, frame, hose, spray gun, pressure indicator and seal.",
          "Confirm that the hose can be removed and extended without obstruction.",
          "Keep maintenance records and service labels readable."
        ]
      }
    ],
    maintenanceChecks: [
      "Repair and recharge must be performed by authorized service personnel.",
      "Confirm zero internal pressure before valve or head removal.",
      "Inspect cylinder defects, valve damage, hose cracking, wheel damage and spray gun function.",
      "Hydrostatically test pressure-bearing parts where required.",
      "Replace seals, gaskets, damaged metal parts, pressure indicators and discharge components as needed.",
      "Use only approved ABC dry powder agent for recharge."
    ],
    safetyNotes: [
      "Do not use the extinguisher upside down.",
      "Keep the cylinder tilt within 45 degrees from vertical.",
      "Keep at least 1 m distance around energized equipment and disconnect power after extinguishment.",
      "Do not use if the hose, spray gun or pressure indicator is damaged."
    ]
  },
  {
    slug: "portable-co2",
    title: "Portable CO2 extinguisher use and maintenance manual",
    href: "/resources/manuals/portable-co2",
    sourceUrl: "https://biz.cli.im/s/HZ4140346?biz=1",
    type: "Use + maintenance",
    group: "CO2",
    productFamily: "Portable carbon dioxide extinguisher",
    format: "Portable",
    agent: "Carbon dioxide",
    standards: ["Pressure vessel control", "XF95-2015 maintenance reference", "GB50444 inspection reference"],
    summary:
      "English operating and maintenance guidance for portable CO2 extinguishers used around electrical equipment, precision instruments, laboratories and clean-risk areas.",
    operatingSteps: [
      "Carry the extinguisher to a safe position and keep the cylinder upright.",
      "Pull out the safety pin or remove the seal.",
      "Hold the insulated handle or approved grip, not the discharge horn outlet.",
      "Aim the horn or nozzle at the base of the flame.",
      "Press the handle to discharge CO2 and sweep across the fire base.",
      "Ventilate the area after discharge where it is safe to do so."
    ],
    sections: [
      {
        title: "Product overview and application",
        body:
          "Portable CO2 extinguishers discharge carbon dioxide gas that leaves no residue. They are commonly selected for electrical panels, precision equipment, laboratories, offices and liquid fire hazards.",
        bullets: [
          "CO2 is suitable for many Class B and energized electrical fire scenarios.",
          "The agent cools and displaces oxygen around the fire zone.",
          "Use in confined spaces requires caution because CO2 can reduce breathable oxygen."
        ]
      },
      {
        title: "Main structure and working principle",
        body:
          "The unit includes a high-pressure cylinder, valve assembly, safety device, siphon tube and discharge horn or nozzle. Opening the valve releases liquid CO2, which expands rapidly into cold gas and snow-like discharge.",
        bullets: [
          "The horn and discharge area can become extremely cold.",
          "Cylinder weight is an important charge verification method.",
          "Do not tamper with the pressure vessel, safety membrane or valve."
        ]
      },
      {
        title: "Storage and routine inspection",
        body:
          "Store the extinguisher upright in an accessible location away from high heat, impact and corrosive atmosphere.",
        bullets: [
          "Check cylinder appearance, safety pin, seal, valve, horn and hose condition.",
          "Verify the gross weight according to the inspection plan.",
          "Remove from service if there is leakage, corrosion, impact damage or missing safety parts."
        ]
      }
    ],
    maintenanceChecks: [
      "Service must be completed by qualified pressure-vessel and fire-extinguisher maintenance personnel.",
      "Weigh the cylinder and compare against the nameplate or service record.",
      "Inspect the valve, safety membrane, horn, hose and cylinder thread condition.",
      "Hydrostatically test the cylinder according to pressure-vessel rules and local regulation.",
      "Replace safety membranes and seals during qualified service where required.",
      "Recharge only with approved CO2 agent and do not overfill."
    ],
    safetyNotes: [
      "Do not hold the discharge horn outlet with bare hands during discharge.",
      "Avoid direct discharge toward people.",
      "Use caution in small or poorly ventilated spaces.",
      "Keep away from high temperature and mechanical impact."
    ]
  },
  {
    slug: "wheeled-co2",
    title: "Wheeled CO2 extinguisher use and maintenance manual",
    href: "/resources/manuals/wheeled-co2",
    sourceUrl: "https://biz.cli.im/s/KS4140349?biz=1",
    type: "Use + maintenance",
    group: "CO2",
    productFamily: "Wheeled carbon dioxide extinguisher",
    format: "Wheeled",
    agent: "Carbon dioxide",
    standards: ["Pressure vessel control", "XF95-2015 maintenance reference", "GB50444 inspection reference"],
    summary:
      "English operating and maintenance guidance for wheeled CO2 extinguishers used in substations, generator rooms, workshops and larger technical equipment areas.",
    operatingSteps: [
      "Move the wheeled unit to a stable position at a safe distance from the fire.",
      "Remove the discharge horn or gun and fully extend the hose.",
      "Open the cylinder valve according to the product label.",
      "Hold the insulated grip and aim the horn at the base of the flame.",
      "Control the discharge and sweep the CO2 stream across the fire base.",
      "Ventilate the area after use when safe."
    ],
    sections: [
      {
        title: "Product overview and application",
        body:
          "Wheeled CO2 extinguishers provide larger clean-agent capacity for electrical rooms, generator areas, workshops, technical rooms and other sites where residue from powder or water-based agents is undesirable.",
        bullets: [
          "The wheeled format supports larger CO2 charge capacity.",
          "The agent is suitable for many liquid and energized electrical fire scenarios.",
          "Operators must consider oxygen displacement and cold-discharge hazards."
        ]
      },
      {
        title: "Main structure and working principle",
        body:
          "The unit includes a trolley frame, high-pressure cylinder, valve, hose, discharge horn or gun and safety device. CO2 expands rapidly at discharge, creating a cold gas stream that suppresses the fire.",
        bullets: [
          "The hose must be fully extended before discharge.",
          "The trolley must remain stable during use.",
          "Do not modify the cylinder, safety device or valve assembly."
        ]
      },
      {
        title: "Storage and routine inspection",
        body:
          "Store the extinguisher in an accessible location protected from impact, high temperature and corrosive conditions.",
        bullets: [
          "Check wheels, frame, hose, horn, valve, safety pin and cylinder appearance.",
          "Verify cylinder weight according to the inspection schedule.",
          "Keep the movement path clear for fast deployment."
        ]
      }
    ],
    maintenanceChecks: [
      "Qualified service personnel must inspect and maintain pressure-vessel components.",
      "Weigh cylinders and investigate any charge loss beyond the permitted limit.",
      "Inspect hose, horn, valve, safety membrane, wheel assembly and frame.",
      "Hydrostatically test pressure parts according to applicable pressure-vessel rules.",
      "Replace worn seals, safety devices and damaged discharge assemblies.",
      "Recharge with approved CO2 only."
    ],
    safetyNotes: [
      "Do not touch the horn outlet or frost-covered parts during discharge.",
      "Do not discharge toward people or into occupied confined spaces without evacuation.",
      "Keep the unit away from high heat and impact.",
      "Use by trained personnel is recommended for larger wheeled units."
    ]
  },
  {
    slug: "portable-water-based",
    title: "Portable water-based extinguisher use and maintenance manual",
    href: "/resources/manuals/portable-water-based",
    sourceUrl: "https://biz.cli.im/s/CR4140352?biz=1",
    type: "Use + maintenance",
    group: "Water-based",
    productFamily: "Portable water-based extinguisher",
    format: "Portable",
    agent: "Water-based agent",
    standards: ["Factory inspection", "XF95-2015 maintenance reference", "GB50444 inspection reference"],
    summary:
      "English operating and maintenance guidance for portable water-based extinguishers used for building safety, offices, public facilities and selected early-stage fire risks.",
    operatingSteps: [
      "Carry the extinguisher to a safe position and keep it upright.",
      "Pull out the safety pin.",
      "Aim the nozzle at the base of the flame.",
      "Press the handle to discharge the water-based agent.",
      "Sweep the stream across the burning surface until the fire is controlled.",
      "Continue monitoring the area for reignition."
    ],
    sections: [
      {
        title: "Product overview and application",
        body:
          "Portable water-based extinguishers are designed for everyday building protection and selected initial fire scenarios. They are often used in offices, public facilities, commercial areas and general service spaces.",
        bullets: [
          "Water-based agents are commonly used for Class A fire loads such as ordinary combustibles.",
          "Use on liquid or electrical fires only when the product label allows it.",
          "The agent formulation and temperature range must match the storage environment."
        ]
      },
      {
        title: "Main structure and working principle",
        body:
          "The unit includes a cylinder, valve head, pressure indicator, nozzle or hose, water-based extinguishing agent and driving gas. Pressing the handle opens the valve and releases the agent through the nozzle.",
        bullets: [
          "The pressure indicator should be in the normal range before use.",
          "The nozzle must be clear and undamaged.",
          "Do not mix agents or refill without authorization."
        ]
      },
      {
        title: "Storage and routine inspection",
        body:
          "Store the extinguisher in a dry, accessible location within the permitted temperature range and away from corrosive atmosphere, direct sunlight and heat.",
        bullets: [
          "Prevent freezing if the product is not formulated for low-temperature use.",
          "Check pressure, seal, pin, hose, nozzle and cylinder condition.",
          "Remove from service if leakage, corrosion, low pressure or label damage is found."
        ]
      }
    ],
    maintenanceChecks: [
      "Use an authorized maintenance organization for repair and recharge.",
      "Inspect the cylinder and valve assembly before maintenance.",
      "Replace seals, gaskets and the water-based agent during required service.",
      "Check the filter, nozzle, hose and pressure indicator.",
      "Hydrostatically test pressure parts where required.",
      "Recharge only with the approved water-based agent and specified driving gas."
    ],
    safetyNotes: [
      "Do not use on energized electrical equipment unless the label explicitly permits it.",
      "Do not store outside the approved temperature range.",
      "Do not expose the cylinder to direct heat, impact or corrosive substances.",
      "Follow local fire code and site emergency procedures."
    ]
  },
  {
    slug: "wheeled-water-based",
    title: "Wheeled water-based extinguisher use and maintenance manual",
    href: "/resources/manuals/wheeled-water-based",
    sourceUrl: "https://biz.cli.im/s/EM4140355?biz=1",
    type: "Use + maintenance",
    group: "Water-based",
    productFamily: "Wheeled water-based extinguisher",
    format: "Wheeled",
    agent: "Water-based agent",
    standards: ["Factory inspection", "XF95-2015 maintenance reference", "GB50444 inspection reference"],
    summary:
      "English operating and maintenance guidance for wheeled water-based extinguishers used in factories, warehouses, public facilities and larger Class A fire-load areas.",
    operatingSteps: [
      "Move the wheeled extinguisher to stable ground near the fire.",
      "Remove the spray gun and fully extend the hose.",
      "Pull out the safety pin.",
      "Open the valve or lift the handle as shown on the product label.",
      "Aim the spray gun at the base or burning surface.",
      "Press the spray gun handle and sweep the agent across the fire area."
    ],
    sections: [
      {
        title: "Product overview and application",
        body:
          "Wheeled water-based extinguishers provide larger agent capacity for facilities with heavier ordinary-combustible fire loads, including factories, warehouses, public facilities and emergency response stations.",
        bullets: [
          "The wheeled format supports longer discharge and larger agent volume.",
          "Use on electrical or liquid risks only when approved by the product label.",
          "Operators should be trained in hose deployment and positioning."
        ]
      },
      {
        title: "Main structure and working principle",
        body:
          "The unit includes a trolley frame, cylinder, valve assembly, pressure indicator, hose, spray gun, water-based agent and driving gas. Opening the valve releases the pressurized agent through the hose and gun.",
        bullets: [
          "The hose must be fully extended before discharge.",
          "The trolley should remain stable during operation.",
          "The spray gun allows controlled application across the fire surface."
        ]
      },
      {
        title: "Storage and routine inspection",
        body:
          "Store the unit in a clear, accessible and protected position within the approved temperature range, away from corrosive atmosphere, high heat and direct sun.",
        bullets: [
          "Check wheel movement, frame integrity, hose, spray gun, pressure indicator and seals.",
          "Prevent freezing unless the agent is rated for low-temperature service.",
          "Keep the access route clear for fast movement."
        ]
      }
    ],
    maintenanceChecks: [
      "Maintenance and recharge must be performed by authorized service personnel.",
      "Inspect the cylinder, valve, hose, spray gun, wheels, frame and pressure indicator.",
      "Replace the water-based agent, seals, gaskets and damaged components during scheduled service.",
      "Hydrostatically test pressure-bearing components when required.",
      "Do not change to another agent type during recharge.",
      "Keep inspection, maintenance and recharge records with the unit."
    ],
    safetyNotes: [
      "Do not use on energized electrical equipment unless the label permits it.",
      "Keep the unit within the approved storage temperature range.",
      "Avoid hose kinks and sharp edges during operation.",
      "Do not use if the hose, spray gun, frame or pressure indicator is damaged."
    ]
  }
];

export function getMaintenanceManual(slug: string) {
  return maintenanceManuals.find((manual) => manual.slug === slug);
}

export const manualHighlights = [
  "Product overview and applicable scenarios",
  "Main structure and working principle",
  "Technical indicators and model parameters",
  "Operating method and extinguishing distance notes",
  "Storage, inspection, maintenance and retirement rules"
];
