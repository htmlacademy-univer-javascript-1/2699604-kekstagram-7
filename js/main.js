import './upload-form.js';
import { getPhotos } from './api.js';
import { showLoadError } from './messages.js';
import { initPhotoFilters } from './photo-filters.js';
import { renderThumbnails } from './thumbnails.js';

const onPhotosLoad = (photos) => {
  renderThumbnails(photos);
  initPhotoFilters(photos, renderThumbnails);
};

getPhotos().then(onPhotosLoad).catch(showLoadError);
