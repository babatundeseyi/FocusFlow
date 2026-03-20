// Pop-up click event for unavailable features

let heroBtn = document.querySelector('.hero__button');
let popUpContainer = document.querySelector('#pop-up__container');
let linkPopUp1 = document.querySelector('.link__pop-up1');
let linkPopUp2 = document.querySelector('.link__pop-up2');

heroBtn.addEventListener('click', function(){

    popUpContainer.style.display = 'block';

});

linkPopUp1.addEventListener('click', function(e){

    if(e.target === linkPopUp1) {
        e.preventDefault();
        popUpContainer.style.display = 'block';
    }
    

});

linkPopUp2.addEventListener('click', function(e){

    if(e.target === linkPopUp2) {
        e.preventDefault();
        popUpContainer.style.display = 'block';
    }
    

});

window.addEventListener('click', function(e){

    if(e.target === popUpContainer) {
        popUpContainer.style.display = 'none';
    }

});

// Email function for when input is null
const form = document.querySelector('.Subscribe__form');
const subscribeInput = document.querySelector('.Subscribe__input');

if (form) {
  form.addEventListener('submit', function (e) {
    if (!subscribeInput || !subscribeInput.value.trim()) {
      e.preventDefault();
      alert('Enter an email address');
    }
    // if not empty, allow normal form submit (no preventDefault)
  });
}