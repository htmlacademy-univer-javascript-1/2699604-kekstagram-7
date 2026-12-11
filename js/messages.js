const LOAD_ERROR_DURATION = 5000;

const showLoadError = () => {
  const message = document.createElement('p');
  message.classList.add('photos-load-error');
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы повторить попытку.';
  document.body.appendChild(message);
  window.setTimeout(() => message.remove(), LOAD_ERROR_DURATION);
};

const showUploadMessage = (type) => {
  const template = document.getElementById(type);
  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;

  const closeMessage = () => {
    document.removeEventListener('keydown', onMessageKeydown, true);
    message.remove();
    previousFocus.focus();
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    } else if (evt.key === 'Tab') {
      evt.preventDefault();
      button.focus();
    }
  }

  message.setAttribute('role', 'alertdialog');
  message.setAttribute('aria-modal', 'true');
  message.setAttribute('aria-label', message.querySelector('h2').textContent);
  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target === button) {
      closeMessage();
    }
  });
  document.body.appendChild(message);
  document.addEventListener('keydown', onMessageKeydown, true);
  button.focus();
};

export { showLoadError, showUploadMessage };
