
//references

const text = document.getElementById('text');
const button = document.getElementById('button0');


//Core Variables

let count = 0;




//Events

button.addEventListener('click', () => {
  changeText ();
  increaseNumber();
  updateNumber();
  // code runs here
})

button.addEventListener('mouseover', () => {
  console.log ("mouseover");
})

//Functions

function increaseNumber() {
  count++;
}
function updateNumber() {
  text.innerText = count.toString();
}

function changeText () {
  button.innerText = "Ouch!";
}

button.addEventListener('click', () => {
  changeText ();
})

text.innerText = "Heyyyyy";
text.style.color = "green";

