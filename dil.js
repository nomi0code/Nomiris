Object.assign(D,{
"İsme göre":"Sort by name","Levele göre":"Sort by level","Güce göre":"Sort by power",
"Elemente göre":"Sort by element","Nadirliğe göre":"Sort by rarity","Destedekiler":"In deck",
"⇅ Sırayı çevir":"⇅ Reverse order","‹ Önceki":"‹ Previous","Sonraki ›":"Next ›",
"Geri":"Back",
"Aynı karttan en fazla 3. Özel deste 20 kart olunca, yeni oyunda kullanılır.":"Max 3 copies per card. A custom deck is used in new games once it has 20 cards."
});
R.push(
[/^Sayfa (\d+) \/ (\d+) \((\d+) kart\)$/,"Page $1 / $2 ($3 cards)"],
[/^Oyunda kullanılan: başlangıç destesi$/,"Used in game: starter deck"],
[/^Oyunda kullanılan: Deste (\d+)$/,"Used in game: Deck $1"]
);

(()=>{
let lang="tr";
try{lang=localStorage.getItem("lang")||"tr"}catch(e){}
const b=document.createElement("button");
b.className="b";b.id="lang";b.textContent=lang=="tr"?"EN":"TR";
b.onclick=()=>{try{localStorage.setItem("lang",lang=="tr"?"en":"tr")}catch(e){}location.reload()};
document.body.append(b);
if(lang!="en")return;
document.documentElement.lang="en";

const D={};
`Devam et=Continue|Oyna=Play|Deste kur=Deck builder|Mağaza=Shop|Nasıl oynanır=How to play|Ban listesi=Ban list|Ayarlar=Settings|Geri=Back|Bota karşı=Vs bot|Online oda kur=Create online room|Odaya katıl=Join room|Oda kodu=Room code|Oyuna dön=Back to game|Online oyundan çık=Leave online game|Senin adın=Your name|Adları kaydet=Save name|Müzik aç / kapat=Music on / off|Hesap=Account|Çıkış yap=Sign out|E-posta=Email|Şifre (en az 6)=Password (min 6)|Giriş yap=Sign in|Kayıt ol=Sign up|Google ile giriş=Sign in with Google|Şifremi unuttum=Forgot password|Ana menü=Main menu|Ses: açık=Sound: on|Ses: kapalı=Sound: off|Oyun günlüğü=Game log
Çekme=Draw|İlk bekleme=Main 1|Saldırı=Battle|Son bekleme=Main 2|Bitiş=End|Saldırıya geç=Go to battle|Son beklemeye geç=Go to Main 2|Turu bitir=End turn|Menü=Menu|Açık koy=Play face up|Kapalı koy=Play face down|Efekti kullan=Use effect|Sahayı yok et=Destroy field|Ele döndür=Return to hand|İptal=Cancel|Kapat=Close|Onayla=Confirm|Geç=Pass|Seç:=Choose:|Bir element seç:=Choose an element:|Yeni oyun=New game|Kapalı kart=Face-down card|Seçmek için karta tekrar bas.=Tap the card again to select.
Paketler=Packs|Aksesuarlar=Accessories|Kod=Code|Kodu kullan=Redeem|Kart arkaları=Card sleeves|Tahtalar=Boards|Varsayılan=Default|Kullan=Use|İçindekiler=Contents|Bir paket daha=Open another|Mağazaya dön=Back to shop|Paket=Pack
Yeni deste=New deck|Başlangıç destesini kopyala=Copy starter deck|Boşalt=Clear|Yeni oyun başlat=Start new game|Deste boş.=Deck is empty.|Tüm elementler=All elements|Tüm leveller=All levels|Kart ara (ad veya metin)=Search cards (name or text)|Ara: ad, element, tür, efekt=Search: name, element, kind, effect
Bot oynuyor=Bot is playing|Rakip oynuyor=Opponent's turn|Oyun bitti=Game over|Berabere!=Draw!|Uygun kart yok.=No valid card.|Sahada boş yuva yok.=No empty zone.|Bu tur saldıramazsın.=You can't attack this turn.|Sahan boş: önce kart koymalısın.=Your field is empty: play a card first.
Desten 20 kart; aynı karttan en fazla 3. Sahada 5 yuva var, can puanı yok.=Your deck has 20 cards, max 3 copies each. 5 zones, no life points.
Tur sırası: Çekme, İlk bekleme, Saldırı, Son bekleme, Bitiş. İlk turda çekme ve saldırı yok.=Turn order: Draw, Main 1, Battle, Main 2, End. No draw or attack on turn 1.
Turda 1 çağırma hakkın var; özel çağırmalar (2. giriş) hariç. Normal çağırma ilk beklemede yapılır.=1 summon per turn, not counting special summons. Normal summons happen in Main 1.
Güçlü kart kazanır. Eşitlikte iki kart da mezara gider.=The stronger card wins. On a tie both go to the graveyard.
Kapalı kartın efekti çalışmaz; saldırınca veya saldırılınca açılır.=Face-down cards have no effect; they flip when attacking or attacked.
Sayı kartlarını elden feda edip toplama veya çıkarmayla kart çağırırsın.=Sacrifice number cards from hand and add or subtract to summon.
Rakip efekt kullanınca veya saldırınca karşılık verebilirsin; son eklenen ilk çözülür.=You can respond to effects and attacks; last added resolves first.
Tur sonunda elinde 7'den fazla kart varsa fazlasını atarsın.=Discard down to 7 cards at end of turn.
Deste, saha ve elin biterse kaybedersin.=You lose when your deck, field and hand are all empty.`
.split(/\n|\|/).forEach(s=>{const [a,c]=s.split("=");D[a]=c});

const R=[
[/^Mezar \((\d+)\)$/,"Grave ($1)"],[/^Deste \((\d+)\)$/,"Deck ($1)"],
[/^Rakip: el (\d+)$/,"Opponent hand: $1"],[/^(.+), tur (\d+)$/,"$1, turn $2"],
[/^Mağaza \((\d+) jeton\)$/,"Shop ($1 coins)"],[/^(\d+) jeton$/,"$1 coins"],
[/^(.+) paketi$/,"$1 pack"],[/^Karışık paket$/,"Mixed pack"],
[/^Deste kur: (.+)$/,"Deck builder: $1"],[/^(✓ )?Deste (\d+)$/,"$1Deck $2"],
[/^(.+) turu$/,"$1's turn"],[/^(.+) kazandı!$/,"$1 wins!"],
[/^(.+): bir kart seç$/,"$1: choose a card"],[/^(.+): kart seç$/,"$1: choose a card"],
[/^(.+) efektini kullandı\.$/,"$1 used its effect."],
[/^(.+) sahaya geldi\.$/,"$1 entered the field."],[/^(.+) mezara gitti\.$/,"$1 went to the graveyard."],
[/^(.+) \(saldırı\)$/,"$1 (attack)"],[/^Engelle: (.+)$/,"Block: $1"],[/^Efekt: (.+)$/,"Effect: $1"]];

const tr=s=>{
  const k=s.trim();if(!k)return s;
  let out=D[k]??window.CARDS_EN?.[k];
  if(out==null){const r=R.find(r=>r[0].test(k));if(r)out=k.replace(r[0],r[1])}
  return out==null?s:s.replace(k,()=>out);
};
const run=()=>{
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){
    if(/SCRIPT|STYLE/.test(n.parentNode.nodeName))continue;
    const t=tr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;
  }
  document.querySelectorAll("[placeholder]").forEach(e=>{const t=tr(e.placeholder);if(t!==e.placeholder)e.placeholder=t});
};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true,characterData:true});
run();
})();
