// ドロワーメニュー
const menuBtn = document.querySelector('#menu-btn');
const drawer = document.querySelector('#drawer');
const menuClose = document.querySelector('#menu-close');

menuBtn.addEventListener('click', () => {
  drawer.classList.add('is-open');
});

menuClose.addEventListener('click', () => {
  drawer.classList.remove('is-open');
});

document.addEventListener('click', (event) => {
   if (!drawer.classList.contains('is-open')) return;
   if (!drawer.contains(event.target) && !menuBtn.contains(event.target)) {
    drawer.classList.remove('is-open');
  }
});
