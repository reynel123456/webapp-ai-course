function showMessage() {
    const name = document.getElementById("nameInput").value;
    const message = document.getElementById("message");

    if (name.trim() === "") {
        message.textContent = "Please enter your name.";
    } else {
        message.textContent = "Welcome, " + name + "!";
    }
}