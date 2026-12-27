/* NJIWA MWEKUNDU - TinTon */
(function(){
const style=document.createElement("style");
style.textContent=`
#doveScreen{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;padding:20px;color:#fff;text-align:center;overflow:hidden;background:linear-gradient(180deg,#1597ff 0%,#54c2ff 45%,#bdeaff 78%,#fff 100%)}
#doveScreen:before,#doveScreen:after{content:"☁️ ☁️ ☁️";position:absolute;font-size:90px;opacity:.95;letter-spacing:40px;white-space:nowrap}
#doveScreen:before{top:6%;left:-20px}
#doveScreen:after{bottom:16%;right:-30px;font-size:110px}
#doveRoses{position:absolute;left:0;right:0;bottom:-12px;font-size:64px;letter-spacing:6px;white-space:nowrap;z-index:1}
#doveCard{width:100%;max-width:420px;position:relative;z-index:3;background:rgba(255,255,255,.85);color:#5b1020;border-radius:22px;padding:20px;box-shadow:0 10px 30px rgba(0,0,0,.2)}
#doveText{width:100%;height:100px;border-radius:14px;padding:14px;font-size:16px;border:2px solid #ffd3e8;box-sizing:border-box}
#doveBird{position:absolute;top:14%;left:50%;font-size:170px;display:none;filter:sepia(1) saturate(10) hue-rotate(-45deg) drop-shadow(0 12px 12px rgba(0,0,0,.25));z-index:2}
#doveBird.flying{display:block;animation:doveFly 3s ease-in-out forwards,doveFlap .45s ease-in-out infinite alternate}
@keyframes doveFly{0%{transform:translate(-260px,160px) scale(.55) rotate(-8deg)}55%{transform:translate(-50%,-10px) scale(1.1) rotate(4deg)}100%{transform:translate(-50%,-55px) scale(1.25)}}
@keyframes doveFlap{from{margin-top:0}to{margin-top:-18px}}
.doveFlower{position:fixed;top:-40px;z-index:81;background:radial-gradient(circle at 35% 30%,#ff6b81,#e4002b 65%,#a3001f);border-radius:80% 0 80% 0;pointer-events:none;animation:doveFall linear forwards;box-shadow:0 3px 8px rgba(0,0,0,.2)}
@keyframes doveFall{to{transform:translate(-70px,112vh) rotate(560deg)}}
#doveLetter{background:#fff8ec;color:#5b1020;border:4px solid #d4af37;border-radius:16px;padding:24px;font-size:20px;line-height:1.6;margin-top:14px}
`;
document.head.appendChild(style);

const screen=document.createElement("div");
screen.id="doveScreen";
screen.innerHTML=`
<div id="doveBird">🕊️</div>
<div id="doveRoses">🌹🌹🌹🌹🌹🌹🌹🌹</div>
<div id="doveCard">
<h2>🕊️ Njiwa Mwekundu</h2>
<p id="doveInfo"></p>
<textarea id="doveText" placeholder="Andika mashairi ya mapenzi..."></textarea>
<audio id="dovePreview" controls style="display:none"></audio>
<button class="btn" id="doveRecBtn">🎤 Rekodi Sauti</button>
<button class="btn" id="doveSendBtn">🕊️ Tuma Njiwa • Coin 5</button>
<div id="doveLetter" style="display:none"></div>
<button class="btn" id="doveCloseBtn" style="background:#eee;color:#333">Funga</button>
</div>`;
document.body.appendChild(screen);

function wekaKadi(){
  const grid=document.querySelector(".giftGrid");
  if(!grid||document.getElementById("doveGiftCard"))return;
  const card=document.createElement("div");
  card.className="giftItem";
  card.id="doveGiftCard";
  card.innerHTML='<span class="icon">🕊️</span>Njiwa Mwekundu<br><span class="price">★ 5</span>';
  card.onclick=funguaNjiwa;
  grid.prepend(card);
}
wekaKadi();
setInterval(wekaKadi,1000);

let doveAudioData="",doveRecorder=null,doveChunks=[],doveStream=null,doveRain=null;

function funguaNjiwa(){
  doveAudioData="";
  document.getElementById("doveText").value="";
  document.getElementById("doveText").style.display="block";
  document.getElementById("dovePreview").style.display="none";
  document.getElementById("doveLetter").style.display="none";
  document.getElementById("doveSendBtn").style.display="block";
  document.getElementById("doveRecBtn").style.display="block";
  document.getElementById("doveInfo").textContent="Andika mashairi au rekodi sauti yako. Bei: Coin 5";
  const box=document.getElementById("giftBox");
  if(box)box.style.display="none";
  screen.style.display="flex";
}
function fungaNjiwa(){
  clearInterval(doveRain);
  const bird=document.getElementById("doveBird");
  bird.className="";bird.style.display="none";
  screen.style.display="none";
}
document.getElementById("doveCloseBtn").onclick=fungaNjiwa;

document.getElementById("doveRecBtn").onclick=async function(){
  const btn=this;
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
      p.src=doveAudioData;p.style.display="block";
    };
    reader.readAsDataURL(blob);
  };
  doveRecorder.start();btn.textContent="⏹ Simamisha Kurekodi";
  setTimeout(()=>{if(doveRecorder&&doveRecorder.state==="recording")doveRecorder.stop();},30000);
};

document.getElementById("doveSendBtn").onclick=async function(){
  const text=document.getElementById("doveText").value.trim();
  if(!text&&!doveAudioData){alert("Andika mashairi au rekodi sauti kwanza.");return;}
  if(typeof selected==="undefined"||!selected){alert("Fungua chat ya mtu mmoja kwanza.");return;}
  const bei=(typeof freeMode!=="undefined"&&freeMode)?0:5;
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
};

function mvuaYaMaua(){
  clearInterval(doveRain);
  doveRain=setInterval(()=>{
    const f=document.createElement("div");
    f.className="doveFlower";
    f.style.left=Math.random()*100+"vw";
    f.style.width=(16+Math.random()*22)+"px";
    f.style.height=(24+Math.random()*30)+"px";
    f.style.animationDuration=(2+Math.random()*2)+"s";
    document.body.appendChild(f);
    setTimeout(()=>f.remove(),4500);
  },90);
}
window.chezaNjiwa=function(m){
  document.getElementById("doveText").style.display="none";
  document.getElementById("doveSendBtn").style.display="none";
  document.getElementById("doveRecBtn").style.display="none";
  document.getElementById("dovePreview").style.display="none";
  const letter=document.getElementById("doveLetter");
  letter.style.display="none";letter.textContent="";
  document.getElementById("doveInfo").textContent="🕊️ Umetumiwa Njiwa Mwekundu na "+(m.senderName||"rafiki yako");
  screen.style.display="flex";
  const bird=document.getElementById("doveBird");
  bird.style.display="block";bird.className="flying";
  mvuaYaMaua();
  setTimeout(()=>{
    bird.style.display="none";bird.className="";
    letter.style.display="block";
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
  },3000);
};

const doveMessages={};
let doveChatId="",doveUnsub=null;
setInterval(()=>{
  if(typeof chatId==="undefined"||!chatId||chatId===doveChatId)return;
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
          el.addEventListener("click",e=>{
            if(e.target.classList.contains("delBtn"))return;
            const list=Object.values(doveMessages);
            if(list.length)window.chezaNjiwa(list[list.length-1]);
          });
        }
      });
    });
},1000);
})();
