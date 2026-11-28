const DEFAULT = {
  thankyou: "Đang chỉnh sửa — bấm trực tiếp vào chữ để gõ 💾 Lưu lại",
  balloons: [
    {name:"Anh Minh",role:"Đồng nghiệp",icon:"💬",tone:"rose",short:"Một người anh luôn đồng hành và hỗ trợ.",chat:"Cảm ơn anh vì những ngày tháng đã cùng nhau cố gắng và tạo nên thật nhiều kỷ niệm đẹp."},
    {name:"Chị Lan",role:"Đại gia đình",icon:"🌸",tone:"mint",short:"Những lời chúc thật dịu dàng.",chat:"Cảm ơn chị vì sự quan tâm, những lời động viên và những khoảnh khắc đáng nhớ."},
    {name:"Team",role:"Đồng đội",icon:"🎉",tone:"blue",short:"Một tập thể, thật nhiều kỷ niệm.",chat:"Cảm ơn mọi người vì đã cùng nhau đi qua từng deadline, từng lần release và cả những buổi cười quên giờ."}
  ]
};
let data = JSON.parse(localStorage.getItem("guimoinguoi-data") || "null") || structuredClone(DEFAULT);
let current = 0;
const $ = s => document.querySelector(s);

function save(){ localStorage.setItem("guimoinguoi-data", JSON.stringify(data)); showToast("Đã lưu lại 💾"); }
function showToast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),1800)}

function render(){
  $("#editor").innerHTML = `<p>${escapeHtml(data.thankyou)}</p>`;
  const stage=$("#balloonStage"); stage.innerHTML="";
  data.balloons.forEach((b,i)=>{
    const el=document.createElement("article");
    el.className=`balloon ${b.tone}`;
    el.innerHTML=`<div class="icon">${b.icon}</div><h3>${escapeHtml(b.name)}</h3><div class="role">${escapeHtml(b.role||"")}</div><div class="short">${escapeHtml(b.short||"")}</div>`;
    el.onclick=()=>openViewer(i);
    stage.appendChild(el);
  });
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}

$("#editor").addEventListener("blur",()=>{data.thankyou=$("#editor").innerText.trim();save()});
$("#addBalloonBtn").onclick=()=>$("#balloonModal").classList.remove("hidden");
$("#closeBalloon").onclick=closeBalloon;
$("#cancelBalloon").onclick=closeBalloon;
function closeBalloon(){$("#balloonModal").classList.add("hidden");$("#balloonForm").reset();$("#extraLines").innerHTML=""}

$("#addLineBtn").onclick=()=>{
  const wrap=document.createElement("div"); wrap.innerHTML='<label>Thêm dòng tin nhắn<input name="extra" placeholder="Nội dung tin nhắn"></label>'; $("#extraLines").appendChild(wrap);
};
$("#balloonForm").onsubmit=e=>{
  e.preventDefault();
  const fd=new FormData(e.target);
  const extras=[...document.querySelectorAll('input[name="extra"]')].map(x=>x.value.trim()).filter(Boolean);
  let chat=fd.get("chat"); if(extras.length) chat += "\n\n"+extras.join("\n");
  data.balloons.push({name:fd.get("name"),role:fd.get("role"),icon:fd.get("icon"),tone:fd.get("tone"),short:fd.get("short"),chat});
  save(); render(); closeBalloon();
};

function openViewer(i){current=i;updateViewer();$("#viewer").classList.remove("hidden")}
function updateViewer(){
  const b=data.balloons[current];
  $("#viewerContent").innerHTML=`<div class="icon" style="font-size:32px">${b.icon}</div><h2>${escapeHtml(b.name)}</h2><p class="role">${escapeHtml(b.role||"")}</p><p>${escapeHtml(b.short||"")}</p><div style="white-space:pre-wrap;line-height:1.8;margin-top:18px">${escapeHtml(b.chat)}</div>`;
}
$("#closeViewer").onclick=()=>$("#viewer").classList.add("hidden");
$("#prevBtn").onclick=()=>{if(data.balloons.length){current=(current-1+data.balloons.length)%data.balloons.length;updateViewer()}};
$("#nextBtn").onclick=()=>{if(data.balloons.length){current=(current+1)%data.balloons.length;updateViewer()}};
$("#deleteCurrent").onclick=()=>{if(confirm("Xóa bóng chat này?")){data.balloons.splice(current,1);save();render();$("#viewer").classList.add("hidden")}};
$("#editCurrent").onclick=()=>{const b=data.balloons[current];$("#viewer").classList.add("hidden");$("#balloonModal").classList.remove("hidden");const f=$("#balloonForm");f.name.value=b.name;f.role.value=b.role;f.icon.value=b.icon;f.tone.value=b.tone;f.short.value=b.short;f.chat.value=b.chat};

$("#lanternBtn").onclick=()=>{
  const l=document.createElement("div");l.className="lantern";l.textContent="🏮";l.style.left=(10+Math.random()*80)+"vw";l.style.animationDuration=(5+Math.random()*4)+"s";$("#lanterns").appendChild(l);setTimeout(()=>l.remove(),9000)
};
$("#slideshowBtn").onclick=()=>document.body.classList.toggle("slideshow");
$("#resetBtn").onclick=()=>{if(confirm("Khôi phục mẫu gốc?")){data=structuredClone(DEFAULT);save();render()}};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.querySelectorAll(".modal").forEach(m=>m.classList.add("hidden"));document.body.classList.remove("slideshow")}});
render();
