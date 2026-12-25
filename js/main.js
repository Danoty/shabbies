
const box=document.querySelector('dialog'),job=document.querySelector('#job')
;['House help','House manager','Hotel assistant'].forEach((name,i)=>{
job.add(new Option(name,name))
document.querySelector('.grid').innerHTML+='<div><img src="'+["images/help.jpg","images/manager.jpg","images/hotel.jpg"][i]+'" alt="'+["Cleaning a kitchen counter","Checking household inventory","Preparing a hotel guest room"][i]+'"><small>0'+(i+1)+'</small><h3>'+name+'</h3><p>'+['Get help with daily cleaning, laundry, tidying and other household chores.','Keep your household running smoothly with help coordinating routines, supplies and tasks.','Arrange extra hands for room preparation, housekeeping or day-to-day tasks at your hotel or workplace.'][i]+'</p><ul>'+[['Clean floors and surfaces','Wash and fold laundry','Change bed linen'],['Plan weekly chores','Track household supplies','Coordinate daily routines'],['Prepare guest rooms','Restock towels and toiletries','Support housekeeping teams']][i].map(t=>'<li>'+t+'</li>').join('')+'</ul><button onclick="ask('+i+')">Enquire now ↗</button></div>'})
function ask(i){job.selectedIndex=i;document.querySelector('#setting').selectedIndex=i===2?1:0;box.showModal();box.scrollTop=0}
job.onchange=()=>document.querySelector('#setting').selectedIndex=job.selectedIndex===2?1:0
const today=new Date()
document.querySelector('#start').min=new Date(today-today.getTimezoneOffset()*60000).toISOString().slice(0,10)
document.querySelector('form').onsubmit=e=>{e.preventDefault();window.open('https://wa.me/254721352929?text='+encodeURIComponent('Hello Mercy, I would like to enquire about staffing.\nService: '+job.value+'\nStaff needed: '+document.querySelector('#count').value+'\nPreferred start: '+(document.querySelector('#start').value||'Flexible')+'\nSetting: '+document.querySelector('#setting').value+'\nSchedule: '+document.querySelector('#schedule').value+'\nLocation: '+document.querySelector('#place').value+'\n'+document.querySelector('#notes').value),'_blank','noopener')}
document.querySelector('nav').onclick=()=>{document.querySelector('nav').classList.remove('open');document.querySelector('.menu').setAttribute('aria-expanded','false')}
const track=document.querySelector('.track'),play=document.querySelector('#play'),caption=document.querySelector('#caption')
let current=0,timer,startX,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
function slide(step){
current=(current+step+3)%3
track.style.transform='translateX('+(-100*current)+'%)'
caption.textContent=["House help","House manager","Hotel assistant"][current]
Array.from(track.children).forEach((img,i)=>img.setAttribute('aria-hidden',i!==current))
}
function run(on){
clearInterval(timer);playing=on
play.textContent=on?'Ⅱ':'▶'
play.setAttribute('aria-label',on?'Pause slideshow':'Play slideshow')
if(on)timer=setInterval(()=>slide(1),5500)
}
function manual(n){run(false);slide(n)}
document.querySelector('#prev').onclick=()=>manual(-1)
document.querySelector('#next').onclick=()=>manual(1)
play.onclick=()=>run(!playing)
track.ontouchstart=e=>startX=e.touches[0].clientX
track.ontouchend=e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>45)manual(dx<0?1:-1)}
slide(0);run(playing)
