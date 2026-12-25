const LOAD_ERROR_DURATION = 5000;

const messageTemplates = {
  error: document.querySelector('#error').content.firstElementChild,
  success: document.querySelector('#success').content.firstElementChild,
};

const showLoadError = () => {
  const messageElement = document.createElement('p');
  messageElement.classList.add('photos-load-error', 'data-error');
  messageElement.setAttribute('role', 'alert');
  messageElement.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы повторить попытку.';
  document.body.appendChild(messageElement);
  window.setTimeout(() => messageElement.remove(), LOAD_ERROR_DURATION);
};

const showUploadMessage = (type) => {
  const messageElement = messageTemplates[type].cloneNode(true);
  const buttonElement = messageElement.querySelector('button');
  const previousFocusElement = document.activeElement;

  const closeMessage = () => {
    document.removeEventListener('keydown', onMessageKeydown, true);
    messageElement.removeEventListener('click', onMessageClick);
    messageElement.remove();
    previousFocusElement.focus();
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    } else if (evt.key === 'Tab') {
      evt.preventDefault();
      buttonElement.focus();
    }
  }

  function onMessageClick(evt) {
    if (evt.target === messageElement || buttonElement.contains(evt.target)) {
      closeMessage();
    }
  }

  messageElement.setAttribute('role', 'alertdialog');
  messageElement.setAttribute('aria-modal', 'true');
  messageElement.setAttribute('aria-label', messageElement.querySelector('h2').textContent);
  messageElement.addEventListener('click', onMessageClick);
  document.body.appendChild(messageElement);
  document.addEventListener('keydown', onMessageKeydown, true);
  buttonElement.focus();
};

export { showLoadError, showUploadMessage };
