import React,{useState,useEffect,useMemo} from 'react';import{createRoot}from'react-dom/client';import'./style.css';import'./responsive.css';
const wa='#'; // placeholder WhatsApp link — replace with the client number
const I={spark:<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>,cal:<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,clock:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>,star:<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8L18.2 21 12 17.5 5.8 21l1.4-6.8L2 9.4l7-.8z"/></svg>,heart:<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 018-3 4.6 4.6 0 018 3c0 5.7-8 11-8 11z"/></svg>,shield:<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>,pin:<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>,phone:<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 005 5L15 12l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/></svg>,check:<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>,gift:<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13"/><path d="M12 8v13M3 12h18M12 8a3 3 0 110-6c2 0 2 3 0 6zm0 0a3 3 0 100-6c-2 0-2 3 0 6z"/></svg>,chart:<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>,users:<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M17 5a3.5 3.5 0 010 7M22 20c0-3-1.8-5-4.5-5.8"/></svg>,menu:<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>,home:<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>,grid:<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>};
const Ic=({n,c})=> <span className={"ic "+(c||"")}>{I[n]}</span>;
const services=[
{id:1,name:'Gel Polish',cat:'Gel',price:799,mrp:1199,time:45,img:'images/nail1.webp',desc:'Glossy long-lasting gel colour, 200+ shades',pop:1},
{id:2,name:'Acrylic Extensions',cat:'Extensions',price:1499,mrp:2199,time:90,img:'images/nail2.webp',desc:'Almond / coffin / stiletto shape, strong & natural look',pop:1},
{id:3,name:'Bridal Nail Art',cat:'Bridal',price:2499,mrp:3499,time:120,img:'images/nail2.webp',desc:'French, pearl & crystal art for your big day',pop:1},
{id:4,name:'Chrome / Cat-Eye Art',cat:'Art',price:1199,mrp:1699,time:60,img:'images/nail3.webp',desc:'Trending chrome, cat-eye & ombre designs'},
{id:5,name:'3D / Hand-Painted Art',cat:'Art',price:1699,mrp:2399,time:90,img:'images/nail3.webp',desc:'Floral, marble & custom hand-painted designs'},
{id:6,name:'Manicure + Pedicure Spa',cat:'Spa',price:999,mrp:1499,time:75,img:'images/nail4.webp',desc:'Soak, scrub, massage & polish — full pamper'},
{id:7,name:'Gel Extensions',cat:'Extensions',price:1799,mrp:2599,time:90,img:'images/nail1.webp',desc:'Lightweight gel extensions, natural finish'},
{id:8,name:'Nail Refill / Removal',cat:'Care',price:599,mrp:899,time:40,img:'images/nail4.webp',desc:'Safe refill, repair & gentle removal'}];
const gallery=[['Bridal French + Pearl','images/nail2.webp'],['Blush Gold Foil','images/nail1.webp'],['Chrome Ombre','images/nail3.webp'],['Studio Vibes','images/nail4.webp'],['Glossy Gel Shades','images/nail1.webp'],['Crystal Bridal','images/nail2.webp']];
const reviews=[['Priya S.',5,'The best nail studio! Everyone loved my bridal nails, and they stayed perfect for three weeks.'],['Kajal M.',5,'Premium ambience and such sweet staff. My chrome art looked straight off Instagram.'],['Riya P.',5,'Easy online booking and service right on time. I am a regular client now.']];
const seedBookings=Array.from({length:24},(_,i)=>({id:'BK'+(1001+i),name:['Priya','Kajal','Riya','Neha','Simran','Anjali','Meera','Divya'][i%8]+' '+['S.','M.','P.','K.'][i%4],service:services[i%8].name,price:services[i%8].price,date:new Date(Date.now()-(i%28)*864e5).toISOString().slice(0,10),time:['11:00 AM','1:00 PM','3:00 PM','5:00 PM','7:00 PM'][i%5],status:i<3?'Upcoming':i%7==0?'Cancelled':'Completed'}));
function useLS(k,d){const[v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}});useEffect(()=>localStorage.setItem(k,JSON.stringify(v)),[k,v]);return[v,s]}
function App(){
const[route,setRoute]=useState(location.hash||'#/');useEffect(()=>{const f=()=>setRoute(location.hash||'#/');addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
const[bookings,setBookings]=useLS('luxe-bookings',seedBookings);const[svc,setSvc]=useLS('luxe-services',services);
const[toast,setToast]=useState('');const show=t=>{setToast(t);setTimeout(()=>setToast(''),2600)};
if(route.startsWith('#/admin'))return<><Admin bookings={bookings} setBookings={setBookings} svc={svc} setSvc={setSvc} show={show}/>{toast&&<div className="toast">{toast}</div>}</>;
return<><Site svc={svc} bookings={bookings} setBookings={setBookings} show={show}/>{toast&&<div className="toast">{toast}</div>}</>}
function Site({svc,bookings,setBookings,show}){
const[cat,setCat]=useState('All');const[menu,setMenu]=useState(false);const[book,setBook]=useState(null);
const cats=['All',...new Set(svc.map(s=>s.cat))];const list=cat=='All'?svc:svc.filter(s=>s.cat==cat);
return<div>
<div className="top">✦ Festive Offer — 30% OFF Bridal Nail Art ✦ Demo prices are illustrative</div>
<header><a className="logo" href="#/"><Ic n="spark"/> Luxe <span>Nails</span> Studio</a>
<nav className={'main-nav'+(menu?' open':'')} onClick={()=>setMenu(false)}><a href="#services">Services</a><a href="#gallery">Gallery</a><a href="#offers">Offers</a><a href="#reviews">Reviews</a><a href="#visit">Visit Us</a><a href="#/admin">Admin Demo</a></nav>
<div className="hact"><button className="btn small" onClick={()=>setBook(svc[0])}><Ic n="cal"/> Book Now</button><button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}>{menu?<span className="burger-x">✕</span>:<Ic n="menu"/>}</button></div></header>

<section className="hero"><div className="heroTxt"><p className="eyebrow">Premium Nail Art • Bridal • Academy</p><h1>Beautiful Nails<br/>You Will <em>Love</em></h1><p>Glossy gel colours, elegant bridal art and the latest trending designs — in a hygienic studio with expert artists and easy online booking.</p>
<div className="heroBtns"><button className="btn big" onClick={()=>setBook(svc[2])}><Ic n="cal"/> Book an Appointment</button><a className="btn ghost big" href="#gallery">View Designs</a></div>
<div className="stats"><div><b>4.9★</b><span>Google Rating</span></div><div><b>5,000+</b><span>Happy Clients</span></div><div><b>200+</b><span>Designs & Shades</span></div></div></div>
<div className="heroImg"><img src="images/nail1.webp"/><div className="floatCard"><Ic n="heart"/><div><b>Bridal Special</b><span>Starting at ₹2,499</span></div></div></div></section>

<section className="perks">{[['shield','100% Hygienic','Sterilised tools, single-use files'],['spark','Expert Artists','Certified nail technicians'],['clock','On-Time Service','Online slot booking'],['gift','Premium Products','International gel brands']].map(p=><div key={p[1]}><Ic n={p[0]}/><b>{p[1]}</b><span>{p[2]}</span></div>)}</section>

<section id="services" className="sec"><p className="eyebrow center">— Our Services —</p><h2>Services & Prices</h2><p className="sub">Demo prices are illustrative. Your final price will be confirmed at the studio based on the design you choose.</p>
<div className="chips">{cats.map(c=><button key={c} className={cat==c?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
<div className="grid">{list.map(s=><article className="card" key={s.id}><div className="cardImg"><img src={s.img}/>{s.pop&&<span className="badge">Most Loved</span>}<span className="off">{Math.round((1-s.price/s.mrp)*100)}% OFF</span></div>
<div className="cardBody"><span className="cat">{s.cat}</span><h3>{s.name}</h3><p>{s.desc}</p><div className="meta"><span><Ic n="clock"/> {s.time} min</span><span className="stars">★★★★★</span></div>
<div className="priceRow"><div><b>₹{s.price.toLocaleString('en-IN')}</b> <s>₹{s.mrp.toLocaleString('en-IN')}</s></div><button className="btn small" onClick={()=>setBook(s)}>Book</button></div></div></article>)}</div></section>

<section id="gallery" className="sec alt"><p className="eyebrow center">— Gallery —</p><h2>Trending Designs</h2><div className="gal">{gallery.map(g=><figure key={g[0]}><img src={g[1]}/><figcaption>{g[0]}</figcaption></figure>)}</div></section>

<section id="offers" className="sec"><div className="offer"><div><p className="eyebrow">Limited Period</p><h2>Bridal Package — 30% OFF</h2><p>Bridal nail art, a manicure-pedicure spa and a free removal visit — perfect nails for your big day.</p><button className="btn big light" onClick={()=>setBook(svc[2])}>Claim This Offer</button></div><img src="images/nail2.webp"/></div></section>

<section className="sec alt about"><img src="images/nail4.webp"/><div><p className="eyebrow">About Studio</p><h2>Premium Studio, Personal Care</h2><p>Our studio creates a custom design for every client, with a hygienic process and a relaxing ambience. Bridal, festive or everyday glam — perfect nails for every occasion.</p>
<ul>{['Certified & experienced nail artists','Premium international gel brands','Hygienic, sterilised tools','Custom design consultation free'].map(x=><li key={x}><Ic n="check"/> {x}</li>)}</ul></div></section>

<section id="reviews" className="sec"><p className="eyebrow center">— Reviews —</p><h2>What Our Clients Say</h2><div className="grid3">{reviews.map(r=><div className="review" key={r[0]}><div className="stars">{'★'.repeat(r[1])}</div><p>“{r[2]}”</p><b>{r[0]}</b></div>)}</div></section>

<section id="visit" className="sec alt visit"><div><p className="eyebrow">Visit Us</p><h2>Studio Information</h2>
<p><Ic n="pin"/> Luxe Nails Studio, Ahmedabad, Gujarat <small>(exact address to be added)</small></p>
<p><Ic n="clock"/> Mon–Sun: 10:00 AM – 8:00 PM</p><p><Ic n="phone"/> Message us on WhatsApp to book</p>
<a className="btn big" href={wa}>Chat on WhatsApp</a></div><img src="images/nail3.webp"/></section>

<footer><b>Luxe Nails Studio</b><span>Premium Nail Art • Bridal • Academy</span><a href="#/admin">Admin Panel Demo →</a><small>Demo website • Prices illustrative</small></footer>
<a className="waFloat" href={wa}><Ic n="phone"/></a>
<nav className="mobNav"><a href="#/"><Ic n="home"/>Home</a><a href="#services"><Ic n="spark"/>Services</a><button onClick={()=>setBook(svc[0])}><Ic n="cal"/>Book</button><a href="#gallery"><Ic n="grid"/>Gallery</a><a href="#/admin"><Ic n="chart"/>Admin</a></nav>
{book&&<BookModal s={book} svc={svc} close={()=>setBook(null)} done={b=>{setBookings([b,...bookings]);setBook(null);show('Appointment booked successfully ✓')}}/>}
</div>}
function BookModal({s,svc,close,done}){
const[sel,setSel]=useState(s.id);const[date,setDate]=useState(new Date(Date.now()+864e5).toISOString().slice(0,10));const[time,setTime]=useState('11:00 AM');const[name,setName]=useState('');const[phone,setPhone]=useState('');const[err,setErr]=useState('');
const cur=svc.find(x=>x.id==sel);const times=['10:00 AM','11:00 AM','12:00 PM','1:00 PM','3:00 PM','5:00 PM','6:00 PM','7:00 PM'];
const submit=()=>{if(name.trim().length<2)return setErr('Please enter your name');if(!/^[6-9]\d{9}$/.test(phone))return setErr('Please enter a valid 10-digit mobile number');
done({id:'BK'+Math.floor(1000+Math.random()*9000),name,phone,service:cur.name,price:cur.price,date,time,status:'Upcoming'})};
return<div className="overlay" onClick={close}><div className="modal" onClick={e=>e.stopPropagation()}><button className="x" onClick={close}>×</button>
<h3><Ic n="cal"/> Book an Appointment</h3><label>Service</label><select value={sel} onChange={e=>setSel(+e.target.value)}>{svc.map(x=><option key={x.id} value={x.id}>{x.name} — ₹{x.price}</option>)}</select>
<label>Date</label><input type="date" value={date} min={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)}/>
<label>Time Slot</label><div className="slots">{times.map(t=><button key={t} className={time==t?'on':''} onClick={()=>setTime(t)}>{t}</button>)}</div>
<label>Your Name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Priya Shah"/>
<label>Mobile Number</label><input value={phone} maxLength="10" inputMode="numeric" onChange={e=>setPhone(e.target.value.replace(/\D/g,''))} placeholder="10-digit number"/>
{err&&<p className="err">{err}</p>}<div className="sum"><span>{cur.name} • {cur.time} min</span><b>₹{cur.price.toLocaleString('en-IN')}</b></div>
<button className="btn big full" onClick={submit}>Confirm Booking</button><small>Pay at the studio. If an advance is required, we will confirm it on WhatsApp.</small></div></div>}
function Admin({bookings,setBookings,svc,setSvc,show}){
const[tab,setTab]=useState('Dashboard');const[days,setDays]=useState(7);const[q,setQ]=useState('');const[detail,setDetail]=useState(null);
const done=bookings.filter(b=>b.status=='Completed');const revenue=done.reduce((a,b)=>a+b.price,0);
const chart=useMemo(()=>Array.from({length:days},(_,i)=>{const d=new Date(Date.now()-(days-1-i)*864e5).toISOString().slice(0,10);return{d:d.slice(5),v:bookings.filter(b=>b.date==d&&b.status=='Completed').reduce((a,b)=>a+b.price,0)}}),[bookings,days]);
const max=Math.max(...chart.map(c=>c.v),1);
const top=svc.map(s=>({...s,n:bookings.filter(b=>b.service==s.name).length,rev:bookings.filter(b=>b.service==s.name&&b.status=='Completed').reduce((a,b)=>a+b.price,0)})).sort((a,b)=>b.rev-a.rev);
const customers=[...new Map(bookings.map(b=>[b.name,b])).values()].map(c=>({...c,n:bookings.filter(b=>b.name==c.name).length,spent:bookings.filter(b=>b.name==c.name&&b.status=='Completed').reduce((a,b)=>a+b.price,0)})).sort((a,b)=>b.spent-a.spent);
const setStatus=(id,st)=>{setBookings(bookings.map(b=>b.id==id?{...b,status:st}:b));show('Booking '+st)};
return<div className="admin"><aside><a className="logo" href="#/"><Ic n="spark"/> Luxe <span>Nails</span></a><small>Admin Panel Demo</small>
{['Dashboard','Bookings','Services','Customers','Insights'].map(t=><button key={t} className={tab==t?'on':''} onClick={()=>setTab(t)}>{t}</button>)}<a className="back" href="#/">← View Website</a></aside>
<main><h1>{tab}</h1>
{tab=='Dashboard'&&<><div className="kpis">{[['Total Revenue','₹'+revenue.toLocaleString('en-IN')],['Bookings',bookings.length],['Upcoming',bookings.filter(b=>b.status=='Upcoming').length],['Avg Ticket','₹'+Math.round(revenue/Math.max(done.length,1)).toLocaleString('en-IN')],['Customers',customers.length],['Repeat Clients',customers.filter(c=>c.n>1).length]].map(k=><div key={k[0]}><span>{k[0]}</span><b>{k[1]}</b></div>)}</div>
<div className="panel"><div className="pHead"><h3><Ic n="chart"/> Revenue Chart</h3><div className="chips">{[7,30].map(d=><button key={d} className={days==d?'on':''} onClick={()=>setDays(d)}>{d} Days</button>)}</div></div>
<div className="chart">{chart.map(c=><div key={c.d} title={c.d+' ₹'+c.v}><i style={{height:Math.max(c.v/max*100,3)+'%'}}/><span>{days==7?c.d:''}</span></div>)}</div></div>
<div className="panel"><h3>Top Services</h3>{top.slice(0,5).map(s=><div className="row" key={s.id}><div className="lv"><span>Service</span><b>{s.name}</b></div><div className="lv"><span>Revenue</span><b>₹{s.rev.toLocaleString('en-IN')}</b></div><div className="bar"><i style={{width:(s.rev/Math.max(top[0].rev,1)*100)+'%'}}/></div></div>)}</div>
<div className="panel"><h3>Recent Bookings</h3>{bookings.slice(0,6).map(b=><div className="row" key={b.id} onClick={()=>setDetail(b)}><div className="lv"><span>Customer</span><b>{b.name}</b></div><div className="lv"><span>Service</span><b>{b.service}</b></div><div className="lv"><span>When</span><b>{b.date} {b.time}</b></div><div className="lv"><span>Status</span><em className={b.status}>{b.status}</em></div></div>)}</div></>}
{tab=='Bookings'&&<div className="panel"><input className="search" placeholder="Search by name or service..." value={q} onChange={e=>setQ(e.target.value)}/>
{bookings.filter(b=>(b.name+b.service).toLowerCase().includes(q.toLowerCase())).map(b=><div className="row" key={b.id}><div className="lv"><span>Booking</span><b>{b.id} • {b.name}</b></div><div className="lv"><span>Service</span><b>{b.service}</b></div><div className="lv"><span>When</span><b>{b.date} {b.time}</b></div><div className="lv"><span>Amount</span><b>₹{b.price.toLocaleString('en-IN')}</b></div><div className="lv"><span>Status</span><em className={b.status}>{b.status}</em></div><div className="lv"><span>Action</span><span className="acts"><button onClick={()=>setDetail(b)}>View</button>{b.status=='Upcoming'&&<><button onClick={()=>setStatus(b.id,'Completed')}>Complete</button><button onClick={()=>setStatus(b.id,'Cancelled')}>Cancel</button></>}</span></div></div>)}</div>}
{tab=='Services'&&<div className="panel">{svc.map(s=><div className="row" key={s.id}><div className="lv"><span>Service</span><b>{s.name}</b></div><div className="lv"><span>Category</span><b>{s.cat} • {s.time} min</b></div><div className="lv"><span>Price ₹</span><input className="mini" type="number" value={s.price} onChange={e=>setSvc(svc.map(x=>x.id==s.id?{...x,price:+e.target.value}:x))}/></div><div className="lv"><span>Action</span><span className="acts"><button onClick={()=>{setSvc(svc.filter(x=>x.id!=s.id));show('Service deleted')}}>Delete</button></span></div></div>)}
<p className="note">Change a price here and it updates on the website instantly.</p></div>}
{tab=='Customers'&&<div className="panel">{customers.map(c=><div className="row" key={c.name}><div className="lv"><span>Customer</span><b>{c.name}</b></div><div className="lv"><span>Bookings</span><b>{c.n}{c.n>1?' ★ Repeat':''}</b></div><div className="lv"><span>Total Spent</span><b>₹{c.spent.toLocaleString('en-IN')}</b></div></div>)}</div>}
{tab=='Insights'&&<><div className="panel"><h3>Best Selling Service</h3><p className="big2">{top[0].name} — ₹{top[0].rev.toLocaleString('en-IN')} revenue</p>
<h3>Repeat Customer Rate</h3><p className="big2">{Math.round(customers.filter(c=>c.n>1).length/Math.max(customers.length,1)*100)}% of clients come back again</p></div>
<div className="panel grow"><h3>How This Website Helps Your Business Grow</h3><div className="grid3">{[['24×7 Booking','Clients can book a slot any time, even at night — no waiting for a call.'],['More Customers','New clients see your gallery, trust your work and book with confidence.'],['No Double Booking','Every slot in one place, so there is zero confusion.'],['Decisions Backed by Data','See clearly in the chart which services sell the most.'],['Repeat Clients','Offers and reminders bring clients back again and again.'],['Premium Brand','A professional website lets you charge premium prices with confidence.']].map(g=><div key={g[0]}><Ic n="spark"/><b>{g[0]}</b><p>{g[1]}</p></div>)}</div></div></>}
{detail&&<div className="overlay" onClick={()=>setDetail(null)}><div className="modal detailModal" onClick={e=>e.stopPropagation()}><button className="x" onClick={()=>setDetail(null)}>×</button><h3>Booking {detail.id}</h3><div className="detailRows"><div><span>Customer</span><b>{detail.name}</b></div>{detail.phone&&<div><span>Mobile</span><b>{detail.phone}</b></div>}<div><span>Service</span><b>{detail.service}</b></div><div><span>Date</span><b>{detail.date}</b></div><div><span>Time</span><b>{detail.time}</b></div><div><span>Amount</span><b>₹{detail.price.toLocaleString('en-IN')}</b></div><div><span>Status</span><em className={detail.status}>{detail.status}</em></div></div><div className="detailBtns">{detail.status=='Upcoming'&&<><button className="btn big" onClick={()=>{setStatus(detail.id,'Completed');setDetail(null)}}>Mark Completed</button><button className="btn ghost big" onClick={()=>{setStatus(detail.id,'Cancelled');setDetail(null)}}>Cancel Booking</button></>}<button className="btn ghost big" onClick={()=>setDetail(null)}>Close</button></div></div></div>}
</main></div>}
createRoot(document.getElementById('root')).render(<App/>);