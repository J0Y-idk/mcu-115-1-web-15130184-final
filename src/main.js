const header = document.querySelector("header");
const sections = document.querySelectorAll("section[id]");

// 開啟或關閉手機選單
function openMenu() {
  const menu = document.getElementById("menu");

  if (menu.className === "nav-menu") {
    menu.className += " responsive";
  } else {
    menu.className = "nav-menu";
  }
}

// 捲動時標示目前瀏覽的項目
function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 90,
      sectionId = current.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector("header nav a[href*=" + sectionId + "]").classList.add("active");
    } else {
      document.querySelector("header nav a[href*=" + sectionId + "]").classList.remove("active");
    }
  });

  // 離開首頁後顯示分隔線
  if (scrollY > sections[0].offsetHeight - 90) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", scrollActive);
