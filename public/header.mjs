const NAV_ITEMS = [
  { href: "index.html", text: "Home" },
  { href: "projects.html", text: "Projects" },
  { href: "about.html", text: "About" },
  { href: "contact.html", text: "Contact" },
];

const DARK_MODE_STORAGE_KEY = "darkMode";


function createHeader() {
  const header = document.createElement("header");
  header.className = "site-header";

  const title = document.createElement("div");
  title.className = "site-title";
  title.textContent = "Matthew Phan | Web Dev";

  const nav = document.createElement("nav");
  nav.className = "navbar";
  nav.id = "primary-nav";
  nav.setAttribute("aria-label", "Primary");
  nav.dataset.open = "false";

  NAV_ITEMS.forEach((item) => {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.text;
    nav.append(link);
  });


  const controls = document.createElement("div");
  controls.className = "header-controls";

  const darkModeLabel = document.createElement("label");
  darkModeLabel.className = "dark-mode-toggle";
  const darkModeInput = document.createElement("input");
  darkModeInput.id = "dark-mode-checkbox";
  darkModeInput.type = "checkbox";
  darkModeInput.autocomplete = "off";
  darkModeLabel.append(darkModeInput, "Dark mode");
  // localStorage 
  const savedDarkMode = localStorage.getItem(DARK_MODE_STORAGE_KEY);
  const shouldBeDark = savedDarkMode === "true";
  darkModeInput.checked = shouldBeDark;
  document.body.classList.toggle("dark-mode", shouldBeDark);
    
  //adds event listener to darkModeInput checkbox, if changes:
  darkModeInput.addEventListener("change", (event) => {
       // isDarkMode is set to when it is checked
    const isDarkMode = event.target.checked;
    localStorage.setItem(DARK_MODE_STORAGE_KEY, String(isDarkMode));
    
    if(isDarkMode) {
        return document.body.classList.add("dark-mode");
    } else {
        return document.body.classList.remove("dark-mode");
    }
    // sets document (whole page) data-theme (used for dark/light) to dark
  });

  const menuButton = document.createElement("button");
  menuButton.className = "menu-toggle";
  menuButton.type = "button";
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-controls", "primary-nav");
  menuButton.textContent = "Menu";
  menuButton.addEventListener("click", () => {
    const isOpen = nav.dataset.open === "true";
    nav.dataset.open = String(!isOpen);
    menuButton.setAttribute("aria-expanded", String(!isOpen));
  });

  controls.append(darkModeLabel, menuButton);
  header.append(title, nav, controls);

  return header;
}

function insertHeader() {
  const newHeader = createHeader();
  const existingHeader = document.querySelector("header");

  if (existingHeader) {
    existingHeader.replaceWith(newHeader);
  } else {
    document.body.prepend(newHeader);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", insertHeader);
} else {
  insertHeader();
}

document.body.addEventListener("click", (event) => {
    const header = document.querySelector("header");
    const nav = document.querySelector("#primary-nav");

    if (!header || !nav) return;

    if(!header.contains(event.target) && nav.dataset.open === "true") {
        nav.dataset.open = "false";
        const menuButton = document.querySelector(".menu-toggle");
        if (menuButton) {
            menuButton.setAttribute("aria-expanded", "false");
        }
    } // Maybe add aria-expanded = false to the menu button as well?
});




