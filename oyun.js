const MAX_FIELD=5,MAX_HAND=5,DECK=20;
const is=(c,n)=>c.n.toLowerCase()==n;
const special=c=>/2\.\s*giriş/i.test(c.t);
const fits=(x,c)=>x&&x.n=="Chess God"||x&&[x.el,x.n,x.k].filter(Boolean).some(v=>v.toLowerCase()==c.req.toLowerCase());
const combo=(l,v)=>l.length>1&&l.reduce((r,x)=>r.flatMap(t=>[t+num(x),t-num(x)]),[0]).some(t=>Math.abs(t)==v);
const pair=(c,f)=>{let l=f.filter(x=>x!=c&&num(x)>=0);for(let m=1;m<1<<l.length&&m<4096;m++)if(combo(l.filter((x,i)=>m>>i&1),num(c)))return true;return false};
const canPlay=(c,p)=>banned(c)?false:c.n.toLowerCase()=="nima dorki polish"&&nimas(c,p).length<5?false:c.n=="XYZ"&&!["void","minoso","zean"].every(n=>[...p.field,...p.grave].some(x=>x&&x.n.toLowerCase().startsWith(n)))?false:c.n=="Future Warrior Lord"&&!fwsum(fwl(p),12)?false:c.need&&!meets(c,p)?false:c.n=="Nima Dhenix"&&!p.field.some(x=>x&&is(x,"nima dorki polish")&&x.died)?false:c.n=="Perfect Heros"&&![...p.field,...P[0].grave,...P[1].grave].some(x=>x&&is(x,"vidıl"))?false:c.gy&&!(c.gy=="aiden"?[...P[0].grave,...P[1].grave].some(x=>is(x,"aiden")):c.gy=="10"?P[0].grave.length+P[1].grave.length>=10:[...P[0].grave,...P[1].grave].filter(x=>/soul/i.test(x.t)).length>=7)?false:c.n=="Grass Dragon"?false:soulShort(c,p)?false:c.multi?false:num(c)>=0?pair(c,p.hand):!c.req||p.field.some(x=>fits(x,c));
const NUM=["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
const num=c=>c?NUM.indexOf(c.n.toLowerCase()):-1;
function numSummon(...ix){let p=P[cur],c=sel;if(placed||P.step!=1){msg="Bu tur çağırma hakkını kullandın.";return render()}let s=p.field.indexOf(null);if(s<0){msg="Sahada boş yuva yok.";return render()}
let m=[...new Set(ix)].map(i=>p.hand[i]);if(m.includes(c)||m.some(x=>!x||num(x)<0)||!combo(m,num(c)))return render();m.forEach(x=>p.hand.splice(p.hand.indexOf(x),1));p.grave.push(...m);P.free=true;c.req="";place(s,true);P.free=false}
const tok=c=>((!c.mute&&c.fx)||"").toLowerCase().split(";").map(s=>s.trim()).filter(Boolean);
const active=c=>tok(c).find(s=>!["hedef","saldiri","dayanik","engel","intikam"].includes(s.split(":")[0]));
const val=(c,k)=>{let t=c.open&&tok(c).find(s=>s.split(":")[0]==k);return t?+(t.split(":")[1]||1):0};
const auto=(c,re)=>{if(c&&c.open&&re.test(c.t)&&active(c))use(c)};
const dies=x=>{let n=val(x,"dayanik");if(!n)return true;x.dmg=(x.dmg||0)+1;return x.dmg>=n};
function use(c=sel){if(active(c)=="seal")return choose(c,P[1-cur].field.filter(x=>x&&!immune(x,c)),"seal");if(active(c)=="fear"){let p=P[cur];if(!P[1-cur].field.some(y=>y&&y.open&&active(y)&&active(y)!="fear")){msg="Rakip sahada kullanılacak efekt yok.";return render()}return choose(c,[...p.hand,...p.field.filter(x=>x&&x!=c)],"fear1")}let p=P[cur],o=1-cur,parts=active(c).split("?"),[k,v="1",d]=parts.at(-1).split(":");
if(parts.length>1){let z=1+Math.random()*6|0,m=parts[0].match(/^zar>(\d)$/),ok=m?z>+m[1]:Math.random()<.5,info=m?"Zar: "+z:ok?"Yazı":"Tura";
if(!ok){c.used=true;sel=null;msg=info+", efekt gerçekleşmedi.";return render()}}
if(["yoket","muhur","zayiflat","yari","sifirla","cal","iade","al","canlandir"].includes(k)){c.pk={k,v:+v,d:+d||0,n:k=="zayiflat"?1:+v};let l=targets(c);return choose(c,l,"sec")}
if(k=="cekic"){if(lucky(cur)||Math.random()<.5||sans2(cur)&&Math.random()<.5){let l=P[o].field.filter(x=>x&&!immune(x,c));c.used=true;return choose(c,l,"secyok")}kill(cur,c);sel=null;msg="Hammer mezara gitti.";check();return render()}
if(k=="cagirn"){c.pk={n:+v,d:d||""};return choose(c,handFor(c),"cagirn")}
if(k=="gel")return choose(c,p.field.includes(null)?[...P[o].field.filter(x=>x&&!immune(x,c)),...p.grave,...P[o].grave]:[],"gel");
if(k=="yolla")return choose(c,P[o].field.includes(null)?p.hand.filter(x=>x!=c):[],"yolla");
if(k=="elcal")return choose(c,P[o].field.filter(x=>x&&!immune(x,c)),"elcal");
if(P.some(z=>z.field.some(x=>x&&x!=c&&!is(c,"light ironmoon")&&!x.mute&&(is(x,"hell feet")||is(x,"justice god"))))){msg="Hell Feet sahada: efektler iptal.";return render()}
let foes=()=>P[o].field.filter(x=>x&&!immune(x,c)),mine=()=>p.field.filter(x=>x&&x!=c),free=p.field.includes(null);
if(k=="cry")return choose(c,[...foes(),...mine(),...(free?gv():[])],"cry");
if(k=="yuzde"){c.pk={n:2,d:"demon",zero:1};return choose(c,handFor(c),"cagirn")}
if(k=="isim"){c.pk={names:v.split(",")};return choose(c,named(c),"isim")}
if(k=="elem"){c.pk={left:["fire","water","dirt","air"],src:v=="s"?["hand"]:["deck"]};return choose(c,elems(c),"elem")}
if(k=="topla"){c.base??=c.p;c.p=[...p.field,...P[o].field].reduce((r,x)=>r+(x&&x!=c&&/bacteria|micro/i.test(x.el+" "+x.k)?x.p:0),0);c.used=true;return render()}
if(k=="tur"){c.used=true;P.forEach(z=>z.field.forEach(x=>{if(x&&x!=c&&!immune(x,c))x.k=v}));msg=c.n+" efektini kullandı.";check();return render()}
if(k=="flord"){c.pk={seal:false};(P.q??=[]).push({o:cur,id:c.id,from:["hand","deck"],f:y=>(y.no!=null||num(y)>=0)&&numOf(y)<6});return choose(c,P.flatMap(z=>z.field.filter(x=>x&&x!=c&&!immune(x,c))).concat(c),"elhedef")}
if(k=="sans"){c.used=true;P.lk=c.id;if(S.bot&&cur==1){let e=DB.map(d=>d.el);return elsec(e[Math.random()*e.length|0])}phase="elsec";return render()}
if(k=="kili")return choose(c,mine(),"kili");
if(k=="prank")return choose(c,[...mine(),...foes()],"prank");
if(k=="yildiz"){if(c.p>0){msg="Gücü 0 olmalı.";return render()}c.pk={k:"yoket",v:10,d:0,n:10};return choose(c,targets(c),"sec")}
if(k=="six")return choose(c,mine(),"six1");
if(k=="infs")return choose(c,mine(),"infs");
if(k=="eight")return choose(c,free?[...p.grave,...p.hand].filter(x=>P.prev?.includes(x.id)):[],"eight");
if(k=="nima"){p.field.forEach(x=>{if(x&&x!=c&&/nima/i.test(x.n)){x.base??=x.p;x.p=c.p}});c.used=true;return render()}
if(k=="lvg")return choose(c,[...foes(),...mine()],"lvg");
if(k=="elyok")return choose(c,P[o].hand,"elyok");
if(["mill","gom","delik","ez"].includes(k)){c.used=true;if(k=="mill")P[o].grave.push(...P[o].deck.splice(0,1));if(k=="gom")p.grave.push(...p.deck.splice(0,1));
P.forEach((z,i)=>z.field.forEach(x=>{if(x&&x!=c&&!immune(x,c)&&(k=="delik"||k=="ez"&&(x.lv-5)*v>0))kill(i,x)}));if(k=="delik")P.forEach(z=>z.grave.length=0);msg=c.n+" efektini kullandı.";check();return render()}
if(k=="ust"||k=="ters"){c.used=true;P.forEach((z,i)=>z.field.forEach(x=>{if(!x||x==c||immune(x,c))return;if(k=="ust"){if(x.p>c.p)kill(i,x)}else if(x.base!=null)x.p=Math.max(0,2*x.base-x.p)}));check();return render()}
if(k=="klon"){c.used=true;for(let n=0;n<2;n++){let i=p.field.indexOf(null);if(i>=0)p.field[i]={...mk(c),n:c.n+" Token",fx:""}}let l=gv().filter(x=>P.prev?.includes(x.id));return l.length?choose(c,l,"al_mezar"):render()}
if(k=="zarae")return choose(c,p.field.filter(x=>x&&x!=c&&active(x)),"zarae");
if(k=="degis"){c.pk={key:v};return choose(c,[...foes(),...mine()],"degis")}
if(k=="vidil"){c.used=true;if(!lucky(cur)&&Math.random()<.5&&!(sans2(cur)&&Math.random()<.5)){msg="Iska.";return render()}return choose(c,p.deck.filter(x=>/hero/i.test(x.n)),"al_deste")}
if(k=="lvlg")return choose(c,p.field.filter(Boolean),"lvlg");
if(k=="rast"){c.used=true;if(p.deck.length){let i=Math.random()*p.deck.length|0;P[o].hand.push(...p.deck.splice(i,1))}return render()}
if(k=="carp")return choose(c,p.hand,"carp");
if(k=="deg"){let l=[...p.grave];kill(cur,c);c.pk={n:10};return choose(c,l,"deg")}
if(k=="bul")return choose(c,p.deck.filter(x=>(x.n+" "+x.t).toLowerCase().includes(v)),"al_deste");
if(k=="eldeki"){c.six=c.p;return choose(c,P[o].hand,"six2")}
if(k=="elsec"){c.pk={seal:v=="muhur"};return choose(c,[...foes(),...mine()],"elhedef")}
if(k=="ye"){c.pk={n:+v};return choose(c,mine(),"ye")}
if(k=="yut")return choose(c,mine(),"ye1");
if(k=="hbd")return P[o].hand.length?(c.used=true,ask(o,c,P[o].hand,"hbd")):render();
if(k=="bol"||k=="sil")return choose(c,[...foes(),...mine()],k);
if(k=="calfx")return choose(c,foes().filter(x=>active(x)),"calfx");
if(k=="esitle"){c.used=true;mine().forEach(x=>{x.base??=x.p;x.p=c.p});return render()}
if(k=="bes5"){c.pk={n:2,d:""};return choose(c,free?p.hand.filter(x=>x!=c&&x.lv==5):[],"cagirn")}
if(k=="don")return choose(c,[...mine(),...p.hand.filter(x=>x!=c),...p.grave],"don");
if(k=="ikisi"){c.used=true;return choose(c,p.field.filter(Boolean),"ikisi")}
if(k=="wend"){if(p.field.filter(Boolean).length!=1){msg="Sahanda yalnız 1 kart kalmalı.";return render()}c.used=true;let l=P[o].field.filter(Boolean);return l.length>1?ask(o,c,l,"sakla"):render()}
if(k=="ad")return choose(c,[...mine(),...P[o].field.filter(Boolean),...p.hand.filter(x=>x!=c),...p.grave],"ad");
if(k=="lvsec")return choose(c,[...foes(),...p.field.filter(Boolean)],"lvhedef");
if(k=="happy"){if(c.atk){msg="Bu tur saldırdı.";return render()}return menu_ac(c,[["koy","Lvl 5 ve altı kart koy"],["ver","Rakibe Light kart ver"],["x10","Bir karta x10 güç"]])}
if(k=="pert"){c.pk={n:3};return choose(c,p.deck,"pal")}
if(k=="vworld"){let l=foes();c.pk={n:Math.floor(l.length/2)};let e=[...p.hand,...p.deck].find(x=>is(x,"earth"));if(e&&p.field.includes(null)){p.deck.includes(e)?take(p.deck,e):take(p.hand,e);p.hand.push(e);summon(e)}c.used=true;return c.pk.n?choose(c,l,"vyok"):render()}
if(k=="imkansiz")return choose(c,p.hand.length>=3?p.hand.filter(x=>x!=c):[],"gizle");
if(k=="ebedi")return choose(c,mine(),"ebedi");
if(k=="lwiz"){c.used=true;draw1(p);let d=p.hand.at(-1);if(!d)return render();c.pk={E:d.el.split(",")[0],n:2,sent:[]};let l=lw(c);return l.length?choose(c,l,"lw2"):OPS.lwson(c)}
if(k=="kapali"){c.used=true;c.open=false;return render()}
if(k=="chef"){if(![...p.field].some(x=>x&&is(x,"crazy chef"))){msg="Sahada Crazy Chef yok.";return render()}kill(cur,c);return render()}
if(k=="fdragon"){let l=foes();return l.length?choose(c,l,"fyok"):OPS.fyok(null,c)}
if(k=="dhen")return choose(c,[...p.hand,...mine()],"dbedel");
if(k=="peri")return choose(c,foes(),"peri1");
if(k=="timus")return mine().length?choose(c,mine(),"timus1"):choose(c,foes(),"iptal");
if(k=="iron")return choose(c,p.field.filter(x=>x&&x!=c&&iron(x)),"iron1");
{let q=P[o],done=()=>{c.used=true;msg=c.n+" efektini kullandı.";check();render()},foe=()=>q.field.filter(x=>x&&!immune(x,c)),any=()=>[...foe(),...p.field.filter(x=>x&&x!=c)],rnd=l=>l[Math.random()*l.length|0];
if(k=="muhurac"){p.seal.forEach(z=>p.hand.push(z.c));p.seal=[];return done()}
if(k=="ikicek"){draw1(p);draw1(q);return done()}
if(k=="yenile"){[p,q].forEach(z=>{let n=z.hand.length;z.deck.push(...z.hand.splice(0));shuffle(z.deck);while(n--&&z.deck.length)draw1(z)});return done()}
if(k=="denge"){let [a,b]=p.hand.length>q.hand.length?[p,q]:[q,p];while(a.hand.length>b.hand.length)a.grave.push(take(a.hand,rnd(a.hand)));return done()}
if(k=="doldur2"){while(p.hand.length<q.hand.length&&p.deck.length)draw1(p);return done()}
if(k=="doga"){foe().filter(x=>x.el.includes("Nature")).forEach(x=>{kill(o,x);if(q.hand.length)q.grave.push(take(q.hand,rnd(q.hand)))});return done()}
if(k=="hava"){foe().filter(x=>x.el.includes("Air")).forEach(x=>{let j=p.field.indexOf(null);if(j>=0){q.field[q.field.indexOf(x)]=null;p.field[j]=x}});return done()}
if(k=="pihe"){let r=/plant|water|micro/i;foe().filter(x=>r.test(x.el+" "+x.k)).forEach(x=>kill(o,x));q.hand.filter(x=>r.test(x.el+" "+x.k)).forEach(x=>q.grave.push(take(q.hand,x)));return done()}
if(k=="elal"){c.pk={n:+v};return choose(c,q.hand,"elal")}
if(k=="zulf"){if(q.hand.length)q.grave.push(take(q.hand,rnd(q.hand)));if(q.hand.length)p.hand.push(take(q.hand,rnd(q.hand)));return done()}
if(k=="yarimdeste"){q.grave.push(...q.deck.splice(0,q.deck.length>>1));return done()}
if(k=="herhangi")return choose(c,any(),"herhangi");
if(k=="olular"){p.hand.push(...p.grave.splice(0),...P[1-cur].grave.splice(0));return done()}
if(k=="destesec")return choose(c,q.deck,"destesec");
if(k=="yarim"){c.pk={n:foe().length>>1};return c.pk.n?choose(c,foe(),"vyok"):done()}
if(k=="kemir")return choose(c,foe(),"kemir");
if(k=="ozum"){c.base??=c.p;c.p=foe().reduce((r,x)=>r+(x.base??x.p),0);return done()}
if(k=="boya"){P.forEach(z=>z.field.forEach(x=>{if(x&&!immune(x,c))x.el=d||active(c).split(":")[1].replace(/^./,m=>m.toUpperCase())}));return done()}
if(k=="bosdirilt")return choose(c,p.field.includes(null)?gv():[],"bos");
if(k=="mezarefekt")return choose(c,gv().filter(x=>active(x)),"zefekt");
if(k=="kutu"){let z=lucky(cur)?3:Math.random()*6+1|0;msg="Zar: "+z;if(z==1)return choose(c,foe(),"secyok");if(z==2){c.pk={n:2};return choose(c,p.field.filter(x=>x&&x!=c),"kayip")}if(z==3)draw1(p);if(z==4)return choose(c,p.field.includes(null)?gv():[],"dirilt");if(z==5)draw1(q);if(z==6)kill(cur,c);c.used=true;check();return render()}}
{let q=P[o],done=()=>{c.used=true;check();render()},foe=()=>q.field.filter(x=>x&&!immune(x,c)),free=p.field.includes(null);
if(k=="gec")return choose(c,gv(),"gec");
if(k=="godefekt")return choose(c,gv().filter(x=>x.k=="God"&&active(x)),"zefekt");
if(k=="ekmek"){c.pk={l:[]};return choose(c,gv(),"ekmek")}
if(k=="balina")return choose(c,free?gv():[],"balina");
if(k=="rast2"){for(let i=0;i<2&&gv().length;i++){let y=gv()[Math.random()*gv().length|0];P.forEach(z=>{let k=z.grave.indexOf(y);if(k>=0)z.grave.splice(k,1)});p.hand.push(y)};return done()}
if(k=="bolhepsi"){foe().forEach(x=>{x.base??=x.p;x.p=Math.floor(x.p/2)});return done()}
if(k=="gercek"){c.pk={l:[],n:Math.min(3,foe().length)};return choose(c,foe(),"gercek1")}
if(k=="hicbir"){draw1(q);let d=q.hand.at(-1),l=d?.lv;c.used=true;if(!d)return done();msg="Rakip level "+(l>15?"MAX":l)+" çekti.";if(l>=1&&l<=3)draw1(p);else if(l>=7&&l<=9)return ask(o,c,q.hand,"rakipatar",true);else if(l>=10&&l<=12)draw1(q);else if(l>=13&&l<=15)return choose(c,p.hand,"takas1");else if(l==0||l>15)return choose(c,p.hand,"atkendi");return done()}
if(k=="ruda"){P.forEach(z=>{let i=z.grave.findIndex(x=>/lovely/i.test(x.n)),j=z.field.indexOf(null);if(i>=0&&j>=0)z.field[j]=z.grave.splice(i,1)[0]});return done()}
if(k=="cardy"){let z=Math.random()*6+1|0,w=z==1||z==6?"kirmizi":z<4?"yesil":"mavi",me=Math.random()<.5;c.used=true;msg="Zar "+z+", "+(me?"yazı: sen":"tura: rakip")+" seçiyor.";let l=foe();if(!l.length)return done();return me?choose(c,l,w):ask(o,c,p.field.filter(Boolean),w+"2")}
if(k=="tekrar")return choose(c,p.field.filter(x=>x&&x!=c),"tekrar");
if(k=="slender")return choose(c,foe().filter(x=>!/scp/i.test(x.n)),"secyok");
if(k=="zehir"){q.poison=1;return done()}
if(k=="lefoddu")return choose(c,free?gv().filter(x=>/le foddu/i.test(x.n)):[],"dirilt")}
{let q=P[o],foe=()=>q.field.filter(x=>x&&!immune(x,c)),done=()=>{c.used=true;check();render()},free=p.field.includes(null);
if(k=="key")return menu_ac(c,[["ks","Sahadakini yolla → eldekini yok et"],["ke","Eldekini yolla → sahadakini yok et"]]);
if(k=="rock"){for(let i=0;i<3&&q.hand.length;i++)p.hand.push(take(q.hand,q.hand[Math.random()*q.hand.length|0]));c.pk={n:3};return gv().length?choose(c,gv(),"geri"):done()}
if(k=="tuzak"){c.trap=1;c.open=false;return done()}
if(k=="gonder"){let j=q.field.indexOf(null),i=p.field.indexOf(c);if(j>=0&&i>=0){p.field[i]=null;q.field[j]=c}return done()}
if(k=="lhero"){c.lh??=4;return choose(c,gv().filter(x=>active(x)),"lh")}
if(k=="vsec"){c.pk={l:[]};return choose(c,gv(),"vs")}
if(k=="vz"){for(let i=0;i<2&&q.hand.length;i++)p.hand.push(take(q.hand,q.hand[Math.random()*q.hand.length|0]));return choose(c,free?gv():[],"vzk")}
if(k=="lord")return choose(c,gv().filter(x=>fw(x)&&active(x)),"zefekt");
if(k=="creator")return choose(c,foe(),"cr");
if(k=="pcal")return choose(c,foe(),"pc")}
if(fwUse(k,c))return;
if(k=="takas")return choose(c,P[o].field.filter(x=>x&&!immune(x,c)),"takas");
if(k=="iptal")return choose(c,P[o].field.filter(x=>x&&!immune(x,c)),"iptal");
if(k=="kopya")return choose(c,P[o].field.filter(x=>x&&x.open),"kopya");
if(k=="eltakas"){[p.hand,P[o].hand]=[P[o].hand,p.hand];still=-1}
else if(k=="hediye"){let i=p.field.indexOf(c),s=P[o].field.indexOf(null);if(i>=0&&s>=0){p.field[i]=null;P[o].field[s]=c;still=-1}}
else if(k=="gor"){c.used=true;sel=null;msg="Rakibin eli: "+(P[o].hand.map(x=>x.n).join(", ")||"boş");return render()}
else if(k=="mezar"){for(let n=0;n<+v&&P[o].deck.length;n++)P[o].grave.push(P[o].deck.pop())}
else if(k=="doldur"){p.deck.push(...p.grave.splice(0));shuffle(p.deck)}
else if(k=="dur")P[o].lock=true;
else if(k=="kapat")P[o].field.forEach(x=>x&&(x.open=false));
else if(k=="mezarguc"){c.base??=c.p;c.p+=v*gv().length}
else if(k=="cagir")return choose(c,p.hand,"cagir");
if(["secyok","secsifir","element","xguc"].includes(k)){let mine=p.field.filter(Boolean),foe=P[o].field.filter(x=>x&&!immune(x,c));return choose(c,k=="xguc"?mine:k=="element"?[...foe,...mine]:foe,k)}
if(k=="cagirf")return choose(c,p.field.includes(null)?p[v].filter(x=>x!=c&&new RegExp(d,"i").test(d=="fish"||d=="micro"?x.k:x.el)):[],"cagir");
if(k=="cekcagir"){draw1(p);return choose(c,p.field.includes(null)?p.hand:[],"cagir")}
if(k=="gucal")return choose(c,p.field.filter(x=>x&&x!=c),"gucal");
if(k=="bedel"){let pool=costPool(c),free=true,foe=P[o].field.filter(x=>x&&!immune(x,c));
if(pool.length<+v||!({secyok:foe.length,iptal:foe.length,dirilt:free&&gv().length,hell:free,heaven:free,rune:free})[d]){msg="Bedel veya hedef yetersiz.";return render()}
c.pay={n:+v,d,sum:0};return choose(c,pool,"bedel")}
if(k=="dokuz"){let h=p.hand.filter(x=>num(x)>=0);if(p.field.filter(x=>!x).length<2){msg="2 boş yuva gerekli.";return render()}return choose(c,h.filter(x=>h.some(y=>y!=x&&combo([x,y],9))),"dokuz1")}
if(k=="ver")return choose(c,p.field.filter(Boolean),"ver");
if(k=="iki")return choose(c,[...P[o].field.filter(x=>x&&!immune(x,c)),...p.field.filter(Boolean)],"iki");
if(k=="bes"){c.pay={sum:0};return choose(c,numPool(c),"bes")}
if(k=="yedi"){let E=e=>String(e).toLowerCase().split(/[\/,+&]/).map(v=>v.trim()),mine=E(c.el);P.forEach(z=>z.field.forEach((x,i)=>{if(x&&x!=c&&!immune(x,c)&&E(x.el).some(v=>mine.includes(v))){z.field[i]=null;x.p=x.base??x.p;z.seal.push({c:x,ret:turn+2})}}));c.used=true;still=-1;msg="Seven: aynı elementteki kartlar mühürlendi.";check();return render()}
if(k=="sifir"){let all=[...p.hand,...p.deck,...p.grave].filter(x=>num(x)>0);if(!all.length){msg="Numaralı kart yok.";return render()}kill(cur,c);return choose(c,all,"sifircagir")}
if(k=="ara")return choose(c,p.hand.length<99?p.deck:[],"ara");
if(k=="kahraman")return choose(c,p.deck.filter(x=>x.lv==5),"kahraman");
if(k=="dirilt")return choose(c,gv(),"dirilt");
if(k=="sonsuz")return choose(c,P[o].field.filter(x=>x&&!immune(x,c)),"sonsuz");
if(k=="ikicek")P.forEach(q=>{if(q.hand.length<99&&q.deck.length)q.hand.push(q.deck.pop())});
else if(k=="elat"){let h=P[o].hand;if(h.length)P[o].grave.push(h.splice(Math.random()*h.length|0,1)[0])}
else if(k=="cek"){for(let i=0;i<+v&&p.hand.length<99&&p.deck.length;i++)p.hand.push(p.deck.pop())}
else if(k=="yoket"){P[o].field.filter(x=>x&&!immune(x,c)).sort((a,b)=>b.p-a.p).slice(0,+v).forEach(x=>kill(o,x))}
else if(k=="muhur"){P[o].field.filter(x=>x&&!immune(x,c)).sort((a,b)=>b.p-a.p).slice(0,+v).forEach(x=>{P[o].field[P[o].field.indexOf(x)]=null;x.p=x.base??x.p;x.open=true;x.used=false;if(d)P[o].seal.push({c:x,ret:turn+2*d});still=-1})}
else if(k=="canlandir"){for(let n=0;n<+v;n++){let s=p.field.indexOf(null);gv().sort((a,b)=>a.p-b.p);if(s<0||!gv().length)break;p.field[s]=gv().pop();still=-1}}
else if(["zayiflat","yari","sifirla","cal","iade"].includes(k)){let n=k=="zayiflat"?1:+v;P[o].field.filter(x=>x&&!immune(x,c)).sort((a,b)=>b.p-a.p).slice(0,n).forEach(x=>{let i=P[o].field.indexOf(x);if(k=="cal"){let s=p.field.indexOf(null);if(s>=0){P[o].field[i]=null;p.field[s]=x;still=-1}}else if(k=="iade"){if(P[o].hand.length<99){P[o].field[i]=null;x.p=x.base??x.p;x.open=true;x.used=false;P[o].hand.push(x);still=-1}else kill(o,x)}else{x.base??=x.p;x.p=k=="sifirla"?0:k=="yari"?Math.floor(x.p/2):Math.max(0,x.p-v)}})}
else if(k=="al"){for(let n=0;n<+v&&p.hand.length<99&&gv().length;n++){gv().sort((a,b)=>a.p-b.p);p.hand.push(gv().pop());still=-1}}
else if(k=="guc"){c.base??=c.p;c.p=v[0]=="x"?c.p*v.slice(1):c.p+ +v}
else if(!["eltakas","hediye","mezar","doldur","dur","kapat","mezarguc"].includes(k)){msg="Bu efekt kodu tanınmıyor: "+c.fx;return render()}
c.used=true;still=-1;msg=c.n+" efektini kullandı.";check();render()}
let DB=[
{n:"Air Hero",el:"Air",lv:16,p:9000,r:"UnCommon",t:"9000'den düşük güçlü kartların efekti işlemez."},
{n:"Cupsnake",el:"Special",lv:10,p:8000,r:"UnCommon",t:"2.giriş: özel çağrılır."},
{n:"Cursed Snake",el:"Venom",lv:9,p:5000,r:"Rare",t:"Savaşta yok edilemez."},
{n:"Fedog",el:"Dirt",lv:5,p:1000,r:"SuperRare",t:"2.giriş: özel çağrılır. Diğer saha kartlarını yok et veya ele döndür."},
{n:"Luck Master",req:"Luck",el:"Luck",lv:9,p:777,r:"Rare",t:"Rakip kart koyarken elementini bilirsen kart mezara gider."}];
const START=`Trader|Special|Fairy|11|5000|Elinden istediğin 1 kartı çağır.|cagir
Slime|Water|Slime|0|500||
Note Book|Unknown|Item|5|550|Desteden bir kart al.|ara
Hero|Light|Half Human|12|1000|Desteden level 5, 2 kart çağır.|kahraman
Acid Knight|Acid|Human|3|350|Bunu yok eden kart yok olur.|intikam
Liora|Water|Human|6|3200|Mezardan 1 kart canlandır. (CIGP)|dirilt
Hammerhead Shark|Water|Fish|4|1700||
The Mahmut|Light|Human|3|4000||
Best Guard|Ice|Human|6|32000||
Uzay|Ice, Special|Magician|7|1700|1 rakip kartı sonsuz mühürle.|sonsuz
Human|Dirt|Human|0|50||
Human|Dirt|Human|0|50||
%10 Demon|Dirt|Demon|1|500|Gereksinim: Human türü.||Human
Nature Knight|Plant|Human|2|100|Herkes 1 kart çeker.|ikicek
Tall Head And Body|Unknown|Human|2|2000||
Hammerhead Shark|Water|Fish|4|1700||
The Mahmut|Light|Human|3|4000||
Heart Button|Blood|Item|2|50|Elde: bunu mezara yollayıp efekt engelle.|
Dark Knight|Dark|Fairy|12|1200|Rakibin elinden rastgele 1 kart yok et.|elat
Kindness Entity|Dirt|Human|7|1000|1 saldırı ya da Special engelle. (soul)|engel`.split("\n").map(s=>{let [n,el,k,lv,p,t,fx,req]=s.split("|");return{n,el,k,lv:+lv,p:+p,t,fx,req,r:"Common"}});
DB.splice(0,DB.length,...KARTLAR.map(c=>({...c})));
START.forEach((c,i)=>{let d=KARTLAR.find(x=>x.n==c.n);if(d)START[i]={...d}});
const banned=c=>BAN_LISTESI.some(n=>n.toLowerCase()==String(c.n).toLowerCase());
let LIST=START;
const ids=a=>a.map(x=>x.id);
const find=id=>{for(let z of P)for(let c of [...z.deck,...z.hand,...z.field,...z.grave,...z.seal.map(e=>e.c)])if(c&&c.id==id)return c};
const draw1=z=>{let n=z.hand.length,r=rawDraw(z);if(z.poison&&z.hand.length>n){z.grave.push(z.hand.pop());z.poison=0}return r};
const rawDraw=z=>{if(z.nodraw!==turn&&z.hand.length<99&&z.deck.length)z.hand.push(z.deck.pop())};
const take=(a,x)=>a.splice(a.indexOf(x),1)[0];
function takePast(w,c){let list=[...P[w].deck].sort((a,b)=>a.n.localeCompare(b.n));if(list.length)ask(w,c,list,"past",false,{w});else if(w==cur)takePast(1-cur,c)}
const OPS={
fear1:(x,c)=>{let p=P[cur],i=p.field.indexOf(x);if(i>=0)kill(cur,x);else p.grave.push(take(p.hand,x));choose(c,P[1-cur].field.filter(y=>y&&y.open&&active(y)&&active(y)!="fear"),"fear2")},
fear2:x=>use(x),
seal:x=>{let f=P[1-cur].field;f[f.indexOf(x)]=null},
takas:(x,c)=>{let p=P[cur],q=P[1-cur],i=p.field.indexOf(c),j=q.field.indexOf(x);if(i>=0){p.field[i]=x;q.field[j]=c}},
iptal:x=>{x.mute=true},
kopya:(x,c)=>{c.base??=c.p;c.p=x.p},
sifircagir:x=>summon(x,true),cagir:x=>summon(x),dirilt:x=>summon(x),fwcagir:x=>summon(x),
ara:x=>{P[cur].hand.push(take(P[cur].deck,x))},
kahraman:x=>{summon(x);let y=P[cur].deck.find(z=>z.lv==5);if(y)summon(y)},
sonsuz:x=>{let f=P[1-cur].field;f[f.indexOf(x)]=null},
luser:x=>kill(P[1-cur].field.includes(x)?1-cur:cur,x),
lord:x=>use(x),
insanity:x=>{for(let n=numOf(x);n>0;n--)draw1(P[cur])},
only:(keep,c)=>P.forEach((z,i)=>z.field.forEach(x=>{if(x&&x!=c&&x!=keep&&!immune(x,c))kill(i,x)})),
nothing1:(b,c)=>ask(1-cur,c,[...P[cur].hand],"nothing2",false,{b:b.id}),
nothing2:(a,c,{b})=>{let p=P[cur],q=P[1-cur],y=find(b);take(p.hand,a);take(q.hand,y);p.hand.push(y);q.hand.push(a)},
past:(x,c,{w})=>{take(P[w].deck,x);P[w].seal.push({c:x,ret:turn+1});if(w==cur)takePast(1-cur,c)}};
function choose(c,items,op){if(!items.length){msg="Uygun kart yok.";phase="play";return render()}if(S.bot&&cur==1&&!P.human){c.used=true;OPS[op]([...items].sort((a,b)=>op=="fear1"?a.p-b.p:b.p-a.p)[0],c);check();return render()}phase="pick";P.pick={c:c.id,items:ids(items),op};render()}
function picked(i){let q=P.pick,c=find(q.c);P.pick=null;phase="play";c.used=true;still=-1;OPS[q.op](find(q.items[i]),c,q.ctx);sel=null;check();if(P.own!=null&&phase=="play")return resolve();render()}
Object.assign(OPS,{secyok:x=>kill(1-cur,x),secsifir:x=>{x.base??=x.p;x.p=0},xguc:(x,c)=>{x.base??=x.p;x.p*=+active(c).split(":")[1]},
element:(x,c)=>{let E=e=>String(e).toLowerCase().split(/[\/,+&]/).map(v=>v.trim()),sel=E(x.el);P.forEach((z,i)=>z.field.forEach(y=>{if(y&&!immune(y,c)&&E(y.el).some(v=>sel.includes(v)))kill(i,y)}))}});
function costPool(c){let p=P[cur];return p.field.filter(x=>x&&(x!=c||c.pay?.n>4||active(c)?.startsWith("bedel:5")))}
Object.assign(OPS,{gucal:(x,c)=>{let n=x.p;kill(cur,x);c.base??=c.p;c.p+=n},
bedel:(x,c)=>{let p=P[cur],q=P[1-cur],y=c.pay;y.sum+=x.lv;let i=p.field.indexOf(x);if(y.d=="heaven"){p.field[i]=null;q.hand.push(x)}else kill(cur,x);
if(--y.n>0)return choose(c,costPool(c),"bedel");
let foe=q.field.filter(z=>z&&!immune(z,c));
if(y.d=="secyok"||y.d=="iptal")return choose(c,foe,y.d);
if(y.d=="dirilt")return choose(c,p.grave,"dirilt");
if(y.d=="hell")return choose(c,[...p.grave,...foe],"hell");
if(y.d=="heaven")return choose(c,q.hand,"heaven");
choose(c,[...p.hand,...p.deck].filter(z=>z.lv==y.sum),"cagir")},
hell:x=>{let f=P[1-cur].field,i=f.indexOf(x);if(i>=0){f[i]=null;P[cur].hand.push(x)}summon(x)},
heaven:x=>{take(P[1-cur].hand,x);P[cur].hand.push(x);summon(x)}});
function numPool(c){let f=P[cur].field.filter(x=>x&&x!=c&&num(x)>0),can=(l,t)=>t==0||l.some((x,i)=>num(x)<=t&&can(l.slice(i+1),t-num(x)));return f.filter(x=>can(f.filter(y=>y!=x),5-c.pay.sum-num(x)))}
Object.assign(OPS,{dokuz1:(x,c)=>{summon(x);x.guard=c.id;choose(c,P[cur].hand.filter(y=>num(y)>=0&&combo([x,y],9)),"dokuz2")},dokuz2:(x,c)=>{summon(x);x.guard=c.id},
ver:(x,c)=>{x.fx0??=x.fx||"";x.fx=(x.fx||"")+";"+active(c).slice(4).replace("=",":")},iki:x=>{x.base??=x.p;x.p=P[cur].field.includes(x)?x.p*2:Math.floor(x.p/2)},
bes:(x,c)=>{c.pay.sum+=num(x);kill(cur,x);if(c.pay.sum<5)return choose(c,numPool(c),"bes");c.base??=c.p;c.p*=2}});
function targets(c){let p=P[cur],k=c.pk.k;if(k=="al")return p.hand.length<99?gv():[];if(k=="canlandir")return p.field.includes(null)?gv():[];if(k=="cal"&&!p.field.includes(null))return[];return P[1-cur].field.filter(x=>x&&!immune(x,c)&&!c.pk.done?.includes(x.id))}
function handFor(c){return P[cur].field.includes(null)?P[cur].hand.filter(x=>x!=c&&new RegExp(c.pk.d,"i").test(x.el+" "+x.k+" "+x.n)):[]}
Object.assign(OPS,{
sec:(x,c)=>{let p=P[cur],o=1-cur,q=P[o],{k,v,d}=c.pk,i=q.field.indexOf(x),reset=()=>{x.p=x.base??x.p;x.open=true;x.used=false};
if(k=="al")p.hand.push(take(p.grave,x));else if(k=="canlandir")summon(x);else if(k=="yoket")kill(o,x);
else if(k=="muhur"){q.field[i]=null;reset();if(d)q.seal.push({c:x,ret:turn+2*d})}
else if(k=="cal"){q.field[i]=null;p.field[p.field.indexOf(null)]=x}
else if(k=="iade"){q.field[i]=null;reset();q.hand.push(x)}
else{x.base??=x.p;x.p=k=="sifirla"?0:k=="yari"?Math.floor(x.p/2):Math.max(0,x.p-v)}
(c.pk.done??=[]).push(x.id);if(--c.pk.n>0){let l=targets(c);if(l.length)return choose(c,l,"sec")}},
cagirn:(x,c)=>{summon(x);if(c.pk.zero){x.base??=x.p;x.p=0}if(--c.pk.n>0){let l=handFor(c);if(l.length)return choose(c,l,"cagirn")}},
gel:x=>{P.forEach(z=>{let i=z.field.indexOf(x);if(i>=0)z.field[i]=null;i=z.grave.indexOf(x);if(i>=0)z.grave.splice(i,1)});P[cur].hand.push(x);summon(x)},
yolla:x=>{let q=P[1-cur];take(P[cur].hand,x);q.field[q.field.indexOf(null)]=x;x.open=true},
elcal:(x,c)=>{[c.el,x.el]=[x.el,c.el]},
mezarcagir:(x,c,{o})=>{let z=P[o],s=z.field.indexOf(null);if(s<0)return;for(let a of[z.hand,z.deck,z.grave,P[1-o].grave]){let i=a.indexOf(x);if(i>=0){a.splice(i,1);z.field[s]=x;x.open=true;x.entries++;return}}}});
function named(c){let p=P[cur];return p.field.includes(null)?[...p.hand,...p.deck].filter(x=>c.pk.names.some(n=>is(x,n))):[]}
function elems(c){let p=P[cur];return p.field.includes(null)?c.pk.src.flatMap(a=>p[a]).filter(x=>x!=c&&c.pk.left.some(e=>x.el.toLowerCase().includes(e))):[]}
Object.assign(OPS,{
cry:x=>{let p=P[cur];if(p.grave.includes(x))summon(x);else if(p.field.includes(x)){x.base??=x.p;x.p*=10}else kill(1-cur,x)},
isim:(x,c)=>{let p=P[cur];p.deck.includes(x)?take(p.deck,x):take(p.hand,x);p.hand.push(x);summon(x);c.pk.names=c.pk.names.filter(n=>!is(x,n));if(is(c,"hope raven"))P.forEach(z=>z.field.forEach(y=>{if(y&&y!=c){y.base??=y.p;y.p=0}}));if(named(c).length)return choose(c,named(c),"isim")},
elem:(x,c)=>{let p=P[cur];if(p.deck.includes(x)){take(p.deck,x);p.hand.push(x)}summon(x);let e=c.pk.left.find(e=>x.el.toLowerCase().includes(e));c.pk.left=c.pk.left.filter(v=>v!=e);if(elems(c).length)return choose(c,elems(c),"elem")},
sans:x=>{let q=P[1-cur];q.grave.push(...q.deck.splice(0,x.lv))},
lvg:(x,c)=>{x.base??=x.p;x.p=Math.max(0,x.p+x.lv*+active(c).split(":")[1])}});
function elsec(el){if(P.lm){let x=find(P.lm);P.lm=null;phase="play";if(x.el.includes(el)){kill(cur,x);msg="Luck Master bildi."}return render()}let c=find(P.lk),q=P[1-cur];phase="play";if(P.et){let x=find(P.et.id),seal=P.et.seal;P.et=null;x.el=el;let i=q.field.indexOf(x);if(seal&&i>=0){q.field[i]=null;q.seal.push({c:x,ret:turn+2})}check();return render()}let l=q.field.filter(x=>x&&x.el.includes(el));
if(l.length)return choose(c,l,"mill");c.pk={n:3};return choose(c,P[cur].field.filter(Boolean),"kayip")}
Object.assign(OPS,{
pal:(x,c)=>{let p=P[cur];take(p.deck,x);p.hand.push(x);choose(c,p.hand.filter(y=>y!=x&&y!=c),"pver")},
pver:(x,c)=>{let p=P[cur];take(p.hand,x);p.deck.push(x);if(--c.pk.n>0&&p.deck.length)return choose(c,p.deck,"pal");shuffle(p.deck)},
vyok:(x,c)=>{kill(1-cur,x);let l=P[1-cur].field.filter(Boolean);if(--c.pk.n>0&&l.length)return choose(c,l,"vyok")},
gizle:(x,c)=>{c.secret=x.id;c.used=true;ask(1-cur,c,P[cur].hand.filter(y=>y!=c),"tahminet",true)},
tahminet:(x,c)=>{if(x.id==c.secret){msg="Rakip bildi.";return kill(cur,c)}menu_ac(c,[["cek","Kart çek"],["sil","Rakip kartları mezara"],["x10","Bir karta x10 güç"]])},
ebedi:(x,c)=>{x.ever=1},
sakla:x=>P.forEach((z,i)=>{if(i!=cur)z.field.forEach(y=>{if(y&&y!=x)kill(i,y)})}),
ad:(x,c)=>{c.n0??=c.n;c.n=x.n},
lvhedef:(x,c)=>{P.mx=x.id;menu_ac(c,[...Array(16)].map((_,i)=>[i+1,i<15?"Lvl "+(i+1):"MAX"]))},
ver1:x=>{take(P[cur].hand,x);P[1-cur].hand.push(x)},
x10:x=>{x.base??=x.p;x.p*=10},
carp:x=>{let p=P[cur];p.grave.push(take(p.hand,x));P.forEach((z,i)=>z.field.forEach(y=>{if(y&&y.lv==x.lv)kill(i,y)}))},
deg:(x,c)=>{let p=P[cur];if(x.lv<=c.pk.n){c.pk.n-=x.lv;p.deck.push(take(p.grave,x))}let l=gv().filter(y=>y.lv<=c.pk.n&&y!=c);if(c.pk.n>0&&l.length)return choose(c,l,"deg")},
elhedef:(x,c)=>{P.lk=c.id;P.et={id:x.id,seal:c.pk.seal};if(S.bot&&cur==1)return elsec("Fire");phase="elsec";render()},
ye:(x,c)=>{c.base??=c.p;c.p+=x.p;kill(cur,x);let l=P[cur].field.filter(y=>y&&y!=c);if(--c.pk.n>0&&l.length)return choose(c,l,"ye")},
ye1:(x,c)=>{c.base??=c.p;c.p+=x.p;kill(cur,x)},
hbd:x=>{let q=P[1-cur];P[cur].hand.push(take(q.hand,x))},
bol:x=>{x.base??=x.p;x.p=Math.floor(x.p/x.el.split(",").length)},
sil:x=>P.forEach(z=>{let i=z.field.indexOf(x);if(i>=0)z.field[i]=null}),
calfx:(x,c)=>{c.fx0??=c.fx;c.fx=x.fx;c.used=false;kill(1-cur,x)},
don:(x,c)=>{c.fx0??=c.fx;Object.assign(c,{el:x.el,k:x.k,lv:x.lv,p:x.p,fx:x.fx,t:x.t})},
ikisi:(x,c)=>{kill(cur,x);let q=P[1-cur],l=q.field.filter(Boolean);if(l.length)return ask(1-cur,c,l,"rakipver")},
rakipver:x=>kill(1-cur,x),
dirilt10:(x,c,{o})=>{let z=P[o];kill(o,x);let i=z.grave.indexOf(c),s=z.field.indexOf(null);if(i>=0&&s>=0){z.grave.splice(i,1);z.field[s]=c;c.open=true;c.base??=c.p;c.p*=10}},
lw2:(x,c)=>{let p=P[cur];p.field.includes(x)?kill(cur,x):p.grave.push(take(p.hand,x));c.pk.sent.push(x.id);let l=lw(c);if(--c.pk.n>0&&l.length)return choose(c,l,"lw2");return OPS.lwson(c)},
lwson:c=>{let q=P[1-cur];q.field.filter(x=>x&&!immune(x,c)&&x.el.includes(c.pk.E)).forEach(x=>{c.pk.sent.push(x.id);kill(1-cur,x)});check();let l=P.flatMap(z=>z.grave).filter(x=>c.pk.sent.includes(x.id));if(l.length)return choose(c,l,"ustune")},
ustune:x=>{P.forEach(z=>{let i=z.grave.indexOf(x);if(i>=0)z.grave.splice(i,1)});P[1-cur].deck.unshift(x)},
fyok:(x,c)=>{c.used=true;if(x)kill(1-cur,x);let l=P.flatMap(z=>z.field).filter(y=>y&&y!=c&&active(y));if(l.length)return choose(c,l,"fyan");render()},
fyan:(x,c)=>{c.fx0??=c.fx;c.fx=x.fx+";saldiri:2";c.used=false},
dbedel:(x,c)=>{let p=P[cur];p.field.includes(x)?kill(cur,x):p.grave.push(take(p.hand,x));let l=P.flatMap(z=>z.field).filter(y=>y&&y!=c);if(l.length)return choose(c,l,"dguc")},
dguc:(x,c)=>{c.temp=(c.temp||0)+x.p;c.p+=x.p},
peri1:(x,c)=>{kill(1-cur,x);let l=P[1-cur].field.filter(y=>y&&!immune(y,c));if(l.length&&P[cur].field.includes(null))return choose(c,l,"peri2")},
peri2:x=>{let q=P[1-cur],f=P[cur].field;q.field[q.field.indexOf(x)]=null;f[f.indexOf(null)]=x},
timus1:(x,c)=>{OPS.iptal(x,c);let l=P[1-cur].field.filter(y=>y&&!immune(y,c));if(l.length)return choose(c,l,"iptal")},
iron1:(x,c)=>{let f=x.fx;kill(cur,x);if(f){c.fx=f;c.ironfx=1;c.used=false}},
elal:(x,c)=>{let q=P[1-cur];P[cur].hand.push(take(q.hand,x));if(--c.pk.n>0&&q.hand.length)return choose(c,q.hand,"elal")},
herhangi:x=>kill(P[cur].field.includes(x)?cur:1-cur,x),destesec:x=>{let q=P[1-cur];q.grave.push(take(q.deck,x))},
kemir:(x,c)=>{x.base??=x.p;x.p=Math.max(0,x.p-c.p)},bos:x=>{summon(x);x.base??=x.p;x.p=0;x.fx0??=x.fx;x.fx=""},
zefekt:(x,c)=>{c.fx0??=c.fx;c.fx=x.fx;c.used=false},
gec:x=>{take(P[cur].grave,x);(P[cur].late??=[]).push({x,t:turn+6})},
ekmek:(x,c)=>{let p=P[cur];c.pk.l.push(x);let l=gv().filter(y=>!c.pk.l.includes(y));if(c.pk.l.length<2&&l.length)return choose(c,l,"ekmek");let y=c.pk.l[Math.random()*c.pk.l.length|0];p.hand.push(take(p.grave,y))},
balina:x=>{summon(x);x.base??=x.p;x.p=0},
gercek1:(x,c)=>{c.pk.l.push(x.id);let q=P[1-cur],l=q.field.filter(y=>y&&!c.pk.l.includes(y.id));if(c.pk.l.length<c.pk.n&&l.length)return choose(c,l,"gercek1");return ask(1-cur,c,q.field.filter(y=>y&&c.pk.l.includes(y.id)),"gercek2")},
gercek2:(x,c)=>{let q=P[1-cur];q.field.forEach((y,i)=>{if(!y||!c.pk.l.includes(y.id))return;if(y==x){q.field[i]=null;P[cur].hand.push(y)}else kill(1-cur,y)})},
rakipatar:x=>{let q=P[1-cur];q.grave.push(take(q.hand,x))},atkendi:x=>{let p=P[cur];p.grave.push(take(p.hand,x))},
takas1:(x,c)=>{c.pk={x:x.id};if(P[1-cur].hand.length)return choose(c,P[1-cur].hand,"takas2")},
takas2:(y,c)=>{let p=P[cur],q=P[1-cur],x=find(c.pk.x);take(p.hand,x);take(q.hand,y);p.hand.push(y);q.hand.push(x)},
kirmizi:x=>kill(1-cur,x),kirmizi2:x=>kill(cur,x),
yesil:x=>{let q=P[1-cur];q.field[q.field.indexOf(x)]=null;q.seal.push({c:x,ret:turn+2})},yesil2:x=>{let p=P[cur];p.field[p.field.indexOf(x)]=null;p.seal.push({c:x,ret:turn+2})},
mavi:(x,c)=>{let q=P[1-cur],i=q.field.indexOf(x),j=P[cur].field.indexOf(c);if(j>=0){q.field[i]=c;P[cur].field[j]=x}},mavi2:(x,c)=>{let p=P[cur],q=P[1-cur],i=p.field.indexOf(c),l=q.field.find(Boolean);if(i>=0&&l){q.field[q.field.indexOf(l)]=c;p.field[i]=l}},
tekrar:(x,c)=>{let p=P[cur];p.field[p.field.indexOf(x)]=null;p.deck.push(x);shuffle(p.deck);c.atk=false},
geri:(x,c)=>{let p=P[cur];p.hand.push(take(p.grave,x));if(--c.pk.n>0&&p.grave.length)return choose(c,p.grave,"geri")},
ks1:(x,c)=>{kill(cur,x);if(P[1-cur].hand.length){let q=P[1-cur],y=q.hand[Math.random()*q.hand.length|0];take(q.hand,y)}let i=P[cur].grave.indexOf(x);if(i>=0)P[cur].grave.splice(i,1)},
ke1:(x,c)=>{take(P[cur].hand,x);let l=P[1-cur].field.filter(Boolean);if(l.length)return choose(c,l,"ke2")},
ke2:x=>{kill(1-cur,x);let g=P[1-cur].grave,i=g.indexOf(x);if(i>=0)g.splice(i,1)},
lh:(x,c)=>{c.lh--;c.fx=x.fx;c.back=1;c.used=false},
vs:(x,c)=>{let p=P[cur];c.pk.l.push(x);let l=gv().filter(y=>!c.pk.l.includes(y));if(c.pk.l.length<3&&l.length)return choose(c,l,"vs");return ask(1-cur,c,c.pk.l,"vs2")},
vs2:(x,c)=>{let p=P[cur];for(let y of c.pk.l){let z=y==x?P[1-cur]:p,j=z.field.indexOf(null);if(j>=0){take(p.grave,y);z.field[j]=y;y.open=true;y.bound=c.id}}},
vzk:x=>{summon(x);kill(cur,x)},
cr:(x,c)=>{let q=P[1-cur];q.field[q.field.indexOf(x)]=null;let l=P[cur].hand.filter(y=>num(y)<0);if(l.length&&P[cur].field.includes(null))return choose(c,l,"cagir")},
pc:(x,c)=>{c.base??=c.p;x.base??=x.p;c.p+=x.p;x.p=0},
lrd:(x,c)=>{c.sum+=fwn(x);kill(cur,x);if(c.sum<12)return choose(c,fwl(P[cur]).filter(y=>y!=c&&fwsum(fwl(P[cur]).filter(z=>z!=y&&z!=c),12-c.sum-fwn(y))),"lrd");c.used=false},
al_mezar:x=>{take(P[cur].grave,x);P[cur].hand.push(x)},zarae:(x,c)=>{c.fx0??=c.fx;c.fx=x.fx;kill(cur,x);c.used=false},
degis:(x,c)=>{let k=c.pk.key,a=c[k];if(k=="p"){c.base??=c.p;x.base??=x.p}else{c.fx0??=c.fx;x.fx0??=x.fx}c[k]=x[k];x[k]=a},
al_deste:x=>{take(P[cur].deck,x);P[cur].hand.push(x)},
lvlg:x=>{x.base??=x.p;x.p+=1000*P.flatMap(z=>z.field).reduce((r,y)=>r+(y?y.lv:0),0)},elyok:x=>{let q=P[1-cur];q.grave.push(take(q.hand,x))},kurban:x=>kill(cur,x),mill:x=>{P[1-cur].deck.splice(0,x.lv)},
kayip:(x,c)=>{let f=P[cur].field;f[f.indexOf(x)]=null;still=-1;let l=P[cur].field.filter(Boolean);if(--c.pk.n>0&&l.length)return choose(c,l,"kayip")},
kili:(x,c)=>{x.base??=x.p;x.p+=c.p;kill(cur,c)},
prank:(x,c)=>{let{n,el,k,lv,p,t,fx}=c;Object.assign(x,{n,el,k,lv,p,t,fx,base:undefined})},
six1:(x,c)=>{c.six=x.p;choose(c,P[1-cur].hand,"six2")},
six2:(x,c)=>{let q=P[1-cur];if(c.six>=x.p)q.grave.push(take(q.hand,x));else msg="Güç yetmedi."},
infs:x=>{x.inf=1},
eight:(x,c)=>{let p=P[cur];p.grave.includes(x)?take(p.grave,x):take(p.hand,x);p.field[p.field.indexOf(null)]=x;x.open=true;c.base??=c.p;c.p=Math.max(0,c.p-4000)},
kara:x=>{let i=P[0].field.indexOf(x);kill(i>=0?0:1,x)},
ejder:(x,c,{o})=>OPS.mezarcagir(x,c,{o}),
asit:(x,c,{o})=>{kill(o,x);let z=P[o],i=z.grave.indexOf(c),s=z.field.indexOf(null);if(i>=0&&s>=0){z.grave.splice(i,1);z.field[s]=c;c.open=true;c.base??=c.p;c.p*=2}}});
const flower=()=>P?.some(z=>z.field.some(x=>x&&!x.mute&&is(x,"hate flower")));
function menu_ac(c,opts){P.menu={id:c.id,opts};if(S.bot&&cur==1)return secim(opts[0][0]);phase="menu";render()}
function secim(v){if(P?.menu&&!P.ld)queueMicrotask(()=>{if(P.own!=null&&phase=="play")resolve()});if(P.ld){let id=P.ld;P.ld=null;P.menu=null;phase="play";if(v=="e"){let z=P[cur],q=P[1-cur],c=z.hand.find(x=>x.id==id);z.grave.push(take(z.hand,c));for(let i=0;i<5&&q.hand.length;i++){let x=take(q.hand,q.hand[Math.random()*q.hand.length|0]);(is(c,"life")?z.hand:q.grave).push(x)}}return render()}let c=find(P.menu.id),p=P[cur];P.menu=null;phase="play";c.used=true;
if(P.mx){let x=find(P.mx);P.mx=null;x.lv0??=x.lv;x.lv=+v;return render()}
if(v=="cek"){draw1(p);return render()}
if(v=="sil"){P[1-cur].field.filter(Boolean).forEach(x=>kill(1-cur,x));check();return render()}
if(v=="ks")return choose(c,p.field.filter(x=>x&&x!=c),"ks1");
if(v=="ke")return choose(c,p.hand,"ke1");
if(v=="koy")return choose(c,p.field.includes(null)?p.hand.filter(x=>x!=c&&x.lv<=5):[],"cagir");
if(v=="x10")return choose(c,p.field.filter(Boolean),"x10");
let l=p.hand.filter(x=>x!=c&&/light/i.test(x.el));if(l.length)return choose(c,l,"ver1");
let i=p.field.indexOf(c),q=P[1-cur],j=q.field.indexOf(null);if(i>=0&&j>=0){p.field[i]=null;q.field[j]=c}render()}
const sans2=o=>{let z=P[o],h=z.hand.find(x=>is(x,"second chance"));if(h){z.grave.push(take(z.hand,h));return true}let i=z.field.findIndex(x=>x&&is(x,"second chance"));if(i<0)return false;z.grave.push(z.field[i]);z.field[i]=null;return true};
const lw=c=>[...P[cur].hand,...P[cur].field.filter(x=>x&&x!=c)].filter(x=>x.el.includes(c.pk.E));
const iron=x=>["eyes of card","card hand","hell feet","destroyer feet"].some(n=>is(x,n));
function meets(c,p){let [l,w,n]=c.need.split(":"),[a,b]=l.split("-");return p.field.filter(x=>x&&(x.el+" "+x.k).toLowerCase().includes(w)&&(l=="1"||(l.endsWith("+")?x.lv>=parseInt(l):x.lv>=+a&&x.lv<=+(b||a)))).length>=+n}
const fwn=x=>+(/number\s*(\d+)/i.exec(x.t||"")?.[1]||0),fwl=p=>p.field.filter(x=>x&&fw(x)&&fwn(x)>0),fwsum=(l,t)=>t==0||t>0&&l.some((x,i)=>fwsum(l.slice(i+1),t-fwn(x)));
const has=(i,n)=>P[i].field.some(x=>x&&!x.mute&&is(x,n)),lucky=i=>has(i,"lucky god")||has(i,"crazy efe");
const gv=()=>[...P[cur].grave,...P[1-cur].grave];
const nimas=(c,p)=>[...p.field,...P[0].grave,...P[1].grave].filter(x=>x&&x!=c&&/nima/i.test(x.n));
function lov(r){return/lovely/.test(r||"")&&P[cur].field.some(x=>x&&!x.mute&&is(x,"lovely pastel"))?P[1-cur].field.filter(Boolean):[]}
function summon(x){if(banned(x))return msg=x.n+" banlı.";if(is(x,"eclipse dragon")||is(x,"future lord of dragon"))return msg=x.n+" özel çağrılamaz.";if(is(x,"nima dhenix"))return msg="Nima Dhenix özel çağrılamaz.";let p=P[cur],s=p.field.indexOf(null);if(flower())return msg="Hate Flower: özel çağırma yok.";if(s<0)return msg="Sahada boş yuva yok.";for(let a of [p.deck,p.grave,p.hand]){let i=a.indexOf(x);if(i>=0)a.splice(i,1)}p.field[s]=x;x.open=true;x.entries++;auto(x,/\(zorunlu\)/i)}
function start_chain(link){P.chain=[link];P.own=cur;offer()}
function offer(){let last=P.chain.at(-1),o=1-last.who,q=P[o],free=x=>x&&!x.used&&!P.chain.some(l=>l.id==x.id);
let list=[...q.field.filter(x=>free(x)&&val(x,"engel")&&(!is(x,"brave heart")||last.kind=="attack")).map(x=>({x:x.id,kind:"block",label:"Engelle: "+x.n})),
...q.hand.filter(x=>is(x,"heart button")&&free(x)).flatMap(x=>[{x:x.id,kind:"block",cost:x.id,label:"Engelle: "+x.n+" (kendisi mezara)"},...q.hand.filter(y=>y!=x).map(y=>({x:x.id,kind:"block",cost:y.id,label:"Engelle: "+x.n+" ("+y.n+" mezara)"}))]),
...q.field.filter(x=>o==P.own&&free(x)&&x.open&&!x.mute&&!val(x,"engel")&&active(x)).map(x=>({x:x.id,kind:"use",label:"Efekt: "+x.n}))];
P.r={list,what:find(last.id).n+(last.kind=="attack"?" saldırıyor":last.kind=="block"?" engelliyor":" efekt kullanıyor")};
if(S.bot&&o==1){let b=list.findIndex(e=>e.kind=="block");return answer(Math.random()<.6?b:-1)}
if(!list.length)return resolve();phase="react";render()}
function answer(i){let e=P.r.list[i],o=1-P.chain.at(-1).who;P.r=null;if(!e)return resolve();
if(e.cost){P[o].grave.push(take(P[o].hand,find(e.cost)));still=-1}
P.chain.push({who:o,id:e.x,kind:e.kind});offer()}
function resolve(){phase="play";while(P.chain.length&&phase=="play"){let L=P.chain.pop(),c=find(L.id);
if(L.neg){msg=c.n+" engellendi.";continue}
if(L.kind=="block"){let b=P.chain.at(-1);c.used=true;if(b){b.neg=true;let t=find(b.id);if(is(c,"brave heart")&&b.kind=="attack"){let h=Math.floor(t.p/2);t.base??=t.p;c.base??=c.p;t.p-=h;c.p+=h}if(b.kind=="attack")t.atk=true;else if(b.kind=="use")t.used=true}continue}
cur=L.kind=="attack"?P.own:L.who;
if(!P[cur].field.includes(c)){msg=c.n+" sahada değil, çözülmedi.";continue}
if(L.kind=="attack"){let t=find(L.t);if(P[1-cur].field.includes(t)){sel=c;attack(t)}}else use(c);
if(phase!="play")return render()}
if(phase=="play"&&P.own!=null){cur=P.own;P.own=null;sel=null;check()}render()}
function useAsk(){start_chain({who:cur,id:sel.id,kind:"use"})}
function tryAttack(t){if(P[cur].lock){msg="Bu tur saldıramazsın.";return render()}let a=sel;sel=null;start_chain({who:cur,id:a.id,kind:"attack",t:t.id})}

const NEW=`Future Hero Taro|Electric|Human|15|9500|Güç değişimlerini tersine çevir.|ters|0|future warrior+hero
Future Of Suffer|Venom|Ghost|13|10000|Efektlerden etkilenmez. Yok ettiği her kartta rakibin elinden 1 kart gider.||0|over despair of darkness's+over hope of eye's
Future Warrior Changer|Light|Half Human|3|500|Desteden bir Future Warrior çağır. (zorunlu)|fwcagir|4|
Future Warrior Friend|Light|Human|3|500|Elinden bir kart çağır. (zorunlu)|cagir|5|
Future Warrior Lord|Light|Human|12|2000|Sayıları 12 eden Future Warrior fedasıyla çağrılır. Her tur mezardaki birinin Special'ını kullanır. Mezardaki her FW +100.|lord|12|sum12
Future Warrior Lucky|Light|Human|3|1000|İstediğin 1 kartı eline al. (zorunlu)|ara|1|
Future Warrior Luser|Dark|Human|1|250|Sahadaki bir kartı mezara yolla. (zorunlu)|luser|2|
Future Warrior Nothing|Dark|Ghost|2|250|Rakip kart çeker; levele göre sonuç.|nothing|9|
Future Warrior Nötr|Dark|Human|2|250|Special etkisizleştir. (zorunlu)|iptal|3|
Future Warrior of Insanity|Dark|Half Human|4|4500|Elinden numaralı kart seç, o kadar kart çek.|insanity|0|
Future Warrior Only|Dark|Human|2|350|Bu kart ve rakibin seçtiği kart dışında saha mezara. (zorunlu)|only|10|
Future Warrior Past|Dark|Human|1|400|Bunu mezara yolla; iki taraftan 1 kart mühürlenir, sonra döner. (zorunlu)|past|8|
Future Warrior Unlucky|Dark|Human|1|150|Desteden bir kartı mezara yolla. (zorunlu)|unlucky|6|
Future Warrior Winner|Light|Mechanic|3|500|Mezardan 1 kart çağır. (zorunlu)|dirilt|7|`.split("\n").map(s=>{let [n,el,k,lv,p,t,fx,no,m]=s.split("|");return{n,el,k,lv:+lv,p:+p,t,fx,no:+no,multi:m,req:"",r:"Common"}});

const fw=x=>x&&x.n.toLowerCase().startsWith("future warrior");
const immune=(x,c)=>x.open&&(is(x,"level god")||is(x,"le foddu brick")||is(x,"virtual world")||is(x,"earth")||is(x,"last dragon")||is(x,"reality eyes")||is(x,"nima dorki polish")||(is(x,"air hero")&&c.p<9000)||(is(x,"future of suffer")&&x!=c)||P.some(z=>z.field.includes(x)&&z.field.some(y=>y&&y!=x&&!y.mute&&is(y,"illusion of numbers"))));
const numOf=c=>c.no||Math.max(0,num(c));
function materials(c){let p=P[cur],all=[...p.field.filter(Boolean),...p.hand.filter(x=>x!=c)];
if(c.multi=="sum12"){let m=all.filter(x=>fw(x)&&x.no);for(let b=1;b<1<<m.length;b++){let q=m.filter((_,i)=>b>>i&1);if(q.reduce((s,x)=>s+x.no,0)==12)return q}return null}
let used=[];for(let r of c.multi.split("+")){let x=[...p.field,...lov(r)].find(x=>x&&!used.includes(x)&&(r=="lovely"&&P[1-cur].field.includes(x)||match(x,r)));if(!x)return null;used.push(x)}return used}
let pool=c=>[...lov(c.multi),...P[cur].field.filter(Boolean),...P[cur].hand.filter(x=>x!=c)].filter(x=>c.multi=="sum12"?fw(x)&&x.no:(lov(c.multi).includes(x)||P[cur].field.includes(x)&&c.multi.split("+").some(r=>match(x,r))));
function valid(c,m){if(!m.every(x=>pool(c).includes(x)))return false;if(c.multi=="sum12")return m.reduce((a,x)=>a+x.no,0)==12;
let fit=(roles,rest)=>!roles.length?!rest.length:rest.some(x=>(match(x,roles[0]))&&fit(roles.slice(1),rest.filter(y=>y!=x)));return fit(c.multi.split("+"),m)}
function multiSummon(ids){let p=P[cur],c=sel,m=ids?ids.map(find):materials(c);if(!c||!m||(ids&&!valid(c,m)))return;if(!m||placed||P.step!=1)return;if(p.field.every(x=>x&&!m.includes(x))){msg="Boş yuva yok.";return render()}
for(let x of m){if(P[1-cur].field.includes(x))kill(1-cur,x);else if(p.field.includes(x))kill(cur,x);else p.grave.push(p.hand.splice(p.hand.indexOf(x),1)[0])}P.free=true;sel=c;place(p.field.indexOf(null),true);P.free=false}
function bonus(){P.forEach(p=>p.field.forEach(c=>{if(c&&is(c,"future warrior lord")){let b=100*p.grave.filter(fw).length;c.p+=b-(c.bonus||0);c.bonus=b}}))}
function suffer(o){let h=P[o].hand;if(h.length)P[o].grave.push(h.splice(Math.random()*h.length|0,1)[0])}
function ask(who,c,items,op,blind,ctx){if(S.bot&&who==1)return OPS[op](items[Math.random()*items.length|0],c,ctx);phase="pick";P.pick={c:c.id,items:ids(items),op,who,blind,ctx};render()}
function fwUse(k,c){let p=P[cur],o=1-cur,q=P[o],rnd=a=>a.splice(Math.random()*a.length|0,1)[0],draw=(z,n=1)=>{while(n-->0&&z.hand.length<99&&z.deck.length)z.hand.push(z.deck.pop())},drop=z=>{if(z.hand.length)z.grave.push(rnd(z.hand))};
if(k=="fwcagir")return choose(c,p.deck.filter(fw),"fwcagir"),true;
if(k=="luser")return choose(c,[...q.field,...p.field].filter(x=>x&&x!=c&&!immune(x,c)),"luser"),true;
if(k=="lord")return choose(c,p.grave.filter(x=>fw(x)&&active(x)&&x.fx!="lord"),"lord"),true;
if(k=="insanity")return choose(c,p.hand.filter(numOf),"insanity"),true;
if(k=="only"){let list=[...q.field,...p.field].filter(x=>x&&x!=c);
if(S.bot&&o==1||!list.length)OPS.only([...list].sort((a,b)=>(q.field.includes(b)-q.field.includes(a))||b.p-a.p)[0],c);else{P.human=true;choose(c,list,"only");P.human=false;P.pick.who=o;render();return true}}
else if(k=="ters")[...p.field,...q.field].forEach(x=>{if(x&&x.base!=null)x.p=Math.max(0,2*x.base-x.p)});
else if(k=="nothing"){let n=q.deck.length&&q.hand.length<99?q.deck.pop():null;if(n){q.hand.push(n);let l=n.lv;msg="Rakip level "+(l>15?"max":l)+" çekti.";if(l>=1&&l<=3)draw(p);else if(l>=7&&l<=9)drop(q);else if(l>=10&&l<=12)draw(q);else if(l>=13&&l<=15){if(p.hand.length&&q.hand.length){c.used=true;still=-1;ask(cur,c,[...q.hand],"nothing1",false);sel=null;render();return true}}else if(l==0||l>15)drop(p)}}
else if(k=="past"){if(p.field.includes(c))kill(cur,c);c.used=true;still=-1;
takePast(cur,c);sel=null;render();return true}
else if(k=="unlucky"){if(p.deck.length)p.grave.push(rnd(p.deck))}
else return false;
c.used=true;sel=null;still=-1;check();render();return true}

const plain=attack;attack=function(t){let a=sel;if(![a,t].some(x=>is(x,"one")&&!x.mute))return plain(t);a.atk=true;[a,t].forEach(x=>P.forEach(z=>{let i=z.field.indexOf(x);if(i>=0){z.field[i]=null;x.p=x.base??x.p;x.open=true;x.used=false;z.hand.push(x)}}));sel=null;still=-1;msg="One: iki kart da ele döndü.";check();render()};
const hit=attack;attack=function(t){let a=sel;if(t&&!t.mute&&(is(t,"hate flower")||is(t,"stary night angel")&&t.p>0)){a.atk=true;if(is(t,"stary night angel")){t.base??=t.p;t.p=Math.max(0,t.p-1000)}sel=null;still=-1;msg="Saldırı engellendi.";return render()}return hit(t)};
const reap=attack;attack=function(t){let a=sel,q=P[1-cur],had=t&&q.field.includes(t);let r=reap(t);if(had&&a&&/^over (despair|hope)/i.test(a.n)&&!q.field.includes(t))q.grave.push(...q.deck.splice(0,1));return r};
const guard=attack;attack=function(t){let a=sel,n=P[1-cur].field.find(x=>x&&!x.mute&&is(x,"nima râ")&&x.turn!==turn);if(n){n.turn=turn;a.atk=true;sel=null;still=-1;msg="Nima Râ saldırıyı engelledi.";return render()}return guard(t)};
const place0=place;place=function(...a){let c=sel;if(c&&is(c,"illusion of numbers")&&!P[cur].field.some(Boolean)){msg="Feda için sahada kart gerekli.";return render()}place0(...a);if(c&&is(c,"illusion of numbers")&&P[cur].field.includes(c))choose(c,P[cur].field.filter(x=>x&&x!=c),"kurban")};
const slay=kill;kill=function(o,c){let z=P[o];if(!z.field.includes(c)||(c.guard&&P.some(q=>q.field.some(x=>x&&x.id==c.guard))))return;if(c.ever||is(c,"eternity happiness"))return;if(!is(c,"second chance")&&sans2(o)){msg="Second Chance: "+c.n+" kurtuldu.";return}slay(o,c);if(c.n0){c.n=c.n0;delete c.n0}if(c.lv0!=null){c.lv=c.lv0;delete c.lv0}c.guard=0;if(c.fx0!=null)c.fx=c.fx0;if(c.mute)return;
let put=(from,f)=>(P.q??=[]).push({o,id:c.id,from,f}),all=["hand","deck","grave"];
if(is(c,"lovely eris")){draw1(z);draw1(z)}
if(is(c,"lovely veliitra"))put(["hand"],y=>num(y)<99);
if(is(c,"soul"))put(["grave"],soul);
if(is(c,"crazy eymen"))put(all,y=>is(y,"crazy demon eymen"));
if(is(c,"eymen"))put(all,y=>is(y,z.grave.some(e=>is(e,"efe"))?"crazy eymen":"demon eymen"));
if(is(c,"baby skeleton"))put(["hand","deck"],y=>/skeleton/i.test(y.k));
if(is(c,"perfect heros"))["raven","aiden","zara"].forEach(n=>put(all,y=>is(y,n)));
if(is(c,"acid hero")&&z.field.some(Boolean))(P.q??=[]).push({o,id:c.id,from:["field"],f:Boolean,op:"asit"});
if(is(c,"sans")||is(c,"gaster"))P.forEach(q=>{if(["sans","gaster"].every(n=>q.grave.some(x=>is(x,n))))q.field.forEach(x=>{if(x&&is(x,"papy")&&!x.ten){x.ten=1;x.base??=x.p;x.p*=10}})});
if(is(c,"efe"))put(all,y=>is(y,"evgiza"));
if(is(c,"dark lord"))(P.q??=[]).push({o,id:c.id,from:["field"],f:y=>/dark/i.test(y.el),op:"dirilt10"});
if(is(c,"fish of darkness"))put(all,y=>y.lv<=2&&y.k=="Monster");
if(is(c,"wall slime")||is(c,"determined flower"))(P.back??=[]).push({o,id:c.id});
if(is(c,"grass dragon")){let i=z.grave.indexOf(c);if(i>=0){z.deck.push(...z.grave.splice(i,1),...z.grave.splice(-5));shuffle(z.deck);draw1(z)}}
if(is(c,"electro bear"))P[1-o].lock=true};
const paint=render;render=function(){while(phase=="play"&&P?.q?.length&&!P.chain?.length){let {o,id,from,f,t,op}=P.q.shift(),z=P[t??o],c=find(id),l=from.flatMap(a=>a=="grave"?[...P[0].grave,...P[1].grave]:z[a]).filter(y=>y&&y!=c&&f(y));if(c&&l.length&&(!["mezarcagir","ejder",void 0].includes(op)||z.field.includes(null)))return ask(o,c,l,op||"mezarcagir",false,{o})}
if(phase=="play"&&P?.[0]?.field){let on=flower();P.forEach((z,i)=>{z.field.forEach(c=>{if(!c)return;if(c.inf)c.used=false;if(on&&!is(c,"hate flower")){c.hf??=c.p;c.p=0}else if(!on&&c.hf!=null){c.p=c.hf;delete c.hf}});
let d=z.hand.find(x=>is(x,"grass dragon"));if(d&&i==cur&&!P.q?.length&&P.gd!=turn&&z.field.filter(x=>x&&!P.prev?.includes(x.id)).length>=3&&z.field.includes(null)){P.gd=turn;(P.q??=[]).push({o:i,id:d.id,from:["hand"],f:y=>y==d,op:"ejder"});return render()}})}paint()};
const grow=begin;begin=function(){grow();let p=P[cur];p.field.forEach(c=>{if(!c||c.mute)return;let s=p.field.indexOf(null);
if(is(c,"e. coli")&&s>=0)p.field[s]={...mk({n:"Bacteria Token",el:"Acid",k:"Micro",lv:1,p:100,t:"Token",fx:"",r:"Common",req:""}),open:true};
if(is(c,"poison hero")){c.guard=c.id;c.age=(c.age||0)+1;if(c.age==3)P.forEach((z,i)=>z.field.forEach(y=>{if(y&&y!=c)kill(i,y)}))}})};
const dark=begin;begin=function(){P.prev=P.flatMap(z=>z.field.filter(Boolean).map(x=>x.id));dark();P[cur].field.forEach(c=>{if(c&&!c.mute&&is(c,"dark hero")){let y=Math.random()<.5;(P.q??=[]).push({o:cur,id:c.id,t:y?cur:1-cur,from:["field"],f:Boolean,op:"kara"});msg=y?"Yazı: senin kartın.":"Tura: rakibin kartı."}});render()};
const tick=begin;begin=function(){tick();P[cur].field.forEach(c=>{if(!c||c.mute)return;if(is(c,"planet hero")){c.base??=c.p;c.p+=1500}if(is(c,"patient soul")&&c.seen&&!c.atk){c.base??=c.p;c.p*=2}c.seen=1});render()};
const rise=begin;begin=function(){rise();P.back=(P.back||[]).filter(({o,id})=>{let z=P[o],i=z.grave.findIndex(x=>x.id==id),s=z.field.indexOf(null);if(i<0)return false;if(s<0)return true;z.field[s]=z.grave.splice(i,1)[0];z.field[s].open=true;return false});
P[cur].field.forEach(c=>{if(c?.ironfx){c.fx="iron";c.ironfx=0}});render()};
const hurt=attack;attack=function(t){if(t&&is(t,"planet hero")){sel.atk=true;t.p-=1500;if(t.p<=0)kill(1-cur,t);sel=null;still=-1;return render()}return hurt(t)};
const stop=attack;attack=function(t){if(is(sel,"le foddu brick")||t&&is(t,"le foddu brick")){msg="Le Foddu Brick saldırı işlemez.";return render()}return stop(t)};
const old=begin;begin=function(){old();P[cur].field.forEach((c,i)=>{if(c&&is(c,"le foddu brick")&&(c.age=(c.age||0)+1)>3)P[cur].field[i]=null});render()};
const set0=place;place=function(...a){let c=sel,p=P[cur],h=c&&is(c,"eternity happiness")&&p.hand.find(x=>is(x,"happy"));if(c&&is(c,"eternity happiness")&&!h){msg="Elinde Happy olmalı.";return render()}set0(...a);if(!c||!p.field.includes(c))return;if(h){take(p.hand,h);P[1-cur].hand.push(h);return render()}if(P.some(z=>z.field.some(x=>x&&x!=c&&is(x,"point")))&&p.hand.length)choose(c,p.hand,"gom1")};
OPS.gom1=(x,c)=>{let p=P[cur];p.grave.push(take(p.hand,x));c.used=false};
for(let op of Object.keys(OPS))if(!["ayna","racagir"].includes(op)){let f=OPS[op];OPS[op]=(x,c,ctx)=>{let o=1-cur,q=P?.[o];if(x&&c&&!c.skip&&q?.field.includes(x)){let m=q.hand.find(y=>is(y,"mirror"))||(is(x,"nima dhenix")?x:null);if(m&&q.field.includes(c)|| m&&P[cur].field.includes(c)){return ask(o,c,[m,c],"ayna",false,{op,t:x.id,m:m.id})}}return f(x,c,ctx)}}
OPS.ayna=(y,c,{op,t,m})=>{let o=1-cur,q=P[o],x=find(t);if(y.id!=m){c.skip=1;OPS[op](x,c);c.skip=0;return}if(y===x){let i=q.field.indexOf(x);q.field[i]=null;(q.away??=[]).push(x);msg="Nima Dhenix 1 tur oyundan çıktı."}else{q.grave.push(take(q.hand,y));msg="Mirror efekti yansıttı.";c.skip=1;OPS[op](c,c);c.skip=0}};
OPS.racagir=(x,c,{o})=>{let z=P[o];if(x===c)return;kill(o,x);let i=z.grave.indexOf(c),s=z.field.indexOf(null);if(i>=0&&s>=0){z.grave.splice(i,1);z.field[s]=c;c.open=true}};
const ra=attack;attack=function(t){let q=P[1-cur],h=q.hand.find(x=>is(x,"nima râ"));if(h&&!q.field.some(x=>x&&is(x,"nima râ"))){q.grave.push(take(q.hand,h));sel.atk=true;sel=null;still=-1;msg="Nima Râ elden saldırıyı engelledi.";let l=q.field.filter(Boolean);return l.length?ask(1-cur,h,[...l,h],"racagir",false,{o:1-cur}):render()}return ra(t)};
const die=kill;kill=function(o,c){die(o,c);if(!P[o].grave.includes(c))return;if(c.norm)c.died=1;if(is(c,"virtual world"))P.forEach((z,i)=>z.field.forEach(y=>{if(y&&/virtual/i.test(y.k+" "+y.n))kill(i,y)}))};
const lay2=place;place=function(...a){let c=sel;lay2(...a);if(!c||!P[cur].field.includes(c))return;c.norm=1;if(is(c,"nima dhenix"))P[cur].grave=P[cur].grave.filter(x=>!is(x,"nima dorki polish"))};
const back=begin;begin=function(){back();let z=P[cur];z.field.forEach(c=>{if(c?.temp){c.p-=c.temp;c.temp=0}});z.away=(z.away||[]).filter(x=>{let i=z.field.indexOf(null);if(i<0)return true;z.field[i]=x;return false});render()};
const eq=render;render=function(){P?.forEach?.(z=>{let r=z.field?.find(x=>x&&!x.mute&&is(x,"nima râ"));if(r)z.field.forEach(y=>{if(y&&y!=r&&/nima/i.test(y.n)){y.base??=y.p;y.p=r.p}})});eq()};
for(let op of Object.keys(OPS))if(!["ayna","racagir"].includes(op)){let f=OPS[op];OPS[op]=(x,c,ctx)=>{let foe=x&&c&&P?.[1-cur]?.field.includes(x),r=f(x,c,ctx);if(foe&&is(c,"sweking"))c.mark=x.id;if(foe&&is(x,"baby skeleton")&&P[cur].field.includes(c))kill(cur,c);return r}}
const bite=attack;attack=function(t){let a=sel,o=1-cur,was=t&&is(t,"baby skeleton")&&P[o].field.includes(t),r=bite(t);if(was&&!P[o].field.includes(t)&&P[cur].field.includes(a))kill(cur,a);return r};
const fall=kill;kill=function(o,c){if(is(c,"light ironmoon")&&!c.mute&&P[o].field.some(x=>x&&iron(x)))return;fall(o,c);if(!P[o].grave.includes(c))return;if(c.bonus){c.p-=c.bonus;c.bonus=0}if(c.mark){let id=c.mark;c.mark=0;P.forEach((z,i)=>z.field.forEach(x=>{if(x&&x.id==id)kill(i,x)}))}};
const show=render;render=function(){P?.forEach?.(z=>z.field?.forEach(c=>{if(c&&!c.mute&&is(c,"light ironmoon")){let b=1000*z.hand.length+2000*z.field.filter(x=>x&&iron(x)).length;c.p+=b-(c.bonus||0);c.bonus=b}}));show()};
const grave={"despair warrior":g=>100*g.filter(x=>x.el.includes("Dark")).length,"error sans":g=>300*g.length,"skeleton queen":g=>20*g.filter(x=>/skeleton|fire/i.test(x.el+" "+x.k)).length,"crazy chef":g=>1000*g.reduce((r,x)=>r+x.lv,0),"future warrior lord":g=>100*g.filter(x=>fw(x)).length,"future lord of dragon":g=>500*g.filter(x=>/future/i.test(x.n)).length,"hope warrior":g=>100*g.filter(x=>x.el.includes("Light")).length};
const draw9=render;render=function(){P?.forEach?.(z=>z.field?.forEach(c=>{let f=c&&!c.mute&&grave[c.n.toLowerCase()];if(f){let b=f([...P[0].grave,...P[1].grave]);c.p+=b-(c.bonus||0);c.bonus=b}}));draw9()};
const war=attack;attack=function(t){if(t&&!t.mute&&(is(t,"evil efe")||is(t,"killer whale of darkness"))){sel.atk=true;sel=null;still=-1;msg="Savaşta yok edilemez.";return render()}return war(t)};
const end9=kill;kill=function(o,c){if(!c.mute&&(is(c,"cursed snake")||is(c,"%70 demon")))return;end9(o,c);if(P[o].grave.includes(c)&&is(c,"papy"))P.forEach(z=>z.field.forEach(x=>{if(x&&is(x,"gaster")&&!x.ten){x.ten=1;x.base??=x.p;x.p*=10}}))};
const rules=attack;attack=function(t){let a=sel,o=1-cur,q=P[o],first=q.field.find(x=>x&&!x.mute&&(is(x,"the fish")||is(x,"stop")));
if(first&&t!==first){msg="Önce "+first.n+" kartına saldırmalısın.";return render()}
if(t&&!a.skip){let z=q.field.find(x=>x&&x!=t&&!x.mute&&(is(x,"zarar")||is(x,"hope zarar")));if(z){a.skip=1;return ask(o,a,q.field.filter(Boolean),"yonlendir")}
let d=q.field.find(x=>x&&!x.mute&&is(x,"despair dragon"));if(d&&q.grave.length){a.skip=1;return ask(o,a,[...q.grave,t],"kalkan",false,{t:t.id})}}
a.skip=0;let twice=is(a,"steranza the blue demon"),again=t&&is(a,"hope aiden")&&t.p>a.p&&!a.again;if(twice){a.base??=a.p;a.p*=2}if(again){a.base??=a.p;a.p*=2}
let doom=t&&is(t,"killer of gods illness"),r=rules(t);if(twice)a.p/=2;if(again){a.atk=false;a.again=1}if(doom&&!q.field.includes(t))(P.doom??=[]).push({id:a.id,t:turn+2});return r};
OPS.yonlendir=(x,a)=>{a.used=false;sel=a;attack(x)};
OPS.kalkan=(x,a,{t})=>{a.used=false;let q=P[1-cur];if(x.id==t){sel=a;return attack(x)}q.grave.splice(q.grave.indexOf(x),1);a.atk=true;a.skip=0;msg="Despair Dragon saldırıyı engelledi."};
const due=begin;begin=function(){due();P.forEach(z=>{z.late=(z.late||[]).filter(l=>{if(turn<l.t)return true;z.hand.push(l.x);return false})});P.doom=(P.doom||[]).filter(d=>{if(turn<d.t)return true;P.forEach((z,i)=>z.field.forEach(x=>{if(x&&x.id==d.id)kill(i,x)}));return false});P[cur].field.forEach(c=>{if(c)c.again=0});render()};
const nima3=x=>["nima licent","nima poshly","nima bosh"].some(n=>is(x,n));
const r9=kill;kill=function(o,c){if(!c.mute&&is(c,"rockstar"))return;if(!c.mute&&nima3(c)&&c.shield!==turn&&P[o].field.includes(c)){c.shield=turn;c.open=false;msg=c.n+" kapandı.";return}r9(o,c);if(P[o].grave.includes(c))P.forEach((z,i)=>z.field.forEach(x=>{if(x&&x.bound==c.id)kill(i,x)}))};
const a9=attack;attack=function(t){let a=sel,o=1-cur,q=P[o];
if(a&&P[cur].field.some(x=>x&&is(x,"mystery castle"))){msg="Mystery Castle: saldıramazsın.";return render()}
if(P.some((z,i)=>has(i,"nima bosh"))&&P.struck===turn){msg="Nima Bosh: bu tur yalnız bir saldırı.";return render()}
let w=q.field.find(x=>x&&!x.mute&&is(x,"lovely astral")&&x.turn!==turn);if(w){w.turn=turn;a.atk=true;sel=null;still=-1;msg="Lovely Astral saldırıyı engelledi.";return render()}
if(t&&t.trap){t.trap=0;t.open=true;kill(cur,a);sel=null;still=-1;msg="Tuzak!";check();return render()}
if(t&&is(t,"nima dorki polish")&&/air|fire|dirt|water|dark|ice|light|venom/i.test(a.el)){msg="Bu element ona hasar veremez.";return render()}
P.struck=turn;return a9(t)};
for(let op of["secyok","secsifir","sec"]){let f=OPS[op];OPS[op]=(x,c,ctx)=>{let w=P[1-cur].field.includes(x)&&P[1-cur].field.find(y=>y&&!y.mute&&is(y,"lovely astral")&&y.turn!==turn);if(w){w.turn=turn;msg="Lovely Astral efekti engelledi.";return}return f(x,c,ctx)}}
const p9=place;place=function(...a){let c=sel,p=P[cur],o=1-cur;if(!c)return p9(...a);
if(has(o,"prank hero")&&p.field.filter(x=>!x).length<2){msg="Prank Hero: çağırma alanın dolu.";return render()}
if(has(o,"or not")&&!lucky(cur)&&Math.random()<.5){placed=true;sel=null;msg="Or Not: çağrılamadı.";return render()}
p9(...a);if(!p.field.includes(c))return;
if(has(cur,"mystery castle"))placed=false;
if(is(c,"keycard"))P.forEach((z,i)=>z.field.forEach(x=>{if(x&&x!=c&&x.k=="Item")kill(i,x)}));
if(is(c,"xyz"))["field","grave"].forEach(k=>p[k].forEach((x,i)=>{if(x&&/^(void|minoso|zean)/i.test(x.n))k=="field"?p.field[i]=null:p.grave[i]=null}));p.grave=p.grave.filter(Boolean);
if(is(c,"future warrior lord")){c.sum=0;return choose(c,fwl(p).filter(y=>y!=c),"lrd")}
if(has(o,"luck master")){P.lm=c.id;phase="elsec";msg="Luck Master sahibi element tahmin etsin.";return render()}};
const b9=begin;begin=function(){b9();let p=P[cur],q=P[1-cur],empty=()=>p.field.every(x=>!x);
P.forEach(z=>z.field.forEach(x=>{if(x&&x.shield!=null&&!x.trap)x.open=true}));
p.field.forEach(c=>{if(!c||c.mute)return;if(c.back){c.fx=c.lh>0?"lhero":"";c.back=0;c.used=false}if(is(c,"nima poshly"))q.field.forEach(x=>{if(x){x.base??=x.p;x.p=Math.floor(x.p/10);if(x.p<=0)kill(1-cur,x)}})});
let sf=p.hand.find(x=>is(x,"soul follower"));if(sf&&empty()){take(p.hand,sf);let n=p.hand.length;p.grave.push(...p.hand.splice(0));while(n--&&q.hand.length)q.grave.push(take(q.hand,q.hand[Math.random()*q.hand.length|0]));p.field[0]=sf;sf.open=true}
let l=p.hand.find(x=>is(x,"life")||is(x,"death"));if(l&&(empty()||p.hand.length==1)){P.ld=l.id;P.menu={id:l.id,opts:[["e",l.n+" kullan"],["h","Kullanma"]]};if(S.bot&&cur==1)return secim("e");phase="menu"}render()};
for(let op of Object.keys(OPS))if(!["gel","mezarcagir","racagir","asit","dirilt10","ayna","yonlendir","kalkan"].includes(op)){let f=OPS[op];OPS[op]=(x,c,ctx)=>{let q=P?.[1-cur],k=x&&q?q.grave?.indexOf(x):-1;if(k>=0){q.grave.splice(k,1);P[cur].grave.push(x)}return f(x,c,ctx)}}
const downed=x=>x&&x.down&&/nima (licent|poshly|bosh|rorki)/i.test(x.n);
const n9=attack;attack=function(t){if(downed(t)){sel.atk=true;sel=null;still=-1;msg="Kapalı Nima güçle yok edilemez.";return render()}return n9(t)};
const k9=kill;kill=function(o,c){if(!c.mute&&is(c,"nima rorki")&&!c.down&&P[o].field.includes(c)){c.down=1;c.open=false;return}k9(o,c);if(c.down&&P[o].grave.includes(c))c.down=0;if(c.shield===turn&&P[o].field.includes(c))c.down=1};
const b10=begin;begin=function(){b10();P[cur].field.forEach(c=>{if(c?.down){c.down=0;c.shield=null;c.open=true}});render()};
const pl=place;place=function(...a){let c=sel;pl(...a);let p=P[cur];if(c&&is(c,"nima dorki polish")&&p.field.includes(c)){nimas(c,p).slice(0,5).forEach(x=>{if(p.field.includes(x))kill(cur,x)});render()}};
const paintS=render;render=function(){let l=P?.some?.(z=>z.field?.some(x=>x&&!x.mute&&is(x,"secret hero")))?P.flatMap(z=>z.field.filter(x=>x&&x.open&&!is(x,"secret hero"))):[];l.forEach(x=>x.open=false);try{paintS()}finally{l.forEach(x=>x.open=true)}};
const opening=begin;begin=function(){opening();P[cur].field.forEach(c=>{if(c&&/demon eymen/i.test(c.n)&&(c.boost||0)<2){c.boost=(c.boost||0)+1;c.base??=c.p;c.p*=2}})};

const pickFrom=choose;choose=function(c,items,op,...r){let q=P[1-cur],hid=x=>P[cur].deck.includes(x)||q.deck.includes(x)||q.hand.includes(x),t=(c.t||"").toLocaleLowerCase("tr"),random=/rastgele|bakmadan/.test(t),open=items.filter(x=>!hid(x));
let take9=items.every(x=>P[cur].deck.includes(x))&&!/çek/.test(t)&&/(^|[\s.,])al(ır|ın|abilir|ma)?($|[\s.,])|al eline|ekle/.test(t);
if(items.length&&!take9&&(random||!open.length&&!/istedi|seç|bakıp|gör/.test(t))){c.used=true;OPS[op](items[Math.random()*items.length|0],c);check();return render()}
return pickFrom(c,!take9&&open.length&&!/istedi|seç|bakıp|gör/.test(t)?open:items,op,...r)};

const think=choose;choose=function(c,items,op,...r){if(S.bot&&cur==1&&!P.human&&items.length){
let mine=x=>P[1].field.includes(x)||P[1].hand.includes(x),harm=["secyok","secsifir","iptal","kemir","vyok","sil","bol","calfx","cr","pc","herhangi"].includes(op)||op=="sec"&&!["al","canlandir"].includes(c.pk?.k),help=["iki","xguc","ver","x10","lvlg","kili"].includes(op),cost=["bedel","ye","ye1","kurban","iron1","gom1","ver1","carp","dbedel","ks1","ke1","kayip"].includes(op);
if(harm||help){let l=items.filter(x=>harm?!mine(x):mine(x));if(!l.length){c.used=true;return render()}items=l}else if(cost)items=[[...items].sort((a,b)=>a.p-b.p)[0]]}
return think(c,items,op,...r)};
const simple=botStep;botStep=function(g){if(g===P&&S.bot&&cur==1&&(P.own??cur)==1&&phase=="play"&&P.step==1&&!placed){let p=P[1],again=()=>setTimeout(botStep,900,g);
for(let c of p.hand.filter(x=>x.multi&&!x.tryM).sort((a,b)=>b.p-a.p)){let m=materials(c);if(m&&m.reduce((t,x)=>t+x.p,0)<c.p&&canPlay(c,p)!==null){c.tryM=1;sel=c;multiSummon();return again()}}
for(let c of p.hand.filter(x=>num(x)>=0).sort((a,b)=>b.p-a.p)){let l=p.hand.map((x,i)=>i).filter(i=>p.hand[i]!=c&&num(p.hand[i])>=0).slice(0,8);for(let m=1;m<1<<l.length;m++){let ix=l.filter((v,i)=>m>>i&1),cards=ix.map(i=>p.hand[i]);if(combo(cards,num(c))&&cards.reduce((t,x)=>t+x.p,0)<c.p&&p.field.includes(null)){sel=c;numSummon(...ix);return again()}}}}
return simple(g)};
document.head.insertAdjacentHTML("beforeend",`<style>#fxb{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:60;pointer-events:none;padding:.5em 1.2em;border-radius:99px;background:#111d;color:#fff;font-weight:700;max-width:90vw;text-align:center}</style>`);
let FXI=new Set(),FXG=0,FXM="",FXP=null;
const feel=render;render=function(){feel();if(!P?.[0]?.field)return;let ids=P.flatMap(z=>z.field.filter(Boolean).map(x=>x.id)),dead=P[0].grave.length+P[1].grave.length,fresh=FXP===P;
if(fresh){let calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(ids.some(i=>!FXI.has(i))){tone(330,660,.18,"triangle");tone(495,990,.22,"sine",.08)}
if(dead>FXG){tone(180,50,.35,"sawtooth");if(!calm)document.getElementById("app").animate?.([{transform:"translateX(-8px)"},{transform:"translateX(8px)"},{transform:"translateX(-4px)"},{transform:"none"}],{duration:280})}
if(msg&&msg!=FXM&&/efekt|engelle|yansıt|Tuzak|Second/.test(msg)){let b=document.createElement("div");b.id="fxb";b.textContent=msg;document.getElementById("fxb")?.remove();document.body.append(b);tone(700,1200,.25,"sine");b.animate?.([{opacity:0,scale:.8},{opacity:1,scale:1,offset:.15},{opacity:1,offset:.8},{opacity:0}],{duration:1600}).finished?.then?.(()=>b.remove())}}
FXP=P;FXI=new Set(ids);FXG=dead;FXM=msg};
let FLT={q:"",el:"",lv:""};
const plain9=builder;builder=function(){plain9();let row=$.querySelector(".row");if(!row)return;let list=items(),bar=document.createElement("p"),opt=(v,t,cur)=>`<option value="${v}" ${v===cur?"selected":""}>${t}</option>`,els9=[...new Set(DB.flatMap(d=>String(d.el).split(/\s*,\s*/)))].filter(Boolean).sort();
bar.innerHTML=`<input id="fq" placeholder="Kart ara (ad veya metin)"> <select id="fe">${opt("","Tüm elementler",FLT.el)}${els9.map(e=>opt(e,e,FLT.el)).join("")}</select> <select id="fl">${opt("","Tüm leveller",FLT.lv)}${[...Array(16).keys()].map(i=>opt(""+i,"Lvl "+i,FLT.lv)).join("")}${opt("16","MAX",FLT.lv)}</select> <span id="fn"></span>`;
row.before(bar);let q=bar.querySelector("#fq"),apply=()=>{let n=0;[...row.children].forEach((d,i)=>{let c=DB.find(x=>x.n==base(list[i]));let ok=c&&!banned(c)&&(!FLT.q||(c.n+" "+c.t).toLocaleLowerCase("tr").includes(FLT.q))&&(!FLT.el||String(c.el).includes(FLT.el))&&(FLT.lv===""||Math.min(16,c.lv)==+FLT.lv);d.style.display=ok?"":"none";n+=ok});bar.querySelector("#fn").textContent=n+" kart"};
q.value=FLT.q;q.oninput=()=>{FLT.q=q.value.toLocaleLowerCase("tr");apply()};bar.querySelector("#fe").onchange=e=>{FLT.el=e.target.value;apply()};bar.querySelector("#fl").onchange=e=>{FLT.lv=e.target.value;apply()};apply()};
const elsec0=elsec;elsec=function(e){elsec0(e);if(P.own!=null&&phase=="play")resolve()};
document.head.insertAdjacentHTML("beforeend",`<style>button[onclick="nextStep()"],button[onclick="end()"]{position:fixed;right:max(8px,env(safe-area-inset-right));top:50%;transform:translateY(-50%);z-index:30;max-width:7.5em;box-shadow:0 2px 12px #0008}[onclick^="H("]{touch-action:pan-x}[onclick^="F("]{touch-action:none}#drag9{position:fixed;z-index:99;pointer-events:none;opacity:.85;margin:0}</style>`);
let DR=null,NOCLICK=0;
addEventListener("pointerdown",e=>{let el=e.target.closest?.('[onclick^="H("],[onclick^="F("]');if(el&&e.button==0)DR={el,x:e.clientX,y:e.clientY,a:el.getAttribute("onclick")}});
addEventListener("pointermove",e=>{if(!DR)return;if(!DR.g){if(Math.hypot(e.clientX-DR.x,e.clientY-DR.y)<12)return;let r=DR.el.getBoundingClientRect();DR.g=DR.el.cloneNode(true);DR.g.id="drag9";DR.g.removeAttribute("onclick");DR.g.style.width=r.width+"px";DR.g.style.height=r.height+"px";document.body.append(DR.g)}
DR.g.style.left=e.clientX-DR.g.offsetWidth/2+"px";DR.g.style.top=e.clientY-DR.g.offsetHeight/2+"px"});
addEventListener("pointercancel",()=>{DR?.g?.remove();DR=null});
addEventListener("pointerup",e=>{let d=DR;DR=null;if(!d?.g)return;d.g.remove();NOCLICK=Date.now();let to=document.elementFromPoint(e.clientX,e.clientY)?.closest('[onclick^="F("]')?.getAttribute("onclick");if(!to||to==d.a)return;
let run=a=>{let m=/^([HF])\(([\d,]+)\)/.exec(a);if(m)window[m[1]](...m[2].split(",").map(Number))};sel=null;run(d.a);run(to)});
addEventListener("click",e=>{if(Date.now()-NOCLICK<300){e.stopPropagation();e.preventDefault()}},true);
let seen=new Set();const drawScreen=render;
render=function(){drawScreen();if(!document.querySelectorAll)return;let now=new Set();
document.querySelectorAll("[data-id]").forEach(e=>{let id=+e.dataset.id;now.add(id);if(!seen.has(id))e.classList.add("in");if(P.hit?.includes(id))e.classList.add("hit")});
if(now.size){seen=now;P.hit=null}
if(P.boom){let d=document.createElement("div");d.className="boom";d.textContent="💥 "+P.boom.join(", ");document.body.appendChild(d);setTimeout(()=>d.remove(),1400);P.boom=null}};
function nextStep(){let p=P[cur];if(P.step==1&&!p.field.some(Boolean)&&p.hand.some(c=>((special(c)&&!c.req)||!placed)&&canPlay(c,p))){msg="Sahan boş: önce kart koymalısın.";return render()}P.step++;sel=null;if(phase=="face")phase="play";msg="";render()}
function load(file){file.text().then(s=>{let [head,...rows]=s.replace(/\r/g,"").split("\n").filter(x=>x.trim()).map(x=>x.split("\t").map(v=>v.trim().replace(/[<>]/g,"")));
let col=n=>head.findIndex(h=>h.toLowerCase().startsWith(n));
let I=["name","elem","level","power","special","requi","ban","rarity"].map(col);
if(I.includes(-1))return alertMsg("Başlık satırında eksik sütun var.");
let list=rows.map(r=>{let [n,el,lv,p,t,req,ban,rar]=I.map(i=>r[i]||"");return{n,el,lv:/max/i.test(lv)?16:+lv,p:+p,t,req,ban,k:r[col("kind")],r:rar,fx:r[col("effect")]||""}}).filter(c=>c.n&&!/banned/i.test(c.ban)&&c.lv>=0&&Number.isFinite(c.p));
if(!list.length)return alertMsg("Geçerli (banlı olmayan) kart bulunamadı.");
DB=list;LIST=null;start()})}
function alertMsg(t){msg=t;document.getElementById("log").textContent=t}
let P,cur,turn,placed,sel,phase,msg,still,id=0;
const $=document.getElementById("app");
const HEART={"brave heart":{fx:"engel"},"fear heart":{fx:"fear",multi:"brave heart+dark",req:""},"hollow":{fx:""},"godly monster":{fx:"seal",souls:7}};
const soulShort=(c,p)=>c.souls&&p.grave.filter(soul).length<c.souls;
const soul=c=>/\bsoul\b/i.test(c.t);
const match=(x,r)=>r=="nima"?/nima/i.test(x.n):r=="lovely"?/lovely/i.test(x.n):r.includes("/")?r.split("/").some(v=>match(x,v)):r=="fish3"?x.k=="Fish"&&x.lv>=3:r=="darkfish"?x.k=="Fish"&&x.el.includes("Dark"):r=="ice"?x.el.includes("Ice"):r=="card"?true:r.startsWith("lvl3 ")?x.lv==3&&x.el.toLowerCase().includes(r.slice(5)):r=="hero"?/hero/i.test(x.n):r=="light"?/light/i.test(x.el):r=="future warrior"?fw(x):r=="dark"?/dark/i.test(x.el):is(x,r);
const mk=d=>({...d,...HEART[d.n.toLowerCase()],id:++id,open:true,entries:0,used:false,atk:false});
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function start(){P=[0,1].map((_,who)=>{let mine=(who&&NET?NET.deck:decks()[useOf(who)])||[],own=mine.length==20?mine.map(k=>{let d=DB.find(d=>d.n==base(k));return d&&{...d,look:look(k)}}).filter(Boolean):[];let pool=shuffle(own.length==20?own:LIST?[...LIST]:DB.flatMap(d=>[d,d,d])).slice(0,DECK).map(mk);return{deck:pool,hand:pool.splice(0,MAX_HAND),field:Array(MAX_FIELD).fill(null),grave:[],seal:[]}});P.forEach(p=>[...p.deck,...p.hand].forEach(c=>Object.assign(c,c.look)));cur=0;turn=1;still=0;msg="";begin()}
function begin(){let p=P[cur];placed=false;P.step=1;sel=null;P.sac=null;p.seal=p.seal.filter(x=>{let s=p.field.indexOf(null);if(x.ret>turn||s<0)return true;p.field[s]=x.c;still=-1;return false});p.field.forEach(c=>c&&(c.atk=false,c.hits=0,(c.fx=="lord"||c.fx=="fear")&&(c.used=false)));
if(turn>1&&p.hand.length<99&&p.deck.length){p.hand.push(p.deck.pop())}phase=S.bot||NET?"play":"pass";p.field.forEach(c=>auto(c,/her tur/i));render();if(S.bot&&cur==1)setTimeout(botStep,900,P)}
const count=p=>p.deck.length+p.hand.length+p.field.filter(Boolean).length+p.seal.length;
function kill(o,c){let i=P[o].field.indexOf(c);if(i<0)return;P[o].field[i]=null;(P.boom??=[]).push(c.n);c.open=true;c.used=false;c.dmg=0;c.bonus=0;c.mute=false;c.p=c.base??c.p;c.boost=0;P[o].grave.push(c);still=-1}
function check(){let a=!count(P[0]),b=!count(P[1]);if(a||b){msg=a&&b?"Berabere!":`Oyuncu ${a?2:1} kazandı!`;phase="over";return true}}
function tie(){const k=[p=>p.field.filter(Boolean).length,p=>p.hand.length,p=>p.field.reduce((s,c)=>s+(c?c.lv:0),0),p=>p.field.reduce((s,c)=>s+(c?c.p:0),0)];
for(let f of k){let d=f(P[0])-f(P[1]);if(d)return`6 tur kuralı: Oyuncu ${d>0?1:2} kazandı!`}return"6 tur kuralı: Berabere!"}
function place(slot,open){let p=P[cur],c=sel;if(!c||!p.hand.includes(c)||(p.field[slot]&&p.field[slot]!=P.sac))return render();if(soulShort(c,p)){msg="Mezarında "+c.souls+" soul kartı gerekli.";return render()}if(P.step!=1&&(!special(c)||c.req||P.free)){msg="Normal ve feda ile çağırma yalnızca ilk beklemede yapılır.";return render()}if(c.req){if(!fits(P.sac,c))return;kill(cur,P.sac);P.sac=null}p.hand.splice(p.hand.indexOf(c),1);c.open=open;c.entries++;c.used=false;p.field[slot]=c;if(!special(c)||c.req||P.free)placed=true;sel=null;still=-1;
let luck=P[1-cur].field.find(x=>x&&x.open&&is(x,"luck master"));
if(luck){phase="guess";P.g=c.id}msg="";if(phase!="guess")auto(c,/\(zorunlu\)/i);check();render()}
function guess(el){let c=find(P.g);P.g=null;if(P.own!=null){phase="play";setTimeout(resolve,0)}phase="play";if(el==c.el){kill(cur,c);msg="Tahmin doğru, kart mezara gitti."}else{msg="Tahmin yanlış.";auto(c,/\(zorunlu\)/i)}check();render()}
function attack(t){let a=sel,o=1-cur;if(!val(t,"hedef")&&P[o].field.some(x=>x&&val(x,"hedef"))){msg="Önce hedef zorunluluğu olan karta saldırmalısın.";return render()}a.open=t.open=true;a.hits=(a.hits||0)+1;a.atk=a.hits>=(val(a,"saldiri")||1);sel=null;
P.hit=[a.id,t.id];let dead=[];if(a.p<=t.p&&!is(a,"cursed snake")&&dies(a))dead.push([cur,a]);if(t.p<=a.p&&!is(t,"cursed snake")&&dies(t))dead.push([o,t]);
if(dead.some(x=>x[1]==t)&&val(t,"intikam")&&!dead.some(x=>x[1]==a))dead.push([cur,a]);if(dead.some(x=>x[1]==a)&&val(a,"intikam")&&!dead.some(x=>x[1]==t))dead.push([o,t]);if(is(a,"future of suffer")&&dead.some(x=>x[1]==t))suffer(o);if(is(t,"future of suffer")&&dead.some(x=>x[1]==a))suffer(cur);for(let [w,y,i] of[[a,t,o],[t,a,cur]])if(/^over (despair|hope)/i.test(w.n)&&!w.mute&&dead.some(x=>x[1]==y))P[i].grave.push(...P[i].deck.splice(0,1));dead.forEach(x=>kill(...x));msg=`${a.n} → ${t.n}: ${dead.length?dead.map(x=>x[1].n).join(", ")+" mezara":"kimse yok olmadı"}`;check();render()}
function fedog(toHand){let f=sel;P.forEach((p,o)=>p.field.forEach((c,i)=>{if(!c||c==f||immune(c,f))return;
if(toHand&&p.hand.length<99){p.field[i]=null;c.open=true;c.used=false;c.p=c.base??c.p;p.hand.push(c);still=-1}else kill(o,c)}));f.used=true;sel=null;check();render()}
function discard(a){let p=P[cur];if(a.length!=p.hand.length-7)return;a.forEach(i=>{let c=p.hand.find(x=>x.id==i);if(c)p.grave.push(take(p.hand,c))});phase="play";end(true)}
function end(force){let p=P[cur];if(force!==true&&!p.field.some(Boolean)&&p.hand.some(c=>((special(c)&&!c.req)||!placed)&&canPlay(c,p))){msg="Sahan boş: önce kart koymalısın.";return render()}
if(p.hand.length>7){sel=null;if(S.bot&&cur==1)return discard([...p.hand].sort((a,b)=>a.p-b.p).slice(0,p.hand.length-7).map(x=>x.id));phase="discard";return render()}
still++;if(still>=6){msg=tie();phase="over";return render()}P[cur].lock=false;cur=1-cur;turn++;msg="";begin()}
const BASE={sleeve:"#3b4a63",mat:"transparent"};
const cos=o=>{let x=(NET?NET.cos?.[o]:o==0?S:null)||BASE,q=t=>String(t).replace(/["<>;]/g,"");return{sleeve:q(x.sleeve),mat:q(x.mat)}};
const owner=c=>P?.findIndex(p=>[...p.deck,...p.hand,...p.field,...p.grave,...p.seal.map(e=>e.c)].includes(c));
function els(e){let a=String(e).split(/[\/,+&]/).map(x=>x.trim()).filter(Boolean).slice(0,4),art=(n,cls="")=>NOART.has(n)?"":`<img alt="" class="${cls}" data-art="${n}" src="resimler/${encodeURIComponent(n)}.png">`,d=(bg,t)=>`<span class="el" style="background:${bg}" title="${t}">${t.split(" / ").map((x,i,a)=>art("element-"+x,a.length==2?"h"+i:"")).join("")}</span>`;return a.length==2?d(`linear-gradient(135deg,${elColor(a[0])} 48%,#000 48% 52%,${elColor(a[1])} 52%)`,a.join(" / ")):a.map(x=>d(elColor(x),x)).join("")}
function card(c,hide,fn,x=""){if(!c)return`<button class="c e" onclick="${fn}"></button>`;
let shut=!hide&&!c.open&&P?.some(p=>p.field.includes(c));
return`<button class="c ${x} ${sel==c?"sel":""} ${hide?"back":(c.art||"")+" f"+c.f+" t"+c.tx+(shut?" shut":"")}" data-id="${c.id}" data-n="${hide?"":c.n}" onclick="${fn}" aria-label="${hide?"Kapalı kart":c.n}" style="${hide||shut?"--sl:"+cos(Math.max(0,owner(c)??0)).sleeve:""}">${hide?"":`<span class="art">${NOART.has(artName(c.n))?"":`<img alt="" data-art="${artName(c.n)}" src="resimler/${encodeURIComponent(artName(c.n))}.png">`}<span class="lv">${c.lv>15?"MAX":c.lv}</span><span class="side"><span class="els">${els(c.el)}</span><span class="kd">${c.k||""}${c.k&&!NOART.has("kind-"+c.k)?`<img alt="" data-art="kind-${c.k}" src="resimler/${encodeURIComponent("kind-"+c.k)}.png">`:""}</span></span><span class="pw">${c.p}</span></span><span class="bt"><b>${c.n}</b>${special(c)?"<i>Special: 2. giriş</i>":""}${c.req?`<i>Req: ${c.req}</i>`:""}</span>`}</button>`}
const elColor=e=>({fire:"#e2512f",water:"#2b84d6",electric:"#d6a400",venom:"#6c9f1f",dark:"#7a43c4",light:"#c9a86a",unknown:"#6b7394"})[String(e).toLowerCase()]||`hsl(${[...String(e)].reduce((a,c)=>a*31+c.charCodeAt(0),7)%360} 55% 45%)`;
function H(i){if(phase=="face")phase="play";let c=P[cur].hand[i];sel=c;P.sac=null;render()}
function F(o,i){if(phase=="face")phase="play";let c=P[o].field[i];if(o==cur){if((!c||c==P.sac)&&sel&&P[cur].hand.includes(sel)&&((special(sel)&&!sel.req)||!placed)&&num(sel)<0&&!sel.multi&&(!sel.req||fits(P.sac,sel))){phase="face";P.slot=i}else if(c)sel=c}
else if(c&&sel&&P[cur].field.includes(sel)&&turn>1&&P.step==2&&!sel.atk)return tryAttack(c);render()}
const btn=(t,f)=>`<button class="b" onclick="${f}">${t}</button>`;
function render(){bonus();if(phase=="over"&&!P.paid&&!msg.includes("Berabere")&&!(S.bot&&msg.includes("Oyuncu 2"))){P.paid=true;S.coin+=100;save()}
if(phase=="pass"){$.innerHTML=`<h2>Sıra Oyuncu ${cur+1}'de</h2><p>Cihazı ona ver.</p>${btn("Hazırım","phase='play';render()")}${btn("Deste kur","builder()")+btn("Rakip: "+(S.bot?"bot":"insan"),"S.bot=!S.bot;save();start()")+btn("Mağaza","menu()")}<p>${btn("Online: oda kur","host()")} <input id="code" placeholder="Oda kodu" size="8">${btn("Odaya katıl","join()")}</p><p>Kart listeni yükle (TSV): <input type="file" accept=".tsv,.txt" onchange="load(this.files[0])"></p><p id="log"></p>`;return}
if(phase=="guess"&&S.bot&&cur==0){let e=DB.map(d=>d.el);return guess(e[Math.random()*e.length|0])}
if(S.bot&&cur==1&&phase=="play"){$.innerHTML=`<h2>Bot oynuyor</h2><div class="row">${P[1].field.map(c=>card(c,c&&!c.open,"")).join("")}</div><hr><div class="row">${P[0].field.map(c=>card(c,false,"")).join("")}</div><p>${msg}</p>`;return}

let v=NET?NET.me:cur,me=P[v],op=P[1-v],h=`<div>Rakip: el ${op.hand.length}</div>${piles(1-v)}<div class="row hand">${op.hand.map(c=>card(c,true,"")).join("")}</div><div class="row" style="background:${cos(1-v).mat}">${op.field.map((c,i)=>card(c,c&&!c.open,`F(${1-v},${i})`)).join("")}</div><hr><div class="row" style="background:${cos(v).mat}">${me.field.map((c,i)=>card(c,false,`F(${v},${i})`)).join("")}</div><div>Oyuncu ${v+1}, tur ${turn}</div>${piles(v)}<div class="row">${me.hand.map((c,i)=>card(c,waiting()!=cur&&!NET,`H(${i})`)).join("")}</div><p>${sel?`<b>${sel.n}:</b> ${sel.t}`:""} ${msg}</p>`;
if(phase=="face")h+=btn("Açık koy",`phase='play';place(P.slot,true)`)+btn("Kapalı koy",`phase='play';place(P.slot,false)`);
else if(phase=="guess")h+=`<p>Oyuncu ${2-cur}: koyulan kartın elementi ne? (Ekrana bakan yalnız sen ol.)</p>`+[...new Set(DB.map(d=>d.el))].map(e=>btn(e,`guess('${e}')`)).join("");
else if(phase=="elsec")h+=`<p>Bir element seç:</p>`+[...new Set(DB.flatMap(d=>d.el.split(", ")))].map(e=>btn(e,`elsec('${e}')`)).join("");
else if(phase=="menu")h+=`<p>Seç:</p>`+P.menu.opts.map(([v,t])=>btn(t,`secim('${v}')`)).join("");
else if(phase=="over")h+=btn("Yeni oyun","start()");
else{
if(sel&&active(sel)&&me.field.includes(sel)&&sel.open&&!sel.used)h+=btn("Efekti kullan","useAsk()");
if(sel&&is(sel,"fedog")&&me.field.includes(sel)&&sel.open&&!sel.used)h+=btn("Sahayı yok et","fedog(false)")+btn("Ele döndür","fedog(true)");h=`<div class="ph">${["Çekme","İlk bekleme","Saldırı","Son bekleme","Bitiş"].map((n,i)=>`<span class="${i==P.step?"on":""}">${n}</span>`).join("")}</div>`+h;h+=P.step<3?btn(P.step==1?"Saldırıya geç":"Son beklemeye geç","nextStep()"):btn("Turu bitir","end()")+btn("Menü","phase='pass';render()")}
if(phase=="guess")h=h.replace(/<div class="row">(?![\s\S]*<div class="row">)[\s\S]*?<\/div><p>/,"<p>");
$.innerHTML=h}
function roll(t){let r=Math.random()*100;for(let [n,w] of t){if((r-=w)<0)return n}return t[0][0]}
let S={coin:300,col:{},own:[],sleeve:"#3b4a63",mat:"transparent"};
try{S={...S,...JSON.parse(localStorage.getItem("tcg")||"{}")}}catch(e){}
let save=()=>{try{localStorage.setItem("tcg",JSON.stringify(S))}catch(e){}};
const SHOP=[["sleeve","Kırmızı sleeve","#a52a3a",200],["sleeve","Mor sleeve","#6b3fa0",200],["mat","Yeşil board mat","rgba(30,140,80,.25)",300],["mat","Mavi board mat","rgba(40,100,200,.25)",300]];
function shop(i){let [type,name,val,price]=SHOP[i];if(!S.own.includes(name)){if(S.coin<price)return menu("Jeton yetmiyor.");S.coin-=price;S.own.push(name)}S[type]=val;save();menu(name+" kullanılıyor.")}
const packed=n=>Object.entries(S.col).reduce((a,[k,q])=>a+(k.split(" / ")[0]==n?q:0),0);
const names=()=>[...new Set(DB.map(d=>d.n))];
const inDeck=n=>myDeck().filter(x=>x==n).length;
const owned=n=>(NEW.some(d=>d.n==n)?3:0)+START.filter(d=>d.n==n).length+(S.col[n]||0);
function builder(){S.use??=[-1,-1];let d=myDeck();$.innerHTML=`<h2>Deste kur: ${d.length}/20</h2><p>${decks().map((x,i)=>btn((i==(S.ed||0)?"✓ ":"")+"Deste "+(i+1),`S.ed=${i};save();builder()`)).join("")}${btn("Yeni deste","S.ed=decks().push([])-1;save();builder()")}</p><p>Aynı karttan en fazla 3. Başlangıç destesi değişmez.</p>`+`<div class="row">`+items().map((k,i)=>{let n=base(k);return`<div>${card({...DB.find(x=>x.n==n),id:"d"+i,open:true,...look(k)},false,"")}<div>${inDeck(k)} / ${Math.min(3,have(k))}</div><div>${k==n?"":k.slice(n.length+3)}</div>${btn("−",`edit(${i},-1)`)}${btn("+",`edit(${i},1)`)}</div>`}).join("")+`</div><p>${[0].map(i=>btn(`Oyunda kullanılan: ${useOf(i)<0?"başlangıç destesi":"Deste "+(useOf(i)+1)}`,`cycle(${i})`)).join("")}</p><p>Özel deste 20 kart olunca, yeni oyunda kullanılır.</p>`+btn("Başlangıç destesini kopyala","setDeck(START.map(d=>d.n))")+btn("Boşalt","setDeck([])")+btn("Yeni oyun başlat","start()")+btn("Geri","render()")}
const base=k=>k.split(" / ")[0];
function look(k){let o={art:"",tx:"",f:""};k.split(" / ").slice(1).forEach(p=>{if(p.endsWith(" çerçeve"))o.f=p.slice(0,-8);else if(p=="Holographic"||(p=="Gold"&&!o.art))o.art=p;else o.tx=p});return o}
const have=k=>k==base(k)?owned(k):S.col[k]||0;
const items=()=>[...Object.keys(S.col).filter(k=>k!=base(k)&&DB.some(d=>d.n==base(k))),...names().filter(n=>owned(n))];
const canAdd=k=>myDeck().length<20&&inDeck(k)<Math.min(3,have(k))&&myDeck().filter(x=>base(x)==base(k)).length<(DB.find(d=>d.n==base(k))?.max||3);
function edit(i,step){let k=items()[i],d=[...myDeck()];if(step>0){if(canAdd(k))d.push(k)}else{let j=d.indexOf(k);if(j>=0)d.splice(j,1)}setDeck(d)}
const decks=()=>S.decks??=[S.deck||[]];
const myDeck=()=>decks()[S.ed||0]||[];
const setDeck=d=>{decks()[S.ed||0]=d;save();builder()};
const useOf=i=>typeof S.use?.[i]=="number"?S.use[i]:-1;
function cycle(i){S.use??=[-1,-1];let v=useOf(i)+1;S.use[i]=v>=decks().length?-1:v;save();builder()}
function botStep(g){if(g!==P||!S.bot||(P.own??cur)!=1||phase=="over")return;const next=()=>setTimeout(botStep,900,g);if(phase!="play")return next();let p=P[1],foe=P[0].field.filter(Boolean);
if(P.step==1&&(!placed||p.hand.some(x=>special(x)&&!x.req))){let slot=p.field.indexOf(null),c=p.hand.filter(x=>num(x)<0&&((special(x)&&!x.req)||!placed)&&canPlay(x,p)).sort((a,b)=>b.p-a.p)[0];if(c&&slot>=0){if(c.req){P.sac=p.field.filter(x=>fits(x,c)).sort((a,b)=>a.p-b.p)[0];slot=p.field.indexOf(P.sac)}sel=c;place(slot,true);return next()}}
let mineN=p.field.filter(Boolean).length,e=p.field.find(x=>x&&x.open&&!x.used&&!x.mute&&x.tried!=turn&&!val(x,"engel")&&active(x)&&(active(x)!="only"||foe.length>=mineN)&&(active(x)!="takas"||foe.some(y=>y.p>x.p)));
if(e){e.tried=turn;sel=e;useAsk();return next()}
P.step=2;
if(turn>1&&!p.lock){let taunt=foe.filter(x=>val(x,"hedef")),list=taunt.length?taunt:foe;for(let a of p.field){if(!a||a.atk)continue;let t=list.filter(x=>x.open?x.p<a.p:a.p>=3000).sort((x,y)=>y.p-x.p)[0];if(t){sel=a;tryAttack(t);return next()}}}
sel=null;end(true)}
function menu(m=""){let col=Object.entries(S.col);$.innerHTML=`<h2>Mağaza (${S.coin} jeton)</h2><p>${m}</p>`+btn("Paket al: 100","pack()")+SHOP.map((s,i)=>btn(s[1]+": "+(S.own.includes(s[1])?"kullan":s[3]),`shop(${i})`)).join("")+`<h3>Koleksiyon</h3><p>${col.map(([n,q])=>n+" ×"+q).join("<br>")||"Henüz kart yok. Bir paket al."}</p>`+btn("Oyuna dön","render()")}
function pack(){let cost=PACKS[PK][1];if(S.coin<cost)return menu("Jeton yetmiyor. Maç kazanınca 100 jeton gelir.");S.coin-=cost;let h="<h2>Paket</h2><div class='row'>";for(let i=0;i<5;i++){let r=roll([["Common",50],["UnCommon",30],["Rare",14],["SuperRare",5],["UltraRare",1]]),src=packPool(),l=src.filter(d=>String(d.r).replace(/\s/g,"").toLowerCase()==r.toLowerCase());if(!l.length){if(DB.some(d=>/^(common|uncommon|rare|superrare|ultrarare)$/i.test(String(d.r).replace(/\s/g,"")))){i--;continue}l=src}
let c=mk(l[Math.random()*l.length|0]);c.art=roll([["",88],["Gold",10],["Holographic",2]]);c.tx=roll([["",80],["Iron",10],["Gold",8],["prism",2]]);c.f=roll([["",80],["Gold",13],["prism",5],["Holographic",2]]);
let key=[c.n,c.art,c.tx,c.f&&c.f+" çerçeve"].filter(Boolean).join(" / ");S.col[key]=(S.col[key]||0)+1;h+=card(c,false,"")}save();$.innerHTML=h+"</div>"+btn("Bir paket daha","pack()")+btn("Mağazaya dön","menu()")}
function snapshot(){return JSON.stringify({v:1,players:[...P],cur,turn,placed,phase:phase=="face"?"play":phase,msg,still,id,pick:P.pick||null,react:P.r||null,guess:P.g??null,paid:!!P.paid,step:P.step,free:P.free,chain:P.chain,own:P.own,fx:P.fx,log:P.log})}
function restore(json){let d=JSON.parse(json);P=d.players;({cur,turn,placed,phase,msg,still,id}=d);P.pick=d.pick;P.r=d.react;P.g=d.guess;P.paid=d.paid;P.step=d.step;P.free=d.free;P.chain=d.chain;P.own=d.own;P.fx=d.fx;P.log=d.log;sel=null;P.sac=null;render();if(S.bot&&cur==1&&phase!="over")setTimeout(botStep,900,P)}
const waiting=()=>phase=="pick"?P.pick.who??cur:phase=="react"?1-P.chain.at(-1).who:phase=="guess"?1-cur:cur;
let NET=null;
const ACTS=["place","numSummon","multiSummon","useAsk","fedog","tryAttack","nextStep","end","picked","secim","elsec","answer","guess","cancel","discard"];
function cancel(){P.pick=null;phase="play";if(P.own!=null)return resolve();render()}
const secret=c=>({id:c.id,n:"?",el:"?",k:"",lv:0,p:0,t:"",open:false});
function view(who){let d=JSON.parse(snapshot()),me=d.players[who],op=d.players[1-who];
op.hand=op.hand.map(secret);op.deck=op.deck.map(secret);op.seal.forEach(e=>e.c=secret(e.c));
op.field=op.field.map(c=>c&&(!c.open||(phase=="guess"&&c.id==d.guess))?secret(c):c);
shuffle(me.deck);me.deck.sort((a,b)=>a.id-b.id);
if(waiting()!=who){d.pick=null;d.react=null}
if(d.pick?.op.startsWith("nothing"))op.hand=P[1-who].hand;
if(cur!=who&&d.msg.startsWith("Rakibin eli"))d.msg="";
return d}
function push(){if(!NET.conn?.open)return;let d=view(1),key=JSON.stringify(d);if(key==NET.last)return;NET.last=key;NET.conn.send({cos:NET.cos,state:key,els:[...new Set(DB.map(x=>x.el))]})}
function watch(){let me=P[NET.me],op=P[1-NET.me],m=cur!=NET.me&&msg.startsWith("Rakibin eli")?"":msg,row=(a,h)=>`<div class="row">${a.map(c=>card(c,h&&c&&!c.open,"")).join("")}</div>`;
if(phase=="over"&&!P.paid&&m.includes(`Oyuncu ${NET.me+1} kazandı`)){P.paid=true;S.coin+=100;save()}
$.innerHTML=`<h2>${phase=="over"?"Oyun bitti":"Rakip oynuyor"} (sen Oyuncu ${NET.me+1})</h2><div>Rakip: el ${op.hand.length}, deste ${op.deck.length}, mezar ${op.grave.length}</div>${row(op.hand.map(c=>({...c,open:false})),true)}${piles(1-NET.me)}${row(op.field,true)}<hr>${row(me.field)}<div>Deste ${me.deck.length}, mezar ${me.grave.length}</div>${row(me.hand)}${piles(NET.me)}<p>${m}</p>`+(phase=="over"&&NET.me==0?btn("Yeni oyun","start()"):"")}
const local=render;
render=function(){if(!NET||!NET.ready)return local();if(phase=="pass")phase="play";if(NET.me==0)push();if(phase!="over"&&waiting()==NET.me)return local();watch()};
const status=t=>{$.innerHTML=`<h2>Online</h2><p>${t}</p>`+btn("Vazgeç","location.reload()")};
function wire(peer){peer.on("error",e=>status("Bağlantı hatası: "+e.type));return peer}
function lost(){status("Bağlantı koptu. Sayfayı yenileyip yeni oda kur.")}
function host(){if(!window.Peer)return status("Bağlantı kütüphanesi yüklenemedi. İnterneti kontrol et.");let code=Math.random().toString(36).slice(2,7);NET={me:0};status("Oda açılıyor…");
let peer=wire(new Peer("tcg-oyun-"+code));peer.on("open",()=>status(`Oda kodu: <b>${code}</b><br>Rakibin bu kodu yazıp katılsın.`));
peer.on("connection",c=>{if(NET.conn)return c.close();NET.conn=c;c.on("close",lost);c.on("data",m=>{
if(m.join){NET.deck=m.join;NET.cos=[{sleeve:S.sleeve,mat:S.mat,name:S.name},m.cos];NET.ready=true;S.bot=false;start();return}
if(!NET.ready||waiting()!=1||phase=="over"||!ACTS.includes(m.f))return;
sel=find(m.sel)||null;P.sac=find(m.sac)||null;if(m.f!="cancel"&&phase=="face")phase="play";
window[m.f](...(m.f=="tryAttack"?[find(m.a[0])]:m.a));sel=null;P.sac=null;render()})})}
function join(){let code=document.getElementById("code").value.trim().toLowerCase();if(!code)return;if(!window.Peer)return status("Bağlantı kütüphanesi yüklenemedi. İnterneti kontrol et.");status("Bağlanılıyor…");
let peer=wire(new Peer());peer.on("open",()=>{let c=peer.connect("tcg-oyun-"+code,{reliable:true});NET={me:1,conn:c,deck:null};S.bot=false;
c.on("open",()=>c.send({cos:{sleeve:S.sleeve,mat:S.mat,name:S.name},join:decks()[useOf(1)>=0?useOf(1):useOf(0)]||[]}));c.on("close",lost);
c.on("data",m=>{NET.cos=m.cos;DB=m.els.map(el=>({el}));NET.ready=true;restore(m.state)});
ACTS.forEach(f=>window[f]=(...a)=>{c.send({f,a:f=="tryAttack"?[a[0].id]:a,sel:sel?.id,sac:P.sac?.id});sel=null;P.sac=null})})}
let INS=null,MARK=[],KEY="";
function piles(o){return`<div>${btn(`Mezar (${P[o].grave.length})`,`pile(${o},'grave')`)}${btn(`Deste (${P[o].deck.length})`,`pile(${o},'deck')`)}</div>`}
const panel=(id,h)=>document.getElementById(id).innerHTML=h;
function pile(o,z){let own=o==(NET?NET.me:cur),a=[...P[o][z]];if(z=="deck")a.sort((x,y)=>x.n.localeCompare(y.n));
panel("view",btn("Kapat",`panel('view','')`)+`<div class="row">${a.map(c=>card(c,z=="deck"&&!own,"")).join("")}</div>`)}
document.addEventListener("click",e=>{let el=e.target.closest?.(".c[data-id]");if(!el||el.closest("#info"))return;let id=el.dataset.id,again=INS===id;INS=id;
let d=DB.find(x=>x.n==el.dataset.n),b=el.cloneNode(true);b.removeAttribute("onclick");b.classList.remove("sel","ok","on");
panel("info",b.outerHTML+`<p>${d?`<b>${d.n}</b><br>${d.el} ${d.k||""}<br>${d.t||""}`:"Kapalı kart"}${el._go?"<br>Seçmek için karta tekrar bas.":""}</p>`+btn("Kapat","INS=null;panel('info','')"));
if(el._go&&again){INS=null;panel("info","");el._go()}},true);
function deco(){if(!P||phase=="pass"||!$.querySelector(".row"))return;if(NET&&waiting()!=NET.me)return;
let key=phase+cur+turn+(sel?.id??"");if(key!=KEY){KEY=key;MARK=[];panel("view","")}
const at=id=>$.querySelector(`.c[data-id="${id}"]`),mark=(el,fn)=>{el.classList.add("ok");el.removeAttribute("onclick");el._go=fn};
const lock=()=>{$.querySelectorAll("button.b").forEach(x=>{if(!/^pile/.test(x.getAttribute("onclick")))x.remove()});$.querySelectorAll(".c").forEach(x=>x.removeAttribute("onclick"))};
const add=h=>$.insertAdjacentHTML("beforeend",h),p=P[cur];
if(phase=="pick"){lock();let q=P.pick,rest=[];q.items.forEach((id,i)=>{let el=at(id);el&&!q.blind?mark(el,()=>picked(i)):rest.push([id,i])});
add(`<h3>${find(q.c).n}: ${q.who!=null?"Oyuncu "+(q.who+1)+", ":""}bir kart seç</h3>`+(q.who==null?btn("İptal","cancel()"):""));
if(rest.length){panel("view",`<h3>${find(q.c).n}: kart seç</h3>`+(q.who==null?btn("İptal","panel('view','');cancel()"):"")+`<div class="row">${rest.map(([id])=>card(find(id),q.blind,"")).join("")}</div>`);
rest.forEach(([id,i])=>mark(document.querySelector(`#view .c[data-id="${id}"]`),()=>{panel("view","");picked(i)}))}else panel("view","")}
else if(phase=="react"){lock();add(`<h3>Zincir ${P.chain.length}: ${P.r.what}. Oyuncu ${waiting()+1}, karşılık verecek misin?</h3>`+P.r.list.map((x,i)=>btn(x.label,`answer(${i})`)).join("")+btn("Geç","answer(-1)"))}
else if(phase=="discard"){lock();let n=p.hand.length-7;p.hand.forEach(c=>{let el=at(c.id);mark(el,()=>{MARK=MARK.includes(c.id)?MARK.filter(x=>x!=c.id):[...MARK,c.id].slice(-n);render()});if(MARK.includes(c.id))el.classList.add("on")});
add(`<h3>Elden ${n} kart at (${MARK.length}/${n})</h3>`);if(MARK.length==n)add(btn("Onayla","discard(MARK)"))}
else if(phase=="play"&&sel&&p.hand.includes(sel)){
if(sel.req)p.field.forEach(c=>{if(c&&c!=P.sac&&fits(c,sel))mark(at(c.id),()=>{P.sac=c;render()})});
if(num(sel)>=0){p.hand.forEach(c=>{if(c==sel||num(c)<0)return;let el=at(c.id);mark(el,()=>{MARK=MARK.includes(c.id)?MARK.filter(x=>x!=c.id):[...MARK,c.id];render()});if(MARK.includes(c.id))el.classList.add("on")});
let ix=MARK.map(id=>p.hand.findIndex(c=>c.id==id)).filter(i=>i>=0);if(combo(ix.map(i=>p.hand[i]),num(sel)))add(btn("Onayla",`numSummon(${ix})`))}
if(sel.multi&&!placed&&P.step==1){pool(sel).forEach(c=>{let el=at(c.id);mark(el,()=>{MARK=MARK.includes(c.id)?MARK.filter(x=>x!=c.id):[...MARK,c.id];render()});if(MARK.includes(c.id))el.classList.add("on")});
add(`<p>Feda edilecek malzemeleri seç.</p>`);if(MARK.length&&valid(sel,MARK.map(find)))add(btn("Onayla","multiSummon(MARK)"))}
if(sel.req)add(`<p>${P.sac?"Şimdi bir yuvaya dokun.":"Feda edilecek parlayan karta iki kez bas."}</p>`);
add(btn("İptal","sel=null;P.sac=null;render()"))}}
const shown=render;render=function(){shown();if(phase!="pick")panel("view","");deco()};
const fight=attack;attack=function(t){let a=sel,pair=[[a,t,a.p,t.p],[t,a,t.p,a.p]];fight(t);
for(let [x,y,,yp] of pair)if(is(x,"fear heart")&&P.some(p=>p.field.includes(x))&&P.some(p=>p.grave.includes(y))){x.base??=x.p;x.p+=yp}};
function souls(){if(!P||phase=="over"||(NET&&NET.me==1))return;let fresh=false,hit=false;
P.forEach(p=>{[...p.deck,...p.hand,...p.field.filter(Boolean)].forEach(c=>c.gs=0);p.grave.forEach(c=>{if(soul(c)&&!c.gs){c.gs=1;fresh=true}})});
if(!fresh)return;P.forEach((p,o)=>{let h=p.hand.find(c=>is(c,"hollow")&&!c.done),slot=p.field.indexOf(null);if(!h||slot<0)return;take(p.hand,h);p.field[slot]=h;h.open=true;h.done=true;hit=true;
let q=P[1-o];for(let n=p.grave.filter(soul).length;n>0;n--){let a=q.hand.length?q.hand:q.deck;if(a.length)q.grave.push(a.splice(a==q.hand?Math.random()*a.length|0:a.length-1,1)[0])}msg="Hollow sahaya geldi."});
if(hit){check();souls()}}
const drawn=render;render=function(){souls();drawn()};
const NOART=new Set();
document.addEventListener("error",e=>{let n=e.target.dataset?.art;if(n){NOART.add(n);e.target.remove()}},true);
let QUERY="";
function sift(){$.querySelectorAll(".row>div").forEach(t=>{let n=t.querySelector(".c")?.dataset.n,d=DB.find(x=>x.n==n);t.hidden=!!d&&!`${d.n} ${d.el} ${d.k} ${d.t}`.toLocaleLowerCase("tr").includes(QUERY.toLocaleLowerCase("tr"))})}
new MutationObserver(()=>{let h=$.querySelector("h2");if(!h?.textContent.startsWith("Deste kur")||document.getElementById("find"))return;
let count={};myDeck().forEach(n=>count[n]=(count[n]||0)+1);
h.insertAdjacentHTML("afterend",`<p>${Object.entries(count).map(([n,q])=>n+" ×"+q).join(", ")||"Deste boş."}</p><input id="find" placeholder="Ara: ad, element, tür, efekt">`);
let box=document.getElementById("find");box.value=QUERY;box.oninput=()=>{QUERY=box.value;sift()};sift()}).observe($,{childList:true});
const still_render=render;render=function(){let old=new Map([...$.querySelectorAll(".c[data-id]")].map(e=>[e.dataset.id,e.getBoundingClientRect()]));still_render();lay();
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
$.querySelectorAll(".c[data-id]").forEach(e=>{let a=old.get(e.dataset.id);if(!a)return;let b=e.getBoundingClientRect(),x=a.left-b.left,y=a.top-b.top;if(Math.abs(x)+Math.abs(y)>8)e.animate([{transform:`translate(${x}px,${y}px)`,zIndex:5},{transform:"none",zIndex:5}],{duration:350,easing:"ease-out"})})};
const hitting=attack;attack=function(t){P.fx={a:sel.id,t:t.id,n:Date.now()+Math.random()};hitting(t)};
let SEEN=0,TURN="";
function ghost(x,frames,o){let g=x.el.cloneNode(true);g.removeAttribute("onclick");g.removeAttribute("data-id");g.classList.add("ghost");g.classList.remove("sel","ok","on");
Object.assign(g.style,{left:x.r.left+"px",top:x.r.top+"px",width:x.r.width+"px",height:x.r.height+"px"});document.body.append(g);g.animate(frames,o).onfinish=()=>g.remove()}
const animated=render;render=function(){let old=new Map([...$.querySelectorAll(".c[data-id]")].map(el=>[+el.dataset.id,{el,r:el.getBoundingClientRect()}]));animated();
if(!P||phase=="pass"||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
let wait=0,f=P.fx;if(f&&f.n!=SEEN){SEEN=f.n;let a=old.get(f.a),t=old.get(f.t);if(a&&t){wait=450;let x=t.r.left-a.r.left,y=t.r.top-a.r.top;
ghost(a,[{transform:"none"},{transform:"scale(1.15)",offset:.25},{transform:`translate(${x}px,${y}px) scale(1.1)`,offset:.65},{transform:"none"}],{duration:450,easing:"ease-in"});
ghost(t,[{transform:"none"},{transform:"none",offset:.6},{transform:"translateX(-9px)",filter:"brightness(2)",offset:.7},{transform:"translateX(9px)",offset:.82},{transform:"none"}],{duration:450})}}
old.forEach((x,id)=>{if(P.some(p=>p.grave.some(c=>c.id===id))&&!$.querySelector(`.c[data-id="${id}"]`))ghost(x,[{opacity:1,transform:"none"},{opacity:1,filter:"sepia(1) hue-rotate(-50deg) saturate(5)",transform:"scale(1.15)",offset:.3},{opacity:0,transform:"translateY(40px) scale(.2) rotate(25deg)"}],{duration:650,delay:wait,fill:"backwards"})});
let now=cur+":"+turn;if(now!=TURN&&P.own==null&&$.querySelector(".row")){TURN=now;document.getElementById("turn")?.remove();
let d=document.createElement("div");d.id="turn";d.textContent=NET?(cur==NET.me?"Senin turun":"Rakibin turu"):"Oyuncu "+(cur+1)+" turu";document.body.append(d);setTimeout(()=>d.remove(),1100)}};
function lay(){let rows=[...$.querySelectorAll(":scope>.row")];$.classList.toggle("table",rows.length>=3);if(rows.length<3)return;
let [foe,theirs,mine,hand]=rows,stacks=[...$.querySelectorAll(":scope>div")].filter(d=>d.querySelector('button[onclick^="pile"]'));
[[foe,true],[hand,false]].forEach(([row,small])=>{if(!row)return;row.classList.add("fan");row.classList.toggle("foe",small);let n=row.children.length;
[...row.children].forEach((c,i)=>{let d=i-(n-1)/2,step=Math.min(5,30/Math.max(n,1));c.style.setProperty("--r",(small?-d:d)*step+"deg");c.style.setProperty("--y",(small?-1:1)*d*d*1.5+"px")})});
[theirs,mine].forEach((row,i)=>{let lane=document.createElement("div");lane.className="lane";lane.style.background=row.style.background;row.style.background="";row.before(lane);lane.append(row);if(stacks[i]){stacks[i].className="piles";lane.append(stacks[i])}})}
let AC=null,HEARD={fx:0,grave:0,field:"",turn:""};
document.addEventListener("pointerdown",()=>{AC??=new (window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume()});
function tone(f,to,len,type,at=0,vol=.12){if(!AC||S.mute)return;let t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len)}
function sounds(){if(!P||phase=="pass")return;let grave=P[0].grave.length+P[1].grave.length,field=P.flatMap(p=>p.field.filter(Boolean).map(c=>c.id)),turnNow=cur+":"+turn,old=HEARD.field.split(",");
if(P.fx&&P.fx.n!=HEARD.fx){HEARD.fx=P.fx.n;tone(180,60,.18,"sawtooth",.28,.2)}
if(field.some(id=>!old.includes(String(id))))tone(330,660,.14,"triangle");
if(grave>HEARD.grave)tone(260,50,.4,"square",.4,.08);
if(turnNow!=HEARD.turn){tone(520,520,.12,"sine");tone(780,780,.18,"sine",.12)}
HEARD={fx:HEARD.fx,grave,field:field.join(),turn:turnNow}}
const mute=document.createElement("button");mute.className="b";mute.id="mute";const label=()=>mute.textContent=S.mute?"Ses: kapalı":"Ses: açık";
mute.onclick=()=>{S.mute=!S.mute;save();label()};document.body.append(mute);
const silent=render;render=function(){silent();label();sounds()};
const home=h=>document.getElementById("home").innerHTML=h;
function mainMenu(){home(`<h1>Nomiris</h1><div class="menu">${NET?btn("Oyuna dön","home('')")+btn("Online oyundan çık","location.reload()"):(S.bot?btn("Devam et","home('')"):"")+btn("Bota karşı yeni oyun","play(true)")+btn("Online: oda kur","home('');host()")+`<input id="code" placeholder="Oda kodu">`+btn("Odaya katıl","join();home('')")+btn("Deste kur","home('');builder()")+btn("Mağaza","home('');menu()")}${btn("Nasıl oynanır","howTo()")}${btn("Müzik aç / kapat","S.music=S.music===false;save()")}</div>`)}
function play(bot){S.bot=bot;save();home("");start()}
function howTo(){home(`<div class="how"><h2>Nasıl oynanır</h2><ul>${["Desten 20 kart; aynı karttan en fazla 3. Sahada 5 yuva var, can puanı yok.","Tur sırası: Çekme, İlk bekleme, Saldırı, Son bekleme, Bitiş. İlk turda çekme ve saldırı yok.","Turda 1 çağırma hakkın var; özel çağırmalar (2. giriş) hariç. Normal çağırma ilk beklemede yapılır.","Güçlü kart kazanır. Eşitlikte iki kart da mezara gider.","Kapalı kartın efekti çalışmaz; saldırınca veya saldırılınca açılır.","Sayı kartlarını elden feda edip toplama veya çıkarmayla kart çağırırsın.","Rakip efekt kullanınca veya saldırınca karşılık verebilirsin; son eklenen ilk çözülür.","Tur sonunda elinde 7'den fazla kart varsa fazlasını atarsın.","Deste, saha ve elin biterse kaybedersin."].map(x=>`<li>${x}</li>`).join("")}</ul>${btn("Geri","mainMenu()")}</div>`)}
const menuButton=document.createElement("button");menuButton.className="b";menuButton.textContent="Ana menü";menuButton.onclick=()=>mainMenu();document.getElementById("logbox").after(menuButton);
const note=t=>{if(!P)return;(P.log??=[]).unshift(t);P.log.length=Math.min(P.log.length,60)};
const who=i=>"Oyuncu "+(i+1),shownName=c=>c.open?c.n:"kapalı bir kart";
const used=use;use=function(c=sel){note(`${who(cur)}: ${c.n} efektini kullandı.`);return used(c)};
const struck=attack;attack=function(t){note(`${who(cur)}: ${sel.n} → ${shownName(t)} (saldırı)`);return struck(t)};
const replied=answer;answer=function(i){let e=P.r?.list[i];if(e)note(`${who(1-P.chain.at(-1).who)}: ${find(e.x).n} ile ${e.kind=="block"?"engelledi":"karşılık verdi"}.`);return replied(i)};
let LP=null,LF=[],LG=[],LT="";
function track(){if(!P||phase=="pass"||(NET&&NET.me==1))return;let field=P.flatMap((p,i)=>p.field.filter(Boolean).map(c=>[c,i])),grave=P.flatMap((p,i)=>p.grave.map(c=>[c,i]));
if(LP!==P){LP=P;LF=[];LG=grave.map(x=>x[0].id);LT=""}
if(LT!=cur+":"+turn&&P.own==null){LT=cur+":"+turn;note(`— Tur ${turn}: ${who(cur)} —`)}
field.forEach(([c,i])=>{if(!LF.includes(c.id))note(`${who(i)}: ${shownName(c)} sahaya geldi.`)});
grave.forEach(([c,i])=>{if(!LG.includes(c.id))note(`${who(i)}: ${c.n} mezara gitti.`)});
LF=field.map(x=>x[0].id);LG=grave.map(x=>x[0].id)}
const logged=render;render=function(){track();logged();document.querySelector("#logbox div").innerHTML=(P?.log||[]).map(t=>`<div>${t}</div>`).join("")};
const opened=pack;pack=function(){opened();if($.querySelector("h2")?.textContent!="Paket")return;let row=$.querySelector(".row");row.classList.add("reveal");
[...row.children].forEach((c,i)=>{c.style.animationDelay=i*.35+"s";let special=/Gold|Holographic|prism/.test(c.className);tone(special?600:300,special?1200:450,.2,"triangle",i*.35+.1)})};
let BEAT=0;setInterval(()=>{if(S.music===false||document.hidden||!AC)return;let n=[220,262,330,392,330,262,196,247,294,370,294,247][BEAT%12];tone(n,n,.6,"sine",0,.03);if(BEAT%6==0)tone(n/2,n/2,2.2,"triangle",0,.035);BEAT++},420);
const SHOPS={sleeve:["Kart arkaları","necmi,techsword,gold,dark,night,Tor,old,first edition,anime,CIGP,Soul,future dragon,hopefull despair,Nima,anime girl"],
board:["Tahtalar","Universe,darkhole,night,midnight,gray,anime,morgin,play09,miu"]};
const PRICE=200;
function skin(t,n){let h=[...n].reduce((a,c)=>a*31+c.charCodeAt(0),7)%360;return`url(resimler/${encodeURIComponent(t+"-"+n)}.png) center/cover, linear-gradient(135deg,hsl(${h} 45% ${t=="board"?22:42}%),hsl(${(h+60)%360} 45% ${t=="board"?12:22}%))`}
const slot=t=>t=="sleeve"?"sleeve":"mat";
menu=function(m=""){let tile=(t,n,locked)=>{let k=t+":"+n,have=S.own.includes(k),on=S[slot(t)]==skin(t,n);return`<div><div class="swatch ${t}" style="background:${skin(t,n)}"></div><div>${n}</div>${have?btn(on?"✓":"Kullan",`wear('${t}','${n}')`):locked?"<small>Kodla</small>":btn(PRICE+" jeton",`buy('${t}','${n}')`)}</div>`};
$.innerHTML=`<h2>Mağaza (${S.coin} jeton)</h2><p>${m}</p>${btn("Paketler","shopTab(0)")}${btn("Aksesuarlar","shopTab(1)")}${btn("Oyuna dön","render()")}`+(TAB==0?packShop():`<p><input id="gift" placeholder="Kod"> ${btn("Kodu kullan","redeem()")}</p>`+Object.entries(SHOPS).map(([t,[title,sale]])=>`<h3>${title}</h3>${btn("Varsayılan",`wear('${t}','')`)}<div class="shop">${sale.split(",").map(n=>tile(t,n)).join("")}${S.own.filter(k=>k.startsWith(t+":")&&!sale.split(",").includes(k.slice(t.length+1))).map(k=>tile(t,k.slice(t.length+1))).join("")}</div>`).join(""))};
const PACKS=[["Karışık paket",100,null],["Demon paketi",150,d=>/demon/i.test(d.n+" "+d.k)],["Nima paketi",150,d=>/nima/i.test(d.n)],["İskelet paketi",150,d=>/skeleton|sans|papy|gaster/i.test(d.n+" "+d.k)],["Bakteri paketi",150,d=>d.k=="Micro"],["Hero paketi",150,d=>/hero/i.test(d.n)],["Slime paketi",150,d=>/slime/i.test(d.n+" "+d.k)],["Virtual paketi",150,d=>/virtual/i.test(d.n)],["Future Warrior paketi",150,d=>/future/i.test(d.n)],["Lovely paketi",150,d=>/lovely/i.test(d.n)],["Hope paketi",150,d=>/hope/i.test(d.n)]];
let PK=0,TAB=0;
function packParts(i){let f=PACKS[i][2],all=[...new Map(DB.filter(d=>!banned(d)).map(d=>[d.n.toLowerCase(),d])).values()];if(!f)return[all,[]];let main=all.filter(f),rest=all.filter(d=>!f(d)),step=Math.max(1,rest.length/12|0);return[main,Array.from({length:12},(_,k)=>rest[(k*step+i*7)%rest.length])]}
function packPool(){let [a,b]=packParts(PK);return b.length&&(!a.length||Math.random()<.4)?b:a}
function packShop(){return`<div class="shop">${PACKS.map(([n,c],i)=>`<div><h3>${n}</h3>${btn(c+" jeton",`buyPack(${i})`)}${btn("İçindekiler",`peek(${i})`)}</div>`).join("")}</div>`}
function buyPack(i){PK=i;pack()}
function peek(i){let [a,b]=packParts(i),list=l=>l.map(d=>d.n).join(", ");$.innerHTML=`<h2>${PACKS[i][0]}</h2>`+(b.length?`<h3>Tema kartları (${a.length}, yaklaşık %60)</h3><p>${list(a)}</p><h3>Diğer kartlar (${b.length}, yaklaşık %40)</h3><p>${list(b)}</p>`:`<p>Tüm kartlar (${a.length}).</p>`)+btn("Mağazaya dön","menu()")}
function shopTab(t){TAB=t;menu()}
function wear(t,n){S[slot(t)]=n?skin(t,n):BASE[slot(t)];save();menu()}
function buy(t,n){if(S.coin<PRICE)return menu("Jeton yetmiyor.");S.coin-=PRICE;S.own.push(t+":"+n);wear(t,n)}

let VER=new Set();
const forSale=k=>{let [t,n]=k.split(":");return !!SHOPS[t]?.[1].split(",").includes(n)||!SHOPS[t]};
function enforce(){S.own=S.own.filter(k=>forSale(k)||VER.has(k));VER.forEach(k=>{if(!S.own.includes(k))S.own.push(k)});
for(let t in SHOPS){let sl=slot(t);if(S[sl]!=BASE[sl]&&String(S[sl]).startsWith("url(")&&![...SHOPS[t][1].split(","),...S.own.filter(k=>k.startsWith(t+":")).map(k=>k.slice(t.length+1))].some(n=>skin(t,n)==S[sl]))S[sl]=BASE[sl]}}
async function loadUnlocks(){VER=new Set();if(USER)try{(await cloud().collection("unlocks").get()).forEach(d=>{let it=d.data()?.item;if(it&&!String(it).startsWith("coin:"))VER.add(it)})}catch(e){NOTE="Aksesuarlar doğrulanamadı: "+e.code}enforce()}
new MutationObserver(()=>{let game=!!$.querySelector(".lane")||$.querySelector("h2")?.textContent=="Bot oynuyor";document.getElementById("logbox").hidden=!game;if(!game)$.classList.remove("table")}).observe($,{childList:true});
const artName=(n,i=S.art?.[n]||0)=>`${n}${i?"_"+i:""}_art`;
function nextArt(n){let i=(S.art?.[n]||0)+1,done=v=>{(S.art??={})[n]=v;save();document.getElementById("info").innerHTML="";render()},img=new Image();
img.onload=()=>done(i);img.onerror=()=>done(0);img.src=`resimler/${encodeURIComponent(artName(n,i))}.png`}
let FB=null,USER=null,SYNC=false,TIMER=0,NOTE="";
if(window.firebase){firebase.initializeApp({apiKey:"AIzaSyA-FxCfM7DKeiZcA92hG0SK8Vyl29RuG7Q",authDomain:"tcgnomiris.firebaseapp.com",projectId:"tcgnomiris",appId:"1:201571980669:web:d2ec709f813391a9bce814"});FB={auth:firebase.auth(),db:firebase.firestore()}}
const cloud=()=>FB.db.collection("users").doc(USER.uid);
const upload=()=>cloud().set({s:JSON.stringify(S),t:Date.now()}).catch(e=>{NOTE="Kaydedilemedi: "+e.code});
const saveLocal=save;save=function(){saveLocal();if(SYNC){clearTimeout(TIMER);TIMER=setTimeout(upload,1000)}};
FB?.auth.onAuthStateChanged(async u=>{USER=u;SYNC=false;if(!u){VER=new Set();enforce();saveLocal();return}
try{let d=await cloud().get();if(d.exists){Object.keys(S).forEach(k=>{if(k!="bot")delete S[k]});Object.assign(S,JSON.parse(d.data().s));saveLocal()}else await upload();SYNC=true;NOTE="Hesap yüklendi.";await loadUnlocks();save()}
catch(e){NOTE="Hesap verisi okunamadı: "+e.code}
if(document.getElementById("acc"))account()});
function account(){if(!FB)return home(`<p>Hesap sistemine ulaşılamadı. İnterneti kontrol et.</p>${btn("Geri","mainMenu()")}`);
home(`<div class="menu" id="acc"><h2>Hesap</h2><p>${NOTE}</p>`+(USER?`<p id="me"></p>${btn("Çıkış yap","signOutNow()")}`:`<input id="mail" type="email" placeholder="E-posta"><input id="pass" type="password" placeholder="Şifre (en az 6)">${btn("Giriş yap","auth('in')")}${btn("Kayıt ol","auth('up')")}${btn("Google ile giriş","auth('google')")}${btn("Şifremi unuttum","auth('reset')")}`)+btn("Geri","mainMenu()")+`</div>`);
if(USER)document.getElementById("me").textContent=USER.email}
async function auth(kind){let v=id=>document.getElementById(id).value.trim(),a=FB.auth;NOTE="";
try{if(kind=="google")await a.signInWithPopup(new firebase.auth.GoogleAuthProvider());else if(kind=="in")await a.signInWithEmailAndPassword(v("mail"),v("pass"));else if(kind=="up")await a.createUserWithEmailAndPassword(v("mail"),v("pass"));else{await a.sendPasswordResetEmail(v("mail"));NOTE="Sıfırlama e-postası gönderildi.";account()}}
catch(e){NOTE="Olmadı: "+e.code;account()}}
async function signOutNow(){clearTimeout(TIMER);if(SYNC)await upload();SYNC=false;await FB.auth.signOut();try{localStorage.removeItem("tcg")}catch(e){}location.reload()}
const small=h=>`<div class="pair">${h}</div>`;
mainMenu=function(){home(`<h1>Nomiris</h1><div class="menu">`+(NET?btn("Oyuna dön","home('')")+btn("Online oyundan çık","location.reload()"):(S.bot?btn("Devam et","home('')"):"")+btn("Oyna","playMenu()")+btn("Deste kur","home('');builder()")+btn("Mağaza","home('');menu()"))+small(btn("Nasıl oynanır","howTo()")+btn("Ban listesi","banPage()")+btn("Ayarlar","settings()"))+`</div>`)};
function banPage(){home(`<div class="menu"><h2>Ban listesi</h2><p>Bu kartlar paketlerden çıkmaz, desteye eklenmez, çağrılamaz.</p><p>${BAN_LISTESI.join("<br>")}</p>${btn("Geri","mainMenu()")}</div>`)}
function playMenu(){home(`<div class="menu"><h2>Oyna</h2>${btn("Bota karşı","play(true)")}${btn("Online oda kur","home('');host()")}<input id="code" placeholder="Oda kodu">${btn("Odaya katıl","join();home('')")}${btn("Geri","mainMenu()")}</div>`)}
function settings(){home(`<div class="menu"><h2>Ayarlar</h2><input id="n1" maxlength="16" placeholder="Senin adın"><input id="n2" type="hidden">${btn("Adları kaydet","saveNames()")}${btn("Müzik aç / kapat","S.music=S.music===false;save()")}${btn("Hesap","account()")}${btn("Geri","mainMenu()")}</div>`);
document.getElementById("n1").value=S.name||"";document.getElementById("n2").value=S.name2||""}
function saveNames(){let v=i=>document.getElementById(i).value.replace(/[<>]/g,"").trim().slice(0,16);S.name=v("n1");S.name2=v("n2");save();mainMenu()}
const playerName=i=>String((NET?NET.cos?.[i]?.name:i==0?S.name:S.bot?"Bot":S.name2)||`Oyuncu ${i+1}`).slice(0,16);
new MutationObserver(()=>{let w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){if(n.parentNode.nodeName=="SCRIPT")continue;let t=n.nodeValue.replace(/Oyuncu ([12])(?!\d)/g,(m,d)=>playerName(d-1));if(t!=n.nodeValue)n.nodeValue=t}}).observe(document.body,{childList:true,subtree:true});
/* Sıra butonu ana menü ve mezar/deste penceresi açıkken gizlensin */
document.head.insertAdjacentHTML("beforeend",`<style>
body:has(#home:not(:empty)) button[onclick="nextStep()"],
body:has(#home:not(:empty)) button[onclick="end()"],
body:has(#view:not(:empty)) button[onclick="nextStep()"],
body:has(#view:not(:empty)) button[onclick="end()"]{display:none!important}
</style>`);

/* Deste kurma: arama, filtre, sıralama, sayfalar */
let DV={q:"",el:"",lv:"",sort:"ad",dir:1,page:0};
const PER=12;
const RANK={common:0,uncommon:1,rare:2,superrare:3,ultrarare:4};

function deckGrid(){
  const low=s=>String(s).toLocaleLowerCase("tr");
  const byName=(a,b)=>a.k.localeCompare(b.k,"tr");
  const val9={
    ad:()=>0,
    lv:x=>x.c.lv,
    guc:x=>x.c.p,
    el:x=>String(x.c.el),
    nadir:x=>RANK[low(x.c.r).replace(/\s/g,"").replace(/ı/g,"i")]??0,
    deste:x=>inDeck(x.k)
  }[DV.sort];
  let list=items().map((k,i)=>({k,i,c:DB.find(d=>d.n==base(k))})).filter(({c})=>c&&!banned(c)
    &&low([c.n,c.el,c.k,c.t].join(" ")).includes(low(DV.q))
    &&(!DV.el||String(c.el).includes(DV.el))
    &&(DV.lv===""||Math.min(16,c.lv)==+DV.lv));
  list.sort((a,b)=>{
    let x=val9(a),y=val9(b),r=typeof x=="string"?x.localeCompare(y,"tr"):x-y;
    return DV.sort=="ad"?byName(a,b)*DV.dir:r*DV.dir||byName(a,b);
  });
  let pages=Math.max(1,Math.ceil(list.length/PER));
  DV.page=Math.max(0,Math.min(DV.page,pages-1));
  document.getElementById("grid").innerHTML=list.slice(DV.page*PER,(DV.page+1)*PER).map(({k,i,c})=>{
    let n=base(k);
    return`<div>${card({...c,id:"d"+i,open:true,...look(k)},false,"")}<div>${inDeck(k)} / ${Math.min(3,have(k))}</div><div>${k==n?"":k.slice(n.length+3)}</div>${btn("−",`edit(${i},-1)`)}${btn("+",`edit(${i},1)`)}</div>`;
  }).join("");
  document.getElementById("pager").innerHTML=
    btn("‹ Önceki","DV.page--;deckGrid()")+` Sayfa ${DV.page+1} / ${pages} (${list.length} kart) `+btn("Sonraki ›","DV.page++;deckGrid()");
}

builder=function(){
  S.use??=[-1,-1];
  let d=myDeck(),count={};
  d.forEach(n=>count[n]=(count[n]||0)+1);
  const opt=(v,t,c)=>`<option value="${v}" ${v===c?"selected":""}>${t}</option>`;
  let elements=[...new Set(DB.flatMap(x=>String(x.el).split(/\s*,\s*/)))].filter(Boolean).sort();
  $.innerHTML=`<h2>Deste kur: ${d.length}/20</h2>
<p>${Object.entries(count).map(([n,q])=>n+" ×"+q).join(", ")||"Deste boş."}</p>
<p>${decks().map((x,i)=>btn((i==(S.ed||0)?"✓ ":"")+"Deste "+(i+1),`S.ed=${i};save();builder()`)).join("")}${btn("Yeni deste","S.ed=decks().push([])-1;save();builder()")}</p>
<p>
<input id="find" placeholder="Ara: ad, element, tür, efekt" oninput="DV.q=this.value;DV.page=0;deckGrid()">
<select onchange="DV.el=this.value;DV.page=0;deckGrid()">${opt("","Tüm elementler",DV.el)}${elements.map(e=>opt(e,e,DV.el)).join("")}</select>
<select onchange="DV.lv=this.value;DV.page=0;deckGrid()">${opt("","Tüm leveller",DV.lv)}${[...Array(16).keys()].map(i=>opt(""+i,"Lvl "+i,DV.lv)).join("")}${opt("16","MAX",DV.lv)}</select>
<select onchange="DV.sort=this.value;DV.page=0;deckGrid()">${[["ad","İsme göre"],["lv","Levele göre"],["guc","Güce göre"],["el","Elemente göre"],["nadir","Nadirliğe göre"],["deste","Destedekiler"]].map(([v,t])=>opt(v,t,DV.sort)).join("")}</select>
${btn("⇅ Sırayı çevir","DV.dir*=-1;DV.page=0;deckGrid()")}
</p>
<p id="pager"></p>
<div class="row" id="grid"></div>
<p>${btn(`Oyunda kullanılan: ${useOf(0)<0?"başlangıç destesi":"Deste "+(useOf(0)+1)}`,"cycle(0)")}</p>
<p>Aynı karttan en fazla 3. Özel deste 20 kart olunca, yeni oyunda kullanılır.</p>`
  +btn("Başlangıç destesini kopyala","setDeck(START.map(d=>d.n))")+btn("Boşalt","setDeck([])")+btn("Yeni oyun başlat","start()")+btn("Geri","render()");
  document.getElementById("find").value=DV.q;
  deckGrid();
};
// Eclipse Dragon, Lucky Hero, Virtual Hero
const ecl=c=>c&&is(c,"eclipse dragon");
const eclOk=m=>{let r=[...m];for(let n of["umbra luna","dragon of lune"]){let i=r.findIndex(x=>is(x,n));if(i<0)return false;r.splice(i,1)}return r.length>1&&r.reduce((s,x)=>s+x.lv,0)==14};
const eclAll=c=>[...P[cur].field.filter(Boolean),...P[cur].hand.filter(x=>x!=c)];
const pool0=pool,valid0=valid,mat0=materials;
pool=c=>ecl(c)?eclAll(c):pool0(c);
valid=(c,m)=>ecl(c)?m.every(x=>eclAll(c).includes(x))&&eclOk(m):valid0(c,m);
materials=c=>{if(!ecl(c))return mat0(c);let a=eclAll(c);for(let b=1;b<1<<a.length;b++){let m=a.filter((_,i)=>b>>i&1);if(eclOk(m))return m}return null};
const eclKill=kill;kill=function(o,c){let was=P[o].field.includes(c);eclKill(o,c);if(c.lv0!=null&&!P[o].field.includes(c)){c.lv=c.lv0;delete c.lv0}if(was&&P[o].grave.includes(c))P.forEach(z=>z.field.forEach(x=>{if(ecl(x)&&!x.mute)x.pend=(x.pend||0)+1}))};
const eclRender=render;render=function(){if(phase=="play"&&P?.[0]?.field)P.forEach((z,i)=>z.field.forEach(c=>{if(!ecl(c)||c.mute)return;let q=P[1-i];q.field.forEach(x=>{if(x&&c.saw&&!c.saw.includes(x.id)&&x.p<c.p&&!immune(x,c))kill(1-i,x)});c.saw=q.field.filter(Boolean).map(x=>x.id);
while(c.pend>0){c.pend--;if(q.grave.length)q.grave.splice(Math.random()*q.grave.length|0,1);(P.q??=[]).push({o:i,id:c.id,from:["hand"],f:y=>y.k=="Monster"&&y.el.includes("Dark")})}}));eclRender();if(phase=="play"&&P?.q?.length&&!P.chain?.length)render()};
const luckyBegin=begin;begin=function(){P[cur].field.forEach(c=>{if(c&&is(c,"lucky hero"))c.used=false});luckyBegin()};
const use0=use;use=function(c=sel){let a=active(c),p=P[cur],q=P[1-cur],mine=p.field.filter(x=>x&&x!=c),foe=q.field.filter(x=>x&&!immune(x,c));
if(a=="lucky"){let l=[];if(foe.length)l.push(["lh_yok","1 kart yok et"]);if(foe.length&&mine.length)l.push(["lh_takas","Kart değiştir"]);if(p.nodraw!==turn&&p.deck.length)l.push(["lh_cek","1 kart çek"]);if(!l.length){msg="Uygun hamle yok.";return render()}return menu_ac(c,l)}
if(a=="vhero"){let l=p.field.filter(Boolean);return choose(c,l,"vh_kart")}
return use0(c)};
Object.assign(OPS,{
lh_yok:(x,c)=>{kill(1-cur,x);P[cur].nodraw=turn+2},
lh_benim:(x,c)=>{c.ver=x.id;return choose(c,P[1-cur].field.filter(y=>y&&!immune(y,c)),"lh_onun")},
lh_onun:(y,c)=>{let p=P[cur],q=P[1-cur],x=find(c.ver),i=p.field.indexOf(x),j=q.field.indexOf(y);if(i<0||j<0)return;p.field[i]=y;q.field[j]=x;p.nodraw=turn+2;still=-1},
vh_kart:(x,c)=>{c.hedef=x.id;menu_ac(c,[...Array(17).keys()].map(n=>["vh_"+n,n==16?"MAX":"Level "+n]))}});
const secim0=secim;secim=function(v){if(!/^(lh_|vh_)/.test(v))return secim0(v);let c=find(P.menu.id),p=P[cur];P.menu=null;phase="play";c.used=true;still=-1;msg=c.n+" efektini kullandı.";
if(v=="lh_cek")draw1(p);
else if(v=="lh_yok")return choose(c,P[1-cur].field.filter(x=>x&&!immune(x,c)),"lh_yok");
else if(v=="lh_takas")return choose(c,p.field.filter(x=>x&&x!=c),"lh_benim");
else{let x=find(c.hedef);x.lv0??=x.lv;x.lv=+v.slice(3);c.pk={n:2,d:""};let l=handFor(c);if(l.length)return choose(c,l,"cagirn")}
check();if(P.own!=null&&phase=="play")return resolve();render()};
// Dragon of Lune: toplam 14 level, en az 2 Dragon. Her tur efektleri. Hero level.
const lune=c=>c&&c.multi=="dragon14";
const luneOk=m=>m.length>1&&m.every(x=>x.k=="Dragon")&&m.reduce((s,x)=>s+x.lv,0)==14;
const pool1=pool,valid1=valid,mat1=materials;
pool=c=>lune(c)?eclAll(c).filter(x=>x.k=="Dragon"):pool1(c);
valid=(c,m)=>lune(c)?m.every(x=>pool(c).includes(x))&&luneOk(m):valid1(c,m);
materials=c=>{if(!lune(c))return mat1(c);let a=pool(c);for(let b=1;b<1<<a.length;b++){let m=a.filter((_,i)=>b>>i&1);if(luneOk(m))return m}return null};
const multi1=multiSummon;multiSummon=function(ids){let c=sel,p=P[cur],n=ids?ids.length:c&&materials(c)?.length;multi1(ids);if(c&&lune(c)&&p.field.includes(c)){for(let i=0;i<n&&p.grave.length;i++)p.deck.push(p.grave.splice(Math.random()*p.grave.length|0,1)[0]);shuffle(p.deck);p.grave.push(...p.deck.splice(-n,n));render()}};
const EACH=["virtual birthday","nima serhim","lavi","frisk crazy efe","just believe yourself","sun","perfect ai","virtual card witcher","reality eyes","cry goddess","fire knight","fear heart","earth","winged gun","the grave","virtual skeleton king","future efe depress","sweking"];
const eachBegin=begin;begin=function(){P[cur].field.forEach(c=>{if(c&&EACH.includes(c.n.toLowerCase()))c.used=false});eachBegin()};
const use1=use;use=function(c=sel){if(active(c)=="kahraman"&&P[cur].field.some(x=>x&&x!=c))return menu_ac(c,[["vh_hero","Bir kartı level 5 yap"],["vh_gec","Geç"]]);return use1(c)};
const secim1=secim;secim=function(v){if(v!="vh_hero"&&v!="vh_gec")return secim1(v);let c=find(P.menu.id);P.menu=null;phase="play";if(v=="vh_hero")return choose(c,P[cur].field.filter(x=>x&&x!=c),"hero5");use1(c)};
OPS.hero5=(x,c)=>{x.lv0??=x.lv;x.lv=5;c.used=false;use1(c)};
start();
mainMenu();
