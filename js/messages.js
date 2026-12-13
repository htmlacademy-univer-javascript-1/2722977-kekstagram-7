const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.querySelector(`.${type}`).cloneNode(true);
  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onKeydown);
  };
  function onKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopImmediatePropagation();
      closeMessage();
    }
  }
  message.querySelector('button').addEventListener('click', closeMessage);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onKeydown);
  document.body.appendChild(message);
};

const showLoadError = () => {
  const message = document.createElement('div');
  message.className = 'load-error';
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Проверьте соединение и обновите страницу.';
  document.body.appendChild(message);
};

export {showMessage, showLoadError};
