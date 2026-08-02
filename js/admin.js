document.getElementById("exportBtn").addEventListener("click", exportData);

async function exportData() {

    try {

        const snapshot = await db.collection("participants").get();

        if (snapshot.empty) {

            alert("No participant data found.");

            return;

        }

        let csv =
"ParticipantID,Age,Gender,CompletedAt,Category,SubCategory,ImageType,Image,Response,Correct,ReactionTime(ms),Timestamp\n";

        snapshot.forEach(function(doc) {

            const participant = doc.data();

            const responses = participant.responses || [];

            responses.forEach(function(item) {

                csv += `"${participant.participantID}","${participant.age}","${participant.gender}","${participant.completedAt}","${item.category}","${item.subCategory}","${item.imageType}","${item.image}","${item.response}","${item.correct}","${item.reactionTime}","${item.timestamp}"\n`;

            });

        });

        const blob = new Blob([csv], {
            type: "text/csv"
        });

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;

        a.download = "All_Participants_Data.csv";

        a.click();

        URL.revokeObjectURL(url);

        alert("All participant data exported successfully!");

    }
    catch (error) {

        console.error(error);

        alert("Error exporting data.");

    }

}