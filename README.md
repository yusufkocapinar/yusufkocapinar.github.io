# yusufkocapinar.github.io

Yusuf Kocapınar'ın kişisel sitesi. [Astro](https://astro.build) ile yapılır ve her `main` güncellemesinde GitHub Actions tarafından GitHub Pages'e yayınlanır.

## İçerik nerede?

| Ne | Klasör | Sayfa |
| --- | --- | --- |
| Yazı, not, iş (tek akış) | `src/content/akis/` | `/yazilar/`, `/notlar/`, `/isler/` (`tur` alanına göre) |
| Aklımda kalanlar | `src/content/izler/` | `/aklimda/` |
| Kitaplar | `src/content/kitaplar/` | `/kitaplik/` |
| Belgeler (PDF, Word…) | `src/content/belgeler/` + dosyalar `public/belgeler/` | `/belgeler/` |
| Giriş, Şimdi, Hakkımda | `src/content/sayfalar/` | `/`, `/simdi/`, `/hakkimda/` |
| Görseller | `public/medya/` | |

İçinde yayınlanmış bir şey olmayan sayfa menüde görünmez.

Her içerik bir ya da birkaç **hâle** etiketlenir: `medya`, `biyomuhendislik`, `kalem`, `raf`. Hâl sayfaları `/haller/<hal>/` adresindedir.

## Yönetim paneli

- **Asıl panel: [Pages CMS](https://app.pagescms.org).** GitHub hesabınla giriş yap, bu depoyu seç. Ayarlar `.pages.yml` dosyasında. Zengin metin editörü, görsel yükleme ve PDF/Word yükleme açık.

Panelden yapılan her kayıt `main` dalına commit olur ve site birkaç dakika içinde yeniden yayınlanır.

## Bilgisayarda çalıştırmak

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne derler
```
