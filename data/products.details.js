// Product details (EN/FR/PT), keyed by product slug — added 2026-12-24 (Fix Queue SC-048).
// `details`: paragraphs shown under the short description (material, size, finish, care).
//   Facts come ONLY from the product's own listing data (desc/name/category, the US 7–13 ring-size picker).
//   Anything not in that data (metal, chain length, dimensions) is NOT invented: the text says to ask on WhatsApp.
//   Care lines are general advice for the stated material, not product specs.
// `symbol`: one sentence on the symbol, shown with the link to the product's Archive story (`guide` in products.js).
// Products without a matching Archive story have no `symbol`.

const ASK = {
  en: what => `We do not list the ${what} here; ask on WhatsApp and we will confirm these details, with photos, before you pay.`,
  fr: what => `Nous n’indiquons pas ${what} ici : demandez sur WhatsApp et nous vous confirmerons ces détails, photos à l’appui, avant paiement.`,
  pt: what => `Não informamos ${what} aqui: pergunte pelo WhatsApp e confirmamos esses detalhes, com fotos, antes do pagamento.`
};
const SIZES = {
  en: "Sizes: choose a US ring size from 7 to 13 when you order.",
  fr: "Tailles : choisissez une taille de bague US de 7 à 13 à la commande.",
  pt: "Tamanhos: escolha um tamanho de anel americano (EUA) de 7 a 13 no pedido."
};
const CARE = {
  steel: {
    en: "Care: stainless steel does not tarnish; wash it with mild soapy water, dry it with a soft cloth, and keep it apart from harder rings that could scratch it.",
    fr: "Entretien : l’acier inoxydable ne ternit pas ; lavez-le à l’eau savonneuse douce, séchez-le avec un chiffon doux et rangez-le à part des bagues plus dures qui pourraient le rayer.",
    pt: "Cuidados: o aço inoxidável não escurece; lave com água e sabão neutro, seque com um pano macio e guarde longe de anéis mais duros que possam riscá-lo." },
  silver: {
    en: "Care: sterling silver darkens naturally with time; a silver polishing cloth brings back the shine. Store it dry in a pouch and take it off before swimming or using household chemicals.",
    fr: "Entretien : l’argent massif fonce naturellement avec le temps ; une chamoisine pour l’argent lui rend son éclat. Rangez-le au sec dans une pochette et retirez-le avant de nager ou d’utiliser des produits ménagers.",
    pt: "Cuidados: a prata escurece naturalmente com o tempo; uma flanela própria para prata devolve o brilho. Guarde em local seco, num saquinho, e tire antes de nadar ou de usar produtos de limpeza." },
  pewter: {
    en: "Care: pewter is a soft metal, so keep it away from hard knocks; clean it with warm soapy water and a soft cloth, and avoid abrasive polish.",
    fr: "Entretien : l’étain est un métal tendre, évitez donc les chocs ; nettoyez-le à l’eau tiède savonneuse avec un chiffon doux, sans produit abrasif.",
    pt: "Cuidados: o estanho é um metal macio, então evite batidas; limpe com água morna e sabão e um pano macio, sem polidores abrasivos." },
  goldTone: {
    en: "Care: to keep a gold tone bright, put the piece on after perfume and lotion, take it off for swimming, showering and sport, and wipe it with a soft dry cloth after wearing.",
    fr: "Entretien : pour garder l’éclat d’une finition dorée, mettez le bijou après le parfum et la crème, retirez-le pour nager, vous doucher ou faire du sport, et essuyez-le avec un chiffon doux et sec après l’avoir porté.",
    pt: "Cuidados: para manter o tom dourado, coloque a peça depois do perfume e do hidratante, tire para nadar, tomar banho e praticar esporte, e passe um pano macio e seco depois de usar." },
  tungsten: {
    en: "Tungsten cannot be resized, so measure your finger at the end of the day, when it is largest, and ask us on WhatsApp if you are between sizes. Care: tungsten carbide is highly scratch-resistant but hard and brittle, so it can crack if dropped on tile or stone; clean it with mild soapy water and a soft cloth.",
    fr: "Le tungstène ne peut pas être mis à taille : mesurez votre doigt en fin de journée, quand il est le plus large, et écrivez-nous sur WhatsApp si vous hésitez entre deux tailles. Entretien : le carbure de tungstène résiste très bien aux rayures mais il est dur et cassant, il peut se fendre en tombant sur du carrelage ou de la pierre ; nettoyez-le à l’eau savonneuse douce avec un chiffon doux.",
    pt: "O tungstênio não pode ser ajustado, então meça o dedo no fim do dia, quando está maior, e fale conosco pelo WhatsApp se estiver entre dois tamanhos. Cuidados: o carboneto de tungstênio é muito resistente a riscos, mas é duro e quebradiço e pode trincar se cair em piso ou pedra; limpe com água e sabão neutro e um pano macio." },
  candle: {
    en: "Never leave a burning candle unattended; place it on a heat-safe surface away from curtains and let it cool before you touch or clean it.",
    fr: "Ne laissez jamais une bougie allumée sans surveillance ; posez-la sur une surface résistant à la chaleur, loin des rideaux, et laissez refroidir avant de la toucher ou de la nettoyer.",
    pt: "Nunca deixe uma vela acesa sem supervisão; coloque a peça sobre uma superfície resistente ao calor, longe de cortinas, e espere esfriar antes de tocar ou limpar." }
};
const NORESIZE = {
  en: "Steel rings cannot be resized later, so measure your finger at the end of the day, when it is largest.",
  fr: "Une bague en acier ne peut pas être mise à taille ensuite : mesurez votre doigt en fin de journée, quand il est le plus large.",
  pt: "Anéis de aço não podem ser ajustados depois, então meça o dedo no fim do dia, quando está maior."
};

// ---- symbol sentences ----
const SYM = {
  sc: {
    en: "The square and compass is the builders' emblem best known from Freemasonry; we are a jewellery shop, not a lodge, with no link to any Masonic body, and the piece carries no luck or power.",
    fr: "L’équerre et le compas sont l’emblème des bâtisseurs, surtout connu par la franc-maçonnerie ; nous sommes une bijouterie, pas une loge, sans lien avec aucune obédience, et ce bijou ne porte ni chance ni pouvoir.",
    pt: "O esquadro e o compasso são o emblema dos construtores, mais conhecido pela maçonaria; somos uma joalheria, não uma loja maçônica, sem vínculo com nenhuma potência maçônica, e a peça não traz sorte nem poder." },
  blue: {
    en: "Blue lodge rings traditionally carry the square and compass, the builders' emblem best known from Freemasonry; we are a jewellery shop, not a lodge, with no link to any Masonic body.",
    fr: "Les bagues de loge bleue portent traditionnellement l’équerre et le compas, l’emblème des bâtisseurs surtout connu par la franc-maçonnerie ; nous sommes une bijouterie, pas une loge, sans lien avec aucune obédience.",
    pt: "Os anéis de loja azul trazem tradicionalmente o esquadro e o compasso, o emblema dos construtores mais conhecido pela maçonaria; somos uma joalheria, não uma loja maçônica, sem vínculo com nenhuma potência maçônica." },
  star: {
    en: "The five-pointed star has a long history, from the followers of Pythagoras in ancient Greece to later emblems such as the 'blazing star'; here it is a design, not a charm.",
    fr: "L’étoile à cinq branches a une longue histoire, des disciples de Pythagore en Grèce antique à des emblèmes plus tardifs comme l’« étoile flamboyante » ; ici, c’est un motif, pas un porte-bonheur.",
    pt: "A estrela de cinco pontas tem uma longa história, dos seguidores de Pitágoras na Grécia antiga a emblemas posteriores como a “estrela flamejante”; aqui ela é um desenho, não um amuleto." },
  pent: {
    en: "The pentagram, a five-pointed star drawn in one unbroken line, was used by the followers of Pythagoras as a sign of health, long before the 1800s gave an upside-down version darker associations.",
    fr: "Le pentagramme, étoile à cinq branches tracée d’un seul trait, servait aux disciples de Pythagore de signe de santé, bien avant que le XIXᵉ siècle n’associe sa version inversée à des idées plus sombres.",
    pt: "O pentagrama, estrela de cinco pontas desenhada num só traço, era usado pelos seguidores de Pitágoras como sinal de saúde, muito antes de o século XIX associar sua versão invertida a ideias sombrias." },
  pentacle: {
    en: "A pentacle is a five-pointed star inside a circle; the star itself goes back to ancient Greece, and only in the 1800s did an upside-down version take on darker associations.",
    fr: "Un pentacle est une étoile à cinq branches inscrite dans un cercle ; l’étoile remonte à la Grèce antique, et ce n’est qu’au XIXᵉ siècle que sa version inversée a pris un sens plus sombre.",
    pt: "Um pentáculo é uma estrela de cinco pontas dentro de um círculo; a estrela vem da Grécia antiga, e só no século XIX sua versão invertida ganhou um sentido sombrio." },
  triple: {
    en: "The triple moon shows the waxing, full and waning moon, and the pentacle beside it is a five-pointed star in a circle, a shape whose history goes back to ancient Greece.",
    fr: "La triple lune montre la lune croissante, pleine et décroissante, et le pentacle à ses côtés est une étoile à cinq branches dans un cercle, une forme dont l’histoire remonte à la Grèce antique.",
    pt: "A lua tríplice mostra a lua crescente, cheia e minguante, e o pentáculo ao lado é uma estrela de cinco pontas num círculo, forma cuja história vem da Grécia antiga." },
  mmAccent: {
    en: "The skull accents follow the memento mori tradition, Latin for 'remember that you will die': a reminder to use your time well, not an omen.",
    fr: "Les crânes suivent la tradition du memento mori, latin pour « souviens-toi que tu vas mourir » : un rappel de bien employer son temps, pas un mauvais présage.",
    pt: "As caveiras seguem a tradição do memento mori, latim para “lembra-te de que vais morrer”: um lembrete para aproveitar bem o tempo, não um mau presságio." },
  mm: {
    en: "The skull is the classic memento mori image, a reminder that life is short; it is worn for reflection and brings neither good nor bad luck.",
    fr: "Le crâne est l’image classique du memento mori, rappel que la vie est courte ; on le porte pour réfléchir, il n’apporte ni chance ni malchance.",
    pt: "A caveira é a imagem clássica do memento mori, lembrete de que a vida é curta; é usada para reflexão e não traz sorte nem azar." },
  eye: {
    en: "Eyes have been worn as symbols for thousands of years; our Archive story explains the best-known, the Eye of Providence, and how it differs from the blue evil-eye bead. The piece brings no luck or protection.",
    fr: "L’œil est porté comme symbole depuis des millénaires ; notre récit des Archives explique le plus célèbre, l’Œil de la Providence, et ce qui le distingue de la perle bleue contre le mauvais œil. Le bijou n’apporte ni chance ni protection.",
    pt: "O olho é usado como símbolo há milhares de anos; nossa história do Arquivo explica o mais conhecido, o Olho da Providência, e como ele difere do olho grego azul. A peça não traz sorte nem proteção." },
  eyeTri: {
    en: "The eye in a triangle is the Eye of Providence, a Christian image of divine watchfulness later used on the Great Seal of the United States; it is not the evil eye.",
    fr: "L’œil dans un triangle est l’Œil de la Providence, image chrétienne de la vigilance divine reprise plus tard sur le Grand Sceau des États-Unis ; ce n’est pas le mauvais œil.",
    pt: "O olho dentro de um triângulo é o Olho da Providência, imagem cristã da vigilância divina usada depois no Grande Selo dos Estados Unidos; não é o olho grego." },
  eyePyr: {
    en: "The eye above a pyramid comes from the reverse of the Great Seal of the United States (1782), where Charles Thomson's notes say the eye stands for Providence; the seal was not a Masonic design.",
    fr: "L’œil au-dessus d’une pyramide vient du revers du Grand Sceau des États-Unis (1782), où les notes de Charles Thomson font de l’œil la Providence ; ce sceau n’était pas un dessin maçonnique.",
    pt: "O olho sobre a pirâmide vem do reverso do Grande Selo dos Estados Unidos (1782), em que as notas de Charles Thomson dizem que o olho representa a Providência; o selo não foi um desenho maçônico." },
  glass: {
    en: "Glass eye charms belong to a large family of eye symbols; our Archive story explains how the blue nazar bead differs from the Eye of Providence. No charm brings luck or protection.",
    fr: "Les yeux en verre appartiennent à une grande famille de symboles ; notre récit des Archives explique la différence entre la perle bleue nazar et l’Œil de la Providence. Aucun porte-bonheur n’apporte chance ou protection.",
    pt: "Os olhos de vidro fazem parte de uma grande família de símbolos; nossa história do Arquivo explica a diferença entre o olho grego (nazar) e o Olho da Providência. Nenhum amuleto traz sorte ou proteção." },
  ouro: {
    en: "The ouroboros, the serpent swallowing its own tail, goes back at least to the tomb of Tutankhamun and became an emblem of endless cycles for Greek alchemists.",
    fr: "L’ouroboros, le serpent qui avale sa queue, remonte au moins au tombeau de Toutânkhamon et devint pour les alchimistes grecs l’emblème des cycles sans fin.",
    pt: "O ouroboros, a serpente que engole a própria cauda, remonta pelo menos ao túmulo de Tutancâmon e virou para os alquimistas gregos o emblema dos ciclos sem fim." },
  templar: {
    en: "The shield and cross recall the Knights Templar, the medieval military order founded around 1119 and dissolved in 1312; we have no link to any modern Templar or chivalric organisation.",
    fr: "Le bouclier et la croix évoquent les Templiers, ordre militaire médiéval fondé vers 1119 et dissous en 1312 ; nous n’avons aucun lien avec une organisation templière ou chevaleresque moderne.",
    pt: "O escudo e a cruz lembram os Cavaleiros Templários, ordem militar medieval fundada por volta de 1119 e dissolvida em 1312; não temos vínculo com nenhuma organização templária ou de cavalaria moderna." },
  sg: {
    en: "Regular shapes such as the hexagon and the circle have guided builders of temples, cathedrals and mosques for centuries; our Archive story separates that real history from modern claims.",
    fr: "Des formes régulières comme l’hexagone et le cercle guident depuis des siècles les bâtisseurs de temples, de cathédrales et de mosquées ; notre récit des Archives distingue cette histoire réelle des affirmations modernes.",
    pt: "Formas regulares como o hexágono e o círculo orientam há séculos os construtores de templos, catedrais e mesquitas; nossa história do Arquivo separa essa história real das afirmações modernas." }
};

const D = (en, fr, pt, symbol) => ({ en: [en, symbol && SYM[symbol].en], fr: [fr, symbol && SYM[symbol].fr], pt: [pt, symbol && SYM[symbol].pt] });
// Parts are joined into one paragraph; the care advice starts a new paragraph.
const L3 = (...parts) => ["en", "fr", "pt"].map(lg => parts.map(p => typeof p === "string" ? p : p[lg]).filter(Boolean).join(" ").replace(/ (Care: |Entretien : |Cuidados: )/, "\n\n$1"));
const X = (parts, symbol) => { const [en, fr, pt] = L3(...parts); return D(en, fr, pt, symbol); };
const T = (en, fr, pt) => ({ en, fr, pt });

module.exports = {
  // ---------- RINGS ----------
  "square-and-compass-steel-signet": X([
    T("Material: stainless steel, with the square and compass on the signet face.", "Matière : acier inoxydable, avec l’équerre et le compas sur le plateau de la chevalière.", "Material: aço inoxidável, com o esquadro e o compasso na face do sinete."),
    SIZES, NORESIZE, CARE.steel], "sc"),
  "square-and-compass-band-10mm": X([
    T("Material: stainless steel. Size: a flat band 10mm wide, about 7 grams, with the square and compass set into the face.", "Matière : acier inoxydable. Dimensions : un anneau plat de 10 mm de large, environ 7 grammes, avec l’équerre et le compas sur le dessus.", "Material: aço inoxidável. Medidas: aliança reta de 10 mm de largura, cerca de 7 gramas, com o esquadro e o compasso na face."),
    SIZES,
    T("A wide band sits more snugly than a thin one and steel cannot be resized later, so if you are between sizes, ask us on WhatsApp before ordering.", "Un anneau large serre davantage qu’un anneau fin et l’acier ne se met pas à taille : si vous hésitez entre deux tailles, demandez-nous conseil sur WhatsApp avant de commander.", "Uma aliança larga fica mais justa que uma fina e o aço não pode ser ajustado: se estiver entre dois tamanhos, fale conosco pelo WhatsApp antes de pedir."),
    CARE.steel], "sc"),
  "blazing-star-steel-ring": X([
    T("Material: steel with a gold-tone finish. Design: a five-pointed star in coloured enamel at the centre, ringed with sparkling crystals.", "Matière : acier à finition dorée. Motif : une étoile à cinq branches en émail coloré au centre, entourée de cristaux.", "Material: aço com acabamento dourado. Desenho: uma estrela de cinco pontas em esmalte colorido no centro, cercada de cristais."),
    SIZES,
    T("Care: keep it away from perfume, lotion and chlorinated water to protect the gold tone and the enamel, take it off for sport or heavy work so the crystals are not knocked, and wipe it with a soft dry cloth.", "Entretien : tenez-la à l’écart du parfum, des crèmes et de l’eau chlorée pour protéger la dorure et l’émail, retirez-la pour le sport ou les travaux manuels afin de ne pas heurter les cristaux, et essuyez-la avec un chiffon doux et sec.", "Cuidados: mantenha longe de perfume, cremes e água com cloro para proteger o dourado e o esmalte, tire para esporte ou trabalho pesado para não bater os cristais e limpe com um pano macio e seco.")], "star"),
  "black-shield-two-tone-ring": X([
    T("Material: steel with black enamel. Design: two-tone, a black enamel shield framed in steel with a polished silver-colour square and compass at the centre.", "Matière : acier et émail noir. Motif : bicolore, un bouclier en émail noir serti d’acier, avec une équerre et un compas argentés et polis au centre.", "Material: aço com esmalte preto. Desenho: bicolor, um escudo de esmalte preto emoldurado em aço, com esquadro e compasso prateados e polidos no centro."),
    SIZES, NORESIZE,
    T("Care: avoid knocks against hard surfaces, which can chip enamel, and clean it with mild soapy water and a soft cloth rather than metal polish, which can dull the black.", "Entretien : évitez les chocs contre les surfaces dures, qui peuvent écailler l’émail, et nettoyez-la à l’eau savonneuse douce avec un chiffon doux plutôt qu’avec un produit pour métaux, qui ternirait le noir.", "Cuidados: evite batidas em superfícies duras, que podem lascar o esmalte, e limpe com água e sabão neutro e um pano macio em vez de polidor de metal, que pode opacar o preto.")], "sc"),
  "bronze-emblem-ring": X([
    T("Material: solid bronze, with a cast emblem on the face. Finish: bronze darkens gently as it is worn, which gives the ring its vintage look; bronze can also leave a light green mark on some skin, which washes off.", "Matière : bronze massif, avec un emblème moulé sur le dessus. Finition : le bronze fonce doucement au fil du port, ce qui donne à la bague son aspect vintage ; il peut aussi laisser une légère marque verte sur certaines peaux, qui part à l’eau.", "Material: bronze maciço, com emblema fundido na face. Acabamento: o bronze escurece aos poucos com o uso, o que dá ao anel o ar vintage; ele também pode deixar uma leve marca verde em algumas peles, que sai com água."),
    SIZES,
    T("Care: keep it dry and wipe it with a soft cloth; polish it with a metal cloth to keep the warm colour longer, or let it age naturally.", "Entretien : gardez-la au sec et essuyez-la avec un chiffon doux ; polissez-la avec un chiffon pour métaux pour garder sa couleur chaude, ou laissez-la vieillir naturellement.", "Cuidados: mantenha seco e passe um pano macio; use uma flanela para metais para conservar a cor quente por mais tempo, ou deixe envelhecer naturalmente.")]),
  "enamel-and-crystal-nugget-ring": X([
    T("Design: a bold nugget texture with enamel inlay and cubic zirconia accents.", "Motif : une texture pépite affirmée, avec incrustations d’émail et zircons.", "Desenho: textura de pepita marcante, com esmalte incrustado e detalhes em zircônia."),
    SIZES, T(ASK.en("metal or exact weight"), ASK.fr("le métal ni le poids exact"), ASK.pt("o metal nem o peso exato")),
    T("Care: take it off for sport, cleaning and heavy work so the stones and enamel are not knocked, keep it away from perfume and lotions, and store it on its own in a soft pouch.", "Entretien : retirez-la pour le sport, le ménage et les travaux manuels afin de protéger les pierres et l’émail, tenez-la à l’écart du parfum et des crèmes, et rangez-la seule dans une pochette douce.", "Cuidados: tire para esporte, limpeza e trabalho pesado para não bater as pedras e o esmalte, mantenha longe de perfume e cremes e guarde sozinho num saquinho macio.")]),
  "sterling-square-and-compass-signet": X([
    T("Material: solid sterling silver, engraved with the square and compass on the signet face; the darker tone that settles in the engraving helps the emblem stand out.", "Matière : argent massif, gravé de l’équerre et du compas sur le plateau ; la patine plus sombre qui se dépose dans la gravure fait ressortir l’emblème.", "Material: prata de lei maciça, gravada com o esquadro e o compasso na face do sinete; o tom mais escuro que se forma na gravação destaca o emblema."),
    SIZES, CARE.silver], "sc"),
  "sterling-emblem-ring-medium": X([
    T("Material: solid sterling silver in a medium profile, with a bold emblem on the face.", "Matière : argent massif au profil moyen, avec un emblème affirmé sur le dessus.", "Material: prata de lei maciça em perfil médio, com um emblema marcante na face."),
    SIZES, T(ASK.en("exact dimensions or weight"), ASK.fr("les dimensions ni le poids exacts"), ASK.pt("as medidas nem o peso exatos")),
    CARE.silver]),
  "pewter-emblem-ring": X([
    T("Material: lead-free pewter, hand-finished with an antique look; a heavier ring on the hand.", "Matière : étain sans plomb, fini à la main avec un aspect ancien ; une bague qui a du poids au doigt.", "Material: estanho sem chumbo, acabado à mão com aparência antiga; um anel com peso no dedo."),
    SIZES,
    T("Pewter is soft, so it should not be resized or bent.", "L’étain est tendre : il ne faut pas le mettre à taille ni le tordre.", "O estanho é macio: não deve ser ajustado nem dobrado."),
    T("Care: keep it away from hard knocks; clean it with warm soapy water and a soft cloth, and avoid abrasive polish, which removes the antique finish.", "Entretien : évitez les chocs ; nettoyez-la à l’eau tiède savonneuse avec un chiffon doux, sans produit abrasif qui enlèverait la patine.", "Cuidados: evite batidas; limpe com água morna e sabão e um pano macio, sem polidor abrasivo, que remove o acabamento antigo.")]),
  "memento-mori-inlay-signet": X([
    T("Material: 316L surgical stainless steel. Design: a signet with an emblem inlay on the face and a skull on each shoulder.", "Matière : acier inoxydable chirurgical 316L. Motif : une chevalière avec un emblème incrusté sur le plateau et un crâne de chaque côté.", "Material: aço inoxidável cirúrgico 316L. Desenho: um sinete com emblema incrustado na face e uma caveira em cada lateral."),
    SIZES, NORESIZE,
    T("Care: 316L steel resists tarnish and everyday water; clean it with mild soapy water and a soft brush to reach the detail of the skulls, then dry it well.", "Entretien : l’acier 316L résiste au ternissement et à l’eau du quotidien ; nettoyez-le à l’eau savonneuse douce avec une brosse souple pour les détails des crânes, puis séchez bien.", "Cuidados: o aço 316L resiste ao escurecimento e à água do dia a dia; limpe com água e sabão neutro e uma escova macia para os detalhes das caveiras e seque bem.")], "mmAccent"),
  "emblem-skull-steel-ring": X([
    T("Material: stainless steel with a dark, gothic finish. Design: a carved skull paired with a classic emblem.", "Matière : acier inoxydable à finition sombre, gothique. Motif : un crâne sculpté associé à un emblème classique.", "Material: aço inoxidável com acabamento escuro, gótico. Desenho: uma caveira esculpida com um emblema clássico."),
    SIZES, NORESIZE,
    T("Care: stainless steel does not tarnish; wash it with mild soapy water, using a soft brush for the carved detail, dry it well, and avoid abrasive polish so the dark finish stays even.", "Entretien : l’acier inoxydable ne ternit pas ; lavez-le à l’eau savonneuse douce avec une brosse souple pour les reliefs, séchez bien et évitez les produits abrasifs pour garder une finition sombre régulière.", "Cuidados: o aço inoxidável não escurece; lave com água e sabão neutro, usando uma escova macia nos relevos, seque bem e evite polidores abrasivos para manter o acabamento escuro uniforme.")], "mm"),
  "gilded-dome-ring": X([
    T("Design: a smooth gold-tone dome with a quiet emblem on top.", "Motif : un dôme lisse à finition dorée avec un emblème discret.", "Desenho: um domo liso dourado com um emblema discreto."),
    SIZES, T(ASK.en("base metal or weight"), ASK.fr("le métal de base ni le poids"), ASK.pt("o metal base nem o peso")),
    CARE.goldTone]),
  "gateway-tungsten-band-8mm": X([
    T("Material: tungsten carbide. Size: an 8mm band with an engraved gateway symbol.", "Matière : carbure de tungstène. Dimensions : un anneau de 8 mm gravé d’un symbole de portail.", "Material: carboneto de tungstênio. Medidas: aliança de 8 mm gravada com um símbolo de portal."),
    SIZES, CARE.tungsten]),
  "obsidian-tungsten-dome-ring": X([
    T("Material: tungsten with a brushed black finish. Size: 8mm wide, with a domed profile and an engraved emblem.", "Matière : tungstène à finition noire brossée. Dimensions : 8 mm de large, profil bombé et emblème gravé.", "Material: tungstênio com acabamento preto escovado. Medidas: 8 mm de largura, perfil abaulado e emblema gravado."),
    SIZES, CARE.tungsten]),
  "retro-emblem-steel-ring": X([
    T("Material: stainless steel with an antiqued finish, in a vintage style.", "Matière : acier inoxydable à finition vieillie, de style vintage.", "Material: aço inoxidável com acabamento envelhecido, em estilo vintage."),
    SIZES, NORESIZE,
    T("If you are unsure of your size, ask us on WhatsApp before ordering and we will help you measure.", "Si vous n’êtes pas sûr de votre taille, écrivez-nous sur WhatsApp avant de commander et nous vous aiderons à la mesurer.", "Se não tiver certeza do tamanho, fale conosco pelo WhatsApp antes de pedir e ajudamos você a medir."),
    T("Care: stainless steel does not tarnish; wash it with mild soapy water and dry it well, and avoid metal polish and abrasive cloths, which can lift the darker antiqued tone from the recesses.", "Entretien : l’acier inoxydable ne ternit pas ; lavez-le à l’eau savonneuse douce et séchez bien, sans produit pour métaux ni chiffon abrasif qui effaceraient la patine sombre des creux.", "Cuidados: o aço inoxidável não escurece; lave com água e sabão neutro e seque bem, sem polidor de metal nem pano abrasivo, que tiram o tom envelhecido dos relevos.")]),
  "custom-blue-lodge-ring": X([
    T("Made to order: you choose the stone and the side panels, and the price depends on those options, from $259. Tell us on WhatsApp the stone, the side panels and your ring size, and we will confirm the options and the total before you pay.", "Fabriquée sur commande : vous choisissez la pierre et les côtés, et le prix dépend de ces options, à partir de 259 $. Indiquez-nous sur WhatsApp la pierre, les côtés et votre taille de bague, et nous vous confirmerons les options et le total avant paiement.", "Feito sob encomenda: você escolhe a pedra e as laterais, e o preço depende dessas opções, a partir de US$ 259. Diga pelo WhatsApp a pedra, as laterais e o tamanho do anel, e confirmamos as opções e o total antes do pagamento."),
    T("Care: clean the stone and panels with mild soapy water and a soft brush, and dry the ring well.", "Entretien : nettoyez la pierre et les côtés à l’eau savonneuse douce avec une brosse souple, puis séchez bien la bague.", "Cuidados: limpe a pedra e as laterais com água e sabão neutro e uma escova macia, e seque bem o anel.")], "blue"),

  // ---------- PENDANTS & TALISMANS ----------
  "witches-knot-and-quartz-pendant": X([
    T("Materials: a metal witches' knot set on a clear quartz disc 20mm across, hung on a stainless steel chain.", "Matières : un nœud de sorcière en métal posé sur un disque de quartz clair de 20 mm, sur une chaîne en acier inoxydable.", "Materiais: um nó de bruxa de metal sobre um disco de quartzo transparente de 20 mm, numa corrente de aço inoxidável."),
    T(ASK.en("chain length"), ASK.fr("la longueur de la chaîne"), ASK.pt("o comprimento da corrente")),
    T("Care: quartz is a hard natural stone, so store the pendant apart from other jewellery it could scratch; clean it with a soft damp cloth and keep it away from harsh cleaners and hard knocks.", "Entretien : le quartz est une pierre naturelle dure, rangez donc le pendentif à part des bijoux qu’il pourrait rayer ; nettoyez-le avec un chiffon doux humide, à l’abri des produits agressifs et des chocs.", "Cuidados: o quartzo é uma pedra natural dura, então guarde o pingente longe de outras joias que ele possa riscar; limpe com um pano macio úmido e evite produtos agressivos e batidas.")]),
  "sterling-witches-knot-pendant": X([
    T("Material: 925 sterling silver with rhodium plating, set with cubic zirconia; the rhodium gives a bright white shine and helps slow tarnish.", "Matière : argent 925 rhodié, serti de zircons ; le rhodium donne un éclat blanc et ralentit le ternissement.", "Material: prata 925 com banho de ródio, cravejada de zircônias; o ródio dá um brilho branco e retarda o escurecimento."),
    T(ASK.en("pendant size or chain"), ASK.fr("la taille du pendentif ni la chaîne"), ASK.pt("o tamanho do pingente nem a corrente")),
    T("Care: clean it with a soft dry cloth rather than silver polish, which can wear the plating away over time; keep it away from perfume, chlorine and harsh cleaners, and store it in a pouch so the stones are not knocked.", "Entretien : nettoyez-le avec un chiffon doux et sec plutôt qu’avec un produit pour l’argent, qui userait le rhodiage ; évitez parfum, chlore et produits agressifs, et rangez-le dans une pochette pour protéger les pierres.", "Cuidados: limpe com um pano macio e seco em vez de polidor de prata, que desgasta o banho com o tempo; evite perfume, cloro e produtos agressivos e guarde num saquinho para proteger as pedras.")]),
  "talisman-of-good-fortune": X([
    T("Material: pewter. Design: based on traditional good-fortune talisman designs.", "Matière : étain. Motif : inspiré des talismans traditionnels de bonne fortune.", "Material: estanho. Desenho: inspirado nos talismãs tradicionais de boa sorte."),
    T(ASK.en("size or what it hangs on"), ASK.fr("la taille ni le cordon ou la chaîne"), ASK.pt("o tamanho nem o cordão ou a corrente")),
    CARE.pewter,
    T("Like every piece in the shop, it is sold as a design with a history, not as a source of luck.", "Comme toutes nos pièces, il est vendu comme un motif chargé d’histoire, pas comme une source de chance.", "Como todas as nossas peças, é vendido como um desenho com história, não como fonte de sorte.")]),
  "lunar-pentacle-pendant": X([
    T("Design: a lunar motif paired with a pentacle, inspired by the historic Seals of Solomon, the pentacles drawn in the Key of Solomon and other old manuscripts.", "Motif : un croissant de lune associé à un pentacle, inspiré des Sceaux de Salomon historiques, les pentacles dessinés dans la Clavicule de Salomon et d’autres manuscrits anciens.", "Desenho: um motivo lunar com um pentáculo, inspirado nos históricos Selos de Salomão, os pentáculos desenhados na Clavícula de Salomão e em outros manuscritos antigos."),
    T(ASK.en("metal, size or chain"), ASK.fr("le métal, la taille ni la chaîne"), ASK.pt("o metal, o tamanho nem a corrente")),
    T("Care: wipe it with a soft dry cloth after wearing and store it on its own so the detail is not scratched.", "Entretien : essuyez-le avec un chiffon doux et sec après l’avoir porté et rangez-le seul pour ne pas rayer les détails.", "Cuidados: passe um pano macio e seco depois de usar e guarde separado para não riscar os detalhes.")], "pentacle"),
  "moon-cat-pendant": X([
    T("Design: a cat sitting before a moon etched with symbols, in a gothic style. Chain: adjustable, so the pendant can sit higher or lower.", "Motif : un chat devant une lune gravée de symboles, de style gothique. Chaîne : réglable, pour porter le pendentif plus haut ou plus bas.", "Desenho: um gato diante de uma lua gravada com símbolos, em estilo gótico. Corrente: ajustável, para usar o pingente mais alto ou mais baixo."),
    T(ASK.en("metal or pendant size"), ASK.fr("le métal ni la taille du pendentif"), ASK.pt("o metal nem o tamanho do pingente")),
    T("Care: wipe it with a soft dry cloth after wearing, keep it away from perfume and water, and store it flat so the chain does not tangle.", "Entretien : essuyez-le avec un chiffon doux et sec après l’avoir porté, tenez-le à l’écart du parfum et de l’eau, et rangez-le à plat pour que la chaîne ne s’emmêle pas.", "Cuidados: passe um pano macio e seco depois de usar, mantenha longe de perfume e água e guarde esticado para a corrente não embolar.")]),
  "protection-charm-set-of-6": X([
    T("Set: six small charms with a 19cm cord, easy to give one by one, hang up or carry.", "Lot : six petites amulettes avec un cordon de 19 cm, faciles à offrir une à une, à suspendre ou à emporter.", "Conjunto: seis pequenos amuletos com cordão de 19 cm, fáceis de dar um a um, pendurar ou levar."),
    T(ASK.en("charm material or size"), ASK.fr("la matière ni la taille des amulettes"), ASK.pt("o material nem o tamanho dos amuletos")),
    T("Care: keep the cord dry and away from flame. 'Protection' names the traditional design, not a promise: the charms bring no luck or power.", "Entretien : gardez le cordon au sec et loin des flammes. « Protection » désigne le motif traditionnel, pas une promesse : ces amulettes n’apportent ni chance ni pouvoir.", "Cuidados: mantenha o cordão seco e longe do fogo. “Proteção” é o nome do desenho tradicional, não uma promessa: os amuletos não trazem sorte nem poder.")]),
  "talisman-for-protection": X([
    T("Material: lead-free pewter, on a cord. Design: based on classic protection talisman designs.", "Matière : étain sans plomb, sur un cordon. Motif : inspiré des talismans de protection classiques.", "Material: estanho sem chumbo, num cordão. Desenho: inspirado nos talismãs clássicos de proteção."),
    T(ASK.en("size or cord length"), ASK.fr("la taille ni la longueur du cordon"), ASK.pt("o tamanho nem o comprimento do cordão")),
    CARE.pewter,
    T("'Protection' names the traditional design, not a promise: the amulet brings no luck or power.", "« Protection » désigne le motif traditionnel, pas une promesse : l’amulette n’apporte ni chance ni pouvoir.", "“Proteção” é o nome do desenho tradicional, não uma promessa: o amuleto não traz sorte nem poder.")]),
  "interwoven-pentagram-pendant": X([
    T("Material: polished pewter. Design: a small pentagram whose lines weave over and under each other.", "Matière : étain poli. Motif : un petit pentagramme aux lignes entrelacées, qui passent les unes sur les autres.", "Material: estanho polido. Desenho: um pequeno pentagrama com linhas entrelaçadas, que passam umas sobre as outras."),
    T(ASK.en("size or chain"), ASK.fr("la taille ni la chaîne"), ASK.pt("o tamanho nem a corrente")),
    CARE.pewter], "pent"),
  "talisman-of-love": X([
    T("Material: pewter. Design: based on Kabbalistic designs associated with love.", "Matière : étain. Motif : inspiré de dessins kabbalistiques associés à l’amour.", "Material: estanho. Desenho: inspirado em desenhos cabalísticos associados ao amor."),
    T(ASK.en("size or what it hangs on"), ASK.fr("la taille ni le cordon ou la chaîne"), ASK.pt("o tamanho nem o cordão ou a corrente")),
    CARE.pewter,
    T("It is sold as a design with a history, not as a promise of love or luck.", "Il est vendu comme un motif chargé d’histoire, pas comme une promesse d’amour ou de chance.", "É vendido como um desenho com história, não como promessa de amor ou sorte.")]),
  "pentacle-pendant": X([
    T("Material: pewter, on a black cord. Design: the classic pentacle, a five-pointed star inside a circle.", "Matière : étain, sur un cordon noir. Motif : le pentacle classique, une étoile à cinq branches dans un cercle.", "Material: estanho, num cordão preto. Desenho: o pentáculo clássico, uma estrela de cinco pontas dentro de um círculo."),
    T(ASK.en("diameter or cord length"), ASK.fr("le diamètre ni la longueur du cordon"), ASK.pt("o diâmetro nem o comprimento do cordão")),
    CARE.pewter], "pent"),
  "onyx-bat-pentagram-pendant": X([
    T("Materials: 925 sterling silver bat wings around a black onyx pentagram. Size: 3.5cm including the bail. Finish: tarnish-resistant.", "Matières : ailes de chauve-souris en argent 925 autour d’un pentagramme en onyx noir. Dimensions : 3,5 cm bélière comprise. Finition : résistante au ternissement.", "Materiais: asas de morcego em prata 925 em volta de um pentagrama de ônix preto. Medidas: 3,5 cm com o pino. Acabamento: resistente ao escurecimento."),
    T(ASK.en("chain"), ASK.fr("la chaîne"), ASK.pt("a corrente")),
    T("Care: onyx is a natural stone, so avoid hard knocks and harsh cleaners; wipe the silver with a soft polishing cloth, working around the stone, and store it in a dry pouch.", "Entretien : l’onyx est une pierre naturelle, évitez les chocs et les produits agressifs ; frottez l’argent avec une chamoisine en contournant la pierre et rangez-le dans une pochette sèche.", "Cuidados: o ônix é uma pedra natural, então evite batidas e produtos agressivos; limpe a prata com uma flanela macia, contornando a pedra, e guarde num saquinho seco.")], "pent"),

  // ---------- ALL-SEEING EYE ----------
  "eye-and-ouroboros-pendant": X([
    T("Design: handmade, with a watchful eye set inside an ouroboros, the serpent that swallows its own tail.", "Motif : fait main, un œil attentif au centre d’un ouroboros, le serpent qui avale sa propre queue.", "Desenho: feito à mão, com um olho atento dentro de um ouroboros, a serpente que engole a própria cauda."),
    T(ASK.en("metal, size or chain"), ASK.fr("le métal, la taille ni la chaîne"), ASK.pt("o metal, o tamanho nem a corrente")),
    T("Care: wipe it with a soft dry cloth after wearing, keep it away from perfume and water, and store it in its own pouch.", "Entretien : essuyez-le avec un chiffon doux et sec après l’avoir porté, tenez-le à l’écart du parfum et de l’eau, et rangez-le dans sa propre pochette.", "Cuidados: passe um pano macio e seco depois de usar, mantenha longe de perfume e água e guarde num saquinho só para ele.")], "ouro"),
  "copper-and-opalite-eye-necklace": X([
    T("Materials: an eye electroformed in copper and set with opalite, on a gunmetal chain 22 inches (about 56cm) long. Opalite is a man-made glass with a milky glow, not a natural opal.", "Matières : un œil en cuivre électroformé serti d’opalite, sur une chaîne couleur gunmetal de 22 pouces (environ 56 cm). L’opalite est un verre fabriqué aux reflets laiteux, pas une opale naturelle.", "Materiais: um olho de cobre eletroformado com opalita, numa corrente grafite de 22 polegadas (cerca de 56 cm). A opalita é um vidro fabricado de brilho leitoso, não uma opala natural."),
    T("Care: copper darkens naturally with time and can leave a light green mark on some skin; a soft polishing cloth brightens it. Keep the necklace dry and take it off for swimming and showering.", "Entretien : le cuivre fonce naturellement avec le temps et peut laisser une légère marque verte sur certaines peaux ; un chiffon à polir lui redonne de l’éclat. Gardez le collier au sec et retirez-le pour nager et vous doucher.", "Cuidados: o cobre escurece naturalmente com o tempo e pode deixar uma leve marca verde em algumas peles; uma flanela de polimento devolve o brilho. Mantenha o colar seco e tire para nadar e tomar banho.")], "eye"),
  "oracle-eye-charm-necklace": X([
    T("Material: wood coated in gold leaf, which keeps the charm very light.", "Matière : bois recouvert de feuille d’or, ce qui rend la breloque très légère.", "Material: madeira revestida de folha de ouro, o que deixa o pingente muito leve."),
    T(ASK.en("chain length or charm size"), ASK.fr("la longueur de la chaîne ni la taille de la breloque"), ASK.pt("o comprimento da corrente nem o tamanho do pingente")),
    T("Care: wood and gold leaf do not like water, so take it off before washing, showering or swimming, keep it away from perfume, and wipe it gently with a dry cloth.", "Entretien : le bois et la feuille d’or craignent l’eau : retirez-le avant de vous laver, de vous doucher ou de nager, évitez le parfum et essuyez-le délicatement avec un chiffon sec.", "Cuidados: madeira e folha de ouro não combinam com água, então tire antes de lavar as mãos, tomar banho ou nadar, evite perfume e limpe com delicadeza com um pano seco.")], "eye"),
  "gold-tone-eye-necklace": X([
    T("Finish: a gold-tone eye pendant on a fine chain.", "Finition : un pendentif œil doré sur une chaîne fine.", "Acabamento: pingente de olho dourado numa corrente fina."),
    T(ASK.en("base metal, pendant size or chain length"), ASK.fr("le métal de base, la taille du pendentif ni la longueur de la chaîne"), ASK.pt("o metal base, o tamanho do pingente nem o comprimento da corrente")),
    CARE.goldTone], "eye"),
  "dainty-eye-of-providence-charm": X([
    T("Design: an eye inside a triangle in micro-pavé, many tiny stones set close together. Size: tiny, made to hang on a necklace or bracelet you already wear, alongside other charms.", "Motif : un œil dans un triangle en micro-pavé, de minuscules pierres serties côte à côte. Taille : minuscule, à accrocher à un collier ou un bracelet que vous portez déjà, avec d’autres breloques.", "Desenho: um olho dentro de um triângulo em micropavê, muitas pedrinhas cravadas lado a lado. Tamanho: bem pequeno, para pendurar num colar ou pulseira que você já usa, junto de outros pingentes."),
    T(ASK.en("metal or exact size"), ASK.fr("le métal ni la taille exacte"), ASK.pt("o metal nem o tamanho exato")),
    T("Care: micro-pavé stones are small, so avoid knocks, ultrasonic cleaners and harsh chemicals; clean it with a soft dry brush or cloth.", "Entretien : les pierres du micro-pavé sont petites, évitez donc les chocs, les nettoyeurs à ultrasons et les produits agressifs ; nettoyez-le avec une brosse ou un chiffon doux et sec.", "Cuidados: as pedras do micropavê são pequenas, então evite batidas, limpadores ultrassônicos e produtos agressivos; limpe com uma escova ou pano macio e seco.")], "eyeTri"),
  "all-seeing-eye-amulet": X([
    T("Material: pewter. Design: the eye within the pyramid.", "Matière : étain. Motif : l’œil dans la pyramide.", "Material: estanho. Desenho: o olho dentro da pirâmide."),
    T(ASK.en("size or what it hangs on"), ASK.fr("la taille ni le cordon ou la chaîne"), ASK.pt("o tamanho nem o cordão ou a corrente")),
    CARE.pewter], "eyePyr"),
  "sterling-eye-pendant": X([
    T("Material: sterling silver.", "Matière : argent massif.", "Material: prata de lei."),
    T(ASK.en("pendant size or chain length"), ASK.fr("la taille du pendentif ni la longueur de la chaîne"), ASK.pt("o tamanho do pingente nem o comprimento da corrente")),
    CARE.silver], "eye"),
  "glass-eye-charm": X([
    T("Material: glass. Use: made to hang in a car, in a doorway or on a bag.", "Matière : verre. Usage : à suspendre dans une voiture, à une porte ou à un sac.", "Material: vidro. Uso: para pendurar no carro, numa porta ou na bolsa."),
    T(ASK.en("size or hanger"), ASK.fr("la taille ni l’attache"), ASK.pt("o tamanho nem a alça")),
    T("Care: glass can break if dropped or knocked, so hang it where it will not swing against hard surfaces; in a car, make sure it does not block your view. Clean it with a soft damp cloth.", "Entretien : le verre peut casser s’il tombe ou se heurte ; suspendez-le là où il ne balancera pas contre une surface dure et, en voiture, veillez à ce qu’il ne gêne pas la vue. Nettoyez-le avec un chiffon doux humide.", "Cuidados: o vidro pode quebrar se cair ou bater, então pendure onde não balance contra superfícies duras; no carro, verifique se não atrapalha a visão. Limpe com um pano macio úmido.")], "glass"),
  "eye-necklace-gift-card": X([
    T("Material: stainless steel with a gold-tone finish. Presentation: the necklace comes on a greeting card, ready to give.", "Matière : acier inoxydable à finition dorée. Présentation : le collier est présenté sur une carte de vœux, prêt à offrir.", "Material: aço inoxidável com acabamento dourado. Apresentação: o colar vem num cartão de presente, pronto para dar."),
    T(ASK.en("chain length or pendant size"), ASK.fr("la longueur de la chaîne ni la taille du pendentif"), ASK.pt("o comprimento da corrente nem o tamanho do pingente")),
    T("Care: stainless steel resists tarnish; to keep the gold tone bright, avoid perfume, chlorine and abrasive cloths, and wipe it dry after wearing.", "Entretien : l’acier inoxydable résiste au ternissement ; pour garder la dorure, évitez parfum, chlore et chiffons abrasifs, et essuyez-le après l’avoir porté.", "Cuidados: o aço inoxidável resiste ao escurecimento; para manter o dourado, evite perfume, cloro e panos abrasivos e seque depois de usar.")], "eye"),

  // ---------- MEN'S ACCESSORIES ----------
  "square-and-compass-tie-chain": X([
    T("Materials: a gold-plated chain with a square and compass in gold tone and blue. Made in the USA. How to wear it: the bar clips to the shirt placket behind the tie, with the chain showing across the front of the tie.", "Matières : une chaîne plaquée or avec une équerre et un compas dorés et bleus. Fabriquée aux États-Unis. Comment la porter : la barrette se fixe sur la patte de boutonnage de la chemise, derrière la cravate, et la chaîne apparaît devant la cravate.", "Materiais: corrente folheada a ouro com esquadro e compasso em dourado e azul. Fabricada nos EUA. Como usar: a presilha prende na carcela da camisa, atrás da gravata, e a corrente aparece na frente da gravata."),
    T("Care: wipe it with a soft dry cloth after wearing, keep it away from perfume and water, and store it flat in a pouch.", "Entretien : essuyez-la avec un chiffon doux et sec après l’avoir portée, tenez-la à l’écart du parfum et de l’eau, et rangez-la à plat dans une pochette.", "Cuidados: passe um pano macio e seco depois de usar, mantenha longe de perfume e água e guarde esticada num saquinho.")], "sc"),
  "black-enamel-emblem-cufflinks": X([
    T("Design: cushion-shaped faces in black enamel with an emblem. Presentation: supplied in a gift box, with a two-year quality guarantee. They are worn with French (double) cuffs or any shirt with cufflink holes.", "Motif : faces en forme de coussin en émail noir avec un emblème. Présentation : en coffret cadeau, avec une garantie qualité de deux ans. Elles se portent avec des poignets mousquetaires ou toute chemise à boutons de manchette.", "Desenho: faces em formato de almofada em esmalte preto com um emblema. Apresentação: em caixa de presente, com garantia de qualidade de dois anos. Usadas com punhos duplos ou qualquer camisa para abotoaduras."),
    T("Care: avoid knocks, which can chip enamel, wipe them with a soft dry cloth and store the pair in its box.", "Entretien : évitez les chocs, qui peuvent écailler l’émail, essuyez-les avec un chiffon doux et sec et rangez la paire dans son coffret.", "Cuidados: evite batidas, que podem lascar o esmalte, limpe com um pano macio e seco e guarde o par na caixa.")]),
  "silver-and-black-emblem-cufflinks": X([
    T("Design: polished silver tone and black, with an emblem. Presentation: boxed. Made for formal and business wear, with French (double) cuffs or any shirt with cufflink holes.", "Motif : finition argentée polie et noire, avec un emblème. Présentation : en boîte. Pour les tenues de soirée et de bureau, avec des poignets mousquetaires ou toute chemise à boutons de manchette.", "Desenho: prateado polido e preto, com um emblema. Apresentação: em caixa. Para trajes formais e de trabalho, com punhos duplos ou qualquer camisa para abotoaduras."),
    T(ASK.en("base metal or size"), ASK.fr("le métal de base ni la taille"), ASK.pt("o metal base nem o tamanho")),
    T("Care: wipe them with a soft dry cloth after wearing and store the pair in its box.", "Entretien : essuyez-les avec un chiffon doux et sec après usage et rangez la paire dans sa boîte.", "Cuidados: passe um pano macio e seco depois de usar e guarde o par na caixa.")]),
  "templar-shield-tie-slide": X([
    T("Material: fine pewter. Design: a shield with an inset cross. How to wear it: a tie slide slips over the tie and the shirt placket to hold the tie in place, usually between the third and fourth shirt buttons.", "Matière : étain fin. Motif : un bouclier orné d’une croix. Comment la porter : la pince se glisse sur la cravate et la patte de la chemise pour maintenir la cravate, en général entre le troisième et le quatrième bouton.", "Material: estanho fino. Desenho: um escudo com uma cruz. Como usar: o prendedor desliza sobre a gravata e a carcela da camisa para segurar a gravata, em geral entre o terceiro e o quarto botão."),
    CARE.pewter], "templar"),

  // ---------- HOME & RITUAL DECOR ----------
  "cathedral-hexagon-votive": X([
    T("Design: a six-sided stand for a votive candle, inspired by cathedral stonework.", "Motif : un support hexagonal pour bougie votive, inspiré de la pierre des cathédrales.", "Desenho: um suporte de seis lados para vela votiva, inspirado na cantaria das catedrais."),
    T(ASK.en("material or size"), ASK.fr("la matière ni les dimensions"), ASK.pt("o material nem as medidas")),
    CARE.candle,
    T("Dust it with a soft dry cloth.", "Dépoussiérez-le avec un chiffon doux et sec.", "Tire o pó com um pano macio e seco.")], "sg"),
  "onyx-pyramid-candle-holders": X([
    T("Material: banded onyx, carved by hand into a sharp pyramid, made to hold taper candles. As a natural stone carved by hand, each piece has its own banding.", "Matière : onyx rubané, sculpté à la main en pyramide pointue, pour bougies longues. Pierre naturelle taillée à la main, chaque pièce a ses propres veines.", "Material: ônix listrado, esculpido à mão em forma de pirâmide pontiaguda, para velas palito. Por ser pedra natural esculpida à mão, cada peça tem seus próprios veios."),
    T("Care: onyx can scratch or chip, so stand it on a felt pad or cloth; wipe it with a soft dry cloth and avoid acidic cleaners, which can dull the polish.", "Entretien : l’onyx peut se rayer ou s’ébrécher, posez-le donc sur un feutre ou un tissu ; essuyez-le avec un chiffon doux et sec, sans produit acide qui ternirait le poli.", "Cuidados: o ônix pode riscar ou lascar, então apoie sobre feltro ou tecido; limpe com um pano macio e seco e evite produtos ácidos, que tiram o polimento."),
    CARE.candle]),
  "sacred-geometry-sphere-stand": X([
    T("Material: acrylic, cut in a sacred-geometry pattern. Use: a display stand for crystal spheres and orbs.", "Matière : acrylique, découpé selon un motif de géométrie sacrée. Usage : support pour sphères et boules de cristal.", "Material: acrílico, cortado num padrão de geometria sagrada. Uso: suporte para esferas e bolas de cristal."),
    T("We do not list the sphere size it fits here; send us your sphere's diameter on WhatsApp and we will confirm it fits before you pay.", "Nous n’indiquons pas ici la taille de sphère acceptée : envoyez-nous le diamètre de la vôtre sur WhatsApp et nous confirmerons qu’elle convient avant paiement.", "Não informamos aqui o tamanho de esfera que ele comporta: mande o diâmetro da sua pelo WhatsApp e confirmamos se serve antes do pagamento."),
    T("Care: dust it with a soft cloth and clean it with mild soapy water; avoid alcohol and solvent cleaners, which can cloud or crack acrylic.", "Entretien : dépoussiérez-le avec un chiffon doux et nettoyez-le à l’eau savonneuse douce ; évitez l’alcool et les solvants, qui peuvent voiler ou fissurer l’acrylique.", "Cuidados: tire o pó com um pano macio e limpe com água e sabão neutro; evite álcool e solventes, que podem embaçar ou trincar o acrílico.")], "sg"),
  "carved-pentagram-wall-piece": X([
    T("Material: carved wood. Size: 15cm. Use: hang it on a wall or stand it on a shelf.", "Matière : bois sculpté. Dimensions : 15 cm. Usage : à accrocher au mur ou à poser sur une étagère.", "Material: madeira entalhada. Medida: 15 cm. Uso: para pendurar na parede ou apoiar numa prateleira."),
    T("Care: keep it dry and away from direct heat, dust it with a soft brush or dry cloth, and avoid water and household sprays, which can mark the wood.", "Entretien : gardez-le au sec et loin d’une source de chaleur, dépoussiérez-le avec une brosse douce ou un chiffon sec, et évitez l’eau et les sprays ménagers qui marqueraient le bois.", "Cuidados: mantenha seco e longe de calor direto, tire o pó com um pincel macio ou pano seco e evite água e sprays de limpeza, que mancham a madeira.")], "pent"),
  "triple-moon-keepsake-box": X([
    T("Material: handcrafted wood, engraved with a triple moon and a pentacle. Use: holds a tarot deck or small treasures.", "Matière : bois artisanal, gravé d’une triple lune et d’un pentacle. Usage : pour un jeu de tarot ou de petits trésors.", "Material: madeira artesanal, gravada com uma lua tríplice e um pentáculo. Uso: guarda um baralho de tarô ou pequenos tesouros."),
    T(ASK.en("exact dimensions"), ASK.fr("les dimensions exactes"), ASK.pt("as medidas exatas")),
    T("Care: keep it dry, away from direct heat and strong sunlight, and dust it with a soft dry cloth.", "Entretien : gardez-la au sec, loin de la chaleur et du soleil direct, et dépoussiérez-la avec un chiffon doux et sec.", "Cuidados: mantenha seca, longe do calor e do sol forte, e tire o pó com um pano macio e seco.")], "triple"),
  "geometric-mosaic-candle-holder": X([
    T("Material: glass mosaic. Use: with a candle lit inside, it throws geometric patterns of light across the room.", "Matière : mosaïque de verre. Usage : avec une bougie allumée à l’intérieur, il projette des motifs géométriques de lumière dans la pièce.", "Material: mosaico de vidro. Uso: com uma vela acesa dentro, projeta padrões geométricos de luz pelo ambiente."),
    T(ASK.en("size or which candle it fits"), ASK.fr("la taille ni le type de bougie"), ASK.pt("o tamanho nem o tipo de vela")),
    T("Glass can crack with sudden heat or a knock.", "Le verre peut se fendre sous un choc ou un écart de température.", "O vidro pode trincar com batidas ou mudança brusca de temperatura."),
    CARE.candle], "sg"),
  "pentagram-spell-candle-holder": X([
    T("Use: a small holder sized for spell and chime candles, the slim, short candles often burned in one sitting.", "Usage : un petit bougeoir pour bougies de sort et bougies « chime », ces bougies fines et courtes souvent brûlées en une fois.", "Uso: um pequeno castiçal para velas de feitiço e velas “chime”, as velas finas e curtas que costumam queimar de uma vez."),
    T(ASK.en("material or size"), ASK.fr("la matière ni les dimensions"), ASK.pt("o material nem as medidas")),
    CARE.candle,
    T("Remove old wax once it has cooled.", "Retirez la cire une fois refroidie.", "Retire a cera depois de fria.")], "pent"),
  "raven-chalice-candle-holder": X([
    T("Material: metal. Design: a mini chalice with a pentacle and a raven, made to hold a tealight. A California Proposition 65 lead warning applies to this piece (see below), so wash your hands after handling it.", "Matière : métal. Motif : un mini calice orné d’un pentacle et d’un corbeau, pour bougie chauffe-plat. Un avertissement Proposition 65 (Californie) concernant le plomb s’applique à cette pièce (voir ci-dessous) : lavez-vous les mains après l’avoir manipulée.", "Material: metal. Desenho: um mini cálice com pentáculo e corvo, para vela réchaud. Um aviso da Proposição 65 da Califórnia sobre chumbo se aplica a esta peça (veja abaixo), então lave as mãos depois de manuseá-la."),
    T("Care: metal gets hot while a candle burns.", "Entretien : le métal chauffe pendant que la bougie brûle.", "Cuidados: o metal esquenta enquanto a vela queima."),
    CARE.candle], "pentacle")
};
