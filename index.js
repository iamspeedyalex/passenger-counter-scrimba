let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
}

function decrement() {
    count += -1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}

// add reset button
function reset() {
    // Optional: Ask for confirmation
    if (confirm("Are you sure you want to reset everything?")) {
        count = 0;
        countEl.textContent = count;
        saveEl.textContent = "Previous entries: ";
    }
}