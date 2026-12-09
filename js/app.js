//Core Variables

let count = 0;
let increasePerClick = 500;
const winningScore = 10000;

let entries = []; // array


//references

const text = document.getElementById('text');
const button = document.getElementById('button0');
const resetButton = document.getElementById('buttonReset');

const textInput = document.getElementById('textInput');
const warning = document.getElementById('warning');
const saveButton = document.getElementById('saveButton');


//Events


saveButton.addEventListener('click', () => {
  // We want to save the input somewhere
  storeInput();
  showInput();
})

button.addEventListener('click', () => {
  changeText ();
  increaseNumber(increasePerClick);
  updateNumber();
  scoreCheck();
  changeColor();
  // code runs here
})

resetButton.addEventListener('click', () => {
resetGame ();
updateNumber();
})

button.addEventListener('mouseover', () => {
  console.log ("mouseover");
})

textInput.addEventListener('focusout', () => {
 console.log (checkInput(textInput.value));
 if (!checkInput(textInput.value)) {
   warning.innerText = 'Invalid';
 } else {
   warning.innerText = "!";
 }

});

function checkInput (personnummer){
  return personnummer.length === 10 || personnummer.length === 12;



}

//Functions

function increaseNumber(increment) {
  count+= increment;
}
function updateNumber() {
  text.innerText = count.toString();
}

function changeText () {
  button.innerText = "Ouch!";
}

function scoreCheck (){
  if (count >= winningScore) {
    text.innerText = "You win!" ;
    button.disabled = true;
  }
}

function resetGame () {
  count = 0;
  button.disabled = false;
  button.innerText = "Click ME";
}

function changeColor (){
  if (count <= 2499) {
    text.style.color = "black";
  }
  else if (count <= 4999) {
    text.style.color = "yellow";
  }
  else if (count <= 7499) {
    text.style.color = "orange";
  }
  else if (count === 10000) {
    text.style.color = "green";
  }
}

function storeInput(){
  entries.push(textInput.value);

}

function showInput(){
  entries.forEach((element) => {
    console.log(element);
  })
}

button.addEventListener('click', () => {
  changeText ();
})

text.innerText = "Heyyyyy";
text.style.color = "black";



// Player wins when score is at 10,000 or more DONE
// Page says "You win!" DONE
// Winning score can be easily configured in code (core variable) DONE
// Reset button on page DONE
// Clicking button reset score to zero DONE
// 0 - 2499: black DONE
// 2500 - 4999 yellow DONE
// 5000 - 7499 orange DONE
// 7500 - 9999 red DONE
// 10000 (you win) green DONE
// Button disabled true and false DONE
// Manage textInput info
