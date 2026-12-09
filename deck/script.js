import { phoneDur, readTime } from '../engine/src/engine/beatclock.js';
// 《認識畢卡索與立體派》— 三年級視覺藝術 第1節。一場一個重點；字都寫在這裡，場景檔只負責畫畫。
// 依「視覺藝術教案設計」的流程：引起動機 → 平面與立體 → 換個角度看杯子 → 剪貼重組 → 大師連線。
// 規則（npm run lint 檢查）：每場 2–4 拍、主戲一拍 9–14 秒、其他 4–7 秒；標題 ≤12 字、旁白 ≤60 字。

export const SCRIPT = [
  {
    id: 'pie', title: '新貴派？立體派？', place: '美術教室・上課前', core: '立體派不是點心，是把同一個東西從好多角度一起畫。',
    enterWith: 'fade', bed: 'title', heroBeat: 2,
    beats: [{ dur: 6, delay: 1.5, hold: 2 }, { dur: 6, hold: 2.5 }, { dur: 11, hold: 3.5 }],
    headlines: ['', '立體派可以吃嗎？', '把五官換個位置'],
    captions: [
      '小安的桌上有一包新貴派。老師問：「有誰吃過？」大家都舉起手。',
      '老師又問：「那立體派呢？它也可以吃嗎？」小安歪著頭，想不出來。',
      '立體派不是點心。先來玩一玩：把臉上的眼睛、鼻子和嘴巴，換個位置！',
    ],
    notes: [
      '【引起動機】展示常見零食「新貴派」，問：有誰吃過？它是什麼？引導學生回答威化餅／巧克力後，給予肯定與趣味互動。',
      '提問轉折：「那大家有聽過『立體派』嗎？立體派也是可以吃的嗎？」藉由諧音迅速聚焦注意力，營造輕鬆開放的討論氣氛，引發好奇。',
      '連結舊經驗：以前畫畫是不是都只畫東西的「正面」？數學課學過三角形、正方形。引出西班牙大畫家畢卡索：他喜歡把東西拆成幾何圖形，創立了「立體派」。',
    ],
    sources: [null, null, null], illustration: [false, false, true],
  },
  {
    id: 'flat', title: '平面和立體', place: '美術教室・第一組', core: '平面只有長和寬；立體還有高和深，能摸到不同的面。',
    enterWith: 'page', bed: 'journey', heroBeat: 2,
    beats: [{ dur: 6, delay: 1.5, hold: 2.5 }, { dur: 6, hold: 2.5 }, { dur: 11, hold: 3.5 }],
    headlines: ['', '平面：只有長和寬', '立體：還有高和深'],
    captions: [
      '老師一手拿杯子，一手拿杯子的照片：「哪一個是立體的？」',
      '小安繞到旁邊：照片薄薄的，只有一面；杯子摸起來是圓的，還有把手。',
      '立體的東西可以繞著看，也摸得到不同的面。畫得像真的，不等於立體。',
    ],
    notes: [
      '【發展活動一】教師雙手分別出示「馬克杯」與「馬克杯正面彩色照片」。提問：哪一個是平面的？哪一個是立體的？摸起來和看起來有什麼不同？',
      '小組觀察（學習單附錄一）：能不能裝水？能不能從不同面摸到把手？請學生環顧教室，各舉出 2 個平面與立體的物品。',
      '迷思釐清：三年級學生容易把「照片畫得很真實」誤認為「立體」，引導學生透過「觸摸」感受厚度與空間感。請六組發表觀察心得。',
    ],
    sources: [null, null, null], illustration: [false, false, false],
  },
  {
    id: 'angles', title: '換個角度看杯子', place: '美術教室・杯子旁', core: '同一個杯子，從正面、側面、上面看，形狀都不一樣。',
    enterWith: 'iris', bed: 'pivot', heroBeat: 1,
    beats: [{ dur: 6, delay: 1.5, hold: 2.5 }, { dur: 12, hold: 3.5 }, { dur: 6, hold: 3 }],
    headlines: ['', '三個角度，三種形狀', '先看，再畫形狀'],
    captions: [
      '杯子不動也可以。小安慢慢走到不同的位置，一邊走一邊看。',
      '正面看見杯身和把手；側面，把手正對著你；從上面看，是一個圓圓的杯口。',
      '快速速寫每個角度：先抓大形狀。線條歪歪的、重畫也沒關係！',
    ],
    notes: [
      '【發展活動二】換個角度看世界。身體不動、杯子轉動也可以，慢慢走到不同位置觀察。',
      '依序投影同一隻杯子的三個角度：視角 A 杯身側面（含把手）、視角 B 把手正對視線的杯身、視角 C 正上方往下看的俯視面。',
      '學生在白紙上快速速寫三個角度的線條輪廓。巡視時提醒著重「形狀特徵」，不需過度刻劃光影。手繪較弱的學生，可提供實物杯子轉動觀察、確認幾何線條。',
    ],
    sources: [null, null, null], illustration: [false, false, false],
  },
  {
    id: 'collage', title: '把角度拼在一起', place: '美術教室・剪貼桌', core: '剪下不同角度，轉一轉、疊在一起，就是立體派的畫法。',
    enterWith: 'shatter', bed: 'book', heroBeat: 2,
    beats: [{ dur: 6, delay: 1.5, hold: 2 }, { dur: 6, hold: 2.5 }, { dur: 11, hold: 3.5 }],
    headlines: ['', '剪一剪、轉一轉', '疊一疊，不必照原位'],
    captions: [
      '三張速寫都畫好了：正面、側面、上面。',
      '小安拿起剪刀，把它們剪成一片一片，再轉一轉角度。',
      '把碎片疊在一起，不必照原來的位置。杯子的好幾面，同時出現在一張畫裡！',
    ],
    notes: [
      '學習目標 3：運用剪貼或重組技巧，將多個視角的杯子造形整合於同一畫面，體驗立體派藝術家的表現手法。',
      '剪一剪、轉一轉、疊一疊：不必照原來的位置。使用四開、八開圖畫紙、剪刀、膠水。',
      '重組完成後，邀請學生說明自己把哪幾個角度拼在一起。強調：立體派並不是亂畫，而是把不同時間、不同角度看到的真實組合起來。',
    ],
    sources: [null, null, null], illustration: [false, false, true],
  },
  {
    id: 'master', title: '大師連線', place: '美術教室・展示牆', core: '畢卡索也把正面和側面的臉，畫在同一張臉上。',
    enterWith: 'wash', bed: 'vision', heroBeat: 2,
    beats: [{ dur: 6, delay: 1.5, hold: 2 }, { dur: 6, hold: 2.5 }, { dur: 11, hold: 3.5 }],
    headlines: ['', '同一張臉，兩個角度', '我們都是小小藝術家'],
    captions: [
      '教室的牆上，掛著同學們重新拼好的杯子。',
      '老師說：「看，把正面和側面放在同一張臉上，也可以！」',
      '你們今天用的方法，和大畫家畢卡索一模一樣。換個角度，世界就有新的樣子！',
    ],
    notes: [
      '【總結活動】作品分享：邀請兩組學生將重組後的杯子圖畫投影展示，說明自己把哪幾個角度拼在一起。同儕回饋：「這張圖看得出來是杯子嗎？從哪些地方認得出來？」',
      '大師連結：教師展示畢卡索名作《哭泣的女人》，引導學生觀察畫中的眼睛、鼻子、嘴巴：正面和側面的五官畫在同一張臉上。（本畫面的臉是示意用的原創圖形，不是原作。）',
      '「你們看！畢卡索也是把正面和側面的五官畫在同一張臉上，就跟你們今天畫杯子的方法一模一樣，大家今天都是立體派小小藝術家！」預告：下兩節課用「多角度觀察重組法」替同學畫立體派肖像畫。',
    ],
    sources: [null, null, null], illustration: [false, false, true],
  },
  {
    // 終章：像片頭那樣的一張「片尾卡」——片名、五個重點一張地圖、下一節預告。畫法在 scenes/finale.js。
    id: 'finale', title: '終章', place: '美術教室・下課前', core: '五個重點收成一張地圖，帶得走。',
    enterWith: 'dissolve', bed: 'title', heroBeat: 1, finale: true,
    beats: [{ dur: 6, delay: 1.2, hold: 2 }, { dur: 10, hold: 4 }],
    headlines: ['', ''],
    captions: [
      '看、摸、換角度、拼起來，最後和大畫家連線。今天，你就是小小藝術家。',
      '下一節課，我們要用今天學到的方法，替身邊的同學畫一張立體派肖像。',
    ],
    notes: [
      '收尾：把五個重點排成一張地圖。從「新貴派？立體派？」到「大師連線」，每一步都是前一步再多看一個角度。',
      '預告下節課：運用「多角度觀察重組法」，替身邊的同學畫一張立體派肖像畫。',
    ],
    sources: [null, null], illustration: [false, false],
  },
];

export const SLIDES = {
  pie: { title: '立體派（Cubism）是什麼', points: ['立體派不是點心，不能吃', '是把同一個東西，從好多角度畫在一起', '畢卡索和朋友一起想出來的畫法'],
    cap: '小安拿出手機，記下這一課。', note: '收束：立體派是一種畫法，不是點心。把同一個東西，從好多角度一起畫出來。' },
  flat: { title: '平面與立體', points: ['平面：只有長和寬，只有一面', '立體：還有高和深，能摸到不同面', '畫得很像真的，不等於立體'],
    cap: '小安拿出手機，記下這一課。', note: '收束：立體不是只有陰影很像，而是物體真的有不同的面、可以換角度觀看。' },
  angles: { title: '杯子的三個角度', points: ['正面：看見杯身和把手', '側面：把手正對著你', '上面：看見圓圓的杯口', '先看，再畫形狀特徵'],
    cap: '小安拿出手機，記下這一課。', note: '收束：速寫不是比賽，也不用像照片。每一條線都在記錄你的眼睛怎麼看，保留歪線、重疊線，作品會更有生命。' },
  collage: { title: '把不同角度放在一起', points: ['剪一剪、轉一轉、疊一疊', '不必照原來的位置', '立體派不是亂畫', '是把不同角度看到的真實組合起來'],
    cap: '小安拿出手機，記下這一課。', note: '收束：立體派並不是亂畫，而是把不同時間、不同角度看到的真實組合起來。' },
  master: { title: '大師連線：畢卡索', points: ['畢卡索把正面、側面畫在同一張臉', '你們今天用的是同一種方法', '之後：替同學畫立體派肖像'],
    cap: '小安拿出手機，記下重點。', note: '收束：換一個角度，世界就有新的樣子。勇敢觀察、勇敢畫，也勇敢欣賞每個人的不同。' },
};

export const REFS = {};
// phone-beat timing lives in the engine (beatclock.js) so the runtime, the slide layer and the tests agree
for (const s of SCRIPT) {
  const sl = SLIDES[s.id]; if (!sl) continue;
  s.slide = sl; sl.refs = REFS[s.id] || null; s.phoneBeat = s.beats.length;
  s.beats.push({ dur: phoneDur(sl.points.length), hold: 0.8, phone: true, label: sl.title, read: readTime(sl.points.length) });
  s.headlines.push(''); s.captions.push(sl.cap); s.notes.push(sl.note); s.sources.push(null); s.illustration.push(false);
}
export const byId = (id) => SCRIPT.find((s) => s.id === id);
