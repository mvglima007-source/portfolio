const taskInput = document.getElementById("taskInput")
const addTaskBtn = document.getElementById("addTaskBtn")
const taskList = document.getElementById("taskList")

const localKey = "tasks";

function saveTask(task) {
    const currentList = localStorage.getItem(localKey)

    localStorage.setItem(localKey, JSON.stringify([...(currentList ? JSON.parse(currentList) : []), task]))
}


function updateCheckStatus(status, id) {
    const currentList = localStorage.getItem(localKey)
    const listArray = currentList ? JSON.parse(currentList) : [];

    const toUpdate = listArray.find(val => val.id === id)
    if (toUpdate) {
        toUpdate.checked = status;
    }
    localStorage.setItem(localKey, JSON.stringify(listArray))
}

function insertHtmlTask(text, checked, id) {


    const li = document.createElement("li");
    // li.textContent = inputValue;
    // taskList.appendChild(li)
    taskList.insertBefore(li, taskList.querySelector("li"))

    const div = document.createElement("div")
    div.style.display = "flex";

    li.appendChild(div)

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.classList.add("caixa")
    checkbox.checked = checked;
    checkbox.addEventListener("change", () => {
        updateCheckStatus(checkbox.checked, id)
    })

    const span = document.createElement("span")
    span.textContent = text

    div.appendChild(checkbox)
    div.appendChild(span)

    const button = document.createElement("button");
    button.textContent = "X"
    li.appendChild(button)

    button.addEventListener("click", () => {
        li.remove()
        const currentList = localStorage.getItem(localKey)
        const listArray = currentList ? JSON.parse(currentList) : [];

        const indexToRemove = listArray.findIndex(val => val.id === id)
        if (indexToRemove !== -1) {
            listArray.splice(indexToRemove, 1)
        }
        localStorage.setItem(localKey, JSON.stringify(listArray))
    })

    taskInput.value = ""
}

document.addEventListener("DOMContentLoaded", () => {
    const currentList = localStorage.getItem(localKey);
    if (currentList) {
        JSON.parse(currentList).forEach((val) => insertHtmlTask(val.text, val.checked, val.id))
    }
})


function adicionar() {
    const inputValue = taskInput.value.trim()

    if (inputValue === "") {
        alert("Adicione uma Tarefa")
        return
    }

    const id = (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function")
        ? crypto.randomUUID()
        : `tarefa-${Date.now()}-${Math.random().toString(36).slice(2)}`

    insertHtmlTask(inputValue, false, id)

    saveTask({ text: inputValue, checked: false, id })
}

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") adicionar()
})

addTaskBtn.addEventListener("click", adicionar)