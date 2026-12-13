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

// モーダルウィンドウ
const workModal = document.getElementById('work-modal');

if (workModal) {
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const openButton = document.querySelectorAll('.js-modal-open');
  const closeButton = document.querySelectorAll('.js-modal-close');

  openButton.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault(); 
      modalTitle.textContent = btn.dataset.title;
      modalImg.src = btn.dataset.img;
      modalDesc.textContent = btn.dataset.desc;
      workModal.classList.add('is-open');
    });
  });

  closeButton.forEach((btn) => {
    btn.addEventListener('click', () => {
      workModal.classList.remove('is-open');
    });
  });
}