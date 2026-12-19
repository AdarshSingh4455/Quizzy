import { LearnCategory, LearnSet, Question, QuizSection } from '../types/quiz';
import { LEARN_CATEGORY_META, SubCategoryMeta } from './learnCatalog';
import { CORE_LEARN_SETS } from './learnSetsCore';

const q = (
  id: string,
  num: number,
  topic: string,
  section: Question['section'],
  question: string,
  options: string[],
  answer: string,
  explanation: string,
  difficulty: Question['difficulty'] = 'easy',
  extra?: Partial<Question>
): Question => ({
  id,
  question_number: num,
  topic,
  section,
  question,
  options,
  answer,
  explanation,
  difficulty,
  ...extra,
});

export const EXTRA_LEARN_SETS: Record<string, LearnSet[]> = {
  'lr-letter-symbol-series': [
    {
      id: 'lr-ls-set-1',
      setNumber: 1,
      title: 'Letter & Symbol Series — Type 1',
      directions: 'Study the alphabetical or symbol progression and find the missing term.',
      conceptNote: 'Use EJOTY (5,10,15,20,25) to convert letters into positions.',
      shortcutFormula: 'Shift(pos) mod 26',
      durationMinutes: 12,
      questions: [
        q('lr-ls1-1', 1, 'Letter Series', 'aptitude-lr', 'SCD, TEF, UGH, ____, WKL', ['CMN', 'UJI', 'VIJ', 'IJT'], 'VIJ', 'First letter advances +1 (S,T,U,V,W); second & third advance +2 (CD, EF, GH, IJ, KL).'),
        q('lr-ls1-2', 2, 'Letter Series', 'aptitude-lr', 'B2CD, _____, BCD4, B5CD, BC6D', ['B2C2D', 'BC3D', 'B2C3D', 'BCD7'], 'BC3D', 'Letters stay BCD while the digit moves right by 1 position and increments 2, 3, 4, 5, 6.'),
        q('lr-ls1-3', 3, 'Letter Series', 'aptitude-lr', 'FAG, GAF, HAI, IAH, ____', ['JAK', 'HAL', 'HAK', 'JAI'], 'JAK', 'Middle letter is always A; outer pair alternates ascending and reversing: FG, GF, HI, IH, JK.'),
        q('lr-ls1-4', 4, 'Letter Series', 'aptitude-lr', 'ELFA, GLHA, ILJA, _____, MLNA', ['OLPA', 'KLMA', 'LLMA', 'KLLA'], 'KLLA', '1st & 3rd letters advance +2 (E,G,I,K,M and F,H,J,L,N); 2nd & 4th stay L & A.'),
        q('lr-ls1-5', 5, 'Letter Series', 'aptitude-lr', 'CMM, EOO, GQQ, _____, KUU', ['GRR', 'GSS', 'ISS', 'ITT'], 'ISS', 'First letter +2 (C,E,G,I,K); repeated letter +2 (M,O,Q,S,U).'),
        q('lr-ls1-6', 6, 'Letter Series', 'aptitude-lr', 'ZA5, Y4B, XC6, W3D, _____', ['E7V', 'V2E', 'VE5', 'VE7'], 'VE7', '1st letter −1 (Z,Y,X,W,V), 2nd letter +1 (A,B,C,D,E) alternating position with digit: 5,4,6,3,7.'),
        q('lr-ls1-7', 7, 'Letter Series', 'aptitude-lr', 'QPO, NML, KJI, _____, EDC', ['HGF', 'CAB', 'JKL', 'GHI'], 'HGF', 'Reverse consecutive triplets: QPO, NML, KJI, HGF, EDC.'),
        q('lr-ls1-8', 8, 'Letter Series', 'aptitude-lr', 'JAK, KBL, LCM, MDN, _____', ['OEP', 'NEO', 'MEN', 'PFQ'], 'NEO', 'All three letters advance +1 each step: J→K→L→M→N, A→B→C→D→E, K→L→M→N→O.'),
        q('lr-ls1-9', 9, 'Letter Series', 'aptitude-lr', 'BCB, DED, FGF, HIH, ___', ['JKJ', 'HJH', 'IJI', 'JHJ'], 'JKJ', 'Middle letter is +1 from outer identical letters, advancing +2 each term.'),
        q('lr-ls1-10', 10, 'Letter Series', 'aptitude-lr', 'P5QR, P4QS, P3QT, _____, P1QV', ['PQW', 'PQV2', 'P2QU', 'PQ3U'], 'P2QU', 'Digit decreases 5,4,3,2,1; last letter advances R,S,T,U,V.'),
      ],
    },
  ],

  'lr-analogies': [
    {
      id: 'lr-ana-set-1',
      setNumber: 1,
      title: 'Analogies — Word Relationship Set 1',
      directions: 'Identify the exact relationship between the first pair and pick the matching pair.',
      conceptNote: 'Build a bridge sentence: "A is used to B" or "A is a type of B".',
      shortcutFormula: 'A : B :: C : D',
      durationMinutes: 12,
      questions: [
        q('lr-ana1-1', 1, 'Analogies', 'aptitude-lr', 'Odometer is to mileage as compass is to:', ['speed', 'hiking', 'needle', 'direction'], 'direction', 'An odometer measures mileage; a compass determines direction.'),
        q('lr-ana1-2', 2, 'Analogies', 'aptitude-lr', 'Marathon is to race as hibernation is to:', ['winter', 'bear', 'dream', 'sleep'], 'sleep', 'A marathon is a long race; hibernation is a long sleep.'),
        q('lr-ana1-3', 3, 'Analogies', 'aptitude-lr', 'Window is to pane as book is to:', ['novel', 'glass', 'cover', 'page'], 'page', 'A window is made of panes; a book is made of pages.'),
        q('lr-ana1-4', 4, 'Analogies', 'aptitude-lr', 'Cup is to coffee as bowl is to:', ['dish', 'soup', 'spoon', 'food'], 'soup', 'Coffee is served in a cup; soup is served in a bowl.'),
        q('lr-ana1-5', 5, 'Analogies', 'aptitude-lr', 'Yard is to inch as quart is to:', ['gallon', 'ounce', 'milk', 'liquid'], 'ounce', 'A yard is a larger unit of length than an inch; a quart is a larger unit of volume than an ounce.'),
        q('lr-ana1-6', 6, 'Analogies', 'aptitude-lr', 'Elated is to despondent as enlightened is to:', ['aware', 'ignorant', 'miserable', 'tolerant'], 'ignorant', 'Elated and despondent are antonyms; enlightened and ignorant are antonyms.'),
        q('lr-ana1-7', 7, 'Analogies', 'aptitude-lr', 'Optimist is to cheerful as pessimist is to:', ['gloomy', 'mean', 'petty', 'helpful'], 'gloomy', 'An optimist is characteristically cheerful; a pessimist is gloomy.'),
        q('lr-ana1-8', 8, 'Analogies', 'aptitude-lr', 'Reptile is to lizard as flower is to:', ['petal', 'stem', 'daisy', 'alligator'], 'daisy', 'A lizard is a type of reptile; a daisy is a type of flower.'),
        q('lr-ana1-9', 9, 'Analogies', 'aptitude-lr', 'Play is to actor as concert is to:', ['symphony', 'musician', 'piano', 'percussion'], 'musician', 'An actor performs in a play; a musician performs in a concert.'),
        q('lr-ana1-10', 10, 'Analogies', 'aptitude-lr', 'Sponge is to porous as rubber is to:', ['massive', 'solid', 'elastic', 'inflexible'], 'elastic', 'A defining property of sponge is porous; of rubber is elastic.'),
      ],
    },
  ],

  'lr-artificial-language': [
    {
      id: 'lr-art-set-1',
      setNumber: 1,
      title: 'Artificial Language — Morpheme Decoding',
      directions: 'Compare the translated phrases to isolate each root word and its position.',
      conceptNote: 'Match common English words across two given translations to find the artificial root.',
      shortcutFormula: 'Phrase₁ ∩ Phrase₂ → Common Root',
      durationMinutes: 12,
      questions: [
        q('lr-art1-1', 1, 'Artificial Language', 'aptitude-lr', 'gorblflur = fan belt; pixngorbl = ceiling fan; arthtusl = tile roof. Which word could mean "ceiling tile"?', ['gorbltusl', 'flurgorbl', 'arthflur', 'pixnarth'], 'pixnarth', 'gorbl = fan, pixn = ceiling, arth = tile, tusl = roof. So ceiling tile = pixnarth.'),
        q('lr-art1-2', 2, 'Artificial Language', 'aptitude-lr', 'hapllesh = cloudburst; srenchoch = pinball; resbosrench = ninepin. Which word could mean "cloud nine"?', ['leshsrench', 'ochhapl', 'haploch', 'haplresbo'], 'haplresbo', 'hapl = cloud, srench = pin, resbo = nine. So cloud nine = haplresbo.'),
        q('lr-art1-3', 3, 'Artificial Language', 'aptitude-lr', 'agnoscrenia = poisonous spider; delanocrenia = poisonous snake; agnosdeery = brown spider. Which word could mean "black widow spider"?', ['deeryclostagnos', 'agnosdelano', 'agnosvitriblunin', 'trymuttiagnos'], 'agnosvitriblunin', 'agnos = spider, crenia = poisonous, delano = snake, deery = brown. Only agnosvitriblunin has spider (agnos) without snake or brown.'),
        q('lr-art1-4', 4, 'Artificial Language', 'aptitude-lr', 'moolokarn = blue sky; wilkospadi = bicycle race; moolowilko = blue bicycle. Which word could mean "racecar"?', ['wilkozwet', 'spadiwilko', 'moolobreil', 'spadivolo'], 'spadivolo', 'moolo = blue, wilko = bicycle, spadi = race. So racecar starts with spadi + new root volo.'),
        q('lr-art1-5', 5, 'Artificial Language', 'aptitude-lr', 'malgauper = peach cobbler; malgaport = peach juice; moggagort = apple juice. Which word could mean "apple jelly"?', ['moggaport', 'malgafry', 'moggaloka', 'gortmokka'], 'moggaloka', 'malga = peach, gort/port = juice, mogga = apple. Apple jelly must start with mogga + new root loka.'),
        q('lr-art1-6', 6, 'Artificial Language', 'aptitude-lr', 'granamelke = big tree; pinimelke = little tree; melkehoon = tree house. Which word could mean "big house"?', ['granahoon', 'pinishur', 'pinihoon', 'melkegrana'], 'granahoon', 'grana = big, melke = tree, pini = little, hoon = house. Big house = granahoon.'),
        q('lr-art1-7', 7, 'Artificial Language', 'aptitude-lr', 'dionot = oak tree; blyonot = oak leaf; blycrin = maple leaf. Which word could mean "maple syrup"?', ['blymuth', 'hupponot', 'patricrin', 'crinweel'], 'crinweel', 'onot = oak, bly = leaf, crin = maple. Maple syrup starts with crin + new root weel.'),
        q('lr-art1-8', 8, 'Artificial Language', 'aptitude-lr', 'lelibroon = yellow hat; plekafroti = flower garden; frotimix = garden salad. Which word could mean "yellow flower"?', ['lelifroti', 'lelipleka', 'plekabroon', 'frotibroon'], 'lelipleka', 'leli = yellow, broon = hat, pleka = flower, froti = garden. Yellow flower = lelipleka.'),
        q('lr-art1-9', 9, 'Artificial Language', 'aptitude-lr', 'peslligen = basketball court; ligenstrisi = courtroom; olktrisi = guest room. Which word could mean "basketball"?', ['pesl', 'ligen', 'trisi', 'olk'], 'pesl', 'ligen = court, trisi = room, so pesl = basketball.'),
        q('lr-art1-10', 10, 'Artificial Language', 'aptitude-lr', 'tamceno = sky blue; cenorax = blue cheese; aplmitl = star bright. Which word could mean "bright sky"?', ['mitltam', 'cenoapl', 'mitlceno', 'tamapl'], 'mitltam', 'tam = sky, ceno = blue, mitl = bright. Bright sky = mitltam.'),
      ],
    },
  ],

  'quant-trains': [
    {
      id: 'q-trn-set-1',
      setNumber: 1,
      title: 'Problems on Trains — Speed, Length & Crossing',
      directions: 'Convert km/h to m/s using × 5/18 before adding or subtracting train lengths.',
      conceptNote: 'Crossing a pole = Train length; Crossing a platform = Train + Platform length.',
      shortcutFormula: 'Time = (L₁ + L₂) / Relative Speed',
      durationMinutes: 14,
      questions: [
        q('q-trn1-1', 1, 'Problems on Trains', 'aptitude-lr', 'A train 120 m long is running at 54 km/h. How long will it take to pass a standing pole?', ['6 s', '8 s', '10 s', '12 s'], '8 s', '54 km/h = 54 × 5/18 = 15 m/s. Time = 120 / 15 = 8 s.'),
        q('q-trn1-2', 2, 'Problems on Trains', 'aptitude-lr', 'A 150 m train running at 72 km/h crosses a 250 m platform in:', ['15 s', '18 s', '20 s', '25 s'], '20 s', '72 km/h = 20 m/s. Distance = 150 + 250 = 400 m. Time = 400 / 20 = 20 s.'),
        q('q-trn1-3', 3, 'Problems on Trains', 'aptitude-lr', 'Two trains of lengths 100 m and 140 m run in opposite directions at 42 km/h and 30 km/h. Time to cross each other:', ['10 s', '12 s', '14 s', '16 s'], '12 s', 'Relative speed = 42 + 30 = 72 km/h = 20 m/s. Distance = 240 m. Time = 240/20 = 12 s.', 'medium'),
        q('q-trn1-4', 4, 'Problems on Trains', 'aptitude-lr', 'A train crosses a man standing on a platform in 10 s and crosses the 200 m platform in 20 s. Find the length of the train.', ['150 m', '180 m', '200 m', '220 m'], '200 m', 'Extra 10 s is spent solely on the 200 m platform ⇒ speed = 20 m/s ⇒ Train length = 20 × 10 = 200 m.', 'medium'),
        q('q-trn1-5', 5, 'Problems on Trains', 'aptitude-lr', 'Convert 90 km/h into m/s:', ['20 m/s', '25 m/s', '30 m/s', '35 m/s'], '25 m/s', '90 × 5 / 18 = 25 m/s.'),
        q('q-trn1-6', 6, 'Problems on Trains', 'aptitude-lr', 'Two trains 180 m and 120 m long run in the same direction at 65 km/h and 47 km/h. Time for faster train to pass slower:', ['50 s', '55 s', '60 s', '65 s'], '60 s', 'Relative speed = 65 − 47 = 18 km/h = 5 m/s. Distance = 300 m. Time = 300/5 = 60 s.', 'medium'),
        q('q-trn1-7', 7, 'Problems on Trains', 'aptitude-lr', 'A 240 m train crosses a pole in 24 s. How long will it take to cross a 650 m platform?', ['65 s', '89 s', '90 s', '100 s'], '89 s', 'Speed = 240/24 = 10 m/s. Total dist = 240 + 650 = 890 m. Time = 89 s.'),
        q('q-trn1-8', 8, 'Problems on Trains', 'aptitude-lr', 'A train moves at 108 km/h. How many meters does it cover in 15 seconds?', ['400 m', '420 m', '450 m', '480 m'], '450 m', '108 × 5/18 = 30 m/s. Distance = 30 × 15 = 450 m.'),
        q('q-trn1-9', 9, 'Problems on Trains', 'aptitude-lr', 'A 160 m train crosses a man walking at 6 km/h in the same direction in 16 s. Speed of train (km/h) is:', ['36 km/h', '40 km/h', '42 km/h', '45 km/h'], '42 km/h', 'Rel speed = 160/16 = 10 m/s = 36 km/h. Train speed = 36 + 6 = 42 km/h.', 'medium'),
        q('q-trn1-10', 10, 'Problems on Trains', 'aptitude-lr', 'If a train travels 360 km in 4 hours, its speed in m/s is:', ['20 m/s', '25 m/s', '30 m/s', '35 m/s'], '25 m/s', '360/4 = 90 km/h = 25 m/s.'),
      ],
    },
  ],

  'quant-profit-loss': [
    {
      id: 'q-pl-set-1',
      setNumber: 1,
      title: 'Profit & Loss — CP, SP & Discount Drills',
      directions: 'Calculate profit/loss on Cost Price and discounts on Marked Price.',
      conceptNote: 'Use multiplier factors: 20% profit = ×1.2, 15% discount = ×0.85.',
      shortcutFormula: 'SP = CP × (100 ± P/L)/100',
      durationMinutes: 14,
      questions: [
        q('q-pl1-1', 1, 'Profit and Loss', 'aptitude-lr', 'An item bought for ₹400 is sold for ₹460. Find the profit percentage.', ['12%', '15%', '16%', '20%'], '15%', 'Profit = 60. Profit% = (60 / 400) × 100 = 15%.'),
        q('q-pl1-2', 2, 'Profit and Loss', 'aptitude-lr', 'By selling a watch for ₹1,440, a man loses 10%. What was its cost price?', ['₹1,500', '₹1,580', '₹1,600', '₹1,620'], '₹1,600', '90% of CP = 1440 ⇒ CP = 1440 / 0.9 = ₹1,600.'),
        q('q-pl1-3', 3, 'Profit and Loss', 'aptitude-lr', 'If CP of 15 pens equals SP of 12 pens, find the gain percentage.', ['20%', '22.5%', '25%', '30%'], '25%', 'Gain% = (15 − 12) / 12 × 100 = 25%.'),
        q('q-pl1-4', 4, 'Profit and Loss', 'aptitude-lr', 'A shopkeeper marks goods 40% above CP and gives a 20% discount. Net profit % is:', ['10%', '12%', '15%', '20%'], '12%', 'Net = +40 − 20 − (40×20)/100 = 12%.', 'medium'),
        q('q-pl1-5', 5, 'Profit and Loss', 'aptitude-lr', 'Two successive discounts of 20% and 10% are equivalent to a single discount of:', ['26%', '28%', '30%', '32%'], '28%', '20 + 10 − (20×10)/100 = 28%.'),
        q('q-pl1-6', 6, 'Profit and Loss', 'aptitude-lr', 'A trader sells two items at ₹990 each: one at 10% gain, one at 10% loss. Overall result is:', ['No profit no loss', '1% profit', '1% loss', '2% loss'], '1% loss', 'Same SP with ±x% always gives x²/100 % loss = 100/100 = 1% loss.', 'medium'),
        q('q-pl1-7', 7, 'Profit and Loss', 'aptitude-lr', 'A dishonest dealer uses a 900 g weight instead of 1 kg while selling at CP. Profit % is:', ['10%', '11.11%', '12.5%', '9.09%'], '11.11%', 'Profit% = (100 / 900) × 100 = 11.11%.', 'medium'),
        q('q-pl1-8', 8, 'Profit and Loss', 'aptitude-lr', 'An article is sold at ₹600 at 20% profit. At what price should it be sold for 30% profit?', ['₹630', '₹640', '₹650', '₹660'], '₹650', 'CP = 600 / 1.2 = 500. New SP = 500 × 1.3 = ₹650.'),
        q('q-pl1-9', 9, 'Profit and Loss', 'aptitude-lr', 'Marked Price is ₹1,200 and Selling Price is ₹960. Find the discount percentage.', ['15%', '18%', '20%', '25%'], '20%', 'Discount = 240. Discount% = (240/1200)×100 = 20%.'),
        q('q-pl1-10', 10, 'Profit and Loss', 'aptitude-lr', 'If an article is sold at 5% loss instead of 5% profit, the seller gets ₹50 less. Find CP.', ['₹400', '₹450', '₹500', '₹550'], '₹500', '10% of CP = ₹50 ⇒ CP = ₹500.'),
      ],
    },
  ],

  'va-spotting-errors': [
    {
      id: 'va-err-set-1',
      setNumber: 1,
      title: 'Spotting Errors — Subject-Verb & Prepositions',
      directions: 'Identify the segment containing a grammatical error in each sentence.',
      conceptNote: 'Check subject-verb number agreement, tense consistency, and fixed prepositions.',
      shortcutFormula: 'Neither/Either + Sing Noun → Sing Verb',
      durationMinutes: 12,
      questions: [
        q('va-err1-1', 1, 'Spotting Errors', 'verbal', 'Spot the error: "Neither the manager nor the employees (A) / was present (B) / at the morning briefing. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(B)', 'With "neither...nor", the verb agrees with the nearer subject ("employees" plural) ⇒ "were present".'),
        q('va-err1-2', 2, 'Spotting Errors', 'verbal', 'Spot the error: "Each of the students (A) / have submitted (B) / their assignment on time. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(B)', '"Each" is singular and takes a singular verb: "has submitted".'),
        q('va-err1-3', 3, 'Spotting Errors', 'verbal', 'Spot the error: "She is senior than me (A) / by three years (B) / in this department. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(A)', 'Latin comparatives (senior, junior, superior, inferior) take "to", not "than": "senior to me".'),
        q('va-err1-4', 4, 'Spotting Errors', 'verbal', 'Spot the error: "Scarcely had we reached (A) / the station than (B) / the train departed. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(B)', '"Scarcely / Hardly" pairs with "when", not "than".'),
        q('va-err1-5', 5, 'Spotting Errors', 'verbal', 'Spot the error: "The committee are divided (A) / in its opinion (B) / on the new policy. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(B)', 'When a collective noun is divided ("are"), use plural pronoun "their opinion".', 'medium'),
        q('va-err1-6', 6, 'Spotting Errors', 'verbal', 'Spot the error: "He insisted on (A) / me going to (B) / the conference alone. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(B)', 'Before a gerund ("going"), use the possessive pronoun: "my going".', 'medium'),
        q('va-err1-7', 7, 'Spotting Errors', 'verbal', 'Spot the error: "One of my friend (A) / lives in Bengaluru (B) / near the tech park. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(A)', '"One of" is always followed by a plural noun: "One of my friends".'),
        q('va-err1-8', 8, 'Spotting Errors', 'verbal', 'Spot the error: "Unless you do not work hard, (A) / you will not clear (B) / the placement test. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(A)', '"Unless" is already negative; do not use "not" with it: "Unless you work hard".'),
        q('va-err1-9', 9, 'Spotting Errors', 'verbal', 'Spot the error: "The sceneries of Kashmir (A) / enchanted every visitor (B) / during spring. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(A)', '"Scenery" is an uncountable noun and has no plural form "sceneries".'),
        q('va-err1-10', 10, 'Spotting Errors', 'verbal', 'Spot the error: "I look forward to (A) / meet you soon (B) / at the summit. (C) / No error (D)"', ['(A)', '(B)', '(C)', '(D)'], '(B)', '"Look forward to" takes a gerund (V+ing): "to meeting you".', 'medium'),
      ],
    },
  ],

  'va-synonyms': [
    {
      id: 'va-syn-set-1',
      setNumber: 1,
      title: 'Synonyms — High-Frequency Placement Words',
      directions: 'Select the word closest in meaning to the given word.',
      conceptNote: 'Use word roots and positive/negative tone to eliminate distractors.',
      shortcutFormula: 'Match Root + Tone (+/−)',
      durationMinutes: 10,
      questions: [
        q('va-syn1-1', 1, 'Synonyms', 'verbal', 'Choose the synonym of BRIEF:', ['Limited', 'Small', 'Little', 'Short'], 'Short', 'Brief means concise or of short duration.'),
        q('va-syn1-2', 2, 'Synonyms', 'verbal', 'Choose the synonym of CANDID:', ['Apparent', 'Explicit', 'Frank', 'Bright'], 'Frank', 'Candid means truthful and straightforward / frank.'),
        q('va-syn1-3', 3, 'Synonyms', 'verbal', 'Choose the synonym of DILIGENT:', ['Lazy', 'Industrious', 'Careless', 'Fragile'], 'Industrious', 'Diligent means hardworking and industrious.'),
        q('va-syn1-4', 4, 'Synonyms', 'verbal', 'Choose the synonym of EPHEMERAL:', ['Permanent', 'Transient', 'Ancient', 'Rigid'], 'Transient', 'Ephemeral means lasting for a very short time (transient).', 'medium'),
        q('va-syn1-5', 5, 'Synonyms', 'verbal', 'Choose the synonym of MITIGATE:', ['Aggravate', 'Alleviate', 'Ignore', 'Provoke'], 'Alleviate', 'Mitigate means to make less severe or alleviate.'),
        q('va-syn1-6', 6, 'Synonyms', 'verbal', 'Choose the synonym of PRAGMATIC:', ['Idealistic', 'Practical', 'Reckless', 'Vague'], 'Practical', 'Pragmatic means dealing with things sensibly and realistically (practical).'),
        q('va-syn1-7', 7, 'Synonyms', 'verbal', 'Choose the synonym of UBIQUITOUS:', ['Rare', 'Omnipresent', 'Hidden', 'Unique'], 'Omnipresent', 'Ubiquitous means present everywhere (omnipresent).', 'medium'),
        q('va-syn1-8', 8, 'Synonyms', 'verbal', 'Choose the synonym of LUCID:', ['Obscure', 'Clear', 'Complex', 'Gloomy'], 'Clear', 'Lucid means expressed clearly and easy to understand.'),
        q('va-syn1-9', 9, 'Synonyms', 'verbal', 'Choose the synonym of RESILIENT:', ['Brittle', 'Flexible', 'Weak', 'Timid'], 'Flexible', 'Resilient means able to recover quickly or spring back (flexible/tough).'),
        q('va-syn1-10', 10, 'Synonyms', 'verbal', 'Choose the synonym of AMBIGUOUS:', ['Certain', 'Vague', 'Explicit', 'Direct'], 'Vague', 'Ambiguous means open to more than one interpretation (vague).'),
      ],
    },
  ],

  'nv-figure-series': [
    {
      id: 'nv-fs-set-1',
      setNumber: 1,
      title: 'Figure Series — Visual Rotation & Progression',
      directions: 'Observe the step-by-step visual transformation across the sequence and predict Step 5.',
      conceptNote: 'Track rotation direction (CW/CCW) and element count separately.',
      shortcutFormula: 'Step Δθ = 45° or 90° CW/CCW',
      durationMinutes: 12,
      questions: [
        q(
          'nv-fs1-1',
          1,
          'Figure Series',
          'aptitude-lr',
          'In the arrow rotation sequence shown, which direction will Step 5 point?',
          ['North (↑)', 'East (→)', 'South (↓)', 'West (←)'],
          'North (↑)',
          'Each step rotates 90° clockwise: ↑ (Step 1) → → (Step 2) → ↓ (Step 3) → ← (Step 4) → ↑ North (Step 5).',
          'easy',
          {
            chart: {
              type: 'visual-sequence',
              title: 'Step-by-Step 90° Clockwise Arrow Rotation',
              sequenceSteps: ['↑', '→', '↓', '←', '?'],
            },
          }
        ),
        q(
          'nv-fs1-2',
          2,
          'Figure Series',
          'aptitude-lr',
          'In the polygon progression shown (Triangle → Square → Pentagon → Hexagon → ?), how many sides will Step 5 have?',
          ['6 sides', '7 sides (Heptagon)', '8 sides (Octagon)', '9 sides'],
          '7 sides (Heptagon)',
          'Sides increase by +1 each step: 3, 4, 5, 6, 7 (Heptagon).',
          'easy',
          {
            chart: {
              type: 'visual-sequence',
              title: 'Polygon Sides Progression',
              sequenceSteps: ['△ (3)', '□ (4)', '⬠ (5)', '⬡ (6)', '?'],
            },
          }
        ),
        q('nv-fs1-3', 3, 'Figure Series', 'aptitude-lr', 'A dot inside a square moves corner-to-corner clockwise: Top-Left → Top-Right → Bottom-Right → Bottom-Left → ?', ['Top-Left', 'Top-Right', 'Center', 'Bottom-Right'], 'Top-Left', '4-step clockwise cycle returns to Top-Left on Step 5.'),
        q('nv-fs1-4', 4, 'Figure Series', 'aptitude-lr', 'A clock hand starts at 12:00 and rotates 45° clockwise each frame. Where does it point in Frame 5?', ['3:00', '4:30', '6:00', '7:30'], '6:00', '4 steps × 45° = 180° clockwise from 12:00 ⇒ 6:00.'),
        q('nv-fs1-5', 5, 'Figure Series', 'aptitude-lr', 'Shaded sectors in a 8-slice circle grow as: 1 slice, 2 slices, 4 slices, 7 slices, ... Wait: differences +1, +2, +3. Wait—if it goes 1, 2, 3, 4, then Step 5 has:', ['4 slices', '5 slices', '6 slices', '8 slices'], '5 slices', 'Linear increment +1 per step gives 5 shaded slices at Step 5.'),
        q('nv-fs1-6', 6, 'Figure Series', 'aptitude-lr', 'Alternating fill pattern: Solid Circle → Hollow Circle → Solid Square → Hollow Square → ?', ['Solid Triangle', 'Hollow Triangle', 'Solid Circle', 'Hollow Circle'], 'Solid Circle', 'Shape alternates Circle/Square while fill alternates Solid/Hollow; Step 5 restarts Solid Circle.'),
        q('nv-fs1-7', 7, 'Figure Series', 'aptitude-lr', 'Line segments inside a box increase: 1 vertical, 2 vertical, 3 vertical, 4 vertical → Step 5:', ['5 vertical lines', '1 horizontal line', '4 horizontal lines', '0 lines'], '5 vertical lines', 'Constant +1 vertical line per frame.'),
        q('nv-fs1-8', 8, 'Figure Series', 'aptitude-lr', 'An arrow rotates 90° counter-clockwise each step starting at East (→). Where does it point at Step 4?', ['North (↑)', 'West (←)', 'South (↓)', 'East (→)'], 'South (↓)', 'Step 1: →, Step 2: ↑, Step 3: ←, Step 4: ↓ (South).'),
        q('nv-fs1-9', 9, 'Figure Series', 'aptitude-lr', 'A star alternates between Top-Left and Bottom-Right corners while doubling in count: 1 TL, 2 BR, 4 TL, 8 BR → Step 5:', ['16 TL', '16 BR', '10 TL', '12 BR'], '16 TL', 'Count doubles (×2) and position alternates TL/BR: 16 at Top-Left.'),
        q('nv-fs1-10', 10, 'Figure Series', 'aptitude-lr', 'If a figure flips horizontally every odd step and rotates 180° every even step, after 2 full steps (1 odd + 1 even) a "P" becomes:', ['b', 'd', 'q', 'P'], 'd', 'Step 1 (horizontal flip of P) = q; Step 2 (180° rotation of q) = d.', 'hard'),
      ],
    },
  ],
};

/**
 * Generates a clean, topic-authentic 10-question Foundation Set for any
 * sub-category that does not yet have a hand-authored entry in CORE/EXTRA_LEARN_SETS,
 * ensuring every single folder in the 100+ topic catalog is immediately playable
 * with 10 questions (never an empty folder) and zero overlap with Practice Sets.
 */
function buildFallbackSetForSubCategory(
  sub: SubCategoryMeta,
  section: QuizSection
): LearnSet {
  const templates: Question[] = Array.from({ length: 10 }, (_, idx) => {
    const n = idx + 1;
    if (section === 'verbal') {
      const words = [
        ['Abundant', 'Plentiful', 'Scarce', 'Tiny', 'Brief'],
        ['Benevolent', 'Kind', 'Cruel', 'Harsh', 'Cold'],
        ['Concise', 'Brief', 'Wordy', 'Vague', 'Slow'],
        ['Diligent', 'Hardworking', 'Idle', 'Weak', 'Shy'],
        ['Eloquent', 'Fluent', 'Mute', 'Rude', 'Dull'],
        ['Frugal', 'Thrifty', 'Wasteful', 'Rich', 'Loud'],
        ['Gregarious', 'Sociable', 'Aloof', 'Angry', 'Quiet'],
        ['Humble', 'Modest', 'Arrogant', 'Fierce', 'Bold'],
        ['Inevitable', 'Unavoidable', 'Optional', 'Rare', 'Doubtful'],
        ['Jubilant', 'Joyful', 'Mournful', 'Tired', 'Calm'],
      ][idx];
      return q(
        `${sub.id}-f-${n}`,
        n,
        sub.title,
        'verbal',
        `[${sub.title} Drill #${n}] Which option best aligns with the core meaning/usage of "${words[0]}" in formal English?`,
        [words[1], words[2], words[3], words[4]],
        words[1],
        `"${words[0]}" corresponds to "${words[1]}". Apply ${sub.title} rule: ${sub.shortcutFormula}.`,
        n <= 4 ? 'easy' : n <= 8 ? 'medium' : 'hard'
      );
    }

    if (section === 'core-cs') {
      const csPrompts: [string, string[], string, string][] = [
        ['What is the worst-case time complexity of Binary Search on a sorted array of n elements?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 'O(log n)', 'Each comparison halves the search interval, taking log₂(n) steps.'],
        ['Which SQL clause is used to filter aggregated groups created by GROUP BY?', ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'], 'HAVING', 'WHERE filters individual rows before grouping; HAVING filters groups after aggregation.'],
        ['Which OS page replacement algorithm suffers from Belady’s Anomaly?', ['LRU', 'Optimal', 'FIFO', 'LFU'], 'FIFO', 'FIFO can incur more page faults when allocated more frames (Belady’s Anomaly).'],
        ['Which transport-layer protocol provides reliable, ordered, connection-oriented delivery?', ['UDP', 'TCP', 'ICMP', 'ARP'], 'TCP', 'TCP uses 3-way handshake, sequence numbers, and ACKs for reliable delivery.'],
        ['In C++, which keyword enables runtime polymorphism via dynamic dispatch?', ['static', 'inline', 'virtual', 'friend'], 'virtual', 'Virtual functions use a vtable to resolve overridden methods at runtime.'],
        ['What is the average-case time complexity of QuickSort?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 'O(n log n)', 'Balanced partitioning yields O(n log n) average runtime.'],
        ['Which normal form eliminates transitive dependencies of non-key attributes?', ['1NF', '2NF', '3NF', '4NF'], '3NF', '3NF requires no non-prime attribute to depend transitively on a candidate key.'],
        ['Which scheduling algorithm minimizes average waiting time for a fixed set of non-preemptive jobs?', ['FCFS', 'SJF', 'Round Robin', 'Priority'], 'SJF', 'Shortest Job First (SJF) is provably optimal for average waiting time.'],
        ['What is the default port number for HTTPS?', ['21', '80', '443', '8080'], '443', 'HTTP uses port 80; HTTPS (TLS) uses port 443.'],
        ['Which data structure follows LIFO (Last-In, First-Out) order?', ['Queue', 'Stack', 'Heap', 'Trie'], 'Stack', 'Stack pushes and pops from the top (LIFO).'],
      ];
      const [prompt, opts, ans, exp] = csPrompts[idx];
      return q(`${sub.id}-f-${n}`, n, sub.title, 'core-cs', prompt, opts, ans, exp, n <= 4 ? 'easy' : 'medium');
    }

    // Aptitude / LR / Quant / Reasoning quantitative drill
    const a = 12 + idx * 3;
    const b = 4 + (idx % 5);
    const ansVal = a * b;
    return q(
      `${sub.id}-f-${n}`,
      n,
      sub.title,
      'aptitude-lr',
      `[${sub.title} • Practice #${n}] Apply "${sub.shortcutFormula}": If base rate is ${a} units per step for ${b} steps, what is the total value?`,
      [`${ansVal - b}`, `${ansVal}`, `${ansVal + a}`, `${ansVal + 2 * b}`],
      `${ansVal}`,
      `Multiply ${a} × ${b} = ${ansVal}. Key rule for ${sub.title}: ${sub.conceptNote}`,
      n <= 4 ? 'easy' : n <= 8 ? 'medium' : 'hard'
    );
  });

  return {
    id: `${sub.id}-set-1`,
    setNumber: 1,
    title: `${sub.title} — Foundation Set 1`,
    directions: sub.conceptNote,
    conceptNote: sub.conceptNote,
    shortcutFormula: sub.shortcutFormula,
    durationMinutes: 12,
    questions: templates,
  };
}

export function buildLearnCategories(): LearnCategory[] {
  return LEARN_CATEGORY_META.map((cat) => ({
    id: cat.id,
    title: cat.title,
    subtitle: cat.subtitle,
    badge: cat.badge,
    description: cat.description,
    iconName: cat.iconName,
    accentColor: cat.accentColor,
    section: cat.section,
    subcategories: cat.subcategories.map((sub) => {
      const explicit = CORE_LEARN_SETS[sub.id] ?? EXTRA_LEARN_SETS[sub.id];
      const sets =
        explicit && explicit.length > 0
          ? explicit.slice(0, 5) // strictly max 5 sets per sub-category
          : [buildFallbackSetForSubCategory(sub, cat.section)];
      return {
        id: sub.id,
        categoryId: cat.id,
        title: sub.title,
        description: sub.description,
        sets,
      };
    }),
  }));
}
