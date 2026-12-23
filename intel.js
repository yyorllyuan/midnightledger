'use strict';
const intelNames={
tab:L('七号桌酒单','Table Seven tab'),
ear:L('玫瑰金玫瑰耳环','Rose-gold rose earring'),
amend:L('改账记录','Account amendment'),
photo:L('慈善晚宴照片','Charity gala photograph'),
search:L('美咲物品的打听记录','Inquiry about Misaki’s belongings'),
midnight:L('调查及交易动向','Investigation and transaction details')
};
const intelFields={
tab:[
L('交易日期：1989年12月15日 22:49','Transaction: December 15, 1989 · 22:49'),
L('地点：七号桌','Location: Table Seven'),
L('消费：两杯酒','Order: Two drinks'),
L('原付款账户：员工招待账户（当晚无员工招待安排）','Original payer: Staff hospitality account (no staff reception scheduled)')],
ear:[
L('物品：一枚玫瑰金、玫瑰形耳环','Item: One rose-gold, rose-shaped earring'),
L('所属：美咲；舞团成员及赌场常客均认得','Owner: Misaki; recognized by the troupe and casino regulars'),
L('绫持有一枚；来源尚未公开','Aya holds one; its origin has not been disclosed')],
amend:[
L('原交易：1989年12月15日 22:49 · 七号桌 · 两杯酒','Original: December 15, 1989 · 22:49 · Table Seven · Two drinks'),
L('原付款账户：已停用的员工招待账户','Original payer: Inactive staff hospitality account'),
L('原审批签字：K（赌场老板黑泽）','Original authorization: K (Kurosawa, casino owner)'),
L('修改时间：12月16日上午','Amended: Morning of December 16'),
L('修改后付款方：月轮赌场','New payer: Moonwheel Casino'),
L('修改申请单位：青岚集团','Requesting company: Seiran Group'),
L('具体经办人：未注明','Individual requester: Not specified')],
photo:[
L('照片背面：青岚集团慈善晚宴 · 1989年10月','Reverse inscription: Seiran Group Charity Gala · October 1989'),
L('画面：边缘一名男子，侧脸部分被挡住','Image: A man at the edge of the frame, face partly obscured'),
L('来源：曾在晚宴现场帮忙的赌场接待员','Source: Casino receptionist who worked at the gala'),
L('接待员认为该男子与15日晚来过七号桌的人相似；尚未确认身份','The receptionist thinks he resembles the man who came to Table Seven on the 15th; identity unconfirmed')],
search:[
L('询问时间：12月18日下午','Inquiry: Afternoon of December 18'),
L('对象：舞团团长森','Contact: Mori, troupe director'),
L('所询物品：美咲遗留的信封、首饰等随身物件','Items sought: Misaki’s belongings, including envelopes and jewelry'),
L('对方未出示证件，自称替熟人寻找物品；森不认识他','The visitor showed no identification, claimed to be asking for an acquaintance, and was unknown to Mori'),
L('森未交出任何物品','Mori did not hand over any belongings')]
};
function syncIntel(){
 const p=s.queue[s.index]||{},t=p.text?.[0]||'',before=s.intel||[];
 const ids=new Set(before);
 if(!s.chapter){
  if(s.round>0||['inquiry','conversation','offer','confirm','result','ending'].includes(s.phase)||t.includes('酒单复写联：'))ids.add('tab');
  if(s.round===1&&(s.phase!=='intro'||t.includes('拿出一枚玫瑰耳环')))ids.add('ear');
  if(s.round>0||s.phase!=='intro'&&ids.has('tab')||t.includes('赌场老板黑泽的签字'))s.intelK=true;
 }else{
  ids.add('tab');ids.add('ear');s.intelK=true;
  const c=s.c1,r=c.round,afterIntro=s.phase!=='c1-intro';
  if(r>0||r===0&&s.phase!=='c1-opening'&&(afterIntro||s.index>=11))ids.add('amend');
  if(r>1||r===1&&(afterIntro||s.index>=8))ids.add('photo');
  if(r>2||r===2&&(afterIntro||t.includes('她做得对')||s.index>=8))ids.add('search');
  if(r===3&&(s.phase!=='c1-midnight'||s.index>=8))ids.add('midnight');
 }
 s.intel=[...ids];
 $('openIntel').textContent=tr(L('情报档案','Intel archive'))+' · '+ids.size;
 $('openIntel').setAttribute('aria-label',tr(L('查阅已获得的情报','Review discovered intel')));
 $('intelTitle').textContent=tr(L('情报档案','Intel archive'));
 $('closeIntel').textContent=tr(L('返回游戏','Back to game'));
 if($('intelDialog').open)renderIntel();
}
function intelOwner(id){
 if(id==='ear'){
 const owner=s.chapter?s.c1.earOwner:({0:'ren',1:'rena'}[s.history.find(x=>x.round===1)?.buyer]||'held');
 return owner==='held'?L('实物状态：仍由绫保管','Physical item: Held by Aya'):L('实物状态：已交给'+cast[owner].name[0],'Physical item: Given to '+cast[owner].name[1]);
 }
 if(id==='photo'){
 const owner=s.c1.photoOwner;
 return owner==='held'?L('实物状态：仍由绫保管','Physical item: Held by Aya'):L('实物状态：已交给'+cast[owner].name[0],'Physical item: Given to '+cast[owner].name[1]);
 }
}
function midnightFields(){
 const result=[L('宫田询问谁对美咲的事情感兴趣，以及他们知道了多少。','Miyata wants to know who is interested in Misaki and how much they know.')];
 for(const h of s.history){if(h.buyer>=0){const who=cast[h.buyer===0?'ren':'rena'].name;result.push(L(who[0]+'：序章购得'+intelNames[h.round===0?'tab':'ear'][0],who[1]+': purchased '+intelNames[h.round===0?'tab':'ear'][1]+' in the prologue'))}}
 for(const h of s.c1.history){if(h.round===3||h.id==='pass'||!cast[h.id])continue;const title=intelNames[h.ear?'ear':['amend','photo','search'][h.round]],who=cast[h.id].name;result.push(L(who[0]+'：购得'+title[0],who[1]+': purchased '+title[1]))}
 if(result.length===1)result.push(L('尚无已成交的非公开交易记录。','No completed private transactions yet.'));
 return result;
}
function renderIntel(){
 const list=$('intelList');list.replaceChildren();
 if(!s.intel?.length){const p=document.createElement('p');p.textContent=tr(L('暂无已获得的情报。','No intel discovered yet.'));list.append(p);return}
 for(const id of Object.keys(intelNames).filter(id=>s.intel.includes(id))){
  const entry=document.createElement('details');entry.className='intel-entry';
  const title=document.createElement('summary');title.textContent=tr(intelNames[id]);entry.append(title);
  const fields=id==='midnight'?midnightFields():[...intelFields[id]];
  if(id==='tab'&&s.intelK)fields.push(L('复写联残存签字：K（赌场老板黑泽）','Visible signature on carbon copy: K (Kurosawa, casino owner)'));
  const owner=intelOwner(id);if(owner)fields.push(owner);
  const ul=document.createElement('ul');for(const field of fields){const li=document.createElement('li');li.textContent=tr(field);ul.append(li)}entry.append(ul);list.append(entry);
 }
}
