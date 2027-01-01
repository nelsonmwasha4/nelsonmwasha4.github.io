let demoProducts=[
 {name:"Simu Tecno Spark",type:"Simu",price:285000,region:"Arusha",area:"Kimandolu",phone:"07XX XXX XXX",emoji:"📱",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Simu nzuri, betri inakaa sana. Karibu dukani kwetu Kimandolu.",likes:[],comments:[]},
 {name:"Viatu vya Kukimbia",type:"Mavazi",price:65000,region:"Arusha",area:"Sanawari",phone:"07XX XXX XXX",emoji:"👟",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Viatu vyepesi vya kukimbia na mazoezi.",likes:[],comments:[]},
 {name:"Headphones Bluetooth",type:"Simu",price:45000,region:"Mwanza",area:"Nyamagana",phone:"07XX XXX XXX",emoji:"🎧",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Sauti safi, betri masaa 20.",likes:[],comments:[]},
 {name:"Mkoba wa Ngozi",type:"Mavazi",price:55000,region:"Arusha",area:"Moshono",phone:"07XX XXX XXX",emoji:"👜",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Mkoba wa ngozi halisi, unadumu miaka.",likes:[],comments:[]},
 {name:"Asali Halisi 1L",type:"Chakula",price:18000,region:"Manyara",area:"Babati",phone:"07XX XXX XXX",emoji:"🍯",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Asali halisi kutoka Babati, haijachanganywa.",likes:[],comments:[]},
 {name:"Taa ya Sola",type:"Nyumbani",price:32000,region:"Arusha",area:"Kimandolu",phone:"07XX XXX XXX",emoji:"💡",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Taa ya sola, inawaka usiku kucha.",likes:[],comments:[]}
];
let products=[...demoProducts];
let cart=[],orders=[],activeCat="Zote",lang="sw",uploadedPhoto="",videoStream=null,accountPhoto="";
let saved=JSON.parse(localStorage.getItem('tintonSaved')||"[]");
let notifs=["🎉 Karibu TinTon Market! Post bidhaa yako bure, uza bure."];

let demoBooks=[
 {title:"Jinsi ya Kuuza kwenye TinTon",author:"TinTon Market",category:"Biashara",pages:[
   "Karibu kwenye TinTon Market.\n\nKuuza bidhaa yako ni rahisi. Kwanza piga picha nzuri ya bidhaa yako ukiwa na mwanga wa kutosha.",
   "Andika jina la bidhaa, aina yake, bei, mkoa ilipo, sehemu ndani ya mkoa, na namba yako ya simu.\n\nTaarifa sahihi humsaidia mteja kukuamini.",
   "Ukishapata order, wasiliana na mteja wako kwenye TinTon Chat na mpange kukutana au kusafirisha mzigo."]},
 {title:"Kukagua Bidhaa Kabla ya Kulipa",author:"TinTon Market",category:"Usalama",pages:[
   "Kutana na muuzaji sehemu yenye watu wengi.\n\nKagua bidhaa yako vizuri kabla ya kulipa.",
   "Ukiridhika, lipa. Usiporidhika, usilipe. Usitume pesa kwa mtu usiyemjua kabla hujaiona bidhaa."]},
 {title:"Usalama wa Mzigo Wako",author:"TinTon Market",category:"Usalama",pages:[
   "Andika jina, namba ya simu na mkoa wa mpokeaji kwa uwazi kwenye mzigo.",
   "Usimpe mtu pesa nje ya makubaliano yenu. Malipo yafanyike baada ya kukagua bidhaa."]}
];
let books=[...demoBooks];
let currentBook=null,currentPage=0,draftPages=[];

function money(n){return "TSh "+Math.round(n).toLocaleString()}
function toast(t){let e=document.getElementById('toast');e.textContent=t;e.style.display='block';setTimeout(()=>e.style.display='none',2800)}
function go(id){
 document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
 document.getElementById(id).classList.add('active');
 document.querySelectorAll('.bottom button').forEach(b=>b.classList.toggle('on',b.dataset.nav===id));
 closeDrawer();window.scrollTo(0,0);
}
function closeDrawer(){document.getElementById('drawer').classList.remove('open');document.getElementById('overlay').style.display='none'}
document.getElementById('menuBtn').onclick=()=>{document.getElementById('drawer').classList.add('open');document.getElementById('overlay').style.display='block'};
document.getElementById('closeMenu').onclick=closeDrawer;
document.getElementById('overlay').onclick=closeDrawer;

function normPhone(p){
 let d=(p||"").replace(/\D/g,"");
 if(d.startsWith("255"))d="0"+d.slice(3);
 if(d.length===9)d="0"+d;
 return d;
}
function cardHTML(p,i){
 let visual=p.photo?`<img src="${p.photo}" style="width:100%;height:100%;object-fit:cover">`:`<div style="font-size:90px;text-align:center;padding:40px">${p.emoji}</div>`;
 let boosted=p.boostedUntil&&p.boostedUntil>Date.now();
 let isSaved=saved.includes(p.id||p.name);
 return `<div class="card" style="margin:0 0 14px;padding:0;overflow:hidden;text-align:left">
  <div style="display:flex;gap:10px;align-items:center;padding:12px">
    <img src="${p.sellerPhoto||'logo.svg'}" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
    <div><b>${p.sellerName||'Muuzaji wa TinTon'}</b>
    <div class="small">📍 ${p.area}, ${p.region} ${boosted?'| 🚀 Imeboostwa':''}</div></div>
  </div>
  <p style="padding:0 12px;margin:0 0 10px">${p.desc||p.name}</p>
  <div style="position:relative;height:320px;background:#f3efff">${visual}
    <span style="position:absolute;left:12px;bottom:12px;background:linear-gradient(135deg,#ff2e88,#7b2ff7);color:#fff;padding:6px 12px;border-radius:999px;font-weight:bold">${money(p.price)}</span>
  </div>
  <div style="padding:12px"><b>${p.name}</b>
    <div class="small" style="margin-top:6px">❤️ ${(p.likes||[]).length} &nbsp; 💬 ${(p.comments||[]).length} comments</div>
    <div style="display:flex;gap:8px;margin-top:10px">
      <button class="btn" onclick="toggleLike(${i})">❤️ Like</button>
      <button class="btn" onclick="openComments(${i})">💬 Comment</button>
      <button class="btn" onclick="shareProduct(${i})">↗️ Share</button>
      <button class="btn" onclick="saveProduct(${i})">${isSaved?'🔖 Saved':'🔖 Save'}</button>
    </div>
    <button class="btn btn-y" onclick="addCart(${i})">🛒 Order Bidhaa</button>
    <button class="btn" style="background:linear-gradient(135deg,#ff2e88,#7b2ff7);color:#fff" onclick="openBoost(${i})">🚀 Boost Bidhaa - TSh 10,000 / Siku 5</button>
    <button class="btn" onclick="callSeller(${i})">📞 Mpigie Muuzaji</button>
  </div></div>`;
}
async function toggleLike(i){
 let p=products[i];
 if(!auth.currentUser)await auth.signInAnonymously();
 let uid=auth.currentUser.uid;
 p.likes=p.likes||[];
 if(p.likes.includes(uid))p.likes=p.likes.filter(x=>x!==uid);
 else p.likes.push(uid);
 renderProducts();
 if(p.id)db.collection('products').doc(p.id).update({likes:p.likes});
}
let commentIndex=null;
function openComments(i){
 commentIndex=i;
 let p=products[i];
 document.getElementById('commentTitle').textContent='💬 Comments ('+(p.comments||[]).length+') - '+p.name;
 renderComments();
 document.getElementById('commentBox').style.display='flex';
}
function closeComments(){document.getElementById('commentBox').style.display='none'}
function renderComments(){
 let list=products[commentIndex].comments||[];
 document.getElementById('commentList').innerHTML=list.length?
  list.map(c=>`<div style="display:flex;gap:8px;margin-bottom:12px">
    <img src="${c.photo||'logo.svg'}" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
    <div style="background:#f3efff;border-radius:14px;padding:8px 12px">
    <b>${c.name}</b><div>${c.text}</div></div></div>`).join("")
  :'<p class="small">Bado hakuna comment. Kuwa wa kwanza kucomment.</p>';
}
async function postComment(){
 let text=document.getElementById('commentInput').value.trim();
 if(!text)return;
 let p=products[commentIndex];
 p.comments=p.comments||[];
 p.comments.push({
   name:document.getElementById('accName').textContent||'Mtumiaji wa TinTon',
   photo:accountPhoto||'',text:text,at:Date.now()
 });
 document.getElementById('commentInput').value="";
 renderComments();renderProducts();
 document.getElementById('commentTitle').textContent='💬 Comments ('+p.comments.length+') - '+p.name;
 if(p.id)db.collection('products').doc(p.id).update({comments:p.comments});
}
function shareProduct(i){
 let p=products[i];
 let text=p.name+" - "+money(p.price)+" ("+p.area+", "+p.region+") kwenye TinTon Market: "+location.href;
 if(navigator.share)navigator.share({title:p.name,text:text,url:location.href});
 else{navigator.clipboard.writeText(text);toast("🔗 Link imenakiliwa, mtumie rafiki yako")}
}
function saveProduct(i){
 let key=products[i].id||products[i].name;
 if(saved.includes(key)){saved=saved.filter(x=>x!==key);toast("🔖 Imeondolewa kwenye Saved")}
 else{saved.push(key);toast("🔖 Bidhaa imehifadhiwa")}
 localStorage.setItem('tintonSaved',JSON.stringify(saved));
 renderProducts();
}
let boostIndex=null;
function openBoost(i){
 boostIndex=i;
 document.getElementById('boostCode').textContent='BOOST-'+Math.floor(1000+Math.random()*9000);
 document.getElementById('boostBox').style.display='flex';
}
function closeBoost(){document.getElementById('boostBox').style.display='none'}
async function submitBoost(){
 let txn=document.getElementById('boostTxn').value.trim();
 if(!txn){toast("⚠️ Ingiza namba ya muamala wa SMS");return}
 try{
  if(!auth.currentUser)await auth.signInAnonymously();
  await db.collection('boostRequests').add({
   productId:products[boostIndex].id||'',productName:products[boostIndex].name,
   code:document.getElementById('boostCode').textContent,txn:txn,
   amount:10000,days:5,status:'inasubiri',sellerId:auth.currentUser.uid,
   createdAt:firebase.firestore.FieldValue.serverTimestamp()
  });
  document.getElementById('boostTxn').value="";
  closeBoost();
  toast("✅ Ombi limetumwa. Tutahakiki malipo, bidhaa yako itapanda juu kwa siku 5");
 }catch(err){console.error(err);toast("⚠️ Imeshindwa kutuma ombi. Jaribu tena")}
}
function chatSeller(i){
 let p=products[i];
 let phone=normPhone(p.phone);
 if(phone.length!==10){
   toast("⚠️ Muuzaji wa bidhaa hii hajaweka namba halisi bado");
   return;
 }
 location.href="chat.html?to="+phone+"&name="+encodeURIComponent("Muuzaji wa "+p.name);
}
function callSeller(i){
 let phone=normPhone(products[i].phone);
 if(phone.length!==10){
   toast("⚠️ Muuzaji wa bidhaa hii hajaweka namba halisi bado");
   return;
 }
 location.href="tel:"+phone;
}
function renderProducts(){
 let q=(document.getElementById('search').value||"").toLowerCase();
 let list=products.map((p,i)=>({p,i})).filter(x=>
  (activeCat==="Zote"||x.p.type===activeCat)&&
  (x.p.name+" "+x.p.type+" "+x.p.region+" "+x.p.area).toLowerCase().includes(q));
 list.sort((a,b)=>((b.p.boostedUntil||0)>Date.now())-((a.p.boostedUntil||0)>Date.now()));
 document.getElementById('products').innerHTML=list.length?
  list.map(x=>cardHTML(x.p,x.i)).join(""):'<p class="small">Hakuna bidhaa iliyopatikana.</p>';
 let best=[...products].sort((a,b)=>((b.boostedUntil||0)>Date.now())-((a.boostedUntil||0)>Date.now()));
 document.getElementById('bestProducts').innerHTML=best.map(p=>cardHTML(p,products.indexOf(p))).join("");
}
function renderChips(){
 let cats=["Zote",...new Set(products.map(p=>p.type))];
 document.getElementById('chips').innerHTML=cats.map(c=>
  `<button class="chip ${c===activeCat?'on':''}" onclick="activeCat='${c}';renderChips();renderProducts()">${c}</button>`).join("");
}
function searchFromHome(v){document.getElementById('search').value=v;go('market');renderProducts()}
function addCart(i){cart.push(products[i]);updateCart();toast("✅ Order ya "+products[i].name+" imewekwa kikapuni")}
function updateCart(){
 document.getElementById('cartCount').textContent=cart.length;
 document.getElementById('cartTotal').textContent=money(cart.reduce((s,p)=>s+p.price,0));
}
function checkout(){
 if(!cart.length){toast("🧺 Kikapu chako ni tupu");return}
 let total=cart.reduce((s,p)=>s+p.price,0);
 orders.unshift({items:cart.map(p=>p.name).join(", "),total,
  station:document.getElementById('station').value,status:"Order imepokelewa 📦"});
 cart=[];updateCart();renderOrders();
 notifs.unshift("📦 Order yako imepokelewa. Muuzaji atawasiliana nawe.");
 renderNotifs();
 toast("🎉 Order yako imetumwa!");
 go('orders');
}
function renderOrders(){
 document.getElementById('orderBadge').textContent=orders.length;
 document.getElementById('orderList').innerHTML=orders.length?
  orders.map((o,i)=>`<div class="card"><b>Order #${orders.length-i}</b>
   <p class="small">${o.items}</p><p class="price">${money(o.total)}</p>
   <p class="small">📍 Kituo: ${o.station}<br>Hali: ${o.status}</p>
   <button class="btn" onclick="orders[${i}].status='Imekamilika ✅';renderOrders();toast('Asante 🙏')">✅ Nimepokea na Kukagua</button></div>`).join("")
  :'<p class="small">Bado huna order.</p>';
}

function previewPhoto(input){
 let file=input.files[0];if(!file)return;
 let reader=new FileReader();
 reader.onload=e=>{
   let img=new Image();
   img.onload=()=>{
     let canvas=document.createElement('canvas');
     let scale=Math.min(1,700/img.width);
     canvas.width=img.width*scale;
     canvas.height=img.height*scale;
     canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
     uploadedPhoto=canvas.toDataURL('image/jpeg',0.72);
     document.getElementById('preview').innerHTML=`<img src="${uploadedPhoto}"><p class="small">✅ Picha imepakiwa</p>`;
   };
   img.src=e.target.result;
 };
 reader.readAsDataURL(file);
}
async function postProduct(){
 let name=pName.value.trim(),type=pType.value.trim(),price=+pPrice.value,
     region=pRegion.value.trim(),area=pArea.value.trim(),phone=pPhone.value.trim(),
     desc=pDesc.value.trim();
 if(!uploadedPhoto){toast("🖼️ Pakia picha kutoka Gallery au Camera kwanza");return}
 if(!name||!type||!price||!region||!area||!phone){toast("⚠️ Jaza sehemu zote: jina, aina, bei, mkoa, sehemu na namba ya simu");return}
 if(normPhone(phone).length!==10){toast("⚠️ Andika namba halisi ya simu, mfano 0712345678. Ndiyo itakayotumika kwenye Chat");return}
 if(price>=10000000&&!confirm("Una uhakika bei ni "+money(price)+"?"))return;
 toast("⏳ Inapakia bidhaa mtandaoni...");
 try{
   if(!auth.currentUser)await auth.signInAnonymously();
   await db.collection('products').add({
     name,type,price,region,area,desc,
     phone:normPhone(phone),
     emoji:"🛍️",
     photo:uploadedPhoto,
     sellerName:document.getElementById('accName').textContent||"Muuzaji wa TinTon",
     sellerPhoto:accountPhoto||"",
     sellerId:auth.currentUser.uid,
     boostedUntil:0,likes:[],comments:[],
     createdAt:firebase.firestore.FieldValue.serverTimestamp()
   });
   uploadedPhoto="";
   document.getElementById('preview').innerHTML='<div style="font-size:52px">🖼️</div><p class="small">Bado hujachagua picha</p>';
   [pName,pType,pPrice,pRegion,pArea,pPhone,pDesc].forEach(el=>el.value="");
   activeCat="Zote";
   toast("🎉 Bidhaa yako imechapishwa sokoni kwa watu wote!");
   go('market');
 }catch(err){
   console.error(err);
   toast("⚠️ Imeshindwa kupakia. Angalia intaneti kisha jaribu tena");
 }
}

function renderArticles(){
 document.getElementById('articles').innerHTML=books.map((b,i)=>
  `<div class="card book-card" onclick="openBook(${i})">
   <div class="book-cover">📖</div>
   <b>${b.title}</b>
   <p class="small">✍️ ${b.author}<br>🏷️ ${b.category} | 📄 Kurasa ${b.pages.length}</p>
   <button class="btn">📖 Soma Kitabu</button>
  </div>`).join("");
}
function openBook(i){
 currentBook=books[i];currentPage=0;
 document.getElementById('readerTitle').textContent="📖 "+currentBook.title;
 document.getElementById('readerMeta').textContent="✍️ "+currentBook.author+" | 🏷️ "+currentBook.category;
 showPage();go('reader');
}
function showPage(){
 document.getElementById('readerPage').textContent=currentBook.pages[currentPage];
 document.getElementById('pageNumber').textContent="Ukurasa "+(currentPage+1)+" / "+currentBook.pages.length;
 document.getElementById('prevPageBtn').disabled=currentPage===0;
 document.getElementById('nextPageBtn').disabled=currentPage===currentBook.pages.length-1;
 window.scrollTo(0,0);
}
function changePage(step){
 let next=currentPage+step;
 if(next<0||next>=currentBook.pages.length)return;
 currentPage=next;showPage();
}

function ownerPassword(){
 return localStorage.getItem('tintonOwnerPassword')||"2026";
}
function addBookPage(){
 let page=bookPage.value.trim();
 if(!page){toast("⚠️ Andika ukurasa kwanza");return}
 draftPages.push(page);
 bookPage.value="";
 renderDraftPages();
 toast("✅ Ukurasa wa "+draftPages.length+" umeongezwa");
}
function renderDraftPages(){
 document.getElementById('draftPages').innerHTML=draftPages.length?
  draftPages.map((p,i)=>`<div class="page-list"><b>📄 Ukurasa ${i+1}</b>
   <p class="small">${p.slice(0,90)}${p.length>90?"...":""}</p>
   <button class="btn" style="background:#e53935" onclick="removeDraftPage(${i})">🗑️ Futa Ukurasa Huu</button></div>`).join("")
  :'<p class="small">Bado hujaongeza ukurasa.</p>';
}
function removeDraftPage(i){draftPages.splice(i,1);renderDraftPages()}
async function publishBook(){
 if(bookPassword.value!==ownerPassword()){toast("🔐 Password si sahihi. Sehemu hii ni ya mmiliki tu");return}
 let title=bookTitle.value.trim();
 if(!title){toast("⚠️ Andika jina la kitabu");return}
 if(bookPage.value.trim()){draftPages.push(bookPage.value.trim());bookPage.value=""}
 if(!draftPages.length){toast("⚠️ Ongeza angalau ukurasa mmoja");return}
 toast("⏳ Inachapisha kitabu mtandaoni...");
 try{
   if(!auth.currentUser)await auth.signInAnonymously();
   await db.collection('books').add({
     title:title,
     author:bookAuthor.value.trim()||"TinTon Market",
     category:bookCategory.value.trim()||"Kitabu",
     pages:[...draftPages],
     ownerId:auth.currentUser.uid,
     createdAt:firebase.firestore.FieldValue.serverTimestamp()
   });
   draftPages=[];renderDraftPages();
   notifs.unshift("📚 Kitabu kipya kimechapishwa Library: "+title);
   renderNotifs();
   [bookPassword,bookTitle,bookAuthor,bookCategory].forEach(el=>el.value="");
   toast("🎉 Kitabu kimechapishwa Library kwa watu wote!");
   go('library');
 }catch(err){
   console.error(err);
   toast("⚠️ Imeshindwa kuchapisha. Angalia intaneti kisha jaribu tena");
 }
}
function changeOwnerPassword(){
 if(oldPassword.value!==ownerPassword()){toast("🔐 Password ya sasa si sahihi");return}
 if(newPassword.value.length<4){toast("⚠️ Password mpya iwe na herufi au namba 4 au zaidi");return}
 if(newPassword.value!==confirmPassword.value){toast("⚠️ Password mpya hazifanani");return}
 localStorage.setItem('tintonOwnerPassword',newPassword.value);
 [oldPassword,newPassword,confirmPassword].forEach(el=>el.value="");
 toast("🎉 Password ya mmiliki imebadilishwa");
}

function addMsg(who,html){
 let box=document.getElementById('chatBox');
 let id="m"+Date.now();
 let ticks=who==="me"?`<span class="ticks" id="${id}">✓ Imetumwa</span>`:"";
 box.innerHTML+=`<div class="msg ${who}">${html}${ticks}</div>`;
 box.scrollTop=box.scrollHeight;
 if(who==="me"){
   setTimeout(()=>{let t=document.getElementById(id);if(t)t.textContent="✓✓ Imefika"},600);
   setTimeout(()=>{let t=document.getElementById(id);if(t){t.textContent="✓✓ Imesomwa";t.classList.add('read')}},1400);
 }
}
function sendChat(){
 let input=document.getElementById('chatInput'),text=input.value.trim();
 if(!text)return;
 addMsg("me",text);input.value="";
 setTimeout(()=>addMsg("them","Asante kwa ujumbe wako 🙏 Nitakujibu hivi karibuni."),1800);
}
function sendChatPhoto(input){
 let file=input.files[0];if(!file)return;
 let reader=new FileReader();
 reader.onload=e=>{
   addMsg("me",`<img src="${e.target.result}">`);
   setTimeout(()=>addMsg("them","Nimeiona picha yako 🖼️ Asante!"),1800);
 };
 reader.readAsDataURL(file);
}
async function startVideo(){
 document.getElementById('videoName').textContent=document.getElementById('chatName').textContent;
 document.getElementById('videoBox').style.display='flex';
 try{
   videoStream=await navigator.mediaDevices.getUserMedia({video:true,audio:true});
   document.getElementById('myVideo').srcObject=videoStream;
 }catch(e){toast("📷 Ruhusu camera na microphone ili video call ifanye kazi")}
}
function endVideo(){
 if(videoStream)videoStream.getTracks().forEach(t=>t.stop());
 document.getElementById('videoBox').style.display='none';
 toast("📵 Simu imekatwa");
}

function renderNotifs(){
 document.getElementById('notifBadge').textContent=notifs.length;
 document.getElementById('notifList').innerHTML=notifs.length?
  notifs.map(n=>`<div class="card">${n}</div>`).join(""):'<p class="small">Hakuna taarifa mpya.</p>';
}
function clearNotifs(){notifs=[];renderNotifs();toast("🔔 Taarifa zote zimesomwa")}

function pickAccountPhoto(input){
 let file=input.files[0];if(!file)return;
 let reader=new FileReader();
 reader.onload=e=>{
   let img=new Image();
   img.onload=()=>{
     let canvas=document.createElement('canvas'),size=400;
     canvas.width=size;canvas.height=size;
     let side=Math.min(img.width,img.height);
     canvas.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,size,size);
     accountPhoto=canvas.toDataURL('image/jpeg',0.85);
     document.getElementById('accPhoto').src=accountPhoto;
   };
   img.src=e.target.result;
 };
 reader.readAsDataURL(file);
}
function showAccount(p){
 if(p.photo){accountPhoto=p.photo;document.getElementById('accPhoto').src=p.photo}
 if(p.name){document.getElementById('accName').textContent=p.name;nameInput.value=p.name}
 if(p.country)countryInput.value=p.country;
 if(p.region)regionInput.value=p.region;
 if(p.phone)phoneInput.value=p.phone;
 traderCheck.checked=!!p.isTrader;
 document.getElementById('accPlace').textContent=
   (p.region||"Mkoa")+", "+(p.country||"Nchi")+(p.isTrader?" | 🏪 Mfanyabiashara":"");
}
async function saveAccount(){
 let name=nameInput.value.trim(),country=countryInput.value.trim(),
     region=regionInput.value.trim(),phone=phoneInput.value.trim();
 if(!name||!country||!region){toast("⚠️ Jaza jina, nchi na mkoa wako");return}
 if(phone&&normPhone(phone).length!==10){toast("⚠️ Namba ya simu si sahihi, mfano 0712345678");return}
 if(traderCheck.checked&&!phone){toast("🏪 Mfanyabiashara lazima aweke namba ya simu");return}
 toast("⏳ Inahifadhi akaunti...");
 try{
   if(!auth.currentUser)await auth.signInAnonymously();
   let uid=auth.currentUser.uid;
   let profile={name,country,region,photo:accountPhoto,
     phone:phone?normPhone(phone):"",isTrader:traderCheck.checked,
     updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
   await db.collection('users').doc(uid).set(profile);
   await db.collection('chatProfiles').doc(uid).set({
     name,country,region,photo:accountPhoto,
     updatedAt:firebase.firestore.FieldValue.serverTimestamp()
   });
   showAccount(profile);
   toast("🎉 Akaunti imehifadhiwa na TinTon Chat imejazwa yenyewe!");
 }catch(err){
   console.error(err);
   toast("⚠️ Imeshindwa kuhifadhi. Angalia intaneti kisha jaribu tena");
 }
}
async function loadAccount(){
 try{
   let doc=await db.collection('users').doc(auth.currentUser.uid).get();
   if(doc.exists){showAccount(doc.data());return}
   let chat=await db.collection('chatProfiles').doc(auth.currentUser.uid).get();
   if(chat.exists)showAccount(chat.data());
 }catch(err){console.error(err)}
}
function toggleLang(){lang=lang==="sw"?"en":"sw";toast(lang==="sw"?"🌐 Lugha: Kiswahili":"🌐 Language: English")}

renderChips();renderProducts();renderArticles();renderDraftPages();renderNotifs();

auth.signInAnonymously().then(()=>{
 loadAccount();
 db.collection('products').orderBy('createdAt','desc').onSnapshot(snap=>{
   let online=snap.docs.map(d=>({id:d.id,...d.data()}));
   products=[...online,...demoProducts];
   renderChips();renderProducts();
 },err=>{
   console.error(err);
   toast("⚠️ Imeshindwa kusoma bidhaa mtandaoni");
 });
 db.collection('books').orderBy('createdAt','desc').onSnapshot(snap=>{
   let online=snap.docs.map(d=>({id:d.id,...d.data()}));
   books=[...online,...demoBooks];
   renderArticles();
 },err=>{
   console.error(err);
   toast("⚠️ Imeshindwa kusoma vitabu mtandaoni");
 });
}).catch(err=>{
 console.error(err);
 toast("⚠️ Imeshindwa kuunganisha Firebase");
});
