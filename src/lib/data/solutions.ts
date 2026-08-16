import { images } from "@/lib/images";

export type Solution = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  benefits: string[];
  icon: string;
};

export const solutions: Solution[] = [
  {
    id: "data-center",
    title: "Data Center",
    image: images.solutionDataCenter,
    imageAlt: "Modular UPS system in a data center environment",
    problem:
      "Unplanned downtime and power fluctuations leading to catastrophic data loss and service interruption in high-density server environments.",
    solution:
      "Modular, scalable 3-phase UPS systems with advanced lithium-ion battery integration and redundant N+1 architectures.",
    benefits: [
      "99.999% High Availability",
      "Reduced TCO via high efficiency",
      "Real-time predictive monitoring",
    ],
    icon: "lightbulb",
  },
  {
    id: "industrial",
    title: "Industrial & Mfg",
    image: images.solutionIndustrial,
    imageAlt: "Industrial manufacturing floor with automated machinery",
    problem:
      "Harsh environments, high inrush currents, and voltage sags damaging sensitive PLCs, robotics, and halting automated production lines.",
    solution:
      "Ruggedized, industrial-grade power conditioning and isolation transformer based UPS designed to withstand extreme temperatures and dust.",
    benefits: [
      "Protection against line transients",
      "IP-rated enclosures for harsh sites",
      "Galvanic isolation capability",
    ],
    icon: "build",
  },
  {
    id: "telecom",
    title: "Telecommunications",
    image: images.solutionTelecom,
    imageAlt: "Telecommunications equipment rack with fiber optic cables",
    problem:
      "Remote cell tower outages and central office power failures severing critical communication networks for millions of users.",
    solution:
      "High-efficiency DC power plants, rectifiers, and resilient outdoor telecom enclosures with extended backup runtime capabilities.",
    benefits: [
      "Compact footprint for edge sites",
      "Advanced remote management",
      "Carrier-grade reliability metrics",
    ],
    icon: "cell_tower",
  },
];
