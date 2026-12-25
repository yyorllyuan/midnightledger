'use strict';
const intelNames={
tab:L('七号桌酒单','Table Seven tab'),
ear:L('玫瑰金玫瑰耳环','Rose-gold rose earring'),
amend:L('改账记录','Account amendment'),
photo:L('慈善晚宴照片','Charity gala photograph'),
phone:L('美咲的电话记录','Misaki’s telephone record'),
surveillance:L('监控调阅申请','Surveillance request'),
midnight:L('调查及交易动向','Investigation and transaction details'),
witness:L('七号桌的争执证词','Table Seven testimony'),hotel2:L('汐见旅馆调查进展','Shiomi Inn inquiry'),casino2:L('月轮赌场的过去','Moonwheel’s past'),alias2:L('美咲的名字','Misaki’s name'),reporter2:L('玲奈十年前的调查','Rena’s investigation ten years ago'),kuro2:L('黑泽的调查动向','Kurosawa’s inquiry'),newspaper2:L('1979年的报纸','1979 newspaper')
};
const intelFields={
witness:[...c2Memory.map(p=>L((cast[p.who]?.name?.[0]||'旁白')+'：'+p.text[0],(cast[p.who]?.name?.[1]||'Narration')+': '+p.text[1]))],
hotel2:[L('美咲未办理入住。后来有人打听过那间房，身份未知。','Misaki did not check in. Someone later asked about the room; identity unknown.')],
casino2:[L('黑泽曾得到青岚集团资金支持，并表示早已还清。','Kurosawa received funding from Seiran Group and says it has been repaid.')],
alias2:[L('玲奈为美咲取了现在的名字，原名未知。','Rena gave Misaki her current name. Her former name is unknown.')],
reporter2:[L('玲奈曾卧底调查毒贩，十年前的惨案仍有疑点。','Rena was an undercover reporter investigating drug traffickers. Questions remain about the tragedy ten years ago.')],
kuro2:[L('黑泽在意谁正在调查美咲过去的身份。','Kurosawa is interested in who is investigating Misaki’s past.')],
newspaper2:[L('1979年：警方围剿毒贩行动发生惨案。官方称毒气泄漏后发生火灾，所有在场人员及家属死亡，部分遗体严重烧毁。','1979: A police raid ended in tragedy. Officials reported a gas leak followed by fire; all present were declared dead, with some remains badly burned.')],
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
L('拍摄时间：1989年10月；背面被纸质相框遮住','Date: October 1989; reverse covered by a paper mount'),
L('画面：边缘一名西装男子，五官清晰可辨','Image: A man in a suit at the edge of the frame; facial features clearly visible'),
L('来源：曾在晚宴现场帮忙的赌场接待员','Source: Casino receptionist who worked at the gala'),
L('接待员认为该男子与15日晚来过七号桌的人相似；尚未确认身份','The receptionist thinks he resembles the man who came to Table Seven on the 15th; identity unconfirmed')],
phone:[
L('日期：1989年12月15日 22:36','Date: December 15, 1989 · 22:36'),
L('使用人：美咲；办公室长途电话约三分钟','Caller: Misaki; office long-distance call, about three minutes'),
L('接听方：邻县汐见旅馆；备注：预留一间客房','Recipient: Shiomi Inn, neighbouring prefecture; note: reserve one room'),
L('来源：电话费用登记单复写联；尚未确认入住','Source: telephone expense carbon copy; actual check-in unconfirmed')],
surveillance:[
L('申请日期：1989年12月16日，早于正式报案','Request date: December 16, before the official missing-person report'),
L('申请范围：12月15日晚七号桌附近监控','Scope: footage near Table Seven on December 15'),
L('申请方：警方部门章，未署个人姓名','Applicant: police department seal; no individual name')]

};
function syncIntel(){
 const p=s.queue[s.index]||{},t=p.text?.[0]||'',before=s.intel||[];
 const ids=new Set(before);
 if(s.chapter===2){
 const f=s.c2.flags;ids.add('surveillance');if(f.witness)ids.add('witness');if(f.hotel)ids.add('hotel2');if(f.casino)ids.add('casino2');if(f.alias)ids.add('alias2');if(f.reporter)ids.add('reporter2');if(f.kuroReaction)ids.add('kuro2');if(f.newspaper)ids.add('newspaper2');
 }else if(!s.chapter){
  if(s.round>0||['inquiry','conversation','offer','confirm','result','ending'].includes(s.phase)||t.includes('酒单复写联：'))ids.add('tab');
  if(s.round===1&&(s.phase!=='intro'||t.includes('拿出一枚玫瑰耳环')))ids.add('ear');
  if(s.round>0||s.phase!=='intro'&&ids.has('tab')||t.includes('赌场老板黑泽的签字'))s.intelK=true;
 }else{
  ids.add('tab');ids.add('ear');s.intelK=true;
  const c=s.c1,r=c.round,afterIntro=s.phase!=='c1-intro';
  if(r>0||r===0&&s.phase!=='c1-opening'&&(afterIntro||s.index>=11))ids.add('amend');
  if(r>1||r===1&&(afterIntro||s.index>=8))ids.add('photo');
  if(r>2||r===2&&(afterIntro||s.index>=4))ids.add('phone');
  if(r===3&&(s.phase!=='c1-midnight'||s.index>=8))ids.add('midnight');
  if(s.phase==='c1-end'&&s.index>=7)ids.add('surveillance');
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
 for(const h of s.c1.history){if(h.round===3||h.id==='pass'||!cast[h.id])continue;const title=intelNames[h.ear?'ear':['amend','photo','phone'][h.round]],who=cast[h.id].name;result.push(L(who[0]+'：购得'+title[0],who[1]+': purchased '+title[1]))}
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
  if(id==='photo'&&s.c1.flags.galaHostKnown)fields.push(L('已确认主办方：青岚集团','Confirmed host: Seiran Group'));
  if(id==='photo'&&s.c2?.flags.shuMeeting)fields.push(L('修承认十五号晚与美咲谈过。','Shu acknowledged speaking with Misaki on the fifteenth.'));
  if(id==='photo'&&s.c1.flags.shuIdentified)fields.push(L('莲确认照片中的男人是修；尚不能证明他就是15日监控中的男子','Ren identifies the man in the photo as Shu; not proof he is the man in the December 15 footage'));
  if(id==='surveillance'&&s.c2?.flags.takagi)fields.push(L('修辨认出申请属于高木负责的部门；具体经办人未知。','Shu identifies the department headed by Takagi; the individual requester is unknown.'));
  if(id==='witness'&&s.c2?.buyers.length)fields.push(L('已出售给：'+s.c2.buyers.map(x=>cast[x].name[0]).join('、'),'Sold to: '+s.c2.buyers.map(x=>cast[x].name[1]).join(', ')));
  if(id==='kuro2'&&s.c2?.flags.kuroPrivate)fields.push(L('私人委托：留意打听美咲过去的人。','Private request: watch for anyone asking about Misaki’s past.'));
  const owner=intelOwner(id);if(owner)fields.push(owner);
  const ul=document.createElement('ul');for(const field of fields){const li=document.createElement('li');li.textContent=tr(field);ul.append(li)}entry.append(ul);list.append(entry);
 }
}
