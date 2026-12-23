const STORAGE_KEY = "bunkbuddy-subjects";
const list = document.querySelector("#subjects");
const template = document.querySelector("#subject-template");
const overall = document.querySelector("#overall");

const plural = (n) => `${n} ${n === 1 ? "class" : "classes"}`;

function readCard(card) {
  const total = parseCount(card.querySelector(".total").value, "Total classes");
  const attended = parseCount(card.querySelector(".attended").value, "Attended classes");
  const error = total.error || attended.error;
  if (error) return { error };
  const result = calculateAttendance(attended.value, total.value);
  return { ...result, attended: attended.value, total: total.value };
}

function renderCard(card) {
  const result = readCard(card);
  const percent = card.querySelector(".percent");
  const message = card.querySelector(".message");

  card.dataset.state = result.error ? "empty" : result.mustAttend ? "low" : "safe";
  card.querySelector(".fill").style.width = `${result.error ? 0 : result.percentage}%`;
  percent.textContent = result.error ? "--%" : `${result.percentage}%`;

  if (result.error) message.textContent = result.error;
  else if (result.mustAttend) message.textContent = `Attend the next ${plural(result.mustAttend)} in a row to get back to 75%.`;
  else if (result.canBunk) message.textContent = `You can safely bunk ${plural(result.canBunk)}.`;
  else message.textContent = "0 classes to bunk. Don't miss the next one.";
}

function renderOverall() {
  const valid = [...list.children].map(readCard).filter((r) => !r.error);
  overall.hidden = list.children.length < 2 || valid.length === 0;
  if (overall.hidden) return;
  const attended = valid.reduce((sum, r) => sum + r.attended, 0);
  const total = valid.reduce((sum, r) => sum + r.total, 0);
  const { percentage } = calculateAttendance(attended, total);
  overall.textContent = `Overall: ${percentage}% (${attended} of ${total} across ${valid.length} subjects)`;
}

function save() {
  const data = [...list.children].map((card) => ({
    name: card.querySelector(".name").value,
    total: card.querySelector(".total").value,
    attended: card.querySelector(".attended").value,
  }));
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) && data.length ? data : [{}];
  } catch {
    return [{}];
  }
}

function addSubject({ name = "", total = "", attended = "" } = {}) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.querySelector(".name").value = name;
  card.querySelector(".total").value = total;
  card.querySelector(".attended").value = attended;
  list.append(card);
  renderCard(card);
}

function update() {
  renderOverall();
  save();
}

list.addEventListener("input", (event) => {
  renderCard(event.target.closest(".subject"));
  update();
});

list.addEventListener("click", (event) => {
  if (!event.target.matches(".remove")) return;
  event.target.closest(".subject").remove();
  if (!list.children.length) addSubject();
  update();
});

document.querySelector("#add").addEventListener("click", () => {
  addSubject();
  update();
});

load().forEach(addSubject);
renderOverall();
