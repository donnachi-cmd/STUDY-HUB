// public/js/main.js
const dialog = document.getElementById('soon');
const title = document.getElementById('soonTitle');

// Every button with a data-soon attribute opens the message box
document.querySelectorAll('[data-soon]').forEach((button) => {
  button.addEventListener('click', () => {
    title.textContent = `${button.dataset.soon} is coming soon`;
    dialog.showModal();
  });
});
