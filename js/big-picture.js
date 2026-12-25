import { openModal, closeModal } from './modal.js';

const COMMENTS_PER_STEP = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const shownCountElement = bigPictureElement.querySelector('.social__comment-shown-count');
const totalCountElement = bigPictureElement.querySelector('.social__comment-total-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const imageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const captionElement = bigPictureElement.querySelector('.social__caption');

let currentComments = [];
let shownComments = 0;

const createCommentElement = (comment) => {
  const itemElement = document.createElement('li');
  itemElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = comment.avatar;
  avatarElement.alt = comment.name;
  avatarElement.width = AVATAR_SIZE;
  avatarElement.height = AVATAR_SIZE;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = comment.message;
  itemElement.append(avatarElement, textElement);

  return itemElement;
};

const renderNextComments = () => {
  const nextComments = currentComments.slice(shownComments, shownComments + COMMENTS_PER_STEP);
  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => fragment.appendChild(createCommentElement(comment)));
  commentsListElement.appendChild(fragment);
  shownComments += nextComments.length;
  shownCountElement.textContent = shownComments;
  commentsLoaderElement.classList.toggle('hidden', shownComments >= currentComments.length);
};

const onCommentsLoaderClick = () => renderNextComments();

const closeBigPicture = () => {
  closeModal(bigPictureElement, onBigPictureKeydown);
  closeButtonElement.removeEventListener('click', onBigPictureCloseClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
};

function onBigPictureKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
}

function onBigPictureCloseClick() {
  closeBigPicture();
}

const openBigPicture = (photo) => {
  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  captionElement.textContent = photo.description;

  commentsListElement.textContent = '';
  currentComments = photo.comments;
  shownComments = 0;
  totalCountElement.textContent = currentComments.length;
  renderNextComments();

  openModal(bigPictureElement, onBigPictureKeydown);
  closeButtonElement.addEventListener('click', onBigPictureCloseClick);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };
