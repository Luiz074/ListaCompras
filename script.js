const itemInput = document.getElementById('itemInput');
const addButton = document.getElementById('addButton');
const shoppingList = document.getElementById('shoppingList');
const emptyState = document.getElementById('emptyState');
const clearCompletedButton = document.getElementById('clearCompletedButton');
const clearAllButton = document.getElementById('clearAllButton');

const STORAGE_KEY = 'shoppingListItems';
let items = [];

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function loadItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];

  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
}

function renderList() {
  shoppingList.innerHTML = '';
  const hasItems = items.length > 0;
  emptyState.style.display = hasItems ? 'none' : 'block';

  items.forEach((item, index) => {
    const listItem = document.createElement('li');
    listItem.className = 'item';

    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.done;
    checkbox.addEventListener('change', () => {
      items[index].done = checkbox.checked;
      saveItems();
      renderList();
    });

    const text = document.createElement('span');
    text.className = 'item-text' + (item.done ? ' done' : '');
    text.textContent = item.name;

    const removeButton = document.createElement('button');
    removeButton.className = 'remove-button';
    removeButton.type = 'button';
    removeButton.textContent = 'Remover';
    removeButton.addEventListener('click', () => {
      items.splice(index, 1);
      saveItems();
      renderList();
    });

    label.appendChild(checkbox);
    label.appendChild(text);
    listItem.appendChild(label);
    listItem.appendChild(removeButton);
    shoppingList.appendChild(listItem);
  });
}

function addItem() {
  const value = itemInput.value.trim();
  if (!value) return;
  items.push({ name: value, done: false });
  itemInput.value = '';
  itemInput.focus();
  saveItems();
  renderList();
}

addButton.addEventListener('click', addItem);
itemInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addItem();
  }
});

clearCompletedButton.addEventListener('click', () => {
  items = items.filter(item => !item.done);
  saveItems();
  renderList();
});

clearAllButton.addEventListener('click', () => {
  items = [];
  saveItems();
  renderList();
});

items = loadItems();
renderList();
