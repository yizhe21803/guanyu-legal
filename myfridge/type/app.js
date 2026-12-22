(function () {
  "use strict";
  const { TYPES, QUESTIONS, MATE, COPY, score } = window.FridgeQuiz;

  // ---- 上线前可填的两项。留空时页面不发送任何统计请求。----
  const CONFIG = {
    page: "https://yizhe21803.github.io/guanyu-legal/myfridge/type/",
    appStore: "https://apps.apple.com/app/id6841943047",
    goatcounter: "",   // GoatCounter 站点代号，例如 "myfridge"
    appleProvider: "", // App Store Connect 活动链接里的 pt 数字
  };

  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const friend = TYPES.includes(params.get("from")) ? params.get("from") : null;
  const source = (params.get("s") || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 20);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(pointer: coarse)").matches;
  const wait = (ms) => new Promise((done) => setTimeout(done, calm ? 0 : ms));

  const door = $("door"), scene = $("scene"), sheet = $("sheet");
  let lang = pickLanguage(), text = COPY[lang];
  let answers = [], type = null, busy = false, cardURL = null, cardFile = null;

  // ---- 语言与地区 ----
  function pickLanguage() {
    let saved = null;
    try { saved = localStorage.getItem("fridge-type-lang"); } catch {}
    for (const tag of [params.get("lang"), saved, ...(navigator.languages || [navigator.language])]) {
      if (!tag) continue;
      if (COPY[tag]) return tag;
      if (/^zh/i.test(tag)) return /hant|tw|hk|mo/i.test(tag) ? "zh-Hant" : "zh-Hans";
      const short = tag.slice(0, 2).toLowerCase();
      if (COPY[short]) return short;
    }
    return "en";
  }
  const inMainland = (() => {
    try { return /^(Asia\/(Shanghai|Urumqi|Chongqing|Harbin|Kashgar)|PRC)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); }
    catch { return false; }
  })();

  // ---- 统计 ----
  function track(event) {
    if (!CONFIG.goatcounter) return;
    const query = new URLSearchParams({ p: `type-${event}`, e: "true", t: source || "direct", rnd: Math.random().toString(36).slice(2, 8) });
    new Image().src = `https://${CONFIG.goatcounter}.goatcounter.com/count?${query}`;
  }

  function appLink() {
    if (!CONFIG.appleProvider) return CONFIG.appStore;
    const query = new URLSearchParams({ pt: CONFIG.appleProvider, ct: `type${source ? "-" + source : ""}`, mt: "8" });
    return `${CONFIG.appStore}?${query}`;
  }

  // ---- 冰箱贴 ----
  const START = [["strawberry", 66, 45, 10, 84], ["cola", 24, 58, -9, 104], ["egg", 78, 62, 12, 70], ["frozen-dumplings", 50, 72, -6, 86], ["ketchup", 86, 27, 9, 84]];
  const QUIZ = [[53, 8, -8], [71, 6.5, 9], [88, 9.5, -6], [56, 19, 7], [74, 18, -9], [90, 20.5, 8]];
  const READY = [[64, 13, -8], [28, 20, 9], [82, 27, -6], [26, 60, 7], [60, 55, -9], [84, 66, 8]];

  function magnet(food, [x, y, r], size) {
    const image = new Image();
    image.src = `img/magnet/${food}.webp`;
    image.alt = "";
    place(image, [x, y, r], size);
    return image;
  }
  function place(image, [x, y, r], size) {
    for (const [key, value] of Object.entries({ x, y, r, size })) image.style.setProperty(`--${key}`, value);
  }
  const answerFoods = () => answers.map((choice, index) => QUESTIONS[index][choice].food);

  // ---- 步骤 ----
  function setText() {
    text = COPY[lang];
    document.documentElement.lang = text.htmlLang;
    document.title = text.pageTitle;
    $("heading").textContent = text.heading;
    $("intro").textContent = text.intro;
    $("start").textContent = text.start;
    $("back").textContent = text.back;
    $("ready").textContent = text.ready;
    $("pull").textContent = text.pull;
    $("invite").hidden = !friend;
    if (friend) $("invite").textContent = text.invited(text.types[friend].title);
    document.querySelectorAll("#langs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }

  function step(name) {
    door.dataset.step = name;
    $("start-panel").hidden = name !== "start";
    $("quiz-panel").hidden = name !== "quiz";
    $("ready-panel").hidden = name !== "ready";
  }

  function showStart() {
    answers = [];
    type = null;
    document.documentElement.classList.remove("done");
    document.documentElement.style.cssText = "";
    document.body.classList.add("shut");
    $("stage").hidden = false;
    $("result").hidden = true;
    door.classList.remove("open");
    $("magnets").replaceChildren(...START.filter(([food]) => !(friend && food === "frozen-dumplings")).map(([food, x, y, r, size]) => magnet(food, [x, y, r], size)));
    step("start");
    scrollTo(0, 0);
  }

  function showQuestion(focus = true) {
    const index = answers.length;
    const [question, options] = text.questions[index];
    step("quiz");
    $("count").textContent = `${index + 1} / ${QUESTIONS.length}`;
    $("question").textContent = question;
    const notes = $("notes");
    notes.classList.remove("done");
    notes.replaceChildren(...options.map((label, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "note-option";
      button.style.setProperty("--i", i);
      const image = new Image();
      image.src = `img/magnet/${QUESTIONS[index][i].food}.webp`;
      image.alt = "";
      button.append(image, phrases(label));
      button.addEventListener("click", () => choose(i, button));
      return button;
    }));
    if (focus) $("question").focus({ preventScroll: true });
    (QUESTIONS[index + 1] || []).forEach((o) => { new Image().src = `img/magnet/${o.food}.webp`; });
  }

  /** 中文只在逗号后换行，避免把词切开。 */
  function phrases(label) {
    const box = document.createElement("span");
    box.append(...label.split(/(?<=[，。])/).map((part) => {
      const piece = document.createElement("span");
      piece.className = "phrase";
      piece.textContent = part;
      return piece;
    }));
    return box;
  }

  async function choose(i, button) {
    if (busy) return;
    busy = true;
    const index = answers.length;
    answers.push(i);
    // 便签上的冰箱贴飞到门的上方
    const from = button.querySelector("img").getBoundingClientRect(), box = door.getBoundingClientRect();
    const flying = magnet(QUESTIONS[index][i].food, [
      ((from.left + from.width / 2 - box.left) / box.width) * 100,
      ((from.top + from.height / 2 - box.top) / box.height) * 100, 0], from.width);
    $("magnets").append(flying);
    button.classList.add("picked");
    $("notes").classList.add("done");
    flying.getBoundingClientRect();
    place(flying, QUIZ[index], 58);
    await wait(480);
    busy = false;
    if (answers.length < QUESTIONS.length) showQuestion();
    else showReady();
  }

  function showReady() {
    type = score(answers);
    step("ready");
    [...$("magnets").children].forEach((image, i) => place(image, READY[i], 82));
    $("ready").focus({ preventScroll: true });
    loadScene(type).catch(() => {});
  }

  function goBack() {
    if (busy) return;
    if (!answers.length) return showStart();
    answers.pop();
    $("magnets").lastElementChild.remove();
    [...$("magnets").children].forEach((image, i) => place(image, QUIZ[i], 58));
    showQuestion();
  }

  // ---- 冰箱内部：结果页和分享图用同一份画法 ----
  const SCENE = { w: 850, h: 1240, x: 42, y: 72, iw: 527, ih: 1100 };
  const SHELVES = [248, 441, 651, 818]; // 每层食物的底线（内胆坐标）
  const RACKS = [330, 640, 960];
  // 每一型：四层、两个抽屉、门架。写法是「食材:高度」。
  const INSIDE = {
    hoarder: {
      shelves: ["yogurt:100 cheese:84 jam:112 butter:62 egg:78", "milk:172 mayonnaise:128 tofu:88 orange:92 ham:84 pickles:130", "strawberry:92 peanut-butter:128 pizza:98 mango:88 blueberry:80 milk:172", "broccoli:118 kiwi:78 watermelon:112 chicken:70 grape:104"],
      drawers: ["lettuce:112 orange:88", "broccoli:112 lemon:84"], door: ["ketchup:150 jam:104", "cola:182 soy-sauce:152 yogurt:88", "milk:178 cola:182"],
    },
    condiments: {
      shelves: ["", "egg:74", "", ""], drawers: ["", ""],
      door: ["ketchup:150 mayonnaise:122 soy-sauce:146", "pickles:134 peanut-butter:122 jam:110", "soy-sauce:166 ketchup:160 mayonnaise:128"],
    },
    freezer: {
      shelves: ["frozen-peas:104 frozen-dumplings:108", "frozen-dumplings:128 ice-cream:118 frozen-dumplings:124", "frozen-peas:122 frozen-dumplings:138 frozen-peas:118", "frozen-dumplings:122 ice-cream:112"],
      drawers: ["frozen-dumplings:116", "frozen-peas:112"], door: ["", "ice-cream:104", ""], frost: true,
    },
    fruit: {
      shelves: ["blueberry:88 lemon:92 kiwi:88", "strawberry:118 mango:112 grape:122 orange:104", "watermelon:148 orange:112 watermelon:138", "kiwi:92 strawberry:108 mango:104 blueberry:88"],
      drawers: ["orange:100 lemon:88", "grape:108 kiwi:80"], door: ["lemon:84", "orange:92", "jam:108"],
    },
    fitness: {
      shelves: ["egg:80 egg:80 egg:80 egg:80", "chicken:84 chicken:84 chicken:84", "salmon:88 beef:112 salmon:88", "broccoli:120 broccoli:124 broccoli:118"],
      drawers: ["lettuce:112", "broccoli:112"], door: ["egg:72 egg:72", "yogurt:96 yogurt:96", "milk:178"],
    },
    takeout: { shelves: ["", "cola:178", "", "lemon:88"], drawers: ["", ""], door: ["", "", ""] },
  };

  const images = {};
  // 网络不稳时自动再试两次，仍失败才算失败
  function load(path) {
    return (images[path] ||= new Promise((resolve, reject) => {
      const attempt = (left) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => {
          if (left) return setTimeout(attempt, 600 * (3 - left), left - 1);
          delete images[path]; reject(new Error(path));
        };
        image.src = `img/${path}`;
      };
      attempt(2);
    }));
  }
  const parse = (row) => row.split(" ").filter(Boolean).map((item) => { const [food, height] = item.split(":"); return { food, height: +height }; });

  async function loadScene(name) {
    const plan = INSIDE[name];
    const foods = new Set([...plan.shelves, ...plan.drawers, ...plan.door].flatMap(parse).map((i) => i.food));
    const art = {};
    await Promise.all([
      ...["interior", "shelf-fronts", "drawer-front"].map(async (n) => { art[n] = await load(`${n}.webp`); }),
      ...[...foods].map(async (n) => { art[n] = await load(`food/${n}.webp`); }),
    ]);
    return art;
  }

  /** time：开门后经过的毫秒数；食物一层层出现，门内侧最后展开。 */
  function drawScene(ctx, name, art, time = Infinity) {
    const plan = INSIDE[name], { x, y, iw, ih } = SCENE;
    let order = 0;
    const row = (items, left, right, base) => {
      const sized = items.map((item) => ({ ...item, image: art[item.food], width: (art[item.food].width / art[item.food].height) * item.height }));
      const total = sized.reduce((sum, item) => sum + item.width, 0);
      // 放得下就均匀留空，放不下就前后重叠
      const gap = (right - left - total) / (sized.length + (total < right - left ? 1 : -1));
      let cursor = left + (total < right - left ? gap : 0);
      for (const item of sized) {
        const t = Math.min(1, Math.max(0, (time - 420 - order++ * 45) / 260));
        const ease = 1 - (1 - t) ** 3;
        if (t > 0) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, t * 2);
          ctx.fillStyle = "#35415a30";
          ctx.beginPath();
          ctx.ellipse(cursor + item.width / 2, base - 1, item.width * 0.46, 6, 0, 0, 7);
          ctx.fill();
          ctx.drawImage(item.image, cursor, base - item.height - (1 - ease) * 34, item.width, item.height);
          ctx.restore();
        }
        cursor += item.width + gap;
      }
    };

    // 箱体
    ctx.save();
    ctx.shadowColor = "#3a435a40"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    ctx.fillStyle = "#f3f3f1";
    round(ctx, x - 22, y - 22, iw + 44, ih + 44, 44); ctx.fill();
    ctx.restore();
    ctx.lineWidth = 2; ctx.strokeStyle = "#c9cdd5"; round(ctx, x - 22, y - 22, iw + 44, ih + 44, 44); ctx.stroke();

    ctx.save();
    round(ctx, x, y, iw, ih, 24); ctx.clip();
    ctx.translate(x, y);
    ctx.drawImage(art.interior, 0, 0, iw, ih);
    if (plan.frost) {
      const cold = ctx.createLinearGradient(0, 0, 0, ih);
      cold.addColorStop(0, "#9cc4f066"); cold.addColorStop(1, "#cfe4fb55");
      ctx.fillStyle = cold; ctx.fillRect(0, 0, iw, ih);
    }
    plan.shelves.forEach((items, i) => row(parse(items), 52 - i * 8, iw - 52 + i * 8, SHELVES[i]));
    row(parse(plan.drawers[0]), 28, 232, 1012);
    row(parse(plan.drawers[1]), 296, 500, 1012);
    ctx.drawImage(art["shelf-fronts"], 0, 0, iw, ih);
    ctx.drawImage(art["drawer-front"], 0, 0, iw, ih);
    if (plan.frost) {
      // 层板下挂的霜
      ctx.fillStyle = "#ffffffd9";
      [262, 455, 665].forEach((top, s) => {
        ctx.beginPath(); ctx.moveTo(0, top);
        for (let i = 0; i <= 17; i++) ctx.quadraticCurveTo((i + 0.5) * 31, top + 10 + ((i * 7 + s * 5) % 6) * 5, (i + 1) * 31, top + 2);
        ctx.lineTo(iw, top); ctx.closePath(); ctx.fill();
      });
    }
    const glow = ctx.createRadialGradient(iw / 2, 20, 10, iw / 2, 20, 520);
    glow.addColorStop(0, "#fffbe08c"); glow.addColorStop(1, "#fffbe000");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, iw, ih);
    ctx.restore();

    // 打开的门：内侧和门架
    const hinge = x + iw + 24, width = 222;
    const open = Math.min(1, Math.max(0, (time - 700) / 420));
    if (!open) return;
    ctx.save();
    ctx.translate(hinge, 0);
    ctx.scale(1 - (1 - open) ** 3, 1);
    const top = y - 22, bottom = y + ih + 22, lean = 26;
    const panel = (inset) => {
      ctx.beginPath();
      ctx.moveTo(inset, top + inset);
      ctx.lineTo(width - 26 - inset, top - lean + inset);
      ctx.quadraticCurveTo(width - inset, top - lean + inset, width - inset, top - lean + 30 + inset);
      ctx.lineTo(width - inset, bottom + lean - 30 - inset);
      ctx.quadraticCurveTo(width - inset, bottom + lean - inset, width - 26 - inset, bottom + lean - inset);
      ctx.lineTo(inset, bottom - inset);
      ctx.closePath();
    };
    const face = ctx.createLinearGradient(0, 0, width, 0);
    face.addColorStop(0, "#d9dde4"); face.addColorStop(0.2, "#f1f3f6"); face.addColorStop(1, "#fbfbfa");
    panel(0); ctx.fillStyle = face; ctx.fill(); ctx.strokeStyle = "#c3c8d1"; ctx.stroke();
    panel(15); ctx.fillStyle = "#e9edf3"; ctx.fill(); ctx.strokeStyle = "#d3d8e1"; ctx.stroke();
    plan.door.forEach((items, i) => {
      const base = y + RACKS[i];
      ctx.fillStyle = "#ccd4df"; ctx.fillRect(16, base - 2, width - 32, 12);
      row(parse(items), 20, width - 20, base);
      ctx.fillStyle = "#e4edf88f"; ctx.fillRect(14, base - 46, width - 28, 56);
      ctx.drawImage(art["shelf-fronts"], 60, 247, 400, 14, 12, base - 50, width - 24, 9);
      ctx.fillStyle = "#b9c2cf"; ctx.fillRect(14, base + 8, width - 28, 3);
    });
    ctx.restore();
  }

  function round(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // ---- 开门 ----
  async function openDoor() {
    if (busy) return;
    busy = true;
    let art;
    try { art = await loadScene(type); }
    catch { busy = false; return toast(text.failed); }
    fillResult();
    const result = $("result"), root = document.documentElement;
    result.hidden = false;
    root.classList.add("done");
    scrollTo(0, 0);
    const ratio = 1.6;
    scene.width = SCENE.w * ratio; scene.height = SCENE.h * ratio;
    const ctx = scene.getContext("2d");
    const paint = (time) => { ctx.setTransform(ratio, 0, 0, ratio, 0, 0); ctx.clearRect(0, 0, SCENE.w, SCENE.h); drawScene(ctx, type, art, time); };

    if (calm) {
      paint(Infinity);
    } else {
      // 先让内胆铺满门的位置，食物出现后再缩回卡片里。
      // 这段时间把结果页锁在一屏内，否则放大的画布会撑大手机的布局视口，门会跟着跑偏。
      result.classList.add("staging");
      const at = scene.getBoundingClientRect(), frame = door.getBoundingClientRect(), unit = at.width / SCENE.w;
      const zoom = Math.max(frame.width / (SCENE.iw * unit), frame.height / (SCENE.ih * unit));
      const dx = frame.left + frame.width / 2 - at.left - (SCENE.x + SCENE.iw / 2) * unit * zoom;
      const dy = frame.top + frame.height / 2 - at.top - (SCENE.y + SCENE.ih / 2) * unit * zoom;
      scene.classList.remove("settle");
      scene.style.transform = `translate(${dx}px,${dy}px) scale(${zoom})`;
      result.classList.add("revealing");
      paint(0);
      scene.getBoundingClientRect();
      door.classList.add("open");
      const began = performance.now();
      let settling = false;
      await new Promise((done) => {
        // 后台标签页不触发动画帧，定时器保证一定能走到结果
        const stop = setTimeout(done, 3600);
        (function frameLoop() {
          const time = performance.now() - began;
          paint(time);
          if (time > 1750 && !settling) {
            settling = true;
            scene.classList.add("settle");
            scene.style.transform = "none";
            result.classList.remove("revealing");
          }
          if (time < 2900) requestAnimationFrame(frameLoop);
          else { clearTimeout(stop); done(); }
        })();
      });
      scene.classList.remove("settle");
      scene.style.transform = "";
      result.classList.remove("revealing", "staging");
      paint(Infinity);
    }
    $("stage").hidden = true;
    document.body.classList.remove("shut");
    $("r-title").focus({ preventScroll: true });
    busy = false;
    track(`finish-${type}`);
    makeCard().catch(() => {});
  }

  const COLORS = {
    hoarder: ["#b8570f", "#ffedd1"], condiments: ["#a84a2b", "#fae8db"], freezer: ["#2f6cad", "#deedff"],
    fruit: ["#c9334c", "#ffe6e8"], fitness: ["#3d7a3d", "#e3f5de"], takeout: ["#bf4620", "#ffe8d9"],
  };

  function fillResult() {
    const mine = text.types[type], mate = text.types[MATE[type]], [accent, wash] = COLORS[type];
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--wash", wash);
    $("r-mine").textContent = text.mine;
    $("r-number").textContent = `No.${TYPES.indexOf(type) + 1} / ${TYPES.length}`;
    $("r-title").textContent = mine.title;
    $("r-line").textContent = mine.line;
    $("r-text").textContent = mine.body;
    scene.setAttribute("aria-label", mine.line);
    const match = $("r-match");
    match.querySelector("h2").textContent = text.match;
    match.querySelector("strong").textContent = mate.title;
    match.querySelector("span").textContent = mine.mate;
    const both = $("r-friend");
    both.hidden = !friend;
    if (friend) {
      both.querySelector("h2").textContent = text.friend;
      both.querySelector("p").textContent = friend === type ? text.same : text.pair(text.types[friend].title, mine.brings, text.types[friend].brings);
    }
    $("save").textContent = text.save;
    $("send").textContent = text.send;
    $("again").textContent = text.again;
    $("app-name").textContent = text.appName;
    $("app-pitch").textContent = text.appPitch;
    const link = $("app-link");
    link.textContent = text.appButton;
    link.href = appLink();
    link.hidden = inMainland;
    $("app-note").textContent = inMainland ? text.appChina : text.appNote;
  }

  // ---- 分享图 1080 × 1440 ----
  async function makeCard() {
    if (cardFile) return;
    const made = type, copy = text;
    const mine = copy.types[made], [accent, wash] = COLORS[made];
    const [art, icon, qr] = await Promise.all([loadScene(made), load("icon.png"), load(`qr/${made}.png`)]);
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1440;
    const ctx = canvas.getContext("2d");
    const style = getComputedStyle(document.documentElement);
    const roundFont = style.getPropertyValue("--round"), textFont = style.getPropertyValue("--text");
    const back = ctx.createLinearGradient(0, 0, 0, 1100);
    back.addColorStop(0, wash); back.addColorStop(1, "#fcfaf5");
    ctx.fillStyle = back; ctx.fillRect(0, 0, 1080, 1440);
    ctx.textBaseline = "alphabetic";

    ctx.fillStyle = accent; ctx.font = `700 36px ${roundFont}`; ctx.fillText(copy.mine, 72, 104);
    ctx.fillStyle = "#5d6172"; ctx.textAlign = "right";
    ctx.fillText(`No.${TYPES.indexOf(made) + 1} / ${TYPES.length}`, 1008, 104); ctx.textAlign = "left";
    let size = 116;
    do { ctx.font = `800 ${size}px ${roundFont}`; size -= 4; } while (ctx.measureText(mine.title).width > 936);
    ctx.fillStyle = "#212639"; ctx.fillText(mine.title, 68, 226);
    ctx.fillStyle = "#5d6172"; ctx.font = `500 38px ${textFont}`;
    const lines = wrap(ctx, mine.line, 936);
    lines.forEach((line, i) => ctx.fillText(line, 72, 292 + i * 50));

    const top = 292 + (lines.length - 1) * 50 + 22, floor = 1212;
    const scale = (floor - top) / SCENE.h;
    ctx.save();
    ctx.translate((1080 - SCENE.w * scale) / 2, top); ctx.scale(scale, scale);
    drawScene(ctx, made, art);
    ctx.restore();

    ctx.fillStyle = "#fff"; ctx.fillRect(0, 1228, 1080, 212);
    ctx.save(); round(ctx, 72, 1278, 112, 112, 26); ctx.clip(); ctx.drawImage(icon, 72, 1278, 112, 112); ctx.restore();
    ctx.fillStyle = "#212639"; ctx.font = `800 42px ${roundFont}`; ctx.fillText(copy.cardScan, 212, 1326);
    ctx.fillStyle = "#5d6172"; ctx.font = `500 32px ${textFont}`; ctx.fillText(copy.appName, 212, 1376);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qr, 1013 - 195, 1236, 195, 195); // 39 格 × 5 像素，保证能扫

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
    if (!blob) throw new Error("card");
    // 微信里长按保存需要 data URL
    const url = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(blob);
    });
    if (made !== type || copy !== text) return;
    cardURL = url;
    cardFile = new File([blob], "fridge-type.jpg", { type: "image/jpeg" });
  }

  function wrap(ctx, value, max) {
    const words = /\s/.test(value) ? value.split(/(?<=\s)/) : [...value];
    const lines = [""];
    for (const word of words) {
      if (lines[lines.length - 1] && ctx.measureText(lines[lines.length - 1] + word).width > max) lines.push("");
      lines[lines.length - 1] += word;
    }
    return lines;
  }

  const canShareFile = () => { try { return !!(cardFile && navigator.canShare && navigator.canShare({ files: [cardFile] })); } catch { return false; } };

  async function openSheet() {
    try { await makeCard(); if (!cardURL) await makeCard(); } catch { return toast(text.failed); }
    $("sheet-title").textContent = text.imageReady;
    $("sheet-close").textContent = text.close;
    $("card").src = cardURL;
    $("card").alt = `${text.types[type].title}. ${text.types[type].line}`;
    $("sheet-hint").textContent = text.holdToSave;
    $("sheet-hint").hidden = !touch;
    $("share-image").textContent = text.shareImage;
    $("share-image").hidden = !canShareFile();
    $("download").textContent = text.download;
    $("download").href = cardURL;
    $("download").hidden = touch;
    sheet.showModal();
    track("save");
  }

  async function shareImage() {
    try { await navigator.share({ files: [cardFile] }); track("share-image"); }
    catch (error) { if (error.name !== "AbortError") toast(text.holdToSave); }
  }

  async function sendLink() {
    const url = `${CONFIG.page}?from=${type}&s=link`;
    const message = text.shareText(text.types[type].title);
    track("send");
    if (touch && navigator.share) {
      try { await navigator.share({ text: message, url }); return; }
      catch (error) { if (error.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(`${message} ${url}`); toast(text.copied); }
    catch { window.prompt(text.copyPrompt, url); }
  }

  let toastTimer;
  function toast(message) {
    $("toast").textContent = message;
    $("toast").classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("on"), 2600);
  }

  // ---- 事件 ----
  $("langs").addEventListener("click", (event) => {
    const picked = event.target.dataset.lang;
    if (!picked) return;
    lang = picked;
    try { localStorage.setItem("fridge-type-lang", lang); } catch {}
    setText();
  });
  $("start").addEventListener("click", async () => {
    if (busy || door.dataset.step !== "start") return;
    track("start");
    const old = [...$("magnets").children];
    old.forEach((image) => image.classList.add("fall"));
    showQuestion();
    await wait(650);
    old.forEach((image) => image.remove());
  });
  $("back").addEventListener("click", goBack);
  $("pull").addEventListener("click", openDoor);
  door.querySelector(".handle").addEventListener("click", () => { if (door.dataset.step === "ready") openDoor(); });
  $("save").addEventListener("click", openSheet);
  $("share-image").addEventListener("click", shareImage);
  $("download").addEventListener("click", () => track("download"));
  $("sheet-close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (event) => { if (event.target === sheet) sheet.close(); });
  $("send").addEventListener("click", sendLink);
  $("app-link").addEventListener("click", () => track("app"));
  $("again").addEventListener("click", () => { cardURL = cardFile = null; showStart(); });

  setText();
  showStart();
  track(friend ? "visit-friend" : "visit");
})();
