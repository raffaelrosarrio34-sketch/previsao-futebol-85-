
function postTask() {
  const taskInput = document.getElementById('taskInput');
  const taskText = taskInput.value.trim();
  if (taskText) {
    const newTask = document.createElement('li');
    newTask.innerHTML = `<strong>✔️ ${taskText}</strong> – Pagamento: definir`;
    document.getElementById('tasks').appendChild(newTask);
    taskInput.value = '';
  }
}
