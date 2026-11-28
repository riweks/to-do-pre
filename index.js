let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const tasksStorageKey = "to-do-tasks";

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const itemTemplate = document.querySelector("#to-do__item-template");
const itemTemplateCard = itemTemplate.content.querySelector(".to-do__item");

function loadTasks() {
  const savedTasks = localStorage.getItem(tasksStorageKey);

  if (savedTasks) {
    return JSON.parse(savedTasks);
  }

  return items;
}

function createItem(item) {
  const clone = itemTemplateCard.cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();

    const tasks = getTasksFromDOM();
    saveTasks(tasks);
  });

  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);

    listElement.prepend(newItem);

    const tasks = getTasksFromDOM();
    saveTasks(tasks);
  });

  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");

    const tasks = getTasksFromDOM();
    saveTasks(tasks);
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach((itemNameElement) => {
    tasks.push(itemNameElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(tasksStorageKey, JSON.stringify(tasks));
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();

  const itemName = inputElement.value.trim();

  if (!itemName) {
    return;
  }

  const newItem = createItem(itemName);
  listElement.prepend(newItem);

  items = getTasksFromDOM();
  saveTasks(items);

  inputElement.value = "";
});

items = loadTasks();

items.forEach((item) => {
  const itemElement = createItem(item);
  listElement.append(itemElement);
});
