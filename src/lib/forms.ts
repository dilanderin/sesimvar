import type { Word } from './data';
import { lowerTr } from './turkish';

/** Hand-written Turkish forms for the built-in words, shown when a card is held
 *  (if "Kelime çekimleri" is on in Ayarlar). Written out rather than generated,
 *  so irregular words are right: su → suyu, karın → karnım, ilaç → ilacı.
 *  Nouns: my/to/at/from…; body parts: kolum (so "kolum acıyor" works);
 *  people: annem, anneme…; verbs: -iyorum, -dim, -di (geldi, yaptı), -sin, -me (don't). */
const FORMS: Record<string, string[]> = {
  // Günlük
  'gunluk-su': ['suyu', 'suya', 'suda', 'sudan'],
  'gunluk-yemek': ['yemeği', 'yemeğe', 'yemekte', 'yemekten'],
  'gunluk-cay': ['çayı', 'çaya', 'çayda', 'çaydan'],
  'gunluk-ekmek': ['ekmeği', 'ekmeğe', 'ekmekte', 'ekmekten'],
  'gunluk-tuvalet': ['tuvalete', 'tuvalette', 'tuvaletten', 'tuvaletim'],
  'gunluk-banyo': ['banyoya', 'banyoda', 'banyodan', 'banyoyu'],
  'gunluk-uyku': ['uykum', 'uykuya', 'uykuda', 'uykumu'],
  // Vücut: "my …" first, so "kolum acıyor" is one hold away
  'vucut-kol': ['kolum', 'kollarım', 'koluma', 'kolumda'],
  'vucut-bacak': ['bacağım', 'bacaklarım', 'bacağıma', 'bacağımda'],
  'vucut-bas': ['başım', 'başıma', 'başımda', 'başımı'],
  'vucut-karin': ['karnım', 'karnıma', 'karnımda', 'karnımı'],
  'vucut-dis': ['dişim', 'dişlerim', 'dişime', 'dişimde'],
  'vucut-ilac': ['ilacım', 'ilacı', 'ilaca', 'ilaçlar'],
  // Kişiler
  'kisiler-anne': ['annem', 'anneme', 'annemi', 'annemle'],
  'kisiler-baba': ['babam', 'babama', 'babamı', 'babamla'],
  'kisiler-amca': ['amcam', 'amcama', 'amcamı', 'amcamla'],
  'kisiler-hala': ['halam', 'halama', 'halamı', 'halamla'],
  'kisiler-teyze': ['teyzem', 'teyzeme', 'teyzemi', 'teyzemle'],
  'kisiler-guler-teyze': ["Güler Teyze'ye", "Güler Teyze'yi", "Güler Teyze'yle", "Güler Teyze'nin"],
  'kisiler-dayi': ['dayım', 'dayıma', 'dayımı', 'dayımla'],
  'kisiler-doktor': ['doktora', 'doktoru', 'doktorda', 'doktordan'],
  'kisiler-dilan': ["Dilan'a", "Dilan'ı", "Dilan'la", "Dilan'ın"],
  'kisiler-baris': ["Barış'a", "Barış'ı", "Barış'la", "Barış'ın"],
  // Eylem (and the same verbs on Ekran)
  'eylem-gel': ['geliyorum', 'geldim', 'geldi', 'gelsin', 'gelme'],
  'eylem-git': ['gidiyorum', 'gittim', 'gitti', 'gitsin', 'gitme'],
  'eylem-al': ['alıyorum', 'aldım', 'aldı', 'alsın', 'alma'],
  'eylem-ver': ['veriyorum', 'verdim', 'verdi', 'versin', 'verme'],
  'eylem-getir': ['getiriyorum', 'getirdim', 'getirdi', 'getirsin', 'getirme'],
  'eylem-bak': ['bakıyorum', 'baktım', 'baktı', 'baksın', 'bakma'],
  'eylem-oyna': ['oynuyorum', 'oynadım', 'oynadı', 'oynasın', 'oynama'],
  'eylem-izle': ['izliyorum', 'izledim', 'izledi', 'izlesin', 'izleme'],
  'eylem-ara': ['arıyorum', 'aradım', 'aradı', 'arasın', 'arama'],
  'eylem-bekle': ['bekliyorum', 'bekledim', 'bekledi', 'beklesin', 'bekleme'],
  'eylem-yap': ['yapıyorum', 'yaptım', 'yaptı', 'yapsın', 'yapma'],
  'eylem-gonder': ['gönderiyorum', 'gönderdim', 'gönderdi', 'göndersin', 'gönderme'],
  'ekran-izle': ['izliyorum', 'izledim', 'izledi', 'izlesin', 'izleme'],
  'ekran-oyna': ['oynuyorum', 'oynadım', 'oynadı', 'oynasın', 'oynama'],
  'ekran-minecraft': ["Minecraft'ı", "Minecraft'a", "Minecraft'ta"],
  // Eşyalar
  'esyalar-tablet': ['tableti', 'tablete', 'tablette', 'tabletim'],
  'esyalar-telefon': ['telefonu', 'telefona', 'telefonda', 'telefonum'],
  'esyalar-oyun-kolu': ['oyun kolunu', 'oyun koluna', 'oyun kolunda', 'oyun kolum'],
  'esyalar-sarj-kablosu': ['şarj kablosunu', 'şarj kablosuna', 'şarj kablosunda', 'şarj kablom'],
  'esyalar-lego': ['legoyu', 'legoya', 'legolar', 'legom'],
  'esyalar-televizyon': ['televizyonu', 'televizyona', 'televizyonda', 'televizyondan'],
  'esyalar-bilgisayar': ['bilgisayarı', 'bilgisayara', 'bilgisayarda', 'bilgisayarım'],
  'esyalar-kulaklik': ['kulaklığı', 'kulaklığa', 'kulaklıkta', 'kulaklığım'],
  'esyalar-kumanda': ['kumandayı', 'kumandaya', 'kumandada', 'kumandam'],
  'ekran-youtube': ["YouTube'u", "YouTube'da", "YouTube'dan"],
  'ekran-netflix': ["Netflix'i", "Netflix'te", "Netflix'ten"],
  'ekran-film': ['filmi', 'filme', 'filmde', 'filmler'],
  'ekran-dizi': ['diziyi', 'diziye', 'dizide', 'diziler'],
  'ekran-cizgi-film': ['çizgi filmi', 'çizgi filmler'],
  'ekran-haberler': ['haberleri', 'haberlerde'],
  'ekran-oyun': ['oyunu', 'oyuna', 'oyunda', 'oyunlar'],
  // Yerler: the card says "Eve" (to home)
  'yerler-eve': ['ev', 'evde', 'evden', 'evim'],
  'yerler-koy': ['köye', 'köyde', 'köyden', 'köyüm'],
  'yerler-elazig': ["Elazığ'a", "Elazığ'da", "Elazığ'dan"],
};

/** Forms for action words the family adds from Hazır resimler (they get a new
 *  id when added, so these are found by the spoken word instead). */
const SAY_FORMS: Record<string, string[]> = {
  iç: ['içiyorum', 'içtim', 'içti', 'içsin', 'içme'],
  ye: ['yiyorum', 'yedim', 'yedi', 'yesin', 'yeme'],
  otur: ['oturuyorum', 'oturdum', 'oturdu', 'otursun', 'oturma'],
  kalk: ['kalkıyorum', 'kalktım', 'kalktı', 'kalksın', 'kalkma'],
  dur: ['duruyorum', 'durdum', 'durdu', 'dursun', 'durma'],
  uyu: ['uyuyorum', 'uyudum', 'uyudu', 'uyusun', 'uyuma'],
  sarıl: ['sarılıyorum', 'sarıldım', 'sarıldı', 'sarılsın', 'sarılma'],
  aç: ['açıyorum', 'açtım', 'açtı', 'açsın', 'açma'],
  kapat: ['kapatıyorum', 'kapattım', 'kapattı', 'kapatsın', 'kapatma'],
  // Action verbs added 2026-12-08.
  konuş: ['konuşuyorum', 'konuştum', 'konuştu', 'konuşsun', 'konuşma'],
  dinle: ['dinliyorum', 'dinledim', 'dinledi', 'dinlesin', 'dinleme'],
  yaz: ['yazıyorum', 'yazdım', 'yazdı', 'yazsın', 'yazma'],
  bul: ['buluyorum', 'buldum', 'buldu', 'bulsun', 'bulma'],
  koş: ['koşuyorum', 'koştum', 'koştu', 'koşsun', 'koşma'],
  öp: ['öpüyorum', 'öptüm', 'öptü', 'öpsün', 'öpme'],
  tut: ['tutuyorum', 'tuttum', 'tuttu', 'tutsun', 'tutma'],
  bırak: ['bırakıyorum', 'bıraktım', 'bıraktı', 'bıraksın', 'bırakma'],
  dokun: ['dokunuyorum', 'dokundum', 'dokundu', 'dokunsun', 'dokunma'],
  çık: ['çıkıyorum', 'çıktım', 'çıktı', 'çıksın', 'çıkma'],
  gir: ['giriyorum', 'girdim', 'girdi', 'girsin', 'girme'],
  bin: ['biniyorum', 'bindim', 'bindi', 'binsin', 'binme'],
  in: ['iniyorum', 'indim', 'indi', 'insin', 'inme'],
  uyan: ['uyanıyorum', 'uyandım', 'uyandı', 'uyansın', 'uyanma'],
  yat: ['yatıyorum', 'yattım', 'yattı', 'yatsın', 'yatma'],
  söyle: ['söylüyorum', 'söyledim', 'söyledi', 'söylesin', 'söyleme'],
  dinlen: ['dinleniyorum', 'dinlendim', 'dinlendi', 'dinlensin', 'dinlenme'],
  zıpla: ['zıplıyorum', 'zıpladım', 'zıpladı', 'zıplasın', 'zıplama'],
  temizle: ['temizliyorum', 'temizledim', 'temizledi', 'temizlesin', 'temizleme'],
  yıka: ['yıkıyorum', 'yıkadım', 'yıkadı', 'yıkasın', 'yıkama'],
  düşün: ['düşünüyorum', 'düşündüm', 'düşündü', 'düşünsün', 'düşünme'],
  gül: ['gülüyorum', 'güldüm', 'güldü', 'gülsün', 'gülme'],
  ağla: ['ağlıyorum', 'ağladım', 'ağladı', 'ağlasın', 'ağlama'],
  göster: ['gösteriyorum', 'gösterdim', 'gösterdi', 'göstersin', 'gösterme'],
  // Body parts from Hazır resimler: "my …" first, like the built-in ones.
  göz: ['gözüm', 'gözlerim', 'gözüme', 'gözümde'],
  kulak: ['kulağım', 'kulaklarım', 'kulağıma', 'kulağımda'],
  el: ['elim', 'ellerim', 'elime', 'elimde'],
  boğaz: ['boğazım', 'boğazıma', 'boğazımda'],
  sırt: ['sırtım', 'sırtıma', 'sırtımda'],
  ayak: ['ayağım', 'ayaklarım', 'ayağıma', 'ayağımda'],
  burun: ['burnum', 'burnuma', 'burnumda'],
  ağız: ['ağzım', 'ağzıma', 'ağzımda'],
  diz: ['dizim', 'dizlerim', 'dizime', 'dizimde'],
  parmak: ['parmağım', 'parmaklarım', 'parmağıma', 'parmağımda'],
  omuz: ['omzum', 'omuzlarım', 'omzuma', 'omzumda'],
  mide: ['midem', 'mideme', 'midemde'],
  // People from Hazır resimler.
  kardeş: ['kardeşim', 'kardeşime', 'kardeşimi', 'kardeşimle'],
  öğretmen: ['öğretmenim', 'öğretmenime', 'öğretmenimi', 'öğretmenimle'],
  komşu: ['komşumuz', 'komşuya', 'komşuyu', 'komşuyla'],
  bebek: ['bebeği', 'bebeğe', 'bebekle'],
  // Ready-made things, animals, foods and places (2026-12-13): to/at/my…,
  // checked by hand for k→ğ, p→b, t→d (bardağı, kitabı, simidi) and loanwords (marketi, saati).
  // Things: -ı, -a, -da, my
  araba: ['arabayı', 'arabaya', 'arabada', 'arabam'],
  para: ['parayı', 'paraya', 'parada', 'param'],
  ayakkabı: ['ayakkabıyı', 'ayakkabıya', 'ayakkabıda', 'ayakkabım'],
  mont: ['montu', 'monta', 'montta', 'montum'],
  pijama: ['pijamayı', 'pijamaya', 'pijamada', 'pijamam'],
  tişört: ['tişörtü', 'tişörte', 'tişörtte', 'tişörtüm'],
  pantolon: ['pantolonu', 'pantolona', 'pantolonda', 'pantolonum'],
  şort: ['şortu', 'şorta', 'şortta', 'şortum'],
  gömlek: ['gömleği', 'gömleğe', 'gömlekte', 'gömleğim'],
  kazak: ['kazağı', 'kazağa', 'kazakta', 'kazağım'],
  elbise: ['elbiseyi', 'elbiseye', 'elbisede', 'elbisem'],
  etek: ['eteği', 'eteğe', 'etekte', 'eteğim'],
  çorap: ['çorabı', 'çoraba', 'çorapta', 'çorabım'],
  terlik: ['terliği', 'terliğe', 'terlikte', 'terliğim'],
  şapka: ['şapkayı', 'şapkaya', 'şapkada', 'şapkam'],
  eldiven: ['eldiveni', 'eldivene', 'eldivende', 'eldivenim'],
  atkı: ['atkıyı', 'atkıya', 'atkıda', 'atkım'],
  battaniye: ['battaniyeyi', 'battaniyeye', 'battaniyede', 'battaniyem'],
  ışık: ['ışığı', 'ışığa', 'ışıkta', 'ışığım'],
  kitap: ['kitabı', 'kitaba', 'kitapta', 'kitabım'],
  hediye: ['hediyeyi', 'hediyeye', 'hediyede', 'hediyem'],
  kalem: ['kalemi', 'kaleme', 'kalemde', 'kalemim'],
  defter: ['defteri', 'deftere', 'defterde', 'defterim'],
  çanta: ['çantayı', 'çantaya', 'çantada', 'çantam'],
  makas: ['makası', 'makasa', 'makasta', 'makasım'],
  saat: ['saati', 'saate', 'saatte', 'saatim'],
  anahtar: ['anahtarı', 'anahtara', 'anahtarda', 'anahtarım'],
  şemsiye: ['şemsiyeyi', 'şemsiyeye', 'şemsiyede', 'şemsiyem'],
  gözlük: ['gözlüğü', 'gözlüğe', 'gözlükte', 'gözlüğüm'],
  davul: ['davulu', 'davula', 'davulda', 'davulum'],
  gitar: ['gitarı', 'gitara', 'gitarda', 'gitarım'],
  piyano: ['piyanoyu', 'piyanoya', 'piyanoda', 'piyanom'],
  bağlama: ['bağlamayı', 'bağlamaya', 'bağlamada', 'bağlamam'],
  bardak: ['bardağı', 'bardağa', 'bardakta', 'bardağım'],
  tabak: ['tabağı', 'tabağa', 'tabakta', 'tabağım'],
  kaşık: ['kaşığı', 'kaşığa', 'kaşıkta', 'kaşığım'],
  çatal: ['çatalı', 'çatala', 'çatalda', 'çatalım'],
  yatak: ['yatağı', 'yatağa', 'yatakta', 'yatağım'],
  yastık: ['yastığı', 'yastığa', 'yastıkta', 'yastığım'],
  kapı: ['kapıyı', 'kapıya', 'kapıda', 'kapım'],
  pencere: ['pencereyi', 'pencereye', 'pencerede', 'pencerem'],
  masa: ['masayı', 'masaya', 'masada', 'masam'],
  sandalye: ['sandalyeyi', 'sandalyeye', 'sandalyede', 'sandalyem'],
  sabun: ['sabunu', 'sabuna', 'sabunda', 'sabunum'],
  havlu: ['havluyu', 'havluya', 'havluda', 'havlum'],
  top: ['topu', 'topa', 'topta', 'topum'],
  'diş macunu': ['diş macununu', 'diş macununa', 'diş macunum'],
  // Animals: -ı, -a, plural, my
  kedi: ['kediyi', 'kediye', 'kediler', 'kedim'],
  köpek: ['köpeği', 'köpeğe', 'köpekler', 'köpeğim'],
  kuş: ['kuşu', 'kuşa', 'kuşlar', 'kuşum'],
  balık: ['balığı', 'balığa', 'balıklar', 'balığım'],
  at: ['atı', 'ata', 'atlar', 'atım'],
  inek: ['ineği', 'ineğe', 'inekler', 'ineğim'],
  // Food and drink: -ı, -a, -da, -dan
  kahve: ['kahveyi', 'kahveye', 'kahvede', 'kahveden'],
  süt: ['sütü', 'süte', 'sütte', 'sütten'],
  meyve: ['meyveyi', 'meyveye', 'meyvede', 'meyveden'],
  çikolata: ['çikolatayı', 'çikolataya', 'çikolatada', 'çikolatadan'],
  dondurma: ['dondurmayı', 'dondurmaya', 'dondurmada', 'dondurmadan'],
  pizza: ['pizzayı', 'pizzaya', 'pizzada', 'pizzadan'],
  kahvaltı: ['kahvaltıyı', 'kahvaltıya', 'kahvaltıda', 'kahvaltıdan'],
  peynir: ['peyniri', 'peynire', 'peynirde', 'peynirden'],
  zeytin: ['zeytini', 'zeytine', 'zeytinde', 'zeytinden'],
  yumurta: ['yumurtayı', 'yumurtaya', 'yumurtada', 'yumurtadan'],
  simit: ['simidi', 'simide', 'simitte', 'simitten'],
  çorba: ['çorbayı', 'çorbaya', 'çorbada', 'çorbadan'],
  makarna: ['makarnayı', 'makarnaya', 'makarnada', 'makarnadan'],
  pilav: ['pilavı', 'pilava', 'pilavda', 'pilavdan'],
  tavuk: ['tavuğu', 'tavuğa', 'tavukta', 'tavuktan'],
  köfte: ['köfteyi', 'köfteye', 'köftede', 'köfteden'],
  patates: ['patatesi', 'patatese', 'patateste', 'patatesten'],
  domates: ['domatesi', 'domatese', 'domateste', 'domatesten'],
  ayran: ['ayranı', 'ayrana', 'ayranda', 'ayrandan'],
  kek: ['keki', 'keke', 'kekte', 'kekten'],
  bisküvi: ['bisküviyi', 'bisküviye', 'bisküvide', 'bisküviden'],
  cips: ['cipsi', 'cipse', 'cipste', 'cipsten'],
  elma: ['elmayı', 'elmaya', 'elmada', 'elmadan'],
  yoğurt: ['yoğurdu', 'yoğurda', 'yoğurtta', 'yoğurttan'],
  bal: ['balı', 'bala', 'balda', 'baldan'],
  reçel: ['reçeli', 'reçele', 'reçelde', 'reçelden'],
  tereyağı: ['tereyağını', 'tereyağına', 'tereyağında', 'tereyağından'],
  sucuk: ['sucuğu', 'sucuğa', 'sucukta', 'sucuktan'],
  salata: ['salatayı', 'salataya', 'salatada', 'salatadan'],
  pide: ['pideyi', 'pideye', 'pidede', 'pideden'],
  baklava: ['baklavayı', 'baklavaya', 'baklavada', 'baklavadan'],
  kurabiye: ['kurabiyeyi', 'kurabiyeye', 'kurabiyede', 'kurabiyeden'],
  limonata: ['limonatayı', 'limonataya', 'limonatada', 'limonatadan'],
  sandviç: ['sandviçi', 'sandviçe', 'sandviçte', 'sandviçten'],
  'patlamış mısır': ['patlamış mısırı', 'patlamış mısıra', 'patlamış mısırda', 'patlamış mısırdan'],
  muz: ['muzu', 'muza', 'muzda', 'muzdan'],
  portakal: ['portakalı', 'portakala', 'portakalda', 'portakaldan'],
  üzüm: ['üzümü', 'üzüme', 'üzümde', 'üzümden'],
  karpuz: ['karpuzu', 'karpuza', 'karpuzda', 'karpuzdan'],
  çilek: ['çileği', 'çileğe', 'çilekte', 'çilekten'],
  tost: ['tostu', 'tosta', 'tostta', 'tosttan'],
  börek: ['böreği', 'böreğe', 'börekte', 'börekten'],
  mantı: ['mantıyı', 'mantıya', 'mantıda', 'mantıdan'],
  lahmacun: ['lahmacunu', 'lahmacuna', 'lahmacunda', 'lahmacundan'],
  kebap: ['kebabı', 'kebaba', 'kebapta', 'kebaptan'],
  hamburger: ['hamburgeri', 'hamburgere', 'hamburgerde', 'hamburgerden'],
  'meyve suyu': ['meyve suyunu', 'meyve suyuna', 'meyve suyundan'],
  // Places and vehicles: -a, -da, -dan, -ı
  hastane: ['hastaneye', 'hastanede', 'hastaneden', 'hastaneyi'],
  park: ['parka', 'parkta', 'parktan', 'parkı'],
  market: ['markete', 'markette', 'marketten', 'marketi'],
  oda: ['odaya', 'odada', 'odadan', 'odayı'],
  okul: ['okula', 'okulda', 'okuldan', 'okulu'],
  tatil: ['tatile', 'tatilde', 'tatilden', 'tatili'],
  deniz: ['denize', 'denizde', 'denizden', 'denizi'],
  piknik: ['pikniğe', 'piknikte', 'piknikten', 'pikniği'],
  otobüs: ['otobüse', 'otobüste', 'otobüsten', 'otobüsü'],
  pazartesi: ['pazartesi günü', 'pazartesiye', 'pazartesiden'],
  salı: ['salı günü', 'salıya', 'salıdan'],
  çarşamba: ['çarşamba günü', 'çarşambaya', 'çarşambadan'],
  perşembe: ['perşembe günü', 'perşembeye', 'perşembeden'],
  cuma: ['cuma günü', 'cumaya', 'cumadan'],
  cumartesi: ['cumartesi günü', 'cumartesiye', 'cumartesiden'],
  pazar: ['pazar günü', 'pazara', 'pazardan'],
  'hafta sonu': ['hafta sonunda', 'hafta sonuna', 'hafta sonundan'],
  çiş: ['çişim var', 'çişim geldi', 'çiş yaptım'],
  kaka: ['kakam var', 'kakam geldi', 'kaka yaptım'],
  mendil: ['mendili', 'mendile', 'mendilde', 'mendilim'],
  'yara bandı': ['yara bandını', 'yara bandına', 'yara bandında', 'yara bandım'],
  termometre: ['termometreyi', 'termometreye', 'termometrede', 'termometrem'],
  şurup: ['şurubu', 'şuruba', 'şurupta', 'şurubum'],
  buz: ['buzu', 'buza', 'buzda', 'buzum'],
  krem: ['kremi', 'kreme', 'kremde', 'kremim'],
  'diş hekimi': ['diş hekimine', 'diş hekiminde', 'diş hekiminden', 'diş hekimini'],
  ambulans: ['ambulansa', 'ambulansta', 'ambulanstan', 'ambulansı'],
  uçak: ['uçağa', 'uçakta', 'uçaktan', 'uçağı'],
  tren: ['trene', 'trende', 'trenden', 'treni'],
  bisiklet: ['bisiklete', 'bisiklette', 'bisikletten', 'bisikleti'],
  mutfak: ['mutfağa', 'mutfakta', 'mutfaktan', 'mutfağı'],
  bahçe: ['bahçeye', 'bahçede', 'bahçeden', 'bahçeyi'],
  balkon: ['balkona', 'balkonda', 'balkondan', 'balkonu'],
  salon: ['salona', 'salonda', 'salondan', 'salonu'],
  bakkal: ['bakkala', 'bakkalda', 'bakkaldan', 'bakkalı'],
  fırın: ['fırına', 'fırında', 'fırından', 'fırını'],
  eczane: ['eczaneye', 'eczanede', 'eczaneden', 'eczaneyi'],
  berber: ['berbere', 'berberde', 'berberden', 'berberi'],
  cami: ['camiye', 'camide', 'camiden', 'camiyi'],
  restoran: ['restorana', 'restoranda', 'restorandan', 'restoranı'],
  sinema: ['sinemaya', 'sinemada', 'sinemadan', 'sinemayı'],
  havuz: ['havuza', 'havuzda', 'havuzdan', 'havuzu'],
};


/** Spoken words that are also names ("Gül"): a person on Kişiler gets no verb forms. */
const ALSO_A_NAME = new Set(['gül']);

export function wordForms(word: Pick<Word, 'id'> & { label?: string; say?: string; category?: string }): string[] {
  // Zeki's boards saved before 2026-11-23 keep Güler Teyze under the "Teyze" id.
  const id = word.id === 'kisiler-teyze' && word.label === 'Güler Teyze' ? 'kisiler-guler-teyze' : word.id;
  if (id === 'kisiler-teyze' && word.label && word.label !== 'Teyze') return [];
  const byId = FORMS[id];
  if (byId) return byId;
  if (!word.say) return [];
  const key = lowerTr(word.say.trim());
  if (word.category === 'kisiler' && ALSO_A_NAME.has(key)) return [];
  return SAY_FORMS[key] ?? [];
}

export const FORM_WORD_IDS = Object.keys(FORMS);
/** Every form of the library action words (for recording the voice). */
export const SAY_FORM_TEXTS = Object.values(SAY_FORMS).flat();

/** Body parts and what can be wrong with them: "Kol" + "acıyor" is said as
 *  "Kolum acıyor", the way people say it. */
const BODY_PARTS = new Set(['kol', 'bacak', 'baş', 'karın', 'diş', 'göz', 'kulak', 'el', 'boğaz', 'sırt', 'ayak', 'burun', 'ağız', 'diz', 'parmak', 'omuz', 'mide']);
const BODY_STATES = new Set(['acıyor', 'ağrıyor', 'kaşınıyor', 'kızardı', 'kırıldı', 'kanıyor', 'şişti', 'dönüyor', 'akıyor', 'bulanıyor', 'uyuştu']);

/** The form the previous word should take before `next` ("kolum" before
 *  "acıyor"), or undefined to leave it as it is. A form the person chose
 *  themselves is never changed. */
export function formBefore(prev: { word: Word; form?: string }, next: Pick<Word, 'say'>): string | undefined {
  if (prev.form) return undefined;
  const part = lowerTr(prev.word.say.trim());
  if (!BODY_PARTS.has(part) || !BODY_STATES.has(lowerTr(next.say.trim()))) return undefined;
  const mine = wordForms(prev.word)[0];
  return mine && mine !== part ? mine : undefined;
}
