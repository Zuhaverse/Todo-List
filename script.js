
const btn = document.getElementById("button-addon2");

btn.addEventListener('click', ()=>{
    const taskinput = document.getElementById("task-input").value;

    if (taskinput.trim() !== "") {
    const li = document.createElement("li");
    const inp = document.createElement("input");
    const remove = document.createElement("button");
    const span = document.createElement("span");

    span.textContent = taskinput;
    span.style.color="#3f3f3fff"

    remove.className = "btn btn-outline-danger";
    remove.textContent = "Remove";
    remove.style.border ="none" ;




    inp.className = "form-check-input";
    inp.type = "checkbox";
    li.className = "list-group-item";
    li.style.backgroundColor = "#ffffffff";
    li.style.border = "1px solid #fdb21b"

    li.appendChild(inp);
    li.appendChild(span);
    li.appendChild(remove);

    document.getElementById("task").appendChild(li);
    document.getElementById("task-input").value = "";

    inp.addEventListener('click', ()=>{
        if(inp.checked === true){
span.style.textDecoration = "line-through";
        span.style.color = "grey";
        }
        else {
        span.style.textDecoration = "none";
        span.style.color = "#3f3f3fff";
    }
       
    })
    
    remove.addEventListener('click', ()=>{
        li.remove();
    })
    }
})