const form = document.querySelector("#loginform");

form.addEventListener("submit", function(e){

    e.preventDefault()

    const user = document.querySelector("#username").value;
    const pass = document.querySelector("#password").value;
    const message = document.querySelector("#message");

    if(user === "" || pass ===""){
        message.textContent = "username atau password wajib di isi";
        message.className = "text-red-500 text-center mt-4";

    } else if(user === "admin" && pass === "123"){
        console.log("bener")
        message.textContent = "Login berhasil";
        message.className = "text-green-500 text-center mt-4"

    } else{
        message.textContent = "username atau password salah";
        message.className = "text-red-500 text-center mt-4"

    }
    
});