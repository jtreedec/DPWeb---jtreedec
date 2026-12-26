
const list = document.getElementById("ft_list");
const newButton = document.getElementById("newButton");

// Save tasks in cookie
function saveTasks() {
    const tasks = [];

    for (let i = 0; i < list.children.length; i++) {
        tasks.push(list.children[i].textContent);
    }

    document.cookie = "tasks=" + encodeURIComponent(JSON.stringify(tasks)) +
        "; max-age=31536000; path=/";
}

// Add a new task
function addTask(text) {
    const task = document.createElement("div");
    task.textContent = text;

    task.addEventListener("click", function() {
        if (confirm("Do you want to delete this task?")) {
            task.remove();
            saveTasks();
        }
    });

    list.prepend(task);
    saveTasks();
}

// Load tasks from cookie
function loadTasks() {
    const cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        if (cookies[i].startsWith("tasks=")) {
            const tasks = JSON.parse(
                decodeURIComponent(cookies[i].substring(6))
            );

            for (let j = tasks.length - 1; j >= 0; j--) {
                addTask(tasks[j]);
            }
            break;
        }
    }
}

// Click New button
newButton.addEventListener("click", function() {
    const text = prompt("Enter a new task:");

    if (text !== null && text.trim() !== "") {
        addTask(text.trim());
    }
});

loadTasks();
