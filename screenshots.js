"use strict";

const preview = document.querySelector("#preview");
if (typeof preview.showModal === "function") {
  const image = new Image();
  preview.append(image);
  for (const link of document.querySelectorAll(".gallery a")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      preview.querySelector("a").href = link.href;
      preview.querySelector("strong").textContent = link.querySelector("span").textContent;
      preview.showModal();
    });
  }
  preview.querySelector("button").addEventListener("click", () => preview.close());
  preview.addEventListener("click", event => {
    if (event.target === preview) preview.close();
  });
}
