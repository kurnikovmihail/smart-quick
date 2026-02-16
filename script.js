(() => {
  // ===== Menu drawer =====
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");
  const backdrop = document.querySelector(".drawer-backdrop");

  function openMenu(){ document.body.classList.add("menu-open"); }
  function closeMenu(){ document.body.classList.remove("menu-open"); }

  if (openBtn) openBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  // ===== Fake submit (без backend) =====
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

  // ===== Search =====
  const SEARCH_INDEX = [
    // services
    { type:"Услуга", title:"Ресторанное оборудование (HoReCa)", url:"service-restaurant.html", tags:["horeca","пищевое","технологическое","ремонт","сервис"] },
    { type:"Услуга", title:"Сплит-системы / VRF / VRV", url:"service-split.html", tags:["кондиционер","монтаж","обслуживание","чистка","ремонт"] },
    { type:"Услуга", title:"Холодильные камеры", url:"service-cold.html", tags:["камера","морозильная","агрегат","ремонт","монтаж"] },

    // blog (пример — можно расширять)
    { type:"Статья", title:"Как понять, что холодильная камера теряет холод", url:"blog.html#post1", tags:["камера","температура","диагностика"] },
    { type:"Статья", title:"ТО сплит-систем: что входит и как часто делать", url:"blog.html#post2", tags:["сплит","обслуживание","чистка"] },
    { type:"Статья", title:"Частые поломки оборудования HoReCa и как их избежать", url:"blog.html#post3", tags:["horeca","сервис","поломки"] },
  ];

  const qInput = document.querySelector("[data-search-input]");
  const resultsEl = document.querySelector("[data-search-results]");
  const emptyEl = document.querySelector("[data-search-empty]");

  function norm(s){ return s.toLowerCase().replace(/\s+/g," ").trim(); }
  function match(item, q){
    const hay = norm(item.title + " " + (item.tags||[]).join(" "));
    return hay.includes(q);
  }

  function renderResults(items){
    if (!resultsEl) return;
    resultsEl.innerHTML = "";
    items.forEach(it => {
      const a = document.createElement("a");
      a.href = it.url;
      a.className = "card";
      a.style.padding = "14px";
      a.innerHTML = `<b>${it.title}</b><div class="meta">${it.type}</div>`;
      resultsEl.appendChild(a);
    });
  }

  function doSearch(qRaw){
    if (!resultsEl) return;
    const q = norm(qRaw || "");
    if (!q) {
      renderResults([]);
      if (emptyEl) emptyEl.style.display = "block";
      return;
    }
    const found = SEARCH_INDEX.filter(it => match(it, q)).slice(0, 20);
    renderResults(found);
    if (emptyEl) emptyEl.style.display = found.length ? "none" : "block";
  }

  if (qInput && resultsEl) {
    const params = new URLSearchParams(location.search);
    const preset = params.get("q") || "";
    qInput.value = preset;
    doSearch(preset);
    qInput.addEventListener("input", () => doSearch(qInput.value));
  }
})();
