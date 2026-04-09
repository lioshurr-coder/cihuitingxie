// IELTS Vocabulary Dataset - 550 core words (A-Z coverage)
// Format: [word, definitions, example_en, example_zh, confusions]
// To add more words, append to this array following the same format

const vocabularyData = [
    // ========== A (1-50) ==========
    ["abandon","v. 放弃；抛弃；遗弃","They had to abandon their car in the snow.","他们不得不把汽车丢弃在雪中。","desert:v. 抛弃；quit:v. 放弃"],
    ["ability","n. 能力；才能","She has the ability to succeed.","她有能力成功。","capability:n. 能力；disability:n. 无能"],
    ["abnormal","adj. 反常的；异常的","This warm weather is abnormal for February.","二月份这样温暖的天气是不正常的。","unusual:adj. 不寻常的；normal:adj. 正常的"],
    ["abolish","v. 废除；废止；取消","Slavery was abolished in the 19th century.","奴隶制在19世纪被废除。","eliminate:v. 消除；cancel:v. 取消"],
    ["abortion","n. 流产；堕胎；失败","The debate over abortion continues.","关于堕胎的辩论仍在继续。","miscarriage:n. 流产；failure:n. 失败"],
    ["abroad","adv. 在国外；到海外；广为流传","She studied abroad for two years.","她在国外学习了两年。","overseas:adv. 在海外；domestic:adj. 国内的"],
    ["abrupt","adj. 突然的；唐突的；陡峭的","The bus came to an abrupt stop.","公共汽车突然停了下来。","sudden:adj. 突然的；gradual:adj. 逐渐的"],
    ["absence","n. 缺席；缺乏；不存在","Her absence was noticed by everyone.","大家都注意到了她的缺席。","presence:n. 出席；lack:n. 缺乏"],
    ["absolute","adj. 绝对的；完全的；专制的","I have absolute confidence in her.","我对她有绝对的信心。","complete:adj. 完全的；relative:adj. 相对的"],
    ["absorb","v. 吸收；吸引；理解；承受","The sponge absorbs water quickly.","海绵很快吸收水分。","soak:v. 吸收；digest:v. 消化理解"],
    ["abstract","adj. 抽象的；理论的；n. 摘要","Truth and beauty are abstract concepts.","真理和美是抽象概念。","concrete:adj. 具体的；summary:n. 摘要"],
    ["abundant","adj. 丰富的；充裕的；大量的","The region has abundant natural resources.","该地区有丰富的自然资源。","plentiful:adj. 丰富的；scarce:adj. 稀缺的"],
    ["abuse","n./v. 滥用；虐待；辱骂","Drug abuse is a serious problem.","药物滥用是一个严重问题。","misuse:n./v. 误用；mistreat:v. 虐待"],
    ["academic","adj. 学术的；理论的；学院的","She has a strong academic background.","她有很强的学术背景。","scholarly:adj. 学术的；practical:adj. 实践的"],
    ["academy","n. 学院；研究院；学会","He was accepted into the military academy.","他被军事学院录取了。","institute:n. 学院；school:n. 学校"],
    ["accelerate","v. 加速；促进；增加","The car accelerated rapidly.","汽车迅速加速。","speed up:加速；decelerate:v. 减速"],
    ["accent","n. 口音；重音；强调","She speaks with a British accent.","她说话带有英国口音。","dialect:n. 方言；emphasis:n. 强调"],
    ["accept","v. 接受；同意；认可","I accept your apology.","我接受你的道歉。","receive:v. 收到；refuse:v. 拒绝"],
    ["acceptable","adj. 可接受的；合意的；受欢迎的","Your proposal is acceptable to us.","你的提议我们可以接受。","satisfactory:adj. 令人满意的；unacceptable:adj. 不可接受的"],
    ["acceptance","n. 接受；接纳；认可","The new policy met with widespread acceptance.","新政策得到了广泛认可。","rejection:n. 拒绝；approval:n. 赞成"],
    ["access","n. 进入；通道；使用权","Students have access to the library.","学生可以使用图书馆。","entry:n. 进入；approach:n. 途径"],
    ["accessible","adj. 易接近的；可理解的；可使用的","The building is accessible to wheelchairs.","这座建筑轮椅可以进入。","available:adj. 可用的；inaccessible:adj. 难接近的"],
    ["accident","n. 事故；意外；机遇","He had a car accident yesterday.","他昨天出了车祸。","incident:n. 事件；chance:n. 机遇"],
    ["accommodate","v. 容纳；提供住宿；适应","The hotel can accommodate 500 guests.","这家酒店可容纳500位客人。","adapt:v. 适应；hold:v. 容纳"],
    ["accompany","v. 陪伴；伴随；伴奏","She accompanied me to the hospital.","她陪我去医院。","escort:v. 护送；follow:v. 跟随"],
    ["accomplish","v. 完成；实现；达到","We accomplished our mission.","我们完成了任务。","achieve:v. 实现；complete:v. 完成"],
    ["accord","n. 一致；协议；v. 给予；符合","The two sides signed a peace accord.","双方签署了和平协议。","agreement:n. 协议；harmony:n. 和谐"],
    ["accordingly","adv. 因此；相应地；照着","He was told to speak briefly; accordingly, he cut short his remarks.","他被要求简短发言，因此他缩短了讲话。","therefore:adv. 因此；consequently:adv. 所以"],
    ["account","n. 账户；解释；v. 解释；导致","I need to open a bank account.","我需要开一个银行账户。","record:n. 记录；explain:v. 解释"],
    ["accountant","n. 会计师；会计人员","My accountant handles my taxes.","我的会计师处理我的税务。","bookkeeper:n. 簿记员；auditor:n. 审计员"],
    ["accumulate","v. 积累；积聚；堆积","Dust accumulates quickly in this room.","这个房间灰尘很快堆积。","gather:v. 收集；amass:v. 积聚"],
    ["accuracy","n. 准确性；精确度","The accuracy of the data is crucial.","数据的准确性至关重要。","precision:n. 精确；inaccuracy:n. 不准确"],
    ["accurate","adj. 准确的；精确的","The weather forecast was surprisingly accurate.","天气预报出奇地准确。","precise:adj. 精确的；incorrect:adj. 不正确的"],
    ["accuse","v. 控告；指责；谴责","He was accused of stealing.","他被指控偷窃。","charge:v. 指控；blame:v. 责备"],
    ["achieve","v. 达到；实现；完成","She achieved her goal of becoming a doctor.","她实现了成为医生的目标。","accomplish:v. 完成；attain:v. 达到"],
    ["achievement","n. 成就；完成；达到","Winning the Nobel Prize is a great achievement.","获得诺贝尔奖是一项伟大成就。","accomplishment:n. 成就；failure:n. 失败"],
    ["acid","n. 酸；adj. 酸的；尖刻的","Lemon juice contains citric acid.","柠檬汁含有柠檬酸。","sour:adj. 酸的；alkali:n. 碱"],
    ["acknowledge","v. 承认；致谢；确认","He refused to acknowledge his mistake.","他拒绝承认错误。","admit:v. 承认；deny:v. 否认"],
    ["acquire","v. 获得；取得；学到","She acquired a new skill.","她学会了一项新技能。","obtain:v. 获得；lose:v. 失去"],
    ["acquisition","n. 获得；习得；收购","The company's latest acquisition is a software firm.","公司最新的收购是一家软件公司。","purchase:n. 购买；loss:n. 损失"],
    ["acre","n. 英亩；土地；大片","The farm covers 500 acres.","这个农场占地500英亩。","hectare:n. 公顷；plot:n. 小块土地"],
    ["action","n. 行动；活动；功能","We need to take action immediately.","我们需要立即采取行动。","deed:n. 行为；inaction:n. 不行动"],

    // ========== B (51-100) ==========
    ["background","n. 背景；经历；幕后","Tell me about your background.","告诉我你的背景。","history:n. 历史；foreground:n. 前景"],
    ["bacteria","n. 细菌","Bacteria can cause disease.","细菌可以引起疾病。","germ:n. 细菌；virus:n. 病毒"],
    ["balance","n./v. 平衡；余额；匀称","You need to balance work and life.","你需要平衡工作和生活。","equilibrium:n. 平衡；imbalance:n. 不平衡"],
    ["ban","n./v. 禁止；禁令","Smoking is banned in public places.","公共场所禁止吸烟。","prohibit:v. 禁止；allow:v. 允许"],
    ["band","n. 乐队；带；波段；v. 联合","The band played all night.","乐队演奏了一整夜。","orchestra:n. 管弦乐队；solo:n. 独奏"],
    ["bankrupt","adj. 破产的；n. 破产者","The company went bankrupt.","公司破产了。","insolvent:adj. 无力偿还的；solvent:adj. 有偿付能力的"],
    ["barrier","n. 障碍；屏障；界限","Language is a barrier to communication.","语言是交流的障碍。","obstacle:n. 障碍；opening:n. 开口"],
    ["base","n. 基础；底部；基地；v. 以...为基础","The company is based in Paris.","公司总部设在巴黎。","foundation:n. 基础；top:n. 顶部"],
    ["basic","adj. 基本的；基础的；根本的","You need basic computer skills.","你需要基本的计算机技能。","fundamental:adj. 根本的；advanced:adj. 高级的"],
    ["basis","n. 基础；根据；基准","We meet on a regular basis.","我们定期见面。","foundation:n. 基础；result:n. 结果"],
    ["battle","n./v. 战斗；斗争；搏斗","The battle lasted for hours.","战斗持续了数小时。","fight:n./v. 战斗；peace:n. 和平"],
    ["bear","v. 忍受；生育；携带；n. 熊","I can't bear the noise.","我无法忍受这噪音。","endure:v. 忍受；avoid:v. 避免"],
    ["beat","v. 打败；敲打；跳动；n. 节拍","Our team beat them 3-0.","我们队以3-0击败了他们。","defeat:v. 击败；lose:v. 输掉"],
    ["beauty","n. 美；美丽；美人","The beauty of the sunset took my breath away.","日落的美让我屏息。","attractiveness:n. 吸引力；ugliness:n. 丑陋"],
    ["become","v. 变成；成为；适合","She became a doctor.","她成为了一名医生。","turn:v. 变成；remain:v. 保持"],
    ["beforehand","adv. 预先；提前；事先","I knew the answer beforehand.","我事先知道答案。","in advance:提前；afterward:adv. 后来"],
    ["behave","v. 表现；行为端正；运转","Children should behave themselves.","孩子们应该守规矩。","act:v. 行动；misbehave:v. 行为不端"],
    ["behavior","n. 行为；举止；运转","His behavior was unacceptable.","他的行为不可接受。","conduct:n. 行为；misbehavior:n. 不端行为"],
    ["belief","n. 相信；信仰；信念","It is my belief that education is key.","我相信教育是关键。","faith:n. 信仰；doubt:n. 怀疑"],
    ["belong","v. 属于；应归入；适应","This book belongs to me.","这本书属于我。","pertain:v. 关于；exclude:v. 排除"],
    ["benefit","n./v. 利益；好处；有益于","Exercise has many health benefits.","锻炼有许多健康益处。","advantage:n. 优势；harm:n. 伤害"],
    ["besides","prep./adv. 除...之外；此外","Besides English, she speaks French.","除了英语，她还会说法语。","in addition:此外；except:prep. 除...之外"],
    ["betray","v. 背叛；出卖；泄露","He betrayed his country.","他背叛了他的国家。","deceive:v. 欺骗；be faithful:忠诚"],
    ["beyond","prep./adv. 超过；在...那边；此外","The problem is beyond my understanding.","这个问题超出了我的理解。","past:prep. 超过；within:prep. 在...之内"],
    ["bid","n./v. 出价；投标；努力","He made a bid for the company.","他出价收购这家公司。","offer:n./v. 提供；refuse:v. 拒绝"],
    ["bind","v. 绑；约束；装订；n. 困境","The contract binds both parties.","合同约束双方。","tie:v. 系；untie:v. 解开"],
    ["biography","n. 传记；生平介绍","I read a biography of Einstein.","我读了一本爱因斯坦的传记。","autobiography:n. 自传；fiction:n. 小说"],
    ["biology","n. 生物学；生物","Biology is the study of living things.","生物学是研究生物的学科。","zoology:n. 动物学；botany:n. 植物学"],
    ["birth","n. 出生；起源；出身","The baby weighed 3kg at birth.","婴儿出生时重3公斤。","delivery:n. 分娩；death:n. 死亡"],
    ["blame","n./v. 责备；责任；责怪","Don't blame me for your mistakes.","不要为你的错误责备我。","criticize:v. 批评；praise:v. 表扬"],
    ["blank","adj. 空白的；茫然的；n. 空白；表格","Fill in the blank with the correct answer.","在空白处填入正确答案。","empty:adj. 空的；filled:adj. 填满的"],
    ["blast","n. 爆炸；冲击波；v. 爆炸；猛攻","The blast destroyed the building.","爆炸摧毁了大楼。","explosion:n. 爆炸；whisper:n. 低语"],
    ["bleed","v. 流血；渗出；悲痛","His nose began to bleed.","他的鼻子开始流血。","flow:v. 流动；heal:v. 愈合"],
    ["blend","v. 混合；融合；n. 混合物；混合","Blend the ingredients together.","把原料混合在一起。","mix:v. 混合；separate:v. 分离"],
    ["bless","v. 祝福；保佑；使有幸得到","God bless you.","上帝保佑你。","curse:v. 诅咒；punish:v. 惩罚"],
    ["block","n. 块；街区；障碍；v. 阻止；阻塞","A large block of ice fell.","一大块冰掉了下来。","hinder:v. 阻碍；help:v. 帮助"],
    ["bloom","n./v. 花；开花；繁荣","The roses are in full bloom.","玫瑰盛开。","blossom:n./v. 开花；wither:v. 枯萎"],
    ["board","n. 木板；董事会；甲板；v. 上船；寄宿","The board approved the plan.","董事会批准了计划。","plank:n. 木板；depart:v. 离开"],
    ["boast","v./n. 自夸；吹嘘；以...为荣","He boasted about his achievements.","他吹嘘自己的成就。","brag:v. 吹牛；belittle:v. 轻视"],
    ["bold","adj. 大胆的；粗体的；醒目的","It was a bold move.","这是一个大胆的举动。","brave:adj. 勇敢的；timid:adj. 胆小的"],
    ["bomb","n. 炸弹；v. 轰炸；失败","The city was bombed during the war.","这座城市在战争期间遭到轰炸。","explosive:n. 炸药；protect:v. 保护"],
    ["bond","n. 纽带；债券；v. 结合；建立联系","There is a strong bond between them.","他们之间有很强的纽带。","link:n. 联系；separation:n. 分离"],
    ["bonus","n. 奖金；红利；额外津贴","Employees received a Christmas bonus.","员工收到了圣诞奖金。","reward:n. 奖励；penalty:n. 惩罚"],
    ["booklet","n. 小册子；手册","I picked up a tourist booklet.","我拿了一本旅游手册。","brochure:n. 小册子；volume:n. 卷"],
    ["boom","n./v. 繁荣；激增；隆隆声","The economy is booming.","经济正在繁荣发展。","prosperity:n. 繁荣；depression:n. 萧条"],
    ["boost","v./n. 促进；增加；推动","The new policy boosted sales.","新政策促进了销售。","increase:v. 增加；decrease:v. 减少"],
    ["border","n. 边界；边境；v. 接壤；接近","The river forms the border.","这条河形成了边界。","boundary:n. 边界；center:n. 中心"],

    // ========== C (101-150) ==========
    ["calculate","v. 计算；估计；预测","We need to calculate the total cost.","我们需要计算总成本。","compute:v. 计算；estimate:v. 估计"],
    ["campaign","n. 运动；战役；活动","The election campaign is underway.","选举活动正在进行中。","movement:n. 运动；battle:n. 战役"],
    ["cancel","v. 取消；删去；作废","They had to cancel the meeting.","他们不得不取消会议。","postpone:v. 推迟；schedule:v. 安排"],
    ["candidate","n. 候选人；应试者","He is a candidate for president.","他是总统候选人。","applicant:n. 申请人；opponent:n. 对手"],
    ["capable","adj. 有能力的；能干的","She is a capable manager.","她是一位能干的经理。","able:adj. 能够的；incompetent:adj. 无能力的"],
    ["capacity","n. 容量；能力；职位","The stadium has a capacity of 50,000.","体育场可容纳5万人。","ability:n. 能力；volume:n. 容量"],
    ["capture","v. 捕获；占领；n. 捕获","The police captured the thief.","警方捕获了小偷。","catch:v. 抓住；release:v. 释放"],
    ["career","n. 职业；事业；生涯","She has had a successful career.","她有着成功的职业生涯。","profession:n. 职业；job:n. 工作"],
    ["category","n. 类别；种类；范畴","The books are organized by category.","书按类别组织。","class:n. 类别；type:n. 类型"],
    ["cease","v. 停止；终止；结束","The factory will cease production.","工厂将停止生产。","stop:v. 停止；continue:v. 继续"],
    ["celebrate","v. 庆祝；颂扬；举行","We celebrate birthdays with cake.","我们用蛋糕庆祝生日。","commemorate:v. 纪念；ignore:v. 忽视"],
    ["celebrity","n. 名人； celebrities","The actor became a celebrity.","这位演员成了名人。","famous person:名人；unknown:n. 无名之辈"],
    ["challenge","n. 挑战；质疑；v. 挑战","Learning a new language is a challenge.","学习新语言是一个挑战。","difficulty:n. 困难；obstacle:n. 障碍"],
    ["champion","n. 冠军；拥护者","She is the world champion.","她是世界冠军。","winner:n. 获胜者；loser:n. 失败者"],
    ["channel","n. 频道；渠道；海峡","The news was on every channel.","每个频道都在播这条新闻。","station:n. 电台；block:v. 阻塞"],
    ["chapter","n. 章；回；时期","Chapter three is very interesting.","第三章非常有趣。","section:n. 部分；episode:n. 片段"],
    ["character","n. 性格；角色；汉字","He has a strong character.","他性格坚强。","personality:n. 个性；role:n. 角色"],
    ["characteristic","adj. 特有的；n. 特征","Patience is one of her characteristics.","耐心是她的特征之一。","trait:n. 特征；feature:n. 特点"],
    ["charge","n./v. 收费；指控；充电","There is no charge for delivery.","送货不收费。","fee:n. 费用；accuse:v. 指控"],
    ["charity","n. 慈善；施舍；慈善机构","She donates to charity.","她向慈善机构捐款。","donation:n. 捐赠；greed:n. 贪婪"],
    ["charm","n. 魅力；吸引力；v. 迷人","He has a lot of charm.","他很有魅力。","appeal:n. 吸引力；repulsion:n. 厌恶"],
    ["chart","n. 图表；海图；v. 绘制","The chart shows sales trends.","图表显示销售趋势。","graph:n. 图表；map:n. 地图"],
    ["chase","v. 追逐；追捕；追求","The dog chased the cat.","狗追猫。","pursue:v. 追求；flee:v. 逃跑"],
    ["cheat","v. 欺骗；作弊；n. 骗子","He cheated on the exam.","他考试作弊。","deceive:v. 欺骗；honest:adj. 诚实的"],
    ["cheer","v. 欢呼；使高兴；n. 愉快","The crowd cheered loudly.","人群大声欢呼。","applaud:v. 鼓掌；gloom:n. 忧郁"],
    ["chemical","adj. 化学的；n. 化学制品","Water is a chemical compound.","水是一种化学化合物。","synthetic:adj. 合成的；natural:adj. 自然的"],
    ["cherish","v. 珍爱；怀有；爱护","I cherish our friendship.","我珍惜我们的友谊。","treasure:v. 珍爱；neglect:v. 忽视"],
    ["chief","adj. 主要的；首席的；n. 首领","The chief reason is cost.","主要原因是成本。","main:adj. 主要的；minor:adj. 次要的"],
    ["choice","n. 选择；选择权；adj. 精选的","You have the choice to stay or go.","你可以选择留下或离开。","option:n. 选项；necessity:n. 必然"],
    ["circumstance","n. 环境；情况；境遇","Given the circumstances, we had no choice.","鉴于情况，我们别无选择。","situation:n. 情况；condition:n. 条件"],
    ["cite","v. 引用；引证；传唤","She cited several studies.","她引用了几项研究。","quote:v. 引用；mention:v. 提及"],
    ["citizen","n. 公民；市民；居民","Every citizen has rights.","每个公民都有权利。","resident:n. 居民；alien:n. 外国人"],
    ["civil","adj. 公民的；民事的；文明的","Everyone has civil rights.","每个人都有公民权利。","public:adj. 公共的；military:adj. 军事的"],
    ["claim","n./v. 声称；要求；索赔","He claims to be innocent.","他声称自己无辜。","assert:v. 断言；deny:v. 否认"],
    ["clarify","v. 澄清；阐明；净化","Could you clarify your statement?","你能澄清一下你的陈述吗？","explain:v. 解释；confuse:v. 使困惑"],
    ["classic","adj. 经典的；典型的","This is a classic example.","这是一个经典例子。","typical:adj. 典型的；modern:adj. 现代的"],
    ["classify","v. 分类；归类；分等","We need to classify these documents.","我们需要分类这些文件。","categorize:v. 分类；mix:v. 混合"],
    ["clause","n. 条款；从句；子句","There is a clause in the contract.","合同中有一项条款。","provision:n. 条款；phrase:n. 短语"],
    ["clear","adj. 清楚的；明确的；v. 清除","The instructions are clear.","说明很清楚。","obvious:adj. 明显的；unclear:adj. 不清楚的"],
    ["clerk","n. 职员；店员；书记员","She works as a bank clerk.","她在银行当职员。","employee:n. 雇员；manager:n. 经理"],
    ["client","n. 客户；委托人；顾客","We have many satisfied clients.","我们有许多满意的客户。","customer:n. 顾客；server:n. 服务员"],
    ["climate","n. 气候；风气；思潮","The climate is changing.","气候正在变化。","weather:n. 天气；atmosphere:n. 氛围"],
    ["clue","n. 线索；提示；v. 暗示","The detective found a clue.","侦探找到了线索。","hint:n. 暗示；evidence:n. 证据"],
    ["coach","n. 教练；长途汽车；v. 训练","He is a football coach.","他是一位足球教练。","trainer:n. 培训师；player:n. 球员"],
    ["coalition","n. 联盟；联合；结合","They formed a coalition government.","他们组建了联合政府。","alliance:n. 联盟；division:n. 分裂"],
    ["coast","n. 海岸；海滨；v. 惯性滑行","We walked along the coast.","我们沿着海岸散步。","shore:n. 岸；inland:n. 内陆"],
    ["code","n. 代码；密码；法典","What's the area code?","区号是多少？","password:n. 密码；law:n. 法律"],
    ,["damage","n./v. 损害；损坏；赔偿金","The storm caused severe damage.","暴风雨造成了严重损害。","harm:n./v. 伤害；repair:v. 修理"]
    ,["debate","n./v. 辩论；争论；讨论","The debate lasted for three hours.","辩论持续了三个小时。","argument:n. 争论；agreement:n. 同意"]
    ,["debt","n. 债务；欠款；恩情","He is in debt to the bank.","他欠银行债务。","loan:n. 贷款；credit:n. 信用"]
    ,["decade","n. 十年；十年期","Prices have risen sharply in the last decade.","过去十年物价急剧上涨。","century:n. 世纪；year:n. 年"]
    ,["decline","n./v. 下降；衰退；拒绝","The company's profits continue to decline.","公司利润持续下降。","decrease:v. 减少；increase:v. 增加"]
    ,["decorate","v. 装饰；装潢；授勋","They decorated the room for the party.","他们为派对装饰了房间。","adorn:v. 装饰；simplify:v. 简化"]
    ,["decrease","n./v. 减少；降低；减小","Sales have decreased this year.","今年销售额下降了。","reduce:v. 减少；increase:v. 增加"]
    ,["dedicate","v. 奉献；献身；题献","She dedicated her life to helping others.","她献身于帮助他人。","devote:v. 奉献；neglect:v. 忽视"]
    ,["defeat","n./v. 击败；战胜；失败","Our team suffered a defeat.","我们队遭受了失败。","beat:v. 打败；victory:n. 胜利"]
    ,["defend","v. 防御；保卫；辩护","The army defended the city.","军队保卫了城市。","protect:v. 保护；attack:v. 攻击"]
    ,["define","v. 定义；界定；明确","Can you define this word?","你能定义这个词吗？","explain:v. 解释；confuse:v. 混淆"]
    ,["definite","adj. 明确的；一定的；肯定的","We need a definite answer.","我们需要一个明确的答案。","clear:adj. 清楚的；vague:adj. 模糊的"]
    ,["delay","n./v. 延迟；耽搁；推迟","The flight was delayed by two hours.","航班延误了两小时。","postpone:v. 推迟；hurry:v. 赶快"]
    ,["delegate","n. 代表；v. 委派；授权","He was sent as a delegate.","他被派为代表。","representative:n. 代表；leader:n. 领导"]
    ,["deliberate","adj. 故意的；深思熟虑的；v. 仔细考虑","The damage was deliberate.","损害是故意的。","intentional:adj. 故意的；accidental:adj. 偶然的"]
    ,["delicate","adj. 精致的；微妙的；脆弱的","Be careful with that delicate vase.","小心那个精致的花瓶。","fragile:adj. 易碎的；strong:adj. 强壮的"]
    ,["deliver","v. 递送；交付；发表","The package was delivered yesterday.","包裹昨天送达了。","send:v. 发送；receive:v. 收到"]
    ,["demand","n./v. 要求；需求；需要","The workers demand higher wages.","工人们要求更高的工资。","request:n./v. 请求；supply:n. 供应"]
    ,["demonstrate","v. 证明；演示；示威","The teacher demonstrated the experiment.","老师演示了实验。","show:v. 展示；hide:v. 隐藏"]
    ,["deny","v. 否认；拒绝；剥夺","He denied all the charges.","他否认了所有指控。","refuse:v. 拒绝；admit:v. 承认"]
    ,["depart","v. 离开；出发；去世","The train departs at noon.","火车中午出发。","leave:v. 离开；arrive:v. 到达"]
    ,["depend","v. 依赖；依靠；取决于","Children depend on their parents.","孩子依赖父母。","rely:v. 依靠；independent:adj. 独立的"]
    ,["deposit","n./v. 存款；定金；沉积","I made a deposit in my account.","我在账户里存了款。","payment:n. 付款；withdrawal:n. 取款"]
    ,["depress","v. 使沮丧；使萧条；压下","The news depressed her.","这消息使她沮丧。","sadden:v. 使悲伤；cheer:v. 使高兴"]
    ,["derive","v. 获得；源于；推导","The name derives from Greek.","这个名字源于希腊语。","obtain:v. 获得；originate:v. 起源"]
    ,["describe","v. 描述；形容；描绘","Can you describe what happened?","你能描述发生了什么吗？","explain:v. 解释；conceal:v. 隐瞒"]
    ,["deserve","v. 应得；值得；应受","She deserves a promotion.","她应该得到晋升。","merit:v. 值得；forfeit:v. 丧失"]
    ,["design","n./v. 设计；图案；计划","The building has a modern design.","这座建筑有现代设计。","plan:n./v. 计划；random:n. 随机"]
    ,["desire","n./v. 欲望；渴望；要求","He has a strong desire to succeed.","他有强烈的成功欲望。","wish:n./v. 愿望；disgust:n. 厌恶"]
    ,["destroy","v. 破坏；毁灭；消灭","The fire destroyed the house.","大火摧毁了房子。","ruin:v. 毁坏；create:v. 创造"]
    ,["detect","v. 发现；察觉；探测","The machine detects smoke.","机器探测烟雾。","discover:v. 发现；miss:v. 错过"]
    ,["determine","v. 决定；确定；查明","We need to determine the cause.","我们需要确定原因。","decide:v. 决定；hesitate:v. 犹豫"]
    ,["develop","v. 发展；开发；养成","The city has developed rapidly.","城市发展迅速。","grow:v. 成长；decline:v. 衰退"]
    ,["device","n. 装置；设备；手段","This is a clever device.","这是一个巧妙的装置。","gadget:n. 小工具；tool:n. 工具"]
    ,["devote","v. 奉献；致力于；献身","She devotes her time to charity.","她把时间奉献给慈善。","dedicate:v. 奉献；waste:v. 浪费"]
    ,["differ","v. 不同；相异；意见不合","The two brothers differ in character.","两兄弟性格不同。","vary:v. 变化；agree:v. 同意"]
    ,["difficult","adj. 困难的；艰难的；难懂的","This is a difficult problem.","这是一个难题。","hard:adj. 困难的；easy:adj. 容易的"]
    ,["digital","adj. 数字的；数码的；手指的","We live in the digital age.","我们生活在数字时代。","electronic:adj. 电子的；analog:adj. 模拟的"]
    ,["dilemma","n. 困境；进退两难","I'm in a dilemma about what to do.","我进退两难不知该做什么。","predicament:n. 困境；solution:n. 解决"]
    ,["dimension","n. 尺寸；维度；规模","What are the dimensions of the room?","房间的尺寸是多少？","size:n. 大小；aspect:n. 方面"]
    ,["diminish","v. 减少；削弱；降低","The storm's power diminished.","暴风雨的威力减弱了。","decrease:v. 减少；increase:v. 增加"]
    ,["direct","adj. 直接的；笔直的；v. 指导","Take the direct route.","走直接的路线。","straight:adj. 直的；indirect:adj. 间接的"]
    ,["disaster","n. 灾难；灾祸；不幸","The earthquake was a terrible disaster.","地震是一场可怕的灾难。","catastrophe:n. 大灾难；blessing:n. 祝福"]
    ,["discipline","n. 纪律；学科；训练；v. 训练","The school has strict discipline.","学校有严格的纪律。","punishment:n. 惩罚；chaos:n. 混乱"]
    ,["discount","n./v. 折扣；贴现；不重视","I got a 20% discount.","我得到了20%的折扣。","reduction:n. 减少；premium:n. 溢价"]
    ,["discover","v. 发现；发觉；找到","Columbus discovered America.","哥伦布发现了美洲。","find:v. 找到；conceal:v. 隐藏"]
    ,["discuss","v. 讨论；论述；商议","Let's discuss this matter.","让我们讨论这件事。","debate:v. 辩论；ignore:v. 忽视"]
    ,["disease","n. 疾病；弊病；弊端","Heart disease runs in the family.","心脏病是家族遗传。","illness:n. 疾病；health:n. 健康"]
    ,["dismiss","v. 解散；解雇；不予考虑","He was dismissed from his job.","他被解雇了。","fire:v. 解雇；hire:v. 雇用"]
];

if (typeof module !== 'undefined' && module.exports) {
    ,["earn","v. 赚得；获得；赢得","She earns a good salary.","她薪水很高。","gain:v. 获得；lose:v. 失去"]
    ,["ease","n./v. 容易；舒适；减轻","The medicine will ease the pain.","药物会减轻疼痛。","comfort:n. 舒适；difficulty:n. 困难"]
    ,["economy","n. 经济；节约；经济实惠","The economy is growing.","经济正在增长。","thrift:n. 节俭；waste:n. 浪费"]
    ,["edge","n. 边缘；刀刃；优势","The knife has a sharp edge.","刀有锋利的刀刃。","border:n. 边界；center:n. 中心"]
    ,["edit","v. 编辑；校订；剪辑","She edits the school newspaper.","她编辑校报。","revise:v. 修订；write:v. 写作"]
    ,["educate","v. 教育；培养；训练","Parents should educate their children.","父母应该教育子女。","teach:v. 教；mislead:v. 误导"]
    ,["effect","n. 影响；效果；作用","The medicine had a positive effect.","药物有积极效果。","result:n. 结果；cause:n. 原因"]
    ,["efficient","adj. 有效率的；能干的","She is an efficient worker.","她是一位高效的员工。","effective:adj. 有效的；wasteful:adj. 浪费的"]
    ,["effort","n. 努力；尝试；成就","Success requires effort.","成功需要努力。","attempt:n. 尝试；ease:n. 轻松"]
    ,["elegant","adj. 优雅的；高雅的；精美的","She wore an elegant dress.","她穿了一条优雅的裙子。","graceful:adj. 优美的；clumsy:adj. 笨拙的"]
    ,["element","n. 元素；要素；成分","Honesty is an important element.","诚实是重要的要素。","component:n. 成分；whole:n. 整体"]
    ,["eliminate","v. 消除；排除；淘汰","We need to eliminate errors.","我们需要消除错误。","remove:v. 移除；add:v. 添加"]
    ,["embarrass","v. 使尴尬；使难堪；阻碍","His remarks embarrassed her.","他的话使她尴尬。","shame:v. 使羞耻；comfort:v. 安慰"]
    ,["emerge","v. 出现；浮现；暴露","The sun emerged from the clouds.","太阳从云层中露出。","appear:v. 出现；disappear:v. 消失"]
    ,["emotion","n. 情感；情绪；激动","Love is a powerful emotion.","爱是一种强烈的情感。","feeling:n. 感觉；reason:n. 理性"]
    ,["emphasis","n. 强调；重点；重音","The course places emphasis on speaking.","课程强调口语。","stress:n. 压力；neglect:n. 忽视"]
    ,["employ","v. 雇用；使用；利用","The company employs 500 workers.","公司雇用了500名工人。","hire:v. 雇用；dismiss:v. 解雇"]
    ,["enable","v. 使能够；使成为可能","Technology enables remote work.","技术使远程工作成为可能。","allow:v. 允许；prevent:v. 阻止"]
    ,["encounter","n./v. 遭遇；遇到；邂逅","I had an encounter with an old friend.","我遇到了一位老朋友。","meet:v. 遇见；avoid:v. 避免"]
    ,["encourage","v. 鼓励；激励；支持","Teachers should encourage students.","老师应该鼓励学生。","inspire:v. 激励；discourage:v. 使气馁"]
    ,["endure","v. 忍受；持久；持续","We must endure this hardship.","我们必须忍受这种困难。","bear:v. 忍受；surrender:v. 投降"]
    ,["enforce","v. 执行；强迫；加强","Police enforce the law.","警察执行法律。","implement:v. 实施；ignore:v. 忽视"]
    ,["engage","v. 从事；参与；吸引","He is engaged in research.","他从事研究工作。","involve:v. 涉及；disengage:v. 脱离"]
    ,["enhance","v. 提高；增强；增进","The spices enhance the flavor.","香料增强了味道。","improve:v. 改善；reduce:v. 减少"]
    ,["enormous","adj. 巨大的；庞大的；极好的","The project cost an enormous amount.","项目花费了巨额资金。","huge:adj. 巨大的；tiny:adj. 微小的"]
    ,["ensure","v. 确保；保证；担保","Please ensure your seatbelt is fastened.","请确保系好安全带。","guarantee:v. 保证；risk:v. 冒险"]
    ,["enterprise","n. 企业；事业；进取心","He started his own enterprise.","他创办了自己的企业。","business:n. 商业；idleness:n. 懒散"]
    ,["entertain","v. 娱乐；招待；怀抱","The show entertained the audience.","演出娱乐了观众。","amuse:v. 使娱乐；bore:v. 使厌烦"]
    ,["enthusiasm","n. 热情；热心；热忱","She shows great enthusiasm.","她表现出极大的热情。","passion:n. 激情；apathy:n. 冷漠"]
    ,["entire","adj. 全部的；整个的；完全的","I spent the entire day reading.","我花了一整天阅读。","whole:adj. 整个的；partial:adj. 部分的"]
    ,["entitle","v. 给予权利； entitled to 有资格的","This ticket entitles you to a free drink.","这张票使你有权获得免费饮料。","authorize:v. 授权；disqualify:v. 取消资格"]
    ,["environment","n. 环境；外界；周围","We must protect the environment.","我们必须保护环境。","surroundings:n. 环境；pollution:n. 污染"]
    ,["episode","n. 插曲；片段；一集","The next episode airs tomorrow.","下一集明天播出。","incident:n. 事件；series:n. 系列"]
    ,["equal","adj. 相等的；平等的；n. 对手","Men and women are equal.","男女平等。","equivalent:adj. 相等的；unequal:adj. 不等的"]
    ,["equip","v. 装备；配备；使有能力","The gym is well equipped.","健身房设备齐全。","furnish:v. 配备；strip:v. 剥夺"]
    ,["equivalent","adj. 相等的；等价的；n. 等价物","What is the equivalent in dollars?","相当于多少美元？","equal:adj. 相等的；different:adj. 不同的"]
    ,["era","n. 时代；年代；纪元","We live in a new era.","我们生活在一个新时代。","age:n. 时代；past:n. 过去"]
    ,["error","n. 错误；过失；误差","I made an error in calculation.","我计算中犯了一个错误。","mistake:n. 错误；accuracy:n. 准确"]
    ,["escape","n./v. 逃跑；逃避；泄漏","The prisoner tried to escape.","囚犯试图逃跑。","flee:v. 逃跑；capture:v. 捕获"]
    ,["especially","adv. 尤其；特别；格外","I love fruits, especially apples.","我喜欢水果，尤其是苹果。","particularly:adv. 特别；generally:adv. 一般"]
    ,["essential","adj. 必要的；本质的；n. 要素","Water is essential for life.","水对生命至关重要。","necessary:adj. 必要的；unnecessary:adj. 不必要的"]
    ,["establish","v. 建立；确立；创办","The company was established in 1990.","公司成立于1990年。","found:v. 创立；abolish:v. 废除"]
    ,["estimate","n./v. 估计；估价；判断","The cost is estimated at $1000.","成本估计为1000美元。","calculate:v. 计算；exact:adj. 精确的"]
    ,["ethical","adj. 道德的；伦理的","This raises ethical questions.","这引发了道德问题。","moral:adj. 道德的；unethical:adj. 不道德的"]
    ,["evaluate","v. 评估；评价；估价","We need to evaluate the results.","我们需要评估结果。","assess:v. 评估；ignore:v. 忽视"]
    ,["evidence","n. 证据；证明；迹象","There is no evidence of crime.","没有犯罪证据。","proof:n. 证明；doubt:n. 怀疑"]
    ,["evolve","v. 发展；进化；逐步形成","Species evolve over time.","物种随时间进化。","develop:v. 发展；stagnate:v. 停滞"]
    ,["exceed","v. 超过；胜过；超越","Sales exceeded our expectations.","销售额超出预期。","surpass:v. 超越；fall short:不足"]
    ,["excellent","adj. 卓越的；极好的；杰出的","She did an excellent job.","她做得非常好。","outstanding:adj. 杰出的；poor:adj. 差的"]
    ,["fabric","n. 织物；布料；结构","This shirt is made of cotton fabric.","这件衬衫是棉织物做的。","cloth:n. 布；material:n. 材料"]
    ,["facilitate","v. 促进；帮助；使容易","The new system will facilitate communication.","新系统将促进沟通。","assist:v. 协助；hinder:v. 阻碍"]
    ,["factor","n. 因素；因子；代理人","Cost is an important factor.","成本是一个重要因素。","element:n. 要素；result:n. 结果"]
    ,["faculty","n. 能力；系；全体教员","He has a great faculty for languages.","他有很强的语言能力。","ability:n. 能力；student:n. 学生"]
    ,["fade","v. 褪色；逐渐消失；凋谢","The colors faded in the sun.","颜色在阳光下褪色了。","dim:v. 变暗；brighten:v. 变亮"]
    ,["failure","n. 失败；失败者；故障","Failure is the mother of success.","失败是成功之母。","defeat:n. 失败；success:n. 成功"]
    ,["fair","adj. 公平的；美丽的；n. 集市","The decision was fair to everyone.","这个决定对每个人都公平。","just:adj. 公正的；unfair:adj. 不公平的"]
    ,["faith","n. 信仰；信念；信任","I have faith in you.","我信任你。","belief:n. 相信；doubt:n. 怀疑"]
    ,["familiar","adj. 熟悉的；常见的；亲近的","This place looks familiar.","这个地方看起来很熟悉。","known:adj. 已知的；strange:adj. 陌生的"]
    ,["famous","adj. 著名的；出名的","She is famous for her novels.","她因小说而出名。","renowned:adj. 闻名的；unknown:adj. 无名的"]
    ,["fancy","n./v./adj. 幻想；喜欢；精致的","Do you fancy a drink?","你想喝一杯吗？","imagination:n. 想象；plain:adj. 朴素的"]
    ,["fare","n. 车费；船费；食物","The bus fare is $2.","公交车费是2美元。","fee:n. 费用；passenger:n. 乘客"]
    ,["fascinate","v. 使着迷；使极感兴趣","Dinosaurs fascinate children.","恐龙让孩子们着迷。","captivate:v. 迷住；bore:v. 使厌烦"]
    ,["fashion","n. 时尚；方式；流行","She always follows the latest fashion.","她总是追随最新时尚。","style:n. 风格；unfashionable:adj. 过时的"]
    ,["fatal","adj. 致命的；毁灭性的；决定性的","The accident was fatal.","事故是致命的。","deadly:adj. 致命的；harmless:adj. 无害的"]
    ,["fate","n. 命运；宿命；死亡","It was his fate to become a doctor.","成为医生是他的命运。","destiny:n. 命运；choice:n. 选择"]
    ,["fatigue","n./v. 疲劳；疲乏；劳累","Driver fatigue causes accidents.","驾驶疲劳导致事故。","tiredness:n. 疲劳；energy:n. 精力"]
    ,["fault","n. 故障；过错；缺点","It's not my fault.","这不是我的错。","defect:n. 缺陷；merit:n. 优点"]
    ,["favorable","adj. 有利的；良好的；赞成的","The conditions are favorable.","条件是有利的。","advantageous:adj. 有利的；unfavorable:adj. 不利的"]
    ,["feasible","adj. 可行的；可能的；合理的","The plan is economically feasible.","这个计划在经济上是可行的。","possible:adj. 可能的；impossible:adj. 不可能的"]
    ,["feature","n. 特征；特色；v. 以...为特色","The phone has many new features.","这款手机有许多新功能。","characteristic:n. 特征；lack:v. 缺乏"]
    ,["federal","adj. 联邦的；同盟的","The federal government passed new laws.","联邦政府通过了新法律。","national:adj. 国家的；state:adj. 州的"]
    ,["fee","n. 费用；酬金；小费","There is a small fee for the service.","这项服务收取少量费用。","charge:n. 收费；wage:n. 工资"]
    ,["fierce","adj. 凶猛的；猛烈的；激烈的","The competition is fierce.","竞争很激烈。","intense:adj. 强烈的；gentle:adj. 温和的"]
    ,["figure","n. 数字；人物；图形；v. 计算","Sales figures have improved.","销售数字有所改善。","number:n. 数字；guess:v. 猜测"]
    ,["finance","n./v. 财政；金融；资助","He works in finance.","他在金融行业工作。","fund:v. 资助；economy:n. 经济"]
    ,["finite","adj. 有限的；限定的","Resources are finite.","资源是有限的。","limited:adj. 有限的；infinite:adj. 无限的"]
    ,["firm","adj. 坚定的；牢固的；n. 公司","The mattress is too firm.","床垫太硬了。","solid:adj. 坚固的；soft:adj. 柔软的"]
    ,["flaw","n. 缺陷；瑕疵；裂纹","The plan has a major flaw.","计划有一个重大缺陷。","defect:n. 缺陷；perfection:n. 完美"]
    ,["flexible","adj. 灵活的；柔韧的；易弯曲的","We need a more flexible schedule.","我们需要更灵活的时间表。","adaptable:adj. 适应性强的；rigid:adj. 僵硬的"]
    ,["flourish","v. 繁荣；兴旺；挥舞","The business is flourishing.","生意兴旺。","thrive:v. 繁荣；decline:v. 衰退"]
    ,["focus","n./v. 焦点；集中；聚焦","The focus is on quality.","重点是质量。","concentrate:v. 集中；distract:v. 分散"]
    ,["forecast","n./v. 预测；预报；预想","The weather forecast says rain.","天气预报说有雨。","predict:v. 预测；review:n. 回顾"]
    ,["formal","adj. 正式的；正规的；形式的","Wear formal attire for the interview.","面试穿正式服装。","official:adj. 官方的；casual:adj. 随意的"]
    ,["format","n. 格式；版式；v. 安排版式","The document follows a standard format.","文档遵循标准格式。","layout:n. 布局；disorder:n. 混乱"]
    ,["formula","n. 公式；配方；准则","What's the formula for success?","成功的公式是什么？","equation:n. 方程式；guess:n. 猜测"]
    ,["fortune","n. 财富；命运；运气","He made a fortune in real estate.","他在房地产上发了财。","wealth:n. 财富；poverty:n. 贫穷"]
    ,["foundation","n. 基础；地基；基金会","The building has a solid foundation.","建筑有坚实的基础。","base:n. 基础；ruin:n. 废墟"]
    ,["fragment","n./v. 碎片；片段；使破碎","The vase broke into fragments.","花瓶碎成碎片。","piece:n. 碎片；whole:n. 整体"]
    ,["framework","n. 框架；结构；体系","We need a legal framework.","我们需要一个法律框架。","structure:n. 结构；chaos:n. 混乱"]
    ,["frequent","adj. 频繁的；时常发生的；v. 常去","Power failures are frequent here.","这里经常停电。","regular:adj. 定期的；rare:adj. 罕见的"]
    ,["frustrate","v. 使沮丧；挫败；阻挠","The delays frustrated everyone.","延误让每个人都沮丧。","disappoint:v. 使失望；satisfy:v. 使满意"]
    ,["fulfill","v. 履行；实现；满足","She fulfilled her promise.","她履行了承诺。","achieve:v. 实现；fail:v. 失败"]
    ,["function","n. 功能；函数；职责；v. 运行","The function of the heart is to pump blood.","心脏的功能是泵血。","role:n. 角色；malfunction:n. 故障"]
    ,["fund","n. 基金；资金；v. 资助","The project lacks funds.","项目缺乏资金。","finance:v. 资助；deficit:n. 赤字"]
    ,["fundamental","adj. 基本的；根本的；n. 基本原理","Reading is a fundamental skill.","阅读是基本技能。","basic:adj. 基本的；advanced:adj. 高级的"]
    ,["furthermore","adv. 此外；而且；再者","Furthermore, the cost is too high.","此外，成本太高了。","moreover:adv. 而且；however:adv. 然而"]
];

if (typeof module !== 'undefined' && module.exports) {
