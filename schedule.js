const lead = "呂昇翰";
const speakerDates = {
  江俊瑩: ["2026-12-28", "2027-01-14", "2027-02-01", "2027-02-25", "2027-04-08", "2027-04-26", "2027-05-13", "2027-05-31"],
  林琬琪: ["2026-12-31", "2027-01-18", "2027-02-18", "2027-03-22", "2027-04-12", "2027-04-29", "2027-05-17", "2027-06-03"],
  陳涵瑋: ["2027-01-21", "2027-03-08", "2027-04-15", "2027-06-07"],
  詹坤達: ["2027-01-25", "2027-03-11", "2027-04-19", "2027-06-10"],
  陳志威: ["2027-01-07", "2027-03-29", "2027-05-06", "2027-05-24"],
  柯嫥盈: ["2027-01-04", "2027-02-15", "2027-03-25", "2027-05-20"],
  謝文斌: ["2027-01-28", "2027-03-15", "2027-04-22", "2027-05-10"],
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
const activeDates = new Set(sessionDates.map(({ date }) => date));
if (Object.keys(studyAgenda).length !== activeDates.size || Object.keys(studyAgenda).some((date) => !activeDates.has(date))) {
  throw new Error("場次日期與讀書計畫不一致");
}
if (speakerByDate.size !== speakerAssignments.length || [...speakerByDate.keys()].some((date) => !activeDates.has(date))) {
  throw new Error("主講分配含重複或停會的日期");
}
const sessions = sessionDates.map((day) => {
  const speaker = speakerByDate.get(day.date) ?? lead;
  const host = members[(members.indexOf(speaker) + 1) % members.length];
  return { ...day, ...studyAgenda[day.date], speaker, host };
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

function driveLink(id, label, description) {
  const link = node("a", label);
  link.href = `https://drive.google.com/file/d/${id}/view`;
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-label", `${description}，開啟 Google Drive`);
  return link;
}

function appendSessionDocument(container, { date }) {
  const url = sessionDocuments[date];
  if (!url) return;
  const link = node("a", "共編文件", "session-document");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `開啟 ${calendarDate(date)} 的 Google 共編文件`);
  container.append(link);
}

function paperLinks({ subject, papers }) {
  return papers.map(([term, questions]) => {
    const { id, attachment } = studyPapers[term][subject];
    const label = `${term} ${questions.length ? `第${questions.join("、")}題` : "全卷"}`;
    const reference = node("span", "", "session-reference");
    reference.append(driveLink(id, label, `${label} ${subjects[subject]}試卷`));
    if (attachment && (!questions.length || attachment.questions.some((number) => questions.includes(number)))) {
      reference.append(" ", driveLink(attachment.id, "附件", `${term} ${subjects[subject]}試題附件`));
    }
    return reference;
  });
}

function renderCoverage() {
  const table = byId("coverage-list");
  const firstPass = sessions.filter(({ date }) => date <= firstPassEnds);
  for (const term of Object.keys(studyPapers).reverse()) {
    const coveredIn = firstPass.filter(({ papers }) => papers.some(([candidate]) => candidate === term));
    const lastDate = coveredIn.at(-1).date;
    const row = table.insertRow();
    row.insertCell().textContent = term;
    for (const [subject, label] of [["vet", "技職"], ["research", "研究法"]]) {
      const questionNumbers = new Set(coveredIn.filter((item) => item.subject === subject)
        .flatMap(({ papers }) => papers.find(([candidate]) => candidate === term)[1]));
      const cell = row.insertCell();
      cell.dataset.label = label;
      cell.textContent = `${questionNumbers.size} / ${studyPapers[term][subject].count} 題`;
    }
    const date = row.insertCell();
    date.dataset.label = "首輪完成";
    date.textContent = calendarDate(lastDate);
    const link = node("a", "查看場次");
    link.href = "#sessions?" + new URLSearchParams({ paper: term });
    link.setAttribute("aria-label", `查看 ${term} 試卷的讀書會場次`);
    row.insertCell().append(link);
  }
}
renderCoverage();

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
  const sources = byId("next-source");
  sources.replaceChildren(...paperLinks(session));
  appendSessionDocument(sources, session);
}

function renderSchedule() {
  const now = currentTime();
  const query = normalize(scheduleQuery.value);
  const matching = sessions.filter((session) =>
    (!monthSelect.value || session.date.startsWith(monthSelect.value)) &&
    (!subjectSelect.value || session.subject === subjectSelect.value) &&
    (!speakerSelect.value || session.speaker === speakerSelect.value) &&
    (!hidePast.checked || !hasEnded(session, now)) &&
    (!query || normalize([session.topic, session.output, session.prep, ...session.papers.map(([term]) => term)].join(" ")).includes(query))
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
    const dateCell = row.insertCell();
    dateCell.append(time, node("span", weekdayName(session), "weekday"));
    appendSessionDocument(dateCell, session);

    const subject = node("span", subjects[session.subject], `subject ${session.subject}`);
    const topic = node("span", session.topic, "topic");
    const topicCell = row.insertCell();
    topicCell.append(subject, topic, ...paperLinks(session));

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
    roster.href = "#sessions?" + new URLSearchParams({ speaker: member });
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
  const scheduleAnchor = ["milestones", "sessions"].includes(slug);
  const target = scheduleAnchor ? "schedule" : slug;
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
    if (params.has("speaker") || params.has("paper")) {
      clearSchedule();
      const speaker = params.get("speaker");
      const paper = params.get("paper");
      if (members.includes(speaker)) speakerSelect.value = speaker;
      if (Object.hasOwn(studyPapers, paper)) scheduleQuery.value = paper;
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
  const heading = slug === "sessions" ? byId("schedule-title") : active.querySelector("h1, h2");
  const routeTitle = navigation.find((link) => link.dataset.link === active.id)?.textContent;
  document.title = active.id === "overview" ? "臺師大工教資格考讀書會" : `${routeTitle}｜臺師大工教資格考讀書會`;
  if (focus) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  if (scheduleAnchor) byId(slug).scrollIntoView();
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
