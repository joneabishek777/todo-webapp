const taskInput = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")
const taskList = document.getElementById("taskList")
const emptyText = document.getElementById("emptyText")

addBtn.addEventListener("click", addTask)
taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask()
})

function addTask() {
    const text = taskInput.value.trim()
    if (text === "") return

    const li = document.createElement("li")

    const leftDiv = document.createElement("div")
    leftDiv.className = "left"

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"

    const span = document.createElement("span")
    span.className = "task-text"
    span.innerText = text

    leftDiv.appendChild(checkbox)
    leftDiv.appendChild(span)

    const status = document.createElement("span")
    status.className = "status"

    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            span.classList.add("completed")
            status.innerText = "Completed"
        } else {
            span.classList.remove("completed")
            status.innerText = ""
        }
    })

    li.appendChild(leftDiv)
    li.appendChild(status)
    taskList.appendChild(li)

    taskInput.value = ""
    emptyText.style.display = "none"
}
