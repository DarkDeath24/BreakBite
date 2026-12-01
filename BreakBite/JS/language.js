/* BreakBite - whole website language translation
   Uses Google's public translation endpoint. Internet access is required for first-time translations.
   Translations are cached in this browser so previously translated text can load faster. */
(() => {
  const STORAGE_KEY = 'breakbite-language';
  const CACHE_KEY = 'breakbite-translation-cache-v2';
  const supported = ['en', 'kn', 'hi', 'ta', 'te'];
  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  let currentLanguage = 'en';
  let observer;
  let translating = false;
  let pending = false;
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch (_) { cache = {}; }

  const keepSelectors = '.language-select, script, style, noscript, [contenteditable="true"]';
  const isExcluded = node => {
    const parent = node.parentElement;
    return !parent || !!parent.closest(keepSelectors);
  };
  const rememberText = node => {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    return originalText.get(node);
  };
  const attrs = ['placeholder', 'title', 'aria-label', 'alt'];
  function rememberAttributes(el) {
    if (!originalAttrs.has(el)) {
      const values = {};
      attrs.forEach(a => { if (el.hasAttribute(a)) values[a] = el.getAttribute(a); });
      originalAttrs.set(el, values);
    }
    return originalAttrs.get(el);
  }
  function collect(root = document.body) {
    const textNodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (isExcluded(node)) continue;
      const value = rememberText(node);
      if (value.trim() && !/^([\d\s₹.,:/+%()-]+)$/.test(value)) textNodes.push(node);
    }
    const elements = [...root.querySelectorAll('*')].filter(el => !el.closest(keepSelectors));
    if (root.nodeType === 1 && !root.closest(keepSelectors)) elements.unshift(root);
    return { textNodes, elements };
  }
  async function translateText(text, lang) {
    const key = lang + '|' + text;
    if (cache[key]) return cache[key];
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' + lang + '&dt=t&q=' + encodeURIComponent(text);
    const response = await fetch(url);
    if (!response.ok) throw new Error('Translation service unavailable');
    const data = await response.json();
    const result = (data[0] || []).map(part => part[0] || '').join('') || text;
    cache[key] = result;
    return result;
  }
  async function translateBatch(items, lang, apply) {
    let index = 0;
    const workers = Array.from({ length: 5 }, async () => {
      while (index < items.length) {
        const item = items[index++];
        try { apply(item, await translateText(item.source, lang)); }
        catch (_) { /* Keep the original text if the service is temporarily unavailable. */ }
      }
    });
    await Promise.all(workers);
  }
  async function applyLanguage(lang, root = document.body) {
    currentLanguage = supported.includes(lang) ? lang : 'en';
    document.documentElement.lang = currentLanguage;
    if (currentLanguage === 'en') {
      const { textNodes, elements } = collect(root);
      textNodes.forEach(node => { node.nodeValue = rememberText(node); });
      elements.forEach(el => {
        const saved = rememberAttributes(el);
        attrs.forEach(a => { if (Object.prototype.hasOwnProperty.call(saved, a)) el.setAttribute(a, saved[a]); });
      });
      localStorage.setItem(STORAGE_KEY, 'en');
      return;
    }
    const { textNodes, elements } = collect(root);
    const textItems = textNodes.map(node => ({ node, source: rememberText(node) }));
    const attrItems = [];
    elements.forEach(el => {
      const saved = rememberAttributes(el);
      attrs.forEach(a => { if (saved[a]) attrItems.push({ el, attr: a, source: saved[a] }); });
    });
    await translateBatch(textItems, currentLanguage, (item, value) => {
      if (item.node.isConnected && currentLanguage !== 'en') item.node.nodeValue = value;
    });
    await translateBatch(attrItems, currentLanguage, (item, value) => {
      if (item.el.isConnected && currentLanguage !== 'en') item.el.setAttribute(item.attr, value);
    });
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (_) {}
    localStorage.setItem(STORAGE_KEY, currentLanguage);
  }
  function setup() {
    const selectors = document.querySelectorAll('.language-select');
    const saved = localStorage.getItem(STORAGE_KEY) || 'en';
    selectors.forEach(selector => {
      selector.value = supported.includes(saved) ? saved : 'en';
      selector.addEventListener('change', () => {
        const chosen = selector.value;
        selectors.forEach(other => { other.value = chosen; });
        applyLanguage(chosen);
      });
    });
    applyLanguage(saved);
    if (observer) observer.disconnect();
    observer = new MutationObserver(mutations => {
      if (translating || currentLanguage === 'en') return;
      const added = [];
      mutations.forEach(m => m.addedNodes.forEach(n => {
        if (n.nodeType === Node.ELEMENT_NODE && !n.matches(keepSelectors)) added.push(n);
        else if (n.nodeType === Node.TEXT_NODE && n.parentElement && !isExcluded(n)) added.push(n.parentElement);
      }));
      if (!added.length || pending) return;
      pending = true;
      setTimeout(async () => {
        pending = false;
        translating = true;
        for (const el of added) if (el.isConnected) await applyLanguage(currentLanguage, el);
        translating = false;
      }, 80);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
