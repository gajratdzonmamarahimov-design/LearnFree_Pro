const COURSES = [
  {
    id: "basics",
    title: "1. Асосҳои барномасозӣ (30 рӯз)",
    desc: "Мантиқ, алгоритм, шартҳо ва сиклҳо.",
    code: "1. Ададҳоро гир\n2. Ҷамъ кун\n3. Натиҷаро барор",
    q: "Алгоритм чист?",
    opts: ["Қадамҳои пайдарпай барои ҳалли масъала", "Танҳо расми сайт", "Кабели интернет"],
    ans: 0
  },
  {
    id: "python",
    title: "2. Python (30 рӯз)",
    desc: "Забони содда барои барномаҳо ва ботҳо.",
    code: "name = 'Code30'\nprint('Салом,', name)",
    q: "Кадом функсия матнро чоп мекунад?",
    opts: ["echo()", "print()", "show()"],
    ans: 1
  },
  {
    id: "html_css",
    title: "3. HTML ва CSS (30 рӯз)",
    desc: "Сохтани сохтори сайт ва зебо кардани он.",
    code: "<h1>Салом!</h1>\n<p>Ин саҳифаи веб аст.</p>",
    q: "Кадом таг сарлавҳаи калон месозад?",
    opts: ["<h1>", "<footer>", "<br>"],
    ans: 0
  },
  {
    id: "js",
    title: "4. JavaScript (30 рӯз)",
    desc: "Зинда кардани саҳифа ва тугмаҳо.",
    code: "let day = 1;\nconsole.log('Рӯзи:', day);",
    q: "JavaScript саҳифаро чӣ гуна мекунад?",
    opts: ["Интерактивӣ ва зинда", "Хомӯш", "Танҳо сиёҳу сафед"],
    ans: 0
  },
  {
    id: "db",
    title: "5. Базаи маълумот ва Сервер (30 рӯз)",
    desc: "Нигоҳ доштани маълумот ва кори сервер.",
    code: "SELECT * FROM students;",
    q: "Базаи маълумот барои чӣ лозим аст?",
    opts: ["Нигоҳдории доимии маълумот", "Тоза кардани экран", "Баланд кардани овоз"],
    ans: 0
  }
];

let doneMap = {};
try {
  doneMap = JSON.parse(localStorage.getItem("code30_done") || "{}");
} catch (err) {
  doneMap = {};
}

let currentCourse = null;
let currentDay = null;

const coursesEl = document.getElementById("courses");
const courseBoxEl = document.getElementById("course-box");
const lessonBoxEl = document.getElementById("lesson-box");

function getTopicName(courseId, day) {
  try {
    if (typeof TOPICS_30 !== "undefined" && TOPICS_30 && Array.isArray(TOPICS_30[courseId])) {
      if (TOPICS_30[courseId][day - 1]) {
        return TOPICS_30[courseId][day - 1];
      }
    }
  } catch (e) {}
  return "Мавзуи рӯзи " + day;
}

function saveDone() {
  try {
    localStorage.setItem("code30_done", JSON.stringify(doneMap));
  } catch (err) {}
}

function countDone(courseId) {
  let n = 0;
  for (let d = 1; d <= 30; d++) {
    if (doneMap[courseId + "_" + d]) n++;
  }
  return n;
}

function showCourses() {
  courseBoxEl.classList.add("hidden");
  lessonBoxEl.classList.add("hidden");
  coursesEl.classList.remove("hidden");
  coursesEl.innerHTML = "";

  for (let i = 0; i < COURSES.length; i++) {
    const c = COURSES[i];
    const done = countDone(c.id);
    const pct = Math.round((done / 30) * 100);

    const card = document.createElement("div");
    card.className = "card";

    const h3 = document.createElement("h3");
    h3.textContent = c.title;

    const p = document.createElement("p");
    p.className = "sub";
    p.textContent = c.desc;

    const barBg = document.createElement("div");
    barBg.className = "bar-bg";
    const barFill = document.createElement("div");
    barFill.className = "bar-fill";
    barFill.style.width = pct + "%";
    barBg.appendChild(barFill);

    const small = document.createElement("small");
    small.textContent = "Анҷом ёфт: " + done + " / 30 (" + pct + "%)";

    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = "Кушодани 30 рӯз";
    btn.addEventListener("click", function () {
      openCourse(c.id);
    });

    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(barBg);
    card.appendChild(small);
    card.appendChild(document.createElement("br"));
    card.appendChild(btn);
    coursesEl.appendChild(card);
  }
}

function openCourse(courseId) {
  let found = null;
  for (let i = 0; i < COURSES.length; i++) {
    if (COURSES[i].id === courseId) found = COURSES[i];
  }
  if (!found) return;

  currentCourse = found;
  currentDay = null;
  coursesEl.classList.add("hidden");
  lessonBoxEl.classList.add("hidden");
  courseBoxEl.classList.remove("hidden");

  document.getElementById("c-title").textContent = found.title;
  document.getElementById("c-desc").textContent = found.desc;
  updateProgressBar();

  const daysEl = document.getElementById("days");
  daysEl.innerHTML = "";

  for (let d = 1; d <= 30; d++) {
    const isDone = !!doneMap[found.id + "_" + d];
    const tName = getTopicName(found.id, d);

    const btn = document.createElement("button");
    btn.className = "day-btn" + (isDone ? " done" : "");

    const strong = document.createElement("strong");
    strong.textContent = "Рӯзи " + d + (isDone ? " (✔)" : "");

    const small = document.createElement("small");
    small.textContent = tName;

    btn.appendChild(strong);
    btn.appendChild(document.createElement("br"));
    btn.appendChild(small);

    btn.addEventListener("click", function () {
      openDay(d);
    });

    daysEl.appendChild(btn);
  }
}

function updateProgressBar() {
  if (!currentCourse) return;
  const done = countDone(currentCourse.id);
  const pct = Math.round((done / 30) * 100);
  document.getElementById("c-prog-text").textContent = "Пешрафт: " + done + " аз 30 рӯз (" + pct + "%)";
  document.getElementById("c-prog-fill").style.width = pct + "%";
}

function openDay(day) {
  if (!currentCourse) return;
  currentDay = day;

  const topicName = getTopicName(currentCourse.id, day);
  const info =
    typeof getLessonDetails === "function"
      ? getLessonDetails(currentCourse.id, day, topicName, currentCourse.title)
      : {
          goal: "Мавзуи «" + topicName + "»",
          details: ["Шарҳ ва амалияи рӯзи " + day],
          task: "Мисоли амалӣ нависед."
        };

  lessonBoxEl.classList.remove("hidden");
  document.getElementById("l-title").textContent = currentCourse.title + " — Рӯзи " + day + ": " + topicName;

  const goalEl = document.getElementById("l-goal");
  if (goalEl) goalEl.textContent = "Мақсади дарс: " + info.goal;

  const detailsEl = document.getElementById("l-details");
  if (detailsEl) {
    detailsEl.innerHTML = "";
    for (let i = 0; i < info.details.length; i++) {
      const li = document.createElement("li");
      li.textContent = info.details[i];
      detailsEl.appendChild(li);
    }
  }

  const taskEl = document.getElementById("l-task");
  if (taskEl) taskEl.textContent = info.task;

  document.getElementById("l-code").textContent = currentCourse.code;
  document.getElementById("l-question").textContent = currentCourse.q;
  document.getElementById("l-result").textContent = "";

  const optsEl = document.getElementById("l-options");
  optsEl.innerHTML = "";

  for (let i = 0; i < currentCourse.opts.length; i++) {
    const label = document.createElement("label");
    label.className = "opt";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "ans";
    radio.value = String(i);

    const span = document.createElement("span");
    span.textContent = " " + currentCourse.opts[i];

    label.appendChild(radio);
    label.appendChild(span);
    optsEl.appendChild(label);
  }

  const isDone = !!doneMap[currentCourse.id + "_" + day];
  document.getElementById("done-btn").textContent = isDone ? "Бекор кардани анҷом" : "Дарс анҷом ёфт";
  lessonBoxEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

document.getElementById("check-btn").addEventListener("click", function () {
  if (!currentCourse) return;
  const chosen = document.querySelector("input[name='ans']:checked");
  const resEl = document.getElementById("l-result");

  if (!chosen) {
    resEl.style.color = "#fbbf24";
    resEl.textContent = "Аввал як ҷавобро интихоб кунед.";
    return;
  }

  if (Number(chosen.value) === currentCourse.ans) {
    resEl.style.color = "#4ade80";
    resEl.textContent = "Офарин! Ҷавоб дуруст аст.";
  } else {
    resEl.style.color = "#f87171";
    resEl.textContent = "Нодуруст. Бори дигар санҷед.";
  }
});

document.getElementById("done-btn").addEventListener("click", function () {
  if (!currentCourse || !currentDay) return;
  const key = currentCourse.id + "_" + currentDay;
  doneMap[key] = !doneMap[key];
  saveDone();
  openCourse(currentCourse.id);
  openDay(currentDay);
});

document.getElementById("back-btn").addEventListener("click", showCourses);

showCourses();