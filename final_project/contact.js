let con = document.getElementById("contact");
let lookfor = document.getElementById("con");
let popup = document.getElementById("popup");
let form = document.getElementById("conform");
let mess = document.getElementById("message");
con.addEventListener("click", function() {
    popup.style.display = "block";
});
lookfor.addEventListener("click", function() {
    popup.style.display = "none";
    mess.textContent = "";
});
form.addEventListener("submit", function(event) {
    event.preventDefault();
    mess.textContent = "Thank you, for the comment!";
    form.reset();
});