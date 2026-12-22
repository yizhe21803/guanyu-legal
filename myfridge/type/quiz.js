// 冰箱人格测试：题目、文案、计分。人格名称和一句话与 App 的 PersonaCard.swift 保持一致。
(function (root) {
  const TYPES = ["hoarder", "condiments", "freezer", "fruit", "fitness", "takeout"];

  // 每个选项：main 得 2 分，side 得 1 分；food 是贴到门上的冰箱贴。
  // 每一型都恰好当 4 次 main、4 次 side，任何一型都不占便宜。
  const QUESTIONS = [
    [
      { main: "hoarder", side: "freezer", food: "cheese" },
      { main: "condiments", side: "takeout", food: "ketchup" },
      { main: "fruit", side: "fitness", food: "blueberry" },
      { main: "takeout", side: "condiments", food: "lemon" },
    ],
    [
      { main: "hoarder", side: "fruit", food: "butter" },
      { main: "fitness", side: "hoarder", food: "chicken" },
      { main: "fruit", side: "hoarder", food: "watermelon" },
      { main: "freezer", side: "takeout", food: "frozen-dumplings" },
    ],
    [
      { main: "freezer", side: "condiments", food: "frozen-peas" },
      { main: "fitness", side: "freezer", food: "beef" },
      { main: "takeout", side: "fruit", food: "ice-cream" },
      { main: "hoarder", side: "fitness", food: "ham" },
    ],
    [
      { main: "fruit", side: "takeout", food: "orange" },
      { main: "condiments", side: "freezer", food: "mayonnaise" },
      { main: "freezer", side: "hoarder", food: "broccoli" },
      { main: "takeout", side: "fitness", food: "pizza" },
    ],
    [
      { main: "hoarder", side: "condiments", food: "milk" },
      { main: "fitness", side: "fruit", food: "yogurt" },
      { main: "condiments", side: "hoarder", food: "jam" },
      { main: "freezer", side: "takeout", food: "tofu" },
    ],
    [
      { main: "condiments", side: "freezer", food: "soy-sauce" },
      { main: "fruit", side: "fitness", food: "strawberry" },
      { main: "fitness", side: "fruit", food: "egg" },
      { main: "takeout", side: "condiments", food: "cola" },
    ],
  ];

  function score(answers) {
    const points = Object.fromEntries(TYPES.map((t) => [t, 0]));
    const last = Object.fromEntries(TYPES.map((t) => [t, -1]));
    answers.forEach((choice, index) => {
      const option = QUESTIONS[index][choice];
      points[option.main] += 2;
      points[option.side] += 1;
      last[option.main] = index;
    });
    // 同分时，取最近一次主动选到的那一型。
    return TYPES.slice().sort((a, b) => points[b] - points[a] || last[b] - last[a])[0];
  }

  const MATE = { hoarder: "takeout", takeout: "hoarder", condiments: "freezer", freezer: "condiments", fruit: "fitness", fitness: "fruit" };

  const COPY = {
    "zh-Hans": {
      htmlLang: "zh-Hans", pageTitle: "你家冰箱是哪一型？",
      heading: "你家冰箱\n是哪一型？", intro: "6 道题，不用起身去看", start: "开始测",
      invited: (name) => `你的朋友是「${name}」，轮到你了`,
      ready: "答完了，\n拉开门看看", pull: "拉开冰箱门", back: "上一题",
      mine: "我的冰箱人格", match: "最合拍的冰箱", friend: "你和朋友",
      save: "保存结果图", send: "发给朋友测", again: "再测一次",
      holdToSave: "长按图片，保存到相册", imageReady: "你的结果图", shareImage: "分享图片", download: "下载图片", close: "关闭",
      copied: "链接已复制，发给朋友吧", copyPrompt: "复制这个链接发给朋友", failed: "图片没生成出来，请再试一次",
      shareText: (name) => `我家冰箱是「${name}」，你家呢？`,
      appName: "冰箱保鲜管家", appPitch: "真的冰箱，也可以装进手机。每样东西哪天到期，它替你记着。",
      appButton: "在 App Store 查看", appNote: "免费下载，适用于 iPhone", appChina: "暂未在中国大陆 App Store 上架",
      cardScan: "扫码测你家冰箱",
      questions: [
        ["半夜饿了，打开冰箱，第一眼看到的是？", ["东西太满，得先挪开两样", "一整排酱，没东西可蘸", "洗好的水果，亮晶晶的", "半个柠檬，和冰箱的灯"]],
        ["走进超市，最先进购物车的是？", ["打折的，先买了再说", "鸡胸肉，今天补货", "当季水果，闻一下就走不动", "速冻饺子，反正放不坏"]],
        ["冷冻室最里面的那包东西是？", ["不知道，也不敢问", "分好份的肉，贴着日期", "冰淇淋，只有冰淇淋", "塞太满了，看不到最里面"]],
        ["朋友突然来家里，你能端出？", ["一大盘切好的水果", "三种蘸酱，主食请自带", "冻了很久的菜，化一下就行", "外卖，现在就点"]],
        ["有一盒牛奶明天到期，你会？", ["旁边那盒后天到期，排队喝", "不可能，蛋白质活不到那天", "牛奶没有，果酱倒是有三瓶", "先冻起来，以后再说"]],
        ["冰箱里只能留一样，你选？", ["酱油，有它就有味道", "草莓，看着就开心", "鸡蛋，怎么做都行", "冰可乐，别的都能点"]],
      ],
      types: {
        hoarder: { title: "囤货焦虑型", line: "每层都塞满，永远有一样快到期", body: "超市打折是你的心跳时刻。冰箱是满的，心里就是踏实的。只是最里面那盒酸奶，等你很久了。", mate: "你负责囤，TA 负责吃，一样都不浪费。", brings: "一整层存货" },
        condiments: { title: "只剩调料型", line: "门架满满当当，里面空空荡荡", body: "你有六种酱，和零样能蘸的东西。你不是不做饭，你只是一直在为那顿饭做准备。", mate: "TA 冻了一年的饺子，终于等到了你的蘸料。", brings: "六种酱" },
        freezer: { title: "冷冻室考古型", line: "饺子是去年冬至包的", body: "你相信冷冻等于永恒。最底下那包没有标签，全家没有人敢问，也没有人敢扔。", mate: "你出饺子，TA 出蘸料，今晚就能开饭。", brings: "去年的饺子" },
        fruit: { title: "水果自由型", line: "一打开，全是颜色", body: "别人开冰箱找吃的，你开冰箱看风景。草莓要洗好，西瓜要切块，日子得有点颜色。", mate: "TA 管蛋白质，你管维生素，营养师都没话说。", brings: "一大盘水果" },
        fitness: { title: "健身餐型", line: "鸡胸肉三盒起步", body: "你的冰箱像一张训练计划表。肉按份分好，鸡蛋按打算，奶油蛋糕请绕行。", mate: "你管蛋白质，TA 管维生素，营养师都没话说。", brings: "三盒鸡胸肉" },
        takeout: { title: "外卖党型", line: "只有可乐和一个柠檬", body: "冰箱对你来说，是一个带灯的可乐柜。厨房特别干净，因为里面什么都没有发生过。", mate: "TA 囤得太多，你刚好什么都没有。", brings: "两瓶可乐" },
      },
      same: "你们是同一型。两台冰箱，同一个毛病。",
      pair: (friend, mine, theirs) => `朋友是「${friend}」。你带${mine}，TA 带${theirs}，今晚能凑一桌。`,
    },
    "zh-Hant": {
      htmlLang: "zh-Hant", pageTitle: "你家冰箱是哪一型？",
      heading: "你家冰箱\n是哪一型？", intro: "6 道題，不用起身去看", start: "開始測",
      invited: (name) => `你的朋友是「${name}」，換你了`,
      ready: "答完了，\n拉開門看看", pull: "拉開冰箱門", back: "上一題",
      mine: "我的冰箱人格", match: "最合拍的冰箱", friend: "你和朋友",
      save: "儲存結果圖", send: "傳給朋友測", again: "再測一次",
      holdToSave: "長按圖片，儲存到相簿", imageReady: "你的結果圖", shareImage: "分享圖片", download: "下載圖片", close: "關閉",
      copied: "連結已複製，傳給朋友吧", copyPrompt: "複製這個連結傳給朋友", failed: "圖片沒有產生成功，請再試一次",
      shareText: (name) => `我家冰箱是「${name}」，你家呢？`,
      appName: "冰箱保鮮管家", appPitch: "真的冰箱，也可以裝進手機。每樣東西哪天到期，它幫你記著。",
      appButton: "在 App Store 查看", appNote: "免費下載，適用於 iPhone", appChina: "暫未在中國大陸 App Store 上架",
      cardScan: "掃碼測你家冰箱",
      questions: [
        ["半夜餓了，打開冰箱，第一眼看到的是？", ["東西太滿，得先挪開兩樣", "一整排醬，沒東西可沾", "洗好的水果，亮晶晶的", "半顆檸檬，和冰箱的燈"]],
        ["走進超市，最先進購物車的是？", ["特價的，先買了再說", "雞胸肉，今天補貨", "當季水果，聞一下就走不動", "冷凍水餃，反正放不壞"]],
        ["冷凍庫最裡面的那包東西是？", ["不知道，也不敢問", "分好份的肉，貼著日期", "冰淇淋，只有冰淇淋", "塞太滿了，看不到最裡面"]],
        ["朋友突然來家裡，你能端出？", ["一大盤切好的水果", "三種沾醬，主食請自備", "冰了很久的菜，退冰就行", "外送，現在就點"]],
        ["有一盒牛奶明天到期，你會？", ["旁邊那盒後天到期，排隊喝", "不可能，蛋白質活不到那天", "牛奶沒有，果醬倒是有三瓶", "先冰冷凍，以後再說"]],
        ["冰箱裡只能留一樣，你選？", ["醬油，有它就有味道", "草莓，看著就開心", "雞蛋，怎麼做都行", "冰可樂，別的都能點"]],
      ],
      types: {
        hoarder: { title: "囤貨焦慮型", line: "每層都塞滿，永遠有一樣快到期", body: "超市特價是你的心跳時刻。冰箱是滿的，心裡就是踏實的。只是最裡面那盒優格，等你很久了。", mate: "你負責囤，TA 負責吃，一樣都不浪費。", brings: "一整層存貨" },
        condiments: { title: "只剩調料型", line: "門架滿滿當當，裡面空空蕩蕩", body: "你有六種醬，和零樣能沾的東西。你不是不做飯，你只是一直在為那頓飯做準備。", mate: "TA 冰了一年的餃子，終於等到了你的沾醬。", brings: "六種醬" },
        freezer: { title: "冷凍室考古型", line: "餃子是去年冬至包的", body: "你相信冷凍等於永恆。最底下那包沒有標籤，全家沒有人敢問，也沒有人敢丟。", mate: "你出餃子，TA 出沾醬，今晚就能開飯。", brings: "去年的餃子" },
        fruit: { title: "水果自由型", line: "一打開，全是顏色", body: "別人開冰箱找吃的，你開冰箱看風景。草莓要洗好，西瓜要切塊，日子得有點顏色。", mate: "TA 管蛋白質，你管維生素，營養師都沒話說。", brings: "一大盤水果" },
        fitness: { title: "健身餐型", line: "雞胸肉三盒起步", body: "你的冰箱像一張訓練計畫表。肉按份分好，雞蛋按打算，奶油蛋糕請繞行。", mate: "你管蛋白質，TA 管維生素，營養師都沒話說。", brings: "三盒雞胸肉" },
        takeout: { title: "外賣黨型", line: "只有可樂和一顆檸檬", body: "冰箱對你來說，是一個帶燈的可樂櫃。廚房特別乾淨，因為裡面什麼都沒有發生過。", mate: "TA 囤得太多，你剛好什麼都沒有。", brings: "兩瓶可樂" },
      },
      same: "你們是同一型。兩台冰箱，同一個毛病。",
      pair: (friend, mine, theirs) => `朋友是「${friend}」。你帶${mine}，TA 帶${theirs}，今晚能湊一桌。`,
    },
    en: {
      htmlLang: "en", pageTitle: "What type is your fridge?",
      heading: "What type is\nyour fridge?", intro: "6 questions. No peeking needed.", start: "Start",
      invited: (name) => `Your friend got “${name}”. Your turn.`,
      ready: "All done.\nOpen it up.", pull: "Open the fridge", back: "Back",
      mine: "My fridge type", match: "Best fridge match", friend: "You and your friend",
      save: "Save my result", send: "Send to a friend", again: "Take it again",
      holdToSave: "Press and hold the image to save it", imageReady: "Your result", shareImage: "Share image", download: "Download image", close: "Close",
      copied: "Link copied. Send it to a friend.", copyPrompt: "Copy this link and send it to a friend", failed: "The image didn’t come out. Please try again.",
      shareText: (name) => `My fridge type is “${name}”. What’s yours?`,
      appName: "My Fridge", appPitch: "Put your real fridge on your phone. It remembers when everything expires.",
      appButton: "View on the App Store", appNote: "Free download for iPhone", appChina: "Not available on the App Store in mainland China",
      cardScan: "Scan to find yours",
      questions: [
        ["It’s midnight and you’re hungry. You open the fridge and see…", ["So much stuff I have to move two things first", "A row of sauces, nothing to dip", "Washed fruit, practically glowing", "Half a lemon and the light"]],
        ["What goes in your cart first?", ["Whatever’s on sale", "Chicken breast. It’s restock day", "Fruit in season. I smelled it", "Frozen dumplings. They keep"]],
        ["What’s at the very back of your freezer?", ["No idea. Afraid to ask", "Portioned meat, dated", "Ice cream. Only ice cream", "Can’t see that far, it’s too full"]],
        ["A friend drops by. What can you serve?", ["A big plate of cut fruit", "Three dips. Bring your own chips", "Something frozen ages ago, once it thaws", "Delivery. Ordering now"]],
        ["Your milk expires tomorrow. What now?", ["Drink up. The next one expires a day later", "Not here. Protein never lasts that long", "What milk? I have three jars of jam", "Freeze it. Deal with it later"]],
        ["You can keep only one thing in your fridge.", ["Soy sauce. It fixes everything", "Strawberries. They make me happy", "Eggs. They work with anything", "Cold cola. I’ll order the rest"]],
      ],
      types: {
        hoarder: { title: "The Hoarder", line: "Every shelf is packed, and something is always about to expire", body: "A sale sign makes your heart race. A full fridge means a calm mind. But the yogurt at the very back has been waiting for you a long time.", mate: "You stock it, they eat it. Nothing goes to waste.", brings: "a whole shelf of supplies" },
        condiments: { title: "Condiments Only", line: "The door racks are full, the shelves are empty", body: "You own six sauces and nothing to put them on. It’s not that you don’t cook. You’ve just been getting ready to for a while.", mate: "Their year-old dumplings have finally met your sauce.", brings: "six sauces" },
        freezer: { title: "Freezer Archaeologist", line: "The dumplings date back to last winter", body: "You believe frozen means forever. The bag at the bottom has no label. Nobody dares to ask, and nobody dares to toss it.", mate: "You bring the dumplings, they bring the sauce. Dinner is served.", brings: "last year’s dumplings" },
        fruit: { title: "Fruit Freedom", line: "Open the door and it’s all color", body: "Other people open the fridge to find food. You open it for the view. Strawberries washed, watermelon sliced, life in color.", mate: "They handle the protein, you handle the vitamins.", brings: "a big plate of fruit" },
        fitness: { title: "Meal Prepper", line: "Chicken breast, three packs minimum", body: "Your fridge reads like a training plan. Meat in portions, eggs by the dozen, and cake is asked to use another door.", mate: "You handle the protein, they handle the vitamins.", brings: "three packs of chicken" },
        takeout: { title: "Takeout Life", line: "Just a cola and one lemon", body: "To you, a fridge is a cola cabinet with a light in it. The kitchen is spotless, because nothing has ever happened there.", mate: "They bought too much. You have nothing at all. Perfect.", brings: "two colas" },
      },
      same: "You’re the same type. Two fridges, one problem.",
      pair: (friend, mine, theirs) => `Your friend is “${friend}”. You bring ${mine}, they bring ${theirs}. That’s dinner, sort of.`,
    },
  };

  const api = { TYPES, QUESTIONS, MATE, COPY, score };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.FridgeQuiz = api;
})(typeof window === "undefined" ? globalThis : window);
