# SEO log — thegildedorder.com

Automated SEO tasks (daily health check, Tue/Fri article, monthly report) append dated entries here.
Content for SEO lives in data/content.js + data/articles.i18n.js (Archive articles, EN/FR/PT) and data/countries.js (country landing pages).

## 2026-11-20 — SEO onboarding
- Added to the automated SEO tasks (daily health check, Tue/Fri new Archive article, monthly report). Search Console property already exists (linked for Google Ads).
- Fixed: /cart/, /thank-you/ and 404 pages had canonicals and hreflang — now noindex (they were already out of the sitemap).
- Fixed: meta descriptions clipped to 160 chars on a word boundary (many product pages were 165–190); " | The Gilded Order" suffix dropped when a title would pass 65 chars.
- IndexNow key file written by build.js: /52447ccd075156206d1a9189cc54f7b6.txt.
- Known, not changed: several Archive/category/legal pages have short descriptions (40–100 chars); country page titles are 72–82 chars.

## 2026-11-21 — on-page audit
- Titles: suffix dropped when the full title would pass 65 chars; titles still over 65 are cut at a word boundary.
- Meta descriptions: under 110 chars are padded with the site tagline; over 160 clipped at a word boundary.
- Search Console: property verified (Cloudflare DNS) and sitemap submitted.

## 2026-11-21 — daily health check
- Crawled all 219 sitemap URLs locally: all 200, one <h1>, canonicals/hreflang/og/JSON-LD OK.
- Fixed: 11 products without photos (e.g. talisman-of-love, custom-blue-lodge-ring) linked /products/<slug>/1.jpg and 2.jpg, which 404 (22 broken image URLs on ~40 pages; the browser fell back to the placeholder via onerror). build.js now points those <img> straight at the placeholder SVG (same look).
- Fixed: 6 descriptions were still under 110 chars after the tagline pad (/shop/, /shop/accessories/, /shop/decor/, /archive/, two articles) — a second short pad ("Questions answered on WhatsApp." / FR / PT) is added when needed.
- Fixed: titles over 65 chars now drop a trailing " – category" before any word cut (the log said titles were cut, but the code only removed the suffix; e.g. FR onyx bat pendant was 71 chars).
- IndexNow: full sitemap submitted 2026-11-21 (219 URLs, HTTP 200 — covers the pages changed above).

## 2026-11-22 — Google Ads "WhatsApp click" conversion
- Every WhatsApp link (header, top bar, footer, product/contact buttons) and every form that opens WhatsApp now fires the Google Ads conversion AW-18579092076/4sO2CKCL-7wdEOzkmZtF ("WhatsApp click"). Config: `waConversion` in site.config.js; code in build.js head + `openWa` in assets/app.js.

## 2026-11-24 — Tue article: Memento Mori
- New Archive article (EN/FR/PT): /archive/memento-mori/, /fr/archive/memento-mori/, /pt/archive/memento-mori/ — "Memento Mori: Meaning, History and How to Wear a Skull Ring". Target keyword: "memento mori meaning" (+ "memento mori ring", "skull ring meaning"; FR "memento mori signification", PT "memento mori significado"). ~1,000 words per language.
- History kept to sourced facts (Tertullian on the triumph, with the caveat that the exact phrase isn't in the source; Seneca, Marcus Aurelius, Epictetus; Dance of Death at the Holy Innocents, Paris, 1420s; 16th–17th c. skull rings; Shakespeare's 1616 will leaving money for rings; mourning rings; vanitas). No supernatural claims; a respectful "is it unlucky?" answer for buyers.
- build.js: Archive articles can now have optional `desc` (meta description), `seoTitle` and `shop` (CTA category) in data/content.js, plus [desc, seoTitle] as items 4–5 in data/articles.i18n.js; paragraphs starting with "## " render as <h2> and [text](/path) as localised internal links. Older articles render unchanged.
- Internal links (all 200 locally, each language): /shop/p/memento-mori-inlay-signet/, /shop/p/emblem-skull-steel-ring/, /shop/rings/, /archive/ouroboros/, /archive/as-above-so-below/, /membership/, /contact/. On /archive/ and in sitemap.xml with hreflang.
- Search Console: sc-domain:thegildedorder.com is not yet available in Windsor.ai — topic chosen from keyword research.
- Next ideas: sacred geometry (Flower of Life, Metatron's cube — decor pieces), witch's knot meaning, triple moon, Templar cross vs other crosses, gift guide for Father's Day / graduation in South Africa & Kenya, "how to choose a signet ring".


## 2026-11-25 — SEO audit (all sitemap URLs)
**Crawled:** all 222 sitemap URLs on a local build (all 200, one <h1> each, titles ≤65 and descriptions 70–160 chars, canonicals + og tags present, JSON-LD valid, no broken internal links or missing images/assets, robots.txt + sitemap valid).
**Found & fixed:** /fr/contact/ had the same title as /contact/ ("Contact | The Gilded Order") → FR `ctTitle` is now "Nous contacter" (data/i18n.js).

## 2026-12-04 — Fri article: Sacred Geometry
- New Archive article (EN/FR/PT): /archive/sacred-geometry/, /fr/archive/sacred-geometry/, /pt/archive/sacred-geometry/ — "Sacred Geometry: Meaning, History and Symbols for Your Home" (seoTitle "Sacred Geometry Meaning: History, Symbols & Decor"). Keyword: "sacred geometry meaning" (+ "sacred geometry decor", "flower of life meaning"; FR "géométrie sacrée signification", PT "geometria sagrada significado"). ~1,020 words EN.
- History kept to documented facts with caveats: Plato's Timaeus and the Platonic solids, Euclid I.1 / vesica piscis, Pappus on honeycomb, Kepler's snowflake (1611), Flower of Life grid (Mediterranean carving, Roman mosaics, Leonardo; Osireion example generally thought to be a later addition; name is modern/New Age), Metatron's Cube as a modern figure, golden-ratio pyramid/Parthenon claims flagged as disputed, Gothic rose windows (Chartres), Moroccan zellige, Ron Eglash "African Fractals" (Africa-market angle). Explicitly no luck/health/power claims.
- Internal links (all 200 locally in EN/FR/PT): /shop/p/geometric-mosaic-candle-holder/, /shop/p/cathedral-hexagon-votive/, /shop/p/sacred-geometry-sphere-stand/, /shop/decor/, /membership/, /contact/. CTA button → /shop/decor/. On /archive/ (all languages) and in sitemap.xml; full local sitemap crawl all 200.
- Search Console: SC not available via connector — topic from keyword research.
- Competitors: ranking pages for "sacred geometry decor" are mostly crystal/decor shops' blogs promising "positive energy"/healing; our angle is honest history + styling + gifting. Product gap: no Flower of Life / Metatron's Cube wall art or pendant, no Platonic-solid set — all high-search items worth stocking.
- Next ideas: witch's knot meaning (2 pendants), triple moon meaning, Templar cross meaning, "how to choose a signet ring", Christmas/New Year symbolic gift guide for South Africa/Kenya/Nigeria buyers.

## 2026-12-05 — daily health check
- Crawled all 225 sitemap URLs locally and live: all 200, one <h1>, titles ≤65, canonicals/hreflang/og/JSON-LD OK, no broken internal links or images, robots + sitemap valid; /cart/, /thank-you/, 404 noindex as intended. TLS cert valid to 2027-01-03; http → https is one 301.
- Fixed (Fix Queue SC-010): /about/ and /legal/privacy/ (EN/FR/PT) used the generic site fallback description, clipped with "…". They now have their own 150–160 char descriptions (`abDesc`, `legalDesc` in data/i18n.js). Same treatment for /contact/ (`ctDesc`), the other legal pages (terms, shipping-returns, membership-terms) and /archive/cipher/ (`cipherDesc`) in all three languages.
- Fixed: ~50 product descriptions were clipped mid-phrase ("delivery enquiries welcome across…"). build.js now uses a shorter tail (`prodDescTailShort`: price + "Order on WhatsApp.") when the full tail would pass 160 chars. FR /archive/the-pentagram/ got its own description (was teaser + tagline clipped).
- Fixed: no Strict-Transport-Security or frame policy header. build.js now writes dist/_headers (HSTS 1 year without includeSubDomains, X-Frame-Options SAMEORIGIN, nosniff, referrer policy).
- Not fixable from the repo: www.thegildedorder.com serves a Namecheap parking page over http and fails with Cloudflare error 525 over https — needs DNS / Pages custom-domain change (redirect www → apex).

## 2026-12-09 — fixes from the stats + SEO audit (requested by Beltus)
- Product JSON-LD: added `sku`, offer `url`, `itemCondition`, `shippingDetails` (US $5.95 / Africa $19.95, free over $50 / $150; handling 3–7 days, transit US 3–7, Africa 10–21; same 9 countries as functions/_shipping.js) and `hasMerchantReturnPolicy` (30 days, by mail, link to /legal/shipping-returns/). Prices unchanged.
- Archive articles: Article JSON-LD on all 24 article pages (8 articles × EN/FR/PT) with datePublished from the new `date` field in data/content.js.
- Images: every product <img> now has width/height (photos 1000×1000, placeholder 600×600) to stop layout shift; main product photo loads eagerly with fetchpriority=high, first 4 cards on shop/category pages load eagerly.
- Sitemap: `<lastmod>` was the build date on every URL; now only Archive articles carry it (their real date).
- Audit findings outside the repo: all 37 Merchant Center products disapproved for "Misrepresentation"; www.thegildedorder.com still broken; Search Console not linked in Windsor.ai; no site analytics.

## 2026-12-10 — daily site check (Claude)
- Health: build OK (225 pages), all sitemap URLs 200 locally and live; one H1, titles/descriptions/canonicals/hreflang/og/JSON-LD OK; www/http → apex one 301 (SC-017 confirmed); TLS valid to 2027-01-08.
- SEO (Project of the day, competitor-driven): six original Archive pieces had generic titles ("The Ouroboros | The Gilded Order"). Added keyword SEO titles in EN, FR and PT (meaning/history wording) for eye-of-providence, square-and-compass, ouroboros, the-pentagram, knights-templar, as-above-so-below. H1s and URLs unchanged.

## 2026-12-10 — Nigeria and Ghana country pages (requested by Beltus)
- New English landing pages /nigeria/ and /ghana/ in data/countries.js (SEO tracker item 10): own title, description, intro, cities and 6 featured pieces with photos; FAQPage JSON-LD from the shared country FAQ. They appear automatically in the sitemap, footer "we serve" list and home country chips. English only, like the other English-speaking markets.
- Not changed: shipping countries in functions/_shipping.js and the product shippingDetails JSON-LD still list the 9 earlier countries (NG and GH not added; that is a checkout/shipping decision for Beltus).
- Update (Beltus chose "Yes, add NG and GH"): Nigeria and Ghana added to the shipping countries (functions/_shipping.js checkout, build.js product shippingDetails/return JSON-LD) at the Africa rate, and named on the Shipping & Returns page in EN/FR/PT.

## 2026-12-11 — Fri article run: Eye of Providence expanded
- Source: Competitor Watch row (High, competitor jewelryshoppingguide.com, keyword "all seeing eye necklace meaning / eye of providence"). Page improvement, not a new article. Search Console not used (sheet row was usable).
- /archive/eye-of-providence/ (+ /fr/, /pt/) expanded from 4 short paragraphs to ~1,150 words EN body + 5-question FAQ (FR/PT faithful). H1 now "The Eye of Providence: Meaning of the All-Seeing Eye" (FR/PT equivalents); SEO titles from Dec 10 kept; new meta descriptions (152–158 chars); `updated: 2026-12-11` (Article dateModified + sitemap lastmod).
- New sections: meaning (Trinity, Providence, Proverbs 15:3 / Psalm 33:18), Christian art (Pontormo's Supper at Emmaus 1525 as an often-cited early example, 17th–18th c. churches, Le Barbier's 1789 Declaration painting; Eye of Horus noted as a separate tradition), US Great Seal (du Simitière 1776 proposal, Barton's 1782 reverse, Thomson's mottos and notes, adopted 20 June 1782, $1 bill since 1935), later Masonic use (Webb's Freemason's Monitor 1797; dollar not a Masonic design; Illuminati claim unsupported; no affiliation), "Is it OK to wear the all-seeing eye?" (incl. African church/family context, nazar vs Eye of Providence, no luck/protection claims), styling, gifting, FAQ, membership/contact close.
- build.js: Archive articles can now carry optional `faq` ([q, a] pairs; FR/PT at index 5 in data/articles.i18n.js). Rendered as a FAQ section where the body has "{{faq}}" (else at the end) and output as FAQPage in an @graph with the Article JSON-LD. New `faqTitle` string in data/i18n.js. Other articles unchanged.
- Internal links (all 200 locally in EN/FR/PT): /shop/eye/, /shop/p/dainty-eye-of-providence-charm/, /shop/p/all-seeing-eye-amulet/, /shop/p/oracle-eye-charm-necklace/, /shop/p/eye-necklace-gift-card/, /membership/, /contact/. Full local sitemap crawl: 227 URLs, all 200.
- Competitor notes: ranking pages for "all seeing eye necklace meaning" mix the Eye of Providence with the evil eye/nazar and promise protection/luck; our angle is accurate history + a clear "is it OK to wear" answer. Product gap: no eye-in-triangle ring or signet, no men's heavier eye pendant in steel, no eye earrings.
- Next ideas: FAQ blocks on the other short original Archive pieces (square-and-compass, ouroboros, pentagram, Templar, as-above-so-below), evil eye vs all-seeing eye guide, witch's knot, triple moon.

- 2026-12-11: GA4 lead events added — successful quote/order/contact/wholesale forms send generate_lead, account sign-ups send sign_up, Stripe checkout sends begin_checkout and the thank-you page purchase. GA tag and consent setup unchanged.

## 2026-12-15 — daily site check (Project of the day: The Gilded Order)
- Meta descriptions written to match what people search (Search Console, last 28 days): /archive/square-and-compass/ (EN, FR "équerre et compas signification", PT "esquadro e compasso") and /archive/the-pentagram/ (EN, PT "estrela de cinco pontas", "pentagrama significado"). Before, these fell back to the teaser padded with the site tagline. All 151–159 chars, history as already stated in the articles.

## 2026-12-15 — The Square and Compass: Meaning and History (page expanded)
- Source: Search Demand row 86 (Opportunity "no page") + Competitor Watch row 62 (High). Queries "équerre et compas signification" / "esquadro e compasso significado" (FRA/BRA, 24 impressions, positions 66–97) landing on /fr/archive/square-and-compass/. Search Console not re-queried (sheet row usable).
- /archive/square-and-compass/ (+ /fr/, /pt/) expanded from ~330 words to ~1,250 words EN body + 6-question FAQ (FAQPage JSON-LD), FR/PT full versions using the searched wording ("équerre et compas", "signification"; "esquadro e compasso", "significado"). H1 now "The Square and Compass: Meaning and History" (FR "L’équerre et le compas : signification et histoire", PT "Esquadro e compasso: significado e história"). SEO titles (Dec 10) and meta descriptions (Dec 15, fea5f98) kept; `updated: 2026-12-15`.
- Sections: meaning of square/compasses (three great lights), the letter G (Geometry/God-Great Architect, as tradition; typical of English-speaking lodges, in France the G is in the blazing star), history (Bible moralisée God-as-architect c.1220–30, Blake 1794, Regius Poem c.1390, Baal's Bridge square 1507 found 1830, speculative lodges, 1717 Grand Lodge with caveat, Anderson 1723; France 1720s/GODF 1773 in FR; Brazil early 1800s/GOB 1822 in PT), variations (G, compass-point positions by degree, colours, Scottish Rite eagle, non-Masonic use), how it is worn (rings, point-direction debate, cufflinks/tie chain), honest "Can a non-Mason wear it?" etiquette incl. warning about join-for-wealth scams, no-affiliation and no-luck statements.
- build.js: optional `products` (product slugs) on Archive articles renders a "Shop this symbol" card row where the body has "{{products}}" (new `shopSymbol` string in data/i18n.js, `.shop-symbol` 2-column grid in style.css). Used here for sterling-square-and-compass-signet, square-and-compass-steel-signet, square-and-compass-band-10mm, square-and-compass-tie-chain.
- Internal links (all 200 locally in EN/FR/PT): those 4 products + /shop/p/black-shield-two-tone-ring/, /shop/p/custom-blue-lodge-ring/, /membership/, /contact/, CTA /shop/rings/.
- Competitors: results for the FR/PT queries are Wikipedia, symbol dictionaries, Masonic lodge/grand-lodge blogs and Brazilian news pages; none cover wearing etiquette or products. Product gap: no square & compass pendant, lapel pin or clearly square & compass cufflinks (only "emblem" cufflinks) — worth stocking for FR/BR/Africa buyers.
- Next ideas: same FAQ expansion for ouroboros, pentagram, Templar, as-above-so-below; "Masonic ring which hand / which way" guide; blazing star / letter G piece in FR.

## 2026-12-15 — Gap products added
- Why: Beltus asked for gap products that bring search traffic and leads (client sources what is not listed). Evidence: Search Console 28 days (queries with impressions but no matching product: "all seeing eye medallion", "all seeing eye pendant gold", "masonic cufflinks", "masonic rings", "anel maçonaria", "eye of god jewelry"; FR/PT "équerre et compas" / "esquadro e compasso", "memento mori" landing on Archive pages with nothing to buy for that symbol) and the product gaps noted in the Dec 11 and Dec 15 Archive entries (no square & compass pendant, lapel pin or cufflinks, no eye ring or earrings).
- 13 new listings, EN/FR/PT, all "Price on request — order on WhatsApp" (sourced to order, no invented prices, specs or stock): Square & Compass Pendant, Square & Compass Lapel Pin, Square & Compass Cufflinks, All-Seeing Eye Ring, All-Seeing Eye Earrings, Ouroboros Pendant, Ouroboros Ring, Templar Cross Pattée Pendant, Templar Cross Signet Ring, Flower of Life Pendant, Metatron Cube Pendant, Flower of Life Wall Art, Memento Mori Skull Ring. Each has its own SEO title, 140–160 char meta description (EN/FR/PT), a ~105–140 word description (what it is, usual materials, what to tell us when asking), a no-affiliation / no-luck line, related pieces and a link to its Archive story.
- build.js: `price: null` = price on request: card shows "Price on request" (sorts last), product page shows the WhatsApp price button only (no quantity, size, add-to-cart), no Product/Offer JSON-LD (breadcrumbs kept), excluded from functions/_catalog.js. Guards: app.js refuses to add an item without a positive price; functions/api/checkout.js only charges catalogue items with a positive price. Existing prices, URLs and GA4/Ads events untouched.
- Images: new `emblem` field draws a gold line illustration card in the placeholder's style (data/emblems.js → /assets/emblems/<emblem>-<lang>.svg), clearly labelled "Illustration · sourced to order". No marketplace photos.
- Other optional product fields: `slug` (explicit slug, used for the accent in "Pattée"), `seoTitle`/`meta` (FR/PT at index 3/2 in products.i18n.js), `guide` (Archive link on the product page), `related` (shown first under "You may also like"), `sym` (collections).
- Collections: /shop/square-and-compass/ (9 pieces) and /shop/sacred-geometry/ (6 pieces) in EN/FR/PT, linked from the filter row on every shop page; names/blurbs/titles/descriptions in data/i18n.js `cols`. The square-and-compass and sacred-geometry Archive CTAs now point to these collections.
- Archive "Shop this symbol" rows: square-and-compass (now signets + pendant, lapel pin, cufflinks, tie chain), eye-of-providence (eye ring, earrings, dainty charm, amulet; placed before the FAQ), ouroboros, knights-templar, memento-mori, sacred-geometry. Article dates unchanged.
- Checked locally: 272 sitemap URLs all 200; every new page one H1, title ≤65, meta 140–160, canonical, WhatsApp button, listed on its category page and in the sitemap; all 233 internal links/images on new pages 200.
- Left out: pentagram pendant (four pentagram/pentacle pendants already listed; another would duplicate), more square & compass rings (six already).

- 2026-12-17: GA4 WhatsApp tracking — every click on a WhatsApp link (wa.me / api.whatsapp.com) or WhatsApp button now sends the event whatsapp_click (link_url, link_text, page_path). GA tag and consent setup unchanged.

## 2026-12-18 — Fri article run: "triangle with an eye" queries (Eye of Providence + /shop/eye/)
- Source: Search Demand rows 88 (PT "triângulo com olho no meio / significado / dentro", "olho da maçonaria", BRA, 10 impr, pos 62–85) and 89 (FR "triangle avec un œil", "pyramide avec œil", "œil franc maçon", FRA/USA, 10 impr, pos 44–77), bundled with SD 91 + Competitor Watch 65 ("all seeing eye pendant gold", /shop/eye/ generic intro). Page improvement, not a new article. Search Console not re-queried (sheet rows usable).
- /archive/eye-of-providence/ (+ /fr/, /pt/): new H2 "What does a triangle with an eye mean?" / "Que signifie un triangle avec un œil ?" / "O que significa um triângulo com um olho no meio?" (two paragraphs: triangle = Trinity, eye, rays; pyramid with an eye = reverse of the 1782 Great Seal, Thomson's "strength and duration"; "Illuminati/Masonic eye" names are later; modern graphic motif). FR/PT first paragraphs now use the searched wording ("triangle avec un œil", "triângulo com olho no meio"); new first FAQ entry in each language (FAQPage JSON-LD); FR/PT meta descriptions rewritten around the query (159/155 chars). Titles, H1s, URL unchanged; `updated: 2026-12-18`.
- /shop/eye/ (EN/FR/PT): intro + meta description now name the pieces and their real finishes (Eye of Providence charm, pewter amulet, sterling silver and gold-tone pendants, copper & opalite necklace, eye ring/earrings to order) and a "The story behind the symbol" link to the Archive guide. build.js: optional 3rd item in `cats` (data/i18n.js) = Archive slug, rendered under the category intro. 7 priced eye products now carry `guide: "eye-of-providence"` (meaning link on the product page). Prices untouched.
- Checked locally: build 272 pages, changed pages 200 / one H1 / title / description / canonical; all internal links on them and all sitemap URLs 200; FAQPage present.
- Competitors: PT results are symbol dictionaries (significados.com.br "símbolos associados aos illuminati") and news listicles of Masonic symbols; FR results are stock-image pages and English symbolism blogs — no shop answers the question with a clear history. Product gap (still): no men's heavier eye pendant in steel, no gold-plated Eye of Providence medallion with a stated finish.
- Next: SD 82/83 + CW 63 (memento mori PT/FR direct answer + FAQ + internal links), CW 11 (ouroboros full guide), SD 90/CW 64 (rings block on /south-africa/), SD 84 (home title/brand CTR).

## 2026-12-21 — Site check (deep)
- Build OK (`node build.js`: 61 products × 3 languages, 272 pages). Local crawl of all 272 sitemap URLs and live crawl of the same 272: all 200, one H1 each, unique titles ≤65, descriptions 100–165, canonicals correct, hreflang targets exist, og:title/description/image present, every JSON-LD block parses, no Product markup without offers, all 398 internal links/images/assets 200, img alt present, no placeholders or mixed http:// assets. /cart/, /thank-you/, 404 noindex as intended; robots.txt + sitemap valid; dist/_headers present.
- Live: home 0.68 s, robots/sitemap 200; http:// and www → https://thegildedorder.com/ in one 301; HSTS, X-Frame-Options, nosniff, referrer policy served; TLS valid to 2027-01-17; GA4 G-4BPXTCV91N in live home HTML; ga() calls still in assets/app.js. Live sitemap and home HTML identical to the local build.
- No problems found; no site changes.
