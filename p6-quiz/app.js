const questions=[
 {q:"Which planet is known as the Red Planet?",o:["Earth","Mars","Venus","Jupiter"],a:1},
 {q:"How many sides does a hexagon have?",o:["5","6","7","8"],a:1},
 {q:"What is the capital of Japan?",o:["Seoul","Beijing","Tokyo","Bangkok"],a:2},
 {q:"Which gas do plants absorb?",o:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],a:2},
 {q:"How many days are in a leap year?",o:["364","365","366","367"],a:2},
 {q:"Which is the largest ocean?",o:["Atlantic","Indian","Arctic","Pacific"],a:3},
 {q:"What is H2O commonly called?",o:["Salt","Water","Oxygen","Hydrogen"],a:1},
 {q:"Which language runs in a browser?",o:["JavaScript","C","Python only","Java only"],a:0}
];
const $=s=>document.querySelector(s);
let index=0,score=0,time=15,timer=null,locked=false;
function screen(id){["#start","#game","#result"].forEach(s=>$(s).classList.toggle("hidden",s!==id))}
function start(){index=0;score=0;screen("#game");showQuestion()}
function showQuestion(){
 if(index>=questions.length){finish();return}
 locked=false;time=15;$("#time").textContent=time;$("#progress").textContent=`Q${index+1}/${questions.length}`;
 $("#question").textContent=questions[index].q;$("#feedback").textContent="";$("#barFill").style.width="100%";
 $("#options").replaceChildren();
 questions[index].o.forEach((option,i)=>{let b=document.createElement("button");b.textContent=`${i+1}. ${option}`;b.addEventListener("click",()=>answer(i));$("#options").append(b)});
 clearInterval(timer);timer=setInterval(()=>{time--;$("#time").textContent=time;$("#barFill").style.width=(time/15*100)+"%";if(time<=0)answer(-1)},1000);
}
function answer(choice){
 if(locked)return;locked=true;clearInterval(timer);
 const correct=questions[index].a, buttons=$("#options").children;
 [...buttons].forEach((b,i)=>{if(i===correct)b.classList.add("correct");else if(i===choice)b.classList.add("wrong");b.disabled=true});
 if(choice===correct)score+=10+time;
 $("#feedback").textContent=choice===correct?"Correct!":`Correct answer: ${questions[index].o[correct]}`;
 setTimeout(()=>{index++;showQuestion()},1000);
}
function finish(){clearInterval(timer);screen("#result");$("#score").textContent=`Your score: ${score}`;showScores()}
function showScores(){let scores=JSON.parse(localStorage.getItem("quiz-scores:v1")||"[]");$("#leaderboard").replaceChildren();scores.sort((a,b)=>b.score-a.score).slice(0,5).forEach(s=>{let li=document.createElement("li");li.textContent=`${s.name}: ${s.score}`;$("#leaderboard").append(li)})}
$("#startBtn").addEventListener("click",start);$("#again").addEventListener("click",start);
$("#saveScore").addEventListener("click",()=>{let name=$("#playerName").value.trim()||"Player";let scores=JSON.parse(localStorage.getItem("quiz-scores:v1")||"[]");scores.push({name,score});scores.sort((a,b)=>b.score-a.score);localStorage.setItem("quiz-scores:v1",JSON.stringify(scores.slice(0,5)));showScores()});
document.addEventListener("keydown",e=>{if(!$("#game").classList.contains("hidden")&&["1","2","3","4"].includes(e.key))$("#options").children[Number(e.key)-1]?.click();if(e.key==="Escape")$("#emojiPanel").classList.add("hidden")});
const emojis=[["😀","smile"],["😂","laugh"],["🐱","cat"],["🐶","dog"],["🍎","apple"],["🍕","pizza"],["⚽","football"],["🌟","star"]];
$("#emojiToggle").addEventListener("click",()=>$("#emojiPanel").classList.toggle("hidden"));
function showEmoji(query=""){ $("#emojiList").replaceChildren();emojis.filter(x=>x[1].includes(query.toLowerCase())).forEach(x=>{let b=document.createElement("button");b.textContent=x[0]+" "+x[1];b.addEventListener("click",()=>{$("#playerName").value+=$("#playerName").value?" "+x[0]:x[0];$("#emojiPanel").classList.add("hidden")});$("#emojiList").append(b)})}
$("#emojiSearch").addEventListener("input",e=>showEmoji(e.target.value));showEmoji();
