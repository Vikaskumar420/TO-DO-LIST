function addTask(){
    const newTask = document.createElement('li');
    const taskList = document.getElementById('taskList');
    taskList.appendChild(newTask);
    const li = document.getElementsByTagName('li');
    newTask.textContent = document.getElementById('input').value;
    document.getElementById('input').value = "";
    deleteTask(newTask);
}

const button = document.getElementById('btn');
button.addEventListener("click", addTask);

function deleteTask(newTask){
    const deleteBtn= document.createElement('button');
    deleteBtn.textContent="Delete";
    newTask.appendChild(deleteBtn);
    deleteBtn.onclick=function(){
        newTask.remove();
    }
}