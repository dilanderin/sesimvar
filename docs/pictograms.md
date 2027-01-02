# Pictograms

The app's own pictograms live in `public/pictos/v2/` (256×256 transparent PNG). They were generated with Figma's image generation (model `gpt-image-2.5-flare`) and the originals are in the Figma file "Sesim Var — Pictograms". They then had their white background removed and were reduced to 128 colours.

A seed word uses `pictos/v2/<stem>.png` automatically when that file exists (see `pictoSrc` and `V2_PICTOS` in `src/lib/data.ts`). Boards saved earlier pick up new pictures on the next launch (`refreshSeedPictures`). Extra words that are not on the board go in `LIBRARY`.

## Adding new ones

1. Generate each picture in the Figma file with the style prompt below. Each result's thumbnail is saved locally as a JPG under the session's `tool-results` folder.
2. List them in a TSV file, one `stem<TAB>path` per line, and run `python3 scripts/add-pictos.py map.tsv`. It also recompresses each picture losslessly when `pyoxipng` is installed (`pip install pyoxipng`).
   White that the drawing encloses (a gap between an arm and the body, a gear's hole) stays white: `python3 scripts/clear-white.py <stem>` lists those areas, and `python3 scripts/clear-white.py <stem> x,y` makes the one at that point transparent. Leave eyes, teeth and white objects alone.
3. Add any word that isn't on the board to `LIBRARY` in `src/lib/data.ts`.
4. Run `npm test` and `npm run build`, then push. Cloudflare Pages deploys `main` automatically.

## Style prompt (style 4, "outlined")

> AAC pictogram, OUTLINED style. Subject: "<english gloss>" — <what to draw, following the ARASAAC composition>. Style: friendly sticker-like picture symbol with bold, even, dark-brown outlines (#3A2420, thick consistent line weight, rounded caps) around every shape, flat bright color fills with at most one simple highlight, clean and bold like a children's picture-symbol set. Palette: <colours from the app palette>. Single centered subject filling about 85% of the frame, instantly readable at small size, no text, no letters, plain pure white background.

The recurring character has short brown hair and a blue t-shirt. Body-part pictures use a dark-brown arrow pointing at the part.

## Status

All built-in words use the outlined set (121 pictures, plus library pictures: 12 polite words and foods on 2026-11-24, 12 self-care, clothes, home and place words on 2026-11-26, 12 feelings, weather and times of day on 2026-11-27, 12 Turkish foods on 2026-11-29, 12 drinks, snacks and activities on 2026-12-02, 12 transport, people and personal-care words on 2026-12-03, 12 animals and celebrations on 2026-12-04). 12 everyday things and instruments on 2026-12-05, 12 action verbs on 2026-12-08, 6 fruits and 6 dishes on 2026-12-09, 6 body parts and 6 body states on 2026-12-10, 12 things at home on 2026-12-12, 12 places on 2026-12-14, 12 clothes on 2026-12-15 (the scarf's white loop was made transparent by hand), 12 action verbs on 2026-12-16 (the white gap between the faces in Öp was cleared by hand), 5 question words and 7 feelings on 2026-12-17, 12 toilet and health words on 2026-12-18, plus 8 day-of-the-week calendars drawn by `scripts/make-day-pictos.py`, 12 breakfast and treat foods on 2026-12-19, 12 describing words on 2026-12-20, 6 family words and 6 jobs on 2026-12-21 (the gap between the cousins was cleared by hand), 12 action verbs on 2026-12-22 (gaps in Unut, Pişir, Topla and the scissors holes in Kes cleared by hand), 12 chatting and break words on 2026-12-23 (the cup handle in Mola cleared by hand), 12 sport and hobby words on 2026-12-24 (basketball net holes, the gaps in Spor salonu and Yapboz cleared by hand), 12 winter and weather words on 2026-12-25 (the gaps between the arm and the face in Lezzetli and between the body and the rock in Zor were cleared by hand), Şampuan, Tarak and Ayna on 2026-12-26 (the Figma credits ran out that day), 12 home things on 2027-01-01 (Cüzdan, Şarj aleti, Priz, Koltuk, Dolap, Buzdolabı, Çamaşır makinesi, Çöp, Peçete, Tencere, Bıçak, Tuvalet kağıdı; nothing to clear), 12 screen words on 2027-01-02 (Sesini aç, Sesini kıs, Durdur, Oynat, Sonraki, Tekrar, Reklam, Altyazı, Dondu, Şifre, Mesaj, Görüntülü ara; the padlock's loop in Şifre cleared by hand). The 10 colour pictures (Kırmızı, Mavi…) and the numbers Bir–On are drawn by `scripts/make-color-pictos.py` and `scripts/make-number-pictos.py` in the same outlined style. The exceptions are the relatives (Amca, Hala, Teyze, Dayı) and Dilan, which keep "add a photo" cards on purpose. New words follow the steps above.

## Words from the first version's board

These go on the board (not only in the library) where the category has room:
- Ekran: Oyun, YouTube, Netflix, Film, Dizi, Çizgi film, Haberler, joining Minecraft, İzle and Oyna (10 of 12).
- Yerler: Köy and Elazığ, joining Eve.

Vücut (Vurdum, Hastalandı, İyi) and Eşyalar (Araba) are full, so those go in the library.
Saved boards gain new built-in words automatically when the word's place is free.
