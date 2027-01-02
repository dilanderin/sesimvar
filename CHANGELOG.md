# Changelog

## 2027-01-02
- **12 new screen words** in Kelime ekle → Ekran, each with its own picture, voice and forms: Sesini aç, Sesini kıs, Durdur, Oynat, Sonraki, Tekrar, Reklam, Altyazı, Dondu, Şifre, Mesaj, Görüntülü ara.
  - Now Zeki can ask for what he needs while watching or playing: "sesini açar mısın", "reklamı geç", "ekran dondu", "sonraki bölüm", "görüntülü arayalım".
- The Ekran group's "Hepsini ekle" button fills the Ekran board's second page. Görüntülü ara does not fit there, so add it to another board by hand if you want it.

## 2027-01-01
- **12 new home pictures** in Kelime ekle, each with its own voice and forms:
  - Evde: Cüzdan, Şarj aleti, Priz, Koltuk, Dolap, Buzdolabı, Çamaşır makinesi, Çöp
  - Mutfak: Peçete, Tencere, Bıçak
  - Kendi bakımım: Tuvalet kağıdı
- New forms include buzdolabında, çöpe at, prize, şarj aletim and tuvalet kağıdı bitti. The Evde group's "Hepsini ekle" button now adds 20 words.

## 2026-12-31
- **Sık söylenenler** in Ayarlar: the 12 words said most often, with how many times (×10), counted from sentences read or sent. Words that are on a second page are marked **2. sayfa**, so the family can see which much-used words are a page away. A word said very often can go into "Hep görünen satır". Everything is counted on this device only and never sent anywhere.
- No new pictures today: the Figma picture credits renew tomorrow, 1 January.

## 2026-12-30
- **Forms for the most-used words** (with Kelime çekimleri on, press and hold a card). Every built-in word now has forms except Evet and Hayır:
  - always-visible row and Temel: istedim / istiyor musun, bitmedi / bitti mi, biraz daha, olmadı / oldu mu, var mı, yardım et, tamam mı, biliyorum, bana / beni / benim, ne oldu, nereye / nereden, kime / kimin, daha sonra…
  - Günlük, Vücut and Eşyalar: çok acıktım / acıktın mı / aç değilim, susadın mı, yorgunum, üşüyorum, çok acıyor / acımıyor, düştüm, kırdım, bozuldu, şarj et / şarja tak…
- Questions ("var mı", "acıktın mı", "nereye") are read with a question's rising tone.
- No new pictures today: the Figma picture credits renew on 1 January.

## 2026-12-29
- **Accessibility check again** (axe-core) on the board, Son cümleler, the word forms window and Ayarlar, with the iPad sideways and upright, by day and by night: no problems left. Two fixes:
  - **Son cümleler**: VoiceOver now reads a sentence the way it looks ("Oldu yardım, tekrar söyle"), and Sesli tarama says just the sentence. With iPad voice control you can say the words you see to tap it.
  - **Hepsini ekle**: the button's spoken name now starts with what it shows ("Hepsini ekle (5): Mola ve sıra…").
- No new pictures today: the Figma picture credits renew on 1 January.

## 2026-12-28
- **Kelime ara** in Ayarlar → Kelimeler: type part of a word (for example **dok**) to find it in any category. Hide or show it, record a family voice for it, or delete it right there. Words already in the always-visible row are changed in "Hep görünen satır". If the word is not on the board, the list says so and points to Kelime ekle.
- **Fix: the Kelimeler list works with the iPad upright.** In portrait it had been squeezed down to just its title, so words could only be hidden or recorded with the iPad sideways. It now has its own height, and the cards below it scroll as usual.

## 2026-12-27
- **Word forms for 50 more words**, in Ahmet's voice (with **Kelime çekimleri** on, hold a card):
  - Feelings say "I am …": **Mutlu → mutluyum**, **Üzgün → üzgünüm**, **Kızgın → kızgınım**, heyecanlıyım, sakinim, yalnızım, gerginim, gururluyum; **Seviyorum → seni seviyorum**, **Özledim → seni özledim**, **Korktum → korkuyorum**, **Sıkıldım → sıkılıyorum**. **Hasta → hastayım**.
  - Self-care: **dişlerimi fırçaladım, ellerimi yıkadım, saçımı taradım, tırnaklarımı kestim, tıraş oldum, duş aldım**, giyindim.
  - Activities and places: resim yaptım, şarkı söyledim, dans ettim, yüzdüm, yürüyüşe, gol attım, satranç oynayalım, kampa, konsere, spor salonuna, dışarı çıkalım, müzik dinleyelim, internet yok…
  - People, weather and special days: arkadaşım, hemşireye, **yağmur yağıyor, kar yağıyor**, ateşim var, **doğum günün kutlu olsun, bayramınız kutlu olsun**, daha büyük, en küçük.
- No new pictures today: the Figma picture credits renew on 1 January.

## 2026-12-26
- **"Okuduktan sonra yeni cümle"** (Ayarlar → Görünüm, off by default): after **Oku**, the sentence stays on screen, faded, so the listener can still see it. The next word starts a new sentence, so there is no need to press the bin button each time. Oku can still be pressed again to repeat it, and deleting a word or clearing works as before. While the sentence is faded, the suggestions show good first words.
- **3 self-care pictures**, with Ahmet's voice (Eşyalar, group *Kendi bakımım*): **Şampuan, Tarak, Ayna**.
  - Today's Figma picture credits ran out after these three (they renew on 1 January), so the rest of today's set waits in `docs/pictograms.md`.

## 2026-12-25
- **Scanning rests when nobody presses** (Ayarlar → Görünüm → Tarama): after three full rounds without a press, the frame stops and nothing flashes. The next press only wakes it up from the first row; it does not choose anything by mistake. Choosing works exactly as before.
- **12 winter and weather words**, with pictures and Ahmet's voice:
  - Weather (Günlük, group *Hava*; typing **hava** or **kış** shows them): **Bulutlu, Rüzgarlı, Fırtına, Gökkuşağı, Kardan adam**.
  - Special days (Temel): **Yılbaşı, Havai fişek**.
  - Clothes (Eşyalar): **Bere, Çizme, Yağmurluk**.
  - Food and drink (Günlük): **Sıcak çikolata, Kestane**.
  - Holding them offers forms (yağmurluğu, çizmeye, yılbaşında…). Suggestions: **korktum, eve, gidelim** after **Fırtına**.

## 2026-12-24
- **"Hepsini ekle" (Add all)** in Ayarlar → Kelime ekle: every group of ready-made pictures (for example *Mola ve sıra* or *Spor ve hobi*) now has a button that puts the whole group on the board in one tap. Each word goes into a free place; no word on the board moves. Pictures already on the board are skipped, and if the board fills up the message says how many were left out. **Geri al** next to the message takes the whole group back off. It works when you type too: typing **mola** or **hobi** shows the group with the same button.
- **12 sport and hobby words**, with pictures and Ahmet's voice (Eylem, group *Spor ve hobi*; typing **hobi** or **spor** shows them): **Futbol, Basketbol, Maç, Gol, Takım, Spor salonu, Satranç, Yapboz, Fotoğraf çek, Kamp, Balık tut, Konser**.
  - Holding **Fotoğraf çek** or **Balık tut** offers forms like "fotoğraf çektim" and "balık tuttum".
  - Suggestions: **oyna, maç** after **Futbol**; **izle, gol** after **Maç**; **aferin** after **Gol**.

## 2026-12-23
- **12 words for chatting and for asking for a break**, with pictures and Ahmet's voice (Temel, in Ayarlar → Kelime ekle):
  - Polite words (group *Nezaket*): **Hoşça kal, Afiyet olsun, Geçmiş olsun**.
  - Chatting (group *Sohbet*; typing **sohbet** shows them): **Nasılsın** (said as a question), **İyiyim, Aferin, Hadi**.
  - Breaks and turns (group *Mola ve sıra*; typing **mola** shows them): **Sıra bende, Mola, Yeter, Bir dakika, Rahat bırak**. These let the person say "I need a break" or "enough" without anyone guessing. Holding **Mola** offers **mola verelim, molaya, molada**.
- **Suggestions**, once the family adds these words: **Nasılsın** after **Merhaba**, **İyiyim** after **Nasılsın**, **istiyorum** after **Mola**, and **dur, istemiyorum, rahat bırak** after **Yeter**.

## 2026-12-22
- **12 more action words**, with pictures, Ahmet's voice and forms (Eylem, in Ayarlar → Kelime ekle): **Anlat, Sor, Öğren, Unut, Hazırla, Pişir, Çiz, Kes, Değiştir, Topla, Koy, Tamir et**.
  - Holding a card offers forms such as **anlattım, soruyorum, unutma, topladım, koyma, tamir ettim**.
  - When the family adds them, **Tamir et** is suggested after **Bozuk** and **Çalışmıyor** ("Tablet bozuk, tamir et").
- **Sesli tarama stays quiet on the iPad at every speech speed.** Before, the quiet voice could play at full volume if the speech speed (Ses ve papağan) was not *Normal*.

## 2026-12-21
- **Sesli tarama** (Ayarlar → Görünüm, shown when Tarama is on; off by default): as the frame moves to a card, its word is said quietly in Ahmet's voice. Someone who doesn't see well hears where the frame is before choosing. The chosen word is still said out loud as usual, and the quiet voice never talks over it. Other buttons are read by name (Son cümleler, Kişiler…).
- **12 people**, with pictures, Ahmet's voice and forms (Kişiler, in Ayarlar → Kelime ekle):
  - Family (group *Aile*; typing **aile** shows them): **Abi, Abla, Dede, Nine, Kuzen, Misafir**. Holding a card offers **abim, ablama, dedemi, ninemle, misafirimiz**…
  - Jobs (group *Meslekler*; typing **meslek** shows them): **Polis, İtfaiyeci, Şoför, Garson, Usta, Postacı**, with forms such as **polise, garsonu, ustaya**.
  - Families can rename Nine to Babaanne or Anneanne, or put a photo on it.

## 2026-12-20
- **Tarama (scanning with one button)**, in Ayarlar → Görünüm, for someone who can't reach every card but can press one big button or tap anywhere:
  - A coloured frame steps through the board one row at a time. Touching anywhere on the screen chooses that row; the frame then steps card by card, and a second touch says the card.
  - A Bluetooth switch or a keyboard works too (Space or Enter).
  - Buttons that do nothing right now are skipped. When a list such as Son cümleler is open, the frame stays inside it.
  - If no card is chosen after two rounds, the frame goes back to stepping rows.
  - The settings gear works as always (hold 2 seconds).
  - Speed: Yavaş 2.5 s, Orta 1.5 s, Hızlı 1 s. It is off by default, and the board works exactly as before when it is off.
- **12 describing words**, with pictures and Ahmet's voice (Temel, group *Nasıl bir şey*; typing **sıfat** shows them): **Kötü, Lezzetli, Temiz, Kirli, Boş, Dolu, Hızlı, Yavaş, Sessiz, Gürültülü, Kolay, Zor**.
  - After **Çok**, the suggestions offer güzel, zor, lezzetli, sıcak…
  - After **Gürültülü** they offer kapat and istemiyorum; after **Zor**, yardım; after **Kirli**, yıka.

## 2026-12-19
- **12 more foods**, with pictures, Ahmet's voice and forms (Günlük, in Ayarlar → Kelime ekle):
  - Breakfast (new group *Kahvaltılık*; typing **kahvaltılık** shows them): **Yoğurt, Bal, Reçel, Tereyağı, Sucuk**.
  - Meals: **Salata, Pide, Sandviç**. Drink: **Limonata**. Treats: **Baklava, Kurabiye, Patlamış mısır**.
  - Holding a card offers forms such as **yoğurdu, sucuğa, sandviçte, baklavadan**.
- **Smarter next-word suggestions** for the newer words, once the family has put them on the board:
  - after **Çiş** or **Kaka**: tuvalet, yardım, şimdi; after **Kanıyor**: yara bandı; after **Kaşınıyor**: krem; after **Şişti**: buz; after **Kustum**: su, ilaç, doktor; after **Hapşırdım**: mendil;
  - after **Giyin**: clothes; after **Bin**/**İn**: vehicles; after **Çık**: dışarı, bahçe, park; after **Kahvaltı**: peynir, yumurta, bal, reçel, çay;
  - after **Ne zaman**, **Hafta sonu** or **Pazar**: park, piknik, gidelim.

## 2026-12-18
- **Days of the week**, with Ahmet's voice: **Pazartesi, Salı, Çarşamba, Perşembe, Cuma, Cumartesi, Pazar, Hafta sonu** (Temel, group *Günler*; typing **hafta** shows them).
  - Each picture is a calendar with that day's box coloured in, Monday first, so the place in the week tells the day.
  - Holding a card offers **cuma günü, cumaya, cumadan**, so "Cumaya kadar" or "Pazar günü parka gidelim" come out right.
- **Toilet words**: **Çiş** and **Kaka** (Günlük, group *Tuvalet*). Holding a card offers **çişim var, çişim geldi, çiş yaptım** (and the same for kaka).
- **When ill**: **Kustum, Hapşırdım** (Vücut, group *Sağlık*), and **Mendil, Yara bandı, Termometre, Şurup, Buz, Krem, Diş hekimi, Ambulans** (group *Hasta olunca*; typing **ilaç** shows them), with forms such as **mendili, şurubu, diş hekimine**.

## 2026-12-17
- **Question words**, with pictures and Ahmet's voice (read with a question's rising tone): **Neden, Nasıl, Ne zaman, Hangi, Kaç**. They are in Temel (Ayarlar → Kelime ekle, group *Sorular*; typing **soru** shows them). With Ne, Nerede and Kim already on the board, every everyday question can now be asked.
- **7 more feelings**, with pictures and Ahmet's voice: **Gergin, Rahatladım, Gururlu, Merak ediyorum, Kafam karıştı, Bıktım, Kıskandım** (Duygu, group *Duygular*).
- **A lighter download**: all pictures were recompressed without any visible change (about 0.5 MB less to download for offline use).

## 2026-12-16
- **Yüksek kontrast** (Ayarlar → Görünüm), for weaker eyesight:
  - The background art (sun, moon, leaves, flowers) goes away, so the cards stand out on a plain background.
  - Every card gets a thick outline (dark by day, light at night).
  - Grey hint text and buttons become full colour.
  - It is off by default, and works with day and night.
- **12 more action words, with pictures, Ahmet's voice and forms** (Eylem, in Ayarlar → Kelime ekle): **Öp, Tut, Bırak, Dokun, Çık, Gir, Bin, İn, Uyan, Yat, Söyle, Dinlen**.
  - Holding a card offers forms such as **biniyorum, bindim, bindi, binsin, binme**, so "Otobüse bindim" or "Dokunma" come out right.

## 2026-12-15
- **Basılı tutunca seç** (Ayarlar → Görünüm, under *Yanlışlıkla dokunma koruması*), for unsteady hands:
  - When it is on, a quick or accidental touch on a picture card does nothing.
  - Keep the finger on the card: a coloured line fills under it, and when it is full, lifting the finger chooses the word.
  - *Kısa* waits 0.3 s, *Uzun* 0.6 s. It is off by default; nothing changes until the family turns it on.
  - With *Kelime çekimleri* on, holding even longer still opens the word forms.
- **12 clothes, with pictures, Ahmet's voice and word forms** (Eşyalar, in the *Giyim* group of Ayarlar → Kelime ekle): **Tişört, Pantolon, Şort, Gömlek, Kazak, Elbise, Etek, Çorap, Terlik, Şapka, Eldiven, Atkı**.
  - Holding a card offers forms such as **çorabı, çoraba, çorapta, çorabım**, so "Çorabımı ver" or "Kazağı giy" come out right.
  - Typing **kıyafet** or **giysi** in Kelime ekle shows all the clothes.

## 2026-12-14
- **12 new places, with pictures, Ahmet's voice and word forms** (Yerler, in Ayarlar → Kelime ekle):
  - At home, in *Evin yerleri*: **Mutfak, Bahçe, Balkon, Salon**.
  - Nearby, in *Mahallede*: **Bakkal, Fırın, Eczane, Berber, Cami, Restoran, Sinema, Havuz**.
  - Holding a card (with *Kelime çekimleri* on) offers **mutfağa, mutfakta, mutfaktan…**, so "Bahçeye gidelim" or "Eczaneye git" come out right.
  - Typing **mahalle** in Kelime ekle shows the nearby places.

## 2026-12-13
- **Word forms for the ready-made things, foods and places, with Ahmet's voice.** With *Kelime çekimleri* on (Ayarlar → Görünüm), holding a card now offers forms for about 90 more words, for example:
  - Things: *Bardak* → **bardağı, bardağa, bardakta, bardağım**; *Kitap* → kitabı…
  - Animals: *Kedi* → kediyi, kediye, **kediler**, kedim.
  - Food: *Elma* → **elmayı**, elmaya, elmada, **elmadan**.
  - Places and vehicles: *Market* → **markete**, markette, marketten; *Otobüs* → otobüse…
  - So sentences like "Bardağı ver" or "Markete gidelim" come out right.
- The app keeps these 350 new recordings for offline use, so the first update downloads about 1.5 MB more.

## 2026-12-12
- **12 more ready-made pictures of things at home, with Ahmet's voice** (Eşyalar, in Ayarlar → Kelime ekle):
  - In a new *Mutfak* group: **Bardak, Tabak, Kaşık, Çatal**.
  - In *Evde*: **Yatak, Yastık, Kapı, Pencere, Masa, Sandalye**.
  - In *Kendi bakımım*: **Sabun, Diş macunu**.
  - Typing **mutfak** in Kelime ekle shows the kitchen pictures.

## 2026-12-11
- **Hazır cümleler** (Ayarlar): the family can now prepare sentences ahead of time, without saying them first. Tap words to build a sentence (for example *Kol* + *acıyor* becomes "**Kolum acıyor**"), then tap **Cümleyi kaydet**. On the board it is at the top of **Son cümleler** with a star, so it can be said with one tap. Saved sentences are listed in the same card and can be removed with ✕.

## 2026-12-10
- **12 new Vücut pictures, with Ahmet's voice, for saying where it hurts and how it feels** (Ayarlar → Kelime ekle → Vücut):
  - Body parts: **Burun, Ağız, Diz, Parmak, Omuz, Mide**.
  - How it feels: **Kanıyor, Şişti, Dönüyor, Akıyor, Bulanıyor, Uyuştu**.
- **They make proper sentences by themselves:** *Burun* + *akıyor* is said "**Burnum akıyor**", *Baş* + *dönüyor* "**Başım dönüyor**", *Mide* + *bulanıyor* "**Midem bulanıyor**", *Parmak* + *kanıyor* "**Parmağım kanıyor**".
- After a body part, the suggestions in the balloon offer what fits it (after *Burun*: akıyor, kanıyor; after *Mide*: bulanıyor), once those words are on the board.

## 2026-12-09
- **12 more ready-made pictures, with Ahmet's voice** (Günlük, in Ayarlar → Kelime ekle):
  - Fruit, in a new *Meyveler* group: **Elma, Muz, Portakal, Üzüm, Karpuz, Çilek** (next to *Meyve*).
  - Favourite dishes, in *Yiyecek*: **Tost, Börek, Mantı, Lahmacun, Kebap, Hamburger**.
  - Typing **meyve** in Kelime ekle shows all the fruit pictures.

## 2026-12-08
- **12 new action words, with pictures and Ahmet's voice** (Eylem, in Ayarlar → Kelime ekle): **Konuş, Dinle, Yaz, Bul, Koş, Zıpla, Temizle, Yıka, Düşün, Gül, Ağla, Göster**.
  - Each one has forms when Kelime çekimleri is on, for example *koşuyorum, koştum, koştu, koşsun, koşma*.
  - They sit in the groups *Hareket* (Koş, Zıpla), *Yapmak* (Yaz, Bul, Temizle, Yıka, Göster) and a new *Konuşma ve his* group (Konuş, Dinle, Düşün, Gül, Ağla).
  - A person named *Gül* added to Kişiler does not get the verb forms.

## 2026-12-07
- **Find pictures by topic.** In Ayarlar → Kelime ekle, type a topic such as **hayvan**, **renk**, **yemek**, **içecek**, **müzik**, **kıyafet** or **sayı**, and that topic's ready-made pictures appear under the field. Tap one and its word is filled in (for example *Kedi*); the topic word itself is not added.

## 2026-12-06
- **Ready-made pictures grouped by theme.** In Ayarlar → Kelime ekle, a category's ready-made pictures now come in small groups with a heading: in Eşyalar for example *Giyim, Okul, Evde, Ulaşım, Hayvanlar, Çalgılar*; in Temel *Nezaket, Zaman, Renkler, Sayılar*. With more than 160 pictures, this makes the one you want much easier to find.

## 2026-12-05
- **22 more ready-made pictures, with Ahmet's voice:**
  - Everyday things (Eşyalar): **Kalem, Defter, Çanta, Makas, Saat, Anahtar, Şemsiye, Gözlük**.
  - Instruments (Eşyalar): **Davul, Gitar, Piyano, Bağlama**.
  - Numbers (Temel): **Bir, İki, Üç, Dört, Beş, Altı, Yedi, Sekiz, Dokuz, On**, each with the digit and the same number of dots, so they can be counted without reading.

## 2026-12-04
- **22 more ready-made pictures, with Ahmet's voice:**
  - Animals: **Kedi, Köpek, Kuş, Balık, At, İnek** (in Eşyalar; choose another category when adding if you like).
  - Special days and outings: **Doğum günü, Bayram** (Temel), **Hediye** (Eşyalar), **Tatil, Deniz, Piknik** (Yerler).
  - Colours (Temel): **Kırmızı, Mavi, Yeşil, Sarı, Turuncu, Mor, Pembe, Siyah, Beyaz, Kahverengi.**

## 2026-12-03
- **12 more ready-made pictures, with Ahmet's voice:**
  - Getting around (Eşyalar): **Otobüs, Uçak, Tren**.
  - People (Kişiler): **Öğretmen, Hemşire, Komşu, Bebek, Kardeş**, with forms when held (*kardeşim, kardeşime, öğretmenim…*).
  - Looking after myself: **Tıraş, Saç tara, Tırnak kes** (Günlük) and **Havlu** (Eşyalar).

## 2026-12-02
- **12 more ready-made pictures, with Ahmet's voice:**
  - Drinks and snacks (Günlük): **Ayran, Meyve suyu, Kek, Bisküvi, Cips**.
  - Things to do: **Yürüyüş, Resim yap, Şarkı söyle, Yüzme, Dans** (Eylem) and **Bisiklet, Top** (Eşyalar).
- After **Susadım**, suggestions also offer *ayran* and *meyve suyu* when they are on the board.

## 2026-12-01
- **Keep favourite sentences.** In Son cümleler (the clock button in the balloon), each sentence now has a **star**. A starred sentence stays at the top under **Kayıtlı** and is said again with one tap, for things said often like *Tuvalete gitmek istiyorum* or *Su istiyorum*. Recent sentences still come and go; **Temizle** clears only those, starred ones stay. Tap the star again to remove one. They are kept in backups too.

## 2026-11-30 (App Store)
- **An App Store version is ready to be built.** The same Sesim Var, as an iPhone and iPad app with every picture and voice inside it, so it works without internet. It speaks even when the iPad is on silent. Yedekle opens the iOS share sheet (Dosyalar, iCloud Drive, AirDrop). The status bar is hidden so it no longer covers the Ayarlar gear.
- Privacy policy page: https://sesimvar.d3asoft.com/gizlilik
- What is still needed from the family (Apple account, then one button on GitHub) is in docs/app-store.md.

## 2026-11-30
- **Ready-made pictures are easier to find.** In Ayarlar → Kelime ekle, choose a category and its ready-made pictures appear underneath as a grid of large tiles, with a count (for example *Hazır resimler · Günlük (25)*). Tap one and the word is filled in. Before, all 100+ pictures were in one long row that had to be scrolled sideways. Words already on the board are left out, as before.

## 2026-11-29
- **12 everyday Turkish foods as ready-made pictures, with Ahmet's voice** (Günlük): **Kahvaltı, Peynir, Zeytin, Yumurta, Simit, Çorba, Makarna, Pilav, Tavuk, Köfte, Patates, Domates.** So "what do you want to eat?" can be answered with a picture.
- After **Acıktım**, suggestions now also offer *kahvaltı, çorba, makarna* when they are on the board.

## 2026-11-27
- **12 more ready-made pictures, with Ahmet's voice:**
  - Feelings: **Heyecanlı, Utandım, Şaşırdım, Komik, Sakin, Yalnız** (Duygu, which had only Mutlu on the board).
  - Weather: **Yağmur, Kar, Güneşli** (Günlük).
  - Times of day: **Sabah, Akşam, Gece** (Temel).

## 2026-11-26
- **12 more ready-made pictures, with Ahmet's voice:**
  - Looking after myself: **Duş, Diş fırçala, El yıka** (Günlük) and **Giyin** (Eylem).
  - Things: **Ayakkabı, Mont, Pijama, Battaniye, Işık, Kitap** (Eşyalar).
  - Places: **Oda, Okul** (Yerler).
- Suggestions know them: after **Işık** come *aç / kapat*, after **Oda** *gidelim / git*, after *yoruldum* also **Oda**.

## 2026-11-25
- **"Kolum acıyor", by itself.** When a body part is followed by *acıyor*, *kaşınıyor*, *kızardı* or *kırıldı*, the sentence uses the "my" form, the way people say it: Kol + acıyor → **Kolum acıyor**, Karın + acıyor → **Karnım acıyor**. Göz, Kulak, El, Boğaz, Sırt and Ayak from Hazır resimler have these forms too (gözüm, kulağım, elim…), in Ahmet's voice. A form chosen by holding the card is never changed.
- **Easier for VoiceOver and easier to read:** the sentence is announced as its own list, Oku and Gönder labels are bolder, and in Ayarlar a hidden word's picture fades while its name stays readable.

## 2026-11-24 (evening)
- **Short words no longer sound cut.** iPads put the speaker to sleep after a moment of quiet and swallow the start of the next sound, which made short words like *gel* and *ne* sound clipped. The app now keeps the sound output awake while it is open (inaudibly; it rests when the app is in the background) and gives each word a moment of lead time.
- **All 418 recordings were made again** with a little more room before and after each word and a soft ending, so no last consonant is cut.
- **Question words sound like questions:** *Ne?*, *Nerede?*, *Kim?* are read with a question's tone.

## 2026-11-24 (afternoon)
- **Kelime önerileri: the next word comes to you.** After a word is tapped, 2–3 likely next words appear as small dashed cards in the speech balloon. Tap one to add it and hear it. No searching the board needed.
  - Su → **istiyorum, istemiyorum, ver** · Kol → **acıyor, kaşınıyor** · Anne → **gel, nerede, ara** · Ben → **acıktım, susadım, yoruldum**.
  - **It learns** from the sentences he reads or sends with Oku and Gönder, so his own habits come first after a while. This stays on the iPad and is never sent anywhere.
  - Only words that are on the board are suggested, and **the cards on the board never move**. The sentence always stays fully visible, so when it gets long the suggestions make room.
  - Ayarlar → Görünüm → **Kelime önerileri** turns it off.

## 2026-11-24
- **12 new ready-made pictures, with Ahmet's voice:**
  - Polite words: **Merhaba, Teşekkürler, Lütfen, Özür dilerim, Günaydın, İyi geceler** (in Temel).
  - Favourite foods: **Kahve, Süt, Meyve, Çikolata, Dondurma, Pizza** (in Günlük).
  - Type one in Ayarlar → Kelime ekle, or pick it from Hazır resimler. Temel and Günlük are full on the first page, so these go on their 2nd page (scroll down).

## 2026-11-23 (night)
- **Zeki's own board: sesimvar.d3asoft.com/zeki.** Other people have started using Sesim Var, so the family's own names and places (**Dilan, Barış, Güler Teyze, Elazığ**) now appear only on Zeki's board. Everyone else gets a general board, with Anne, Baba, Amca, Hala, Teyze and Dayı.
- On a device that already had these words, they go away from the general board only if nobody changed them (a word with a recording or photo stays). Opening Zeki's board brings them back **in exactly the same places**.
- **Ayarlar → Aile tahtası:** type the family code **zeki** to switch an iPad to Zeki's board, also inside the app on the Home Screen. The device remembers it.

## 2026-11-23 (evening)
- **Anonymous usage counts**, so we can see how many devices use Sesim Var and how much. Each device sends a random number, the day, and how many words were tapped and sentences read or sent, plus whether it is an iPad, iPhone or Mac. It counts offline too and sends when there is internet. **The words and sentences themselves are never sent.** Ayarlar → Yedek → **Kullanım sayısını paylaş** turns it off.

## 2026-11-23 (afternoon)
- **The second page is now a scroll down, and it is on.** Swipe the board up to see a category's 2nd page; it stops neatly at the page. Tapping the chosen category again still turns the page too. The dots on the category button and a small arrow under the board show where you are. The first page looks exactly as before, and a category with an empty 2nd page does not scroll at all. It can be turned off in Ayarlar → Görünüm → İkinci sayfa.
- **Ayarlar → Yedek → İlk haline döndür:** puts the board back the way the app first started (built-in words and places, all settings). It asks first, and right after there is a **Geri al** button that brings everything back exactly as it was.

## 2026-11-23
- **A second page for each category** (Ayarlar → Görünüm → **İkinci sayfa**, off until you turn it on). Each category gets 12 more places. Temel, Eylem, Günlük, Vücut and Eşyalar were full, so now words like İç, Ye, Uyu, Büyük, Küçük can go into their own category.
  - On the board, **tap the chosen category again** to see its 2nd page; tap once more to go back. Two small dots on the category button show which page is open.
  - **The first page does not change at all**, and a category always opens on its first page. A category whose 2nd page is still empty works exactly as before.
  - Kelime ekle puts a new word on the 2nd page only when the first page is full. In the Kelimeler list, 2nd-page words appear under a "2. sayfa" heading.
  - Turning the option off keeps those words; they just stop being shown.

## 2026-11-22 (more word forms)
- **Kelime çekimleri: "o yaptı" too.** Every action now also has the third-person past: **geldi, gitti, aldı, verdi, getirdi, baktı, oynadı, izledi, aradı, bekledi, yaptı, gönderdi.**
- **Action words added from Hazır resimler have forms too:** İç (içiyorum, içtim, içti, içsin, içme), Ye, Otur, Kalk, Dur, Uyu, Sarıl, Aç, Kapat.
- All new forms are recorded in Ahmet's voice.

## 2026-11-22 (faster speech)
- **A tapped word is spoken at once.** It used to wait until the picture had flown into the balloon (about 0.6 s), and the voice clip was loaded at that moment. Now the word is said the moment it is tapped, while the picture flies, and the clips of every word on screen are kept ready in memory.

## 2026-11-22 (iPhone)
- **Sesim Var now has its own iPhone layout** instead of a shrunken iPad screen. Upright: the balloon spans the width, with Oku, Gönder and the small buttons in a row under it, and the board shows 3 × 4 cards (the same 12 places in the same order). Sideways: everything in one compact screen. The category bar scrolls sideways. Cards grow or shrink to fit the phone, and Düğme boyutu still works.
- The app keeps clear of the iPhone's notch and home bar.
- **Ayarlar on iPhone** is one scrolling page (two columns when sideways).
- iPad looks exactly as before.
- The voice is now the one the family picked: Ahmet, "daha genç" (a bit higher and quicker).

## 2026-11-22 (voice)
- **A young man's voice reads the board.** Every built-in word, ready-made picture and word form (346 in all) is now prerecorded in a young male Turkish voice, "Ahmet". It is the default and sounds the same on every iPad and iPhone, offline too. Konuşma hızı (Yavaş / Normal / Hızlı) works with it.
- Ayarlar → Ses ve papağan → Okuyan ses: choose Ahmet or a device voice. Words the family types themselves are still read by the device voice for now. A word with a family recording still plays that recording; delete the recording in Ayarlar to hear Ahmet instead.

## 2026-11-22 (Kişiler)
- **Kişiler: Barış, Güler Teyze and Dayı are on the board.** Güler Teyze takes the place of the hidden "Teyze" card, Dayı is shown again, and Barış goes in the next free place. Nothing else moves. Each has forms when held (Barış'a, Güler Teyze'ye, dayıma…). Barış and Güler Teyze use a placeholder picture for now: Ayarlar → the word → Fotoğraf to give them a real photo.
- One-time board changes like this one now run only once, so a word hidden again later stays hidden.

## 2026-11-22 (morning)
- **12 new everyday words** in the ready-made pictures, each with a new picture: **İç, Ye, Otur, Kalk, Dur, Uyu, Sarıl, Büyük, Küçük, Çok, Az, Soğuk.** Type them in Kelime ekle, or pick them from the row.
- **The ready-made pictures follow the chosen category:** choose Eylem and Eylem's pictures come first.

## 2026-11-22
- **Every picture is now in the new outlined style:** Eşyalar, Duygu, Ekran, Yerler and all the category icons, 121 pictures in total.
- **More words on the board.** Ekran: Oyun, YouTube, Netflix, Film, Dizi, Çizgi film, Haberler. Yerler: Köy, Elazığ. If the app is already installed, these appear by themselves wherever their place is free. Nothing that was there moves.
- **32 more ready-made pictures in Kelime ekle:** Göz, Kulak, El, Boğaz, Sırt, Ayak, Kan, Vurdum, Öksürük, Ateş, Hastalandı, İyi, Üzgün, Sıkıldım, Seviyorum, Özledim, Güzel, Korktum, Kızgın, İnternet, Müzik, Video, Araba, Para, Hastane, Park, Market, Dışarı, Kayboldu, and more.
- Every word from the first version is now in the app, either on the board or in the ready-made pictures.
- Word forms for the new words too: YouTube'da, filmi, köye, Elazığ'a…

## 2026-11-21 (late night)
- **Kelime çekimleri** (Ayarlar → Görünüm, off by default): hold a card to choose a form of the word. Examples: **kolum, kollarım, koluma** (so "Kolum acıyor" works), **suyu, suya, suda**, **annem, anneme, annemle**, and for actions **geliyorum, geldim, gelsin, gelme**. All 45 built-in words that have forms were written by hand, so irregular ones are right (karın → karnım, su → suyu). A single tap works exactly as before. The chosen form is spoken, sent in Messages and kept in Son cümleler.
- **Hazır resimler** in Kelime ekle: the ready-made pictures can be browsed without typing; tap one to fill in the word.

## 2026-11-21 (night)
- **Gönder now sends a message.** In Ayarlar → **Gönder → Mesajlar**, enter the phone number or iMessage address of the person who should receive messages. After that, Gönder opens Messages with the sentence written and addressed to them; one tap on the send arrow sends it. "Deneme mesajı aç" tries it out. If the address is left empty, Gönder speaks the sentence as before.
- **Oku and Gönder line up with the speech balloon** in landscape (they used to sit lower than it).

## 2026-11-21 (evening)
- **Son cümleler:** a new clock button in the speech balloon shows the last 12 sentences that were read or sent. Tap one and it comes back into the balloon and is read aloud. "Temizle" clears the list. It stays on this device only, and is included in backups.
- **Yanlışlıkla dokunma koruması** (Ayarlar → Görünüm): when turned on, taps that come within half a second or one second after a card are ignored. It helps when hands are unsteady. Off by default.
- **Konuşma hızı** (Ayarlar → Ses ve papağan): Yavaş, Normal or Hızlı. Choosing one plays a short sample. Family recordings always play at their own speed.

## 2026-11-21
- First version from the design canvas: main board (landscape and portrait, day and night), karaoke reading, send celebration, the parrot, calm mode, and Ayarlar.
- Renamed to **Sesim Var**; live at https://sesimvar.d3asoft.com (Cloudflare Pages).
- Backup and restore (Yedekle / Geri yükle).
- New outlined pictogram set (first 67), with a ready-made picture library in Kelime ekle.
