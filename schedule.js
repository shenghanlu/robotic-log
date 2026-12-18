const lead = "呂昇翰";
const speakerDates = {
  江俊瑩: ["2026-12-28", "2027-01-14", "2027-02-01", "2027-02-25", "2027-03-18", "2027-04-08", "2027-04-26", "2027-05-13", "2027-05-31"],
  林琬琪: ["2026-12-31", "2027-01-18", "2027-02-18", "2027-03-04", "2027-03-22", "2027-04-12", "2027-04-29", "2027-05-17", "2027-06-03"],
  陳涵瑋: ["2027-01-21", "2027-03-08", "2027-04-15", "2027-06-07"],
  詹坤達: ["2027-01-25", "2027-03-11", "2027-04-19", "2027-06-10"],
  陳志威: ["2027-01-07", "2027-03-29", "2027-05-06", "2027-05-24"],
  柯嫥盈: ["2027-01-04", "2027-02-15", "2027-03-25", "2027-05-20"],
};
const members = [lead, ...Object.keys(speakerDates)];
const speakerAssignments = Object.entries(speakerDates).flatMap(([member, days]) =>
  days.map((date) => [date, member])
);
const speakerByDate = new Map(speakerAssignments);
const subjects = {
  vet: "技職教育理論與實務",
  research: "工業教育研究法與統計",
};
// 115、116 年政府辦公日曆，春節另依讀書會約定停至 2/11（含）。
const breaks = [
  ["2026-12-25", "2026-12-27"],
  ["2027-01-01", "2027-01-03"],
  ["2027-02-04", "2027-02-11"],
  ["2027-02-27", "2027-03-01"],
  ["2027-04-03", "2027-04-06"],
  ["2027-04-30", "2027-05-02"],
  ["2027-06-09", "2027-06-09"],
];
const agenda = [
  ["讀書會啟動與研究法診斷", "核對報考條件與選考領域，建立四卷題庫表。"],
  ["社會認知理論與情境學習", "114-1 第1–2題。各舉一個技高課程或教學案例。"],
  ["抽樣、信度與三種效度", "114-1 第1題。辨識抽樣方式並評估研究證據。"],
  ["訊息處理與人力資本理論", "114-2 第1–2題。各寫一段理論應用。"],
  ["實驗設計與縱貫研究", "畫出 Solomon 四組設計，比較固定樣本、趨勢、世代研究。"],
  ["PISA-VET 跨學期比較", "比較兩學期提問，寫出臺灣參與的建議與限制。"],
  ["測量效度與假設檢定", "114-2 第2、4題。整理測量效度證據及兩類錯誤與檢定力。"],
  ["比較技職教育制度", "114-1 第3題。選定一國，區分制度現況、發展趨勢與爭議。"],
  ["行動研究與紮根理論", "114-1 第3–4題。用技高情境比較優點、限制與適用問題。"],
  ["臺灣技職教育生態系", "114-2 第4題。列出行動者、分工、政策工具及評估指標。"],
  ["質性研究計畫書", "114-2 第3題。練習列研究問題、取樣、分析、倫理及信實度。"],
  ["臺灣技職教育的議題與趨勢", "114-1 第5題。練習將議題、證據與政策回應串成申論。"],
  ["PISA-VET 評量公平與文化偏誤", "114-2 第3題。比較評量效度、文化脈絡與政策借鑑。"],
  ["邏輯斯迴歸讀表", "114-2 第6題。判讀配適指標及勝算比，說明結論界線。"],
  ["技職科考古題整合", "核對兩學期的全部題號、配分與各題作答提綱。"],
  ["研究法科考古題整合與 SEM", "比較兩學期的 SEM 試題，標註測量模型、結構模型及中介路徑，並彙整研究法考題的易錯點。"],
  ["質性計畫書限時練習", "會前完成一份限時答案，互評研究問題、設計與資料分析。"],
  ["國際比較申論", "以德國雙軌制或英國 T Levels 對照臺灣，交一題限時答案。"],
  ["縱貫與準實驗研究辨析", "依研究情境提出可行設計，指出效度威脅及改善方法。"],
  ["產學攜手與建教合作", "用臺灣案例練習制度比較、利害關係人分析與政策建議。"],
  ["SEM 路徑、中介與模型配適", "讀路徑圖及參數表，寫出證據支持的推論及研究限制。"],
  ["學習理論遷移到技高課堂", "用一個課程案例連結理論、教學活動與成果評量。"],
  ["研究設計選擇與申請文件核對", "確定個人報考文件進度，再完成一題研究設計辨析。"],
  ["技職政策與資格考送件提醒", "完成一題政策申論，確認3/31前的個人送件進度。"],
  ["信效度證據與量表分析", "說明專家檢核、效標及因素分析能提供的證據。"],
  ["迴歸與二元結果判讀", "比較線性迴歸與邏輯斯迴歸，辨識虛擬變項及共線性。"],
  ["PISA-VET 與能力本位教育", "交一題限時答案，寫出職業專業能力與就業能力的關係。"],
  ["檢定力、效果量與樣本規劃", "說明改變樣本數、顯著水準與效果量對研究判斷的影響。"],
  ["政策借鑑與制度移植", "針對一個國際技職案例整理可借鑑做法與在地條件。"],
  ["統計方法選擇與結果解釋", "依變項及設計選擇方法，交一題限時答案並接受互評。"],
  ["技職科限時作答回饋", "核對每人兩份限時答案，整理切題及論證問題。"],
  ["研究法限時作答回饋", "核對每人兩份限時答案，整理常見選法及解讀錯誤。"],
  ["技職科整卷模考準備", "確認三小時閉卷作答安排，依配分分配時間。"],
  ["研究法科整卷模考準備", "確認三小時閉卷作答安排，練習先辨識設計與表格。"],
  ["技職科模考互評：理論題", "核對理論定義、應用情境與案例之間的連結。"],
  ["研究法模考互評：研究設計", "檢查研究對象、資料蒐集及有效推論的條件。"],
  ["技職科模考互評：政策題", "檢查政策建議是否寫清楚執行者、作法及評估方式。"],
  ["研究法模考互評：統計讀表", "逐項檢查係數、配適與顯著性解讀。"],
  ["技職科模考弱題重寫", "依互評意見重寫一題，保留原答案與修訂理由。"],
  ["研究法科模考弱題重寫", "重寫設計或讀表題，核對每人完成一份整卷。"],
  ["模考收尾與個人選考盤點", "核對兩科各一份整卷，列出最後兩週的弱題。"],
  ["研究法最後補強", "完成一題最弱的研究設計或統計判讀。"],
  ["技職理論與政策最後補強", "重寫最弱申論，濃縮成一頁考前提綱。"],
  ["兩科總檢討", "完成兩科各一頁考前提綱，核對選考進度與系辦公告。"],
];
const sessionDates = [];
const canceledDates = [];
for (const day = new Date("2026-12-24"); day <= new Date("2027-06-10"); day.setUTCDate(day.getUTCDate() + 1)) {
  const date = day.toISOString().slice(0, 10);
  const weekday = day.getUTCDay();
  if (weekday !== 1 && weekday !== 4) continue;
  if (breaks.some(([start, end]) => date >= start && date <= end)) {
    canceledDates.push(date);
    continue;
  }
  sessionDates.push({ date, weekday, subject: weekday === 1 ? "vet" : "research" });
}
if (agenda.length !== sessionDates.length) throw new Error("場次日期與主題數量不一致");
const activeDates = new Set(sessionDates.map(({ date }) => date));
if (speakerByDate.size !== speakerAssignments.length || [...speakerByDate.keys()].some((date) => !activeDates.has(date))) {
  throw new Error("主講分配含重複或停會的日期");
}
const sessions = sessionDates.map((day, index) => ({
  ...day, speaker: speakerByDate.get(day.date) ?? lead, topic: agenda[index][0], output: agenda[index][1],
}));
const preparation = [
  ["閱讀資格考核實施要點，帶一份最有疑問的114學年度考題。", "114-1、114-2", "114-2"],
  ["各挑一個技高實習課例，想一想鷹架與情境認知如何呈現。", "114-1 Q1–2、113-2 Q2", "114-1"],
  ["先讀試題及論文摘要，標記抽樣流程與信度資訊。", "114-1 Q1、114-2 Q2", "114-1"],
  ["各畫一個訊息處理流程，整理人力資本理論的主張。", "114-2 Q1–2", "114-2"],
  ["以AI輔助學習為情境畫設計圖，另用技高學生表現舉縱貫研究例。", "114-1 Q2、114-2 Q1", "114-1"],
  ["比較114兩學期題幹，圈出重複概念與新追問。", "114-1 Q4、114-2 Q3", "114-2"],
  ["列出各類效度的檢驗步驟，畫出型一、型二錯誤的關係。", "114-2 Q2、Q4", "114-2"],
  ["從題目所列國家選一國，整理三項趨勢與三項爭點。", "114-1 Q3、113-2 Q3", "114-1"],
  ["先為同一個技高教學問題，分別草擬行動研究與紮根理論切入點。", "114-1 Q3–4", "114-1"],
  ["找出114-2題幹所指的政策綱領目標，列出可能參與的行動者。", "114-2 Q4、113-2 Q5", "114-2"],
  ["先備一頁質性研究計畫，列出問題、對象、資料與分析。", "114-2 Q3、112-2", "114-2"],
  ["挑兩個臺灣技職議題，各列一項可支持論點的政策或實務例證。", "114-1 Q5", "114-1"],
  ["寫下同一職業能力跨國評量時可能遇到的兩個偏誤。", "114-2 Q3", "114-2"],
  ["比對題目中的二元結果、勝算比及不同模型的配適指標。", "114-2 Q6", "114-2"],
  ["核對已完成的提綱，帶一道沒有答齊子題的題目。", "114-1、114-2", "114-2"],
  ["先區分外生、內生、觀察與潛在變項，再整理易混淆的中英統計與方法術語。", "114-1 Q6、114-2 Q5", "114-2"],
  ["閉卷寫一份質性計畫，附信實度促進策略。", "114-2 Q3、113-1 Q3", "114-2"],
  ["先用制度圖整理雙軌制或T Levels，再寫一點對臺灣的借鑑。", "114-1 Q3、113-2 Q3", "114-1"],
  ["為技高學生追蹤題列出設計、對照條件與內在效度威脅。", "114-1 Q2、114-2 Q1", "114-2"],
  ["列出建教合作與產學攜手的政策工具、學校分工及學生權益重點。", "113-1 Q5 延伸", "113-1"],
  ["先讀路徑圖，區分直接與間接效果並標註證據來源。", "114-1 Q6、114-2 Q5、113-2 Q5", "114-2"],
  ["選一個教過的單元，列出理論原則、教學活動與評量的連結。", "114-1 Q1–2、113-1 Q2", "114-1"],
  ["核對報考文件與選考科目，並列一項抽樣假設或效度威脅。", "114-1 Q2、113-2 Q1–2", "114-1"],
  ["準備一份政策申論大綱，並確認資格考申請送件。", "114-2 Q4、113-1 Q5", "114-2"],
  ["為一份量表整理內容、構念與效標關聯效度證據。", "114-2 Q2、114-1 Q5", "114-2"],
  ["先判斷依變項尺度，整理勝算比、虛擬變項及共線性。", "114-2 Q6、113-2 Q4", "114-2"],
  ["列出職業能力、可就業能力與未來技能各一個技職實例。", "114-2 Q3", "114-2"],
  ["用一張圖整理顯著水準、效果量、樣本數與檢定力。", "114-2 Q4", "114-2"],
  ["選一個國際案例，列一項可借鑑做法及一項在地限制。", "114-1 Q3、112-2 Q1", "114-1"],
  ["閱讀歷屆統計表，說明為何選擇 t 檢定、ANOVA、ANCOVA 或迴歸。", "112-2 Q1、113-2 Q4", "112-2"],
  ["帶上限時答案與配分，標記最弱的論點。", "114-1、114-2", "114-2"],
  ["帶上兩份限時答案，註記最易選錯的方法。", "114-1、114-2", "114-2"],
  ["選定閉卷試卷，依題目配分先排各題作答時間。", "114-2 全卷", "114-2"],
  ["選定閉卷試卷，預留檢查研究設計與結果解釋的時間。", "114-2 全卷", "114-2"],
  ["先完成整卷，圈出理論論述中欠缺案例的部分。", "114-2 Q1–2", "114-2"],
  ["先完成整卷，圈出未交代的研究對象、抽樣或倫理安排。", "114-2 Q1–3", "114-2"],
  ["將政策建議改寫為執行者、做法及衡量成果三項。", "114-2 Q3–4", "114-2"],
  ["在統計表上圈出各題的作答依據與解讀限制。", "114-2 Q4–6", "114-2"],
  ["挑一題失分最多的技職申論，帶原答案與互評意見。"],
  ["挑一題失分最多的研究設計或讀表題。"],
  ["確認兩科整卷完成，另列個人選考尚待準備的主題。"],
  ["帶一題最弱的研究法或統計答題，重寫後比較兩版。"],
  ["選一題理論或政策弱題，將修訂答案濃縮成一頁。"],
  ["整理兩科各一頁複習提綱，確認個人選考進度。"],
];
if (preparation.length !== sessions.length) throw new Error("課前準備數量與場次不一致");
sessions.forEach((session, index) => {
  const [prep, reference, term] = preparation[index];
  const host = members[(members.indexOf(session.speaker) + 1) % members.length];
  Object.assign(session, { prep, reference, term, host });
});

const byId = (id) => document.getElementById(id);
const calendarDate = (date) => [Number(date.slice(0, 4)) - 1911, date.slice(5, 7), date.slice(8)].join("/");
const weekdayName = (session) => session.weekday === 1 ? "週一" : "週四";
const hasStarted = (session, now) => now >= Date.parse(session.date + "T20:00:00+08:00");
const hasEnded = (session, now) => now >= Date.parse(session.date + "T20:30:00+08:00");
const nowInTaiwan = (now) => new Date(now + 8 * 3600000).toISOString().slice(0, 10);
const daysUntil = (date, now) => (Date.parse(date) - Date.parse(nowInTaiwan(now))) / 86400000;
const currentTime = () => Date.now();
const applicationDeadline = "2027-03-31";
const completionKey = "ntnu-ie-study-116-completed";
const normalize = (value) => value.trim().normalize("NFKC").toLowerCase();
const archiveLink = (session) => "#resources?" + new URLSearchParams({
  term: session.term,
  subject: session.subject === "vet" ? "T" : "R",
});
const monthSelect = byId("month");
const subjectSelect = byId("subject");
const speakerSelect = byId("speaker");
const scheduleQuery = byId("schedule-query");
const hidePast = byId("hide-past");
const list = byId("session-list");
const previous = byId("previous");
const next = byId("next");
const pager = byId("pager");
const results = byId("result-count");
const empty = byId("empty");
const pageLabel = byId("page-label");
const pageSize = 8;
let page = 0;
const completion = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(completionKey) || "[]");
  if (Array.isArray(saved)) {
    for (const session of sessions) {
      if (saved.includes(session.date)) completion.add(session.date);
    }
  }
} catch {
  // Browsers that block local storage can still track completion during the visit.
}
for (const month of new Set(sessions.map((session) => session.date.slice(0, 7)))) {
  monthSelect.add(new Option(calendarDate(month + "-01").slice(0, -3), month));
}
for (const member of members) speakerSelect.add(new Option(member, member));
for (const count of document.querySelectorAll("[data-session-count]")) count.textContent = sessions.length;
byId("member-count").textContent = members.length;
byId("canceled-count").textContent = canceledDates.length;

function node(tag, content, className) {
  const element = document.createElement(tag);
  if (content) element.textContent = content;
  if (className) element.className = className;
  return element;
}

function updateOverview(now) {
  const session = sessions.find((candidate) => !hasEnded(candidate, now));
  const until = daysUntil(applicationDeadline, now);
  byId("deadline-countdown").textContent = until < 0 ? "申請期限已過" : until === 0 ? "今天截止" : `還有 ${until} 天`;
  byId("elapsed-count").textContent = `${sessions.filter((item) => hasEnded(item, now)).length} / ${sessions.length}`;
  byId("done-total").textContent = `${completion.size} / ${sessions.length}`;
  for (const id of ["next-date", "next-time", "next-details"]) byId(id).hidden = !session;
  if (!session) {
    byId("next-label").textContent = "本期讀書會已結束";
    return;
  }
  const wait = daysUntil(session.date, now);
  const upcomingLabel = wait === 0 ? "今天的讀書會" : `下一場讀書會 · ${wait} 天後`;
  byId("next-label").textContent = hasStarted(session, now) ? "讀書會進行中" : upcomingLabel;
  byId("next-date").textContent = calendarDate(session.date);
  byId("next-time").replaceChildren(`${weekdayName(session)} 20:00–20:30 `, node("span", "臺灣時間"));
  byId("next-topic").textContent = session.topic;
  byId("next-speakers").textContent = `主講 ${session.speaker} · 主持 ${session.host}`;
  byId("next-prep").textContent = session.prep;
  const source = byId("next-source");
  source.hidden = !session.term;
  if (session.term) {
    source.href = archiveLink(session);
    source.textContent = `開啟 ${session.term} 試卷索引`;
  }
}

function renderSchedule() {
  const now = currentTime();
  const query = normalize(scheduleQuery.value);
  const matching = sessions.filter((session) =>
    (!monthSelect.value || session.date.startsWith(monthSelect.value)) &&
    (!subjectSelect.value || session.subject === subjectSelect.value) &&
    (!speakerSelect.value || session.speaker === speakerSelect.value) &&
    (!hidePast.checked || !hasEnded(session, now)) &&
    (!query || normalize([session.topic, session.output, session.prep, session.reference].join(" ")).includes(query))
  );
  const pageCount = Math.ceil(matching.length / pageSize);
  page = Math.min(page, Math.max(0, pageCount - 1));
  const start = page * pageSize;
  const visible = matching.slice(start, start + pageSize);
  results.textContent = visible.length
    ? `共 ${matching.length} 場 · 第 ${start + 1}–${start + visible.length} 場`
    : "共 0 場";
  list.replaceChildren();
  for (const session of visible) {
    const row = list.insertRow();
    const time = node("time", calendarDate(session.date));
    time.dateTime = session.date;
    row.insertCell().append(time, node("span", weekdayName(session), "weekday"));

    const subject = node("span", subjects[session.subject], `subject ${session.subject}`);
    const topic = node("span", session.topic, "topic");
    const topicCell = row.insertCell();
    topicCell.append(subject, topic);
    if (session.term) {
      const source = node("a", session.reference, "session-reference");
      source.href = archiveLink(session);
      source.setAttribute("aria-label", `${session.reference}，開啟 ${session.term} 試卷索引`);
      source.title = `開啟 ${session.term} 試卷索引`;
      topicCell.append(source);
    }

    const prepCell = row.insertCell();
    prepCell.append(node("div", `會前｜${session.prep}`), node("div", `會中｜${session.output}`, "session-output"));
    row.insertCell().append(node("strong", session.speaker), node("span", `主持 ${session.host}`, "session-host"));
    const check = node("input");
    check.type = "checkbox";
    check.dataset.date = session.date;
    check.checked = completion.has(session.date);
    check.setAttribute("aria-label", `${calendarDate(session.date)} ${session.topic} 已完成`);
    check.className = "done-box";
    row.insertCell().append(check);
  }
  empty.hidden = visible.length > 0;
  pager.hidden = pageCount <= 1;
  pageLabel.textContent = `第 ${page + 1} / ${pageCount} 頁`;
  previous.disabled = page === 0;
  next.disabled = page + 1 >= pageCount;
}

function resetPage() {
  page = 0;
  renderSchedule();
}
for (const select of [monthSelect, subjectSelect, speakerSelect, hidePast]) select.addEventListener("change", resetPage);
scheduleQuery.addEventListener("input", resetPage);
function clearSchedule() {
  for (const field of [monthSelect, subjectSelect, speakerSelect, scheduleQuery]) field.value = "";
  hidePast.checked = false;
}
byId("clear").addEventListener("click", () => {
  clearSchedule();
  resetPage();
});
list.addEventListener("change", (event) => {
  const item = event.target;
  if (!item.matches("input[data-date]")) return;
  if (item.checked) completion.add(item.dataset.date);
  else completion.delete(item.dataset.date);
  try {
    localStorage.setItem(completionKey, JSON.stringify([...completion]));
  } catch {
    document.querySelector(".local-note").textContent = "目前瀏覽器禁止儲存，勾選可保留至關閉或重新整理頁面前。";
  }
  updateOverview(currentTime());
});
function goToPage(change) {
  page += change;
  renderSchedule();
  results.scrollIntoView({ block: "nearest" });
}
previous.addEventListener("click", () => goToPage(-1));
next.addEventListener("click", () => goToPage(1));

function renderPeople(now) {
  const cards = members.map((member) => {
    const assigned = sessions.filter((session) => session.speaker === member);
    const vet = assigned.filter((session) => session.subject === "vet").length;
    const upcoming = assigned.find((session) => !hasEnded(session, now));
    const card = node("article", "", "panel people-card");
    const roster = node("a", "查看主講場次");
    roster.href = "#schedule?" + new URLSearchParams({ speaker: member });
    card.append(
      node("h3", member),
      node("p", `${assigned.length} 場主講`, "tile-value"),
      node("p", `技職理論 ${vet} 場 · 研究法 ${assigned.length - vet} 場`, "member-breakdown"),
      node("p", upcoming ? `下次主講｜${calendarDate(upcoming.date)} ${weekdayName(upcoming)}` : "本期主講場次已結束。", "member-next"),
    );
    if (upcoming) card.append(node("p", upcoming.topic, "member-topic"));
    card.append(roster);
    return card;
  });
  byId("people-list").replaceChildren(...cards);
}

const examLabels = { T: subjects.vet, R: subjects.research, H: "兩科重點提示" };
const examStyles = { T: "vet", R: "research", H: "hint" };
const examQuery = byId("exam-query");
const examSubject = byId("exam-subject");
const examTerm = byId("exam-term");
const examGroups = byId("exam-groups");
for (const term of new Set(examFiles.map(([term]) => term))) examTerm.add(new Option(term, term));
function renderExams() {
  const query = normalize(examQuery.value);
  const matching = examFiles.filter(([term, subject, , title, summary]) =>
    (!examTerm.value || term === examTerm.value) &&
    (!examSubject.value || subject === examSubject.value) &&
    (!query || normalize([term, title, summary, examLabels[subject]].join(" ")).includes(query))
  );
  byId("exam-count").textContent = `顯示 ${matching.length} / ${examFiles.length} 份資料`;
  const grouped = new Map();
  for (const item of matching) {
    const term = item[0];
    if (!grouped.has(term)) grouped.set(term, []);
    grouped.get(term).push(item);
  }
  const sections = [...grouped].map(([term, files]) => {
    const details = node("details", "", "exam-term");
    details.open = Boolean(query || examTerm.value || term.startsWith("114"));
    const heading = node("summary");
    heading.append(node("span", term), node("small", `${files.length} 份`));
    const fileList = node("ul");
    for (const [, subject, id, title, summary] of files) {
      const li = node("li");
      const link = node("a", title);
      link.href = `https://drive.google.com/file/d/${id}/view`;
      link.target = "_blank";
      link.rel = "noopener";
      li.append(node("span", examLabels[subject], `subject ${examStyles[subject]}`), link);
      if (summary) li.append(node("p", summary, "exam-summary"));
      fileList.append(li);
    }
    details.append(heading, fileList);
    return details;
  });
  examGroups.replaceChildren(...sections);
  if (!sections.length) examGroups.append(node("p", "找不到符合條件的資料，請調整搜尋或篩選。", "archive-results"));
}
for (const select of [examSubject, examTerm]) select.addEventListener("change", renderExams);
examQuery.addEventListener("input", renderExams);

const pages = [...document.querySelectorAll("[data-page]")];
const navigation = [...document.querySelectorAll("[data-link]")];
function openPage({ focus = false } = {}) {
  const [slug, query] = location.hash.slice(1).split("?");
  const target = slug === "milestones" ? "schedule" : slug;
  const active = pages.find(({ id }) => id === target) || byId("overview");
  for (const pageElement of pages) pageElement.hidden = pageElement !== active;
  for (const link of navigation) {
    if (link.dataset.link === active.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  const params = new URLSearchParams(query);
  const now = currentTime();
  if (active.id === "overview") updateOverview(now);
  if (active.id === "people") renderPeople(now);
  if (active.id === "schedule") {
    if (params.has("speaker")) {
      clearSchedule();
      speakerSelect.value = members.includes(params.get("speaker")) ? params.get("speaker") : "";
      page = 0;
    }
    renderSchedule();
  }
  if (active.id === "resources") {
    if (params.has("term")) {
      examQuery.value = "";
      const term = params.get("term");
      const subject = params.get("subject");
      examTerm.value = examFiles.some(([candidate]) => candidate === term) ? term : "";
      examSubject.value = Object.hasOwn(examLabels, subject) ? subject : "";
    }
    renderExams();
  }
  const heading = slug === "milestones" ? byId("milestones-title") : active.querySelector("h1, h2");
  const routeTitle = navigation.find((link) => link.dataset.link === active.id)?.textContent;
  document.title = active.id === "overview" ? "臺師大工教資格考讀書會" : `${routeTitle}｜臺師大工教資格考讀書會`;
  if (focus) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  if (slug === "milestones") byId("milestones").scrollIntoView();
  else window.scrollTo(0, 0);
}
byId("back-top").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector('[aria-current="page"]').focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
window.addEventListener("hashchange", () => openPage({ focus: true }));
openPage();

let lastClockCheck = currentTime();
function refreshClock() {
  if (document.hidden) return;
  const now = currentTime();
  if (!byId("overview").hidden) updateOverview(now);
  const sessionEnded = sessions.some((session) => hasEnded(session, now) !== hasEnded(session, lastClockCheck));
  if (sessionEnded && !byId("people").hidden) renderPeople(now);
  if (sessionEnded && !byId("schedule").hidden && hidePast.checked) renderSchedule();
  lastClockCheck = now;
}
window.setInterval(refreshClock, 30_000);
window.addEventListener("pageshow", refreshClock);
document.addEventListener("visibilitychange", refreshClock);
