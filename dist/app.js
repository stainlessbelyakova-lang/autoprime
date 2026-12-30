'use strict';
const vehicles = [
 {id:'aster',name:'Aster S6',trim:'Executive 2.0T',year:2025,body:'Sedan',fuel:'Petrol',price:38900,power:245,transmission:'8-speed automatic',drive:'RWD',seats:5,boot:480,acceleration:'6.4 s',color:'Silver metallic',image:'sedan.webp',badge:'Executive',description:'A composed executive sedan with a quiet cabin, precise handling and a timeless silhouette. Designed for everyday comfort without losing its sense of occasion.',features:['Adaptive cruise control','Heated front seats','Leather upholstery','Digital cockpit']},
 {id:'crest',name:'Crest X7',trim:'Premium Hybrid AWD',year:2025,body:'SUV',fuel:'Hybrid',price:52900,power:310,transmission:'8-speed automatic',drive:'AWD',seats:5,boot:620,acceleration:'6.1 s',color:'Forest green',image:'suv.webp',badge:'Hybrid',description:'A refined all-wheel-drive SUV, combining spacious accommodation with a smooth hybrid powertrain. Ideal for long journeys and active weekends.',features:['Panoramic roof','360° camera','Adaptive suspension','Power tailgate']},
 {id:'vantage',name:'Vantage R',trim:'Sport 3.0',year:2025,body:'Coupe',fuel:'Petrol',price:64900,power:380,transmission:'8-speed automatic',drive:'RWD',seats:4,boot:360,acceleration:'4.5 s',color:'Pearl white',image:'coupe.webp',badge:'Performance',description:'A driver-focused sports coupe with flowing lines, a responsive engine and a supportive cockpit. A car for the simple pleasure of the drive.',features:['Sport exhaust','Performance brakes','Sport seats','19-inch alloy wheels']},
 {id:'eon',name:'Eon E5',trim:'Long Range Dual Motor',year:2026,body:'Crossover',fuel:'Electric',price:46900,power:340,transmission:'Single-speed',drive:'AWD',seats:5,boot:520,acceleration:'5.2 s',color:'Graphite grey',image:'electric.webp',badge:'Electric',description:'A contemporary electric crossover with a clean, quiet interior, flexible cargo space and immediate torque.',features:['Heat pump','Fast charging','Lane assist','Wireless phone charging']},
 {id:'atlas',name:'Atlas Touring',trim:'Grand Hybrid',year:2025,body:'Estate',fuel:'Hybrid',price:42900,power:270,transmission:'8-speed automatic',drive:'AWD',seats:5,boot:640,acceleration:'6.7 s',color:'Midnight blue',image:'estate.webp',badge:'Touring',description:'An elegant grand touring estate with excellent everyday practicality. Its flexible rear space and comfortable driving position make travelling effortless.',features:['Adaptive headlights','Roof rails','Split folding seats','Comfort suspension']},
 {id:'nova',name:'Nova C3',trim:'Urban 1.5T',year:2025,body:'Hatchback',fuel:'Petrol',price:27900,power:160,transmission:'7-speed automatic',drive:'FWD',seats:5,boot:385,acceleration:'8.2 s',color:'Champagne metallic',image:'hatchback.webp',badge:'Urban',description:'A compact premium hatchback that makes the city easy to navigate. Enjoy a well-equipped cabin, engaging handling and useful everyday space.',features:['Parking sensors','Apple CarPlay / Android Auto','LED headlights','Keyless entry']}
];
const byId=id=>vehicles.find(v=>v.id===id);
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
const selected=new Set();
let toastTimer;
let closedFocus=null;
const modal=$('modal'), content=$('modalContent');
const listFields=['search','bodyFilter','fuelFilter','budgetFilter','sortFilter'];
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const offsetDate=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d;};
const parseDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12);};
const niceDate=s=>parseDate(s).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const validDate=s=>!!s&&s>=dateKey(offsetDate(1))&&s<=dateKey(offsetDate(60))&&parseDate(s).getDay()!==0;
function carCard(v){
 return `<article class="car-card"><button class="car-picture" data-action="details" data-id="${v.id}" aria-label="View ${v.name} details"><img src="assets/${v.image}" alt="${v.color} ${v.body.toLowerCase()} – ${v.name}" loading="lazy" width="512" height="341"><span class="car-badge">${v.badge}</span></button><div class="car-info"><div class="car-heading"><button class="car-title-button" data-action="details" data-id="${v.id}"><h3>${v.name}</h3><span class="sub">${v.year} · ${v.trim}</span></button><span class="price">${money(v.price)}</span></div><div class="car-specs"><div><span class="spec-label">Fuel</span><span class="spec-value">${v.fuel}</span></div><div><span class="spec-label">Power</span><span class="spec-value">${v.power} hp</span></div><div><span class="spec-label">Drive</span><span class="spec-value">${v.drive}</span></div></div><div class="card-actions"><button class="btn btn-outline" data-action="details" data-id="${v.id}">View details</button><button class="btn btn-dark" data-action="drive" data-id="${v.id}">Test drive</button></div><label class="compare-check"><input type="checkbox" data-compare="${v.id}" ${selected.has(v.id)?'checked':''}> Add to compare</label></div></article>`;
}
function getFiltered(){
 const q=$('search').value.toLowerCase().trim(),body=$('bodyFilter').value,fuel=$('fuelFilter').value,budget=Number($('budgetFilter').value);
 const visible=vehicles.filter(v=>(!q||[v.name,v.trim,v.year,v.body,v.fuel,v.color,v.description,...v.features].join(' ').toLowerCase().includes(q))&&(!body||v.body===body)&&(!fuel||v.fuel===fuel)&&(!budget||v.price<=budget));
 const sort=$('sortFilter').value;
 if(sort==='low')visible.sort((a,b)=>a.price-b.price);
 if(sort==='high')visible.sort((a,b)=>b.price-a.price);
 if(sort==='power')visible.sort((a,b)=>b.power-a.power);
 return visible;
}
function render(){
 const visible=getFiltered();$('carGrid').innerHTML=visible.map(carCard).join('');$('numResults').textContent=visible.length;$('empty').classList.toggle('hidden',visible.length>0);
 $('quickBody').value=$('bodyFilter').value;$('quickFuel').value=$('fuelFilter').value;$('quickBudget').value=$('budgetFilter').value;
}
function resetFilters(){listFields.forEach(id=>$(id).value=id==='sortFilter'?'featured':'');render();}
function showToast(msg){$('toast').textContent=msg;$('toast').classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.add('hidden'),3200);}
function updateCompare(){
 const n=selected.size;$('headerCount').textContent=n;$('trayCount').textContent=n;
 $('compareTray').classList.toggle('hidden',!n);$('openCompare').disabled=n<2;
 $('trayText').textContent=n===1?'Select at least one more':n===2?'2 of 3 vehicles selected':'3 of 3 vehicles selected';
 $('trayModels').innerHTML=[...selected].map(id=>`<span class="tray-chip">${byId(id).name}<button data-action="remove" data-id="${id}" aria-label="Remove ${byId(id).name} from comparison">×</button></span>`).join('');
 document.querySelectorAll('[data-compare]').forEach(box=>box.checked=selected.has(box.dataset.compare));
 if(n)document.body.style.paddingBottom='88px';else document.body.style.paddingBottom='';
}
function toggleCompare(id,on){
 if(on&&selected.size>=3&&!selected.has(id)){showToast('Compare up to three vehicles. Remove one to add another.');updateCompare();return;}
 if(on)selected.add(id);else selected.delete(id);updateCompare();
}
function openModal(title,html,wide=false){
 if(!modal.open)closedFocus=document.activeElement;
 content.innerHTML=`<header class="modal-top"><h2 id="modalTitle">${title}</h2><button class="close" type="button" aria-label="Close dialog" data-action="close">×</button></header><div class="modal-body">${html}</div>`;
 modal.style.width=wide?'min(1050px, calc(100% - 32px))':'min(760px, calc(100% - 32px))';
 if(!modal.open)modal.showModal();document.body.style.overflow='hidden';modal.scrollTop=0;content.querySelector('.close').focus();
}
modal.addEventListener('close',()=>{document.body.style.overflow='';if(closedFocus&&closedFocus.isConnected)closedFocus.focus();closedFocus=null;});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
function openDetails(id){
 const v=byId(id);if(!v)return;
 const specs=[['Body',v.body],['Fuel',v.fuel],['Power',v.power+' hp'],['Transmission',v.transmission],['Drivetrain',v.drive],['Seats',v.seats],['Luggage',v.boot+' L'],['0–100 km/h',v.acceleration],['Colour',v.color]];
 openModal(v.name,`<img class="detail-media" src="assets/${v.image}" alt="${v.color} ${v.name}"><div class="detail-header"><div><h3>${v.trim}</h3><span class="sub">${v.year} · ${v.body}</span></div><div class="price">${money(v.price)}</div></div><p class="detail-body">${v.description}</p><div class="detail-specs">${specs.map(([k,val])=>`<div><span>${k}</span><span>${val}</span></div>`).join('')}</div><h3>Highlights</h3><ul class="feature-list">${v.features.map(f=>`<li>${f}</li>`).join('')}</ul><div class="detail-actions"><button class="btn btn-outline" data-action="detail-compare" data-id="${id}">${selected.has(id)?'Remove from compare':'Add to compare'}</button><button class="btn btn-dark" data-action="drive" data-id="${id}">Book a test drive</button></div><p class="modal-note">Illustrative model, specifications and price.</p>`);
}
function openComparison(){
 if(selected.size<2){showToast('Select at least two vehicles to compare.');$('inventory').scrollIntoView();return;}
 const items=[...selected].map(byId);
 const fields=[['Price',v=>money(v.price)],['Model year',v=>v.year],['Body style',v=>v.body],['Fuel',v=>v.fuel],['Power',v=>v.power+' hp'],['Transmission',v=>v.transmission],['Drivetrain',v=>v.drive],['Seats',v=>v.seats],['Luggage',v=>v.boot+' L'],['0–100 km/h',v=>v.acceleration],['Colour',v=>v.color]];
 openModal('Compare vehicles',`<div class="comparison-scroll"><table class="comparison"><thead><tr><th scope="col">Model</th>${items.map(v=>`<th scope="col"><img src="assets/${v.image}" alt="${v.name}"><h3>${v.name}</h3><span class="sub">${v.trim}</span></th>`).join('')}</tr></thead><tbody>${fields.map(([name,fn])=>`<tr><th scope="row">${name}</th>${items.map(v=>`<td>${name==='Price'?'<strong>'+fn(v)+'</strong>':fn(v)}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">Next step</th>${items.map(v=>`<td><button class="btn btn-dark" data-action="drive" data-id="${v.id}">Test drive</button></td>`).join('')}</tr></tbody></table></div><p class="modal-note">Illustrative specifications. Select a model to preview your test-drive request.</p>`,true);
}
function availableSlots(s){
 if(!validDate(s))return [];
 const saturday=parseDate(s).getDay()===6;
 return saturday?['10:00','11:30','13:00']:['09:30','11:00','13:30','15:00','16:30'];
}
function openDrive(id=''){
 openModal('Book a test drive',`<p class="detail-body">Choose a model and preferred appointment. This form previews a booking; it does not send an actual request.</p><form class="modal-form" id="driveForm"><label class="full">Vehicle<select id="driveVehicle" required><option value="">Choose a vehicle</option>${vehicles.map(v=>`<option value="${v.id}" ${v.id===id?'selected':''}>${v.name} – ${v.trim}</option>`).join('')}</select></label><label>Preferred date<input type="date" id="driveDate" min="${dateKey(offsetDate(1))}" max="${dateKey(offsetDate(60))}" required><span class="helper">Monday–Saturday, next 60 days</span></label><label>Preferred time<select id="driveTime" required disabled><option value="">Choose a date first</option></select><span class="helper" id="timeHelp">30-minute appointment</span></label><label>Your name<input id="driveName" autocomplete="off" placeholder="Sample name" required maxlength="80"></label><label>Email<input id="driveEmail" type="email" autocomplete="off" placeholder="name@example.com" required maxlength="120"></label><p class="modal-note full">Use sample contact details. No information is transmitted or stored.</p><button class="btn btn-dark full" type="submit">Preview appointment</button></form>`);
 const date=$('driveDate'),time=$('driveTime');
 date.addEventListener('change',()=>{
   date.setCustomValidity('');const slots=availableSlots(date.value);time.disabled=!slots.length;time.innerHTML='<option value="">'+(slots.length?'Choose a time':'No available times')+'</option>'+slots.map(t=>`<option>${t}</option>`).join('');
   if(date.value&&!validDate(date.value)){date.setCustomValidity('Choose a Monday–Saturday date within the next 60 days.');$('timeHelp').textContent='Closed Sundays; choose another date.';date.reportValidity();}else $('timeHelp').textContent='30-minute appointment';
 });
 $('driveForm').addEventListener('submit',e=>{
  e.preventDefault();
  const car=byId($('driveVehicle').value),slot=time.value,day=date.value,name=$('driveName').value.trim(),email=$('driveEmail').value.trim();
  if(!car||!validDate(day)||!availableSlots(day).includes(slot)||!name||!email){showToast('Please complete each field with a valid selection.');return;}
  openModal('Appointment preview',`<div class="demo-preview"><strong>Your test drive is ready to preview.</strong><p>No reservation was sent. A live dealership would confirm availability and contact you.</p></div><div class="summary-row"><span>Vehicle</span><strong>${car.name}</strong></div><div class="summary-row"><span>Date</span><strong>${niceDate(day)}</strong></div><div class="summary-row"><span>Time</span><strong>${slot}</strong></div><div class="summary-row"><span>Guest</span><strong id="summaryName"></strong></div><div class="detail-actions" style="margin-top:22px"><button class="btn btn-dark" data-action="close">Done</button></div>`);
  $('summaryName').textContent=name;
 });
}
listFields.forEach(id=>$(id).addEventListener(id==='search'?'input':'change',render));
$('quickSearch').addEventListener('submit',e=>{e.preventDefault();$('bodyFilter').value=$('quickBody').value;$('fuelFilter').value=$('quickFuel').value;$('budgetFilter').value=$('quickBudget').value;$('search').value='';render();$('inventory').scrollIntoView();});
$('clearFilters').addEventListener('click',resetFilters);$('emptyReset').addEventListener('click',resetFilters);
$('headerCompare').addEventListener('click',openComparison);$('openCompare').addEventListener('click',openComparison);$('headerDrive').addEventListener('click',()=>openDrive());$('footerDrive').addEventListener('click',()=>openDrive());
$('clearCompare').addEventListener('click',()=>{selected.clear();updateCompare();});
document.addEventListener('change',e=>{if(e.target.matches('[data-compare]'))toggleCompare(e.target.dataset.compare,e.target.checked);});
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-action]');if(!button)return;
 const {action,id}=button.dataset;
 if(action==='details')openDetails(id);
 else if(action==='drive')openDrive(id);
 else if(action==='close')modal.close();
 else if(action==='remove')toggleCompare(id,false);
 else if(action==='detail-compare'){toggleCompare(id,!selected.has(id));button.textContent=selected.has(id)?'Remove from compare':'Add to compare';}
});
const menu=document.querySelector('.nav-toggle'),nav=document.querySelector('.header-inner nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');});
$('year').textContent=new Date().getFullYear();render();updateCompare();
