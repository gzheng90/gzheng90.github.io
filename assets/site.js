'use strict';

const input = document.querySelector('#search');
if (input) {
  const entries = [...document.querySelectorAll('.papers li, #thesis')];
  const message = document.querySelector('#status');
  const normalize = str => str.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/[–—]/g, '-');
  const index = entries.map(entry => normalize(entry.textContent));
  input.parentElement.hidden = false;
  const filter = () => {
    const terms = normalize(input.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    entries.forEach((entry, i) => {
      const show = terms.every(term => index[i].includes(term));
      entry.hidden = !show;
      if (show) matches++;
    });
    for (const list of document.querySelectorAll('.papers')) {
      list.parentElement.hidden = !list.querySelector('li:not([hidden])');
    }
    for (const link of document.querySelectorAll('.tools a')) {
      link.hidden = document.querySelector(link.hash).hidden;
    }
    message.hidden = !terms.length;
    message.textContent = matches
      ? matches + (matches === 1 ? ' result' : ' results')
      : 'No matches. Try another title, author or year.';
  };
  input.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
}

const viewer = document.querySelector('#viewer');
if (viewer && viewer.showModal) {
  const photos = [...document.querySelectorAll('.photo')];
  let current;
  function display(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    const image = photo.querySelector('img').cloneNode();
    image.loading = 'eager';
    const caption = photo.nextElementSibling;
    document.querySelector('#position').textContent = (current + 1) + ' / ' + photos.length;
    document.querySelector('#enlarged').replaceChildren(image);
    document.querySelector('#caption').replaceChildren(caption ? caption.cloneNode(true) : '');
  }
  photos.forEach((photo, index) => {
    photo.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      display(index);
      viewer.showModal();
    });
  });
  document.querySelector('#prev').onclick = () => display(current - 1);
  document.querySelector('#next').onclick = () => display(current + 1);
  document.querySelector('#close').onclick = () => viewer.close();
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') display(current + 1);
    if (event.key === 'ArrowLeft') display(current - 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
