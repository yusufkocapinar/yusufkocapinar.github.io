// data/projects.ts

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  cover: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "onkosklepios",
    title: "Onkosklepios",
    category: "Research",
    year: "2026",
    description:
      "Yapay zekâ ve sıvı biyopsiyi bir araya getirerek glioblastoma hastalarında psödoprogresyon ile gerçek progresyonu ayırt etmeyi amaçlayan araştırma projesi.",
    cover: "/images/projects/onkosklepios.webp",
    featured: true,
  },
  {
    slug: "digital-home",
    title: "Digital Home",
    category: "Design",
    year: "2026",
    description:
      "Kişisel web sitemin tasarım süreci. Zamansız, editoryal ve yıllar boyunca yaşayabilecek dijital bir ev inşa etme fikri üzerine kuruldu.",
    cover: "/images/projects/digital-home.webp",
    featured: true,
  },
  {
    slug: "knowledge-system",
    title: "Knowledge System",
    category: "Productivity",
    year: "2025",
    description:
      "Okuma notları, araştırmalar ve projeler arasında bağlantılar kurmaya odaklanan kişisel bilgi yönetim sistemi.",
    cover: "/images/projects/knowledge-system.webp",
    featured: true,
  },
];