const $=s=>document.querySelector(s);
const TASK_KEY="todo-app:v1",HABIT_KEY="habits:v1",THEME_KEY="theme:v1";
function load(key,fallback=[]){try{const value=JSON.parse(localStorage.getItem(key));return Array.isArray(value)?value:fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){console.warn("Could not save data",e)}}
let tasks=load(TASK_KEY),habits=load(HABIT_KEY);
function render(){
 $("#list").replaceChildren();
 tasks.forEach((t,i)=>{let li=document.createElement("li"),check=document.createElement("input"),span=document.createElement("span"),del=document.createElement("button");
 check.type="checkbox";check.checked=t.done;span.textContent=t.text;del.textContent="Delete";
 if(t.done)span.style.textDecoration="line-through";
 check.addEventListener("change",()=>{tasks[i].done=check.checked;render()});
 del.addEventListener("click",()=>{tasks.splice(i,1);render()});li.append(check,span,del);$("#list").append(li)});
 $("#count").textContent=tasks.filter(t=>!t.done).length+" tasks left";save(TASK_KEY,tasks);
 $("#habits").replaceChildren();habits.forEach((h,i)=>{let li=document.createElement("li"),check=document.createElement("input"),label=document.createElement("span");
 check.type="checkbox";check.checked=h.done;label.textContent=h.name;check.addEventListener("change",()=>{habits[i].done=check.checked;save(HABIT_KEY,habits);render()});li.append(check,label);$("#habits").append(li)});
}
$("#form").addEventListener("submit",e=>{e.preventDefault();let text=$("#task").value.trim();if(text){tasks.push({text,done:false});$("#task").value="";render()}});
$("#clear").addEventListener("click",()=>{tasks=tasks.filter(t=>!t.done);render()});
$("#habitForm").addEventListener("submit",e=>{e.preventDefault();let name=$("#habit").value.trim();if(name){habits.push({name,done:false});$("#habit").value="";render()}});
function setTheme(theme){document.documentElement.dataset.theme=theme;localStorage.setItem(THEME_KEY,theme)}
setTheme(localStorage.getItem(THEME_KEY)||"light");
$("#theme").addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
window.addEventListener("storage",e=>{if(e.key===TASK_KEY){tasks=load(TASK_KEY);render()}});
render();
