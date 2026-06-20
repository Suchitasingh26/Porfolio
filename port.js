//selecting heading

let st1 = document.getElementById("heading");
st1.style.color = "white";


//selecting Resume Button

let res = document.getElementById("res");
res.addEventListener("click", function() {
    window.open("resume.pdf", "_blank");
});

let contactBtn = document.getElementById("contactBtn");

let  info = document.getElementById("info");

contactBtn.addEventListener("click", function(){
    info.innerText = "Email:suchitas2612@gmaail.com";
});
