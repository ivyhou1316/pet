"use strict";

// ===== 1. 示範寵物資料 =====
// space、activity、hours、experience、budget 皆為 0 / 1 / 2 的三級需求。
// 此處是虛構資料，照片由 AI 生成，不是真實送養案件。
const demoRows = [
  ["米米","狗狗","黃金獵犬","公","成年","3 歲","親人","台中市","dogs-1",1,2,2,0,1,"我每天最期待早晚的散步，回家後會乖乖坐在你的腳邊。希望你願意花時間陪我走走。"],
  ["布丁","狗狗","米克斯","母","成年","2 歲","親人","台中市","dogs-2",1,1,1,0,1,"布丁很喜歡草地，也很愛跟人玩。願未來的你，給她一個穩定又充滿陪伴的家。"],
  ["小白","狗狗","米克斯","公","成年","4 歲","安靜","彰化縣","dogs-3",0,1,1,0,0,"小白剛認識人時有點害羞，但熟悉後會安靜地靠在你身旁。請給他一點時間。"],
  ["歐利","狗狗","米克斯","母","熟齡","9 歲","安靜","嘉義縣","dogs-4",0,0,1,1,1,"歐利已經不再像小時候那樣愛奔跑，但仍然期待每天溫柔的陪伴。"],
  ["豆豆","狗狗","米克斯","公","幼年","7 個月","活潑","台南市","dogs-5",1,2,2,1,1,"豆豆還在學習怎麼當一個好孩子，希望新家人可以耐心教他。"],
  ["拿鐵","狗狗","米克斯","母","成年","3 歲","活潑","新竹市","dogs-6",2,2,1,1,1,"拿鐵喜歡戶外探索，希望你也喜歡一起出門散步。"],
  ["奶茶","貓咪","橘虎斑","公","成年","2 歲","安靜","台中市","cats-1",0,0,1,0,0,"奶茶喜歡在窗邊曬太陽，每天晚上會靠著我睡覺。希望牠未來也能有一個溫暖的窗邊。"],
  ["麻糬","貓咪","米克斯","母","成年","3 歲","親人","台北市","cats-2",0,1,1,0,0,"麻糬是一個溫柔的小女孩，會用輕輕的呼嚕聲回應你。"],
  ["芝麻","貓咪","虎斑貓","公","成年","4 歲","獨立","彰化縣","cats-3",0,0,0,0,0,"芝麻需要一點自己的空間。只要慢慢相處，他的信任會成為很珍貴的禮物。"],
  ["墨墨","貓咪","黑貓","公","熟齡","10 歲","安靜","高雄市","cats-4",0,0,1,1,1,"希望你願意陪墨墨慢慢變老，讓他在熟悉的角落安心休息。"],
  ["可可","貓咪","三花貓","母","成年","2 歲","獨立","嘉義市","cats-5",0,1,0,0,0,"可可很有自己的想法，但她也會在你安靜看書的時候陪著你。"],
  ["小襪","貓咪","黑白賓士貓","母","幼年","6 個月","活潑","台中市","cats-6",0,2,2,1,1,"小襪喜歡追玩具，希望你願意陪她探索世界，也守護她的安全。"],
  ["栗子","其他","家兔","母","成年","2 歲","安靜","台中市","other-1",1,1,1,1,1,"栗子需要安全的活動區和適合兔子的飲食，希望你願意先了解兔子的照護需求。"],
  ["灰灰","其他","家兔","公","成年","3 歲","獨立","台北市","other-2",1,1,1,1,1,"灰灰喜歡安靜的環境，請讓他按照自己的速度慢慢認識你。"],
  ["花生","其他","黃金鼠","公","成年","8 個月","獨立","台南市","other-3",0,0,0,1,0,"花生是夜行的小毛孩，需要適合牠的安全空間，請尊重牠的作息。"]
];
// 五項個性量表：親人、活動、適應、獨立、與其他動物相處。
// 內建毛孩的分數屬虛構人物設定；民眾刊登時可以填寫自己觀察的數值。
const traitLabels=["親人程度","活動力","適應能力","獨立程度","與動物相處"];
const demoRatings=[
  [5,5,4,2,4],[5,4,4,2,4],[3,3,3,4,3],[4,2,3,3,3],[5,5,4,1,4],
  [4,5,4,3,3],[4,2,4,3,3],[5,3,4,2,3],[2,2,3,5,3],[3,1,2,4,2],
  [3,3,4,5,3],[4,5,4,2,4],[3,3,2,4,2],[2,3,2,5,2],[2,3,3,5,1]
];
const demos = demoRows.map((r,i)=>({
  name:r[0],kind:r[1],breed:r[2],sex:r[3],age:r[4],ageText:r[5],
  personality:r[6],region:r[7],photo:"images/"+r[8]+".jpg",
  space:r[9],activity:r[10],hours:r[11],experience:r[12],budget:r[13],
  letter:r[14],health:"健康與醫療紀錄尚待確認，認養前請先了解毛孩的健康需求。",
  reason:"原飼主生活環境改變，希望為毛孩尋找能夠長期陪伴的新家。",
  conditions:"願意長期照顧、提供適合牠的生活環境，並在認養前充分了解個別需求。",
  demo:true,demoKey:i+1,ratings:demoRatings[i]
}));

const initialStories=[
  {name:"小栗",title:"每天都有一起散步的理由",body:"剛回到家時，小栗總是默默待在角落。從第一天的小心翼翼，到現在每天拿著牽繩等我們出門，牠用自己的步調學會了信任。每一天的陪伴，都是最珍貴的小事。",photo:"images/other-4.jpg",createdAt:"",demo:true},
  {name:"橘子",title:"窗邊的那個位置，留給你",body:"我們在窗邊放了一個柔軟的墊子，讓橘子有自己的秘密基地。牠現在最喜歡在午後曬太陽、等我們回家。生活多了一雙小小的腳印，也多了很多溫柔的時光。",photo:"images/story-2.jpg",createdAt:"",demo:true}
];
// ===== 2. IndexedDB 資料庫 =====
// 版本 4 新增個性資料與幸福故事資料表，保留既有送養與認養紀錄。
const $ = id => document.getElementById(id);
let db=null, pets=[], stories=[], selected=null, listPage=1, quizStep=0, answers=[];
let toastTimer, currentRoute="home";
let favorites=new Set();
try { favorites=new Set(JSON.parse(localStorage.getItem("paw-match-favorites")||"[]")); } catch {}
const ready = new Promise((resolve,reject)=>{
  const req=indexedDB.open("PawPawMatch",4);
  req.onupgradeneeded=e=>{
    const d=req.result,tx=req.transaction;
    const store=d.objectStoreNames.contains("pets") ? tx.objectStore("pets") : d.createObjectStore("pets",{keyPath:"id",autoIncrement:true});
    if(!d.objectStoreNames.contains("applications")) d.createObjectStore("applications",{keyPath:"id",autoIncrement:true});
    if(!d.objectStoreNames.contains("stories")){
      const storyStore=d.createObjectStore("stories",{keyPath:"id",autoIncrement:true});
      initialStories.forEach(story=>storyStore.add(story));
    }
    if(e.oldVersion===0) {
      demos.forEach(p=>store.add(p));
    } else {
      // 保留原示範資料的 ID，避免舊的認養紀錄失去連結。
      const existing=store.getAll();
      existing.onsuccess=()=>{
        const updated=new Set();
        existing.result.forEach(p=>{
          if(!p.demo)return;
          const next=demos.find(x=>x.demoKey===p.demoKey)||demos.find(x=>x.name===p.name);
          if(next) { store.put({...next,id:p.id});updated.add(next.demoKey); }
        });
        demos.filter(p=>!updated.has(p.demoKey)).forEach(p=>store.add(p));
      };
    }
  };
  req.onsuccess=()=>{db=req.result;db.onversionchange=()=>db.close();resolve(db);};
  req.onerror=()=>reject(req.error);
  req.onblocked=()=>toast("請關閉其他開著舊版網站的分頁，再重新整理。");
});
async function save(store,data) {
  await ready;
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(store,"readwrite");
    const req=tx.objectStore(store).add(data);
    tx.oncomplete=()=>resolve(req.result);
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error);
  });
}
async function loadPets() {
  await ready;
  pets=await new Promise((resolve,reject)=>{
    const request=db.transaction("pets","readonly").objectStore("pets").getAll();
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
  const prior=$("petSelect").value;
  $("petSelect").replaceChildren(new Option("請選擇毛孩",""));
  pets.forEach(p=>$("petSelect").add(new Option(p.name+"（"+p.region+"）",p.id)));
  if(pets.some(p=>String(p.id)===prior)) $("petSelect").value=prior;
  renderFeatured();
  renderPets();
  renderFavorites();
  if(currentRoute==="match" && quizStep===questions.length)renderQuiz();
}

// ===== 3. 共用工具與導覽 =====
function node(tag,text="",className="") {
  const el=document.createElement(tag);
  if(text!==null) el.textContent=text;
  if(className) el.className=className;
  return el;
}
function toast(message) {
  $("toast").textContent=message;$("toast").classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$("toast").classList.remove("visible"),4500);
}
function navigate() {
  const requested=location.hash.slice(1);
  const target=requested==="adopt"?"guide":requested;
  currentRoute=["home","pets","match","guide","rehome","favorites","stories"].includes(target)?target:"home";
  document.querySelectorAll(".page").forEach(page=>page.hidden=page.id!==currentRoute);
  document.querySelectorAll("nav a").forEach(a=>{
    const active=a.getAttribute("href")==="#"+currentRoute;
    a.classList.toggle("active",active);
    if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });
  $("navigation").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");
  if(currentRoute==="match")renderQuiz();
  if(requested==="adopt") requestAnimationFrame(()=>$("adopt").scrollIntoView({behavior:"smooth",block:"start"}));
  else window.scrollTo({top:0,behavior:"instant"});
}
window.addEventListener("hashchange",navigate);
$("menuToggle").onclick=()=>{
  const open=$("navigation").classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));
};
document.querySelectorAll("[data-photo]").forEach(el=>{
  el.style.backgroundImage='url("images/'+el.dataset.photo+'.jpg")';
});
function picture(p,className="") {
  if(!p.photo) return node("div","尚未提供照片","photo empty "+className);
  const img=node("img","","photo "+className);
  // 只接受本站的 JPEG 示範資產或使用者上傳的允許圖像格式。
  if(/^images\/[a-z0-9-]+\.jpg$/i.test(p.photo)||/^data:image\/(jpeg|png|webp|gif);base64,/i.test(p.photo)) img.src=p.photo;
  img.alt=p.name+"的照片";
  img.loading="lazy";
  return img;
}
function toggleFavorite(p) {
  const added=!favorites.has(p.id);
  if(!added) favorites.delete(p.id);else favorites.add(p.id);
  try { localStorage.setItem("paw-match-favorites",JSON.stringify([...favorites])); } catch {}
  renderFeatured();renderPets();renderFavorites();
  if(added)document.querySelectorAll('.favorite[data-pet-id="'+Number(p.id)+'"]').forEach(b=>b.classList.add("favorite-pop"));
}
function petCard(p) {
  const card=node("article","","pet-card");
  const open=node("button","","pet-open");open.type="button";open.setAttribute("aria-label","查看 "+p.name+" 的詳細資料");
  const tags=node("div","","tags");
  tags.append(node("span",p.personality,"tag"),node("span",p.region,"tag"));
  open.append(picture(p),node("h3",p.name),node("div",[p.breed,p.sex,p.ageText||p.age].join(" · "),"pet-meta"),tags);
  open.onclick=()=>showPet(p);
  const fav=node("button",favorites.has(p.id)?"♥":"♡","favorite");
  fav.type="button";fav.setAttribute("data-pet-id",String(p.id));fav.setAttribute("aria-label",favorites.has(p.id)?"取消收藏 "+p.name:"收藏 "+p.name);
  fav.setAttribute("aria-pressed",String(favorites.has(p.id)));fav.onclick=()=>toggleFavorite(p);
  card.append(open,fav);return card;
}
function renderFeatured(){
  // 三隻不同動物；若有新刊登，首頁優先顯示最近刊登。
  const newest=pets.filter(p=>!p.demo).slice().reverse();
  const sample=[pets.find(p=>p.demoKey===2),pets.find(p=>p.demoKey===7),pets.find(p=>p.demoKey===13)].filter(Boolean);
  $("featured").replaceChildren(...[...newest,...sample].slice(0,3).map(petCard));
}
function renderFavorites(){
  const list=pets.filter(p=>favorites.has(p.id));
  $("favoriteCount").textContent=String(list.length);
  $("favoritesSummary").textContent=list.length?"已收藏 "+list.length+" 隻毛孩。":"收藏那些讓你心動的毛孩。";
  $("favoriteCards").replaceChildren(...list.map(petCard));
  if(!list.length){
    const empty=node("div","","empty favorite-empty");
    const link=node("a","尋找你的毛孩 →","btn");link.href="#pets";
    empty.append(node("h3","還沒有收藏毛孩"),node("p","在喜歡的毛孩照片上點擊愛心，就能將牠收藏在這裡。"),link);
    $("favoriteCards").append(empty);
  }
}
function filteredPets(){
  const q=$("search").value.trim().toLowerCase();
  const region=$("region").value.trim();
  return pets.slice().sort((a,b)=>Number(Boolean(a.demo))-Number(Boolean(b.demo)) || (a.demo?a.id-b.id:b.id-a.id)).filter(p=>
    (p.name+" "+p.breed).toLowerCase().includes(q) &&
    ["kind","age","personality"].every(k=>!$(k).value||p[k]===$(k).value) &&
    (p.region||"").includes(region) &&
    (!$("favoritesOnly").checked||favorites.has(p.id))
  );
}
function renderPets() {
  const list=filteredPets(), perPage=6;
  const max=Math.max(1,Math.ceil(list.length/perPage));
  listPage=Math.min(listPage,max);
  $("count").textContent="共 "+list.length+" 隻毛孩";
  $("cards").replaceChildren(...list.slice((listPage-1)*perPage,listPage*perPage).map(petCard));
  if(!list.length)$("cards").append(node("p","沒有找到符合條件的毛孩，試試其他篩選。","empty"));
  const pagination=$("pagination");pagination.replaceChildren();
  if(max<=1)return;
  for(let n=1;n<=max;n++) {
    const b=node("button",String(n),n===listPage?"current":"");b.type="button";b.setAttribute("aria-label","第 "+n+" 頁");
    if(n===listPage)b.setAttribute("aria-current","page");
    b.onclick=()=>{listPage=n;renderPets();$("cards").scrollIntoView({block:"start"});};pagination.append(b);
  }
}
function resetFilters(){
  ["search","kind","age","personality","region"].forEach(k=>$(k).value="");$("favoritesOnly").checked=false;listPage=1;renderPets();
}
$("filter").onclick=()=>{listPage=1;renderPets();};
$("clearFilters").onclick=resetFilters;
$("search").oninput=()=>{listPage=1;renderPets();};
["kind","age","personality","favoritesOnly"].forEach(k=>$(k).onchange=()=>{listPage=1;renderPets();});

// ===== 4. 毛孩詳細頁及原飼主的信 =====
const demandLabels={
  space:["小空間亦可","一般住宅","較大安全活動空間"],
  activity:["低活動量","中等活動量","高活動量"],
  hours:["2 小時以下","2–5 小時","5 小時以上"],
  experience:["新手可","有飼養經驗","豐富經驗"],
  budget:["3,000 元以下","3,000–6,000 元","6,000 元以上"]
};
// SVG 個性雷達圖：僅繪製已填寫的數值（1–5）。不確定不等於 0 分。
function validRating(v){return v!==null&&v!==""&&v!==undefined&&Number.isInteger(Number(v))&&Number(v)>=1&&Number(v)<=5;}
function normalizeRatings(values){return traitLabels.map((_,i)=>validRating(values?.[i])?Number(values[i]):null);}
function svgNode(name,attrs={},content=""){
  const svg=document.createElementNS("http://www.w3.org/2000/svg",name);
  Object.entries(attrs).forEach(([k,v])=>svg.setAttribute(k,String(v)));
  if(content)svg.textContent=content;
  return svg;
}
function radarChart(values){
  const ratings=normalizeRatings(values);
  const wrap=node("figure","","radar-figure");
  const root=svgNode("svg",{viewBox:"0 0 340 245",role:"img","aria-label":traitLabels.map((t,i)=>t+"："+(ratings[i]===null?"未評估":ratings[i]+" 分（滿分 5）")).join("；")});
  const cx=170,cy=119,rad=77;
  const pos=(i,ratio)=>{const a=i*2*Math.PI/5;return [cx+Math.sin(a)*rad*ratio,cy-Math.cos(a)*rad*ratio];};
  const polygon=level=>traitLabels.map((_,i)=>pos(i,level).join(",")).join(" ");
  for(let level=1;level<=5;level++)root.append(svgNode("polygon",{points:polygon(level/5),class:"radar-grid"}));
  traitLabels.forEach((label,i)=>{
    const [x,y]=pos(i,1);
    root.append(svgNode("line",{x1:cx,y1:cy,x2:x,y2:y,class:"radar-grid"}));
    const [lx,ly]=pos(i,1.36);
    root.append(svgNode("text",{x:lx,y:ly+4,"text-anchor":"middle",class:"radar-label"},label));
  });
  if(ratings.every(v=>v!==null)) root.append(svgNode("polygon",{points:ratings.map((v,i)=>pos(i,v/5).join(",")).join(" "),class:"radar-fill"}));
  ratings.forEach((v,i)=>{if(v!==null){const [x,y]=pos(i,v/5);root.append(svgNode("circle",{cx:x,cy:y,r:3.8,class:"radar-dot"}));}});
  const stats=node("div","","radar-values");
  ratings.forEach((v,i)=>stats.append(node("span",traitLabels[i]+" "+(v===null?"未評估":v+"/5"))));
  wrap.append(root,stats);
  return wrap;
}
function buildLetter(p){
  const envelope=node("details","","letter-envelope");
  const summary=node("summary","","envelope-summary");
  const symbol=node("div","","envelope-icon");symbol.setAttribute("aria-hidden","true");
  const content=node("div","","envelope-text");
  content.append(node("span","A LETTER TO MY NEW FAMILY","letter-kicker"),node("strong","原飼主的一封信"),node("span","點擊開啟信封 ♡","letter-open-label"),node("span","收起信紙 ↑","letter-close-label"));
  summary.append(symbol,content);
  const letter=node("section","","letter-preview");
  letter.append(node("div","A LETTER TO MY NEW FAMILY","letter-kicker"),node("h3","給我未來的家人："),node("p",p.letter),node("div","With love, ♡","letter-sign"));
  envelope.append(summary,letter);return envelope;
}
function showPet(p) {
  selected=p;
  const title=node("h2",p.name);title.id="detailTitle";
  $("detailBody").replaceChildren(picture(p,"detail-photo"),title,node("p",[p.kind,p.breed,p.sex,p.ageText||p.age,p.region].join(" · "),"pet-meta"));
  function block(label,value) {
    const section=node("div","","detail-block");section.append(node("h3",label),node("p",value||"尚未提供"));$("detailBody").append(section);
  }
  block("個性",p.personality);
  const personality=node("section","","detail-block personality-block");
  personality.append(node("p","MY PERSONALITY","eyebrow"),node("h3","毛孩個性雷達圖"));
  const ratings=normalizeRatings(p.ratings);
  if(ratings.some(v=>v!==null))personality.append(radarChart(ratings),node("p","依飼主的日常觀察記錄，並非專業行為評估。","help-text"));
  else personality.append(node("p","尚未提供個性評估，可透過實際互動進一步認識牠。","help-text"));
  $("detailBody").append(personality);
  block("健康狀況",p.health);
  block("送養原因",p.reason);
  block("理想領養人條件",p.conditions);
  const needs=Object.entries(demandLabels).map(([k,labels])=>labels[p[k]]).filter(Boolean);
  block("配對所需的生活條件",needs.length?needs.join("、"):"尚未填寫完整條件");
  if(p.letter&&p.letter.trim()){
    $("detailBody").append(buildLetter(p));
  }
  if(!$("detail").open)$("detail").showModal();
  $("detail").scrollTop=0;
}
$("close").onclick=()=>$("detail").close();
$("detail").addEventListener("click",e=>{
  if(e.target===$("detail")){
    const r=$("detail").getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$("detail").close();
  }
});
$("apply").onclick=()=>{
  if(!selected)return;$("petSelect").value=selected.id;$("detail").close();
  if(location.hash==="#adopt")$("adopt").scrollIntoView();else location.hash="adopt";
};

// ===== 5. 八題配對測驗 =====
// 5 項最低照護條件必須符合才能列於推薦；物種偏好也必須符合。
// 8 項各計 1 分，偏好不拘視為符合；百分比僅表示欄位符合度。
const questions=[
  {key:"kind",title:"你想認識哪一種毛孩？",help:"可以選擇你本來就有興趣的動物，也可以保留更多可能。",options:[["狗狗","狗狗"],["貓咪","貓咪"],["其他","兔子、倉鼠等其他動物"],["any","都可以，先認識看看"]]},
  {key:"space",title:"你目前的居住環境？",help:"請確認房東及同住家人同意飼養，且有安全、適合動物的活動空間。",options:[[0,"小套房或較小的空間"],[1,"有足夠活動空間的一般住宅"],[2,"有較大且安全的活動空間"]]},
  {key:"activity",title:"你平常的生活型態？",help:"包含每天能安排的遊戲、散步或動物所需的活動。",options:[[0,"喜歡安靜居家，較少外出"],[1,"可以安排每天適度活動"],[2,"能每天提供充足活動及遊戲"]]},
  {key:"hours",title:"每天能陪伴毛孩多久？",help:"陪伴時間不等於照護時間，仍須按個別需求安排飲食、清潔與運動。",options:[[0,"不到 2 小時"],[1,"2–5 小時"],[2,"5 小時以上"]]},
  {key:"experience",title:"你有飼養寵物的經驗嗎？",help:"不同物種需要不同知識，即使有經驗，也要重新認識個別毛孩。",options:[[0,"完全沒有，願意學習"],[1,"曾經飼養過"],[2,"有豐富照護經驗"]]},
  {key:"personality",title:"你喜歡什麼樣的毛孩個性？",help:"這是你的偏好，不是判斷毛孩好壞的基準。",options:[["親人","溫柔親人、喜歡陪伴"],["活潑","活潑好動、喜歡互動"],["安靜","安靜慢熟、步調穩定"],["獨立","獨立自在、尊重各自空間"],["any","各種個性都願意了解"]]},
  {key:"budget",title:"你每月預計能負擔多少基本飼養支出？",help:"金額用於初步配對，實際花費因物種及健康而異，另需準備突發醫療費。",options:[[0,"3,000 元以下"],[1,"3,000–6,000 元"],[2,"6,000 元以上"]]},
  {key:"age",title:"你可以接受哪個年齡層的毛孩？",help:"成犬成貓及高齡毛孩也值得被好好照顧。",options:[["幼年","幼年"],["成年","成年"],["熟齡","熟齡"],["any","年齡不限"]]}
];
const conditionNames={kind:"動物種類",space:"居住空間",activity:"活動需求",hours:"陪伴時間",experience:"飼養經驗",personality:"個性偏好",budget:"基本預算",age:"年齡偏好"};
const requiredKeys=["kind","space","activity","hours","experience","budget"];
function evaluatePet(p,a){
  const tests={};
  questions.forEach(q=>{
    const key=q.key,value=a[key],condition=p[key];
    if(["kind","personality","age"].includes(key)){
      tests[key]=value==="any" ? true : condition==null ? null : value===condition;
    } else {
      tests[key]=condition==null||condition===""||!Number.isInteger(Number(condition))||Number(condition)<0||Number(condition)>2 ? null : Number(value)>=Number(condition);
    }
  });
  const matches=Object.keys(tests).filter(k=>tests[k]===true);
  const differences=Object.keys(tests).filter(k=>tests[k]===false);
  const unknown=Object.keys(tests).filter(k=>tests[k]===null);
  return {pet:p,percent:Math.round(matches.length/questions.length*100),matches,differences,unknown,eligible:requiredKeys.every(k=>tests[k]===true)};
}
function makeButton(text,callback,outline=false) {
  const b=node("button",text,"btn"+(outline?" outline":""));b.type="button";b.onclick=callback;return b;
}
let lastQuizStep=-1;
function renderQuiz(){
  const root=$("quiz");root.replaceChildren();
  const transition=lastQuizStep!==quizStep;lastQuizStep=quizStep;
  if(quizStep===questions.length){renderQuizResults(root);return;}
  const q=questions[quizStep];
  const top=node("div","","quiz-top");top.append(node("span","QUESTION "+String(quizStep+1).padStart(2,"0")+" / 08"),node("span",Math.round((quizStep+1)/questions.length*100)+"%"));
  const progress=node("div","","progress");progress.setAttribute("role","progressbar");progress.setAttribute("aria-valuenow",String(quizStep+1));progress.setAttribute("aria-valuemin","0");progress.setAttribute("aria-valuemax","8");
  const bar=node("div");bar.style.width=(quizStep+1)/questions.length*100+"%";progress.append(bar);
  const choices=node("div","","quiz-choices"+(transition?" quiz-enter":""));
  q.options.forEach(([value,text])=>{
    const b=node("button","","quiz-option");b.type="button";b.setAttribute("aria-pressed",String(answers[quizStep]===value));b.append(node("span","","radio-dot"),node("span",text));
    b.onclick=()=>{answers[quizStep]=value;renderQuiz();const active=$("quiz").querySelector('[aria-pressed="true"]');if(active)active.focus();};choices.append(b);
  });
  const controls=node("div","","quiz-actions");
  const prev=makeButton("← 上一題",()=>{quizStep--;renderQuiz();},true);prev.disabled=quizStep===0;
  const next=makeButton(quizStep===questions.length-1?"查看配對結果 →":"下一題 →",()=>{quizStep++;renderQuiz();$("quiz").scrollIntoView({block:"start"});});
  next.disabled=answers[quizStep]===undefined;controls.append(prev,next);
  root.append(top,progress,node("h2",q.title),node("p",q.help,"quiz-help"),choices,controls);
}
function countUp(el,target){
  if(typeof requestAnimationFrame!=="function"||typeof performance==="undefined"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;
  const start=performance.now();
  el.textContent="0%";
  function frame(now){
    const t=Math.min(1,(now-start)/700),eased=1-Math.pow(1-t,3);
    el.textContent=Math.round(target*eased)+"%";
    if(t<1&&el.isConnected)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function renderQuizResults(root) {
  const a=Object.fromEntries(questions.map((q,i)=>[q.key,answers[i]]));
  const all=pets.map(p=>evaluatePet(p,a)).filter(x=>x.eligible).sort((a,b)=>b.percent-a.percent||a.pet.id-b.pet.id);
  root.append(node("p","YOUR PERFECT MATCH","eyebrow"),node("h2","遇見適合你的牠"),node("p","符合最低照護需求的毛孩中，依八項條件符合度排序，最多推薦三隻。百分比並非認養成功機率。","quiz-help"));
  if(!all.length){
    root.append(node("p","目前沒有完全符合已知最低照護條件的毛孩。資料可能尚未刊登，或照護條件需要再確認；不要為了提高分數而勉強認養。","result-alert"));
  } else {
    if(all.length<3)root.append(node("p","目前有 "+all.length+" 隻符合已知最低照護條件的毛孩。","result-alert"));
    all.slice(0,3).forEach(r=>{
      const p=r.pet,card=node("article","","quiz-result-card");
      const info=node("div"),head=node("div","","result-head"),score=node("span",r.percent+"%","match-percent");
      score.setAttribute("aria-label",r.percent+"% 條件符合度");head.append(node("h3",p.name),score);
      info.append(head,node("p",p.breed+" · "+p.age+" · "+p.region,"pet-meta"));
      info.append(node("p","符合："+r.matches.map(k=>conditionNames[k]).join("、"),"result-text"));
      if(r.differences.length)info.append(node("p","偏好差異："+r.differences.map(k=>conditionNames[k]).join("、"),"result-text"));
      if(r.unknown.length)info.append(node("p","尚待確認："+r.unknown.map(k=>conditionNames[k]).join("、"),"result-text"));
      info.append(makeButton("認識 "+p.name+" →",()=>showPet(p)));
      card.append(picture(p),info);root.append(card);countUp(score,r.percent);
    });
  }
  root.append(node("p","配對只作初步參考，正式認養仍應確認居住許可、照護能力、健康需求及實際互動。","quiz-help"));
  const controls=node("div","","quiz-actions");
  controls.style.marginTop="18px";
  controls.append(makeButton("重新測驗",()=>{answers=[];quizStep=0;renderQuiz();},true));
  const browse=node("a","瀏覽全部毛孩 →","btn");browse.href="#pets";controls.append(browse);
  root.append(controls);
}

// ===== 6. 送養、照片上傳與即時信件預覽 =====
const allowedPhotoTypes=["image/jpeg","image/png","image/webp","image/gif"];
function validPhoto(file){return file&&allowedPhotoTypes.includes(file.type)&&file.size<=5*1024*1024;}
function readPhoto(file){
  return new Promise((resolve,reject)=>{
    const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.readAsDataURL(file);
  });
}
$("photo").onchange=async()=>{
  const f=$("photo").files[0];$("preview").hidden=true;
  if(!f)return;
  if(!validPhoto(f)){toast("請選擇 5 MB 以下的 JPG、PNG、WEBP 或 GIF 圖片。");$("photo").value="";return;}
  try{
    const data=await readPhoto(f);
    if($("photo").files[0]!==f)return;
    $("preview").src=data;$("preview").hidden=false;
  }catch{toast("無法讀取圖片，請重新選擇。");}
};
function updateLetter(){
  const value=$("letter").value;
  $("letterCount").textContent=value.length+" / 600 字";
  $("letterPreview").textContent=value.trim()||"你寫下的信，將會以這個樣式呈現在毛孩詳細頁面。";
}
$("letter").oninput=updateLetter;
$("send").onsubmit=async e=>{
  e.preventDefault();const form=e.currentTarget;
  const f=$("photo").files[0];if(!validPhoto(f)){toast("請選擇正確的圖片。");return;}
  const btn=form.querySelector("button[type=submit]");btn.disabled=true;
  $("sendStatus").textContent="資料儲存中…";
  try{
    const data=Object.fromEntries(new FormData(form));
    for(const k of ["space","activity","hours","experience","budget"])data[k]=Number(data[k]);
    data.ratings=normalizeRatings(traitLabels.map((_,i)=>data["rating"+i]));
    traitLabels.forEach((_,i)=>delete data["rating"+i]);
    data.photo=await readPhoto(f);data.demo=false;data.createdAt=new Date().toISOString();
    await save("pets",data);await loadPets();form.reset();$("preview").hidden=true;updateLetter();refreshRatingPreview();resetFilters();
    $("sendStatus").textContent="已儲存到本機資料庫。";
    location.hash="pets";toast("送養資訊已刊登！可在毛孩列表查看。");
  }catch(err){console.error(err);$("sendStatus").textContent="儲存失敗，請檢查瀏覽器後重試。";}
  finally{btn.disabled=false;}
};

// ===== 7. 認養申請 =====
$("adopt").onsubmit=async e=>{
  e.preventDefault();const form=e.currentTarget,btn=form.querySelector("button[type=submit]");btn.disabled=true;
  $("adoptStatus").textContent="資料儲存中…";
  try {
    const data=Object.fromEntries(new FormData(form));data.pet=Number(data.pet);data.date=new Date().toISOString();
    if(!pets.some(p=>p.id===data.pet))throw new Error("找不到毛孩");
    await save("applications",data);form.reset();
    $("adoptStatus").textContent="已儲存認養申請至本機資料庫（未傳送給飼主）。";toast("認養申請已儲存。");
  }catch(err){console.error(err);$("adoptStatus").textContent="儲存失敗，請稍後重試。";}
  finally{btn.disabled=false;}
};

// ===== 8. 認養準備清單、評分預覽、幸福故事牆 =====
const readinessInputs=Array.from({length:6},(_,i)=>$("ready"+i));
let preparation=[];
try{preparation=JSON.parse(localStorage.getItem("paw-match-readiness")||"[]");}catch{}
if(!Array.isArray(preparation))preparation=[];
readinessInputs.forEach((el,i)=>{el.checked=preparation.includes(i);el.onchange=updateReadiness;});
function updateReadiness(){
  const done=readinessInputs.flatMap((el,i)=>el.checked?[i]:[]);
  $("readinessCount").textContent=done.length+" / 6";$("readinessBar").style.width=done.length/6*100+"%";
  $("readinessMeter").setAttribute("aria-valuenow",String(done.length));
  $("readinessMessage").textContent=done.length===6?"你已完成準備清單！接下來可以進一步了解毛孩的實際需求。清單不代表認養已獲核准。":"依照你的實際準備情況勾選即可，還沒完成的項目可以先安排。";
  try{localStorage.setItem("paw-match-readiness",JSON.stringify(done));}catch{}
}
$("resetReadiness").onclick=()=>{readinessInputs.forEach(el=>el.checked=false);updateReadiness();};
updateReadiness();

const ratingSelects=traitLabels.map((label,i)=>{
  const group=node("label",label),select=node("select");
  select.name="rating"+i;select.add(new Option("尚未評估",""));
  for(let n=1;n<=5;n++)select.add(new Option(n+" / 5",String(n)));
  select.onchange=()=>refreshRatingPreview();group.append(select);$("ratingInputs").append(group);return select;
});
function refreshRatingPreview(){
  const ratings=normalizeRatings(ratingSelects.map(el=>el.value));
  if(ratings.some(v=>v!==null))$("ratingPreview").replaceChildren(radarChart(ratings));
  else $("ratingPreview").replaceChildren(node("p","填寫評分後，個性雷達圖會即時更新。","help-text"));
}
refreshRatingPreview();

async function loadStories(){
  await ready;
  stories=await new Promise((resolve,reject)=>{
    const req=db.transaction("stories","readonly").objectStore("stories").getAll();
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
  });
  renderStories();
}
function renderStories(){
  const container=$("storyCards");container.replaceChildren();
  $("storiesCount").textContent="共 "+stories.length+" 篇故事";
  const ordered=stories.slice().sort((a,b)=>Number(Boolean(a.demo))-Number(Boolean(b.demo))||b.id-a.id);
  for(const story of ordered){
    const card=node("article","","story-card");
    const info=node("div","","story-card-body");
    info.append(node("p",story.name+" 的幸福日常","eyebrow"),node("h3",story.title),node("p",story.body,"story-text"));
    card.append(picture(story,"story-card-photo"),info);container.append(card);
  }
  if(!stories.length)container.append(node("p","還沒有故事，歡迎分享毛孩的幸福日常。","empty"));
}
function toggleStoryForm(open){
  $("storyForm").hidden=!open;$("storyFormToggle").setAttribute("aria-expanded",String(open));
  if(open)$("storyForm").scrollIntoView({behavior:"smooth",block:"start"});
}
$("storyFormToggle").onclick=()=>toggleStoryForm($("storyForm").hidden);
$("storyClose").onclick=()=>{toggleStoryForm(false);$("storyFormToggle").focus();};
$("storyPhoto").onchange=async()=>{
  const f=$("storyPhoto").files[0];$("storyPreview").hidden=true;
  if(!f)return;
  if(!validPhoto(f)){toast("請上傳 5 MB 以下的 JPG、PNG、WEBP 或 GIF 圖片。");$("storyPhoto").value="";return;}
  try{
    const photo=await readPhoto(f);
    if($("storyPhoto").files[0]!==f)return;
    $("storyPreview").src=photo;$("storyPreview").hidden=false;
  }catch{toast("無法讀取圖片，請重新選擇。");}
};
$("storyForm").onsubmit=async e=>{
  e.preventDefault();const form=e.currentTarget,f=$("storyPhoto").files[0],btn=form.querySelector("button[type=submit]");
  if(!validPhoto(f)){toast("請選擇有效照片。");return;}
  btn.disabled=true;$("storyStatus").textContent="儲存中…";
  try{
    const data=Object.fromEntries(new FormData(form));
    data.name=data.name.trim();data.title=data.title.trim();data.body=data.body.trim();
    if(!data.name||!data.title||!data.body){$("storyStatus").textContent="請完整填寫故事內容。";return;}
    data.photo=await readPhoto(f);data.createdAt=new Date().toISOString();data.demo=false;
    await save("stories",data);await loadStories();form.reset();$("storyPreview").hidden=true;$("storyStatus").textContent="";
    toggleStoryForm(false);toast("你的幸福故事已儲存。");$("storyCards").scrollIntoView({behavior:"smooth",block:"start"});
  }catch(err){console.error(err);$("storyStatus").textContent="儲存失敗，請稍後重試。";}
  finally{btn.disabled=false;}
};

// ===== 9. 捲動動畫：不支援的瀏覽器仍可正常顯示 =====
function initializeMotion(){
  if(typeof IntersectionObserver!=="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.remove("reveal-pending");entry.target.classList.add("reveal-visible");observer.unobserve(entry.target);}
    });
  },{threshold:.08});
  document.querySelectorAll("#home .about-block,#home .section-space,#home .match-promo,#home .story-promo,.process-grid > div,.guide-layout,.readiness,.match-intro,.rehome-intro,.story-intro").forEach((el,i)=>{
    el.classList.add("reveal-pending");el.style.setProperty("--reveal-delay",el.closest(".process-grid")?(i%4)*90+"ms":"0ms");observer.observe(el);
  });
}
// 網站初始化
navigate();
initializeMotion();
loadStories().catch(error=>{console.error(error);$("storiesCount").textContent="目前無法讀取故事。";});
loadPets().catch(error=>{
  console.error(error);toast("資料庫開啟失敗，請用一般瀏覽模式及 Live Server 開啟網站。");
  $("count").textContent="資料庫尚未成功開啟。";
});
