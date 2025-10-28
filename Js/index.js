var sec_regist = document.getElementById("regist") ; 
var sec_login = document.getElementById("login") ; 
var sec_home = document.getElementById("home") ; 
var nameInput = document.getElementById("name") ; 
var emailInput = document.getElementById("email") ;
var passInput = document.getElementById("password") ; 
var email2Input = document.getElementById("email2") ;
var pass2Input  = document.getElementById("password2") ;
var sign_up = document.querySelector(".sign-up-btn button")
var sign_in = document.querySelector(".sign-in a") 
var login = document.querySelector(".login a")
var success = document.querySelector(".success")
var fail = document.querySelector(".fail")
var log_out = document.querySelector(".log-out button")
var welcomeuser = document.querySelector(".welcomeMsg span") 
var email = document.querySelector(".email")
var login_msg =document.querySelector(".login-msg")

var personal_data = []
if (localStorage.getItem("Data") !==null ) {
  personal_data = JSON.parse(localStorage.getItem("Data"))
}

sign_up.addEventListener('click', function() {
  addData()
}
)
sign_in.addEventListener("click", function (e) {
  e.preventDefault();
  sec_regist.classList.add("d-none");
  sec_login.classList.remove("d-none");
});


login.addEventListener("click", function (e) {
  e.preventDefault();
  sec_login.classList.add("d-none");
  sec_home.classList.remove("d-none");
});

log_out.addEventListener("click", function(e) {
  e.preventDefault()
  sec_home.classList.add("d-none")
  sec_regist.classList.remove("d-none")
}
)


function addData () {
  if (unfilledInput()== false) {
    return ;
  }
  if (checkEmail()== false) {
    return ;
  }

  var user = {
    name : nameInput.value ,
    password : passInput.value ,
    email : emailInput.value ,

  }
  personal_data.push(user)
  success.innerHTML = `<span class ="text-success">Success</span>`
  localStorage.setItem("Data",JSON.stringify(personal_data))
   
}

function unfilledInput () {
  if (nameInput.value == ""
    || emailInput.value==""
    ||passInput.value==""
  ) {
    fail.innerHTML = `<span class ="text-danger">All inputs required</span>`
    return  false ;
  }
}

function checkEmail () {
  for ( var i = 0 ; i < personal_data.length ; i++) {
    if (emailInput.value == personal_data[i].email) {
      email.innerHTML = ` <span class ="text-danger">Email already exists</span> `
      return false ;
    }
  }
}

function welcomeUser (i) {
  welcomeuser.innerHTML = `<span>${personal_data[i].name}</span>`
}

function ckeckInputs () {
  var ckeckdata = {
    email2 : email2Input.value ,
    password2 : pass2Input.value ,
  }
     if(ckeckdata.email2 == "" ||
        ckeckdata.password2 == "" ) {
        login_msg.innerHTML = `
                 <span class="text-danger m-3">All inputs is required</span>
            ` 
            return ;
        }
    for (let i = 0; i < users.length; i++) {
        if(ckeckdata.email2 == personal_data[i].email &&
            ckeckdata.password2 == personal_data[i].password
        ) {
            sec_regist.classList.add("d-none");
            sec_home.classList.remove("d-none");
            clear();
            display(i);
            return;
        }
        
    }
    login_msg.innerHTML = `
                 <span class="text-danger">incorrect email or password</span>
            `
}

function clearInputs() {
  nameInput.value = "";
  emailInput.value = "";
  passInput.value = "";
  email2Input.value = "";
  pass2Input.value = "";
}

