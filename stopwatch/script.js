

let startBtn=document.querySelector(".startBtn");
let stopBtn=document.querySelector(".stopBtn");
let resetBtn=document.querySelector(".resetBtn");
let lapBtn=document.querySelector(".lapBtn");
let displayTime=document.querySelector(".displayTime");
let lapValue=document.querySelector(".lapValue");
let list =document.getElementById("myList");

let startTime=0;
let timerId=null;
let elapsedTime =0;
let lap=[];
let previousLapTime = 0;


function formatTime(elapsedMs){
    const minutes=String(Math.floor(elapsedMs/60000)).padStart(2,"0");
    const seconds=String(Math.floor((elapsedMs % 60000)/1000)).padStart(2,"0");
    const centiseconds=String(Math.floor((elapsedMs % 1000)/10)).padStart(2,"0");
    return `${minutes}:${seconds}:${centiseconds}`;
}

function renderTime(elapsedMs){
    const currentTime=Date.now()-startTime;
    const totalTime=currentTime+elapsedTime;
    displayTime.textContent =formatTime(totalTime);
}

startBtn.addEventListener("click",()=>{
    if(timerId!==null) return ;
    startTime=Date.now();
    timerId=setInterval(()=>{
        renderTime();
    },10)
});


stopBtn.addEventListener("click",()=>{
    if(timerId===null) return;
    elapsedTime=elapsedTime+Date.now()-startTime;
    clearInterval(timerId);
    timerId=null;
    displayTime.textContent =formatTime(elapsedTime);
})

resetBtn.addEventListener("click",()=>{
    clearInterval(timerId);
    timerId=null;
    lap = [];
    startTime=0;
    elapsedTime=0;
    displayTime.textContent=formatTime(0);
    list.replaceChildren();

})

lapBtn.addEventListener("click",()=>{
    if (timerId === null) return;
    const currentTime=Date.now()-startTime;
    const totalTime=currentTime+elapsedTime;
    const lapDuration=totalTime-previousLapTime;
    previousLapTime=totalTime;
    lap.push(lapDuration);
    const li=document.createElement('li');
    li.textContent=formatTime(lapDuration);
    list.appendChild(li);


})






