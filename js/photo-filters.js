import { getRandomInteger } from './util.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');

const selectRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();
  const count = Math.min(shuffledPhotos.length, RANDOM_PHOTO_COUNT);

  for (let index = 0; index < count; index++) {
    const randomIndex = getRandomInteger(index, shuffledPhotos.length - 1);
    [shuffledPhotos[index], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[index]];
  }

  return shuffledPhotos.slice(0, count);
};

const photoSelectors = new Map([
  ['filter-default', (photos) => photos],
  ['filter-random', selectRandomPhotos],
  ['filter-discussed', (photos) => photos.slice().sort((first, second) => second.comments.length - first.comments.length)],
]);

const initPhotoFilters = (photos, renderPhotos) => {
  let activeButton = filters.querySelector(`.${ACTIVE_BUTTON_CLASS}`);
  let timerId;

  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    const selectPhotos = button && photoSelectors.get(button.id);

    if (!selectPhotos || button === activeButton) {
      return;
    }

    activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
    activeButton = button;
    activeButton.classList.add(ACTIVE_BUTTON_CLASS);

    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => renderPhotos(selectPhotos(photos)), RENDER_DELAY);
  });

  filters.classList.remove('img-filters--inactive');
};

export { initPhotoFilters };
