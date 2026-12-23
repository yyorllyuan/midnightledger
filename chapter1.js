'use strict';
const c1People={
kuro:{name:L('黑泽','Kurosawa'),role:L('赌场老板','Casino owner'),portrait:0},
wata:{name:L('渡边','Watanabe'),role:L('商人','Businessman'),portrait:0},
miyata:{name:L('宫田','Miyata'),role:L('客人','Guest'),portrait:1},
clerk:{name:L('会计部职员','Accounts clerk'),role:L('','')},
reception:{name:L('前台','Receptionist'),role:L('','')},
guest:{name:L('客人','Guest'),role:L('','')}
};
Object.assign(cast,c1People);
const c1Titles=[L('改账记录','The amended account'),L('慈善晚宴的照片','The gala photograph'),L('有人在找东西','Someone is looking'),L('午夜交易','The midnight deal')];
const c1Base=[1180,1245,1310,1440];
const c1Offers=[
[{id:'ren',price:12000,safe:2},{id:'rena',price:18000,safe:-3},{id:'kuro',price:8000,safe:3}],
[{id:'ren',price:16000,safe:2},{id:'rena',price:24000,safe:-3},{id:'wata',price:6000,safe:8}],
[{id:'ren',price:15000,safe:-3},{id:'rena',price:28000,safe:-4},{id:'kuro',price:12000,safe:3}]
];
const c1EarOffers=[{id:'ren',price:12000,safe:-2},{id:'rena',price:50000,safe:-4}];
const c1Results=[
{ren:[line('ren','青岚集团？他们前阵子不是还办了场慈善晚宴吗？','Seiran Group? Didn’t they host a charity gala recently?'),line('ren','我会先查清楚，不急着把它交上去。','I’ll look into it first. There’s no rush to turn it in.')],rena:[line('rena','……青岚？我以前查过他们的一些资金往来。没想到会在这里再碰到这个名字。','…Seiran? I investigated some of their financial dealings years ago. I didn’t expect to see that name here.',false,'subtle'),line('rena','这比酒单本身有用多了。','This is much more useful than the tab itself.')],kuro:[line('kuro','青岚是这里的老客户。不过他们特意来改这笔账，倒让我有点意外。','Seiran has been a client for years. I’m a little surprised they went to the trouble of amending this bill.'),line('kuro','辛苦了，今晚下班的事我会替你安排。','Good work. I’ll make arrangements for you after closing.')]},
{ren:chapter1Text.r2renResult,rena:chapter1Text.r2renaResult,wata:chapter1Text.r2wataResult},
{ren:[line('ren','我去和森确认。对方既然不是来办案的，就得弄清楚他为什么来。','I’ll check with Mori. If he wasn’t there on a case, I need to know why he came.')],rena:[line('rena','好。森那边我会想办法确认，你不用再为我多问。','All right. I’ll find a way to check with Mori. You don’t need to ask around for me.')],kuro:[line('kuro','多谢。往后有人打听你或者舞团的事，先让前台知道。','Thanks. If anyone asks about you or the troupe, let reception know first.')]}
];
function c1Copy(x){return JSON.parse(JSON.stringify(x))}
function c1Page(phase,lines,from,to,decorate=()=>({})){
 const c=s.c1;from=Math.max(c.minute,from);to=Math.max(from,to);
 queue(phase,lines.map((p,i)=>({...p,...decorate(p,i),minute:Math.floor(from+(to-from)*i/Math.max(1,lines.length-1))})));
 c.minute=s.queue[0].minute;
}
function c1Now(){const p=s.queue[s.index];s.c1.minute=Math.max(s.c1.minute,p?.minute??0);return s.c1.minute}
function startChapterOne(){
 if(s.chapter===1)return;
 const ear=s.history.find(h=>h.round===1)?.buyer;
 s.chapter=1;s.ending=false;s.c1={round:0,minute:1140,startBalance:s.money,earOwner:ear===0?'ren':ear===1?'rena':'held',photoOwner:'held',history:[],attention:{police:0,reporter:0},flags:{},snapshot:null,heard:[],sold:[],roundMoney:s.money,roundSafety:100-s.risk};
 c1Page('c1-opening',chapter1Text.opening,1140,1170);
}
function startC1Round(r){
 const c=s.c1;c.round=r;c.heard=[];c.sold=[];c.earDone=false;c.selection=null;c.roundMoney=s.money;c.roundSafety=100-s.risk;c.minute=c1Base[r];c.snapshot=null;c.snapshot=c1Copy(s);
 if(r===3){c1Page('c1-midnight',chapter1Text.midnight,1440,1451,(p,i)=>({scene:i===0?'table':undefined,mood:i>=8?'tense':'normal'}));return}
 let intro=chapter1Text['r'+(r+1)+'intro'].slice();
 if(r===2&&c.earOwner==='ren')intro.splice(6,0,line('reception','他还问过玫瑰形状的耳饰。','He also asked about rose-shaped earrings.'));
 c1Page('c1-intro',intro,c1Base[r],c1Base[r]+7);
}
function c1Replay(){const r=s.c1.round;s=c1Copy(s.c1.snapshot);startC1Round(r)}
function c1Buyers(){return c1Offers[s.c1.round]||[]}
function c1Inquiry(){
 const c=s.c1,done=c.heard.length===c1Buyers().length;
 c1Page('c1-inquiry',[line('narrator',done?'绫已经听完了各位客人的报价。':'绫看了看大厅。',''+(done?'Aya has heard the guests’ offers.':'Aya looks around the room.'))],c.minute,c.minute);
}
function c1Talk(id){
 const c=s.c1;if(c.heard.includes(id))return;c.heard.push(id);
 let lines=chapter1Text['r'+(c.round+1)+id].slice();
 if(c.round===2&&id==='ren')lines.push(...chapter1Text[c.earOwner==='ren'?'r3renEar':'r3renNoEar']);
 if(c.round===2&&id==='rena'){
 const extra=c.earOwner==='rena'?line('rena','你给我的那枚耳环，我一直收着。','I’ve kept the earring you gave me.'):c.earOwner==='ren'?line('rena','那枚耳环现在在莲手里，对吧？','Ren has the earring now, doesn’t he?'):line('rena','那枚耳环，你还留着吗？','Do you still have the earring?');
 lines.splice(Math.max(1,lines.length-2),0,{...extra,emotion:'subtle'});
 }
 c1Page('c1-talk',lines,c.minute+1,c.minute+10,(p)=>({emotion:p.who==='rena'&&/耳环|漏掉/.test(p.text[0])?'subtle':undefined}));
}
function c1MidOffers(){
 const c=s.c1,counts={};for(const h of s.history){if(h.buyer>=0){const id=h.buyer===0?'ren':'rena';counts[id]=(counts[id]||0)+1}}
 for(const h of c.history){if(h.round!==3&&h.id!=='pass'){counts[h.id]=(counts[h.id]||0)+1}}
 const ids=Object.keys(counts),o=[];
 if(ids.length>=2)o.push({id:'full',price:ids.reduce((n,k)=>n+counts[k],0)>=3?80000:48000,safe:-12,label:L('完整调查及交易动向','Full investigation and transaction details')});
 if(counts.ren)o.push({id:'ren',price:counts.ren>=2?45000:27000,safe:-7,label:L('仅透露莲的实际进度','Ren’s actual progress only')});
 if(counts.rena)o.push({id:'rena',price:counts.rena>=2?50000:30000,safe:-8,label:L('仅透露玲奈的实际进度','Rena’s actual progress only')});
 o.push({id:'anon',price:ids.length?22000:11000,safe:-3,label:L('仅匿名外围消息','Anonymous peripheral information only')});return o
}
function c1Offer(){
 const c=s.c1;
 const p=c.round===3?chapter1Text.midnight.at(-1):line('narrator','要把这份情报卖给谁？','Who will buy this information?');
 c1Page('c1-offer',[p],c.minute,c.minute,()=>({mood:c.round===3?'tense':'normal'}));
}
function c1Choices(){return s.phase==='c1-ear-offer'?c1EarOffers:s.c1.round===3?c1MidOffers():c1Buyers().filter(x=>!s.c1.sold.includes(x.id))}
function c1Quote(o){const gain=100-clamp(s.risk-o.safe)-(100-s.risk);return L(yen(o.price)+' · 安全值 '+(gain>0?'+':'')+gain,yen(o.price)+' · Safety '+(gain>0?'+':'')+gain)}
function c1Trade(o,ear=false){
 const c=s.c1,r=c.round;
 if(!o){if(ear){c.earDone=true;c1Settle();return}
 if(c.sold.length){c1AfterMain();return}
 c.history.push({round:r,id:'pass',price:0,safe:0});
 const result=r===3?chapter1Text.midPass:r===1?chapter1Text.r2pass:[line('aya','还有时间。','There’s still time.')];
 c1Page('c1-result',result,c.minute+1,c.minute+2,()=>({mood:r===3?'tense':'normal'}));return}
 if(ear&&c.earOwner!=='held')return;if(!ear&&c.sold.includes(o.id))return;
 const before=100-s.risk;s.money+=o.price;s.risk=clamp(s.risk-o.safe);s.sales++;
 c.history.push({round:r,id:o.id,price:o.price,safe:100-s.risk-before,ear});
 if(ear)c.earOwner=o.id;else c.sold.push(o.id);
 if(r===1){c.photoOwner=o.id;if(o.id==='ren')c.flags.policeGala=true;if(o.id==='rena')c.flags.reporterGala=true}
 if(o.id==='ren'&&r!==3)c.attention.police++;if(o.id==='rena'&&r!==3)c.attention.reporter++;
 if(r===3){c.flags.midnightDisclosure=o.id;if(o.id==='full'||o.id==='ren')c.attention.police+=3;if(o.id==='full'||o.id==='rena')c.attention.reporter+=3}
 let result=ear?[line(o.id,o.id==='ren'?'我先替她保管。':'……谢谢你，绫。',o.id==='ren'?'I’ll keep it safe for her.':'…Thank you, Aya.')]:r===3?chapter1Text[{full:'fullResult',ren:'renResult',rena:'renaResult',anon:'anonResult'}[o.id]]:c1Results[r][o.id];
 if(r!==3)result=[...result,line('aya',o.safe<0?'好，成交。':'成交。','All right. It’s a deal.',false,o.safe<0?'awkward':'smile')];
 c1Page(ear?'c1-ear-result':'c1-result',result,c.minute+1,c.minute+2,(p)=>({mood:r===3?'tense':'normal',emotion:p.emotion||(r===3&&p.who==='aya'?'awkward':undefined)}));
}
function c1AfterMain(){
 if(s.c1.round===2&&s.c1.earOwner==='held'&&!s.c1.earDone){
 const p=[line('ren','如果你还留着那枚耳环，我想先替美咲保管。你开个价？','If you still have the earring, I’d like to keep it safe for Misaki. Name your price.'),line('aya','一万二。','Twelve thousand.'),line('ren','行。','All right.'),line('rena','五万。绫，卖给我吧。','Fifty thousand. Aya, sell it to me.'),line('aya','你真的很在乎它啊。','You really care about it, don’t you?'),{...line('rena','……对。','…Yes.'),emotion:'subtle'}];
 c1Page('c1-ear-talk',p,s.c1.minute+1,s.c1.minute+6);return
 }c1Settle();
}
function c1Settle(){
 const c=s.c1,delta=s.money-c.roundMoney,d=100-s.risk-c.roundSafety;
 c1Page('c1-settle',[line('narrator','本轮结算：'+yen(delta)+' · 安全值 '+(d>0?'+':'')+d,'Round settled: '+yen(delta)+' · Safety '+(d>0?'+':'')+d)],c.minute,c.minute);
}
function c1Next(){
 const c=s.c1;
 if(s.index<s.queue.length-1){s.index++;c1Now();render();return}
 switch(s.phase){
 case'c1-opening':startC1Round(0);break;
 case'c1-intro':case'c1-talk':c1Inquiry();break;
 case'c1-midnight':c1Offer();break;
 case'c1-result':if((c.round===0||c.round===2)&&c.sold.length>0&&c1Buyers().some(b=>!c.sold.includes(b.id)))c1Offer();else c1AfterMain();break;
 case'c1-ear-talk':c1Page('c1-ear-offer',[line('narrator','这枚耳环只能交给一个人。','The earring can only go to one person.')],c.minute,c.minute);break;
 case'c1-ear-result':c.earDone=true;c1Settle();break;
 case'c1-interlude':startC1Round(3);break;
 default:return
 }render()
}
function c1Continue(){const c=s.c1;if(c.round<2)startC1Round(c.round+1);else if(c.round===2)c1Page('c1-interlude',chapter1Text.interlude,1390,1435);else c1Page('c1-end',chapter1Text.ending,1470,1476,(p,i)=>({mood:i>=6?'tense':'normal',scene:i>=14?'table':undefined,endCard:i===chapter1Text.ending.length-1}));}
function c1Display(){
 const c=s.c1,minute=c1Now(),time=String(Math.floor(minute/60)%24).padStart(2,'0')+':'+String(minute%60).padStart(2,'0'),day=18+Math.floor(minute/1440),p=s.queue[s.index];
 $('chapter').textContent=tr(L('第一章','Chapter One'));$('chapterName').textContent=tr(L('第一章','CHAPTER ONE'));$('chapterTitle').querySelector('span').textContent='CHAPTER ONE';$('chapterTitle').hidden=!(s.phase==='c1-opening'&&s.index===0);
 $('clock').textContent=time;$('sceneDate').textContent=tr(L('12月'+day+'日 · '+time,'DEC '+day+' · '+time));$('turn').textContent=(s.phase==='c1-opening'?0:c.round+1)+' / 4';
 $('roundLabel').textContent=tr(s.phase==='c1-opening'?L('夜班','Night shift'):s.phase==='c1-interlude'?L('间歇','Interlude'):s.phase==='c1-end'?L('尾声','Epilogue'):c1Titles[c.round]);
 $('endTitle').textContent=tr(L('第一章结束','END OF CHAPTER ONE'));
 const evidence=$('evidence');evidence.hidden=true;
 if(s.phase==='c1-end'&&s.index===7){evidence.hidden=false;evidence.textContent=tr(L('监控调阅申请\n1989.12.16\n申请内容：12月15日晚七号桌附近录像\n申请方：警方 · 部门章','SURVEILLANCE REQUEST\n1989.12.16\nFootage: Table Seven, December 15\nApplicant: Police · Department seal'))}

 $('options').replaceChildren();$('next').hidden=false;
 if(s.phase==='c1-inquiry'){$('next').hidden=true;for(const b of c1Buyers())if(!c.heard.includes(b.id))option(L('与'+cast[b.id].name[0]+'交谈','Talk to '+cast[b.id].name[1]),null,()=>c1Talk(b.id));if(c.heard.length===c1Buyers().length)option(ui.deal,null,c1Offer);}
 else if(s.phase==='c1-offer'||s.phase==='c1-ear-offer'){
 $('next').hidden=true;const ear=s.phase==='c1-ear-offer';
 if(!ear&&(c.round===0||c.round===2)){$('roundLabel').textContent=tr(L('可出售给多人，请谨慎权衡收益与后果。','Multiple buyers allowed. Weigh the rewards and consequences carefully.'))}
 for(const o of c1Choices()){let title=o.label||L('卖给'+cast[o.id].name[0],'Sell to '+cast[o.id].name[1]);let sub=c1Quote(o);if(o.id==='wata')sub=L(sub[0]+' · 有时候，保障比情报更值钱。',sub[1]+' · Sometimes protection is worth more than intel.');option(title,sub,()=>c1Trade(o,ear))}
 option(!ear&&c.sold.length?L('结束交易','Finish trading'):ui.pass,null,()=>c1Trade(null,ear),'pass')
 }else if(s.phase==='c1-settle'){$('next').hidden=true;option(L('继续剧情','Continue story'),null,c1Continue);option(L('重玩本关','Replay this round'),null,c1Replay,'pass')}
 else if(s.phase==='c1-end'&&s.index===s.queue.length-1){$('next').hidden=true;option(L('第二章 · 敬请期待','Chapter Two · Coming soon'),null,()=>{},'pass');$('options').lastChild.disabled=true;option(ui.retry,null,()=>ask('reset'),'pass')}
}
