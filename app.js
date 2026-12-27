const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=(n,d=2)=>'৳'+Number(n).toLocaleString('en-IN',{minimumFractionDigits:d,maximumFractionDigits:d});
const fmt0=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const pct=n=>(n>=0?'▲ +':'▼ ')+Math.abs(n).toFixed(2)+'%';
const cls=n=>n>=0?'up':'down';
/* ---------- Market data (MarketPulse listed companies) ---------- */
const STOCKS=[
['NVTC','NovaTech Systems','Technology',284.50,2.84,1820000,14.2,1.8,'Cloud software and payment rails for banks and retailers across South Asia.'],
['DHBN','Dhaka Commerce Bank','Banking',96.30,1.12,3410000,9.6,3.4,'A retail and SME bank with 214 branches and a fast-growing mobile channel.'],
['PHRM','PharmaGen Laboratories','Pharma',512.75,-0.64,486000,21.4,2.1,'Generic medicines and vaccines exported to 38 countries.'],
['ENRG','Padma Energy','Energy',148.20,3.41,1290000,12.8,4.2,'Gas distribution and a 450 MW combined-cycle power plant.'],
['FOOD','FreshFoods Consumer','FMCG',338.60,0.92,764000,24.6,2.6,'Packaged foods, dairy and beverages sold in 62,000 outlets.'],
['TELC','BanglaLink Telecom','Telecom',121.45,-1.38,2980000,11.3,5.1,'Mobile and fibre operator serving 41 million subscribers.'],
['TXTL','ThreadWorks Textiles','Textile',67.80,4.26,2140000,8.9,1.2,'Denim and knitwear exporter supplying European fashion houses.'],
['SHIP','BayBridge Shipping','Transport',189.35,1.74,642000,13.5,3.0,'Container shipping and port logistics on regional trade lanes.'],
['CEMT','StonePeak Cement','Construction',112.60,-0.88,918000,10.7,2.9,'Cement producer with plants in Chattogram and Sylhet.'],
['INSR','ShieldLife Insurance','Banking',78.25,2.15,533000,15.1,1.6,'Life and health insurer with 1.9 million policyholders.'],
['RETL','CityMart Retail','FMCG',226.90,1.58,811000,19.8,1.9,'Supermarket and e-commerce chain with 96 stores nationwide.'],
['SOLR','SunGrid Renewables','Energy',174.15,5.62,1670000,27.3,0.8,'Rooftop solar, mini-grids and battery storage projects.'],
['FINC','MicroFin Capital','Banking',54.40,-2.04,1240000,7.8,3.9,'Microfinance and agent banking for rural households.'],
['MEDD','MediDevice Health','Pharma',401.20,1.96,389000,23.7,1.4,'Hospital equipment, diagnostics and telemedicine platforms.'],
['AUTO','RoadStar Motors','Transport',263.55,-0.42,472000,16.4,2.3,'Commercial vehicles, motorcycles and EV assembly.'],
['AGRI','GreenHarvest Agro','FMCG',88.70,3.08,976000,12.1,2.8,'Seeds, fertiliser and cold-chain storage for farmers.'],
['DATA','CloudNest Data','Technology',356.80,4.91,689000,31.5,0.6,'Data centres and managed cloud for government and fintech.'],
['REAL','Skyline Properties','Construction',143.95,0.67,1050000,14.9,2.2,'Residential towers and commercial space in Dhaka and Narayanganj.'],
['GOLD','Aurum Jewellers','FMCG',498.30,-1.17,298000,18.6,1.1,'Gold jewellery retail with 34 showrooms and hallmarking labs.'],
['PORT','HarbourPort Logistics','Transport',201.65,2.33,557000,13.9,3.6,'Inland container depots, warehousing and customs brokerage.'],
['EDUT','LearnSphere Education','Technology',97.50,1.44,843000,20.2,1.0,'Online courses and school management software.'],
['WATR','AquaPure Utilities','Energy',76.85,0.58,621000,11.8,4.6,'Water treatment and distribution for industrial zones.'],
['STEEL','IronCore Steel','Construction',129.40,-2.71,1380000,9.4,2.4,'Re-rolling mills producing rods and structural steel.'],
['TOUR','DeltaVoyage Travel','Transport',64.20,6.18,1920000,17.6,0.9,'Online travel, river cruises and hotel partnerships.']
].map(([sym,name,sector,price,change,volume,pe,div,about],i)=>({sym,name,sector,price,change,volume,pe,div,about,seed:i*37+11,
open:+(price/(1+change/100)).toFixed(2),high:+(price*1.018).toFixed(2),low:+(price*0.982).toFixed(2),
mcap:Math.round(price*volume/38),hi52:+(price*1.34).toFixed(2),lo52:+(price*0.68).toFixed(2),eps:+(price/pe).toFixed(2)}));
const bySym=s=>STOCKS.find(x=>x.sym===s);
const INDICES=[['MPX All Share',6284.17,0.84],['MPX Blue Chip 30',2147.52,1.06],['MPX Technology',1189.34,2.41],['MPX Banking',942.68,0.37]];
const NEWS=[
['Technology','NovaTech wins payment-rail contract with three banks','NovaTech Systems signed a five-year deal to run instant-payment switching for three mid-sized banks, a contract analysts value at ৳210 crore. Shares rose for a third straight session as trading volume doubled its monthly average.','images/chart-screen.jpg','Today, 11:42 AM'],
['Energy','SunGrid commissions 80 MW solar park in Rangpur','SunGrid Renewables switched on its largest solar park to date, lifting installed capacity past 300 MW. Management guided for 22% revenue growth this year as corporate rooftop orders accelerate.','images/towers.jpg','Today, 10:15 AM'],
['Banking','Dhaka Commerce Bank profit rises 18% on SME lending','Quarterly profit climbed as SME disbursement grew 26% and the non-performing loan ratio eased to 4.1%. The board declared a 15% cash dividend, subject to shareholder approval at next month\u2019s AGM.','images/laptop-charts.jpg','Today, 09:30 AM'],
['Textile','ThreadWorks order book full until March, CEO says','Denim exporter ThreadWorks told investors its order book is booked through March, with two new European buyers added this quarter. Capacity expansion at the Gazipur plant finishes in January.','images/desk.jpg','Yesterday, 4:48 PM'],
['Pharma','PharmaGen receives approval for new diabetes drug','Regulators approved PharmaGen\u2019s once-weekly diabetes therapy for local sale, with export filings planned in 12 markets. Brokers estimate peak annual sales of ৳340 crore within three years.','images/research.jpg','Yesterday, 2:20 PM'],
['Transport','DeltaVoyage bookings jump 41% ahead of winter season','River-cruise and Cox\u2019s Bazar packages drove a sharp rise in advance bookings. DeltaVoyage added two new vessels and raised full-year guidance for the second time this year.','images/phone-trading.jpg','Yesterday, 12:05 PM'],
['Markets','Blue chips lead broad rally as turnover crosses ৳1,400 crore','The MPX All Share closed higher for a fourth session, led by technology and energy names. Advancers outnumbered decliners 168 to 74 as institutional buying returned after the earnings season.','images/ticker-board.jpg','Yesterday, 3:35 PM'],
['Construction','StonePeak cuts prices as coal costs ease','Cement maker StonePeak reduced bag prices by ৳18 as imported coal softened, a move dealers say could lift construction demand in the dry season. Margins are expected to hold on lower energy costs.','images/paper-chart.jpg','Mon, 1:12 PM'],
['Technology','CloudNest opens second data centre in Gazipur','CloudNest Data inaugurated a 12 MW facility built to Tier III standards, anchoring government cloud workloads. The company says utilisation of its first site already exceeds 85%.','images/terminal.jpg','Mon, 10:40 AM'],
['FMCG','FreshFoods launches fortified milk line nationwide','FreshFoods Consumer rolled out vitamin-fortified milk in 62,000 outlets, targeting school-age nutrition. Distribution expansion into 14 new districts is planned before Ramadan.','images/team.jpg','Sun, 5:26 PM'],
['Energy','Padma Energy signs gas supply extension to 2032','Padma Energy extended its gas supply agreement, securing fuel for its 450 MW plant and calming investor worries about shortages. The stock has gained 19% this quarter.','images/trading-desk.jpg','Sun, 11:18 AM'],
['Markets','Retail investors open record 84,000 BO accounts in November','New brokerage accounts hit a monthly record as mobile onboarding cut paperwork to minutes. MarketPulse data shows first-time investors now account for 31% of daily turnover.','images/laptop-trading.jpg','Sat, 9:02 AM']];
/* ---------- storage & account ---------- */
const store={get(k,d){try{const v=localStorage.getItem('mp_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('mp_'+k,JSON.stringify(v))}};
const session=()=>store.get('session',null);
const users=()=>store.get('users',{});
async function hashPw(pw,salt){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+pw));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=0;for(const c of salt+pw)h=(h*31+c.charCodeAt(0))>>>0;return 'h'+h}}
function myData(){const s=session();if(!s)return null;const all=store.get('data',{});if(!all[s.email]){all[s.email]={watch:['NVTC','DHBN','SOLR'],cash:1000000,holdings:{NVTC:{qty:120,avg:251.40},DHBN:{qty:500,avg:88.10}},orders:[],alerts:[],plan:'Free',lessons:[]};store.set('data',all)}return all[s.email]}
function saveData(d){const s=session();if(!s)return;const all=store.get('data',{});all[s.email]=d;store.set('data',all)}
function requireLogin(next){if(session())return true;toast('Please log in first — your portfolio is waiting.');setTimeout(()=>location.href='login.html?next='+encodeURIComponent(next||location.pathname.split('/').pop()),700);return false}
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3400)}
function modal(html){const bg=document.createElement('div');bg.className='modalbg';bg.innerHTML=`<div class="modal" role="dialog">${html}</div>`;bg.onclick=e=>{if(e.target===bg)bg.remove()};document.body.appendChild(bg);return bg}
/* ---------- seeded series, sparklines, candles ---------- */
function rng(seed){let s=seed*9973+7;return()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648}}
function series(stock,n,drift){const r=rng(stock.seed+n);let p=stock.price/(1+(drift||stock.change)/100);const out=[];for(let i=0;i<n;i++){p*=1+(r()-0.46)*0.018;out.push(p)}const k=stock.price/out[n-1];return out.map(v=>v*k)}
function spark(stock,w=96,h=30){const pts=series(stock,24),min=Math.min(...pts),max=Math.max(...pts),rg=(max-min)||1;
const d=pts.map((p,i)=>`${(i/(pts.length-1)*w).toFixed(1)},${(h-3-(p-min)/rg*(h-6)).toFixed(1)}`).join(' ');
return `<svg width="${w}" height="${h}" aria-hidden="true"><polyline points="${d}" fill="none" stroke="${stock.change>=0?'#059669':'#e11d48'}" stroke-width="2" stroke-linejoin="round"/></svg>`}
function drawCandles(cv,stock,range,showMA){
 const n={'1D':39,'1W':35,'1M':44,'3M':60,'1Y':72}[range]||44;
 const closes=series(stock,n,stock.change*({'1D':1,'1W':2.2,'1M':4,'3M':7,'1Y':14}[range]||1));
 const r=rng(stock.seed+n*3);const candles=closes.map((c,i)=>{const o=i?closes[i-1]:c*0.998;return{o,h:Math.max(o,c)*(1+r()*0.006),l:Math.min(o,c)*(1-r()*0.006),c,v:0.4+r()}});
 const ctx=cv.getContext('2d'),W=cv.width,H=cv.height,padL=64,padR=14,padT=18,volH=52,padB=30+volH;
 const dark=document.body.classList.contains('dark');
 let min=Math.min(...candles.map(c=>c.l)),max=Math.max(...candles.map(c=>c.h));const pad=(max-min)*0.08;min-=pad;max+=pad;
 const X=i=>padL+(W-padL-padR)*(i+0.5)/n, Y=p=>padT+(H-padT-padB)*(1-(p-min)/(max-min));
 ctx.clearRect(0,0,W,H);ctx.font='12px ui-monospace,monospace';
 for(let i=0;i<=4;i++){const p=min+(max-min)*i/4,y=Y(p);ctx.strokeStyle=dark?'#1d3042':'#e3eaf0';ctx.beginPath();ctx.moveTo(padL,y);ctx.lineTo(W-padR,y);ctx.stroke();ctx.fillStyle=dark?'#93a7ba':'#5b6b7c';ctx.fillText(p.toFixed(1),8,y+4)}
 const bw=Math.max(3,(W-padL-padR)/n*0.62);
 candles.forEach((c,i)=>{const up=c.c>=c.o,col=up?'#059669':'#e11d48';ctx.strokeStyle=col;ctx.fillStyle=col;
  ctx.beginPath();ctx.moveTo(X(i),Y(c.h));ctx.lineTo(X(i),Y(c.l));ctx.stroke();
  const y1=Y(Math.max(c.o,c.c)),y2=Y(Math.min(c.o,c.c));ctx.fillRect(X(i)-bw/2,y1,bw,Math.max(2,y2-y1));
  ctx.globalAlpha=0.45;const vh=volH*c.v;ctx.fillRect(X(i)-bw/2,H-30-vh,bw,vh);ctx.globalAlpha=1});
 if(showMA){ctx.strokeStyle='#d97706';ctx.lineWidth=2;ctx.beginPath();let started=false;
  closes.forEach((c,i)=>{if(i<6)return;const ma=closes.slice(i-6,i+1).reduce((a,b)=>a+b,0)/7;const x=X(i),y=Y(ma);started?ctx.lineTo(x,y):ctx.moveTo(x,y);started=true});ctx.stroke();ctx.lineWidth=1}
 ctx.fillStyle=dark?'#93a7ba':'#5b6b7c';
 ctx.fillText(range==='1D'?'10:00 AM':range==='1Y'?'12 months ago':'Start',padL,H-8);
 const last=stock.price;ctx.strokeStyle='#06b6d4';ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(padL,Y(last));ctx.lineTo(W-padR,Y(last));ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle='#0891b2';ctx.fillText('৳'+last.toFixed(2),W-padR-58,Y(last)-6);
}
/* ---------- watchlist ---------- */
function isWatched(sym){const d=myData();return d?d.watch.includes(sym):false}
function toggleWatch(sym){if(!requireLogin())return;const d=myData();const i=d.watch.indexOf(sym);
 if(i>=0){d.watch.splice(i,1);toast(sym+' removed from your watchlist.')}else{d.watch.push(sym);toast('★ '+sym+' added to your watchlist.')}
 saveData(d);$$('[data-watch="'+sym+'"]').forEach(b=>{b.classList.toggle('on',d.watch.includes(sym));b.textContent=d.watch.includes(sym)?'★':'☆'})}
function watchBtn(sym){const on=isWatched(sym);return `<button class="watch ${on?'on':''}" data-watch="${sym}" onclick="toggleWatch('${sym}')" aria-label="Watch ${sym}" title="Watchlist">${on?'★':'☆'}</button>`}
/* ---------- header / footer ---------- */
function renderChrome(){
 const tape=STOCKS.map(s=>`<span><b>${s.sym}</b> ৳${s.price.toFixed(2)} <span class="${cls(s.change)}">${pct(s.change)}</span></span>`).join('');
 const s=session();
 const auth=s?`<a href="dashboard.html" style="color:#a5f3fc;font-weight:750">👤 ${s.name.split(' ')[0]}</a> <button class="iconbtn" id="logoutBtn">Log out</button>`
  :`<a href="login.html" style="color:#e8f0f7;font-weight:750">Log in</a> <a class="btn small" href="signup.html">Open account</a>`;
 const h=$('#siteHeader');if(h)h.innerHTML=`<header class="site"><div class="tape" aria-hidden="true"><div class="tape-track">${tape}${tape}</div></div>
 <div class="nav"><a class="logo" href="index.html">Market<i>Pulse</i></a>
 <nav id="mainNav"><a href="index.html">Overview</a><a href="markets.html">Markets</a><a href="news.html">News</a><a href="learn.html">Learn</a><a href="dashboard.html">Portfolio</a><a href="about.html">About</a></nav>
 <button class="iconbtn" id="themeBtn" aria-label="Toggle theme">🌙</button>${auth}
 <button class="iconbtn" id="menuBtn" aria-label="Menu">☰</button></div></header>`;
 const f=$('#siteFooter');if(f)f.innerHTML=`<footer class="site"><div class="wrap"><div class="fgrid">
 <div><a class="logo" href="index.html">Market<i>Pulse</i></a><p>Live prices, charts, watchlists and a practice portfolio for Bangladesh investors — clear numbers, no noise.</p>
 <p class="mono">MPX All Share <b style="color:#fff">6,284.17</b> <span class="up">▲ +0.84%</span></p></div>
 <div><b style="color:#fff">Markets</b><p><a href="markets.html">Stock screener</a><br><a href="index.html#movers">Top movers</a><br><a href="news.html">Market news</a><br><a href="learn.html">Investor academy</a></p></div>
 <div><b style="color:#fff">Your account</b><p><a href="dashboard.html">Portfolio</a><br><a href="signup.html">Open account</a><br><a href="login.html">Log in</a><br><a href="forgot.html">Reset password</a></p></div>
 <div><b style="color:#fff">Company</b><p><a href="about.html">About MarketPulse</a><br><a href="contact.html">Contact</a><br><a href="faq.html">FAQ</a><br><a href="about.html#pricing">Pricing</a></p></div></div>
 <hr style="border-color:#1d3042;margin:30px 0 18px"><p style="font-size:13px">© 2026 MarketPulse Ltd, Gulshan Avenue, Dhaka. Investing involves risk; prices can fall as well as rise. Practice-portfolio trades use virtual funds and never touch real money.</p></div></footer>`;
 if(store.get('theme','dark')==='dark')document.body.classList.add('dark');
 const tb=$('#themeBtn');const syncIcon=()=>{if(tb)tb.textContent=document.body.classList.contains('dark')?'☀️':'🌙'};syncIcon();
 if(tb)tb.onclick=()=>{document.body.classList.toggle('dark');store.set('theme',document.body.classList.contains('dark')?'dark':'light');syncIcon();document.dispatchEvent(new Event('themechange'))};
 const mb=$('#menuBtn');if(mb)mb.onclick=()=>$('#mainNav').classList.toggle('open');
 const lb=$('#logoutBtn');if(lb)lb.onclick=()=>{store.set('session',null);toast('Logged out. See you at the next bell 🔔');setTimeout(()=>location.href='index.html',600)};
}
document.addEventListener('DOMContentLoaded',renderChrome);
function stockRow(s,extra=''){return `<tr><td><a class="sym" href="stock.html?s=${s.sym}">${s.sym}</a><span class="co">${s.name} · ${s.sector}</span></td>
<td>${spark(s)}</td><td class="mono"><b>${fmt(s.price)}</b></td><td class="mono ${cls(s.change)}">${pct(s.change)}</td>
<td class="mono">${(s.volume/100000).toFixed(1)} lakh</td><td class="mono">${s.pe.toFixed(1)}</td><td class="mono">${s.div.toFixed(1)}%</td>
<td>${watchBtn(s.sym)} <a class="btn small" href="stock.html?s=${s.sym}">Trade</a>${extra}</td></tr>`}
const TBL_HEAD=`<thead><tr><th>Company</th><th>Trend</th><th>Price</th><th>Change</th><th>Volume</th><th>P/E</th><th>Div yield</th><th></th></tr></thead>`;
