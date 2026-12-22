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
    ja: {
      htmlLang: "ja", pageTitle: "あなたの冷蔵庫は何タイプ？",
      heading: "あなたの冷蔵庫は\n何タイプ？", intro: "全6問。見に行かなくて大丈夫", start: "はじめる",
      invited: (name) => `友だちは「${name}」でした。次はあなたの番`,
      ready: "回答完了。\n開けてみよう", pull: "冷蔵庫を開ける", back: "前の質問",
      mine: "わたしの冷蔵庫タイプ", match: "相性のいい冷蔵庫", friend: "あなたと友だち",
      save: "結果の画像を保存", send: "友だちに送る", again: "もう一度",
      holdToSave: "画像を長押しして保存できます", imageReady: "あなたの結果", shareImage: "画像をシェア", download: "画像をダウンロード", close: "閉じる",
      copied: "リンクをコピーしました", copyPrompt: "このリンクをコピーして送ってください", failed: "画像を作成できませんでした。もう一度お試しください",
      shareText: (name) => `うちの冷蔵庫は「${name}」でした。あなたは？`,
      appName: "My Fridge", appPitch: "本物の冷蔵庫も、スマホの中へ。どれがいつ期限かを覚えておきます。",
      appButton: "App Store で見る", appNote: "無料ダウンロード・iPhone 対応", appChina: "中国本土の App Store では配信していません",
      cardScan: "あなたの冷蔵庫も診断",
      questions: [
        ["夜中にお腹がすいて冷蔵庫を開けると？", ["いっぱいで、まず2つどかす", "ソースばかりで、つける物がない", "洗った果物がつやつや", "レモン半分と、庫内灯"]],
        ["スーパーで最初にカゴに入れるのは？", ["特売品。とりあえず買う", "鶏むね肉。今日は補充の日", "旬の果物。香りに負けた", "冷凍餃子。どうせ日持ちする"]],
        ["冷凍室のいちばん奥にあるのは？", ["わからない。聞くのも怖い", "小分けの肉。日付つき", "アイス。アイスだけ", "詰めすぎて奥が見えない"]],
        ["急に友だちが来た。出せるのは？", ["カットフルーツ大盛り", "ディップ3種。主食は持参で", "昔凍らせた野菜。解凍すれば", "デリバリー。今頼む"]],
        ["明日期限の牛乳がある。どうする？", ["飲む。次の1本はあさって期限", "ありえない。たんぱく質は残らない", "牛乳はない。ジャムなら3瓶", "とりあえず凍らせる"]],
        ["冷蔵庫に1つだけ残すなら？", ["しょうゆ。何でも味が決まる", "いちご。見るだけで幸せ", "たまご。どう料理してもいい", "冷えたコーラ。あとは頼む"]],
      ],
      types: {
        hoarder: { title: "買いだめ不安型", line: "どの段もぎっしり、いつも何かが期限間近", body: "特売の札を見ると胸が高鳴る。冷蔵庫が満タンなら心も安心。ただ、いちばん奥のヨーグルトがずっと待っています。", mate: "あなたが買って、相手が食べる。何もムダになりません。", brings: "棚一段分の備蓄" },
        condiments: { title: "調味料だけ型", line: "ドアポケットはぎっしり、中はがらがら", body: "ソースは6種類、つける物はゼロ。料理をしないのではなく、ずっと準備中なだけ。", mate: "相手が1年凍らせた餃子に、ついにタレが届きました。", brings: "6種類のソース" },
        freezer: { title: "冷凍室の考古学者型", line: "餃子は去年の冬に包んだもの", body: "凍らせれば永遠だと信じている。いちばん下の袋にはラベルがなく、誰も聞けず、誰も捨てられません。", mate: "あなたが餃子、相手がタレ。今夜はもう食べられます。", brings: "去年の餃子" },
        fruit: { title: "フルーツ天国型", line: "開けたら一面カラフル", body: "みんなは食べ物を探すために、あなたは眺めるために開ける。いちごは洗って、すいかは切って、毎日に色を。", mate: "相手がたんぱく質、あなたがビタミン。栄養士も納得です。", brings: "果物の盛り合わせ" },
        fitness: { title: "筋トレ飯型", line: "鶏むね肉は3パックから", body: "冷蔵庫がまるでトレーニング表。肉は小分け、たまごは大量、ケーキは別の入り口へどうぞ。", mate: "あなたがたんぱく質、相手がビタミン。栄養士も納得です。", brings: "鶏むね肉3パック" },
        takeout: { title: "デリバリー派型", line: "コーラとレモンがひとつだけ", body: "あなたにとって冷蔵庫は、明かりのつくコーラ棚。キッチンがきれいなのは、何も起きたことがないから。", mate: "相手は買いすぎ、あなたは空っぽ。ちょうどいい。", brings: "コーラ2本" },
      },
      same: "ふたりは同じタイプ。冷蔵庫は2台、くせは1つ。",
      pair: (friend, mine, theirs) => `友だちは「${friend}」。あなたは${mine}、相手は${theirs}。今夜はなんとか一食に。`,
    },
    ko: {
      htmlLang: "ko", pageTitle: "우리 집 냉장고는 어떤 유형?",
      heading: "우리 집 냉장고는\n어떤 유형?", intro: "질문 6개. 가서 볼 필요 없어요", start: "시작하기",
      invited: (name) => `친구는 「${name}」이에요. 이제 당신 차례예요`,
      ready: "다 골랐어요.\n문을 열어 볼까요?", pull: "냉장고 열기", back: "이전 질문",
      mine: "나의 냉장고 유형", match: "가장 잘 맞는 냉장고", friend: "나와 친구",
      save: "결과 이미지 저장", send: "친구에게 보내기", again: "다시 하기",
      holdToSave: "이미지를 길게 눌러 저장하세요", imageReady: "나의 결과", shareImage: "이미지 공유", download: "이미지 다운로드", close: "닫기",
      copied: "링크를 복사했어요", copyPrompt: "이 링크를 복사해 친구에게 보내세요", failed: "이미지를 만들지 못했어요. 다시 시도해 주세요",
      shareText: (name) => `우리 집 냉장고는 「${name}」이래요. 너희 집은?`,
      appName: "My Fridge", appPitch: "진짜 냉장고도 휴대폰에 담아 보세요. 무엇이 언제까지인지 기억해 줘요.",
      appButton: "App Store에서 보기", appNote: "무료 다운로드 · iPhone 전용", appChina: "중국 본토 App Store에서는 제공되지 않아요",
      cardScan: "스캔해서 나도 해 보기",
      questions: [
        ["한밤중에 배고파서 냉장고를 열면?", ["꽉 차서 두 개는 꺼내야 해요", "소스만 한 줄, 찍을 게 없어요", "씻어 둔 과일이 반짝반짝", "레몬 반쪽과 냉장고 불빛"]],
        ["마트에서 가장 먼저 담는 것은?", ["세일 상품. 일단 사고 봐요", "닭가슴살. 오늘은 채우는 날", "제철 과일. 향기에 졌어요", "냉동 만두. 오래 가니까요"]],
        ["냉동실 맨 안쪽에 있는 것은?", ["몰라요. 묻기도 무서워요", "소분한 고기. 날짜도 적었어요", "아이스크림. 그것뿐이에요", "너무 꽉 차서 안 보여요"]],
        ["친구가 갑자기 왔어요. 내놓을 것은?", ["예쁘게 자른 과일 한 접시", "소스 세 가지. 밥은 각자", "오래전에 얼린 채소. 녹이면 돼요", "배달. 지금 시킬게요"]],
        ["내일까지인 우유가 있다면?", ["마셔요. 다음 우유는 모레까지", "그럴 리가. 단백질은 안 남아요", "우유는 없고 잼은 세 병 있어요", "일단 얼리고 나중에 생각해요"]],
        ["냉장고에 딱 하나만 남긴다면?", ["간장. 이것만 있으면 맛이 나요", "딸기. 보기만 해도 좋아요", "달걀. 뭘 해도 맛있어요", "시원한 콜라. 나머지는 배달"]],
      ],
      types: {
        hoarder: { title: "쟁여두기 불안형", line: "칸마다 꽉 차 있고, 늘 하나는 곧 기한이 끝나요", body: "세일 표시만 보면 심장이 뛰어요. 냉장고가 차 있어야 마음이 편하죠. 다만 맨 안쪽 요거트가 오래 기다리고 있어요.", mate: "당신은 쟁이고, 상대는 먹고. 버릴 게 없어요.", brings: "한 칸 가득한 비축품" },
        condiments: { title: "양념만 남은 형", line: "문 선반은 꽉 찼는데 안은 텅 비었어요", body: "소스는 여섯 가지, 찍어 먹을 건 없어요. 요리를 안 하는 게 아니라 계속 준비 중일 뿐이에요.", mate: "상대가 1년 얼린 만두가 드디어 당신의 소스를 만났어요.", brings: "소스 여섯 가지" },
        freezer: { title: "냉동실 고고학자형", line: "만두는 작년 겨울에 빚은 거예요", body: "얼리면 영원하다고 믿어요. 맨 아래 봉지에는 이름표가 없고, 아무도 묻지 못하고 버리지도 못해요.", mate: "당신은 만두, 상대는 소스. 오늘 저녁 해결이에요.", brings: "작년에 빚은 만두" },
        fruit: { title: "과일 부자형", line: "열면 온통 알록달록해요", body: "남들은 먹을 걸 찾으려고, 당신은 구경하려고 열어요. 딸기는 씻고 수박은 자르고, 하루에 색을 더해요.", mate: "상대는 단백질, 당신은 비타민. 영양사도 할 말이 없어요.", brings: "과일 한 접시" },
        fitness: { title: "식단 관리형", line: "닭가슴살은 기본 세 팩", body: "냉장고가 운동 계획표 같아요. 고기는 소분하고 달걀은 판으로 사고, 케이크는 돌아가 주세요.", mate: "당신은 단백질, 상대는 비타민. 영양사도 할 말이 없어요.", brings: "닭가슴살 세 팩" },
        takeout: { title: "배달파형", line: "콜라 하나랑 레몬 하나뿐", body: "당신에게 냉장고는 불 켜지는 콜라 진열장이에요. 주방이 깨끗한 건 아무 일도 없었기 때문이죠.", mate: "상대는 너무 많이 샀고, 당신은 아무것도 없어요. 딱이네요.", brings: "콜라 두 병" },
      },
      same: "두 사람은 같은 유형이에요. 냉장고는 두 대, 버릇은 하나.",
      pair: (friend, mine, theirs) => `친구는 「${friend}」이에요. 나는 ${mine}, 친구는 ${theirs}. 오늘 저녁은 어떻게든 돼요.`,
    },
  };

  const api = { TYPES, QUESTIONS, MATE, COPY, score };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.FridgeQuiz = api;
})(typeof window === "undefined" ? globalThis : window);
