const divider = document.querySelector('.resizer');
const layout = document.body;
let percent = 50;
let grabOffset = 0;

function setWidth(value) {
    percent = Math.max(20, Math.min(80, value));
    layout.style.setProperty('--media-width', percent + '%');
    divider.setAttribute('aria-valuenow', Math.round(percent));
}

divider.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    const bounds = layout.getBoundingClientRect();
    grabOffset = event.clientX - bounds.left - bounds.width * percent / 100;
    divider.setPointerCapture(event.pointerId);
});

divider.addEventListener('pointermove', event => {
    if (!divider.hasPointerCapture(event.pointerId)) return;
    const bounds = layout.getBoundingClientRect();
    setWidth((event.clientX - bounds.left - grabOffset) / bounds.width * 100);
});

divider.addEventListener('keydown', event => {
    const widths = { ArrowLeft: percent - 2, ArrowRight: percent + 2, Home: 20, End: 80 };
    if (!Object.hasOwn(widths, event.key)) return;
    event.preventDefault();
    setWidth(widths[event.key]);
});
