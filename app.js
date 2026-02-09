const readline = require("readline");
const fs = require("fs");

const FILE_PATH = "tasks.json";

let tasks = [];
if (fs.existsSync(FILE_PATH)) {
  tasks = JSON.parse(fs.readFileSync(FILE_PATH, "utf8"));
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.log("\n=== TO-DO LIST ===");
  console.log("1. View Tasks");
  console.log("2. Add Task");
  console.log("3. Delete Task");
  console.log("4. Exit");
  rl.question("Choose an option: ", (option) => {
    switch (option) {
      case "1":
        viewTasks();
        break;
      case "2":
        addTask();
        break;
      case "3":
        deleteTask();
        break;
      case "4":
        rl.close();
        1;
        console.log("Goodbye!");
        break;
      default:
        console.log("Invalid option. Try again.");
        showMenu();
    }
  });
}

function viewTasks() {
  console.log("\nYour Tasks:");
  if (tasks.length === 0) {
    console.log("No tasks yet!");
  } else {
    tasks.forEach((task, index) => {
      console.log(`${index + 1}. ${task}`);
    });
  }
  showMenu();
}

function addTask() {
  rl.question("Enter a new task: ", (task) => {
    if (task.trim() === "") {
      console.log("Task cannot be empty.");
    } else {
      tasks.push(task.trim());
      saveTasks();
      console.log("Task added!");
    }
    showMenu();
  });
}

function deleteTask() {
  if (tasks.length === 0) {
    console.log("No tasks to delete.");
    return showMenu();
  }
  viewTasks();
  rl.question("Enter the number of the task to delete: ", (num) => {
    const index = parseInt(num) - 1;
    if (index >= 0 && index < tasks.length) {
      console.log(`🗑️  Deleted: ${tasks[index]}`);
      tasks.splice(index, 1);
      saveTasks();
    } else {
      console.log("Invalid task number.");
    }
    showMenu();
  });
}

function saveTasks() {
  fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
}

showMenu();
