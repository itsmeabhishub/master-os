require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt   = require('bcryptjs')
const User     = require('./models/User')
const Topic    = require('./models/Topic')
const Progress = require('./models/Progress')

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/codemaster-os'

const JS_TOPICS_SEED = [
  {
    hub: 'js', order: 1, title: 'Variables & Data Types',
    difficulty: 'Beginner',
    theory: `## Variables & Data Types\n\nJavaScript has **three** ways to declare variables: \`var\`, \`let\`, and \`const\`. Understanding the difference is fundamental.\n\n### var\n- Function-scoped (not block-scoped)\n- Hoisted and initialized to \`undefined\`\n- Can be redeclared\n\n### let\n- Block-scoped\n- Hoisted but in Temporal Dead Zone (TDZ)\n- Cannot be redeclared in same scope\n\n### const\n- Block-scoped\n- Must be initialized at declaration\n- Cannot be reassigned (but object properties can change)`,
    realWorldExample: 'In React, you use const for component declarations and let for loop variables. var is almost never used in modern codebases.',
    commonMistakes: [
      'Using var in modern JS — always prefer const/let',
      'Confusing const with immutability — objects/arrays can still be mutated',
      'Not understanding the Temporal Dead Zone with let/const',
      'typeof null === "object" — a famous JS quirk',
    ],
    revisionNotes: [
      'const for values that never change reference',
      'let for values that will be reassigned',
      'var is function-scoped, not block-scoped',
      'Primitive types: string, number, boolean, null, undefined, symbol, bigint',
      'typeof null returns "object" — long-standing JS bug',
    ],
    codeExamples: [
      {
        title: 'Variable declarations',
        level: 'basic',
        code: `const PI = 3.14159;          // Never reassigned\nlet count = 0;               // Will be reassigned\nvar legacy = 'avoid this';   // Old style\n\n// Type coercion examples\nconsole.log('5' + 3);        // "53" (string concat)\nconsole.log('5' - 3);        // 2  (numeric)\nconsole.log(null + 1);       // 1\nconsole.log(undefined + 1);  // NaN\nconsole.log([] + []);         // "" (empty string)`,
      },
      {
        title: 'const with objects',
        level: 'advanced',
        code: `const user = { name: 'Rahul', age: 25 };\nuser.age = 26;          // ✅ OK — mutating property\n// user = {};           // ❌ TypeError — reassignment blocked\n\n// Deep freeze for true immutability\nconst frozen = Object.freeze({ x: 1, y: 2 });\nfrozen.x = 99;          // Silently fails (or throws in strict mode)\nconsole.log(frozen.x);  // Still 1`,
      },
    ],
    interviewQA: [
      { question: 'What is the difference between var, let, and const?', answer: 'var is function-scoped and hoisted. let and const are block-scoped and in TDZ until declaration. const cannot be reassigned but objects/arrays declared with const can still be mutated.', level: 'junior' },
      { question: 'What is the Temporal Dead Zone?', answer: 'The TDZ is the period between when a let/const variable enters scope and when it is initialized. Accessing it in this window throws a ReferenceError.', level: 'mid' },
    ],
    quiz: [
      { question: 'What does typeof null return?', options: ['"null"', '"undefined"', '"object"', '"boolean"'], answer: 2, explanation: 'typeof null === "object" is a historical bug in JavaScript that was never fixed for backwards compatibility.' },
      { question: 'Which keyword is block-scoped AND can be reassigned?', options: ['var', 'let', 'const', 'function'], answer: 1, explanation: 'let is block-scoped and allows reassignment. const is block-scoped but prevents reassignment. var is function-scoped.' },
    ],
    practice: [
      { title: 'Type coercion predictor', difficulty: 'Easy', description: 'Predict the output of 10 type coercion expressions without running them.' },
      { title: 'Build a config object', difficulty: 'Easy', description: 'Create an app config using const with nested objects and demonstrate mutation vs reassignment.' },
    ],
  },
  {
    hub: 'js', order: 3, title: 'Closures',
    difficulty: 'Intermediate',
    theory: `## Closures\n\nA closure is a function that **retains access to its lexical scope** even when executed outside that scope. Every function in JavaScript is a closure.\n\nClosures are formed when:\n1. An inner function references variables from an outer function\n2. The inner function is returned or passed somewhere\n3. The outer function has already returned\n\n### Why closures matter\n- Data privacy and encapsulation\n- The module pattern\n- Factory functions\n- Event handlers and callbacks\n- React hooks (useState relies on closures)`,
    commonMistakes: [
      'Classic loop closure bug with var — use let or IIFE instead',
      'Unintentional memory leaks by holding references to large objects',
      'Confusing closure scope with the value at time of creation vs reference',
      'Over-engineering — not every function needs to be a closure',
    ],
    revisionNotes: [
      'Closures capture references, not values',
      'Use let in loops to avoid classic closure bug',
      'Module pattern uses closures for private state',
      'React useState internally uses closures',
      'Closures can cause memory leaks if not careful',
    ],
    codeExamples: [
      {
        title: 'Counter factory (classic)',
        level: 'basic',
        code: `function makeCounter(initial = 0) {\n  let count = initial; // private state\n\n  return {\n    increment: () => ++count,\n    decrement: () => --count,\n    reset:     () => { count = initial; return count; },\n    value:     () => count,\n  };\n}\n\nconst c = makeCounter(10);\nconsole.log(c.increment()); // 11\nconsole.log(c.increment()); // 12\nconsole.log(c.reset());     // 10\nconsole.log(c.count);       // undefined — truly private!`,
      },
      {
        title: 'Loop closure bug and fix',
        level: 'advanced',
        code: `// BUG: var is function-scoped, all callbacks share same i\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100); // 3, 3, 3\n}\n\n// FIX 1: use let (block-scoped)\nfor (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100); // 0, 1, 2\n}\n\n// FIX 2: IIFE to capture i by value\nfor (var i = 0; i < 3; i++) {\n  ((n) => setTimeout(() => console.log(n), 100))(i);\n}`,
      },
    ],
    interviewQA: [
      { question: 'What is a closure and give a real-world example?', answer: 'A closure is a function that remembers its outer scope. Real example: a React useState call — the setter function closes over the state cell. Another: a counter factory that keeps private count.', level: 'mid' },
      { question: 'How do closures cause memory leaks?', answer: 'If a closure references a large object, that object cannot be garbage collected as long as the closure is reachable. Common in event listeners that are never removed.', level: 'senior' },
    ],
  },
]

const DSA_TOPICS_SEED = [
  {
    hub: 'dsa', order: 1, title: 'Arrays',
    difficulty: 'Beginner',
    theory: `## Arrays\n\nArrays are the most fundamental data structure. In JavaScript, arrays are **dynamic** and can hold mixed types. Understanding array complexity and built-in methods is crucial.\n\n### Key Operations & Complexity\n| Operation | Average | Worst |\n|-----------|---------|-------|\n| Access    | O(1)    | O(1)  |\n| Search    | O(n)    | O(n)  |\n| Insert (end) | O(1) amortized | O(n) |\n| Insert (front) | O(n) | O(n) |\n| Delete    | O(n)    | O(n)  |`,
    commonMistakes: [
      'Using shift/unshift frequently — O(n) because all elements re-index',
      'Modifying array while iterating over it',
      'Not handling edge cases: empty array, single element',
      'Off-by-one errors in index calculations',
    ],
    revisionNotes: [
      'push/pop = O(1) — always prefer over shift/unshift',
      'slice returns new array, splice mutates in place',
      'Array.from() creates arrays from iterables',
      'Spread [...arr] is O(n) — a full copy',
    ],
    interviewQA: [
      { question: 'What is the time complexity of Array.push() in JavaScript?', answer: 'O(1) amortized. Arrays are dynamic — occasionally a resize (O(n)) happens, but averaged across operations it is O(1).', level: 'junior' },
    ],
    practice: [
      { title: 'Two Sum', difficulty: 'Easy', description: 'Given array nums and target, return indices of two numbers that add to target.', leetcodeUrl: 'https://leetcode.com/problems/two-sum/' },
      { title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', description: 'Find the maximum profit you can achieve.', leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
      { title: 'Maximum Subarray', difficulty: 'Medium', description: 'Kadane\'s algorithm for maximum sum subarray.', leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/' },
    ],
  },
]

async function seed() {
  try {
    await mongoose.connect(MONGO_URI)
    console.log('✅ Connected to MongoDB')

    // Clear existing
    await Promise.all([User.deleteMany(), Topic.deleteMany(), Progress.deleteMany()])
    console.log('🗑  Cleared existing data')

    // Create admin user
    const admin = await User.create({
      name:     'Admin',
      email:    'admin@codemaster.dev',
      password: 'admin123',
      role:     'admin',
    })
    console.log(`👤 Admin created: ${admin.email}`)

    // Create demo user
    const user = await User.create({
      name:     'Rahul Sharma',
      email:    'rahul@example.com',
      password: 'password123',
      role:     'user',
    })
    console.log(`👤 Demo user created: ${user.email}`)

    // Seed progress for demo user
    await Progress.create({
      user:   user._id,
      streak: 7,
      totalMinutes: 840,
      weeklyMinutes: [120, 180, 60, 240, 120, 180, 0],
      currentDay: 7,
      js:    { completed: [0,1,2,3,4,5,6,7], total: 24 },
      dsa:   { completed: [0,1,2],           total: 19 },
      react: { completed: [],                 total: 25 },
      achievements: ['streak_7', 'speed', 'reader'],
    })
    console.log('📊 Progress seeded for demo user')

    // Seed topics
    const allTopics = [...JS_TOPICS_SEED, ...DSA_TOPICS_SEED]
    for (const t of allTopics) {
      await Topic.create({ ...t, createdBy: admin._id })
    }
    console.log(`📚 ${allTopics.length} topics seeded`)

    console.log('\n🎉 Seed complete!')
    console.log('   Admin:     admin@codemaster.dev / admin123')
    console.log('   Demo user: rahul@example.com / password123')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seed error:', err.message)
    process.exit(1)
  }
}

seed()
