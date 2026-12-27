/* NJIWA MWEKUNDU - TinTon */
GIFTS.redDove={icon:"🕊️",name:"Njiwa Mwekundu",price:5};

const doveStyle=document.createElement("style");
doveStyle.textContent=`
#doveScreen{position:fixed;inset:0;background:rgba(22,5,31,.94);z-index:80;display:none;align-items:center;justify-content:center;padding:20px;color:#fff;text-align:center}
#doveCard{width:100%;max-width:420px}
#doveText{width:100%;height:100px;border-radius:14px;padding:14px;font-size:16px;border:2px solid #ffd3e8;box-sizing:border-box}
#doveBird{position:absolute;top:12%;left:50%;font-size:110px;display:none;filter:sepia(1) saturate(9) hue-rotate(-45deg);z-index:2}
#doveBird.flying{display:block;animation:doveFly 2.4s ease-in-out forwards}
@keyframes doveFly{0%{transform:translate(-220px,180px) scale(.5) rotate(-10deg)}55%{transform:translate(-50%,-20px) scale(1.15) rotate(7deg)}100%{transform:translate(-50%,-70px) scale(1.35)}}
.doveFlower{position:fixed;top:-40px;z-index:81;font-size:28px;pointer-events:none;animation:doveFall linear forwards}
@keyframes doveFall{to{transform:translateY(112vh) rotate(360deg)}}
#doveLetter{background:#fff8ec;color:#5b1020;border:4px solid #d4af37;border-radius:16px;padding:24px;font-size:20px;line-height:1.6;margin-top:14px}
`;
document.head.appendChild(doveStyle);

const doveScreen=document.createElement("div");
doveScreen.id="doveScreen";
doveScreen.innerHTML=`
<div id="doveBird">🕊️</div>
<div id="doveCard">
<h2>🕊️ Njiwa Mwekundu</h2>
<p id="doveInfo"></p>
<textarea id="doveText" placeholder="Andika mashairi ya mapenzi..."></textarea>
<audio id="dovePreview" controls class="hidden"></audio>
<button class="btn" id="doveRecBtn" onclick="rekodiSautiYaNjiwa()">🎤 Rekodi Sauti</button>
<button class="btn" id="doveSendBtn" onclick="tumaNjiwa()">🕊️ Tuma Njiwa • Coin 5</button>
<div id="doveLetter" class="hidden"></div>
<button class="btn" style="background:#eee;color:#333" onclick="fungaNjiwa()">Funga</button>
</div>`;
document.body.appendChild(doveScreen);

/* Kadi ya njiwa iwe ya kwanza ndani ya kisanduku kilichopo */
const doveCard=document.createElement("div");
doveCard.className="giftItem";
doveCard.onclick=()=>funguaNjiwa();
doveCard.innerHTML='<span class="icon">🕊️</span>Njiwa Mwekundu<br><span class="price" id="priceRedDove">★ 5</span>';
document.querySelector(".giftGrid").prepend(doveCard);

let doveAudioData="",doveRecorder=null,doveChunks=[],doveStream=null,doveRain=null;
const doveMessages={};
let doveChatId="",doveUnsub=null;

function funguaNjiwa(){
  if(!selected){alert("Njiwa hutumwa kwa mtu mmoja tu, si group wala channel.");return;}
  doveAudioData="";
  document.getElementById("doveText").value="";
  document.getElementById("doveText").classList.remove("hidden");
  document.getElementById("dovePreview").classList.add("hidden");
  document.getElementById("doveLetter").classList.add("hidden");
  document.getElementById("doveSendBtn").classList.remove("hidden");
  document.getElementById("doveRecBtn").classList.remove("hidden");
  document.getElementById("doveInfo").textContent="Andika mashairi au rekodi sauti yako. Bei: "+beiText(GIFTS.redDove.price);
  document.getElementById("giftBox").style.display="none";
  doveScreen.style.display="flex";
}
function fungaNjiwa(){
  clearInterval(doveRain);
  const bird=document.getElementById("doveBird");
  bird.className="";bird.style.display="none";
  doveScreen.style.display="none";
}
async function rekodiSautiYaNjiwa(){
  const btn=document.getElementById("doveRecBtn");
  if(doveRecorder&&doveRecorder.state==="recording"){doveRecorder.stop();return;}
  try{doveStream=await navigator.mediaDevices.getUserMedia({audio:true});}
  catch(e){alert("Ruhusu microphone kwanza.");return;}
  doveChunks=[];doveRecorder=new MediaRecorder(doveStream);
  doveRecorder.ondataavailable=e=>doveChunks.push(e.data);
  doveRecorder.onstop=()=>{
    btn.textContent="🎤 Rekodi Sauti Tena";
    doveStream.getTracks().forEach(t=>t.stop());
    const blob=new Blob(doveChunks,{type:doveRecorder.mimeType||"audio/webm"});
    if(blob.size>700000){alert("Sauti ni ndefu sana, rekodi fupi zaidi.");return;}
    const reader=new FileReader();
    reader.onload=()=>{
      doveAudioData=reader.result;
      const p=document.getElementById("dovePreview");
      p.src=doveAudioData;p.classList.remove("hidden");
    };
    reader.readAsDataURL(blob);
  };
  doveRecorder.start();btn.textContent="⏹ Simamisha Kurekodi";
  setTimeout(()=>{if(doveRecorder&&doveRecorder.state==="recording")doveRecorder.stop();},30000);
}
async function tumaNjiwa(){
  const text=document.getElementById("doveText").value.trim();
  if(!text&&!doveAudioData){alert("Andika mashairi au rekodi sauti kwanza.");return;}
  if(!selected)return;
  const bei=freeMode?0:GIFTS.redDove.price;
  if(bei>0){
    const myRef=db.collection("chatProfiles").doc(myUid);
    const wakeRef=db.collection("chatProfiles").doc(selected.uid);
    try{
      await db.runTransaction(async tx=>{
        const mine=await tx.get(myRef),wake=await tx.get(wakeRef);
        const green=(mine.data()&&mine.data().greenCoins)||0;
        if(green<bei)throw new Error("HAKUNA_COIN");
        tx.update(myRef,{greenCoins:green-bei});
        tx.update(wakeRef,{goldCoins:(((wake.data()&&wake.data().goldCoins)||0)+5)});
      });
    }catch(e){
      alert(e.message==="HAKUNA_COIN"?"Coin zako hazitoshi. Unahitaji coin 5.":"Imeshindikana: "+e.message);
      return;
    }
  }
  await tumaUjumbe({type:"gift",icon:"🕊️",giftName:"Njiwa Mwekundu",price:bei,doveText:text,doveAudio:doveAudioData});
  fungaNjiwa();
  alert("🕊️ Njiwa ametumwa. "+selected.name+" amepata Gold 5.");
}
function mvuaYaMaua(){
  clearInterval(doveRain);
  doveRain=setInterval(()=>{
    const f=document.createElement("div");
    f.className="doveFlower";f.textContent="🌹";
    f.style.left=Math.random()*100+"vw";
    f.style.animationDuration=(2+Math.random()*2)+"s";
    document.body.appendChild(f);
    setTimeout(()=>f.remove(),4500);
  },180);
}
function chezaNjiwa(m){
  document.getElementById("doveText").classList.add("hidden");
  document.getElementById("doveSendBtn").classList.add("hidden");
  document.getElementById("doveRecBtn").classList.add("hidden");
  document.getElementById("dovePreview").classList.add("hidden");
  const letter=document.getElementById("doveLetter");
  letter.classList.add("hidden");letter.textContent="";
  document.getElementById("doveInfo").textContent="🕊️ Umetumiwa Njiwa Mwekundu na "+(m.senderName||"rafiki yako");
  doveScreen.style.display="flex";
  const bird=document.getElementById("doveBird");
  bird.style.display="block";bird.className="flying";
  setTimeout(()=>{
    bird.style.display="none";bird.className="";
    mvuaYaMaua();
    letter.classList.remove("hidden");
    const maliza=()=>clearInterval(doveRain);
    if(m.doveAudio){
      const sauti=new Audio(m.doveAudio);
      sauti.onended=maliza;
      sauti.play().catch(maliza);
      letter.textContent=m.doveText||"💗 Sikiliza sauti yake...";
    }else{
      const maneno=(m.doveText||"").split(" ");let i=0;
      const andika=setInterval(()=>{
        letter.textContent+=maneno[i]+" ";i++;
        if(i>=maneno.length){clearInterval(andika);maliza();}
      },450);
    }
  },2400);
}

/* Sikiliza njiwa waliofika kwenye chat iliyofunguliwa */
setInterval(()=>{
  if(!chatId||chatId===doveChatId)return;
  doveChatId=chatId;
  if(doveUnsub)doveUnsub();
  doveUnsub=db.collection("chats").doc(chatId).collection("messages")
    .onSnapshot(snap=>{
      snap.forEach(d=>{
        if(d.data().giftName==="Njiwa Mwekundu")doveMessages[d.id]=d.data();
      });
      document.querySelectorAll(".msg.giftMsg").forEach(el=>{
        if(el.textContent.includes("Njiwa Mwekundu")&&!el.dataset.doveReady){
          el.dataset.doveReady="1";
          el.style.cursor="pointer";
          el.title="Gusa kufungua";
          el.addEventListener("click",e=>{
            if(e.target.classList.contains("delBtn"))return;
            const list=Object.values(doveMessages);
            if(list.length)chezaNjiwa(list[list.length-1]);
          });
        }
      });
    });
},1000);
