'use strict';
let language='zh';
try{language=localStorage.getItem('midnightLedgerLanguage')==='en'?'en':'zh'}catch{}
const pairs=[
['今晚的酒单上没有情报。但在月轮赌场，每个秘密都有价码。','Information is not on tonight’s menu. But at Moonwheel Casino, every secret has a price.'],
['贵宾厅的预订名单被人私下更改。名单上原本空着的七号桌，今晚会接待一名神秘访客。','Someone altered the VIP reservation list. Table Seven, originally vacant, is expecting a mysterious guest tonight.'],
['保安需要防止未经许可的人进入贵宾厅；记者想要可公开验证的事件。','Security needs to prevent unauthorized VIP access; the reporter needs a story she can publicly verify.'],
['一张折起来的座位表被压在空杯下面。七号桌的预订，与柜台上的记录对不上。','A folded seating chart sits beneath an empty glass. The booking for Table Seven does not match the front desk records.'],
['七号桌今晚没有预约。如果有人绕过登记，我必须知道。','Table Seven has no booking tonight. If someone bypassed registration, I need to know.'],
['我正在追查失踪的舞女。没有明确身份的名单，暂时帮不了我。','I’m investigating a missing dancer. A list without confirmed identities won’t help me yet.'],
['莲核实了名单，把信封推到你手边。「今晚你什么都没看见。」','Ren checks the list and slides an envelope toward you. “You saw nothing tonight.”'],
['玲奈的询问惊动了赌场经理。有人从贵宾厅望向你，酒吧突然安静了。','Rena’s questions alert the casino manager. Someone looks toward you from the VIP room. The bar falls silent.'],
['一张后台照片显示，失踪舞女在离开赌场前，把一只玫瑰耳环交给了某个熟悉的人。','A backstage photograph shows the missing dancer handing a rose earring to someone she knew before leaving the casino.'],
['这是一条关于失踪者的线索，不是赌场通行权限的记录。','This is a clue about the missing dancer, not a record of casino access.'],
['清洁工悄悄递给你一张冲印照片。照片的角落里，有一只红色耳环。','A cleaner quietly hands you a printed photograph. In one corner, there is a red earring.'],
['后台私事我不插手。今晚的事情已经够多了。','I don’t get involved in backstage affairs. I have enough to deal with tonight.'],
['她总戴玫瑰耳环。如果有照片，我或许能找到她的最后一站。','She always wore rose earrings. A photograph might help me find her last stop.'],
['玲奈把照片收进包里，零钱和一张名片留在吧台。「你帮了一个大忙。」','Rena slips the photograph into her bag, leaving payment and a business card on the counter. “You’ve helped me a great deal.”'],
['照片落进保安办公室。有人认出了拍摄角度，开始调查是谁泄露了它。','The photograph ends up in the security office. Someone recognizes the angle and starts investigating the leak.'],
['兑奖台账本上，三枚高额筹码的编号与库存重复。账面的漏洞可能导致赌场损失。','Three high-value chips in the cashier’s ledger have duplicate serial numbers. The discrepancy could cost the casino money.'],
['谁能直接核查筹码库存？高额报价不代表对方真的需要这份情报。','Who can verify the chip inventory? A high offer does not necessarily mean the buyer needs the information.'],
['兑奖台的学徒故意点了一杯冰水，把一页账目滑到你面前。','A cashier’s apprentice orders ice water and slips a ledger page across the bar.'],
['仅有编号不能证明新闻事件。除非有第二份客观证据……','Serial numbers alone won’t prove a story. Unless there is a second independent piece of evidence…'],
['兑奖台的损失是我的责任。我能把编号与商号记录核对。','Losses at the cashier’s desk are my responsibility. I can compare the serial numbers against our records.'],
['莲对照了记录，立即确认异常。他向你点头，留下一笔报酬。','Ren checks the records and confirms the discrepancy. He nods and leaves your payment.'],
['未核实的传闻传开，赌场怀疑有人故意破坏声誉。你的名字被记进一份名单。','Unverified rumors spread. The casino suspects deliberate sabotage of its reputation, and your name goes onto a list.'],
['失踪舞女留下的旧明信片写着「不要相信红色舞台」。背面盖有一张旧剧院的邮戳。','An old postcard from the missing dancer reads, “Don’t trust the red stage.” A theater postmark is on the back.'],
['把这条线索与此前的失踪案联系起来。','Connect this clue to the earlier disappearance.'],
['玲奈带来一杯不加冰的威士忌。她不知道，你刚在酒柜后找到一张明信片。','Rena asks for a neat whiskey. She doesn’t know you just found a postcard behind the liquor cabinet.'],
['我一直在找她以前工作的剧院。旧剧院的名字也许可以串起线索。','I’ve been looking for the theater where she used to work. Its name might tie the clues together.'],
['红色舞台是老板的旧事。把那些东西交给我，你就当从未听过。','The red stage is part of the boss’s past. Give me whatever you have, and forget you ever heard about it.'],
['玲奈读完明信片后沉默了一会儿。「看来，这不是一场简单的失踪。」','Rena falls silent after reading the postcard. “It seems this is no ordinary disappearance.”'],
['明信片消失了。十分钟后，老板的秘书站在你面前，问你从何处找到它。','The postcard disappears. Ten minutes later, the boss’s secretary asks you where you found it.'],
['一封盖有赌场印章的邀请函使用了错误的落款日期。有人在伪造贵宾资格。','An invitation bearing the casino seal has an incorrect date. Someone is forging VIP credentials.'],
['这是可以通过赌场内部档案证实的风险。','This is a risk that can be confirmed using casino records.'],
['一个陌生客人付了账，却把邀请函忘在吧台。印章是真的，日期却不对。','A stranger pays but leaves an invitation on the counter. Its seal is genuine, but the date is wrong.'],
['我现在需要的是失踪案的新线索，而不是赌场内部的登记表。','I need new leads on the missing dancer, not internal casino paperwork.'],
['三天前我才更新邀请函格式。如果有异常，我必须立即确认。','I updated the invitation format three days ago. I need to verify any irregularities immediately.'],
['伪造的邀请函被截下。莲给你额外的信任，也提醒你今夜别再张扬。','The forged invitation is intercepted. Ren grows more trusting, but warns you to keep a low profile tonight.'],
['有人发现邀请函被转交给外人。地下走廊里开始流传关于你的传闻。','Someone discovers the invitation was passed to an outsider. Rumors about you spread through the basement corridors.'],
['舞女留下的一段电话录音提到：「如果我没回来，就去潮汐剧院找那只蓝盒子。」','A recorded message from the dancer says: “If I don’t return, go to Tide Theater and find the blue box.”'],
['有些情报价值不在金额，而在对方接收它之后会做什么。','Some information is valuable not because of its price, but because of what the buyer will do with it.'],
['打烊前，吧台下的电话响了。听筒里传来一段早已录好的留言。','Just before closing, the phone beneath the bar rings. A prerecorded message plays through the receiver.'],
['把录音交给我，我会让这件事彻底结束。保证你的报酬。','Give me the recording and I’ll put an end to this. I guarantee your payment.'],
['她的声音？我能联系她的家人。无论如何，我会继续追查。','Her voice? I can contact her family. Whatever happens, I’ll keep investigating.'],
['玲奈留下自己的号码，拿走录音。「如果你想知道真相，明晚来潮汐剧院。」','Rena leaves her number and takes the recording. “If you want the truth, come to Tide Theater tomorrow night.”'],
['录音被收走，赌场的灯一盏盏熄灭。莲没有道谢，只说：「忘记今晚。」','The recording is taken. The casino lights go out one by one. Ren offers no thanks. “Forget tonight.”'],
['极度危险。再走错一步可能回不去了。','Critical danger. One more mistake could be your last.'],
['有人开始留意你。小心下一笔交易。','Someone is watching you. Be careful with the next deal.'],
['暂时安全。保持低调。','Safe for now. Keep a low profile.'],
['凌晨两点，最后一盏灯熄灭了。我收起账本。口袋里的钱，比昨晚多了；但这座城市的秘密，还远没有结束。','At two in the morning, the last light goes out. I close my ledger. My pockets are heavier than last night, but this city’s secrets are far from over.'],
['酒吧的后门被锁住了。老板的秘书站在阴影里：「看来，有些秘密你知道得太多了。」灯光熄灭。','The back door is locked. The boss’s secretary stands in the shadows. “It seems you know too much.” The lights go out.'],
['我把情报压回酒单下面。今晚少赚一笔，总比冒险强。','I tuck the information beneath the drink menu. Missing a payday is better than taking the risk.'],
['你是赌场的调酒师绫，也是秘密情报掮客。','You are Aya, a casino bartender and secret information broker.'],
['每轮阅读笔记中的情报。','Read the intel in your notebook each round.'],
['点击打听，听取客人的需求；再决定卖给谁。','Talk to customers to learn their needs, then decide who gets the information.'],
['卖对可赚取报酬、减少危险、提高信誉；卖错也能赚到钱，但危险值增加 34。','Selling to the right person earns money, lowers danger and builds reputation. The wrong buyer still pays, but adds 34 danger.'],
['不出售则不赚钱，危险值减少 12。','Withholding information earns nothing but reduces danger by 12.'],
['危险值达到 100，故事会提前进入坏结局。','At 100 danger, the story ends early in a bad ending.'],
['六轮交易后进入开放式章节结算。','Complete six rounds to reach the open-ended chapter finale.'],
['今晚的进度与账本会被清空。','Tonight’s progress and ledger will be erased.'],
['被篡改的座位表','Altered seating chart'],['玫瑰耳环','Rose earring'],['二楼的假筹码','Counterfeit chips upstairs'],['未寄出的明信片','Unsent postcard'],['空白的邀请函','Blank invitation'],['最后一通电话','The last call'],
['第一章 / 夜班','CHAPTER ONE / NIGHT SHIFT'],['第一章完 · 夜仍未尽','CHAPTER ONE END · THE NIGHT CONTINUES'],['坏结局 · 夜色吞没了你','BAD END · SWALLOWED BY THE NIGHT'],
['夜班','NIGHT SHIFT'],['有人来喝酒。有人来买秘密。','Some come for a drink. Others come for secrets.'],['月轮赌场 / 私人规则','MOONWHEEL CASINO / PRIVATE RULES'],['月轮赌场','MOONWHEEL CASINO'],
['绫 / 调酒师','Aya / Bartender'],['莲 / 保安主管','Ren / Security Chief'],['玲奈 / 调查记者','Rena / Reporter'],
['赌场保安主管','Casino security chief'],['调查记者','Investigative reporter'],['绫','Aya'],['莲','Ren'],['玲奈','Rena'],
['今晚账本','Tonight’s ledger'],['情报笔记','Intel notebook'],['你的现金','Your cash'],['危险值','Danger'],['成交','Deals'],['信誉','Reputation'],['回合','Round'],
['开门营业后，你会得到一份待出售的情报。','Open the bar to receive your first piece of intel.'],['今晚，你准备好了吗？','Are you ready for tonight?'],['每个选择都有代价。','Every choice has a price.'],
['开始营业','Open the bar'],['进入赌场，接收第一份情报','Enter the casino and receive your first intel'],['接收第一份情报','Receive your first intel'],['游戏规则','How to play'],['了解情报交易与危险值','Learn about trading and danger'],
['这份情报应该卖给谁？','Who should receive this information?'],['点击打听，听完客人的需求再交易。','Talk to a customer before deciding whether to sell.'],['思考：','Consider: '],['卖给','Sell to '],['打听 · ','Talk to '],['暂不出售','Keep the intel'],['不赚钱，降低危险值','No payment; lower danger'],['重听线索','Review clues'],['回顾客人的言外之意','Recall what the customers said'],
['交易结果已记入账本。','The result is recorded in your ledger.'],['结束夜班','End the shift'],['下一位客人','Next customer'],['继续今晚的故事','Continue tonight’s story'],['继续','Continue'],['开放式序章，不是最终结局。','An open-ended chapter, not the final ending.'],['今晚结算','Tonight’s results'],['下一章线索：潮汐剧院。','Next chapter clue: Tide Theater.'],['下一章线索：有人在跟踪你。','Next chapter clue: someone is following you.'],['下一章线索：一份尚未拆封的信。','Next chapter clue: an unopened letter.'],
['重新开始？','Start over?'],['重新开始','Restart'],['探索不同交易与故事走向','Explore different deals and story paths'],['危险值已达到 100。','Danger has reached 100.'],['你的身份暴露了','Your cover is blown'],['今晚未能安全离开赌场。','You did not leave the casino safely tonight.'],['再试一次','Try again'],['从序幕重新开始','Restart from the prologue'],
['交易取消','Deal declined'],['交易成功','Deal successful'],['你卖错了人','Wrong buyer'],['收入','Income'],['客人的话','Customer dialogue'],['确认重开','Confirm restart'],['返回赌场','Return to casino'],['序幕','Prologue'],['音效：关','Sound: Off'],['音效：开','Sound: On'],['重玩','Restart'],['切换音效','Toggle sound'],['赌场酒吧','Casino bar'],['原创互动小说 · 序章试玩','Original interactive fiction · Prologue demo'],['进度自动保存在此浏览器','Progress saved in this browser'],
['。','.'],['：',': '],['，',', ']
];
const ordered=pairs.sort((a,b)=>b[0].length-a[0].length);
function normalizeNames(text){return text.replace(/黑泽/g,'莲').replace(/莉娜/g,'玲奈').replace(/港城\s*[/／]\s*/g,'')}
function translate(raw){let text=normalizeNames(raw);if(language==='zh')return text;
const final=text.match(/^你带着 (¥ [\d,]+) 离开赌场。成交 (\d+) 笔，危险值 (\d+)。$/);
if(final)return 'You leave the casino with '+final[1]+'. Deals: '+final[2]+' · Danger: '+final[3]+'.';
for(const [a,b] of ordered)text=text.split(a).join(b);return text;}
const originals=new WeakMap();
function applyLocale(){document.documentElement.lang=language==='zh'?'zh-CN':'en';const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(['SCRIPT','STYLE'].includes(node.parentElement?.tagName))continue;if(!originals.has(node))originals.set(node,node.nodeValue);const raw=originals.get(node);node.nodeValue=translate(raw);}
document.querySelectorAll('[aria-label]').forEach(el=>{if(!el.dataset.originalLabel)el.dataset.originalLabel=el.getAttribute('aria-label');el.setAttribute('aria-label',translate(el.dataset.originalLabel));});
document.getElementById('langZh').setAttribute('aria-pressed',String(language==='zh'));document.getElementById('langEn').setAttribute('aria-pressed',String(language==='en'));
}
function setLanguage(next){language=next;try{localStorage.setItem('midnightLedgerLanguage',next)}catch{}applyLocale()}
