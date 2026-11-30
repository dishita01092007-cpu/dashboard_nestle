(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;document.documentElement.classList.add('js');
const esc=s=>s;
/* Theme */
const root=document.documentElement;let th=localStorage.getItem('th')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');
const setTh=t=>{th=t;root.dataset.theme=t;try{localStorage.setItem('th',t)}catch(e){}};setTh(th);
$('#theme').onclick=()=>{setTh(th==='dark'?'light':'dark');tick(440)};
/* Sound: synthesized, default off */
let ac=null,on=false;
function tick(f=660){if(!on)return;try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.05,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.15);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.16)}catch(e){}}
$('#snd').onclick=e=>{on=!on;if(on&&!ac)ac=new(window.AudioContext||window.webkitAudioContext)();e.target.textContent=on?'Sound on':'Sound off';e.target.setAttribute('aria-pressed',on);tick()};
/* Nav */
const nav=$('#nav');addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>60),{passive:true});
$('#burger').onclick=()=>$('#menu').classList.toggle('open');$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
const secs=$$('main section'),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#menu a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>io.observe(s));
/* Hero words + rotator */
$$('#h1 .line').forEach(l=>{const t=l.textContent;l.textContent='';t.split(' ').forEach((w,i)=>{const s=document.createElement('span');s.className='w';s.textContent=w+' ';s.style.animationDelay=(RM?0:i*.12)+'s';l.appendChild(s)})});
const R=['73.33% Overall Maturity Index.','5.3 Million Retail Outlets Connected.','18,000+ Monthly Hours Saved via Copilot.','Data, Workflows & Human Decisions.'];let ri=0;
if(!RM)setInterval(()=>{const e=$('#rot');e.style.opacity=0;setTimeout(()=>{e.textContent=R[ri=++ri%R.length];e.style.opacity=1},400)},2800);
/* Hero network SVG */
(()=>{const N=[['Factories',60,150],['Bhiwandi hub',200,70],['Distributors',200,230],['Sales officers',360,150],['Retail stores',520,80],['Shops (5.3M)',520,230]],E=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5]],ns='http://www.w3.org/2000/svg';
let h='';E.forEach(([a,b])=>h+=`<path class="e" d="M${N[a][1]} ${N[a][2]}L${N[b][1]} ${N[b][2]}"/>`);N.forEach(n=>h+=`<rect x="${n[1]-8}" y="${n[2]-8}" width="16" height="16"/><circle cx="${n[1]}" cy="${n[2]}" r="3"/><text x="${n[1]-20}" y="${n[2]+24}">${n[0]}</text>`);$('#netg').innerHTML=h})();
/* Data */
const TL=[['2019','MIDAS analytics launched.'],['2023','Transport Hub introduced.'],['Feb 2025','Analyst Meet.'],['Oct 2025','SAP S/4HANA upgrade announced.'],['Dec 2025','CMD mandate: "adopt AI in every aspect of what we do".'],['Jul 2026','AGM: technology investment expansion.']];
const tl=$('#tl');TL.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t[0];b.setAttribute('role','tab');b.onclick=()=>{$$('#tl button').forEach(x=>x.setAttribute('aria-selected',x===b));$('#tlbox').textContent=t[0]+': '+t[1];tick(520+i*60)};tl.appendChild(b);if(!i)b.click()});
const BA=[['Manual, paper-based factory and warehouse logs.','Pin-code-level blanket distribution planning.','Delayed visibility into shop-level demand.','Disconnected factory-to-depot transport routes.','Reactive customer grievance handling.'],['SAP S/4HANA unified digital core across stock, production and sales.','Sub-pin-code Map-Grid (geo-hash) micro-planning.','NesMitra direct retailer ordering and real-time Sales Officer App nudges.','Bhiwandi Distribution Centre Digital Twin and MAGGI transport optimization (~30% distance/tonne reduction claimed by former CMD).','3,500+ staff using Microsoft 365 Copilot; AI-enabled chat/voice customer care.']];
let bi=0;const rb=()=>{$('#balist').innerHTML=BA[bi].map(x=>`<li>${x}</li>`).join('');$('#ba').textContent='Showing: '+(bi?'AI- & data-powered Nestlé India':'Traditional FMCG operations')+' (click to switch)'};$('#ba').onclick=()=>{bi=1-bi;rb();tick()};rb();
const G=[['Online share of domestic sales','2018: 1.3%','2023: 6.7%',1.3,6.7,10],['Digital share of ad spend','2021: 33%','2025: 55%',33,55,60]];
$('#growth').innerHTML=G.map(g=>`<p>${g[0]}: ${g[1]} → ${g[2]}</p><div class="track"><div class="fill" data-w="${g[4]/g[5]*100}"></div></div>`).join('');
const L=[['Data Sources',0,'Retailer orders (NesMitra), redistributor data, consumer care feedback, factory monitoring, e-commerce sales.','Company disclosures.','Humans validate source data quality and ownership.'],
['Core Business Systems',0,'SAP S/4HANA (central ERP), Sales Officer App, Digital Manufacturing, Transport Hub.','Company disclosures.','Process owners confirm records before downstream use.'],
['Data Joining & Standardization',1,'Common data store / cloud integration layer, inferred as necessary to unify store IDs across systems.','Author inference: not explicitly published by Nestlé India.','Data stewards own standards and reconciliation.'],
['Intelligent Tools',0,'MIDAS analytics, ML/AI forecasting, geo-hash Map-grid planning, Bhiwandi Digital Twin, Microsoft 365 Copilot and generative AI.','Company disclosures.','Planners review model outputs; drift audits.'],
['Human Business Decisions',0,'Demand and material planning, shop-level sales action, distribution and transport routing, consumer response and product updates.','Company disclosures.','Final accountability stays with people.']];
$('#layers').innerHTML=L.map((l,i)=>`<button class="${l[1]?'inf':''}" aria-pressed="false" data-l="INSPECT"><span>Layer ${i+1}: ${l[0]}</span><span>${l[1]?'Inferred':'Disclosed'}</span></button>`).join('');
$$('#layers button').forEach((b,i)=>b.onclick=()=>{$$('#layers button').forEach(x=>x.setAttribute('aria-pressed',x===b));const l=L[i];$('#lbox').innerHTML=`<b>${l[0]}</b><p>${l[2]}</p><p><b>Evidence:</b> ${l[3]}</p><p><b>Human-in-the-loop:</b> ${l[4]}</p>`;tick(500)});
const D=[['Digital Strategy',4,'Sustained leadership backing since 2019 and rising tech spend (CMD Manish Tiwary, Jul 2026).','No published India-specific digital budget, dated roadmap or ROI targets.'],
['Technology Adoption',4,'Enterprise-wide SAP S/4HANA, AI forecasting, factory digitization and Copilot.','No public disclosure on industrial robotics, IoT sensor density or cloud architecture.'],
['Data & Analytics',4,'MIDAS, shop-level NesMitra telemetry, redistributor links and map-grid planning drive sales decisions.','Forecast accuracy metrics are not publicly reported.'],
['Process Integration',3,'SAP S/4HANA core and 2023 Transport Hub connect key workflows.','Management acknowledges end-to-end supply-chain integration remains incomplete.'],
['Customer Experience',4,'Digital ad share 55%, direct e-commerce 6.7%, quick commerce >50% of online sales (mid-2025), NesMitra.','Personalized marketing conversion outcomes remain unpublished.'],
['People & Culture',3,'Copilot saves ~18,000 hrs/month across 3,500+ users; training reached 97% permanent staff / 99.6% workforce (164,000+ hours, 2025-26).','Digital-specific skill metrics are unsegregated; turnover rose from 5.1% to 12.9%.']];
const LV=['','Initial','Developing','Established','Advanced','Optimised'];
$('#bars').innerHTML=D.map(d=>`<button aria-pressed="false" data-l="INSPECT"><span>${d[0]}</span><span class="track"><span class="fill ${d[1]<4?'l3':''}" style="display:block" data-w="${d[1]*20}"></span></span><span>${d[1]}/5 ${LV[d[1]]}</span></button>`).join('');
$$('#bars button').forEach((b,i)=>b.onclick=()=>{$$('#bars button').forEach(x=>x.setAttribute('aria-pressed',x===b));const d=D[i];$('#sbox').innerHTML=`<b>${d[0]}: ${d[1]}/5 (${LV[d[1]]})</b><p><b>Evidence:</b> ${d[2]}</p><p><b>Why not Level 5?</b> ${d[3]}</p>`;tick(560)});
const S=[{t:'Scenario 1: Attribution & ROI dilemma (R1)',c:'Q2 FY27 standalone profit rose 36.3% to ₹1,026.8 Cr, grievances fell from 14,064 to 5,701, and advertising spend jumped 46%. BCG & CGF (2026): only 18% of CPG firms achieved impactful AI growth; over 50% do not measure AI impact. How should leadership evaluate AI\'s contribution?',o:[['Credit AI for the full profit and grievance improvement.',0,'Flawed: without isolated before-and-after baselines, other drivers (ad spend, pricing, demand) are mixed in.'],['Build an AI Results Scorecard with before-and-after baselines.',1,'Correct. Track forecast accuracy, stock shortages, service levels and transport costs (Recommendation 1).'],['Ignore AI impact until competitors publish theirs.',0,'Leaves ROI unmeasured, the exact gap the BCG & CGF finding warns about.']]},
{t:'Scenario 2: Data quality & forecasting drift (R5, R3)',c:'Former CMD Suresh Narayanan warned that "poor input gives poor output". Quick commerce already drives over half of online sales, raising platform dependence. What if unstandardized shop data feeds automated replenishment unattended?',o:[['Let automation run; models self-correct.',0,'Risks stock-outs in some outlets and overstocking in others as drift goes unnoticed.'],['Keep human-in-the-loop validation and assign data owners.',1,'Correct. Named ownership and drift checks protect forecast quality (Recommendation 4).'],['Stop using shop-level data entirely.',0,'Throws away the telemetry that drives sales decisions.']]},
{t:'Scenario 3: Process fragmentation & turnover (R4)',c:'Shop-to-raw-material supply chain links are still partially manual (Process Integration 3/5), while employee turnover rose from 5.1% to 12.9%. Which intervention gives the most durable resilience?',o:[['Hire faster to replace leavers.',0,'Does not capture know-how; manual steps stay person-dependent.'],['Unify end-to-end records and add role-based digital training.',1,'Correct. Recommendations 2 and 3 together reduce institutional know-how loss.'],['Add one more standalone tool.',0,'Adds fragmentation instead of integration.']]}];
let si=0;const rs=()=>{const s=S[si];$('#simbox').innerHTML=`<h3>${s.t}</h3><p>${s.c}</p>`+s.o.map((o,i)=>`<button class="opt" data-i="${i}">${o[0]}</button>`).join('')+'<p id="fb" aria-live="polite"></p><button class="seg" id="nx">'+(si<2?'Next scenario':'Restart')+'</button>';
$$('.opt').forEach(b=>b.onclick=()=>{const o=s.o[b.dataset.i];b.classList.add(o[1]?'good':'bad');$('#fb').textContent=o[2];tick(o[1]?700:300)});$('#nx').onclick=()=>{si=(si+1)%3;rs()}};rs();
const RM_=[['AI Results Scorecard',0,6,'Risk R1'],['End-to-End Process Integration',6,18,'Process Integration 3/5 to 4+'],['Role-Based Digital & AI Training',6,12,'Risk R4'],['Data & AI Governance Rules',0,12,'Risks R2 & R5'],['Consent-Based Personalised Offers (pilot)',12,24,'Pilot on clean data']];
const RD=['Track before-and-after forecast accuracy, stock shortages, service levels and transport costs.','Connect shop orders to factories and suppliers on unified records; cut manual interventions.','Tailor training for sales officers, planners and factory teams; measure test scores, adoption, retention.','Named owners for datasets/models; maintain ISO 27001:2022 controls; run recovery/drift audits.','Pilot targeted promotions and conversational support; measure repeat purchases and resolution times.'];
$('#gantt').innerHTML=RM_.map((r,i)=>`<div class="gr"><button data-i="${i}">Priority ${i+1}: ${r[0]}</button><div class="gt"><i style="left:${r[1]/24*100}%;width:${(r[2]-r[1])/24*100}%"></i></div></div>`).join('')+'<p class="panel" id="gd" aria-live="polite">Months 0 to 24. Select an action.</p>';
$$('#gantt button').forEach(b=>b.onclick=()=>{const i=b.dataset.i,r=RM_[i];$('#gd').innerHTML=`<b>${r[0]} (months ${r[1]}–${r[2]})</b><br>${RD[i]} Closes: ${r[3]}.`;tick()});
const GP=[['Unpublished AI ROI','Claims cannot be verified','Priority 1','R1'],['Unjoined supply-chain processes','Manual interventions, slower response','Priority 2','Process'],['Digital skill gaps and turnover','Know-how loss','Priority 3','People'],['Data/AI governance and cyber risk','Forecast drift, security exposure','Priority 4','Governance'],['Clean data ready for personalisation','Untested conversion value','Priority 5','Customer']];
const fl=['All','R1','Process','People','Governance','Customer'];
const rg=f=>{$('#gaps').innerHTML=GP.filter(g=>f==='All'||g[3]===f).map(g=>`<div><b>Gap:</b> ${g[0]} → <b>Effect:</b> ${g[1]} → <b>Action:</b> ${g[2]}</div>`).join('');$$('#filters button').forEach(b=>b.classList.toggle('on',b.textContent===f))};
$('#filters').innerHTML=fl.map(f=>`<button>${f}</button>`).join('');$$('#filters button').forEach(b=>b.onclick=()=>rg(b.textContent));rg('All');
/* Scroll-in bars */
const bio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('.fill',e.target).forEach(f=>f.style.width=f.dataset.w+'%');bio.unobserve(e.target)}}));[$('#bars'),$('#growth')].forEach(e=>bio.observe(e));
$$('.fill').forEach(f=>{if(RM)f.style.width=f.dataset.w+'%'});
$('#bars').querySelectorAll('.fill');
/* Presentation mode */
let pm=false,idx=0;const pr=$('#prog');
const go=i=>{idx=Math.max(0,Math.min(secs.length-1,i));secs[idx].scrollIntoView({behavior:'auto'});pr.textContent=(idx+1)+' / '+secs.length};
function pmode(v){pm=v;document.body.classList.toggle('pm',v);pr.hidden=!v;$('#pres').textContent=v?'Exit (Esc)':'Presentation Mode';
if(v){idx=Math.max(0,secs.findIndex(s=>s.getBoundingClientRect().bottom>200));go(idx);try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()}catch(e){}}else if(document.fullscreenElement)document.exitFullscreen()}
$('#pres').onclick=()=>pmode(!pm);$('#pres2').onclick=()=>pmode(true);
addEventListener('keydown',e=>{if(!pm||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowDown'||e.key==='PageDown'){e.preventDefault();go(idx+1)}else if(e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();go(idx-1)}else if(e.key==='Escape')pmode(false)});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&pm)pmode(false)});
/* Cursor */
const cur=$('#cur');if(matchMedia('(hover:hover) and (pointer:fine)').matches){let x=0,y=0,cx=0,cy=0;addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY});
(function f(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(f)})();
document.addEventListener('mouseover',e=>{const t=e.target.closest('button,a,summary');cur.classList.toggle('big',!!t);cur.dataset.l=t&&t.dataset.l||''})}
})();
