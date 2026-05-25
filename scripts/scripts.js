document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.querySelector(".js-burger-btn");
  const mobileMenu = document.querySelector(".header__menu");
  const bodyEl = document.body;

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      const isOpened = burgerBtn.classList.contains("header__burger--active");

      burgerBtn.classList.toggle("header__burger--active");
      mobileMenu.classList.toggle("header__menu--active");

      bodyEl.classList.toggle("no-scroll");

      burgerBtn.setAttribute("aria-expanded", !isOpened);
    });

    const menuLinks = mobileMenu.querySelectorAll(".menu__link");
    menuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        burgerBtn.classList.remove("header__burger--active");
        mobileMenu.classList.remove("header__menu--active");
        bodyEl.classList.remove("no-scroll");
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const registerBtn = document.querySelector(".js-register-trigger");
  if (registerBtn) {
    registerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Вызов обработчика: Открытие формы регистрации на курс.");
    });
  }

  const callbackBtn = document.querySelector(".js-callback-trigger");
  if (callbackBtn) {
    callbackBtn.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Вызов обработчика: Открытие окна заказа обратного звонка.");
    });
  }
});
