const timeEl = document.getElementById("time")!;
const dateEl = document.getElementById("date")!;

const DAYS = ["日", "月", "火", "水", "木", "金", "土"];

function update(): void {
  const now = new Date();

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  timeEl.textContent = `${hh}:${mm}:${ss}`;

  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const dayOfWeek = DAYS[now.getDay()];
  dateEl.textContent = `${year}年${month}月${day}日（${dayOfWeek}）`;
}

update();
setInterval(update, 1000);
