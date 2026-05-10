
let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach((cell,index)=>{
cell.addEventListener("click",()=>cellClick(cell,index));
});

function cellClick(cell,index){

if(cell.textContent !== "" || !gameActive) return;

cell.textContent = currentPlayer;

checkWinner();

currentPlayer = currentPlayer === "X" ? "O" : "X";

if(gameActive){
statusText.textContent = `Player ${currentPlayer} Turn`;
}

}

function checkWinner(){

for(let pattern of winPatterns){

let a = cells[pattern[0]].textContent;
let b = cells[pattern[1]].textContent;
let c = cells[pattern[2]].textContent;

if(a && a === b && b === c){

cells[pattern[0]].classList.add("winner");
cells[pattern[1]].classList.add("winner");
cells[pattern[2]].classList.add("winner");

statusText.textContent = `Player ${a} Wins! 🎉`;

gameActive = false;
return;

}

}

let draw = [...cells].every(cell => cell.textContent !== "");

if(draw){
statusText.textContent = "It's a Draw!";
gameActive = false;
}

}

function restartGame(){

cells.forEach(cell=>{
cell.textContent="";
cell.classList.remove("winner");
});

currentPlayer = "X";
gameActive = true;
statusText.textContent = "Player X Turn";

}
