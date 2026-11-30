'use strict';

(() => {
  const search = document.getElementById('catalogSearch');
  const courseCards = Array.from(document.querySelectorAll('#coursesGrid .program-card'));
  const noResults = document.getElementById('noCourseResults');
  const tabs = Array.from(document.querySelectorAll('.type-tab'));
  const formHeading = document.getElementById('formHeading');
  const programLabel = document.getElementById('programLabel');
  const menuButton = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.nav-links');

  const formCopy = {
    course: ['Get course or training details', 'Course / Training Program'],
    internship: ['Apply for an internship', 'Internship Track'],
    career: ['Apply for a company role', 'Job Opening'],
  };

  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const card of courseCards) {
      const match = card.dataset.search.includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    }
    noResults.hidden = visible !== 0;
  });

  function setPreviewType(type, preferredProgram) {
    const copy = formCopy[type] || formCopy.course;
    formHeading.textContent = copy[0];
    programLabel.textContent = copy[1];
    for (const tab of tabs) {
      const active = tab.dataset.type === type;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    }
    if (preferredProgram) {
      const option = Array.from(document.getElementById('fProgram').options)
        .find((item) => item.textContent === preferredProgram);
      if (option) option.selected = true;
    }
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => setPreviewType(tab.dataset.type));
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-prefill-type]');
    if (link) setPreviewType(link.dataset.prefillType, link.dataset.prefillProgram);
    if (event.target.closest('.nav-links a')) {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
  });
})();
