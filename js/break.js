let seconds = 5;

const countdown = document.getElementById("countdown");

const timer = setInterval(() => {

    seconds--;

    countdown.textContent = seconds;

    if(seconds <= 0){

        clearInterval(timer);

        window.location.href = "recognition.html";

    }

},1000);