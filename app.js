const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addBtn = document.querySelector(".btn-1");

let editItem = null;

listContainer.addEventListener("click", deleteButton);

    function addTask() {
        if (inputBox.value === "") {
                // alert('You must write something')
            document.getElementById("error").innerHTML = "You must write something!";
        } else {
                // Update existing task
        if(editItem){
            editItem.firstChild.data = inputBox.value;
            editItem = null; 
            document.getElementById("success").innerHTML = "Task edited successfully";
        } else {
                // Create new task
            let li = document.createElement("li");
            li.innerHTML = inputBox.value;
            listContainer.appendChild(li);

            let deleteTask = document.createElement("button");
            deleteTask.className = "btn-2";
            deleteTask.appendChild(document.createTextNode("Delete"));


            let editTask = document.createElement("button");
            editTask.className = "btn-3";
            editTask.appendChild(document.createTextNode("Edit"));

            li.appendChild(deleteTask);
            li.appendChild(editTask);
        }

            document.getElementById("error").innerHTML = "";
            inputBox.value = "";
            saveData();
        }
}
               // DELETE BUTTON
    function deleteButton(e) {
        e.preventDefault();
        if (e.target.classList.contains("btn-2")) {
            let li = e.target.parentNode;
            listContainer.removeChild(li);
            document.getElementById("success").innerHTML = "Task deleted successfully!";
            saveData()
        }
        
                // EDIT BUTTON
        if (e.target.classList.contains('btn-3')){
                // Load text into the inputbox after updating existing task
            inputBox.value = e.target.parentNode.firstChild.textContent; 
            editItem = e.target.parentNode;
        }


}
        // TO SAVE DATA AFTER REFRESHING THE PAGE
    function saveData() {
        localStorage.setItem("data", listContainer.innerHTML);
}