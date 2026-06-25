
document
.getElementById(
"loginForm"
)
.addEventListener(
"submit",
function(e){

e.preventDefault();

let username =
document.getElementById(
"username"
).value;

let password =
document.getElementById(
"password"
).value;

/* Demo Login */

if(

username === "admin"

&&

password === "123456"

){

localStorage.setItem(
"isLoggedIn",
"true"
);

window.location.href =
"index.html";

}

else{

alert(
"Invalid Credentials"
);

}

}
);