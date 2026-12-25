import { openBigPicture } from './big-picture.js';

const picturesElement = document.querySelector('.pictures');
const pictureTemplateElement = document.querySelector('#picture')
  .content.querySelector('.picture');
const photosByThumbnail = new WeakMap();

const onPicturesClick = (evt) => {
  const pictureElement = evt.target.closest('.picture');
  const photo = photosByThumbnail.get(pictureElement);

  if (photo) {
    evt.preventDefault();
    openBigPicture(photo);
  }
};

const renderThumbnails = (photos) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const pictureElement = pictureTemplateElement.cloneNode(true);
    const imageElement = pictureElement.querySelector('.picture__img');

    imageElement.src = photo.url;
    imageElement.alt = photo.description;
    pictureElement.querySelector('.picture__likes').textContent = photo.likes;
    pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;
    photosByThumbnail.set(pictureElement, photo);
    fragment.appendChild(pictureElement);
  });

  picturesElement.querySelectorAll('.picture').forEach((pictureElement) => pictureElement.remove());
  picturesElement.appendChild(fragment);
};

picturesElement.addEventListener('click', onPicturesClick);

export { renderThumbnails };
