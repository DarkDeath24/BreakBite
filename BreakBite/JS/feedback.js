document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const canteen = document.getElementById("canteen").value;

    document.getElementById("message").textContent =
        "Thank you, " + name + "! Your feedback for " +
        canteen + " has been submitted.";

    document.getElementById("feedbackForm").reset();
});
