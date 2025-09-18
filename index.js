


let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count

}

function save() {
    let theNumbers = count + " - "
    saveEl.textContent += theNumbers
    countEl.textContent = 0
    count = 0
}






