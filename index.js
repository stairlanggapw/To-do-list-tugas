let taks = [];

function render() {
    let html = "";

    taks.forEach(function (task, index) {
        html += `
            <li>
                <span class="${task.done ? 'done' : ''}">
                    ${task.text}
                </span>

                <button onclick="toggle(${index})">
                    ${task.done ? "✅" : "⬜"}
                </button>

                <button onclick="hapus(${index})">
                    Hapus
                </button>
            </li>
        `;
    });

    document.getElementById("taskList").innerHTML = html;
}

document.getElementById("addTask").addEventListener("click", function () {
    let input = document.getElementById("taskInput");
    let error = document.getElementById("error");

    if (input.value.trim() === "") {
        error.innerText = "Tugas tidak boleh kosong";
        return;
    }

    taks.push({
        text: input.value,
        done: false
    });

    input.value = "";
    error.innerText = "";

    render();
});

function toggle(index) {
    taks[index].done = !taks[index].done;
    render();
}

function hapus(index) {
    taks.splice(index, 1);
    render();
}

render();