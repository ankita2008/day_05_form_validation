const firstname = document.querySelector("#firstname")
const lastname = document.querySelector("#lastname")
const email = document.querySelector("#email")
const password = document.querySelector("#password")
const confirmPassword = document.querySelector("#confirmPassword")

const errFirstname = document.querySelector("#errFirstname")
const errLastname = document.querySelector("#errLastname")
const errEmail = document.querySelector("#errEmail")
const errPassword = document.querySelector("#errPassword")
const errConfirmPassword = document.querySelector("#errConfirmPassword")

const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    let validate = true;
    ClearErrors();
    ClearStyles();

    if(firstname.value == ""){
        setError(firstname, errFirstname, 'Firstname is Required');
        validate = false;
    } else if(firstname.value.length < 5){
        setError(firstname, errFirstname, 'Min 5 Characters');
        validate = false;
    } else {
        setSuccess(firstname);
    }

    if(lastname.value == ""){
        setError(lastname, errLastname, 'Lastname is Required');
        validate = false;
    } else {
        setSuccess(lastname);
    }

    if(email.value == ""){
        setError(email, errEmail, 'Email is Required');
        validate = false;
    } else {
        let pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(!pattern.test(email.value)){
            setError(email, errEmail, 'Invalid Email');
            validate = false;
        } else {
            setSuccess(email);
        }
    }

    if(password.value == ""){
        setError(password, errPassword, 'Password is Required');
        validate = false;
    } else {
        const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
        if(!strongRegex.test(password.value)){
            setError(password, errPassword, 'Weak Password');
            validate = false;
        } else {
            setSuccess(password);
        }
    }

    if(confirmPassword.value == ""){
        setError(confirmPassword, errConfirmPassword, 'Confirm Password Required');
        validate = false;
    } else if(confirmPassword.value !== password.value){
        setError(confirmPassword, errConfirmPassword, 'Passwords do not match');
        validate = false;
    } else {
        setSuccess(confirmPassword);
    }

    if(validate){
        alert("Form Submitted Successfully 🎉");
            form.reset(); 
    }
});

function setError(input, errorElement, message){
    errorElement.innerHTML = message;
    input.classList.add("error");
    input.classList.remove("success");
}

function setSuccess(input){
    input.classList.add("success");
    input.classList.remove("error");
}

function ClearErrors() {
    document.querySelectorAll(".errors").forEach(item => item.innerHTML = "");
}

function ClearStyles(){
    document.querySelectorAll("input").forEach(input => {
        input.classList.remove("error", "success");
    });
}