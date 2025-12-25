// Отримуємо посилання на елементи з кастингом типів
const postsContainer = document.getElementById('posts');
const addBtn = document.getElementById('addPost');
const clearBtn = document.getElementById('clearPosts');
const counterElem = document.getElementById('counter');
const titleInput = document.getElementById('title');
const bodyInput = document.getElementById('body');
// 1. Функція рендерингу поста
function renderPost(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    const titleElem = document.createElement('h3');
    titleElem.textContent = post.title;
    const bodyElem = document.createElement('p');
    bodyElem.textContent = post.body;
    const dateElem = document.createElement('small');
    dateElem.textContent = `Створено: ${post.createdAt.toLocaleString()}`;
    postDiv.appendChild(titleElem);
    postDiv.appendChild(bodyElem);
    postDiv.appendChild(dateElem);
    return postDiv;
}
// 2. Функція оновлення лічильника
function updateCounter() {
    const count = postsContainer.children.length;
    counterElem.textContent = `Усього постів: ${count}`;
}
// 3. Функція очищення списку
function clearPosts() {
    postsContainer.innerHTML = '';
    updateCounter();
}
// Обробник натискання кнопки "Додати пост"
addBtn.addEventListener('click', (event) => {
    // Перевірка на пусті поля
    if (!titleInput.value.trim() || !bodyInput.value.trim()) {
        alert("Заповніть всі поля!");
        return;
    }
    const newPost = {
        id: Date.now(),
        title: titleInput.value,
        body: bodyInput.value,
        createdAt: new Date()
    };
    const postElement = renderPost(newPost);
    postsContainer.appendChild(postElement);
    // Очищуємо поля після додавання
    titleInput.value = '';
    bodyInput.value = '';
    updateCounter();
});
// Обробник для кнопки очищення
clearBtn.addEventListener('click', () => {
    clearPosts();
});
export {};
//# sourceMappingURL=main.js.map