let demoProducts=[
 {name:"Simu Tecno Spark",type:"Simu",price:285000,region:"Arusha",area:"Kimandolu",phone:"07XX XXX XXX",emoji:"📱",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Simu nzuri, betri inakaa sana. Karibu dukani kwetu Kimandolu.",likes:[],comments:[]},
 {name:"Viatu vya Kukimbia",type:"Mavazi",price:65000,region:"Arusha",area:"Sanawari",phone:"07XX XXX XXX",emoji:"👟",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Viatu vyepesi vya kukimbia na mazoezi.",likes:[],comments:[]},
 {name:"Headphones Bluetooth",type:"Simu",price:45000,region:"Mwanza",area:"Nyamagana",phone:"07XX XXX XXX",emoji:"🎧",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Sauti safi, betri masaa 20.",likes:[],comments:[]},
 {name:"Mkoba wa Ngozi",type:"Mavazi",price:55000,region:"Arusha",area:"Moshono",phone:"07XX XXX XXX",emoji:"👜",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Mkoba wa ngozi halisi, unadumu miaka.",likes:[],comments:[]},
 {name:"Asali Halisi 1L",type:"Chakula",price:18000,region:"Manyara",area:"Babati",phone:"07XX XXX XXX",emoji:"🍯",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Asali halisi kutoka Babati, haijachanganywa.",likes:[],comments:[]},
 {name:"Taa ya Sola",type:"Nyumbani",price:32000,region:"Arusha",area:"Kimandolu",phone:"07XX XXX XXX",emoji:"💡",photo:"",sellerName:"Muuzaji wa TinTon",desc:"Taa ya sola, inawaka usiku kucha.",likes:[],comments:[]}
];
let products=[...demoProducts];
let activeCat="Zote",lang="sw",uploadedPhoto="",videoStream=null,accountPhoto="";
let myOrders=[],currentChatId="",unsubOrderChat=null,currentOrder=null;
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
    <button class="btn btn-y" onclick="orderProduct(${i})">🛒 Order Bidhaa</button>
    <button class="btn" style="background:linear-gradient(135deg,#ff2e88,#7b2ff7);color:#fff" onclick="openBoost(${i})">🚀 Boost Bidhaa - TSh 10,000 / Siku 5</button>
    <button class="btn" onclick="chatNaMuuzaji(${i})">💬 Chat na Muuzaji Ndani ya TinTon</button>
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

/* ---------- ORDER NDANI YA TINTON ---------- */
async function orderProduct(i){
 let p=products[i];
 if(!p.id||!p.sellerId){toast("⚠️ Bidhaa hii ni ya mfano, haiwezi kuagizwa");return}
 if(!auth.currentUser)await auth.signInAnonymously();
 if(p.sellerId===auth.currentUser.uid){toast("⚠️ Hii ni bidhaa yako mwenyewe");return}
 let qty=parseInt(prompt("Unaagiza "+p.name+" ngapi? Bei "+money(p.price),"1"));
 if(!qty||qty<1)return;
 let ujumbe=prompt("Ujumbe kwa muuzaji (si lazima):","Habari, naagiza bidhaa hii. Bado ipo?")||"";
 toast("⏳ Inatuma order...");
 try{
  let chatId=[auth.currentUser.uid,p.sellerId].sort().join("_");
  let jinaLangu=document.getElementById('accName').textContent||"Mnunuzi wa TinTon";
  let orderRef=await db.collection('orders').add({
   buyerId:auth.currentUser.uid,buyerName:jinaLangu,
   sellerId:p.sellerId,sellerName:p.sellerName||"Muuzaji wa TinTon",
   productId:p.id,productName:p.name,productPhoto:p.photo||"",
   price:p.price,qty:qty,total:p.price*qty,
   station:document.getElementById('station').value,
   status:"inasubiri",chatId:chatId,createdMs:Date.now(),
   createdAt:firebase.firestore.FieldValue.serverTimestamp()
  });
  await db.collection('chats').doc(chatId).set(
   {participants:[auth.currentUser.uid,p.sellerId],
    updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
  await db.collection('chats').doc(chatId).collection('messages').add({
   type:"text",
   text:"📦 ORDER: "+p.name+" x"+qty+" = "+money(p.price*qty)+
        "\n📍 Kituo: "+document.getElementById('station').value+
        (ujumbe?"\n💬 "+ujumbe:""),
   senderId:auth.currentUser.uid,senderName:jinaLangu,orderId:orderRef.id,
   createdAt:firebase.firestore.FieldValue.serverTimestamp()
  });
  toast("🎉 Order imetumwa kwa muuzaji ndani ya TinTon!");
  go('orders');
 }catch(err){console.error(err);toast("⚠️ Imeshindwa kutuma order. Jaribu tena")}
}
async function chatNaMuuzaji(i){
 let p=products[i];
 if(!p.sellerId){toast("⚠️ Bidhaa hii ni ya mfano");return}
 if(!auth.currentUser)await auth.signInAnonymously();
 if(p.sellerId===auth.currentUser.uid){toast("⚠️ Hii ni bidhaa yako mwenyewe");return}
 let chatId=[auth.currentUser.uid,p.sellerId].sort().join("_");
 await db.collection('chats').doc(chatId).set(
  {participants:[auth.currentUser.uid,p.sellerId],
   updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
 funguaChatYaOrder(chatId,p.sellerName||"Muuzaji wa TinTon",null);
}
function listenOrders(){
 let uid=auth.currentUser.uid;
 let zaKununua=[],zaKuuza=[];
 const unganisha=()=>{
  let map={};
  [...zaKununua,...zaKuuza].forEach(o=>map[o.id]=o);
  myOrders=Object.values(map).sort((a,b)=>(b.createdMs||0)-(a.createdMs||0));
  renderOrders();
 };
 db.collection('orders').where('buyerId','==',uid).onSnapshot(s=>{
  zaKununua=s.docs.map(d=>({id:d.id,...d.data()}));unganisha();
 },err=>console.error(err));
 db.collection('orders').where('sellerId','==',uid).onSnapshot(s=>{
  zaKuuza=s.docs.map(d=>({id:d.id,...d.data()}));unganisha();
 },err=>console.error(err));
}
function renderOrders(){
 let uid=auth.currentUser?auth.currentUser.uid:"";
 let zinazosubiri=myOrders.filter(o=>o.sellerId===uid&&o.status==="inasubiri").length;
 document.getElementById('orderBadge').textContent=zinazosubiri;
 document.getElementById('orderList').innerHTML=myOrders.length?
  myOrders.map(o=>{
   let mimiMuuzaji=o.sellerId===uid;
   let jinaLaMwingine=mimiMuuzaji?o.buyerName:o.sellerName;
   return `<div class="card">
    <b>${mimiMuuzaji?"📥 Order imekuja":"📦 Order yako"}: ${o.productName} x${o.qty}</b>
    <p class="price">${money(o.total)}</p>
    <p class="small">${mimiMuuzaji?"Mnunuzi: "+o.buyerName:"Muuzaji: "+o.sellerName}
    <br>📍 Kituo: ${o.station}<br>Hali: <b>${o.status}</b></p>
    <button class="btn btn-y" onclick="funguaChatYaOrder('${o.chatId}','${jinaLaMwingine}','${o.id}')">💬 Ongea Ndani ya TinTon</button>
    ${mimiMuuzaji&&o.status==="inasubiri"?`
      <button class="btn" onclick="badiliHaliYaOrder('${o.id}','imekubaliwa')">✅ Kubali Order</button>
      <button class="btn" style="background:#e53935" onclick="badiliHaliYaOrder('${o.id}','imekataliwa')">❌ Kataa</button>`:""}
    ${mimiMuuzaji&&o.status==="imekubaliwa"?`
      <button class="btn" onclick="badiliHaliYaOrder('${o.id}','imekamilika')">📦 Imekamilika</button>`:""}
   </div>`}).join("")
  :'<p class="small">Bado huna order. Nenda sokoni uanze kununua.</p>';
}
async function badiliHaliYaOrder(id,hali){
 await db.collection('orders').doc(id).update({status:hali});
 toast("✅ Hali ya order: "+hali);
}
function funguaChatYaOrder(chatId,jina,orderId){
 currentChatId=chatId;
 currentOrder=myOrders.find(o=>o.id===orderId)||null;
 document.getElementById('chatName').textContent=jina;
 document.getElementById('chatStatus').textContent=currentOrder?
  "📦 "+currentOrder.productName+" • "+money(currentOrder.total)+" • "+currentOrder.status:
  "💬 Mazungumzo ndani ya TinTon";
 go('chat');
 if(unsubOrderChat)unsubOrderChat();
 unsubOrderChat=db.collection('chats').doc(chatId).collection('messages')
  .orderBy('createdAt','asc').onSnapshot(snap=>{
   let box=document.getElementById('chatBox');box.innerHTML="";
   snap.forEach(d=>{
    let m=d.data();
    if((m.deletedFor||[]).includes(auth.currentUser.uid))return;
    let who=m.senderId===auth.currentUser.uid?"me":"them";
    let maudhui=m.deletedForAll?"🚫 Ujumbe huu umefutwa":
      m.type==="voice"?`🎤<br><audio controls src="${m.audio}"></audio>`:
      m.type==="gift"?`${m.icon||"🎁"} ${m.giftName||""}`:(m.text||"");
    box.innerHTML+=`<div class="msg ${who}" style="white-space:pre-line">${maudhui}</div>`;
   });
   box.scrollTop=box.scrollHeight;
  });
}
async function sendChat(){
 let input=document.getElementById('chatInput'),text=input.value.trim();
 if(!text||!currentChatId)return;
 if(/(https?:\/\/|www\.|wa\.me|t\.me|(\+?255|0)[67]\d{8})/i.test(text.replace(/[\s-]/g,""))){
  toast("🚫 Link na namba za simu haziruhusiwi. Ongea ndani ya TinTon");return;
 }
 input.value="";
 await db.collection('chats').doc(currentChatId).collection('messages').add({
  type:"text",text:text,
  senderId:auth.currentUser.uid,
  senderName:document.getElementById('accName').textContent||"Mtumiaji wa TinTon",
  createdAt:firebase.firestore.FieldValue.serverTimestamp()
 });
}
function sendChatPhoto(input){
 let file=input.files[0];if(!file||!currentChatId)return;
 let reader=new FileReader();
 reader.onload=async e=>{
  await db.collection('chats').doc(currentChatId).collection('messages').add({
   type:"text",text:"🖼️ Picha imetumwa",
   senderId:auth.currentUser.uid,
   senderName:document.getElementById('accName').textContent||"Mtumiaji wa TinTon",
   createdAt:firebase.firestore.FieldValue.serverTimestamp()
  });
 };
 reader.readAsDataURL(file);
}
function checkout(){toast("🛒 Bonyeza Order Bidhaa kwenye bidhaa unayotaka")}
function addCart(i){orderProduct(i)}
/* ---------- MWISHO ORDER ---------- */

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
 if(normPhone(phone).length!==10){toast("⚠️ Andika namba halisi ya simu, mfano 0712345678");return}
 if(price>=10000000&&!confirm("Una uhakika bei ni "+money(price)+"?"))return;
 toast("⏳ Inapakia bidhaa mtandaoni...");
 try{
   if(!auth.currentUser)await auth.signInAnonymously();
   await db.collection('products').add({
     name,type,price,region,area,desc,
     phone:normPhone(phone),emoji:"🛍️",photo:uploadedPhoto,
     sellerName:document.getElementById('accName').textContent||"Muuzaji wa TinTon",
     sellerPhoto:accountPhoto||"",sellerId:auth.currentUser.uid,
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
     pages:[...draftPages],ownerId:auth.currentUser.uid,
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
   await db.collection('users').doc(uid).set(profile,{merge:true});
   await db.collection('chatProfiles').doc(uid).set({
     name,country,region,photo:accountPhoto,
     updatedAt:firebase.firestore.FieldValue.serverTimestamp()
   },{merge:true});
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

renderChips();renderProducts();renderArticles();renderDraftPages();renderNotifs();renderOrders();

auth.signInAnonymously().then(()=>{
 loadAccount();
 listenOrders();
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
