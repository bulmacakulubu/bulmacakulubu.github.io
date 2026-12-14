import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');

const GAMES = [
  {
    id: 'kelime-bulmaca',
    title: 'Kelime Bulmaca Oyna (5, 7, 9 Harf) — Bulmaca Kulübü',
    desc: 'Ücretsiz Türkçe Wordle: 5, 7 ve 9 harfli gizli kelimeyi 6 denemede bul, sınırsız oyna ve skorunu paylaş.',
    heading: 'Kelime Bulmaca (5, 7 ve 9 Harf Wordle)',
    body: 'Kelime Bulmaca, 6 tahmin hakkı içinde gizli Türkçe sözcüğü bulmaya dayanan ücretsiz ve sınırsız bir kelime zeka oyunudur. Yeşil kutu harfin doğru konumda olduğunu, sarı kutu kelimede bulunduğunu ancak yerinin farklı olduğunu gösterir. Her oyun sonunda TDK sözlük anlamı ve 1–6 deneme dağılım grafiğiniz sunulur.',
    article: '/makaleler/kelime-bulmaca-taktikleri.html',
    articleTitle: '5 Harfli Kelime Bulmaca Başlangıç Taktikleri',
  },
  {
    id: 'kare-bulmaca',
    title: 'Kare / Çengel Bulmaca Oyna — Bulmaca Kulübü',
    desc: 'Klasik gazete kare ve çengel bulmacaları. Yatay ve dikey ipuçlarıyla kelimeleri çöz, harf veya kelime ipucu al.',
    heading: 'Kare ve Çengel Bulmaca',
    body: 'Geleneksel gazete bulmacalarının modern dijital uyarlamasıdır. Yatay (soldan sağa) ve dikey (yukarıdan aşağıya) soru ipuçlarını çözerek numaralı ızgarayı eksiksiz doldurun. Kesişen harfler sayesinde uzun sözcükleri çözmek kolaylaşır.',
    article: '/makaleler/turkce-kelime-turetme-mantigi.html',
    articleTitle: 'Türkçe Sözcük Türetme ve Ek-Kök İlişkisi',
  },
  {
    id: 'satranc',
    title: 'Satranç Oyna (FIDE Kurallı Yapay Zeka) — Bulmaca Kulübü',
    desc: 'Rok, geçerken alma ve piyon terfisi dahil tam FIDE kurallarıyla yapay zekaya veya arkadaşlarına karşı 1v1 satranç oyna.',
    heading: 'Satranç (FIDE Kurallı Yapay Zeka & 1v1 Düello)',
    body: 'Kısa ve uzun rok, geçerken alma (en passant), piyon terfisi, şah çekme, şah-mat ve pat dahil tüm resmi FIDE satranç kurallarını uygulayan tarayıcı içi yapay zeka motorudur. Kolay, orta ve usta seviyelerinde oynayabilir veya WebRTC 1v1 düello ile arkadaşınıza meydan okuyabilirsiniz.',
    article: '/makaleler/satranc-acilis-rehberi.html',
    articleTitle: 'Satranç Açılış Rehberi: Merkez Kontrolü ve İtalyan Açılışı',
  },
  {
    id: 'sudoku',
    title: 'Sudoku Oyna (9x9 Mantık Oyunu) — Bulmaca Kulübü',
    desc: 'Kolay, orta ve zor seviyelerde sınırsız 9x9 Sudoku çöz. Not alma modu ve akıllı hata kontrolü ile ücretsiz oyna.',
    heading: 'Sudoku (9x9 Mantık Izgarası)',
    body: 'Her satır, her sütun ve her 3x3 kalın çerçeveli kutuda 1’den 9’a kadar tüm rakamları tekrarsız yerleştirmeniz gereken evrensel mantık bulmacasıdır. Not Modu (N) ile hücrelere aday rakamları yazabilir, benzersiz çözüme sahip sınırsız yeni tahtalar üretebilirsiniz.',
    article: '/makaleler/sudoku-ileri-teknikler.html',
    articleTitle: 'Sudoku İleri Seviye Çözüm Teknikleri: Naked Pairs ve X-Wing',
  },
  {
    id: 'baglantilar',
    title: 'Bağlantılar (Connections) Oyna — Bulmaca Kulübü',
    desc: '16 kelimeden ortak temalı 4 grubu keşfet. Sarı, yeşil, mavi ve mor kategorilerle Türkçe kelime mantığı oyunu.',
    heading: 'Bağlantılar (Word Connections)',
    body: '16 kelimelik tabloda ortak bir kavramı, deyimi veya temayı paylaşan 4’erli 4 gizli grubu bulun. Sarı (Kolay), Yeşil (Orta), Mavi (İleri) ve Mor (Ters köşe) zorluk seviyeleriyle dikkat ve çağrışım gücünüzü sınayın.',
    article: '/makaleler/zeka-oyunlari-ve-hafiza.html',
    articleTitle: 'Kelime Oyunları ve Çalışma Belleğine Etkileri',
  },
  {
    id: 'nonogram',
    title: 'Nonogram (Japon Piksel Bulmaca) Oyna — Bulmaca Kulübü',
    desc: 'Sayı ipuçlarına göre kareleri boyayarak gizli piksel resimlerini ortaya çıkar. 5x5 ve 10x10 sınırsız Nonogram.',
    heading: 'Nonogram (Japon Piksel Bulmacası)',
    body: 'Satır ve sütun başlarındaki sayı ipuçlarını kullanarak boş kareleri doldurun ve gizli piksel illüstrasyonunu ortaya çıkarın. 5x5 hızlı veya 10x10 stratejik ızgara seçenekleriyle oynayın.',
    article: '/makaleler/nonogram-cozum-rehberi.html',
    articleTitle: 'Nonogram Mantık Matematiği ve Hızlı Çözüm Kuralları',
  },
  {
    id: 'gunun-bulmacasi',
    title: 'Günün Bulmacası — Bulmaca Kulübü',
    desc: 'Her gün gece yarısı yenilenen ortak bulmaca ile galibiyet serini koru ve liderlik tablosunda yarış.',
    heading: 'Günün Bulmacası (Daily Challenge)',
    body: 'Her gece 00:00’da yenilenen günlük bulmacayı tek oturumda tamamlayarak resmi bitirme sürenizi kaydedin ve aralıksız galibiyet serinizi (streak) büyütün.',
    article: '/makaleler/zeka-oyunlari-ve-hafiza.html',
    articleTitle: 'Düzenli Zihin Egzersizinin Beyne Faydaları',
  },
  {
    id: 'anagram',
    title: 'Anagram Çözücü Oyna — Bulmaca Kulübü',
    desc: 'Karışık harflerden anlamlı Türkçe kelimeleri süre dolmadan bul, seri puanlar kazan.',
    heading: 'Anagram Çözücü',
    body: 'Karışık sırada verilmiş harfleri yeniden düzenleyerek tüm hedef Türkçe sözcükleri süre dolmadan ortaya çıkarın.',
    article: '/makaleler/turkce-kelime-turetme-mantigi.html',
    articleTitle: 'Türkçe Sözcük Türetme ve Ek-Kök Mantığı',
  },
  {
    id: 'kelime-turetme',
    title: 'Kelime Türetme Oyna — Bulmaca Kulübü',
    desc: 'Verilen harf havuzundan en uzun ve en yüksek puanlı kelimeleri türet.',
    heading: 'Kelime Türetme',
    body: 'Ortak harf havuzunu kullanarak mümkün olan en fazla sayıda ve en uzun geçerli Türkçe sözcükleri oluşturun.',
    article: '/makaleler/turkce-kelime-turetme-mantigi.html',
    articleTitle: 'Türkçe Sözcük Türetme ve Ek-Kök Mantığı',
  },
  {
    id: 'sozcuk-avi',
    title: 'Sözcük Avı (Kelime Arama) Oyna — Bulmaca Kulübü',
    desc: 'Yatay, dikey ve çapraz gizlenmiş kelimeleri ızgara üzerinde tarayarak bul.',
    heading: 'Sözcük Avı (Kelime Arama)',
    body: 'Kategoriye göre seçilmiş kelimeleri harf matrisi içinde yatay, dikey ve çapraz 8 farklı yönde bularak işaretleyin.',
    article: '/makaleler/kelime-bulmaca-taktikleri.html',
    articleTitle: 'Türkçe Kelime Oyunlarında Hızlı Tarama Taktikleri',
  },
  {
    id: 'adam-asmaca',
    title: 'Adam Asmaca Oyna — Bulmaca Kulübü',
    desc: 'Kategori ipuçlarıyla gizli Türkçe deyimleri ve sözcükleri harf harf keşfet.',
    heading: 'Adam Asmaca',
    body: 'Kategori ipucundan yararlanarak gizli kelime ve deyimleri kısıtlı hata hakkınız dolmadan harf harf tahmin edin.',
    article: '/makaleler/turkce-kelime-turetme-mantigi.html',
    articleTitle: 'Türkçe Kelime Dağarcığını Geliştirme Yöntemleri',
  },
  {
    id: 'kelime-zinciri',
    title: 'Kelime Zinciri Oyna — Bulmaca Kulübü',
    desc: 'Önceki kelimenin son harfiyle başlayan yeni kelimeler türeterek zinciri sürdür.',
    heading: 'Kelime Zinciri',
    body: 'Önceki kelimenin son harfiyle başlayan yeni ve tekrarsız kelimeler üreterek en uzun zincir rekorunu kırın.',
    article: '/makaleler/zeka-oyunlari-ve-hafiza.html',
    articleTitle: 'Sözel Akıcılık ve Çalışma Belleği',
  },
  {
    id: 'hafiza-kartlari',
    title: 'Hafıza Kartları Oyna — Bulmaca Kulübü',
    desc: 'Görsel eşleştirme ve çalışma belleği egzersizi: tüm çiftleri en az hamlede bul.',
    heading: 'Hafıza Kartları',
    body: 'Kapalı kartların konumlarını aklınızda tutarak eşleşen çiftleri en az hamlede ve en kısa sürede tamamlayın.',
    article: '/makaleler/zeka-oyunlari-ve-hafiza.html',
    articleTitle: 'Düzenli Bulmaca Çözmenin Hafızaya Etkileri',
  },
  {
    id: 'nokta-avi',
    title: 'Nokta Avı (Dots & Boxes) Oyna — Bulmaca Kulübü',
    desc: 'Noktaları birleştirip kareleri kapatarak yapay zekaya karşı stratejik alan üstünlüğü kur.',
    heading: 'Nokta Avı (Dots & Boxes)',
    body: 'Noktalar arasına çizgiler çekerek karelerin 4. kenarını kapatın, ekstra hamle hakkı kazanın ve rakibinizden fazla alan ele geçirin.',
    article: '/makaleler/satranc-acilis-rehberi.html',
    articleTitle: 'Stratejik Düşünme ve Alan Kontrolü',
  },
];

for (const g of GAMES) {
  const canonicalUrl = `https://unscrambled.tr/${g.id}/`;
  const customMain = `<main style="max-width: 860px; margin: 0 auto; padding: 28px 16px; font-family: Inter, sans-serif; color: #24211e; line-height: 1.7;">
        <article style="padding: 24px; background: #ffffff; border: 1px solid #ded6c8; border-radius: 16px;">
          <h2 style="font-size: 22px; color: #8b5e3c; margin-top: 0;">${g.heading}</h2>
          <p>${g.body}</p>
          <p><strong>İlgili Rehber:</strong> <a href="${g.article}" style="color: #8b5e3c; font-weight: 700;">${g.articleTitle}</a></p>
          <p><a href="/" style="color: #8b5e3c;">Ana Sayfa</a> &bull; <a href="/makaleler/" style="color: #8b5e3c;">Dergi &amp; Yazılar</a> &bull; <a href="/oyun-rehberi.html" style="color: #8b5e3c;">14 Oyun Rehberi</a> &bull; <a href="/hakkimizda.html" style="color: #8b5e3c;">Hakkımızda</a> &bull; <a href="/gizlilik-politikasi.html" style="color: #8b5e3c;">Gizlilik &amp; KVKK</a></p>
        </article>
      </main>`;

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${g.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${g.desc}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${g.title}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${g.desc}" />`
    )
    .replace(/<main[\s\S]*?<\/main>/, customMain);

  const gameDir = path.join(distDir, g.id);
  fs.mkdirSync(gameDir, { recursive: true });
  fs.writeFileSync(path.join(gameDir, 'index.html'), html, 'utf8');
}

// Also write dist/404.html as SPA fallback for GitHub Pages
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

console.log(`Generated ${GAMES.length} unique game pages in dist/<game-id>/index.html + 404.html fallback`);
