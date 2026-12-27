"use strict";

// The demo operates only on these fictional matches for "trail".
const messages = [
  [12, "Sam Rivera", "Winter trail closures", "PDF"],
  [11, "Alex Chen", "Trail club minutes", "PDF"],
  [10, "Maya Patel", "North Shore trail map", "PDF"],
  [10, "Alex Chen", "New trail signs", "Photo"],
  [10, "Sam Rivera", "Saturday trail cleanup", "PDF"],
  [10, "Maya Patel", "Colors on the Lake Trail", "Photo"],
  [9, "Maya Patel", "Pine Ridge trail map", "PDF"],
  [8, "Sam Rivera", "Trail running routes", "PDF"],
  [8, "Alex Chen", "On the summit trail", "Photo"],
  [7, "Maya Patel", "Trailhead parking", "Photo"],
  [6, "Alex Chen", "Summer trail guide", "PDF"],
  [6, "Sam Rivera", "Trail crew picnic", "Photo"],
  [5, "Sam Rivera", "Trail maintenance dates", "PDF"],
  [4, "Maya Patel", "Wildflowers on the trail", "Photo"],
  [3, "Alex Chen", "Trail race registration", "PDF"],
  [1, "Maya Patel", "Snowshoe trail guide", "PDF"]
];

const demo = document.querySelector("#trail");
demo.innerHTML = `
  <div class="toolbar">
    <span class="query"><svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m12 12 6 6"/></svg>trail</span>
    <output id="count" aria-live="polite"></output>
    <button id="reset" type="button">Clear filters</button>
  </div>
  <div class="workspace">
    <div class="filters">
      <div class="dates">
        <h3>Received in 2025</h3>
        <div id="chart" role="group" aria-label="Filter by month"></div>
      </div>
      <fieldset><legend>Sender</legend>
        <label><input type="checkbox" value="Maya Patel"> Maya Patel <span></span></label>
        <label><input type="checkbox" value="Alex Chen"> Alex Chen <span></span></label>
        <label><input type="checkbox" value="Sam Rivera"> Sam Rivera <span></span></label>
      </fieldset>
      <fieldset><legend>Attachment</legend>
        <label><input type="checkbox" value="PDF"> PDF <span></span></label>
        <label><input type="checkbox" value="Photo"> Photo <span></span></label>
      </fieldset>
    </div>
    <ul id="results" aria-label="Matching messages"></ul>
  </div>`;

const chart = demo.querySelector("#chart");
const results = demo.querySelector("#results");
const reset = demo.querySelector("#reset");
const fields = [...demo.querySelectorAll("fieldset")].map(group => [...group.querySelectorAll("input")]);
const hint = document.querySelector("#hint");
const months = Array.from({ length: 12 }, (_, i) =>
  new Date(2025, i, 1).toLocaleString("en", { month: "long" }));
let month = 0;

months.forEach((name, i) => {
  const bar = document.createElement("button");
  bar.type = "button";
  bar.append(document.createElement("span"), name[0]);
  bar.onclick = () => {
    month = month === i + 1 ? 0 : i + 1;
    update();
  };
  chart.append(bar);
});

function nextClue(senders, types) {
  if ((month && month !== 10) || types.some(type => type !== "PDF") || senders.some(name => name !== "Maya Patel"))
    return "Clear the filters and try just October, PDF and Maya Patel.";
  if (!month) return "Select the October bar (O) in the chart.";
  if (!types.length) return "It was a document, not a photo. Check PDF under Attachment.";
  if (!senders.length) return "Check Maya Patel under Sender to rule out the other PDFs.";
  return "Found it! North Shore trail map is the only match.";
}

function update() {
  const [senders, types] = fields.map(group => group.filter(input => input.checked).map(input => input.value));
  const inMonth = row => !month || row[0] === month;
  const bySender = row => !senders.length || senders.includes(row[1]);
  const byType = row => !types.length || types.includes(row[3]);
  const matches = messages.filter(row => bySender(row) && byType(row));
  const shown = matches.filter(inMonth);
  const counts = months.map((_, i) => matches.filter(row => row[0] === i + 1).length);
  const peak = Math.max(1, ...counts);

  [...chart.children].forEach((bar, i) => {
    const label = `${months[i]}: ${counts[i]} ${counts[i] === 1 ? "message" : "messages"}`;
    bar.title = label;
    bar.setAttribute("aria-label", label);
    bar.setAttribute("aria-pressed", month === i + 1);
    bar.disabled = !counts[i] && month !== i + 1;
    bar.style.setProperty("--height", `${100 * counts[i] / peak}%`);
  });

  fields.forEach((group, i) => {
    const candidates = messages.filter(row => inMonth(row) && (i ? bySender(row) : byType(row)));
    for (const input of group) {
      const count = candidates.filter(row => row[i ? 3 : 1] === input.value).length;
      input.disabled = !input.checked && !count;
      input.nextElementSibling.textContent = count;
    }
  });

  reset.disabled = !month && !senders.length && !types.length;
  demo.querySelector("#count").textContent = `${shown.length} of ${messages.length} matches`;
  if (hint) hint.textContent = nextClue(senders, types);
  results.replaceChildren();
  if (!shown.length) {
    const empty = document.createElement("li");
    empty.textContent = "No matches. Clear a filter to see more mail.";
    results.append(empty);
  }
  for (const [date, sender, subject, type] of shown) {
    const row = document.createElement("li");
    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.dataset.name = sender;
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = sender.split(" ").map(word => word[0]).join("");
    const message = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = sender;
    message.append(name, document.createElement("br"), subject);
    const info = document.createElement("small");
    info.textContent = `${months[date - 1].slice(0, 3)} · ${type}`;
    row.append(avatar, message, info);
    results.append(row);
  }
  results.scrollTop = 0;
}

reset.onclick = () => {
  month = 0;
  fields.flat().forEach(input => input.checked = false);
  update();
};
demo.querySelector(".filters").onchange = update;
update();
demo.hidden = false;

const roof = document.querySelector("#roof");
if (roof) {
  const refinements = roof.querySelector("fieldset");
  const rows = [...roof.querySelectorAll("li")];
  const updateRoof = () => {
    const selected = [...refinements.querySelectorAll(":checked")];
    for (const row of rows)
      row.hidden = !selected.every(filter => row.classList.contains(filter.value));
    const count = rows.filter(row => !row.hidden).length;
    roof.querySelector("output").textContent = count === 1 ? "1 match" : `${count} matches`;
  };
  refinements.addEventListener("change", updateRoof);
  refinements.hidden = false;
  updateRoof();
}
