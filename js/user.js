let userInfo = document.querySelector ("#user_info")
let user = document.querySelector ("#user")
let links = document.querySelector (".links")

if (localStorage.getItem("username")){
    links.remove()
    userInfo.style.display ="flex"
    user.innerHTML = "Hello " + localStorage.getItem("username")
}

let logOutBtn = document.querySelector(".log_out")
logOutBtn.addEventListener("click", function (){
    localStorage.clear();
    setTimeout(() => {
        window.location = "login.html";
    } , 1500)
})