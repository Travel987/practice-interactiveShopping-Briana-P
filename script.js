console.log("JS is connected");
const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const shoppingList = document.getElementById("shoppingList");

itemInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addButton.click();
  }
});

addButton.addEventListener("click", () => {
  const itemText = itemInput.value.trim();

  if (itemText === "") return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  const editButton = document.createElement("button");
  const removeButton = document.createElement("button");

  span.textContent = itemText;
  editButton.textContent = "Edit";
  removeButton.textContent = "Remove";

  li.appendChild(span);
  li.appendChild(editButton);
  li.appendChild(removeButton);

  shoppingList.appendChild(li);

  removeButton.addEventListener("click", () => {
  li.remove();
});

editButton.addEventListener("click", () => {
  if (editButton.textContent === "Edit") {
    // --- switch to edit mode ---
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = span.textContent;

    li.insertBefore(editInput, span);
    li.removeChild(span);

    editButton.textContent = "Save";
  } else {
    // --- switch to view mode ---
    const editInput = li.querySelector("input");
    span.textContent = editInput.value;

    li.insertBefore(span, editInput);
    li.removeChild(editInput);

    editButton.textContent = "Edit";
  }
});

  itemInput.value = "";
});