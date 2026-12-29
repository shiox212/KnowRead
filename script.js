const suggestForm = document.getElementById("suggest-form");
const formMessage = document.getElementById("form-message");

if (suggestForm && formMessage) {
    // Clear the previous message when the reader edits the form.
    suggestForm.addEventListener("input", function () {
        formMessage.textContent = "";
        formMessage.className = "form-message";
    });

    // HTML checks required fields and length before this event.
    suggestForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const reader = document.getElementById("reader").value.trim();
        const title = document.getElementById("title").value.trim();
        const author = document.getElementById("author").value.trim();
        const review = document.getElementById("review").value.trim();

        if (reader === "" || title === "" || author === "" || review.length < 10) {
            formMessage.textContent = "Please fill in all fields and write at least 10 characters for your review.";
            formMessage.className = "form-message error";
            return;
        }

        formMessage.textContent = `Thanks for recommending "${title}", ${reader}!`;
        formMessage.className = "form-message success";
        suggestForm.reset();
    });
}
