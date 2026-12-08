import { LABS, PSETS, WEEKS } from '../data/course';

export const STORAGE_KEY = 'ai201s_progress_v1';

interface SavedState {
  completed: Record<string, boolean>;
  dark?: boolean;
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
    version: 1,
    exportedAt: new Date().toISOString(),
    completed: state.completed,
    dark: document.documentElement.classList.contains('dark'),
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
    saveState();
    syncProgressUI();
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

  // Progress modal controls
  const progressModal = document.getElementById('progress-modal');
  const openTriggers = document.querySelectorAll('[data-open-progress-modal]');
  openTriggers.forEach((btn) =>
    btn.addEventListener('click', () => progressModal?.classList.remove('hidden'))
  );

  document.getElementById('close-progress-modal')?.addEventListener('click', () => {
    progressModal?.classList.add('hidden');
  });
  document.getElementById('cancel-reset')?.addEventListener('click', () => {
    progressModal?.classList.add('hidden');
  });
  document.getElementById('export-progress-btn')?.addEventListener('click', exportProgressJson);
  document.getElementById('confirm-reset')?.addEventListener('click', () => {
    state.completed = {};
    saveState();
    syncProgressUI();
    progressModal?.classList.add('hidden');
    showToast('Course progress cleared.');
  });

  // Global keyboard shortcuts (Escape closes modals)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      progressModal?.classList.add('hidden');
      document.getElementById('search-modal')?.classList.add('hidden');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSiteChrome);
} else {
  initSiteChrome();
}
