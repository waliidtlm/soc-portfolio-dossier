/*
  §7 — the one island. Served as a static same-origin file and referenced with
  `is:inline src` so Astro does NOT inline it into the HTML; that keeps
  `script-src 'self'` valid with no 'unsafe-inline'.

  Progressive enhancement only:
  - Without this script, all four panels render stacked and fully readable.
  - With it, the panels become a folder-tab view with a fast, reduced-motion-aware
    flip, deep-linkable via hash, and full keyboard operation (arrows + Home/End).
  No inline handlers anywhere — everything is wired with addEventListener.
*/

function initWalkthrough(root) {
  const tabs = Array.from(root.querySelectorAll(".wt__tab"));
  const panels = Array.from(root.querySelectorAll(".wt__panel"));
  if (tabs.length === 0 || tabs.length !== panels.length) return;

  root.classList.add("is-enhanced");

  const idFor = (tab) => tab.dataset.tab || "";
  const panelById = (id) => panels.find((p) => p.id === "stage-" + id) || null;

  function activate(id, opts) {
    const options = opts || {};
    const focusPanel = options.focusPanel || false;
    const push = options.push !== false;
    const targetPanel = panelById(id);
    if (!targetPanel) return;

    tabs.forEach((tab) => {
      const selected = idFor(tab) === id;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.classList.toggle("is-active", panel === targetPanel);
    });

    if (focusPanel) targetPanel.focus();
    if (push && "#stage-" + id !== location.hash) {
      history.replaceState(null, "", "#stage-" + id);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      activate(idFor(tab), { focusPanel: true });
    });
  });

  const tablist = root.querySelector(".wt__tabs");
  if (tablist) {
    tablist.addEventListener("keydown", (e) => {
      const current = tabs.findIndex(
        (t) => t.getAttribute("aria-selected") === "true"
      );
      if (current < 0) return;
      let next = current;
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
          next = (current + 1) % tabs.length;
          break;
        case "ArrowLeft":
        case "ArrowUp":
          next = (current - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = tabs.length - 1;
          break;
        default:
          return;
      }
      e.preventDefault();
      const tab = tabs[next];
      activate(idFor(tab));
      tab.focus();
    });
  }

  root.querySelectorAll("button[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const codeEl = btn.closest(".exhibit")
        ? btn.closest(".exhibit").querySelector("code")
        : null;
      const code = codeEl ? codeEl.textContent || "" : "";
      try {
        await navigator.clipboard.writeText(code);
        const prev = btn.textContent;
        btn.textContent = "Copied";
        window.setTimeout(() => {
          btn.textContent = prev;
        }, 1400);
      } catch (err) {
        btn.textContent = "Copy failed";
      }
    });
  });

  const match = location.hash.match(/^#stage-([a-z-]+)$/);
  const fromHash = match ? match[1] : null;
  const initial = fromHash && panelById(fromHash) ? fromHash : idFor(tabs[0]);
  activate(initial, { push: false });

  window.addEventListener("hashchange", () => {
    const m = location.hash.match(/^#stage-([a-z-]+)$/);
    const id = m ? m[1] : null;
    if (id && panelById(id)) activate(id, { push: false });
  });
}

document.querySelectorAll("[data-walkthrough]").forEach(initWalkthrough);
