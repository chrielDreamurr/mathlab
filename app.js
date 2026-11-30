/* ============================================================
 * MathLab · 高等数学自适应学习系统
 * 纯前端，数据保存在浏览器 localStorage，可离线使用。
 * ============================================================ */
(function () {
"use strict";

/* ---------------- 工具 ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pct = (x) => Math.round(x * 100) + "%";
const DAY = 86400000;
const dayKey = (ts) => { const d = new Date(ts); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const fmtTime = (ms) => { const s = Math.round(ms / 1000); return s < 60 ? s + " 秒" : Math.floor(s / 60) + " 分 " + (s % 60) + " 秒"; };
const fmtDate = (ts) => { const d = new Date(ts); return (d.getMonth() + 1) + "月" + d.getDate() + "日 " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function median(a) { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; }
function typeset(node) {
  if (window.renderMathInElement) {
    try {
      renderMathInElement(node, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
        throwOnError: false, strict: false, trust: false, errorColor: "#b04a3a"
      });
    } catch (e) { /* 忽略渲染异常 */ }
  }
}
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  $("#toast-root").appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .4s"; setTimeout(() => t.remove(), 400); }, 2600);
}
function modal(title, bodyHTML, buttons) {
  const root = $("#modal-root");
  root.innerHTML = '<div class="modal-mask"><div class="modal"><h3>' + esc(title) + '</h3><div class="modal-body">' + bodyHTML + '</div><div class="btn-row" id="modal-btns"></div></div></div>';
  const btnRow = $("#modal-btns", root);
  (buttons || [{ label: "关闭" }]).forEach(b => {
    const btn = document.createElement("button");
    btn.className = "btn " + (b.cls || ""); btn.textContent = b.label;
    btn.onclick = () => { if (!b.fn || b.fn(root) !== false) root.innerHTML = ""; };
    btnRow.appendChild(btn);
  });
  $(".modal-mask", root).addEventListener("click", e => { if (e.target.classList.contains("modal-mask")) root.innerHTML = ""; });
  typeset($(".modal-body", root));
  return root;
}
function download(name, text, mime) {
  const blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ---------------- 课程索引 ---------------- */
const COURSE = (window.COURSE || []).slice().sort((a, b) => a.order - b.order);
const CH = {}, SEC = {}, EX = {}, TAGMAP = {};
COURSE.forEach(ch => {
  CH[ch.id] = ch;
  (ch.sections || []).forEach(sec => {
    sec._ch = ch.id; SEC[sec.id] = sec;
    (sec.exercises || []).forEach(q => {
      q._sec = sec.id; q._ch = ch.id; EX[q.id] = q;
      (q.tags || []).forEach(t => { (TAGMAP[t] = TAGMAP[t] || { ch: ch.id, qids: [] }).qids.push(q.id); });
    });
  });
});
const ALL_QIDS = Object.keys(EX);
function chapterMastery(chId) {
  const tags = Object.keys(TAGMAP).filter(t => TAGMAP[t].ch === chId && S.mastery[t] && S.mastery[t].attempts > 0);
  if (!tags.length) return 0;
  return tags.reduce((s, t) => s + S.mastery[t].score, 0) / tags.length;
}
function sectionMastery(secId) {
  const sec = SEC[secId]; if (!sec) return 0;
  const tags = [...new Set(sec.exercises.flatMap(q => q.tags || []))].filter(t => S.mastery[t] && S.mastery[t].attempts > 0);
  if (!tags.length) return 0;
  return tags.reduce((s, t) => s + S.mastery[t].score, 0) / tags.length;
}

/* ---------------- 状态存储 ---------------- */
const LS_KEY = "mathlab_state_v1";
function defaultState() {
  return {
    v: 1, createdAt: Date.now(),
    profile: { placementDone: false, level: null, dailyTarget: 12, startChapter: null, exam: null, dayOverrides: {} },
    mastery: {}, qstate: {}, studied: {}, review: {},
    history: [], sessions: [], adjustments: [],
    streak: { days: 0, last: null },
    coach: null, lastStateKey: null, lastSection: null,
    settings: { theme: "light", ai: { enabled: false, endpoint: "http://localhost:11434/v1", model: "", key: "" } }
  };
}
let S;
try { S = JSON.parse(localStorage.getItem(LS_KEY)) || defaultState(); } catch (e) { S = defaultState(); }
if (!S.mastery) S = defaultState();
function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { toast("保存失败：浏览器存储不可用"); } }
/* 遗忘衰减：超过 5 天未接触的知识点缓慢回落 */
(function decay() {
  const now = Date.now(); let changed = false;
  Object.values(S.mastery).forEach(m => {
    if (m.attempts > 0 && m.lastSeen) {
      const idle = (now - m.lastSeen) / DAY;
      if (idle > 5) { const dec = Math.min(8, (idle - 5) * 0.6); if (dec > 0.5) { m.score = Math.max(8, m.score - dec); m.lastSeen = now - 4.5 * DAY; changed = true; } }
    }
  });
  if (changed) save();
})();

/* ---------------- 掌握度模型 ---------------- */
function expectedPerf(score, d) { return 1 / (1 + Math.exp((d * 20 - score) / 15)); }
function fastThreshold(d) { return (25 + d * 30) * 1000; }
function updateMastery(q, ok, hint, t) {
  const deltas = {};
  (q.tags || []).forEach(tag => {
    const m = S.mastery[tag] || (S.mastery[tag] = { score: 25, attempts: 0, correct: 0, lastSeen: 0 });
    const before = m.score;
    const exp = expectedPerf(m.score, q.difficulty);
    let perf = ok ? (hint ? 0.55 : 1) : 0;
    if (ok && !hint && t < fastThreshold(q.difficulty) * 0.6) perf = Math.min(1.1, perf + 0.1);
    const K = m.attempts < 3 ? 16 : 11;
    m.score = clamp(m.score + K * (perf - exp), 0, 100);
    m.attempts++; if (ok) m.correct++; m.lastSeen = Date.now();
    deltas[tag] = m.score - before;
  });
  return deltas;
}

/* ---------------- 间隔复习 ---------------- */
const BOX_MS = [10 * 60000, DAY, 3 * DAY, 7 * DAY, 15 * DAY];
function scheduleReview(qid, ok, hint) {
  const now = Date.now();
  if (!ok || hint) {
    const prev = S.review[qid];
    S.review[qid] = { due: now + BOX_MS[0], box: 0, wrong: (prev ? prev.wrong : 0) + (ok ? 0 : 1) };
  } else if (S.review[qid]) {
    const box = S.review[qid].box + 1;
    if (box >= BOX_MS.length) delete S.review[qid];
    else S.review[qid] = { due: now + BOX_MS[box], box, wrong: S.review[qid].wrong };
  }
}
function dueReviewIds() {
  const now = Date.now();
  return Object.keys(S.review).filter(id => EX[id] && inScopeQ(EX[id]) && S.review[id].due <= now).sort((a, b) => S.review[a].due - S.review[b].due);
}

/* ---------------- 学习状态实时检测 ---------------- */
function recentHistory(n) {
  const now = Date.now();
  return S.history.slice(-n).filter(h => now - h.ts < 3 * 3600000);
}
function baselineTime(d) {
  const ts = S.history.filter(h => h.ok && Math.abs(h.d - d) <= 1).map(h => h.t);
  return ts.length >= 5 ? median(ts) : (25 + d * 30) * 1000;
}
function detectState() {
  const r = recentHistory(10);
  if (r.length < 4) return { key: "new", label: "热身中", cls: "", bias: 0, advice: "完成几道题后，系统将根据正确率与用时实时识别你的状态。" };
  const acc = r.filter(h => h.ok).length / r.length;
  const ratio = r.reduce((s, h) => s + h.t / baselineTime(h.d), 0) / r.length;
  let ws = 0; for (let i = r.length - 1; i >= 0 && !r[i].ok; i--) ws++;
  if (acc >= 0.85 && ratio <= 1.2) return { key: "great", label: "状态极佳", cls: "s-great", bias: 1, advice: "正确率高且用时短，系统已自动上调题目难度。可以去「应试模拟」检验实战能力。" };
  if (ws >= 3 || acc <= 0.4) return { key: "bad", label: "连续受挫", cls: "s-bad", bias: -1, advice: "检测到连续错误，系统已自动下调难度。建议先回看本节讲解与例题，再回来练习。" };
  if (ratio >= 1.8 && acc < 0.7) return { key: "tired", label: "疲劳信号", cls: "s-warn", bias: -1, advice: "用时明显变长且正确率下降，可能是疲劳。建议休息 5 分钟，系统已临时降低难度。" };
  if (acc < 0.65) return { key: "wobble", label: "略有波动", cls: "s-warn", bias: 0, advice: "正确率有波动，放慢节奏，做题前先看提示对应的知识点讲解。" };
  return { key: "ok", label: "平稳推进", cls: "s-ok", bias: 0, advice: "节奏稳定，保持当前难度继续推进。" };
}
function coachActive() { return S.coach && S.coach.until > Date.now(); }
/* ---------------- 期末冲刺模式 ---------------- */
function dateKey(ts) {
  const d = new Date(ts || Date.now());
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dayType(ts) {
  const key = dateKey(ts);
  const ov = S.profile.dayOverrides && S.profile.dayOverrides[key];
  if (ov === "off" || ov === "work") return { work: ov === "work", manual: true, key };
  const dow = new Date(ts || Date.now()).getDay();
  return { work: dow >= 1 && dow <= 5, manual: false, key };
}
function examActive() { return !!(S.profile.exam && S.profile.exam.date && Array.isArray(S.profile.exam.scope) && S.profile.exam.scope.length); }
function inScopeCh(cid) { return !examActive() || S.profile.exam.scope.includes(cid); }
function inScopeQ(q) { return inScopeCh(q._ch); }
function examDaysLeft() {
  if (!examActive()) return null;
  const end = new Date(S.profile.exam.date + "T23:59:59");
  return Math.max(0, Math.ceil((end - Date.now()) / DAY));
}
function examPhase() {
  if (!examActive()) return null;
  const left = examDaysLeft();
  if (left <= 0) return { key: "done", label: "考试结束", advice: "考试已结束，可在设置中关闭冲刺模式或设定新目标。" };
  if (left <= 2) return { key: "rest", label: "考前调整", advice: "只看错题本与公式清单，轻量复习，保证睡眠，不再刷新题。" };
  if (left <= 11) return { key: "sprint", label: "第三阶段 · 真题冲刺", advice: "每 1~2 天一套限时模拟卷（期末范围），按失分定位回补知识点，错题当天清零。" };
  if (left <= 24) return { key: "boost", label: "第二阶段 · 强化突破", advice: "主攻薄弱知识点与错题二刷，每周 2 次限时模拟，综合题占比提高。" };
  return { key: "base", label: "第一阶段 · 基础过关", advice: "按章节顺序精读讲解 + 例题 + 自适应练习，每天 1~2 节，当日错题当日复习。" };
}
function scopeProgress() {
  let total = 0, done = 0;
  COURSE.forEach(ch => { if (!inScopeCh(ch.id)) return; ch.sections.forEach(s => { total++; if (S.studied[s.id]) done++; }); });
  return { total, done };
}
function effectiveBias() {
  const st = detectState();
  return clamp(st.bias + (coachActive() ? (S.coach.bias || 0) : 0), -2, 2);
}
function targetDiff(score) { return clamp(Math.round(1 + score / 25) + effectiveBias(), 1, 5); }
function logAdjust(msg, kind) {
  S.adjustments.unshift({ ts: Date.now(), msg, kind: kind || "auto" });
  S.adjustments = S.adjustments.slice(0, 60);
}
function checkStateChange() {
  const st = detectState();
  if (st.key !== S.lastStateKey && st.key !== "new") {
    if (st.key === "great") logAdjust("检测到状态极佳（正确率≥85% 且用时短），难度自动 +1。", "up");
    if (st.key === "bad") logAdjust("检测到连续受挫，难度自动 −1，并建议回看讲解。", "down");
    if (st.key === "tired") logAdjust("检测到疲劳信号（用时拉长、正确率下降），难度自动 −1，建议休息。", "down");
    S.lastStateKey = st.key; save();
  }
  return st;
}

/* ---------------- 每日动态计划 ---------------- */
function yesterdayStats() {
  const yk = dayKey(Date.now() - DAY);
  const hs = S.history.filter(h => dayKey(h.ts) === yk);
  return { n: hs.length, ok: hs.filter(h => h.ok).length };
}
function todayStats() {
  const tk = dayKey(Date.now());
  const hs = S.history.filter(h => dayKey(h.ts) === tk);
  return { n: hs.length, ok: hs.filter(h => h.ok).length };
}
function computePlan() {
  const due = dueReviewIds();
  const y = yesterdayStats();
  let factor = 1, reason = "按标准节奏推进：新练 + 到期复习。";
  if (y.n >= 6) {
    const a = y.ok / y.n;
    if (a >= 0.85) { factor = 1.25; reason = "昨日正确率 " + pct(a) + "，掌握良好：今日新练任务上调 25%，题目难度上浮。"; }
    else if (a < 0.6) { factor = 0.7; reason = "昨日正确率 " + pct(a) + "，偏低：今日新练任务下调 30%，优先完成复习巩固。"; }
    else reason = "昨日正确率 " + pct(a) + "，保持标准任务量。";
  }
  if (coachActive() && S.coach.message) reason += " 教练处方：" + S.coach.message;
  const phase = examPhase();
  if (phase && phase.key !== "done") reason = "距「" + (S.profile.exam.name || "考试") + "」还有 " + examDaysLeft() + " 天（" + phase.label + "）。" + reason;
  const base = (coachActive() && S.coach.daily) || S.profile.dailyTarget || 12;
  /* 周末两天占一周任务量 40%，五个工作日占 60% → 休息日单日 ×1.4，工作日单日 ×0.84 */
  const dt = dayType();
  const isWkend = !dt.work;
  const dayFactor = isWkend ? 1.4 : 0.84;
  const newTarget = Math.max(4, Math.round(base * factor * dayFactor));
  const scores = Object.values(S.mastery).filter(m => m.attempts > 0).map(m => m.score);
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 25;
  const reviewTarget = Math.min(due.length, 8);
  const minutes = Math.round(newTarget * 4 + reviewTarget * 2 + (phase && phase.key === "base" ? 45 : phase && (phase.key === "sprint" || phase.key === "boost") ? 35 : 15));
  return { due, newTarget, reason: reason + (isWkend ? " 今天按休息日档：周末两天承担一周 40% 的任务量" : " 今天按工作日档：五个工作日承担一周 60% 的任务量") + (dt.manual ? "（手动指定）" : "（自动识别）") + "。", targetDiff: targetDiff(avg), reviewTarget, phase, isWkend, minutes };
}
function nextSection() {
  for (const ch of COURSE) { if (!inScopeCh(ch.id)) continue; for (const sec of ch.sections) if (!S.studied[sec.id]) return sec; }
  let best = null, bs = 101;
  for (const ch of COURSE) { if (!inScopeCh(ch.id)) continue; for (const sec of ch.sections) { const m = sectionMastery(sec.id); if (m < bs) { bs = m; best = sec; } } }
  return best || (COURSE[0] && COURSE[0].sections[0]);
}
function weakTags(n) {
  return Object.keys(S.mastery).filter(t => S.mastery[t].attempts >= 2 && (!TAGMAP[t] || inScopeCh(TAGMAP[t].ch)))
    .sort((a, b) => S.mastery[a].score - S.mastery[b].score).slice(0, n || 5);
}
function touchStreak() {
  const tk = dayKey(Date.now());
  if (S.streak.last === tk) return;
  S.streak.days = (S.streak.last === dayKey(Date.now() - DAY)) ? S.streak.days + 1 : 1;
  S.streak.last = tk;
}

/* ---------------- 判题 ---------------- */
function normalizeText(s) {
  return String(s == null ? "" : s).trim()
    .replace(/[\uFF01-\uFF5E]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
    .replace(/\u3000/g, " ").replace(/[，。；：]/g, m => ({ "，": ",", "。": ".", "；": ";", "：": ":" }[m] || m))
    .replace(/\s+/g, "").toLowerCase();
}
function parseNumber(s) {
  const t = String(s).trim().replace(/[，,\s]/g, "");
  const frac = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (frac) { const den = parseFloat(frac[2]); if (den !== 0) return parseFloat(frac[1]) / den; }
  const v = Number(t);
  return isFinite(v) ? v : NaN;
}
function grade(q, ans) {
  if (q.type === "choice") return Number(ans) === q.answer;
  if (q.type === "numeric") {
    const v = parseNumber(ans);
    if (isNaN(v)) return false;
    const tol = q.tolerance != null ? q.tolerance : 1e-4;
    return Math.abs(v - q.answer) <= Math.max(tol, tol * Math.abs(q.answer));
  }
  const acc = Array.isArray(q.answer) ? q.answer : [String(q.answer)];
  const na = normalizeText(ans);
  return acc.some(a => normalizeText(a) === na);
}
function answerText(q) {
  if (q.type === "choice") return "选项 " + "ABCD"[q.answer] + "：" + (q.options[q.answer] || "");
  if (q.type === "numeric") return String(q.answer);
  return (Array.isArray(q.answer) ? q.answer[0] : String(q.answer));
}

/* ---------------- 选题引擎 ---------------- */
function pickAdaptive(pool, used, target) {
  const cand = pool.filter(id => !used.has(id) && EX[id]);
  if (!cand.length) return null;
  const scored = cand.map(id => {
    const q = EX[id], qs = S.qstate[id];
    let pri = Math.abs(q.difficulty - target) * 2;
    if (!qs || !qs.attempts) pri -= 1.5;                 // 优先新题
    else if (qs.lastCorrect === false) pri -= 2;          // 其次错题
    if (S.review[id] && S.review[id].due <= Date.now()) pri -= 3; // 到期复习最优先
    if (coachActive() && (S.coach.focus || []).some(t => (q.tags || []).includes(t))) pri -= 2;
    return { id, pri: pri + Math.random() * 0.8 };
  });
  scored.sort((a, b) => a.pri - b.pri);
  return scored[0].id;
}
function buildSectionPool(secId) {
  const sec = SEC[secId];
  const pool = sec.exercises.map(q => q.id);
  const weak = weakTags(3).filter(t => TAGMAP[t].ch === sec._ch);
  weak.forEach(t => TAGMAP[t].qids.forEach(id => { if (!pool.includes(id)) pool.push(id); }));
  return pool;
}

/* ---------------- 会话（练习/摸底/考试/复习） ---------------- */
let session = null;
let examTimer = null;
function clearExamTimer() { if (examTimer) { clearInterval(examTimer); examTimer = null; } }

function startSession(cfg) {
  session = Object.assign({
    mode: "practice", title: "", total: 8, done: 0, results: [],
    bias: 0, startTs: Date.now(), qStart: Date.now(), hint: false, guessFlag: false,
    answered: false, current: null, used: new Set(), pool: [], fixed: null,
    examAnswers: null, examIdx: 0, examEnd: 0, deltas: {}
  }, cfg);
  if (session.mode === "exam") {
    session.examAnswers = session.fixed.map(() => ({ ans: null, ok: null, t: 0 }));
    session.examEnd = Date.now() + session.minutes * 60000;
    clearExamTimer();
    examTimer = setInterval(() => {
      const left = session.examEnd - Date.now();
      const clock = $("#exam-clock");
      if (clock) {
        clock.textContent = fmtClock(left);
        clock.classList.toggle("urgent", left < 60000);
      }
      if (left <= 0) { finishExam(true); }
    }, 500);
  }
  session.qStart = Date.now();
  renderPractice();
}
function fmtClock(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
function sessionNextId() {
  if (session.fixed) return session.fixed[session.done] || null;
  const tags = session.secId ? [...new Set(SEC[session.secId].exercises.flatMap(q => q.tags || []))] : (session.tag ? [session.tag] : []);
  const scores = tags.map(t => S.mastery[t]).filter(Boolean).map(m => m.score);
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 25;
  const target = clamp(targetDiff(avg) + session.bias, 1, 5);
  let id = pickAdaptive(session.pool, session.used, target);
  if (!id) { // 池尽：允许重做错题
    const again = session.pool.filter(x => S.qstate[x] && S.qstate[x].lastCorrect === false);
    id = again.length ? again[Math.floor(Math.random() * again.length)] : null;
  }
  return id;
}

/* ---------------- 练习渲染 ---------------- */
function renderPractice() {
  const v = $("#view");
  if (!session) { location.hash = "#/home"; return; }
  if (session.mode === "exam") { renderExamQuestion(); return; }
  const id = sessionNextId();
  if (!id || session.done >= session.total) { renderSessionSummary(); return; }
  session.current = id; session.used.add(id);
  session.answered = false; session.hint = false; session.qStart = Date.now();
  const q = EX[id];
  const sec = SEC[q._sec], ch = CH[q._ch];
  const st = detectState();
  v.innerHTML =
    '<div class="practice-top">' +
      '<button class="btn btn-sm" id="quit-session">← 退出</button>' +
      '<div class="practice-progress"><div class="muted small">' + esc(session.title || (ch.title + " · " + sec.title)) + '</div>' +
      '<div class="progress mt" style="margin-top:6px"><i style="width:' + (session.done / session.total * 100) + '%"></i></div></div>' +
      '<div class="muted small">第 ' + (session.done + 1) + ' / ' + session.total + ' 题</div>' +
    '</div>' +
    '<div class="card">' +
      '<div class="q-meta">' +
        '<span class="tag tag-accent">' + esc(q.type === "choice" ? "选择题" : q.type === "numeric" ? "数值题" : "填空题") + '</span>' +
        '<span class="diff-stars" title="难度 ' + q.difficulty + '/5">' + "★".repeat(q.difficulty) + "☆".repeat(5 - q.difficulty) + '</span>' +
        (q.tags || []).map(t => '<span class="tag">' + esc(t) + '</span>').join("") +
        '<span class="tag ' + (q.style === "考研" ? "tag-purple" : q.style === "概念" ? "tag-blue" : "tag-gold") + '">' + esc(q.style || "期末") + '风格</span>' +
        '<span class="q-timer" id="q-timer">0 秒</span>' +
      '</div>' +
      '<div class="q-stem prose" id="q-stem">' + q.stem + '</div>' +
      '<div id="answer-area"></div>' +
      '<div id="hint-area"></div>' +
      '<div class="btn-row" id="action-row">' +
        (session.mode === "placement" ? '<button class="btn" id="guess-btn">🎲 不会，蒙一个（不计入水平画像）</button>' : '<button class="btn" id="hint-btn">💡 看提示（掌握度加成减半）</button>') +
        '<button class="btn btn-primary" id="submit-btn" disabled>提交答案</button>' +
      '</div>' +
      '<div id="feedback-area"></div>' +
      (st.key === "bad" || st.key === "tired" ? '<div class="coach-note">⚠ ' + esc(st.advice) + '</div>' : "") +
    '</div>';
  const area = $("#answer-area");
  if (q.type === "choice") {
    area.innerHTML = '<div class="options">' + q.options.map((o, i) =>
      '<button class="option" data-i="' + i + '"><span class="opt-letter">' + "ABCD"[i] + '</span><span class="opt-body">' + o + '</span></button>').join("") + '</div>';
    $$(".option", area).forEach(btn => btn.onclick = () => {
      if (session.answered) return;
      $$(".option", area).forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      $("#submit-btn").disabled = false;
    });
  } else {
    area.innerHTML = '<div class="answer-input-row"><input class="answer-input" id="ans-input" autocomplete="off" placeholder="' +
      (q.type === "numeric" ? "输入数值，如 0.5 或 1/2" : "填写答案") + '"><span class="muted small">' +
      (q.type === "numeric" ? "支持小数与分数" : "") + '</span></div>';
    const inp = $("#ans-input");
    inp.addEventListener("input", () => { $("#submit-btn").disabled = !inp.value.trim(); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter" && !$("#submit-btn").disabled) $("#submit-btn").click(); });
    setTimeout(() => inp.focus(), 50);
  }
  const hintBtn = $("#hint-btn");
  if (hintBtn) hintBtn.onclick = () => {
    session.hint = true;
    $("#hint-area").innerHTML = '<div class="hint-box">💡 ' + q.hint + '</div>';
    typeset($("#hint-area"));
    hintBtn.disabled = true;
  };
  const guessBtn = $("#guess-btn");
  if (guessBtn) guessBtn.onclick = () => {
    const hasAns = q.type === "choice" ? !!$(".option.selected") : !!($("#ans-input") && $("#ans-input").value.trim());
    if (!hasAns) { toast("先选一个你觉得最可能的答案，再点「蒙一个」"); return; }
    session.guessFlag = true;
    submitPractice();
  };
  $("#submit-btn").onclick = submitPractice;
  $("#quit-session").onclick = () => { const sid = session && session.secId; session = null; location.hash = sid ? "#/learn/" + sid : "#/home"; };
  typeset(v);
  startQTimer();
}
let qTimer = null;
function startQTimer() {
  if (qTimer) clearInterval(qTimer);
  qTimer = setInterval(() => {
    const el = $("#q-timer");
    if (!el || !session) { clearInterval(qTimer); qTimer = null; return; }
    el.textContent = fmtTime(Date.now() - session.qStart);
  }, 1000);
}
function submitPractice() {
  if (!session || session.answered) return;
  const q = EX[session.current];
  let ans;
  if (q.type === "choice") {
    const sel = $(".option.selected");
    if (!sel) return;
    ans = Number(sel.dataset.i);
  } else {
    ans = $("#ans-input").value;
    if (!String(ans).trim()) return;
  }
  session.answered = true;
  const t = Date.now() - session.qStart;
  const ok = grade(q, ans);
  /* 记录 */
  S.history.push({ ts: Date.now(), qid: q.id, ok, t, d: q.difficulty, hint: session.hint, mode: session.mode });
  if (S.history.length > 3000) S.history = S.history.slice(-2500);
  const qs = S.qstate[q.id] || (S.qstate[q.id] = { attempts: 0, correct: 0 });
  qs.attempts++; if (ok) qs.correct++;
  qs.lastCorrect = ok; qs.lastAt = Date.now();
  const deltas = updateMastery(q, ok, session.hint, t);
  Object.keys(deltas).forEach(k => { session.deltas[k] = (session.deltas[k] || 0) + deltas[k]; });
  if (session.mode !== "placement") scheduleReview(q.id, ok, session.hint);
  touchStreak();
  session.results.push({ qid: q.id, ok, t, hint: session.hint, guessed: !!session.guessFlag });
  session.guessFlag = false;
  session.done++;
  const st = checkStateChange();
  if (st.key === "bad") session.bias = -1;
  else if (st.key === "tired") session.bias = -1;
  else if (st.key === "great") session.bias = 1;
  else session.bias = 0;
  save(); refreshChrome();
  /* 反馈 UI */
  $$(".option").forEach(b => {
    b.classList.add("disabled");
    const i = Number(b.dataset.i);
    if (i === q.answer) b.classList.add("correct");
    else if (b.classList.contains("selected")) b.classList.add("wrong");
  });
  const inp = $("#ans-input"); if (inp) inp.disabled = true;
  $("#action-row").innerHTML = '<button class="btn btn-primary" id="next-btn">' + (session.done >= session.total ? "查看本次总结 →" : "下一题 →") + '</button>';
  const fb = $("#feedback-area");
  fb.innerHTML =
    '<div class="feedback ' + (ok ? "ok" : "no") + '">' +
      '<div class="feedback-title">' + (ok ? "✔ 回答正确" : "✘ 回答错误") +
        '<span class="muted small">用时 ' + fmtTime(t) + (session.hint ? " · 使用了提示" : "") + '</span></div>' +
      (!ok ? '<div class="small">正确答案：<strong>' + answerText(q) + '</strong></div>' : "") +
      '<div class="sol prose">' + q.solution + '</div>' +
    '</div>';
  typeset(fb);
  if (session.mode === "practice" || session.mode === "review") {
    const canLocal = aiEnabled();
    fb.insertAdjacentHTML("beforeend",
      '<div class="btn-row" style="margin-top:10px">' +
        (canLocal ? '<button class="btn btn-sm btn-purple" id="ai-explain-btn">🤖 让本地 AI 给我讲这道题</button>' : "") +
        '<button class="btn btn-sm" id="copy-ai-btn">📋 复制本题去问 AI 教练</button>' +
      '</div><div id="ai-explain-box"></div>');
    if (canLocal) $("#ai-explain-btn").onclick = () => aiExplain(q, q.type === "choice" ? "ABCD"[ans] : ans, $("#ai-explain-box"), $("#ai-explain-btn"));
    $("#copy-ai-btn").onclick = async () => {
      const txt = askCoachText(q, ans, ok);
      const done = await copyText(txt);
      if (done) toast("已复制！粘贴到 AI 教练对话（比如我们的聊天）发送即可");
      else modal("手动复制", '<p class="muted small">浏览器限制了自动复制，请全选下方文本手动复制：</p><textarea class="code" style="height:220px" onclick="this.select()">' + esc(txt) + '</textarea>');
    };
  }
  $("#next-btn").onclick = () => {
    if (session.mode === "placement" && session.done >= session.total) { finishPlacement(); return; }
    renderPractice();
  };
  $("#next-btn").focus();
}

/* ---------------- 练习总结 ---------------- */
function renderSessionSummary() {
  if (qTimer) { clearInterval(qTimer); qTimer = null; }
  const rs = session.results;
  const okN = rs.filter(r => r.ok).length;
  const avgT = rs.length ? rs.reduce((s, r) => s + r.t, 0) / rs.length : 0;
  const acc = rs.length ? okN / rs.length : 0;
  S.sessions.unshift({ ts: Date.now(), mode: session.mode, title: session.title, total: rs.length, ok: okN, avgT: Math.round(avgT), dur: Date.now() - session.startTs });
  S.sessions = S.sessions.slice(0, 120);
  save();
  const deltas = Object.entries(session.deltas).sort((a, b) => b[1] - a[1]);
  const st = detectState();
  let advice;
  if (acc >= 0.85) advice = "掌握出色！建议进入下一节，或到「应试模拟」限时检验。";
  else if (acc >= 0.6) advice = "基本掌握，但仍有漏洞。错题已加入复习队列（10 分钟后到期），建议明天前完成复习。";
  else advice = "正确率偏低，建议先回看讲解与例题，再做一轮基础题。系统已为你下调后续难度。";
  const mode = session.mode, secId = session.secId, tag = session.tag;
  $("#view").innerHTML =
    '<div class="card session-summary">' +
      '<h3>本次训练总结</h3>' +
      '<div class="session-score">' + okN + ' / ' + rs.length + '</div>' +
      '<div class="muted">正确率 ' + pct(acc) + ' · 平均用时 ' + fmtTime(avgT) + ' · 总时长 ' + fmtTime(Date.now() - session.startTs) + '</div>' +
      '<div class="coach-note" style="text-align:left">📋 ' + esc(advice) + '</div>' +
      (deltas.length ? '<div class="delta-list"><div class="muted small mb">知识点掌握度变化</div>' +
        deltas.map(([t, d]) => '<div class="delta-item"><span>' + esc(t) + '</span><span class="' + (d >= 0 ? "delta-up" : "delta-down") + '">' + (d >= 0 ? "+" : "") + d.toFixed(1) + ' → ' + S.mastery[t].score.toFixed(0) + '</span></div>').join("") + '</div>' : "") +
      '<div class="btn-row" style="justify-content:center">' +
        (secId ? '<button class="btn" id="again-btn">再练一组（自适应）</button><button class="btn" id="back-learn">回看讲解</button>' : "") +
        (tag ? '<button class="btn" id="again-btn">再练一组</button>' : "") +
        '<button class="btn btn-primary" id="home-btn">返回主页</button>' +
      '</div>' +
    '</div>' +
    '<div class="card"><h3>逐题回顾</h3>' +
      rs.map((r, i) => {
        const q = EX[r.qid];
        return '<div class="review-item"><span class="tag ' + (r.ok ? "tag-accent" : "tag-red") + '">' + (r.ok ? "✔" : "✘") + '</span>' +
          '<div class="review-body"><div class="review-stem">' + (i + 1) + '. ' + q.stem.replace(/<[^>]+>/g, "").slice(0, 60) + '…</div>' +
          '<div class="muted small">' + esc((q.tags || []).join(" · ")) + ' · 难度 ' + q.difficulty + ' · ' + fmtTime(r.t) + '</div></div>' +
          '<button class="btn btn-sm" data-redo="' + q.id + '">重做</button></div>';
      }).join("") +
    '</div>';
  typeset($("#view"));
  const again = $("#again-btn");
  if (again) again.onclick = () => {
    if (secId) startSession({ mode: "practice", secId, title: SEC[secId].title, total: 8, pool: buildSectionPool(secId) });
    else if (tag) startSession({ mode: "practice", tag, title: "专项：" + tag, total: 8, pool: TAGMAP[tag].qids.slice() });
  };
  const bl = $("#back-learn"); if (bl) bl.onclick = () => { location.hash = "#/learn/" + secId; };
  $("#home-btn").onclick = () => { session = null; location.hash = "#/home"; };
  $$("[data-redo]").forEach(b => b.onclick = () => {
    const q = EX[b.dataset.redo];
    startSession({ mode: "practice", secId: q._sec, title: "重做：" + SEC[q._sec].title, total: 1, fixed: [q.id], pool: [q.id] });
  });
  session = null;
}

/* ---------------- 摸底测试 ---------------- */
function buildPlacement() {
  const ids = [];
  COURSE.filter(ch => inScopeCh(ch.id)).forEach(ch => {
    const qs = ch.sections.flatMap(s => s.exercises).filter(q => q.type !== "fill" && q.difficulty >= 2 && q.difficulty <= 3);
    if (qs.length) ids.push(qs[Math.floor(Math.random() * qs.length)].id);
  });
  ["ch1", "ch3", "ch5"].forEach(cid => {
    const ch = CH[cid]; if (!ch) return;
    const qs = ch.sections.flatMap(s => s.exercises).filter(q => q.type !== "fill" && q.difficulty >= 4 && !ids.includes(q.id));
    if (qs.length) ids.push(qs[Math.floor(Math.random() * qs.length)].id);
  });
  return ids.slice(0, 12);
}
function finishPlacement() {
  const rs = session.results;
  const perCh = {};
  rs.forEach(r => { const cid = EX[r.qid]._ch; (perCh[cid] = perCh[cid] || { n: 0, ok: 0 }).n++; if (r.ok && !r.guessed) perCh[cid].ok++; });
  Object.keys(perCh).forEach(cid => {
    const ratio = perCh[cid].ok / perCh[cid].n;
    Object.keys(TAGMAP).filter(t => TAGMAP[t].ch === cid).forEach(t => {
      const m = S.mastery[t] || (S.mastery[t] = { score: 25, attempts: 0, correct: 0, lastSeen: 0 });
      if (m.attempts === 0) { m.score = 18 + 55 * ratio; m.attempts = 1; m.correct = ratio >= 0.5 ? 1 : 0; m.lastSeen = Date.now(); }
    });
  });
  const totalOk = rs.filter(r => r.ok).length;
  const effOk = rs.filter(r => r.ok && !r.guessed).length;
  const guessN = rs.filter(r => r.guessed).length;
  S.profile.placementDone = true;
  S.profile.level = Math.round(effOk / rs.length * 100);
  let start = COURSE[0];
  for (const ch of COURSE) { const p = perCh[ch.id]; if (p && p.ok / p.n < 0.7) { start = ch; break; } }
  S.profile.startChapter = start.id;
  logAdjust("完成摸底测试（有效正确率 " + pct(effOk / rs.length) + (guessN ? "，含蒙题 " + guessN + " 道不计入画像" : "") + "），已生成个性化起点：「" + start.title + "」。", "plan");
  S.sessions.unshift({ ts: Date.now(), mode: "placement", title: "摸底测试", total: rs.length, ok: effOk, avgT: Math.round(rs.reduce((s, r) => s + r.t, 0) / rs.length), dur: Date.now() - session.startTs });
  save();
  $("#view").innerHTML =
    '<div class="card session-summary"><h3>摸底测试结果</h3>' +
      '<div class="session-score">' + S.profile.level + '<span style="font-size:1.2rem"> 分</span></div>' +
      '<div class="muted">系统已根据结果初始化各章掌握度，并为你规划起点。' + (guessN ? '<br>实际答对 ' + totalOk + ' 题，其中 ' + guessN + ' 题为蒙题——蒙对不计入水平画像，后续练习会自动校准。' : '') + '</div>' +
      '<div class="coach-note" style="text-align:left">🎯 推荐起点：<strong>' + esc(start.title) + '</strong>。' +
      (S.profile.level >= 80 ? "你的基础相当扎实，可以快速过讲解、直接刷题，并尽早进入应试模拟。" : S.profile.level >= 50 ? "你有一定基础，建议按推荐起点逐节学习，讲解与练习并重。" : "建议从推荐起点开始，先精读讲解与例题，再做题巩固，系统会自动放慢节奏。") + '</div>' +
      '<div class="delta-list">' + COURSE.map(ch => {
        const p = perCh[ch.id]; const r = p ? p.ok / p.n : null;
        return '<div class="delta-item"><span>' + esc(ch.title) + '</span><span>' + (r == null ? "未测" : pct(r)) + '</span></div>';
      }).join("") + '</div>' +
      '<div class="btn-row" style="justify-content:center"><button class="btn btn-primary btn-lg" id="go-start">从推荐起点开始学习 →</button>' +
      '<button class="btn" id="go-home">返回主页</button></div>' +
    '</div>';
  $("#go-start").onclick = () => { location.hash = "#/chapter/" + start.id; };
  $("#go-home").onclick = () => { location.hash = "#/home"; };
  session = null;
  refreshChrome();
}

/* ---------------- 应试模拟 ---------------- */
function renderExamConfig() {
  const v = $("#view");
  v.innerHTML =
    '<div class="page-head"><h2>应试模拟</h2><div class="muted">限时、无提示、交卷后才出解析——还原真实考试压力，锻炼应试能力。</div></div>' +
    '<div class="card"><h3>组卷设置</h3>' +
      '<div class="form-row"><label>范围</label><select id="exam-scope">' +
        (examActive() ? '<option value="exam" selected>🎯 期末范围（第 ' + S.profile.exam.scope.map(id => CH[id] ? CH[id].order : "?").join("、") + ' 章）</option>' : "") +
        '<option value="all"' + (examActive() ? "" : " selected") + '>综合卷（全部章节）</option>' +
        COURSE.map(ch => '<option value="' + ch.id + '">' + esc(ch.title) + '</option>').join("") + '</select></div>' +
      '<div class="form-row"><label>题量</label><select id="exam-n"><option value="8">8 题（快速测）</option><option value="10" selected>10 题（标准测）</option><option value="15">15 题（大题量）</option></select></div>' +
      '<div class="form-row"><label>限时</label><select id="exam-min"><option value="0">自动（每题 2.5 分钟）</option><option value="15">15 分钟</option><option value="30">30 分钟</option><option value="45">45 分钟</option></select></div>' +
      '<div class="muted small">组卷策略：按你的掌握度自适应抽样，覆盖基础到中高档题；薄弱知识点会适当多抽。考试中可随时切换题目、标记跳过。</div>' +
      '<div class="btn-row"><button class="btn btn-primary btn-lg" id="start-exam">开始考试 ⏱</button></div>' +
    '</div>' +
    (S.sessions.filter(s => s.mode === "exam").length ?
      '<div class="card"><h3>历史成绩</h3><table class="data"><thead><tr><th>时间</th><th>范围</th><th>得分</th><th>正确率</th><th>用时</th></tr></thead><tbody>' +
      S.sessions.filter(s => s.mode === "exam").slice(0, 10).map(s =>
        '<tr><td>' + fmtDate(s.ts) + '</td><td>' + esc(s.title || "综合") + '</td><td>' + s.ok + '/' + s.total + '</td><td>' + pct(s.ok / s.total) + '</td><td>' + fmtTime(s.dur) + '</td></tr>').join("") +
      '</tbody></table></div>' : "");
  $("#start-exam").onclick = () => {
    const scope = $("#exam-scope").value, n = Number($("#exam-n").value);
    let min = Number($("#exam-min").value); if (!min) min = Math.round(n * 2.5);
    let pool = (scope === "exam" ? ALL_QIDS.filter(id => inScopeQ(EX[id])) : scope === "all" ? ALL_QIDS : CH[scope].sections.flatMap(s => s.exercises.map(q => q.id)))
      .filter(id => EX[id].type !== "fill");
    const target = targetDiff(scope === "exam" || scope === "all" ? (S.profile.level || 40) : chapterMastery(scope));
    const picked = [];
    const used = new Set();
    for (let i = 0; i < n; i++) {
      const t = clamp(target + (i % 3 === 0 ? 1 : i % 3 === 1 ? 0 : -1), 1, 5);
      const id = pickAdaptive(pool, used, t);
      if (!id) break;
      used.add(id); picked.push(id);
    }
    if (picked.length < 3) { toast("该范围题目不足，请先学习更多章节"); return; }
    startSession({ mode: "exam", fixed: shuffle(picked), total: picked.length, minutes: min, title: scope === "exam" ? "期末范围卷" : scope === "all" ? "综合卷" : CH[scope].title });
  };
}
function renderExamQuestion() {
  const v = $("#view");
  const i = session.examIdx, id = session.fixed[i], q = EX[id];
  const a = session.examAnswers[i];
  v.innerHTML =
    '<div class="practice-top">' +
      '<button class="btn btn-sm" id="exam-quit">放弃考试</button>' +
      '<div class="muted small">' + esc(session.title) + ' · 第 ' + (i + 1) + ' / ' + session.total + ' 题</div>' +
      '<div style="margin-left:auto"></div><div class="exam-clock" id="exam-clock">' + fmtClock(session.examEnd - Date.now()) + '</div>' +
      '<button class="btn btn-sm btn-danger" id="exam-finish">交卷</button>' +
    '</div>' +
    '<div class="exam-dots">' + session.fixed.map((_, j) =>
      '<button class="exam-dot' + (session.examAnswers[j].ans != null ? " answered" : "") + (j === i ? " current" : "") + '" data-j="' + j + '">' + (j + 1) + '</button>').join("") + '</div>' +
    '<div class="card">' +
      '<div class="q-meta"><span class="tag tag-accent">' + esc(q.type === "choice" ? "选择题" : "数值题") + '</span>' +
        '<span class="diff-stars">' + "★".repeat(q.difficulty) + "☆".repeat(5 - q.difficulty) + '</span>' +
        (q.tags || []).map(t => '<span class="tag">' + esc(t) + '</span>').join("") + '</div>' +
      '<div class="q-stem prose">' + q.stem + '</div>' +
      '<div id="answer-area"></div>' +
      '<div class="btn-row"><button class="btn" id="exam-prev" ' + (i === 0 ? "disabled" : "") + '>← 上一题</button>' +
      '<button class="btn btn-primary" id="exam-next">' + (i === session.total - 1 ? "回到第一题检查" : "下一题 →") + '</button></div>' +
    '</div>';
  const area = $("#answer-area");
  if (q.type === "choice") {
    area.innerHTML = '<div class="options">' + q.options.map((o, k) =>
      '<button class="option' + (a.ans === k ? " selected" : "") + '" data-i="' + k + '"><span class="opt-letter">' + "ABCD"[k] + '</span><span class="opt-body">' + o + '</span></button>').join("") + '</div>';
    $$(".option", area).forEach(btn => btn.onclick = () => {
      saveExamTime(i);
      a.ans = Number(btn.dataset.i); a.ok = grade(q, a.ans);
      $$(".option", area).forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      updateExamDots();
    });
  } else {
    area.innerHTML = '<div class="answer-input-row"><input class="answer-input" id="ans-input" autocomplete="off" placeholder="输入数值，如 0.5 或 1/2" value="' + esc(a.ans == null ? "" : a.ans) + '"></div>';
    const inp = $("#ans-input");
    inp.addEventListener("input", () => { a.ans = inp.value; a.ok = inp.value.trim() ? grade(q, inp.value) : null; updateExamDots(); });
    setTimeout(() => inp.focus(), 50);
  }
  const saveExamTime = (idx) => { session.examAnswers[idx].t += Date.now() - session.qStart; session.qStart = Date.now(); };
  const goto = (j) => { saveExamTime(i); session.examIdx = clamp(j, 0, session.total - 1); session.qStart = Date.now(); renderExamQuestion(); };
  $("#exam-prev").onclick = () => goto(i - 1);
  $("#exam-next").onclick = () => goto(i === session.total - 1 ? 0 : i + 1);
  $$(".exam-dot").forEach(d => d.onclick = () => goto(Number(d.dataset.j)));
  $("#exam-quit").onclick = () => {
    modal("放弃考试？", "<p>本次考试不会记录成绩。</p>", [
      { label: "继续考试" },
      { label: "放弃", cls: "btn-danger", fn: () => { clearExamTimer(); session = null; location.hash = "#/exam"; } }
    ]);
  };
  $("#exam-finish").onclick = () => {
    const unanswered = session.examAnswers.filter(x => x.ans == null || x.ans === "").length;
    modal("确认交卷？", "<p>" + (unanswered ? "还有 <strong>" + unanswered + "</strong> 题未作答。" : "全部题目已作答。") + "交卷后立即出分与解析。</p>", [
      { label: "再检查一下" },
      { label: "交卷", cls: "btn-primary", fn: () => { saveExamTime(i); finishExam(false); } }
    ]);
  };
  typeset(v);
}
function updateExamDots() {
  $$(".exam-dot").forEach((d, j) => d.classList.toggle("answered", session.examAnswers[j].ans != null && session.examAnswers[j].ans !== ""));
}
function finishExam(timeout) {
  clearExamTimer();
  if (qTimer) { clearInterval(qTimer); qTimer = null; }
  const sess = session; session = null;
  const rs = [];
  sess.fixed.forEach((id, i) => {
    const q = EX[id], a = sess.examAnswers[i];
    const answered = a.ans != null && a.ans !== "";
    const ok = answered ? grade(q, a.ans) : false;
    const t = a.t || Math.round(sess.minutes * 60000 / sess.total);
    rs.push({ qid: id, ok, t, ans: a.ans, answered });
    S.history.push({ ts: Date.now(), qid: id, ok, t, d: q.difficulty, hint: false, mode: "exam" });
    const qs = S.qstate[id] || (S.qstate[id] = { attempts: 0, correct: 0 });
    qs.attempts++; if (ok) qs.correct++; qs.lastCorrect = ok; qs.lastAt = Date.now();
    updateMastery(q, ok, false, t);
    scheduleReview(id, ok, false);
  });
  const okN = rs.filter(r => r.ok).length, acc = okN / rs.length;
  const dur = Date.now() - sess.startTs;
  S.sessions.unshift({ ts: Date.now(), mode: "exam", title: sess.title, total: rs.length, ok: okN, avgT: Math.round(dur / rs.length), dur });
  touchStreak();
  const gradeLabel = acc >= 0.85 ? "优秀" : acc >= 0.7 ? "良好" : acc >= 0.5 ? "及格边缘" : "需加强";
  const tagStat = {};
  rs.forEach(r => (EX[r.qid].tags || []).forEach(t => { (tagStat[t] = tagStat[t] || { n: 0, ok: 0 }).n++; if (r.ok) tagStat[t].ok++; }));
  const weakExam = Object.keys(tagStat).filter(t => tagStat[t].ok / tagStat[t].n < 0.6);
  logAdjust("应试模拟「" + sess.title + "」得分 " + okN + "/" + rs.length + "（" + gradeLabel + "）" + (timeout ? "，时间到自动交卷" : "") + "。", "exam");
  save(); refreshChrome();
  $("#view").innerHTML =
    '<div class="card session-summary"><h3>考试成绩单' + (timeout ? "（时间到自动交卷）" : "") + '</h3>' +
      '<div class="score-ring" style="color:' + (acc >= 0.7 ? "var(--accent)" : acc >= 0.5 ? "var(--gold)" : "var(--red)") + '">' + okN + ' / ' + rs.length + '</div>' +
      '<div class="muted">正确率 ' + pct(acc) + ' · 评级 <strong>' + gradeLabel + '</strong> · 用时 ' + fmtTime(dur) + ' / 限时 ' + sess.minutes + ' 分钟</div>' +
      '<div class="coach-note" style="text-align:left">📋 ' +
        (acc >= 0.85 ? "实战能力出色，可以挑战更大题量或更短限时。" :
         acc >= 0.6 ? "具备基本应试能力，重点补强下方薄弱知识点，并注意时间分配。" :
         "应试能力尚弱：建议回到对应章节精读讲解，先做不限时练习，再进行模拟。") +
        (weakExam.length ? " 薄弱点：" + weakExam.map(esc).join("、") + "。" : "") + '</div>' +
      '<div class="btn-row" style="justify-content:center"><button class="btn btn-primary" id="exam-again">再来一卷</button><button class="btn" id="exam-home">返回主页</button></div>' +
    '</div>' +
    '<div class="card"><h3>逐题解析</h3>' +
      rs.map((r, i) => {
        const q = EX[r.qid];
        return '<div class="example"><div class="example-head"><span class="tag ' + (r.ok ? "tag-accent" : "tag-red") + '">' + (r.ok ? "✔ 得分" : r.answered ? "✘ 失分" : "○ 未答") + '</span>第 ' + (i + 1) + ' 题 · 难度 ' + q.difficulty + ' · ' + esc((q.tags || []).join(" / ")) + '</div>' +
          '<div class="example-body prose">' + q.stem + '</div>' +
          '<details' + (r.ok ? "" : " open") + '><summary>查看解析' + (r.answered ? "（你的答案：" + esc(q.type === "choice" ? "ABCD"[r.ans] || "未选" : r.ans) + "）" : "") + '</summary><div class="sol prose">' +
          (!r.ok ? '<p><strong>正确答案：' + answerText(q) + '</strong></p>' : "") + q.solution + '</div></details></div>';
      }).join("") + '</div>';
  typeset($("#view"));
  $("#exam-again").onclick = () => { location.hash = "#/exam"; renderExamConfig(); };
  $("#exam-home").onclick = () => { location.hash = "#/home"; };
}

/* ---------------- 视图：主页 ---------------- */
function renderHome() {
  const v = $("#view");
  const plan = computePlan();
  const st = detectState();
  const today = todayStats();
  const totalTarget = plan.newTarget + plan.reviewTarget;
  const next = nextSection();
  const weak = weakTags(5);
  const hour = new Date().getHours();
  const greet = hour < 6 ? "夜深了" : hour < 12 ? "早上好" : hour < 18 ? "下午好" : "晚上好";
  v.innerHTML =
    '<div class="card hero">' +
      '<h2>' + greet + '，同学 👋</h2>' +
      '<p class="muted">' + (S.profile.placementDone
        ? "系统正在实时追踪你的掌握度与学习状态，并据此动态调整今天的学习要求。"
        : "欢迎来到 MathLab。建议先完成 3 分钟摸底测试，系统将为你定制起点与节奏；也可以直接开始第一章。") + '</p>' +
      '<div class="btn-row">' +
        (!S.profile.placementDone ? '<button class="btn btn-primary btn-lg" id="go-placement">◎ 开始摸底测试（12 题）</button>' : "") +
        '<button class="btn ' + (S.profile.placementDone ? "btn-primary btn-lg" : "") + '" id="go-continue">' + (S.lastSection && S.studied[S.lastSection] ? "继续学习：" + esc(SEC[S.lastSection] ? SEC[S.lastSection].title : "") : "开始学习：" + esc(next ? next.title : "第一章")) + ' →</button>' +
      '</div>' +
    '</div>' +
    (examActive() && examPhase().key !== "done" ?
      '<div class="card" style="border-left:4px solid var(--red)">' +
        '<h3>🎯 ' + esc(S.profile.exam.name || "考试") + '倒计时<span class="sub">' + esc(S.profile.exam.date) + ' · 范围：第 ' + S.profile.exam.scope.map(id => CH[id] ? CH[id].order : "?").join("、") + ' 章</span></h3>' +
        '<div class="state-panel-row">' +
          '<div class="state-metric"><div class="v" style="color:var(--red)">' + examDaysLeft() + ' 天</div><div class="k">剩余时间</div></div>' +
          '<div class="state-metric"><div class="v" style="font-size:1rem">' + esc(examPhase().label) + '</div><div class="k">当前阶段</div></div>' +
          '<div class="state-metric"><div class="v">' + scopeProgress().done + ' / ' + scopeProgress().total + '</div><div class="k">范围章节进度</div></div>' +
        '</div>' +
        '<p class="small">' + esc(examPhase().advice) + '</p>' +
        (examPhase().key === "sprint" || examPhase().key === "boost" ? '<div class="btn-row" style="margin-top:8px"><button class="btn btn-danger btn-sm" id="go-sprint-exam">⏱ 立即限时模拟（期末范围）</button></div>' : "") +
      '</div>' : "") +
    '<div class="grid-2">' +
      '<div class="card"><h3>今日动态任务<span class="sub">根据昨日表现实时调整</span></h3>' +
        '<div class="plan-item"><div class="plan-ico" style="background:var(--accent-soft);color:var(--accent-ink)">✎</div>' +
          '<div class="plan-body"><div class="plan-title">新练 ' + plan.newTarget + ' 题 · 目标难度 ' + "★".repeat(plan.targetDiff) + '</div>' +
          '<div class="plan-desc">推荐章节：' + esc(next ? CH[next._ch].title + " · " + next.title : "—") + '</div></div>' +
          '<button class="btn btn-sm btn-primary" id="plan-new">去练</button></div>' +
        '<div class="plan-item"><div class="plan-ico" style="background:var(--gold-soft);color:var(--gold)">↻</div>' +
          '<div class="plan-body"><div class="plan-title">到期复习 ' + plan.due.length + ' 题' + (plan.reviewTarget ? "（今日建议完成 " + plan.reviewTarget + " 题）" : "") + '</div>' +
          '<div class="plan-desc">按 10 分钟 → 1 天 → 3 天 → 7 天 → 15 天间隔重复</div></div>' +
          '<button class="btn btn-sm" id="plan-review"' + (plan.due.length ? "" : " disabled") + '>去复习</button></div>' +
        '<div class="plan-item"><div class="plan-ico" style="background:var(--blue-soft);color:var(--blue)">⏱</div>' +
          '<div class="plan-body"><div class="plan-title">应试模拟（可选）</div>' +
          '<div class="plan-desc">限时训练，检验实战能力</div></div>' +
          '<button class="btn btn-sm" id="plan-exam">去模拟</button></div>' +
        '<div class="coach-note">🧭 ' + esc(plan.reason) + '</div>' +
        '<div class="mt"><div class="muted small">今日进度：' + today.n + ' / ' + totalTarget + ' 题' + (today.n ? " · 正确率 " + pct(today.ok / today.n) : "") + ' · 预计投入 ≈ ' + plan.minutes + ' 分钟（' + (plan.isWkend ? "休息日" : "工作日") + '）</div>' +
        '<div class="progress mt" style="margin-top:6px"><i style="width:' + clamp(today.n / totalTarget * 100, 0, 100) + '%"></i></div></div>' +
      '</div>' +
      '<div class="card"><h3>实时学习状态<span class="sub">最近 10 题 · 3 小时内</span></h3>' +
        '<div class="state-panel-row">' +
          '<div class="state-metric"><div class="v">' + (recentHistory(10).length ? pct(recentHistory(10).filter(h => h.ok).length / recentHistory(10).length) : "—") + '</div><div class="k">近期正确率</div></div>' +
          '<div class="state-metric"><div class="v">' + (recentHistory(10).length ? fmtTime(recentHistory(10).reduce((s, h) => s + h.t, 0) / recentHistory(10).length) : "—") + '</div><div class="k">平均用时</div></div>' +
          '<div class="state-metric"><div class="v">' + S.streak.days + ' 天</div><div class="k">连续学习</div></div>' +
        '</div>' +
        '<div class="state-badge ' + st.cls + '" style="display:inline-block">' + esc(st.label) + '</div>' +
        '<p class="small mt">' + esc(st.advice) + '</p>' +
        (coachActive() ? '<div class="coach-note">👨‍🏫 教练处方生效中（至 ' + fmtDate(S.coach.until) + '）：' + esc(S.coach.message || "按处方调整难度与任务量") + '</div>' : "") +
        '<div class="divider"></div>' +
        '<h3 style="font-size:.95rem">薄弱知识点 Top 5</h3>' +
        (weak.length ? weak.map(t =>
          '<div class="plan-item"><div class="plan-body"><div class="plan-title" style="font-size:.88rem">' + esc(t) + '</div>' +
          '<div class="progress thin" style="margin-top:4px"><i style="width:' + S.mastery[t].score + '%;background:' + (S.mastery[t].score < 40 ? "var(--red)" : S.mastery[t].score < 65 ? "var(--gold)" : "var(--accent)") + '"></i></div></div>' +
          '<span class="muted small">' + S.mastery[t].score.toFixed(0) + '</span>' +
          '<button class="btn btn-sm" data-tag="' + esc(t) + '">专练</button></div>').join("")
          : '<p class="muted small">暂无数据。做题后系统会自动定位你的薄弱知识点。</p>') +
      '</div>' +
    '</div>' +
    '<div class="card"><h3>学习路径<span class="sub">九章 · 由浅入深 · 期末 + 考研基础</span></h3>' +
      '<div class="grid-3">' + COURSE.map(ch => {
        const m = chapterMastery(ch.id);
        const done = ch.sections.filter(s => S.studied[s.id]).length;
        const out = !inScopeCh(ch.id);
        return '<div class="sec-item" data-ch="' + ch.id + '" style="margin-bottom:0' + (out ? ";opacity:.55" : "") + '"><div class="sec-order">' + ch.order + '</div>' +
          '<div class="sec-body"><div class="sec-title" style="font-size:.9rem">' + esc(ch.title) + (out ? ' <span class="tag">不考</span>' : "") + '</div>' +
          '<div class="sec-meta">' + done + '/' + ch.sections.length + ' 节 · 掌握度 ' + m.toFixed(0) + '</div>' +
          '<div class="progress thin" style="margin-top:5px"><i style="width:' + m + '%"></i></div></div></div>';
      }).join("") + '</div>' +
    '</div>';
  $("#go-placement") && ($("#go-placement").onclick = () => { location.hash = "#/placement"; });
  $("#go-continue").onclick = () => {
    const sec = (S.lastSection && SEC[S.lastSection]) || next;
    location.hash = sec ? "#/learn/" + sec.id : "#/home";
  };
  $("#plan-new").onclick = () => { const sec = next; if (sec) location.hash = "#/learn/" + sec.id; };
  $("#plan-review").onclick = () => { location.hash = "#/review"; };
  $("#plan-exam").onclick = () => { location.hash = "#/exam"; };
  const gse = $("#go-sprint-exam"); if (gse) gse.onclick = () => { location.hash = "#/exam"; };
  $$("[data-ch]", v).forEach(c => c.onclick = () => { location.hash = "#/chapter/" + c.dataset.ch; });
  $$("[data-tag]", v).forEach(b => b.onclick = () => {
    const t = b.dataset.tag;
    startSession({ mode: "practice", tag: t, title: "专项突破：" + t, total: 8, pool: TAGMAP[t].qids.slice() });
  });
  typeset(v);
}

/* ---------------- 视图：章节 ---------------- */
function renderChapter(chId) {
  const ch = CH[chId];
  if (!ch) { location.hash = "#/home"; return; }
  const v = $("#view");
  v.innerHTML =
    '<div class="page-head"><div class="crumb"><a href="#/home">学习主页</a> / 第 ' + ch.order + ' 章</div>' +
    '<h2>' + esc(ch.title) + '</h2><div class="prose muted">' + (ch.intro || "") + '</div></div>' +
    ch.sections.map((sec, i) => {
      const m = sectionMastery(sec.id);
      const done = !!S.studied[sec.id];
      const qs = sec.exercises.length;
      const attempted = sec.exercises.filter(q => S.qstate[q.id] && S.qstate[q.id].attempts).length;
      return '<div class="sec-item' + (done ? " done" : "") + '" data-sec="' + sec.id + '">' +
        '<div class="sec-order">' + (i + 1) + '</div>' +
        '<div class="sec-body"><div class="sec-title">' + esc(sec.title) + '</div>' +
        '<div class="sec-meta">约 ' + sec.minutes + ' 分钟 · ' + sec.examples.length + ' 个例题 · ' + qs + ' 道习题（已做 ' + attempted + '）</div></div>' +
        '<div class="sec-right"><div class="sec-mastery">掌握度 ' + m.toFixed(0) + '</div>' +
        '<div class="progress thin"><i style="width:' + m + '%"></i></div></div></div>';
    }).join("") +
    '<div class="btn-row"><button class="btn" id="ch-exam">本章应试模拟 ⏱</button></div>';
  $$("[data-sec]", v).forEach(el => el.onclick = () => { location.hash = "#/learn/" + el.dataset.sec; });
  $("#ch-exam").onclick = () => { location.hash = "#/exam"; setTimeout(() => { const s = $("#exam-scope"); if (s) s.value = chId; }, 60); };
  typeset(v);
}

/* ---------------- 视图：讲解学习 ---------------- */
function renderLearn(secId) {
  const sec = SEC[secId];
  if (!sec) { location.hash = "#/home"; return; }
  const ch = CH[sec._ch];
  if (!S.studied[secId]) { S.studied[secId] = Date.now(); save(); }
  S.lastSection = secId; save();
  const v = $("#view");
  v.innerHTML =
    '<div class="page-head"><div class="crumb"><a href="#/home">学习主页</a> / <a href="#/chapter/' + ch.id + '">' + esc(ch.title) + '</a> / 第 ' + (ch.sections.indexOf(sec) + 1) + ' 节</div>' +
    '<h2>' + esc(sec.title) + '</h2>' +
    '<div class="muted small">建议 ' + sec.minutes + ' 分钟 · 先读讲解与例题，再进入自适应练习</div></div>' +
    '<div class="card"><h3>📖 讲解</h3><div class="prose" id="concept">' + sec.concept + '</div></div>' +
    '<div class="card"><h3>✏️ 典型例题<span class="sub">先自己尝试，再展开对照</span></h3>' +
      sec.examples.map((ex, i) =>
        '<div class="example"><div class="example-head">' + esc(ex.title || "例 " + (i + 1)) + '</div>' +
        '<div class="example-body prose">' + ex.problem + '</div>' +
        '<details><summary>展开完整解答</summary><div class="sol prose">' + ex.solution + '</div></details></div>').join("") +
    '</div>' +
    '<div class="card" style="text-align:center">' +
      '<h3 style="text-align:left">🎯 自适应练习</h3>' +
      '<p class="muted small" style="text-align:left">系统按你的掌握度实时选题：答对升档、连错降档并提示回看讲解；错题自动进入间隔复习队列。本节共 ' + sec.exercises.length + ' 道分级习题可供抽取。</p>' +
      '<div class="btn-row" style="justify-content:center">' +
        '<button class="btn btn-primary btn-lg" id="start-practice">开始练习（8 题自适应）</button>' +
        '<button class="btn" id="start-practice-5">轻量练（5 题）</button>' +
      '</div>' +
    '</div>' +
    '<div class="btn-row"><button class="btn" id="prev-sec">← 上一节</button><button class="btn" id="next-sec">下一节 →</button></div>';
  const idx = ch.sections.indexOf(sec);
  const prev = ch.sections[idx - 1] || (CH["ch" + (ch.order - 1)] && CH["ch" + (ch.order - 1)].sections.slice(-1)[0]);
  const nextSec = ch.sections[idx + 1] || (CH["ch" + (ch.order + 1)] && CH["ch" + (ch.order + 1)].sections[0]);
  $("#prev-sec").disabled = !prev; $("#next-sec").disabled = !nextSec;
  $("#prev-sec").onclick = () => { if (prev) location.hash = "#/learn/" + prev.id; };
  $("#next-sec").onclick = () => { if (nextSec) location.hash = "#/learn/" + nextSec.id; };
  const start = (n) => startSession({ mode: "practice", secId, title: ch.title + " · " + sec.title, total: n, pool: buildSectionPool(secId) });
  $("#start-practice").onclick = () => start(8);
  $("#start-practice-5").onclick = () => start(5);
  typeset(v);
  refreshChrome();
}

/* ---------------- 视图：复习与错题 ---------------- */
function renderReview() {
  const v = $("#view");
  const due = dueReviewIds();
  const allWrong = Object.keys(S.review).sort((a, b) => S.review[a].due - S.review[b].due);
  v.innerHTML =
    '<div class="page-head"><h2>复习与错题</h2><div class="muted">基于遗忘曲线的间隔重复：答错后 10 分钟 → 1 天 → 3 天 → 7 天 → 15 天逐级巩固，全部通过即移出错题本。</div></div>' +
    '<div class="card"><h3>⏰ 现在到期 ' + due.length + ' 题</h3>' +
      (due.length ? '<div class="btn-row" style="margin-top:0"><button class="btn btn-primary" id="start-review">开始复习（' + Math.min(due.length, 10) + ' 题）</button></div>' : '<p class="muted small">暂无到期复习。做错的题会自动安排到这里。</p>') +
    '</div>' +
    '<div class="card"><h3>📕 错题本（' + allWrong.length + '）</h3>' +
      (allWrong.length ? allWrong.map(id => {
        const q = EX[id], r = S.review[id];
        const overdue = r.due <= Date.now();
        return '<div class="review-item">' +
          '<span class="tag ' + (overdue ? "tag-red" : "tag-gold") + '">' + (overdue ? "到期" : fmtDate(r.due)) + '</span>' +
          '<div class="review-body"><div class="review-stem">' + q.stem.replace(/<[^>]+>/g, "").slice(0, 70) + '…</div>' +
          '<div class="muted small">' + esc(CH[q._ch].title + " · " + (q.tags || []).join(" / ")) + ' · 错 ' + r.wrong + ' 次 · 第 ' + (r.box + 1) + ' 级</div></div>' +
          '<button class="btn btn-sm" data-redo="' + id + '">重做</button></div>';
      }).join("") : '<p class="muted small">错题本为空，保持！</p>') +
    '</div>';
  const sr = $("#start-review");
  if (sr) sr.onclick = () => startSession({ mode: "review", title: "间隔复习", total: Math.min(due.length, 10), fixed: due.slice(0, 10), pool: due.slice(0, 10) });
  $$("[data-redo]", v).forEach(b => b.onclick = () => {
    const q = EX[b.dataset.redo];
    startSession({ mode: "review", title: "重做错题", total: 1, fixed: [q.id], pool: [q.id] });
  });
  typeset(v);
}

/* ---------------- 视图：仪表盘 ---------------- */
function renderDashboard() {
  const v = $("#view");
  const total = S.history.length, okN = S.history.filter(h => h.ok).length;
  const days = new Set(S.history.map(h => dayKey(h.ts))).size;
  const tagsKnown = Object.values(S.mastery).filter(m => m.attempts > 0 && m.score >= 65).length;
  const recentSessions = S.sessions.slice(0, 12);
  const sparkData = S.history.slice(-30).map(h => h.ok ? 1 : 0);
  v.innerHTML =
    '<div class="page-head"><h2>学情仪表盘</h2><div class="muted">系统对你的学习程度与状态的实时量化画像。</div></div>' +
    '<div class="grid-4">' +
      '<div class="card stat-card"><div class="stat-num">' + total + '</div><div class="stat-label">累计做题</div></div>' +
      '<div class="card stat-card"><div class="stat-num">' + (total ? pct(okN / total) : "—") + '</div><div class="stat-label">总正确率</div></div>' +
      '<div class="card stat-card"><div class="stat-num">' + days + '</div><div class="stat-label">学习天数</div></div>' +
      '<div class="card stat-card"><div class="stat-num">' + tagsKnown + '</div><div class="stat-label">已掌握知识点(≥65)</div></div>' +
    '</div>' +
    '<div class="grid-2">' +
      '<div class="card"><h3>九章掌握度雷达</h3><div class="radar-wrap"><canvas id="radar" width="340" height="310"></canvas></div></div>' +
      '<div class="card"><h3>章节进度</h3>' +
        COURSE.map(ch => {
          const m = chapterMastery(ch.id), done = ch.sections.filter(s => S.studied[s.id]).length;
          return '<div style="margin-bottom:10px"><div class="small" style="display:flex;justify-content:space-between"><span>' + ch.order + '. ' + esc(ch.title) + '</span><span class="muted">' + done + '/' + ch.sections.length + ' 节 · ' + m.toFixed(0) + '</span></div>' +
            '<div class="progress thin" style="margin-top:3px"><i style="width:' + m + '%"></i></div></div>';
        }).join("") +
        '<div class="divider"></div><div class="muted small">最近 30 题对错走势（绿=对）</div>' +
        '<div class="spark mt" style="margin-top:6px">' + (sparkData.length ? sparkData.map(o => '<i style="height:' + (o ? 100 : 22) + '%;background:' + (o ? "var(--accent)" : "var(--red)") + '"></i>').join("") : '<span class="muted small">暂无数据</span>') + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="card"><h3>知识点掌握度明细<span class="sub">按掌握度升序 · 越靠前越需要补强</span></h3>' +
      '<table class="data"><thead><tr><th>知识点</th><th>所属章</th><th>做题</th><th>正确率</th><th>掌握度</th><th></th></tr></thead><tbody>' +
      Object.keys(S.mastery).filter(t => S.mastery[t].attempts > 0).sort((a, b) => S.mastery[a].score - S.mastery[b].score).map(t => {
        const m = S.mastery[t];
        return '<tr><td>' + esc(t) + '</td><td class="muted">' + esc(CH[TAGMAP[t].ch] ? CH[TAGMAP[t].ch].title : "") + '</td><td>' + m.attempts + '</td><td>' + pct(m.correct / m.attempts) + '</td>' +
          '<td><div class="mastery-cell"><div class="progress thin"><i style="width:' + m.score + '%;background:' + (m.score < 40 ? "var(--red)" : m.score < 65 ? "var(--gold)" : "var(--accent)") + '"></i></div><span class="num">' + m.score.toFixed(0) + '</span></div></td>' +
          '<td><button class="btn btn-sm" data-tag="' + esc(t) + '">专练</button></td></tr>';
      }).join("") + '</tbody></table>' +
      (Object.keys(S.mastery).length ? "" : '<p class="muted small">暂无数据，先去做题吧。</p>') +
    '</div>' +
    '<div class="grid-2">' +
      '<div class="card"><h3>动态调整记录<span class="sub">系统自动 + 教练处方</span></h3>' +
        (S.adjustments.length ? S.adjustments.slice(0, 15).map(a =>
          '<div class="adj-item"><span class="adj-time">' + fmtDate(a.ts) + '</span><span>' + esc(a.msg) + '</span></div>').join("") : '<p class="muted small">暂无调整。系统会在检测到你状态变化时自动调整难度与任务量并记录在此。</p>') +
      '</div>' +
      '<div class="card"><h3>最近训练</h3>' +
        (recentSessions.length ? '<table class="data"><thead><tr><th>时间</th><th>类型</th><th>成绩</th><th>均时</th></tr></thead><tbody>' +
          recentSessions.map(s => '<tr><td>' + fmtDate(s.ts) + '</td><td>' + esc(({ practice: "练习", exam: "模拟", placement: "摸底", review: "复习" })[s.mode] || s.mode) + (s.title ? " · " + esc(s.title.slice(0, 12)) : "") + '</td><td>' + s.ok + '/' + s.total + '</td><td>' + fmtTime(s.avgT) + '</td></tr>').join("") + '</tbody></table>' : '<p class="muted small">暂无记录。</p>') +
      '</div>' +
    '</div>' +
    '<div class="card"><h3>👨‍🏫 教练闭环<span class="sub">导出报告给 AI 教练 → 获得处方 → 导入后系统按处方动态调整</span></h3>' +
      '<p class="muted small">页面自身会实时自动调整；若想让 AI 教练（对话中的助手）深度介入：导出学习报告发给它，它会返回一段「教练处方」JSON，导入后 7 天内系统按处方调整难度、任务量与重点知识点。</p>' +
      '<div class="btn-row"><button class="btn btn-primary" id="export-report">导出学习报告</button>' +
      '<button class="btn" id="import-coach">导入教练处方</button>' +
      (aiEnabled() ? '<button class="btn btn-purple" id="ask-ai-coach">🤖 一键请本地 AI 教练开处方</button>' : '<span class="muted small">在「设置」中连接本地模型后，可一键自动开处方</span>') +
      (coachActive() ? '<span class="tag tag-gold">处方生效中 → ' + fmtDate(S.coach.until) + '</span>' : "") + '</div>' +
    '</div>';
  drawRadar();
  $$("[data-tag]", v).forEach(b => b.onclick = () => {
    const t = b.dataset.tag;
    startSession({ mode: "practice", tag: t, title: "专项突破：" + t, total: 8, pool: TAGMAP[t].qids.slice() });
  });
  $("#export-report").onclick = exportReport;
  $("#import-coach").onclick = importCoach;
  const aac = $("#ask-ai-coach"); if (aac) aac.onclick = () => askAICoach(aac);
  typeset(v);
}
function drawRadar() {
  const cv = $("#radar"); if (!cv || !COURSE.length) return;
  const ctx = cv.getContext && cv.getContext("2d"); if (!ctx) return;
  const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2 + 6, R = 108;
  const n = COURSE.length;
  const dark = document.documentElement.dataset.theme === "dark";
  const lineC = dark ? "#454a52" : "#cfc8ba", textC = dark ? "#b3aea4" : "#5c564b";
  const accC = dark ? "#6fc2a8" : "#2f6f5e";
  ctx.clearRect(0, 0, W, H);
  const pt = (i, r) => { const ang = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)]; };
  for (let ring = 1; ring <= 4; ring++) {
    ctx.beginPath();
    for (let i = 0; i <= n; i++) { const [x, y] = pt(i % n, R * ring / 4); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = lineC; ctx.lineWidth = 1; ctx.stroke();
  }
  for (let i = 0; i < n; i++) {
    const [x, y] = pt(i, R);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.strokeStyle = lineC; ctx.stroke();
    const [lx, ly] = pt(i, R + 24);
    ctx.fillStyle = textC; ctx.font = "11px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("第" + COURSE[i].order + "章", lx, ly);
  }
  ctx.beginPath();
  COURSE.forEach((ch, i) => { const [x, y] = pt(i, R * clamp(chapterMastery(ch.id), 0, 100) / 100); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.fillStyle = accC + "44"; ctx.fill();
  ctx.strokeStyle = accC; ctx.lineWidth = 2; ctx.stroke();
  COURSE.forEach((ch, i) => { const [x, y] = pt(i, R * clamp(chapterMastery(ch.id), 0, 100) / 100); ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fillStyle = accC; ctx.fill(); });
}
function buildReport() {
  const total = S.history.length, okN = S.history.filter(h => h.ok).length;
  const lines = [];
  lines.push("# MathLab 学习报告（" + new Date().toLocaleString("zh-CN") + "）");
  lines.push("");
  lines.push("## 总览");
  lines.push("- 累计做题 " + total + "，总正确率 " + (total ? pct(okN / total) : "—") + "，学习天数 " + new Set(S.history.map(h => dayKey(h.ts))).size + "，连续打卡 " + S.streak.days + " 天");
  lines.push("- 摸底成绩：" + (S.profile.placementDone ? S.profile.level + " 分" : "未测") + "；每日目标 " + S.profile.dailyTarget + " 题");
  if (examActive()) {
    const ph = examPhase();
    lines.push("- 考试目标：「" + S.profile.exam.name + "」" + S.profile.exam.date + "，剩余 " + examDaysLeft() + " 天，" + ph.label + "；范围：第 " + S.profile.exam.scope.map(id => CH[id] ? CH[id].order : "?").join("、") + " 章（进度 " + scopeProgress().done + "/" + scopeProgress().total + " 节）");
  }
  const st = detectState();
  lines.push("- 当前实时状态：" + st.label + "（" + st.advice + "）");
  lines.push("");
  lines.push("## 各章掌握度（0-100）");
  COURSE.forEach(ch => lines.push("- 第" + ch.order + "章 " + ch.title + "：" + chapterMastery(ch.id).toFixed(1) + "（已学 " + ch.sections.filter(s => S.studied[s.id]).length + "/" + ch.sections.length + " 节）"));
  lines.push("");
  lines.push("## 薄弱知识点（掌握度最低的 10 个，含做题数与正确率）");
  Object.keys(S.mastery).filter(t => S.mastery[t].attempts > 0).sort((a, b) => S.mastery[a].score - S.mastery[b].score).slice(0, 10)
    .forEach(t => { const m = S.mastery[t]; lines.push("- " + t + "：掌握度 " + m.score.toFixed(1) + "，做题 " + m.attempts + "，正确率 " + pct(m.correct / m.attempts)); });
  lines.push("");
  lines.push("## 最近 10 次训练");
  S.sessions.slice(0, 10).forEach(s => lines.push("- " + fmtDate(s.ts) + " " + s.mode + "「" + (s.title || "") + "」" + s.ok + "/" + s.total + "，均时 " + fmtTime(s.avgT)));
  lines.push("");
  lines.push("## 最近动态调整");
  S.adjustments.slice(0, 10).forEach(a => lines.push("- " + fmtDate(a.ts) + " " + a.msg));
  lines.push("");
  lines.push("## 请求");
  lines.push("请基于以上报告分析我的学习程度与状态，为我调整学习要求，并只返回一个「教练处方」JSON（格式：{\"bias\": -2到2的整数, \"focus\": [知识点标签数组], \"daily\": 每日新练题数, \"message\": \"一句话说明\", \"days\": 生效天数}），我会导入到 MathLab 页面。");
  return lines.join("\n");
}
function exportReport() {
  const text = buildReport();
  modal("学习报告（复制发给 AI 教练）", '<textarea class="code" id="report-text" readonly>' + esc(text) + '</textarea>', [
    { label: "复制全文", cls: "btn-primary", fn: (root) => { const ta = $("#report-text", root); ta.select(); try { navigator.clipboard.writeText(text).then(() => toast("已复制，去对话框粘贴给教练吧")); } catch (e) { document.execCommand("copy"); toast("已复制"); } return false; } },
    { label: "下载 .md", fn: () => { download("MathLab学习报告.md", text, "text/markdown;charset=utf-8"); } },
    { label: "关闭" }
  ]);
}
function applyCoachObject(c) {
  const days = clamp(Number(c.days) || 7, 1, 60);
  S.coach = {
    until: Date.now() + days * DAY,
    bias: clamp(Number(c.bias) || 0, -2, 2),
    focus: Array.isArray(c.focus) ? c.focus.filter(t => TAGMAP[t]).slice(0, 8) : [],
    daily: c.daily ? clamp(Number(c.daily), 4, 40) : null,
    message: String(c.message || "").slice(0, 200)
  };
  logAdjust("导入教练处方：" + (S.coach.message || "难度偏移 " + S.coach.bias + "，每日 " + (S.coach.daily || S.profile.dailyTarget) + " 题") + (S.coach.focus.length ? "，重点：" + S.coach.focus.join("、") : ""), "coach");
  if (c.exam && c.exam.date && Array.isArray(c.exam.scope)) {
    const scope = c.exam.scope.filter(id => CH[id]);
    if (/^\d{4}-\d{2}-\d{2}$/.test(c.exam.date) && scope.length) {
      S.profile.exam = {
        name: String(c.exam.name || "期末考试").slice(0, 30), date: c.exam.date, scope,
        start: Date.now(), totalDays: clamp(Number(c.days) || 40, 1, 120)
      };
      logAdjust("教练设置考试目标：「" + S.profile.exam.name + "」（" + c.exam.date + "），范围锁定第 " + scope.map(id => CH[id].order).join("、") + " 章，冲刺模式启用。", "coach");
    }
  }
  save(); refreshChrome(); toast("处方已生效，系统已按处方调整学习要求");
}
function importCoach() {
  modal("导入教练处方", '<p class="muted small mb">把 AI 教练返回的 JSON 粘贴到下方（形如 {"bias":1,"focus":["极限运算"],"daily":14,"message":"...","days":7}）。</p><textarea class="code" id="coach-text" placeholder=\'{"bias":1,"focus":[],"daily":12,"message":"","days":7}\'></textarea>', [
    { label: "应用处方", cls: "btn-primary", fn: (root) => {
        try {
          const raw = $("#coach-text", root).value.trim();
          const m = raw.match(/\{[\s\S]*\}/);
          const c = JSON.parse(m ? m[0] : raw);
          applyCoachObject(c);
          if (location.hash.startsWith("#/dashboard")) renderDashboard();
        } catch (e) { toast("JSON 解析失败，请检查格式"); return false; }
      } },
    { label: "取消" }
  ]);
}

/* ---------------- 本地 AI 教练（OpenAI 兼容接口：Ollama / LM Studio 等） ---------------- */
function aiEnabled() { const a = S.settings.ai; return !!(a && a.enabled && a.endpoint); }
async function aiChat(messages, maxTokens) {
  const a = S.settings.ai;
  const url = String(a.endpoint).replace(/\/+$/, "") + "/chat/completions";
  const headers = { "Content-Type": "application/json" };
  if (a.key) headers["Authorization"] = "Bearer " + a.key;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 180000);
  let res;
  try {
    res = await fetch(url, {
      method: "POST", headers, signal: ctrl.signal,
      body: JSON.stringify({ model: a.model || "local-model", messages, temperature: 0.3, max_tokens: maxTokens || 1200, stream: false })
    });
  } catch (e) {
    clearTimeout(timer);
    throw new Error("无法连接本地模型服务。请确认：① 服务已启动（如 ollama serve）；② 地址正确；③ 已允许跨域（Ollama 设置 OLLAMA_ORIGINS，LM Studio 打开 CORS）。详见 README。");
  }
  clearTimeout(timer);
  if (!res.ok) throw new Error("模型服务返回 HTTP " + res.status + "（检查模型名是否存在、接口路径是否以 /v1 结尾）");
  const data = await res.json();
  const txt = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!txt) throw new Error("模型返回内容为空");
  return String(txt);
}
const COACH_SYS = "你是一位严谨而耐心高等数学学习教练。学生使用自适应学习系统备考，你会收到其学习报告。请只输出一个 JSON 对象（不要输出任何其他文字、不要 markdown 代码块），格式：{\"bias\":整数-2到2,\"focus\":[知识点名数组最多8个],\"daily\":整数4到30,\"message\":\"一句话说明调整理由\",\"days\":整数1到60}。bias 是题目难度偏移（学生受挫用负值，学有余力用正值）；focus 必须从报告中出现过的薄弱知识点/标签里选；daily 是每日新练题量；days 是处方有效天数。若报告含考试目标，请围绕考试剩余天数安排强度。";
async function askAICoach(btn) {
  const old = btn.textContent;
  btn.disabled = true; btn.textContent = "⏳ 本地模型分析中…";
  try {
    const txt = await aiChat([
      { role: "system", content: COACH_SYS },
      { role: "user", content: buildReport() }
    ], 800);
    const m = txt.match(/\{[\s\S]*\}/);
    if (!m) throw new Error("模型未返回 JSON 处方，请重试或换用指令遵循更好的模型");
    applyCoachObject(JSON.parse(m[0]));
    logAdjust("本地 AI 教练已分析学情并自动应用处方。", "coach");
    save();
    if (location.hash.startsWith("#/dashboard")) renderDashboard();
  } catch (e) {
    modal("AI 教练调用失败", '<p>' + esc(e.message) + '</p><p class="muted small">提示：本页若部署在 https（如 GitHub Pages），请求 http://localhost 属于本地回环，Chrome/Edge 通常允许，但模型服务必须配置 CORS 允许本页来源。</p>');
  } finally {
    btn.disabled = false; btn.textContent = old;
  }
}
function askCoachText(q, userAns, ok) {
  const strip = s => String(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return "请给我讲解这道我刚做的高等数学题（我是零基础初学者）：\n\n【题目】" + strip(q.stem) +
    (q.options ? "\n【选项】" + q.options.map((o, i) => "ABCD"[i] + ". " + strip(o)).join("　") : "") +
    "\n【我的作答】" + (q.type === "choice" ? "ABCD"[userAns] : userAns) + "（" + (ok ? "答对了" : "答错了") + "）" +
    "\n【正确答案】" + (q.type === "choice" ? "ABCD"[q.answer] : JSON.stringify(q.answer)) +
    "\n【标准解析】" + strip(q.solution) +
    "\n\n请先指出考点，再一步步推导（公式用 LaTeX）；如果我答错了，分析我的思路可能错在哪；最后给一个防错提醒。";
}
async function copyText(txt) {
  try { await navigator.clipboard.writeText(txt); return true; }
  catch (e) {
    try {
      const ta = document.createElement("textarea");
      ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const okc = document.execCommand("copy");
      document.body.removeChild(ta);
      return okc;
    } catch (e2) { return false; }
  }
}
async function aiExplain(q, userAns, box, btn) {
  const old = btn.textContent;
  btn.disabled = true; btn.textContent = "⏳ AI 思考中…";
  box.innerHTML = '<div class="hint-box">正在请本地模型为你讲解这道题…</div>';
  try {
    const strip = s => String(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const prompt = "题目：" + strip(q.stem) +
      (q.options ? "\n选项：" + q.options.map((o, i) => "ABCD"[i] + ". " + strip(o)).join(" ") : "") +
      "\n正确答案：" + (q.type === "choice" ? "ABCD"[q.answer] : JSON.stringify(q.answer)) +
      "\n标准解析：" + strip(q.solution) +
      "\n学生的作答：" + (userAns == null ? "未作答" : String(userAns)) +
      "\n\n你是一位面向零基础大学生的高等数学家教。请用中文耐心讲解这道题：先指出考点，再一步步推导（数学公式用 $...$ 或 $$...$$ 的 LaTeX），如果学生答错了，指出其可能的错误原因。控制在 400 字以内。";
    const txt = await aiChat([{ role: "user", content: prompt }], 1000);
    box.innerHTML = '<div class="hint-box" style="border-left-color:var(--purple)"><strong>🤖 AI 讲解</strong><div class="prose" style="margin-top:6px">' + esc(txt).replace(/\n/g, "<br>") + '</div></div>';
    typeset(box);
  } catch (e) {
    box.innerHTML = '<div class="feedback feedback-bad"><div class="fb-body">' + esc(e.message) + '</div></div>';
  } finally {
    btn.disabled = false; btn.textContent = old;
  }
}

/* ---------------- 视图：摸底 ---------------- */
function renderPlacementIntro() {
  const v = $("#view");
  v.innerHTML =
    '<div class="page-head"><h2>摸底测试</h2><div class="muted">12 道题 · 覆盖九章 · 约 10 分钟 · 结果用于定制你的起点与初始掌握度</div></div>' +
    '<div class="card"><p>题目从各章基础与中档题中抽取，<strong>不会就选最接近的选项，凭真实水平作答</strong>——摸底的目的不是分数，而是让系统认识你。</p>' +
    '<p class="muted small">测试后：各章掌握度初始化、推荐学习起点、每日任务量定标。可随时重测（重测会更新画像）。</p>' +
    '<div class="btn-row"><button class="btn btn-primary btn-lg" id="begin-placement">开始测试</button>' +
    (S.profile.placementDone ? '<span class="tag tag-gold">上次成绩：' + S.profile.level + ' 分</span>' : "") + '</div></div>';
  $("#begin-placement").onclick = () => {
    const ids = buildPlacement();
    if (!ids.length) { toast("课程数据尚未加载"); return; }
    startSession({ mode: "placement", title: "摸底测试", total: ids.length, fixed: ids, pool: ids });
  };
}

/* ---------------- 视图：设置 ---------------- */
function renderSettings() {
  const v = $("#view");
  v.innerHTML =
    '<div class="page-head"><h2>设置与数据</h2></div>' +
    '<div class="card"><h3>学习要求</h3>' +
      '<div class="form-row"><label>每日新练目标</label><input type="number" id="set-daily" min="4" max="40" value="' + S.profile.dailyTarget + '"><span class="muted small">题（系统会按表现在此基础上动态浮动）</span></div>' +
      '<div class="form-row"><label>外观主题</label><select id="set-theme"><option value="light">浅色（纸感）</option><option value="dark">深色（护眼）</option></select></div>' +
      '<div class="btn-row"><button class="btn btn-primary" id="save-settings">保存设置</button></div>' +
    '</div>' +
    '<div class="card"><h3>🎯 考试目标（期末冲刺模式）</h3>' +
      '<div class="form-row"><label>启用冲刺模式</label><input type="checkbox" id="exam-enabled"' + (examActive() ? " checked" : "") + '></div>' +
      '<div class="form-row"><label>考试日期</label><input type="date" id="exam-date" value="' + (S.profile.exam ? esc(S.profile.exam.date) : "") + '"></div>' +
      '<div class="form-row"><label>考试名称</label><input type="text" id="exam-name" style="width:220px" value="' + (S.profile.exam ? esc(S.profile.exam.name || "") : "期末考试") + '"></div>' +
      '<div class="form-row"><label>考试范围</label><div id="exam-scope-box">' +
        COURSE.map(ch => '<label style="min-width:auto;margin-right:14px;font-size:.88rem"><input type="checkbox" data-exscope="' + ch.id + '"' + (S.profile.exam && S.profile.exam.scope.includes(ch.id) ? " checked" : "") + '> 第' + ch.order + '章 ' + esc(ch.title) + '</label>').join("") +
      '</div></div>' +
      '<div class="btn-row"><button class="btn btn-primary" id="save-exam">保存考试目标</button></div>' +
      '<p class="muted small">启用后：摸底测试、学习推荐、复习队列、应试模拟默认锁定考试范围，主页显示倒计时与三阶段冲刺计划。也可通过导入教练处方一键设置。</p>' +
    '</div>' +
    '<div class="card"><h3>📅 工作日自动识别</h3>' +
      '<p class="muted small">系统按本机日期自动判断：周一~五 = 工作日档（一周 60% 任务量），周六/日 = 休息日档（一周 40%）。遇到调休补班、法定假日或个人安排，可在下方手动指定某一天，手动设置优先于自动识别。</p>' +
      '<div class="form-row"><label>今天（' + dateKey() + '）</label><span class="tag ' + (dayType().work ? "tag-blue" : "tag-gold") + '">' + (dayType().work ? "工作日档" : "休息日档") + (dayType().manual ? " · 手动指定" : " · 自动识别") + '</span></div>' +
      '<div class="form-row"><label>指定日期</label><input type="date" id="ov-date"><select id="ov-type"><option value="off">休息日档（任务较重）</option><option value="work">工作日档（任务较轻）</option></select><button class="btn btn-sm" id="ov-add">添加</button></div>' +
      '<div id="ov-list">' +
        (Object.keys(S.profile.dayOverrides || {}).length ? Object.keys(S.profile.dayOverrides).sort().map(k =>
          '<div class="form-row" style="margin-bottom:6px"><label>' + k + '</label><span class="tag ' + (S.profile.dayOverrides[k] === "work" ? "tag-blue" : "tag-gold") + '">' + (S.profile.dayOverrides[k] === "work" ? "工作日档" : "休息日档") + '</span><button class="btn btn-sm" data-ovdel="' + k + '">删除</button></div>').join("")
          : '<p class="muted small">暂无手动指定日期。</p>') +
      '</div>' +
    '</div>' +
    '<div class="card"><h3>🤖 本地 AI 教练<span class="sub">接入你自己的本地模型（Ollama / LM Studio 等 OpenAI 兼容服务）</span></h3>' +
      '<p class="muted small">连接后：① 仪表盘可一键让本地模型分析学习报告并自动应用处方；② 练习中每道题可让 AI 针对性讲解。所有请求只发往你填写的地址，学习数据不出本机。配置方法见 README「接入本地 AI」。</p>' +
      '<div class="form-row"><label>启用</label><input type="checkbox" id="ai-enabled"' + (S.settings.ai && S.settings.ai.enabled ? " checked" : "") + '></div>' +
      '<div class="form-row"><label>接口地址</label><input type="text" id="ai-endpoint" style="width:320px" value="' + esc((S.settings.ai && S.settings.ai.endpoint) || "http://localhost:11434/v1") + '" placeholder="http://localhost:11434/v1"></div>' +
      '<div class="form-row"><label>模型名称</label><input type="text" id="ai-model" style="width:240px" value="' + esc((S.settings.ai && S.settings.ai.model) || "") + '" placeholder="如 qwen2.5:7b（LM Studio 可留空）"></div>' +
      '<div class="form-row"><label>API Key</label><input type="password" id="ai-key" style="width:240px" value="' + esc((S.settings.ai && S.settings.ai.key) || "") + '" placeholder="本地服务通常留空"></div>' +
      '<div class="btn-row"><button class="btn btn-primary" id="save-ai">保存连接</button><button class="btn" id="test-ai">测试连接</button><span id="ai-status" class="muted small"></span></div>' +
    '</div>' +
    '<div class="card"><h3>数据管理</h3>' +
      '<p class="muted small">所有学习数据仅保存在本机浏览器（localStorage），不上传任何服务器。换设备或换浏览器前请先导出备份。</p>' +
      '<div class="btn-row"><button class="btn" id="export-state">导出全部数据（JSON）</button>' +
      '<button class="btn" id="import-state">导入数据</button>' +
      '<button class="btn btn-danger" id="reset-state">清空重来</button></div>' +
    '</div>' +
    '<div class="card"><h3>关于 MathLab</h3>' +
      '<p class="small">为高中毕业、从零起步的学习者设计的高等数学自适应学习系统。九章体系覆盖极限、一元微积分、微分方程、多元微分、二重积分与级数；' +
      '内置掌握度模型（Elo 式更新 + 遗忘衰减）、实时状态检测（正确率 × 用时 × 连错）、间隔重复复习、限时应试模拟与教练处方闭环。公式渲染由本地 KaTeX 完成，完全离线可用。</p>' +
    '</div>';
  $("#set-theme").value = S.settings.theme;
  $("#save-settings").onclick = () => {
    S.profile.dailyTarget = clamp(Math.round(Number($("#set-daily").value) || 12), 4, 40);
    S.settings.theme = $("#set-theme").value;
    applyTheme(); save(); refreshChrome(); toast("设置已保存");
  };
  $("#save-ai").onclick = () => {
    S.settings.ai = {
      enabled: $("#ai-enabled").checked,
      endpoint: ($("#ai-endpoint").value.trim() || "http://localhost:11434/v1"),
      model: $("#ai-model").value.trim(),
      key: $("#ai-key").value.trim()
    };
    save(); refreshChrome(); toast(S.settings.ai.enabled ? "本地 AI 教练已启用" : "连接已保存（未启用）");
  };
  $("#test-ai").onclick = async () => {
    S.settings.ai = {
      enabled: $("#ai-enabled").checked,
      endpoint: ($("#ai-endpoint").value.trim() || "http://localhost:11434/v1"),
      model: $("#ai-model").value.trim(),
      key: $("#ai-key").value.trim()
    };
    save();
    const st = $("#ai-status");
    st.textContent = "⏳ 正在测试…";
    try {
      const txt = await aiChat([{ role: "user", content: "请只回复两个字：正常" }], 20);
      st.textContent = "✔ 连接成功，模型回复：" + txt.slice(0, 30);
    } catch (e) {
      st.textContent = "✘ " + e.message;
    }
  };
  $("#ov-add").onclick = () => {
    const d = $("#ov-date").value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) { toast("请先选择日期"); return; }
    S.profile.dayOverrides = S.profile.dayOverrides || {};
    S.profile.dayOverrides[d] = $("#ov-type").value;
    save(); toast(d + " 已指定为" + ($("#ov-type").value === "work" ? "工作日档" : "休息日档"));
    renderSettings(); refreshChrome();
  };
  $$("[data-ovdel]").forEach(b => b.onclick = () => {
    delete S.profile.dayOverrides[b.dataset.ovdel];
    save(); renderSettings(); refreshChrome(); toast("已恢复自动识别");
  });
  $("#save-exam").onclick = () => {
    const enabled = $("#exam-enabled").checked;
    const date = $("#exam-date").value;
    const scope = $$("[data-exscope]").filter(c => c.checked).map(c => c.dataset.exscope);
    if (enabled) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast("请填写考试日期"); return; }
      if (!scope.length) { toast("请至少勾选一章考试范围"); return; }
      const prev = S.profile.exam;
      S.profile.exam = {
        name: ($("#exam-name").value || "期末考试").slice(0, 30), date, scope,
        start: prev && prev.date === date ? prev.start : Date.now(),
        totalDays: prev && prev.date === date ? prev.totalDays : Math.max(1, Math.ceil((new Date(date + "T23:59:59") - Date.now()) / DAY))
      };
      logAdjust("设置考试目标：「" + S.profile.exam.name + "」（" + date + "），范围锁定第 " + scope.map(id => CH[id].order).join("、") + " 章。", "plan");
    } else { S.profile.exam = null; }
    save(); refreshChrome(); toast(enabled ? "冲刺模式已启用，主页可见倒计时" : "冲刺模式已关闭");
  };
  $("#export-state").onclick = () => download("mathlab-数据备份.json", JSON.stringify(S, null, 2), "application/json");
  $("#import-state").onclick = () => {
    modal("导入数据", '<p class="muted small mb">粘贴之前导出的 JSON 备份。导入将覆盖当前进度。</p><textarea class="code" id="import-text"></textarea>', [
      { label: "导入", cls: "btn-primary", fn: (root) => {
          try {
            const obj = JSON.parse($("#import-text", root).value);
            if (!obj || !obj.mastery || !obj.history) throw new Error("bad");
            S = obj; save(); applyTheme(); refreshChrome(); toast("导入成功"); location.hash = "#/home";
          } catch (e) { toast("数据格式不正确"); return false; }
        } },
      { label: "取消" }
    ]);
  };
  $("#reset-state").onclick = () => {
    modal("清空全部学习数据？", "<p>掌握度、错题本、历史记录将全部删除，无法恢复。建议先导出备份。</p>", [
      { label: "取消" },
      { label: "确认清空", cls: "btn-danger", fn: () => { S = defaultState(); save(); applyTheme(); refreshChrome(); toast("已重置"); location.hash = "#/home"; } }
    ]);
  };
}

/* ---------------- 框架刷新 ---------------- */
function applyTheme() { document.documentElement.dataset.theme = S.settings.theme || "light"; }
function refreshChrome() {
  /* 侧栏章节 */
  const nav = $("#chapter-nav");
  nav.innerHTML = COURSE.map(ch => {
    const m = chapterMastery(ch.id);
    return '<a class="ch-nav-item" href="#/chapter/' + ch.id + '" data-chnav="' + ch.id + '">' +
      '<div class="ch-nav-top"><span class="ch-nav-title">' + ch.order + '. ' + esc(ch.title) + '</span><span class="ch-nav-pct">' + m.toFixed(0) + '</span></div>' +
      '<div class="ch-nav-bar"><i style="width:' + m + '%"></i></div></a>';
  }).join("");
  /* 复习角标 */
  const due = dueReviewIds().length;
  const badge = $("#review-badge");
  badge.textContent = due; badge.classList.toggle("hidden", !due);
  /* 顶栏状态 */
  const st = detectState();
  const sb = $("#state-badge");
  sb.textContent = "状态：" + st.label; sb.className = "state-badge " + st.cls;
  const plan = computePlan(), today = todayStats();
  $("#today-progress").textContent = "今日 " + today.n + "/" + (plan.newTarget + plan.reviewTarget) + " 题";
  $("#streak-box").innerHTML = "🔥 连续学习 <strong>" + S.streak.days + "</strong> 天 · 累计 " + S.history.length + " 题";
  /* 当前导航高亮 */
  const hash = location.hash || "#/home";
  $$(".nav-item").forEach(a => a.classList.toggle("active", hash.startsWith(a.getAttribute("href"))));
  $$("[data-chnav]").forEach(a => a.classList.toggle("active", hash === "#/chapter/" + a.dataset.chnav || hash.startsWith("#/learn/") && SEC[hash.split("/")[2]] && SEC[hash.split("/")[2]]._ch === a.dataset.chnav));
}

/* ---------------- 路由 ---------------- */
const TITLES = { home: "学习主页", dashboard: "学情仪表盘", review: "复习与错题", exam: "应试模拟", placement: "摸底测试", settings: "设置与数据" };
function route() {
  clearExamTimer();
  if (qTimer) { clearInterval(qTimer); qTimer = null; }
  const parts = (location.hash || "#/home").replace(/^#\//, "").split("/");
  const name = parts[0] || "home", arg = parts[1];
  $("#topbar-title").textContent = TITLES[name] || (name === "chapter" && CH[arg] ? CH[arg].title : name === "learn" && SEC[arg] ? SEC[arg].title : "MathLab");
  $("#sidebar").classList.remove("open");
  if (name !== "practice" && session && session.mode === "exam") session = null;
  switch (name) {
    case "home": session = null; renderHome(); break;
    case "chapter": renderChapter(arg); break;
    case "learn": renderLearn(arg); break;
    case "dashboard": renderDashboard(); break;
    case "review": renderReview(); break;
    case "exam": renderExamConfig(); break;
    case "placement": renderPlacementIntro(); break;
    case "settings": renderSettings(); break;
    default: renderHome();
  }
  refreshChrome();
  window.scrollTo(0, 0);
}

/* ---------------- 启动 ---------------- */
applyTheme();
$("#theme-toggle").onclick = () => {
  S.settings.theme = S.settings.theme === "dark" ? "light" : "dark";
  applyTheme(); save();
  if (location.hash.startsWith("#/dashboard")) drawRadar();
};
$("#menu-toggle").onclick = () => $("#sidebar").classList.toggle("open");
window.addEventListener("hashchange", route);
if (!COURSE.length) {
  $("#view").innerHTML = '<div class="card"><h3>课程数据未加载</h3><p class="muted">请确认 data/ 目录下的 ch1.js ~ ch9.js 存在，并通过本地服务器或双击 index.html 打开。</p></div>';
} else {
  route();
}
/* 调试/自检接口（控制台可用） */
window.__MATHLAB__ = {
  get state() { return S; }, get session() { return session; }, COURSE, CH, SEC, EX, TAGMAP,
  grade, detectState, computePlan, targetDiff, chapterMastery, sectionMastery,
  startSession, save
};
})();