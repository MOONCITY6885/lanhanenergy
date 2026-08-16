import { images } from "@/lib/images";

export type Product = {
  id: string;
  category: string;
  name: string;
  image: string;
  imageAlt: string;
  specs: string[];
};

export const products: Product[] = [
  {
    id: "modulon-dph",
    category: "UPS Systems",
    name: "Modulon DPH Series",
    image: images.productModulonDph,
    imageAlt: "Modulon DPH Series industrial UPS system in a data center",
    specs: [
      "50-600 kVA Capacity",
      "Hot-swappable power modules",
      "96.5% AC-AC efficiency",
    ],
  },
  {
    id: "amplon-rt",
    category: "UPS Systems",
    name: "Amplon RT Series",
    image: images.productAmplonRt,
    imageAlt: "Amplon RT Series rack-mounted UPS unit",
    specs: [
      "5-20 kVA Capacity",
      "True online double-conversion",
      "High power density 1U/2U design",
    ],
  },
  {
    id: "ultron-hph",
    category: "UPS Systems",
    name: "Ultron HPH Series",
    image: images.productUltronHph,
    imageAlt: "Ultron HPH Series three-phase UPS unit",
    specs: [
      "20-120 kVA Capacity",
      "Unity power factor (kVA = kW)",
      "Built-in manual bypass",
    ],
  },
  {
    id: "inrow-rc",
    category: "Precision Cooling",
    name: "InRow RC Precision Cooling",
    image: images.categoryCooling,
    imageAlt: "InRow precision cooling unit installed in a server room",
    specs: [
      "20 kW per rack cooling capacity",
      "Close-coupled cooling architecture",
      "EC fans & variable speed compressors",
    ],
  },
  {
    id: "compact-pdu",
    category: "Data Center Infrastructure",
    name: "CompactSmart PDU & Rack Power",
    image: images.categoryUps,
    imageAlt: "Rack-mounted power distribution unit with monitoring",
    specs: [
      "Monitored & switched outlets",
      "1-phase / 3-phase input options",
      "Remote power metering",
    ],
  },
  {
    id: "ess-lithium",
    category: "UPS Systems",
    name: "Energy Storage System (ESS)",
    image: images.productUltronHph,
    imageAlt: "Lithium-ion energy storage cabinet for extended runtime",
    specs: [
      "Li-ion battery technology",
      "Configurable from 10 min to 4 hr runtime",
      "Integrated battery management system",
    ],
  },
];

export const productCategories = [
  "UPS Systems",
  "Precision Cooling",
  "Data Center Infrastructure",
] as const;

export const capacityFilters = ["1 - 10 kVA", "10 - 100 kVA", "> 100 kVA"] as const;
