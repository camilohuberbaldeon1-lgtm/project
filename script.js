const messageButton = document.getElementById("message-button");
const backgroundColor = document.getElementById("background-color");
const nameForm = document.querySelector("form");
const nameInput = document.getElementById("name");
const nameError = document.getElementById("name-error");

messageButton.addEventListener("click", () => {
    messageButton.textContent = messageButton.textContent === "Click to change this text"
        ? "You clicked the button!"
        : "Click to change this text";
});

backgroundColor.addEventListener("change", () => {
    document.body.style.backgroundColor = backgroundColor.value;
});

nameForm.addEventListener("submit", (event) => {
    if (!nameInput.value.trim()) {
        event.preventDefault();
        nameInput.setAttribute("aria-invalid", "true");
        nameError.hidden = false;
        nameInput.focus();
        return;
    }

    nameInput.removeAttribute("aria-invalid");
    nameError.hidden = true;
});

nameInput.addEventListener("input", () => {
    if (nameInput.value.trim()) {
        nameInput.removeAttribute("aria-invalid");
        nameError.hidden = true;
    }
});
