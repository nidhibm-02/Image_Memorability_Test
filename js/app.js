function startTest() {

    const participant = document.getElementById("participant").value.trim();
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;

    if (participant === "" || age === "" || gender === "") {

        alert("Please fill all the details.");

        return;

    }

    const participantData = {

        participantID: participant,
        age: age,
        gender: gender

    };

    localStorage.setItem(
        "participantData",
        JSON.stringify(participantData)
    );

    window.location.href = "instructions.html";

}