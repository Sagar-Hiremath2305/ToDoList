let tasks = [];

const addsign = document.querySelector(".addsign");
const tasklist = document.querySelector(".taskadd");
const numbers = document.getElementById("numbers");
const progressBar = document.getElementById("progress");

const changestats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.done).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0; 
    progressBar.value = percent;
    numbers.innerText = `${completed} / ${total}`;
};

const addtask = () => {
    tasklist.innerHTML = "";

    tasks.forEach((task, index) => {
        const listitem = document.createElement("li");

        listitem.innerHTML = `
            <div class="taskItem">
                <div class="task">
                    <input id="check-${index}" type="checkbox" class="checkbox" style="margin:0 20px" ${task.done ? "checked" : ""}/>
                    <span class="texty" style="width:50%; ${task.done ? "text-decoration: line-through;" : ""}">${task.text}</span>
                </div>
                <div class="icons">
                    <img class="editimg" id="edit-${index}" src="editing.png" style="margin:0px 20px"/>
                    <img class="binimg" id="bin-${index}" src="trash.png" style="margin-right:20px"/>
                </div>
            </div>
        `;
        tasklist.append(listitem);
    });

    changestats();
};

// Add
addsign.addEventListener("click", (e) => {
    e.preventDefault();
    const data = document.querySelector(".adding");
    if (data.value.trim()) {
        tasks.push({ text: data.value.trim(), done: false });
        data.value = "";
        addtask();
    }
});

// Add 
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        const data = document.querySelector(".adding");
        if (data.value.trim()) {
            tasks.push({ text: data.value.trim(), done: false });
            data.value = "";
            addtask();
        }
    }
});

// Delete
tasklist.addEventListener("click", (e) => {
    if (e.target.classList.contains("binimg")) {
        let idx = parseInt(e.target.id.split("-")[1]);
        tasks.splice(idx, 1);
        addtask();
    }
});

// Edit
tasklist.addEventListener("click", (e) => {
    if (e.target.classList.contains("editimg")) {
        let idx = parseInt(e.target.id.split("-")[1]);
        const newTask = prompt("Edit task:", tasks[idx].text);
        if (newTask !== null && newTask.trim() !== "") {
            tasks[idx].text = newTask.trim();
            addtask();
        }
    }
});

//  progress
tasklist.addEventListener("click", (e) => {
    if (e.target.classList.contains("checkbox")) {
        let idx = parseInt(e.target.id.split("-")[1]);
        tasks[idx].done = e.target.checked;
        addtask();
    }
});





