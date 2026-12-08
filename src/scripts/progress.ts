import { LABS, PSETS, WEEKS } from '../data/course';

export const STORAGE_KEY = 'ai201s_progress_v1';
const QUIZZES_KEY = 'ai201s_quizzes_v1';
const EXAMS_KEY = 'ai201s_exams_v1';
const CAPSTONE_KEY = 'ai201s_capstone_v1';

interface SavedState {
  completed: Record<string, boolean>;
  dark?: boolean;
  quizzes?: Record<string, unknown>;
  exams?: Record<string, unknown>;
  capstone?: Record<string, unknown>;
}

function readJsonStore(key: string): Record<string, unknown> | undefined {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : undefined;
  } catch {
    return undefined;
  }
}

function writeJsonStore(key: string, value: Record<string, unknown> | undefined): void {
  try {
    if (value && typeof value === 'object') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {}
}

const VALID_IDS = new Set([
  ...WEEKS.map((w) => w.id),
  ...LABS.map((l) => l.id),
  ...PSETS.map((p) => p.id),
]);

let state: SavedState = { completed: {} };
let toastTimer: ReturnType<typeof setTimeout> | undefined;

export function showToast(msg: string): void {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function loadState(): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    if (parsed && typeof parsed === 'object') {
      const cleaned: Record<string, boolean> = {};
      if (parsed.completed && typeof parsed.completed === 'object') {
        for (const [k, v] of Object.entries(parsed.completed)) {
          if (VALID_IDS.has(k) && v === true) {
            cleaned[k] = true;
          }
        }
      }
      state = {
        completed: cleaned,
        dark: typeof parsed.dark === 'boolean' ? parsed.dark : undefined,
      };
    }
  } catch {
    state = { completed: {} };
  }
}

function saveState(): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completed: state.completed,
        dark: document.documentElement.classList.contains('dark'),
      })
    );
  } catch {
    /* localStorage disabled or sandboxed */
  }
}

export function syncProgressUI(): void {
  const wDone = WEEKS.filter((w) => state.completed[w.id]).length;
  const lDone = LABS.filter((l) => state.completed[l.id]).length;
  const pDone = PSETS.filter((p) => state.completed[p.id]).length;
  const total = WEEKS.length + LABS.length + PSETS.length;
  const done = wDone + lDone + pDone;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const headerText = document.getElementById('header-progress-text');
  if (headerText) headerText.textContent = `${done} / ${total} done`;

  const heroPct = document.getElementById('hero-pct');
  if (heroPct) heroPct.textContent = `${pct}%`;

  const heroBar = document.getElementById('hero-progress-bar');
  if (heroBar) heroBar.style.width = `${pct}%`;

  const statWeeks = document.getElementById('stat-weeks');
  if (statWeeks) statWeeks.textContent = `${wDone}/${WEEKS.length}`;

  const statLabs = document.getElementById('stat-labs');
  if (statLabs) statLabs.textContent = `${lDone}/${LABS.length}`;

  const statPsets = document.getElementById('stat-psets');
  if (statPsets) statPsets.textContent = `${pDone}/${PSETS.length}`;

  document.querySelectorAll<HTMLInputElement>('input[data-complete]').forEach((input) => {
    const id = input.dataset.complete;
    if (!id) return;
    const isChecked = Boolean(state.completed[id]);
    input.checked = isChecked;
    const card = input.closest<HTMLElement>('[data-complete-card]');
    if (card) {
      card.classList.toggle('border-teal-500', isChecked);
      card.classList.toggle('dark:border-teal-500', isChecked);
      card.classList.toggle('border-slate-200', !isChecked);
      card.classList.toggle('dark:border-slate-800', !isChecked);
    }
  });
}

function exportProgressJson(): void {
  const payload = {
    course: 'AI 201-S: Foundations of Artificial Intelligence',
    version: 2,
    exportedAt: new Date().toISOString(),
    completed: state.completed,
    dark: document.documentElement.classList.contains('dark'),
    quizzes: readJsonStore(QUIZZES_KEY) || {},
    exams: readJsonStore(EXAMS_KEY) || {},
    capstone: readJsonStore(CAPSTONE_KEY) || {},
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ai201s-progress-backup.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast('Progress exported to JSON.');
}

async function importProgressJson(file: File): Promise<void> {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text) as Partial<SavedState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.completed || typeof parsed.completed !== 'object') {
      throw new Error('Invalid backup format');
    }
    const restored: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(parsed.completed)) {
      if (VALID_IDS.has(k) && v === true) {
        restored[k] = true;
      }
    }
    state.completed = restored;
    if (typeof parsed.dark === 'boolean') {
      document.documentElement.classList.toggle('dark', parsed.dark);
    }
    if (parsed.quizzes && typeof parsed.quizzes === 'object') writeJsonStore(QUIZZES_KEY, parsed.quizzes);
    if (parsed.exams && typeof parsed.exams === 'object') writeJsonStore(EXAMS_KEY, parsed.exams);
    if (parsed.capstone && typeof parsed.capstone === 'object') writeJsonStore(CAPSTONE_KEY, parsed.capstone);
    saveState();
    syncProgressUI();
    if (document.querySelector('[data-quick-check], [data-exam-input], [data-cap-check]')) {
      window.location.reload();
      return;
    }
    showToast(`Imported ${Object.keys(restored).length} completed items.`);
  } catch {
    showToast('Invalid JSON backup file.');
  }
}

function copyText(text: string): void {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast('Code copied to clipboard.'))
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text: string): void {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Code copied to clipboard.');
  } catch {
    showToast('Copy failed.');
  }
  ta.remove();
}

export function initSiteChrome(): void {
  loadState();
  syncProgressUI();

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn?.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    saveState();
  });

  // Mobile menu
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  mobileBtn?.addEventListener('click', () => {
    const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
    mobileBtn.setAttribute('aria-expanded', String(!expanded));
    mobileNav?.classList.toggle('hidden');
  });

  // Progress checkboxes
  document.addEventListener('change', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    if (target instanceof HTMLInputElement && target.dataset.complete) {
      const id = target.dataset.complete;
      if (VALID_IDS.has(id)) {
        if (target.checked) {
          state.completed[id] = true;
        } else {
          delete state.completed[id];
        }
        saveState();
        syncProgressUI();
      }
      return;
    }

    if (target instanceof HTMLInputElement && target.id === 'import-progress-input') {
      const file = target.files?.[0];
      if (file) {
        void importProgressJson(file);
        target.value = '';
      }
    }
  });

  // Enhance Shiki code blocks inside prose lectures with language header + Copy button
  document.querySelectorAll<HTMLPreElement>('article pre.astro-code').forEach((pre) => {
    if (pre.closest('[data-code-block]') || !pre.parentNode) return;
    const lang = (pre.dataset.language || 'code').toUpperCase();
    const wrapper = document.createElement('div');
    wrapper.setAttribute('data-code-block', '');
    wrapper.className = 'not-prose my-4 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-sm';
    const bar = document.createElement('div');
    bar.className = 'flex items-center justify-between px-3.5 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-300';
    bar.innerHTML = `<span>${lang}</span><button type="button" data-copy-code class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition">Copy</button>`;
    pre.classList.remove('my-5', 'my-6');
    pre.style.margin = '0';
    pre.style.borderRadius = '0';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(bar);
    wrapper.appendChild(pre);
  });

  // Delegated copy buttons
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const copyBtn = target?.closest<HTMLButtonElement>('[data-copy-code]');
    if (copyBtn) {
      const container = copyBtn.closest('[data-code-block]');
      const codeEl = container?.querySelector('pre code');
      const text = copyBtn.dataset.copyText || codeEl?.textContent || '';
      if (text) copyText(text);
    }
  });

  // Progress modal controls with focus management & backdrop dismiss
  const progressModal = document.getElementById('progress-modal');
  let lastProgressFocus: HTMLElement | null = null;
  function trapFocus(e: KeyboardEvent, container: HTMLElement): void {
    if (e.key !== 'Tab') return;
    const focusables = Array.from(
      container.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]):not(.sr-only), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  function openProgressModal(): void {
    if (!progressModal) return;
    lastProgressFocus = document.activeElement as HTMLElement | null;
    progressModal.classList.remove('hidden');
    document.getElementById('close-progress-modal')?.focus();
  }
  function closeProgressModal(): void {
    if (!progressModal || progressModal.classList.contains('hidden')) return;
    progressModal.classList.add('hidden');
    lastProgressFocus?.focus();
    lastProgressFocus = null;
  }

  const openTriggers = document.querySelectorAll('[data-open-progress-modal]');
  openTriggers.forEach((btn) => btn.addEventListener('click', openProgressModal));
  document.getElementById('close-progress-modal')?.addEventListener('click', closeProgressModal);
  document.getElementById('cancel-reset')?.addEventListener('click', closeProgressModal);
  progressModal?.addEventListener('click', (e) => {
    if (e.target === progressModal) closeProgressModal();
  });
  document.getElementById('export-progress-btn')?.addEventListener('click', exportProgressJson);
  document.getElementById('confirm-reset')?.addEventListener('click', () => {
    state.completed = {};
    try {
      localStorage.removeItem(QUIZZES_KEY);
      localStorage.removeItem(EXAMS_KEY);
      localStorage.removeItem(CAPSTONE_KEY);
    } catch {}
    saveState();
    syncProgressUI();
    closeProgressModal();
    if (document.querySelector('[data-quick-check], [data-exam-input], [data-cap-check]')) {
      window.location.reload();
      return;
    }
    showToast('Course progress cleared.');
  });

  // Global keyboard shortcuts (Escape & Tab trap)
  document.addEventListener('keydown', (e) => {
    if (progressModal && !progressModal.classList.contains('hidden')) {
      if (e.key === 'Escape') {
        closeProgressModal();
        return;
      }
      trapFocus(e, progressModal);
    } else if (e.key === 'Escape') {
      const searchModal = document.getElementById('search-modal');
      if (searchModal && !searchModal.classList.contains('hidden')) {
        document.getElementById('close-search-modal')?.click();
      }
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSiteChrome);
} else {
  initSiteChrome();
}
