

const input = document.getElementById('inpuut');
const input2 = document.getElementById('input2');
const input3 = document.getElementById('input3');
const commencer = document.getElementById('commencer');
const name1 = document.getElementById('input-name');

 
input.classList.add('input');
input2.classList.add('input2');
input3.classList.add('input3');
commencer.disabled = true;
if(commencer.disabled) {
 commencer.classList.add('commencer-disabled');
}
input.addEventListener('input', function() {
    if(input.value.length >= 2) {
      commencer.disabled = false;
      commencer.classList.remove('commencer-disabled');
      commencer.classList.add('active');
      
      
    } else {
      name1.textContent =``;
      commencer.classList.remove('active');
      commencer.classList.add('commencer-disabled');
    }
    localStorage.setItem('name', input.value);
    console.log(localStorage.getItem('name'));
  }) 

  commencer.addEventListener('click', () => {
    if (commencer.classList.contains('active')) {
     
      window.location.href = 'Reading2.html';
    }
  }) 




  
 

