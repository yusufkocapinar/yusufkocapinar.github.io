# yusufkocapinar.github.io

Astro ile yapılan Türkçe kişisel site. Düzen ve içerik klasörleri README.md'de.

## Çalışma biçimi

- Küçük tasarım ve kod kararlarını kendin ver, gerekçesini PR'da yaz. Yayına almak (`main`'e birleştirmek) site sahibinin onayını ister.
- İçerik Pages CMS'ten doğrudan `main`'e gelir. Başlamadan önce `main`'i çek, oradaki metinlere dokunma.
- Kişisel bilgi, hatıra ya da görüş uydurma. Yer tutucu gerekiyorsa `ornek: true` ile işaretle.
- Bitirmeden önce `npm run build` çalıştır, sayfalara 390 ve 1440 pikselde bak.

## Tasarım

- His: sakin, özenli, gösterişsiz. Reklam dili, büyük düğme, sayaç, bülten kutusu yok.
- Renkler yalnızca `src/styles/renkler.css` dosyasında, tek mavi ailesi.
- Yazı tipleri Fraunces ve Inter, `public/yazitipi/` içinden gelir; dışarıdan yazı tipi ya da betik yüklenmez.
- Başlıkların üstüne etiket, listelere sıra numarası, tamamı büyük harf küçük yazı konmaz.
- Hareket: ilk açılışta portre, Aklımda kalanlar'da bir kez belirme. Başka kaydırma animasyonu yok. Süre ve eğriler `global.css` başındaki değişkenlerden gelir, "hareketi azalt" ayarına uyulur.

## Skill'ler

`.claude/skills/` altında: `impeccable` (tasarım denetimi), `emil-design-eng` ve `improve-animations` (hareket), `break-ui` (uç durumlar). Yukarıdaki kurallar skill'lerden önce gelir. Yeni skill eklemeden önce dosyalarını oku, `KAYNAKLAR.md`'ye yaz.
