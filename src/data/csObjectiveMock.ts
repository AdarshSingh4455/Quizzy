import { Question } from '../types/quiz';

export const csObjectiveMockQuestions: Question[] = [
  {
    id: 'csobj-1',
    question_number: 1,
    topic: 'Trees / BST',
    section: 'core-cs',
    question: 'Worst-case time complexity to access an element in a Binary Search Tree (BST) can be:',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    answer: 'O(n)',
    explanation: 'An unbalanced (skewed) BST degenerates into a linked list of height n, making search O(n).',
    difficulty: 'easy',
  },
  {
    id: 'csobj-2',
    question_number: 2,
    topic: 'Searching',
    section: 'core-cs',
    question: 'What will be the output/result of recursive Binary Search on Array = {1, 2, 3, 4, 5} with Target = 4 (0-indexed)?',
    options: [
      'Element found at index 2',
      'Element found at index 3',
      'Element found at index 4',
      'Element not found',
    ],
    answer: 'Element found at index 3',
    explanation: 'In 0-based indexing: index 0→1, 1→2, 2→3, 3→4, 4→5. Target 4 sits at index 3.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-3',
    question_number: 3,
    topic: 'C++ Recursion',
    section: 'core-cs',
    question: 'What will be the result of executing the following C++ program?',
    code: `#include <iostream>
using namespace std;

int mysteryFunction(int x, int y) {
    if (y == 0)
        return 1;
    return x * mysteryFunction(x, y - 1);
}

int main() {
    cout << mysteryFunction(2, 3);
    return 0;
}`,
    options: ['5', '6', '8', '9'],
    answer: '8',
    explanation: 'mysteryFunction(x, y) computes x^y recursively: 2³ = 8.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-4',
    question_number: 4,
    topic: 'Trees / Traversal',
    section: 'core-cs',
    question: 'Depth First Search (DFS) traversal on a Binary Tree is equivalent to which of the following?',
    options: [
      'Level Order Traversal',
      'Preorder Traversal',
      'Breadth First Traversal',
      'Level Order + Inorder',
    ],
    answer: 'Preorder Traversal',
    explanation: 'Preorder (Root -> Left -> Right) explores each branch deeply before backtracking, matching standard DFS.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-5',
    question_number: 5,
    topic: 'Stacks & Expressions',
    section: 'core-cs',
    question: 'What would be the prefix notation for the equation: (a + (b/c) * (d^e)) - f ?',
    options: [
      '- + a * / b c ^ d e f',
      '+ - a / b c * ^ d e f',
      '- a + * / b c ^ d e f',
      '- + a / b * c ^ d e f',
    ],
    answer: '- + a * / b c ^ d e f',
    explanation: 'Convert inner parts first: (b/c) -> /bc, (d^e) -> ^de, multiply -> */bc^de, add a -> +a*/bc^de, subtract f -> -+a*/bc^def.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-6',
    question_number: 6,
    topic: 'Trees / BST',
    section: 'core-cs',
    question: 'What is the worst-case time complexity of finding the Lowest Common Ancestor (LCA) of two nodes in a Binary Search Tree of n nodes?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    answer: 'O(n)',
    explanation: 'LCA walks down from root at most height h steps. In a skewed BST, h = n, giving O(n) worst-case time.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-7',
    question_number: 7,
    topic: 'C Memory Management',
    section: 'core-cs',
    question: 'Which one of the following statements is incorrect regarding dynamic memory management in C?',
    options: [
      'free() releases a block of memory',
      'malloc() allocates bytes and leaves them uninitialized',
      'realloc() re-allocates memory',
      'None of the above',
    ],
    answer: 'None of the above',
    explanation: 'All three statements (A, B, and C) about free(), malloc(), and realloc() are accurate.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-8',
    question_number: 8,
    topic: 'Trees / BST',
    section: 'core-cs',
    question: 'The preorder sequence of a BST is: 77, 70, 60, 66, 75, 74, 90, 81, 99. Which one is its postorder traversal?',
    options: [
      '66, 60, 74, 75, 70, 81, 99, 90, 77',
      '60, 66, 74, 75, 70, 81, 99, 90, 77',
      '66, 60, 75, 74, 70, 81, 99, 90, 77',
      '66, 60, 75, 74, 70, 99, 81, 90, 77',
    ],
    answer: '66, 60, 74, 75, 70, 81, 99, 90, 77',
    explanation: 'Root 77. Left subtree (<77): 70 -> left (60 -> right 66), right (75 -> left 74) => postorder 66, 60, 74, 75, 70. Right subtree (>77): 90 -> (81, 99) => postorder 81, 99, 90. Root last: 77.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-9',
    question_number: 9,
    topic: 'C++ OOP',
    section: 'core-cs',
    question: 'When the inheritance is private, the private methods of the base class are ______ in the derived class.',
    options: ['Public', 'Protected', 'Inaccessible', 'Private'],
    answer: 'Inaccessible',
    explanation: 'Private members of a base class are never directly accessible in any derived class regardless of inheritance mode.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-10',
    question_number: 10,
    topic: 'Heaps & Trees',
    section: 'core-cs',
    question: 'Consider a node of a complete Binary Tree stored at index data[i] (0-indexed). Where will its right child be stored?',
    options: ['data[2i]', 'data[2i + 1]', 'data[2i + 2]', 'data[i + 1]'],
    answer: 'data[2i + 2]',
    explanation: 'In 0-based array representation, left child is 2i + 1 and right child is 2i + 2.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-11',
    question_number: 11,
    topic: 'Bit Manipulation',
    section: 'core-cs',
    question: 'What is the result of successively XORing array elements int a[] = {3, 5, 7, 11}; with initial sum = 0?',
    options: ['0', '10', '11', '15'],
    answer: '10',
    explanation: '0^3 = 3, 3^5 = 6, 6^7 = 1, 1^11 = 10 (binary: 0011 ^ 0101 ^ 0111 ^ 1011 = 1010 = 10). (Note: the printed table in the sheet listed D, but exact bitwise XOR evaluates to 10.)',
    difficulty: 'easy',
  },
  {
    id: 'csobj-12',
    question_number: 12,
    topic: 'Graph Algorithms',
    section: 'core-cs',
    question: "What is the standard time complexity of Dijkstra's algorithm using an adjacency matrix representation (where V = number of vertices)?",
    options: ['O(V)', 'O(V log V)', 'O(V²)', 'O(log V)'],
    answer: 'O(V²)',
    explanation: 'Scanning all V vertices to extract the minimum and relax neighbors across an adjacency matrix takes O(V²) time.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-13',
    question_number: 13,
    topic: 'C++ OOP',
    section: 'core-cs',
    question: 'Which among the following can utilize the protected access specifier in C++?',
    options: [
      'Class members',
      'Local variables inside a function',
      'Global functions only',
      'Header files',
    ],
    answer: 'Class members',
    explanation: 'Access specifiers (public, private, protected) apply exclusively to class/struct members.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-14',
    question_number: 14,
    topic: 'Sorting Algorithms',
    section: 'core-cs',
    question: 'Which sorting algorithm is known for its stable sorting property and has a worst-case time complexity of O(n²)?',
    options: ['Selection Sort', 'Insertion Sort', 'Heap Sort', 'Merge Sort'],
    answer: 'Insertion Sort',
    explanation: 'Insertion Sort is stable and O(n²) worst-case. Merge Sort is O(n log n); Selection Sort and Heap Sort are unstable.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-15',
    question_number: 15,
    topic: 'C Pointers',
    section: 'core-cs',
    question: 'Consider the following C program. What does it print?',
    code: `#include <stdio.h>
int main() {
    char s1[7] = "1234", *p;
    p = s1 + 2;
    *p = '0';
    printf("%s", s1);
    return 0;
}`,
    options: ['1234', '1204', '1034', '1200'],
    answer: '1204',
    explanation: "p points to s1[2] ('3'), and *p = '0' replaces '3' with '0', changing \"1234\" to \"1204\".",
    difficulty: 'easy',
  },
  {
    id: 'csobj-16',
    question_number: 16,
    topic: 'Linked Lists & Sorting',
    section: 'core-cs',
    question: 'Which of the following sorting algorithms is best suited to sort a singly linked list with minimum time complexity O(n log n) and O(1) extra auxiliary space?',
    options: ['Merge Sort', 'Insertion Sort', 'Quick Sort', 'Heap Sort'],
    answer: 'Merge Sort',
    explanation: 'Bottom-up Merge Sort sorts linked lists in O(n log n) time by relinking pointers with O(1) auxiliary space.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-17',
    question_number: 17,
    topic: 'Number Theory / Algorithms',
    section: 'core-cs',
    question: 'What will be the time complexity of the Euclidean GCD algorithm for two numbers n and m assuming n ≥ m?',
    options: ['O(n)', 'O(m)', 'O(log m)', 'O(n log m)'],
    answer: 'O(log m)',
    explanation: 'Every two steps reduce the smaller argument by at least half, yielding O(log min(n, m)) = O(log m).',
    difficulty: 'medium',
  },
  {
    id: 'csobj-18',
    question_number: 18,
    topic: 'C Output',
    section: 'core-cs',
    question: 'What will be the output of the following C code snippet?',
    code: `void solve() {
    int x = printf("Hello");
    int sum = 0;
    for(int i = 0; i < x; i++) {
        sum += i * i;
    }
    printf("%d", sum);
}`,
    options: ['Hello10', 'Hello20', 'Hello30', 'Hello15'],
    answer: 'Hello30',
    explanation: 'printf("Hello") prints "Hello" and returns 5. Then sum = 0² + 1² + 2² + 3² + 4² = 0 + 1 + 4 + 9 + 16 = 30 -> Hello30.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-19',
    question_number: 19,
    topic: 'DBMS / SQL',
    section: 'core-cs',
    question: 'Which of the following SQL statements belongs to Data Definition Language (DDL)?',
    options: ['RENAME', 'REVOKE', 'GRANT', 'UPDATE'],
    answer: 'RENAME',
    explanation: 'RENAME modifies schema object metadata (DDL). GRANT/REVOKE are DCL; UPDATE is DML.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-20',
    question_number: 20,
    topic: 'Trees',
    section: 'core-cs',
    question: 'Consider a node X in a Binary Tree with two children. Let Y be the inorder successor of X. Which of the following must be TRUE?',
    options: [
      'Y has no right child',
      'Y has no left child',
      'Y has both children',
      'None of the above',
    ],
    answer: 'Y has no left child',
    explanation: 'Y is the leftmost node in the right subtree of X, so Y cannot have a left child.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-21',
    question_number: 21,
    topic: 'C++ OOP',
    section: 'core-cs',
    question: 'Which of the following occurs in C++ if a programmer does not define any constructor inside a class?',
    options: [
      'Compile error occurs',
      'Segmentation fault',
      'Objects cannot be instantiated',
      'Compiler generates a default constructor',
    ],
    answer: 'Compiler generates a default constructor',
    explanation: 'If no user-declared constructors exist, the C++ compiler implicitly declares a public inline default constructor.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-22',
    question_number: 22,
    topic: 'Stacks & C++',
    section: 'core-cs',
    question: 'Determine the output of the following C++ program:',
    code: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s = "Josh Technology Group";
    stack<char> st;
    for(int i = 0; i < s.size(); i++) st.push(s[i]);
    for(int i = 0; i < s.size(); i++) {
        cout << st.top(); st.pop();
    }
    cout << endl;
    return 0;
}`,
    options: [
      'Josh Technology Group',
      'puorG ygolonhceT hsoJ',
      'Group Technology Josh',
      'hsoJ ygolonhceT puorG',
    ],
    answer: 'puorG ygolonhceT hsoJ',
    explanation: 'Pushing all characters onto a LIFO stack and popping them reverses the entire string character by character.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-23',
    question_number: 23,
    topic: 'Bit Manipulation',
    section: 'core-cs',
    question: 'What is the result of the bitwise AND operation on binary numbers 0110 and 1100?',
    options: ['1000', '0100', '0001', '1010'],
    answer: '0100',
    explanation: '0110 & 1100 = 0100 (only the 2nd bit from the left is 1 in both operands).',
    difficulty: 'easy',
  },
  {
    id: 'csobj-24',
    question_number: 24,
    topic: 'Queues',
    section: 'core-cs',
    question: 'A Circular Queue of capacity (n - 1) uses an array of size n. Which conditions correctly detect Queue Full and Queue Empty?',
    options: [
      'Full: REAR == FRONT, Empty: REAR == FRONT + 1',
      'Full: (REAR + 1) % n == FRONT, Empty: REAR == FRONT',
      'Full: REAR == n, Empty: FRONT == n',
      'Full: REAR == FRONT - 1, Empty: REAR == 0',
    ],
    answer: 'Full: (REAR + 1) % n == FRONT, Empty: REAR == FRONT',
    explanation: 'Keeping one slot empty distinguishes Full ((REAR + 1) % n == FRONT) from Empty (REAR == FRONT).',
    difficulty: 'medium',
  },
  {
    id: 'csobj-25',
    question_number: 25,
    topic: 'C Operators',
    section: 'core-cs',
    question: 'What value is assigned to x by evaluating: x = 15 > 8 ? 12 != 2 * 6 ? 10 : 20 : 30; ?',
    options: ['10', '20', '30', '12'],
    answer: '20',
    explanation: '15 > 8 is true, so evaluate nested ternary: 12 != 12 is false, returning 20.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-26',
    question_number: 26,
    topic: 'Heaps',
    section: 'core-cs',
    question: 'Given the initial array [10, 5, 15, 8, 12, 7, 9], what is the resulting array representation after building a Max-Heap?',
    options: [
      '[15, 12, 10, 8, 5, 7, 9]',
      '[15, 10, 12, 8, 5, 7, 9]',
      '[10, 15, 12, 8, 5, 7, 9]',
      '[15, 12, 9, 8, 10, 7, 5]',
    ],
    answer: '[15, 12, 10, 8, 5, 7, 9]',
    explanation: 'Bottom-up heapify: index 2 (15) ok -> index 1 (5) swaps with 12 -> index 0 (10) swaps with 15 => [15, 12, 10, 8, 5, 7, 9].',
    difficulty: 'medium',
  },
  {
    id: 'csobj-27',
    question_number: 27,
    topic: 'Linked Lists & Recursion',
    section: 'core-cs',
    question: 'What does the following recursive function perform on a singly linked list?',
    code: `void fun1(struct node* head) {
    if(head == NULL) return;
    fun1(head->next);
    printf("%d ", head->data);
}`,
    options: [
      'Prints elements in normal order',
      'Prints elements in reverse order',
      'Deletes all nodes of linked list',
      'Finds the middle node',
    ],
    answer: 'Prints elements in reverse order',
    explanation: 'Because printf runs after the recursive call fun1(head->next), tail nodes print first while unwinding.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-28',
    question_number: 28,
    topic: 'Sorting Algorithms',
    section: 'core-cs',
    question: 'How many swaps will be executed during one single bubble pass on List = {2, 5, 1, 4, 3}?',
    code: `for i = 0 to length-2:
    if list[i] > list[i+1]:
        swap(list[i], list[i+1])`,
    options: ['2', '3', '4', '5'],
    answer: '3',
    explanation: '(2,5) no swap; (5,1) swap 1 -> {2,1,5,4,3}; (5,4) swap 2 -> {2,1,4,5,3}; (5,3) swap 3 -> {2,1,4,3,5}. Total = 3 swaps.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-29',
    question_number: 29,
    topic: 'C Pointers',
    section: 'core-cs',
    question: 'What will be the output of the following C code (assume &x is 500 and sizeof(int) == 4)?',
    code: `int main() {
    int x = 30, *y, *z;
    y = &x;
    z = y;
    *y++ = *z++;
    x++;
    printf("x=%d, y=%d, z=%d\\n", x, (int)y, (int)z);
    return 0;
}`,
    options: [
      'x=31, y=504, z=504',
      'x=31, y=500, z=500',
      'x=30, y=504, z=504',
      'x=30, y=500, z=500',
    ],
    answer: 'x=31, y=504, z=504',
    explanation: 'Postfix ++ binds tighter than *: both y and z advance by sizeof(int) = 4 bytes to 504, while x increments to 31.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-30',
    question_number: 30,
    topic: 'Data Structures',
    section: 'core-cs',
    question: 'Match each Algorithm / Operation with its primary underlying Data Structure:\n[A] Depth First Search | [B] Breadth First Search | [C] Priority-based Sorting\n[1] Heap | [2] Queue | [3] Stack',
    options: [
      'A→2, B→2, C→1',
      'A→3, B→2, C→1',
      'A→3, B→1, C→2',
      'A→1, B→2, C→3',
    ],
    answer: 'A→3, B→2, C→1',
    explanation: 'DFS uses a Stack (3), BFS uses a Queue (2), and Priority-based Sorting (Heap Sort) uses a Heap (1).',
    difficulty: 'easy',
  },
  {
    id: 'csobj-31',
    question_number: 31,
    topic: 'C++ Polymorphism',
    section: 'core-cs',
    question: 'Which of the following statements is TRUE regarding virtual functions in C++?',
    options: [
      'Static member functions can be declared as virtual',
      'Virtual function calls are resolved strictly at compile time',
      'They achieve runtime polymorphism using vptr & vtable',
      'Constructors can be declared as virtual in standard C++',
    ],
    answer: 'They achieve runtime polymorphism using vptr & vtable',
    explanation: 'C++ implements dynamic dispatch for virtual functions via per-class vtables and per-object vptrs.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-32',
    question_number: 32,
    topic: 'C++ Recursion',
    section: 'core-cs',
    question: 'What will be the printed output of the following recursive C++ program?',
    code: `#include <iostream>
using namespace std;
int N = 10;
int main() {
    static int a = 1;
    if(a == N) {
        cout << a;
        return 0;
    }
    if(cout << a << "-" && a++ < N && main()) { }
    return 0;
}`,
    options: [
      '1-2-3-4-5-6-7-8-9-',
      '1-2-3-4-5-6-7-8-9-10-',
      '10-9-8-7-6-5-4-3-2-1-',
      '1-2-3-4-5-6-7-8-9-10',
    ],
    answer: '1-2-3-4-5-6-7-8-9-10',
    explanation: 'Static a persists across recursive main() calls: prints 1- through 9-, then at a == 10 prints 10 without trailing hyphen.',
    difficulty: 'medium',
  },
  {
    id: 'csobj-33',
    question_number: 33,
    topic: 'C++ Multiple Inheritance',
    section: 'core-cs',
    question: 'Class Z inherits from both Class X and Class Y. Both X and Y implement doSomething(), and Z does not override it. When calling z.doSomething():',
    options: [
      "Class X's method is called automatically",
      "Class Y's method is called automatically",
      'Ambiguity error occurs at compile time',
      'Selected based on order of declaration at runtime',
    ],
    answer: 'Ambiguity error occurs at compile time',
    explanation: 'Without overriding or scope qualification (z.X::doSomething()), the compiler rejects the ambiguous call.',
    difficulty: 'easy',
  },
  {
    id: 'csobj-34',
    question_number: 34,
    topic: 'C Arrays & Pointers',
    section: 'core-cs',
    question: 'What will be the output of the following C program?',
    code: `#include <stdio.h>
int main(void) {
    char c;
    char array[100] = {1, 3, 9, 8, 5, 2, 4, 7};
    c = (array + 1)[4];
    printf("%d", c);
    return 0;
}`,
    options: ['5', '2', '4', '7'],
    answer: '2',
    explanation: '(array + 1)[4] is *(array + 1 + 4) = array[5], which is 2 (0-indexed: 1, 3, 9, 8, 5, 2).',
    difficulty: 'easy',
  },
  {
    id: 'csobj-35',
    question_number: 35,
    topic: 'Queues',
    section: 'core-cs',
    question: 'Which of the following is NOT a standard fundamental operation supported directly by a basic Queue ADT?',
    options: [
      'Retrieval / Front Peek',
      'Insertion / Enqueue',
      'Deletion / Dequeue',
      'Random Index Traversal',
    ],
    answer: 'Random Index Traversal',
    explanation: 'A basic FIFO Queue ADT exposes enqueue, dequeue, front/peek, and isEmpty — not O(1) random index access.',
    difficulty: 'easy',
  },
];
