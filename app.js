// Progressive enhancement: navigation, channels and FAQs work without JavaScript.
const themeSelect = document.querySelector('#theme-select');
if (themeSelect && window.vnesTheme) {
  themeSelect.value = window.vnesTheme.getPreference();
  themeSelect.closest('.theme-control').hidden = false;
  themeSelect.addEventListener('change', () => {
    window.vnesTheme.setPreference(themeSelect.value);
  });
}

// Keep at most one answer open so the list stays easy to scan on a small screen.
const questions = [...document.querySelectorAll('.faqs details')];
questions.forEach(question => question.addEventListener('toggle', () => {
  if (question.open) questions.forEach(other => {
    if (other !== question) other.open = false;
  });
}));
