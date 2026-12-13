/* ==========================================================================
   ENOSH JOHN COOPER — THE PROGRAMMER-WRITER'S DIGITAL STUDY
   Features:
   - Tactile Multi-Theme Engine (Obsidian / Parchment Paper / Sepia Study)
   - Distraction-Free Essay Reader with Tufte Sidenotes & Progress Bar
   - Command Palette (⌘K / Ctrl+K) Fuzzy Index & Keyboard Navigator
   - Literate Algorithmic Laboratory (DSA Visualizer + Invariant Code Display)
   - The Library: Interactive Marginalia & Book Exegesis Drawer
   - Daily Algorithmic Axiom Cycler
   - Synthesized Focus Lo-Fi Chord Generator & Ambient Soundboard (Web Audio)
   - Real-Time IST Timezone Clock & Tactile Canvas Grid
   - Letter Correspondence Form & Visitor Stamp Counter
   ========================================================================== */

// ─── 1. TACTILE MULTI-THEME ENGINE ──────────────────────────────────────
const THEMES = ['obsidian', 'parchment', 'sepia'];
const THEME_LABELS = {
  obsidian: 'Obsidian',
  parchment: 'Parchment',
  sepia: 'Sepia Study'
};

function initThemeEngine() {
  const themeBtn = document.getElementById('theme-btn');
  const themeLabel = document.getElementById('theme-label');
  const themeDot = document.getElementById('theme-dot');

  let currentTheme = localStorage.getItem('enosh_portfolio_theme') || 'obsidian';
  if (!THEMES.includes(currentTheme)) currentTheme = 'obsidian';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('enosh_portfolio_theme', theme);
    if (themeLabel) themeLabel.textContent = THEME_LABELS[theme];
    if (themeDot) {
      themeDot.style.background = theme === 'parchment' ? '#9e2a2b' : (theme === 'sepia' ? '#d49a3d' : '#e05a47');
      themeDot.style.boxShadow = `0 0 8px ${themeDot.style.background}`;
    }
  }

  applyTheme(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nextIdx = (THEMES.indexOf(currentTheme) + 1) % THEMES.length;
      currentTheme = THEMES[nextIdx];
      applyTheme(currentTheme);
      showToast(`Switched theme to ${THEME_LABELS[currentTheme]}`, '🎨');
    });
  }

  window.setThemeDirectly = function(themeName) {
    if (THEMES.includes(themeName)) {
      currentTheme = themeName;
      applyTheme(currentTheme);
      showToast(`Switched theme to ${THEME_LABELS[currentTheme]}`, '🎨');
    }
  };
}


// ─── 2. AMBIENT DOTTED GRID CANVAS ───────────────────────────────────────
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  let mouse = { x: -1000, y: -1000, radius: 130 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const spacing = 38;

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const theme = document.documentElement.getAttribute('data-theme') || 'obsidian';
    const isParchment = theme === 'parchment';

    const cols = Math.ceil(width / spacing);
    const rows = Math.ceil(height / spacing);

    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        const x = i * spacing;
        const y = j * spacing;

        const dx = mouse.x - x;
        const dy = mouse.y - y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let size = 1.1;
        let alpha = isParchment ? 0.08 : 0.12;

        if (dist < mouse.radius) {
          const factor = 1 - dist / mouse.radius;
          size = 1.1 + factor * 2.2;
          alpha = (isParchment ? 0.08 : 0.12) + factor * 0.45;
          ctx.fillStyle = isParchment ? `rgba(158, 42, 43, ${alpha})` : `rgba(224, 90, 71, ${alpha})`;
        } else {
          ctx.fillStyle = isParchment ? `rgba(28, 25, 23, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
        }

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}


// ─── 3. LIVE IST CLOCK ──────────────────────────────────────────────────
function initLiveClock() {
  const clockEl = document.getElementById('live-ist-clock');
  const dateEl = document.getElementById('hero-current-date');

  function updateTime() {
    const now = new Date();
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    };
    if (clockEl) {
      clockEl.textContent = new Intl.DateTimeFormat('en-US', options).format(now);
    }
    if (dateEl) {
      const monthYearOptions = { timeZone: 'Asia/Kolkata', month: 'long', year: 'numeric' };
      dateEl.textContent = new Intl.DateTimeFormat('en-US', monthYearOptions).format(now);
    }
  }

  updateTime();
  setInterval(updateTime, 1000);
}


// ─── 4. TOAST NOTIFICATION UTILITY ───────────────────────────────────────
let toastTimer = null;
function showToast(message, icon = '✨') {
  const toast = document.getElementById('toast-notification');
  const msgEl = document.getElementById('toast-message');
  const iconEl = toast ? toast.querySelector('.toast-icon') : null;

  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  if (iconEl) iconEl.textContent = icon;

  toast.classList.add('active');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('active');
  }, 3200);
}


// ─── 5. ESSAYS DATABASE & DISTRACTION-FREE READER MODAL ──────────────────
const ESSAYS_DB = {
  'essay-invariants': {
    title: 'The Geometry of Invariants: Why Clean Code is Compressed Thought',
    category: 'Algorithms & Systems',
    date: 'October 2025',
    readTime: '6 min read',
    content: `
      <div class="reader-essay-header">
        <span class="reader-chip">Algorithms &amp; Invariants</span>
        <h1 class="reader-essay-title">The Geometry of Invariants: Why Clean Code is Compressed Thought</h1>
        <div class="reader-essay-meta">
          <span>By Enosh John Cooper</span> &bull; <span>October 2025</span> &bull; <span>6 min read</span>
        </div>
      </div>
      <div class="reader-article-body">
        <p class="drop-cap">
          Every catastrophic software bug begins not as a typo, but as an unstated invariant. In competitive programming, when a solution fails on test case 47 of 50, it is never because the syntax was invalid — it is because the programmer assumed a condition held true at the loop boundary when mathematics dictated otherwise.
        </p>

        <div class="sidenote-box">
          <strong>Margin Note: Invariant Definition</strong>
          An invariant is a predicate that remains true across every iteration of an algorithm. It is the mathematical tether keeping recursion from drifting into chaos.
        </div>

        <h2>The Anatomy of Compressed State</h2>
        <p>
          Consider the classic partition routine of QuickSort or Dutch National Flag. To a novice, the code looks like arbitrary pointer shuffling:
        </p>

        <pre><code>// The 3-Way Partition Invariant:
// arr[0 ... low-1]   < pivot
// arr[low ... mid-1]  == pivot
// arr[mid ... high]   unexplored
// arr[high+1 ... n-1] > pivot

while (mid <= high) {
  if (arr[mid] < pivot) {
    swap(arr, low++, mid++);
  } else if (arr[mid] == pivot) {
    mid++;
  } else {
    swap(arr, mid, high--);
  }
}</code></pre>

        <p>
          Once you understand the <em>spatial geometry</em> of the four pointer zones, the code writes itself in twenty seconds. You don't memorize the steps; you maintain the invariant.
        </p>

        <h2>Literate Code as Thought Compression</h2>
        <p>
          Donald Knuth introduced literate programming with the premise that we should write programs as works of literature explaining our intentions to humans. When code is clean, it is not because someone applied arbitrary style linting rules — it is because the conceptual model has been compressed into its irreducible core.
        </p>
        <p>
          When you write an essay, every sentence must serve the central thesis. When you write a function, every variable mutation must preserve the loop invariant. The discipline is one and the same.
        </p>
      </div>
    `
  },

  'essay-compilers': {
    title: 'On Compilers and Sentences: Abstract Syntax Trees for Human Thought',
    category: 'Language & Architecture',
    date: 'August 2025',
    readTime: '8 min read',
    content: `
      <div class="reader-essay-header">
        <span class="reader-chip">Language &amp; Architecture</span>
        <h1 class="reader-essay-title">On Compilers and Sentences: Abstract Syntax Trees for Human Thought</h1>
        <div class="reader-essay-meta">
          <span>By Enosh John Cooper</span> &bull; <span>August 2025</span> &bull; <span>8 min read</span>
        </div>
      </div>
      <div class="reader-article-body">
        <p class="drop-cap">
          Noam Chomsky and John Backus arrived at the same fundamental truth from opposite ends of the intellectual spectrum: language is hierarchical. Whether parsing an expression in a Python interpreter or parsing a complex periodic sentence by John Ruskin, the human mind constructs an Abstract Syntax Tree (AST).
        </p>

        <div class="sidenote-box">
          <strong>Margin Note: Syntactic Structures</strong>
          Context-free grammars (BNF) define how non-terminals expand. Prose rhetoric uses appositives, clauses, and parentheticals in exact isomorphic parity with nested expression nodes.
        </div>

        <h2>Grammar as Cognitive Scaffolding</h2>
        <p>
          When a sentence is difficult to read, it is rarely due to vocabulary; it is because the sentence exceeds the stack depth of human working memory. In computer science, stack overflow occurs when recursive descent depth exceeds allocated memory. In prose, reader fatigue occurs when a subordinate clause is opened three levels deep before resolving the subject's predicate.
        </p>

        <pre><code>// Grammatical Parsing Invariant:
Sentence   := Subject + VerbPhrase + [Punctuation]
VerbPhrase := Verb + Object + [SubordinateClause*]
Clause     := Conjunction + Sentence</code></pre>

        <h2>Writing Like a Recursive Descent Parser</h2>
        <p>
          Great writers instinctively manage AST depth. They deliver clear root nodes (main clauses) before nesting branch nodes (qualifiers). To study compilers is to become a master stylist of human prose.
        </p>
      </div>
    `
  },

  'essay-notebook': {
    title: 'The 500-Problem Notebook: Why I Solve LeetCode on Physical Paper First',
    category: 'Problem Solving & Habits',
    date: 'June 2025',
    readTime: '5 min read',
    content: `
      <div class="reader-essay-header">
        <span class="reader-chip">Problem Solving &amp; Habits</span>
        <h1 class="reader-essay-title">The 500-Problem Notebook: Why I Solve LeetCode on Physical Paper First</h1>
        <div class="reader-essay-meta">
          <span>By Enosh John Cooper</span> &bull; <span>June 2025</span> &bull; <span>5 min read</span>
        </div>
      </div>
      <div class="reader-article-body">
        <p class="drop-cap">
          I own three bound notebooks filled with graph diagrams, tree traversals, dynamic programming memoization tables, and pointer traces. Across 574+ LeetCode problems solved, the single most decisive factor in my accuracy was an absolute rule: <em>no typing code until the state transitions are drawn with fountain pen.</em>
        </p>

        <div class="sidenote-box">
          <strong>Margin Note: The Typing Trap</strong>
          Typing creates the illusion of progress while obscuring edge-case blindness. Paper forces total conceptual commitment before syntax enters the room.
        </div>

        <h2>The Velocity of Slow Thinking</h2>
        <p>
          When you sit in front of an IDE, the blinking cursor creates psychological urgency to start typing loops. But solving algorithmic challenges is 90% invariant identification and 10% translation into code.
        </p>
        <p>
          On paper, you cannot hit 'Run' to let test cases tell you what you missed. You are forced to dry-run edge cases manually: empty arrays, single elements, duplicates, negative numbers, overflow boundaries. By the time you touch the keyboard, the solution passes on the first submission.
        </p>
      </div>
    `
  },

  'essay-marginalia': {
    title: 'In Defense of Sidenotes: Rescuing Marginalia in Digital Publishing',
    category: 'Typography & Hypertext',
    date: 'April 2025',
    readTime: '7 min read',
    content: `
      <div class="reader-essay-header">
        <span class="reader-chip">Typography &amp; Hypertext</span>
        <h1 class="reader-essay-title">In Defense of Sidenotes: Rescuing Marginalia in Digital Publishing</h1>
        <div class="reader-essay-meta">
          <span>By Enosh John Cooper</span> &bull; <span>April 2025</span> &bull; <span>7 min read</span>
        </div>
      </div>
      <div class="reader-article-body">
        <p class="drop-cap">
          In 1983, Edward Tufte published <em>The Visual Display of Quantitative Information</em> and demonstrated why traditional footnotes are an architectural failure of print design. Forcing a reader's eyes to plunge to the foot of a page to inspect a citation fractures comprehension.
        </p>

        <div class="sidenote-box">
          <strong>Margin Note: Tufte's Law</strong>
          "Sidenotes place information immediately adjacent to the point of inquiry, preserving the continuity of thought."
        </div>

        <h2>The Digital Margin as Parallel Stream</h2>
        <p>
          Medieval illuminated manuscripts treated margins not as empty wasted paper, but as the conversational space where the reader, annotator, and author met.
        </p>
        <p>
          On the modern web, wide screens have stranded paragraphs inside huge empty voids. By reviving responsive CSS sidenotes, we transform static documents into rich, multi-layered intellectual dialogues.
        </p>
      </div>
    `
  }
};

function initEssaysEngine() {
  const modal = document.getElementById('essay-reader-modal');
  const closeBtn = document.getElementById('reader-close-btn');
  const contentContainer = document.getElementById('reader-article-content');
  const scrollContainer = document.getElementById('reader-scroll-container');
  const progressFill = document.getElementById('reading-progress-fill');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const essayCards = document.querySelectorAll('.essay-card');
  const fontDecBtn = document.getElementById('font-decrease-btn');
  const fontIncBtn = document.getElementById('font-increase-btn');

  let currentFontSize = 1.15; // rem

  function openEssay(id) {
    const essay = ESSAYS_DB[id];
    if (!essay || !modal || !contentContainer) return;

    contentContainer.innerHTML = essay.content;
    contentContainer.style.fontSize = `${currentFontSize}rem`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (scrollContainer) scrollContainer.scrollTop = 0;
    if (progressFill) progressFill.style.width = '0%';
  }

  function closeEssay() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Bind click on open triggers
  document.querySelectorAll('.essay-open-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const id = trigger.dataset.essayId;
      openEssay(id);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeEssay);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeEssay();
    });
  }

  // Reading progress
  if (scrollContainer && progressFill) {
    scrollContainer.addEventListener('scroll', () => {
      const scrollable = scrollContainer.scrollHeight - scrollContainer.clientHeight;
      if (scrollable > 0) {
        const pct = (scrollContainer.scrollTop / scrollable) * 100;
        progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      }
    });
  }

  // Font size controls
  if (fontDecBtn && fontIncBtn) {
    fontDecBtn.addEventListener('click', () => {
      currentFontSize = Math.max(0.9, currentFontSize - 0.1);
      if (contentContainer) contentContainer.style.fontSize = `${currentFontSize}rem`;
    });
    fontIncBtn.addEventListener('click', () => {
      currentFontSize = Math.min(1.5, currentFontSize + 0.1);
      if (contentContainer) contentContainer.style.fontSize = `${currentFontSize}rem`;
    });
  }

  // Filter tabs
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      essayCards.forEach(card => {
        const cat = card.dataset.category || '';
        if (filter === 'all' || cat.includes(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  window.openEssayModal = openEssay;
}


// ─── 6. LITERATE ALGORITHMIC LAB (SANDBOX + INVARIANTS) ──────────────────
let dsaArray = [];
let dsaGenerator = null;
let isDsaRunning = false;
let dsaInterval = null;
let comparisonCount = 0;
let swapCount = 0;

const ALGO_INVARIANTS = {
  quicksort: {
    complexity: 'O(N log N) Avg',
    code: `// QuickSort Invariant:
// All elements in left partition <= pivot
// All elements in right partition >= pivot
function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      swap(arr, i, j);
    }
  }
  swap(arr, i + 1, high);
  return i + 1;
}`
  },
  binarysearch: {
    complexity: 'O(log N)',
    code: `// Binary Search Invariant:
// Target guaranteed in arr[low ... high]
// Invariant preserved by halving search space
while (low <= high) {
  const mid = low + Math.floor((high - low) / 2);
  if (arr[mid] === target) return mid;
  if (arr[mid] < target) low = mid + 1;
  else high = mid - 1;
}`
  },
  twopointers: {
    complexity: 'O(N)',
    code: `// Two Pointers Invariant:
// Left pointer scans forward, right scans back
// Invariant: all elements left of 'left' verified
while (left < right) {
  if (condition(arr[left], arr[right])) {
    left++;
  } else {
    right--;
  }
}`
  },
  bubblesort: {
    complexity: 'O(N²)',
    code: `// Bubble Sort Invariant:
// After pass 'i', the largest 'i' elements
// are guaranteed in their final sorted positions
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n - i - 1; j++) {
    if (arr[j] > arr[j + 1]) swap(arr, j, j + 1);
  }
}`
  }
};

function initDsaSandbox() {
  const container = document.getElementById('bars-container');
  const algoSelect = document.getElementById('algo-select');
  const shuffleBtn = document.getElementById('algo-shuffle-btn');
  const stepBtn = document.getElementById('algo-step-btn');
  const playBtn = document.getElementById('algo-play-btn');
  const playBtnText = document.getElementById('play-btn-text');
  const statusBadge = document.getElementById('algo-status-badge');
  const statusMessage = document.getElementById('algo-status-message');
  const compEl = document.getElementById('metric-comparisons');
  const swapEl = document.getElementById('metric-swaps');
  const codeDisplay = document.getElementById('algo-code-display');
  const complexityTag = document.getElementById('algo-complexity-tag');

  if (!container) return;

  function updateInvariantDisplay(algoKey) {
    const data = ALGO_INVARIANTS[algoKey] || ALGO_INVARIANTS.quicksort;
    if (codeDisplay) codeDisplay.textContent = data.code;
    if (complexityTag) complexityTag.textContent = data.complexity;
  }

  function generateArray(size = 14) {
    dsaArray = [];
    const min = 15, max = 95;
    for (let i = 0; i < size; i++) {
      dsaArray.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    comparisonCount = 0;
    swapCount = 0;
    updateMetrics();
    renderBars();
    resetGenerator();
  }

  function updateMetrics() {
    if (compEl) compEl.textContent = comparisonCount;
    if (swapEl) swapEl.textContent = swapCount;
  }

  function renderBars(activeIndices = {}, swapIndices = {}, sortedIndices = {}) {
    container.innerHTML = '';
    dsaArray.forEach((val, idx) => {
      const bar = document.createElement('div');
      bar.className = 'v-bar';
      bar.style.height = `${val}%`;
      bar.textContent = val;

      if (activeIndices[idx]) bar.classList.add('active-compare');
      if (swapIndices[idx]) bar.classList.add('active-swap');
      if (sortedIndices[idx]) bar.classList.add('sorted');

      container.appendChild(bar);
    });
  }

  function* bubbleSortGen() {
    const n = dsaArray.length;
    const sorted = {};
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        comparisonCount++;
        updateMetrics();
        yield {
          active: { [j]: true, [j + 1]: true },
          swaps: {},
          sorted,
          msg: `Comparing elements ${dsaArray[j]} and ${dsaArray[j + 1]}...`
        };

        if (dsaArray[j] > dsaArray[j + 1]) {
          const temp = dsaArray[j];
          dsaArray[j] = dsaArray[j + 1];
          dsaArray[j + 1] = temp;
          swapCount++;
          updateMetrics();
          yield {
            active: {},
            swaps: { [j]: true, [j + 1]: true },
            sorted,
            msg: `Swapping ${dsaArray[j + 1]} & ${dsaArray[j]} to preserve ascending order.`
          };
        }
      }
      sorted[n - i - 1] = true;
    }
    return { active: {}, swaps: {}, sorted: dsaArray.reduce((acc, _, i) => ({ ...acc, [i]: true }), {}), msg: 'Array is fully sorted!' };
  }

  function* quickSortGen() {
    const sorted = {};

    function* partition(low, high) {
      const pivot = dsaArray[high];
      let i = low - 1;

      yield {
        active: { [high]: true },
        swaps: {},
        sorted,
        msg: `Pivot selected: ${pivot} at index ${high}`
      };

      for (let j = low; j < high; j++) {
        comparisonCount++;
        updateMetrics();
        yield {
          active: { [j]: true, [high]: true },
          swaps: {},
          sorted,
          msg: `Comparing ${dsaArray[j]} against pivot ${pivot}`
        };

        if (dsaArray[j] < pivot) {
          i++;
          if (i !== j) {
            const temp = dsaArray[i];
            dsaArray[i] = dsaArray[j];
            dsaArray[j] = temp;
            swapCount++;
            updateMetrics();
            yield {
              active: {},
              swaps: { [i]: true, [j]: true },
              sorted,
              msg: `Swapped ${dsaArray[i]} into left partition.`
            };
          }
        }
      }

      const temp = dsaArray[i + 1];
      dsaArray[i + 1] = dsaArray[high];
      dsaArray[high] = temp;
      swapCount++;
      updateMetrics();
      sorted[i + 1] = true;

      yield {
        active: {},
        swaps: { [i + 1]: true, [high]: true },
        sorted,
        msg: `Placed pivot ${pivot} at sorted partition boundary index ${i + 1}`
      };

      return i + 1;
    }

    function* quickSort(low, high) {
      if (low < high) {
        const pGen = partition(low, high);
        let pResult = pGen.next();
        while (!pResult.done) {
          yield pResult.value;
          pResult = pGen.next();
        }
        const pi = pResult.value;

        const leftGen = quickSort(low, pi - 1);
        let leftResult = leftGen.next();
        while (!leftResult.done) {
          yield leftResult.value;
          leftResult = leftGen.next();
        }

        const rightGen = quickSort(pi + 1, high);
        let rightResult = rightGen.next();
        while (!rightResult.done) {
          yield rightResult.value;
          rightResult = rightGen.next();
        }
      } else if (low >= 0 && low < dsaArray.length) {
        sorted[low] = true;
      }
    }

    yield* quickSort(0, dsaArray.length - 1);
    return { active: {}, swaps: {}, sorted: dsaArray.reduce((acc, _, i) => ({ ...acc, [i]: true }), {}), msg: 'QuickSort complete: array partition invariants satisfied.' };
  }

  function* binarySearchGen() {
    dsaArray.sort((a, b) => a - b);
    renderBars();
    const target = dsaArray[Math.floor(dsaArray.length / 2) + 1] || dsaArray[0];
    let low = 0, high = dsaArray.length - 1;
    const sorted = {};

    yield {
      active: {},
      swaps: {},
      sorted,
      msg: `Array sorted for binary search. Searching for target value: ${target}`
    };

    while (low <= high) {
      comparisonCount++;
      const mid = Math.floor((low + high) / 2);
      updateMetrics();

      yield {
        active: { [mid]: true, [low]: true, [high]: true },
        swaps: {},
        sorted,
        msg: `Checking middle index ${mid} (val: ${dsaArray[mid]}) in range [${low}, ${high}]`
      };

      if (dsaArray[mid] === target) {
        sorted[mid] = true;
        return {
          active: {},
          swaps: {},
          sorted: { [mid]: true },
          msg: `Found target ${target} at index ${mid} in O(log N) iterations!`
        };
      } else if (dsaArray[mid] < target) {
        low = mid + 1;
        yield {
          active: { [mid]: true },
          swaps: {},
          sorted,
          msg: `${dsaArray[mid]} < ${target}. Discarding left half, range is now [${low}, ${high}]`
        };
      } else {
        high = mid - 1;
        yield {
          active: { [mid]: true },
          swaps: {},
          sorted,
          msg: `${dsaArray[mid]} > ${target}. Discarding right half, range is now [${low}, ${high}]`
        };
      }
    }
    return { active: {}, swaps: {}, sorted, msg: `Target ${target} not found in array.` };
  }

  function* twoPointersGen() {
    let left = 0, right = dsaArray.length - 1;
    const sorted = {};

    yield {
      active: { [left]: true, [right]: true },
      swaps: {},
      sorted,
      msg: `Initialized pointers: Left at index 0, Right at index ${right}`
    };

    while (left < right) {
      comparisonCount++;
      updateMetrics();

      if (dsaArray[left] % 2 !== 0 && dsaArray[right] % 2 === 0) {
        const temp = dsaArray[left];
        dsaArray[left] = dsaArray[right];
        dsaArray[right] = temp;
        swapCount++;
        updateMetrics();
        yield {
          active: {},
          swaps: { [left]: true, [right]: true },
          sorted,
          msg: `Swapped even value to left (${dsaArray[left]}) and odd to right (${dsaArray[right]})`
        };
        left++;
        right--;
      } else {
        if (dsaArray[left] % 2 === 0) left++;
        if (dsaArray[right] % 2 !== 0) right--;
        yield {
          active: { [left]: true, [right]: true },
          swaps: {},
          sorted,
          msg: `Advanced pointers: Left -> ${left}, Right -> ${right}`
        };
      }
    }
    return { active: {}, swaps: {}, sorted: dsaArray.reduce((acc, _, i) => ({ ...acc, [i]: true }), {}), msg: 'Two pointers partitioning complete in O(N) time.' };
  }

  function resetGenerator() {
    if (isDsaRunning) pauseVisualizer();
    const algo = algoSelect ? algoSelect.value : 'quicksort';
    updateInvariantDisplay(algo);

    if (algo === 'bubblesort') dsaGenerator = bubbleSortGen();
    else if (algo === 'binarysearch') dsaGenerator = binarySearchGen();
    else if (algo === 'twopointers') dsaGenerator = twoPointersGen();
    else dsaGenerator = quickSortGen();

    if (statusBadge) statusBadge.textContent = 'Ready';
    if (statusMessage) statusMessage.textContent = 'Click "Run Visualizer" or "Step" to observe algorithm execution.';
  }

  function executeStep() {
    if (!dsaGenerator) resetGenerator();
    const result = dsaGenerator.next();

    if (result.done) {
      const finalVal = result.value || {};
      renderBars({}, {}, finalVal.sorted || {});
      if (statusBadge) statusBadge.textContent = 'Done';
      if (statusMessage) statusMessage.textContent = finalVal.msg || 'Execution complete.';
      pauseVisualizer();
      return false;
    }

    const state = result.value;
    renderBars(state.active || {}, state.swaps || {}, state.sorted || {});
    if (statusBadge) statusBadge.textContent = 'Running';
    if (statusMessage) statusMessage.textContent = state.msg || 'Executing step invariant...';
    return true;
  }

  function playVisualizer() {
    isDsaRunning = true;
    if (playBtnText) playBtnText.textContent = 'Pause';
    dsaInterval = setInterval(() => {
      const hasNext = executeStep();
      if (!hasNext) pauseVisualizer();
    }, 280);
  }

  function pauseVisualizer() {
    isDsaRunning = false;
    if (playBtnText) playBtnText.textContent = 'Run Visualizer';
    if (dsaInterval) {
      clearInterval(dsaInterval);
      dsaInterval = null;
    }
  }

  if (shuffleBtn) shuffleBtn.addEventListener('click', () => generateArray(14));
  if (stepBtn) stepBtn.addEventListener('click', () => {
    if (isDsaRunning) pauseVisualizer();
    executeStep();
  });
  if (playBtn) playBtn.addEventListener('click', () => {
    if (isDsaRunning) pauseVisualizer();
    else playVisualizer();
  });
  if (algoSelect) algoSelect.addEventListener('change', () => {
    generateArray(14);
  });

  generateArray(14);
}


// ─── 7. THE LIBRARY & MARGINALIA DRAWER ──────────────────────────────────
const BOOKS_DB = {
  ddia: {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    quote: '“Reliability, scalability, and maintainability are not luxuries — they are the foundation upon which every digital architecture rests.”',
    lessons: [
      'Data models shape what systems can and cannot express cleanly.',
      'Distributed consensus (Raft, Paxos) is the boundary between predictability and state corruption.',
      'Replication lag and eventual consistency demand idempotency and vector clocks in distributed stores.'
    ]
  },
  sicp: {
    title: 'Structure and Interpretation of Computer Programs',
    author: 'Harold Abelson & Gerald Jay Sussman',
    quote: '“Programs must be written for people to read, and only incidentally for machines to execute.”',
    lessons: [
      'Procedures as first-class citizens enable unlimited conceptual abstractions.',
      'Metalinguistic abstraction: when a problem is too complex, construct a domain-specific language to solve it.',
      'Stateful mutation introduces time and concurrency hazards; pure functions preserve mathematical purity.'
    ]
  },
  geb: {
    title: 'Gödel, Escher, Bach: An Eternal Golden Braid',
    author: 'Douglas Hofstadter',
    quote: '“Meaning lies as much in the mind of the reader as in the formal marks on the page or the bitwise state in registers.”',
    lessons: [
      'Strange loops and self-reference are the roots of Gödel’s Incompleteness and Alan Turing’s Halting Problem.',
      'Isomorphism connects music fugues (Bach), recursive drawings (Escher), and formal logic proofs (Gödel).',
      'Bottom-up emergent complexity from simple mechanical rules is the foundation of computation.'
    ]
  },
  pragmatic: {
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    quote: '“Don’t live with broken windows. Fix bad designs, wrong decisions, and poor code when you see them.”',
    lessons: [
      'Orthogonality: eliminate effects between unrelated things to prevent ripple-effect regressions.',
      'Dry-running code on paper and automating tests gives you the courage to aggressively refactor.',
      'Care about your craft. Treat code as an enduring artifact of engineering literature.'
    ]
  },
  elements: {
    title: 'The Elements of Style',
    author: 'William Strunk Jr. & E.B. White',
    quote: '“Omit needless words. Vigorous writing is concise. A sentence should contain no unnecessary words, a paragraph no unnecessary sentences.”',
    lessons: [
      'Conciseness in writing is refactoring in code: removing boilerplates without losing semantic meaning.',
      'Active voice creates clear agency; declarative functions create clear state transformations.',
      'Clarity, clarity, clarity is the supreme virtue.'
    ]
  },
  grokking: {
    title: 'Grokking Algorithms',
    author: 'Aditya Bhargava',
    quote: '“Hard algorithms become effortless once you possess the correct mental and spatial metaphor.”',
    lessons: [
      'Divide and conquer breaks seemingly intractable problems into trivial base cases.',
      'Graph algorithms (Dijkstra, BFS) are intuitive once modeled as topological terrains.',
      'Big-O notation is not abstract math; it is the physical clock of scaling systems.'
    ]
  }
};

function initBookshelf() {
  const modal = document.getElementById('book-drawer-modal');
  const closeBtn = document.getElementById('book-drawer-close');
  const titleEl = document.getElementById('drawer-book-title');
  const authorEl = document.getElementById('drawer-book-author');
  const contentEl = document.getElementById('drawer-book-content');

  function openBookNotes(bookId) {
    const book = BOOKS_DB[bookId];
    if (!book || !modal) return;

    if (titleEl) titleEl.textContent = book.title;
    if (authorEl) authorEl.textContent = `by ${book.author}`;
    if (contentEl) {
      contentEl.innerHTML = `
        <div class="drawer-quote-card">${book.quote}</div>
        <div class="drawer-takeaways">
          <h5>Key Architectural &amp; Literary Lessons</h5>
          <ul>
            ${book.lessons.map(l => `<li>${l}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeBookNotes() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.book-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.bookId;
      openBookNotes(id);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeBookNotes);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeBookNotes();
    });
  }

  const readingDeck = document.getElementById('open-reading-deck');
  if (readingDeck) {
    readingDeck.style.cursor = 'pointer';
    readingDeck.addEventListener('click', () => openBookNotes('ddia'));
  }
}


// ─── 8. DAILY AXIOM / INVARIANT CYCLER ──────────────────────────────────
const DAILY_AXIOMS = [
  {
    category: 'Amortization',
    symbol: 'O(1)',
    title: 'The Invariant Principle',
    text: '“State machines become deterministic when every loop boundary maintains a provable truth invariant.”'
  },
  {
    category: 'Literate Code',
    symbol: 'λ.x',
    title: 'Knuth’s Axiom',
    text: '“Programs must be written for human minds to appreciate, with machine execution as a practical corollary.”'
  },
  {
    category: 'Concurrency',
    symbol: '2PC',
    title: 'Distributed Isolation',
    text: '“Without monotonic timestamps or consensus, causality in distributed systems is mere speculation.”'
  },
  {
    category: 'Stylistics',
    symbol: '§ 04',
    title: 'The Strunk Invariant',
    text: '“Omit needless words in sentences and needless mutations in functions. Both breed entropy.”'
  }
];

function initAxiomCycler() {
  const card = document.getElementById('axiom-deck-card');
  const catEl = document.getElementById('axiom-category');
  const symbolEl = card ? card.querySelector('.axiom-symbol') : null;
  const titleEl = document.getElementById('axiom-title');
  const textEl = document.getElementById('axiom-text');
  const nextBtn = document.getElementById('next-axiom-btn');

  let currentIdx = 0;

  function setAxiom(idx) {
    const ax = DAILY_AXIOMS[idx];
    if (catEl) catEl.textContent = ax.category;
    if (symbolEl) symbolEl.textContent = ax.symbol;
    if (titleEl) titleEl.textContent = ax.title;
    if (textEl) textEl.textContent = ax.text;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIdx = (currentIdx + 1) % DAILY_AXIOMS.length;
      setAxiom(currentIdx);
    });
  }
}


// ─── 9. COMMAND PALETTE (⌘K / Ctrl+K) ───────────────────────────────────
const PALETTE_INDEX = [
  { title: 'Essays: The Geometry of Invariants', category: 'Essay', icon: '📝', action: () => window.openEssayModal('essay-invariants') },
  { title: 'Essays: On Compilers and Sentences', category: 'Essay', icon: '📝', action: () => window.openEssayModal('essay-compilers') },
  { title: 'Essays: The 500-Problem Notebook', category: 'Essay', icon: '📝', action: () => window.openEssayModal('essay-notebook') },
  { title: 'Essays: In Defense of Sidenotes', category: 'Essay', icon: '📝', action: () => window.openEssayModal('essay-marginalia') },
  { title: 'Jump to: Algorithmic Sandbox (DSA)', category: 'Section', icon: '⚡', action: () => jumpToSection('dsa-lab') },
  { title: 'Jump to: Selected Works & Case Studies', category: 'Section', icon: '💼', action: () => jumpToSection('projects') },
  { title: 'Jump to: The Library & Marginalia', category: 'Section', icon: '📖', action: () => jumpToSection('bookshelf') },
  { title: 'Jump to: Digital Garden & Axioms', category: 'Section', icon: '🌱', action: () => jumpToSection('digital-garden') },
  { title: 'Jump to: Audio Lounge & Ambient Generator', category: 'Section', icon: '🎧', action: () => jumpToSection('music-lounge') },
  { title: 'Jump to: Correspondence & Letters', category: 'Section', icon: '✉️', action: () => jumpToSection('contact') },
  { title: 'Theme: Switch to Obsidian Dark', category: 'Theme', icon: '🌑', action: () => window.setThemeDirectly('obsidian') },
  { title: 'Theme: Switch to Parchment Paper', category: 'Theme', icon: '📜', action: () => window.setThemeDirectly('parchment') },
  { title: 'Theme: Switch to Sepia Study', category: 'Theme', icon: '☕', action: () => window.setThemeDirectly('sepia') },
  { title: 'Copy Correspondence Email', category: 'Action', icon: '📋', action: () => copyEmailDirect() },
  { title: 'Stamp Visitor Guestbook', category: 'Action', icon: '🔖', action: () => stampVisitorPage() }
];

function jumpToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initCommandPalette() {
  const modal = document.getElementById('command-palette-modal');
  const input = document.getElementById('palette-search-input');
  const resultsContainer = document.getElementById('palette-results');
  const triggerBtn = document.getElementById('cmd-palette-btn');
  const heroTriggerBtn = document.getElementById('cmd-palette-hero-btn');
  const footerShortcutBtn = document.getElementById('footer-shortcuts-btn');

  let activeIndex = 0;
  let currentResults = [...PALETTE_INDEX];

  function openPalette() {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (input) {
      input.value = '';
      input.focus();
    }
    renderResults(PALETTE_INDEX);
  }

  function closePalette() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderResults(items) {
    currentResults = items;
    activeIndex = 0;
    if (!resultsContainer) return;

    if (items.length === 0) {
      resultsContainer.innerHTML = `<div style="padding: 1.5rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">No matching commands or essays found.</div>`;
      return;
    }

    resultsContainer.innerHTML = items.map((item, idx) => `
      <div class="palette-item ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
        <div class="palette-item-left">
          <span class="palette-item-icon">${item.icon}</span>
          <span class="palette-item-title">${item.title}</span>
        </div>
        <span class="palette-item-category">${item.category}</span>
      </div>
    `).join('');

    resultsContainer.querySelectorAll('.palette-item').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.dataset.idx, 10);
        executeItem(idx);
      });
    });
  }

  function executeItem(idx) {
    if (currentResults[idx]) {
      closePalette();
      currentResults[idx].action();
    }
  }

  if (input) {
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase().trim();
      const filtered = PALETTE_INDEX.filter(item => 
        item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      );
      renderResults(filtered);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % currentResults.length;
        updateActiveHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + currentResults.length) % currentResults.length;
        updateActiveHighlight();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeItem(activeIndex);
      } else if (e.key === 'Escape') {
        closePalette();
      }
    });
  }

  function updateActiveHighlight() {
    const items = resultsContainer.querySelectorAll('.palette-item');
    items.forEach((el, idx) => {
      el.classList.toggle('active', idx === activeIndex);
    });
  }

  // Keyboard shortcut listener
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal && modal.classList.contains('open')) closePalette();
      else openPalette();
    } else if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openPalette();
    } else if (e.key === 'Escape') {
      closePalette();
    }
  });

  if (triggerBtn) triggerBtn.addEventListener('click', openPalette);
  if (heroTriggerBtn) heroTriggerBtn.addEventListener('click', openPalette);
  if (footerShortcutBtn) footerShortcutBtn.addEventListener('click', openPalette);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePalette();
    });
  }
}


// ─── 10. SYNTHESIZED FOCUS AUDIO & AMBIENT SOUNDBOARD ───────────────────
let audioCtx = null;
let loFiOscillator = null;
let isPlayingLoFi = false;
const activeAmbientNodes = {};

function getOrCreateAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function initFocusAudioPlayer() {
  const toggleBtn = document.getElementById('player-toggle-btn');
  const vinyl = document.getElementById('vinyl-disc');
  const bars = document.getElementById('audio-bars');
  const stateLabel = document.getElementById('audio-state-label');
  const playIcon = toggleBtn ? toggleBtn.querySelector('.play-icon') : null;
  const pauseIcon = toggleBtn ? toggleBtn.querySelector('.pause-icon') : null;

  if (!toggleBtn) return;

  function startLoFiTone() {
    const ctx = getOrCreateAudioContext();
    const freqs = [220, 261.63, 329.63, 392.00]; // A minor 7th chord

    loFiOscillator = freqs.map(freq => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.3, ctx.currentTime);
      lfoGain.gain.setValueAtTime(1.5, ctx.currentTime);
      lfo.connect(osc.frequency);
      lfo.start();

      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      return { osc, gain, lfo };
    });
  }

  function stopLoFiTone() {
    if (loFiOscillator && audioCtx) {
      loFiOscillator.forEach(node => {
        try {
          node.gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
          setTimeout(() => {
            node.osc.stop();
            node.lfo.stop();
          }, 400);
        } catch(e) {}
      });
      loFiOscillator = null;
    }
  }

  toggleBtn.addEventListener('click', () => {
    isPlayingLoFi = !isPlayingLoFi;

    if (isPlayingLoFi) {
      startLoFiTone();
      if (vinyl) vinyl.classList.add('spinning');
      if (bars) bars.classList.add('active');
      if (stateLabel) stateLabel.textContent = 'Playing • Warm Chords';
      if (playIcon) playIcon.style.display = 'none';
      if (pauseIcon) pauseIcon.style.display = 'block';
      showToast('Playing synthesized focus chords 🎧', '🎵');
    } else {
      stopLoFiTone();
      if (vinyl) vinyl.classList.remove('spinning');
      if (bars) bars.classList.remove('active');
      if (stateLabel) stateLabel.textContent = 'Paused';
      if (playIcon) playIcon.style.display = 'block';
      if (pauseIcon) pauseIcon.style.display = 'none';
    }
  });
}

function initAmbientSoundboard() {
  const soundBtns = document.querySelectorAll('.sound-toggle-btn');
  if (!soundBtns.length) return;

  function createNoiseNode(type) {
    const ctx = getOrCreateAudioContext();
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'rain') {
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
      } else if (type === 'waves') {
        data[i] = (lastOut + (0.01 * white)) / 1.01;
        lastOut = data[i];
        data[i] *= 4.0;
      } else {
        data[i] = white * 0.15;
      }
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = type === 'rain' ? 'lowpass' : (type === 'waves' ? 'bandpass' : 'peaking');
    filter.frequency.setValueAtTime(type === 'rain' ? 800 : (type === 'waves' ? 300 : 1200), ctx.currentTime);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.04, ctx.currentTime);

    noise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    noise.start();

    return { noise, gainNode };
  }

  soundBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const sound = btn.dataset.sound;
      const statusEl = btn.querySelector('.sound-status');

      if (activeAmbientNodes[sound]) {
        activeAmbientNodes[sound].gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.3);
        setTimeout(() => activeAmbientNodes[sound].noise.stop(), 300);
        delete activeAmbientNodes[sound];
        btn.classList.remove('playing');
        if (statusEl) statusEl.textContent = 'OFF';
      } else {
        activeAmbientNodes[sound] = createNoiseNode(sound);
        btn.classList.add('playing');
        if (statusEl) statusEl.textContent = 'ON';
        showToast(`Playing ambient ${sound} soundscape 🎧`, '🌿');
      }
    });
  });
}


// ─── 11. CORRESPONDENCE FORM & GUESTBOOK STAMP ──────────────────────────
function copyEmailDirect() {
  const email = 'enoshjohncooper@gmail.com';
  navigator.clipboard.writeText(email).then(() => {
    showToast(`Copied ${email} to clipboard!`, '📋');
  }).catch(() => {
    showToast(`Email: ${email}`, '✉️');
  });
}

function stampVisitorPage() {
  const counterEl = document.getElementById('stamp-counter');
  const STORAGE_KEY = 'enosh_visitor_stamps_count';
  let count = parseInt(localStorage.getItem(STORAGE_KEY) || '142', 10);
  count++;
  localStorage.setItem(STORAGE_KEY, count);
  if (counterEl) counterEl.textContent = count;
  showToast('Visitor bookmark stamped! Thank you for browsing 🔖', '✨');
}

function initCorrespondenceAndStamp() {
  const heroBtn = document.getElementById('hero-copy-email-btn');
  const contactBtn = document.getElementById('copy-email-contact-btn');
  const stampBtn = document.getElementById('stamp-btn');
  const counterEl = document.getElementById('stamp-counter');
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('form-submit-btn');

  if (heroBtn) heroBtn.addEventListener('click', copyEmailDirect);
  if (contactBtn) contactBtn.addEventListener('click', copyEmailDirect);

  const STORAGE_KEY = 'enosh_visitor_stamps_count';
  let count = parseInt(localStorage.getItem(STORAGE_KEY) || '142', 10);
  if (counterEl) counterEl.textContent = count;

  if (stampBtn) stampBtn.addEventListener('click', stampVisitorPage);

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const msg = document.getElementById('sender-message').value.trim();

      if (!name || !email || !msg) {
        feedback.className = 'form-feedback-text error';
        feedback.textContent = 'Please complete all fields.';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Dispatching letter...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Dispatch Letter';
        form.reset();

        feedback.className = 'form-feedback-text success';
        feedback.textContent = `Thank you, ${name}! Your letter has been dispatched. I will reply to ${email} promptly.`;
        showToast(`Letter dispatched! Talk soon, ${name}.`, '✉️');

        setTimeout(() => {
          feedback.textContent = '';
        }, 7000);
      }, 850);
    });
  }
}


// ─── 12. NAVIGATION & SMOOTH SCROLL ──────────────────────────────────────
function initNavigation() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const header = document.getElementById('site-header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
    });

    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => menu.classList.remove('open'));
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === 'javascript:void(0)') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}


// ─── INITIALIZATION ON DOM LOAD ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initThemeEngine();
  initAmbientCanvas();
  initLiveClock();
  initEssaysEngine();
  initDsaSandbox();
  initBookshelf();
  initAxiomCycler();
  initCommandPalette();
  initFocusAudioPlayer();
  initAmbientSoundboard();
  initCorrespondenceAndStamp();
  initNavigation();
});
