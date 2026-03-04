const popup = document.getElementById("popup");
const closePopup = document.querySelector(".popup-close");
const body = document.body;
const html = document.documentElement;
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const ticketBtns = document.querySelectorAll(".btn, .group-btn");

let scrollPosition = 0;

const lockModalScroll = () => {
  scrollPosition = window.scrollY;
  body.style.top = `-${scrollPosition}px`;
  body.classList.add("no-scroll");
  html.classList.add("no-scroll");
};

const unlockModalScroll = () => {
  body.classList.remove("no-scroll");
  html.classList.remove("no-scroll");
  body.style.top = "";
  window.scrollTo(0, scrollPosition);
};

const lockNavScroll = () => body.classList.add("lock-scroll");
const unlockNavScroll = () => body.classList.remove("lock-scroll");

ticketBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    popup.classList.add("active");
    lockModalScroll();
  });
});

closePopup.addEventListener("click", () => {
  popup.classList.remove("active");
  unlockModalScroll();
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("active");
    unlockModalScroll();
  }
});

document.querySelectorAll(".nav-list a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const id = link.getAttribute("href");
    document.querySelector(id).scrollIntoView({
      behavior: "smooth"
    });
    if (nav.classList.contains("open")) {
      nav.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
      unlockNavScroll();
    }
  });
});

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      lockNavScroll();
    } else {
      unlockNavScroll();
    }
  });
}


const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (name.length < 2) {
    alert("Введіть ім'я");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Некоректний email");
    return;
  }

  if (message.length < 10) {
    alert("Повідомлення занадто коротке");
    return;
  }

  const params = new URLSearchParams({
    name,
    email,
    message
  });

    fetch(`https://example.com/send?${params.toString()}`)
      .then(() => {
        popup.classList.add("active");
        lockModalScroll();
        form.reset();
      })
    .catch(() => alert("Помилка відправки"));
});
