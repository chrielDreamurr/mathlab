/* MathLab 数据校验：schema + KaTeX 解析 + 统计 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = __dirname;
const katexSrc = fs.readFileSync(path.join(ROOT, "assets/katex/katex.min.js"), "utf8");
const sandbox = { window: {}, console };
vm.createContext(sandbox);
vm.runInContext(katexSrc, sandbox);
const katex = sandbox.window.katex || sandbox.katex;

const files = process.argv.slice(2).length ? process.argv.slice(2)
  : fs.readdirSync(path.join(ROOT, "data")).filter(f => /^ch\d+\.js$/.test(f)).sort();
let errors = [], warnings = [], stats = { chapters: 0, sections: 0, examples: 0, exercises: 0, byDiff: {}, byType: {} };
const allIds = new Set();

function decodeEntities(s) {
  return s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
}
function checkMath(str, where) {
  if (typeof str !== "string") return;
  str = decodeEntities(str); // HTML 片段中的实体在浏览器里会先解码再交给 KaTeX
  // 提取 $$...$$ 与 $...$
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let m, count = 0;
  while ((m = re.exec(str))) {
    count++;
    const tex = m[1] || m[2];
    try { katex.renderToString(tex, { throwOnError: true, displayMode: !!m[1], strict: false }); }
    catch (e) { errors.push(where + " LaTeX错误: " + e.message.slice(0, 140) + " | tex: " + tex.slice(0, 80)); }
  }
  // 未配对的 $
  const stripped = str.replace(re, "");
  if (stripped.includes("$")) warnings.push(where + " 可能存在未配对的 $");
  return count;
}
function checkHTML(str, where) {
  if (typeof str !== "string") { errors.push(where + " 不是字符串"); return; }
  if (/<script|<iframe|javascript:/i.test(str)) errors.push(where + " 含危险标签");
  if (str.includes("${")) errors.push(where + " 含 ${（String.raw 中危险）");
  checkMath(str, where);
}

for (const f of files) {
  const fp = path.join(ROOT, "data", f);
  const ctx = { window: { COURSE: [] }, console };
  vm.createContext(ctx);
  try { vm.runInContext(fs.readFileSync(fp, "utf8"), ctx, { filename: f }); }
  catch (e) { errors.push(f + " 语法/运行错误: " + e.message); continue; }
  const courses = ctx.window.COURSE;
  if (!Array.isArray(courses) || courses.length !== 1) { errors.push(f + " 应恰好 push 一个章节"); continue; }
  const ch = courses[0];
  stats.chapters++;
  const w = f + "/" + ch.id;
  if (!ch.id || !ch.title || typeof ch.order !== "number") errors.push(w + " 缺 id/title/order");
  if (!Array.isArray(ch.sections) || !ch.sections.length) { errors.push(w + " 无 sections"); continue; }
  checkHTML(ch.intro, w + ".intro");
  ch.sections.forEach((sec, si) => {
    const sw = w + "." + sec.id;
    stats.sections++;
    if (!sec.id || !sec.title) errors.push(sw + " 缺 id/title");
    if (allIds.has(sec.id)) errors.push(sw + " id 重复"); allIds.add(sec.id);
    if (typeof sec.minutes !== "number") warnings.push(sw + " minutes 非数字");
    checkHTML(sec.concept, sw + ".concept");
    if (!sec.concept || sec.concept.length < 300) warnings.push(sw + " concept 过短(" + (sec.concept || "").length + ")");
    if (!Array.isArray(sec.examples) || sec.examples.length < 1) errors.push(sw + " 缺例题");
    (sec.examples || []).forEach((ex, i) => {
      stats.examples++;
      checkHTML(ex.problem, sw + ".ex" + i + ".problem");
      checkHTML(ex.solution, sw + ".ex" + i + ".solution");
    });
    if (!Array.isArray(sec.exercises) || sec.exercises.length < 5) errors.push(sw + " 习题不足5道: " + (sec.exercises || []).length);
    (sec.exercises || []).forEach((q, qi) => {
      const qw = sw + "." + q.id;
      stats.exercises++;
      if (!q.id) { errors.push(qw + " 缺 id"); return; }
      if (allIds.has(q.id)) errors.push(qw + " id 重复"); allIds.add(q.id);
      if (!["choice", "numeric", "fill"].includes(q.type)) errors.push(qw + " type 非法: " + q.type);
      if (!(q.difficulty >= 1 && q.difficulty <= 5)) errors.push(qw + " difficulty 非法");
      stats.byDiff[q.difficulty] = (stats.byDiff[q.difficulty] || 0) + 1;
      stats.byType[q.type] = (stats.byType[q.type] || 0) + 1;
      if (!Array.isArray(q.tags) || !q.tags.length) warnings.push(qw + " 无 tags");
      checkHTML(q.stem, qw + ".stem");
      checkHTML(q.hint, qw + ".hint");
      checkHTML(q.solution, qw + ".solution");
      if (q.type === "choice") {
        if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(qw + " options 应为4个");
        else q.options.forEach((o, i) => checkHTML(o, qw + ".opt" + i));
        if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3)) errors.push(qw + " answer 应为0~3整数");
      } else if (q.type === "numeric") {
        if (typeof q.answer !== "number" || !isFinite(q.answer)) errors.push(qw + " numeric answer 应为有限数字");
      } else {
        const acc = Array.isArray(q.answer) ? q.answer : [q.answer];
        if (!acc.length || acc.some(a => typeof a !== "string" || !a.trim())) errors.push(qw + " fill answer 应为非空字符串数组");
      }
    });
  });
}
console.log("=== 统计 ===");
console.log(JSON.stringify(stats, null, 1));
console.log("=== 警告 (" + warnings.length + ") ===");
warnings.slice(0, 40).forEach(x => console.log("WARN " + x));
console.log("=== 错误 (" + errors.length + ") ===");
errors.slice(0, 80).forEach(x => console.log("ERR " + x));
process.exit(errors.length ? 1 : 0);