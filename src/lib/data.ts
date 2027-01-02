import { lowerTr } from './turkish';

export type CategoryId = 'temel' | 'kisiler' | 'eylem' | 'gunluk' | 'vucut' | 'duygu' | 'ekran' | 'esyalar' | 'yerler';

export interface Category {
  id: CategoryId;
  name: string;
  color: string;
  icon: string;
}

/** The nine categories, in tab-bar order, with the base colours from the design. */
export const CATEGORIES: Category[] = [
  { id: 'temel', name: 'Temel', color: '#7B61FF', icon: 'pictos/v2/evet.png' },
  { id: 'kisiler', name: 'Kişiler', color: '#FF9600', icon: 'pictos/v2/kisiler.png' },
  { id: 'eylem', name: 'Eylem', color: '#A9713F', icon: 'pictos/v2/gel.png' },
  { id: 'gunluk', name: 'Günlük', color: '#00B4C4', icon: 'pictos/v2/yemek.png' },
  { id: 'vucut', name: 'Vücut', color: '#FF4B6E', icon: 'pictos/v2/kol.png' },
  { id: 'duygu', name: 'Duygu', color: '#F2B100', icon: 'pictos/v2/mutlu.png' },
  { id: 'ekran', name: 'Ekran', color: '#1C9BF6', icon: 'pictos/v2/ekran.png' },
  { id: 'esyalar', name: 'Eşyalar', color: '#2BC866', icon: 'pictos/v2/tablet.png' },
  { id: 'yerler', name: 'Yerler', color: '#C05BF0', icon: 'pictos/v2/eve.png' },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<CategoryId, Category>;

/** Each category board has a fixed number of places. A hidden word keeps its
 *  place empty, so the other cards never move. */
/** Places on a category's first page. */
export const SLOTS_PER_CATEGORY = 12;
/** Places with the optional second page (Ayarlar → Görünüm → İkinci sayfa). */
export const MAX_SLOTS_PER_CATEGORY = 24;

export type Picture =
  | { kind: 'builtin'; src: string }
  | { kind: 'stored'; key: string; source: 'arasaac' | 'photo' }
  | { kind: 'text' };

export interface Recording {
  key: string;
  /** Who recorded it, e.g. "Anne" → shown as "Annenin sesi". */
  by: string;
  proper: boolean;
  seconds: number;
}

export interface Word {
  id: string;
  label: string;
  /** How the word appears and is spoken inside the sentence (e.g. "su" for "Su"). */
  say: string;
  category: CategoryId | 'core';
  slot: number;
  hidden: boolean;
  picture: Picture;
  recording?: Recording;
}

/** Whose board: "genel" for everyone, "zeki" for the family's own board
 *  (sesimvar.d3asoft.com/zeki, or Ayarlar → Aile kodu). */
export type Profile = 'genel' | 'zeki';

type Seed = [
  label: string,
  picto: string | null,
  opts?: { say?: string; hidden?: boolean; keepCase?: boolean; only?: Profile; slot?: number },
];

const SEEDS: Record<CategoryId | 'core', Seed[]> = {
  core: [
    ['Evet', 'evet.svg'],
    ['Hayır', 'hayir.svg'],
    ['İstiyorum', 'istiyorum.svg'],
    ['Yok', 'yok.svg'],
    ['Bitti', 'bitti.svg'],
    ['Daha', 'daha.svg'],
  ],
  temel: [
    ['Oldu', 'oldu.png'],
    ['Var', 'var.png'],
    ['İstemiyorum', 'istemiyorum.png'],
    ['Yardım', 'yardim.png'],
    ['Tamam', 'tamam.png'],
    ['Bilmiyorum', 'bilmiyorum.png'],
    ['Ben', 'ben.png'],
    ['Ne', 'ne.png'],
    ['Nerede', 'nerede.png'],
    ['Kim', 'kim.png'],
    ['Şimdi', 'simdi.png'],
    ['Sonra', 'sonra.png'],
  ],
  kisiler: [
    ['Anne', 'anne.svg', { keepCase: true }],
    ['Baba', 'baba.svg', { keepCase: true }],
    ['Amca', 'amca.svg', { keepCase: true }],
    ['Hala', 'hala.svg', { keepCase: true }],
    // The family's own people are only on Zeki's board.
    ['Dilan', 'dilan.svg', { keepCase: true, only: 'zeki' }],
    ['Güler Teyze', 'teyze.svg', { keepCase: true, only: 'zeki' }],
    ['Dayı', 'dayi.svg', { keepCase: true }],
    ['Doktor', 'doktor.png', { keepCase: true, hidden: true }],
    ['Barış', 'baris.svg', { keepCase: true, only: 'zeki' }],
    ['Teyze', 'teyze.svg', { keepCase: true, only: 'genel', slot: 5 }],
  ],
  eylem: [
    ['Gel', 'gel.svg'],
    ['Git', 'git.svg'],
    ['Al', 'al.svg'],
    ['Ver', 'ver.svg'],
    ['Getir', 'getir.svg'],
    ['Bak', 'bak.svg'],
    ['Oyna', 'oyna.svg'],
    ['İzle', 'izle.svg'],
    ['Ara', 'ara.svg'],
    ['Bekle', 'bekle.svg'],
    ['Yap', 'yap.svg'],
    ['Gönder', 'gonder.svg'],
  ],
  gunluk: [
    ['Su', 'su.png'],
    ['Yemek', 'yemek.png'],
    ['Acıktım', 'aciktim.png'],
    ['Susadım', 'susadim.png'],
    ['Çay', 'cay.png'],
    ['Ekmek', 'ekmek.png'],
    ['Tuvalet', 'tuvalet.png'],
    ['Banyo', 'banyo.png'],
    ['Uyku', 'uyku.png'],
    ['Yoruldum', 'yoruldum.png'],
    ['Üşüdüm', 'usudum.png'],
    ['Sıcak', 'sicak.png'],
  ],
  vucut: [
    ['Kol', 'kol.svg'],
    ['Bacak', 'bacak.svg'],
    ['Acıyor', 'aciyor.svg'],
    ['Kaşınıyor', 'kasiniyor.svg'],
    ['Kızardı', 'kizardi.svg'],
    ['Düştü', 'dustu.svg'],
    ['Kırıldı', 'kirildi.svg'],
    ['Hasta', 'hasta.svg'],
    ['Baş', 'bas.svg'],
    ['Karın', 'karin.svg'],
    ['Diş', 'dis.svg'],
    ['İlaç', 'ilac.svg'],
  ],
  // The design shows no words for Duygu yet: the board starts small and the
  // family adds words from Ayarlar.
  duygu: [['Mutlu', 'mutlu.png']],
  ekran: [
    ['Minecraft', 'minecraft.svg', { keepCase: true }],
    ['İzle', 'izle.svg'],
    ['Oyna', 'oyna.svg'],
    // From the first version's Ekran board.
    ['Oyun', 'oyun.png'],
    ['YouTube', 'youtube.png', { keepCase: true }],
    ['Netflix', 'netflix.png', { keepCase: true }],
    ['Film', 'film.png'],
    ['Dizi', 'dizi.png'],
    ['Çizgi film', 'cizgi-film.png'],
    ['Haberler', 'haberler.png'],
  ],
  esyalar: [
    ['Tablet', 'tablet.png'],
    ['Telefon', 'telefon.png'],
    ['Oyun kolu', 'oyun-kolu.png'],
    ['Şarj kablosu', 'sarj-kablosu.png'],
    ['Çalışmıyor', 'calismiyor.png'],
    ['Bozuk', 'bozuk.png'],
    ['Lego', 'lego.svg', { keepCase: true }],
    ['Televizyon', 'televizyon.png'],
    ['Bilgisayar', 'bilgisayar.png'],
    ['Kulaklık', 'kulaklik.png'],
    ['Kumanda', 'kumanda.png'],
    ['Şarj bitti', 'sarj-bitti.png'],
  ],
  yerler: [
    ['Eve', 'ev.png'],
    ['Köy', 'koy.png'],
    ['Elazığ', 'elazig.png', { keepCase: true, only: 'zeki' }],
  ],
};

/** Pictograms redrawn for Sesim Var (outlined style), by file stem. Seed
 *  words use one of these when it exists, otherwise their original picture. */
export const V2_PICTOS = new Set<string>(['abi', 'abla', 'ac', 'aciktim', 'aciyor', 'aferin', 'afiyet-olsun', 'agiz', 'agla', 'akiyor', 'aksam', 'al', 'alti', 'altyazi', 'ambulans', 'anahtar', 'anlat', 'anne', 'ara', 'araba', 'arkadas', 'at', 'ates', 'atki', 'ayak', 'ayakkabi', 'ayna', 'ayran', 'az', 'baba', 'bacak', 'baglama', 'bahce', 'bak', 'bakkal', 'baklava', 'bal', 'balik', 'balik-tut', 'balkon', 'banyo', 'bardak', 'bas', 'basketbol', 'battaniye', 'bayram', 'bebek', 'bekle', 'ben', 'berber', 'bere', 'bes', 'beyaz', 'bicak', 'biktim', 'bilgisayar', 'bilmiyorum', 'bin', 'bir', 'bir-dakika', 'birak', 'bisiklet', 'biskuvi', 'bitti', 'bogaz', 'borek', 'bos', 'bozuk', 'bugun', 'bul', 'bulaniyor', 'bulutlu', 'burun', 'buyuk', 'buz', 'buzdolabi', 'calismiyor', 'camasir-makinesi', 'cami', 'canta', 'carsamba', 'catal', 'cay', 'cik', 'cikolata', 'cilek', 'cips', 'cis', 'ciz', 'cizgi-film', 'cizme', 'cok', 'cop', 'corap', 'corba', 'cuma', 'cumartesi', 'cuzdan', 'daha', 'dans', 'davul', 'dede', 'defter', 'degistir', 'deniz', 'dinle', 'dinlen', 'dis', 'dis-fircala', 'dis-hekimi', 'dis-macunu', 'disari', 'diz', 'dizi', 'dogum-gunu', 'doktor', 'dokun', 'dokuz', 'dolap', 'dolu', 'domates', 'dondu', 'dondurma', 'donuyor', 'dort', 'dun', 'dur', 'durdur', 'dus', 'dustu', 'dusun', 'eczane', 'ekmek', 'ekran', 'el', 'el-yika', 'elazig', 'elbise', 'eldiven', 'elma', 'etek', 'eve', 'evet', 'film', 'firin', 'firtina', 'fotograf-cek', 'futbol', 'garson', 'gece', 'gecmis-olsun', 'gel', 'geldi', 'gergin', 'getir', 'gidelim', 'gir', 'git', 'gitar', 'gitti', 'giyin', 'gokkusagi', 'gol', 'gomlek', 'gonder', 'goruntulu-ara', 'goster', 'goz', 'gozluk', 'gul', 'gunaydin', 'gunesli', 'gurultulu', 'gururlu', 'guzel', 'haberler', 'hadi', 'hafta-sonu', 'hamburger', 'hangi', 'hapsirdim', 'hasta', 'hastalandi', 'hastane', 'havai-fisek', 'havlu', 'havuz', 'hayir', 'hazirla', 'hediye', 'hemsire', 'heyecanli', 'hizli', 'hosca-kal', 'ic', 'iki', 'ilac', 'in', 'inek', 'internet', 'isik', 'istemiyorum', 'istiyorum', 'itfaiyeci', 'iyi', 'iyi-geceler', 'iyiyim', 'izle', 'kac', 'kafam-karisti', 'kahvalti', 'kahve', 'kahverengi', 'kaka', 'kalem', 'kalk', 'kamp', 'kan', 'kaniyor', 'kapat', 'kapi', 'kar', 'kardan-adam', 'kardes', 'karin', 'karpuz', 'kasik', 'kasiniyor', 'kayboldu', 'kazak', 'kebap', 'kedi', 'kek', 'kes', 'kestane', 'kim', 'kirildi', 'kirli', 'kirmizi', 'kisiler', 'kiskandim', 'kitap', 'kizardi', 'kizgin', 'kofte', 'kol', 'kolay', 'koltuk', 'komik', 'komsu', 'konser', 'konus', 'kopek', 'korktum', 'kos', 'kotu', 'koy', 'krem', 'kucuk', 'kulak', 'kulaklik', 'kumanda', 'kurabiye', 'kus', 'kustum', 'kuzen', 'lahmacun', 'lego', 'lezzetli', 'limonata', 'lutfen', 'mac', 'makarna', 'makas', 'manti', 'market', 'masa', 'mavi', 'mendil', 'merak', 'merhaba', 'mesaj', 'meyve', 'meyve-suyu', 'mide', 'minecraft', 'misafir', 'mola', 'mont', 'mor', 'mutfak', 'mutlu', 'muz', 'muzik', 'nasil', 'nasilsin', 'ne', 'ne-zaman', 'neden', 'nerede', 'netflix', 'nine', 'oda', 'ogren', 'ogretmen', 'oksuruk', 'okul', 'oldu', 'omuz', 'on', 'op', 'otobus', 'otur', 'oyna', 'oynat', 'oyun', 'oyun-kolu', 'ozledim', 'ozur-dilerim', 'pantolon', 'para', 'park', 'parmak', 'patates', 'patlamis-misir', 'pazar', 'pazartesi', 'pecete', 'pembe', 'pencere', 'persembe', 'peynir', 'pide', 'pijama', 'piknik', 'pilav', 'pisir', 'piyano', 'pizza', 'polis', 'portakal', 'postaci', 'priz', 'rahat-birak', 'rahatladim', 'recel', 'reklam', 'resim-yap', 'restoran', 'ruzgarli', 'saat', 'sabah', 'sabun', 'sac-tara', 'sakin', 'salata', 'sali', 'salon', 'sampuan', 'sandalye', 'sandvic', 'sapka', 'sari', 'saril', 'sarj-aleti', 'sarj-bitti', 'sarj-kablosu', 'sarki', 'sasirdim', 'satranc', 'sekiz', 'semsiye', 'sesini-ac', 'sesini-kis', 'sessiz', 'seviyorum', 'sicak', 'sicak-cikolata', 'sifre', 'sikildim', 'simdi', 'simit', 'sinema', 'sira-bende', 'sirt', 'sisti', 'siyah', 'sofor', 'soguk', 'sonra', 'sonraki', 'sor', 'sort', 'soyle', 'spor-salonu', 'su', 'sucuk', 'surup', 'susadim', 'sut', 'tabak', 'tablet', 'takim', 'tamam', 'tamir-et', 'tarak', 'tatil', 'tavuk', 'tekrar', 'telefon', 'televizyon', 'temiz', 'temizle', 'tencere', 'tereyagi', 'terlik', 'termometre', 'tesekkurler', 'tiras', 'tirnak-kes', 'tisort', 'top', 'topla', 'tost', 'tren', 'turuncu', 'tut', 'tuvalet', 'tuvalet-kagidi', 'uc', 'ucak', 'unut', 'usta', 'usudum', 'utandim', 'uyan', 'uyku', 'uyu', 'uyustu', 'uzgun', 'uzum', 'var', 'ver', 'video', 'vurdum', 'yagmur', 'yagmurluk', 'yalniz', 'yap', 'yapboz', 'yara-bandi', 'yardim', 'yarin', 'yastik', 'yat', 'yatak', 'yavas', 'yaz', 'ye', 'yedi', 'yemek', 'yesil', 'yeter', 'yika', 'yilbasi', 'yogurt', 'yok', 'yoruldum', 'youtube', 'yumurta', 'yuruyus', 'yuzme', 'zeytin', 'zipla', 'zor']);

function pictoSrc(file: string): string {
  const stem = file.replace(/\.(png|svg)$/, '');
  const alias: Record<string, string> = { ev: 'eve' };
  const name = alias[stem] ?? stem;
  return V2_PICTOS.has(name) ? `pictos/v2/${name}.png` : `pictos/${file}`;
}

export interface LibraryItem {
  label: string;
  category: CategoryId;
  src: string;
  /** A small group inside the category (Hayvanlar, Renkler…), for Kelime ekle. */
  theme?: string;
}

/** Groups for the ready-made pictures in Kelime ekle, in the order they are shown. */
/** `words`: other words a family might type for the theme ("hayvan", "yemek"). */
export const THEMES: { name: string; stems: string[]; words?: string[] }[] = [
  { name: 'Nezaket', stems: ['merhaba', 'tesekkurler', 'lutfen', 'ozur-dilerim', 'gunaydin', 'iyi-geceler', 'hosca-kal', 'afiyet-olsun', 'gecmis-olsun'] },
  { name: 'Sohbet', stems: ['nasilsin', 'iyiyim', 'aferin', 'hadi'], words: ['sohbet', 'selam'] },
  { name: 'Mola ve sıra', stems: ['sira-bende', 'mola', 'yeter', 'bir-dakika', 'rahat-birak'], words: ['mola', 'sıra'] },
  { name: 'Zaman', stems: ['bugun', 'yarin', 'dun', 'sabah', 'aksam', 'gece'], words: ['saat', 'gün'] },
  { name: 'Günler', stems: ['pazartesi', 'sali', 'carsamba', 'persembe', 'cuma', 'cumartesi', 'pazar', 'hafta-sonu'], words: ['hafta', 'takvim'] },
  { name: 'Ölçü', stems: ['buyuk', 'kucuk', 'cok', 'az'] },
  { name: 'Nasıl bir şey', stems: ['kotu', 'lezzetli', 'temiz', 'kirli', 'bos', 'dolu', 'hizli', 'yavas', 'sessiz', 'gurultulu', 'kolay', 'zor'], words: ['sıfat', 'özellik'] },
  { name: 'Renkler', stems: ['kirmizi', 'mavi', 'yesil', 'sari', 'turuncu', 'mor', 'pembe', 'siyah', 'beyaz', 'kahverengi'], words: ['renk'] },
  { name: 'Sayılar', stems: ['bir', 'iki', 'uc', 'dort', 'bes', 'alti', 'yedi', 'sekiz', 'dokuz', 'on'], words: ['sayı', 'rakam'] },
  { name: 'Özel günler', stems: ['dogum-gunu', 'bayram', 'hediye', 'tatil', 'piknik', 'yilbasi', 'havai-fisek'], words: ['kutlama', 'bayram', 'yılbaşı'] },
  { name: 'İnsanlar', stems: ['arkadas', 'kardes', 'bebek', 'ogretmen', 'hemsire', 'komsu'], words: ['kişi', 'insan'] },
  { name: 'Aile', stems: ['abi', 'abla', 'dede', 'nine', 'kuzen', 'misafir'], words: ['aile', 'akraba'] },
  { name: 'Meslekler', stems: ['polis', 'itfaiyeci', 'sofor', 'garson', 'usta', 'postaci'], words: ['meslek'] },
  { name: 'Hareket', stems: ['gidelim', 'geldi', 'gitti', 'otur', 'kalk', 'dur', 'uyu', 'saril', 'kos', 'zipla', 'cik', 'gir', 'bin', 'in', 'uyan', 'yat', 'dinlen'] },
  { name: 'Yapmak', stems: ['ac', 'kapat', 'ic', 'ye', 'giyin', 'yaz', 'bul', 'temizle', 'yika', 'goster', 'tut', 'birak', 'dokun', 'hazirla', 'pisir', 'kes', 'degistir', 'topla', 'koy', 'tamir-et'] },
  { name: 'Konuşma ve his', stems: ['konus', 'soyle', 'dinle', 'dusun', 'gul', 'agla', 'op', 'anlat', 'sor', 'ogren', 'unut'], words: ['konuşmak', 'duymak', 'gülmek', 'ağlamak'] },
  { name: 'Etkinlikler', stems: ['yuruyus', 'resim-yap', 'sarki', 'yuzme', 'dans', 'top', 'ciz'], words: ['etkinlik', 'oyun', 'spor'] },
  { name: 'Spor ve hobi', stems: ['futbol', 'basketbol', 'mac', 'gol', 'takim', 'spor-salonu', 'satranc', 'yapboz', 'fotograf-cek', 'kamp', 'balik-tut', 'konser'], words: ['spor', 'hobi', 'futbol', 'maç'] },
  { name: 'Vücut', stems: ['goz', 'kulak', 'el', 'bogaz', 'sirt', 'ayak', 'burun', 'agiz', 'diz', 'parmak', 'omuz', 'mide'], words: ['vücut', 'organ'] },
  { name: 'Sağlık', stems: ['hastalandi', 'kan', 'vurdum', 'oksuruk', 'ates', 'iyi', 'kaniyor', 'sisti', 'donuyor', 'akiyor', 'bulaniyor', 'uyustu', 'kustum', 'hapsirdim'], words: ['sağlık', 'hastalık', 'ağrı'] },
  { name: 'Duygular', stems: ['uzgun', 'sikildim', 'seviyorum', 'ozledim', 'guzel', 'korktum', 'kizgin', 'heyecanli', 'utandim', 'sasirdim', 'komik', 'sakin', 'yalniz', 'gergin', 'rahatladim', 'gururlu', 'merak', 'kafam-karisti', 'biktim', 'kiskandim'], words: ['duygu', 'his'] },
  { name: 'Sorular', stems: ['neden', 'nasil', 'ne-zaman', 'hangi', 'kac'], words: ['soru', 'sormak'] },
  { name: 'Kahvaltılık', stems: ['yogurt', 'bal', 'recel', 'tereyagi', 'sucuk'], words: ['kahvaltılık'] },
  { name: 'Yiyecek', stems: ['kahvalti', 'peynir', 'zeytin', 'yumurta', 'simit', 'corba', 'makarna', 'pilav', 'tavuk', 'kofte', 'patates', 'domates', 'pizza', 'tost', 'borek', 'manti', 'lahmacun', 'kebap', 'hamburger', 'salata', 'pide', 'sandvic'], words: ['yemek', 'yiyecek'] },
  { name: 'Meyveler', stems: ['meyve', 'elma', 'muz', 'portakal', 'uzum', 'karpuz', 'cilek'], words: ['meyve'] },
  { name: 'Tatlı ve atıştırmalık', stems: ['cikolata', 'dondurma', 'kek', 'biskuvi', 'cips', 'baklava', 'kurabiye', 'patlamis-misir', 'kestane'], words: ['tatlı', 'atıştırmalık'] },
  { name: 'İçecek', stems: ['kahve', 'sut', 'ayran', 'meyve-suyu', 'limonata', 'sicak-cikolata'], words: ['içecek', 'içmek'] },
  { name: 'Tuvalet', stems: ['cis', 'kaka'], words: ['tuvalet', 'lavabo'] },
  { name: 'Hasta olunca', stems: ['mendil', 'yara-bandi', 'termometre', 'surup', 'buz', 'krem', 'dis-hekimi', 'ambulans'], words: ['ilaç', 'tedavi', 'hasta'] },
  { name: 'Kendi bakımım', stems: ['dus', 'dis-fircala', 'el-yika', 'tiras', 'sac-tara', 'tirnak-kes', 'havlu', 'sabun', 'dis-macunu', 'sampuan', 'tarak', 'ayna', 'tuvalet-kagidi'], words: ['bakım', 'temizlik'] },
  { name: 'Hava', stems: ['soguk', 'yagmur', 'kar', 'gunesli', 'bulutlu', 'ruzgarli', 'firtina', 'gokkusagi', 'kardan-adam'], words: ['hava', 'kış'] },
  { name: 'Giyim', stems: ['ayakkabi', 'mont', 'pijama', 'tisort', 'pantolon', 'sort', 'gomlek', 'kazak', 'elbise', 'etek', 'corap', 'terlik', 'sapka', 'eldiven', 'atki', 'gozluk', 'bere', 'cizme', 'yagmurluk'], words: ['kıyafet', 'giysi', 'giyim', 'elbise'] },
  { name: 'Okul', stems: ['kalem', 'defter', 'canta', 'makas', 'kitap'] },
  { name: 'Evde', stems: ['battaniye', 'isik', 'saat', 'anahtar', 'semsiye', 'para', 'yatak', 'yastik', 'kapi', 'pencere', 'masa', 'sandalye', 'cuzdan', 'sarj-aleti', 'priz', 'koltuk', 'dolap', 'buzdolabi', 'camasir-makinesi', 'cop'], words: ['eşya'] },
  { name: 'Mutfak', stems: ['bardak', 'tabak', 'kasik', 'catal', 'bicak', 'tencere', 'pecete'], words: ['mutfak', 'sofra'] },
  { name: 'Ulaşım', stems: ['araba', 'bisiklet', 'otobus', 'ucak', 'tren'], words: ['araç', 'taşıt'] },
  { name: 'Hayvanlar', stems: ['kedi', 'kopek', 'kus', 'balik', 'at', 'inek'], words: ['hayvan'] },
  { name: 'Çalgılar', stems: ['davul', 'gitar', 'piyano', 'baglama'], words: ['çalgı', 'enstrüman', 'müzik'] },
  { name: 'Ekran', stems: ['internet', 'muzik', 'video', 'sesini-ac', 'sesini-kis', 'durdur', 'oynat', 'sonraki', 'tekrar', 'reklam', 'altyazi', 'dondu', 'sifre', 'mesaj', 'goruntulu-ara'], words: ['ekran', 'video'] },
  { name: 'Yerler', stems: ['hastane', 'park', 'market', 'disari', 'oda', 'okul', 'deniz'] },
  { name: 'Evin yerleri', stems: ['mutfak', 'bahce', 'balkon', 'salon'] },
  { name: 'Mahallede', stems: ['bakkal', 'firin', 'eczane', 'berber', 'cami', 'restoran', 'sinema', 'havuz'], words: ['mahalle', 'şehir', 'dükkan'] },
];
const THEME_OF = new Map(THEMES.flatMap((t) => t.stems.map((st) => [st, t.name] as const)));

/** Ready-made pictures that are not on the board yet. The board starts small;
 *  the family adds these from Ayarlar (they appear when the word is typed). */
export const LIBRARY: LibraryItem[] = (
  [
    ['Bugün', 'temel', 'bugun'],
    ['Yarın', 'temel', 'yarin'],
    ['Dün', 'temel', 'dun'],
    ['Arkadaş', 'kisiler', 'arkadas'],
    ['Gidelim', 'eylem', 'gidelim'],
    ['Geldi', 'eylem', 'geldi'],
    ['Gitti', 'eylem', 'gitti'],
    ['Aç', 'eylem', 'ac'],
    ['Kapat', 'eylem', 'kapat'],
    ['Kayboldu', 'temel', 'kayboldu'],
    ['Hastalandı', 'vucut', 'hastalandi'],
    ['Göz', 'vucut', 'goz'],
    ['Kulak', 'vucut', 'kulak'],
    ['El', 'vucut', 'el'],
    ['Boğaz', 'vucut', 'bogaz'],
    ['Sırt', 'vucut', 'sirt'],
    ['Ayak', 'vucut', 'ayak'],
    ['Kan', 'vucut', 'kan'],
    ['Vurdum', 'vucut', 'vurdum'],
    ['Öksürük', 'vucut', 'oksuruk'],
    ['Ateş', 'vucut', 'ates'],
    ['İyi', 'vucut', 'iyi'],
    ['Üzgün', 'duygu', 'uzgun'],
    ['Sıkıldım', 'duygu', 'sikildim'],
    ['Seviyorum', 'duygu', 'seviyorum'],
    ['Özledim', 'duygu', 'ozledim'],
    ['Güzel', 'duygu', 'guzel'],
    ['Korktum', 'duygu', 'korktum'],
    ['Kızgın', 'duygu', 'kizgin'],
    ['İnternet', 'ekran', 'internet'],
    ['Müzik', 'ekran', 'muzik'],
    ['Video', 'ekran', 'video'],
    ['Araba', 'esyalar', 'araba'],
    ['Para', 'esyalar', 'para'],
    ['Hastane', 'yerler', 'hastane'],
    ['Park', 'yerler', 'park'],
    ['Market', 'yerler', 'market'],
    ['Dışarı', 'yerler', 'disari'],
    // Everyday words (2026-11-22)
    ['İç', 'eylem', 'ic'],
    ['Ye', 'eylem', 'ye'],
    ['Otur', 'eylem', 'otur'],
    ['Kalk', 'eylem', 'kalk'],
    ['Dur', 'eylem', 'dur'],
    ['Uyu', 'eylem', 'uyu'],
    ['Sarıl', 'eylem', 'saril'],
    ['Büyük', 'temel', 'buyuk'],
    ['Küçük', 'temel', 'kucuk'],
    ['Çok', 'temel', 'cok'],
    ['Az', 'temel', 'az'],
    ['Soğuk', 'gunluk', 'soguk'],
    // Polite words and favourite foods (2026-11-24)
    ['Merhaba', 'temel', 'merhaba'],
    ['Teşekkürler', 'temel', 'tesekkurler'],
    ['Lütfen', 'temel', 'lutfen'],
    ['Özür dilerim', 'temel', 'ozur-dilerim'],
    ['Günaydın', 'temel', 'gunaydin'],
    ['İyi geceler', 'temel', 'iyi-geceler'],
    ['Kahve', 'gunluk', 'kahve'],
    ['Süt', 'gunluk', 'sut'],
    ['Meyve', 'gunluk', 'meyve'],
    ['Çikolata', 'gunluk', 'cikolata'],
    ['Dondurma', 'gunluk', 'dondurma'],
    ['Pizza', 'gunluk', 'pizza'],
    // Looking after myself, clothes, home and places (2026-11-26)
    ['Duş', 'gunluk', 'dus'],
    ['Diş fırçala', 'gunluk', 'dis-fircala'],
    ['El yıka', 'gunluk', 'el-yika'],
    ['Giyin', 'eylem', 'giyin'],
    ['Ayakkabı', 'esyalar', 'ayakkabi'],
    ['Mont', 'esyalar', 'mont'],
    ['Pijama', 'esyalar', 'pijama'],
    ['Battaniye', 'esyalar', 'battaniye'],
    ['Işık', 'esyalar', 'isik'],
    ['Kitap', 'esyalar', 'kitap'],
    ['Oda', 'yerler', 'oda'],
    ['Okul', 'yerler', 'okul'],
    // Feelings, weather and times of day (2026-11-27)
    ['Heyecanlı', 'duygu', 'heyecanli'],
    ['Utandım', 'duygu', 'utandim'],
    ['Şaşırdım', 'duygu', 'sasirdim'],
    ['Komik', 'duygu', 'komik'],
    ['Sakin', 'duygu', 'sakin'],
    ['Yalnız', 'duygu', 'yalniz'],
    ['Yağmur', 'gunluk', 'yagmur'],
    ['Kar', 'gunluk', 'kar'],
    ['Güneşli', 'gunluk', 'gunesli'],
    ['Sabah', 'temel', 'sabah'],
    ['Akşam', 'temel', 'aksam'],
    ['Gece', 'temel', 'gece'],
    // Everyday Turkish foods (2026-11-29)
    ['Kahvaltı', 'gunluk', 'kahvalti'],
    ['Peynir', 'gunluk', 'peynir'],
    ['Zeytin', 'gunluk', 'zeytin'],
    ['Yumurta', 'gunluk', 'yumurta'],
    ['Simit', 'gunluk', 'simit'],
    ['Çorba', 'gunluk', 'corba'],
    ['Makarna', 'gunluk', 'makarna'],
    ['Pilav', 'gunluk', 'pilav'],
    ['Tavuk', 'gunluk', 'tavuk'],
    ['Köfte', 'gunluk', 'kofte'],
    ['Patates', 'gunluk', 'patates'],
    ['Domates', 'gunluk', 'domates'],
    // Drinks, snacks and things to do (2026-12-02)
    ['Ayran', 'gunluk', 'ayran'],
    ['Meyve suyu', 'gunluk', 'meyve-suyu'],
    ['Kek', 'gunluk', 'kek'],
    ['Bisküvi', 'gunluk', 'biskuvi'],
    ['Cips', 'gunluk', 'cips'],
    ['Yürüyüş', 'eylem', 'yuruyus'],
    ['Bisiklet', 'esyalar', 'bisiklet'],
    ['Top', 'esyalar', 'top'],
    ['Resim yap', 'eylem', 'resim-yap'],
    ['Şarkı söyle', 'eylem', 'sarki'],
    ['Yüzme', 'eylem', 'yuzme'],
    ['Dans', 'eylem', 'dans'],
    // Getting around, people and looking after myself (2026-12-03)
    ['Otobüs', 'esyalar', 'otobus'],
    ['Uçak', 'esyalar', 'ucak'],
    ['Tren', 'esyalar', 'tren'],
    ['Öğretmen', 'kisiler', 'ogretmen'],
    ['Hemşire', 'kisiler', 'hemsire'],
    ['Komşu', 'kisiler', 'komsu'],
    ['Bebek', 'kisiler', 'bebek'],
    ['Kardeş', 'kisiler', 'kardes'],
    ['Tıraş', 'gunluk', 'tiras'],
    ['Saç tara', 'gunluk', 'sac-tara'],
    ['Tırnak kes', 'gunluk', 'tirnak-kes'],
    ['Havlu', 'esyalar', 'havlu'],
    // Animals, celebrations, outings and colours (2026-12-04)
    ['Kedi', 'esyalar', 'kedi'],
    ['Köpek', 'esyalar', 'kopek'],
    ['Kuş', 'esyalar', 'kus'],
    ['Balık', 'esyalar', 'balik'],
    ['At', 'esyalar', 'at'],
    ['İnek', 'esyalar', 'inek'],
    ['Doğum günü', 'temel', 'dogum-gunu'],
    ['Bayram', 'temel', 'bayram'],
    ['Hediye', 'esyalar', 'hediye'],
    ['Tatil', 'yerler', 'tatil'],
    ['Deniz', 'yerler', 'deniz'],
    ['Piknik', 'yerler', 'piknik'],
    ['Kırmızı', 'temel', 'kirmizi'],
    ['Mavi', 'temel', 'mavi'],
    ['Yeşil', 'temel', 'yesil'],
    ['Sarı', 'temel', 'sari'],
    ['Turuncu', 'temel', 'turuncu'],
    ['Mor', 'temel', 'mor'],
    ['Pembe', 'temel', 'pembe'],
    ['Siyah', 'temel', 'siyah'],
    ['Beyaz', 'temel', 'beyaz'],
    ['Kahverengi', 'temel', 'kahverengi'],
    // Everyday things, instruments and numbers (2026-12-05)
    ['Kalem', 'esyalar', 'kalem'],
    ['Defter', 'esyalar', 'defter'],
    ['Çanta', 'esyalar', 'canta'],
    ['Makas', 'esyalar', 'makas'],
    ['Saat', 'esyalar', 'saat'],
    ['Anahtar', 'esyalar', 'anahtar'],
    ['Şemsiye', 'esyalar', 'semsiye'],
    ['Gözlük', 'esyalar', 'gozluk'],
    ['Davul', 'esyalar', 'davul'],
    ['Gitar', 'esyalar', 'gitar'],
    ['Piyano', 'esyalar', 'piyano'],
    ['Bağlama', 'esyalar', 'baglama'],
    ['Bir', 'temel', 'bir'],
    ['İki', 'temel', 'iki'],
    ['Üç', 'temel', 'uc'],
    ['Dört', 'temel', 'dort'],
    ['Beş', 'temel', 'bes'],
    ['Altı', 'temel', 'alti'],
    ['Yedi', 'temel', 'yedi'],
    ['Sekiz', 'temel', 'sekiz'],
    ['Dokuz', 'temel', 'dokuz'],
    ['On', 'temel', 'on'],
    // Action verbs (2026-12-08)
    ['Konuş', 'eylem', 'konus'],
    ['Dinle', 'eylem', 'dinle'],
    ['Yaz', 'eylem', 'yaz'],
    ['Bul', 'eylem', 'bul'],
    ['Koş', 'eylem', 'kos'],
    ['Zıpla', 'eylem', 'zipla'],
    ['Temizle', 'eylem', 'temizle'],
    ['Yıka', 'eylem', 'yika'],
    ['Düşün', 'eylem', 'dusun'],
    ['Gül', 'eylem', 'gul'],
    ['Ağla', 'eylem', 'agla'],
    ['Göster', 'eylem', 'goster'],
    // Fruit and favourite dishes (2026-12-09)
    ['Elma', 'gunluk', 'elma'],
    ['Muz', 'gunluk', 'muz'],
    ['Portakal', 'gunluk', 'portakal'],
    ['Üzüm', 'gunluk', 'uzum'],
    ['Karpuz', 'gunluk', 'karpuz'],
    ['Çilek', 'gunluk', 'cilek'],
    ['Tost', 'gunluk', 'tost'],
    ['Börek', 'gunluk', 'borek'],
    ['Mantı', 'gunluk', 'manti'],
    ['Lahmacun', 'gunluk', 'lahmacun'],
    ['Kebap', 'gunluk', 'kebap'],
    ['Hamburger', 'gunluk', 'hamburger'],
    // Body parts and how they feel (2026-12-10)
    ['Burun', 'vucut', 'burun'],
    ['Ağız', 'vucut', 'agiz'],
    ['Diz', 'vucut', 'diz'],
    ['Parmak', 'vucut', 'parmak'],
    ['Omuz', 'vucut', 'omuz'],
    ['Mide', 'vucut', 'mide'],
    ['Kanıyor', 'vucut', 'kaniyor'],
    ['Şişti', 'vucut', 'sisti'],
    ['Dönüyor', 'vucut', 'donuyor'],
    ['Akıyor', 'vucut', 'akiyor'],
    ['Bulanıyor', 'vucut', 'bulaniyor'],
    ['Uyuştu', 'vucut', 'uyustu'],
    // Things at home (2026-12-12)
    ['Bardak', 'esyalar', 'bardak'],
    ['Tabak', 'esyalar', 'tabak'],
    ['Kaşık', 'esyalar', 'kasik'],
    ['Çatal', 'esyalar', 'catal'],
    ['Yatak', 'esyalar', 'yatak'],
    ['Yastık', 'esyalar', 'yastik'],
    ['Kapı', 'esyalar', 'kapi'],
    ['Pencere', 'esyalar', 'pencere'],
    ['Masa', 'esyalar', 'masa'],
    ['Sandalye', 'esyalar', 'sandalye'],
    ['Sabun', 'esyalar', 'sabun'],
    ['Diş macunu', 'esyalar', 'dis-macunu'],
    // Places at home and nearby (2026-12-14)
    ['Mutfak', 'yerler', 'mutfak'],
    ['Bahçe', 'yerler', 'bahce'],
    ['Balkon', 'yerler', 'balkon'],
    ['Salon', 'yerler', 'salon'],
    ['Bakkal', 'yerler', 'bakkal'],
    ['Fırın', 'yerler', 'firin'],
    ['Eczane', 'yerler', 'eczane'],
    ['Berber', 'yerler', 'berber'],
    ['Cami', 'yerler', 'cami'],
    ['Restoran', 'yerler', 'restoran'],
    ['Sinema', 'yerler', 'sinema'],
    ['Havuz', 'yerler', 'havuz'],
    // Clothes (2026-12-15)
    ['Tişört', 'esyalar', 'tisort'],
    ['Pantolon', 'esyalar', 'pantolon'],
    ['Şort', 'esyalar', 'sort'],
    ['Gömlek', 'esyalar', 'gomlek'],
    ['Kazak', 'esyalar', 'kazak'],
    ['Elbise', 'esyalar', 'elbise'],
    ['Etek', 'esyalar', 'etek'],
    ['Çorap', 'esyalar', 'corap'],
    ['Terlik', 'esyalar', 'terlik'],
    ['Şapka', 'esyalar', 'sapka'],
    ['Eldiven', 'esyalar', 'eldiven'],
    ['Atkı', 'esyalar', 'atki'],
    // More action verbs (2026-12-16)
    ['Öp', 'eylem', 'op'],
    ['Tut', 'eylem', 'tut'],
    ['Bırak', 'eylem', 'birak'],
    ['Dokun', 'eylem', 'dokun'],
    ['Çık', 'eylem', 'cik'],
    ['Gir', 'eylem', 'gir'],
    ['Bin', 'eylem', 'bin'],
    ['İn', 'eylem', 'in'],
    ['Uyan', 'eylem', 'uyan'],
    ['Yat', 'eylem', 'yat'],
    ['Söyle', 'eylem', 'soyle'],
    ['Dinlen', 'eylem', 'dinlen'],
    // Question words and more feelings (2026-12-17)
    ['Neden', 'temel', 'neden'],
    ['Nasıl', 'temel', 'nasil'],
    ['Ne zaman', 'temel', 'ne-zaman'],
    ['Hangi', 'temel', 'hangi'],
    ['Kaç', 'temel', 'kac'],
    ['Gergin', 'duygu', 'gergin'],
    ['Rahatladım', 'duygu', 'rahatladim'],
    ['Gururlu', 'duygu', 'gururlu'],
    ['Merak ediyorum', 'duygu', 'merak'],
    ['Kafam karıştı', 'duygu', 'kafam-karisti'],
    ['Bıktım', 'duygu', 'biktim'],
    ['Kıskandım', 'duygu', 'kiskandim'],
    // Days of the week (drawn by scripts/make-day-pictos.py), toilet and health (2026-12-18)
    ['Pazartesi', 'temel', 'pazartesi'],
    ['Salı', 'temel', 'sali'],
    ['Çarşamba', 'temel', 'carsamba'],
    ['Perşembe', 'temel', 'persembe'],
    ['Cuma', 'temel', 'cuma'],
    ['Cumartesi', 'temel', 'cumartesi'],
    ['Pazar', 'temel', 'pazar'],
    ['Hafta sonu', 'temel', 'hafta-sonu'],
    ['Çiş', 'gunluk', 'cis'],
    ['Kaka', 'gunluk', 'kaka'],
    ['Kustum', 'vucut', 'kustum'],
    ['Hapşırdım', 'vucut', 'hapsirdim'],
    ['Mendil', 'esyalar', 'mendil'],
    ['Yara bandı', 'esyalar', 'yara-bandi'],
    ['Termometre', 'esyalar', 'termometre'],
    ['Şurup', 'esyalar', 'surup'],
    ['Buz', 'esyalar', 'buz'],
    ['Krem', 'esyalar', 'krem'],
    ['Diş hekimi', 'kisiler', 'dis-hekimi'],
    ['Ambulans', 'esyalar', 'ambulans'],
    // Breakfast, dishes and treats (2026-12-19)
    ['Yoğurt', 'gunluk', 'yogurt'],
    ['Bal', 'gunluk', 'bal'],
    ['Reçel', 'gunluk', 'recel'],
    ['Tereyağı', 'gunluk', 'tereyagi'],
    ['Sucuk', 'gunluk', 'sucuk'],
    ['Salata', 'gunluk', 'salata'],
    ['Pide', 'gunluk', 'pide'],
    ['Baklava', 'gunluk', 'baklava'],
    ['Kurabiye', 'gunluk', 'kurabiye'],
    ['Limonata', 'gunluk', 'limonata'],
    ['Sandviç', 'gunluk', 'sandvic'],
    ['Patlamış mısır', 'gunluk', 'patlamis-misir'],
    // Describing words (2026-12-20)
    ['Kötü', 'temel', 'kotu'],
    ['Lezzetli', 'temel', 'lezzetli'],
    ['Temiz', 'temel', 'temiz'],
    ['Kirli', 'temel', 'kirli'],
    ['Boş', 'temel', 'bos'],
    ['Dolu', 'temel', 'dolu'],
    ['Hızlı', 'temel', 'hizli'],
    ['Yavaş', 'temel', 'yavas'],
    ['Sessiz', 'temel', 'sessiz'],
    ['Gürültülü', 'temel', 'gurultulu'],
    ['Kolay', 'temel', 'kolay'],
    ['Zor', 'temel', 'zor'],
    // Family and people we meet (2026-12-21)
    ['Abi', 'kisiler', 'abi'],
    ['Abla', 'kisiler', 'abla'],
    ['Dede', 'kisiler', 'dede'],
    ['Nine', 'kisiler', 'nine'],
    ['Kuzen', 'kisiler', 'kuzen'],
    ['Misafir', 'kisiler', 'misafir'],
    ['Polis', 'kisiler', 'polis'],
    ['İtfaiyeci', 'kisiler', 'itfaiyeci'],
    ['Şoför', 'kisiler', 'sofor'],
    ['Garson', 'kisiler', 'garson'],
    ['Usta', 'kisiler', 'usta'],
    ['Postacı', 'kisiler', 'postaci'],
    // More action words (2026-12-22)
    ['Anlat', 'eylem', 'anlat'],
    ['Sor', 'eylem', 'sor'],
    ['Öğren', 'eylem', 'ogren'],
    ['Unut', 'eylem', 'unut'],
    ['Hazırla', 'eylem', 'hazirla'],
    ['Pişir', 'eylem', 'pisir'],
    ['Çiz', 'eylem', 'ciz'],
    ['Kes', 'eylem', 'kes'],
    ['Değiştir', 'eylem', 'degistir'],
    ['Topla', 'eylem', 'topla'],
    ['Koy', 'eylem', 'koy'],
    ['Tamir et', 'eylem', 'tamir-et'],
    // Chatting, and asking for a break or a turn (2026-12-23)
    ['Hoşça kal', 'temel', 'hosca-kal'],
    ['Nasılsın', 'temel', 'nasilsin'],
    ['İyiyim', 'temel', 'iyiyim'],
    ['Afiyet olsun', 'temel', 'afiyet-olsun'],
    ['Geçmiş olsun', 'temel', 'gecmis-olsun'],
    ['Aferin', 'temel', 'aferin'],
    ['Hadi', 'temel', 'hadi'],
    ['Sıra bende', 'temel', 'sira-bende'],
    ['Mola', 'temel', 'mola'],
    ['Yeter', 'temel', 'yeter'],
    ['Bir dakika', 'temel', 'bir-dakika'],
    ['Rahat bırak', 'temel', 'rahat-birak'],
    // Sport and hobbies (2026-12-24)
    ['Futbol', 'eylem', 'futbol'],
    ['Basketbol', 'eylem', 'basketbol'],
    ['Maç', 'eylem', 'mac'],
    ['Gol', 'eylem', 'gol'],
    ['Takım', 'eylem', 'takim'],
    ['Spor salonu', 'eylem', 'spor-salonu'],
    ['Satranç', 'eylem', 'satranc'],
    ['Yapboz', 'eylem', 'yapboz'],
    ['Fotoğraf çek', 'eylem', 'fotograf-cek'],
    ['Kamp', 'eylem', 'kamp'],
    ['Balık tut', 'eylem', 'balik-tut'],
    ['Konser', 'eylem', 'konser'],
    // Winter and weather (2026-12-25)
    ['Bulutlu', 'gunluk', 'bulutlu'],
    ['Rüzgarlı', 'gunluk', 'ruzgarli'],
    ['Fırtına', 'gunluk', 'firtina'],
    ['Gökkuşağı', 'gunluk', 'gokkusagi'],
    ['Kardan adam', 'gunluk', 'kardan-adam'],
    ['Yılbaşı', 'temel', 'yilbasi'],
    ['Havai fişek', 'temel', 'havai-fisek'],
    ['Bere', 'esyalar', 'bere'],
    ['Çizme', 'esyalar', 'cizme'],
    ['Yağmurluk', 'esyalar', 'yagmurluk'],
    ['Sıcak çikolata', 'gunluk', 'sicak-cikolata'],
    ['Kestane', 'gunluk', 'kestane'],
    // Self-care things (2026-12-26)
    ['Şampuan', 'esyalar', 'sampuan'],
    ['Tarak', 'esyalar', 'tarak'],
    ['Ayna', 'esyalar', 'ayna'],
    // Home things (2027-01-01)
    ['Cüzdan', 'esyalar', 'cuzdan'],
    ['Şarj aleti', 'esyalar', 'sarj-aleti'],
    ['Priz', 'esyalar', 'priz'],
    ['Koltuk', 'esyalar', 'koltuk'],
    ['Dolap', 'esyalar', 'dolap'],
    ['Buzdolabı', 'esyalar', 'buzdolabi'],
    ['Çamaşır makinesi', 'esyalar', 'camasir-makinesi'],
    ['Çöp', 'esyalar', 'cop'],
    ['Peçete', 'esyalar', 'pecete'],
    ['Tencere', 'esyalar', 'tencere'],
    ['Bıçak', 'esyalar', 'bicak'],
    ['Tuvalet kağıdı', 'esyalar', 'tuvalet-kagidi'],
    // Screen words (2027-01-02)
    ['Sesini aç', 'ekran', 'sesini-ac'],
    ['Sesini kıs', 'ekran', 'sesini-kis'],
    ['Durdur', 'ekran', 'durdur'],
    ['Oynat', 'ekran', 'oynat'],
    ['Sonraki', 'ekran', 'sonraki'],
    ['Tekrar', 'ekran', 'tekrar'],
    ['Reklam', 'ekran', 'reklam'],
    ['Altyazı', 'ekran', 'altyazi'],
    ['Dondu', 'ekran', 'dondu'],
    ['Şifre', 'ekran', 'sifre'],
    ['Mesaj', 'ekran', 'mesaj'],
    ['Görüntülü ara', 'ekran', 'goruntulu-ara'],
  ] as [string, CategoryId, string][]
)
  .filter(([, , stem]) => V2_PICTOS.has(stem))
  .map(([label, category, stem]) => ({ label, category, src: `pictos/v2/${stem}.png`, theme: THEME_OF.get(stem) }));

/** Themes the typed text names ("hayvan" → Hayvanlar), at least three letters. */
export function themesFor(query: string): string[] {
  const q = lowerTr(query.trim());
  if (q.length < 3) return [];
  return THEMES.filter((t) =>
    [t.name, ...(t.words ?? [])].some((w) => {
      const k = lowerTr(w);
      return k.startsWith(q) || (q.startsWith(k) && k.length >= 3);
    }),
  ).map((t) => t.name);
}

/** Library pictures whose word starts with (or contains) what was typed. */
export function searchLibrary(query: string): LibraryItem[] {
  const q = lowerTr(query.trim());
  if (!q) return [];
  const starts = LIBRARY.filter((i) => lowerTr(i.label).startsWith(q));
  const contains = LIBRARY.filter((i) => !starts.includes(i) && lowerTr(i.label).includes(q));
  return [...starts, ...contains];
}

function slug(s: string): string {
  return lowerTr(s)
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function defaultSay(label: string, category: CategoryId | 'core', keepCase = false): string {
  if (keepCase || category === 'kisiler') return label;
  return lowerTr(label);
}

/** The built-in words of a board. Everyone gets the same words in the same
 *  places; Zeki's board adds the family's own names and places. */
export function seedWords(profile: Profile = 'genel'): Word[] {
  const words: Word[] = [];
  for (const [cat, list] of Object.entries(SEEDS) as [CategoryId | 'core', Seed[]][]) {
    list.forEach(([label, picto, opts], index) => {
      if (opts?.only && opts.only !== profile) return;
      words.push({
        id: `${cat}-${slug(label)}`,
        label,
        say: opts?.say ?? defaultSay(label, cat, opts?.keepCase),
        category: cat,
        slot: opts?.slot ?? index,
        hidden: !!opts?.hidden,
        picture: picto ? { kind: 'builtin', src: pictoSrc(picto) } : { kind: 'text' },
      });
    });
  }
  return words;
}

export function newWordId(label: string): string {
  return `w-${slug(label) || 'kelime'}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** "Kelime ara" in Ayarlar → Kelimeler: the board words (any category, not
 *  the always-visible row) whose label or spoken word contains the query,
 *  case and Turkish letters as typed (İ/i, I/ı). Ordered by category, then place. */
export function findWords(words: Word[], query: string): Word[] {
  const q = lowerTr(query.trim());
  if (!q) return [];
  const order = new Map(CATEGORIES.map((c, i) => [c.id as string, i]));
  return words
    .filter((w) => w.category !== 'core' && (lowerTr(w.label).includes(q) || lowerTr(w.say).includes(q)))
    .sort((a, b) => (order.get(a.category) ?? 99) - (order.get(b.category) ?? 99) || a.slot - b.slot);
}

/** "Hepsini ekle": the words for a group of ready-made pictures, each in the
 *  next free place of the board (never moving a word that is there), in the
 *  group's order. Pictures already on the board are skipped; when the board
 *  fills up the rest are left out. */
export function planAddAll(words: Word[], items: LibraryItem[], category: CategoryId, places: number = SLOTS_PER_CATEGORY): Word[] {
  const used = new Set(words.filter((w) => w.category === category).map((w) => w.slot));
  const have = new Set(words.map((w) => w.label));
  const out: Word[] = [];
  let slot = 0;
  for (const item of items) {
    if (have.has(item.label)) continue;
    while (slot < places && used.has(slot)) slot++;
    if (slot >= places) break;
    used.add(slot);
    have.add(item.label);
    out.push({
      id: newWordId(item.label),
      label: item.label,
      say: defaultSay(item.label, category),
      category,
      slot,
      hidden: false,
      picture: { kind: 'builtin', src: item.src },
    });
  }
  return out;
}

/** First free place on a category board (the first page, or both pages), or -1 when all are taken. */
export function freeSlot(words: Word[], category: CategoryId, places: number = SLOTS_PER_CATEGORY): number {
  const used = new Set(words.filter((w) => w.category === category).map((w) => w.slot));
  for (let i = 0; i < places; i++) if (!used.has(i)) return i;
  return -1;
}
