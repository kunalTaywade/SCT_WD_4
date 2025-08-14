function addTask() {
    let taskInput = document.getElementById("taskInput");
    let dateTimeInput = document.getElementById("taskDateTime");
    let taskText = taskInput.value.trim();
    let dateTime = dateTimeInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    let taskSpan = document.createElement("span");
    taskSpan.textContent = `${taskText} (${dateTime || "No date"})`;

    let btnContainer = document.createElement("div");
    btnContainer.classList.add("task-buttons");

    let completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.classList.add("complete-btn");
    completeBtn.onclick = () => taskSpan.classList.toggle("completed");

    let editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => {
        let newTask = prompt("Edit task:", taskText);
        if (newTask) {
            taskText = newTask;
            taskSpan.textContent = `${taskText} (${dateTime || "No date"})`;
        }
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => li.remove();

    btnContainer.appendChild(completeBtn);
    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(taskSpan);
    li.appendChild(btnContainer);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
    dateTimeInput.value = "";
}
