import React from 'react';
import { BookOpen, Sparkles, Compass, HelpCircle, ShieldCheck, Info } from 'lucide-react';
import { GameId } from '../types';

interface GameEditorialSectionProps {
  gameId: GameId;
  language: 'tr' | 'en';
  onSelectGame: (gameId: GameId) => void;
}

interface EditorialInfo {
  titleTr: string;
  titleEn: string;
  introTr: string;
  introEn: string;
  rulesTr: string[];
  rulesEn: string[];
  tipsTr: string;
  tipsEn: string;
}

const EDITORIAL_DATA: Record<GameId, EditorialInfo> = {
  'kelime-bulmaca': {
    titleTr: 'Kelime Bulmaca (5, 7, 9 Harf) Nasıl Oynanır?',
    titleEn: 'How to Play Word Puzzle (5, 7, 9 Letters)?',
    introTr: 'Kelime Bulmaca, gizli Türkçe sözcüğü 6 tahmin hakkı içinde mantık ve harf eleme yöntemleriyle bulmaya dayalı popüler bir sözcük oyunudur. 5, 7 ve 9 harfli zorluk modlarıyla hem hızlı hem de derinlemesine kelime egzersizi yapabilirsiniz.',
    introEn: 'Word Puzzle challenges you to deduce a hidden word within 6 attempts using color-coded letter feedback across 5, 7, or 9-letter modes.',
    rulesTr: [
      'Her satıra geçerli bir Türkçe kelime yazıp GİR tuşuna basın.',
      'Yeşil kutu: Harf gizli kelimede var ve tam doğru konumda.',
      'Sarı kutu: Harf gizli kelimede var ancak farklı bir konumda.',
      'Gri kutu: Harf gizli kelimenin hiçbir yerinde bulunmuyor.',
    ],
    rulesEn: [
      'Enter a valid word on each row and press ENTER.',
      'Green tile: Letter is in the word and in the correct spot.',
      'Yellow tile: Letter is in the word but in a different spot.',
      'Gray tile: Letter is not in the target word.',
    ],
    tipsTr: 'İlk iki tahmininizde farklı sesli ve sık kullanılan sessiz harfler içeren kelimeler (örneğin KALEM, HURMA) seçerek olasılıkları hızla daraltabilirsiniz.',
    tipsEn: 'Start with words containing diverse vowels and common consonants to eliminate possibilities rapidly.',
  },
  'kare-bulmaca': {
    titleTr: 'Kare / Çengel Bulmaca Kuralları ve İpuçları',
    titleEn: 'Crossword Puzzle Rules & Tips',
    introTr: 'Klasik gazete kare bulmacası geleneğini dijital ortama taşıyan bu oyunda, yatay (soldan sağa) ve dikey (yukarıdan aşağıya) soru ipuçlarını okuyarak ızgaradaki tüm boş kutuları doğru harflerle doldurmanız gerekir.',
    introEn: 'Solve horizontal and vertical clues to fill every white square in the classic crossword grid.',
    rulesTr: [
      'Herhangi bir beyaz kareye tıklayarak yazım yönünü yatay veya dikey olarak değiştirebilirsiniz.',
      'Üstteki aktif ipucu şeridi, seçili kelimenin tanımını ve harf sayısını gösterir.',
      'Kesişen kelimeler sayesinde çözdüğünüz bir sözcük diğerinin harflerini otomatik ortaya çıkarır.',
    ],
    rulesEn: [
      'Click any cell to toggle between Across and Down directions.',
      'Use intersecting letters to deduce harder clues.',
    ],
    tipsTr: 'Önce kısa ve kesin bildiğiniz kelimeleri doldurmak, uzun ve zorlayıcı tanımların başlangıç harflerini açmanıza yardımcı olur.',
    tipsEn: 'Fill in shorter, obvious clues first to unlock crossing letters for longer words.',
  },
  satranc: {
    titleTr: 'Satranç Kuralları (FIDE Standartları) ve Yapay Zeka Modu',
    titleEn: 'Chess Rules (FIDE Standard) & AI Engine',
    introTr: 'Bulmaca Kulübü Satranç motoru; kısa ve uzun rok, geçerken alma (en passant), piyon terfisi, şah çekme, şah-mat ve pat dahil tüm resmi FIDE kurallarını eksiksiz uygular. Yapay zekaya karşı veya 1v1 çevrimiçi düelloda stratejinizi test edebilirsiniz.',
    introEn: 'Play full FIDE-compliant chess against a multi-level AI engine or challenge a friend in 1v1 online duels.',
    rulesTr: [
      'Şah tehdit altındayken yalnızca şahı tehditten kurtaran yasal hamleler yapılabilir.',
      'Kral ve kale henüz hareket etmemişse ve aradaki kareler boş/güvenliyse Rok yapılabilir.',
      'Piyon karşı tarafın 8. yatayına ulaştığında Vezir, Kale, Fil veya At taşlarından birine terfi eder.',
    ],
    rulesEn: [
      'Only legal moves that resolve or avoid check are permitted.',
      'Castling, En Passant, and Pawn Promotion follow official FIDE regulations.',
    ],
    tipsTr: 'Açılışta merkez kareleri (e4, d4, e5, d5) kontrol edin, at ve filleri erken geliştirin ve şahınızı rok yaparak güvene alın.',
    tipsEn: 'Control the center early, develop knights and bishops, and castle to keep your king safe.',
  },
  sudoku: {
    titleTr: 'Sudoku (9x9 Mantık Izgarası) Nasıl Çözülür?',
    titleEn: 'How to Solve 9x9 Sudoku?',
    introTr: 'Sudoku, matematiksel işlem gerektirmeyen tamamen mantıksal çıkarıma dayalı bir sayı yerleştirme bulmacasıdır. Her açılışta benzersiz çözüme sahip yeni bir 9x9 tahta algoritmik olarak üretilir.',
    introEn: 'Sudoku is a pure logic number-placement puzzle with unique generated boards every round.',
    rulesTr: [
      'Her yatay satırda 1’den 9’a kadar rakamlar yalnızca bir kez bulunmalıdır.',
      'Her dikey sütunda 1’den 9’a kadar rakamlar tekrarsız yer almalıdır.',
      'Kalın çizgilerle ayrılmış her 3x3 bölgede tüm rakamlar eksiksiz bulunmalıdır.',
    ],
    rulesEn: [
      'Each row, column, and 3x3 box must contain digits 1 through 9 without repetition.',
    ],
    tipsTr: 'Zor seviyelerde Not Modu (N) tuşunu açarak hücrelere aday rakamları yazın; bir bölgede tek kalan adayı tespit etmek çözümün anahtarıdır.',
    tipsEn: 'Use Notes Mode (N) on harder puzzles to track candidates and spot naked singles.',
  },
  baglantilar: {
    titleTr: 'Bağlantılar (Connections) Oyunu Rehberi',
    titleEn: 'Word Connections Guide',
    introTr: '16 kelimeden oluşan bir tabloda, ortak bir kategori veya gizli bir tema paylaşan 4’erli 4 grubu keşfetmeye çalışın. Dikkatli olun; bazı kelimeler birden fazla gruba uyuyormuş gibi görünerek sizi şaşırtabilir.',
    introEn: 'Find four groups of four words that share a hidden thematic connection.',
    rulesTr: [
      'Aralarında bağ olduğunu düşündüğünüz 4 kelimeyi seçip Gönder butonuna basın.',
      'Zorluk renkleri: Sarı (Doğrudan), Yeşil (Orta), Mavi (İleri), Mor (Ters köşe / kelime oyunu).',
      'Toplam 4 hata hakkınız bulunur.',
    ],
    rulesEn: [
      'Select 4 related words and submit. Four mistakes end the round.',
    ],
    tipsTr: 'Önce en net 4’lü grubu ayırarak tablodaki kelime sayısını 12’ye düşürün; böylece yanıltıcı kelimeler elenmiş olur.',
    tipsEn: 'Solve the clearest category first to shrink the board and eliminate red herrings.',
  },
  nonogram: {
    titleTr: 'Nonogram (Japon Piksel Bulmaca) Kuralları',
    titleEn: 'Nonogram (Picross) Rules',
    introTr: 'Nonogram, satır ve sütun başlarındaki sayı ipuçlarını kullanarak boş kareleri boyadığınız ve sonunda gizli bir piksel resmi ortaya çıkardığınız mantık oyunudur.',
    introEn: 'Use row and column number clues to shade cells and reveal hidden pixel art.',
    rulesTr: [
      'Satır veya sütun başındaki sayılar, o çizgide peş peşe gelen bitişik dolu kare bloklarını gösterir.',
      'İki blok arasında mutlaka en az bir boş kare bulunmalıdır.',
      'Sağ tıklayarak (veya X aracıyla) boş olduğundan emin olduğunuz kareleri işaretleyin.',
    ],
    rulesEn: [
      'Numbers indicate contiguous runs of filled squares separated by at least one empty cell.',
    ],
    tipsTr: 'Izgara genişliğine eşit veya yarısından büyük sayılarla (örneğin 10x10 tabloda 8 veya 10) başlayarak kesin dolu kareleri hemen belirleyin.',
    tipsEn: 'Start with rows or columns containing large numbers that force overlapping center cells.',
  },
  'gunun-bulmacasi': {
    titleTr: 'Günün Bulmacası ve Seri (Streak) Sistemi',
    titleEn: 'Daily Puzzle & Streak System',
    introTr: 'Her gün Türkiye saatiyle 00:00’da yenilenen ortak bulmaca ile tüm oyuncular aynı zorlukla karşılaşır. Günlük görevi tamamlayarak aktif serinizi (streak) büyütün ve skorunuzu liderlik tablosuna yazdırın.',
    introEn: 'A synchronized daily puzzle refreshed every midnight to build your streak and climb the leaderboard.',
    rulesTr: [
      'Her gün tek bir resmi Günün Bulmacası seçilir.',
      'Tamamladığınız süre ve galibiyet seriniz yerel olarak kaydedilir.',
    ],
    rulesEn: [
      'Complete today’s featured puzzle to keep your daily streak alive.',
    ],
    tipsTr: 'Serinizi kaybetmemek için her gün en az bir kez Günün Bulmacası sekmesini ziyaret edin.',
    tipsEn: 'Check in once daily to maintain an unbroken winning streak.',
  },
  anagram: {
    titleTr: 'Anagram Çözücü Nasıl Oynanır?',
    titleEn: 'How to Play Anagram?',
    introTr: 'Karışık sırada verilmiş harfleri zihninizde yeniden düzenleyerek anlamlı Türkçe sözcüğü süre dolmadan bulun. Anagram, sözel akıcılığı ve hızlı örüntü tanımayı güçlendirir.',
    introEn: 'Unscramble mixed letters into valid words before time runs out.',
    rulesTr: [
      'Verilen tüm harfleri birer kez kullanarak doğru kelimeyi oluşturun.',
      'Her doğru çözüm puanınızı ve serinizi artırır.',
    ],
    rulesEn: [
      'Use every given letter once to form the target word.',
    ],
    tipsTr: 'Önce yaygın Türkçe ekleri (-LER, -LAR, -LİK, -MAZ) veya sesli harf dizilimlerini ayırmayı deneyin.',
    tipsEn: 'Look for common prefixes and suffixes first to spot the root word.',
  },
  'kelime-turetme': {
    titleTr: 'Kelime Türetme Kuralları ve Puanlama',
    titleEn: 'Word Builder Rules',
    introTr: 'Size sunulan harf havuzundan mümkün olan en fazla ve en uzun geçerli kelimeleri türeterek puan toplayın.',
    introEn: 'Create as many valid words as possible from the shared letter pool.',
    rulesTr: [
      'Sadece havuzdaki harfleri kullanarak en az 3 harfli anlamlı kelimeler yazın.',
      'Kelime uzunluğu arttıkça kazanılan puan katlanır.',
    ],
    rulesEn: [
      'Form valid words of 3 or more letters using only the available pool.',
    ],
    tipsTr: 'Bulduğunuz kısa kelimelerin sonuna çoğul veya yapım ekleri getirerek ekstra kelimeler türetin.',
    tipsEn: 'Extend shorter root words with suffixes to maximize your total score.',
  },
  'sozcuk-avi': {
    titleTr: 'Sözcük Avı (Kelime Arama) Rehberi',
    titleEn: 'Word Search Guide',
    introTr: 'Harf matrisi içine yatay, dikey ve çapraz olarak gizlenmiş tüm hedef kelimeleri tarayarak işaretleyin.',
    introEn: 'Locate hidden themed words horizontally, vertically, and diagonally across the grid.',
    rulesTr: [
      'Kelimenin ilk harfinden son harfine kadar basılı tutup sürükleyin.',
      'Kelimeler düz veya tersten yerleştirilmiş olabilir.',
    ],
    rulesEn: [
      'Drag from the first letter to the last letter of each hidden word.',
    ],
    tipsTr: 'Hedef kelimelerin nadir harflerine (J, Ğ, Z, V, Ş) odaklanarak tabloyu çok daha hızlı tarayabilirsiniz.',
    tipsEn: 'Scan the grid for uncommon letters inside the target words to spot them faster.',
  },
  'adam-asmaca': {
    titleTr: 'Adam Asmaca Kuralları',
    titleEn: 'Hangman Rules',
    introTr: 'Kategori ipucundan yararlanarak gizli kelime veya deyimi kısıtlı hata hakkınız dolmadan harf harf tahmin edin.',
    introEn: 'Deduce the hidden word letter by letter before running out of lives.',
    rulesTr: [
      'Doğru bildiğiniz her harf kelimedeki tüm yerlerine açılır.',
      'Yanlış tahminler hakkınızdan düşer.',
    ],
    rulesEn: [
      'Correct letters reveal all matching positions; wrong guesses cost a life.',
    ],
    tipsTr: 'İlk hamlelerde Türkçede en sık geçen E, A, İ, R, L, K gibi harfleri deneyin.',
    tipsEn: 'Test frequent vowels and common consonants like E, A, R, T, N early.',
  },
  'kelime-zinciri': {
    titleTr: 'Kelime Zinciri Nasıl Oynanır?',
    titleEn: 'How to Play Word Chain?',
    introTr: 'Önceki kelimenin son harfiyle başlayan yeni ve geçerli kelimeler türeterek zinciri koparmadan en uzun seriyi oluşturun.',
    introEn: 'Build an unbroken chain where each new word starts with the last letter of the previous word.',
    rulesTr: [
      'Bir önceki kelimenin bitiş harfiyle başlayan yeni bir kelime yazın.',
      'Aynı kelimeyi bir tur içinde tekrar kullanamazsınız.',
    ],
    rulesEn: [
      'Each new word must begin with the ending letter of the previous word without repeats.',
    ],
    tipsTr: 'Sonu K, L, M, R, S gibi harflerle biten kelimeler seçerek sonraki hamlenizi kolaylaştırın.',
    tipsEn: 'End words on versatile letters to keep your next options wide open.',
  },
  'hafiza-kartlari': {
    titleTr: 'Hafıza Kartları (Görsel Eşleştirme)',
    titleEn: 'Memory Cards Guide',
    introTr: 'Kapalı kartların yerlerini hafızanızda tutarak aynı çiftleri en az hamlede ve en kısa sürede eşleştirin.',
    introEn: 'Flip cards and match all identical pairs in as few moves as possible.',
    rulesTr: [
      'Her turda iki kart açabilirsiniz; eşleşen kartlar açık kalır.',
      'Tüm çiftleri en az hamlede bulduğunuzda yüksek skor kazanırsınız.',
    ],
    rulesEn: [
      'Reveal two cards per turn; matched pairs stay face up.',
    ],
    tipsTr: 'Kartları satır satır sistemli açarak konumlarını görsel bir harita gibi aklınızda tutun.',
    tipsEn: 'Open cards systematically row by row to build a spatial map.',
  },
  'nokta-avi': {
    titleTr: 'Nokta Avı (Dots & Boxes) Kuralları',
    titleEn: 'Dots & Boxes Rules',
    introTr: 'Noktalar arasına çizgiler çekerek kareleri kapatın. Bir karenin dördüncü kenarını tamamlayan oyuncu kareyi kazanır ve ekstra bir hamle hakkı elde eder.',
    introEn: 'Connect dots to complete boxes. Completing the fourth side awards the box and an extra turn.',
    rulesTr: [
      'Sıranız geldiğinde iki komşu nokta arasına bir çizgi çizin.',
      'Kareyi kapattığınızda hamle sırası sizde kalmaya devam eder.',
    ],
    rulesEn: [
      'Draw one line per turn; closing a box grants an immediate bonus turn.',
    ],
    tipsTr: 'Rakibinize 3 kenarı çizilmiş kareler bırakmamaya özen gösterin; zincirleme kare fırsatlarını kollayın.',
    tipsEn: 'Avoid giving away the third side of a box unless forcing a larger chain.',
  },
};

export const GameEditorialSection: React.FC<GameEditorialSectionProps> = ({
  gameId,
  language,
  onSelectGame,
}) => {
  const isTr = language !== 'en';
  const info = EDITORIAL_DATA[gameId] || EDITORIAL_DATA['kelime-bulmaca'];

  const quickLinks: { id: GameId; label: string }[] = [
    { id: 'kelime-bulmaca', label: isTr ? 'Kelime Bulmaca' : 'Word Puzzle' },
    { id: 'kare-bulmaca', label: isTr ? 'Kare Bulmaca' : 'Crossword' },
    { id: 'satranc', label: isTr ? 'Satranç' : 'Chess' },
    { id: 'sudoku', label: 'Sudoku' },
    { id: 'baglantilar', label: isTr ? 'Bağlantılar' : 'Connections' },
    { id: 'nonogram', label: 'Nonogram' },
  ];

  return (
    <section
      aria-label={isTr ? 'Oyun Kuralları ve Bilgi Merkezi' : 'Game Rules & Information'}
      className="w-full max-w-4xl mx-auto mt-6 mb-4 px-3 sm:px-5 py-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs space-y-4 shrink-0"
    >
      <div className="flex items-start gap-3 border-b border-[var(--border-color)] pb-3">
        <div className="w-9 h-9 rounded-xl bg-[var(--accent-light)] text-[var(--accent-color)] flex items-center justify-center shrink-0">
          <BookOpen size={18} />
        </div>
        <div>
          <h3 className="text-sm sm:text-base font-extrabold tracking-tight">
            {isTr ? info.titleTr : info.titleEn}
          </h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            {isTr ? info.introTr : info.introEn}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
        <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)]/70 border border-[var(--border-color)]">
          <h4 className="font-bold text-xs text-[var(--accent-color)] mb-2 flex items-center gap-1.5">
            <Sparkles size={13} />
            <span>{isTr ? 'Temel Oyun Kuralları' : 'Core Game Rules'}</span>
          </h4>
          <ul className="list-disc list-inside space-y-1 text-[var(--text-primary)]/90">
            {(isTr ? info.rulesTr : info.rulesEn).map((rule, idx) => (
              <li key={idx}>{rule}</li>
            ))}
          </ul>
        </div>

        <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)]/70 border border-[var(--border-color)] flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-xs text-[var(--accent-color)] mb-2 flex items-center gap-1.5">
              <Compass size={13} />
              <span>{isTr ? 'Strateji ve İpucu' : 'Strategy & Pro Tip'}</span>
            </h4>
            <p className="text-[var(--text-primary)]/90">
              {isTr ? info.tipsTr : info.tipsEn}
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[var(--border-color)] flex flex-wrap gap-1.5">
            {quickLinks
              .filter((q) => q.id !== gameId)
              .map((q) => (
                <a
                  key={q.id}
                  href={`/${q.id}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectGame(q.id);
                  }}
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition"
                >
                  {q.label}
                </a>
              ))}
          </div>
        </div>
      </div>

      {/* Öne Çıkan Strateji & Kültür Yazıları */}
      <div className="pt-3 border-t border-[var(--border-color)]">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-xs text-[var(--accent-color)] flex items-center gap-1.5">
            <BookOpen size={13} />
            <span>{isTr ? 'Zeka & Strateji Dergisinden Seçmeler' : 'Featured Strategy Articles'}</span>
          </h4>
          <a href="/makaleler/" className="text-[11px] font-bold text-[var(--accent-color)] hover:underline">
            {isTr ? 'Tüm Yazılar →' : 'All Articles →'}
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
          <a
            href="/makaleler/satranc-acilis-rehberi.html"
            className="p-2.5 rounded-xl bg-[var(--bg-secondary)]/60 border border-[var(--border-color)] hover:border-[var(--accent-color)] transition block"
          >
            <span className="font-bold text-[var(--text-primary)] block mb-0.5">Satranç Açılış Rehberi</span>
            <span className="text-[var(--text-secondary)] line-clamp-2">Merkez kontrolü, İtalyan Açılışı ve Sicilya Savunması ilkeleri.</span>
          </a>
          <a
            href="/makaleler/kelime-bulmaca-taktikleri.html"
            className="p-2.5 rounded-xl bg-[var(--bg-secondary)]/60 border border-[var(--border-color)] hover:border-[var(--accent-color)] transition block"
          >
            <span className="font-bold text-[var(--text-primary)] block mb-0.5">Wordle Başlangıç Taktikleri</span>
            <span className="text-[var(--text-secondary)] line-clamp-2">Türkçe harf sıklığına göre 3-4 denemede kesin çözüm stratejileri.</span>
          </a>
          <a
            href="/makaleler/sudoku-ileri-teknikler.html"
            className="p-2.5 rounded-xl bg-[var(--bg-secondary)]/60 border border-[var(--border-color)] hover:border-[var(--accent-color)] transition block"
          >
            <span className="font-bold text-[var(--text-primary)] block mb-0.5">Sudoku İleri Teknikler</span>
            <span className="text-[var(--text-secondary)] line-clamp-2">Tahmin yürütmeden Naked Pairs ve X-Wing ile çözüm yöntemleri.</span>
          </a>
        </div>
      </div>

      {/* Real Crawlable Editorial Navigation Footer */}
      <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
        <div className="flex flex-wrap items-center gap-3">
          <a href="/makaleler/" className="inline-flex items-center gap-1 hover:text-[var(--accent-color)] hover:underline font-semibold">
            <BookOpen size={12} />
            <span>{isTr ? 'Dergi & Yazılar' : 'Articles'}</span>
          </a>
          <a href="/hakkimizda.html" className="inline-flex items-center gap-1 hover:text-[var(--accent-color)] hover:underline font-semibold">
            <Info size={12} />
            <span>{isTr ? 'Hakkımızda & Künye' : 'About Us'}</span>
          </a>
          <a href="/oyun-rehberi.html" className="inline-flex items-center gap-1 hover:text-[var(--accent-color)] hover:underline font-semibold">
            <BookOpen size={12} />
            <span>{isTr ? '14 Oyun Rehberi' : '14 Game Guides'}</span>
          </a>
          <a href="/sss.html" className="inline-flex items-center gap-1 hover:text-[var(--accent-color)] hover:underline font-semibold">
            <HelpCircle size={12} />
            <span>{isTr ? 'Sıkça Sorulan Sorular' : 'FAQ'}</span>
          </a>
          <a href="/gizlilik-politikasi.html" className="inline-flex items-center gap-1 hover:text-[var(--accent-color)] hover:underline font-semibold">
            <ShieldCheck size={12} />
            <span>{isTr ? 'Gizlilik, KVKK & Çerezler' : 'Privacy & Terms'}</span>
          </a>
        </div>
        <span>Bulmaca Kulübü © 2026 • unscrambled.tr</span>
      </div>
    </section>
  );
};
