const highlightBtn = document.querySelector("#highlight-btn");
const firstPick = document.querySelector (".pick-list li");
const countText = document.querySelector("#click-count");

const noteBtn = document.querySelector ("#note-btn");
const noteBox = document.querySelector("#scene-note");

let clicks = 0;

if (highlightBtn && firstPick && countText) {
    highlightBtn.addEventListener("click", function () {
        console.log ("highlight clicked", firstPick, countText);
        firstPick.classList.toggle("highlight-pick");
        clicks += 1;
        countText.textContent = clicks;
        });

}

if (noteBtn && noteBox) {
    noteBtn.addEventListener("click", function () {
        if (noteBox.hidden) {
            noteBox.hidden = false;
            noteBtn.textContent = "Hide Note";
        } else {
            noteBox.hidden = true;
            noteBtn.textContent = "Show Note";
        }
    });
}
