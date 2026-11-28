const mustbtn = document.getElementById("mustbtn");
const dropdown = document.getElementById("dropdown");
mustbtn.addEventListener("click", function(){
    dropdown.classList.toggle("show");
});

// WHATSAPP DIRECT MESSAGE
const whatsappForm = document.querySelector("#whatsappForm");

whatsappForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;

    const phoneNumber = "2347014069061";

    const whatsappMessage = 
        `Hello Ayobami!

Name: ${name}
Email: ${email}

Message: ${message}`;

    const whatsappURL = 
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
});


const parents = document.getElementById("parents");
parents.addEventListener("click", function(){
    parents.classList.toggle("show");
});


// the cancel aspect

// const cancel_btn = document.querySelector(".cancel-btn");

// if (cancel_btn) {
//     cancel_btn.addEventListener("click", function(event) {
//         event.preventDefault();
//         event.stopPropagation();

//         dropdown.classList.remove("show");
//     });
// }
