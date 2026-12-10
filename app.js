/* GlowSpace — prototype (HTML/CSS/JS). Data review & postingan disimpan di localStorage browser. */
const P=[
{id:1,n:"AHA BHA PHA LHA Peeling Solution",b:"Skintific",c:"Exfoliator",i:"skintific-aha-bha-pha-lha-peeling-solution.jpg",k:"Glycolic Acid, Salicylic Acid, Lactobionic Acid",d:"Peeling solution 30 ml untuk menghaluskan tekstur kulit dan menyamarkan tampilan pori.",t:["Berminyak","Kombinasi"]},
{id:2,n:"Bright Fit Serum Sunscreen SPF 50+ PA++++",b:"Skintific",c:"Sunscreen",i:"skintific-bright-fit-serum-sunscreen.jpg",k:"Niacinamide, α-Arbutin, TXA",d:"Serum sunscreen 30 g dengan perlindungan SPF 50+ PA++++ untuk tampilan glow.",t:["Normal","Kombinasi"]},
{id:3,n:"MSH Niacinamide Brightening Moisture Gel",b:"Skintific",c:"Moisturizer",i:"skintific-msh-niacinamide-moisture-gel.jpg",k:"Arbutin, Tranexamic Acid, 5X Ceramide",d:"Moisture gel 30 g untuk meratakan warna kulit dan memudarkan tampilan noda gelap.",t:["Normal","Kering","Kombinasi"]},
{id:4,n:"Niacinamide 10% + Zinc 1%",b:"The Ordinary",c:"Serum",i:"the-ordinary-niacinamide-10-zinc-1.jpg",k:"Niacinamide 10%, Zinc PCA 1%",d:"Serum 30 ml untuk kulit dengan kecenderungan noda dan minyak berlebih.",t:["Berminyak","Berjerawat"]},
{id:5,n:"Glycolic Acid 7% Exfoliating Toner",b:"The Ordinary",c:"Toner",i:"the-ordinary-glycolic-acid-7-toner.jpg",k:"Glycolic Acid 7%",d:"Toner AHA harian untuk memperbaiki tekstur, warna, dan kecerahan kulit.",t:["Normal","Kombinasi"]},
{id:6,n:"AHA 30% + BHA 2% Peeling Solution",b:"The Ordinary",c:"Exfoliator",i:"the-ordinary-aha-30-bha-2-peeling-solution.jpg",k:"AHA 30%, BHA 2%",d:"Facial eksfoliasi 10 menit, pH ~3.6. Gunakan sesuai petunjuk kemasan.",t:["Berminyak"]},
{id:7,n:"UV Shield Bright-C Hydrating Sunscreen Serum SPF 35",b:"Wardah",c:"Sunscreen",i:"wardah-bright-c-sunscreen-serum-spf35.jpg",k:"Vitamin C, Niacinamide, Luminescine",d:"Sunscreen serum SPF 35 PA+++ dengan sensasi melembapkan.",t:["Normal","Kering"]},
{id:8,n:"UV Shield Airy Smooth Sunscreen Serum SPF 50",b:"Wardah",c:"Sunscreen",i:"wardah-airy-smooth-sunscreen-serum-spf50.jpg",k:"Skinboost DNA, Centella, Bera Mineral",d:"Sunscreen serum SPF 50 PA++++ bertekstur ringan.",t:["Berminyak","Kombinasi","Sensitif"]},
{id:9,n:"Salicylic Acid Daily Gentle Cleanser",b:"COSRX",c:"Cleanser",i:"cosrx-salicylic-acid-gentle-cleanser.jpg",k:"0.5% Salicylic Acid, bahan botani",d:"Pembersih wajah 150 ml untuk mengangkat kotoran dan minyak berlebih.",t:["Berminyak","Berjerawat"]},
{id:10,n:"Advanced Snail Mucin Gel Cleanser",b:"COSRX",c:"Cleanser",i:"cosrx-snail-mucin-gel-cleanser.jpg",k:"Snail Mucin",d:"Gel cleanser 150 ml dengan snail mucin untuk membersihkan sambil menjaga kelembapan.",t:["Normal","Kering","Sensitif"]}];
const CATS=["Cleanser","Toner","Serum","Moisturizer","Sunscreen","Exfoliator"],SKINS=["Normal","Kering","Berminyak","Kombinasi","Sensitif","Berjerawat"];
const seedR=[
{pid:9,user:"dinda_s",rating:5,skin:"Berminyak",dur:"2 bulan",text:"Bersih tapi tidak bikin kulit terasa ketarik.",pro:"Busa lembut",con:"-",ex:1},
{pid:4,user:"raras",rating:4,skin:"Berjerawat",dur:"1 bulan",text:"Pori terlihat lebih rapi setelah dipakai rutin.",pro:"Cepat meresap",con:"Sedikit lengket",ex:1},
{pid:8,user:"nadia.k",rating:5,skin:"Kombinasi",dur:"3 bulan",text:"Teksturnya ringan, tidak meninggalkan white cast.",pro:"Ringan",con:"-",ex:1},
{pid:3,user:"putri_a",rating:4,skin:"Normal",dur:"6 minggu",text:"Teksturnya gel dan nyaman dipakai pagi hari.",pro:"Melembapkan",con:"Kemasan jar",ex:1}];
const seedP=[{id:1,user:"dinda_s",text:"Ada yang punya rekomendasi cleanser untuk kulit berminyak?",likes:3,cm:["Coba COSRX Salicylic Acid, ada di Explore ya!"]},{id:2,user:"raras",text:"Tips: selalu patch test produk baru dulu.",likes:5,cm:[]}];
const S=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));}catch(e){return null}};
const curEmail=()=>{try{return JSON.parse(localStorage.getItem("user")).email}catch(e){return "guest"}};
const ME_KEY="gs_me_"+curEmail();
// Pindahkan profil lama (sekali saja) ke akun yang login pertama setelah update ini
if(!S(ME_KEY)&&S("gs_me")&&curEmail()!=="guest"){S(ME_KEY,S("gs_me"));localStorage.removeItem("gs_me")}
let R=S("gs_r")||seedR,POSTS=S("gs_p")||seedP,ME=S(ME_KEY)||{name:"",bio:"",skin:"",photo:"",fav:[]};
if(!ME.fav)ME.fav=[];
var editMode=false;
const save=()=>{S("gs_r",R);S("gs_p",POSTS);S(ME_KEY,ME)};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rv=id=>R.filter(r=>r.pid==id),avg=id=>{const r=rv(id);return r.length?r.reduce((a,x)=>a+x.rating,0)/r.length:0};
const stars=n=>"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n));
const rate=id=>`<span class="st">${stars(avg(id))}</span> <small>${avg(id)?avg(id).toFixed(1):"Belum ada"} (${rv(id).length} review)</small>`;
const card=p=>`<a class="card" href="#product/${p.id}"><img src="images/${p.i}" alt="${esc(p.b+" "+p.n)}"><div><small>${p.b} • ${p.c}</small><h3>${p.n}</h3>${rate(p.id)}</div></a>`;
const revBox=r=>{const p=P.find(x=>x.id==r.pid);return `<div class="box"><b>@${esc(r.user)}</b> <span class="st">${stars(r.rating)}</span>${r.ex?' <small>(contoh review)</small>':""}<br><small>${p?esc(p.b+" "+p.n):""} • Kulit ${esc(r.skin||"-")} • ${esc(r.dur||"-")}</small><p>${esc(r.text)}</p><small>👍 ${esc(r.pro||"-")} &nbsp; 👎 ${esc(r.con||"-")}</small>${r.photo?`<img src="${r.photo}" alt="Foto review">`:""}</div>`};
const opts=(a,ph)=>(ph?`<option value="">${ph}</option>`:"")+a.map(x=>`<option>${x}</option>`).join("");
const me=()=>ME.name||"guest";

/* ===== V = TAMPILAN (HTML) ===== */
const V={
home(){return `<section class="hero"><div><span class="tag">Beauty Review & Community</span><h1>Your Skin,<br>Your Story.</h1><p>Discover skincare. Share your experience. Connect with others.</p><a class="btn" href="#explore">Explore Produk</a> <a class="btn alt" href="#review">Write a Review</a></div><img src="images/skintific-koleksi-produk.jpg" alt="Koleksi skincare"></section>
<h2>Explore Categories</h2><div class="cats">${CATS.map(c=>`<a class="chip" href="#explore/${c}">${c}</a>`).join("")}</div>
<h2>Popular Products</h2><div class="grid">${[...P].sort((a,b)=>avg(b.id)-avg(a.id)).slice(0,4).map(card).join("")}</div>
<h2>Latest Reviews</h2>${R.slice(-3).reverse().map(revBox).join("")}`},
explore(cat){return `<h2 style="margin-top:0">Explore</h2><div class="bar"><input id="q" placeholder="Cari nama produk atau brand..."><select id="fc">${opts(CATS,"Semua kategori")}</select><select id="fs">${opts(SKINS,"Semua jenis kulit")}</select><select id="so"><option value="">Urutkan</option><option value="r">Rating tertinggi</option><option value="n">Review terbanyak</option></select></div><div class="grid" id="list"></div>`},
product(id){const p=P.find(x=>x.id==id);if(!p)return V.explore();const fav=ME.fav.includes(p.id);return `<div class="detail"><img src="images/${p.i}" alt="${esc(p.b+" "+p.n)}"><div><span class="tag">${p.b} • ${p.c}</span><h1>${p.n}</h1>${rate(p.id)}<p style="margin:12px 0">${p.d}</p><p><b>Kandungan utama:</b> ${p.k}</p><p><b>Cocok untuk kulit:</b> ${p.t.join(", ")}</p><a class="btn" href="#review/${p.id}">Write a Review</a> <button class="btn alt" id="fav">${fav?"♥ Favorit":"♡ Tambah favorit"}</button><button class="btn alt" id="share">🔗 Bagikan</button></div></div><h2>Review Pengguna</h2>${rv(p.id).map(revBox).join("")||"<p>Belum ada review. Jadilah yang pertama!</p>"}`},
review(id){return `<h2 style="margin-top:0">Write a Review</h2><div id="ok"></div><form class="box" id="rf"><label>Produk<select name="pid" required>${P.map(p=>`<option value="${p.id}" ${p.id==id?"selected":""}>${p.b} — ${p.n}</option>`).join("")}</select></label><label>Rating<select name="rating">${[5,4,3,2,1].map(n=>`<option value="${n}">${"★".repeat(n)} (${n})</option>`).join("")}</select></label><label>Jenis kulit (opsional)<select name="skin">${opts(SKINS,"-")}</select></label><label>Lama penggunaan<input name="dur" placeholder="contoh: 2 bulan"></label><label>Pengalaman setelah mencoba<textarea name="text" rows="4" required minlength="10"></textarea></label><label>Kelebihan<input name="pro"></label><label>Kekurangan<input name="con"></label><label>Foto produk (opsional)<input type="file" id="ph" accept="image/*"></label><button class="btn">SUBMIT REVIEW</button><small>Review sebaiknya jujur, sopan, dan berdasarkan pengalaman pribadi.</small></form>`},
community(){return `<h2 style="margin-top:0">Community</h2><form class="box" id="pf"><label>Bagikan pertanyaan atau tips<textarea name="text" rows="3" required></textarea></label><button class("btn">Posting</button></form>${[...POSTS].reverse().map(p=>`<div class("box"><b>@${esc(p.user)}</b><p>${esc(p.text)}</p><button class("btn alt lk" data-id="${p.id}">👍 ${p.likes}</button> <button class("btn alt rp" data-id="${p.id}">Laporkan</button>${p.cm.map(c=>`<p style("margin-left:14px")"><small>💬 ${esc(c)}</small></p>`).join("")}<div class("bar" style("margin:10px 0 0")"><input class("ci" placeholder("Tulis komentar...")"><button class("btn alt cb" data-id="${p.id}" style("margin:0")">Kirim</button></div></div>`).join("")}<small>Jaga komunitas tetap ramah dan saling menghargai.</small>`},
profile(){
  const my=R.filter(r=>r.user==me()),mp=POSTS.filter(p=>p.user==me());
  return `<h2 style("margin-top:0")">Profile</h2>
  ${editMode||!ME.name?profileForm():profileCard()}
  <div class="two">
    <div><h3>Riwayat Review</h3>${my.map(revBox).join("")||"<p><small>Belum ada.</small></p>"}</div>
    <div><h3>Produk Favorit</h3><div class="grid" style="grid-template-columns:1fr 1fr">${ME.fav.map(i=>P.find(p=>p.id==i)).filter(Boolean).map(card).join("")||"<p><small>Belum ada.</small></p>"}</div>
    <h3 style="margin-top:20px">Postingan</h3>${mp.map(p=>`<div class="box">${esc(p.text)}</div>`).join("")||"<p><small>Belum ada.</small></p>"}</div>
  </div>`;
}
};

/* ===== B = AKSI (klik, submit) ===== */
const B={
explore(cat){const q=$("#q"),fc=$("#fc"),fs=$("#fs"),so=$("#so");if(cat)fc.value=cat;const go=()=>{let l=P.filter(p=>(p.n+p.b).toLowerCase().includes(q.value.toLowerCase())&&(!fc.value||p.c==fc.value)&&(!fs.value||p.t.includes(fs.value)));if(so.value=="r")l.sort((a,b)=>avg(b.id)-avg(a.id));if(so.value=="n")l.sort((a,b)=>rv(b.id).length-rv(a.id).length);$("#list").innerHTML=l.map(card).join("")||"<p>Produk tidak ditemukan.</p>"};[q,fc,fs,so].forEach(e=>e.oninput=go);go()},
product(id){$("#fav").onclick=()=>{const i=ME.fav.indexOf(+id);i<0?ME.fav.push(+id):ME.fav.splice(i,1);save();render()};
$("#share").onclick=()=>{const url=location.href;if(navigator.share)navigator.share({title:"GlowSpace",text:"Lihat produk ini di GlowSpace",url}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>toast("Link disalin!"))}},
review(){let photo="";$("#ph").onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const s=Math.min(1,480/im.width),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);photo=c.toDataURL("image/jpeg",.7)};im.src=URL.createObjectURL(f)};
$("#rf").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));R.push({pid:+d.pid,user:me(),rating:+d.rating,skin:d.skin,dur:d.dur,text:d.text,pro:d.pro,con:d.con,photo});save();location.hash="product/"+d.pid}},
community(){$("#pf").onsubmit=e=>{e.preventDefault();POSTS.push({id:Date.now(),user:me(),text:new FormData(e.target).get("text"),likes:0,cm:[]});save();render()};
$$(".lk").forEach(b=>b.onclick=()=>{POSTS.find(p=>p.id==b.dataset.id).likes++;save();render()});
$$(".rp").forEach(b=>b.onclick=()=>{b.textContent="Terkirim ✓";b.disabled=true});
$$(".cb").forEach((b,i)=>b.onclick=()=>{const t=$$(".ci")[i].value.trim();if(!t)return;POSTS.find(p=>p.id==b.dataset.id).cm.push(t);save();render()})},
profile(){
  let photo=ME.photo||"";
  const pp=$("#pp");
  if(pp) pp.onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    const im=new Image();
    im.onload=()=>{
      const s=Math.min(1,240/Math.max(im.width,im.height)),c=document.createElement("canvas");
      c.width=im.width*s; c.height=im.height*s;
      c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      photo=c.toDataURL("image/jpeg",.8);
      $("#pv").innerHTML='<img src="'+photo+'" alt="Foto profil">';
    };
    im.src=URL.createObjectURL(f);
  };
    const f=$("#mf");
  if(f) f.onsubmit=e=>{
    e.preventDefault();
    const d=Object.fromEntries(new FormData(e.target));
    const oldName=me();
    const newName=(d.name||"").trim();

    // Cegah memakai username milik orang lain
    const dipakai=[...R,...POSTS].some(x=>x.user===newName && x.user!==oldName);
    if(dipakai){ toast("Username sudah dipakai, coba yang lain."); return; }

    // Update nama di semua review dan postingan lama
    if(newName && newName!==oldName){
      R.forEach(r=>{ if(r.user===oldName) r.user=newName; });
      POSTS.forEach(p=>{ if(p.user===oldName) p.user=newName; });
    }

    Object.assign(ME,d);
    ME.name=newName;
    ME.photo=photo;
    editMode=false;
    save(); toast("Profil tersimpan!"); render();
  };
  const cx=$("#cx");
  if(cx) cx.onclick=()=>{editMode=false;render();};
}
};

function render(){const [pg="home",arg]=location.hash.slice(1).split("/"),v=V[pg]?pg:"home";$("#app").innerHTML=V[v](arg?decodeURIComponent(arg):undefined);B[v]&&B[v](arg?decodeURIComponent(arg):undefined);$$(".nav nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+v));scrollTo(0,0)}
addEventListener("hashchange",render);render();

/* ===== Login / Logout ===== */
(function(){
  let loggedUser = null;
  try { loggedUser = JSON.parse(localStorage.getItem("user")); } catch(e){}

  const loginLink = document.querySelector('nav a[href="login.html"]');
  if (!loginLink || !loggedUser) return;

  loginLink.textContent = "Logout";
  loginLink.href = "#";
  loginLink.title = loggedUser.email;
  loginLink.onclick = (e) => { e.preventDefault(); showLogoutModal(); };
})();

function showLogoutModal(){
  if (document.querySelector(".modal-bg")) return;

  const bg = document.createElement("div");
  bg.className = "modal-bg";
  bg.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-icon">👋</div>
      <h3>Keluar dari GlowSpace?</h3>
      <p>Kamu bisa masuk lagi kapan saja dengan akunmu.</p>
      <div class="modal-actions">
        <button class="btn alt" id="lgCancel">Batal</button>
        <button class="btn" id="lgOk">Ya, Logout</button>
      </div>
    </div>`;
  document.body.appendChild(bg);
  requestAnimationFrame(() => bg.classList.add("show"));

  const close = () => {
    bg.classList.remove("show");
    setTimeout(() => bg.remove(), 200);
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);

  bg.querySelector("#lgCancel").onclick = close;
  bg.onclick = (e) => { if (e.target === bg) close(); };
  bg.querySelector("#lgOk").onclick = () => {
    localStorage.removeItem("user");
    location.href = "login.html";
  };
}

if (loggedUser && loginLink) {
  loginLink.textContent = "Logout";
  loginLink.href = "#";
  loginLink.onclick = (e) => {
    e.preventDefault();
    localStorage.removeItem("user");
    window.location.href = "login.html";
  };
}

/* ===== Toast ===== */
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 300);
  }, 2000);
}

/* ===== Profil ===== */
function avatarInner(){
  return ME.photo ? `<img src="${ME.photo}" alt="Foto profil">` : esc((ME.name||"?").charAt(0).toUpperCase());
}

function profileCard(){
  return `<div class="box profile-card">
    <div class="avatar">${avatarInner()}</div>
    <div class="pinfo">
      <h3>@${esc(ME.name)}</h3>
      <p>${esc(ME.bio) || "<small>Belum ada bio.</small>"}</p>
      <span class="tag">Kulit: ${esc(ME.skin) || "-"}</span>
    </div>
    <button class="btn alt" id="ed">Edit Profil</button>
  </div>`;
}

function profileForm(){
  return `<form class="box profile-form" id="mf">
    <div class="photo-edit">
      <div class="avatar big" id="pv">${avatarInner()}</div>
      <label class="btn alt upl">Pilih foto<input type="file" id="pp" accept="image/*" hidden></label>
    </div>
    <label>Username<input name="name" value="${esc(ME.name)}" required></label>
    <label>Bio singkat<input name="bio" value="${esc(ME.bio)}"></label>
    <label>Jenis kulit<select name="skin">${opts(SKINS,"-").replace(`<option>${ME.skin}</option>`,`<option selected>${ME.skin}</option>`)}</select></label>
    <div class="row">
      <button class="btn">Simpan</button>
      ${ME.name ? '<button type="button" class="btn alt" id="cx">Batal</button>' : ""}
    </div>
  </form>`;
}

// Tombol Edit Profil: dipasang sekali, tidak bergantung pada render()
document.addEventListener("click",e=>{
  if(e.target.closest("#ed")){ editMode=true; render(); }
});
/* ===== Share link ===== */
async function shareLink(title,url){
  if(navigator.share){
    try{ await navigator.share({title,url}); return; }
    catch(e){ if(e.name==="AbortError") return; }
  }
  try{ await navigator.clipboard.writeText(url); toast("Link disalin! 🔗"); }
  catch(e){ prompt("Salin link ini:",url); }
}
// Tombol bagikan seluruh web (footer)
document.addEventListener("click",e=>{
  if(e.target.closest("#shareSite")){
    shareLink("GlowSpace — Beauty Review & Community", location.origin+location.pathname);
  }
});
if (!localStorage.getItem("user")) {
  location.href = "login.html";
}
js/app.js