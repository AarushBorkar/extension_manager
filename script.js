const extensionData = [
  {
    id: "repo-radar",
    name: "Repo Radar",
    shortLabel: "RR",
    description: "Keeps GitHub repos, open issues, and assignment branches pinned while you switch between labs.",
    isActive: true,
    badgeFrom: "#d9f0ff",
    badgeTo: "#9bd0ff",
    badgeText: "#12385f",
  },
  {
    id: "citation-snap",
    name: "Citation Snap",
    shortLabel: "CS",
    description: "Saves clean IEEE and APA references from research papers so report writing feels less chaotic.",
    isActive: true,
    badgeFrom: "#ffe0ea",
    badgeTo: "#ffc0d3",
    badgeText: "#6d2142",
  },
  {
    id: "focus-sprint",
    name: "Focus Sprint",
    shortLabel: "FS",
    description: "Blocks distracting tabs during study sprints and gently reopens them when your timer ends.",
    isActive: false,
    badgeFrom: "#fce1bf",
    badgeTo: "#ffd29c",
    badgeText: "#6a3f07",
  },
  {
    id: "json-peek",
    name: "JSON Peek",
    shortLabel: "JP",
    description: "Formats API responses inside the browser so MERN and React practice projects stay easy to inspect.",
    isActive: true,
    badgeFrom: "#f5d9ff",
    badgeTo: "#dab4ff",
    badgeText: "#55217d",
  },
  {
    id: "dsa-sheet-pin",
    name: "DSA Sheet Pin",
    shortLabel: "DP",
    description: "Keeps your current problem sheet, time complexity notes, and revision streak in one compact panel.",
    isActive: true,
    badgeFrom: "#dad2ff",
    badgeTo: "#b9a8ff",
    badgeText: "#312169",
  },
  {
    id: "lecture-linker",
    name: "Lecture Linker",
    shortLabel: "LL",
    description: "Groups LMS tabs, lecture recordings, and slide decks together so missed classes are easier to catch up on.",
    isActive: false,
    badgeFrom: "#d8e7ff",
    badgeTo: "#abc9ff",
    badgeText: "#203e74",
  },
  {
    id: "debug-desk",
    name: "Debug Desk",
    shortLabel: "DD",
    description: "Highlights console errors, stack traces, and failed requests while you debug mini-project submissions.",
    isActive: true,
    badgeFrom: "#d5fff2",
    badgeTo: "#8ef2d5",
    badgeText: "#0d5b4b",
  },
  {
    id: "tab-tidy",
    name: "Tab Tidy",
    shortLabel: "TT",
    description: "Sorts internship prep, coursework, and random rabbit-hole tabs into tidy groups before your laptop melts.",
    isActive: false,
    badgeFrom: "#eef0ff",
    badgeTo: "#c6cbff",
    badgeText: "#303d90",
  },
  {
    id: "contrast-lab",
    name: "Contrast Lab",
    shortLabel: "CL",
    description: "Checks color contrast on portfolio and class project pages so your UI decisions stay accessible.",
    isActive: true,
    badgeFrom: "#ccfff3",
    badgeTo: "#8ef5db",
    badgeText: "#0a5a4d",
  },
];

const state = {
  theme: getInitialTheme(),
  filter: "all",
  extensions: extensionData.map((extension) => ({ ...extension })),
};

const grid = document.querySelector("#extensionsGrid");
const emptyState = document.querySelector("#emptyState");
const announcer = document.querySelector("#announcer");
const filters = document.querySelector(".filters");
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");

applyTheme(state.theme);
render();

if (filters) {
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");

    if (!button) {
      return;
    }

    state.filter = button.dataset.filter;
    updateFilterButtons();
    render();
  });
}

if (grid) {
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");

    if (!button) {
      return;
    }

    const { action, id } = button.dataset;

    if (action === "remove") {
      removeExtension(id);
      return;
    }

    if (action === "toggle") {
      toggleExtension(id);
    }
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme(state.theme);
  });
}

function render() {
  if (!grid) {
    return;
  }

  const visibleExtensions = getVisibleExtensions();

  grid.innerHTML = visibleExtensions.map(createCardMarkup).join("");

  if (emptyState) {
    emptyState.hidden = visibleExtensions.length !== 0;
  }
}

function getVisibleExtensions() {
  if (state.filter === "active") {
    return state.extensions.filter((extension) => extension.isActive);
  }

  if (state.filter === "inactive") {
    return state.extensions.filter((extension) => !extension.isActive);
  }

  return state.extensions;
}

function createCardMarkup(extension) {
  const statusLabel = extension.isActive ? "Deactivate" : "Activate";

  return `
    <article class="extension-card" data-id="${extension.id}">
      <div class="extension-card__header">
        <div
          class="extension-card__badge"
          style="--badge-from:${extension.badgeFrom}; --badge-to:${extension.badgeTo}; --badge-text:${extension.badgeText};"
          aria-hidden="true"
        >
          ${extension.shortLabel}
        </div>

        <div>
          <h2 class="extension-card__title">${extension.name}</h2>
          <p class="extension-card__description">${extension.description}</p>
        </div>
      </div>

      <div class="extension-card__footer">
        <button
          class="ghost-button"
          type="button"
          aria-label="Remove ${extension.name}"
          data-action="remove"
          data-id="${extension.id}"
        >
          Remove
        </button>

        <button
          class="toggle"
          type="button"
          role="switch"
          aria-checked="${extension.isActive}"
          aria-label="${statusLabel} ${extension.name}"
          data-action="toggle"
          data-id="${extension.id}"
        >
          <span class="toggle__thumb"></span>
        </button>
      </div>
    </article>
  `;
}

function updateFilterButtons() {
  if (!filters) {
    return;
  }

  const buttons = filters.querySelectorAll("[data-filter]");

  buttons.forEach((button) => {
    const isActive = button.dataset.filter === state.filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function toggleExtension(id) {
  const extension = state.extensions.find((item) => item.id === id);

  if (!extension) {
    return;
  }

  extension.isActive = !extension.isActive;

  if (announcer) {
    announcer.textContent = `${extension.name} ${extension.isActive ? "activated" : "deactivated"}.`;
  }

  render();
}

function removeExtension(id) {
  const extension = state.extensions.find((item) => item.id === id);

  if (!extension) {
    return;
  }

  state.extensions = state.extensions.filter((item) => item.id !== id);

  if (announcer) {
    announcer.textContent = `${extension.name} removed from your extensions list.`;
  }

  render();
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  if (themeIcon) {
    themeIcon.src = theme === "dark" ? "./assets/images/icon-sun.svg" : "./assets/images/icon-moon.svg";
  }

  if (themeToggle) {
    const isDarkTheme = theme === "dark";

    themeToggle.setAttribute("aria-label", isDarkTheme ? "Switch to light theme" : "Switch to dark theme");
    themeToggle.setAttribute("aria-pressed", String(isDarkTheme));
  }

  try {
    localStorage.setItem("study-extensions-theme", theme);
  } catch {
    // Theme persistence is optional when storage is unavailable.
  }
}

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem("study-extensions-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch {
    // Ignore storage issues and fall back to system preference.
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
