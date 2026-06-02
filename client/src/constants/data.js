// ── Hub Topics ────────────────────────────────────────────────────────────────

export const JS_TOPICS = [
  'Variables & Data Types', 'Scope & Hoisting', 'Closures',
  'Execution Context', 'Call Stack', 'Event Loop',
  'Prototype Chain', 'OOP & Classes', 'Modules (ESM)',
  'Promises', 'Async/Await', 'Call Apply Bind',
  'Currying', 'Debouncing & Throttling', 'Memory Management',
  'Event Delegation', 'Design Patterns', 'ES6+ Features',
  'Higher Order Functions', 'Iterators & Generators',
  'Symbols & WeakMap', 'Proxy & Reflect', 'Error Handling',
  'Web APIs & Browser Internals',
]

export const DSA_TOPICS = [
  'Arrays', 'Strings', 'Linked List', 'Stack & Queue',
  'HashMap & Set', 'Trees', 'BST', 'Heap',
  'Graphs', 'DFS & BFS', 'Trie', 'Recursion',
  'Dynamic Programming', 'Greedy Algorithms', 'Sliding Window',
  'Two Pointer', 'Binary Search', 'Sorting Algorithms', 'Union Find',
]

export const REACT_TOPICS = [
  'JSX & Rendering', 'Components & Props', 'State Management',
  'Event Handling', 'Forms & Refs', 'useEffect Hook',
  'useState Hook', 'useMemo & useCallback', 'useRef Hook',
  'Context API', 'Custom Hooks', 'React Router v6',
  'Authentication', 'Redux Toolkit', 'RTK Query',
  'React Query', 'Performance Optimization', 'Lazy Loading',
  'Code Splitting', 'Testing with Vitest', 'TypeScript + React',
  'Folder Structure', 'System Design', 'Error Boundaries',
  'Concurrent React',
]

export const HUB_META = {
  js: {
    label:  'JavaScript',
    topics: JS_TOPICS,
    total:  24,
    icon:   '🟡',
    color:  '#f7df1e',
    colorVar: 'var(--js)',
    pillClass: 'pill-js',
  },
  dsa: {
    label:  'DSA',
    topics: DSA_TOPICS,
    total:  19,
    icon:   '🔷',
    color:  '#a855f7',
    colorVar: 'var(--dsa)',
    pillClass: 'pill-dsa',
  },
  react: {
    label:  'React',
    topics: REACT_TOPICS,
    total:  25,
    icon:   '⚛️',
    color:  '#61dafb',
    colorVar: 'var(--react)',
    pillClass: 'pill-react',
  },
}

// ── 60-Day Plan ───────────────────────────────────────────────────────────────

export const DAYS_60 = [
  // JS Phase (1–20)
  { day:1,  phase:'js', topic:'Variables & Data Types',    tasks:['Read MDN docs','var/let/const differences','Type coercion exercises'], hoursTarget:2 },
  { day:2,  phase:'js', topic:'Scope & Hoisting',          tasks:['TDZ examples','Function vs block scope','Write 5 tricky examples'], hoursTarget:2 },
  { day:3,  phase:'js', topic:'Closures',                  tasks:['Counter factory pattern','Module pattern','3 closure problems'], hoursTarget:3 },
  { day:4,  phase:'js', topic:'Execution Context',         tasks:['Call stack diagrams','this keyword deep dive','Arrow vs regular fn'], hoursTarget:2.5 },
  { day:5,  phase:'js', topic:'Call Stack & Event Loop',   tasks:['Visualize macrotask/microtask queue','setTimeout vs Promise order','Build your own event emitter'], hoursTarget:3 },
  { day:6,  phase:'js', topic:'Prototype Chain',           tasks:['Object.create()','Prototype chain lookup','Implement inheritance manually'], hoursTarget:2.5 },
  { day:7,  phase:'js', topic:'Promises & Async/Await',   tasks:['Build promise from scratch','Async error handling','Parallel vs sequential API calls'], hoursTarget:3 },
  { day:8,  phase:'js', topic:'Call Apply Bind',           tasks:['Implement bind() from scratch','Partial application','5 tricky this problems'], hoursTarget:2 },
  { day:9,  phase:'js', topic:'Currying & Composition',    tasks:['Compose utility fn','Partial application','Functional programming mini-project'], hoursTarget:2.5 },
  { day:10, phase:'js', topic:'Debouncing & Throttling',   tasks:['Build debounce from scratch','Build throttle from scratch','Search box + scroll handler'], hoursTarget:2 },
  { day:11, phase:'js', topic:'Event Delegation',          tasks:['Event bubbling/capturing','Dynamic list implementation','Memory efficient event handling'], hoursTarget:2 },
  { day:12, phase:'js', topic:'ES6+ Features',             tasks:['Destructuring patterns','Spread/Rest deep dive','Optional chaining & nullish coalescing'], hoursTarget:2 },
  { day:13, phase:'js', topic:'Memory Management',         tasks:['Chrome DevTools memory tab','Identify memory leaks','WeakMap use cases'], hoursTarget:2 },
  { day:14, phase:'js', topic:'Design Patterns',           tasks:['Singleton & Observer','Factory & Strategy','Build pub/sub system'], hoursTarget:3 },
  { day:15, phase:'js', topic:'Modules (ESM)',             tasks:['ES Modules vs CommonJS','Tree shaking','Circular dependency gotchas'], hoursTarget:2 },
  { day:16, phase:'js', topic:'Iterators & Generators',   tasks:['Custom iterables','Infinite sequence generator','Async generators'], hoursTarget:2.5 },
  { day:17, phase:'js', topic:'Proxy & Reflect',          tasks:['Reactive objects with Proxy','Meta-programming patterns','Build a data validator'], hoursTarget:2 },
  { day:18, phase:'js', topic:'Error Handling',           tasks:['Custom error classes','try/catch/finally patterns','Global error handling'], hoursTarget:2 },
  { day:19, phase:'js', topic:'Revision Day',             tasks:['30 interview Q&A sprint','Weak spots review','Mock quiz all topics'], hoursTarget:4 },
  { day:20, phase:'js', topic:'JS Mini Project',          tasks:['Vanilla JS Todo + LocalStorage','No frameworks allowed','Full CRUD + filter + sort'], hoursTarget:5 },

  // DSA Phase (21–35)
  { day:21, phase:'dsa', topic:'Arrays & Strings',     tasks:['Two Sum','Reverse a string','Sliding window intro'], hoursTarget:3 },
  { day:22, phase:'dsa', topic:'Linked List',           tasks:['Implement singly LL','Reverse linked list','Detect cycle (Floyd\'s)'], hoursTarget:3 },
  { day:23, phase:'dsa', topic:'Stack & Queue',         tasks:['Implement Stack & Queue','Valid parentheses','Queue using two stacks'], hoursTarget:2.5 },
  { day:24, phase:'dsa', topic:'HashMap & Set',         tasks:['Frequency counter pattern','Two Sum v2 (HashMap)','Group anagrams'], hoursTarget:2.5 },
  { day:25, phase:'dsa', topic:'Recursion',             tasks:['Fibonacci (memo)','Power function','Tower of Hanoi'], hoursTarget:3 },
  { day:26, phase:'dsa', topic:'Binary Search',         tasks:['Classic binary search','Search in rotated array','Find peak element'], hoursTarget:2.5 },
  { day:27, phase:'dsa', topic:'Two Pointers',          tasks:['Container with most water','3Sum problem','Move zeros'], hoursTarget:3 },
  { day:28, phase:'dsa', topic:'Sliding Window',        tasks:['Max sum subarray','Longest substring no repeat','Minimum window substring'], hoursTarget:3 },
  { day:29, phase:'dsa', topic:'Trees & Traversal',    tasks:['Level order (BFS)','Inorder/preorder/postorder','Max depth of binary tree'], hoursTarget:3 },
  { day:30, phase:'dsa', topic:'BST',                   tasks:['Insert/Delete/Search','Validate BST','Kth smallest element'], hoursTarget:2.5 },
  { day:31, phase:'dsa', topic:'Heap',                  tasks:['Min/Max heap implementation','K largest elements','Merge K sorted lists'], hoursTarget:3 },
  { day:32, phase:'dsa', topic:'Graphs (DFS/BFS)',      tasks:['Adjacency list/matrix','Number of islands','Course schedule (topological)'], hoursTarget:3.5 },
  { day:33, phase:'dsa', topic:'Dynamic Programming',  tasks:['Fibonacci DP','Coin change','0/1 Knapsack'], hoursTarget:4 },
  { day:34, phase:'dsa', topic:'Greedy Algorithms',    tasks:['Activity selection','Jump game','Gas station problem'], hoursTarget:2.5 },
  { day:35, phase:'dsa', topic:'DSA Revision + Mock',  tasks:['LeetCode mock contest','10 random medium problems','Interview simulation'], hoursTarget:5 },

  // React Phase (36–60)
  { day:36, phase:'react', topic:'JSX & Components',          tasks:['Setup Vite + React','Component composition','Conditional rendering patterns'], hoursTarget:2.5 },
  { day:37, phase:'react', topic:'Props & State',             tasks:['Prop types + defaults','Lifting state up','Controlled vs uncontrolled'], hoursTarget:2 },
  { day:38, phase:'react', topic:'useEffect Hook',            tasks:['Dependency array mastery','Cleanup functions','Data fetching pattern'], hoursTarget:2.5 },
  { day:39, phase:'react', topic:'useMemo & useCallback',     tasks:['When to use (and not)','Re-render prevention','Expensive computation example'], hoursTarget:2 },
  { day:40, phase:'react', topic:'useRef & DOM',              tasks:['Uncontrolled inputs','Focus management','Forwarding refs'], hoursTarget:2 },
  { day:41, phase:'react', topic:'Context API',              tasks:['Theme provider','Auth context','Avoid unnecessary re-renders'], hoursTarget:2.5 },
  { day:42, phase:'react', topic:'Custom Hooks',             tasks:['useLocalStorage','useFetch','useDebounce + useThrottle'], hoursTarget:2.5 },
  { day:43, phase:'react', topic:'React Router v6',          tasks:['Nested routes','Protected routes','useNavigate + useParams'], hoursTarget:2.5 },
  { day:44, phase:'react', topic:'Forms & Validation',       tasks:['React Hook Form setup','Zod schema validation','File upload form'], hoursTarget:2.5 },
  { day:45, phase:'react', topic:'Redux Toolkit',            tasks:['Slices & reducers','Async thunks','DevTools mastery'], hoursTarget:3 },
  { day:46, phase:'react', topic:'RTK Query',                tasks:['createApi setup','Cache invalidation','Optimistic updates'], hoursTarget:2.5 },
  { day:47, phase:'react', topic:'React Query',              tasks:['useQuery + useMutation','Background refetching','Infinite scroll query'], hoursTarget:2.5 },
  { day:48, phase:'react', topic:'Authentication',           tasks:['JWT login flow','Refresh token rotation','Protected + admin routes'], hoursTarget:3 },
  { day:49, phase:'react', topic:'Performance Optimization', tasks:['React DevTools Profiler','Bundle analyzer','Memoization audit'], hoursTarget:2.5 },
  { day:50, phase:'react', topic:'Lazy Loading',             tasks:['React.lazy + Suspense','Route-based splitting','Image lazy loading'], hoursTarget:2 },
  { day:51, phase:'react', topic:'Testing',                  tasks:['Vitest + React Testing Library','Mock API with MSW','E2E intro with Playwright'], hoursTarget:3 },
  { day:52, phase:'react', topic:'TypeScript + React',       tasks:['Generic components','Typed hooks','API response types'], hoursTarget:3 },
  { day:53, phase:'react', topic:'System Design',            tasks:['Component architecture patterns','State management decision tree','Scalable folder structure'], hoursTarget:3 },
  { day:54, phase:'react', topic:'Error Boundaries',         tasks:['Class-based error boundaries','Suspense error states','Global error toast'], hoursTarget:2 },
  { day:55, phase:'react', topic:'Mini Project: Blog App',   tasks:['Auth + CRUD posts','React Query + RTK','Deploy to Vercel'], hoursTarget:6 },
  { day:56, phase:'react', topic:'Mini Project: Dashboard',  tasks:['Recharts integration','Real-time mock data','Responsive layout'], hoursTarget:5 },
  { day:57, phase:'react', topic:'Portfolio Site',           tasks:['Build portfolio in React','Project showcases','Deploy + custom domain'], hoursTarget:5 },
  { day:58, phase:'react', topic:'Interview Prep',           tasks:['50 React interview Q&A','System design mock','Live coding challenge'], hoursTarget:4 },
  { day:59, phase:'react', topic:'Mock Interview Simulation',tasks:['60-min live coding','Behavioral questions','Salary negotiation prep'], hoursTarget:4 },
  { day:60, phase:'react', topic:'🎉 Job Ready!',            tasks:['Apply to 10+ companies','LinkedIn profile polish','GitHub portfolio review'], hoursTarget:3 },
]

// ── Quiz Bank ─────────────────────────────────────────────────────────────────

export const QUIZ_BANK = {
  js: [
    {
      q: 'What is a closure in JavaScript?',
      opts: [
        'A function with no parameters',
        'A function that retains access to its outer scope even after the outer function returns',
        'A built-in JavaScript method',
        'A way to seal an object from mutation',
      ],
      ans: 1,
      explanation: 'Closures let inner functions remember the variables of their enclosing scope.',
    },
    {
      q: 'What is the output of: console.log(typeof null)?',
      opts: ['"null"', '"undefined"', '"object"', '"boolean"'],
      ans: 2,
      explanation: 'typeof null returns "object" — a long-standing bug in JavaScript.',
    },
    {
      q: 'What does the Event Loop do?',
      opts: [
        'Runs loops in parallel threads',
        'Manages the call stack and callback/microtask queues for async ops',
        'Closes event listeners automatically',
        'Compiles JavaScript to bytecode',
      ],
      ans: 1,
      explanation: 'The Event Loop picks tasks from the callback queue when the call stack is empty.',
    },
    {
      q: 'Which of these runs first after a setTimeout(fn, 0)?',
      opts: ['The setTimeout callback', 'A resolved Promise .then()', 'Both run simultaneously', 'Neither — they both wait'],
      ans: 1,
      explanation: 'Promises are microtasks and always drain before the next macrotask (setTimeout).',
    },
    {
      q: 'What is hoisting?',
      opts: [
        'Moving variable/function declarations to the top of their scope at parse time',
        'A sorting algorithm for arrays',
        'A CSS layout technique',
        'Automatically converting types',
      ],
      ans: 0,
      explanation: 'var declarations (and function declarations) are hoisted; let/const are hoisted but not initialized.',
    },
  ],
  dsa: [
    {
      q: 'What is the time complexity of binary search?',
      opts: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
      ans: 2,
      explanation: 'Binary search halves the search space each step → O(log n).',
    },
    {
      q: 'Which data structure follows the LIFO principle?',
      opts: ['Queue', 'Stack', 'Linked List', 'Heap'],
      ans: 1,
      explanation: 'Stack = Last In, First Out. Think: undo stack in a text editor.',
    },
    {
      q: 'What is the average time complexity of HashMap lookup?',
      opts: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      ans: 3,
      explanation: 'HashMap lookups are O(1) average due to direct hash-indexed access.',
    },
    {
      q: 'Which algorithm is best for finding shortest path in an unweighted graph?',
      opts: ['DFS', 'BFS', 'Dijkstra', 'Bellman-Ford'],
      ans: 1,
      explanation: 'BFS explores level by level, guaranteeing shortest path in unweighted graphs.',
    },
    {
      q: 'What is the space complexity of a recursive Fibonacci without memoization?',
      opts: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'],
      ans: 1,
      explanation: 'Call stack depth is O(n) — one frame per recursive call.',
    },
  ],
  react: [
    {
      q: 'When does useEffect with an empty [] dependency array run?',
      opts: ['On every render', 'Only on mount', 'Only on unmount', 'Never'],
      ans: 1,
      explanation: 'Empty deps = run once after mount. Return a cleanup fn to run on unmount.',
    },
    {
      q: 'What is the primary purpose of useMemo?',
      opts: [
        'To memoize callback functions',
        'To memoize expensive computed values across renders',
        'To manage component state',
        'To fetch and cache API data',
      ],
      ans: 1,
      explanation: 'useMemo caches the result of an expensive calculation until deps change.',
    },
    {
      q: 'Why must list items have a unique key prop?',
      opts: [
        'For styling purposes',
        'React uses keys to identify which items changed/added/removed efficiently',
        'To enable drag-and-drop',
        'To prevent XSS attacks',
      ],
      ans: 1,
      explanation: 'Keys help React\'s diffing algorithm minimize DOM mutations during re-renders.',
    },
    {
      q: 'What is the difference between useCallback and useMemo?',
      opts: [
        'No difference — they are aliases',
        'useCallback memoizes a function reference; useMemo memoizes a computed value',
        'useMemo is for async, useCallback is for sync',
        'useCallback only works with class components',
      ],
      ans: 1,
      explanation: 'useCallback(fn, deps) ≡ useMemo(() => fn, deps). One returns the fn, one returns its result.',
    },
    {
      q: 'What triggers a re-render in React?',
      opts: [
        'Only setState calls',
        'State change, prop change, or parent re-render',
        'Only when the DOM changes',
        'Timer events only',
      ],
      ans: 1,
      explanation: 'Any of: local state update, received new props, or parent component re-rendering.',
    },
  ],
}

// ── Achievements ──────────────────────────────────────────────────────────────

export const ACHIEVEMENTS = [
  { id: 'streak_7',    icon: '🔥', label: '7-Day Streak',    desc: 'Study 7 days in a row',        color: '#f59e0b', threshold: 7,  type: 'streak' },
  { id: 'streak_30',   icon: '🌟', label: '30-Day Streak',   desc: 'Study 30 days in a row',       color: '#f97316', threshold: 30, type: 'streak' },
  { id: 'speed',       icon: '⚡', label: 'Speed Learner',   desc: 'Complete 3 topics in one day', color: '#00d4ff', threshold: 3,  type: 'daily_topics' },
  { id: 'reader',      icon: '📚', label: 'Deep Reader',     desc: 'Spend 5+ hrs in theory tabs',  color: '#8b5cf6', threshold: 5,  type: 'theory_hours' },
  { id: 'quiz_ace',    icon: '🎯', label: 'Quiz Ace',        desc: 'Score 90%+ on 5 quizzes',      color: '#10b981', threshold: 5,  type: 'quiz_90' },
  { id: 'js_master',   icon: '🟡', label: 'JS Master',       desc: 'Complete all 24 JS topics',    color: '#f7df1e', threshold: 24, type: 'hub_complete', hub: 'js' },
  { id: 'dsa_master',  icon: '🔷', label: 'DSA Warrior',     desc: 'Complete all 19 DSA topics',   color: '#a855f7', threshold: 19, type: 'hub_complete', hub: 'dsa' },
  { id: 'react_master',icon: '⚛️', label: 'React Dev',       desc: 'Complete all 25 React topics', color: '#61dafb', threshold: 25, type: 'hub_complete', hub: 'react' },
  { id: 'job_ready',   icon: '🎉', label: 'Job Ready',       desc: 'Complete all 60 days!',        color: '#10b981', threshold: 60, type: 'days_complete' },
]

// ── Interview Q&A Bank (sample, full bank on backend) ─────────────────────────

export const INTERVIEW_QA = {
  'Promises & Async/Await': [
    {
      q: 'What is the difference between Promise.all() and Promise.allSettled()?',
      a: 'Promise.all() rejects immediately when any promise rejects (fail-fast). Promise.allSettled() always waits for ALL promises and returns an array of {status, value/reason} objects — perfect when you want all results regardless of failures.',
    },
    {
      q: 'Explain the microtask queue vs macrotask queue.',
      a: 'Microtasks (Promise.then, queueMicrotask, MutationObserver) always run before the next macrotask (setTimeout, setInterval, I/O). After every task, the entire microtask queue is drained. This is why Promise.then() callbacks run before setTimeout(fn, 0).',
    },
    {
      q: 'How do you handle errors in async/await?',
      a: 'Use try/catch blocks. One try/catch can catch errors from multiple awaits. Alternatively, chain .catch() on the async function call. For granular handling, use separate try/catch per await or the "await-to" pattern: const [err, data] = await to(promise).',
    },
    {
      q: 'What happens if you forget to await a promise?',
      a: 'The promise runs asynchronously but you never get the resolved value in your current execution. The function continues with the promise object (not the value). Errors in the unawaited promise become unhandled rejections, which can crash Node.js.',
    },
  ],
}
