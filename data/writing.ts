// data/writing.ts

export type Writing = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  featured: boolean;
};

export const writings: Writing[] = [
  {
    slug: "neden-bu-site-var",
    title: "Bu Site Neden Var?",
    description:
      "Bir web sitesi yapma sürecinden çok, dijital bir ev inşa etme fikri üzerine notlar.",
    date: "Temmuz 2026",
    category: "Deneme",
    featured: true,
  },
  {
    slug: "sistemler-uzerine-dusunmek",
    title: "Sistemler Üzerine Düşünmek",
    description:
      "Problemleri tek tek çözmek yerine sistemleri anlamanın neden daha kalıcı sonuçlar doğurduğu üzerine.",
    date: "Haziran 2026",
    category: "Düşünce",
    featured: true,
  },
  {
    slug: "insa-ederek-ogrenmek",
    title: "İnşa Ederek Öğrenmek",
    description:
      "Gerçek öğrenmenin, tüketmekten çok üretirken gerçekleştiğine dair kişisel gözlemler.",
    date: "Mayıs 2026",
    category: "Öğrenme",
    featured: true,
  },
];