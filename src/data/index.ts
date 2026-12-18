import { Question, QuizPack, TrickGuide } from '../types/quiz';
import { hclMockCoreCsQuestions } from './hclMockCoreCs';
import { hclMockAptitudeQuestions } from './hclMockAptitude';
import { hclPredictedQuestions } from './hclPredictedQuiz';
import { hclBerribotQuestions } from './hclBerribotMock';
import { sdFreshersMockQuestions } from './sdFreshersMock';
import { csObjectiveMockQuestions } from './csObjectiveMock';
import { bloodRelationQuestions, bloodRelationTricks } from './practiceBloodRelation';
import { distanceDirectionQuestions, distanceDirectionTricks } from './practiceDistanceDirection';
import { codingDecodingQuestions, codingDecodingTricks } from './practiceCodingDecoding';
import { percentageQuestions, percentageTricks } from './practicePercentage';
import { timeAndWorkQuestions, timeAndWorkTricks } from './practiceTimeAndWork';
import {
  logicalReasoningMixedQuestions,
  logicalReasoningMixedTricks,
  quantPracticeQuestions,
  quantPracticeTricks,
  verbalReasoningQuestions,
  verbalReasoningTricks,
} from './practicePastedSets';
import {
  analyticalReasoningQuestions,
  analyticalReasoningTricks,
  criticalReasoningQuestions,
  criticalReasoningTricks,
} from './practicePastedReasoning';

function splitPracticeSet(config: {
  baseId: string;
  baseTitle: string;
  partLabels: string[];
  sizes: number[];
  questions: Question[];
  tricks: TrickGuide;
  section: QuizPack['sections'][number];
  badgePrefix?: string;
}): QuizPack[] {
  const {
    baseId,
    baseTitle,
    partLabels,
    sizes,
    questions,
    tricks,
    section,
    badgePrefix = 'PRACTICE',
  } = config;

  let offset = 0;
  return sizes.map((size, idx) => {
    const slice = questions.slice(offset, offset + size).map((q, qIdx) => ({
      ...q,
      question_number: qIdx + 1,
    }));
    offset += size;
    const partNum = idx + 1;
    const label = partLabels[idx] ?? `Part ${partNum}`;
    return {
      id: `${baseId}-part-${partNum}`,
      title: `${baseTitle} — Set ${partNum}`,
      subtitle: `${label} • ${slice.length} Questions`,
      category: 'practice-set',
      kind: 'practice-set',
      badge: `${badgePrefix} • ${slice.length} Qs`,
      description: `Focused ${slice.length}-question practice module (${label}) with pre-quiz Trick Playbook & worked explanations.`,
      durationMinutes: Math.max(15, Math.round(slice.length * 1.1)),
      sections: [section],
      questions: slice,
      tricks,
    };
  });
}

export const MOCK_TEST_QUIZZES: QuizPack[] = [
  {
    id: 'hcl-mock-test',
    title: 'HCL-Mock Test',
    subtitle: 'Official Curated Bank • Core CS + Aptitude, Quant & LR',
    category: 'hcl-mock',
    kind: 'mock-test',
    badge: 'USER BANK • 85 Qs',
    description:
      'Complete HCL placement practice suite built from your question bank with crafted relatable options, code snippets, and step-by-step explanations. Practice Core CS Fundamentals and Aptitude Quant & LR separately or as a full 85-question mock.',
    durationMinutes: 75,
    sections: ['core-cs', 'aptitude-lr'],
    questions: [...hclMockAptitudeQuestions, ...hclMockCoreCsQuestions],
  },
  {
    id: 'hcl-expected-2026',
    title: 'HCL Expected Assessment 2026',
    subtitle: 'Research-Backed Mock • High-Probability HCLTech OA Pattern',
    category: 'hcl-expected',
    kind: 'mock-test',
    badge: 'PREDICTED • 40 Qs',
    description:
      'Curated after analyzing HCLTech Online Assessment patterns: C/Python/Java traps, DSA & sorting complexities, DBMS/ACID/SQL, OS synchronization & SJF, subnetting, and crisp Quant & LR problems.',
    durationMinutes: 45,
    sections: ['core-cs', 'aptitude-lr'],
    questions: hclPredictedQuestions,
  },
  {
    id: 'hcl-berribot-mock',
    title: 'HCL Berribot AI Assessment Mock',
    subtitle: 'Conversational Tech Probing + Debugging + STAR Behavioral',
    category: 'berribot',
    kind: 'mock-test',
    badge: 'BERRIBOT AI • 30 Qs',
    description:
      'Simulates HCLTech’s Berribot AI screening round: live code debugging, Python/Java/SQL deep-dives, system architecture & AI/ML follow-ups, plus analytical puzzles and STAR-method situational judgment.',
    durationMinutes: 35,
    sections: ['core-cs', 'aptitude-lr'],
    questions: hclBerribotQuestions,
  },
  {
    id: 'sd-freshers-mock',
    title: 'SD Freshers Comprehensive Mock',
    subtitle: 'LR + Quant + Verbal + Core CS + 2 Coding Subjective Problems',
    category: 'sd-freshers',
    kind: 'mock-test',
    badge: 'SUBJECTIVE + MCQ • 27 Qs',
    description:
      'Full 5-section Recruitment Examination for Software Developer Freshers: Logical Reasoning, Quantitative Aptitude, Verbal Ability, Core CS MCQs, plus 2 Coding Implementations (Binary Tree Overlap & In-Place Linked List Merge) with reference solutions.',
    durationMinutes: 90,
    sections: ['aptitude-lr', 'verbal', 'core-cs', 'coding'],
    questions: sdFreshersMockQuestions,
  },
  {
    id: 'cs-objective-mock',
    title: 'CS Technical Objective Mock',
    subtitle: 'DSA, C/C++ Pointers, OOP, DBMS, Trees, Heaps & Algorithms',
    category: 'cs-objective',
    kind: 'mock-test',
    badge: 'CORE CS • 35 Qs',
    description:
      'Dedicated 60-minute Technical Recruitment Objective Test covering BST complexities, C/C++ pointer & recursion outputs, Max-Heap construction, Circular Queue, Dijkstra, Merge Sort on Linked Lists, and C++ Virtual Functions.',
    durationMinutes: 60,
    sections: ['core-cs'],
    questions: csObjectiveMockQuestions,
  },
];

// Every single Practice Set strictly has 15 to 25 questions
export const PRACTICE_SET_QUIZZES: QuizPack[] = [
  {
    id: 'practice-blood-relation',
    title: 'Blood Relation Practice Set',
    subtitle: 'Family Trees, Coded Symbols & Pointing Puzzles',
    category: 'practice-set',
    kind: 'practice-set',
    badge: 'PRACTICE • 24 Qs',
    description:
      'Master multi-generation family trees and coded relation expressions with the Generation-Offset & Reverse-Scan Playbook before starting.',
    durationMinutes: 25,
    sections: ['aptitude-lr'],
    questions: bloodRelationQuestions,
    tricks: bloodRelationTricks,
  },
  ...splitPracticeSet({
    baseId: 'practice-distance-direction',
    baseTitle: 'Distance & Direction',
    partLabels: ['Shadows, Grids & Basic Turns (Q1–25)', 'Pythagorean & Algebraic Paths (Q26–50)'],
    sizes: [25, 25],
    questions: distanceDirectionQuestions,
    tricks: distanceDirectionTricks,
    section: 'aptitude-lr',
  }),
  ...splitPracticeSet({
    baseId: 'practice-coding-decoding',
    baseTitle: 'Coding & Decoding',
    partLabels: [
      'Number & Vowel/Consonant Rules (Q1–20)',
      'Opposite Sums & Letter Shifts (Q21–40)',
      'Progressive Shifts & Reversals (Q41–58)',
      'Sentence & Sorting Ciphers (Q59–76)',
      'Advanced Hybrid & Block Codes (Q77–94)',
    ],
    sizes: [20, 20, 18, 18, 18],
    questions: codingDecodingQuestions,
    tricks: codingDecodingTricks,
    section: 'aptitude-lr',
  }),
  ...splitPracticeSet({
    baseId: 'practice-percentage',
    baseTitle: 'Percentage Mastery',
    partLabels: [
      'Fractions, Ratios & Successive % (Q1–20)',
      'Mensuration, Invariance & Growth (Q21–40)',
      'Election Margin Problems I (Q41–60)',
      'Elections II & Pass-Mark Margins (Q61–80)',
      'Venn Diagrams, Price Cuts & Savings (Q81–100)',
    ],
    sizes: [20, 20, 20, 20, 20],
    questions: percentageQuestions,
    tricks: percentageTricks,
    section: 'aptitude-lr',
  }),
  ...splitPracticeSet({
    baseId: 'practice-time-and-work',
    baseTitle: 'Time & Work Competitive',
    partLabels: [
      'LCM Units, Alternate Days & Wages (Q1–15)',
      'Provisions, √(ab) & Pipes/Cisterns (Q16–30)',
    ],
    sizes: [15, 15],
    questions: timeAndWorkQuestions,
    tricks: timeAndWorkTricks,
    section: 'aptitude-lr',
    badgePrefix: 'COMPETITIVE',
  }),
  {
    id: 'practice-verbal-reasoning',
    title: 'Verbal Reasoning Practice Set',
    subtitle: 'Synonyms, Antonyms, Spellings, Voice, Narration & Grammar',
    category: 'practice-set',
    kind: 'practice-set',
    badge: 'PRACTICE • 15 Qs',
    description:
      'Crisp 15-question verbal drill covering synonyms/antonyms, double-letter spellings, idioms, active/passive voice, indirect speech, and proximity subject-verb rules.',
    durationMinutes: 15,
    sections: ['verbal'],
    questions: verbalReasoningQuestions,
    tricks: verbalReasoningTricks,
  },
  {
    id: 'practice-logical-reasoning',
    title: 'Logical Reasoning Mixed Practice Set',
    subtitle: 'Series, Syllogisms, Letter-Pairs, Calendars & Arguments',
    category: 'practice-set',
    kind: 'practice-set',
    badge: 'PRACTICE • 15 Qs',
    description:
      '15 multi-topic LR drills spanning geometric series, syllogisms, coded operators, alphabetical letter-pairs, and calendar day shifts.',
    durationMinutes: 18,
    sections: ['aptitude-lr'],
    questions: logicalReasoningMixedQuestions,
    tricks: logicalReasoningMixedTricks,
  },
  {
    id: 'practice-quant-aptitude',
    title: 'Quantitative Aptitude Practice Set',
    subtitle: 'Profit/Loss, Trains, CI/SI, Mixtures, HCF/LCM & Clocks',
    category: 'practice-set',
    kind: 'practice-set',
    badge: 'PRACTICE • 15 Qs',
    description:
      '15 essential quantitative problems covering CP=SP profit %, train crossing, compound interest, replacement mixtures, boat speed, and clock angles.',
    durationMinutes: 20,
    sections: ['aptitude-lr'],
    questions: quantPracticeQuestions,
    tricks: quantPracticeTricks,
  },
  {
    id: 'practice-analytical-reasoning',
    title: 'Analytical Reasoning Practice Set',
    subtitle: 'Seating, Painted Cubes, Dice, Clocks & Rank Interchange',
    category: 'practice-set',
    kind: 'practice-set',
    badge: 'PRACTICE • 15 Qs',
    description:
      '15 visual & analytical puzzles covering linear/circular seating, compass/clock rotation, rank interchange, painted 64-cube formulas, and dice opposite faces.',
    durationMinutes: 20,
    sections: ['aptitude-lr'],
    questions: analyticalReasoningQuestions,
    tricks: analyticalReasoningTricks,
  },
  {
    id: 'practice-critical-reasoning',
    title: 'Critical Reasoning Practice Set',
    subtitle: 'Assumptions, Course of Action, Cause-Effect & Strengthen/Weaken',
    category: 'practice-set',
    kind: 'practice-set',
    badge: 'PRACTICE • 15 Qs',
    description:
      '15 critical thinking scenarios testing implicit assumptions, proportional courses of action, common-cause effects, assertion-reason, and induced-demand weakening.',
    durationMinutes: 18,
    sections: ['aptitude-lr'],
    questions: criticalReasoningQuestions,
    tricks: criticalReasoningTricks,
  },
];

export const BUILT_IN_QUIZZES: QuizPack[] = [...MOCK_TEST_QUIZZES, ...PRACTICE_SET_QUIZZES];

export const SAMPLE_JSON_TEMPLATE = `[
  {
    "question_number": 1,
    "topic": "DBMS / SQL",
    "section": "core-cs",
    "question": "Which SQL clause is used to filter aggregated groups?",
    "options": ["HAVING", "WHERE", "ORDER BY", "DISTINCT"],
    "answer": "HAVING",
    "explanation": "HAVING filters groups created by GROUP BY, whereas WHERE filters rows beforehand."
  },
  {
    "question_number": 2,
    "topic": "Time & Work",
    "section": "aptitude-lr",
    "question": "A can finish a job in 10 days and B in 15 days. How long will both take together?",
    "options": ["6 days", "5 days", "8 days", "12 days"],
    "answer": "6 days",
    "explanation": "Combined rate = 1/10 + 1/15 = 1/6 per day, so 6 days."
  }
]`;

export const SAMPLE_CSV_TEMPLATE = `question_number,topic,section,question,code,option_a,option_b,option_c,option_d,answer,explanation
1,C Programming,core-cs,"What is the output of this C code?","int x = 7; printf(""%d"", x / 2);",3,3.5,4,1,3,"Integer division 7 / 2 truncates the decimal part to 3."
2,Percentages,aptitude-lr,"A number increases by 25% and then decreases by 20%. What is the net change?",,0% (No change),5% increase,5% decrease,10% increase,0% (No change),"1.25 * 0.80 = 1.00, meaning zero net change."`;
