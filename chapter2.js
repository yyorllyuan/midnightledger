'use strict';
Object.assign(cast,{
 shu:{name:L('修','Shu'),role:L('警察','Detective'),portrait:2},
 misaki:{name:L('美咲','Misaki'),role:L('舞女','Dancer'),portrait:0},
 stranger:{name:L('戴帽子的男人','Man in a cap'),role:L('','')}
});
const C2=(who,zh,en,extra={})=>({...line(who,zh,en),...extra});
const c2Titles={opening:L('深夜来客','Late-night visitor'),business:L('月轮赌场的过去','Moonwheel’s past'),hotel:L('没有等到的人','The missing guest'),confront:L('警察之间的争执','The detectives'),memory:L('七号桌的争执','The argument at Table Seven'),witness:L('七号桌的争执证词','Table Seven testimony'),monitor:L('监控调阅记录','Surveillance request'),ren:L('莲的调查','Ren’s investigation'),rena:L('旧日的名字','A former name'),ear:L('玫瑰耳环','Rose earring'),trust:L('情报的流向','Where the information went'),kuro:L('黑泽的调查','Kurosawa’s investigation'),reporter:L('十年前的记者','The reporter ten years ago'),miyata:L('宫田再次出现','Miyata returns'),disclosure:L('调查者的最新动向','Investigation updates'),ending:L('旧报纸','The old newspaper'),settle:L('第二章结束','End of Chapter Two')};
const c2Witness=[
 {id:'ren',price:60000,safe:-8},{id:'rena',price:85000,safe:-9},{id:'kuro',price:20000,safe:2}
];
const c2Memory=[
 C2('narrator','美咲穿着便服，与一名戴鸭舌帽的男人坐在七号桌。绫端着两杯酒走了过去。','Misaki, dressed in ordinary clothes, sits at Table Seven with a man in a cap. Aya brings them two drinks.'),
 C2('aya','二位慢用。','Enjoy your drinks.'),
 C2('misaki','谢谢。','Thank you.'),
 C2('narrator','绫回到不远处的吧台。两人的交谈逐渐变得激烈。','Aya returns to the nearby bar. Their conversation grows heated.'),
 C2('stranger','这些材料已经足够让他们开始调查了。','This evidence is enough to get an investigation started.'),
 C2('misaki','不行。现在还不能交出去。','No. We can’t hand it over yet.'),
 C2('stranger','你知道我等这个机会等了多久吗？','Do you know how long I’ve waited for this chance?'),
 C2('misaki','那里面还有我的资料。','My information is in there too.'),
 C2('stranger','你的名字可以处理掉。','We can remove your name.'),
 C2('misaki','这不是名字的问题。他们只要顺着查下去，就会知道我以前是谁。','It’s not about the name. If they follow the trail, they’ll find out who I used to be.'),
 C2('stranger','我会尽量避免这种情况。','I’ll do everything I can to prevent that.'),
 C2('misaki','你拿什么保证？','How can you guarantee that?'),
 C2('narrator','男人沉默了几秒。','The man falls silent for a few seconds.'),
 C2('misaki','而且这不只是我一个人的事。我不能把她也牵扯进来。','And this isn’t just about me. I can’t drag her into it as well.'),
 C2('stranger','那你打算怎么办？我们不可能一直等下去。','Then what do you suggest? We can’t keep waiting.'),
 C2('misaki','再给我一点时间。','Give me a little more time.'),
 C2('narrator','男人看了一眼手表。','The man checks his watch.'),
 C2('stranger','换个地方说吧。','Let’s talk somewhere else.'),
 C2('narrator','美咲拿起手提包，两人匆匆离开。','Misaki picks up her handbag. They leave in a hurry.')
];
function c2Page(phase,lines,from,to=from,decorate=()=>({})){
 const c=s.c2; c.minute=from;queue('c2-'+phase,lines.map((p,i)=>({...p,...decorate(p,i),minute:Math.floor(from+(to-from)*i/Math.max(1,lines.length-1))})));
}
function c2Has(id){return s.c2.buyers.includes(id)}
function c2Photo(){return s.c1.photoOwner==='ren'}
function c2Hotel(){return !!s.c1.flags.phone_rena}
function c2Ear(){return s.history.some(h=>h.round===1&&h.buyer===1)}
function c2Recover(id,amount){const c=s.c2;if(c.recovery[id])return;c.recovery[id]=true;s.risk=clamp(s.risk-amount)}
function startChapterTwo(){
 if(s.chapter===2||s.phase!=='c1-end'||s.index!==s.queue.length-1)return;
 const start=c1Copy(s);start.c1.snapshot=null;
 s.chapter=2;s.ending=false;s.c2={start,minute:40,buyers:[],selected:[],history:[],flags:{},recovery:{},startMoney:s.money,startSafety:100-s.risk,refusals:s.c1.flags.seiranRefusals||0};
 c2Opening();
}
function c2Opening(){c2Page('opening',[
 C2('narrator','赌场即将结束营业，几盏吊灯已经熄灭。绫正在清点酒水账目。','The casino is about to close. Several chandeliers are dark. Aya is checking the drinks ledger.'),
 C2('narrator','一个穿着深色大衣的男人从黑泽的办公室走了出来。','A man in a dark coat emerges from Kurosawa’s office.'),
 C2('shu','麻烦给我一杯水。','A glass of water, please.'),
 C2('aya','当然。','Of course.'),
 C2('shu','谢谢。','Thank you.'),
 C2('aya','这么晚了，还在谈生意？','Still doing business at this hour?'),
 C2('shu','一点工作上的事。','Just a work matter.'),
 C2('aya','您不是这里的常客吧？','You’re not a regular here, are you?'),
 C2('shu','算不上。','Not really.'),
 C2('narrator','男人喝完水，看了一眼大厅里的七号桌。','The man finishes his water and glances at Table Seven.'),
 C2('shu','晚安。','Good night.'),
 C2('aya','慢走。','Take care.'),
 C2('narrator','男人离开后，黑泽从办公室走了出来。','After he leaves, Kurosawa comes out of his office.'),
 C2('kuro','还没回去？','Still here?'),
 C2('aya','快了。刚才那位先生是？','Almost done. Who was that gentleman?'),
 C2('kuro','警察。来问十五号晚上的事情。','A detective. Asking about the night of the fifteenth.'),
 C2('aya','他也是来查监控的？','Was he here about the surveillance footage too?'),
 C2('kuro','他想看看十六号的那份调阅申请。','He wanted to see the request from the sixteenth.'),
 C2('aya','查出是谁了？','Did he find out who sent it?'),
 C2('kuro','他说那是高木警官负责的部门。','He said it was the department headed by Inspector Takagi.',{reveal:'takagi'}),
 C2('aya','高木？那不是莲的上司吗？','Takagi? Isn’t that Ren’s superior?'),
 C2('kuro','他们警察之间的事情，就让他们自己解决吧。','Let the police sort out their own affairs.'),
 C2('narrator','黑泽回到办公室。','Kurosawa returns to his office.')
 ],40,50)}
function c2Business(){c2Page('business',[
 C2('narrator','赌场尚未正式营业，黑泽坐在吧台边看报纸。','The casino has not opened yet. Kurosawa reads a newspaper at the bar.'),
 C2('kuro','给我一杯咖啡吧。','A coffee, please.'),
 C2('aya','今天不喝酒？','No drink today?'),
 C2('kuro','晚上还有客人。','I have guests coming tonight.'),
 C2('narrator','绫为黑泽倒了一杯咖啡。','Aya pours him a coffee.'),
 C2('aya','对了，您当初为什么会想到开赌场？','By the way, what made you open a casino in the first place?'),
 C2('kuro','那时候有钱的人太多，总得有人帮他们花掉。','There were too many people with money. Someone had to help them spend it.'),
 C2('aya','听起来倒是门好生意。','Sounds like good business.'),
 C2('kuro','刚开始可没有现在这么容易。租金、装修、人脉，哪一样都不便宜。','It wasn’t this easy at first. Rent, furnishings, connections—none of it was cheap.'),
 C2('aya','所以您当时找了投资人？','So you found an investor?'),
 C2('kuro','青岚集团。','Seiran Group.'),
 C2('aya','原来他们也做赌场生意。','So they were in the casino business too.'),
 C2('kuro','他们做过的生意，比你想象的多。','They’ve been in more lines of business than you think.'),
 C2('aya','那现在呢？','And now?'),
 C2('kuro','早就还清了。现在月轮是我的。','I paid them back long ago. Moonwheel is mine now.',{reveal:'casino'}),
 C2('narrator','黑泽合上报纸，喝完咖啡。','Kurosawa folds his newspaper and finishes the coffee.'),
 C2('kuro','对了，今天的咖啡不错。','By the way, good coffee today.')
 ],1110,1120)}
function c2HotelScene(){const lines=[C2('narrator','赌场开始营业，吧台的电话响起。','The casino is open. The telephone under the bar rings.',{scene:'phone',ring:true}),C2('aya','月轮赌场，您好。','Moonwheel Casino, hello.',{scene:'phone'})];
 if(c2Hotel())lines.push(
 C2('rena','是我。帮我留个位置，晚一点过去。','It’s me. Save me a seat; I’ll be there later.'),
 C2('aya','你在外面？','Are you out somewhere?'),
 C2('rena','刚从那家旅馆出来。','I just left that inn.'),
 C2('aya','找到她了？','Did you find her?'),
 C2('rena','没有。房间确实有人预订过，但她没有办理入住。','No. A room was reserved, but she never checked in.'),
 C2('aya','白跑一趟？','A wasted trip?'),
 C2('rena','也不算。后来还有人去问过那间房的情况。','Not entirely. Someone else came asking about the room later.',{reveal:'hotel'}),
 C2('aya','知道是谁吗？','Any idea who?'),
 C2('rena','还不知道。晚上见面再说。','Not yet. I’ll see you tonight.'));
 else lines.push(C2('rena','绫，今晚有空吗？','Aya, are you free tonight?'),C2('aya','对你当然有。','For you, of course.'),C2('rena','给我留个位置吧，我有些事情想问你。','Save me a seat. I have a few things to ask.'),C2('aya','老位置？','The usual spot?'),C2('rena','嗯，晚点见。','Yes. See you later.'));
 lines.push(C2('narrator','电话挂断。','The caller hangs up.',{scene:'phone'}));c2Page('hotel',lines,1180,1186)}
function c2Confront(){if(!c2Photo()){c2Recall();return}
 c2Page('confront',[
 C2('narrator','莲来到吧台前。','Ren comes to the bar.'),
 C2('aya','山崎十二年，少放点冰？','Yamazaki 12, a little less ice?'),
 C2('ren','今天不放冰。','No ice today.',{emotion:'angry'}),
 C2('aya','心情不好？','Bad mood?'),
 C2('ren','别提了。我今天去找了修。','Don’t ask. I went to see Shu today.'),
 C2('narrator','莲向绫讲起今天在警局发生的争执。','Ren recounts the argument at the police station.'),
 C2('ren','十月的慈善晚宴，你也在场？','You were at the charity gala in October?'),
 C2('shu','你从哪儿知道的？','Where did you hear that?'),
 C2('ren','这不重要。十五号晚上，你是不是去见过那个失踪的舞女？','That’s not important. Did you meet the missing dancer on the night of the fifteenth?'),
 C2('narrator','修沉默。','Shu says nothing.'),
 C2('ren','我在问你话。','I’m asking you a question.',{emotion:'angry'}),
 C2('shu','我确实和她谈过。','I did speak to her.'),
 C2('ren','谈什么？','About what?'),
 C2('shu','这个我不能告诉你。','I can’t tell you that.'),
 C2('ren','一个月前你举报我，现在又出现在我的案子里。你到底在干什么？','A month ago you reported me, and now you turn up in my case. What the hell are you doing?',{emotion:'angry'}),
 C2('shu','莲，你最好不要再查下去了。','Ren, you’d better stop digging.'),
 C2('ren','你说什么？','What did you say?',{emotion:'angry'}),
 C2('shu','这件事没有你想得那么简单。','This isn’t as simple as you think.'),
 C2('ren','那你倒是说清楚啊！','Then explain it to me!',{emotion:'angry'}),
 C2('narrator','修没有回答。','Shu doesn’t answer.'),
 C2('ren','她现在下落不明，你却在这里跟我说这些？','She is missing and this is all you have to say?',{emotion:'angry'}),
 C2('shu','我现在不能告诉你。','I can’t tell you right now.'),
 C2('ren','行，那我们换个地方谈。','Fine. We’ll talk somewhere else.',{emotion:'angry'}),
 C2('narrator','莲愤怒地离开办公室。画面回到吧台。','Ren storms out of the office. Back at the bar.'),
 C2('aya','看来你们聊得不太愉快。','Sounds like that didn’t go well.'),
 C2('ren','他肯定有什么事情瞒着我。','He’s definitely hiding something.',{reveal:'shuMeeting'})
 ],1220,1235,(p,i)=>({mood:i>=6&&i<=23?'tense':'normal',scene:i>=6&&i<=23?'office':undefined}))}
function c2Recall(){c2Page('memory',[C2('narrator','绫擦拭着酒杯，视线落在七号桌的位置。她想起了四天前。','Aya polishes a glass and looks toward Table Seven. She recalls four nights earlier.'),...c2Memory.map((p,i)=>({...p,scene:'table',flashback:'DEC 15 · 22:49',reveal:i===c2Memory.length-1?'witness':undefined}))],1260,1273)}
function c2OfferWitness(){s.c2.selected=[];c2Page('witness',[C2('narrator','这份证词，你准备卖给谁？','Who will you sell this testimony to?')],1275)}
function c2Quote(o){return L(yen(o.price)+' · 安全值 '+(o.safe>0?'+':'')+o.safe,yen(o.price)+' · Safety '+(o.safe>0?'+':'')+o.safe)}
function c2Record(o,kind){const c=s.c2,before=100-s.risk;s.money+=o.price;s.risk=clamp(s.risk-o.safe);s.sales++;c.history.push({kind,id:o.id,price:o.price,safe:100-s.risk-before})}
function c2ConfirmWitness(){const c=s.c2;if(s.phase!=='c2-witness'||!c.selected.some(id=>id==='ren'||id==='rena'))return;c.buyers=c2Witness.filter(o=>c.selected.includes(o.id)).map(o=>o.id);c.selected=[];for(const o of c2Witness.filter(o=>c.buyers.includes(o.id)))c2Record(o,'witness');if(c2Has('kuro')){c.flags.kuroTrust=(s.c1.flags.kuroTrust||0)+1;c.flags.casinoDependency=(s.c1.flags.casinoDependency||0)+1;s.trust=clamp(s.trust+2)}if(c2Has('ren'))c2Ren();else c2AfterRen()}
function c2Ren(){c2Page('ren',c2Photo()?[
 C2('ren','难怪他什么都不肯告诉我。','No wonder he wouldn’t tell me anything.',{emotion:'angry'}),
 C2('aya','你打算怎么办？','What are you going to do?'),
 C2('ren','我要把这件事汇报上去。他既然不肯跟我说，那就让上面的人来问他。','I’m reporting this. If he won’t talk to me, let the people upstairs question him.')
 ]:[
 C2('ren','听起来，他们手里应该有一份很重要的材料。','It sounds as though they had some very important evidence.'),
 C2('aya','而且美咲并不愿意让它公开。','And Misaki didn’t want it made public.'),
 C2('ren','看来得先弄清楚那个男人是谁。','I need to find out who that man is.')
 ],1280,1283)}
function c2MonitorOffer(){c2Page('monitor',[C2('narrator','是否将高木所在部门于12月16日调阅监控的消息出售给莲？','Sell Ren the information about Takagi’s department requesting footage on December 16?')],1284)}
function c2Monitor(sell){if(s.phase!=='c2-monitor')return;let c=s.c2;c.flags.monitor=sell;c.flags.renRoute=c2Photo()?(sell?'alliance':'reportShu'):(sell?'solo':'unknown');if(!sell){c2AfterRen();return}
 c2Record({id:'ren',price:15000,safe:2},'monitor');
 c2Page('monitor-result',[
 C2('aya','等一下。我这里还有一份东西，你或许会感兴趣。','Wait. I have something else you might be interested in.'),
 C2('ren','什么东西？','What is it?'),
 C2('narrator','绫将监控调阅申请递给莲。','Aya hands Ren the surveillance request.'),
 C2('ren','高木警官？','Inspector Takagi?',{emotion:'angry'}),
 C2('aya','怎么了？','What’s wrong?'),
 C2('ren','他是我的恩师。我当初能成为警察，也是多亏了他。上个月出了那种事，还是他帮我说的话。','He’s my mentor. I owe him my career. After what happened last month, he was the one who spoke up for me.'),
 C2('aya','他好像比你更早知道美咲的事情。','It looks as if he knew about Misaki before you did.'),
 C2('narrator','莲沉默下来，重新确认文件上的日期。','Ren falls silent and checks the date again.'),
 C2('ren',c2Photo()?'看来我得再找修谈一次。':'这件事我得自己查清楚。先别告诉其他人。',c2Photo()?'Looks like I need to speak to Shu again.':'I need to look into this myself. Don’t tell anyone else yet.')
 ],1285,1295)}
function c2AfterRen(){if(c2Has('rena'))c2Rena();else c2AfterRena()}
function c2Rena(){c2Page('rena',[
 C2('narrator','玲奈听完了完整的争执证词。她的手微微颤抖，有些不稳地将酒杯放在吧台上。','Rena hears the complete testimony. Her hand trembles slightly as she sets her glass unsteadily on the bar.'),
 C2('aya','她以前用过别的名字？','Did she used to go by another name?'),
 C2('narrator','玲奈沉默片刻。','Rena is quiet for a moment.'),
 C2('rena','美咲这个名字是我给她取的。已经用了很多年了。','I gave her the name Misaki. She’s used it for years.',{emotion:'subtle',reveal:'alias'}),
 C2('narrator','绫没有继续追问，只是微微一笑。','Aya doesn’t press her, only smiles slightly.'),
 C2('aya','我对你们俩的故事越来越感兴趣了。','I’m getting more and more interested in your story.',{emotion:'smile'}),
 C2('narrator','玲奈低头看着酒杯，没有说话。','Rena looks down at her glass without speaking.')
 ],1300,1306)}
function c2RenaEar(){c2Page('ear',[
 C2('rena','你还记得那枚耳环吗？','Do you remember that earring?'),
 C2('aya','当然。','Of course.'),
 C2('rena','那是我送给她的。她以前还嫌玫瑰太俗气呢。','I gave it to her. She used to say roses were terribly tacky.'),
 C2('aya','结果还是戴了这么久。','And she’s worn it all this time.'),
 C2('narrator','玲奈露出一个很轻的笑容。','A faint smile crosses Rena’s face.'),
 C2('rena','是啊。','Yes.'),
 C2('aya','你们认识很久了？','You’ve known each other a long time?'),
 C2('rena','我认识她的时候，她连酒都不会喝呢。','When I met her, she couldn’t even drink.',{emotion:'subtle',reveal:'earMemory'})
 ],1307,1314)}
function c2Trust(){c2Page('trust',[C2('rena','这件事，你还告诉过别人吗？','Have you told anyone else about this?')],1315)}
function c2AnswerTrust(truth){if(s.phase!=='c2-trust')return;const others=s.c2.buyers.filter(id=>id!=='rena');s.c2.flags.renaTold=truth?others.slice():null;s.c2.flags.renaTrust=truth?1:-1;const a=[];
 if(truth){a.push(C2('aya',others.length?'我也卖给了'+others.map(id=>cast[id].name[0]).join('和')+'。':'没有。',others.length?'I also sold it to '+others.map(id=>cast[id].name[1]).join(' and ')+'.':'No.'));
 if(others.includes('ren'))a.push(C2('rena','莲？……希望他不会急着把这件事汇报上去。','Ren? …I hope he doesn’t rush to report it.'));
 if(others.includes('kuro'))a.push(C2('rena','黑泽先生也知道了啊。','So Mr Kurosawa knows too.'));
 if(!others.length)a.push(C2('rena','知道了。','I see.'))}
 else a.push(C2('aya','你知道的，我不会随便透露客人的事情。','You know I don’t disclose my customers’ business.'),C2('rena','也是。','Fair enough.'));
 c2Page('trust-result',a,1316,1319)}
function c2AfterRena(){if(c2Has('kuro'))c2Kuro();else c2AfterKuro()}
function c2Kuro(){s.c2.flags.kuroPrivate=s.c1.history.some(h=>h.id==='kuro'&&h.round!==3)&&100-s.risk>=45;
 let a=[
 C2('aya','您的马爹利蓝带。','Your Martell Cordon Bleu.'),
 C2('kuro','谢谢。','Thank you.'),
 C2('narrator','黑泽听完了争执证词。','Kurosawa listens to the testimony.'),
 C2('kuro','她提到了自己以前的身份？','She mentioned her former identity?'),
 C2('aya','是的。','Yes.'),
 C2('kuro','有意思。','Interesting.'),
 C2('aya','您不关心那个男人是谁吗？','Aren’t you interested in who the man was?'),
 C2('kuro','这个倒不难查。','That should be easy enough to find out.'),
 C2('aya','那您更在意什么？','What interests you more, then?'),
 C2('kuro','我想知道，有谁在调查她以前的事情。','I want to know who’s looking into her past.',{reveal:'kuroReaction'}),
 C2('narrator','黑泽将装有现金的信封放在吧台上。','Kurosawa places an envelope of cash on the bar.')];
 if(s.c2.flags.kuroPrivate)a.push(C2('kuro','最近如果还有人在打听那个舞女以前的事情，记得告诉我。','If anyone else asks about that dancer’s past, let me know.'),C2('aya','您也在调查她？','Are you investigating her as well?'),C2('kuro','我只是想确认一件事。','I just want to confirm something.'),C2('aya','什么事？','What?'),C2('kuro','看看是不是遇见了老熟人。','Whether an old acquaintance has turned up.',{reveal:'kuroPrivate'}));
 c2Page('kuro',a,1320,1328)}
function c2AfterKuro(){if(c2Has('rena'))c2Reporter();else c2Miyata()}
function c2Reporter(){c2Page('reporter',[
 C2('narrator','绫为玲奈调了一杯曼哈顿。','Aya mixes Rena a Manhattan.'),
 C2('aya','十年前围剿毒贩的那个案子，你是当年的卧底记者吧？','That raid on the drug gang ten years ago—you were the undercover reporter, weren’t you?'),
 C2('rena','是啊，很难忘的一段经历。','Yes. An experience I’ll never forget.'),
 C2('aya','可惜啊，参与行动的警察最后都牺牲了。','Such a shame. None of the officers involved made it out.'),
 C2('aya','那段时间你的报道几乎每天都登在报纸上。后来突然就没有消息了。','Your reports were in the paper nearly every day back then. Then suddenly nothing.'),
 C2('rena','该死的人都死了，报社也觉得没有继续报道的必要。','The people who deserved to die were dead. The paper saw no reason to keep covering it.'),
 C2('aya','你也是这么想的？','Is that what you thought?'),
 C2('narrator','玲奈喝了一口酒。','Rena takes a sip.'),
 C2('rena','我当时在那里待了很久，但最后却是这样的收场。很多事情，我之前一直不敢查。','I spent a long time there, and that was how it ended. There were things I never dared look into before.',{emotion:'subtle'}),
 C2('aya','那现在呢？','And now?'),
 C2('narrator','玲奈笑了笑，没有正面回答。','Rena smiles faintly but doesn’t answer.'),
 C2('rena','再给我加一点酒吧。','A little more, please.'),
 C2('aya','好。','Of course.'),
 C2('aya','她对这个舞女异常在意。还有……她似乎还没放下十年前的案子。','She’s unusually concerned about that dancer. And… she still hasn’t let go of the case from ten years ago.',{reveal:'reporter'})
 ],1330,1343)}
function c2Miyata(){c2Page('miyata',[
 C2('narrator','宫田来到吧台，脱下手套，在平常的位置坐下。','Miyata takes off his gloves and sits in his usual spot.'),
 C2('miyata','晚上好，绫小姐。','Good evening, Miss Aya.'),
 C2('aya','晚上好。还是麦卡伦十二年？','Good evening. Macallan 12, as usual?'),
 C2('miyata','嗯，不加冰。','Yes. Neat.'),
 C2('aya','今天想买酒，还是买点别的？','Here for a drink, or something else?'),
 C2('miyata','最近似乎有不少人在打听月轮赌场以前的事情。','Quite a few people seem to be asking about Moonwheel’s past lately.'),
 C2('aya','赌场里每天都有很多有意思的事情。','Interesting things happen in a casino every day.'),
 C2('miyata','如果有什么值得我知道的消息，价格方面好商量。','If you have anything worth my knowing, we can discuss the price.')
 ],1395,1402)}
function c2DisclosureOffers(){
 const c=s.c2,offers=[];
 if(c2Has('ren'))offers.push({id:'ren',price:c.flags.monitor||c2Photo()?65000:35000,safe:c.flags.monitor||c2Photo()?-6:-4,label:L('莲的调查进展','Ren’s investigation progress')});
 if(c2Has('rena')||c.flags.hotel)offers.push({id:'rena',price:c2Has('rena')?100000:45000,safe:c2Has('rena')?-9:-4,label:L(c2Has('rena')?'玲奈的调查进展':'玲奈的旅馆调查','Rena’s '+(c2Has('rena')?'investigation progress':'inn inquiry'))});
 if(c2Has('kuro'))offers.push({id:'kuro',price:c.flags.kuroPrivate?85000:30000,safe:c.flags.kuroPrivate?-8:-3,label:L(c.flags.kuroPrivate?'黑泽的私人调查动向':'黑泽对证词的反应',c.flags.kuroPrivate?'Kurosawa’s private inquiry':'Kurosawa’s reaction')});
 const safety=100-s.risk;let mult=safety<35?1.2:safety<50?1.1:1;
 return safety<15?[]:offers.map(o=>({...o,price:Math.round(o.price*mult/1000)*1000}))
}
function c2OfferDisclosure(){s.c2.selected=[];s.c2.available=c2DisclosureOffers();c2Page('disclosure',[C2('narrator','有哪些消息可以出售给宫田？','What information will you sell to Miyata?')],1403)}
function c2DisclosureResult(id){
 const c=s.c2,a=[];
 if(id==='ren'){
 const route=c.flags.renRoute;
 const z={alliance:'莲开始怀疑高木的部门，准备再找修谈一次。',reportShu:'莲怀疑修与美咲的失踪有关，准备把事情汇报上去。',solo:'莲发现高木所在部门曾在报案前调阅监控，准备自己查下去。',unknown:'莲正在调查美咲失踪前接触过的那个男人，还有他们争执的材料。'}[route];
 const e={alliance:'Ren suspects Takagi’s department and plans to talk to Shu again.',reportShu:'Ren suspects Shu is connected to Misaki’s disappearance and plans to report it.',solo:'Ren found that Takagi’s department requested footage before the report. He intends to investigate on his own.',unknown:'Ren is investigating the man Misaki met before she disappeared, and the evidence they argued about.'}[route];
 a.push(C2('aya',z,e));
 if(c.flags.monitor)a.push(C2('miyata','高木警官？他已经查到那里了吗？','Inspector Takagi? Has he got that far?'),C2('aya','至少他对那份监控申请很感兴趣。','At least he’s very interested in the surveillance request.'));
 a.push(C2('miyata','明白了。','I see.'));
 }
 if(id==='rena'){
 if(c2Has('rena'))a.push(C2('aya','那位记者最近对一个失踪的舞女异常在意。','The reporter is unusually concerned about a missing dancer.'),C2('miyata','是吗？','Is she?'),C2('aya','她似乎还没放下十年前的案子。','She doesn’t seem to have let go of the case from ten years ago.'),C2('miyata','十年前的案子？','The case ten years ago?'),C2('aya','嗯。她当时是卧底记者。','Yes. She was an undercover reporter then.'),C2('aya','而且她告诉我，美咲用的是另一个名字。','And she told me Misaki goes by a different name.'),C2('miyata','你是说，美咲不是她原来的名字？','You mean Misaki isn’t her original name?'),C2('aya','至少那位记者是这么说的。','That’s what the reporter said.'));
 if(c.flags.hotel)a.push(C2('aya','她去过汐见旅馆。美咲没有入住，但后来还有人打听过那间房。','She went to Shiomi Inn. Misaki never checked in, but someone else asked about the room.'));
 a.push(C2('miyata','原来如此。','I see.'));
 }
 if(id==='kuro'){
 a.push(C2('aya',c.flags.kuroPrivate?'黑泽先生最近也开始留意美咲以前的事情了。':'黑泽先生听说美咲用过别的名字，很感兴趣。',c.flags.kuroPrivate?'Mr Kurosawa has been looking into Misaki’s past.':'Mr Kurosawa was interested to hear that Misaki used another name.'),C2('miyata','黑泽先生也有兴趣？','Mr Kurosawa is interested too?'));
 if(c.flags.kuroPrivate)a.push(C2('aya','他似乎想知道，是谁在调查那个舞女的过去。','He seems to want to know who is looking into the dancer’s past.'));
 a.push(C2('miyata','是吗？他倒是很久没有这么关心一件事了。','Really? He hasn’t taken such an interest in anything for some time.'));
 }return a
}
function c2ConfirmDisclosure(){if(s.phase!=='c2-disclosure')return;const c=s.c2,chosen=c.available.filter(o=>c.selected.includes(o.id));c.flags.disclosed=chosen.map(o=>o.id);c.flags.seiranAttention=(s.c1.flags.seiranAttention||0)+chosen.length*2;c.flags.renExposure=chosen.some(o=>o.id==='ren');c.flags.renaExposure=chosen.some(o=>o.id==='rena');c.flags.kuroExposure=chosen.some(o=>o.id==='kuro');let lines=[];
 if(chosen.length){for(const o of chosen){c2Record(o,'disclosure');lines.push(...c2DisclosureResult(o.id));}lines.push(C2('narrator','宫田将钱放在吧台上，喝完杯里的酒。','Miyata places the money on the bar and finishes his drink.'))}
 else if(c.available.length){c.refusals++;if(c.refusals>=2)lines.push(C2('miyata','绫小姐，我们合作这么久，我一直觉得你很懂得做生意。','Miss Aya, we’ve worked together for so long. I’ve always thought you understood business.'));lines.push(C2('narrator','宫田微笑着喝完杯里的酒，起身离开。','Miyata finishes his drink with a smile and leaves.'))}
 else lines.push(C2('narrator','宫田喝完酒，离开了赌场。','Miyata finishes his drink and leaves the casino.'));
 c.selected=[];c2Page('disclosure-result',lines,1404,1423)}
function c2Ending(){c2Page('ending',[
 C2('narrator','赌场结束营业。绫从一叠旧报纸中抽出了一份1979年的报道。','The casino closes. Aya takes a 1979 newspaper from a stack of old papers.'),
 C2('narrator','警方围剿毒贩行动发生重大惨案。毒气泄漏引发火灾，现场无人生还。','Disaster during police raid on drug gang. Toxic gas leak and fire leave no survivors.',{scene:'paper'}),
 C2('narrator','警方确认，在场警务人员、涉案毒贩及相关家属均已死亡，无人员生还。','Police confirmed that officers, gang members and relatives present were all dead. No survivors.',{scene:'paper'}),
 C2('narrator','由于部分遗体严重烧毁，死者身份主要依据现场调查及相关人员登记资料确认。','Some remains were badly burned. Identities were confirmed mainly through the investigation and personnel records.',{scene:'paper'}),
 C2('narrator','死者名录……','List of the deceased…',{scene:'paper',reveal:'newspaper'}),
 C2('narrator','第二章结束','END OF CHAPTER TWO',{endCard:true,scene:'table'})
 ],1465,1470,(p,i)=>({mood:i>=1?'tense':'normal'}))}
function c2Next(){if(s.index<s.queue.length-1){s.index++;render();return}
 switch(s.phase){
 case'c2-opening':c2Business();break;
 case'c2-business':c2Recover('coffee',3);c2HotelScene();break;
 case'c2-hotel':c2Confront();break;
 case'c2-confront':c2Recall();break;
 case'c2-memory':c2OfferWitness();break;
 case'c2-ren':c2MonitorOffer();break;
 case'c2-monitor-result':c2AfterRen();break;
 case'c2-rena':if(c2Ear())c2RenaEar();else c2Trust();break;
 case'c2-ear':c2Recover('ear',4);c2Trust();break;
 case'c2-trust-result':c2AfterRena();break;
 case'c2-kuro':c2AfterKuro();break;
 case'c2-reporter':c2Miyata();break;
 case'c2-miyata':c2OfferDisclosure();break;
 case'c2-disclosure-result':c2Ending();break;
 default:return
 }render()}
function c2Replay(){const start=c1Copy(s.c2.start);s=start;startChapterTwo()}
function c2Toggle(id){const c=s.c2;c.selected=c.selected.includes(id)?c.selected.filter(x=>x!==id):[...c.selected,id]}
function c2TradeDisplay(offers,required,confirm){const c=s.c2;$('next').hidden=true;
 for(const o of offers){const checked=c.selected.includes(o.id);option(o.label||L('卖给'+cast[o.id].name[0],'Sell to '+cast[o.id].name[1]),c2Quote(o),()=>c2Toggle(o.id),checked?'selected-c2':'');$('options').lastChild.setAttribute('aria-pressed',String(checked))}
 const selected=offers.filter(o=>c.selected.includes(o.id)),pay=selected.reduce((a,o)=>a+o.price,0),safe=selected.reduce((a,o)=>a+o.safe,0),valid=!required||selected.some(o=>o.id==='ren'||o.id==='rena');
 option(required||selected.length?L('确认出售','Confirm sale'):L('暂不出售','Keep the intel'),selected.length?L(yen(pay)+' · 安全值 '+(safe>0?'+':'')+safe,yen(pay)+' · Safety '+(safe>0?'+':'')+safe):null,confirm,'pass');$('options').lastChild.disabled=!valid;
 if(required)$('roundLabel').textContent=tr(L('至少选择莲或玲奈其中一人。可额外卖给黑泽。','Choose Ren or Rena at least. Kurosawa is optional.'));
}
function c2Display(){let c=s.c2,p=s.queue[s.index],phase=s.phase.slice(3);c.minute=p.minute??c.minute;if(p.reveal)c.flags[p.reveal]=true;
 const minute=c.minute,day=19+Math.floor(minute/1440),time=String(Math.floor(minute/60)%24).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
 $('chapter').textContent=tr(L('第二章','Chapter Two'));$('chapterName').textContent=tr(L('旧日的名字','A Former Name'));$('chapterTitle').querySelector('span').textContent='CHAPTER TWO';$('chapterTitle').hidden=!(phase==='opening'&&s.index===0);$('clock').textContent=time;$('sceneDate').textContent=p.flashback?tr(L('12月15日 · 22:49','DEC 15 · 22:49')):tr(L('12月'+day+'日 · '+time,'DEC '+day+' · '+time));
 $('turn').textContent=(minute<1275?0:minute<1395?1:2)+' / 2';$('roundLabel').textContent=tr(c2Titles[phase]||c2Titles[phase.replace('-result','')]||L('第二章','Chapter Two'));$('endTitle').textContent=tr(L('第二章结束','END OF CHAPTER TWO'));
 // Do not reveal Shu's name in the opening for routes that have not identified him.
 if(p.who==='shu'&&!c2Photo()&&phase==='opening'){$('speaker').textContent=tr(L('陌生男人','Stranger'));$('portraitLabel').textContent=tr(L('陌生男人','Stranger'))}
 if(phase==='hotel'&&p.who==='rena'){$('portrait').hidden=true}
 $('stage').classList.toggle('c2-paper',p.scene==='paper');$('stage').classList.toggle('c2-office',p.scene==='office');
 $('evidence').hidden=p.scene!=='paper';if(p.scene==='paper')$('evidence').textContent=tr(L('1979年 · 新闻档案\n警方围剿毒贩行动发生重大惨案\n毒气泄漏引发火灾\n现场无人生还\n\n死者名录：…………','1979 · NEWS ARCHIVE\nPOLICE RAID ENDS IN TRAGEDY\nGas leak and fire\nNo survivors\n\nList of the deceased: …………'));
 $('options').replaceChildren();$('next').hidden=false;
 if(phase==='witness')c2TradeDisplay(c2Witness,true,c2ConfirmWitness);
 else if(phase==='monitor'){$('next').hidden=true;option(L('出售给莲','Sell to Ren'),c2Quote({price:15000,safe:2}),()=>c2Monitor(true));option(ui.pass,null,()=>c2Monitor(false),'pass')}
 else if(phase==='trust'){$('next').hidden=true;const others=c.buyers.filter(id=>id!=='rena');option(others.length?L('如实告诉玲奈','Tell Rena the truth'):L('没有','No'),null,()=>c2AnswerTrust(true));if(others.length)option(L('隐瞒交易对象','Conceal the buyers'),null,()=>c2AnswerTrust(false),'pass')}
 else if(phase==='disclosure')c2TradeDisplay(c.available||[],false,c2ConfirmDisclosure);
 else if(p.endCard){$('next').hidden=true;const delta=s.money-c.startMoney,safe=100-s.risk-c.startSafety;option(L('重玩本章','Replay Chapter Two'),L('本章收益 '+yen(delta)+' · 安全值 '+(safe>0?'+':'')+safe,'Chapter earnings '+yen(delta)+' · Safety '+(safe>0?'+':'')+safe),c2Replay);option(L('第三章 · 敬请期待','Chapter Three · Coming soon'),null,()=>{},'pass');$('options').lastChild.disabled=true}
}
