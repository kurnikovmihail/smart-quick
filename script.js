(() => {
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");
  const backdrop = document.querySelector(".drawer-backdrop");

  function openMenu(){
    document.body.classList.add("menu-open");
  }
  function closeMenu(){
    document.body.classList.remove("menu-open");
  }

  if (openBtn) openBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // fake submit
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
        alert("Проверьте поля: имя, телефон и описание (минимум 8 символов).");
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
