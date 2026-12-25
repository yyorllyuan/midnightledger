'use strict';
// Portraits are the existing production cel illustrations; do not replace identities with lookalikes.
const characterProfiles={
 aya:{name:L('绫','Aya'),role:L('调酒师 / 情报掮客','Bartender / Information broker'),personality:L('冷静、敏锐，擅长察言观色。','Composed, perceptive, and good at reading people.'),purpose:L('在各方之间周旋，积攒足够的财富，寻找离开月轮的机会。','Earn enough by dealing between factions and find a way out of Moonwheel.'),image:'assets/cast.png',panels:3,position:'left'},
 ren:{name:L('莲','Ren'),role:L('警察','Detective'),personality:L('好胜、急于证明自己，有时容易冲动。','Ambitious, eager to prove himself, and sometimes impulsive.'),purpose:L('查明美咲失踪的原因，挽回自己在警局的声誉。','Solve Misaki’s disappearance and restore his standing at the station.'),image:'assets/cast.png',panels:3,position:'center'},
 rena:{name:L('玲奈','Rena'),role:L('调查记者','Investigative journalist'),personality:L('独立、机敏，习惯独自行动。','Independent, sharp, and accustomed to working alone.'),purpose:L('寻找失踪的线人美咲，并继续追查她手中的消息。','Find her missing source Misaki and pursue the leads she was working on.'),image:'assets/cast.png',panels:3,position:'right'},
 misaki:{name:L('美咲','Misaki'),role:L('舞女 / 失踪者','Dancer / Missing person'),personality:L('舞台上明艳，对自己的私事却十分谨慎。','Radiant on stage, but discreet about her private life.'),purpose:L('失踪前曾为玲奈收集情报，具体计划尚不清楚。','She was gathering information for Rena before vanishing; her exact plans remain unclear.'),image:'chapter2-cast.png',panels:3,position:'left'},
 mori:{name:L('森','Mori'),role:L('舞团团长','Dance troupe director'),personality:L('直爽、热心，关心舞团的工作。','Outspoken, approachable, and concerned about the troupe.'),purpose:L('寻找失踪的舞团成员，维持舞团的正常演出。','Find her missing dancer and keep the troupe running.'),image:'character-senior.png',panels:2,position:'right'},
 kuro:{name:L('黑泽','Kurosawa'),role:L('月轮赌场老板','Owner of Moonwheel Casino'),personality:L('从容世故，不轻易表露真实想法。','Unhurried, worldly, and slow to reveal his true intentions.'),purpose:L('维持赌场的生意与人脉，保护自己的利益。','Keep the casino’s business and connections intact, and protect his interests.'),image:'chapter1-kuro.png',panels:2,position:'left'},
 wata:{name:L('渡边','Watanabe'),role:L('商人','Businessman'),personality:L('圆滑、谨慎，颇重商业信誉。','Diplomatic, cautious, and attentive to business reputation.'),purpose:L('保护商业客户的名声，避免不必要的麻烦。','Protect his clients’ reputations and avoid unnecessary trouble.'),image:'chapter1-guests.png',panels:2,position:'left'},
 miyata:{name:L('宫田','Miyata'),role:L('情报买家 / 赌场客人','Information buyer / Casino guest'),personality:L('礼貌寡言，谈生意时十分直接。','Polite and reserved, but direct when discussing business.'),purpose:L('代人收购有价值的消息，背后的委托人暂不明朗。','Acquire valuable information on behalf of others; his client remains unclear.'),image:'chapter1-guests.png',panels:2,position:'right'},
 shu:{name:L('修','Shu'),role:L('警察','Detective'),personality:L('寡言、谨慎，似乎藏着心事。','Reserved, cautious, and seemingly troubled.'),purpose:L('与某些旧案或调查有所联系，真正的目的尚不清楚。','Connected to certain investigations; his true objective remains unclear.'),image:'chapter2-cast.png',panels:3,position:'right'},
 takagi:{name:L('高木','Takagi'),role:L('警官 / 莲的上司','Inspector / Ren’s superior'),personality:L('资历深厚，为人处事暂不明朗。','A senior officer whose character has yet to become clear.'),purpose:L('其部门曾调阅七号桌监控，原因尚不明确。','His department requested footage of Table Seven; the reason is still unknown.'),image:'character-senior.png',panels:2,position:'left'}
};
const baseProfiles=['aya','ren','rena','misaki','mori'];
const profileOrder=[...baseProfiles,'kuro','wata','miyata','shu','takagi'];
function knownShu(){return !!(s.c1?.flags?.shuIdentified||s.c2?.flags?.shuMeeting)}
function profileFor(id){
 const p={...characterProfiles[id]};
 if(id==='shu'&&knownShu()&&s.chapter===1)p.purpose=L('曾出现在慈善晚宴的照片中，与案件的关系尚待确认。','Appeared in a charity gala photograph; his connection to the case is not yet confirmed.');
 if(id==='shu'&&!knownShu()){
  p.name=L('陌生警察','Unknown detective');
  p.purpose=L('深夜拜访黑泽，询问十五号晚上的事。','Visited Kurosawa after hours to ask about the night of the fifteenth.');
 }
 if(id==='takagi'&&s.c2?.flags?.mentorKnown){p.role=L('警官 / 莲的上司与恩师','Inspector / Ren’s superior and mentor')}
 if(id==='rena'&&s.c2?.flags?.reporter){p.role=L('调查记者 / 曾任卧底记者','Investigative journalist / Former undercover reporter');p.purpose=L('寻找美咲，似乎也没有放下十年前的案件。','Find Misaki; she also seems unable to let go of a case from ten years ago.')}
 if(id==='misaki'&&s.c2?.flags?.alias){p.purpose=L('失踪前曾为玲奈收集情报。现在的名字似乎并非本名。','Collected information for Rena before vanishing. Misaki appears not to be her original name.')}
 return p;
}
function characterIds(){
 if(!s.chapter)return [];
 const ids=new Set([...baseProfiles,...(s.peopleSeen||[])]),c=s.c1;
 // Reconstruct prior encounters when opening a save from before the dossier existed.
 if(s.chapter===2||s.phase!=='c1-opening')ids.add('kuro');
 if(s.chapter===2||c?.round>1||c?.round===1&&c?.heard?.includes('wata'))ids.add('wata');
 if(s.chapter===2||c?.round===3&&!['c1-midnight','c1-interlude'].includes(s.phase))ids.add('miyata');
 if(knownShu())ids.add('shu');
 if(s.chapter===2&&s.phase!=='c2-opening')ids.add('shu');
 if(s.c2?.flags?.takagi)ids.add('takagi');
 // Nothing is unlocked from a future dialogue page.
 for(const p of (s.queue||[]).slice(0,s.index+1)){
  if(characterProfiles[p.who])ids.add(p.who);
  if(s.chapter===2&&p.who==='ren'&&p.text?.[0]?.includes('他是我的恩师'))s.c2.flags.mentorKnown=true;
 }
 s.peopleSeen=profileOrder.filter(id=>ids.has(id));
 return s.peopleSeen;
}
function portraitChip(p,cls){
 const e=document.createElement('span');e.className=cls;e.style.backgroundImage='url("'+p.image+'")';e.style.backgroundSize=(p.panels*100)+'% 100%';e.style.backgroundPosition=p.position+' center';e.setAttribute('role','img');e.setAttribute('aria-label',tr(p.name));return e;
}
function renderCharacters(focusId=null){
 const list=$('characterList');list.replaceChildren();$('characterTitle').textContent=tr(L('人物介绍','Character dossiers'));$('closeCharacters').textContent=tr(L('返回游戏','Back to game'));
 for(const id of characterIds()){
  const p=profileFor(id),card=document.createElement('article');card.className='character-card';card.id='character-'+id;card.tabIndex=-1;
  card.append(portraitChip(p,'character-photo'));
  const body=document.createElement('div');body.className='character-copy';
  const name=document.createElement('h3');name.textContent=tr(p.name);body.append(name);
  const role=document.createElement('div');role.className='character-role';role.textContent=tr(p.role);body.append(role);
  for(const [key,value] of [[L('性格','Personality'),p.personality],[L('目的','Motivation'),p.purpose]]){
   const row=document.createElement('p'),label=document.createElement('b');label.textContent=tr(key)+'：';row.append(label,document.createTextNode(tr(value)));body.append(row);
  }
  card.append(body);list.append(card);
 }
 if(focusId){const card=$('character-'+focusId);if(card){card.focus({preventScroll:true});card.scrollIntoView({block:'nearest'})}}
}
function openCharacterArchive(id){renderCharacters();$('characterDialog').showModal();if(id){const card=$('character-'+id);card?.focus({preventScroll:true});card?.scrollIntoView({block:'nearest'})}}
function syncCharacters(){
 const ids=characterIds(),wrap=$('characterArchive'),strip=$('characterStrip');wrap.hidden=!s.chapter;
 if(!s.chapter)return;
 $('openCharacters').textContent=tr(L('人物介绍','Characters'))+' · '+ids.length;
 $('openCharacters').setAttribute('aria-label',tr(L('查看已解锁人物介绍','View discovered character dossiers')));
 // Keep the horizontal strip from jumping back to the start when a dialogue advances.
 const offset=strip.scrollLeft||0;strip.replaceChildren();
 for(const id of ids){
  const p=profileFor(id),b=document.createElement('button');b.className='character-chip';b.type='button';b.setAttribute('aria-label',tr(p.name));b.title=tr(p.name);b.append(portraitChip(p,'character-thumb'));
  const label=document.createElement('span');label.className='character-chip-name';label.textContent=tr(p.name);b.append(label);b.onclick=()=>openCharacterArchive(id);strip.append(b);
 }
 strip.scrollLeft=offset;if($('characterDialog').open)renderCharacters();
}
