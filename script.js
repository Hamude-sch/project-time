let tijd = 0;

let timer;

const scherm = document.getElementById("timer");

function startTimer() {

  if (timer) return;

  document.getElementById("startButton").innerText = "Hervatten";

  timer = setInterval(function () {

    tijd++;

    let uren = Math.floor(tijd / 3600);
    let minuten = Math.floor((tijd % 3600) / 60);
    let seconden = tijd % 60;

    scherm.innerText =
      String(uren).padStart(2, "0") + ":" +
      String(minuten).padStart(2, "0") + ":" +
      String(seconden).padStart(2, "0");

  }, 1000);

}

function stopTimer() {
 
  clearInterval(timer);
  timer = null;

}

function resetTimer() {

  document.getElementById("startButton").innerText = "Start";

  clearInterval(timer);

  tijd = 0;
  timer = null;

  scherm.innerText = "00:00:00";

}