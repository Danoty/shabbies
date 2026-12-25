let filter='all'
const groups=['home','home','business','care','home','business home','home business','home','care','business','care','home business care']
function drawCards(){
 $('.cards').innerHTML=files.map((file,i)=>filter==='all'||groups[i].includes(filter)?
 '<article><a href="'+file+'.html"><img loading="lazy" src="images/'+file+'.jpg" alt="'+t(roles[i])+'"></a><div><h3><a href="'+file+'.html">'+t(roles[i])+' ↗</a></h3><p>'+t(tasks[i])+'</p><button data-hire="'+i+'">'+t(['Request staff','Omba mfanyakazi'])+'</button></div></article>':'').join('')
 all('[data-filter]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.filter===filter);b.onclick=()=>{filter=b.dataset.filter;drawCards()}})
}
const duties=[['Household chores','Kazi za nyumbani'],['Organising a household','Kusimamia nyumba'],['Preparing guest rooms','Kuandaa vyumba vya wageni'],['Looking after children','Kutunza watoto'],['Meal preparation','Kupika'],['Deep cleaning','Usafi wa kina'],['Washing and ironing','Kufua na kupiga pasi'],['Garden maintenance','Kutunza bustani'],['Daily personal support','Msaada wa kila siku'],['Office administration','Shughuli za ofisi'],['Support for older adults','Kusaidia wazee'],['Something else','Jukumu lingine']]
function matchRole(){
 const i=$('#duty').selectedIndex
 $('#match').dataset.hire=i
 $('#result').textContent=t(['Suggested role · ','Kazi inayofaa · '])+t(roles[i])
}
function highlight(){
 const v=$('#county').value
 all('#kenya path').forEach(p=>p.classList.toggle('active',p.dataset.county===v))
 $('#selection').textContent=v?t(['Selected county · ','Kaunti uliyochagua · '])+v:''
}
function refreshTools(){
 for(const [key,options] of [['#availability',schedules],['#duty',duties]]){
 const el=$(key),i=el.selectedIndex
 el.replaceChildren(...options.map(a=>new Option(t(a))))
 el.selectedIndex=Math.max(i,0)
 }
 $('#county').options[0].textContent=t(['Choose a county','Chagua kaunti'])
 matchRole();highlight()
}
function setup(){
 $('#kenya').innerHTML=counties.map(([name,d])=>'<path data-county="'+name+'" d="'+d+'"><title>'+name+'</title></path>').join('')
 $('#county').replaceChildren(new Option('',''),...counties.map(([name])=>new Option(name,name)))
 $('#kenya').onclick=e=>{if(e.target.dataset.county){$('#county').value=e.target.dataset.county;highlight()}}
 $('#county').onchange=highlight
 $('#duty').onchange=matchRole
 $('#share').onclick=async()=>{
 const url=location.href.split(/[?#]/)[0]
 if(location.protocol==='file:'){alert(t(['Share the link after uploading the site.','Shiriki kiungo baada ya kuchapisha tovuti.']));return}
 try{if(navigator.share)await navigator.share({title:document.title,url})
 else{await navigator.clipboard.writeText(url);alert(t(['Link copied','Kiungo kimenakiliwa']))}}
 catch(e){if(e.name!=='AbortError')prompt(t(['Copy link','Nakili kiungo']),url)}
 }
 render()
 const params=new URLSearchParams(location.search)
 for(const key of ['hire','work'])if(params.has(key)){
 const i=Number(params.get(key))
 if(roles[i]){$('[data-'+key+']').click();$('#role').selectedIndex=i}
 break
 }
}
