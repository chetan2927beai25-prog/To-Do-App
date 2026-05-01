function addTask(event) {
  event.preventDefault();

  var input = document.getElementById("taskInput");
  var taskText = input.value;

  if (taskText == "") {
    alert("Please enter a task");
    return;
  }

  var list = document.getElementById("taskList");

  var li = document.createElement("li");

  li.innerHTML = taskText + 
    ' <input type="checkbox"> ' +
    ' <button onclick="deleteTask(this)">x</button>';

  list.appendChild(li);

  input.value = "";
}

function deleteTask(button) {
  button.parentElement.remove();
}