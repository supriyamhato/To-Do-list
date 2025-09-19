let input = document.querySelector(".input");
let submitBtm = document.querySelector(".submit-btn");
let allTask = document.querySelector(".add-allTask");

function AddTask(){
    

    if(input.value  !== ""){
    console.log(input.value);
    let li = document.createElement("li")
    li.textContent = input.value;
    allTask.appendChild(li);
    input.value = "";
    
    
    let deleteBtn =document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", ()=>{
        li.remove()
    })
 li.appendChild(deleteBtn);






    let completeBtn = document.createElement("button");
    completeBtn.textContent = "complete";
    li.appendChild(completeBtn);
    completeBtn.addEventListener("click" ,() =>{
        li.classList.toggle('extra')
    })
}
}

submitBtm.addEventListener("click", AddTask)
input.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        AddTask();
    }
})
