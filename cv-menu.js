// Native details handles taps and the keyboard even without this script.
const cvMenu = document.querySelector('.cv-menu');
const cvTrigger = cvMenu.querySelector('summary');
let openedByHover = false;
let closeTimer;

function closeCV() {
  clearTimeout(closeTimer);
  cvMenu.open = false;
  openedByHover = false;
}

cvMenu.addEventListener('pointerenter', event => {
  clearTimeout(closeTimer);
  if (event.pointerType === 'mouse' && !cvMenu.open) {
    cvMenu.open = true;
    openedByHover = true;
  }
});

cvMenu.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !cvMenu.querySelector('a:focus-visible')) {
    // Allow diagonal movement from CV to the wider list below.
    closeTimer = setTimeout(closeCV, 180);
  }
});

cvTrigger.addEventListener('click', event => {
  // The first click after hovering should not immediately hide the links.
  if (openedByHover && event.detail > 0) event.preventDefault();
  openedByHover = false;
});

cvMenu.addEventListener('focusin', () => clearTimeout(closeTimer));
cvMenu.addEventListener('focusout', event => {
  if (!cvMenu.contains(event.relatedTarget)) closeCV();
});

document.addEventListener('click', event => {
  if (!cvMenu.contains(event.target) || event.target.closest('.cv-options a')) closeCV();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && cvMenu.open) {
    if (cvMenu.contains(document.activeElement)) cvTrigger.focus();
    closeCV();
  }
});
