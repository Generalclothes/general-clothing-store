// GENERAL Clothing JavaScript

document.addEventListener("DOMContentLoaded", () => {
    console.log("GENERAL Clothing website loaded!");

    const buttons = document.querySelectorAll(".buy");

    buttons.forEach(button => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            alert("🛍️ Product added to cart! (Shopping cart will be connected soon.)");
        });
    });
});