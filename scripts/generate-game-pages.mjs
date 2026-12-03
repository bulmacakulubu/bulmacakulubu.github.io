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
  },
  {
    id: 'kare-bulmaca',
    title: 'Kare / Çengel Bulmaca Oyna — Bulmaca Kulübü',
    desc: 'Klasik gazete kare ve çengel bulmacaları. Yatay ve dikey ipuçlarıyla kelimeleri çöz, harf veya kelime ipucu al.',
  },
  {
    id: 'satranc',
    title: 'Satranç Oyna (FIDE Kurallı Yapay Zeka) — Bulmaca Kulübü',
    desc: 'Rok, geçerken alma ve piyon terfisi dahil tam FIDE kurallarıyla yapay zekaya veya arkadaşlarına karşı 1v1 satranç oyna.',
  },
  {
    id: 'sudoku',
    title: 'Sudoku Oyna (9x9 Mantık Oyunu) — Bulmaca Kulübü',
    desc: 'Kolay, orta ve zor seviyelerde sınırsız 9x9 Sudoku çöz. Not alma modu ve akıllı hata kontrolü ile ücretsiz oyna.',
  },
  {
    id: 'baglantilar',
    title: 'Bağlantılar (Connections) Oyna — Bulmaca Kulübü',
    desc: '16 kelimeden ortak temalı 4 grubu keşfet. Sarı, yeşil, mavi ve mor kategorilerle Türkçe kelime mantığı oyunu.',
  },
  {
    id: 'nonogram',
    title: 'Nonogram (Japon Piksel Bulmaca) Oyna — Bulmaca Kulübü',
    desc: 'Sayı ipuçlarına göre kareleri boyayarak gizli piksel resimlerini ortaya çıkar. 5x5 ve 10x10 sınırsız Nonogram.',
  },
  {
    id: 'gunun-bulmacasi',
    title: 'Günün Bulmacası — Bulmaca Kulübü',
    desc: 'Her gün gece yarısı yenilenen ortak bulmaca ile galibiyet serini koru ve liderlik tablosunda yarış.',
  },
  {
    id: 'anagram',
    title: 'Anagram Çözücü Oyna — Bulmaca Kulübü',
    desc: 'Karışık harflerden anlamlı Türkçe kelimeleri süre dolmadan bul, seri puanlar kazan.',
  },
  {
    id: 'kelime-turetme',
    title: 'Kelime Türetme Oyna — Bulmaca Kulübü',
    desc: 'Verilen harf havuzundan en uzun ve en yüksek puanlı kelimeleri türet.',
  },
  {
    id: 'sozcuk-avi',
    title: 'Sözcük Avı (Kelime Arama) Oyna — Bulmaca Kulübü',
    desc: 'Yatay, dikey ve çapraz gizlenmiş kelimeleri ızgara üzerinde tarayarak bul.',
  },
  {
    id: 'adam-asmaca',
    title: 'Adam Asmaca Oyna — Bulmaca Kulübü',
    desc: 'Kategori ipuçlarıyla gizli Türkçe deyimleri ve sözcükleri harf harf keşfet.',
  },
  {
    id: 'kelime-zinciri',
    title: 'Kelime Zinciri Oyna — Bulmaca Kulübü',
    desc: 'Önceki kelimenin son harfiyle başlayan yeni kelimeler türeterek zinciri sürdür.',
  },
  {
    id: 'hafiza-kartlari',
    title: 'Hafıza Kartları Oyna — Bulmaca Kulübü',
    desc: 'Görsel eşleştirme ve çalışma belleği egzersizi: tüm çiftleri en az hamlede bul.',
  },
  {
    id: 'nokta-avi',
    title: 'Nokta Avı (Dots & Boxes) Oyna — Bulmaca Kulübü',
    desc: 'Noktaları birleştirip kareleri kapatarak yapay zekaya karşı stratejik alan üstünlüğü kur.',
  },
];

for (const g of GAMES) {
  const canonicalUrl = `https://unscrambled.tr/${g.id}/`;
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
    );

  const gameDir = path.join(distDir, g.id);
  fs.mkdirSync(gameDir, { recursive: true });
  fs.writeFileSync(path.join(gameDir, 'index.html'), html, 'utf8');
}

// Also write dist/404.html as SPA fallback for GitHub Pages
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

console.log(`Generated ${GAMES.length} dedicated game route pages in dist/<game-id>/index.html + 404.html fallback`);
