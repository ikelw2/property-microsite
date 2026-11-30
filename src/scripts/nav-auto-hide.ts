// Controls the mobile header auto-hide, navburger, and navpanel.

const header = document.querySelector<HTMLElement>('header');
const navburger = document.querySelector<HTMLButtonElement>('.navburger');
const navPanel = document.querySelector<HTMLElement>('#navpanel');

let previousScrollY = Math.max(0, window.scrollY);
let pauseUntil = 0;

function isSmallScreen() {
  return Math.min(window.innerWidth, window.innerHeight) <= 600;
}

function navPanelIsOpen() {
  return navburger?.getAttribute('aria-expanded') === 'true';
}

function setNavPanelOpen(open: boolean) {
  navburger?.setAttribute('aria-expanded', String(open));
  navburger?.setAttribute(
    'aria-label',
    open ? 'Close navigation' : 'Open navigation'
  );
  navPanel?.classList.toggle('open', open);
}

// Keep the header visible briefly after an in-page link changes scroll position.
function pauseAutoHide() {
  pauseUntil = Date.now() + 2000;
  header?.classList.remove('header-hidden');
}

// Hide the header while scrolling down on small screens; show it while scrolling up.
window.addEventListener(
  'scroll',
  () => {
    const currentScrollY = Math.max(0, window.scrollY);

    if (
      !isSmallScreen() ||
      currentScrollY < 100 ||
      navPanelIsOpen() ||
      Date.now() < pauseUntil
    ) {
      header?.classList.remove('header-hidden');
      previousScrollY = currentScrollY;
      return;
    }

    const distance = currentScrollY - previousScrollY;

    if (Math.abs(distance) < 10) return;

    header?.classList.toggle('header-hidden', distance > 0);
    previousScrollY = currentScrollY;
  },
  { passive: true }
);

// Reset the auto-hide state after a resize or orientation change.
window.addEventListener('resize', () => {
  header?.classList.remove('header-hidden');
  previousScrollY = Math.max(0, window.scrollY);
});

navburger?.addEventListener('click', () => {
  setNavPanelOpen(!navPanelIsOpen());
});

// Both the brand and navpanel links close the mobile panel.
header?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    pauseAutoHide();
    setNavPanelOpen(false);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navPanelIsOpen()) {
    setNavPanelOpen(false);
    navburger?.focus();
  }
});

export {};
