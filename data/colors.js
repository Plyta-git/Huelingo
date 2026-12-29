// Biblioteka kolorów. Pierwsze źródło na liście `src` jest źródłem wartości HEX.
// Skróty źródeł: en: / pl: Wikipedia, ws: Wikisłownik, iro: 伝統色のいろは, madeja: artykuł naukowy.
import { IMAGES } from './images.js';

const T = 'To tłumaczenie lub spolszczenie, a nie nazwa potwierdzona w słowniku.';
const LANG = {
  fr: 'francuski', it: 'włoski', de: 'niemiecki', ja: 'japoński', sv: 'szwedzki', la: 'łacina', es: 'hiszpański',
  ur: 'urdu', el: 'greka', fa: 'perski', en: 'angielski',
};
const o = (text, lang, rom) => ({ text, lang, rom, name: LANG[lang] });

const RAW = [
  // ---------- POZIOM 1 ----------
  ['turkusowy', 'turkusowy', 'turquoise', '40E0D0', 'base', 1, 'Barwa niebieskozielona. Nazwa pochodzi od kamienia szlachetnego, turkusu.', ['pl:Turkus (barwa)', 'en:Turquoise (color)', 'ws:turkusowy']],
  ['bordowy', 'bordowy', 'burgundy', '800020', 'base', 1, 'Ciemna, winna czerwień. Polska nazwa pochodzi od wina z Bordeaux, a angielska od wina z Burgundii.', ['en:Burgundy (color)', 'ws:bordowy'], o('bordeaux', 'fr')],
  ['bezowy', 'beżowy', 'beige', 'C2B280', 'base', 1, 'Jasna, żółtawobrązowa barwa piasku lub kawy z mlekiem. W internecie „beige” bywa dużo jaśniejszy (#F5F5DC).', ['pl:Barwa beżowa', 'en:Beige', 'ws:beżowy'], o('beige', 'fr')],
  ['khaki', 'khaki', 'khaki', '728639', 'base', 1, 'Szarozielony kolor ochronny mundurów. Słowo znaczy „koloru pyłu”, dlatego w wielu krajach khaki to odcień piaskowy (#C3B091).', ['en:Khaki', 'pl:Khaki', 'ws:khaki'], o('خاکی', 'ur', 'khākī')],
  ['granatowy', 'granatowy', 'navy blue', '000080', 'base', 1, 'Bardzo ciemny niebieski. Angielska nazwa wzięła się od mundurów Royal Navy, a polska wywodzi się od owocu granatu.', ['pl:Barwa granatowa', 'en:Navy blue', 'ws:granatowy']],
  ['oliwkowy', 'oliwkowy', 'olive', '808000', 'base', 1, 'Przygaszona, żółtawa zieleń niedojrzałych oliwek. Często spotykana na mundurach polowych i mylona z khaki.', ['pl:Barwa oliwkowa', 'en:Olive (color)', 'ws:oliwkowy']],
  ['lososiowy', 'łososiowy', 'salmon', 'FA8072', 'base', 1, 'Różowy z odcieniem pomarańczowym, jak mięso łososia. To jedyny polski kolor nazwany od ryby, jaki odnotowano w badaniu słowników.', ['en:Salmon (color)', 'madeja', 'ws:łososiowy']],
  ['koralowy', 'koralowy', 'coral', 'FF7F50', 'base', 1, 'Ciepły odcień między czerwienią, różem i pomarańczem. Nazwany od szkieletów koralowców używanych w biżuterii.', ['en:Coral (color)', 'madeja', 'ws:koralowy']],
  ['liliowy', 'liliowy', 'lilac', 'C8A2C8', 'base', 1, 'Jasny fiolet kwiatów lilaka, czyli popularnego „bzu”. Mimo podobieństwa nazwa tego koloru nie pochodzi od lilii.', ['en:Lilac (color)', 'ws:liliowy']],
  ['kremowy', 'kremowy', 'cream', 'FFFDD0', 'base', 1, 'Bardzo jasny, ciepły odcień żółtego, jak śmietanka.', ['en:Cream (colour)', 'ws:kremowy']],
  ['lazurowy', 'lazurowy', 'azure', '007FFF', 'base', 1, 'Kolor czystego nieba w słoneczny dzień. Nazwa łączy się z lazurytem, niebieskim składnikiem lapis lazuli.', ['pl:Błękit', 'en:Azure (color)', 'madeja']],
  ['brzoskwiniowy', 'brzoskwiniowy', 'peach', 'FFCC99', 'base', 1, 'Delikatny, jasny odcień pomarańczowego, przypominający miąższ brzoskwini.', ['pl:Lista kolorów', 'en:Peach (color)', 'madeja']],
  ['musztardowy', 'musztardowy', 'mustard', 'FFDB58', 'base', 1, 'Przygaszona, ciepła żółć przyprawy z gorczycy.', ['en:Mustard (color)', 'ws:musztardowy']],
  ['szmaragdowy', 'szmaragdowy', 'emerald', '19A56F', 'base', 1, 'Intensywna, chłodna zieleń kamienia szlachetnego. W polszczyźnie bywa używana także przez osoby, które szmaragdu nigdy nie widziały.', ['pl:Lista kolorów', 'madeja', 'ws:szmaragdowy']],
  ['szafirowy', 'szafirowy', 'sapphire', '082567', 'base', 1, 'Głęboki, ciemny niebieski kamienia szlachetnego. Jedna z najstarszych polskich nazw kolorów od minerałów, znana już w staropolszczyźnie.', ['pl:Lista kolorów', 'en:Shades of blue', 'madeja']],
  ['bursztynowy', 'bursztynowy', 'amber', 'FFBF00', 'base', 1, 'Żółtopomarańczowy, jak najczęściej spotykany bursztyn. Tak po angielsku nazywa się też żółte światło sygnalizatora.', ['pl:Bursztyn (kolor)', 'en:Amber (color)', 'madeja']],
  ['sliwkowy', 'śliwkowy', 'plum', '8E4585', 'base', 1, 'Fiolet o czerwonawym odcieniu, jak dojrzała śliwka.', ['en:Plum (color)', 'ws:śliwkowy', 'madeja']],
  ['lawendowy', 'lawendowy', 'lavender', 'B57EDC', 'base', 1, 'Średni, chłodny fiolet kwiatów lawendy. W projektowaniu stron „lavender” oznacza znacznie bledszy odcień (#E6E6FA).', ['en:Lavender (color)', 'ws:lawendowy']],
  ['malinowy', 'malinowy', 'raspberry', 'E30B5D', 'base', 1, 'Różowoczerwony kolor dojrzałych malin.', ['en:Raspberry (color)', 'ws:malinowy']],
  ['cyjan', 'cyjan', 'cyan', '00FFFF', 'base', 1, 'Barwa między niebieskim a zielonym, jeden z czterech tuszów w druku CMYK. Nazwa pochodzi z greki.', ['pl:Cyjan (kolor)', 'en:Cyan'], o('κύανος', 'el', 'kýanos')],
  ['morski', 'morski', 'teal', '008080', 'base', 1, 'Ciemny odcień niebieskozielony. Angielska nazwa pochodzi od cyraneczki, kaczki z pasem tego koloru na głowie.', ['pl:Barwa morska', 'en:Teal', 'ws:morski']],
  ['mietowy', 'miętowy', 'mint green', '98FB98', 'base', 1, 'Blada, chłodna i świeża zieleń.', ['en:Shades of green', 'ws:miętowy']],
  ['ceglasty', 'ceglasty', 'brick red', 'E96B39', 'base', 1, 'Pomarańczowoczerwony kolor wypalonej cegły. Jako nazwa barwy pojawia się w polszczyźnie już w XVI wieku.', ['pl:Lista kolorów', 'madeja', 'ws:ceglasty']],
  ['kasztanowy', 'kasztanowy', 'chestnut', '954535', 'base', 1, 'Rudawy brąz, jak łupina kasztana. Często opisuje kolor włosów.', ['en:Chestnut (color)', 'pl:Barwa kasztanowa', 'ws:kasztanowy']],
  ['grafitowy', 'grafitowy', 'charcoal', '36454F', 'base', 1, 'Bardzo ciemna, chłodna szarość. Polacy porównują ją do grafitu, a Anglicy do węgla drzewnego (charcoal).', ['pl:Lista kolorów', 'en:Shades of gray', 'ws:grafitowy']],
  ['limonkowy', 'limonkowy', 'lime', 'BFFF00', 'base', 1, 'Jaskrawa zieleń z dużą domieszką żółtego, jak skórka limonki.', ['en:Lime (color)', 'ws:limonkowy']],
  ['purpurowy', 'purpurowy', 'purple', '800080', 'base', 1, 'Barwa między czerwienią a fioletem, dawniej symbol władzy. Uwaga: angielskie „purple” obejmuje też to, co po polsku nazwiemy fioletem.', ['pl:Barwa purpurowa', 'en:Purple', 'ws:purpurowy'], o('purpura', 'la')],
  ['miedziany', 'miedziany', 'copper', 'B87333', 'base', 1, 'Czerwonawobrązowy kolor polerowanej miedzi.', ['en:Copper (color)', 'madeja', 'ws:miedziany']],

  // ---------- POZIOM 2 ----------
  ['ecru', 'écru', 'ecru', 'F5F5DC', 'rare', 2, 'Kolor niebielonego, surowego płótna. W XIX wieku znaczył to samo co beżowy, dziś w Polsce zwykle jest od niego jaśniejszy.', ['pl:Lista kolorów', 'en:Ecru', 'ws:écru'], o('écru', 'fr')],
  ['magenta', 'magenta', 'magenta', 'FF00FF', 'rare', 2, 'Purpurowy róż nazwany po bitwie pod Magentą z 1859 roku, na cześć której przemianowano nowy barwnik. Ten sam kod ma fuksja.', ['pl:Magenta (barwa)', 'en:Magenta', 'ws:magenta'], o('magenta', 'it')],
  ['amarantowy', 'amarantowy', 'amaranth', 'AB274F', 'rare', 2, 'Ciemna czerwień wpadająca w fiolet, jak kwiaty amarantu (szarłatu). W XIX wieku barwa wyłogów polskich mundurów.', ['en:Amaranth (color)', 'pl:Amarant (kolor)', 'madeja'], o('ἀμάραντος', 'el', 'amárantos')],
  ['karmazynowy', 'karmazynowy', 'crimson', 'DC143C', 'rare', 2, 'Głęboka czerwień z lekką domieszką błękitu. Karmazynem nazywano tkaninę barwioną owadami, a od niej szlachciców, którzy nosili takie żupany.', ['pl:Karmazyn', 'en:Crimson', 'madeja'], o('carmesino', 'it')],
  ['szkarlatny', 'szkarłatny', 'scarlet', 'CC0000', 'rare', 2, 'Intensywna, ciemna czerwień kojarzona z krwią i władzą. Po angielsku scarlet bywa jaśniejszy i wpada w pomarańcz.', ['en:Scarlet (color)', 'pl:Szkarłat', 'madeja'], o('scarlatum', 'la')],
  ['indygo', 'indygo', 'indigo', '4B0082', 'rare', 2, 'Ciemny odcień między niebieskim a fioletem. Pierwotnie nazwa barwnika z liści indygowca; Newton umieścił go wśród siedmiu barw tęczy.', ['en:Indigo (color)', 'pl:Indygo', 'ws:indygo'], o('indicum', 'la')],
  ['seledynowy', 'seledynowy', 'celadon', 'ACE1AF', 'rare', 2, 'Blada, szarawa zieleń. Nazwa pochodzi prawdopodobnie od pasterza Céladona z francuskiego romansu „Astrea”; tak nazwano też chińską ceramikę z zielonkawym szkliwem.', ['pl:Barwa seledynowa', 'en:Celadon', 'ws:seledyn'], o('céladon', 'fr')],
  ['ultramaryna', 'ultramaryna', 'ultramarine', '120A8F', 'pigment', 2, 'Głęboki błękit uzyskiwany dawniej z lapis lazuli sprowadzanego z Afganistanu. Nazwa znaczy „zza morza”.', ['en:Ultramarine', 'pl:Ultramaryna', 'ws:ultramaryna'], o('ultramarinus', 'la')],
  ['kobaltowy', 'kobaltowy', 'cobalt blue', '0047AB', 'pigment', 2, 'Nasycony, ciemny błękit pigmentu z glinianu kobaltu. Związki kobaltu od wieków barwią na niebiesko szkło i porcelanę.', ['en:Cobalt blue', 'pl:Błękit Thénarda', 'ws:kobaltowy']],
  ['ochra', 'ochra', 'ochre', 'CC7722', 'pigment', 2, 'Żółtobrązowy pigment z glinki zawierającej tlenki żelaza. Grecka nazwa oznacza coś żółtego i bladego.', ['pl:Ochra', 'en:Ochre', 'ws:ochra'], o('ὤχρα', 'el', 'ōchra')],
  ['sepia', 'sepia', 'sepia', '704214', 'pigment', 2, 'Ciepły brąz barwnika z atramentu mątwy. Kojarzy się ze starymi fotografiami.', ['en:Sepia (color)', 'pl:Sepia'], o('σηπία', 'el', 'sēpía')],
  ['karminowy', 'karminowy', 'carmine', '960018', 'pigment', 2, 'Głęboka czerwień barwnika uzyskiwanego z koszenili, czyli czerwców żyjących na kaktusach.', ['pl:Karmin', 'en:Carmine', 'madeja']],
  ['taupe', 'taupe', 'taupe', '483C32', 'rare', 2, 'Ciemny szarobrąz. Po francusku taupe to kret, a nazwa oznaczała początkowo kolor jego futra.', ['pl:Taupe', 'en:Taupe'], o('taupe', 'fr')],
  ['rdzawy', 'rdzawy', 'rust', 'B7410E', 'rare', 2, 'Czerwonobrązowy kolor utlenionego żelaza.', ['en:Rust (color)', 'ws:rdzawy']],
  ['krolewski', 'błękit królewski', 'royal blue', '4169E1', 'rare', 2, 'Żywy, intensywny niebieski. Tradycyjny brytyjski odcień jest znacznie ciemniejszy niż ten, który przyjął się w internecie.', ['pl:Lista kolorów', 'en:Royal blue']],
  ['pasowy', 'pąsowy', 'ponceau', 'FF3800', 'rare', 2, 'Żywa, jasna czerwień polnego maku. Słowo przyszło z francuskiego w XVIII wieku, najpierw jako „ponsowy”.', ['pl:Lista kolorów', 'madeja', 'ws:pąsowy'], o('ponceau', 'fr')],
  ['barwinkowy', 'barwinkowy', 'periwinkle', 'CCCCFF', 'rare', 2, 'Pastelowy odcień między błękitem a fioletem, od kwiatów barwinka pospolitego.', ['en:Periwinkle (color)', 'ws:barwinkowy']],
  ['wrzosowy', 'wrzosowy', 'heather', 'DBB0EF', 'rare', 2, 'Różowofioletowy kolor kwitnących wrzosów.', ['pl:Lista kolorów', 'ws:wrzosowy', 'madeja']],
  ['cynamonowy', 'cynamonowy', 'cinnamon', '9D5B03', 'rare', 2, 'Rdzawy, ciepły brąz mielonej kory cynamonowca.', ['pl:Lista kolorów', 'ws:cynamonowy', 'madeja']],
  ['popielaty', 'popielaty', 'ash gray', 'B2BEB5', 'rare', 2, 'Jasna szarość popiołu drzewnego. Ta próbka ma lekko zielonkawy ton.', ['en:Shades of gray', 'ws:popielaty']],
  ['chabrowy', 'chabrowy', 'cornflower blue', '6495ED', 'rare', 2, 'Kolor kwiatów chabra bławatka. Dawniej mówiło się też „bławatkowy” i „modrakowy”, od innych nazw tej samej rośliny.', ['en:Cornflower blue', 'madeja', 'ws:chabrowy']],
  ['butelkowa', 'zieleń butelkowa', 'bottle green', '326647', 'rare', 2, 'Ciemna, głęboka zieleń szkła butelkowego.', ['pl:Lista kolorów', 'ws:butelkowy']],
  ['oberzynowy', 'oberżynowy', 'eggplant', '614051', 'rare', 2, 'Ciemny fiolet wpadający w brąz, jak skórka bakłażana. Oberżyna to druga nazwa tego warzywa. Brytyjczycy mówią aubergine.', ['en:Eggplant (color)', 'ws:oberżyna'], o('aubergine', 'fr')],
  ['terakota', 'terakota', 'terra cotta', 'E2725B', 'rare', 2, 'Ceglastoczerwony kolor wypalanej gliny. Włoska nazwa znaczy dosłownie „wypalona ziemia”.', ['en:Salmon (color)', 'en:Terracotta', 'ws:terakota'], o('terracotta', 'it')],
  ['platynowy', 'platynowy', 'platinum', 'E5E4E2', 'rare', 2, 'Srebrzystobiały kolor szlachetnego metalu.', ['en:Platinum (color)', 'ws:platynowy']],
  ['kanarkowy', 'kanarkowy', 'canary yellow', 'FFFF99', 'rare', 2, 'Jasna żółć piór hodowlanych kanarków.', ['pl:Lista kolorów', 'madeja', 'ws:kanarkowy']],
  ['akwamaryna', 'akwamaryna', 'aquamarine', '7FFFD4', 'rare', 2, 'Jasny, świeży odcień niebieskozielony, nazwany od szlachetnej odmiany berylu. Po łacinie aqua marina to „woda morska”.', ['pl:Lista kolorów', 'en:Aquamarine (color)', 'ws:akwamaryna'], o('aqua marina', 'la')],

  // ---------- POZIOM 3 ----------
  ['plowy', 'płowy', 'fallow', 'C19A6B', 'rare', 3, 'Wyblakły, żółtawy brąz zwiędłych liści i sierści daniela (po angielsku fallow deer). To jedna z najstarszych angielskich nazw kolorów.', ['en:Fallow (color)', 'ws:płowy'], null, 'Odpowiednik angielski jest przybliżony: polskie „płowy” oznacza żółty z odcieniem szarego.'],
  ['siny', 'siny', 'livid', '8AA4B7', 'rare', 3, 'Szary odcień niebieskiego, czasem z nutą fioletu. Typowy dla opisów burzowego nieba, zmarzniętych dłoni i siniaków.', ['pl:Lista kolorów', 'ws:siny', 'en:Livid']],
  ['cyklamenowy', 'cyklamenowy', 'cyclamen', 'A2007B', 'rare', 3, 'Różowy z wyraźnym odcieniem fioletowym, od kwiatów cyklamenu, czyli fiołka alpejskiego.', ['pl:Lista kolorów', 'madeja', 'ws:cyklamen']],
  ['marengo', 'marengo', 'marengo', '4C5866', 'rare', 3, 'Ciemna szarość mokrego asfaltu. Nazwa pochodzi od włoskiej wsi, w której od XVIII wieku wyrabiano taką tkaninę.', ['en:Marengo (color)', 'pl:Lista kolorów'], o('marengo', 'it')],
  ['cynober', 'cynober', 'vermilion', 'E34234', 'pigment', 3, 'Czerwień z tonem pomarańczowym, pierwotnie ze sproszkowanego siarczku rtęci. Pigment jest trujący.', ['pl:Lista kolorów', 'pl:Cynober (kolor)', 'en:Vermilion'], o('Zinnober', 'de')],
  ['umbra', 'umbra naturalna', 'raw umber', '826644', 'pigment', 3, 'Ziemny brąz z tlenków żelaza i manganu. Nazwa wywodzi się od Umbrii we Włoszech albo od łacińskiego słowa „cień”.', ['en:Umber', 'pl:Umbra (malarstwo)', 'ws:umbra'], o('umbra', 'la')],
  ['sjena', 'sjena palona', 'burnt sienna', '882D17', 'pigment', 3, 'Czerwonobrunatny pigment powstający przez prażenie sjeny naturalnej. Nazwa pochodzi od włoskiego miasta Siena.', ['en:Sienna', 'pl:Sjena palona', 'ws:sjena'], o('terra di Siena', 'it')],
  ['szartrez', 'szartrez', 'chartreuse', '80FF00', 'rare', 3, 'Barwa dokładnie między żółtym a zielonym. Nazwana od zielonego likieru, który wyrabiają francuscy mnisi kartuzi.', ['en:Chartreuse (color)'], o('chartreuse', 'fr'), 'Spolszczenie francuskiej nazwy, bez hasła w Wikisłowniku.'],
  ['malachitowy', 'malachitowy', 'malachite', '0BDA51', 'pigment', 3, 'Zieleń minerału będącego węglanem miedzi. Prawdziwy malachit jest zwykle ciemniejszy niż ta próbka.', ['en:Shades of green', 'pl:Malachit', 'madeja'], o('μαλάχη', 'el', 'maláchē')],
  ['gumiguta', 'gumiguta', 'gamboge', 'E49B0F', 'pigment', 3, 'Ciemnożółty pigment z żywicy drzew rosnących w Azji Południowo-Wschodniej. Angielska nazwa pochodzi od dawnej nazwy Kambodży.', ['en:Gamboge', 'pl:Gumiguta']],
  ['pruski', 'błękit pruski', 'Prussian blue', '003153', 'pigment', 3, 'Bardzo ciemny błękit, który powstał przypadkiem w Berlinie około 1706 roku, gdy barwiarz próbował zrobić czerwień.', ['en:Prussian blue', 'pl:Błękit pruski'], o('Preußischblau', 'de')],
  ['ceruleum', 'ceruleum', 'cerulean', '007BA7', 'pigment', 3, 'Niebieski z lekką domieszką zieleni. Łacińskie słowo wywodzi się prawdopodobnie od nazwy nieba (caelum).', ['en:Cerulean', 'pl:Ceruleum'], o('caeruleus', 'la')],
  ['wirydian', 'wirydian', 'viridian', '40826D', 'pigment', 3, 'Chłodna, niebieskawa zieleń z uwodnionego tlenku chromu. Tańszą metodę produkcji opatentowano we Francji w 1859 roku.', ['en:Viridian'], o('viridis', 'la'), 'Spolszczenie terminu malarskiego, bez hasła w Wikisłowniku.'],
  ['heliotrop', 'heliotropowy', 'heliotrope', 'DF73FF', 'rare', 3, 'Różowawy fiolet kwiatów heliotropu. W polskich słownikach jako nazwa barwy zapisany dopiero w XX wieku.', ['en:Heliotrope (color)', 'madeja'], o('ἡλιοτρόπιον', 'el', 'hēliotrópion')],
  ['grynszpan', 'grynszpan', 'verdigris', '43B3AE', 'pigment', 3, 'Niebieskozielony nalot i pigment, który powstaje z miedzi pod działaniem kwasu octowego. Jest trujący.', ['en:Verdigris', 'pl:Grynszpan', 'ws:grynszpan'], o('Grünspan', 'de')],
  ['bistr', 'bistr', 'bistre', '3D2B1F', 'pigment', 3, 'Ciemny brąz z sadzy, najczęściej bukowej. Dawni mistrzowie używali go jako tuszu do rysunków lawowanych.', ['en:Bistre', 'pl:Bistr'], o('bistre', 'fr')],
  ['indyjska', 'żółcień indyjska', 'Indian yellow', 'E3A857', 'pigment', 3, 'Świetlista żółć z indyjskich miniatur. Badania z 2018 roku uprawdopodobniły relację, że robiono ją z moczu krów karmionych liśćmi mango.', ['en:Indian yellow'], null, T],
  ['kadmowy', 'oranż kadmowy', 'cadmium orange', 'ED872D', 'pigment', 3, 'Mocny pomarańcz z rodziny pigmentów kadmowych, do której należą też żółcie i czerwienie.', ['en:Cadmium pigments'], null, T],
  ['paryska', 'zieleń paryska', 'Paris green', '50C878', 'pigment', 3, 'Szmaragdowy pigment z miedzi i arsenu, wynaleziony w 1814 roku. Tak toksyczny, że służył też jako środek owadobójczy.', ['en:Paris green', 'pl:Zieleń paryska'], o('Schweinfurter Grün', 'de')],
  ['scheele', 'zieleń Scheelego', "Scheele's green", '478800', 'pigment', 3, 'Żółtozielony pigment z arsenem, dzieło chemika Carla Wilhelma Scheelego z 1775 roku. Barwiono nim tapety, tkaniny, a nawet zabawki.', ["en:Scheele's green", 'pl:Wodoroarsenin miedzi(II)']],
  ['soczysta', 'zieleń soczysta', 'sap green', '507D2A', 'pigment', 3, 'Naturalna, ciepła zieleń. Tradycyjnie robiono ją z dojrzałych owoców szakłaku i ałunu, dziś jest mieszanką innych pigmentów.', ['en:Shades of green'], null, T],
  ['majanski', 'błękit majański', 'Maya blue', '73C2FB', 'pigment', 3, 'Jasny błękit Majów i Azteków, połączenie indygo z glinką. Mimo wilgotnego klimatu Jukatanu nie blaknie od stuleci.', ['pl:Błękit majański', 'en:Maya blue'], o('azul maya', 'es')],
  ['payne', "szarość Payne'a", "Payne's grey", '536878', 'pigment', 3, 'Ciemna, niebieskawa szarość do cieniowania, łagodniejsza niż czerń. Nazwana od akwarelisty Williama Payne’a z końca XVIII wieku.', ["en:Payne's grey"], null, T],
  ['sinopia', 'sinopia', 'sinopia', 'CB410B', 'pigment', 3, 'Czerwonobrunatna ziemia nazwana od miasta Synopa w dzisiejszej Turcji. Tak nazywa się też szkic robiony nią pod freskiem.', ['en:Sinopia'], o('sinopia', 'it'), 'Termin z historii sztuki, bez hasła w Wikisłowniku.'],
  ['moweina', 'moweina', 'mauveine', '8D029B', 'pigment', 3, 'Fiolet jednego z pierwszych barwników syntetycznych. William Henry Perkin odkrył go przypadkiem w 1856 roku, szukając leku na malarię.', ['en:Mauveine', 'en:Shades of purple']],
  ['tyryjska', 'purpura tyryjska', 'Tyrian purple', '66023C', 'pigment', 3, 'Czerwonawa purpura ze śluzu morskich ślimaków, nazwana od Tyru w Fenicji. W starożytności należała do najcenniejszych barwników.', ['en:Shades of purple', 'en:Tyrian purple', 'pl:Dibromoindygo'], o('πορφύρα', 'el', 'porphýra')],

  // ---------- POZIOM 4 ----------
  ['izabelowaty', 'izabelowaty', 'isabelline', 'F4F0EC', 'rare', 4, 'Blady, szarożółty odcień kojarzony z maścią koni. Według legendy infantka Izabela nie zmieniała koszuli podczas oblężenia Ostendy, ale nazwę zapisano już rok wcześniej.', ['en:Isabelline (colour)', 'ws:izabelowaty'], null, 'W polszczyźnie nazwa dotyczy głównie maści koni i obejmuje też ciemniejsze, złote odcienie.'],
  ['mumiowy', 'brąz mumiowy', 'mummy brown', '824B27', 'pigment', 4, 'Przezroczysty brąz, który naprawdę robiono ze zmielonych mumii zmieszanych ze smołą i mirrą. Zniknął z oferty w połowie XX wieku.', ['en:Mummy brown'], null, T],
  ['falunska', 'czerwień faluńska', 'Falu red', '801818', 'culture', 4, 'Czerwień drewnianych domów w Szwecji i Finlandii. Pigment pochodzi z kopalni miedzi w Falun, a najstarsze wzmianki o farbie z XVI wieku.', ['en:Falun red', 'pl:Czerwień faluńska'], o('falu rödfärg', 'sv')],
  ['kordowan', 'kordowanowy', 'cordovan', '893F45', 'culture', 4, 'Ciemna, winna czerwień z nutą różu, typowa dla skórzanych butów. Nazwana od Kordoby w Hiszpanii, słynnej z garbarstwa.', ['en:Cordovan (color)'], null, T],
  ['pchli', 'pchli', 'puce', 'CC8899', 'culture', 4, 'Przygaszony róż wpadający w brąz i fiolet, modny na dworze Ludwika XVI. Francuskie słowo puce znaczy po prostu „pchła”.', ['en:Puce'], o('puce', 'fr'), T],
  ['feldgrau', 'feldgrau', 'field grey', '4D5D53', 'culture', 4, 'Zielonkawa szarość mundurów armii niemieckiej, przyjęta w 1910 roku. Dosłownie „polowa szarość”.', ['pl:Feldgrau', 'en:Feldgrau'], o('Feldgrau', 'de')],
  ['glaucous', 'siwobłękitny', 'glaucous', '6082B6', 'culture', 4, 'Szaroniebieski nalot, taki jak na owocach winorośli czy liściach sukulentów. Angielskie słowo występuje w nazwach wielu ptaków.', ['en:Glaucous'], o('glaucus', 'la'), T],
  ['asagi', 'asagi (blady szczypior)', 'asagi', '00A5BF', 'culture', 4, 'Jasny niebieskozielony odcień z barwienia indygo. Nazwa odwołuje się do liści cebuli siedmiolatki i jest znana od epoki Heian.', ['iro:asagi-iro', 'en:Traditional colors of Japan'], o('浅葱色', 'ja', 'asagi-iro'), T],
  ['moegi', 'moegi (młode pędy)', 'moegi', '86B81B', 'culture', 4, 'Żywa żółtozieleń wiosennych listków. W epoce Heian kojarzona z młodością, a w „Opowieści o rodzie Taira” noszą ją młodzi wojownicy.', ['iro:moegi-iro', 'en:Traditional colors of Japan'], o('萌黄色', 'ja', 'moegi-iro'), T],
  ['yamabuki', 'yamabuki (złotlin)', 'yamabuki', 'FFA400', 'culture', 4, 'Złota żółć kwiatów złotlinu japońskiego. W epoce Edo słowo „yamabuki” było też szyfrem na łapówkę w złotych monetach.', ['en:Traditional colors of Japan', 'iro:yamabuki-iro'], o('山吹色', 'ja', 'yamabuki-iro'), T],
  ['toki', 'toki (pióra ibisa)', 'toki', 'F3A696', 'culture', 4, 'Miękki róż z odrobiną żółci, od spodu skrzydeł ibisa czubatego. W epoce Edo chętnie nosiły go młode kobiety.', ['iro:toki-iro', 'en:Traditional colors of Japan'], o('朱鷺色', 'ja', 'toki-iro'), T],
  ['shinbashi', 'błękit Shinbashi', 'shinbashi', '5AC2D9', 'culture', 4, 'Jasny, zielonkawy błękit, który był przebojem epoki Taishō. Rozsławiły go gejsze z tokijskiej dzielnicy Shinbashi.', ['iro:shinbashi-iro'], o('新橋色', 'ja', 'shinbashi-iro'), T],
  ['sakura', 'kwiat wiśni', 'sakura', 'FCC9B9', 'culture', 4, 'Najbledszy odcień barwienia krokoszem. Chodzi o kwiaty dzikiej wiśni górskiej, a nie o czerwień owoców.', ['en:Traditional colors of Japan', 'iro:sakura-iro'], o('桜色', 'ja', 'sakura-iro'), T],
  ['uguisu', 'uguisu (wierzbownik)', 'uguisu', '645530', 'culture', 4, 'Zgaszona, brunatna zieleń piór ptaka, którego śpiew zapowiada w Japonii wiosnę. Modna szczególnie pod koniec epoki Meiji.', ['en:Traditional colors of Japan', 'iro:uguisu-iro'], o('鶯色', 'ja', 'uguisu-iro'), T],
  ['kon', 'granat kon', 'kon', '001A43', 'culture', 4, 'Najciemniejszy odcień barwienia indygo, wymagający wielu kąpieli. Do dziś typowy dla japońskich mundurków szkolnych i firmowych.', ['iro:kon'], o('紺', 'ja', 'kon'), T],
  ['kame', 'zajrzenie do kadzi', 'kamenozoki', 'C5E4ED', 'culture', 4, 'Najdelikatniejszy błękit indygo. Żartobliwa nazwa sugeruje, że tkanina ledwie zajrzała do kadzi z barwnikiem.', ['iro:kamenozoki'], o('甕覗', 'ja', 'kamenozoki'), T],
  ['edo', 'fiolet Edo', 'Edo purple', '745399', 'culture', 4, 'Niebieskawy fiolet, z którego słynęli farbiarze Edo, czyli dawnego Tokio. Nosi go na opasce Sukeroku, bohater teatru kabuki.', ['iro:edomurasaki'], o('江戸紫', 'ja', 'Edo-murasaki'), T],
  ['pompadour', 'róż Pompadour', 'Rose Pompadour', 'ED7A9B', 'culture', 4, 'Róż opracowany w XVIII wieku w manufakturze porcelany w Sèvres, podobno dla Madame de Pompadour.', ['en:Shades of pink'], o('rose Pompadour', 'fr'), T],
  ['bleufr', 'błękit Francji', 'bleu de France', '318CE7', 'culture', 4, 'Barwa reprezentacji i dawnych herbów królewskich, obecna we francuskiej heraldyce co najmniej od XII wieku.', ['en:Bleu de France (colour)'], o('bleu de France', 'fr'), T],
  ['oxblood', 'wołowa krew', 'oxblood', '4A0000', 'culture', 4, 'Bardzo ciemna czerwień z nutą brązu. Tak samo nazywa się słynne chińskie szkliwo z epoki Kangxi.', ['en:Oxblood', 'en:Sang de boeuf glaze'], o('sang-de-bœuf', 'fr'), T],
  ['majorelle', 'błękit Majorelle', 'Majorelle blue', '6050DC', 'culture', 4, 'Intensywny błękit, którym malarz Jacques Majorelle pokrył swój dom i ogród w Marrakeszu.', ['en:Majorelle Blue'], o('bleu Majorelle', 'fr'), T],
  ['ikb', 'błękit Kleina', 'International Klein Blue', '002FA7', 'culture', 4, 'Matowy, głęboki błękit artysty Yves’a Kleina. Recepturę zgłosił we Francji w 1960 roku; sekretem jest żywica, która nie gasi pigmentu.', ['en:International Klein Blue'], o('bleu Klein', 'fr'), T],
  ['persgreen', 'zieleń perska', 'Persian green', '00A693', 'culture', 4, 'Niebieskawa zieleń ceramiki, dywanów i świątyń w Iranie, gdzie symbolizuje ogród, naturę i niebo.', ['en:Persian green'], null, T],
  ['brg', 'brytyjska zieleń wyścigowa', 'British racing green', '004225', 'culture', 4, 'Głęboka zieleń samochodów wyścigowych z Wielkiej Brytanii. Wywodzi się z wyścigu o Puchar Gordona Bennetta w Irlandii w 1903 roku.', ['pl:Brytyjska zieleń wyścigowa', 'en:British racing green']],
  ['baker', 'róż Baker-Miller', 'Baker–Miller pink', 'FF91AF', 'culture', 4, 'Róż z eksperymentu z 1979 roku: pomalowano nim cele wojskowego aresztu w Seattle, bo miał uspokajać osadzonych.', ['en:Baker–Miller pink'], null, T],
  ['meksykanski', 'meksykański róż', 'Mexican pink', 'E4007C', 'culture', 4, 'Jaskrawy róż tradycyjnych strojów i rękodzieła Meksyku, porównywany do kwiatów bugenwilli.', ['en:Mexican pink'], o('rosa mexicano', 'es'), T],
  ['turecka', 'czerwień turecka', 'Turkey red', 'A91101', 'culture', 4, 'Trwała czerwień do bawełny z korzenia marzanny. Metoda trafiła do Francji w XVIII wieku dzięki greckim farbiarzom z Imperium Osmańskiego.', ['en:Turkey red'], o("rouge d'Andrinople", 'fr'), T],
  ['byzantium', 'bizantyjski fiolet', 'byzantium', '702963', 'culture', 4, 'Ciemny fiolet nawiązujący nazwą do Bizancjum. To określenie nowożytne; cesarze nosili inną barwę, bardziej czerwoną purpurę tyryjską.', ['en:Byzantium (color)'], null, T],
];

function source(s) {
  if (s === 'madeja') return { t: 'A. Madeja, „Skąd pochodzą polskie nazwy kolorów”, Postscriptum Polonistyczne 2010, nr 2 (6)', u: 'https://journals.us.edu.pl/index.php/PPol/article/download/10951/8521' };
  const i = s.indexOf(':'), k = s.slice(0, i), v = s.slice(i + 1), slug = encodeURIComponent(v.replace(/ /g, '_')).replace(/'/g, '%27');
  if (k === 'iro') return { t: `伝統色のいろは (japoński słownik barw): ${v}`, u: `https://irocore.com/${v}/` };
  if (k === 'ws') return { t: `Wikisłownik: ${v}`, u: `https://pl.wiktionary.org/wiki/${slug}` };
  return { t: `Wikipedia (${k === 'en' ? 'angielska' : 'polska'}): ${v}`, u: `https://${k}.wikipedia.org/wiki/${slug}` };
}

export const COLORS = RAW.map(([id, pl, en, hex, cat, lvl, desc, src, orig, plNote]) => ({
  id, pl, en, hex: `#${hex}`, cat, lvl, desc, orig: orig ?? null, plNote: plNote ?? null,
  ref: src, src: src.map(source), img: IMAGES[id] ?? null,
}));
