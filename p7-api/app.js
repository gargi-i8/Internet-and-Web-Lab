const $=s=>document.querySelector(s);
async function getJSON(url){const response=await fetch(url);if(!response.ok)throw new Error("Request failed");return response.json()}
$("#pokemonForm").addEventListener("submit",async e=>{
 e.preventDefault();const name=$("#pokemonName").value.trim().toLowerCase();$("#pokemonStatus").textContent="Loading...";
 $("#pokemonResult").replaceChildren();
 try{const p=await getJSON(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`);
 const img=document.createElement("img");img.src=p.sprites.other["official-artwork"].front_default||p.sprites.front_default;img.alt=p.name;
 const title=document.createElement("h3");title.textContent=`#${p.id} ${p.name}`;
 const types=document.createElement("p");types.textContent="Types: "+p.types.map(t=>t.type.name).join(", ");
 const stats=document.createElement("ul");p.stats.forEach(s=>{let li=document.createElement("li");li.textContent=`${s.stat.name}: ${s.base_stat}`;stats.append(li)});
 $("#pokemonResult").append(img,title,types,stats);$("#pokemonStatus").textContent="";
 }catch{$("#pokemonStatus").textContent="Pokémon not found or network error."}
});
let offset=0;
async function browse(){
 $("#pokemonGrid").textContent="Loading...";
 try{const data=await getJSON(`https://pokeapi.co/api/v2/pokemon?limit=12&offset=${offset}`);
 const details=await Promise.all(data.results.map(p=>getJSON(p.url)));
 $("#pokemonGrid").className="grid";$("#pokemonGrid").replaceChildren();
 details.forEach(p=>{let card=document.createElement("div"),img=document.createElement("img"),name=document.createElement("p");card.className="mini";img.src=p.sprites.front_default;img.alt=p.name;name.textContent=p.name;card.append(img,name);$("#pokemonGrid").append(card)});
 }catch{$("#pokemonGrid").textContent="Could not load Pokémon."}
}
$("#next").addEventListener("click",()=>{offset+=12;browse()});$("#prev").addEventListener("click",()=>{offset=Math.max(0,offset-12);browse()});browse();

$("#weatherForm").addEventListener("submit",async e=>{
 e.preventDefault();const city=$("#city").value.trim();if(!city){$("#weatherStatus").textContent="Enter a city.";return}
 $("#weatherStatus").textContent="Loading weather...";
 try{
  const geo=await getJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
  if(!geo.results?.length)throw new Error("City not found");
  const place=geo.results[0];
  const w=await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`);
  const code=w.current.weather_code;
  const condition=code===0?"Clear":code<4?"Cloudy":code<50?"Fog":code<70?"Rain":code<80?"Snow":code<90?"Showers":"Thunderstorm";
  $("#weatherStatus").textContent="";
  $("#weatherResult").textContent=`${place.name}, ${place.country} | ${condition} | ${w.current.temperature_2m}°C | Wind ${w.current.wind_speed_10m} km/h`;
  const forecast=document.createElement("div");forecast.className="grid";
  w.daily.time.forEach((day,i)=>{let c=document.createElement("div");c.className="mini";c.textContent=`${new Date(day).toLocaleDateString("en",{weekday:"short"})}: ${w.daily.temperature_2m_min[i]}° / ${w.daily.temperature_2m_max[i]}°`;forecast.append(c)});
  $("#weatherResult").append(forecast);
 }catch(err){$("#weatherStatus").textContent=err.message==="City not found"?"City not found.":"Something went wrong. Check your connection."}
});
