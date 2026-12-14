/*
  MoDsWithK - simple game-card editor
  Add your own items to the games array below.
  icon: one letter, emoji or short text
  link: paste your game/article URL
  Use trusted, legal sources and follow each game's terms.
*/
const games = [
  { title: "Truck Simulator", icon: "T", description: "Add your truck game news, review or guide here.", link: "#", label: "View details" },
  { title: "Racing Legends", icon: "R", description: "Share racing game updates, tips and highlights.", link: "#", label: "View details" },
  { title: "Mobile Gaming", icon: "M", description: "Discover mobile gaming guides and recommendations.", link: "#", label: "View details" },
  { title: "Game Updates", icon: "U", description: "Post the latest updates and announcements.", link: "#", label: "View details" },
  { title: "Gaming Guides", icon: "G", description: "Help players with useful how-to articles.", link: "#", label: "View details" },
  { title: "Community Picks", icon: "K", description: "Feature games recommended by your community.", link: "#", label: "View details" }
];

const gameGrid = document.getElementById("gameGrid");
if (gameGrid) {
  gameGrid.innerHTML = games.map((game) => {
    const safeTitle = escapeHTML(game.title);
    const safeIcon = escapeHTML(game.icon);
    const safeDescription = escapeHTML(game.description);
    const safeLabel = escapeHTML(game.label || "View details");
    const safeLink = game.link && game.link !== "#" ? escapeAttribute(game.link) : "#";
    return `<article class="game-card">
      <div class="game-icon" aria-hidden="true">${safeIcon}</div>
      <h3>${safeTitle}</h3>
      <p>${safeDescription}</p>
      <a class="card-link" href="${safeLink}">${safeLabel} ↗</a>
    </article>`;
  }).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
function escapeAttribute(value) {
  // For links, use normal https:// URLs. Avoid javascript: links.
  const url = String(value).trim();
  return /^https?:\/\//i.test(url) ? escapeHTML(url) : "#";
}

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
