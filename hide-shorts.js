// Some filters expose their label only as text. Limit matching to YouTube controls.
const controls = [
  'yt-chip-cloud-chip-renderer',
  'ytm-chip-cloud-chip-renderer',
  'yt-tab-shape',
  'ytd-guide-entry-renderer',
  'ytd-mini-guide-entry-renderer',
  'ytm-pivot-bar-item-renderer',
].join(',');
const shortsLabel = /^(shorts|короткие видео)$/i;

let scheduled = false;
function hideShortsLabels() {
  scheduled = false;
  for (const control of document.querySelectorAll(controls)) {
    const labels = [
      control.textContent,
      control.getAttribute('aria-label'),
      control.getAttribute('title'),
      control.getAttribute('tab-title'),
    ];
    control.toggleAttribute('data-shortsless-label',
      labels.some(label => label && shortsLabel.test(label.trim())));
  }
}

new MutationObserver(() => {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(hideShortsLabels);
  }
}).observe(document, {
  childList: true,
  subtree: true,
  characterData: true,
  attributes: true,
  attributeFilter: ['aria-label', 'title', 'tab-title'],
});
hideShortsLabels();
