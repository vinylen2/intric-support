(function lockSlugField() {
  const LOCK_SELECTOR = '[data-field="slug"] input, input[name="slug"]';

  function preventInput(event) {
    event.preventDefault();
  }

  function lockInput(input) {
    if (!input || input.dataset.slugLocked === 'true') {
      return;
    }
    input.dataset.slugLocked = 'true';
    input.setAttribute('readonly', 'readonly');
    input.setAttribute('tabindex', '-1');
    input.style.pointerEvents = 'none';
    input.classList.add('slug-readonly');
    input.addEventListener('keydown', preventInput);
    input.addEventListener('beforeinput', preventInput);
    input.addEventListener('input', preventInput);
  }

  function disableSlugInputs() {
    document.querySelectorAll(LOCK_SELECTOR).forEach(lockInput);
  }

  function initListeners() {
    if (window.CMS && window.CMS.registerEventListener) {
      window.CMS.registerEventListener({ name: 'entry-loaded', handler: disableSlugInputs });
      window.CMS.registerEventListener({ name: 'entry-changed', handler: disableSlugInputs });
    }

    const observer = new MutationObserver(disableSlugInputs);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      disableSlugInputs();
      initListeners();
    });
  } else {
    disableSlugInputs();
    initListeners();
  }
})();
