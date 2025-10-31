function changeTheme() {
    document.body.classList.toggle("dark");
}
let themeButton = document.getElementById("themeButton");
themeButton.addEventListener("click", changeTheme);


function GetTouch() {
    let name = prompt("What is your name?");
    let email = prompt("What is your email address?");
    if (name && email) {
        alert("Thank you for reaching us, " + name +
            "! We'll be in touch at " + email +
            ". Meanwhile, explore our catalog to shape your style.");
    } else {
        alert("Please enter both your name and email.");
    }
}
let touchButton = document.getElementById("contactButton");
touchButton.addEventListener("click", GetTouch);