let entre = document.getElementById("task");
let validate = document.querySelector(".add-task");

let all_task = document.querySelector("#taskList");

validate.addEventListener("click",(even)=>{
    if(entre.value.trim()){
        let one_task=document.createElement("li");
        one_task.textContent=entre.value;
        all_task.append(one_task)
        entre.value="";
        let deleteBoutton=document.createElement("button");
        deleteBoutton.textContent="supprimer"
        deleteBoutton.setAttribute("class","delete");
        one_task.append(deleteBoutton)

        deleteBoutton.addEventListener("click",()=>{
            all_task.removeChild(one_task);
        })
    }
})




