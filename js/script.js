const displaySection = document.querySelector(".display");
const addBtn = document.getElementById("btn");
const inputValue = document.getElementById("textInput");
const displayAll = document.getElementById("all");
const activeOnly = document.getElementById("active");
const completedOnly = document.getElementById("completed");

let taskArray = [];

addBtn.addEventListener("click", () => {
  const content = inputValue.value;
  if (content === "") {
    alert("Please add your task...");
    return;
  }

  taskArray.push(content);
  console.log(taskArray);
  createNewCard(content);
});

function createNewCard(content) {
  const newCard = document.createElement("div");
  newCard.classList.add("card");

  // add one check list
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.style.cursor = "pointer";

  // checkbox working function
  function checkStatus() {
    let completeCount = 0;
    let activeCount = 0;
    let initialStatus = "active";
    checkbox.addEventListener("click", () => {
      if (checkbox.checked) text.style.textDecoration = "line-through";
      else text.style.textDecoration = "none";
    });
  }

  // add text into card
  const text = document.createElement("p");
  text.textContent = `${content}`;

  // add icon
  const icon = document.createElement("button");
  icon.innerHTML = `<i class="fa-solid fa-delete-left"></i>`;
  // delete item
  function deleteItem() {
    icon.addEventListener("click", () => {
      displaySection.remove(newCard);
    });
  }

  // append child into card
  newCard.appendChild(checkbox);
  newCard.appendChild(text);
  newCard.appendChild(icon);
  displaySection.appendChild(newCard);
  checkStatus();
  deleteItem();
  return newCard;
}
