const getData = async (url) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить файл. HTTP ${response.status}`);
  }

  return response.json();
};

const sendData = (url, data) => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open('POST', url);
    xhr.setRequestHeader('Content-Type', 'application/json');

    xhr.addEventListener('load', () => {
      if (xhr.status < 200 || xhr.status >= 300) {
        reject(new Error(`Не удалось отправить данные. HTTP ${xhr.status}`));
        return;
      }

      try {
        resolve(JSON.parse(xhr.responseText));
      } catch {
        reject(new Error('Сервер вернул некорректный JSON'));
      }
    });

    xhr.addEventListener('error', () => {
      reject(new Error('Ошибка сети при отправке данных'));
    });

    xhr.send(JSON.stringify(data));
  });
};

const loadAndSendData = async () => {
  try {
    const data = await getData('./db.json');
    const result = await sendData(
      'https://jsonplaceholder.typicode.com/posts',
      data,
    );

    console.log('Ответ сервера', result);
  } catch (error) {
    console.error('Ошибка запроса', error.message);
  }
};

loadAndSendData();
