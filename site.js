// The directory is rendered in HTML; JS only filters the already-visible rows.
const q = document.querySelector("#q");
const list = document.querySelector("#list");
const count = document.querySelector("#count");
const entries = Array.from(list.querySelectorAll("li"), li => ({
  li,
  name: li.querySelector("a").textContent
}));
function show() {
  const query = q.value.trim();
  let shown = 0;
  for (const {li, name} of entries) {
    const match = name.includes(query);
    li.hidden = !match;
    if (match) shown++;
  }
  count.textContent = "收录条目：" + shown + " / " + entries.length;
}
q.addEventListener("input", show);
show();
