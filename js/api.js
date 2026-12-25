const API_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const PHOTOS_PATH = '/data';
const UPLOAD_PATH = '/';

const isComment = (comment) => comment
  && typeof comment.avatar === 'string'
  && typeof comment.name === 'string'
  && typeof comment.message === 'string';

const isPhoto = (photo) => photo
  && typeof photo.url === 'string'
  && typeof photo.description === 'string'
  && Number.isFinite(photo.likes)
  && Array.isArray(photo.comments)
  && photo.comments.every(isComment);

const request = async (path, options) => {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response;
};

const getPhotos = async () => {
  const response = await request(PHOTOS_PATH);
  const photos = await response.json();

  if (!Array.isArray(photos) || !photos.every(isPhoto)) {
    throw new Error('Некорректные данные фотографий');
  }

  return photos;
};

const sendPhoto = (body) => request(UPLOAD_PATH, { method: 'POST', body });

export { getPhotos, sendPhoto };
