
const board = document.getElementById("board");
const colors = ["#fff3a6", "#c9f7d5", "#ffd6e0", "#d6eaff"];

document.getElementById("addNote").addEventListener("click", function() {
    let note = document.createElement("div");
    let del = document.createElement("button");

    note.className = "note";
    note.contentEditable = true;
    note.textContent = "Write your note here";

    note.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    note.style.left = Math.random() * 250 + "px";
    note.style.top = Math.random() * 200 + 100 + "px";
    note.style.transform =
        `rotate(${Math.random() * 6 - 3}deg)`;

    del.textContent = "X";
    del.addEventListener("click", () => note.remove());

    note.appendChild(del);
    board.appendChild(note);

    let offsetX, offsetY;

    note.addEventListener("mousedown", function(e) {
        if (e.target === del) return;

        offsetX = e.clientX - note.offsetLeft;
        offsetY = e.clientY - note.offsetTop;

        function move(e) {
            note.style.left = e.clientX - offsetX + "px";
            note.style.top = e.clientY - offsetY + "px";
        }

        function stop() {
            document.removeEventListener("mousemove", move);
            document.removeEventListener("mouseup", stop);
        }

        document.addEventListener("mousemove", move);
        document.addEventListener("mouseup", stop);
    });
});
