import { createToolOrbit } from './tool-orbit.js';

const story = document.querySelector('.tool-story');
const poster = story.querySelector('.tool-poster');
const canvas = story.querySelector('.tool-canvas');
const guide = story.querySelector('.scene-guide');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let loadArtwork;
let drawOrbit;
let lastFrame = '';

function draw() {
  if (!drawOrbit || reducedMotion.matches) return;
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;

  const density = Math.min(devicePixelRatio, 1.5, 1536 / width);
  const frameWidth = Math.round(width * density);
  const frameHeight = Math.round(height * density);
  const pageProgress = Math.round(Number(story.style.getPropertyValue('--k-p')) * 800) / 800;
  const frame = [frameWidth, frameHeight, pageProgress].join(':');
  if (frame === lastFrame) return;

  if (canvas.width !== frameWidth) canvas.width = frameWidth;
  if (canvas.height !== frameHeight) canvas.height = frameHeight;
  drawOrbit(8 + 92 * pageProgress);
  lastFrame = frame;
  guide.style.setProperty('--tool-p', String(pageProgress));
}

async function syncMotion() {
  if (reducedMotion.matches) {
    story.classList.remove('is-motion');
    return;
  }

  if (!loadArtwork) {
    const extraTools = new Image();
    extraTools.src = new URL('./assets/tool-sheet.webp', import.meta.url).href;
    loadArtwork = Promise.all([poster.decode(), extraTools.decode()])
      .then(() => createToolOrbit(canvas, poster, extraTools))
      .catch(() => null);
  }

  drawOrbit = await loadArtwork;
  if (!drawOrbit || reducedMotion.matches) return;
  const openingMotion = !story.classList.contains('is-motion');
  story.classList.add('is-motion');
  if (openingMotion && location.hash) {
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor && story.contains(anchor)) anchor.scrollIntoView({ block: 'start' });
  }
  draw();
}

new MutationObserver(draw).observe(story, { attributes: true, attributeFilter: ['style'] });
new ResizeObserver(draw).observe(canvas);
reducedMotion.addEventListener('change', syncMotion);
syncMotion();
