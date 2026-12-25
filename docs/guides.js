"use strict";

const filter = document.querySelector("#filter");
const feedback = document.querySelector("#feedback");
const guides = [...document.querySelectorAll(".topics article")];

function filterGuides() {
  const terms = filter.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  for (const guide of guides) {
    const text = `${guide.textContent} ${guide.dataset.terms}`.toLowerCase();
    guide.hidden = !terms.every(term => text.includes(term));
    if (!guide.hidden) count++;
  }
  feedback.textContent = count ? `${count} ${count === 1 ? "guide" : "guides"}` :
    "No guides found. Try a shorter term or clear the search.";
}

filter.addEventListener("input", filterGuides);
window.addEventListener("pageshow", filterGuides);
document.querySelector("#finder").hidden = false;
