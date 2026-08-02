function shuffleArray(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];

    }

}

// Get Main Category
function getImageCategory(imagePath) {

    const parts = imagePath.split("/");

    return parts[2];

}

// Get Sub Category
function getImageSubCategory(imagePath) {

    const parts = imagePath.split("/");

    if (parts[2] === "Humans") {

        return parts[3];

    }

    if (parts[2] === "Cows") {

        return parts[3];

    }

    return "-";

}

// Check whether image is OLD or NEW
function getImageType(imagePath) {

    if (memorizationImages.includes(imagePath.replace("recognition", "memorization"))) {

        return "OLD";

    }

    return "NEW";

}

// Check whether participant response is correct
function isCorrectResponse(imageType, response) {

    if (imageType === "OLD" && response === "YES") {

        return "TRUE";

    }

    if (imageType === "NEW" && response === "NO") {

        return "TRUE";

    }

    return "FALSE";

}

// Shuffle recognition images
const shuffledRecognitionImages = [...recognitionImages];
shuffleArray(shuffledRecognitionImages);

let currentImage = 0;
const totalImages = shuffledRecognitionImages.length;
let imageStartTime = 0;

const responses = [];

const participantData =
    JSON.parse(localStorage.getItem("participantData"));

const image = document.getElementById("recognitionImage");
console.log(image);
const counter = document.getElementById("imageCounter");
const progressBar = document.getElementById("progressBar");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

function showImage() {

    console.log("Current Image:", currentImage);
    console.log("Image Path:", shuffledRecognitionImages[currentImage]);

    image.src = shuffledRecognitionImages[currentImage];

    imageStartTime = Date.now();

    counter.textContent =
        `Image ${currentImage + 1} of ${totalImages}`;

    progressBar.style.width =
        ((currentImage + 1) / totalImages) * 100 + "%";

}

function nextImage(answer) {

    const imagePath = shuffledRecognitionImages[currentImage];

    const imageType = getImageType(imagePath);

    const reactionTime = Date.now() - imageStartTime;

    responses.push({

        participantID: participantData.participantID,

        age: participantData.age,

        gender: participantData.gender,

        category: getImageCategory(imagePath),

        subCategory: getImageSubCategory(imagePath),

        imageType: imageType,

        image: imagePath,

        response: answer,

        correct: isCorrectResponse(imageType, answer),

        reactionTime: reactionTime,

        timestamp: new Date().toLocaleString()

    });

    currentImage++;

    if (currentImage < totalImages) {

        showImage();

    }
    else {

        finishRecognition();

    }

}

function finishRecognition() {

    // Create CSV
    let csv =
    "ParticipantID,Age,Gender,Category,SubCategory,ImageType,Image,Response,Correct,ReactionTime(ms),Timestamp\n";

    responses.forEach(function(item){

        csv += `"${item.participantID}","${item.age}","${item.gender}","${item.category}","${item.subCategory}","${item.imageType}","${item.image}","${item.response}","${item.correct}","${item.reactionTime}","${item.timestamp}"\n`;

    });

    // Save to Firebase
    db.collection("participants").add({

        participantID: participantData.participantID,
        age: participantData.age,
        gender: participantData.gender,
        completedAt: new Date().toLocaleString(),
        responses: responses

    })
    .then(function () {

        console.log("Responses saved to Firebase");

        // Download CSV
        const blob = new Blob([csv], {
            type: "text/csv"
        });

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;
        a.download = "Recognition_Responses.csv";
        a.click();

        URL.revokeObjectURL(url);

        alert("Recognition Phase Completed!");

        window.location.href = "thankyou.html";

    })
    .catch(function (error) {

        console.error("Error saving responses:", error);

        alert("Error saving data to Firebase.");

    });

}

yesBtn.addEventListener("click", function () {

    nextImage("YES");

});

noBtn.addEventListener("click", function () {

    nextImage("NO");

});

showImage();