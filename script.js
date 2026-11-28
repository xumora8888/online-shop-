// Joriy yilni avtomatik chiqarish

document.getElementById("year").textContent =
    new Date().getFullYear();


// Bog'lanish formasini boshqarish

const form = document.getElementById("contact-form");

const status = document.getElementById("form-status");

form.addEventListener("submit", function(event) {

    // Sahifa qayta yuklanishining oldini olish
    event.preventDefault();

    // Xabar chiqarish
    status.textContent =
        "Forma tayyor. EmailJS ulansa, xabar yuboriladi.";

});