const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const schedules=[['Flexible','Ratiba inayoweza kubadilika'],['Full-time','Muda wote'],['Part-time','Muda mfupi'],['Shifts','Zamu']]
const hire=['Hire staff','Ajiri mfanyakazi'],work=['Find a job','Tafuta kazi']
let sw=0,slide=0,timer,worker=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
const t=pair=>pair[sw]
function label(selector,pair){$(selector).setAttribute('aria-label',t(pair))}
function show(i){
 slide=(i+3)%3
 $('.slides').style.transform='translateX(-'+slide*100+'%)'
 $('#caption').textContent='0'+(slide+1)+' / 03  ·  '+t(roles[slide])
}
function run(on){
 playing=on;clearInterval(timer)
 $('#play').textContent=on?'Ⅱ':'▶'
 label('#play',on?['Pause','Sitisha']:['Play','Cheza'])
 if(on)timer=setInterval(()=>show(slide+1),6000)
}
function step(n){run(false);show(slide+n)}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
$('#play').onclick=()=>run(!playing)
let start
$('#top').ontouchstart=e=>start=e.touches[0].clientX
$('#top').ontouchend=e=>{const d=start-e.changedTouches[0].clientX;if(Math.abs(d)>55)step(Math.sign(d))}
function render(){
 document.documentElement.lang=sw?'sw':'en'
 document.title='Shabbies Homecare Solutions | '+t(['Home and hotel staffing across Kenya','Wafanyakazi wa nyumbani na hotelini'])
 all('[data-sw]').forEach(s=>{s.dataset.en??=s.textContent;s.textContent=sw?s.dataset.sw:s.dataset.en})
 $('#lang').textContent=sw?'English':'Kiswahili'
 label('#menu',['Menu','Menyu']);label('#close',['Close','Funga'])
 label('#prev',['Previous','Iliyopita']);label('#next',['Next','Inayofuata'])
 drawCards()
 for(const [key,list] of [['#role',roles],['#hours',schedules],['#living',[['Discuss','Tujadili'],['Live-in','Kuishi kwa mwajiri'],['Live-out','Kuishi nje ya nyumba ya mwajiri']]],['#experience',[['Discuss','Tujadili'],['Under 1 year','Chini ya mwaka mmoja'],['1–2 years','Miaka 1–2'],['3–5 years','Miaka 3–5'],['6+ years','Miaka 6 au zaidi']]]]){
 const field=$(key),index=field.selectedIndex
 field.replaceChildren(...list.map(r=>new Option(t(r))))
 field.selectedIndex=Math.max(0,index)
 }
 show(slide);run(playing);refreshTools()
}
$('#lang').onclick=()=>{sw=1-sw;render();try{localStorage.setItem('shabbies-lang',sw)}catch{}}
try{sw=Number(localStorage.getItem('shabbies-lang')==='1')}catch{}
// initial render after tools setup
function menu(open){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{
 menu(e.target.closest('#menu')&&!$('nav').classList.contains('open')?true:false)
 const b=e.target.closest('[data-hire],[data-work]')
 if(!b)return
 worker=b.hasAttribute('data-work')
 $('form').reset();editDraft()
 $('#town').value=$('#county').value
 if(b.id==='match'){ $('#hours').selectedIndex=$('#availability').selectedIndex;$('#notes').value=$('#needs').value }
 $('#title').textContent=t(worker?work:hire)
 $('#role').selectedIndex=Number(b.dataset.hire||0)
 $('#number').hidden=worker;$('#quantity').disabled=worker
 $('#prompt').textContent=t(worker?['Experience and skills','Uzoefu na ujuzi']:['Duties and requirements','Majukumu na mahitaji'])
 $('#notes').required=worker
 $('dialog').showModal();$('dialog').scrollTop=0
})
$('#close').onclick=()=>$('dialog').close()
const today=new Date()
$('#date').min=new Date(+today-today.getTimezoneOffset()*60000).toISOString().slice(0,10)
function message(){
 const lines=[t(worker?['Hello Mercy, I am looking for work.','Habari Mercy, ninatafuta kazi.']:['Hello Mercy, I would like to hire staff.','Habari Mercy, ningependa kuajiri.'])]
 for(const key of ['first','town','role','hours','living','experience','pay','quantity','date','notes']){
 const el=$('#'+key)
 if(!el.disabled&&el.value.trim())lines.push(el.parentElement.querySelector('span').textContent+': '+el.value.trim())
 }
 return lines.join('\n')
}
function editDraft(){$('form').hidden=false;$('#preview').hidden=true}
$('#edit').onclick=editDraft
$('form').onsubmit=e=>{e.preventDefault();$('#draft').textContent=message();$('form').hidden=true;$('#preview').hidden=false;$('dialog').scrollTop=0;$('#edit').focus()}
function whatsapp(text){window.open('https://wa.me/254721352929?text='+encodeURIComponent(text),'_blank','noopener')}
$('#send').onclick=()=>whatsapp($('#draft').textContent)
$('#feedbackSend').onclick=()=>{
 const review=$('#review')
 if(!review.reportValidity()||!review.value.trim())return
 whatsapp(t(['Feedback: ','Maoni: '])+review.value.trim()+'\n'+($('#consent').checked?t(['Anonymous publication allowed.','Ruhusa ya kuchapisha bila jina.']):t(['Private. Do not publish.','Siri. Usichapishe.'])))
}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('enter');observer.unobserve(entry.target)}}))
 all('.reveal').forEach(section=>observer.observe(section))
}
setup()
$('#lookup').oninput=e=>{
 const key=e.target.value.trim().toLowerCase()
 const options=Array.from($('#county').options).slice(1)
 const hits=options.filter(o=>o.value.toLowerCase().includes(key))
 for(const o of options)o.hidden=!hits.includes(o)
 $('#county').value=hits.length===1?hits[0].value:''
 highlight()
 if(!hits.length)$('#selection').textContent=t(['No match. Try another spelling.','Hakuna matokeo. Jaribu tahajia nyingine.'])
}
$('#kenya').addEventListener?.('click',()=>{$('#lookup').value='';for(const o of $('#county').options)o.hidden=false})
