const inputs = document.querySelectorAll('.inputs');
const loginInputs = document.querySelectorAll('.loginInputs');


const input1 = document.getElementById('input1');
const input2 = document.getElementById('input2');
const input3 = document.getElementById('input3');
const signupButton = document.getElementById('signupButton');

const inputEmail = document.getElementById('inputEmail');
const inputPassword = document.getElementById('inputPassword');
const loginButton = document.getElementById('loginButton');
const name1 = document.getElementById('input-name');

const messageName = document.getElementById('messageName');
const messageEmail = document.getElementById('messageEmail');
const messagePassword = document.getElementById('messagePassword');

const messageEmailLogin = document.getElementById('messageEmailLogin');
const messagePasswordLogin = document.getElementById('messagePasswordLogin');



console.log(inputEmail);
console.log(inputPassword);

if (input1) {
  input1.classList.add('input1');
  input2.classList.add('input2');
  input3.classList.add('input3');

  signupButton.disabled = true;

  if (signupButton.disabled) {
    signupButton.classList.add('commencer-disabled');
  }

  inputs.forEach(input => {
    input.addEventListener('input', function () {
      if (input1.value.length > 2 && input2.value.length >= 7 && input3.value.length >= 6) {
        signupButton.disabled = false;
        signupButton.classList.remove('commencer-disabled');
        signupButton.classList.add('active');

      } else {
        signupButton.classList.remove('active');
        signupButton.classList.add('commencer-disabled');
      }
      localStorage.setItem('name', input.value);
      console.log(localStorage.getItem('name'));
    })

  });


  signupButton.addEventListener('click', () => {
    fetch('http://localhost:3000/signUp', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        username: input1.value,
        email: input2.value,
        password: input3.value
      })
    })
      .then(res => res.json())
      .then(data => {
        messageName.textContent = data.message;
        messageName.className = 'messageNameEmailPassword';

        messageEmail.textContent = data.messageEmail;
        messageEmail.className = 'messageNameEmailPassword';

        messagePassword.textContent = data.messagePassword;
        messagePassword.className = 'messageNameEmailPassword';
      
        if(data.success) {
          window.location.href ='/Reading2.html'
        }

      });
  })






} else {
  inputEmail.classList.add('inputEmail');
  inputPassword.classList.add('inputPassword');
  loginButton.disabled = true;

  if (loginButton.disabled) {
    loginButton.classList.add('commencer-disabled');
  }

  loginInputs.forEach(input => {
    input.addEventListener('input', function () {
      if (inputEmail.value.length >= 7 && inputPassword.value.length >= 6) {
        loginButton.disabled = false;
        loginButton.classList.remove('commencer-disabled');
        loginButton.classList.add('active');

      } else {
        loginButton.classList.remove('active');
        loginButton.classList.add('commencer-disabled');
      }
    })
  });

  loginButton.addEventListener('click', () => {
    fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        email: inputEmail.value,
        password: inputPassword.value
      })
    })
      .then(res => res.json())
      .then(data => {
        messageEmailLogin.textContent = data.messageEmail;
        messageEmailLogin.className = 'messageNameEmailPassword';

        messagePasswordLogin.textContent = data.messagePassword;
        messagePasswordLogin.className = 'messageNameEmailPassword';

        if (data.successAccess) {
          console.log(data.successAccess);
          window.location.href = '/Reading2.html'
          console.log('done');
        } else {
          console.log('error');
        }
      })



  })
}







