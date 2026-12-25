const controls = document.querySelector('#glossary-tools');
const searchBox = document.querySelector('#term-search');
const subjectSelect = document.querySelector('#term-subject');
const clearButton = document.querySelector('#term-clear');
const status = document.querySelector('#term-count');
const empty = document.querySelector('#term-empty');

function searchText(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[‐‑‒–—−]/gu, '-').replace(/\s+/gu, '');
}

const subjects = [...document.querySelectorAll('[data-glossary-subject]')].map((section) => ({
  section,
  chapters: [...section.querySelectorAll('[data-glossary-chapter]')].map((chapter) => ({
    chapter,
    terms: [...chapter.querySelectorAll('.glossary-term')].map((entry) => ({
      entry,
      text: searchText(entry.textContent),
    })),
  })),
}));
const outlineLinks = [...document.querySelectorAll('.glossary-toc a[data-glossary-jump]')].map((link) => ({
  link,
  target: document.getElementById(link.hash.slice(1)),
}));
const total = subjects.reduce((count, { chapters }) => (
  count + chapters.reduce((sum, { terms }) => sum + terms.length, 0)
), 0);

function showMatches() {
  const words = searchBox.value.trim().split(/\s+/u).filter(Boolean).map(searchText);
  const selected = subjectSelect.value;
  let matches = 0;
  for (const { section, chapters } of subjects) {
    const includeSubject = !selected || section.dataset.glossarySubject === selected;
    let subjectMatches = 0;
    for (const { chapter, terms } of chapters) {
      let chapterMatches = 0;
      for (const { entry, text } of terms) {
        const show = includeSubject && words.every((word) => text.includes(word));
        entry.hidden = !show;
        if (show) chapterMatches += 1;
      }
      chapter.hidden = chapterMatches === 0;
      subjectMatches += chapterMatches;
    }
    section.hidden = subjectMatches === 0;
    matches += subjectMatches;
  }

  for (const { link, target } of outlineLinks) link.hidden = Boolean(target.closest('[hidden]'));
  empty.hidden = matches > 0;
  status.textContent = words.length || selected ? `找到 ${matches} 個條目` : `共 ${total} 個條目`;
  clearButton.disabled = !words.length && !selected;
}

function clearFilters() {
  searchBox.value = '';
  subjectSelect.value = '';
  showMatches();
}

function revealHashTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  const wasHidden = Boolean(target.closest('[hidden]'));
  if (wasHidden) clearFilters();
  if (target instanceof HTMLDetailsElement) target.open = true;
  if (wasHidden || target instanceof HTMLDetailsElement) {
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }
}

searchBox.addEventListener('input', showMatches);
subjectSelect.addEventListener('change', showMatches);
clearButton.addEventListener('click', () => {
  clearFilters();
  searchBox.focus();
});
window.addEventListener('hashchange', revealHashTarget);
controls.hidden = false;
showMatches();
revealHashTarget();
