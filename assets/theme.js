(function () {
  function setRackState(root, activeIndex) {
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-rack-card]'));
    var pages = Array.prototype.slice.call(root.querySelectorAll('[data-rack-page]'));

    if (!cards.length) return;

    var normalized = ((activeIndex % cards.length) + cards.length) % cards.length;

    cards.forEach(function (card, index) {
      var distance = Math.abs(index - normalized);
      card.classList.remove('rack-card--active', 'rack-card--near', 'rack-card--side');

      if (distance === 0) {
        card.classList.add('rack-card--active');
      } else if (distance === 1) {
        card.classList.add('rack-card--near');
      } else {
        card.classList.add('rack-card--side');
      }
    });

    pages.forEach(function (page, index) {
      page.classList.toggle('is-active', index === normalized % pages.length);
    });

    root.setAttribute('data-active-index', String(normalized));
  }

  function initRack(root) {
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-rack-card]'));
    var prev = root.querySelector('[data-rack-prev]');
    var next = root.querySelector('[data-rack-next]');
    var pages = Array.prototype.slice.call(root.querySelectorAll('[data-rack-page]'));
    var startIndex = Math.min(2, Math.max(cards.length - 1, 0));

    setRackState(root, startIndex);

    if (prev) {
      prev.addEventListener('click', function () {
        setRackState(root, Number(root.getAttribute('data-active-index') || startIndex) - 1);
      });
    }

    if (next) {
      next.addEventListener('click', function () {
        setRackState(root, Number(root.getAttribute('data-active-index') || startIndex) + 1);
      });
    }

    cards.forEach(function (card, index) {
      card.addEventListener('mouseenter', function () {
        setRackState(root, index);
      });
      card.addEventListener('focus', function () {
        setRackState(root, index);
      });
    });

    pages.forEach(function (page) {
      page.addEventListener('click', function () {
        setRackState(root, Number(page.getAttribute('data-rack-page') || 0));
      });
    });
  }

  function init() {
    document.querySelectorAll('[data-rack-hero]').forEach(initRack);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
