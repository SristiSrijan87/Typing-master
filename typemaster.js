
const wordsArr=[
 "function","variable","constant","callback","promise","async","await",
 "react","redux","component","context","eventloop","algorithm","database",
 "frontend","backend","compiler","debugger","runtime","network"
];

const startBtn=document.getElementById("startBtn");
const landing=document.querySelector(".landing");
const box=document.querySelector(".box");
const wordsEl=document.querySelector(".words");
const timerEl=document.querySelector(".timer");
const screen=document.querySelector(".screen");
const resultText=document.querySelector(".result-text");
let time=20;
let timerStarted=false;
let wordIndex=0;
let charIndex=0;
let correct=0;
let typed=0;


startBtn.onclick=()=>{
  landing.style.display="none";
  box.style.display="block";
  generateWords();
};


function generateWords(){
  for(let i=0;i<30;i++){
    const word=wordsArr[Math.floor(Math.random()*wordsArr.length)];
    const span=document.createElement("span");
    span.innerHTML=word.split("").map(l=>`<span>${l}</span>`).join("");
    wordsEl.appendChild(span);
    wordsEl.append(" ");
  }
  highlightCursor();
}

function highlightCursor(){
  document.querySelectorAll(".active").forEach(e=>e.classList.remove("active"));
  const word=wordsEl.children[wordIndex];
  if(!word) return;
  const char=word.children[charIndex];
  if(char) char.classList.add("active");
}


function startTimer(){
  if(timerStarted) return;
  timerStarted=true;

  const id=setInterval(()=>{
    time--;
    timerEl.innerText=time;
    if(time===0){
      clearInterval(id);
      showResult();
    }
  },1000);
}
document.addEventListener("keydown",(e)=>{
  if(box.style.display==="none") return;
  startTimer();

  const word=wordsEl.children[wordIndex];
  if(!word) return;
  const chars=word.children;
  const current=chars[charIndex];

  if(e.key.length===1){
    typed++;
    if(current && e.key===current.innerText){
      current.style.color="#00ff9c";
      correct++;
    }else if(current){
      current.style.color="#ff4d6d";
    }
    charIndex++;
  }

  if(e.key===" "){
    wordIndex++;
    charIndex=0;
  }

  if(e.key==="Backspace" && charIndex>0){
    charIndex--;
    chars[charIndex].style.color="#9fb3c8";
  }

  highlightCursor();
});


function showResult(){
  screen.style.display="block";
  const wpm=Math.round((correct/5)*(60/20));
  const accuracy=Math.round((correct/typed)*100);

  resultText.innerHTML=`
    WPM: ${wpm}<br>
    Accuracy: ${accuracy}%<br><br>
    <button onclick="location.reload()">Restart</button>
  `;
}