const API_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (path, options) => {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response;
};

const getPhotos = async () => {
  const response = await request('/data');
  return response.json();
};

const sendPhoto = (body) => request('', { method: 'POST', body });

export { getPhotos, sendPhoto };
