import { images } from "@/lib/images";

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  categoryStyle: "primary" | "surface" | "tertiary";
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export const articles: Article[] = [
  {
    id: "choose-ups-data-center",
    title: "How to Choose the Right UPS for a Modern Data Center",
    excerpt:
      "Explore core technical criteria, from power ratings to online double-conversion topologies, to ensure maximum uptime for your business's sensitive IT infrastructure.",
    date: "October 15, 2024",
    readTime: "8 min read",
    category: "In-Depth Guide",
    categoryStyle: "primary",
    image: images.newsDataCenterGuide,
    imageAlt: "Modern data center aisle with server racks and UPS units",
    featured: true,
  },
  {
    id: "green-data-centers",
    title: "The Future of Green & Energy-Efficient Data Centers",
    excerpt: "Strategies for optimizing PUE and integrating sustainable power solutions.",
    date: "October 02, 2024",
    readTime: "5 min read",
    category: "Trends",
    categoryStyle: "surface",
    image: images.newsGreenDatacenter,
    imageAlt: "Industrial cooling fin with green ambient light",
  },
  {
    id: "5g-vietnam-case-study",
    title: "Case Study: Powering 5G Networks in Vietnam",
    excerpt: "Distributed UPS solutions ensuring connectivity for mobile BTS stations.",
    date: "September 28, 2024",
    readTime: "6 min read",
    category: "Case Study",
    categoryStyle: "tertiary",
    image: images.news5gVietnam,
    imageAlt: "Vietnam cityscape with 5G network overlay",
  },
];
