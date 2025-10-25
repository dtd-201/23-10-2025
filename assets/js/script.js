const form = document.querySelector("#contactForm");
const email = document.querySelector("input[type = text]");
const password = document.querySelector("input[type = password]");
let savedEmail = localStorage.getItem("email");
console.log(savedEmail)
let savePassword = localStorage.getItem("password");
console.log(savePassword);
form.addEventListener("submit", function (e) {
    e.preventDefault();
    // dưới đây kiểm tra user khi chưa có dữ liệu trong local storage
    // if(email.value === "admin" && password.value ==="123456"){
    //     window.location.href = "qlsv.html";
    // } else {
    //     alert("email hoặc mật khẩu ko chính xác");
    // }

    // đây là cách kiểm tra user khi đã có dữ liệu trong local storage
    console.log(email.value);
    console.log(password.value);
    if(email.value === savedEmail && password.value ===savePassword){
        setTimeout(()=>{
            window.location.href = "qlsv.html";
        }, 1000);
    } else {
        // alert("Tài khoản hoặc mật khẩu ko chính xác!");
    }
});