function startTest() {

    const participant = document.getElementById("participant").value.trim();
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;

    console.log("Participant:", participant);
    console.log("Age:", age);
    console.log("Gender:", gender);

    if (participant === "" || age === "" || gender === "") {

        alert("Please fill all the details.");
        return;

    }

    const participantData = {

        participantID: participant,
        age: age,
        gender: gender

    };

    console.log("Saving:", participantData);

    localStorage.setItem(
        "participantData",
        JSON.stringify(participantData)
    );

    console.log("Stored:", localStorage.getItem("participantData"));

    window.location.href = "instructions.html";

}