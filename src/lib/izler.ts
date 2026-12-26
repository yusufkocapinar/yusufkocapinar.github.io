/** Aklımda kalanlar odasındaki türler ve sayfada görünen adları. */
export const IZ_TURLERI = ['sarki', 'yer', 'cumle', 'foto', 'film', 'esya', 'an'] as const;
export type IzTuru = (typeof IZ_TURLERI)[number];

export const IZ_ADLARI: Record<IzTuru, string> = {
  sarki: 'Şarkı',
  yer: 'Yer',
  cumle: 'Cümle',
  foto: 'Fotoğraf',
  film: 'Film',
  esya: 'Eşya',
  an: 'An',
};
