'use strict';
const $=id=>document.getElementById(id);
const ui={
chapter:L('序章','Prologue'),chapterName:L('序章','PROLOGUE'),location:L('月轮赌场','MOONWHEEL CASINO'),ledger:L('今晚账本','Tonight’s ledger'),cash:L('现金','Cash'),risk:L('安全值','Safety'),sales:L('成交','Deals'),trust:L('信誉','Trust'),turn:L('回合','Round'),notebook:L('情报笔记','Intel notebook'),musicOn:L('音乐：开','Music: On'),musicOff:L('音乐：关','Music: Off'),restart:L('重玩','Restart'),next:L('继续','Continue'),start:L('开始营业','Open the bar'),prologue:L('序幕','Prologue'),listen:L('交谈','Talk'),deal:L('考虑交易','Consider a deal'),pass:L('暂不出售','Keep the intel'),cancel:L('返回','Back'),confirm:L('确认出售','Confirm sale'),end:L('继续','Continue'),retry:L('重新开始','Start over'),clear:L('清空笔记？','Clear notes?'),clearPrompt:L('此操作将清空你手写的笔记。','This will clear your handwritten notes.'),resetAsk:L('重新开始？','Restart?'),resetPrompt:L('本次夜班的交易进度将被清空。你的手写笔记会保留。','Tonight’s progress will be erased. Your handwritten notes will remain.'),yes:L('确认','Confirm'),no:L('取消','Cancel'),ending:L('序章结束','End of Prologue'),badEnd:L('夜色吞没了你','Swallowed by the night')
};
let lang='zh',music=true;
try{lang=localStorage.getItem('midnightLedgerLanguage')==='en'?'en':'zh';music=localStorage.getItem('midnightLedgerMusic')!=='off'}catch{}
let musicStarted=false;
const tr=x=>Array.isArray(x)?x[lang==='en'?1:0]:x;
const yen=n=>'¥ '+n.toLocaleString('en-US');
const initial=()=>({version:5,revision:13,round:0,phase:'prologue',question:0,answers:[],queue:prologue,index:0,heard:[],active:-1,selected:-1,money:2000,risk:35,trust:50,sales:0,pending:[],nextClue:null,history:[],lastType:'',ending:false});
let s=initial();
try{const old=JSON.parse(localStorage.getItem('midnightLedgerV5'));if(old?.version===5&&Array.isArray(old.queue)&&old.round>=0&&old.round<rounds.length)s=old}catch{}
// Migrate old saves, preserving prologue funds and handwritten notes.
if(s.revision!==13){
 try{localStorage.setItem('midnightLedgerV12Backup',JSON.stringify(s))}catch{}
 for(const page of [...s.queue,...(s.nextClue?[s.nextClue]:[])]){if(Array.isArray(page.text))page.text=page.text.map(t=>dialogueRevisions[t]||t)}
 s.risk=35;s.revision=13;
 if(s.chapter===1){s.money=s.c1.startBalance;s.sales=s.history.filter(h=>h.buyer>=0).length;s.chapter=0;s.c1=null;s.intel=['tab','ear'];s.intelK=true;s.revisionNotice=true;startChapterOne()}
}
if(s.phase==='confirm'&&s.selected>=0){const b=rounds[s.round].buyers[s.selected];s.queue=[line('narrator','确认以 '+yen(b.offer)+' 的价格卖给'+cast[b.who].name[0]+'？','Sell to '+cast[b.who].name[1]+' for '+yen(b.offer)+'?')];s.index=0}

if(!s.chapter&&s.phase==='ending'&&!s.queue.some(page=>page.transition)){const previous=s.index;s.queue.unshift(...transitionPages());s.index=previous===0?0:previous+2}
let notes='';
try{notes=localStorage.getItem('midnightLedgerNotes')||''}catch{}
function save(){try{localStorage.setItem('midnightLedgerV5',JSON.stringify(s))}catch{}}
function setLang(next){lang=next;try{localStorage.setItem('midnightLedgerLanguage',next)}catch{}render()}
let fadeFrame=0, audioMood=null;
function desiredMood(){const current=s.queue[s.index]||s.queue[0];return s.chapter===1?(current?.mood||'normal'):s.phase==='ending'&&current?.scene?'tense':'normal'}
function syncMusic(force=false){if(!music||!musicStarted)return;const mood=desiredMood(),bg=$('bgm'),tense=$('suspense');if(!force&&mood===audioMood)return;audioMood=mood;
cancelAnimationFrame(fadeFrame);const a=bg.volume,b=tense.volume,goalA=mood==='normal'?.42:0,goalB=mood==='tense'?.36:0;
bg.play().catch(()=>{});tense.play().catch(()=>{});const began=performance.now();function tick(now){const x=Math.min(1,(now-began)/1400),w=x*x*(3-2*x);bg.volume=a+(goalA-a)*w;tense.volume=b+(goalB-b)*w;if(x<1)fadeFrame=requestAnimationFrame(tick)}fadeFrame=requestAnimationFrame(tick)}
function setMusic(){music=!music;musicStarted=true;try{localStorage.setItem('midnightLedgerMusic',music?'on':'off')}catch{}if(music)syncMusic(true);else{cancelAnimationFrame(fadeFrame);$('bgm').pause();$('suspense').pause();$('bgm').volume=0;$('suspense').volume=0;audioMood=null}render()}
function activate(){if(!musicStarted){musicStarted=true;$('bgm').volume=0;$('suspense').volume=0;syncMusic(true)}}
let coverHideTimer;
function cover(){clearTimeout(coverHideTimer);const el=$('opening');el.hidden=false;el.classList.remove('leaving');$('game').inert=true}
function startGame(){const el=$('opening');if(el.hidden||el.classList.contains('leaving'))return;activate();s.revisionNotice=false;el.classList.add('leaving');coverHideTimer=setTimeout(()=>{el.hidden=true;$('game').inert=false;render();const firstButton=$('options').querySelector('button');if(!$('next').hidden)$('next').focus();else firstButton?.focus()},850)}
const guide={
intro:L('在月轮，秘密有价，安全也有代价。尽可能赚取财富，然后全身而退。','At Moonwheel, secrets have a price. So does safety. Make your fortune and get out in one piece.'),
rules:[
L('已获得的具体情报可随时查阅档案。把自己的发现记进手写笔记。','Review discovered intel in the archive at any time. Record your own observations in the notebook.'),
L('情报可以出售，也可以保留。最高的出价未必是最安全的选择。','Sell your intel or keep it. The highest offer is not always the safest.'),
L('安全值越低，处境越危险；归零可能意味着故事提前结束。','The lower your safety, the greater the danger. At zero, your story may end early.'),
L('有些代价不会立刻出现，有些机会也不会再来。','Some costs appear only later. Some opportunities never return.')
],
prologue:L('序章期间，安全值不会变化。但不同的选择会带来不同的机遇与风险，并影响后续剧情。','Your safety stays unchanged throughout the prologue. Every choice brings different opportunities and risks, shaping the story ahead.')
};
function renderGuide(){
$('revisionNotice').hidden=!s.revisionNotice;$('revisionNotice').textContent=tr(L('剧本已更新。序章资金和笔记保留，第一章将从头开始。','Story updated. Prologue funds and notes are kept; Chapter One restarts.'));
$('startGame').textContent=tr(L('开始游戏','Start Game'));$('openGuide').textContent=tr(L('游戏指南','Game Guide'));
$('guideTitle').textContent=tr(L('游戏指南','Game Guide'));$('guideIntro').textContent=tr(guide.intro);
$('guideRules').replaceChildren(...guide.rules.map(rule=>{const li=document.createElement('li');li.textContent=tr(rule);return li}));
$('guidePrologue').textContent=tr(guide.prologue);$('closeGuide').textContent=tr(L('返回封面','Back to Title'));
$('coverZh').setAttribute('aria-pressed',String(lang==='zh'));$('coverEn').setAttribute('aria-pressed',String(lang==='en'));
}
function answer(i){if(s.phase!=='prologue')return;s.answers.push(i);if(s.question===0){s.question=1;queue('prologue',[questions[1].prompt])}else startRound();render()}
function clamp(n){return Math.max(0,Math.min(100,n))}
function queue(phase,lines){s.phase=phase;s.queue=lines;s.index=0}
function startRound(){const r=rounds[s.round],lines=[];s.heard=[];s.active=-1;s.selected=-1;s.lastType='';if(s.nextClue){lines.push(s.nextClue);s.nextClue=null}lines.push(...r.intro);queue('intro',lines)}
function transitionPages(){return [
{...line('narrator','莲和玲奈先后离开了吧台。绫收起两只空酒杯，目光不经意地掠过七号桌。','Ren and Rena leave the bar one after the other. Aya collects their empty glasses, her gaze drifting toward Table Seven.'),transition:true},
{...line('aya','一个急着破案，一个肯为一枚耳环出四万。看来这几天有得忙了。','One is desperate to solve the case, the other offered forty thousand for an earring. Looks like it’ll be a busy few days.',false,'smile'),transition:true}
]}
function finish(){s.nextClue=null;const lines=[...transitionPages(),
{...line('narrator','吧台下的电话忽然响了。绫放下手中的酒杯。','The phone beneath the counter suddenly rings. Aya sets down her glass.',true),scene:'phone',ring:true},
{...line('narrator','绫拿起听筒。电话那头停顿了片刻。','Aya lifts the receiver. There is a brief silence on the other end.',true),scene:'phone'},
{...line('caller','明晚12点开一桌，老位置，七号桌。','Tomorrow night, midnight. A table for us. The usual one, Table Seven.',true),scene:'table'},
{...line('narrator','序章结束','END OF PROLOGUE',true),scene:'table',endCard:true}
];queue('ending',lines);s.ending=true}
function chooseBuyer(i){if(s.phase!=='inquiry'||s.heard.includes(i))return;s.active=i;s.heard.push(i);queue('conversation',rounds[s.round].buyers[i].lines)}
function selectOffer(i){if(s.phase!=='offer')return;s.selected=i;const b=rounds[s.round].buyers[i];queue('confirm',[line('narrator','确认以 '+yen(b.offer)+' 的价格卖给'+cast[b.who].name[0]+'？','Sell to '+cast[b.who].name[1]+' for '+yen(b.offer)+'?')]);}
function trade(i){const r=rounds[s.round];if(i<0){s.trust=clamp(s.trust-2);s.lastType='pass';s.history.push({round:s.round,buyer:-1});queue('result',[r.pass]);return}
const b=r.buyers[i];s.money+=b.offer;s.trust=clamp(s.trust+b.trust);s.sales++;s.history.push({round:s.round,buyer:i,risk:b.risk,delay:b.delay});s.lastType=b.risk>=14?'risky':'calm';if(b.delay)s.pending.push({due:s.round+2,risk:b.delay});s.nextClue=b.clue;

const reaction=b.risk>=14?line('aya','好，成交。','All right. Deal.',true,'awkward'):line('aya','收到了。下次有消息再来找我。','Got it. Come see me if you hear anything else.',false,'smile');
queue('result',[b.outcome,reaction]);
}
function next(){activate();if(s.chapter===1){c1Next();return}if(s.index<s.queue.length-1){s.index++;render();return}switch(s.phase){case'prologue':startRound();break;case'intro':case'conversation':queue('inquiry',[line('narrator',s.heard.length===2?'两边的报价都知道了，该决定了。':'还有一位客人没谈。','Aya has heard both offers. Time to decide.')]);if(s.heard.length!==2)s.queue[0].text=L('还有一位客人没谈。','There’s still another guest to speak to.');break;case'result':if(s.round===rounds.length-1)finish();else{s.round++;startRound()}break;default:return}render()}
function offer(){queue('offer',[line('narrator','出售这份情报，还是留在手里？','Sell this information, or keep it?')]);render()}
function option(title,sub,click,cls=''){const b=document.createElement('button');b.className='option '+cls;const text=document.createElement('strong');text.textContent=tr(title);b.append(text);if(sub){const small=document.createElement('small');small.textContent=tr(sub);b.append(small)}b.onclick=()=>{activate();click();render()};$('options').append(b)}
function setText(id,key){$(id).textContent=tr(ui[key])}
// Fictional story time; listening order changes who is present, not the flow of time.
function storyClock(state=s){
 const base=state.round===0?19*60:19*60+40;
 const ratio=()=>state.queue.length>1?state.index/(state.queue.length-1):0;
 let minutes=base;
 switch(state.phase){
 case 'prologue':minutes=19*60;break;
 case 'intro':minutes=base+Math.floor(4*ratio());break;
 case 'conversation':minutes=base+(state.heard.length===1?5:17)+Math.floor(10*ratio());break;
 case 'inquiry':minutes=base+[4,15,27][Math.min(2,state.heard.length)];break;
 case 'offer':case 'confirm':minutes=base+29;break;
 case 'result':minutes=base+31+Math.floor(3*ratio());break;
 case 'ending':minutes=20*60+15+Math.floor(5*ratio());break;
 }
 return String(Math.floor(minutes/60)%24).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
}
function render(){
renderGuide();
document.documentElement.lang=lang==='en'?'en':'zh-CN';$('langZh').setAttribute('aria-pressed',String(lang==='zh'));$('langEn').setAttribute('aria-pressed',String(lang==='en'));
for(const [id,key] of Object.entries({chapter:'chapter',chapterName:'chapterName',location:'location',ledgerTitle:'ledger',cashLabel:'cash',riskLabel:'risk',salesLabel:'sales',trustLabel:'trust',turnLabel:'turn',notebookTitle:'notebook',reset:'restart'}))setText(id,key);
$('music').textContent=tr(music?ui.musicOn:ui.musicOff);$('money').textContent=yen(s.money);$('riskText').textContent=(100-s.risk)+' / 100';$('riskBar').style.width=(100-s.risk)+'%';$('riskBar').style.background=s.risk>=65?'#bc4439':s.risk>=35?'#d39d4f':'#79a991';$('riskText').style.color=s.risk>=65?'#e98771':s.risk>=35?'#e5b673':'#9fd4b7';$('sales').textContent=s.sales;$('trust').textContent=s.trust;$('turn').textContent=(s.phase==='prologue'?0:s.round+1)+' / '+rounds.length;const time=storyClock();$('clock').textContent=time;$('sceneDate').textContent=tr(L('12月17日 · '+time,'DEC 17 · '+time));
$('chapterTitle').hidden=s.phase!=='prologue';$('roundLabel').textContent=s.phase==='prologue'?tr(ui.prologue):s.phase==='ending'?tr(ui.ending):s.phase==='failed'?tr(ui.badEnd):tr(rounds[s.round].title);
const current=s.queue[s.index]||s.queue[0];const person=cast[current.who]||cast.narrator;const caller=current.who==='caller';const narration=current.who==='narrator'||(!caller&&!tr(person.name));$('speaker').hidden=narration;$('portrait').hidden=narration||caller||person.portrait===undefined;$('portrait').classList.toggle('c1-kuro',current.who==='kuro');$('portrait').classList.toggle('c1-guests',current.who==='wata'||current.who==='miyata');$('dialoguePanel').classList.toggle('caption-narrative',narration);$('speaker').textContent=caller?tr(L('电话那头','Caller')):tr(person.name);$('dialogue').textContent=tr(current.text);
const emotion=current.who==='aya'?(current.emotion||(s.risk>=65?'tense':'')):'';
$('portrait').classList.toggle('aya-expressions',!!emotion);$('portrait').classList.toggle('rena-subtle',current.who==='rena'&&current.emotion==='subtle');$('portrait').style.backgroundPosition=emotion?({smile:'left center',awkward:'center center',tense:'right center'}[emotion]||'left center'):['left center','center center','right center'][person.portrait];if(current.who==='miyata')$('portrait').style.backgroundPosition='right center';const reactionPortrait=current.who==='ren'&&current.emotion==='angry'||current.who==='rena'&&current.emotion==='shock';$('portrait').classList.toggle('chapter1-reactions',reactionPortrait);if(reactionPortrait)$('portrait').style.backgroundPosition=current.who==='ren'?'left center':'right center';$('portraitLabel').textContent=tr(person.name)+(tr(person.role)?' / '+tr(person.role):'');$('portrait').classList.toggle('tense',s.risk>=70&&!narration);$('portrait').classList.toggle('reaction',s.phase==='result'&&s.lastType==='risky'&&s.index===1&&s.risk<70);
$('stage').classList.toggle('suspense',desiredMood()==='tense');$('stage').classList.toggle('phone-shot',current.scene==='phone');$('stage').classList.toggle('table-shot',current.scene==='table');$('stage').classList.toggle('end-card',!!current.endCard);$('endTitle').hidden=!current.endCard;$('endTitle').textContent=tr(L('序章结束','END OF PROLOGUE'));$('openingLine').textContent=tr(L('尽可能赚更多钱，也要全身而退。请时刻留意你的安全值。','Make as much money as you can. Stay safe.'));syncMusic();if(current.ring&&music&&musicStarted){const ring=$('phoneRing');if(ring.paused&&ring.currentTime===0){ring.volume=.45;ring.play().catch(()=>{})}}else{$('phoneRing').pause();$('phoneRing').currentTime=0}
$('options').replaceChildren();$('next').hidden=false;$('next').textContent=tr(ui.next);
if(s.phase==='prologue'){$('next').hidden=true;questions[s.question].choices.forEach((c,i)=>option(c,null,()=>answer(i)))}
else if(s.phase==='inquiry'){$('next').hidden=true;if(s.heard.length<2){rounds[s.round].buyers.forEach((b,i)=>{if(!s.heard.includes(i))option(L('与'+cast[b.who].name[0]+'交谈','Talk to '+cast[b.who].name[1]),cast[b.who].role,()=>chooseBuyer(i))})}else option(ui.deal,null,offer)}
else if(s.phase==='offer'){$('next').hidden=true;rounds[s.round].buyers.forEach((b,i)=>option(L('卖给'+cast[b.who].name[0],'Sell to '+cast[b.who].name[1]),yen(b.offer),()=>selectOffer(i)));option(ui.pass,null,()=>trade(-1),'pass')}
else if(s.phase==='confirm'){$('next').hidden=true;option(ui.confirm,yen(rounds[s.round].buyers[s.selected].offer),()=>trade(s.selected));option(ui.cancel,null,offer,'pass')}
else if((s.phase==='ending'||s.phase==='failed')&&s.index===s.queue.length-1){$('next').hidden=true;if(s.phase==='ending')option(L('进入第一章','Enter Chapter One'),null,startChapterOne);option(ui.retry,null,()=>ask('reset'),'pass')}

else if(s.phase==='result'&&s.index===s.queue.length-1&&s.round===rounds.length-1){$('next').textContent=tr(ui.end)}
if(s.chapter===1)c1Display();else{$('chapterTitle').querySelector('span').textContent='PROLOGUE';$('evidence').hidden=true;}syncIntel();$('notes').ariaLabel=tr(ui.notebook);$('clearNotes').title=tr(ui.clear);save()
}
let modalMode='reset';function ask(mode){modalMode=mode;$('modalTitle').textContent=tr(mode==='notes'?ui.clear:ui.resetAsk);$('modalBody').textContent=tr(mode==='notes'?ui.clearPrompt:ui.resetPrompt);$('cancelModal').textContent=tr(ui.no);$('confirmModal').textContent=tr(ui.yes);$('modal').showModal()}
$('startGame').onclick=startGame;$('openGuide').onclick=()=>$('guideDialog').showModal();$('closeGuide').onclick=()=>$('guideDialog').close();$('coverZh').onclick=()=>setLang('zh');$('coverEn').onclick=()=>setLang('en');
$('langZh').onclick=()=>setLang('zh');$('langEn').onclick=()=>setLang('en');$('music').onclick=setMusic;$('reset').onclick=()=>ask('reset');$('next').onclick=next;$('clearNotes').onclick=()=>ask('notes');$('cancelModal').onclick=()=>$('modal').close();$('confirmModal').onclick=()=>{if(modalMode==='notes'){$('notes').value='';try{localStorage.removeItem('midnightLedgerNotes')}catch{}}else{s=initial();render();cover()}$('modal').close()};$('notes').value=notes;$('notes').addEventListener('input',e=>{try{localStorage.setItem('midnightLedgerNotes',e.target.value)}catch{}});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!['TEXTAREA','INPUT','BUTTON'].includes(e.target.tagName)&&!$('next').hidden&&!$('modal').open&&!$('guideDialog').open&&!$('intelDialog').open&&$('opening').hidden){e.preventDefault();next()}});
$('openIntel').onclick=()=>{renderIntel();$('intelDialog').showModal()};$('closeIntel').onclick=()=>$('intelDialog').close();$('bgm').volume=0;$('suspense').volume=0;render();
cover();
