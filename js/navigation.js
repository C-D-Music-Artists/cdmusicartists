"use strict";

const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");
const pageSections = document.querySelectorAll("main section[id]");

function isMenuOpen() {
    return navToggle?.getAttribute("aria-expanded") === "true";
}

function setMenuState(shouldOpen) {
    if (!navToggle || !navMenu) {
        return;
    }

    navToggle.setAttribute("aria-expanded", String(shouldOpen));
    navMenu.classList.toggle("is-open", shouldOpen);
    document.body.classList.toggle("navigation-open", shouldOpen);
}

function closeMenu() {
    setMenuState(false);
}

function updateHeaderState() {
    if (siteHeader) {
        siteHeader.classList.toggle("scrolled", window.scrollY > 20);
    }
}

function updateActiveNavigation() {
    if (!pageSections.length || !navLinks.length) {
        return;
    }

    const scrollPosition =
        window.scrollY +
        (siteHeader?.offsetHeight ?? 0) +
        120;

    let currentSectionId = "";

    pageSections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
            currentSectionId = section.id;
        }
    });

    navLinks.forEach((link) => {
        const isActive =
            link.getAttribute("href") === `#${currentSectionId}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function handleViewportChange() {
    if (window.innerWidth >= 960 && isMenuOpen()) {
        closeMenu();
    }
}

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        setMenuState(!isMenuOpen());
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isMenuOpen()) {
            closeMenu();
            navToggle.focus();
        }
    });

    document.addEventListener("click", (event) => {
        if (
            isMenuOpen() &&
            !navMenu.contains(event.target) &&
            !navToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });
}

window.addEventListener(
    "scroll",
    () => {
        updateHeaderState();
        updateActiveNavigation();
    },
    { passive: true }
);

window.addEventListener("resize", handleViewportChange);

updateHeaderState();
updateActiveNavigation();
handleViewportChange();

/* CDMA 5.6.0 RC3 */
(() => {
  const formatter = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/Berlin',year:'numeric',month:'numeric',day:'numeric'});
  function seasonFor(date) {
    const parts = Object.fromEntries(formatter.formatToParts(date).map(p=>[p.type,p.value]));
    const month=Number(parts.month), day=Number(parts.day);
    return {season:month===12 && day>=12?'christmas':month===1 && day===1?'newyear':'normal',year:parts.year};
  }
  function update() {
    const {season,year}=seasonFor(new Date());
    const de=document.documentElement.lang.toLowerCase().startsWith('de');
    document.documentElement.dataset.cdmaSeason=season;
    let greeting=document.querySelector('.cdma-season');
    if(!greeting && document.querySelector('.site-footer')) { greeting=document.createElement('div'); greeting.className='cdma-season cdma-season-secondary'; greeting.hidden=true; greeting.innerHTML='<strong></strong><small></small>'; document.querySelector('.site-footer').prepend(greeting); }
    if(!greeting)return;
    greeting.hidden=season==='normal';
    greeting.querySelector('strong').textContent=season==='christmas'?(de?'Frohe Weihnachten!':'Merry Christmas!'):season==='newyear'?(de?'Ein frohes neues Jahr '+year+'!':'Happy New Year '+year+'!'):'';
    greeting.querySelector('small').textContent=season==='normal'?'':(de?'wünscht C.D. Music Artists':'Best wishes from C.D. Music Artists');
  }
  update(); setInterval(update,30000); document.addEventListener('visibilitychange',update);
})();
