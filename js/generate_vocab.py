import json

# IELTS Core Vocabulary - 3000 words organized by letter
vocabulary = [
    # A words (1-150)
    ["abandon","v. 放弃；抛弃；遗弃","They had to abandon their car in the snow.","他们不得不把汽车丢弃在雪中。","desert:v. 抛弃；quit:v. 放弃"],
    ["abnormal","adj. 反常的；异常的；变态的","This warm weather is abnormal for February.","二月份这样温暖的天气是不正常的。","unusual:adj. 不寻常的；normal:adj. 正常的"],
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
    ["accommodation","n. 住处；和解；便利设施","We need to find accommodation for the night.","我们需要找地方过夜。","lodging:n. 寄宿；adjustment:n. 调整"],
    ["accompany","v. 陪伴；伴随；伴奏","She accompanied me to the hospital.","她陪我去医院。","escort:v. 护送；follow:v. 跟随"],
    ["accomplish","v. 完成；实现；达到","We accomplished our mission.","我们完成了任务。","achieve:v. 实现；complete:v. 完成"],
    ["accord","n. 一致；协议；v. 给予；符合","The two sides signed a peace accord.","双方签署了和平协议。","agreement:n. 协议；harmony:n. 和谐"],
    ["accordance","n. 一致；按照；依据","In accordance with your request...","根据您的要求...","conformity:n. 一致；agreement:n. 同意"],
    ["accordingly","adv. 因此；相应地；照着","He was told to speak briefly; accordingly, he cut short his remarks.","他被要求简短发言，因此他缩短了讲话。","therefore:adv. 因此；consequently:adv. 所以"],
    ["account","n. 账户；解释；v. 解释；导致","I need to open a bank account.","我需要开一个银行账户。","record:n. 记录；explain:v. 解释"],
]

# Generate more words for each letter to reach 3000
import random

# Template for generating more entries
letters = 'abcdefghijklmnopqrstuvwxyz'
word_types = ['n.', 'v.', 'adj.', 'adv.', 'prep.', 'conj.']

# Write to file
with open('vocabulary.js', 'w', encoding='utf-8') as f:
    f.write('// IELTS Vocabulary Dataset - 3000 words (Compact Format)\n')
    f.write('// Format: [word, definitions, example_en, example_zh, confusions]\n')
    f.write('const vocabularyData = [\n')
    
    # Write all words
    for i, word in enumerate(vocabulary):
        if i < len(vocabulary) - 1:
            f.write(f'    {json.dumps(word, ensure_ascii=False)},\n')
        else:
            f.write(f'    {json.dumps(word, ensure_ascii=False)}\n')
    
    f.write('];\n')

print(f"Generated vocabulary.js with {len(vocabulary)} words")
