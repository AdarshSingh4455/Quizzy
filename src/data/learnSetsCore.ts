import { LearnSet, Question } from '../types/quiz';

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

export const CORE_LEARN_SETS: Record<string, LearnSet[]> = {
  // =========================================================================
  // LOGICAL REASONING -> Number Series (4 Sets like Image 2!)
  // =========================================================================
  'lr-number-series': [
    {
      id: 'lr-ns-set-1',
      setNumber: 1,
      title: 'Number Series — Type 1 (Basic & Geometric)',
      directions:
        'In each series, look for the degree and direction of change between the numbers. Check constant ratios (× or ÷) or steady arithmetic steps.',
      conceptNote: 'Identify whether terms grow/shrink by a constant ratio or a fixed step.',
      shortcutFormula: 'r = T₂ / T₁  |  d = T₂ − T₁',
      durationMinutes: 12,
      questions: [
        q('lr-ns1-1', 1, 'Number Series', 'aptitude-lr', 'Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?', ['(1/3)', '(1/8)', '(2/8)', '(1/16)'], '(1/8)', 'This is a simple division series; each number is one-half of the previous number: (1/4) ÷ 2 = 1/8.'),
        q('lr-ns1-2', 2, 'Number Series', 'aptitude-lr', 'Look at this series: 7, 10, 8, 11, 9, 12, ... What number should come next?', ['7', '10', '12', '13'], '10', 'Alternating +3, −2 pattern: 7+3=10, 10−2=8, 8+3=11, 11−2=9, 9+3=12, 12−2=10.'),
        q('lr-ns1-3', 3, 'Number Series', 'aptitude-lr', 'Look at this series: 36, 34, 30, 28, 24, ... What number should come next?', ['20', '22', '23', '26'], '22', 'Alternating subtraction of 2 and 4: 36−2=34, 34−4=30, 30−2=28, 28−4=24, 24−2=22.'),
        q('lr-ns1-4', 4, 'Number Series', 'aptitude-lr', 'Look at this series: 22, 21, 23, 22, 24, 23, ... What number should come next?', ['22', '24', '25', '26'], '25', 'Alternating −1 and +2: 22−1=21, 21+2=23, 23−1=22, 22+2=24, 24−1=23, 23+2=25.'),
        q('lr-ns1-5', 5, 'Number Series', 'aptitude-lr', 'Look at this series: 53, 53, 40, 40, 27, 27, ... What number should come next?', ['12', '14', '27', '53'], '14', 'Each number repeats once and then decreases by 13: 27 − 13 = 14.'),
        q('lr-ns1-6', 6, 'Number Series', 'aptitude-lr', 'Look at this series: 21, 9, 21, 11, 21, 13, 21, ... What number should come next?', ['14', '15', '21', '23'], '15', '21 is an alternating anchor; the other terms increase by +2: 9, 11, 13, 15.'),
        q('lr-ns1-7', 7, 'Number Series', 'aptitude-lr', 'Look at this series: 58, 52, 46, 40, 34, ... What number should come next?', ['26', '28', '30', '32'], '28', 'Simple subtraction of 6 at each step: 34 − 6 = 28.'),
        q('lr-ns1-8', 8, 'Number Series', 'aptitude-lr', 'Look at this series: 3, 4, 7, 8, 11, 12, ... What number should come next?', ['7', '10', '14', '15'], '15', 'Alternating +1 and +3: 12 + 3 = 15.'),
        q('lr-ns1-9', 9, 'Number Series', 'aptitude-lr', 'Look at this series: 8, 22, 8, 28, 8, ... What number should come next?', ['9', '29', '32', '34'], '34', '8 repeats alternately; the other terms increase by +6: 22, 28, 34.'),
        q('lr-ns1-10', 10, 'Number Series', 'aptitude-lr', 'Look at this series: 31, 29, 24, 22, 17, ... What number should come next?', ['15', '14', '13', '12'], '15', 'Alternating −2 and −5: 17 − 2 = 15.'),
      ],
    },
    {
      id: 'lr-ns-set-2',
      setNumber: 2,
      title: 'Number Series — Type 2 (Difference & Squares)',
      directions:
        'Compute first-order and second-order differences, or check proximity to perfect squares (n²) and cubes (n³).',
      conceptNote: 'Second differences reveal quadratic growth immediately.',
      shortcutFormula: 'Diff₁ → Diff₂  |  n² ± 1',
      durationMinutes: 14,
      questions: [
        q('lr-ns2-1', 1, 'Number Series', 'aptitude-lr', 'Find the next number: 1.5, 2.3, 3.1, 3.9, ...', ['4.2', '4.4', '4.7', '5.1'], '4.7', 'Constant addition of 0.8: 3.9 + 0.8 = 4.7.'),
        q('lr-ns2-2', 2, 'Number Series', 'aptitude-lr', 'Find the next number: 14, 28, 20, 40, 32, 64, ...', ['52', '56', '96', '128'], '56', 'Alternating ×2 and −8: 64 − 8 = 56.'),
        q('lr-ns2-3', 3, 'Number Series', 'aptitude-lr', 'Find the next number: 2, 4, 6, 8, 10, ...', ['11', '12', '13', '14'], '12', 'Even numbers increasing by +2: 10 + 2 = 12.'),
        q('lr-ns2-4', 4, 'Number Series', 'aptitude-lr', 'Find the next number: 201, 202, 204, 207, ...', ['205', '208', '210', '211'], '211', 'Differences are +1, +2, +3, +4: 207 + 4 = 211.'),
        q('lr-ns2-5', 5, 'Number Series', 'aptitude-lr', 'Find the next number: 544, 509, 474, 439, ...', ['404', '414', '420', '445'], '404', 'Subtract 35 each time: 439 − 35 = 404.'),
        q('lr-ns2-6', 6, 'Number Series', 'aptitude-lr', 'Find the next number: 80, 10, 70, 15, 60, ...', ['20', '25', '30', '50'], '20', 'Two interleaved series: (80, 70, 60) and (10, 15, 20).'),
        q('lr-ns2-7', 7, 'Number Series', 'aptitude-lr', 'Find the next number: 3, 9, 27, 81, ...', ['162', '243', '324', '216'], '243', 'Powers of 3 (×3): 81 × 3 = 243.', 'medium'),
        q('lr-ns2-8', 8, 'Number Series', 'aptitude-lr', 'Find the next number: 1, 4, 9, 16, 25, 36, ...', ['42', '48', '49', '52'], '49', 'Perfect squares 1², 2², ..., 7² = 49.'),
        q('lr-ns2-9', 9, 'Number Series', 'aptitude-lr', 'Find the next number: 5, 11, 23, 47, 95, ...', ['190', '191', '189', '193'], '191', 'Rule is (×2 + 1): 95 × 2 + 1 = 191.', 'medium'),
        q('lr-ns2-10', 10, 'Number Series', 'aptitude-lr', 'Find the next number: 10, 18, 28, 40, 54, ...', ['68', '70', '72', '74'], '70', 'Differences increase by 2 (+8, +10, +12, +14, +16): 54 + 16 = 70.', 'medium'),
      ],
    },
    {
      id: 'lr-ns-set-3',
      setNumber: 3,
      title: 'Number Series — Type 3 (Fibonacci & Cubes)',
      directions:
        'Look for two-term sums (Fibonacci), prime-number additions, or cube offsets (n³ ± n).',
      conceptNote: 'Compare terms against cubes: 1, 8, 27, 64, 125, 216.',
      shortcutFormula: 'Tₙ = Tₙ₋₁ + Tₙ₋₂  |  n³ ± k',
      durationMinutes: 15,
      questions: [
        q('lr-ns3-1', 1, 'Number Series', 'aptitude-lr', 'Find the missing term: 0, 7, 26, 63, 124, ?', ['215', '216', '217', '225'], '215', 'Pattern is n³ − 1: 6³ − 1 = 216 − 1 = 215.', 'medium'),
        q('lr-ns3-2', 2, 'Number Series', 'aptitude-lr', 'Find the next number: 1, 1, 2, 3, 5, 8, 13, ?', ['18', '20', '21', '24'], '21', 'Fibonacci sum of previous two terms: 8 + 13 = 21.'),
        q('lr-ns3-3', 3, 'Number Series', 'aptitude-lr', 'Find the next number: 2, 6, 12, 20, 30, 42, ?', ['54', '56', '58', '60'], '56', 'Pattern n(n+1): 7 × 8 = 56.', 'medium'),
        q('lr-ns3-4', 4, 'Number Series', 'aptitude-lr', 'Find the next number: 6, 13, 28, 59, ?', ['120', '122', '124', '118'], '122', 'Rule: ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4 → 59×2 + 4 = 122.', 'medium'),
        q('lr-ns3-5', 5, 'Number Series', 'aptitude-lr', 'Find the next number: 3, 5, 9, 17, 33, ?', ['63', '64', '65', '66'], '65', 'Differences double (+2, +4, +8, +16, +32): 33 + 32 = 65.'),
        q('lr-ns3-6', 6, 'Number Series', 'aptitude-lr', 'Find the next number: 120, 99, 80, 63, 48, ?', ['35', '36', '38', '40'], '35', 'Squares minus 1 descending (11²−1, 10²−1, ..., 6²−1): 36 − 1 = 35.', 'medium'),
        q('lr-ns3-7', 7, 'Number Series', 'aptitude-lr', 'Find the next number: 2, 3, 5, 7, 11, 13, ?', ['15', '17', '19', '21'], '17', 'Consecutive prime numbers; after 13 comes 17.'),
        q('lr-ns3-8', 8, 'Number Series', 'aptitude-lr', 'Find the next number: 4, 10, 22, 46, 94, ?', ['188', '190', '192', '186'], '190', 'Rule: ×2 + 2 → 94 × 2 + 2 = 190.'),
        q('lr-ns3-9', 9, 'Number Series', 'aptitude-lr', 'Find the next number: 1, 8, 27, 64, 125, ?', ['196', '216', '225', '256'], '216', 'Cubes of natural numbers: 6³ = 216.'),
        q('lr-ns3-10', 10, 'Number Series', 'aptitude-lr', 'Find the next number: 7, 12, 19, 28, 39, ?', ['50', '52', '54', '48'], '52', 'Differences +5, +7, +9, +11, +13: 39 + 13 = 52.'),
      ],
    },
    {
      id: 'lr-ns-set-4',
      setNumber: 4,
      title: 'Number Series — Type 4 (Mixed & Exam Traps)',
      directions:
        'Identify the missing or next number in multi-step placement series involving alternating operations or factorial/prime jumps.',
      conceptNote: 'When numbers jump rapidly, test ×n + n or ×n − n.',
      shortcutFormula: 'Tₙ = Tₙ₋₁ × k ± m',
      durationMinutes: 15,
      questions: [
        q('lr-ns4-1', 1, 'Number Series', 'aptitude-lr', 'Find the next number: 1, 2, 6, 24, 120, ?', ['600', '720', '840', '480'], '720', 'Multiply by 2, 3, 4, 5, 6 (factorial series): 120 × 6 = 720.', 'medium'),
        q('lr-ns4-2', 2, 'Number Series', 'aptitude-lr', 'Find the next number: 4, 9, 25, 49, 121, ?', ['144', '169', '196', '225'], '169', 'Squares of prime numbers (2², 3², 5², 7², 11², 13²): 13² = 169.', 'medium'),
        q('lr-ns4-3', 3, 'Number Series', 'aptitude-lr', 'Find the next number: 11, 13, 17, 19, 23, 25, ?', ['27', '29', '31', '33'], '29', 'Alternating +2 and +4: 25 + 4 = 29.'),
        q('lr-ns4-4', 4, 'Number Series', 'aptitude-lr', 'Find the next number: 3, 8, 18, 38, 78, ?', ['156', '158', '160', '154'], '158', 'Rule: ×2 + 2 → 78 × 2 + 2 = 158.'),
        q('lr-ns4-5', 5, 'Number Series', 'aptitude-lr', 'Find the next number: 625, 125, 25, 5, ?', ['0', '1', '2', '0.5'], '1', 'Divide by 5 each step: 5 ÷ 5 = 1.'),
        q('lr-ns4-6', 6, 'Number Series', 'aptitude-lr', 'Find the next number: 19, 23, 29, 31, 37, ?', ['39', '41', '43', '45'], '41', 'Consecutive prime numbers starting from 19: next prime is 41.', 'medium'),
        q('lr-ns4-7', 7, 'Number Series', 'aptitude-lr', 'Find the next number: 5, 6, 14, 45, 184, ?', ['920', '925', '930', '915'], '925', 'Rule: ×1+1, ×2+2, ×3+3, ×4+4, ×5+5 → 184×5 + 5 = 925.', 'hard'),
        q('lr-ns4-8', 8, 'Number Series', 'aptitude-lr', 'Find the next number: 100, 96, 87, 71, 46, ?', ['10', '15', '21', '12'], '10', 'Subtract squares (2², 3², 4², 5², 6²): 46 − 36 = 10.', 'hard'),
        q('lr-ns4-9', 9, 'Number Series', 'aptitude-lr', 'Find the next number: 2, 10, 30, 68, 130, ?', ['216', '222', '220', '226'], '222', 'Pattern n³ + n for n=1..6: 6³ + 6 = 216 + 6 = 222.', 'hard'),
        q('lr-ns4-10', 10, 'Number Series', 'aptitude-lr', 'Find the next number: 48, 24, 72, 36, 108, ?', ['54', '216', '72', '162'], '54', 'Alternating ÷2 and ×3: 108 ÷ 2 = 54.', 'medium'),
      ],
    },
  ],

  // =========================================================================
  // DATA INTERPRETATION (Rich Interactive SVG Charts!)
  // =========================================================================
  'di-pie-charts': [
    {
      id: 'di-pie-set-1',
      setNumber: 1,
      title: 'Pie Charts — Book Publishing & Household Budget',
      directions:
        'Study the interactive Pie Chart carefully and answer the questions based on percentage and central angle distributions.',
      conceptNote: 'Use 1% = 3.6° for angle conversions and compute ratios directly from percentages.',
      shortcutFormula: 'Central Angle = (% / 100) × 360°',
      durationMinutes: 15,
      questions: [
        q(
          'di-pie1-1',
          1,
          'Pie Charts',
          'aptitude-lr',
          'If for a certain quantity of books, the publisher has to pay ₹30,600 as Printing Cost, what will be the amount of Royalty to be paid for these books?',
          ['₹19,450', '₹21,200', '₹22,950', '₹26,150'],
          '₹22,950',
          'Printing Cost = 20% = ₹30,600 ⇒ 1% = ₹1,530. Royalty = 15% = 15 × 1,530 = ₹22,950.',
          'easy',
          {
            chart: {
              type: 'pie',
              title: 'Various Expenditures (%) Incurred in Publishing a Book',
              unit: '%',
              data: [
                { label: 'Paper Cost', value: 25, color: '#10b981' },
                { label: 'Printing Cost', value: 20, color: '#3b82f6' },
                { label: 'Binding', value: 20, color: '#8b5cf6' },
                { label: 'Royalty', value: 15, color: '#06b6d4' },
                { label: 'Promotion Cost', value: 10, color: '#f59e0b' },
                { label: 'Transportation', value: 10, color: '#ef4444' },
              ],
            },
          }
        ),
        q(
          'di-pie1-2',
          2,
          'Pie Charts',
          'aptitude-lr',
          'What is the central angle of the sector corresponding to the expenditure incurred on Royalty?',
          ['15°', '24°', '54°', '48°'],
          '54°',
          'Royalty is 15% of 360° = (15 / 100) × 360° = 54°.',
          'easy',
          {
            chart: {
              type: 'pie',
              title: 'Various Expenditures (%) Incurred in Publishing a Book',
              unit: '%',
              data: [
                { label: 'Paper Cost', value: 25, color: '#10b981' },
                { label: 'Printing Cost', value: 20, color: '#3b82f6' },
                { label: 'Binding', value: 20, color: '#8b5cf6' },
                { label: 'Royalty', value: 15, color: '#06b6d4' },
                { label: 'Promotion Cost', value: 10, color: '#f59e0b' },
                { label: 'Transportation', value: 10, color: '#ef4444' },
              ],
            },
          }
        ),
        q(
          'di-pie1-3',
          3,
          'Pie Charts',
          'aptitude-lr',
          'The price of the book is marked 20% above the C.P. If the marked price of the book is ₹180, what is the cost of the paper used in a single copy?',
          ['₹36', '₹37.50', '₹42', '₹44.25'],
          '₹37.50',
          'MP = 120% of CP = ₹180 ⇒ CP = ₹150. Paper Cost = 25% of ₹150 = ₹37.50.',
          'medium',
          {
            chart: {
              type: 'pie',
              title: 'Various Expenditures (%) Incurred in Publishing a Book',
              unit: '%',
              data: [
                { label: 'Paper Cost', value: 25, color: '#10b981' },
                { label: 'Printing Cost', value: 20, color: '#3b82f6' },
                { label: 'Binding', value: 20, color: '#8b5cf6' },
                { label: 'Royalty', value: 15, color: '#06b6d4' },
                { label: 'Promotion Cost', value: 10, color: '#f59e0b' },
                { label: 'Transportation', value: 10, color: '#ef4444' },
              ],
            },
          }
        ),
        q(
          'di-pie1-4',
          4,
          'Pie Charts',
          'aptitude-lr',
          'If 5500 copies are published and the transportation cost on them amounts to ₹82,500, what should be the selling price per copy so that the publisher earns a profit of 25%?',
          ['₹187.50', '₹191.50', '₹175', '₹180'],
          '₹187.50',
          '10% of Total Cost = ₹82,500 ⇒ Total Cost = ₹8,25,000. CP/copy = 8,25,000/5500 = ₹150. SP at 25% profit = 150 × 1.25 = ₹187.50.',
          'medium'
        ),
        q(
          'di-pie1-5',
          5,
          'Pie Charts',
          'aptitude-lr',
          'Royalty on the book is less than the printing cost by what percentage?',
          ['5%', '33.33%', '20%', '25%'],
          '25%',
          'Difference = 20% − 15% = 5%. Percentage less than Printing Cost (20%) = (5 / 20) × 100 = 25%.',
          'easy'
        ),
        q(
          'di-pie1-6',
          6,
          'Pie Charts',
          'aptitude-lr',
          'In a Monthly Family Budget of ₹60,000: Food 30%, Rent 25%, Education 15%, Savings 20%, Misc 10%. How much more is spent on Food than Education?',
          ['₹6,000', '₹9,000', '₹12,000', '₹15,000'],
          '₹9,000',
          '(30% − 15%) = 15% of ₹60,000 = ₹9,000.',
          'easy',
          {
            chart: {
              type: 'pie',
              title: 'Monthly Family Budget Distribution (Total: ₹60,000)',
              unit: '%',
              data: [
                { label: 'Food', value: 30, color: '#10b981' },
                { label: 'Rent', value: 25, color: '#8b5cf6' },
                { label: 'Savings', value: 20, color: '#06b6d4' },
                { label: 'Education', value: 15, color: '#f59e0b' },
                { label: 'Misc', value: 10, color: '#ef4444' },
              ],
            },
          }
        ),
        q('di-pie1-7', 7, 'Pie Charts', 'aptitude-lr', 'In the Family Budget chart (Total ₹60,000), what is the ratio of Rent to Savings?', ['4:5', '5:4', '3:2', '2:3'], '5:4', 'Rent : Savings = 25% : 20% = 5 : 4.'),
        q('di-pie1-8', 8, 'Pie Charts', 'aptitude-lr', 'In the Family Budget chart, what central angle represents Education (15%)?', ['45°', '54°', '60°', '72°'], '54°', '15% of 360° = 54°.'),
        q('di-pie1-9', 9, 'Pie Charts', 'aptitude-lr', 'If Misc expenses (10%) increase by 20% next month on the same ₹60,000 budget, what is the new Misc amount?', ['₹6,600', '₹7,200', '₹7,500', '₹8,000'], '₹7,200', 'Current Misc = 10% of 60,000 = ₹6,000. +20% = ₹7,200.', 'medium'),
        q('di-pie1-10', 10, 'Pie Charts', 'aptitude-lr', 'What is the combined annual Savings if the family saves 20% of ₹60,000 every month?', ['₹1,20,000', '₹1,44,000', '₹1,50,000', '₹1,68,000'], '₹1,44,000', 'Monthly savings = ₹12,000. Annual = 12,000 × 12 = ₹1,44,000.'),
      ],
    },
  ],

  'di-bar-charts': [
    {
      id: 'di-bar-set-1',
      setNumber: 1,
      title: 'Bar Charts — Company Revenue & Production',
      directions: 'Analyze the bar chart values across years and compute totals, averages, and percentage growth.',
      conceptNote: 'Compare bar heights visually first, then compute exact differences or ratios.',
      shortcutFormula: '% Growth = [(Current − Previous) / Previous] × 100',
      durationMinutes: 14,
      questions: [
        q(
          'di-bar1-1',
          1,
          'Bar Charts',
          'aptitude-lr',
          'What is the percentage increase in Company Revenue from 2021 to 2023?',
          ['40%', '50%', '60%', '75%'],
          '50%',
          'Revenue in 2021 = 40 Cr, in 2023 = 60 Cr. % Increase = (20 / 40) × 100 = 50%.',
          'easy',
          {
            chart: {
              type: 'bar',
              title: 'Annual Revenue (₹ Crore) — 2020 to 2024',
              unit: 'Cr',
              data: [
                { label: '2020', value: 30, color: '#6366f1' },
                { label: '2021', value: 40, color: '#8b5cf6' },
                { label: '2022', value: 55, color: '#06b6d4' },
                { label: '2023', value: 60, color: '#10b981' },
                { label: '2024', value: 75, color: '#f59e0b' },
              ],
            },
          }
        ),
        q('di-bar1-2', 2, 'Bar Charts', 'aptitude-lr', 'What is the average annual revenue (in ₹ Crore) over the 5-year period 2020–2024?', ['50', '52', '54', '56'], '52', 'Sum = 30 + 40 + 55 + 60 + 75 = 260 Cr. Average = 260 / 5 = 52 Cr.'),
        q('di-bar1-3', 3, 'Bar Charts', 'aptitude-lr', 'In how many years was the revenue strictly above the 5-year average?', ['1', '2', '3', '4'], '3', 'Average is 52 Cr. Years above 52 Cr are 2022 (55), 2023 (60), and 2024 (75) → 3 years.'),
        q('di-bar1-4', 4, 'Bar Charts', 'aptitude-lr', 'What is the ratio of combined revenue of (2020 + 2021) to (2023 + 2024)?', ['7:13', '14:27', '7:15', '1:2'], '14:27', '(30 + 40) : (60 + 75) = 70 : 135 = 14 : 27.'),
        q('di-bar1-5', 5, 'Bar Charts', 'aptitude-lr', 'Which year recorded the highest year-over-year percentage growth?', ['2021', '2022', '2023', '2024'], '2022', '2021: +33.3%, 2022: +15/40 = +37.5%, 2023: +9.1%, 2024: +25%. Highest is 2022.', 'medium'),
        q('di-bar1-6', 6, 'Bar Charts', 'aptitude-lr', 'If profit margin was 20% of revenue in 2024 (₹75 Cr), what was the profit in 2024?', ['₹12 Cr', '₹15 Cr', '₹18 Cr', '₹20 Cr'], '₹15 Cr', '20% of 75 Cr = ₹15 Cr.'),
        q('di-bar1-7', 7, 'Bar Charts', 'aptitude-lr', 'By how much (in ₹ Cr) did 2024 revenue exceed 2020 revenue?', ['35', '40', '45', '50'], '45', '75 − 30 = 45 Cr.'),
        q('di-bar1-8', 8, 'Bar Charts', 'aptitude-lr', 'What percent of total 5-year revenue (260 Cr) was generated in 2022 (55 Cr)? (approx)', ['19.5%', '21.15%', '23.4%', '25.0%'], '21.15%', '(55 / 260) × 100 ≈ 21.15%.', 'medium'),
        q('di-bar1-9', 9, 'Bar Charts', 'aptitude-lr', 'If 2025 grows by 20% over 2024 (75 Cr), what will 2025 revenue be?', ['₹85 Cr', '₹90 Cr', '₹95 Cr', '₹100 Cr'], '₹90 Cr', '75 × 1.20 = ₹90 Cr.'),
        q('di-bar1-10', 10, 'Bar Charts', 'aptitude-lr', 'What is the difference between the average of last two years (2023–24) and first two years (2020–21)?', ['30.5 Cr', '32.5 Cr', '35 Cr', '27.5 Cr'], '32.5 Cr', 'Avg(2023,24) = (60+75)/2 = 67.5; Avg(2020,21) = 35; Diff = 32.5 Cr.'),
      ],
    },
  ],

  'di-table-charts': [
    {
      id: 'di-table-set-1',
      setNumber: 1,
      title: 'Table Charts — Student Placement & Departmental Data',
      directions: 'Read the table rows and columns carefully to compute totals, pass rates, and ratios.',
      conceptNote: 'Scan row sums and column sums once and reuse them across multiple questions.',
      shortcutFormula: 'Pass % = (Placed / Appeared) × 100',
      durationMinutes: 14,
      questions: [
        q(
          'di-tbl1-1',
          1,
          'Table Charts',
          'aptitude-lr',
          'Which department achieved the highest placement percentage?',
          ['CSE', 'ECE', 'IT', 'MECH'],
          'CSE',
          'CSE: 180/200 = 90%, IT: 126/150 = 84%, ECE: 120/160 = 75%, MECH: 72/120 = 60%.',
          'easy',
          {
            chart: {
              type: 'table',
              title: 'Campus Placement Summary by Department',
              columns: ['Dept', 'Appeared', 'Placed', 'Avg CTC (LPA)'],
              rows: [
                ['CSE', 200, 180, 9.5],
                ['IT', 150, 126, 8.2],
                ['ECE', 160, 120, 7.0],
                ['MECH', 120, 72, 5.5],
              ],
            },
          }
        ),
        q('di-tbl1-2', 2, 'Table Charts', 'aptitude-lr', 'What is the total number of students placed across all four departments?', ['488', '498', '508', '518'], '498', '180 + 126 + 120 + 72 = 498.'),
        q('di-tbl1-3', 3, 'Table Charts', 'aptitude-lr', 'What is the overall placement percentage across the entire college? (approx)', ['75.4%', '79.05%', '81.2%', '83.5%'], '79.05%', 'Total Placed = 498; Total Appeared = 200+150+160+120 = 630. (498/630)×100 ≈ 79.05%.', 'medium'),
        q('di-tbl1-4', 4, 'Table Charts', 'aptitude-lr', 'What is the ratio of unplaced students in CSE to unplaced students in MECH?', ['5:12', '1:2', '2:5', '5:14'], '5:12', 'Unplaced CSE = 200−180 = 20. Unplaced MECH = 120−72 = 48. Ratio = 20:48 = 5:12.'),
        q('di-tbl1-5', 5, 'Table Charts', 'aptitude-lr', 'What is the total number of unplaced students across all departments?', ['122', '132', '142', '152'], '132', '630 − 498 = 132.'),
        q('di-tbl1-6', 6, 'Table Charts', 'aptitude-lr', 'By what percent is the Avg CTC of CSE higher than that of ECE? (approx)', ['25.7%', '30.5%', '35.7%', '40.0%'], '35.7%', '(9.5 − 7.0) / 7.0 × 100 = 2.5 / 7 × 100 ≈ 35.7%.', 'medium'),
        q('di-tbl1-7', 7, 'Table Charts', 'aptitude-lr', 'What is the average of the Avg CTC values listed across the 4 departments?', ['7.45 LPA', '7.55 LPA', '7.65 LPA', '7.80 LPA'], '7.55 LPA', '(9.5 + 8.2 + 7.0 + 5.5) / 4 = 30.2 / 4 = 7.55 LPA.'),
        q('di-tbl1-8', 8, 'Table Charts', 'aptitude-lr', 'If 20 more MECH students get placed, what becomes MECH placement percentage?', ['72.5%', '76.67%', '78.0%', '80.0%'], '76.67%', '(72 + 20) / 120 × 100 = 92/120 × 100 = 76.67%.'),
        q('di-tbl1-9', 9, 'Table Charts', 'aptitude-lr', 'What is the difference between placed students in (CSE + IT) and (ECE + MECH)?', ['104', '114', '124', '94'], '114', '(180 + 126) − (120 + 72) = 306 − 192 = 114.'),
        q('di-tbl1-10', 10, 'Table Charts', 'aptitude-lr', 'Placed students in IT (126) form what percent of total placed students (498)? (approx)', ['23.2%', '25.3%', '27.1%', '29.0%'], '25.3%', '(126 / 498) × 100 ≈ 25.3%.'),
      ],
    },
  ],

  'di-line-charts': [
    {
      id: 'di-line-set-1',
      setNumber: 1,
      title: 'Line Charts — Exports vs Imports Trend',
      directions: 'Track the multi-year line chart to find trade surplus, steepest growth, and averages.',
      conceptNote: 'Trade Balance = Exports − Imports.',
      shortcutFormula: 'Steepest Jump = Max(y₂ − y₁)',
      durationMinutes: 14,
      questions: [
        q(
          'di-line1-1',
          1,
          'Line Charts',
          'aptitude-lr',
          'In which month did Monthly Active Users (in thousands) show the largest absolute increase over the previous month?',
          ['Feb', 'Mar', 'Apr', 'May'],
          'Mar',
          'Jan→Feb: +10k, Feb→Mar: +25k, Mar→Apr: +15k, Apr→May: +20k. Largest jump is in Mar (+25k).',
          'easy',
          {
            chart: {
              type: 'line',
              title: 'App Monthly Active Users (in Thousands)',
              unit: 'K',
              data: [
                { label: 'Jan', value: 20 },
                { label: 'Feb', value: 30 },
                { label: 'Mar', value: 55 },
                { label: 'Apr', value: 70 },
                { label: 'May', value: 90 },
                { label: 'Jun', value: 85 },
              ],
            },
          }
        ),
        q('di-line1-2', 2, 'Line Charts', 'aptitude-lr', 'What is the percentage growth in users from Jan (20K) to May (90K)?', ['300%', '350%', '400%', '450%'], '350%', '(90 − 20) / 20 × 100 = 350%.'),
        q('di-line1-3', 3, 'Line Charts', 'aptitude-lr', 'What is the average Monthly Active Users across Jan–Jun (in thousands)?', ['56.5K', '58.3K', '60.0K', '62.5K'], '58.3K', '(20 + 30 + 55 + 70 + 90 + 85) / 6 = 350 / 6 ≈ 58.33K.'),
        q('di-line1-4', 4, 'Line Charts', 'aptitude-lr', 'In which month did users decline compared to the previous month?', ['Apr', 'May', 'Jun', 'None'], 'Jun', 'Users dropped from 90K in May to 85K in Jun.'),
        q('di-line1-5', 5, 'Line Charts', 'aptitude-lr', 'What was the percentage decline from May (90K) to Jun (85K)? (approx)', ['4.2%', '5.56%', '6.25%', '7.1%'], '5.56%', '(5 / 90) × 100 ≈ 5.56%.'),
        q('di-line1-6', 6, 'Line Charts', 'aptitude-lr', 'What is the ratio of Q1 total (Jan–Mar) to Q2 total (Apr–Jun)?', ['21:49', '3:7', '2:5', '7:16'], '3:7', 'Q1 = 20+30+55 = 105K. Q2 = 70+90+85 = 245K. 105:245 = 3:7.'),
        q('di-line1-7', 7, 'Line Charts', 'aptitude-lr', 'By how many thousands did Q2 exceed Q1?', ['120K', '130K', '140K', '150K'], '140K', '245K − 105K = 140K.'),
        q('di-line1-8', 8, 'Line Charts', 'aptitude-lr', 'If Jul rebounds by 20% over Jun (85K), what will Jul users be?', ['98K', '100K', '102K', '105K'], '102K', '85 × 1.20 = 102K.'),
        q('di-line1-9', 9, 'Line Charts', 'aptitude-lr', 'How many months had users greater than 60K?', ['2', '3', '4', '5'], '3', 'Apr (70K), May (90K), Jun (85K) → 3 months.'),
        q('di-line1-10', 10, 'Line Charts', 'aptitude-lr', 'What is the difference between maximum and minimum monthly users?', ['65K', '70K', '75K', '80K'], '70K', 'Max (90K) − Min (20K) = 70K.'),
      ],
    },
  ],
};
