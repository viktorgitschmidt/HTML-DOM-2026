//Core Variables

let count = 0;
let increasePerClick = 500;
const winningScore = 10000;



//references

const text = document.getElementById('text');
const button = document.getElementById('button0');
const resetButton = document.getElementById('buttonReset');




//Events

button.addEventListener('click', () => {
  changeText ();
  increaseNumber(increasePerClick);
  updateNumber();
  scoreCheck();
  // code runs here
})

resetButton.addEventListener('click', () => {
resetGame ();
updateNumber();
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

function resetGame () {
  count = 0;
}

button.addEventListener('click', () => {
  changeText ();
})

text.innerText = "Heyyyyy";
text.style.color = "green";



// Player wins when score is at 10,000 or more DONE
// Page says "You win!" DONE
// Winning score can be easily configured in code (core variable) DONE
// Reset button on page DONE
// Clicking button reset score to zero DONE

