// Sends the contact form in the background and shows the result on the page.
// Without JavaScript the form still works: it posts to Web3Forms and shows their confirmation page.
const form = document.querySelector(".contact-form");

if (form) {
    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type=submit]");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        button.disabled = true;
        status.textContent = "Sending…";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message);
            form.reset();
            status.textContent = "Thanks! Your message was sent.";
        } catch {
            status.textContent = "Sorry, the message didn’t send. Please try again, or reach me on LinkedIn.";
        } finally {
            button.disabled = false;
        }
    });
}
