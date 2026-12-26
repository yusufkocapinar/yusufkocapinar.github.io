import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { HALLER } from './lib/haller';
import { IZ_TURLERI } from './lib/izler';

const hal = z.enum(HALLER);

/** Tek akış: yazılar, notlar ve işler aynı klasörde durur; `tur` hangi sayfada görüneceğini belirler. */
const akis = defineCollection({
  loader: glob({ base: './src/content/akis', pattern: '**/*.md' }),
  schema: z.object({
    baslik: z.string(),
    tarih: z.coerce.date(),
    tur: z.enum(['yazi', 'not', 'is']).default('yazi'),
    haller: z.array(hal).nullish().transform((v) => v ?? []),
    ozet: z.string().nullish(),
    kapak: z.string().nullish(),
    taslak: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

const kitaplar = defineCollection({
  loader: glob({ base: './src/content/kitaplar', pattern: '**/*.md' }),
  schema: z.object({
    baslik: z.string(),
    yazar: z.string(),
    durum: z.enum(['okuyorum', 'bitti', 'yarım kaldı', 'sırada']).default('okuyorum'),
    tarih: z.coerce.date(),
    kapak: z.string().nullish(),
    taslak: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

const belgeler = defineCollection({
  loader: glob({ base: './src/content/belgeler', pattern: '**/*.md' }),
  schema: z.object({
    baslik: z.string(),
    aciklama: z.string().nullish(),
    tarih: z.coerce.date(),
    dosya: z.string(),
    haller: z.array(hal).nullish().transform((v) => v ?? []),
    taslak: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

/** Aklımda kalanlar: bir şarkı, bir yer, bir cümle… `tur` sayfada nasıl çizileceğini belirler. */
const izler = defineCollection({
  loader: glob({ base: './src/content/izler', pattern: '**/*.md' }),
  schema: z.object({
    baslik: z.string(),
    tur: z.enum(IZ_TURLERI).default('an'),
    kimden: z.string().nullish(),
    metin: z.string().nullish(),
    gorsel: z.string().nullish(),
    baglanti: z.string().nullish(),
    tarih: z.coerce.date(),
    ornek: z.boolean().nullish().transform((v) => v ?? false),
    taslak: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

/** Tekil sayfalar: Giriş, Şimdi, Hakkımda. */
const sayfalar = defineCollection({
  loader: glob({ base: './src/content/sayfalar', pattern: '**/*.md' }),
  schema: z.object({
    baslik: z.string(),
    ust_satir: z.string().nullish(),
    giris_metni: z.string().nullish(),
    roller: z.array(z.string()).nullish(),
    guncelleme: z.coerce.date().nullish(),
    maddeler: z
      .array(z.object({ etiket: z.string(), metin: z.string() }))
      .nullish(),
    portre: z.string().nullish(),
  }),
});

export const collections = { akis, kitaplar, belgeler, izler, sayfalar };
