const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (path, options) => {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }
  return response.json();
};

const getPhotos = () => request('/data');
const sendPhoto = (body) => request('', {method: 'POST', body});

export {getPhotos, sendPhoto};
