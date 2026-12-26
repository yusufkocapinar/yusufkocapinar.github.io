import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const EN_FAZLA = 1600;
const FOTOGRAF = /\.(jpe?g|png|webp)$/i;

/** Panelden yüklenen görselin sayfadaki ölçüsü; resim yüklenirken yazılar kaymasın diye. */
export async function olcu(yol) {
  if (!yol?.startsWith('/') || !FOTOGRAF.test(yol)) return {};
  try {
    const { autoOrient } = await sharp(`public${decodeURI(yol)}`).metadata();
    return { width: autoOrient.width, height: autoOrient.height };
  } catch {
    return {};
  }
}

/**
 * Telefondan yüklenen büyük fotoğrafları yayınlanan kopyada küçültür.
 * Depodaki asıl dosyaya dokunmaz; çekim yeri gibi gizli bilgiler de yayına çıkmaz.
 */
export function gorselleriHafiflet() {
  return {
    name: 'gorselleri-hafiflet',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const klasor = fileURLToPath(new URL('medya/', dir));
        const dosyalar = await readdir(klasor, { recursive: true }).catch(() => []);
        for (const ad of dosyalar.filter((d) => FOTOGRAF.test(d))) {
          try {
            const once = await readFile(klasor + ad);
            const sonra = await sharp(once)
              .autoOrient()
              .resize({ width: EN_FAZLA, height: EN_FAZLA, fit: 'inside', withoutEnlargement: true })
              .toBuffer();
            const { exif, width, height } = await sharp(once).metadata();
            if (!exif && Math.max(width, height) <= EN_FAZLA) continue;
            await writeFile(klasor + ad, sonra);
            logger.info(`${ad}: ${Math.round(once.length / 1024)} KB → ${Math.round(sonra.length / 1024)} KB`);
          } catch (hata) {
            logger.warn(`${ad} küçültülemedi: ${hata.message}`);
          }
        }
      },
    },
  };
}
