const popup = document.getElementById("popup");
const closePopup = document.querySelector(".popup-close");

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const ticketBtns = document.querySelectorAll(".btn, .group-btn");

ticketBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    popup.classList.add("active");
  });
});

closePopup.addEventListener("click", () => {
  popup.classList.remove("active");
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) popup.classList.remove("active");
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
    }
  });
});

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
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
      form.reset();
    })
    .catch(() => alert("Помилка відправки"));
});
