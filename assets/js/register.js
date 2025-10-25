const form = document.querySelector("#register-form");
let name = document.getElementById("name");
let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirm_pass = document.getElementById("confirm-password");
form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (password.value === confirm_pass.value) {
        localStorage.setItem("name", name.value);
        localStorage.setItem("username", username.value);
        localStorage.setItem("email", email.value);
        localStorage.setItem("password", password.value);
        alert("Đăng kí thành công");
    } else {
        alert("Mật khẩu không khớp!");
    }
});
