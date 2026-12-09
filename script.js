
// Welcome Message
window.onload = function () {
    alert("Welcome to AAA College of Engineering and Technology!");
};

// Contact Form Validation
document.querySelector("form").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.querySelector('input[type="text"]').value;
    let email = document.querySelector('input[type="email"]').value;
    let message = document.querySelector("textarea").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all the fields!");
    }
    else {
        alert("Thank you " + name + "! Your message has been submitted successfully.");
        this.reset();
    }

});

// Clear Button Confirmation
document.querySelector('input[type="reset"]').addEventListener("click", function(event) {

    let confirmClear = confirm("Do you want to clear all the details?");

    if (confirmClear === false) {
        event.preventDefault();
    }

});
