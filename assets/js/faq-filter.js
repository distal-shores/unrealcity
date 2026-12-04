document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = Array.from(document.querySelectorAll('[data-faq-filter]'));
  const questions = Array.from(document.querySelectorAll('.faq-question[data-faq-category]'));
  const emptyMessage = document.getElementById('faq-filter-empty');

  if (!filterButtons.length || !questions.length || !emptyMessage) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.faqFilter;
      let visibleCount = 0;

      filterButtons.forEach((filterButton) => {
        const active = filterButton === button;
        filterButton.classList.toggle('is-active', active);
        filterButton.setAttribute('aria-pressed', String(active));
      });

      questions.forEach((question) => {
        const visible = selectedCategory === 'all' || question.dataset.faqCategory === selectedCategory;
        const collapse = question.querySelector('.accordion-collapse');

        if (!visible && collapse && collapse.classList.contains('show') && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(collapse, { toggle: false }).hide();
        }

        question.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      emptyMessage.hidden = visibleCount > 0;
    });
  });
});
