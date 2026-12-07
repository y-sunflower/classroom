// Repair semantics on controls inserted by the theme, including instant navigation.
(function () {
  function updateAccessibility() {
    document.querySelectorAll(".md-nav--primary").forEach(nav => {
      nav.setAttribute("aria-label", "Course navigation");
    });
    document.querySelectorAll("nav.md-code__nav").forEach(nav => {
      const group = document.createElement("div");
      for (const attribute of nav.attributes) group.setAttribute(attribute.name, attribute.value);
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", "Code actions");
      group.append(...nav.childNodes);
      nav.replaceWith(group);
    });
    document.querySelectorAll(".md-annotation").forEach(note => {
      note.setAttribute("role", "note");
    });
    document.querySelectorAll(".md-annotation__index").forEach(link => {
      link.setAttribute("aria-label", "Code annotation " + (link.textContent.trim() || "details"));
    });
    document.querySelectorAll(".task-list-item input").forEach(input => {
      input.setAttribute("aria-label", input.closest("li").textContent.trim());
    });
    document.querySelectorAll(".tabbed-set").forEach((set, setIndex) => {
      const labels = set.querySelector(":scope > .tabbed-labels");
      const tabs = Array.from(labels?.querySelectorAll("a") || []);
      const panels = set.querySelectorAll(":scope > .tabbed-content > .tabbed-block");
      if (!labels) return;
      labels.setAttribute("role", "tablist");
      labels.setAttribute("aria-label", "Lesson tabs " + (setIndex + 1));
      tabs.forEach((tab, index) => {
        const input = document.getElementById(tab.getAttribute("href").slice(1));
        if (!input || !panels[index]) return;
        tab.id = input.id + "_tab";
        panels[index].id = input.id + "_panel";
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", panels[index].id);
        tab.setAttribute("aria-selected", String(input.checked));
        tab.tabIndex = input.checked ? 0 : -1;
        panels[index].setAttribute("role", "tabpanel");
        panels[index].setAttribute("aria-labelledby", tab.id);
        if (tab.dataset.keyboardReady) return;
        tab.dataset.keyboardReady = "true";
        tab.addEventListener("keydown", event => {
          let next = index;
          if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
          else if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = tabs.length - 1;
          else if (event.key === " ") { event.preventDefault(); tab.click(); return; }
          else return;
          event.preventDefault();
          tabs[next].click();
          tabs[next].focus();
        });
      });
    });
    document.querySelectorAll(".md-typeset__scrollwrap").forEach((wrapper, index) => {
      wrapper.tabIndex = 0;
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute("aria-label", "Scrollable data table " + (index + 1));
    });
    document.querySelectorAll("pre > code").forEach((code, index) => {
      if (code.scrollWidth > code.clientWidth) {
        code.tabIndex = 0;
        code.setAttribute("role", "region");
        code.setAttribute("aria-label", "Scrollable code example " + (index + 1));
      }
    });
  }
  let scheduled = false;
  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; updateAccessibility(); });
  }
  new MutationObserver(scheduleUpdate).observe(document.body, { childList: true, subtree: true });
  window.addEventListener("resize", scheduleUpdate);
  document.addEventListener("change", scheduleUpdate);
  document.addEventListener("click", scheduleUpdate);
  if (typeof document$ !== "undefined") document$.subscribe(scheduleUpdate);
  scheduleUpdate();
})();
