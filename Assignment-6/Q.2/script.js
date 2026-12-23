function addTask(){
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if(task===""){
        alert("Please enter a task!");
        return;
    }
    let li=document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type="checkbox";

    let span=document.createElement("span");
    span.textContent=task;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent="🗑";
    deleteBtn.className="delete";

    checkbox.onchange=function(){
        if(checkbox.checked){
            li.classList.add("completed");
        }
        else{
            li.classList.remove("completed");
        }
        updateCount();
    };
    deleteBtn.onclick = function(){
        li.remove();
        updateCount();
    };
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value="";

    updateCount();

}


function updateCount(){
    let total=document.querySelectorAll("#taskList li").length;

    let completed=document.querySelectorAll(
        "#taskList .completed"
    ).length;

    document.getElementById("total").textContent=total;
    document.getElementById("completed").textContent=completed;
}
