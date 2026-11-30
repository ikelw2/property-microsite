// handles Theme button and shortcut


// Theme switching
// themes, applyTheme(), button handler, and T shortcut.

const themes = [
{ id: 'coastal-heritage', name: 'Coastal Heritage Skyscraper' },
{ id: 'coastal-boutique', name: 'Coastal Boutique Workspace' },
{ id: 'downtown-crossroads', name: 'Downtown Crossroads' },
{ id: 'pacific-light', name: 'Art Nouveau Meets Pacific Light' },
{ id: 'modern-cornerstone', name: 'Downtown’s Modern Cornerstone' },
];

const themeButton =
document.querySelector<HTMLButtonElement>('#theme-next');

const themeName = document.querySelector('#theme-name');

function applyTheme(id: string) {
const theme = themes.find((item) => item.id === id) || themes[0];

document.documentElement.dataset.theme = theme.id;

if (themeName) {
    themeName.textContent = `Current theme: ${theme.name}`;
}

try {
    sessionStorage.setItem('professional-building-theme', theme.id);
} catch {
    // Switching still works when storage is unavailable.
}
}

function nextTheme() {
const current = document.documentElement.dataset.theme;
const index = themes.findIndex((theme) => theme.id === current);

applyTheme(themes[(index + 1) % themes.length].id);
}

// Display the theme restored by your existing <head> script.
applyTheme(document.documentElement.dataset.theme || themes[0].id);

themeButton?.addEventListener('click', nextTheme);

document.addEventListener('keydown', (event) => {
if (
    event.key.toLowerCase() !== 't' ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.repeat ||
    event.isComposing
) {
    return;
}

// Don't switch themes while someone is typing or using a form.
if (
    event.target instanceof HTMLElement &&
    event.target.closest('input, textarea, select, [contenteditable]')
) {
    return;
}

event.preventDefault();
nextTheme();
});

export {};