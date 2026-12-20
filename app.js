"use strict";
const paths={
 wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 8V6a3 3 0 0 1 3-3h11"/><path d="M21 11h-5a2 2 0 0 0 0 4h5"/><path d="M16 13h.1"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',
 sliders:'<path d="M4 6h7m4 0h5M4 12h2m4 0h10M4 18h10m4 0h2"/><circle cx="13" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 spark:'<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z"/><path d="m19 2 .8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8L19 2Z"/>',
 settings:'<path d="M9 3h6l.6 3 2 .9 2.6-1.3 3 5-2.3 2 .1 2 2.1 2-3 5-2.8-1.2-2 .9-.7 2.7H9l-.6-2.8-2-.9-2.6 1.3-3-5 2.3-2-.1-2L1 9l3-5 2.8 1.2 2-.9L9 3Z" transform="translate(2 1) scale(.83)"/><circle cx="12" cy="12" r="3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
 down:'<path d="M12 4v15m-6-6 6 6 6-6"/>', up:'<path d="M12 20V5m-6 6 6-6 6 6"/>',
 pig:'<path d="M5 10c1-4 5-6 10-5l3-2v4l3 3v5h-3l-1 4h-3l-.5-3h-4L9 19H6l-.6-4C2 14 2 11 4 10"/><path d="M15 9h.1M8 7l4-.4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 food:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18m11 0V3c-4 2-5 7-5 11h5"/>',
 home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>',
 car:'<path d="m4 11 2-6h12l2 6M3 11h18v7H3Zm2 7v3m14-3v3M6 14h2m8 0h2"/>',
 wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-10 4a5 5 0 0 1 6 0"/><circle cx="12" cy="20" r="1"/>',
 bag:'<path d="M4 8h16l1 13H3L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
 heart:'<path d="M20 5c-3-3-6-1-8 2-2-3-5-5-8-2-4 4 0 9 8 15 8-6 12-11 8-15Z"/>',
 dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
 edit:'<path d="m4 16 12-12 4 4L8 20H4Z M13 7l4 4"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6"/>',
 send:'<path d="m3 3 19 9-19 9 4-9-4-9Zm4 9h15"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.1"/>'
};
const icon=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(paths[n]||paths.dots)+'</svg>';
const cats=[
 {id:"makan",name:"Makan & minum",icon:"food",color:"#638d58",bg:"#e7f0df"},
 {id:"kos",name:"Kos",icon:"home",color:"#365e4d",bg:"#e0ece3"},
 {id:"transport",name:"Transportasi",icon:"car",color:"#d69b57",bg:"#faecd9"},
 {id:"internet",name:"Pulsa & internet",icon:"wifi",color:"#8394bd",bg:"#e9edf9"},
 {id:"belanja",name:"Kebutuhan",icon:"bag",color:"#b27a9b",bg:"#f5e7ef"},
 {id:"sehat",name:"Kesehatan",icon:"heart",color:"#be765c",bg:"#f9e8df"},
 {id:"lain",name:"Hiburan & lainnya",icon:"dots",color:"#a7afa5",bg:"#edf0ec"}
];
const cat=id=>cats.find(c=>c.id===id)||cats[6];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=()=>iso(new Date());
const currentMonth=()=>today().slice(0,7);
const dateObj=s=>new Date(s+"T12:00:00");
const daysIn=m=>new Date(+m.slice(0,4),+m.slice(5,7),0).getDate();
const fmt=n=>"Rp"+Math.round(Number(n)||0).toLocaleString("id-ID");
const short=n=>n>=1000000?(n/1000000).toLocaleString("id-ID",{maximumFractionDigits:1})+" jt":n>=1000?Math.round(n/1000)+" rb":String(Math.round(n));
const dateFmt=(s,opts={day:"numeric",month:"short",year:"numeric"})=>dateObj(s).toLocaleDateString("id-ID",opts);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
const sum=(a,fn)=>a.reduce((v,x)=>v+fn(x),0);
const blankPlan=()=>({income:0,target:0,period:"monthly",daily:0,budgets:{},bills:[]});
const storageKey="dompetkost_v1";
function demoData(){
 const m=currentMonth(),d=+today().slice(-2), day=n=>m+"-"+pad(Math.max(1,Math.min(d,n)));
 const tx=[
  ["Sewa kamar","expense",850000,"kos",1],["Belanja bulanan","expense",145000,"belanja",2],
  ["Paket internet","expense",85000,"internet",3],["Makan siang","expense",18000,"makan",d],
  ["Kopi & camilan","expense",22000,"makan",d-1],["Ojek ke kampus","expense",16000,"transport",d-1],
  ["Makan malam","expense",24000,"makan",d-2],["Sabun dan deterjen","expense",38000,"belanja",d-3],
  ["Makan siang","expense",20000,"makan",d-4],["Transportasi","expense",12000,"transport",d-5],
  ["Makan & minum","expense",31000,"makan",d-6],["Tabungan awal","save",250000,"lain",2]
 ].map((a,i)=>({id:"demo"+i,name:a[0],type:a[1],amount:a[2],cat:a[3],date:day(a[4]),goalId:a[1]==="save"?"g1":""}));
 return {version:1,demo:true,name:"Anak Kos",plans:{[m]:{income:3500000,target:400000,period:"monthly",daily:0,budgets:{kos:850000,makan:1000000,transport:250000,internet:100000,belanja:250000,sehat:150000,lain:200000},bills:[{id:"b1",name:"Listrik kos",amount:100000,day:23,cat:"kos",txId:""}] }},tx,goals:[{id:"g1",name:"Dana darurat",target:2000000}]};
}
function readState(){
 try{const x=JSON.parse(localStorage.getItem(storageKey));return x&&validData(x)?x:demoData()}catch{return demoData()}
}
function validData(x){
 const num=n=>typeof n==="number"&&Number.isFinite(n)&&n>=0&&n<=1e12;
 const date=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(dateObj(s).getTime())&&iso(dateObj(s))===s;
 return x&&x.version===1&&typeof x.name==="string"&&typeof x.demo==="boolean"&&x.plans&&typeof x.plans==="object"&&
 Object.entries(x.plans).every(([m,p])=>/^\d{4}-(0[1-9]|1[0-2])$/.test(m)&&p&&num(p.income)&&num(p.target)&&num(p.daily)&&["weekly","monthly"].includes(p.period)&&p.budgets&&Object.values(p.budgets).every(num)&&
 (p.bills===undefined||Array.isArray(p.bills)&&p.bills.every(b=>b&&typeof b.id==="string"&&typeof b.name==="string"&&num(b.amount)&&Number.isInteger(b.day)&&b.day>=1&&b.day<=31&&cats.some(c=>c.id===b.cat)&&typeof b.txId==="string")))&&
 Array.isArray(x.goals)&&x.goals.every(g=>g&&typeof g.id==="string"&&typeof g.name==="string"&&num(g.target))&&
 Array.isArray(x.tx)&&x.tx.every(t=>t&&typeof t.id==="string"&&typeof t.name==="string"&&["expense","income","save","withdraw"].includes(t.type)&&num(t.amount)&&date(t.date)&&cats.some(c=>c.id===t.cat)&&typeof t.goalId==="string");
}
let state=readState(),month=currentMonth(),page="dashboard",chartMode="days",filterType="all",filterCat="all",query="",chat=[],aiAvailable=false,cloud=false,busy=false;
let installPrompt=null,workerRegistration=null;
const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const navs=[["dashboard","Dashboard","grid"],["transactions","Transaksi","list"],["budget","Anggaran","sliders"],["savings","Tabungan","pig"],["assistant","Asisten AI","spark"],["settings","Pengaturan","settings"]];
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(state));return true}catch{toast("Penyimpanan browser tidak tersedia. Ekspor cadangan agar data tidak hilang.");return false}}
function plan(){return state.plans[month]||blankPlan()}
function monthly(){return state.tx.filter(t=>t.date.startsWith(month))}
function anchor(){return month===currentMonth()?today():month<currentMonth()?month+"-"+pad(daysIn(month)):month+"-01"}
function weekRange(s){const d=dateObj(s);d.setDate(d.getDate()-((d.getDay()+6)%7));const start=iso(d);d.setDate(d.getDate()+6);return [start,iso(d)]}
function stats(){
 const p=plan(),tx=monthly(),expenses=tx.filter(t=>t.type==="expense"),inc=p.income+sum(tx.filter(t=>t.type==="income"),t=>t.amount);
 const out=sum(expenses,t=>t.amount),saved=sum(tx.filter(t=>t.type==="save"),t=>t.amount)-sum(tx.filter(t=>t.type==="withdraw"),t=>t.amount);
 const a=anchor(),[w1,w2]=weekRange(a),weekly=sum(tx.filter(t=>t.date>=w1&&t.date<=w2&&["save","withdraw"].includes(t.type)),t=>t.amount*(t.type==="save"?1:-1));
 const target=p.period==="weekly"?Math.round(p.target*daysIn(month)/7):p.target;
 const billTxIds=new Set((p.bills||[]).filter(b=>billPaid(b)).map(b=>b.txId));
 const spentToday=sum(expenses.filter(t=>t.date===a&&!billTxIds.has(t.id)),t=>t.amount);
 const remainDays=daysIn(month)-Number(a.slice(-2))+1;
 const reserved=sum(pendingBills(),b=>b.amount);
 const limit=p.daily||Math.max(0,Math.floor((inc-out+spentToday-saved-Math.max(0,target-saved)-reserved)/remainDays));
 return {inc,out,saved,target,weekly,balance:inc-out-saved,spentToday,limit,dayLeft:limit-spentToday,remainDays,expenses,tx,reserved};
}
function goalBalance(id){return sum(state.tx.filter(t=>t.goalId===id&&["save","withdraw"].includes(t.type)),t=>t.amount*(t.type==="save"?1:-1))}
function billPaid(b){return state.tx.some(t=>t.id===b.txId&&t.type==="expense"&&t.date.startsWith(month))}
function pendingBills(){return (plan().bills||[]).filter(b=>!billPaid(b))}
function pct(a,b){return b>0?Math.max(0,Math.min(100,Math.round(a/b*100))):0}
const progress=(a,b)=>'<div class="progress"><i style="width:'+pct(a,b)+'%"></i></div>';
const btn=(label,action,ic="",kind="secondary",extra="")=>'<button type="button" class="btn '+kind+'" data-action="'+action+'" '+extra+'>'+(ic?icon(ic):"")+label+'</button>';
function monthPicker(){return '<input aria-label="Pilih bulan" type="month" id="monthPick" value="'+month+'" style="width:164px;min-height:42px">'}
function head(title,subtitle,actions=""){return '<div class="pagehead"><div><h1>'+title+'</h1><p class="sub">'+subtitle+'</p></div><div class="actions">'+actions+'</div></div>'}
function render(){
 const label=navs.find(n=>n[0]===page)[1];
 document.getElementById("app").innerHTML='<div class="shell"><aside class="sidebar"><div class="brand"><div class="brandmark">'+icon("wallet")+'</div><div><div class="brandname">DompetKost</div><div class="brandtag">Keuangan kos</div></div></div><div class="navlabel">MENU UTAMA</div><nav class="nav" aria-label="Navigasi">'+navs.map(n=>'<button class="navbtn '+(page===n[0]?"active":"")+'" data-action="nav" data-id="'+n[0]+'" '+(page===n[0]?'aria-current="page"':"")+'>'+icon(n[2])+n[1]+'</button>').join("")+'</nav><div class="sidebottom"><div class="sidepromo">'+icon("spark")+'<strong>Asisten keuangan</strong><p>Temukan cara mengatur uang sampai akhir bulan.</p><button class="textbtn" data-action="nav" data-id="assistant">Buka asisten '+icon("chevron")+'</button></div></div></aside><main class="main"><header class="topbar"><div class="crumb">Keuangan '+icon("chevron")+' <b>'+label+'</b></div><div class="mobilebrand">DompetKost</div><div class="topright"><span class="todaychip">'+icon("calendar")+dateFmt(today(),{weekday:"long",day:"numeric",month:"long",year:"numeric"})+'</span><div class="avatar" title="'+esc(state.name)+'">'+esc((state.name.trim()[0]||"K").toUpperCase())+'</div></div></header><div class="content">'+
 ({dashboard:dashboard,transactions:transactions,budget:budget,savings:savings,assistant:assistant,settings:settings}[page])()+'</div></main></div>';
 renderMobile();
 if(page==="assistant"){const log=document.getElementById("chatlog");if(log)log.scrollTop=log.scrollHeight}
}
function renderMobile(){
 const shell=document.querySelector(".shell"),right=document.querySelector(".topright"),content=document.querySelector(".content");
 if(!shell||!right||!content)return;
 right.insertAdjacentHTML("beforeend",'<button class="iconbtn mobile-settings" aria-label="Pengaturan" data-action="nav" data-id="settings">'+icon("settings")+'</button>'+
  (installPrompt&&!standalone()?'<button class="btn secondary install-btn" data-action="install">Pasang</button>':""));
 shell.insertAdjacentHTML("beforeend",'<nav class="bottomnav" aria-label="Navigasi HP">'+navs.slice(0,5).map(n=>
  '<button class="'+(page===n[0]?"active":"")+'" data-action="nav" data-id="'+n[0]+'" '+(page===n[0]?'aria-current="page"':"")+'>'+icon(n[2])+'<span>'+n[1]+'</span></button>').join("")+'</nav>');
 if(page==="dashboard")shell.insertAdjacentHTML("beforeend",'<button class="quick-add" data-action="addTx" aria-label="Catat transaksi cepat">'+icon("plus")+'</button>');
 if(!navigator.onLine)content.insertAdjacentHTML("afterbegin",'<div class="notice offline-note">Mode offline aktif. Catatan tetap tersimpan di perangkat ini.</div>');
 if(page==="settings")content.insertAdjacentHTML("beforeend",mobileSettings());
}
function mobileSettings(){
 const r=state.reminder||{};
 return '<div class="grid2 sectiongap"><section class="card"><h2>Dompet di layar utama</h2><p class="sub sectiongap">Pasang DompetKost dari Chrome setelah membuka alamat HTTPS. Aplikasi dapat dibuka offline setelah kunjungan pertama selesai.</p>'+
  (installPrompt&&!standalone()?btn("Pasang DompetKost","install","download","primary"):btn("Cara memasang","installHelp","info"))+'</section>'+
  '<section class="card"><h2>Pengingat harian</h2><p class="sub sectiongap">'+(r.enabled?"Aktif pukul "+esc(r.time)+".":"Pengingat dalam aplikasi belum aktif.")+' Pengingat muncul saat aplikasi terbuka. Untuk pengingat saat aplikasi ditutup, tambahkan acara ke kalender HP.</p>'+
  '<div class="actions">'+btn("Atur pengingat","reminder","calendar","primary")+btn("Ke kalender","calendarReminder","download")+'</div>'+
  '<div class="sectiongap">'+btn("Izinkan notifikasi","notify","info")+'</div></section></div>';
}
function demoBanner(){return state.demo?'<div class="demo"><span>'+icon("info")+' Data contoh sedang ditampilkan. Siapkan anggaran pribadi Anda.</span><button class="textbtn" data-action="setup">Mulai pakai '+icon("chevron")+'</button></div>':""}
function statCard(name,value,ic,kind){return '<div class="stat"><div class="staticon '+kind+'">'+icon(ic)+'</div><div><small>'+name+'</small><b>'+fmt(value)+'</b></div></div>'}
function dashboard(){
 const s=stats(),a=anchor(),used=pct(s.spentToday,s.limit),dayLabel=a===today()?"Hari ini":"Tanggal acuan";
 return head("Ringkasan keuangan","Pantau uang kos, pengeluaran, dan tabungan dalam satu tempat.",monthPicker()+btn("Catat transaksi","addTx","plus","primary"))+demoBanner()+
 '<div class="hero-grid"><section class="balance"><div><div class="eyebrow">'+icon("wallet")+' Sisa uang bulan ini</div><div class="moneybig">'+fmt(s.balance)+'</div><div style="font-size:12px;color:#c4d9c8">Setelah pengeluaran dan setoran tabungan</div></div><div class="balancefoot"><div><small>Uang masuk</small><b>'+fmt(s.inc)+'</b></div><div><small>Sisa target tabungan</small><b>'+fmt(Math.max(0,s.target-s.saved))+'</b></div></div></section>'+
 '<section class="daily"><div><div class="eyebrow">'+icon("clock")+' Batas harian</div><div class="moneybig">'+fmt(s.limit)+'</div><p class="sub">'+dayLabel+' · '+dateFmt(a,{day:"numeric",month:"long"})+'</p></div><div>'+progress(s.spentToday,s.limit)+'<div class="progresslabel"><span>Terpakai '+fmt(s.spentToday)+'</span><b>'+(s.dayLeft>=0?"Sisa "+fmt(s.dayLeft):"Lebih "+fmt(-s.dayLeft))+'</b></div></div></section></div>'+
 '<div class="stats">'+statCard("Uang masuk",s.inc,"down","in")+statCard("Pengeluaran",s.out,"up","out")+statCard("Setoran tabungan bersih",s.saved,"pig","save")+'</div>'+
 '<div class="charts"><section class="card"><div class="cardhead"><div><h2>Tren pengeluaran</h2><p class="sub">Pergerakan pengeluaran bulan ini</p></div><div class="seg"><button data-action="chart" data-id="days" class="'+(chartMode==="days"?"active":"")+'">Harian</button><button data-action="chart" data-id="weeks" class="'+(chartMode==="weeks"?"active":"")+'">Mingguan</button></div></div>'+chart(s)+'</section>'+
 '<section class="card"><div class="cardhead"><div><h2>Rincian kategori</h2><p class="sub">Porsi pengeluaran bulan ini</p></div></div>'+donut(s)+'</section></div>'+
 '<section class="card"><div class="cardhead"><div><h2>Transaksi terbaru</h2><p class="sub">Aktivitas keuangan bulan terpilih</p></div><button class="textbtn" data-action="nav" data-id="transactions">Lihat semua '+icon("chevron")+'</button></div>'+table(sortTx(s.tx).slice(0,5),false)+'</section>';
}
function chart(s){
 let entries=[];
 if(chartMode==="days"){
  const end=month===currentMonth()?+today().slice(-2):daysIn(month),start=Math.max(1,end-6);
  for(let i=start;i<=end;i++){const date=month+"-"+pad(i);entries.push({label:pad(i),value:sum(s.expenses.filter(t=>t.date===date),t=>t.amount),active:date===anchor()})}
 }else{
  for(let i=1;i<=daysIn(month);i+=7){let end=Math.min(i+6,daysIn(month));entries.push({label:i+"–"+end,value:sum(s.expenses.filter(t=>+t.date.slice(-2)>=i&&+t.date.slice(-2)<=end),t=>t.amount),active:+anchor().slice(-2)>=i&&+anchor().slice(-2)<=end})}
 }
 const max=Math.max(10000,...entries.map(e=>e.value)),top=Math.ceil(max/30000)*30000;
 return '<div class="plot"><div class="axis">'+[top,top*2/3,top/3,0].map(n=>'<span>'+short(n)+'</span>').join("")+'</div><div class="bars">'+entries.map(e=>'<div class="barcol" title="'+esc(e.label+": "+fmt(e.value))+'"><div class="bartrack"><div class="bar '+(e.active?"current":"")+'" style="height:'+Math.max(1,e.value/top*100)+'%"></div></div><span class="barlabel">'+e.label+'</span></div>').join("")+'</div></div><p class="chartnote">'+(chartMode==="days"?"Tanggal pada 7 hari terakhir dalam bulan terpilih.":"Kelompok tanggal 1–7, 8–14, dan seterusnya.")+'</p>';
}
function donut(s){
 let items=cats.map(c=>({...c,value:sum(s.expenses.filter(t=>t.cat===c.id),t=>t.amount)})).filter(c=>c.value>0).sort((a,b)=>b.value-a.value);
 let offset=0;const segments=items.map(c=>{let from=offset;offset+=c.value/s.out*100;return c.color+" "+from+"% "+offset+"%"});
 const bg=segments.length?"conic-gradient("+segments.join(",")+")":"#e4ebe1";
 return '<div class="donutwrap"><div class="donut" style="background:'+bg+'"><div class="donutinner"><small>Total</small><b>'+fmt(s.out)+'</b></div></div><div class="legend">'+(items.length?items.map(c=>'<div class="legendrow"><i class="dot" style="background:'+c.color+'"></i><span>'+c.name+'</span><b>'+pct(c.value,s.out)+'%</b></div>').join(""):'<span class="muted">Belum ada pengeluaran.</span>')+'</div></div>';
}
const sortTx=a=>[...a].sort((x,y)=>y.date.localeCompare(x.date)||y.id.localeCompare(x.id));
function typeName(t){return ({expense:"Pengeluaran",income:"Pemasukan",save:"Setoran tabungan",withdraw:"Tarik tabungan"})[t]}
function table(tx,edit=true){
 if(!tx.length)return '<div class="empty">Belum ada transaksi yang sesuai.</div>';
 return '<div class="tablewrap"><table><thead><tr><th>Transaksi</th><th>Kategori</th><th>Tanggal</th><th>Jumlah</th>'+(edit?'<th>Aksi</th>':"")+'</tr></thead><tbody>'+tx.map(t=>{
 const c=cat(t.cat),saving=["save","withdraw"].includes(t.type),positive=["income","withdraw"].includes(t.type);
 const name=saving?(state.goals.find(g=>g.id===t.goalId)?.name||"Tabungan"):t.type==="income"?"Pemasukan":c.name;
 return '<tr><td><div class="transactionname"><span class="caticon" style="background:'+c.bg+';color:'+c.color+'">'+icon(saving?"pig":t.type==="income"?"down":c.icon)+'</span>'+esc(t.name)+'</div></td><td><span class="pill">'+esc(name)+'</span></td><td class="muted">'+dateFmt(t.date,{day:"numeric",month:"short"})+'</td><td class="'+(positive?"positive":"negative")+'">'+(positive?"+":"−")+fmt(t.amount)+'</td>'+(edit?'<td><button class="iconbtn" title="Edit transaksi" data-action="editTx" data-id="'+esc(t.id)+'">'+icon("edit")+'</button><button class="iconbtn" title="Hapus transaksi" data-action="deleteTx" data-id="'+esc(t.id)+'">'+icon("trash")+'</button></td>':"")+'</tr>';
 }).join("")+'</tbody></table></div>';
}
function transactions(){
 const list=sortTx(monthly()).filter(t=>(filterType==="all"||t.type===filterType)&&(filterCat==="all"||t.cat===filterCat)&&(!query||(t.name+" "+cat(t.cat).name).toLowerCase().includes(query.toLowerCase())));
 return head("Transaksi","Catat dan telusuri setiap uang masuk dan keluar.",monthPicker()+btn("Catat transaksi","addTx","plus","primary"))+demoBanner()+
 '<section class="card"><div class="formgrid" style="margin-bottom:16px"><label class="field">Cari transaksi<input id="searchTx" placeholder="Cari nama transaksi" value="'+esc(query)+'"></label><label class="field">Jenis transaksi<select id="filterType"><option value="all">Semua jenis</option>'+["expense","income","save","withdraw"].map(t=>'<option value="'+t+'" '+(filterType===t?"selected":"")+'>'+typeName(t)+'</option>').join("")+'</select></label><label class="field">Kategori<select id="filterCat"><option value="all">Semua kategori</option>'+cats.map(c=>'<option value="'+c.id+'" '+(filterCat===c.id?"selected":"")+'>'+c.name+'</option>').join("")+'</select></label></div>'+table(list)+'<p class="chartnote">'+list.length+' transaksi ditemukan.</p></section>';
}
function budget(){
 const p=plan(),s=stats();
 return head("Anggaran","Atur uang bulanan dan batas tiap kategori.",monthPicker()+btn("Ubah anggaran","editPlan","edit","primary"))+demoBanner()+
 '<div class="stats">'+statCard("Uang awal bulan",p.income,"wallet","in")+statCard("Target tabungan bulan ini",s.target,"pig","save")+statCard("Batas harian saat ini",s.limit,"clock","out")+'</div>'+
 '<div class="grid2"><section class="card"><div class="cardhead"><div><h2>Anggaran kategori</h2><p class="sub">Realisasi dibanding batas bulanan</p></div></div>'+cats.map(c=>{
  const spent=sum(s.expenses.filter(t=>t.cat===c.id),t=>t.amount),limit=p.budgets[c.id]||0;
  return '<div class="budgetrow"><div class="row"><b>'+c.name+'</b><span class="muted">'+fmt(spent)+(limit?" / "+fmt(limit):"")+'</span></div>'+(limit?progress(spent,limit):'<span class="hint">Belum ada batas kategori</span>')+(limit&&spent>limit?'<span class="negative">Melebihi batas '+fmt(spent-limit)+'</span>':"")+'</div>'
 }).join("")+'</section><section class="card"><h2>Cara batas harian dihitung</h2><p class="sub sectiongap">'+(p.daily?"Batas tetap yang Anda atur adalah "+fmt(p.daily)+" per hari.":"Batas otomatis membagi sisa uang setelah pengeluaran, sisa target tabungan, dan tagihan yang belum dibayar dengan jumlah hari tersisa.")+'</p><div class="notice sectiongap">Dana tagihan yang disisihkan bulan ini: '+fmt(s.reserved)+'. Tagihan melalui tombol Catat bayar tidak masuk pemakaian batas harian.</div><div class="sectiongap">'+btn("Atur anggaran","editPlan","sliders","primary")+'</div></section></div>'+
 '<section class="card sectiongap"><div class="cardhead"><div><h2>Tagihan bulanan</h2><p class="sub">Sisihkan uang kos, listrik, dan tagihan lain sebelum belanja.</p></div><div class="actions">'+btn("Salin bulan lalu","copyBills","list")+btn("Tambah tagihan","addBill","plus","primary")+'</div></div>'+
 ((p.bills||[]).length?(p.bills||[]).map(b=>'<div class="budgetrow"><div class="row"><div><b>'+esc(b.name)+'</b><div class="hint">Tanggal '+Math.min(b.day,daysIn(month))+' · '+fmt(b.amount)+' · '+(billPaid(b)?"Lunas":"Belum dibayar")+'</div></div><div class="actions">'+(!billPaid(b)?btn("Catat bayar","payBill","down","secondary",'data-id="'+esc(b.id)+'"'):"")+'<button class="iconbtn" title="Ubah tagihan" data-action="editBill" data-id="'+esc(b.id)+'">'+icon("edit")+'</button><button class="iconbtn" title="Hapus tagihan" data-action="deleteBill" data-id="'+esc(b.id)+'">'+icon("trash")+'</button></div></div></div>').join(""):'<div class="empty">Belum ada tagihan yang direncanakan.</div>')+'</section>';
}
function savings(){
 const s=stats(),p=plan();
 return head("Tabungan","Pantau setoran rutin dan tujuan menabung.",monthPicker()+btn("Tambah tujuan","addGoal","plus")+btn("Catat tabungan","saveMoney","pig","primary"))+demoBanner()+
 '<div class="hero-grid"><section class="balance"><div><div class="eyebrow">'+icon("pig")+' Tabungan terkumpul</div><div class="moneybig">'+fmt(sum(state.goals,g=>goalBalance(g.id)))+'</div><div style="color:#c4d9c8;font-size:12px">Saldo seluruh tujuan dari semua bulan</div></div></section><section class="daily"><div><div class="eyebrow">'+icon("target")+' Target setoran</div><div class="moneybig">'+fmt(p.target)+'</div><p class="sub">'+(p.period==="weekly"?"Per minggu":"Per bulan")+'</p></div><button class="textbtn" data-action="editPlan">Ubah target '+icon("chevron")+'</button></section></div>'+
 '<section class="card"><div class="cardhead"><div><h2>Progres setoran bulan terpilih</h2><p class="sub">Setoran dikurangi penarikan</p></div></div><div class="row"><b>'+fmt(s.saved)+'</b><span class="muted">Target bulanan '+fmt(s.target)+'</span></div>'+progress(s.saved,s.target)+(p.period==="weekly"?'<p class="hint sectiongap">Target bulanan setara dihitung dari target mingguan × jumlah hari bulan / 7. Setoran minggu acuan '+fmt(s.weekly)+' dari '+fmt(p.target)+'.</p>':"")+'</section>'+
 '<section class="card sectiongap"><div class="cardhead"><h2>Tujuan tabungan</h2></div><div class="grid2">'+(state.goals.length?state.goals.map(g=>{
 const b=goalBalance(g.id);return '<div class="goalcard"><div class="row"><h3>'+esc(g.name)+'</h3><button class="iconbtn" title="Ubah tujuan" data-action="editGoal" data-id="'+esc(g.id)+'">'+icon("edit")+'</button></div><b>'+fmt(b)+'</b><p class="hint">Target '+fmt(g.target)+'</p>'+progress(b,g.target)+'<div class="progresslabel"><span>'+pct(b,g.target)+'%</span><span>Sisa '+fmt(Math.max(0,g.target-b))+'</span></div><div class="actions sectiongap">'+btn("Setor","saveMoney","plus","secondary",'data-id="'+esc(g.id)+'"')+btn("Tarik","withdraw","up","secondary",'data-id="'+esc(g.id)+'"')+'</div></div>'
 }).join(""):'<div class="empty">Buat tujuan tabungan pertama Anda.</div>')+'</div></section>'+
 '<section class="card sectiongap"><div class="cardhead"><h2>Riwayat tabungan</h2></div>'+table(sortTx(monthly().filter(t=>["save","withdraw"].includes(t.type))))+'</section>';
}
function assistant(){
 if(!chat.length)chat.push({role:"agent",text:"Halo! Saya bisa membantu membaca anggaran bulan terpilih, mencari pengeluaran terbesar, menghitung batas harian, atau menyiapkan catatan transaksi. Pilih pertanyaan di bawah atau tulis sendiri."});
 return head("Asisten keuangan","Bicarakan anggaran Anda dan siapkan catatan dengan mudah.",monthPicker())+demoBanner()+
 '<div class="grid2 assistantgrid"><section class="card"><div class="cardhead"><div><h2>Obrolan</h2><p class="sub">'+(cloud?"AI online aktif":"Asisten lokal aktif")+'</p></div>'+btn("Hapus chat","clearChat","","secondary")+'</div><div id="chatlog" class="chatlog" aria-live="polite">'+chat.map((m,i)=>'<div class="bubble '+m.role+'">'+esc(m.text)+(m.draft?'<div class="sectiongap">'+btn("Tinjau catatan","draftTx","edit","secondary",'data-id="'+i+'"')+'</div>':"")+'</div>').join("")+'</div>'+
 '<div class="chips">'+["Berapa sisa uang saya?","Evaluasi pengeluaran","Atur batas harian","Bagaimana target tabungan?"].map(q=>'<button class="chip" data-action="ask" data-id="'+esc(q)+'">'+q+'</button>').join("")+'</div><form id="chatForm" class="chatform"><input name="question" aria-label="Pesan untuk asisten" placeholder="Tulis pertanyaan atau catatan..." maxlength="1500" required autocomplete="off"><button class="btn primary" '+(busy?"disabled":"")+'>'+icon("send")+' Kirim</button></form></section>'+
 '<section class="card"><h2>Mode asisten</h2><p class="sub sectiongap">Mode lokal memberi jawaban berdasarkan perhitungan dan pola kata, tanpa mengirim data ke internet.</p><div class="sectiongap"><span class="pill">'+(aiAvailable?"Server AI tersedia":"AI online belum terhubung")+'</span></div><label class="row sectiongap"><span>Gunakan AI online</span><input id="cloudToggle" type="checkbox" style="width:20px;min-height:20px" '+(cloud?"checked":"")+' '+(!aiAvailable?"disabled":"")+'></label><p class="hint sectiongap">Untuk AI online, jalankan Mulai-DompetKost.bat dengan Python dan masukkan API key. Pertanyaan serta ringkasan angka dikirim ke OpenAI saat Anda mengirim pesan dalam mode ini. Biaya API dapat berlaku.</p></section></div>';
}
function settings(){
 return head("Pengaturan","Kelola profil dan cadangan data Anda.")+demoBanner()+
 '<div class="grid2"><section class="card"><h2>Profil</h2><p class="sub sectiongap">Nama tampilan saat ini</p><h3>'+esc(state.name)+'</h3>'+btn("Ubah profil","profile","edit")+'</section>'+
 '<section class="card"><h2>Cadangan data</h2><p class="sub sectiongap">Data tersimpan di browser dan perangkat ini. Ekspor cadangan sebelum menghapus riwayat browser atau berpindah perangkat.</p><div class="actions">'+btn("Ekspor cadangan","export","download")+btn("Impor cadangan","import","up")+btn("Ekspor CSV","csv","download")+'</div><input id="importFile" type="file" accept=".json,application/json" hidden></section>'+
 '<section class="card"><h2>Mulai dari awal</h2><p class="sub sectiongap">Hapus data saat ini dan buat anggaran pribadi baru. Tindakan ini menghapus transaksi dan tujuan yang tersimpan.</p>'+btn("Atur ulang data","setup","trash","danger")+'</section>'+
 '<section class="card"><h2>Penyimpanan</h2><p class="sub sectiongap">Aplikasi dapat digunakan tanpa internet dalam mode lokal. Untuk mengakses data yang sama, buka dari browser dan alamat aplikasi yang sama. Data pada file HTML dan alamat server lokal dapat tersimpan terpisah.</p></section></div>';
}
let modalSubmit=null;
const field=(label,html,full=false)=>'<label class="field '+(full?"full":"")+'">'+label+html+'</label>';
const input=(name,value,type="text",attrs="")=>'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+attrs+'>';
const moneyInput=(name,value)=>input(name,value,"number",'min="0" max="1000000000000" step="1" required');
const options=(items,selected)=>items.map(([v,l])=>'<option value="'+esc(v)+'" '+(v===selected?"selected":"")+'>'+esc(l)+'</option>').join("");
function modal(title,body,submitLabel,fn){
 const d=document.getElementById("modal");
 d.innerHTML='<div class="modalhead"><h2>'+title+'</h2><button class="iconbtn" type="button" data-action="closeModal" aria-label="Tutup">'+icon("close")+'</button></div><form id="modalForm"><div class="formgrid">'+body+'</div><div id="formError" class="negative" role="alert"></div><div class="modalfoot"><button class="btn secondary" type="button" data-action="closeModal">Batal</button><button class="btn primary" type="submit">'+submitLabel+'</button></div></form>';
 modalSubmit=fn;if(!d.open)d.showModal();
}
function closeModal(){document.getElementById("modal").close();modalSubmit=null}
function error(msg){document.getElementById("formError").textContent=msg}
function done(msg){closeModal();persist();render();toast(msg)}
let toastTimer;
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),3200)}
function setup(){
 modal("Keuangan pribadi", (state.demo?"":'<div class="notice full">Data lama akan dihapus setelah Anda menyimpan formulir ini. Ekspor cadangan terlebih dahulu bila diperlukan.</div>')+
 field("Nama panggilan",input("name",state.demo?"":state.name,"text",'maxlength="40" required placeholder="Nama Anda"'),true)+
 field("Bulan mulai",input("month",currentMonth(),"month","required"))+
 field("Uang tersedia sebulan",moneyInput("income",state.demo?0:plan().income))+
 field("Target tabungan",moneyInput("target",0))+
 field("Periode tabungan",'<select name="period">'+options([["monthly","Bulanan"],["weekly","Mingguan"]],"monthly")+'</select>')+
 '<div class="hint full">Uang tersedia adalah saldo awal bulan. Pemasukan tambahan dicatat sebagai transaksi.</div>',
 "Simpan dan mulai",f=>{
  const m=f.get("month"),name=String(f.get("name")).trim();if(!name){error("Nama perlu diisi.");return}
  state={version:1,demo:false,name,plans:{[m]:{...blankPlan(),income:+f.get("income"),target:+f.get("target"),period:f.get("period")}},tx:[],goals:[{id:uid(),name:"Dana darurat",target:0}]};
  month=m;page="dashboard";chat=[];cloud=false;done("Keuangan pribadi siap digunakan.");
 });
}
function editPlan(){
 const p=plan();
 modal("Anggaran "+dateFmt(month+"-01",{month:"long",year:"numeric"}),
 field("Uang awal bulan",moneyInput("income",p.income))+
 field("Target tabungan",moneyInput("target",p.target))+
 field("Periode target",'<select name="period">'+options([["monthly","Bulanan"],["weekly","Mingguan"]],p.period)+'</select>')+
 field("Batas harian tetap (opsional)",moneyInput("daily",p.daily))+
 '<div class="hint full">Isi 0 untuk menghitung batas harian otomatis. Batas kategori berlaku per bulan. Isi 0 jika tidak memakai batas.</div>'+
 cats.map(c=>field(c.name,moneyInput("cat_"+c.id,p.budgets[c.id]||0))).join(""),
 "Simpan anggaran",f=>{
  state.plans[month]={...p,income:+f.get("income"),target:+f.get("target"),period:f.get("period"),daily:+f.get("daily"),budgets:Object.fromEntries(cats.map(c=>[c.id,+f.get("cat_"+c.id)]))};done("Anggaran disimpan.");
 });
}
function txForm(id="",type="expense",goalId="",draft=null,billId=""){
 const t=state.tx.find(x=>x.id===id)||draft||{name:"",type,amount:0,cat:"makan",date:anchor(),goalId};
 const goals=state.goals;
 modal(id?"Edit transaksi":"Catat transaksi",
 field("Jenis",'<select name="type" id="txType">'+options(["expense","income","save","withdraw"].map(x=>[x,typeName(x)]),t.type)+'</select>')+
 field("Tanggal",input("date",t.date,"date","required"))+
 field("Nama transaksi",input("name",t.name,"text",'maxlength="100" required placeholder="Contoh: Makan siang"'),true)+
 field("Jumlah (Rp)",moneyInput("amount",t.amount||""))+
 '<label class="field" id="catField">Kategori<select name="cat">'+options(cats.map(c=>[c.id,c.name]),t.cat)+'</select></label>'+
 '<label class="field full" id="goalField">Tujuan tabungan<select name="goalId">'+options(goals.map(g=>[g.id,g.name]),t.goalId||goals[0]?.id)+'</select><span class="hint">Buat tujuan di halaman Tabungan jika belum tersedia.</span></label>',
 "Simpan transaksi",f=>{
  const amount=+f.get("amount"),kind=f.get("type"),g=f.get("goalId")||"",name=String(f.get("name")).trim();
  if(!name||amount<=0){error("Nama dan jumlah lebih dari nol perlu diisi.");return}
  if(billId&&(!String(f.get("date")).startsWith(month)||kind!=="expense")){error("Pembayaran tagihan harus berupa pengeluaran pada bulan terpilih.");return}
  if(["save","withdraw"].includes(kind)&&!goals.some(x=>x.id===g)){error("Buat tujuan tabungan terlebih dahulu.");return}
  const item={id:id||uid(),name,type:kind,amount,cat:f.get("cat")||"lain",date:f.get("date"),goalId:["save","withdraw"].includes(kind)?g:""};
  const next=state.tx.filter(x=>x.id!==id).concat(item);
  if(!validSavings(next)){error("Penarikan melebihi saldo tujuan pada tanggal tersebut atau membuat saldo berikutnya negatif.");return}
  if(billId){const b=(plan().bills||[]).find(x=>x.id===billId);if(b)b.txId=item.id}
  state.tx=next;month=item.date.slice(0,7);done("Transaksi disimpan.");
 });
 toggleTxFields();
}
function toggleTxFields(){
 const sel=document.getElementById("txType");if(!sel)return;
 const isSave=["save","withdraw"].includes(sel.value);
 document.getElementById("goalField").style.display=isSave?"grid":"none";
 document.getElementById("catField").style.display=sel.value==="expense"?"grid":"none";
}
function validSavings(tx){
 for(const g of state.goals){
  const byDate={};for(const t of tx.filter(x=>x.goalId===g.id&&["save","withdraw"].includes(x.type)))byDate[t.date]=(byDate[t.date]||0)+t.amount*(t.type==="save"?1:-1);
  let bal=0;for(const d of Object.keys(byDate).sort()){bal+=byDate[d];if(bal<0)return false}
 }return true;
}
function confirmAction(title,message,label,fn){
 modal(title,'<p class="full muted">'+esc(message)+'</p>',label,()=>{if(fn()===false)return;done("Perubahan disimpan.")});
}
function ensurePlan(){return state.plans[month]||(state.plans[month]=blankPlan())}
function billForm(id=""){
 const b=(plan().bills||[]).find(x=>x.id===id)||{name:"",amount:0,day:1,cat:"kos"};
 modal(id?"Ubah tagihan":"Tambah tagihan",
 field("Nama tagihan",input("name",b.name,"text",'required maxlength="80" placeholder="Contoh: Sewa kos"'),true)+
 field("Jumlah rencana (Rp)",moneyInput("amount",b.amount))+
 field("Tanggal jatuh tempo",input("day",b.day,"number",'min="1" max="31" step="1" required'))+
 field("Kategori",'<select name="cat">'+options(cats.map(c=>[c.id,c.name]),b.cat)+'</select>',true),
 "Simpan tagihan",f=>{
  const name=String(f.get("name")).trim(),amount=+f.get("amount");
  if(!name||amount<=0){error("Isi nama dan jumlah tagihan lebih dari nol.");return}
  const p=ensurePlan();p.bills=p.bills||[];
  const values={name,amount,day:+f.get("day"),cat:f.get("cat")};
  if(id)Object.assign(b,values);else p.bills.push({...values,id:uid(),txId:""});
  done("Tagihan disimpan.");
 });
}
function payBill(id){
 const b=(plan().bills||[]).find(x=>x.id===id);if(!b||billPaid(b))return;
 txForm("","expense","",{name:b.name,type:"expense",amount:b.amount,cat:b.cat,date:anchor(),goalId:""},id);
}
function copyBills(){
 const d=dateObj(month+"-01");d.setMonth(d.getMonth()-1);const prev=iso(d).slice(0,7);
 const bills=state.plans[prev]?.bills||[];
 if(!bills.length){toast("Tidak ada tagihan pada bulan sebelumnya.");return}
 confirmAction("Salin tagihan","Tagihan bulan lalu yang namanya belum ada akan ditambahkan sebagai tagihan belum dibayar.","Salin",()=>{
  const p=ensurePlan();p.bills=p.bills||[];
  for(const b of bills)if(!p.bills.some(x=>x.name.toLowerCase()===b.name.toLowerCase()))p.bills.push({...b,id:uid(),txId:""});
 });
}
function goalForm(id=""){
 const g=state.goals.find(x=>x.id===id)||{name:"",target:0};
 modal(id?"Ubah tujuan":"Tujuan tabungan baru",field("Nama tujuan",input("name",g.name,"text",'required maxlength="80" placeholder="Contoh: Laptop"'),true)+field("Target (Rp)",moneyInput("target",g.target),true),
 "Simpan tujuan",f=>{
  const name=String(f.get("name")).trim();if(!name||+f.get("target")<=0){error("Isi nama dan target lebih dari nol.");return}
  if(id){g.name=name;g.target=+f.get("target")}else state.goals.push({id:uid(),name,target:+f.get("target")});done("Tujuan disimpan.");
 });
}
function parseDraft(q){
 if(!/\b(catat|catatkan|tambah|masukkan|beli|bayar|keluar|habis)\b/i.test(q))return null;
 const match=q.match(/(?:rp\.?\s*)?(\d+(?:[.,]\d+)*)\s*(ribu|rb|k|juta|jt)?\b/i);
 if(!match)return null;
 const unit=(match[2]||"").toLowerCase();
 let raw=match[1],n;
 if(unit){n=Number(raw.replace(",","."))*({ribu:1000,rb:1000,k:1000,juta:1000000,jt:1000000}[unit])}
 else n=Number(raw.replace(/[.,]/g,""));
 if(!Number.isFinite(n)||n<=0||n>1e12)return null;
 const rules=[["makan",/makan|nasi|kopi|ayam|minum|camilan|warung|mie|bakso|sarapan/i],["kos",/kos|sewa kamar/i],["transport",/ojek|bensin|angkot|transport|parkir|bus|kereta/i],["internet",/pulsa|internet|kuota|wifi/i],["sehat",/obat|dokter|sehat|klinik/i],["belanja",/sabun|belanja|deterjen|sampo/i]];
 const c=rules.find(r=>r[1].test(q))?.[0]||"lain";
 let name=q.replace(match[0],"").replace(/\b(catatkan|catat|tambah|masukkan|beli|bayar|keluar|habis|pengeluaran|sebesar|rp)\b/gi,"").trim().replace(/\s+/g," ");
 name=name?name[0].toUpperCase()+name.slice(1):cat(c).name;
 return {name:name.slice(0,100),type:"expense",amount:Math.round(n),cat:c,date:anchor(),goalId:""};
}
function localAnswer(q){
 const s=stats(),p=plan(),l=q.toLowerCase(),draft=parseDraft(q);
 if(draft)return {text:"Saya menyiapkan pengeluaran "+draft.name+" sebesar "+fmt(draft.amount)+" dalam kategori "+cat(draft.cat).name+". Periksa tanggal dan jumlah sebelum menyimpan.",draft};
 const ranking=cats.map(c=>({...c,v:sum(s.expenses.filter(t=>t.cat===c.id),t=>t.amount)})).sort((a,b)=>b.v-a.v);
 if(/tabung|nabung|target|hemat.*simpan/.test(l)){
  const remaining=Math.max(0,s.target-s.saved);
  return {text:"Target setoran bulan ini "+fmt(s.target)+". Setoran bersih sudah "+fmt(s.saved)+", sehingga tersisa "+fmt(remaining)+".\n\nDengan "+s.remainDays+" hari tersisa dari tanggal acuan, perkiraan setoran tambahan adalah "+fmt(Math.ceil(remaining/s.remainDays))+" per hari. Buka Anggaran untuk mengubah target atau Tabungan untuk mencatat setoran."};
 }
 if(/batas|harian|hari ini|per hari/.test(l)){
  return {text:"Batas harian "+(p.daily?"tetap":"otomatis")+" Anda "+fmt(s.limit)+". Pengeluaran pada tanggal acuan "+fmt(s.spentToday)+". "+(s.dayLeft>=0?"Sisa batas "+fmt(s.dayLeft)+".":"Sudah melampaui batas sebesar "+fmt(-s.dayLeft)+".")+"\n\nBatas otomatis menyisihkan sisa target tabungan dan "+fmt(s.reserved)+" untuk tagihan yang belum dibayar. Tambahkan tagihan kos di halaman Anggaran jika belum tercatat."};
 }
 if(/evaluasi|boros|pengeluaran|kategori|hemat|analisis/.test(l)){
  if(!s.out)return {text:"Belum ada pengeluaran pada bulan ini. Catat transaksi agar saya bisa mengevaluasi polanya."};
  const top=ranking[0],over=ranking.filter(c=>p.budgets[c.id]>0&&c.v>p.budgets[c.id]);
  return {text:"Total pengeluaran "+fmt(s.out)+". Kategori terbesar adalah "+top.name+" sebesar "+fmt(top.v)+" ("+pct(top.v,s.out)+"%).\n\n"+(over.length?"Batas yang terlampaui: "+over.map(c=>c.name+" ("+fmt(c.v-p.budgets[c.id])+")").join(", ")+".\n":"")+(top.id==="kos"?"Biaya kos biasanya tetap. Tinjau pengeluaran fleksibel seperti makan dan hiburan untuk mencari ruang penghematan.":"Coba tinjau pengeluaran "+top.name.toLowerCase()+" dan tetapkan batas kategori yang realistis di halaman Anggaran.")};
 }
 if(/sisa|saldo|uang|ringkas|bulan/.test(l))return {text:"Uang masuk "+fmt(s.inc)+", pengeluaran "+fmt(s.out)+", dan setoran tabungan bersih "+fmt(s.saved)+". Sisa uang bulan ini "+fmt(s.balance)+".\n\nSisa target tabungan "+fmt(Math.max(0,s.target-s.saved))+". Batas harian saat ini "+fmt(s.limit)+"."};
 return {text:"Saya bisa membantu dengan ringkasan saldo, evaluasi pengeluaran, batas harian, dan target tabungan. Anda juga bisa menulis “catat makan 25 ribu” untuk menyiapkan transaksi. Coba sebutkan salah satu kebutuhan tersebut."};
}
function aiContext(){
 const s=stats(),p=plan();
 return {month,referenceDate:anchor(),income:s.inc,expenses:s.out,balance:s.balance,netSavings:s.saved,savingsTarget:s.target,dailyLimit:s.limit,unpaidBills:s.reserved,spentOnReferenceDate:s.spentToday,daysRemaining:s.remainDays,categoryTotals:cats.map(c=>({category:c.name,spent:sum(s.expenses.filter(t=>t.cat===c.id),t=>t.amount),budget:p.budgets[c.id]||0}))};
}
async function ask(q){
 q=q.trim().slice(0,1500);if(!q||busy)return;
 chat.push({role:"user",text:q});busy=true;
 const local=localAnswer(q);
 if(page==="assistant")render();
 if(cloud&&aiAvailable&&!local.draft){
  try{
   const r=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,context:aiContext()})});
   if(!r.ok)throw new Error("AI tidak tersedia");
   const data=await r.json();if(!data.answer)throw new Error("Jawaban kosong");
   chat.push({role:"agent",text:data.answer});
  }catch{chat.push({role:"agent",text:"AI online belum dapat dihubungi. Berikut hasil asisten lokal.\n\n"+local.text,draft:local.draft})}
 }else chat.push({role:"agent",...local});
 busy=false;if(page==="assistant")render();
}
function download(name,content,mime){
 const url=URL.createObjectURL(new Blob([content],{type:mime})),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exportCSV(){
 const quote=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const rows=[["Tanggal","Jenis","Nama","Kategori","Jumlah","Tujuan"],...sortTx(state.tx).map(t=>[t.date,typeName(t.type),t.name,cat(t.cat).name,t.amount,state.goals.find(g=>g.id===t.goalId)?.name||""])];
 download("DompetKost-transaksi.csv","\ufeff"+rows.map(r=>r.map(quote).join(",")).join("\r\n"),"text/csv;charset=utf-8");
}
async function installApp(){
 if(!installPrompt){installHelp();return}
 const prompt=installPrompt;installPrompt=null;
 try{await prompt.prompt();await prompt.userChoice}catch{toast("Gunakan menu Chrome untuk memasang aplikasi.")}
 render();
}
function installHelp(){
 modal("Pasang di Android",'<div class="full muted"><p>Buka alamat HTTPS DompetKost di Chrome Android.</p><p>Tekan menu ⋮ lalu pilih Instal aplikasi atau Tambahkan ke layar utama. Ikuti petunjuk Chrome.</p><p>Setelah halaman selesai dimuat pertama kali, fitur lokal dapat digunakan offline.</p></div>',"Mengerti",()=>closeModal());
}
function reminderForm(){
 const r=state.reminder||{};
 modal("Pengingat harian",
 field("Jam pengingat",input("time",/^\d{2}:\d{2}$/.test(r.time||"")?r.time:"20:00","time","required"),true)+
 '<label class="field full row"><span>Aktifkan pengingat dalam aplikasi</span><input name="enabled" type="checkbox" style="width:22px;min-height:22px" '+(r.enabled?"checked":"")+'></label>'+
 '<p class="hint full">Pengingat dalam aplikasi muncul ketika DompetKost terbuka. Gunakan tombol Ke kalender untuk pengingat harian dari kalender HP.</p>',
 "Simpan",f=>{state.reminder={time:f.get("time"),enabled:f.has("enabled"),lastDate:r.lastDate||""};done("Pengingat disimpan.");checkReminder()});
}
async function enableNotifications(){
 if(!("Notification" in window)||!window.isSecureContext){toast("Notifikasi memerlukan browser yang mendukung dan alamat HTTPS.");return}
 try{
  const p=await Notification.requestPermission();
  toast(p==="granted"?"Notifikasi diizinkan. Aktifkan pengingat harian juga.":"Notifikasi belum diizinkan. Pengingat dalam aplikasi tetap tersedia.");
 }catch{toast("Notifikasi tidak tersedia di browser ini.")}
}
async function checkReminder(){
 const r=state.reminder;
 if(!r?.enabled||!/^\d{2}:\d{2}$/.test(r.time||"")||document.visibilityState!=="visible")return;
 const now=new Date(),time=pad(now.getHours())+":"+pad(now.getMinutes());
 if(time<r.time||r.lastDate===today())return;
 r.lastDate=today();persist();
 const message="Waktunya mencatat pengeluaran hari ini.";
 toast(message);
 if("Notification" in window&&Notification.permission==="granted"&&workerRegistration?.active){
  try{await workerRegistration.showNotification("DompetKost",{body:message,icon:new URL("icons/icon-192.png",location.href).href,tag:"dompetkost-daily"})}catch{}
 }
}
function calendarReminder(){
 const r=state.reminder||{},time=/^\d{2}:\d{2}$/.test(r.time||"")?r.time:"20:00";
 const [h,m]=time.split(":").map(Number),d=new Date();d.setHours(h,m,0,0);if(d<=new Date())d.setDate(d.getDate()+1);
 const start=iso(d).replaceAll("-","")+"T"+pad(h)+pad(m)+"00";
 const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
 const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//DompetKost//Pengingat//ID","BEGIN:VEVENT",
  "UID:dompetkost-"+uid()+"@dompetkost.local","DTSTAMP:"+stamp,"DTSTART:"+start,"DURATION:PT5M",
  "RRULE:FREQ=DAILY","SUMMARY:Catat pengeluaran DompetKost","BEGIN:VALARM","TRIGGER:PT0M",
  "ACTION:DISPLAY","DESCRIPTION:Catat pengeluaran hari ini","END:VALARM","END:VEVENT","END:VCALENDAR",""].join("\r\n");
 download("DompetKost-pengingat.ics",ics,"text/calendar;charset=utf-8");
 toast("Buka file kalender yang diunduh untuk menambahkan pengingat.");
}
function action(a,id){
 switch(a){
  case "nav":page=id;render();window.scrollTo(0,0);break;
  case "chart":chartMode=id;render();break;
  case "setup":setup();break;
  case "addTx":txForm();break;
  case "editTx":txForm(id);break;
  case "deleteTx":confirmAction("Hapus transaksi","Transaksi ini akan dihapus dari catatan Anda.","Hapus",()=>{
    const next=state.tx.filter(t=>t.id!==id);
    if(!validSavings(next)){error("Setoran ini masih diperlukan untuk penarikan tabungan.");return false}
    state.tx=next;
  });break;
  case "editPlan":editPlan();break;
  case "addBill":billForm();break;
  case "editBill":billForm(id);break;
  case "payBill":payBill(id);break;
  case "copyBills":copyBills();break;
  case "deleteBill":confirmAction("Hapus tagihan","Rencana tagihan akan dihapus. Transaksi pembayaran yang sudah dicatat tetap tersimpan.","Hapus",()=>{
   const p=ensurePlan();p.bills=(p.bills||[]).filter(b=>b.id!==id);
  });break;
  case "addGoal":goalForm();break;
  case "editGoal":goalForm(id);break;
  case "saveMoney":txForm("","save",id||state.goals[0]?.id||"");break;
  case "withdraw":txForm("","withdraw",id);break;
  case "closeModal":closeModal();break;
  case "profile":modal("Ubah profil",field("Nama panggilan",input("name",state.name,"text",'required maxlength="40"'),true),"Simpan",f=>{const n=String(f.get("name")).trim();if(!n){error("Nama perlu diisi.");return}state.name=n;done("Profil diperbarui.")});break;
  case "export":download("DompetKost-cadangan-"+today()+".json",JSON.stringify(state,null,2),"application/json");break;
  case "csv":exportCSV();break;
  case "import":document.getElementById("importFile").click();break;
  case "ask":if(!busy)ask(id);break;
  case "clearChat":if(!busy){chat=[];render()}break;
  case "draftTx":if(chat[+id]?.draft)txForm("","expense","",chat[+id].draft);break;
  case "install":installApp();break;
  case "installHelp":installHelp();break;
  case "reminder":reminderForm();break;
  case "notify":enableNotifications();break;
  case "calendarReminder":calendarReminder();break;
 }
}
document.addEventListener("click",e=>{const el=e.target.closest("[data-action]");if(el)action(el.dataset.action,el.dataset.id||"")});
document.addEventListener("submit",e=>{
 if(e.target.id==="modalForm"){e.preventDefault();if(modalSubmit)modalSubmit(new FormData(e.target))}
 if(e.target.id==="chatForm"){e.preventDefault();ask(new FormData(e.target).get("question")||"")}
});
document.addEventListener("change",async e=>{
 const el=e.target;
 if(el.id==="monthPick"&&/^\d{4}-(0[1-9]|1[0-2])$/.test(el.value)){month=el.value;render()}
 if(el.id==="txType")toggleTxFields();
 if(el.id==="filterType"){filterType=el.value;render()}
 if(el.id==="filterCat"){filterCat=el.value;render()}
 if(el.id==="cloudToggle"){
  if(el.checked&&aiAvailable){el.checked=false;modal("Aktifkan AI online",'<p class="full muted">Saat mengirim pesan, pertanyaan dan ringkasan angka bulan terpilih akan dikirim ke OpenAI. Penggunaan API dapat dikenai biaya.</p>',"Aktifkan",()=>{cloud=true;closeModal();render();toast("AI online aktif untuk sesi ini.")})}
  else{cloud=false;render()}
 }
 if(el.id==="importFile"&&el.files[0]){
  try{
   const file=el.files[0];if(file.size>10000000)throw new Error();
   const data=JSON.parse(await file.text());
   if(!validData(data)||data.tx.some(t=>["save","withdraw"].includes(t.type)&&!data.goals.some(g=>g.id===t.goalId)))throw new Error();
   confirmAction("Impor cadangan","Data saat ini akan diganti dengan isi cadangan.","Impor",()=>{state=data;month=currentMonth();chat=[];cloud=false;page="dashboard"});
  }catch{toast("Cadangan tidak valid atau tidak dapat dibaca.")}
 }
});
document.addEventListener("input",e=>{
 if(e.target.id==="searchTx"){
  const pos=e.target.selectionStart;query=e.target.value;render();
  const el=document.getElementById("searchTx");el.focus();el.setSelectionRange(pos,pos);
 }
});
document.getElementById("modal").addEventListener("close",()=>{modalSubmit=null});
persist();render();
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;render()});
window.addEventListener("appinstalled",()=>{installPrompt=null;render();toast("DompetKost berhasil dipasang.")});
window.addEventListener("online",render);
window.addEventListener("offline",render);
if("serviceWorker" in navigator&&window.isSecureContext&&/^https?:$/.test(location.protocol)){
 navigator.serviceWorker.register("./sw.js").then(r=>{workerRegistration=r}).catch(()=>{});
}
const shortcut=new URLSearchParams(location.search).get("shortcut");
if(shortcut==="transaksi"||shortcut==="tabungan"){
 if(shortcut==="transaksi")txForm();else{page="savings";render()}
 const url=new URL(location.href);url.searchParams.delete("shortcut");history.replaceState(null,"",url);
}
document.addEventListener("visibilitychange",checkReminder);
setInterval(checkReminder,30000);
checkReminder();
if(location.protocol==="http:"&&["localhost","127.0.0.1"].includes(location.hostname)){
 fetch("/api/status").then(r=>r.ok?r.json():null).then(s=>{aiAvailable=!!s?.ai;if(page==="assistant")render()}).catch(()=>{});
}
