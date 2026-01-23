let form = document.querySelector("form");
let nameInp = document.getElementById("name");
let email = document.getElementById("email");
let password = document.getElementById("password");
let h2=document.querySelector("h2");


const added = (ets) => {
  ets.preventDefault();
    let isValid=true;
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const nameError = nameInp.parentElement.querySelector(".error");
  nameError.style.display = "none";

  if (nameInp.value.trim()=== "") {
    nameError.textContent = "username not matched with character";
    nameError.style.display = "block";
    isValid=false;
  }
 const emailError = email.parentElement.querySelector(".error");
  emailError.style.display = "none";
  if (!emailPattern.test(email.value)) {
    emailError.textContent = "email  is not matched with character";
    emailError.style.display = "block";
    isValid=false;
  }
const passwordError = password.parentElement.querySelector(".error");
  passwordError.style.display = "none";

  if (!passwordRegex.test(password.value)) {
    passwordError.textContent = "password  is not matched with character";
    passwordError.style.display = "block";
    isValid=false;
  }
  let icon='<i class="fa-solid fa-circle-xmark"></i>';
  if(isValid){
h2.textContent="form is correct";
form.reset();
  }
  else{
    h2.innerHTML="details is incorrect"+icon;
  }
  
};

form.addEventListener("submit", added);
