
//references

const text = document.getElementById('text');
const button = document.getElementById('button0');


//Core Variables

let count = 0;
let increasePerClick = 500;
const winningScore = 10000;



//Events

button.addEventListener('click', () => {
  changeText ();
  increaseNumber(increasePerClick);
  updateNumber();
  scoreCheck();
  // code runs here
})

button.addEventListener('mouseover', () => {
  console.log ("mouseover");
})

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
  }
}

button.addEventListener('click', () => {
  changeText ();
})

text.innerText = "Heyyyyy";
text.style.color = "green";

// Player wins when score is at 10,000 or more check
// Page says "You win!" check
// Winning score can be easily configured in code (core variable) check
