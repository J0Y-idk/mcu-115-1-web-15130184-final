const header = document.getElementById("header");
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const menuLinks = menu.querySelectorAll("a");
const sections = document.querySelectorAll("main section[id]");

// 找出目前瀏覽的區塊：捲到頁面底部時，直接視為最後一個區塊
function getCurrentSection() {
  const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (isBottom) {
    return sections[sections.length - 1];
  }

  const position = window.scrollY + header.offsetHeight + window.innerHeight * 0.25;
  let current = sections[0];
  sections.forEach((section) => {
    if (section.offsetTop <= position) {
      current = section;
    }
  });
  return current;
}

// 更新導覽列：標示目前項目，離開首頁後顯示分隔線
function updateHeader() {
  const currentId = getCurrentSection().id;

  menuLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + currentId;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  header.classList.toggle("scrolled", currentId !== "home");
}

// 開啟或關閉手機選單
function toggleMenu(isOpen) {
  menu.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "關閉選單" : "開啟選單");
}

menuButton.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
menuLinks.forEach((link) => link.addEventListener("click", () => toggleMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    toggleMenu(false);
    menuButton.focus();
  }
});

// 聯絡表單：把內容帶進郵件程式，由使用者自己按下寄出
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = encodeURIComponent("來自個人網站：" + data.get("name"));
  const body = encodeURIComponent(data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email"));
  window.location.href = document.getElementById("email").href + "?subject=" + subject + "&body=" + body;
});

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);
updateHeader();
