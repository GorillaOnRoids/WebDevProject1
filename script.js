const apiURL = 'http://localhost:3000/todos';
const todoList = document.getElementById('todo-list');
const newTodoForm = document.getElementById('new-todo-form');
const newTodoInput = document.getElementById('new-todo-input');

// Vars for features
let clickCount = 0;
const counterDisplay = document.getElementById('counter-display');
const counterButton = document.getElementById('counter-button');
const bgColorPicker = document.getElementById('bg-color-picker');

// Feature: Background Color Selector
bgColorPicker.addEventListener('input', (e) => {
    document.body.style.backgroundColor = e.target.value;
});

// Feature: Dedicated Button Click Counter
counterButton.addEventListener('click', () => {
    clickCount++;
    counterDisplay.innerText = `Button clicks: ${clickCount}`;
});

// Function to fetch and display todos
async function fetchTodos() {
    const response = await fetch(apiURL);
    const todos = await response.json();
    todoList.innerHTML = '';
    todos.forEach(todo => addTodoToDOM(todo));
}

// Function to add a single todo item to the DOM
function addTodoToDOM(todo) {
    const li = document.createElement('li');
    li.innerHTML = `
    <span class="${todo.completed ? 'completed' : ''}">${todo.task}</span>
    <button onclick="deleteTodo(${todo.id})">Delete</button>
    `;
    todoList.appendChild(li);
}

// Function to handle new todo form submission
newTodoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newTask = newTodoInput.value;
    const newTodo = { task: newTask, completed: false };
    await fetch(apiURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTodo),
    });
    newTodoInput.value = '';
    fetchTodos();
});

// Function to delete a todo
async function deleteTodo(id) {
    await fetch(`${apiURL}/${id}`, {
        method: 'DELETE',
    });
    fetchTodos();
}

fetchTodos();