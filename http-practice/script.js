// Получаем ссылку на div-элемент, куда будем выводить результаты
const resultDiv = document.getElementById("result");

//Получает все посты с API и отображает первые 10
async function getAllPosts() {
    // Показываем индикатор загрузки
    resultDiv.innerHTML = 
        '<p class="text-center text-gray-500 animate-pulse">Загрузка постов...</p>';

    try {
        // Делаем GET-запрос к API за всеми постами
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        // Проверяем, успешен ли ответ (статус 200-299)
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const posts = await res.json();

        // Формируем заголовок с количеством полученных постов
        let html = `<h3 class="text-xl font-bold mb-4">Получено ${posts.length} постов (показываем первые 10)</h3>`;

        // Берём только первые 10 постов и генерируем HTML для каждого
        posts.slice(0, 10).forEach((post) => {
            html += `
                <div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                    <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                    <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                    <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        userId: ${post.userId} • postId: ${post.id}
                    </div>
                </div>
            `;
        });

        // Вставляем сгенерированный HTML в страницу
        resultDiv.innerHTML = html;
    } catch (err) {
        // Обработка ошибок: показываем сообщение пользователю
        resultDiv.innerHTML = `
            <p class="text-red-600 font-medium">Ошибка: ${err.message}</p>
            <p class="text-sm text-gray-500 mt-2">Проверьте консоль (F12) для деталей</p>
        `;
        // Дублируем ошибку в консоль для отладки
        console.error(err);
    }
}
//Получает и отображает пост с ID = 5
async function getPost5() {
    // Показываем индикатор загрузки для конкретного поста
    resultDiv.innerHTML = 
        '<p class="text-center text-gray-500 animate-pulse">Загрузка поста №5...</p>';

    try {
        // GET-запрос к конкретному ресурсу /posts/5
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/5");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const post = await res.json();

        // Формируем и вставляем HTML с данными поста
        resultDiv.innerHTML = `
            <h3 class="text-xl font-bold mb-4">Пост №5</h3>
            <div class="p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    userId: ${post.userId} • postId: ${post.id}
                </div>
            </div>
        `;
    } catch (err) {
        // Обработка ошибки
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${err.message}</p>`;
        console.error(err);
    }
}
//Создаёт новый пост через POST-запрос
async function createPost() {
    // Получаем значения из полей ввода
    const titleEl = document.getElementById("title");
    const bodyEl = document.getElementById("body");

    // Используем введённые данные или значения по умолчанию
    const title = titleEl.value.trim() || "Тестовый заголовок";
    const body = bodyEl.value.trim() || "Тестовый текст поста";

     // Индикатор отправки данных
    resultDiv.innerHTML = 
        '<p class="text-center text-gray-500 animate-pulse">Отправка POST-запроса...</p>';

    try {
        // POST-запрос с данными нового поста
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, body, userId: 777 }),
        });

        const data = await res.json();

        // Показываем успешный результат
        resultDiv.innerHTML = `
            <h3 class="text-xl font-bold mb-4 text-green-600">POST-запрос успешен!</h3>
            <div class="p-5 border border-green-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20">
                <p><strong>Статус:</strong> ${res.status} ${res.ok ? "(OK)" : ""}</p>
                <p><strong>Новый id (симуляция):</strong> ${data.id}</p>
                <p><strong>Заголовок:</strong> ${data.title}</p>
                <p class="mt-3 text-sm text-gray-500">Тело: ${data.body.substring(0, 120)}${data.body.length > 120 ? "..." : ""}</p>
            </div>
        `;
    } catch (err) {
        // Обработка ошибки при создании поста
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка при создании поста: ${err.message}</p>`;
        console.error(err);
    }
}