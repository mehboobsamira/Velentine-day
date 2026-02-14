const app = document.getElementById("app");

const photos = ["a.jpg","b.jpg","c.jpg","d.jpg","e.jpg","f.jpg","g.jpg","h.jpg","i.jpg","j.jpg"];

let level = 0;



/* ---------------- 10 QUIZ LEVELS ---------------- */



function showQuiz(){

if(level < 10){

app.innerHTML = `

<section class="active">

<h2>Love Quiz Level ${level+1} ❤️</h2>

<p>${getQuestion(level)}</p>

<button onclick="completeLevel()">Submit 💖</button>

</section>`;

}else{

showGames();

}

}



function getQuestion(l){

const questions = [

"What makes our love special?",

"True or False: I love you forever?",

"Our first memory together?",

"Unscramble: S A M I R A",

"You are my ____",

"Tap correct heart ❤️",

"Complete proposal: Will you ____ me?",

"Guess love line: You are my ___",

"Love means?",

"Are we made for each other?"

];

return questions[l];

}



function completeLevel(){

particleBurst();

showPhoto();

}



function showPhoto(){

app.innerHTML = `

<section class="active">

<h2>Level Complete Jaan ❤️</h2>

<img src="${photos[level]}">

<br>

<button onclick="nextLevel()">Next Level ➜</button>

</section>`;

}



function nextLevel(){

level++;

showQuiz();

}



/* ---------------- PARTICLE EFFECT ---------------- */



function particleBurst(){

for(let i=0;i<60;i++){

let c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"%";

c.style.top="0%";

c.style.background=["red","pink","white"][Math.floor(Math.random()*3)];

document.body.appendChild(c);

setTimeout(()=>c.remove(),3000);

}

}



/* ---------------- PETAL RAIN ---------------- */



setInterval(()=>{

let p=document.createElement("div");

p.className="petal";

p.innerText="🌹";

p.style.left=Math.random()*100+"%";

document.body.appendChild(p);

setTimeout(()=>p.remove(),6000);

},800);



/* ---------------- LOVE GAMES ---------------- */



function showGames(){

app.innerHTML=`

<section class="active">

<h2>🎮 Love Games</h2>

<button onclick="catchHeart()">Catch My Heart</button>

<button onclick="memoryGame()">Memory Match</button>

<button onclick="reactionGame()">Reaction Game</button>

<button onclick="spinWheel()">Spin Love Wheel</button>

<button onclick="showVideo()">Watch Special Video 🎥</button>

</section>`;

}



/* 1️⃣ Catch Heart */



function catchHeart(){

app.innerHTML=`

<section class="active">

<h2>Catch My Heart 💖</h2>

<div id="heart" style="font-size:60px;cursor:pointer;">❤️</div>

<p>Score: <span id="score">0</span></p>

<button onclick="showGames()">Back</button>

</section>`;

let score=0;

const heart=document.getElementById("heart");

heart.onclick=()=>{

score++;

document.getElementById("score").innerText=score;

heart.style.position="absolute";

heart.style.left=Math.random()*80+"%";

heart.style.top=Math.random()*80+"%";

};

}



/* 2️⃣ Memory Game */



function memoryGame(){

alert("Memory Match 💞 (You can expand logic here)");

}



/* 3️⃣ Reaction Game */



function reactionGame(){

alert("Tap fast! Love Reaction 💘");

}



/* 4️⃣ Spin Wheel */



function spinWheel(){

alert("You won Infinite Love ❤️");

}



/* ---------------- VIDEO ---------------- */



function showVideo(){

app.innerHTML=`

<section class="active">

<h2>Our Special Moment 🎥</h2>

<video width="90%" controls autoplay>

<source src="v.mp4" type="video/mp4">

</video>

<br>

<button onclick="finalStage()">Final Stage 💍</button>

</section>`;

}



/* ---------------- FINAL PROPOSAL ---------------- */



function finalStage(){

app.innerHTML=`

<section class="active">

<h1>Samira Jaan...</h1>

<h2>Will You Be My Valentine? ❤️</h2>

<button onclick="celebrate()">YES FOREVER ♾️</button>

<p id="finalMsg"></p>

</section>`;

}



function celebrate(){

document.getElementById("finalMsg").innerText="Forever Yours Samira Jaan ♾️❤️";

particleBurst();

}



/* ---------------- MUTE BUTTON ---------------- */



document.getElementById("muteBtn").onclick=function(){

const audio=document.getElementById("bgm");

audio.muted=!audio.muted;

this.innerText=audio.muted?"🔇":"🔊";

};



showQuiz();
