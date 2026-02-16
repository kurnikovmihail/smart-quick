(function () {
  const nav = document.querySelector(".nav");
  const burger = document.querySelector(".burger");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
    });
  }

  // "Фейковая" отправка формы (без backend)
  const form = document.querySelector("form[data-contact]");
  if (form) {
    const toast = document.querySelector(".toast");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const phone = String(fd.get("phone") || "").trim();
      const msg = String(fd.get("message") || "").trim();

      if (!name || phone.length < 6 || msg.length < 8) {
        alert("Проверьте поля: имя, телефон и сообщение (минимум 8 символов).");
        return;
      }
      form.reset();
      if (toast) {
        toast.style.display = "block";
        toast.textContent = "Заявка отправлена! Мы свяжемся с вами в ближайшее время.";
        setTimeout(() => (toast.style.display = "none"), 4500);
      }
    });
  }
})();
