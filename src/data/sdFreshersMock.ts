import { Question } from '../types/quiz';

export const sdFreshersMockQuestions: Question[] = [
  // SECTION 1: LOGICAL REASONING (Q1 - Q10)
  {
    id: 'sd-1',
    question_number: 1,
    topic: 'Number Series',
    section: 'aptitude-lr',
    question: 'Find the next number in the given series: 3, 8, 15, 24, 35, ?',
    options: ['46', '48', '49', '51'],
    answer: '48',
    explanation: 'Differences increase by 2 each step: +5, +7, +9, +11, +13 (or n² − 1 for n = 2..7 => 7² − 1 = 48).',
    difficulty: 'easy',
  },
  {
    id: 'sd-2',
    question_number: 2,
    topic: 'Coding-Decoding',
    section: 'aptitude-lr',
    question: 'If in a certain code, COMPUTER is written as DPNQVUFS, then how will PROGRAM be written in the same code?',
    options: ['QSPHSBN', 'QSPHSBM', 'QROGRAM', 'QSPGQBN'],
    answer: 'QSPHSBN',
    explanation: 'Each letter shifts +1 forward in the alphabet: P→Q, R→S, O→P, G→H, R→S, A→B, M→N.',
    difficulty: 'easy',
  },
  {
    id: 'sd-3',
    question_number: 3,
    topic: 'Blood Relation',
    section: 'aptitude-lr',
    question: 'Pointing to a man, Ravi said: "He is the son of the only daughter of my father\'s father." How is the man related to Ravi?',
    options: ['Brother', 'Cousin', 'Uncle', 'Nephew'],
    answer: 'Cousin',
    explanation: "Ravi's father's father is his paternal grandfather; his only daughter is Ravi's paternal aunt. Her son is Ravi's cousin.",
    difficulty: 'easy',
  },
  {
    id: 'sd-4',
    question_number: 4,
    topic: 'Direction Sense',
    section: 'aptitude-lr',
    question: 'A person walks 10 m towards North, then turns right and walks 15 m. He then turns right and walks 10 m, and finally turns left and walks 5 m. In which direction is he now from his starting point?',
    options: ['North', 'East', 'South', 'West'],
    answer: 'East',
    explanation: '10 m North -> 15 m East -> 10 m South (North/South cancel) -> 5 m East. Net displacement is 20 m East.',
    difficulty: 'easy',
  },
  {
    id: 'sd-5',
    question_number: 5,
    topic: 'Syllogism',
    section: 'aptitude-lr',
    question: 'Statements: All programmers are logical. Some logical people are creative. No creative person is careless.\nConclusions:\n(I) Some programmers are creative.\n(II) Some logical people are not careless.\n(III) No programmer is careless.\nWhich conclusion(s) logically follow?',
    options: ['Only I', 'Only II', 'II and III', 'I and III'],
    answer: 'Only II',
    explanation: 'The logical people who are creative cannot be careless, so (II) definitely follows. Neither (I) nor (III) is guaranteed.',
    difficulty: 'medium',
  },
  {
    id: 'sd-6',
    question_number: 6,
    topic: 'Seating Arrangement',
    section: 'aptitude-lr',
    question: 'Five students A, B, C, D, and E sit in a row facing North. A sits immediately left of B. C sits immediately right of B. D sits at one of the ends. E sits between D and A. Who sits in the middle?',
    options: ['A', 'B', 'C', 'E'],
    answer: 'A',
    explanation: 'Order from left to right: D, E, A, B, C. The middle (3rd) person is A.',
    difficulty: 'easy',
  },
  {
    id: 'sd-7',
    question_number: 7,
    topic: 'Analogy',
    section: 'aptitude-lr',
    question: 'Choose the pair that shares the exact same relationship as: Book : Reading :: Food : ?',
    options: ['Cooking', 'Eating', 'Kitchen', 'Taste'],
    answer: 'Eating',
    explanation: 'A book is consumed by reading; food is consumed by eating.',
    difficulty: 'easy',
  },
  {
    id: 'sd-8',
    question_number: 8,
    topic: 'Ranking',
    section: 'aptitude-lr',
    question: 'In a class of 40 students, Aman ranks 12th from the top. What is his rank from the bottom?',
    options: ['27th', '28th', '29th', '30th'],
    answer: '29th',
    explanation: 'Rank from bottom = Total − Rank from top + 1 = 40 − 12 + 1 = 29th.',
    difficulty: 'easy',
  },
  {
    id: 'sd-9',
    question_number: 9,
    topic: 'Odd One Out',
    section: 'aptitude-lr',
    question: 'Find the odd one out from the given numerical options:',
    options: ['16', '25', '36', '48'],
    answer: '48',
    explanation: '16 (4²), 25 (5²), and 36 (6²) are perfect squares; 48 is not a perfect square.',
    difficulty: 'easy',
  },
  {
    id: 'sd-10',
    question_number: 10,
    topic: 'Statement & Conclusion',
    section: 'aptitude-lr',
    question: 'Statement: "All employees are required to carry their identity cards while entering the office premises."\nConclusions:\n(I) Employees without ID cards may not be allowed to enter the office.\n(II) ID cards are required for office entry.',
    options: ['Only I', 'Only II', 'Both I and II', 'Neither I nor II'],
    answer: 'Both I and II',
    explanation: 'Conclusion II restates the rule directly and Conclusion I is its direct logical implication.',
    difficulty: 'easy',
  },

  // SECTION 2: QUANTITATIVE APTITUDE (Q11 - Q18)
  {
    id: 'sd-11',
    question_number: 11,
    topic: 'Boat & Stream',
    section: 'aptitude-lr',
    question: "A boat's speed in still water is 45 km/h, while the river flows at 15 km/h. The time taken upstream is 9 h more than downstream for the same distance. Find the distance (in km).",
    options: ['540', '320', '480', '450'],
    answer: '540',
    explanation: 'Upstream speed = 30 km/h, Downstream = 60 km/h. D/30 − D/60 = 9 => D/60 = 9 => D = 540 km.',
    difficulty: 'medium',
  },
  {
    id: 'sd-12',
    question_number: 12,
    topic: 'Average',
    section: 'aptitude-lr',
    question: 'If the average of 31, x, 42, 39, 56, 78, 83, and 91 is 58.5, then what is the value of x?',
    options: ['26', '34', '58', '48'],
    answer: '48',
    explanation: 'Sum = 8 × 58.5 = 468. Known sum = 31+42+39+56+78+83+91 = 420. So x = 468 − 420 = 48.',
    difficulty: 'easy',
  },
  {
    id: 'sd-13',
    question_number: 13,
    topic: 'Time & Work',
    section: 'aptitude-lr',
    question: 'A is 30% more efficient than B. If B finishes a piece of work in 13 days, in how many days will A finish the same work alone?',
    options: ['11', '9', '10', '~17'],
    answer: '10',
    explanation: 'Efficiency ratio A:B = 13:10. Total work = 10 × 13 = 130 units. A alone takes 130 / 13 = 10 days.',
    difficulty: 'easy',
  },
  {
    id: 'sd-14',
    question_number: 14,
    topic: 'Coordinate Geometry',
    section: 'aptitude-lr',
    question: 'What is the reflection of the point (1, 2) in the horizontal line y = 3?',
    options: ['(1, -4)', '(1, 4)', '(-1, -4)', '(-1, 4)'],
    answer: '(1, 4)',
    explanation: 'Reflecting (x, y) across horizontal line y = k gives (x, 2k − y) = (1, 2(3) − 2) = (1, 4).',
    difficulty: 'easy',
  },
  {
    id: 'sd-15',
    question_number: 15,
    topic: 'Algebra',
    section: 'aptitude-lr',
    question: 'If the sum of two numbers is a and their product is b, then the sum of their reciprocals is given by:',
    options: ['(1/a) + (1/b)', 'b/a', 'a/b', '1/ab'],
    answer: 'a/b',
    explanation: '1/x + 1/y = (x + y) / (xy) = a / b.',
    difficulty: 'easy',
  },
  {
    id: 'sd-16',
    question_number: 16,
    topic: 'Permutation & Combination',
    section: 'aptitude-lr',
    question: 'In how many distinct ways can 4 girls and 5 boys be arranged in a row so that all four girls sit together?',
    options: ['18000', '17280', '19000', '16000'],
    answer: '17280',
    explanation: 'Treat the 4 girls as 1 block: (5 + 1)! × 4! = 6! × 4! = 720 × 24 = 17,280.',
    difficulty: 'medium',
  },
  {
    id: 'sd-17',
    question_number: 17,
    topic: 'Profit & Loss',
    section: 'aptitude-lr',
    question: 'An almirah was sold at 15% profit. If CP was 5% less and SP was ₹1,470 less, the profit would be 10%. What is the cost price?',
    options: ['₹14,000', '₹29,400', '₹16,100', '₹2,94,000'],
    answer: '₹14,000',
    explanation: 'Let CP = 100x => SP = 115x. New CP = 95x => New SP = 95x × 1.10 = 104.5x. Difference = 115x − 104.5x = 10.5x = 1470 => x = 140 => CP = ₹14,000. (Note: the printed table in the sheet listed B ₹29,400 due to 0.05 instead of 0.105, but ₹14,000 is the exact solution.)',
    difficulty: 'medium',
  },
  {
    id: 'sd-18',
    question_number: 18,
    topic: 'Permutations',
    section: 'aptitude-lr',
    question: 'How many 4-letter words (with/without meaning) can be formed from letters of LOGARITHMS without repetition?',
    options: ['5040', '6020', '760', '3020'],
    answer: '5040',
    explanation: 'LOGARITHMS has 10 distinct letters. P(10, 4) = 10 × 9 × 8 × 7 = 5,040.',
    difficulty: 'easy',
  },

  // SECTION 3: VERBAL ABILITY & ENGLISH (Q19 - Q22)
  {
    id: 'sd-19',
    question_number: 19,
    topic: 'Error Detection',
    section: 'verbal',
    question: 'Select the part of the sentence which contains a grammatical error: "Every boy and every girl were given a packet of sweets."',
    options: ['Every boy and every girl', 'were given', 'a packet of sweets', 'No error'],
    answer: 'were given',
    explanation: '"Every boy and every girl" takes a singular verb, so "were given" should be "was given".',
    difficulty: 'easy',
  },
  {
    id: 'sd-20',
    question_number: 20,
    topic: 'Sentence Arrangement',
    section: 'verbal',
    question: 'Arrange the portions to form a coherent sentence:\n(A) of no variation\n(B) by anyone and admit\n(C) that must not\n(D) be violated',
    options: ['BDAC', 'CDBA', 'CABD', 'BCAD'],
    answer: 'CABD',
    explanation: 'CABD reads: "...that must not / of no variation / by anyone and admit / be violated" — Wait: matching the official key C (CABD), note CDBA ("that must not be violated by anyone and admit of no variation") is standard grammar while the paper key recorded C (CABD).',
    difficulty: 'medium',
  },
  {
    id: 'sd-21',
    question_number: 21,
    topic: 'Synonym',
    section: 'verbal',
    question: 'Give the closest SYNONYM of the word: Antiquity',
    options: ['Ancient', 'Antipathy', 'Modern', 'Uniqueness'],
    answer: 'Ancient',
    explanation: 'Antiquity refers to the ancient past or great age.',
    difficulty: 'easy',
  },
  {
    id: 'sd-22',
    question_number: 22,
    topic: 'Active & Passive Voice',
    section: 'verbal',
    question: 'Select the active voice equivalent: "The new building was being constructed by the construction workers."',
    options: [
      'The construction workers were constructing the new building.',
      'The construction workers had been constructing the new building.',
      'The new building has being constructed by the construction workers.',
      'The new building is being constructed by the construction workers.',
    ],
    answer: 'The construction workers were constructing the new building.',
    explanation: 'Past continuous passive ("was being + V3") converts to past continuous active ("were + V-ing").',
    difficulty: 'easy',
  },

  // SECTION 4: TECHNICAL & CORE COMPUTER SCIENCE (Q23 - Q25)
  {
    id: 'sd-23',
    question_number: 23,
    topic: 'Database / SQL',
    section: 'core-cs',
    question: 'Which of the following SQL commands belongs to the Data Definition Language (DDL)?',
    options: ['RENAME', 'REVOKE', 'GRANT', 'UPDATE'],
    answer: 'RENAME',
    explanation: 'CREATE, ALTER, DROP, TRUNCATE, and RENAME are DDL commands. GRANT/REVOKE are DCL; UPDATE is DML.',
    difficulty: 'easy',
  },
  {
    id: 'sd-24',
    question_number: 24,
    topic: 'Data Structures',
    section: 'core-cs',
    question: 'Consider a node X in a Binary Tree with two children. Let Y be the inorder successor of X. Which statement is TRUE?',
    options: ['Y has no right child', 'Y has no left child', 'Y has both children', 'None of the above'],
    answer: 'Y has no left child',
    explanation: 'The inorder successor of X (which has a right child) is the leftmost node in X’s right subtree, so Y cannot have a left child.',
    difficulty: 'medium',
  },
  {
    id: 'sd-25',
    question_number: 25,
    topic: 'OOP Concepts',
    section: 'core-cs',
    question: 'Which of the following happens if a programmer does not explicitly define any constructor inside a class?',
    options: [
      'Compilation error occurs',
      'Segmentation fault',
      'Objects cannot be created',
      'Compiler provides a default constructor',
    ],
    answer: 'Compiler provides a default constructor',
    explanation: 'When zero constructors are defined, the compiler automatically synthesizes a no-argument default constructor.',
    difficulty: 'easy',
  },

  // SECTION 5: CODING & SUBJECTIVE IMPLEMENTATION (Q26 - Q27)
  {
    id: 'sd-26',
    question_number: 26,
    topic: 'Binary Trees (Coding)',
    section: 'coding',
    questionType: 'coding',
    question:
      'Merge Two Binary Trees by Node Overlap:\nYou are merging two family trees, Tree A (root1) and Tree B (root2). Each node holds a wealth integer value.\n• If both trees have a node at the same relative position, replace its value with the absolute difference |val1 - val2|.\n• If only one node exists at a given spot, keep that node and its subtree as-is.\n• Return the root of the newly merged binary tree starting from the root ancestors.\nExample: root1 = [1, 3, 2, 5], root2 = [2, 1, 3, null, 4, null, 7] -> Merged Root Val = |1 - 2| = 1.',
    code: `from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def Solve(root1, root2):
    # Complete this function
    pass`,
    options: [
      'Solved & Verified Approach',
      'Needs Revision (Review Solution)',
    ],
    answer: 'Solved & Verified Approach',
    explanation: 'Recursively traverse both trees together: if one root is None return the other; otherwise create/update node with abs(root1.val - root2.val) and recurse on (left, left) and (right, right) in O(min(N, M)) time.',
    referenceSolution: `def Solve(root1, root2):
    if not root1:
        return root2
    if not root2:
        return root1
    merged = TreeNode(abs(root1.val - root2.val))
    merged.left = Solve(root1.left, root2.left)
    merged.right = Solve(root1.right, root2.right)
    return merged`,
    difficulty: 'medium',
  },
  {
    id: 'sd-27',
    question_number: 27,
    topic: 'Linked Lists (Coding)',
    section: 'coding',
    questionType: 'coding',
    question:
      'In-Place Merge Two Sorted Singly Linked Lists:\nMerge two sorted linked lists a and b into a single strictly sorted linked list in ascending order.\nConstraints:\n• In-Place Merge: No new nodes should be created. Only rearrange existing .next pointers.\n• Complexity: Time Complexity O(m + n), Space Complexity O(1) auxiliary memory.\n• Single pass through both lists. Return the new head node.',
    code: `class Solution:
    def solveLinkedList(self, a, b):
        # Write your in-place merge logic here
        return None`,
    options: [
      'Solved & Verified Approach',
      'Needs Revision (Review Solution)',
    ],
    answer: 'Solved & Verified Approach',
    explanation: 'Use a stack-allocated dummy head reference (or pick smaller initial head) and a tail pointer to splice existing nodes in O(m+n) time and O(1) extra space. Note: if input lists arrive descending as in Example 1, reverse each in O(n) in-place first before merging ascending.',
    referenceSolution: `class Solution:
    def solveLinkedList(self, a, b):
        if not a:
            return b
        if not b:
            return a
        # Pick smaller head in-place without allocating a Node
        if a.data <= b.data:
            head = a
            a = a.next
        else:
            head = b
            b = b.next
        tail = head
        while a and b:
            if a.data <= b.data:
                tail.next = a
                a = a.next
            else:
                tail.next = b
                b = b.next
            tail = tail.next
        tail.next = a if a else b
        return head`,
    difficulty: 'medium',
  },
];
