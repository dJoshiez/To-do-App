let searchInp = document.getElementById("searchInp");
let addInp = document.getElementById("addInp");
let addBtn = document.getElementById("addBtn");
let mainContainer = document.querySelector(".container");
let todoContainer = document.querySelector(".todos");
let completedTodos = document.querySelector(".completed-container");
let lastDateText = document.getElementById("lastDateText");
let editTodo = null

function addNewTodo() {

    if (editTodo !== null) {
        let spanToUpdate = editTodo.querySelector("span");
        spanToUpdate.innerText = addInp.value;
        editTodo = null;
        addInp.value = "";
        addBtn.innerText = "Add"
        return;
    }

    let li = document.createElement("li");
    li.classList.add("todo-item")
    li.style.marginBottom = "10px";
    li.style.listStyle = "none"

    let checkBox = document.createElement("input");
    checkBox.classList.add("deleteBox");
    checkBox.type = "checkbox"
    checkBox.style.height = "20px"
    checkBox.style.width = "20px"

    let todoText = document.createTextNode(addInp.value);
    if (addInp.value.trim() === "") return;

    let span = document.createElement("span");
    span.innerText = addInp.value

    let editBtn = document.createElement("button");
    editBtn.classList.add("editBtn");
    editBtn.innerText = "Edit"

    li.appendChild(checkBox);
    li.appendChild(span);
    li.appendChild(editBtn);
    todoContainer.appendChild(li);
    addInp.value = ""

    saveTodo();

    checkBox.addEventListener("change", function () {

        if (checkBox.checked) {

            span.style.textDecoration = "line-through";
            todoContainer.removeChild(li);

            let deleteBtn = document.createElement("button");
            deleteBtn.classList.add("deleteBtn");
            deleteBtn.innerText = "Delete"
            deleteBtn.style.marginLeft = "10px"

            li.removeChild(editBtn);
            li.appendChild(deleteBtn);
            completedTodos.appendChild(li);

            deleteBtn.addEventListener("click", function () {
                completedTodos.removeChild(li)
                saveTodo();
            });

        }

        saveTodo();

    });

    editBtn.addEventListener("click", function () {
        editTodo = li
        let spanText = li.querySelector("span").innerText
        addInp.value = spanText
        addBtn.innerText = "Update"
        saveTodo()
    });

};

function showDate() {
    let currentDate = new Date();
    let formattedDate = currentDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });

    lastDateText.innerText = "Last added on: " + formattedDate;
    todoContainer.appendChild(lastDateText);
}

showDate()

function saveTodo() {

    let todos = []

    document.querySelectorAll(".todos li span").forEach(span => {
        todos.push({ text: span.innerText, completed: false });
    });

    document.querySelectorAll(".completed-container li span").forEach(span => {
        todos.push({ text: span.innerText, completed: true });
    })

    localStorage.setItem("todos", JSON.stringify(todos));

}

function loadTodo() {

    let savedTodos = JSON.parse(localStorage.getItem("todos") || "[]");

    savedTodos.forEach(todo => {
        addInp.value = todo.text
        addNewTodo();

        if (todo.completed) {
            let lastLi = todoContainer.lastElementChild
            let checkBox = lastLi.querySelector("input[type='checkbox']")
            checkBox.checked = true
            checkBox.dispatchEvent(new Event("change"));
        };

    });

    addInp.value = ""

}

function searchTodo() {

    let mainLi = todoContainer.querySelectorAll("li");
    let filter = searchInp.value.toUpperCase();

    for (let i = 0; i < mainLi.length; i++) {

        let span = mainLi[i].querySelector("span")
        if (!span) continue;

        let mainText = span.innerText || span.textContent

        if (mainText.toUpperCase().indexOf(filter) > -1) {
            mainLi[i].style.display = ""
        } else {
            mainLi[i].style.display = "none"
        }
    }
}

// searchInp.addEventListener('input', function () {
//     let real = searchInp.value
//     console.log(real)
// });


addBtn.addEventListener("click", addNewTodo);
window.addEventListener("load", loadTodo);
searchInp.addEventListener("input", searchTodo);