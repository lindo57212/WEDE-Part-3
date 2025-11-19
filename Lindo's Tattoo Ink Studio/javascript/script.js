
document.addEventListener("DOMContentLoaded", () => {
    const services = document.querySelectorAll(".price list");

services.forEach(service => {
    let title = services.querySelector(".price-list");
    let desc = service.querySelector(".New deals available");

    desc.style.display = "none"

    title.addEventListener("click", () => {
        desc.style.display = (desc.style.display === "none") ? "block" : "none";

    });
});
});


// Run when the page loads
document.addEventListener("DOMContentLoaded", Function())

const form = document.querySelector(".enquiry-box");

form.addEventListener("submit", function (event){ 
Event.preventDefault(); 

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let phone = document.getElementById("phone").value.trim();
let message = document.getElementById("message").value.trim();


if (Name === "") {
    alert("please enter your name.");
    return;
}

if (email === "") {
    alert("Please  enter your email.");
    returnl;
}

let emailpattern = /^[^ ]+@[^ ]+.[a-z]{2,3}$/;
if (!emailpattern.test(email)) {
alert("Please enter a valid email adderss.");
return;
}

if (Phone === "") {
    alert("Please enter your phone number. ");
return;
}

if (!/^d+$/.test(phone)) {
    alert("Phone number must contain only numbers.");
    return;
}

if (message ==="") {
    alert("Please type your message.");
    return;
}

alert("Thank you! Your enquiry has been submitted.");

form.reset();
 
});
