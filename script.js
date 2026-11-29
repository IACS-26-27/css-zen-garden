/* Teacher-provided preview controls. Students: edit the CSS, not this file. */
document.addEventListener("DOMContentLoaded", () => {
  const files = ["style.css", "style2.css", "style3.css"];
  const sheet = document.querySelector("#thestyle");
  const source = document.querySelector("#csslink");
  function apply(filename) {
    if (!files.includes(filename)) return;
    sheet.setAttribute("href", filename);
    source.setAttribute("href", filename);
    document.querySelectorAll(".design-name").forEach(link => {
      if (link.hash === `#${filename}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
  function fromHash() {
    const filename = location.hash.slice(1);
    apply(files.includes(filename) ? filename : "style.css");
  }
  document.querySelector('[href="#next"]').addEventListener("click", event => {
    event.preventDefault();
    const next = (files.indexOf(sheet.getAttribute("href")) + 1) % files.length;
    location.hash = files[next];
  });
  document.querySelector('[href="#all"]').addEventListener("click", event => {
    event.preventDefault();
    const list = document.querySelector("#design-selection ul");
    if (list.dataset.expanded) return;
    list.dataset.expanded = "true";
    for (let i = 0; i < 20; i++) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.className = "design-name";
      link.href = `#${files[i % files.length]}`;
      link.textContent = `Sample design ${i + 1}`;
      li.append(link, " by Sample Designer");
      list.append(li);
    }
    apply(sheet.getAttribute("href"));
  });
  window.addEventListener("hashchange", fromHash);
  fromHash();
});
