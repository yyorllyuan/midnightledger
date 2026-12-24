'use strict';
const L=(zh,en)=>[zh,en];
const line=(who,zh,en,tension=false,emotion='')=>({who,text:L(zh,en),tension,emotion});
const cast={aya:{name:L('绫','Aya'),role:L('调酒师','Bartender'),portrait:0},ren:{name:L('莲','Ren'),role:L('警察','Detective'),portrait:1},rena:{name:L('玲奈','Rena'),role:L('调查记者','Reporter'),portrait:2},narrator:{name:L('',''),role:L('',''),portrait:0}};
// Shu is revealed only when Ren buys the gala photograph.
const questions=[
{prompt:line('narrator','在月轮赌场，有人花钱买消息，也有人花钱让你保密。如果有人出钱让你闭嘴，你会收下吗？','At Moonwheel Casino, people pay for secrets, or to keep them. Would you take money to stay quiet?'),choices:[L('要看他出多少钱。','That depends on the price.'),L('要看他有多怕我开口。','That depends on how afraid he is of me speaking.')]},
{prompt:line('narrator','一个女人失踪了。如果有人肯出高价买她的消息，而你不知道他为什么要找她，你会卖吗？','A woman has gone missing. Someone offers you a fortune for a lead, but you don’t know why they want to find her. Would you sell it?',true),choices:[L('敢，但我要先找到退路。','Yes, but I need a way out first.'),L('先弄清楚谁在撒谎。','First, find out who is lying.')]}
];
const prologue=[questions[0].prompt];
const rounds=[
{
time:'19:00',title:L('七号桌的酒单','Table Seven’s tab'),
intro:[
line('narrator','十二月十七日，晚上七点。月轮赌场刚刚开门，舞台上的灯亮了起来。','December 17, 7 p.m. Moonwheel Casino has just opened. The stage lights come on.'),
line('narrator','舞团的美咲两天前失踪了。今天团长森报了警，一位警察来到赌场调查。','Misaki, one of the dancers, went missing two days ago. Mori, the troupe director, reported her missing today. A detective has come to investigate.'),
line('narrator','这位警察是酒吧的常客。绫甚至知道他每次输钱之后会点什么酒。','The detective is a regular at the bar. Aya even knows what he orders after a losing streak.'),
line('narrator','绫翻到十五号晚上的一张酒单复写联：22点49分，七号桌点了两杯酒，记在员工招待账户上。她记得那天并没有安排员工招待。','Aya finds a carbon copy of the tab from the fifteenth. Two drinks at Table Seven, 10:49 p.m., charged to the staff hospitality account. There was no staff reception scheduled that evening.'),
line('narrator','原单上的签字被涂掉了，不过复写联上还能看见一个“K”。那是赌场老板黑泽的签字。','The signature on the original has been crossed out, but a faint “K” is still visible on the copy. It’s the signature of Kurosawa, the casino owner.',true)
],
buyers:[
{who:'ren',lines:[
line('ren','山崎十二年，少放点冰。','Yamazaki 12. A little less ice.'),
line('aya','一个月没见了。我还以为你终于下决心戒赌了。','A whole month. I thought you’d finally decided to give up gambling.'),
line('ren','上个月来这儿赌了几把，被同事举报了，停职一个月。现在上头对我意见可大了。','I came here to gamble last month. A colleague reported me, and I got suspended for a month. My boss isn’t exactly pleased with me.',true),
line('aya','那你今天是来翻本的，还是来查案的？','So, are you here to win your money back or to work on a case?',false,'smile'),
line('ren','查案。舞团的团长森报了警。她说最后一次见美咲是在十五号下午排练的时候。','A case. Mori, the troupe director, reported her missing. She last saw Misaki at rehearsal in the afternoon on the fifteenth.'),
line('ren','美咲说身体不舒服，晚上请了病假。可她没回家。','She said she was unwell, took sick leave and missed that evening’s performance. But she never went home.'),
line('aya','她也来了赌场？','She came to the casino anyway?'),
line('ren','十五号晚上十一点，监控拍到她和一个男人在七号桌说话。那人戴着鸭舌帽，大概一米八。没过多久，两个人就匆匆从后门走了。','At eleven that night, CCTV caught her talking to a man at Table Seven. He wore a baseball cap and was about 180 centimetres tall. Not long after, they hurried out through the rear door.'),
line('aya','你需要我找到那个人？','You need me to find that person?'),
line('ren','先给我点能查的东西吧。我现在急着把这案子办下来。你要是想知道警局那边的事，我照旧帮你问。','Just give me something I can work with. I really need to solve this case. If you need anything from the station, I’ll ask around for you, as usual.'),
line('aya','你在这里的事，我也会像以前一样保密。','And I’ll keep what you do here quiet, as always.'),
line('ren','那张酒单的复写联能给我吗？六千，怎么样？','Can I have that carbon copy? How about six thousand?',true)
],offer:6000,risk:-4,trust:8,delay:0,outcome:line('ren','莲收好复写联。「我去问问这个账户，有消息就告诉你。」','Ren puts the copy away. “I’ll ask about the account and let you know what I find.”'),clue:line('narrator','莲回了个电话，说已经确认那个招待账户在十五号之前就停用了。但十五号这笔酒账确实经过了审批。','Ren calls back: the hospitality account was already inactive before the fifteenth, but that night’s tab had been authorised.',true)},
{who:'rena',lines:[
line('rena','绫，一杯曼哈顿。今天不喝第二杯，我是来工作的。','Aya, a Manhattan. No second drink tonight. I’m working.'),
line('aya','工作？这里可没有坏人。','Work? There are no bad people here.',false,'smile'),
line('rena','这里当然没有坏人。月轮最擅长的，就是让坏人看起来像好人。','Of course not. Moonwheel’s greatest talent is making bad people look respectable.',true),
line('narrator','赌场里一直有玲奈和莲的暧昧传闻。绫还注意到，黑泽对玲奈总是格外客气。','Romantic rumours about Rena and Ren have been circulating around the casino. Aya has also noticed that Kurosawa is unusually accommodating towards Rena.'),
line('aya','你在查失踪的舞女？','Are you investigating the missing dancer?'),
line('rena','美咲是我的线人。十五号晚上，她本来约了我见面，说找到了几张旧账目的复印件。','Misaki is my source. We were supposed to meet on the evening of the fifteenth. She said she’d found copies of a few old accounts.'),
line('aya','你什么时候对赌场的账目这么感兴趣了？','Since when have you been so interested in the casino’s accounts?'),
line('rena','不是赌场的账目，是那个招待账户。我以前调查过一些事情，和这个账户的付款方有关。不过那条线索很多年前就断了。','Not the casino’s books. That hospitality account. I once investigated something connected to whoever funded it. But the trail went cold years ago.'),
line('aya','所以，美咲是在帮你查以前的案子？','So Misaki was helping you investigate an old case?'),
line('rena','算是吧。十一点前她给我打过电话，说有了新的发现，等见面再详细告诉我。后来就联系不上了。','More or less. She called me before eleven. She said she’d found something new and would tell me in person. I haven’t been able to reach her since.'),
line('aya','她有说更多吗？','Did she say anything else?'),
line('rena','没来得及。要是能看看那晚的酒单，或许就能对上她查到的东西。那张复写联，一万四，行吗？','She didn’t get the chance. That night’s tab might help me make sense of what she found. Fourteen thousand for the copy. Deal?',true)
],offer:14000,risk:22,trust:5,delay:12,outcome:line('rena','她将酒单装进文件袋。「我认识这个记账方式，但我希望你别再去问老板。」','She slips the tab into a file envelope. “I recognize this accounting method. But I hope you won’t ask the owner about it.”',true),clue:line('narrator','玲奈临走前给绫看了一张美咲早些时候拍下的账目照片。那是十月份舞团结算招待费用时留下的记录，上面的账户编号和七号桌酒单一致。也就是说，这个账户以前确实用过，停用之后，十五号却又有人把七号桌的酒钱记到了这个账户上。','Before leaving, Rena shows Aya a photograph Misaki took earlier of an October hospitality expense record for the troupe. Its account number matches the Table Seven tab. The account had been in use before it was frozen, yet someone charged Table Seven’s drinks to it on the fifteenth.',true)}
],pass:line('narrator','绫把复写联收回抽屉，决定暂时留着。','Aya puts the copy back in the drawer and decides to keep it for now.')},
{
time:'19:40',title:L('玫瑰金耳环','The rose-gold earring'),
intro:[
line('narrator','晚间的第一轮表演开始，舞女们穿过大厅。美咲平日的位置空着。','The first performance of the evening begins. The dancers cross the hall. Misaki’s usual place is empty.'),
line('narrator','美咲几乎每天都戴着一对玫瑰金耳环，做成玫瑰的样子。舞团的人和不少常客都认得。','Misaki owned a pair of rose-gold earrings, shaped like roses with delicate petals. She wore them almost every day. The dancers and even casino regulars recognized them.'),
line('narrator','绫打开吧台下的抽屉，拿出一枚玫瑰耳环。','Aya opens the drawer beneath the bar and takes out a rose-gold earring.')
],
buyers:[
{who:'ren',lines:[
line('ren','除了酒单，你最近有没有听说什么？哪怕是很小的细节，也可能有用。','Apart from the tab, have you heard anything else lately? Even the smallest detail could help.'),
line('aya','美咲那对玫瑰耳环……说起来，她是不是从来不摘？','Misaki’s rose earrings… come to think of it, she hardly ever took them off, did she?'),
line('ren','对。她同事也提过，你看见其中一枚了？','Right. Her colleagues mentioned them too. Have you seen one of them?'),
line('aya','如果我说，我恰好有一枚呢？','What if I happened to have one?'),
line('ren','那就先别让其他人碰。如果真是她的，能帮我确认一些情况。九千，东西交给我。至于你从哪儿拿到的，我们可以以后再谈。','Then don’t let anyone else touch it. If it really is hers, it might help me establish a few things. Nine thousand for it. We can discuss where you got it later.')
],offer:9000,risk:8,trust:8,delay:4,outcome:line('ren','莲小心地把耳环收进证物袋。「我先查一下。等有结果了，我来找你。」','Ren carefully slips the earring into an evidence pouch. “I’ll check it. When I have results, I’ll come back.”'),clue:null},
{who:'rena',lines:[
line('rena','对了，之前那张酒单以外，你还知道美咲有什么特别的地方吗？','By the way, apart from that tab, is there anything else you know about Misaki?'),
line('aya','说起来，美咲那对玫瑰耳环挺好看的。我碰巧有一枚。','Misaki’s rose earrings are lovely, aren’t they? I happen to have one.'),
line('rena','……玫瑰耳环？','…The rose earrings?',false,'subtle'),
line('narrator','玲奈愣了一下，手停在酒杯上，很快又恢复了平常的神情。','Rena pauses, her hand resting on the glass. A moment later, she regains her composure.'),
line('aya','怎么？你也喜欢那款式？','What is it? You like the design too?',false,'smile'),
line('rena','绫，把它卖给我。四万。','Aya, sell it to me. Forty thousand.'),
line('aya','一枚耳环值得你出四万？','Forty thousand for a single earring?'),
line('rena','对我来说值得。你不用告诉我是在什么地方发现的。我只想要那枚耳环。','It is to me. You don’t need to tell me where you found it. I just want the earring.')
],offer:40000,risk:47,trust:1,delay:28,outcome:line('rena','玲奈将钱放在吧台上，亲手把耳环收进手包。「这件事，就当我们没谈过。」','Rena leaves the money on the counter and puts the earring into her handbag herself. “Let’s pretend we never discussed this.”'),clue:null}
],pass:line('narrator','绫合上掌心，把耳环暂时留下。两位客人都没有再追问。','Aya closes her palm and keeps the earring for now. Neither guest asks any further questions.')}
];
