function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

const shuffledMemorizationImages = [...memorizationImages];
shuffleArray(shuffledMemorizationImages);

const image = document.getElementById("displayImage");
const timer = document.getElementById("timer");
const imageNumber = document.getElementById("imageNumber");
const progressBar = document.getElementById("progressBar");

let currentImage = 0;
const totalImages = shuffledMemorizationImages.length;

let countdown = null;

function showImage() {

    // Stop any previous timer
    if (countdown !== null) {
        clearInterval(countdown);
    }

    image.src = shuffledMemorizationImages[currentImage];

    imageNumber.textContent =
        `Image ${currentImage + 1} of ${totalImages}`;

    progressBar.style.width =
        ((currentImage + 1) / totalImages) * 100 + "%";

    let timeLeft = 3.0;

    timer.textContent = timeLeft.toFixed(1) + " sec";

    countdown = setInterval(function () {

        timeLeft -= 0.1;

        timer.textContent = Math.max(0, timeLeft).toFixed(1) + " sec";

        if (timeLeft <= 0) {

            clearInterval(countdown);
            countdown = null;

            currentImage++;

            if (currentImage < totalImages) {

                showImage();

            } else {

                window.location.href = "break.html";

            }
        }

    }, 100);
}

showImage();