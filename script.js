const loginBtn=document.getElementById('loginBtn');
const registerBtn=document.getElementById('registerBtn');

const loginForm=document.getElementById('loginForm');
const registerForm=document.getElementById('registerForm');

function showRegister(){

  loginForm.classList.remove('active-form');
  registerForm.classList.add('active-form');

  loginBtn.classList.remove('active');
  registerBtn.classList.add('active');
}

function showLogin(){

  registerForm.classList.remove('active-form');
  loginForm.classList.add('active-form');

  registerBtn.classList.remove('active');
  loginBtn.classList.add('active');
}

registerBtn.addEventListener('click',showRegister);
loginBtn.addEventListener('click',showLogin);

function togglePassword(id){

  const field=document.getElementById(id);

  if(field.type==='password'){
    field.type='text';
  }else{
    field.type='password';
  }
}

document.getElementById('registerForm').addEventListener('submit',function(e){

  e.preventDefault();

  const password=document.getElementById('password').value;
  const confirmPassword=document.getElementById('confirmPassword').value;

  if(password.length<6){
    alert('Password must contain at least 6 characters');
    return;
  }

  if(password!==confirmPassword){
    alert('Passwords do not match');
    return;
  }

  alert('Registration Successful!');
});

document.getElementById('loginForm').addEventListener('submit',function(e){

  e.preventDefault();
  alert('Login Successful!');
});
