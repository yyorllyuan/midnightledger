'use strict';
const L=(zh,en)=>[zh,en];
const line=(who,zh,en,tension=false,emotion='')=>({who,text:L(zh,en),tension,emotion});
const cast={aya:{name:L('绫','Aya'),role:L('调酒师','Bartender'),portrait:0},ren:{name:L('莲','Ren'),role:L('警察','Detective'),portrait:1},rena:{name:L('玲奈','Rena'),role:L('调查记者','Reporter'),portrait:2},narrator:{name:L('',''),role:L('',''),portrait:0}};
// Saeki is the officer who reported Ren. His identity is deliberately unrevealed this chapter.
const questions=[
{prompt:line('narrator','在月轮赌场，所有秘密都有价格。可如果有人用一笔钱，买你永远闭嘴呢？','At Moonwheel Casino, every secret has a price. But what if someone paid you to keep silent forever?'),choices:[L('要看他出多少钱。','That depends on the price.'),L('要看他有多怕我开口。','That depends on how afraid he is of me speaking.')]},
{prompt:line('narrator','一个女人失踪了。所有来找她的人，都仿佛更害怕她回来。如果真相能让你赚一大笔钱，你还敢卖吗？','A woman has disappeared. Everyone looking for her seems more afraid that she might return. If the truth could make you rich, would you dare sell it?',true),choices:[L('敢，但我要先找到退路。','Yes, but I need a way out first.'),L('先弄清楚谁在撒谎。','First, find out who is lying.')]}
];
const prologue=[questions[0].prompt];
const rounds=[
{
time:'19:00',title:L('七号桌的酒单','Table Seven’s tab'),
intro:[
line('narrator','十二月十七日，晚上七点。月轮赌场刚刚开门，舞台上的灯亮了起来。','December 17, 7 p.m. Moonwheel Casino has just opened. The stage lights come on.'),
line('narrator','两天前，舞团的美咲失踪。舞团团长森向警方报了案，今天一位警察来到赌场调查。','Two days ago, Misaki, a dancer, disappeared. Her troupe director, Mori, reported her missing. A detective has come to the casino to investigate tonight.'),
line('narrator','绫认识这个警察。很熟。熟到知道他输光钱以后，通常会点一杯什么酒。','Aya knows this detective. So well, in fact, that she knows exactly what he orders after losing all his money.'),
line('narrator','柜台下夹着一张十二月十五日的旧酒单复写联。22:49，七号桌，两杯酒，记入“员工招待账户”。但七号桌原本没有员工招待安排。','Beneath the counter lies a carbon copy of a December 15 tab. 22:49, Table Seven, two drinks, charged to an employee hospitality account. Yet no staff reception had been scheduled for that table.'),
line('narrator','更反常的是，原单上的付款签名被涂掉了，复写联上只剩一个半清晰的字母“K”。绫在账本上从未见过这个代号。','More strangely, the signature was rubbed out on the original. Only a faint initial, “K,” survives on the carbon copy. Aya has never seen that code in the ledger.',true)
],
buyers:[
{who:'ren',lines:[
line('ren','老样子。少一点冰。','The usual. A little less ice.'),
line('aya','一个月没见了。我还以为你终于下决心戒赌了。','A whole month. I thought you’d finally decided to give up gambling.'),
line('ren','……上个月来了一趟，被同事告发了。停职禁闭一个月。警长现在连我的名字都懒得提。','…I came here last month. A colleague reported me. A month of suspension and disciplinary confinement. The chief barely says my name anymore.',true),
line('aya','那你今晚是来翻本，还是来翻案？','So are you here to win back your money, or win back your reputation?',false,'smile'),
line('ren','翻案。舞团团长森报的警。按他的说法，最后一次见美咲是十五号下午排练的时候。','A case. The troupe director, Mori, filed the report. He says he last saw Misaki at rehearsal on the afternoon of the fifteenth.'),
line('ren','她说身体不舒服，请了病假，没参加当晚的表演。可她并没有回家。','She said she was unwell, took sick leave and missed that evening’s performance. But she never went home.'),
line('aya','她也来了赌场？','She came to the casino anyway?'),
line('ren','十一点的监控拍到她在七号桌和一个男人交谈。戴鸭舌帽，身高大约一米八，身材匀称。两个人很快起身，匆匆从赌场后门离开。','At eleven, CCTV caught her talking to a man at Table Seven. A baseball cap, about 180 centimeters tall, proportionate build. They got up shortly afterward and hurried out through the rear door.'),
line('aya','你需要我找到那个人？','You need me to find that person?'),
line('ren','我需要一条能查下去的线索。有了实物证据，我才有机会把案子办下来。警局里有什么你需要的东西，我照旧替你留意。','I need a lead worth following. Physical evidence might give me a chance to solve the case. And as always, I’ll keep an eye on anything you need from the station.'),
line('aya','你在这里的事，我也会像以前一样保密。','And I’ll keep what you do here quiet, as always.'),
line('ren','那张酒单……如果能给我原始记录，我出六千。先别让别人知道。','That tab… if you can give me the original record, I’ll pay six thousand. Don’t let anyone else know.',true)
],offer:6000,risk:-4,trust:8,delay:0,outcome:line('ren','他收下复写联，神情认真起来。「这个员工账户我能申请查。我会把查到的结果告诉你。」','He takes the copy, suddenly serious. “I can request the records for this account. I’ll tell you what I find.”'),clue:line('narrator','莲从警局传来一条消息：账户在十五号以前已冻结，可当天仍发生了交易。有人绕过了月轮正常的账目。','Ren sends a message from the station: the account was frozen before the fifteenth, yet a transaction still went through that night. Someone bypassed Moonwheel’s regular accounts.',true)},
{who:'rena',lines:[
line('rena','绫，一杯曼哈顿。今天不喝第二杯，我是来工作的。','Aya, a Manhattan. No second drink tonight. I’m working.'),
line('aya','工作？这里可没有坏人。','Work? There are no bad people here.',false,'smile'),
line('rena','这里当然没有坏人。月轮最擅长的，就是让坏人看起来像好人。','Of course not. Moonwheel’s greatest talent is making bad people look respectable.',true),
line('narrator','赌场里传过玲奈和莲的绯闻，却没人知道是真是假。至于老板，他似乎从不敢拒绝玲奈的要求。绫到现在也没想明白原因。','Rumors link Rena and Ren, though no one knows whether they are true. As for the owner, he never seems to dare refuse Rena. Aya still doesn’t know why.'),
line('aya','你在查失踪的舞女？','Are you investigating the missing dancer?'),
line('rena','美咲是我的线人。十五号那天，她本来答应给我一点东西。十一点前给我打过一个电话，说她已经找到付钱的人了。之后就没有消息。','Misaki was my source. On the fifteenth, she promised to give me something. She called before eleven and said she’d found the person footing the bill. Then nothing.',true),
line('aya','你知道付钱的人是谁？','Do you know who was paying?'),
line('rena','不知道。可是谁替七号桌结了账，可能比那个戴帽子的人更重要。给我那张复写联，一万四。至于老板问起，你没见过我。','No. But whoever paid for Table Seven might matter more than the person in the cap. Give me the carbon copy, fourteen thousand. If the owner asks, you never saw me.',true)
],offer:14000,risk:22,trust:5,delay:12,outcome:line('rena','她将酒单装进文件袋。「我认识这个记账方式，但我希望你别再去问老板。」','She slips the tab into a file envelope. “I recognize this accounting method. But I hope you won’t ask the owner about it.”',true),clue:line('narrator','玲奈托人带回一张旧照片：美咲手上有一张写着同样代号的纸。她显然不只是误入七号桌。','Rena sends an old photograph through an intermediary: Misaki is holding a slip marked with the same code. She clearly didn’t arrive at Table Seven by accident.',true)}
],pass:line('narrator','绫把复写联收回酒单夹。两个人都愿意花钱买它，但愿意付钱的原因并不相同。','Aya slips the copy back into the menu folder. Both buyers would pay for it, but not for the same reason.')},
{
time:'19:40',title:L('玫瑰金耳环','The rose-gold earring'),
intro:[
line('narrator','晚间的第一轮表演开始，舞女们穿过大厅。美咲平日的位置空着。','The first performance of the evening begins. The dancers cross the hall. Misaki’s usual place is empty.'),
line('narrator','美咲有一对玫瑰金的玫瑰耳环，花瓣精巧，几乎每天都戴着。舞团里的人，包括赌场的常客，都认得那对耳环。','Misaki owned a pair of rose-gold earrings, shaped like roses with delicate petals. She wore them almost every day. The dancers and even casino regulars recognized them.'),
line('narrator','绫的手指在吧台下碰到一个小小的金属物件。那是一枚玫瑰金耳环。','Aya’s fingers brush a small metal object beneath the counter. A single rose-gold earring.')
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
line('aya','她的品味不错。尤其是那对玫瑰金的耳环。我碰巧见到其中一枚。','She had good taste. Especially those rose-gold earrings. I happened to come across one.'),
line('rena','……玫瑰耳环？','…The rose earrings?',false,'subtle'),
line('narrator','玲奈的笑意停顿了一瞬，手指也没有立刻从杯沿移开。随后她又恢复了平常的神情。','Rena’s smile falters for a fraction of a second, and her fingers linger on the rim of the glass. Then she looks composed again.'),
line('aya','怎么？你也喜欢那款式？','What is it? You like the design too?',false,'smile'),
line('rena','绫，把它卖给我。四万。','Aya, sell it to me. Forty thousand.'),
line('aya','一枚耳环值得你出四万？','Forty thousand for a single earring?'),
line('rena','对我来说值得。你不用告诉我是在什么地方发现的。我只想要那枚耳环。','It is to me. You don’t need to tell me where you found it. I just want the earring.')
],offer:40000,risk:47,trust:1,delay:28,outcome:line('rena','玲奈将钱放在吧台上，亲手把耳环收进手包。「这件事，就当我们没谈过。」','Rena leaves the money on the counter and puts the earring into her handbag herself. “Let’s pretend we never discussed this.”'),clue:null}
],pass:line('narrator','绫合上掌心，把耳环暂时留下。两位客人都没有再追问。','Aya closes her palm and keeps the earring for now. Neither guest asks any further questions.')}
];
