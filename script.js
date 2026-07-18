let title = document.getElementById("pageTitle");
let taskInput = document.getElementById("taskInput"); 
let addBtn = document.getElementById("addBtn");
let message = document.getElementById("message"); 
let taskCount = document.getElementById("taskCounter");
let taskList = document.getElementById("taskList");

let count = 0;

addBtn.addEventListener("click", function() {
    let taskText = taskInput.value.trim();
    
    if (taskText === "") {
        message.textContent = "please Enter New Task";
        return;
    }

    let list = document.createElement("li"); 
    let taskSpan = document.createElement("span"); 
    taskSpan.textContent = taskText;

    let noteInput = document.createElement("input"); 
    noteInput.type = "text";
    noteInput.placeholder = "Add a note"; 

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    list.appendChild(taskSpan);
    list.appendChild(noteInput);
    list.appendChild(deleteBtn);
    taskList.appendChild(list);
console.log(message)
console.log(taskCount)
console.log(taskList)
    message.textContent = "Task Added Successfully";
    count++;
    taskCount.textContent = count; 
    taskInput.value = ""; 

    deleteBtn.addEventListener("click", function() {
        list.remove(); 
        count--; 
        taskCount.textContent = count; 
        message.textContent = "Task Deleted";
    });
});