const midRender=render;
render=function(){
  midRender();
  const hr=$.querySelector("hr"),b=$.querySelector('[onclick="nextStep()"],[onclick="end()"]');
  if(!hr||!b)return;
  const mid=document.createElement("div");
  mid.className="mid";
  hr.before(mid);
  mid.append(hr,b);
};
document.getElementById("info").addEventListener("click",e=>{
  if(e.target.closest(".c"))e.currentTarget.classList.toggle("big");
});
redeem=async function(){
  const raw=document.getElementById("gift")?.value.trim();
  if(!raw)return menu("Bir kod gir.");
  if(!FB||!USER)return menu("Önce hesabına giriş yap.");
  if(raw.includes("/"))return menu("Kod geçersiz.");
  const items=("sleeve:season1+board:season1,coin:500,sleeve:star dead,sleeve:bitter,sleeve:gta0,sleeve:steranza,sleeve:goddess,sleeve:holy,sleeve:ligiza,sleeve:arg,sleeve:frisk,sleeve:button,sleeve:cool,sleeve:alien,sleeve:atesko,sleeve:doki,sleeve:eggman,sleeve:newyear,"+
    "board:soul,board:random,board:sorry,board:au,board:gift,board:efe,board:newyear").split(",");
  const codes=raw==="RELEASE"?[raw]:[...new Set([raw,raw.toLowerCase(),raw.toUpperCase()])];
  try{
    for(const code of codes){
      const ref=cloud().collection("unlocks").doc(code);
      const old=await ref.get();
      if(old.exists&&old.data().item!=="sleeve:season1")return menu("Bu kod zaten kullanıldı.");
      for(const item of items){
        try{await ref.set({item})}
        catch(e){if(e.code==="permission-denied")continue;throw e}
        if(item.startsWith("coin:")){S.coin+=Number(item.slice(5));save();return menu("Jeton eklendi.")}
        for(const it of item.split("+")){VER.add(it);if(!S.own.includes(it))S.own.push(it)}
        save();
        return menu(item.split("+").join(" ve ")+" açıldı.");
      }
    }
    menu("Kod geçersiz.");
  }catch(e){menu("Kod doğrulanamadı: "+(e.code||e.message))}
};
loadUnlocks=async function(){
  VER=new Set();
  if(USER)try{(await cloud().collection("unlocks").get()).forEach(d=>{
    String(d.data()?.item||"").split("+").forEach(it=>{if(it&&!it.startsWith("coin:"))VER.add(it)});
  })}catch(e){NOTE="Aksesuarlar doğrulanamadı: "+e.code}
  enforce();
};
render();
