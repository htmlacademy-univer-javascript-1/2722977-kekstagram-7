import {getPhotos} from './api.js';
import {showLoadError} from './messages.js';
import {renderThumbnails} from './thumbnails.js';
import {openBigPicture} from './big-picture.js';
import './upload-form.js';

getPhotos()
  .then((photos) => renderThumbnails(photos, openBigPicture))
  .catch(showLoadError);
