const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  const label = themeToggle.querySelector(".theme-label");
  const icon = themeToggle.querySelector("[aria-hidden='true']");
  let savedTheme = null;

  try { savedTheme = localStorage.getItem("octagon-theme"); } catch {}
  if (savedTheme === "light") document.documentElement.dataset.theme = "light";

  function updateThemeButton() {
    const light = document.documentElement.dataset.theme === "light";
    themeToggle.setAttribute("aria-pressed", String(light));
    themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    if (label) label.textContent = light ? "DARK MODE" : "LIGHT MODE";
    if (icon) icon.textContent = light ? "☾" : "☀";
  }

  updateThemeButton();
  themeToggle.addEventListener("click", () => {
    const light = document.documentElement.dataset.theme !== "light";
    if (light) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem("octagon-theme", light ? "light" : "dark"); } catch {}
    updateThemeButton();
  });
}


// Fighter profile dialog
const fighterDialog = document.getElementById("fighter-dialog");
const dialogClose = document.querySelector(".dialog-close");

function openFighterProfile(card) {
  if (!fighterDialog || !card) return;
  const get = (key) => card.dataset[key] || "—";
  const photo = card.querySelector(".fighter-photo");
  document.getElementById("dialog-name").textContent = get("name");
  document.getElementById("dialog-division").textContent = `${get("division")} · ${get("country")}`;
  document.getElementById("dialog-nickname").textContent = card.querySelector(".card-info h3")?.textContent.replace(/\n/g, " ").trim() || "";
  document.getElementById("dialog-record").textContent = get("record");
  document.getElementById("dialog-country").textContent = get("country");
  document.getElementById("dialog-style").textContent = get("style");
  document.getElementById("dialog-bio").textContent = get("bio");
  const dialogPhoto = document.getElementById("dialog-photo");
  dialogPhoto.src = photo?.src || "";
  dialogPhoto.alt = get("name");
  if (typeof fighterDialog.showModal === "function") fighterDialog.showModal();
}
document.querySelectorAll(".profile-card[data-name]").forEach((card) => {
  card.addEventListener("click", () => openFighterProfile(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openFighterProfile(card);
    }
  });
});
dialogClose?.addEventListener("click", () => fighterDialog?.close());
fighterDialog?.addEventListener("click", (event) => {
  if (event.target === fighterDialog) fighterDialog.close();
});

// Ranking category tabs
const rankingData = {
  p4p: [
    ["01","Ilia Topuria","GEORGIA","LIGHTWEIGHT","STRIKER"],
    ["02","Islam Makhachev","RUSSIA","WELTERWEIGHT","GRAPPLER"],
    ["03","Alex Pereira","BRAZIL","LIGHT HEAVYWEIGHT","STRIKER"],
    ["04","Merab Dvalishvili","GEORGIA","BANTAMWEIGHT","WRESTLER"],
    ["05","Khamzat Chimaev","UAE","MIDDLEWEIGHT","GRAPPLER"]
  ],
  lightweight: [
    ["01","Ilia Topuria","GEORGIA","LIGHTWEIGHT","STRIKER"],
    ["02","Max Holloway","USA","LIGHTWEIGHT","STRIKER"],
    ["03","Conor McGregor","IRELAND","LIGHTWEIGHT","STRIKER"]
  ],
  welterweight: [
    ["01","Islam Makhachev","RUSSIA","WELTERWEIGHT","GRAPPLER"],
    ["02","Featured Contender","—","WELTERWEIGHT","ALL-ROUNDER"]
  ],
  middleweight: [
    ["01","Khamzat Chimaev","UAE","MIDDLEWEIGHT","GRAPPLER"],
    ["02","Israel Adesanya","NIGERIA","MIDDLEWEIGHT","STRIKER"]
  ]
};
const rankingRows = document.getElementById("ranking-rows");
document.querySelectorAll(".ranking-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".ranking-tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    const rows = rankingData[tab.dataset.division] || [];
    if (rankingRows) {
      rankingRows.innerHTML = rows.map((row) => `
        <tr>
          <td class="rank-number">${row[0]}</td>
          <td class="rank-name">${row[1]}</td>
          <td>${row[2]}</td><td>${row[3]}</td><td>${row[4]}</td>
        </tr>`).join("");
    }
  });
});

// Close the mobile navigation after selecting a page.
document.querySelectorAll(".nav-page, .nav-cta, .hero-actions label, .home-section label").forEach((item) => {
  item.addEventListener("click", () => {
    const menu = document.getElementById("menu-toggle");
    if (menu) menu.checked = false;
  });
});
