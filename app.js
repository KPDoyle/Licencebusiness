
'use strict';
const icons={grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',file:'M5 2h10l4 4v16H5zM14 2v5h5M8 12h8M8 16h5',check:'M21 11a9 9 0 1 1-5-7M8 11l4 4 9-10',shield:'M12 2l9 4v6q0 6-9 10Q3 18 3 12V6zM8 11l3 3 5-5',chart:'M3 3v18h18M8 16v-4m5 4V6m5 10V9',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3l-1 2m0 3h.1',shirt:'M8 3L2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 0 1-8 0z',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',bell:'M4 17h16l-2-3V9a6 6 0 0 0-12 0v5zM10 21h4',plus:'M12 4v16M4 12h16',filter:'M3 7h6m4 0h8M3 17h11m4 0h3M9 5h4v4H9zM14 15h4v4h-4z',list:'M4 6h16M4 12h16M4 18h16',close:'M5 5l14 14M19 5L5 19',date:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',alert:'M12 3L2 21h20zM12 10v4m0 3h.1',folder:'M3 5h7l2 2h9v13H3z',down:'M12 3v12m-5-5l5 5 5-5M4 16v5h16v-5',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5'};
const icon=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n]}"/></svg>`;
const esc=v=>String(v??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=(n=0)=>{let t=new Date();t.setDate(t.getDate()+n);return t.toLocaleDateString('sv-SE')};
const date=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),money=n=>n.toLocaleString('en-GB',{style:'currency',currency:'GBP'});
const gates=['Concept','Artwork','Sample','Packaging'],status=['In design','In review','Approved','Changes needed','Released'];
const names=['Product studio','Agreements','Approvals','Rights checker','Asset library','Royalties','Activity log'];
const key='licencestudio1';
function seed(){
let L=['Tidal Tales','Happy Hours','Circuit Club','Orbit Kids'].map((ip,i)=>({ip,ref:'AGR-00'+(i+1),owner:['Harbour Press','Sunroom Studio','Apex Sport','Nightfall Media'][i],category:['T-shirts','Sweatshirts, Bags','Outerwear, Headwear','Nightwear'][i],market:'UK, France',channel:'Wholesale, Online',buyer:'North Street, Arcade',start:day(-150),end:day(i===3?65:400),rate:[9,8,12,10][i],mg:[9000,7500,12000,6000][i]}));
let P=['Great Wave Graphic Tee','Daisy Club Sweatshirt','Trackside Varsity Jacket','All Star Cap','Cherry Market Tote','Space Explorer Pyjamas'].map((name,i)=>({name,sku:['TT-104','HH-203','CC-088','CC-102','HH-207','OK-014'][i],l:[0,1,2,2,1,3][i],owner:['Alex Lane','Mia Chen','Jamie Reed'][i%3],market:i===3?'Germany':'UK',category:['T-shirts','Sweatshirts','Outerwear','Headwear','Bags','Nightwear'][i],buyer:i%2?'Arcade':'North Street',channel:i%2?'Online':'Wholesale',launch:day(i===5?92:20+i*5),sales:[96000,65000,125000,44000,23500,56000][i],img:i+'.webp',s:[1,2,0,3,4,0][i],g:[1,4,0,2,4,0][i],v:1,fav:i===1,history:[],versions:[]}));
for(let p of P){for(let j=0;j<p.g;j++)p.history.unshift('v1 · '+gates[j]+' approved · Sample decision DEMO-'+j);if(p.s===4)p.history.unshift("v1 · Release recorded · Sample decision DEMO-4");if(p.s===1)p.history.unshift('v1 · '+gates[p.g]+' submitted · Sample portal record');if(p.s===3)p.history.unshift('v1 · Sample returned · Adjust embroidery size')}
return {L,P,events:[]}}
let db=JSON.parse(localStorage.getItem(key)||'null')||seed(),{P,L}=db;
for (let p of P) if(p.owner==='Kevin Doyle' && p.v===1 && ['CC-088','OK-014'].includes(p.sku))p.owner='Jamie Reed';
if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(db));
let section=0,tab=0,list=false,filter={},timer;
function popup(title,html){modal.innerHTML=`<div class="row"><h2>${esc(title)}</h2><button aria-label="Close" class="bare" onclick="modal.close()">${icon('close')}</button></div>${html}`;if(!modal.open)modal.showModal();modal.scrollTop=0}
function save(msg,p){
let log=new Date().toLocaleString('en-GB')+' · '+msg;
if(p)p.history.unshift('v'+p.v+' · '+log);
db.events.unshift((p?p.sku+' · ':'')+log);
try{localStorage.setItem(key,JSON.stringify(db))}catch{alert('Browser storage full. This change was not saved. Use a smaller image or free space.');location.reload();return false}
modal.close();render();toast.textContent=msg.slice(0,70);clearTimeout(timer);timer=setTimeout(()=>toast.textContent='',2200);return true}
window.addEventListener('storage',e=>{if(e.key===key)location.reload()});
const dims={category:'Category',market:'Territory',channel:'Channel',buyer:'Retailer'};
const norm=s=>s.trim().toLowerCase();
function issues(p){
let a=L[p.l],bad=Object.keys(dims).filter(k=>!a[k].split(',').some(v=>norm(v)===norm(p[k]))).map(k=>dims[k]+' outside grant · '+p[k]+' (allowed '+a[k]+')');
if(p.launch<a.start||p.launch>a.end)bad.push('Launch outside agreement term');
if(day()<a.start||day()>a.end)bad.push('Agreement inactive today');
if(p.launch<day()&&p.s!==4)bad.push('Launch date has passed');
return bad}
function rights(p){let a=L[p.l],bad=issues(p);return `<div class="note ${bad.length?'warn':''}"><b>${bad.length?'Rights hold':'Matches entered rights'}</b> · ${esc(a.ref)}<br>${bad.map(esc).join('<br>')}${bad.length?'<br>':''}Term ${date(a.start)} – ${date(a.end)}</div>`}
const attention=p=>issues(p).length||p.s===3;
const badge=p=>`<span class="badge c${issues(p).length?3:p.s}">${issues(p).length?'Rights hold':status[p.s]}</span>`;
const btn=(t,fn,n='',cls='')=>`<button type="button" class="${cls}" onclick="${fn}">${n?icon(n):''}${t}</button>`;
const heading=(desc,b='')=>`<div class="row"><div><h1>${names[section]}</h1><p>${desc}</p></div>${b}</div>`;
function go(n){section=n;modal.close();nav.classList.remove('show');render();window.scrollTo(0,0)}
function render(){
let pending=P.filter(p=>p.s===1).length;
nav.innerHTML=`<div class="logo"><svg viewBox="0 0 40 40" fill="currentColor">${Array.from({length:6},(_,i)=>`<rect x="16" y="1" width="8" height="38" rx="3" transform="rotate(${i*30} 20 20)"/>`).join('')}</svg>Licence<span style="margin-left:-8px;color:#6543ef">.</span></div>`+names.map((n,i)=>(i===0?'<div class="tiny">WORKSPACE</div>':i===5?'<div class="tiny">INSIGHTS</div>':'')+btn(n+(i===2&&pending?`<span class="num">${pending}</span>`:''),'go('+i+')',['grid','file','check','shield','folder','chart','clock'][i],section===i?'active':'')).join('')+`<div class="bottom">${btn('Help & demo data','help()','help')}<div class="user"><span class="avatar">JR</span><div><b>Jamie Reed</b><small>Local demo</small></div></div></div>`;
bar.innerHTML=`<button aria-label="Menu" class="bare mobile" onclick="nav.classList.add('show')">${icon('list')}</button><span class="hide muted">Workspace　 / </span><b>${names[section]}</b><button aria-label="Search workspace" class="search" onclick="searchBox()">${icon('search')}<span class="hide">Search workspace</span><kbd>⌘ K</kbd></button><button aria-label="Alerts" class="bare ${P.some(attention)||pending||L.some(a=>a.end<=day(90))?'dot':''}" onclick="alerts()">${icon('bell')}</button>${btn('Demo','help()','','badge c0')}`;
page.innerHTML=[studio,agreements,approvals,checker,assets,royalties,activity][section]()}
const matches=[p=>true,p=>p.s===1,p=>p.s>=2&&p.s!==3&&!issues(p).length,attention];
function preset(i){filter=i?{metric:i}:{};tab=0;go(0)}
function studio(){
let cards=P.map((p,i)=>{if((tab===1&&!p.fav)||(tab===2&&norm(p.owner)!=='jamie reed')||!matches[filter.metric||0](p)||filter.l&&p.l!=filter.l||filter.s&&p.s!=filter.s||filter.market&&norm(p.market)!==norm(filter.market))return '';
return `<article class="card" onclick="detail(${i})"><div class="cover">${p.img?`<img src="${p.img}" alt="">`:icon('shirt')}${badge(p)}<button aria-label="Favourite" aria-pressed="${!!p.fav}" class="fav ${p.fav?'on':''}" onclick="event.stopPropagation();P[${i}].fav=!P[${i}].fav;save('Favourites updated')">${icon('star')}</button></div><div class="info"><div class="meta">${esc(L[p.l].ip)}</div><h3><button>${esc(p.name)}</button></h3><p>${esc(p.sku)}　·　${esc(p.category)}　·　${esc(p.market)}</p><div class="foot row"><span class="tools"><span class="avatar c${i%5}">${esc(p.owner.split(' ').map(x=>x[0]).join('').slice(0,2))}</span>${esc(p.owner)}</span><span title="Launch">${icon('date')} ${date(p.launch)}</span></div></div></article>`}).join('');
let metrics=['Total products','In review','Approved','Need attention'];
return heading('Manage licensed products from concept to release.',btn('New product','productForm()','plus','primary'))+'<div class="metrics">'+metrics.map((t,i)=>btn(`<span class="tile c${i}">${icon(['layers','clock','check','alert'][i])}</span><span>${t}<strong>${P.filter(matches[i]).length}</strong></span>`,'preset('+i+')','','metric')).join('')+'</div>'+`<div class="row"><div class="tabs">${['All products','Favourites','Assigned to me'].map((t,i)=>btn(t,'tab='+i+';filter={};render()','',tab===i?'sel':'')).join('')}</div><div class="tools">${btn('Filters','filters()','filter')}<div class="switch">${['grid','list'].map((n,i)=>`<button aria-label="${n}" class="${list==i?'sel':''}" onclick="list=${i};render()">${icon(n)}</button>`).join('')}</div></div></div>${Object.values(filter).some(Boolean)?btn((metrics[filter.metric]||'Filtered')+' · Clear','preset(0)','close','bare'):''}<div class="${list?'list':'grid'}">${cards||'<div class="empty">No matching products. '+btn('Show all','preset(0)')+'</div>'}</div>`}
const field=(key,label,val='',type='text',extra='required')=>`<label>${label}<input name="${key}" type="${type}" value="${esc(val)}" ${extra} ${type==='number'?'min="0" step=".01" max="'+(key==='rate'?100:1e10)+'"':type==='text'?'maxlength="250" pattern=".*\\S.*"':''}></label>`;
function select(k,label,items,val,all=false){return `<label>${label}<select name="${k}">${all?'<option value="">All</option>':''}${items.map((x,i)=>`<option value="${i}" ${String(i)===String(val)?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`}
const licence=(v,all)=>select('l','Agreement',L.map(a=>a.ip+' · '+a.ref),v,all);
function form(title,fields,submit,fn,note='Use fictional data only. Changes stay in this browser.'){
popup(title,`<p>${note}</p><form id="editor"><div class="fields">${fields}</div><button class="primary">${submit}</button></form>`);
editor.onsubmit=async e=>{e.preventDefault();let f=e.target,b=f.querySelector('button');b.disabled=true;try{await fn(Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,typeof v==='string'?v.trim():v])),f)}catch(err){alert(err.message)}finally{b.disabled=false}}}
function filters(){form('Product filters',licence(filter.l,true)+select('s','Workflow',status,filter.s,true)+field('market','Territory',filter.market,'text',''),'Apply filters',x=>{filter=x;modal.close();render()},'Replaces the current filters.')}
function scope(p){return licence(p.l)+field('launch','Launch date',p.launch||day(30),'date')+Object.entries(dims).map(([k,t])=>field(k,t,p[k])).join('')+'<div class="wide" id="hint"></div>'}
function hints(init){let f=editor;function update(fill){let a=L[f.elements.l.value];hint.innerHTML='<small>'+Object.entries(dims).map(([k,t])=>{if(fill)f.elements[k].value=a[k].split(',')[0].trim();return t+' · '+esc(a[k])}).join('<br>')+'</small>'}update(init);f.elements.l.onchange=()=>update(init)}
function invalidate(p){p.versions.unshift({v:p.v,img:p.img,summary:[p.sku,p.name,L[p.l].ref,p.market,p.channel,p.category,p.buyer,p.launch].join(' · ')});p.v++;p.s=0;p.g=0}
function productForm(i){
let p=P[i]||{};
form(P[i]?'Revise product':'New product',field('name','Product name',p.name)+field('sku','SKU',p.sku)+scope(p)+field('owner','Assigned to',p.owner||'Jamie Reed')+field('sales','Forecast net sales (£)',p.sales||0,'number')+field('img','Artwork (JPEG, PNG or WebP)','','file','accept="image/jpeg,image/png,image/webp"'),'Save product',async (x,f)=>{
if(P.some(z=>z!==p&&norm(z.sku)===norm(x.sku)))throw Error('SKU already exists.');
if(x.img.size){if(x.img.size>5000000||!['image/png','image/jpeg','image/webp'].includes(x.img.type))throw Error('Use JPEG, PNG or WebP under 5 MB.');
let b=await createImageBitmap(x.img),c=document.createElement('canvas'),r=Math.min(1,900/Math.max(b.width,b.height));c.width=b.width*r;c.height=b.height*r;c.getContext('2d').drawImage(b,0,0,c.width,c.height);x.img=c.toDataURL('image/webp',.8);b.close();if(!f.isConnected||!modal.open)return}
else delete x.img;
if(P[i])invalidate(p);else{Object.assign(p,{g:0,s:0,v:1,history:[],versions:[]});P.unshift(p);i=0}
Object.assign(p,x);tab=0;filter={};if(save('Product version saved',p))detail(i)
},'Fictional data only. Artwork is stored as a compressed preview. Saving a revision resets every approval and release.');hints(!P[i])}


function detail(i){
let p=P[i],a=L[p.l],bad=issues(p).length;
popup(p.name,`<p>${esc(a.ip)} · ${esc(p.sku)} · Version ${p.v}</p>${pic(p,'hero')}<div class="row">${badge(p)}<b>${date(p.launch)} · ${esc(p.owner)}</b></div><p>${Object.keys(dims).map(k=>esc(p[k])).join(' · ')}</p>${rights(p)}<b>${p.g}/4 decisions recorded · ${gates[p.g]||'Complete'} · ${status[p.s]}</b><div class="steps">${gates.map((g,j)=>`<i class="${p.g>j?'done':''}" title="${g}"></i>`).join('')}</div><div class="actions">${(!bad&&p.s!==4?btn(['Log submission','Log decision','Record release','Log resubmission'][p.s],'decide('+i+')','','primary'):'')+btn('Revise product','productForm('+i+')')+btn('Agreement','agreementForm('+p.l+')')+btn('Export record','record('+i+')','down')}</div><small>Record external actions manually. This app does not submit to licensors or authorise production.</small><hr><h3>Version history</h3>${p.history.map(x=>'<p>'+esc(x)+'</p>').join('')||'<p>No decisions yet.</p>'}${p.versions.map(x=>`<details><summary>Previous version ${x.v}</summary>${pic(x,'hero')}<p>${esc(x.summary)}</p></details>`).join('')}`)}
function pic(p,c='thumb'){return p.img?`<img class="${c}" src="${p.img}" alt="Product preview">`:''}
function decide(i){
let p=P[i],s=p.s;if(s===4||issues(p).length)return detail(i);
let stage=gates[p.g]||'Release';
if(!p.img&&p.g>=1)return popup('Artwork required','<p>Add a preview and restart the approvals for the new version.</p><br>'+btn('Add preview','productForm('+i+')'));
form(stage+' · v'+p.v,(s===1?select('result','External decision',['Changes needed','Approved'],0):'')+field('actor',s===1?'External reviewer':'Recorded by')+field('ref','Portal, email or evidence ID')+field('note','Decision or submission notes'),'Save record',x=>{
if(issues(p).length)return detail(i);
let action='submitted';
if(s===1){
if(+x.result){p.g++;p.s=p.g===4?2:0;action='approved'}else{p.s=3;action='returned'}
}else if(s===2){if(p.g!==4)throw Error('Decisions missing');p.s=4;action='recorded'}
else p.s=1;
if(save([stage+' '+action,x.actor,x.ref,x.note].join(' · '),p))detail(i)
},'Simulate an external action. Use sample names and evidence references. For changed artwork, revise the product first.')}
function agreements(){return heading('Allowed combinations, contract terms and minimum guarantees.',btn('New agreement','agreementForm()','plus','primary'))+L.map((a,i)=>`<div class="box"><div class="row"><div><h3>${esc(a.ip)}</h3><p>${esc(a.ref)}　·　${esc(a.owner)}　·　${date(a.start)} – ${date(a.end)}</p></div><div class="tools">${btn(P.filter(p=>p.l==i).length+' products',`tab=0;filter={l:'${i}'};go(0)`)}${btn('Edit terms','agreementForm('+i+')')}</div></div><div class="foot">${Object.keys(dims).map(k=>esc(a[k])).join('　/　')}　 ·　 ${a.rate}% royalty　 ·　 ${money(+a.mg)} guarantee</div></div>`).join('')}
function agreementForm(i){
let a=L[i]||{};
form(L[i]?'Amend agreement':'New agreement',field('ip','Property',a.ip)+field('ref','Agreement ID / clause',a.ref)+field('owner','Licensor',a.owner)+Object.entries(dims).map(([k,t])=>field(k,t+' list',a[k])).join('')+field('start','Start',a.start||day(),'date')+field('end','End',a.end||day(365),'date')+field('rate','Royalty (%)',a.rate,'number')+field('mg','Term guarantee (£)',a.mg,'number'),'Save terms',x=>{
if(x.start>x.end||L.some(y=>y!==a&&norm(y.ref)===norm(x.ref))||Object.keys(dims).some(k=>x[k].split(',').some(s=>!s.trim())))throw Error('Check dates, unique ID and empty list entries.');
if(L[i]){let related=P.filter(p=>p.l==i);if(related.length&&!confirm('Reset approvals and release for '+related.length+' linked products?'))return;
db.events.unshift('Previous agreement terms · '+JSON.stringify(a));related.forEach(p=>{invalidate(p);p.history.unshift('v'+p.v+' · Agreement amended. Previous decisions invalidated.')});L[i]=x}else L.push(x);
save('Terms saved · '+x.ref)
},'Fictional data only. Separate list entries with commas. All combinations are permitted. Use separate grants for conditional rights. Amending terms resets all linked approvals and releases.')}
function rows(test){return P.map((p,i)=>test(p)?`<div class="box row"><div class="tools">${pic(p)}<div><b>${esc(p.name)}</b><small>${esc(p.sku)} · v${p.v} · ${gates[p.g]||'Release'} · ${date(p.launch)}</small></div></div><div class="tools">${badge(p)}${btn('Open','detail('+i+')')}</div></div>`:'').join('')}
function approvals(){return heading('Record external decisions for concept, artwork, sample and packaging in sequence.')+'<br><h3>Awaiting decision or changes</h3>'+(rows(p=>[1,3].includes(p.s))||'<p>No open decisions.</p>')+'<br><h3>Design, release & completed records</h3>'+rows(p=>![1,3].includes(p.s))}
function checker(){return heading('Compare an order or launch with an agreement before briefing the studio.','<div class="actions">'+btn('Check a proposal','proposal()','shield')+btn('Batch order check','batch()','list','primary')+'</div>')+'<div class="note">Checks exact labels and inclusive dates against one grant. Exclusions, sell-off periods and conditional rights require separate review.</div><h3>Current rights holds</h3>'+(rows(p=>issues(p).length)||'<p>No current holds.</p>')}
function proposal(){form('Check a proposal',scope({})+'<div class="wide" id="answer"></div>','Run check',x=>answer.innerHTML=rights(x),'Tests one combination against the entered terms. Does not assess legal clearance.');hints(true);editor.oninput=()=>answer.innerHTML=''}
function assets(){return heading('Current artwork and archived previews. Open a product to add or revise artwork.')+'<div class="grid">'+P.map((p,i)=>[p,...p.versions].filter(x=>x.img).map(x=>`<article class="card"><div class="cover">${pic(x,'')}</div><div class="info"><b>${esc(p.name)} · v${x.v}</b><p>${x===p?'Current':'Archived · do not use'}</p><div class="foot row">${btn('View record','detail('+i+')')}<a href="${x.img}" download="preview-v${x.v}.${x.img.startsWith('data:image/png')?'png':'webp'}">Save preview</a></div></div></article>`).join('')).join('')+'</div>'}
function forecast(){return L.map((a,i)=>{let items=P.filter(p=>p.l==i),valid=items.filter(p=>!issues(p).length),sales=valid.reduce((s,p)=>s+Number(p.sales),0),r=Math.round(sales*a.rate)/100;return [a.ip,a.ref,items.length-valid.length,sales,+a.rate,r,+a.mg,Math.max(0,a.mg-r)]})}
function royalties(){return heading('Term forecasts in GBP for products matching current rights.',btn('Export CSV','csv()','down'))+'<div class="note">Includes unapproved designs. Assumes one fully recoupable guarantee per agreement and a flat rate on forecast net sales. Gap = guarantee less forecast royalties, floored at zero. No actual payments, deductions or cross-agreement pooling.</div>'+forecast().map(([ip,ref,hold,sales,rate,r,mg,gap])=>`<div class="box"><div class="row"><h3>${esc(ip)}</h3><b>${money(gap)} forecast gap</b></div><p>${esc(ref)} · ${hold} on hold excluded · ${money(sales)} × ${rate}% = ${money(r)} · Guarantee ${money(mg)}</p><progress style="width:100%;accent-color:#6742ed;margin-top:12px" value="${mg?Math.min(1,r/mg):1}"></progress></div>`).join('')}
function download(name,data,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csv(){download('royalty-forecast.csv',[['Property','Agreement','Holds','Forecast sales GBP','Rate %','Forecast royalty GBP','Guarantee GBP','Gap GBP'],...forecast()].map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv')}
async function record(i){let p=JSON.parse(JSON.stringify(P[i])),a=L[p.l],bad=issues(p);
try{for(let x of [p,...p.versions])if(x.img&&!x.img.startsWith('data:')){let resp=await fetch(x.img);if(!resp.ok)throw Error();let blob=await resp.blob();x.img=await new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)})}
download('product-record.json',JSON.stringify({demo:true,asOf:new Date(),agreement:a,rightsIssues:bad,status:status[p.s],stages:gates,product:p},null,2),'application/json')}catch{alert('Unable to export preview. Check connection.')}}
function activity(){return heading('Local changes, most recent first. Sample decisions appear in product histories.')+(db.events.map(t=>'<div class="box">'+esc(t)+'</div>').join('')||'<p>No changes yet.</p>')}
function alerts(){popup('Workspace alerts',rows(p=>attention(p)||p.s===1)+L.map((a,i)=>a.end<=day(90)?'<div class="box row">'+esc(a.ip)+' · Term ends '+date(a.end)+btn('Inspect','agreementForm('+i+')')+'</div>':'').join('')||'<p>No current alerts.</p>')}
function searchBox(){popup('Search workspace','<input id="query" aria-label="Search" placeholder="Product, SKU, property, owner or agreement"><div id="results"></div>');query.focus();(query.oninput=()=>{let has=(...xs)=>xs.some(x=>norm(x).includes(norm(query.value)));results.innerHTML=rows(p=>has(p.name,p.sku,p.owner,L[p.l].ip,L[p.l].ref))+L.map((a,i)=>has(a.ip,a.ref,a.owner)?'<div class="box row">'+esc(a.ip)+' · '+esc(a.ref)+btn('Terms','agreementForm('+i+')')+'</div>':'').join('')||'<p>No matches.</p>'})()}
function help(){popup('About this demo',`<div class="note warn">Public prototype. Use fictional data only. Records and compressed images stay in this browser profile. Anyone using it can read or change them. Clearing site data removes them.</div><h3>Try a release</h3><p>Open the All Star Cap and change Germany to France. Log submissions and decisions for each stage, then record release. Try the Daisy sweatshirt for a completed approval chain. Edits restart all four stages.</p><p>External decisions and references are self-reported. There is no portal connection, shared account, verified audit trail or legal clearance. Exports are for inspection only.</p><br>${btn('Reset sample workspace','resetDemo()')}`)}
function resetDemo(){if(confirm('Permanently remove your local changes and restore the sample workspace?')){localStorage.removeItem(key);location.reload()}}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();searchBox()}if(e.key==='Escape')nav.classList.remove('show')});
document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))nav.classList.remove('show')});
window.addEventListener('focus',render);render();


const columns=['SKU','Version','Category','Territory','Channel','Retailer','ShipDate'];
function sampleOrders(){return [columns,...P.map(p=>[p.sku,p.v,p.category,p.market,p.channel,p.buyer,p.launch])].map(x=>x.join('\t')).join('\n')}
function orderResults(data){
let lines=data.replace(/\r/g,'').split('\n').filter(s=>s.trim());
if(lines.length<2||lines.length>501||lines.shift().trim()!==columns.join('\t'))throw Error('Paste the template header followed by 1–500 tab-separated rows.');
return lines.map((line,i)=>{
let cells=line.split('\t').map(s=>s.trim()),[sku,version,category,market,channel,buyer,ship]=cells,p=P.find(p=>norm(p.sku)===norm(sku)),bad=[];
if(cells.length!==7||cells.some(v=>!v))bad.push('Missing or extra fields');
if(!ship||!/^\d{4}-\d{2}-\d{2}$/.test(ship)||isNaN(Date.parse(ship))||new Date(ship).toISOString().slice(0,10)!==ship)bad.push('Invalid date');
if(!p)bad.push('Unknown SKU');
if(!bad.length){
bad.push(...issues(p));
if(String(p.v)!==version)bad.push('Version mismatch');
for(let [k,v] of Object.entries({category,market,channel,buyer}))if(norm(p[k])!==norm(v))bad.push(dims[k]+' differs from product');
if(ship<day()||ship<p.launch||ship>L[p.l].end)bad.push('Ship date outside current launch-to-expiry window');
if(!p.img||p.g!==4||p.s!==4)bad.push('Release not recorded')}
return [i+1,...columns.map((_,j)=>cells[j]||''),p?L[p.l].ref:'',bad.length?'Hold':'Matches',bad.join(' / ')]})}
function batch(){
popup('Batch order check',`<p>Paste up to 500 sample rows from a spreadsheet with the header shown. Use tabs between fields and YYYY-MM-DD dates. The sample below uses your current products.</p><div class="note">Matches require the exact released version and sales context, active rights and shipment from launch through expiry. Results are a snapshot. Orders are never sent or saved.</div><label>Order lines<textarea id="sheet" rows="7" wrap="off" maxlength="500000">${esc(sampleOrders())}</textarea></label><br>${btn('Check order lines','inspectBatch()','shield','primary')}<div id="batchResults"></div>`);sheet.oninput=()=>batchResults.innerHTML=''}
function inspectBatch(){
try{
let rows=orderResults(sheet.value),count=rows.filter(r=>r[9]==='Hold').length;
batchResults.innerHTML=`<hr><div class="row"><b>${rows.length-count} match · ${count} held</b><button id="exportBatch">Export results CSV</button></div>`+rows.map(([n,sku,v,,,,,,,s,why])=>`<div class="note ${why?'warn':''}"><b>${n}. ${esc(sku)} · v${esc(v)} · ${s}</b><br>${esc(why)}</div>`).join('');
let checkTime=new Date().toISOString();exportBatch.onclick=()=>download('order-check.csv',[['Line',...columns,'Agreement','Result','Reasons','Checked UTC'],...rows.map(r=>[...r,checkTime])].map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv')
}catch(e){batchResults.textContent=e.message}}

