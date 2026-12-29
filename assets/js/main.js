'use strict';

const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}

toggle.addEventListener('click', () => {
  const opening = !menu.classList.contains('open');
  setMenu(opening);
  if (opening) menu.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

// Native links must still work when tracking is blocked.
document.querySelectorAll('[data-track]').forEach(link => {
  link.addEventListener('click', () => {
    if (link.dataset.track === 'call') gtag_report_conversion_call();
    else gtag_report_conversion_email();
  });
});

function bindArrows(container, move) {
  container.querySelector('.prev').addEventListener('click', () => move(-1));
  container.querySelector('.next').addEventListener('click', () => move(1));
}

const slider = document.querySelector('.slider');
if (slider) {
  const scene = document.querySelector('#scene');
  const title = document.querySelector('#scene-title');
  const scenes = [{ src: scene.src, title: title.textContent }];
  slider.querySelectorAll('template').forEach(item => {
    scenes.push({ src: item.dataset.src, title: item.content.textContent });
  });
  let index = 0;
  bindArrows(slider, step => {
    index = (index + step + scenes.length) % scenes.length;
    scene.removeAttribute('srcset');
    scene.src = scenes[index].src;
    title.textContent = scenes[index].title;
  });
}

const viewer = document.querySelector('dialog');
if (viewer) {
  const photos = Array.from(document.querySelectorAll('.photo'));
  const filters = document.querySelectorAll('#filters button');
  const progress = document.querySelector('#progress');
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('#caption');
  let visible = photos;
  let index = 0;
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    const group = button.dataset.group;
    photos.forEach(photo => {
      photo.hidden = group !== 'all' && photo.dataset.group !== group;
    });
    visible = photos.filter(photo => !photo.hidden);
    progress.hidden = !document.querySelector('#progress ~ .photo:not([hidden])');
  }));

  function show(next) {
    index = (next + visible.length) % visible.length;
    const photo = visible[index];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    caption.textContent = photo.querySelector('span').textContent.trim();
    viewer.querySelectorAll('.prev,.next').forEach(button => {
      button.hidden = visible.length === 1;
    });
  }

  photos.forEach(photo => photo.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(visible.indexOf(photo));
    viewer.showModal();
  }));
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  bindArrows(viewer, step => show(index + step));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  let start;
  viewer.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  });
  viewer.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy))) show(index + (dx < 0 ? 1 : -1));
    start = null;
  });
}
