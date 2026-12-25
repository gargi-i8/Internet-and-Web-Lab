
let tasks = [];
let filter = "all";

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");

// Display tasks
function render() {
    list.innerHTML = "";

    let filtered = tasks.filter(task => {
        if (filter === "active") return !task.done;
        if (filter === "done") return task.done;
        return true;
    });

    filtered.forEach(task => {
        let li = document.createElement("li");
        let checkbox = document.createElement("input");
        let span = document.createElement("span");
        let del = document.createElement("button");

        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        span.textContent = task.text;
        del.textContent = "X";

        if (task.done) li.classList.add("completed");

        li.append(checkbox, span, del);
        li.dataset.id = task.id;
        list.appendChild(li);
    });

    counter.textContent =
        tasks.filter(task => !task.done).length + " tasks left";
}

// Add task
form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (input.value.trim() === "") return;

    tasks.push({
        id: Date.now(),
        text: input.value.trim(),
        done: false
    });

    input.value = "";
    render();
});

// Complete or delete using event delegation
list.addEventListener("click", function(e) {
    let li = e.target.closest("li");
    if (!li) return;

    let id = Number(li.dataset.id);
    let task = tasks.find(t => t.id === id);

    if (e.target.type === "checkbox") {
        task.done = e.target.checked;
    }

    if (e.target.tagName === "BUTTON") {
        tasks = tasks.filter(t => t.id !== id);
    }

    render();
});

// Filters
document.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", function() {
        filter = btn.dataset.filter;

        document.querySelectorAll("[data-filter]")
            .forEach(b => b.classList.remove("active-filter"));

        btn.classList.add("active-filter");
        render();
    });
});

// Clear completed tasks
document.getElementById("clear").addEventListener("click", function() {
    tasks = tasks.filter(task => !task.done);
    render();
});

render();
