const popup = document.getElementById("popup");
const closePopupButton = document.querySelector(".popup-close");
const body = document.body;
const html = document.documentElement;
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const ticketButtons = document.querySelectorAll(".btn, .group-btn");
const navLinks = document.querySelectorAll(".nav-link");
const form = document.querySelector(".contact-form");
const orderForm = document.querySelector(".order-form");
const popupMessage = document.getElementById("popup-message");

let scrollPosition = 0;
let popupTrigger = null;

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

const setNavState = (isOpen) => {
  if (!nav || !navToggle) return;
  nav.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  nav.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) lockNavScroll();
  else unlockNavScroll();
};

const closePopup = () => {
  if (!popup) return;
  popup.classList.remove("active");
  popup.setAttribute("aria-hidden", "true");
  unlockModalScroll();
  if (popupTrigger) popupTrigger.focus();
  popupTrigger = null;

  if (popupMessage) {
    popupMessage.hidden = true;
    popupMessage.classList.remove("popup-message--success", "popup-message--error");
  }
};

const openPopup = (trigger = null) => {
  if (!popup) return;
  popupTrigger = trigger;
  popup.classList.add("active");
  popup.setAttribute("aria-hidden", "false");
  lockModalScroll();
  closePopupButton?.focus();

  if (popupMessage) {
    popupMessage.hidden = true;
    popupMessage.classList.remove("popup-message--success", "popup-message--error");
  }
};

ticketButtons.forEach((button) => {
  button.addEventListener("click", () => openPopup(button));
});

closePopupButton?.addEventListener("click", closePopup);

popup?.addEventListener("click", (event) => {
  if (event.target === popup) closePopup();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && popup?.classList.contains("active")) {
    closePopup();
  }
});

if (nav) {
  nav.setAttribute("aria-hidden", String(window.matchMedia("(max-width: 1020px)").matches));
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const id = link.getAttribute("href");
    const target = id ? document.querySelector(id) : null;
    target?.scrollIntoView({ behavior: "smooth" });
    setNavState(false);
  });
});

navToggle?.addEventListener("click", () => {
  if (!nav) return;
  setNavState(!nav.classList.contains("open"));
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nameInput = form.querySelector("#contact-name");
  const emailInput = form.querySelector("#contact-email");
  const messageInput = form.querySelector("#contact-message");
  if (!nameInput || !emailInput || !messageInput) return;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  const nameError = name.length < 2;
  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const messageError = message.length < 10;

  nameInput.classList.toggle("contact-input--error", nameError);
  emailInput.classList.toggle("contact-input--error", emailError);
  messageInput.classList.toggle("contact-textarea--error", messageError);

  nameInput.setCustomValidity(nameError ? "Введіть ім'я (мінімум 2 символи)" : "");
  emailInput.setCustomValidity(emailError ? "Некоректний email" : "");
  messageInput.setCustomValidity(messageError ? "Повідомлення занадто коротке" : "");

  if (!nameInput.reportValidity() || !emailInput.reportValidity() || !messageInput.reportValidity()) return;

  try {
    const response = await fetch("https://example.com/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });
    if (!response.ok) throw new Error("Request failed");
    form.reset();
    openPopup(form.querySelector(".contact-submit"));
  } catch {
    alert("Помилка відправки");
  }
});

const clearFieldError = (input, errorClass) => {
  if (!input) return;
  input.addEventListener("input", () => {
    input.classList.remove(errorClass);
    input.setCustomValidity("");
  });
};

clearFieldError(form?.querySelector("#contact-name"), "contact-input--error");
clearFieldError(form?.querySelector("#contact-email"), "contact-input--error");
clearFieldError(form?.querySelector("#contact-message"), "contact-textarea--error");

orderForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nameInput = orderForm.querySelector("#order-name");
  const emailInput = orderForm.querySelector("#order-email");
  const messageInput = orderForm.querySelector("#order-message");
  if (!nameInput || !emailInput || !messageInput) return;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  const nameError = name.length < 2;
  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const messageError = message.length > 0 && message.length < 10;

  nameInput.classList.toggle("contact-input--error", nameError);
  emailInput.classList.toggle("contact-input--error", emailError);
  messageInput.classList.toggle("contact-textarea--error", messageError);

  if (nameError || emailError || messageError) return;

  try {
    const response = await fetch("https://example.com/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    if (!response.ok) throw new Error("Request failed");

    orderForm.reset();
    if (popupMessage) {
      popupMessage.textContent = "Дякуємо за інтерес! Ми зв’яжемося з тобою найближчим часом.";
      popupMessage.hidden = false;
      popupMessage.classList.remove("popup-message--error");
      popupMessage.classList.add("popup-message--success");
    }
  } catch {
    if (popupMessage) {
      popupMessage.textContent = "Сталася помилка при відправці замовлення. Спробуй ще раз.";
      popupMessage.hidden = false;
      popupMessage.classList.remove("popup-message--success");
      popupMessage.classList.add("popup-message--error");
    } else {
      alert("Сталася помилка при відправці замовлення. Спробуй ще раз.");
    }
  }
});
