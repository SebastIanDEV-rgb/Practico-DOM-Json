// 1. Estado interno (Array de objetos JSON)
let tasks = [];

// 2. Selectores de elementos
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const errorMessage = document.getElementById('errorMessage');

const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');

// 3. Función para agregar tareas con validación
function addTask() {
    const text = taskInput.value.trim();
    
    if (text === "") {
        showError("No puedes agregar una tarea vacía.");
        return;
    }
    if (text.length > 50) {
        showError("La tarea no debe superar los 50 caracteres.");
        return;
    }

    // Crear objeto de tarea (JSON)
    const newTask = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toLocaleString() 
    };

    tasks.push(newTask);
    taskInput.value = "";
    showError(""); 
    renderTasks();
}

// 4. Renderizar desde el estado
function renderTasks() {
    taskList.innerHTML = ""; 

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';

        // Checkbox para completar
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(index));

        // Texto de la tarea
        const span = document.createElement('span');
        span.textContent = task.text;
        if (task.completed) span.classList.add('completed');

        // Fecha
        const dateSpan = document.createElement('span');
        dateSpan.className = 'task-date';
        dateSpan.textContent = task.createdAt;

        // Construir el elemento
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(dateSpan);
        taskList.appendChild(li);
    });

    updateCounters();
}

// 5. Cambiar estado de completado
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

// 6. Actualizar contadores
function updateCounters() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
    pendingTasksEl.textContent = pending;
}

// 7. Mostrar errores
function showError(msg) {
    errorMessage.textContent = msg;
}

// Event Listeners
addTaskBtn.addEventListener('click', addTask);

// Agregar con la tecla Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});