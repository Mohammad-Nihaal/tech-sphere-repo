const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const responseBox = document.getElementById("response");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name.length < 3){
        responseBox.innerHTML =
        "❌ Name must be at least 3 characters";
        return;
    }

    if(!email.includes("@")){
        responseBox.innerHTML =
        "❌ Enter a valid email";
        return;
    }

    if(message.length < 10){
        responseBox.innerHTML =
        "❌ Message must contain at least 10 characters";
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = "Sending...";

    try{

        const response = await fetch(
            "http://localhost:8081/api/contact",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    name,
                    email,
                    message
                })
            }
        );

        const result = await response.text();

        responseBox.innerHTML =
        "✅ " + result;

        form.reset();

    }catch(error){

        responseBox.innerHTML =
        "❌ Unable to connect to Spring Boot server";

        console.error(error);
    }

    submitBtn.disabled = false;
    submitBtn.innerText = "Send Message";
});