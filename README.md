# Yusuf Kocapınar — Kişisel Dijital Arşiv

Bu depo, Yusuf Kocapınar için hazırlanmış kişisel dijital arşiv sitesinin
kaynak kodunu içerir: editoryal bir kamuya açık site + içerik yönetimi
yapabildiği bir admin panel. **Vercel Hobby'de üretimde çalışacak şekilde
yapılandırılmıştır.**

## Neden bu proje var

Amaç, klasik bir "portföy" ya da CV sitesi değil; yazılarını, projelerini,
notlarını ve o anki odak noktalarını ("Now" sayfası) zaman içinde
biriktirebileceği, düzenli olarak güncelleyebileceği bir arşiv sunmak.

## Teknoloji yığını

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (+ `@tailwindcss/typography`) — tasarım sistemi
  `tailwind.config.ts` içinde tanımlı (renkler, `Newsreader`/`Inter`
  fontları). Bu proje sürümünde **görsel tasarımda hiçbir değişiklik
  yapılmadı.**
- İçerik biçimi: **Markdown + YAML frontmatter** (`gray-matter`), Now
  sayfası için **JSON** — kavramsal olarak öncekiyle birebir aynı.
- İçerik deposu: **Redis (Upstash, Vercel Storage entegrasyonu
  üzerinden)** — bkz. "Neden Redis?" bölümü.
- Admin girişi: `node:crypto` `scrypt` ile parola hash'leme, Web Crypto
  (`HMAC-SHA256`) ile imzalanmış oturum çerezi, Redis destekli giriş
  hız sınırlama (rate limiting). Ek bir kimlik doğrulama kütüphanesi
  (NextAuth vb.) kullanılmadı.
- Render edilen Markdown, tarayıcıya gönderilmeden önce `sanitize-html`
  ile temizlenir.

## Neden Redis? (Vercel için mimari kararı)

Önceki sürüm, admin panelinden gelen değişiklikleri doğrudan
`content/*.md` dosyalarına yazıyordu. Bu, **Vercel'in serverless üretim
ortamında çalışmaz**: fonksiyonların dosya sistemi salt-okunurdur (yalnız
`/tmp` yazılabilir ve o da her çağrıda/örnekte kalıcı değildir). Yani
admin panelinden yapılan bir değişiklik ilk istekte "başarılı" görünse
bile kalıcı olmaz ve bir sonraki fonksiyon çağrısında/deploy'da kaybolur.

Bunun için:

- **Seçilen çözüm:** Vercel Marketplace üzerinden bağlanan bir **Upstash
  Redis** veritabanı (`@upstash/redis`, HTTPS/REST tabanlı, serverless
  ve Edge fonksiyonlarından çalışır, TCP bağlantı yönetimi gerekmez).
  Bu, "büyük/gereksiz karmaşık bir veritabanı" değil — tek bir bağımlılık
  ekleyen, anahtar-değer tabanlı, bakımı neredeyse sıfır bir depo.
- **Ne değişti, ne değişmedi:** Her içerik kaydı (yazı/proje/not) hâlâ
  tam olarak aynı Markdown + frontmatter metni olarak saklanıyor — sadece
  bu metnin *nerede* durduğu değişti (disk yerine Redis'te bir anahtarın
  değeri). Now sayfası hâlâ bir JSON nesnesi. `lib/content/*.ts`
  içindeki fonksiyon imzaları (`getAllArticles`, `createArticle`, vb.)
  aynı kaldı; sadece senkron yerine **asenkron** oldular (dosya okuma
  yerine ağ üzerinden Redis okuma).
- **Tek doğruluk kaynağı korundu:** Admin panelinden yapılan her
  değişiklik doğrudan aynı Redis kayıtlarını günceller; herkese açık
  sayfalar da aynı kayıtları okur. İki ayrı içerik sistemi yok.
- **Neden Postgres/Mongo değil:** İçerik modeli basit
  (slug → belge); ilişkisel sorgu, migration ya da şema yönetimine
  ihtiyaç yok. Bir KV deposu bu iş için hem yeterli hem de en az
  bakım gerektiren seçenek.

## Mimari

```
app/
  (site)/          → herkese açık sayfalar (Header/Footer içeren layout)
    page.tsx        → Ana Sayfa
    yazilar/        → Yazılar listesi + [slug] detay sayfası
    projeler/       → Projeler listesi + [slug] detay sayfası
    notlar/         → Notlar listesi + [slug] detay sayfası
    hakkimda/       → Hakkımda
    now/            → Now sayfası
    (tümü `export const dynamic = "force-dynamic"` ile işaretli — Redis'teki
     içerik her zaman anlık okunur, statik cache/rebuild gerekmez)
  admin/
    login/          → Admin giriş sayfası (herkese açık)
    (dashboard)/    → Korumalı admin sayfaları (middleware + layout ile korunur)
      page.tsx       → Panel / özet
      yazilar/        → Yazı listesi, yeni yazı, düzenleme
      projeler/       → Proje listesi, yeni proje, düzenleme
      notlar/         → Not listesi, yeni not, düzenleme
      now/            → Now içeriğini düzenleme
  api/
    auth/           → login (hız sınırlamalı) / logout
    articles/       → yazı CRUD (mutasyonlar admin-only)
    projects/       → proje CRUD (mutasyonlar admin-only)
    notes/          → not CRUD (mutasyonlar admin-only)
    now/            → Now içeriği okuma/güncelleme (güncelleme admin-only)

components/
  layout/           → Header, Footer
  navigation/       → Mobil menü
  editorial/        → Liste satırları (ArticleRow, ProjectRow, NoteRow)
  content/          → Markdown render bileşeni (sanitize edilmiş HTML)
  admin/            → Formlar, editör (sanitize edilmiş önizleme), admin kabuğu
  ui/                → Küçük, yeniden kullanılabilir UI parçaları

content/
  articles/*.md     → Yer tutucu/örnek içerik — YALNIZCA `seed:content`
  projects/*.md       betiği için kaynak; üretimde bu dosyalar OKUNMAZ,
  notes/*.md          gerçek veri Redis'te tutulur.
  now/now.json

lib/
  redis.ts           → Paylaşılan Upstash Redis istemcisi
  content/
    store.ts          → Redis tabanlı genel get/set/delete/index yardımcıları
    articles.ts        → Yazı CRUD (async, Redis üzerinden)
    projects.ts         → Proje CRUD (async, Redis üzerinden)
    notes.ts             → Not CRUD (async, Redis üzerinden)
    now.ts                → Now içeriği (async, Redis üzerinden)
    markdown.ts            → Markdown → HTML + sanitize-html
  auth/
    password.ts        → scrypt parola hash'leme/doğrulama
    session.ts          → HMAC-imzalı oturum token'ı (Web Crypto — Edge uyumlu)
    current-user.ts      → Sunucu bileşenlerinde oturumu okuma
    rate-limit.ts         → Redis tabanlı giriş hız sınırlama
  utils/              → slug, tarih, okuma süresi yardımcıları
  types.ts            → İçerik modelleri (Article, Project, Note, NowContent)

middleware.ts         → /admin/* sayfalarını ve içerik mutasyon API'lerini korur
scripts/
  create-admin.ts      → Admin kullanıcı adı/parola/oturum sırrı üretir
  seed-content.ts       → content/*.md ve now.json dosyalarını Redis'e aktarır
```

## Vercel'e dağıtım (adım adım)

### 1. Redis (Upstash) veritabanı oluşturun

1. Projeyi Vercel'e import edin (henüz deploy etmeden de yapabilirsiniz).
2. Vercel Dashboard → projeniz → **Storage** sekmesi → **Create Database**
   → **Upstash** → **Redis** seçin (Hobby planında ücretsiz kotası
   yeterlidir).
3. Veritabanını projenize **Connect/Bağlayın**. Vercel, `KV_REST_API_URL`
   ve `KV_REST_API_TOKEN` ortam değişkenlerini otomatik olarak projenize
   ekleyecektir (Production, Preview ve Development ortamları için).

> Not: Vercel'in eski "KV" ürünü de aynı şekilde çalışır; hangisini
> görürseniz görün önemli olan `KV_REST_API_URL` / `KV_REST_API_TOKEN`
> (veya `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) çiftinin
> projenizde tanımlı olmasıdır — kod her iki isimlendirmeyi de destekler.

### 2. Admin kimlik bilgilerini üretin

Yerel makinenizde:

```bash
npm install
npm run setup:admin
```

Bu komut bir kullanıcı adı/parola sorar ve şu üç satırı yazdırır:

```
ADMIN_USERNAME=...
ADMIN_PASSWORD_HASH=...
ADMIN_SESSION_SECRET=...
```

### 3. Ortam değişkenlerini Vercel'e ekleyin

Vercel Dashboard → projeniz → **Settings → Environment Variables**
altına şunları ekleyin (Production **ve** Preview için):

| Değişken | Kaynak |
|---|---|
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Adım 1'de otomatik eklenir |
| `ADMIN_USERNAME` | Adım 2 çıktısı |
| `ADMIN_PASSWORD_HASH` | Adım 2 çıktısı |
| `ADMIN_SESSION_SECRET` | Adım 2 çıktısı |
| `NEXT_PUBLIC_SITE_URL` | Gerçek üretim URL'niz, örn. `https://yusufkocapinar.vercel.app` |

### 4. Node.js sürümünü ayarlayın

Vercel Dashboard → **Settings → General → Node.js Version** → **20.x**
(veya daha yenisi) seçin. `package.json` içindeki `engines.node` alanı
bunu belirtir; `--env-file` bayrağını kullanan `seed:content` betiği
için Node 20.6+ gerekir (bu betik yalnızca yerelde/elle çalıştırılır,
Vercel build/runtime'ında çalışmaz).

### 5. Deploy edin

```bash
git push
```

veya Vercel Dashboard'dan **Deploy**'a basın. Standart bir Next.js
projesi olarak derlenir (`next build`) ve serverless fonksiyonlar +
statik varlıklar olarak yayınlanır — özel bir build komutuna gerek yok.

### 6. (İsteğe bağlı) Örnek içeriği Redis'e aktarın

Boş bir veritabanıyla başlamak istemiyorsanız, depodaki yer tutucu
içeriği (`content/*.md`, hepsi `draft` durumda) Redis'e aktarabilirsiniz:

```bash
vercel env pull .env.local   # Vercel'deki KV_REST_API_* değerlerini indirir
npm run seed:content
```

Bu adım tamamen isteğe bağlıdır ve tekrar çalıştırılabilir (aynı slug'ları
günceller). Tercihen doğrudan `/admin` panelinden gerçek içerik
girmeniz de mümkündür.

### 7. Girişi doğrulayın

`https://<siteniz>/admin` adresine gidip Adım 2'de belirlediğiniz
kullanıcı adı/parola ile giriş yapın. Bir yazı/proje/not oluşturup
yayınlayın ve herkese açık sayfada **yeniden deploy etmeden** göründüğünü
doğrulayın (bkz. "Önbellekleme ve tazelik" bölümü).

## Yerelde çalıştırma

```bash
npm install
cp .env.example .env.local
npm run setup:admin      # admin kullanıcı adı/parola/oturum sırrı üretir
# çıktıdaki 3 satırı .env.local dosyasına yapıştırın
```

Yerel geliştirme için de bir Redis örneğine ihtiyacınız var. İki seçenek:

- **Vercel'e bağlı olan aynı veritabanını kullanın:**
  `vercel link` ardından `vercel env pull .env.local` — Production/Preview
  ortamındaki `KV_REST_API_*` değerlerini yerel `.env.local` dosyanıza
  indirir.
- **Ayrı, ücretsiz bir Upstash Redis veritabanı oluşturun**
  ([upstash.com](https://upstash.com)) ve REST URL/TOKEN değerlerini
  `.env.local` içine `KV_REST_API_URL` / `KV_REST_API_TOKEN` olarak
  girin.

Ardından:

```bash
npm run seed:content     # isteğe bağlı: örnek içeriği Redis'e aktarır
npm run dev               # http://localhost:3000
```

## Ortam değişkenleri (`.env.local` / Vercel)

Tam liste ve açıklamalar için `.env.example` dosyasına bakın. Özet:

| Değişken | Zorunlu mu? | Açıklama |
|---|---|---|
| `ADMIN_SESSION_SECRET` | Evet | Oturum çerezini imzalamak için rastgele metin. |
| `ADMIN_USERNAME` | Evet | Admin kullanıcı adı. |
| `ADMIN_PASSWORD_HASH` | Evet | `scrypt` parola hash'i (düz metin parola **asla** saklanmaz). |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Evet* | Redis (Upstash) bağlantı bilgileri. |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Evet* | Yukarıdakinin alternatifi — ikisinden biri yeterli. |
| `NEXT_PUBLIC_SITE_URL` | Önerilir | SEO / Open Graph / sitemap için tam site URL'si. |

\* Redis değişkenlerinden en az bir çift (`KV_REST_API_*` **veya**
`UPSTASH_REDIS_REST_*`) tanımlı olmalı; aksi hâlde içerik okuma/yazma
işlemleri hata verir (kimlik doğrulama bundan etkilenmez, bkz. aşağıda).

## İçerik ekleme / düzenleme

1. **Admin panel (önerilen):** `/admin` → ilgili bölüm → "Yeni ..." veya
   mevcut bir kaydı açıp düzenleyin. Kaydettiğinizde ilgili kayıt
   Redis'te otomatik oluşturulur/güncellenir ve herkese açık sayfa bir
   sonraki istekte güncel içeriği gösterir.
2. **Seed dosyaları üzerinden (yalnızca ilk kurulum/yedek amaçlı):**
   `content/articles`, `content/projects`, `content/notes` altındaki
   `.md` dosyalarını düzenleyip `npm run seed:content` çalıştırarak
   Redis'e aktarabilirsiniz. **Bu dosyalar üretimde otomatik okunmaz** —
   yalnızca `seed:content` betiği çalıştırıldığında etkilidir.

İçerik `status`/`contentStatus` alanı `"draft"` olduğu sürece herkese
açık sitede görünmez; `"published"` yapıldığında görünür olur.

## Önbellekleme ve tazelik (revalidation)

Tüm içerik sayfaları (`(site)/**`) ve `sitemap.xml`,
`export const dynamic = "force-dynamic"` ile işaretlidir: her istekte
Redis'ten anlık okuma yapılır, statik olarak önceden oluşturulmaz ve
Next.js Data Cache'e girmez. Bu sayede:

- Admin panelinden yayınlanan/düzenlenen bir içerik **yeniden deploy
  gerekmeden**, bir sonraki sayfa isteğinde görünür.
- Basit ve öngörülebilir bir model tercih edildi (ISR/on-demand
  `revalidatePath` gibi ek karmaşıklık yerine); kişisel bir arşiv
  ölçeğinde performans etkisi ihmal edilebilir düzeydedir.

Admin sayfaları zaten `cookies()` kullandığı için Next.js tarafından
otomatik olarak dinamik render edilir; ek bir işarete gerek yoktur.

## Kimlik doğrulama — üretim güvenliği notları

- Parolalar düz metin olarak **hiçbir yerde** saklanmaz; yalnızca
  `scrypt` hash'i (`ADMIN_PASSWORD_HASH`) tutulur.
- Oturum çerezi `HttpOnly`, `SameSite=Lax` ve üretimde (`NODE_ENV=production`,
  Vercel'de hem Production hem Preview için geçerli) `Secure` olarak
  ayarlanır.
- `ADMIN_SESSION_SECRET` tanımlı değilse uygulama oturum oluşturmayı
  reddeder (varsayılan/sabit bir gizli anahtarla asla çalışmaz).
- Giriş denemeleri Redis üzerinden IP başına hız sınırlamasına tabidir
  (5 dakikada 8 başarısız deneme). Redis geçici olarak erişilemezse
  giriş hız sınırlaması **atlanır** (kilitlenme riskini önlemek için)
  ancak kimlik doğrulamanın kendisi Redis'e bağımlı değildir.
- Girişten sonraki yönlendirme (`?next=...`) yalnızca aynı orijindeki
  göreli yollara izin verecek şekilde doğrulanır — dışarıya açık bir
  "open redirect" güvenlik açığı kapatılmıştır.
- Yayınlanan Markdown içeriği tarayıcıya gönderilmeden önce
  `sanitize-html` ile temizlenir (izin verilen etiket/öznitelik
  listesiyle) — depoda/Redis'te saklanan içerik değişse bile stored XSS
  riski azaltılır.

## Doğrulama / build sonucu

> **Önemli:** Bu kod, internet erişimi olmayan bir sandbox ortamında
> hazırlandı; bu yüzden `npm install`, `npm run build`, `npm run lint`
> ve `npm run typecheck` **bu ortamda çalıştırılamadı ve doğrulanamadı.**
> Kodun tamamı manuel olarak, satır satır gözden geçirilerek ve Next.js
> App Router / TypeScript'in bilinen kurallarına dikkat edilerek
> yazıldı, ancak ilk `npm run build` çalıştırmasında küçük bir tip
> hatası çıkma ihtimali göz ardı edilmemeli.

Deploy etmeden önce yerel makinenizde mutlaka çalıştırın:

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

Bir hata alırsanız, mimari basit ve dosyalar küçük olduğu için hata
genelde tek bir dosyaya izole olacaktır; çıktıdaki dosya/satır bilgisini
kullanarak düzeltebilirsiniz.

## Bilinen sınırlamalar

- Build/typecheck bu ortamda doğrulanamadı (yukarıya bakın) — deploy
  öncesi yerelde çalıştırmanız gerekiyor.
- Görsel yükleme arayüzü yok; kapak görselleri (yalnızca SEO/Open Graph
  için kullanılır, sayfada görsel olarak basılmaz) ve Markdown içi
  görseller için harici bir URL girmeniz gerekiyor.
- Zengin metin editörü yerine düz Markdown editörü var (bilinçli bir
  tercih).
- "Hakkımda" sayfasındaki zaman çizelgesi sabit/yer tutucu içerikle
  geliyor; gerçek dönüm noktalarıyla elle güncellenmeli
  (`app/(site)/hakkimda/page.tsx`).
- Giriş hız sınırlaması IP bazlıdır ve paylaşımlı ağların arkasındaki
  (ör. kurumsal NAT) meşru kullanıcıları teorik olarak etkileyebilir;
  tek-admin kişisel bir site için kabul edilebilir bir basitleştirme.
- Tüm örnek/seed içerik (`content/` altındaki `.md` dosyaları) taslak
  (`draft`) olarak işaretli ve üretimde otomatik okunmaz; yalnızca
  `npm run seed:content` ile elle aktarılır.
- Vercel Hobby planındaki Upstash Redis entegrasyonunun ücretsiz kota
  sınırları vardır (istek sayısı/depolama); kişisel bir arşiv ölçeğinde
  yeterli olması beklenir, ancak trafik arttıkça izlenmelidir.

## Önerilen sonraki adımlar

1. Yerel makinenizde `npm install && npm run build` çalıştırıp çıkan
   hataları (varsa) düzeltin.
2. Adım adım Vercel dağıtım talimatlarını izleyin (yukarıya bakın).
3. Yer tutucu içerikleri admin panelinden gerçek yazı/proje/notlarla
   değiştirin.
4. "Hakkımda" sayfasındaki zaman çizelgesini gerçek bilgilerle güncelleyin.
5. `NEXT_PUBLIC_SITE_URL` değerini gerçek alan adınızla güncelleyin.
