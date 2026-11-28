/**
 * Apex Tasks — Vanilla JavaScript Application
 * Demonstrating modular architecture, event delegation, safe DOM rendering, and localStorage persistence.
 */

// ============================================================================
// State Management & Constants
// ============================================================================
const STORAGE_KEY = 'apex_tasks_todos_v1';

let todos = [];
let currentFilter = 'all'; // 'all' | 'active' | 'completed'

// DOM Element References
let todoForm;
let todoInput;
let todoList;
let filterButtons;
let countDisplay;
let clearCompletedBtn;
let emptyStateDisplay;
let countAllBadge;
let countActiveBadge;
let countCompletedBadge;

// ============================================================================
// Core Functions (Single Responsibility)
// ============================================================================

/**
 * Loads tasks from localStorage safely.
 */
function loadTodos() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (rawData) {
      todos = JSON.parse(rawData);
      console.log(`[Storage] Loaded ${todos.length} task(s) from localStorage.`);
    } else {
      todos = [];
      console.log('[Storage] No prior tasks found. Initialized with empty array.');
    }
  } catch (error) {
    console.error('[Storage Error] Failed to parse stored tasks:', error);
    todos = [];
  }
}

/**
 * Persists the current tasks array to localStorage.
 */
function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    console.log(`[Storage] Saved ${todos.length} task(s) to localStorage.`);
  } catch (error) {
    console.error('[Storage Error] Failed to persist tasks to localStorage:', error);
  }
}

/**
 * Adds a new task to state, saves, and re-renders.
 * @param {string} text 
 */
function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    console.warn('[Action Ignored] Rejected empty or whitespace-only task submission.');
    return;
  }

  const newTodo = {
    id: 'todo_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    text: trimmed,
    completed: false,
    createdAt: new Date().toISOString()
  };

  todos.unshift(newTodo);
  console.log('[State Change] Added task:', newTodo);

  saveTodos();
  renderTodos();
}

/**
 * Toggles a task's completed boolean state.
 * @param {string} id 
 */
function toggleTodo(id) {
  const target = todos.find(t => t.id === id);
  if (!target) {
    console.warn(`[Toggle Failed] Task id "${id}" not found.`);
    return;
  }

  target.completed = !target.completed;
  console.log(`[State Change] Toggled task "${id}" completed=${target.completed}.`);

  saveTodos();
  renderTodos();
}

/**
 * Deletes a task from state by ID.
 * @param {string} id 
 */
function deleteTodo(id) {
  const initialLength = todos.length;
  todos = todos.filter(t => t.id !== id);

  if (todos.length !== initialLength) {
    console.log(`[State Change] Deleted task id "${id}".`);
    saveTodos();
    renderTodos();
  } else {
    console.warn(`[Delete Failed] Task id "${id}" was not present in state.`);
  }
}

/**
 * Clears all completed tasks from state.
 */
function clearCompleted() {
  const completedCount = todos.filter(t => t.completed).length;
  if (completedCount === 0) return;

  todos = todos.filter(t => !t.completed);
  console.log(`[State Change] Cleared ${completedCount} completed task(s).`);

  saveTodos();
  renderTodos();
}

/**
 * Updates the active filter ('all' | 'active' | 'completed').
 * @param {string} filter 
 */
function setFilter(filter) {
  if (['all', 'active', 'completed'].indexOf(filter) === -1) {
    console.warn(`[Filter Warning] Invalid filter requested: "${filter}".`);
    return;
  }

  currentFilter = filter;
  console.log(`[Filter Change] Switched filter to: "${currentFilter}".`);

  // Update ARIA and active class on filter buttons
  filterButtons.forEach(btn => {
    const isTarget = btn.getAttribute('data-filter') === filter;
    btn.classList.toggle('active', isTarget);
    btn.setAttribute('aria-pressed', isTarget ? 'true' : 'false');
  });

  renderTodos();
}

/**
 * Safely creates a task DOM element using createElement and textContent.
 * @param {Object} todo 
 * @returns {HTMLLIElement}
 */
function createTodoElement(todo) {
  const li = document.createElement('li');
  li.className = 'todo-item' + (todo.completed ? ' completed' : '');
  li.setAttribute('data-id', todo.id);

  // Left click area containing checkbox and text
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'todo-content';
  contentWrapper.setAttribute('role', 'checkbox');
  contentWrapper.setAttribute('aria-checked', todo.completed ? 'true' : 'false');
  contentWrapper.setAttribute('tabindex', '0');

  // Custom visual checkbox
  const checkbox = document.createElement('div');
  checkbox.className = 'custom-checkbox';
  checkbox.setAttribute('aria-hidden', 'true');

  const checkSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  checkSvg.setAttribute('class', 'checkbox-icon');
  checkSvg.setAttribute('width', '12');
  checkSvg.setAttribute('height', '12');
  checkSvg.setAttribute('viewBox', '0 0 24 24');
  checkSvg.setAttribute('fill', 'none');
  checkSvg.setAttribute('stroke', 'currentColor');
  checkSvg.setAttribute('stroke-linecap', 'round');
  checkSvg.setAttribute('stroke-linejoin', 'round');

  const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  polyline.setAttribute('points', '20 6 9 17 4 12');
  checkSvg.appendChild(polyline);
  checkbox.appendChild(checkSvg);

  // Safe task text element (Prevent XSS using textContent)
  const textSpan = document.createElement('span');
  textSpan.className = 'todo-text';
  textSpan.textContent = todo.text; // Explicitly safe assignment

  contentWrapper.appendChild(checkbox);
  contentWrapper.appendChild(textSpan);

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn-delete';
  deleteBtn.setAttribute('aria-label', `Delete task "${todo.text}"`);

  const trashSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  trashSvg.setAttribute('width', '16');
  trashSvg.setAttribute('height', '16');
  trashSvg.setAttribute('viewBox', '0 0 24 24');
  trashSvg.setAttribute('fill', 'none');
  trashSvg.setAttribute('stroke', 'currentColor');
  trashSvg.setAttribute('stroke-width', '2');
  trashSvg.setAttribute('stroke-linecap', 'round');
  trashSvg.setAttribute('stroke-linejoin', 'round');

  const trashPath1 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  trashPath1.setAttribute('points', '3 6 5 6 21 6');
  const trashPath2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  trashPath2.setAttribute('d', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2');

  trashSvg.appendChild(trashPath1);
  trashSvg.appendChild(trashPath2);
  deleteBtn.appendChild(trashSvg);

  li.appendChild(contentWrapper);
  li.appendChild(deleteBtn);

  return li;
}

/**
 * Re-renders the visible task list, badges, and footer controls.
 */
function renderTodos() {
  // Clear current list items
  todoList.replaceChildren();

  // Filter tasks based on currentFilter
  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Render elements safely
  if (filteredTodos.length === 0) {
    emptyStateDisplay.classList.add('visible');
  } else {
    emptyStateDisplay.classList.remove('visible');
    const fragment = document.createDocumentFragment();
    filteredTodos.forEach(todo => {
      fragment.appendChild(createTodoElement(todo));
    });
    todoList.appendChild(fragment);
  }

  // Update counters
  const totalCount = todos.length;
  const completedCount = todos.filter(t => t.completed).length;
  const activeCount = totalCount - completedCount;

  // Live item count display
  countDisplay.textContent = `${activeCount} ${activeCount === 1 ? 'item' : 'items'} left`;

  // Update tab badges
  if (countAllBadge) countAllBadge.textContent = totalCount;
  if (countActiveBadge) countActiveBadge.textContent = activeCount;
  if (countCompletedBadge) countCompletedBadge.textContent = completedCount;

  // Toggle "Clear Completed" button visibility
  if (completedCount > 0) {
    clearCompletedBtn.style.display = 'inline-flex';
  } else {
    clearCompletedBtn.style.display = 'none';
  }

  console.log(`[Render] Rendered ${filteredTodos.length} of ${totalCount} task(s). (Active: ${activeCount}, Completed: ${completedCount})`);
}

// ============================================================================
// Event Listeners & Delegation Setup
// ============================================================================

function setupEventListeners() {
  // Form submission (handles Enter key and Add button click)
  todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = todoInput.value;
    if (text.trim()) {
      addTodo(text);
      todoInput.value = '';
      todoInput.focus();
    } else {
      console.log('[Form Submission] Ignored whitespace or empty input.');
      todoInput.focus();
    }
  });

  // Single Click Event Delegation on the parent <ul> task list
  todoList.addEventListener('click', (event) => {
    // 1. Check if delete button was clicked
    const deleteButton = event.target.closest('.btn-delete');
    if (deleteButton) {
      const todoItem = deleteButton.closest('.todo-item');
      if (todoItem) {
        const id = todoItem.getAttribute('data-id');
        deleteTodo(id);
      }
      return;
    }

    // 2. Check if content wrapper / checkbox area was clicked
    const contentArea = event.target.closest('.todo-content');
    if (contentArea) {
      const todoItem = contentArea.closest('.todo-item');
      if (todoItem) {
        const id = todoItem.getAttribute('data-id');
        toggleTodo(id);
      }
      return;
    }
  });

  // Keyboard accessibility on list item toggle (Enter / Space on content area)
  todoList.addEventListener('keydown', (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      const contentArea = event.target.closest('.todo-content');
      if (contentArea) {
        event.preventDefault();
        const todoItem = contentArea.closest('.todo-item');
        if (todoItem) {
          const id = todoItem.getAttribute('data-id');
          toggleTodo(id);
        }
      }
    }
  });

  // Filter Buttons Click Handling (Event Delegation on nav bar)
  const filterNav = document.querySelector('.filter-tabs');
  if (filterNav) {
    filterNav.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-btn');
      if (btn) {
        const filter = btn.getAttribute('data-filter');
        setFilter(filter);
      }
    });
  }

  // Clear Completed Button
  clearCompletedBtn.addEventListener('click', () => {
    clearCompleted();
  });
}

// ============================================================================
// Application Bootstrap on DOMContentLoaded
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('[Bootstrap] DOM fully loaded. Initializing Apex Tasks...');

  // Initialize DOM queries
  todoForm = document.getElementById('todo-form');
  todoInput = document.getElementById('todo-input');
  todoList = document.getElementById('todo-list');
  filterButtons = document.querySelectorAll('.filter-btn');
  countDisplay = document.getElementById('todo-count');
  clearCompletedBtn = document.getElementById('clear-completed');
  emptyStateDisplay = document.getElementById('empty-state');
  countAllBadge = document.getElementById('count-all');
  countActiveBadge = document.getElementById('count-active');
  countCompletedBadge = document.getElementById('count-completed');

  // Attach event listeners
  setupEventListeners();

  // Load state and perform initial render
  loadTodos();
  renderTodos();

  console.log('[Bootstrap] Initialization complete.');
});
