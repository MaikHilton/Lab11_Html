import { Post } from './types.js';

const postsContainer = document.getElementById('posts') as HTMLDivElement;
const addBtn = document.getElementById('addPost') as HTMLButtonElement;
const clearBtn = document.getElementById('clearPosts') as HTMLButtonElement;
const counterElem = document.getElementById('counter') as HTMLHeadingElement;

const titleInput = document.getElementById('title') as HTMLInputElement;
const bodyInput = document.getElementById('body') as HTMLTextAreaElement;

// Функція рендерингу поста
function renderPost(post: Post): HTMLElement {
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

// Функція оновлення лічильника
function updateCounter(): void {
    const count = postsContainer.children.length;
    counterElem.textContent = `Усього постів: ${count}`;
}

// Функція очищення списку
function clearPosts(): void {
    postsContainer.innerHTML = '';
    updateCounter();
}

addBtn.addEventListener('click', (event: MouseEvent) => {
    if (!titleInput.value.trim() || !bodyInput.value.trim()) {
        alert("Заповніть всі поля!");
        return;
    }

    const newPost: Post = {
        id: Date.now(),
        title: titleInput.value,
        body: bodyInput.value,
        createdAt: new Date()
    };

    const postElement = renderPost(newPost);
    postsContainer.appendChild(postElement);
    
    // Очищення поля після додавання
    titleInput.value = '';
    bodyInput.value = '';
    
    updateCounter();
});

clearBtn.addEventListener('click', () => {
    clearPosts();
});