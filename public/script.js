const submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", async () => {

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message");

    if (!name || !email) {

        message.style.color = "red";

        message.innerText =
            "Please enter Name and Email";

        return;
    }

    try {

        const response = await fetch("/api/users", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email
            })
        });

        const result = await response.json();

        if (result.success) {

            message.style.color = "green";

            message.innerText =
                "User registered successfully";

            document.getElementById("name").value = "";

            document.getElementById("email").value = "";

        } else {

            message.style.color = "red";

            message.innerText = result.message;
        }

    } catch (error) {

        console.error(error);

        message.style.color = "red";

        message.innerText =
            "Application Error";
    }
});