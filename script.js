let time = 25 * 60;
let interval;

function startTimer() {

  clearInterval(interval);

  interval = setInterval(function () {

    let minutes = Math.floor(time / 60);

    let seconds = time % 60;

    if (seconds < 10) {
      seconds = "0" + seconds;
    }

    document.getElementById("timer").innerHTML =
      minutes + ":" + seconds;

    if (time > 0) {
      time--;
    }

    else {
      clearInterval(interval);

      alert("Time finished");
    }

  }, 1000);
}

function resetTimer() {

  clearInterval(interval);

  time = 25 * 60;

  document.getElementById("timer").innerHTML =
    "25:00";
}

function addTask() {

  let input =
    document.getElementById("taskInput");

  let task =
    input.value;

  if (task == "") {

    alert("Please enter a task");

    return;
  }

  let li =
    document.createElement("li");

  li.innerHTML = task;

  li.onclick = function () {

    li.classList.toggle("done");

    updateTasks();
  };

  document
    .getElementById("taskList")
    .appendChild(li);

  input.value = "";

  updateTasks();
}

function updateTasks() {

  let allTasks =
    document.querySelectorAll("li");

  let doneTasks =
    document.querySelectorAll(".done");

  document.getElementById("doneText").innerHTML =
    "Completed Tasks: " + doneTasks.length;
}