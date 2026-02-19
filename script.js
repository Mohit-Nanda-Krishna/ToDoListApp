let input = document.getElementById("ibox");
let listContainer = document.getElementById("listcontainer");

let clearall = document.getElementById("clc");
let clconl = document.getElementById("clconly");

function addTask() {
    if(input.value === "") {
        alert("No Task Entered");
    } else {
        let task = input.value;
    let l = document.createElement("li");
    l.textContent = task;
    listContainer.appendChild(l);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    l.appendChild(span);
    } input.value = "";
    saveTask();
    updateButtons();
    
}

listContainer.addEventListener("click" , function(e) {
        if(e.target.tagName === "LI") {
            e.target.classList.toggle("checked");
            saveTask();
        }
        else  if(e.target.tagName === "SPAN") {
            e.target.parentElement.remove();
            saveTask();
            
        }
}, false)

ibox.addEventListener("keydown", function(e) {
    if(e.key === 'Enter') {
        addTask();
    }
})

function saveTask() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function getData() {
    listContainer.innerHTML = localStorage.getItem("data");
}

getData();

function clcall() {
    listContainer.innerHTML = "";
    saveTask();
    updateButtons();
}

function clcchecked() {
    const checkedItems = document.querySelectorAll("li.checked");
    checkedItems.forEach((item) => item.remove());
    saveTask();
    updateButtons();
}

function updateButtons() {
    if (listContainer.children.length === 0) {
        clearall.style.visibility = "hidden";
        clconl.style.visibility = "hidden";
    } else {
       clearall.style.visibility = "visible";
        clconl.style.visibility = "visible";
    }
}

updateButtons();


