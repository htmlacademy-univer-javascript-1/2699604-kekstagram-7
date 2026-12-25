import { sendPhoto } from './api.js';
import { showUploadMessage } from './messages.js';
import { closeModal, openModal } from './modal.js';
import { startUploadEditor, stopUploadEditor } from './upload-editor.js';
import { showUploadPreview, resetUploadPreview } from './upload-preview.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;
const HASHTAG_SEPARATOR = /\s+/;

const formElement = document.querySelector('.img-upload__form');
const fileInputElement = formElement.querySelector('.img-upload__input');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const submitButtonElement = formElement.querySelector('.img-upload__submit');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const hashtagsElement = formElement.querySelector('.text__hashtags');
const commentElement = formElement.querySelector('.text__description');
const originalEffectElement = formElement.querySelector('#effect-none');

const pristine = new window.Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error',
}, false);

const getHashtagError = (value) => {
  const trimmedValue = value.trim();
  if (!trimmedValue) {
    return '';
  }

  const tags = trimmedValue.split(HASHTAG_SEPARATOR);
  const uniqueTags = new Set();

  for (const tag of tags) {
    if (!HASHTAG_PATTERN.test(tag)) {
      return 'Некорректный хэш-тег';
    }

    uniqueTags.add(tag.toLowerCase());
  }

  if (tags.length > MAX_HASHTAGS) {
    return 'Можно указать не больше 5 хэш-тегов';
  }

  return uniqueTags.size === tags.length ? '' : 'Хэш-теги не должны повторяться';
};

let hashtagError = '';
const validateHashtags = (value) => {
  hashtagError = getHashtagError(value);
  return !hashtagError;
};
const getCurrentHashtagError = () => hashtagError;

pristine.addValidator(hashtagsElement, validateHashtags, getCurrentHashtagError);

pristine.addValidator(
  commentElement,
  (value) => value.length <= MAX_COMMENT_LENGTH,
  'Комментарий не должен быть длиннее 140 символов'
);

const closeUploadForm = () => {
  closeModal(overlayElement, onUploadKeydown);
  cancelButtonElement.removeEventListener('click', onUploadCancelClick);
  formElement.removeEventListener('submit', onUploadSubmit);
  formElement.reset();
  pristine.reset();
  stopUploadEditor();
  resetUploadPreview();
};

function onUploadKeydown(evt) {
  if (evt.key === 'Escape' && !submitButtonElement.disabled && evt.target !== hashtagsElement && evt.target !== commentElement) {
    evt.preventDefault();
    closeUploadForm();
  }
}

function onUploadCancelClick(evt) {
  evt.preventDefault();
  if (!submitButtonElement.disabled) {
    closeUploadForm();
  }
}

async function onUploadSubmit(evt) {
  evt.preventDefault();
  if (submitButtonElement.disabled || !pristine.validate()) {
    return;
  }

  let messageType = 'success';
  submitButtonElement.disabled = true;

  try {
    await sendPhoto(new FormData(formElement));
  } catch (err) {
    messageType = 'error';
  } finally {
    submitButtonElement.disabled = false;
  }

  if (messageType === 'success') {
    closeUploadForm();
  }

  showUploadMessage(messageType);
}

const onUploadFileChange = () => {
  const [photo] = fileInputElement.files;
  if (!photo) {
    return;
  }

  originalEffectElement.checked = true;
  startUploadEditor();
  showUploadPreview(photo);
  cancelButtonElement.addEventListener('click', onUploadCancelClick);
  formElement.addEventListener('submit', onUploadSubmit);
  openModal(overlayElement, onUploadKeydown);
};

fileInputElement.addEventListener('change', onUploadFileChange);
