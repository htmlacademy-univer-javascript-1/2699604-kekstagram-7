import './upload-form.js';
import { getPhotos } from './api.js';
import { showLoadError } from './messages.js';
import { renderThumbnails } from './thumbnails.js';

getPhotos().then(renderThumbnails).catch(showLoadError);
