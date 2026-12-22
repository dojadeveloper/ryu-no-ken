/* Lector de capítulos: modo cascada (scroll vertical) o página a página */
(function () {
  const $ = (s) => document.querySelector(s);
  const caps = [...CAPITULOS].sort((a, b) => a.num - b.num);
  const params = new URLSearchParams(location.search);
  const num = parseInt(params.get("cap"), 10) || caps[0].num;
  const idx = Math.max(0, caps.findIndex((c) => c.num === num));
  const cap = caps[idx];
  const prev = caps[idx - 1];
  const next = caps[idx + 1];
  const url = (c) => `capitulo.html?cap=${c.num}`;

  document.title = `Capítulo ${cap.num}: ${cap.titulo} — ${SERIE.titulo}`;
  $("[data-titulo]").innerHTML = `<small>CAP. ${cap.num}</small>`;
  $("[data-titulo]").append(cap.titulo);

  // Selector y botones de navegación
  const sel = $("[data-selector]");
  sel.innerHTML = caps.map((c) => `<option value="${c.num}">Cap. ${c.num}</option>`).join("");
  sel.value = cap.num;
  sel.addEventListener("change", () => (location.href = `capitulo.html?cap=${sel.value}`));

  const btnPrev = $("[data-prev]");
  const btnNext = $("[data-next]");
  btnPrev.disabled = !prev;
  btnNext.disabled = !next;
  btnPrev.addEventListener("click", () => prev && (location.href = url(prev)));
  btnNext.addEventListener("click", () => next && (location.href = url(next)));

  const finNext = $("[data-fin-next]");
  if (next) {
    finNext.href = url(next);
    $("[data-fin-texto]").textContent = `Sigue con el capítulo ${next.num}: ${next.titulo}.`;
  } else {
    finNext.remove();
    $("[data-fin-titulo]").textContent = "Estás al día";
    $("[data-fin-texto]").textContent = "Este es el último capítulo publicado. Suscríbete al boletín para enterarte del siguiente.";
  }

  // Páginas
  const cont = $("[data-paginas]");
  const paginas = cap.paginas.length ? cap.paginas : Array.from({ length: 6 }, () => null);
  paginas.forEach((src, i) => {
    let el;
    if (src) {
      el = document.createElement("img");
      el.src = src;
      el.alt = `Página ${i + 1}`;
      el.loading = i < 2 ? "eager" : "lazy";
      el.decoding = "async";
    } else {
      el = document.createElement("div");
      el.className = "pagina-vacia";
      el.innerHTML = `<span>Página ${i + 1}</span>`;
    }
    cont.append(el);
  });
  const items = [...cont.children];

  // Modo de lectura (se recuerda)
  let modo = localStorage.getItem("rnk-modo") || "cascada";
  let actual = 0;
  const btnModo = $("[data-modo]");
  const contador = $("[data-contador]");

  function mostrar(i) {
    actual = Math.max(0, Math.min(items.length - 1, i));
    items.forEach((el, j) => el.classList.toggle("activa", j === actual));
    contador.textContent = `${actual + 1} / ${items.length}`;
    window.scrollTo({ top: 0 });
  }

  function aplicarModo() {
    const pag = modo === "pagina";
    cont.classList.toggle("paginas--pagina", pag);
    btnModo.textContent = pag ? "Cascada" : "Página";
    if (pag) mostrar(actual);
    else items.forEach((el) => el.classList.remove("activa"));
  }
  btnModo.addEventListener("click", () => {
    modo = modo === "pagina" ? "cascada" : "pagina";
    localStorage.setItem("rnk-modo", modo);
    aplicarModo();
  });
  aplicarModo();

  // Clic: mitad derecha avanza, izquierda retrocede
  cont.addEventListener("click", (e) => {
    if (modo !== "pagina") return;
    const r = cont.getBoundingClientRect();
    const avanzar = e.clientX > r.left + r.width / 2;
    if (avanzar && actual === items.length - 1) {
      document.querySelector(".lector-fin").scrollIntoView({ behavior: "smooth" });
    } else mostrar(actual + (avanzar ? 1 : -1));
  });

  // Teclado
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT") return;
    if (modo === "pagina" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      mostrar(actual + (e.key === "ArrowRight" ? 1 : -1));
    } else if (modo === "cascada" && e.key === "ArrowRight" && next) {
      location.href = url(next);
    } else if (modo === "cascada" && e.key === "ArrowLeft" && prev) {
      location.href = url(prev);
    }
  });

  // Barra de progreso + ocultar barra al bajar
  const barra = $("[data-barra]");
  const prog = $("[data-progreso]");
  let ultimoY = 0;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      barra.classList.toggle("oculta", y > ultimoY && y > 200);
      ultimoY = y;
    },
    { passive: true }
  );
})();
