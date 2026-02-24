document.addEventListener('DOMContentLoaded', function () {

    let inputText = document.getElementById('inputText');
    let btn = document.getElementById('btn');
    let taskcontain = document.getElementById('taskcontain');
    let allTasks = [];

    // Load saved tasks from local storage
    let storeTasks = localStorage.getItem("task");
    if (storeTasks) {
        allTasks = JSON.parse(storeTasks);
    }
    render();

    function licreate(taskObj, index) {

        let li = document.createElement("li");
        li.textContent = taskObj.task;
        taskcontain.appendChild(li);
        li.classList.add("head2");

        let del = document.createElement("button");
        del.textContent = "Remove";
        li.appendChild(del);
        del.classList.add("head");

        let edit=document.createElement("button");
        edit.textContent="Edit";
        li.appendChild(edit);
        edit.classList.add("head");


        // delete task
        del.addEventListener('click', function () {
            allTasks.splice(index, 1);
            localStorage.setItem("task", JSON.stringify(allTasks));
            render();
        });
        
        //edit task
        edit.addEventListener('click',function(){
           let newTask=prompt("edit your task",taskObj.task);

           if(newTask.trim()===""){
            alert("task cannot be empty");
            return;
           }
           taskObj.task=newTask;
           allTasks[index].task=newTask.trim();
           localStorage.setItem("task",JSON.stringify(allTasks));
           console.log(allTasks);
           render();
        });

    }

    function render() {
        taskcontain.innerHTML = "";
        allTasks.forEach(function (taskObj, index) {
            licreate(taskObj, index);
        });
    }

    btn.addEventListener('click', function () {

        let task = inputText.value;

        if (task.trim() === "") {
            alert("You have to write something");
            return;
        }

        let objectTask = {
            task: task,
            isComplete: false
        };

        allTasks.push(objectTask);
        localStorage.setItem("task", JSON.stringify(allTasks));// used to store task in localstorage and tranfrom from array to string(key-value)

        inputText.value = "";
        render();
    });

});