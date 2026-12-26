import { getCollection, getEntry } from 'astro:content';

import { IZ_ADLARI } from './izler';

const AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const AYLAR_UZUN = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

export const kisaTarih = (d: Date) => `${AYLAR[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const uzunTarih = (d: Date) => `${d.getUTCDate()} ${AYLAR_UZUN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const ayYil = (d: Date) => `${AYLAR_UZUN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

export const HAL_ADLARI: Record<string, string> = {
  medya: 'Medya',
  biyomuhendislik: 'Biyomühendislik',
  kalem: 'Yazdıklarım',
  raf: 'Okuduklarım',
};

export const TUR_BOLUM = { yazi: 'yazilar', not: 'notlar', is: 'isler' } as const;
export const BOLUM_ADI = { yazilar: 'Yazılar', notlar: 'Notlar', isler: 'İşler' } as const;

const yayinda = <T extends { data: { taslak?: boolean } }>(e: T) => !e.data.taslak;
const yeniden = (a: { data: { tarih: Date } }, b: { data: { tarih: Date } }) =>
  b.data.tarih.valueOf() - a.data.tarih.valueOf();

export async function akis() {
  return (await getCollection('akis', yayinda)).sort(yeniden);
}
export async function kitaplar() {
  return (await getCollection('kitaplar', yayinda)).sort(yeniden);
}
export async function belgeler() {
  return (await getCollection('belgeler', yayinda)).sort(yeniden);
}

export async function izler() {
  return (await getCollection('izler', yayinda)).sort(yeniden);
}

/** Menüdeki sayfalar. İçinde yayınlanmış bir şey olmayan sayfa menüde görünmez. */
export async function menuListesi() {
  const yazi = (await akis()).some((e) => e.data.tur === 'yazi');
  return [
    { anahtar: 'giris', ad: 'Giriş', url: '/', dolu: true },
    { anahtar: 'yazilar', ad: 'Yazılar', url: '/yazilar/', dolu: yazi },
    { anahtar: 'aklimda', ad: 'Aklımda kalanlar', url: '/aklimda/', dolu: (await izler()).length > 0 },
    { anahtar: 'kitaplik', ad: 'Kitaplık', url: '/kitaplik/', dolu: (await kitaplar()).length > 0 },
    { anahtar: 'belgeler', ad: 'Belgeler', url: '/belgeler/', dolu: (await belgeler()).length > 0 },
    { anahtar: 'hakkimda', ad: 'Hakkında', url: '/hakkimda/', dolu: true },
  ].filter((m) => m.dolu);
}

export const akisUrl = (e: { id: string; data: { tur: keyof typeof TUR_BOLUM } }) =>
  `/${TUR_BOLUM[e.data.tur]}/${e.id}/`;

const TUR_ADI = { yazi: 'Yazı', not: 'Not', is: 'İş' } as const;

/** Siteye en son eklenenler, yeniden eskiye. Örnekler sayılmaz. */
export async function sonGuncellemeler(adet = 5) {
  const simdi = await getEntry('sayfalar', 'simdi');
  const hepsi = [
    ...(await izler()).filter((i) => !i.data.ornek).map((i) => ({ baslik: i.data.baslik, tur: IZ_ADLARI[i.data.tur], url: `/aklimda/#${i.id}`, tarih: i.data.tarih })),
    ...(await akis()).map((e) => ({ baslik: e.data.baslik, tur: TUR_ADI[e.data.tur], url: akisUrl(e), tarih: e.data.tarih })),
    ...(await kitaplar()).map((k) => ({ baslik: k.data.baslik, tur: 'Kitap', url: `/kitaplik/#${k.id}`, tarih: k.data.tarih })),
    ...(await belgeler()).map((b) => ({ baslik: b.data.baslik, tur: 'Belge', url: '/belgeler/', tarih: b.data.tarih })),
    ...(simdi?.data.guncelleme ? [{ baslik: 'Bu aralar', tur: 'Güncellendi', url: '/simdi/', tarih: simdi.data.guncelleme }] : []),
  ];
  return hepsi.sort((a, b) => b.tarih.valueOf() - a.tarih.valueOf()).slice(0, adet);
}

export const dosyaTuru = (yol: string) => {
  const uz = yol.split('.').pop()?.toLowerCase() ?? '';
  if (uz === 'pdf') return 'PDF';
  if (uz === 'doc' || uz === 'docx') return 'Word';
  if (uz === 'ppt' || uz === 'pptx') return 'Sunum';
  if (uz === 'xls' || uz === 'xlsx') return 'Tablo';
  return uz.toUpperCase();
};
