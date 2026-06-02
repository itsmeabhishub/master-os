import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setAnswer } from '../../features/quiz/quizSlice'
import { selectQuizAnswers } from '../../features/quiz/quizSlice'
import { QUIZ_BANK, INTERVIEW_QA } from '../../constants/data'

// ── Syntax-highlighted code block ─────────────────────────────────────────────
function CodeBlock({ code, lang = 'JS' }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  // Simple token highlighting
  const highlighted = code
    .replace(/\/\/.*/g,           m => `<span class="token-cm">${m}</span>`)
    .replace(/\b(const|let|var|function|return|async|await|new|if|else|try|catch|class|extends|import|export|default|from|typeof|instanceof)\b/g,
             m => `<span class="token-kw">${m}</span>`)
    .replace(/'([^']*)'/g,        m => `<span class="token-str">${m}</span>`)
    .replace(/"([^"]*)"/g,        m => `<span class="token-str">${m}</span>`)
    .replace(/\b(\d+)\b/g,        m => `<span class="token-num">${m}</span>`)

  return (
    <div className="code-block group relative">
      <span className="absolute top-2 right-10 text-[10px] text-text-muted tracking-widest">{lang}</span>
      <button
        onClick={copy}
        className="absolute top-2 right-2 text-[10px] text-text-muted hover:text-text-primary transition-colors px-1.5 py-0.5 rounded border border-transparent hover:border-border-strong"
      >
        {copied ? '✓' : '⎘'}
      </button>
      <pre dangerouslySetInnerHTML={{ __html: highlighted }} className="whitespace-pre-wrap" />
    </div>
  )
}

// ── Quiz Tab ──────────────────────────────────────────────────────────────────
function QuizTab({ hub }) {
  const dispatch = useDispatch()
  const answers  = useSelector(selectQuizAnswers)
  const qs       = QUIZ_BANK[hub] || []
  const score    = qs.filter((q, i) => answers[`${hub}_${i}`] === q.ans).length

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm font-semibold">Knowledge Check</div>
          <div className="text-xs text-text-muted">{qs.length} questions · Instant feedback</div>
        </div>
        {Object.keys(answers).filter(k => k.startsWith(hub + '_')).length === qs.length && (
          <div className="pill pill-green text-sm">Score: {score}/{qs.length}</div>
        )}
      </div>

      <div className="space-y-4">
        {qs.map((q, qi) => {
          const key      = `${hub}_${qi}`
          const selected = answers[key]
          const revealed = selected !== undefined

          return (
            <div key={qi} className="card">
              <div className="flex gap-2 mb-3 text-sm font-semibold">
                <span className="text-brand-cyan font-mono">Q{qi + 1}.</span>
                <span>{q.q}</span>
              </div>
              <div className="space-y-2">
                {q.opts.map((opt, oi) => {
                  let cls = 'quiz-option'
                  if (revealed) {
                    if (oi === q.ans)            cls += ' correct'
                    else if (oi === selected)    cls += ' wrong'
                  }
                  return (
                    <div key={oi} className={cls} onClick={() => !revealed && dispatch(setAnswer({ key, value: oi }))}>
                      <div className="w-6 h-6 rounded-full bg-border border border-border-strong flex items-center justify-center text-[11px] font-mono flex-shrink-0">
                        {String.fromCharCode(65 + oi)}
                      </div>
                      <span>{opt}</span>
                    </div>
                  )
                })}
              </div>
              {revealed && (
                <div className="mt-3 text-xs text-text-muted p-2.5 bg-bg-card rounded-lg border border-border">
                  💡 {q.explanation}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Main HubPage ──────────────────────────────────────────────────────────────
export default function HubPage({ hub, topics, meta, progress }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [activeTab,   setActiveTab]   = useState(0)
  const completed = progress?.completed || []

  const TABS = ['Theory', 'Code Examples', 'Interview Q&A', 'Quiz', 'Practice']
  const topic = topics[selectedIdx]

  const phaseColor    = meta.color
  const phaseBg       = `${phaseColor}12`
  const phaseBorder   = `${phaseColor}28`
  const donePct       = Math.round(completed.length / meta.total * 100)

  return (
    <div className="flex gap-5 h-[calc(100vh-116px)]">

      {/* Topic list */}
      <div className="w-64 flex-shrink-0 flex flex-col gap-2 overflow-y-auto pr-1">
        <div className="mb-1">
          <div className="text-sm font-bold mb-1">{meta.label} Hub</div>
          <div className="text-xs text-text-muted mb-2">{completed.length}/{meta.total} topics completed</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${donePct}%`, background: phaseColor }} />
          </div>
        </div>

        {topics.map((t, i) => {
          const isDone   = completed.includes(i)
          const isActive = i === selectedIdx
          return (
            <div
              key={i}
              className={`topic-item ${isActive ? 'active' : ''}`}
              onClick={() => { setSelectedIdx(i); setActiveTab(0) }}
            >
              <div className="w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold font-mono flex-shrink-0"
                style={{
                  background: isDone ? 'rgba(16,185,129,0.1)' : isActive ? `${phaseColor}18` : 'transparent',
                  color: isDone ? '#10b981' : isActive ? phaseColor : 'var(--text3)',
                  border: `1px solid ${isDone ? 'rgba(16,185,129,0.3)' : isActive ? `${phaseColor}40` : '#2a3441'}`,
                }}>
                {isDone ? '✓' : i + 1}
              </div>
              <div className="min-w-0">
                <div className="text-[12px] font-medium truncate">{t}</div>
                <div className="text-[10px] text-text-muted">
                  {isDone ? 'Completed' : isActive ? 'In Progress' : 'Locked'}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto min-w-0">

        {/* Topic header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: phaseBg, border: `1px solid ${phaseBorder}` }}>
            {meta.icon}
          </div>
          <div>
            <h2 className="text-lg font-bold">{topic}</h2>
            <div className="flex gap-2 mt-0.5">
              <span className={`pill ${meta.pillClass}`}>{meta.label}</span>
              <span className="pill pill-muted">Topic {selectedIdx + 1}/{topics.length}</span>
            </div>
          </div>
          <div className="ml-auto flex gap-2">
            {completed.includes(selectedIdx)
              ? <span className="pill pill-green">✓ Completed</span>
              : <button
                  className="btn"
                  onClick={() => {/* dispatch markTopicDone */}}
                >
                  Mark Done ✓
                </button>
            }
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border mb-5">
          {TABS.map((t, i) => (
            <button key={i} className={`tab ${i === activeTab ? 'active' : ''}`} onClick={() => setActiveTab(i)}>
              {t}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 0 && <TheoryTab topic={topic} hub={hub} meta={meta} />}
        {activeTab === 1 && <CodeTab   topic={topic} hub={hub} />}
        {activeTab === 2 && <InterviewTab topic={topic} />}
        {activeTab === 3 && <QuizTab hub={hub} />}
        {activeTab === 4 && <PracticeTab topic={topic} hub={hub} />}
      </div>
    </div>
  )
}

// ── Theory Tab ────────────────────────────────────────────────────────────────
function TheoryTab({ topic, hub, meta }) {
  const explanations = {
    'Closures': {
      body: `A closure is a function that <strong style="color:var(--accent)">remembers the variables from its outer scope</strong> even after that outer function has returned. This happens because functions in JavaScript form a closure over the variables in their enclosing lexical environment.`,
      realWorld: `Think of a closure like a backpack. When a function is created, it packs all the variables it needs from its surrounding scope into this backpack. Even when the function travels to a new context, it still has its backpack — and all those variables.`,
      mistakes: ['Confusing closure with scope', 'Loop closures with var (use let or IIFE)', 'Memory leaks from unintentional closures holding large objects', 'Assuming closures copy values — they capture references'],
      notes: ['Closures enable the module pattern', 'Every function in JS is a closure', 'Enables data privacy without classes', 'Used in React hooks (useState, useEffect)'],
    },
    'Promises & Async/Await': {
      body: `A <strong style="color:var(--accent)">Promise</strong> is an object representing the eventual completion or failure of an asynchronous operation. It exists in one of three states: <strong style="color:var(--accent)">pending</strong>, <strong style="color:var(--green)">fulfilled</strong>, or <strong style="color:var(--red)">rejected</strong>. async/await is syntactic sugar over Promises that makes async code look synchronous.`,
      realWorld: `Like ordering at a restaurant — you get a ticket (Promise). You can either wait anxiously (then/catch) or go sit and the waiter comes to you (await). The food is either served (resolve) or they come back saying they're out (reject).`,
      mistakes: ['Forgetting to handle rejected promises', 'Not using try/catch with async/await', 'Sequential awaits when operations could run in parallel (use Promise.all)', 'Ignoring that async functions always return a Promise'],
      notes: ['Promise.all() for parallel, Promise.allSettled() for all results', 'Microtasks (Promises) run before macrotasks (setTimeout)', 'await only pauses the async function, not the whole program', 'Always handle rejections to avoid UnhandledPromiseRejection'],
    },
  }

  const data = explanations[topic] || {
    body: `<strong style="color:var(--accent)">${topic}</strong> is a fundamental concept that every professional frontend developer must understand deeply. This topic appears frequently in technical interviews and is essential for writing production-quality code.`,
    realWorld: `In real-world applications, ${topic} is used constantly — from building reusable utilities to architecting scalable systems.`,
    mistakes: ['Misunderstanding the underlying mechanism', 'Using it inappropriately in production code', 'Not considering edge cases and error scenarios', 'Ignoring performance implications'],
    notes: [`${topic} is used throughout the codebase`, 'Understand before memorizing', 'Practice with real examples', 'Review MDN documentation'],
  }

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">📖 Deep Explanation</div>
        <p className="text-sm leading-7 text-text-secondary" dangerouslySetInnerHTML={{ __html: data.body }} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="card">
          <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">🌍 Real-World Analogy</div>
          <p className="text-sm leading-6 text-text-secondary">{data.realWorld}</p>
        </div>
        <div className="card">
          <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">⚠️ Common Mistakes</div>
          <div className="space-y-2">
            {data.mistakes.map((m, i) => (
              <div key={i} className="flex gap-2 text-xs text-text-secondary leading-5">
                <span className="text-red-400 flex-shrink-0 mt-0.5">✗</span>{m}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">📌 Revision Notes</div>
        <div className="grid grid-cols-2 gap-2">
          {data.notes.map((note, i) => (
            <div key={i} className="text-xs text-text-secondary p-2.5 rounded-lg border border-brand-cyan/10 bg-brand-cyan/[0.03] leading-5">
              ✓ {note}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Code Tab ──────────────────────────────────────────────────────────────────
const CODE_EXAMPLES = {
  'Closures': {
    basic: `// Classic closure example
function makeCounter(start = 0) {
  let count = start; // Enclosed variable

  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount:  () => count,
    reset:     () => (count = start),
  };
}

const counter = makeCounter(10);
console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.getCount());  // 12
counter.reset();
console.log(counter.getCount());  // 10`,
    advanced: `// Closure for data privacy (Module Pattern)
const BankAccount = (initialBalance) => {
  let balance = initialBalance; // Private!
  const history = [];

  const log = (action, amount) =>
    history.push({ action, amount, balance, date: new Date() });

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error('Invalid amount');
      balance += amount;
      log('deposit', amount);
      return balance;
    },
    withdraw(amount) {
      if (amount > balance) throw new Error('Insufficient funds');
      balance -= amount;
      log('withdraw', amount);
      return balance;
    },
    getBalance: () => balance,
    getHistory: () => [...history], // Return a copy
  };
};

const account = BankAccount(1000);
account.deposit(500);  // 1500
account.withdraw(200); // 1300
console.log(account.balance); // undefined — private!`,
  },
  'Promises & Async/Await': {
    basic: `// Building a Promise from scratch
const fetchUser = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: 'Rahul', role: 'admin' });
      else reject(new Error('Invalid user ID'));
    }, 1000);
  });

// Using .then()/.catch()
fetchUser(1)
  .then(user => console.log('Got user:', user))
  .catch(err  => console.error('Error:', err.message))
  .finally(()  => console.log('Request complete'));`,
    advanced: `// Parallel + error handling pattern
async function loadDashboard(userId) {
  try {
    // Run all requests in parallel
    const [user, posts, notifications] = await Promise.all([
      fetchUser(userId),
      fetchPosts(userId),
      fetchNotifications(userId),
    ]);

    return { user, posts, notifications };
  } catch (err) {
    // One rejection rejects all
    throw new Error(\`Dashboard load failed: \${err.message}\`);
  }
}

// Promise.allSettled — never throws
async function loadWithFallbacks(userId) {
  const results = await Promise.allSettled([
    fetchUser(userId),
    fetchPosts(userId),
    fetchNotifications(userId),
  ]);

  return results.map(r =>
    r.status === 'fulfilled' ? r.value : null
  );
}`,
  },
}

function CodeTab({ topic }) {
  const examples = CODE_EXAMPLES[topic] || {
    basic: `// ${topic} — Example
// A detailed code example will appear here.
// Click "Practice with Claude" to get custom examples.

const example = {
  topic: '${topic}',
  difficulty: 'intermediate',
  concepts: ['core', 'patterns', 'edge-cases'],
};

console.log('Learning:', example.topic);`,
    advanced: `// Advanced ${topic} pattern
// Real-world implementation that you'd find in production code.

class ${topic.replace(/\s+/g, '').replace(/[^a-zA-Z]/g, '')}Implementation {
  constructor(config = {}) {
    this.config = config;
  }

  // Production-grade implementation
  execute() {
    // Your code here
  }
}`,
  }

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">💻 Basic Example</div>
        <CodeBlock code={examples.basic} />
      </div>
      <div className="card">
        <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">🚀 Advanced Pattern</div>
        <CodeBlock code={examples.advanced} />
      </div>
      <div className="card">
        <div className="text-[11px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-3">🎮 Interactive Playground</div>
        <div className="bg-bg-primary rounded-lg border border-border p-6 text-center">
          <div className="text-3xl mb-3">⚡</div>
          <div className="text-sm text-text-muted mb-4">
            Open your browser DevTools console and try these examples live!
          </div>
          <a
            href="https://jsfiddle.net"
            target="_blank"
            rel="noreferrer"
            className="btn-primary btn inline-flex"
          >
            Open JSFiddle ↗
          </a>
        </div>
      </div>
    </div>
  )
}

// ── Interview Tab ─────────────────────────────────────────────────────────────
function InterviewTab({ topic }) {
  const qa = INTERVIEW_QA[topic] || [
    {
      q: `What is ${topic} and why is it important?`,
      a: `${topic} is a core concept in JavaScript that enables you to write more expressive, maintainable code. Understanding it deeply is essential for senior frontend positions.`,
    },
    {
      q: `What are the common pitfalls with ${topic}?`,
      a: `The most common mistakes developers make include misunderstanding timing, not handling edge cases, and over-engineering solutions when simpler approaches work better.`,
    },
    {
      q: `How would you explain ${topic} to a junior developer?`,
      a: `Start with a real-world analogy, then walk through a minimal code example. Emphasize why it exists and what problem it solves before diving into the how.`,
    },
    {
      q: `Give me a real-world use case for ${topic}`,
      a: `In production apps, ${topic} is used extensively — from building reusable abstractions to optimizing performance. A great example is implementing it in a shared utility library.`,
    },
  ]

  return (
    <div className="space-y-3">
      <div className="p-3 rounded-lg border border-brand-cyan/20 bg-brand-cyan/[0.03] text-xs text-brand-cyan">
        💡 These are real questions from FAANG, product startups, and top frontend roles
      </div>
      {qa.map((item, i) => (
        <div key={i} className="card">
          <div className="flex gap-2 mb-3">
            <span className="text-brand-cyan font-mono font-bold text-sm flex-shrink-0">Q{i + 1}</span>
            <span className="text-sm font-semibold">{item.q}</span>
          </div>
          <div className="h-px bg-border mb-3" />
          <div className="text-xs text-text-secondary leading-6 pl-6">
            <span className="text-green-400 font-semibold">A: </span>{item.a}
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Practice Tab ──────────────────────────────────────────────────────────────
const PRACTICE_PROBLEMS = {
  js: [
    { title: 'Implement a memoize() function', diff: 'Medium', desc: 'Cache the results of expensive function calls.' },
    { title: 'Build a pub/sub event emitter', diff: 'Medium', desc: 'Implement on(), emit(), and off() methods.' },
    { title: 'Implement Promise.all() from scratch', diff: 'Hard',   desc: 'Without using the native Promise.all.' },
    { title: 'Build a deep clone utility', diff: 'Medium', desc: 'Handle nested objects, arrays, dates, and circular refs.' },
    { title: 'Write a pipe() function', diff: 'Easy',   desc: 'Compose functions left to right.' },
  ],
  dsa: [
    { title: 'Two Sum (LeetCode #1)',           diff: 'Easy',   desc: 'Return indices of two numbers that add to target.' },
    { title: 'Longest Substring Without Repeating Characters', diff: 'Medium', desc: 'Sliding window approach.' },
    { title: 'Binary Tree Level Order Traversal', diff: 'Medium', desc: 'BFS with queue, return levels as arrays.' },
    { title: 'Coin Change (LeetCode #322)',      diff: 'Medium', desc: 'DP bottom-up approach.' },
    { title: 'Number of Islands (LeetCode #200)', diff: 'Medium', desc: 'DFS/BFS on 2D grid.' },
  ],
  react: [
    { title: 'Build a custom useFetch hook',         diff: 'Medium', desc: 'Loading, error, and data states.' },
    { title: 'Implement infinite scroll',            diff: 'Medium', desc: 'Using IntersectionObserver + React Query.' },
    { title: 'Build a virtualized list',             diff: 'Hard',   desc: 'Render only visible rows for performance.' },
    { title: 'Create a modal portal component',      diff: 'Easy',   desc: 'Using React.createPortal().' },
    { title: 'Implement optimistic UI updates',      diff: 'Hard',   desc: 'Instant UI feedback before server confirms.' },
  ],
}

const DIFF_COLOR = { Easy: '#10b981', Medium: '#f59e0b', Hard: '#ef4444' }

function PracticeTab({ hub }) {
  const [filter, setFilter] = useState('All')
  const problems = (PRACTICE_PROBLEMS[hub] || []).filter(p => filter === 'All' || p.diff === filter)

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {['All', 'Easy', 'Medium', 'Hard'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`pill cursor-pointer transition-all ${filter === f ? 'pill-cyan' : 'pill-muted'}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {problems.map((p, i) => (
          <div key={i} className="card cursor-pointer hover:border-border-strong transition-all group">
            <div className="flex items-start gap-3">
              <div>
                <div className="text-sm font-semibold mb-1 group-hover:text-brand-cyan transition-colors">{p.title}</div>
                <div className="text-xs text-text-muted mb-2">{p.desc}</div>
                <span className="pill text-[10px]" style={{ color: DIFF_COLOR[p.diff], borderColor: `${DIFF_COLOR[p.diff]}40`, background: `${DIFF_COLOR[p.diff]}10` }}>
                  {p.diff}
                </span>
              </div>
              <span className="ml-auto text-text-muted text-lg opacity-30 group-hover:opacity-70 transition-opacity">→</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
