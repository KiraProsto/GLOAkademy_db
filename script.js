const getData = async (url) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить файл. HTTP ${response.status}`);
  }

  return response.json();
};

const sendData = async (url, data) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Не удалось отправить данные. HTTP ${response.status}`);
  }

  return response.json();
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
