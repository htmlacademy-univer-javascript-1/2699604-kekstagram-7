import { getRandomInteger } from './util.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filtersElement = document.querySelector('.img-filters');
const filterButtonElements = filtersElement.querySelectorAll('.img-filters__button');
let activeButtonElement = filtersElement.querySelector(`.${ACTIVE_BUTTON_CLASS}`);
let applyFilter;
let timerId;
let pendingRender = false;

const selectRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();
  const count = Math.min(shuffledPhotos.length, RANDOM_PHOTO_COUNT);

  for (let index = 0; index < count; index++) {
    const randomIndex = getRandomInteger(index, shuffledPhotos.length - 1);
    [shuffledPhotos[index], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[index]];
  }

  return shuffledPhotos.slice(0, count);
};

const renderActiveFilter = () => {
  pendingRender = !applyFilter;
  if (applyFilter) {
    applyFilter(activeButtonElement.id);
  }
};

const onFiltersClick = (evt) => {
  const buttonElement = evt.target.closest('.img-filters__button');
  if (!buttonElement || buttonElement === activeButtonElement) {
    return;
  }

  activeButtonElement.classList.remove(ACTIVE_BUTTON_CLASS);
  activeButtonElement = buttonElement;
  activeButtonElement.classList.add(ACTIVE_BUTTON_CLASS);

  pendingRender = false;
  window.clearTimeout(timerId);
  timerId = window.setTimeout(renderActiveFilter, RENDER_DELAY);
};

const initPhotoFilters = (photos, renderPhotos) => {
  const discussedPhotos = photos.slice().sort((first, second) => second.comments.length - first.comments.length);
  const photoSelectors = new Map([
    ['filter-default', () => photos],
    ['filter-random', () => selectRandomPhotos(photos)],
    ['filter-discussed', () => discussedPhotos],
  ]);
  applyFilter = (filterId) => renderPhotos(photoSelectors.get(filterId)());

  if (pendingRender) {
    renderActiveFilter();
  }

  filterButtonElements.forEach((buttonElement) => buttonElement.removeAttribute('tabindex'));
  filtersElement.classList.remove('img-filters--inactive');
};

filtersElement.addEventListener('click', onFiltersClick);

export { initPhotoFilters };
