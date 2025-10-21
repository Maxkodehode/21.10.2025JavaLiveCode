//dom variables
const input = document.getElementById("input-field");
const button = document.getElementById("add-button");
const listContainer = document.getElementById("list-container");
let list = localStorage.getItem("list")
  ? JSON.parse(localStorage.getItem("list"))
  : [];
//function

function saveList() {
  localStorage.setItem("list", JSON.stringify(list));
}

function removeFromList(text) {
  list.splice(list.indexOf(text), 1);
  saveList();
}

//adds to list
function addToList(text) {
  list.push(text);
  saveList();
}
// creates node and attach to dom
function createNode(text) {
  let node = document.createElement("li");
  node.textContent = text;
  listContainer.appendChild(node);
  node.addEventListener("click", () => {
    removeFromList(text);
    renderList();
  });
}

//loop list and renders to dom
function renderList() {
  cleanList();
  for (let index = 0; index < list.length; index++) createNode(list[index]);
}

//removes active child-components
function cleanList() {
  while (listContainer.lastChild) {
    listContainer.removeChild(listContainer.lastChild);
  }
}
//listens for click at add-button
button.addEventListener("click", () => {
  if (input.value.trim() !== "") addToList(input.value);
  renderList();
  input.value = "";
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    if (input.value.trim() !== "") addToList(input.value);
    renderList();
    input.value = "";
  }
});

renderList();
