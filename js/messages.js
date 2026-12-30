import {listenForEscape} from './util.js';
const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.querySelector(`.${type}`).cloneNode(true);
  const closeButton = message.querySelector('button');
  const stopListening = listenForEscape((evt) => {
    evt.preventDefault();
    evt.stopImmediatePropagation();
    closeButton.click();
  });
  const closeMessage = () => {
    message.remove();
    stopListening();
  };
  closeButton.addEventListener('click', closeMessage);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeButton.click();
    }
  });
  document.body.appendChild(message);
  closeButton.focus();
};

const showLoadError = () => {
  const message = document.createElement('div');
  message.className = 'load-error data-error';
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Проверьте соединение и обновите страницу.';
  document.body.appendChild(message);
};

export {showMessage, showLoadError};
