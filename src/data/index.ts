import { QuizPack } from '../types/quiz';
import { hclMockCoreCsQuestions } from './hclMockCoreCs';
import { hclMockAptitudeQuestions } from './hclMockAptitude';
import { hclPredictedQuestions } from './hclPredictedQuiz';
import { hclBerribotQuestions } from './hclBerribotMock';

export const BUILT_IN_QUIZZES: QuizPack[] = [
  {
    id: 'hcl-mock-test',
    title: 'HCL-Mock Test',
    subtitle: 'Official Curated Bank • Core CS + Aptitude, Quant & LR',
    category: 'hcl-mock',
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
    badge: 'PREDICTED • 40 Qs',
    description:
      'Curated after analyzing HCLTech Online Assessment patterns and your mock bank: C/Python/Java traps, DSA & sorting complexities, DBMS/ACID/SQL, OS synchronization & SJF, subnetting, and crisp Quant & LR problems.',
    durationMinutes: 45,
    sections: ['core-cs', 'aptitude-lr'],
    questions: hclPredictedQuestions,
  },
  {
    id: 'hcl-berribot-mock',
    title: 'HCL Berribot AI Assessment Mock',
    subtitle: 'Conversational Tech Probing + Debugging + STAR Behavioral',
    category: 'berribot',
    badge: 'BERRIBOT AI • 30 Qs',
    description:
      'Simulates HCLTech’s Berribot AI screening round: live code debugging, Python/Java/SQL deep-dives, system architecture & AI/ML follow-ups, plus analytical puzzles and STAR-method situational judgment.',
    durationMinutes: 35,
    sections: ['core-cs', 'aptitude-lr'],
    questions: hclBerribotQuestions,
  },
];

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
