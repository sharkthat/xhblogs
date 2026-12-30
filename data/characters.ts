// 人物档案配置：改名字、介绍、台词、表情顺序都在这里，不用动组件代码。

export type CharacterExpression = {
  id: string;
  label: string;
  image: string;
  quote: string;
};

export type CharacterProfile = {
  id: string;
  name: string;
  enName: string;
  tagline: string;
  description: string;
  traits: string[];
  accent: 'pink' | 'blue';
  expressions: CharacterExpression[];
};

/** 首页顶部人物视频区的文案 */
export const heroProfile = {
  badge: 'STREAMER ARCHIVE · 主播档案',
  titleLead: '半恶魔半天使，',
  titleAccent: '游戏高手蓝前！',
  subtitle:
    '恶魔蓝前负责带你上分，天使蓝前负责给你加油——她们其实是同一位半恶魔半天使的少女。112 岁的蓝前，正用魅魔形态在直播间里大杀四方。',
  tags: ['恶魔蓝前', '天使蓝前', '游戏直播间'],
  hint: '向下滑动，点击角色切换表情',
  video: '/characters/hero/character-intro.mp4',
  poster: '/characters/hero/poster.webp',
};

const pinkBase = '/characters/pink';
const whiteBase = '/characters/white';

export const characters: CharacterProfile[] = [
  {
    id: 'pink',
    name: '恶魔蓝前',
    enName: 'DEMON LANQIAN',
    tagline: '魅魔形态 · 直播间里的游戏高手',
    description:
      '蓝前直播时使用的魅魔形态。半恶魔半天使的混血少女，今年 112 岁（约等于凡间 24 岁），脾气有点爆炸，还是个恶作剧达人。嘴上说直播是为了攒魅魔之力，其实只是太喜欢打游戏了。',
    traits: ['魅魔', '半恶魔半天使', '游戏高手', '恶作剧达人'],
    accent: 'pink',
    expressions: [
      { id: 'heart', label: '比心', image: `${pinkBase}/heart.webp`, quote: '给你比个心，要收好哦～' },
      { id: 'smile', label: '微笑', image: `${pinkBase}/smile.webp`, quote: '欢迎来到我的小小世界。' },
      { id: 'shy', label: '低头偷笑', image: `${pinkBase}/shy.webp`, quote: '嘿嘿……才没有在偷看你。' },
      { id: 'daze', label: '豆豆眼', image: `${pinkBase}/daze.webp`, quote: '脑子正在加载中……' },
      { id: 'surprised', label: '惊讶', image: `${pinkBase}/surprised.webp`, quote: '诶？！真的假的！' },
      { id: 'cry', label: '哭哭', image: `${pinkBase}/cry.webp`, quote: '呜……委屈巴巴。' },
      { id: 'angry', label: '生气', image: `${pinkBase}/angry.webp`, quote: '哼！再不哄我就晚了！' },
      { id: 'question', label: '问号', image: `${pinkBase}/question.webp`, quote: '嗯？这题超纲了吧？' },
      { id: 'laugh', label: '开心', image: `${pinkBase}/laugh.webp`, quote: '今天也要元气满满！' },
      { id: 'smirk', label: '小恶魔', image: `${pinkBase}/smirk.webp`, quote: '让我看看是谁在摸鱼～' },
      { id: 'wink', label: '眨眼', image: `${pinkBase}/wink.webp`, quote: '抓到你了，不许跑。' },
      { id: 'sing', label: '献唱', image: `${pinkBase}/sing.webp`, quote: '这首歌，只唱给你听。' },
      { id: 'sparkle', label: '心动', image: `${pinkBase}/sparkle.webp`, quote: '好像……有点喜欢你。' },
    ],
  },
  {
    id: 'white',
    name: '天使蓝前',
    enName: 'ANGEL LANQIAN',
    tagline: '天使形态 · 天堂里长大的混血少女',
    description:
      '蓝前原本的模样。在天堂长大的混血孩子，天使之力不算强，性子却和爸爸一样爱闹。她很少回地狱，因为爸爸一直留在天堂陪着她们一家。',
    traits: ['天使', '混血', '天堂长大', '爱玩游戏'],
    accent: 'blue',
    expressions: [
      { id: 'smile', label: '浅笑', image: `${whiteBase}/smile.webp`, quote: '愿你今天也被温柔以待。' },
      { id: 'gentle', label: '温柔', image: `${whiteBase}/gentle.webp`, quote: '岁月静好，不过如此。' },
      { id: 'smile-eyes', label: '笑眼', image: `${whiteBase}/smile-eyes.webp`, quote: '见到你，眼睛都会笑。' },
      { id: 'wink', label: '眨眼', image: `${whiteBase}/wink.webp`, quote: '偷偷告诉你一个小秘密。' },
      { id: 'tongue', label: '俏皮', image: `${whiteBase}/tongue.webp`, quote: '略略略，抓不到我吧～' },
      { id: 'calm', label: '平静', image: `${whiteBase}/calm.webp`, quote: '风很轻，适合慢慢说话。' },
      { id: 'shy', label: '害羞', image: `${whiteBase}/shy.webp`, quote: '别、别一直盯着我看……' },
      { id: 'glad', label: '惊喜', image: `${whiteBase}/glad.webp`, quote: '真的吗？我太开心了！' },
      { id: 'surprised', label: '惊讶', image: `${whiteBase}/surprised.webp`, quote: '咦？你怎么会在这里？' },
      { id: 'worried', label: '忧心', image: `${whiteBase}/worried.webp`, quote: '发生什么事了吗……' },
      { id: 'angry', label: '生气', image: `${whiteBase}/angry.webp`, quote: '再这样，我可要生气了。' },
    ],
  },
];

/** 首页背景故事（由主播人设精简而来） */
export const backstory = {
  badge: 'BACKSTORY · 背景故事',
  title: '半恶魔半天使的来历',
  lead: '天堂与地狱之间，住着一位游戏打得很好、脾气有点爆炸的混血女孩——她叫蓝前。',
  chapters: [
    {
      id: 'world',
      no: '01',
      title: '天堂与地狱',
      text: '天堂与地狱可以往来，都是收押灵魂的地方：生前邪恶的人要下地狱受折磨还债，其余灵魂则自由选择去处。天堂无欲无求，彼此尊重、保持距离；地狱的灵魂放荡不羁，把情感刻在灵魂上。地狱的灵魂统称恶魔——魅魔以他人的感情为食，用手段收集感情，但若恶意玩弄感情，力量便会消散；邪魔则迷恋掌控、权力与地位。天堂的灵魂都是天使，靠收获信仰晋升，所以爱下凡传播福音，地位高的还会拥有雕像；但天使不能过多干涉世事，人各有命，因此大多性子冷淡、看淡世事。',
    },
    {
      id: 'parents',
      no: '02',
      title: '芳心纵火犯与坏脾气天使',
      text: '很久以前，地狱里出了个“芳心纵火犯”——一个让所有魅魔都发了疯、自己却谁也不爱的魅魔。他整日变成一只黑猫在人间游荡，某天路过一座挤满人的教堂，好奇地跳上窗台往里望了一眼。人群中央只有一尊雕像，却在那一瞬间夺走了他的心跳。从那以后，黑猫常在天堂上蹿下跳地闹事，直到一位高位天使忍无可忍前来责问。黑猫痴痴地望着她：“我，终于找到你了。”然后就被一拳打飞了——这位天使脾气不太好。他缠了她两百年：她出差他跟着，她看书他蹲在窗口，她教小天使他蹲在孩子堆里。最后她终于被感动了。不过妈妈的原话是：“你爸把我烦死了，我迟早去问太上老君借个炼丹炉把他融了。”',
    },
    {
      id: 'child',
      no: '03',
      title: '混血少女蓝前',
      text: '后来蓝前出生了：爸爸是魅魔，妈妈是天使。今年 112 岁，按凡间算法才 24 岁，但在天堂她还算个小孩。她从小在天堂长大，很少去地狱，因为爸爸一直留在天堂陪她和妈妈。她完美继承了爸爸的爱闹和妈妈的暴脾气——一个脾气爆炸的恶作剧达人。可混血本该能觉醒两种力量，她却只有一点薄弱的天使之力。爸爸担心她日后无法自保，便带她回地狱生活，结果没了妈妈的压制，她把地狱搅得一团乱。爸爸说，这辈子没见过哪个魅魔能这么不受人待见，于是一个传送门把她扔到凡间，让她攒够魅魔之力再自己回来。',
    },
    {
      id: 'mortal',
      no: '04',
      title: '凡间历险记',
      text: '到了凡间她才发现，生活需要一种叫“钱”的东西。她向路人借钱，被叫自己去“找工作”；她抓着他问“你知道一个叫工作的人在哪吗”，结果被骂了一顿。饿了三天，躲雨在桥洞下，盖着一张草席渐渐晕了过去。迷糊中她感觉身体发热、丹田里有什么在动，随后便什么都不知道了。醒来时，她在一个小房间里，被一个善良的女孩救了回来，女孩说她发烧了。蓝前第一次照镜子——镜子里竟然是自己魅魔的模样！她试着用能力回家，却发现体内并没有魅魔之力。',
    },
    {
      id: 'stream',
      no: '05',
      title: '开始直播的魅魔',
      text: '在那个女孩家住了几天，蓝前学会了很多凡间的事。告别之后，她开始学着当一个魅魔，结果发现太简单了：只要笑一笑，别人就会给钱；勾勾手指，就有人给她买东西。没多久，她就在市中心买了套豪宅，还沉迷上了电脑——毕竟天堂里的游戏要等凡间的创作者变成灵魂以后才会更新。她尤其喜欢直播，喜欢打游戏给别人看。但她不想被网上的人发现自己是魅魔，所以一直用当初救她的女孩的模样出镜。直到有一次，一个来找她打游戏的女孩私下里戳穿了她的身份——她叫 Aniya，是个不太聪明的女巫。女巫告诉她：想积攒魅魔之力，必须用真实形态直播，让别人真心实意地送上自己的珍视之物。蓝前恍然大悟：那就是用魅魔的样子，让别人心甘情愿地为她花钱！所以从今天开始，她正式以魅魔形态直播了。',
    },
  ],
  outro: '“勾勾手指就有人给我买东西，直播还能天天打游戏——这凡间，我待定了！”',
};
