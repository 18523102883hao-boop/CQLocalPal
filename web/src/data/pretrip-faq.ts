const immigration = 'https://en.nia.gov.cn/n147418/n147468/c187308/content.html';

export const pretripFaq = [
  { question: 'Do I need a visa for China?', answer: 'Check the rules for your passport, trip purpose and travel dates before buying flights. Ask the Chinese embassy or consulate if your route is unclear.', href: immigration },
  { question: 'Can I use the 240-hour visa-free transit policy?', answer: 'Eligibility depends on your passport, ports and onward trip to a third country or region. Send us your proposed route for trip planning, and check eligibility and permitted areas with immigration before you travel.', href: 'https://en.nia.gov.cn/n147428/n147498/n147795/n198617/c199016/content.html' },
  { question: 'Which SIM or eSIM should I get?', answer: 'Check whether your phone is unlocked and eSIM-capable. Compare roaming, travel eSIMs and local SIMs based on whether you need a Chinese number or only data.' },
  { question: 'How do I set up Alipay?', answer: 'Install it before departure, add an eligible card, and follow the app’s verification prompts. Keep a backup payment method for arrival.' },
  { question: 'Should I carry cash?', answer: 'Keep some small CNY notes as a backup for your first day. Carry your card and a mobile payment option as well.' },
  { question: 'How do I take a taxi without speaking Chinese?', answer: 'Save your hotel name and street address in Chinese. Show it to the driver or paste it into your ride app, and match the plate before boarding.' },
  { question: 'How else can I get around?', answer: 'Combine Chongqing Rail Transit and taxis. Check station exits and street levels together. We can help you compare with a private transfer.' },
  { question: 'Should I visit Wulong or Dazu?', answer: 'Pick Wulong for limestone scenery and outdoor walking. Pick Dazu for Buddhist sculpture and history. Both take travel time outside central Chongqing.' },
  { question: 'Where should I stay and what does it cost?', answer: 'Consider Jiefangbei for sightseeing or a hotel near a convenient rail station. Compare walkability from the actual entrance. Partner hotel options start from CNY 280, with date-specific rates confirmed in writing.' },
  { question: 'Can I visit Chongqing with a child aged one to three?', answer: 'Plan around naps, choose a hotel with easy street access and ask ahead about a car seat. A carrier can be handy on stair-heavy routes.' },
  { question: 'How can I plan meals if I have a sensitive stomach?', answer: 'Start with mild dishes, ask about ingredients, and carry a Chinese translation of dietary needs or allergies. If you feel unwell, seek local medical care when needed.' },
  { question: 'Will I have to walk a lot?', answer: 'Some short-looking routes include steep ramps, stairs and changes in street level. Tell us your preferred walking pace or step limit and we can suggest alternatives.' },
  { question: 'What do locals eat besides hotpot?', answer: 'Try Chongqing noodles, wontons, tofu pudding or a neighbourhood breakfast stall. Ask for no chilli if you prefer mild food.' },
  { question: 'Where can I watch a drone show?', answer: 'Ask us about riverside viewpoints around the confluence for your dates. Check the event organiser’s current plan, weather updates and crowd controls before heading out.' },
];

const zhFaqCopy = [
  ['去中国需要签证吗？', '购票前按护照、访华目的和日期核对政策。路线有疑问时，可向中国使领馆咨询。'],
  ['我可以用 240 小时过境免签吗？', '资格取决于护照、口岸和前往第三国或地区的后续行程。可发来路线咨询，并于出发前向移民管理部门核对资格及活动区域。'],
  ['怎么选 SIM 或 eSIM？', '先确认手机是否解锁及支持 eSIM，再按是否需要中国号码或只需流量，比较漫游、旅行 eSIM 和本地 SIM。'],
  ['怎么开通支付宝？', '出发前安装，绑定符合条件的卡，按应用提示验证，并为抵达当天准备备用支付方式。'],
  ['要带现金吗？', '可带一些小面额人民币作为抵达首日的备用，再准备银行卡和移动支付。'],
  ['不会中文怎么打车？', '保存酒店中文名和地址，展示给司机或粘贴到叫车应用，上车前核对车牌。'],
  ['市区还有哪些交通方式？', '可搭配轨道交通和出租车。注意车站出口对应的地面楼层，也可咨询包车接送。'],
  ['武隆和大足怎么选？', '武隆适合喜欢喀斯特地貌与户外步行的人，大足适合对佛教石刻和历史感兴趣的人。两个地方都需要预留市区往返时间。'],
  ['住哪里，大概多少钱？', '可选解放碑或轨道站附近，比较实际酒店入口的步行条件。合作酒店人民币 280 元起，具体日期价格以书面报价为准。'],
  ['带 1–3 岁孩子适合游重庆吗？', '按午睡安排节奏，选出入口便利的酒店，提前咨询儿童安全座椅。台阶较多的路线可考虑背带。'],
  ['肠胃敏感怎么安排饮食？', '从清淡餐食开始，提前确认食材，准备中文的忌口或过敏说明。不适时可在当地寻求医疗帮助。'],
  ['重庆要走很多路吗？', '一些看起来很短的路线也可能有陡坡、台阶及楼层落差。告诉我们你能接受的步行强度，可一起选择其他路线。'],
  ['重庆人除了火锅还吃什么？', '可以试重庆小面、抄手、豆花或街坊早餐。怕辣可提前说不要辣椒。'],
  ['哪里适合看无人机表演？', '可咨询出行日期的两江交汇一带观景点。出发前确认主办方最新安排、天气及人流管控。'],
];

export const pretripFaqZh = pretripFaq.map(({ href }, index) => {
  const [question, answer] = zhFaqCopy[index];
  return { question, answer, href };
});
