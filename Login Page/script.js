let btn = document.getElementById("btnpass");
let input = document.getElementById("pass");
btn.addEventListener("click",()=>{
    if(btn.innerHTML=="Show"){
        btn.innerHTML = "Hide";
        input.type ="text";
    }else{
        input.type = "password";
        btn.innerHTML = "Show";
    };
});
