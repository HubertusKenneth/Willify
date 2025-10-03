function validateForm() {
  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let password = document.getElementById("password");
  let confirmPassword = document.getElementById("confirm-password");
  let age = document.getElementById("age");
  let gender = document.getElementById("gender");
  let agreement = document.getElementById("agreement");

  let nameval = document.getElementById("name").value;
  let emailval = document.getElementById("email").value;
  let passwordval = document.getElementById("password").value;
  let confirmPasswordval = document.getElementById("confirm-password").value;
  let ageval = document.getElementById("age").value;
  let genderval = document.getElementById("gender").value;

  let valid = true;

  if (nameval === "") {
    setError(name, "Name must be filled in");
    valid = false;
  } else if (nameval.length < 3) {
    setError(name, "Name must be at least 3 characters");
    valid = false;
  } else {
    setSuccess(name);
  }

  if (!emailval.endsWith("@gmail.com")) {
    setError(email, "Email must end with @gmail.com");
    valid = false;
  } else {
    setSuccess(email);
  }

  if (!alphanumeric(passwordval)) {
    setError(password, "Password must be alphanumeric");
    valid = false;
  } else if (passwordval.length < 6) {
    setError(password, "password must be at least 6 characters");
  } else {
    setSuccess(password);
  }

  if (passwordval !== confirmPasswordval || confirmPasswordval === "") {
    setError(confirmPassword, "Passwords do not match");
    valid = false;
  } else {
    setSuccess(confirmPassword);
  }

  if (isNaN(ageval) || ageval < 1) {
    setError(age, "Please enter a valid age");
    valid = false;
  } else {
    setSuccess(age);
  }

  if (genderval === "") {
    setError(gender, "Please select a gender");
    valid = false;
  } else {
    setSuccess(gender);
  }

  if (!agreement.checked) {
    setErrorCheck(agreement, "You must agree to the terms and conditions");
    valid = false;
  } else {
    setSuccessCheck(agreement);
  }

  if (valid) {
    alert("Your account has been successfully registered");
  }

  return valid;
}

function alphanumeric(password) {
  let isAlpha = false;
  let isNumeric = false;
  for (let i = 0; i < password.length; i++) {
    if (isNaN(password[i])) {
      isAlpha = true;
    } else {
      isNumeric = true;
    }
  }

  return isAlpha && isNumeric;
}

function setError(input, message) {
  const inputControl = input.parentElement;
  const errorDisplay = inputControl.querySelector(".error-message");

  errorDisplay.innerHTML = message;
  inputControl.classList.remove("success");
  inputControl.classList.add("error");
}

function setSuccess(input) {
  const inputControl = input.parentElement;
  const errorDisplay = inputControl.querySelector(".error-message");

  errorDisplay.innerHTML = "";
  inputControl.classList.remove("error");
  inputControl.classList.add("success");
}

function setErrorCheck(input, message) {
  const inputControl = input.parentElement.parentElement;
  const errorDisplay = inputControl.querySelector(".error-message");

  errorDisplay.innerHTML = message;
  inputControl.classList.remove("success");
  inputControl.classList.add("error");
}

function setSuccessCheck(input) {
  const inputControl = input.parentElement.parentElement;
  const errorDisplay = inputControl.querySelector(".error-message");

  errorDisplay.innerHTML = "";
  inputControl.classList.remove("error");
  inputControl.classList.add("success");
}
