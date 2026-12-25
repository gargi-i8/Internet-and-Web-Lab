const $=s=>document.querySelector(s);
let history=JSON.parse(localStorage.getItem("study-chat:v1")||"[]");
function draw(){ $("#messages").replaceChildren();history.forEach(m=>{let p=document.createElement("p");p.className="msg "+m.role;p.textContent=m.text;$("#messages").append(p)});$("#messages").scrollTop=$("#messages").scrollHeight;localStorage.setItem("study-chat:v1",JSON.stringify(history))}
$("#save").addEventListener("click",()=>{$("#saved").textContent="Saved: "+$("#task").value;localStorage.setItem("study-task:v1",$("#task").value)});
$("#task").value=localStorage.getItem("study-task:v1")||"";
$("#chatToggle").addEventListener("click",()=>$("#chat").classList.toggle("hidden"));
$("#close").addEventListener("click",()=>$("#chat").classList.add("hidden"));
$("#clear").addEventListener("click",()=>{history=[];draw()});
$("#chatForm").addEventListener("submit",async e=>{
 e.preventDefault();const text=$("#message").value.trim();if(!text)return;
 history.push({role:"user",text});$("#message").value="";draw();$("#send").disabled=true;
 const pending={role:"assistant",text:"Thinking..."};history.push(pending);draw();
 try{
  const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text})});
  if(!response.ok)throw new Error("Request failed");
  const data=await response.json();pending.text=data.reply||"No reply received.";
 }catch{pending.text="Sorry, the assistant is unavailable. Please try again."}
 $("#send").disabled=false;draw();
});
draw();
