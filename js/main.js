/* Rellena la página de inicio con los datos de data.js */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const esc = (t) =>
    String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const fecha = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });

  const pad = (n) => String(n).padStart(2, "0");

  const mini = (img, texto) =>
    img ? `<img src="${esc(img)}" alt="" loading="lazy">` : `<div class="mini-vacia">${esc(texto)}</div>`;

  const caps = [...CAPITULOS].sort((a, b) => a.num - b.num);
  const ultimo = caps[caps.length - 1];
  const hace = (iso) => (Date.now() - new Date(iso + "T12:00:00")) / 864e5;

  // Datos de la serie
  $$("[data-serie]").forEach((el) => {
    const v = SERIE[el.dataset.serie];
    if (v) el.textContent = v;
  });
  $("[data-generos]").innerHTML = SERIE.generos.map((g) => `<span class="chip">${esc(g)}</span>`).join("");
  $("[data-portada]").innerHTML = SERIE.portada
    ? `<img src="${esc(SERIE.portada)}" alt="Portada de ${esc(SERIE.titulo)}">`
    : `<div class="portada__vacia"><div><b>${esc(SERIE.kanji)}</b><small>Portada</small></div></div>`;
  $$("[data-red]").forEach((a) => {
    const url = SERIE.redes[a.dataset.red];
    if (url) a.href = url;
  });
  $$("[data-anio]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Último capítulo
  if (ultimo) {
    $$("[data-ultimo-link]").forEach((a) => (a.href = `capitulo.html?cap=${ultimo.num}`));
    $("[data-ultimo]").innerHTML = `
      <article class="ultimo">
        <div class="ultimo__img">${mini(ultimo.portada, "第" + ultimo.num + "話")}</div>
        <div class="ultimo__cuerpo">
          <div><span class="badge">Nuevo</span> <span class="badge badge--purpura">Gratis</span></div>
          <div class="ultimo__num">#${pad(ultimo.num)}</div>
          <h3 class="ultimo__titulo">${esc(ultimo.titulo)}</h3>
          <div class="ultimo__fecha">Publicado el ${fecha(ultimo.fecha)}</div>
          <div><a class="boton boton--rojo" href="capitulo.html?cap=${ultimo.num}">Leer capítulo ${ultimo.num}</a></div>
        </div>
      </article>`;
  }

  // Lista de capítulos (más reciente primero)
  $("[data-total]").textContent = `${caps.length} capítulo${caps.length === 1 ? "" : "s"}`;
  $("[data-capitulos]").innerHTML = [...caps]
    .reverse()
    .map(
      (c) => `
      <a class="cap-card" href="capitulo.html?cap=${c.num}">
        <div class="cap-card__img">
          ${mini(c.portada, pad(c.num))}
          ${hace(c.fecha) < 21 ? '<span class="badge">Nuevo</span>' : ""}
        </div>
        <div class="cap-card__cuerpo">
          <div class="cap-card__num">Capítulo ${c.num}</div>
          <div class="cap-card__titulo">${esc(c.titulo)}</div>
          <div class="cap-card__fecha">${fecha(c.fecha)}</div>
        </div>
      </a>`
    )
    .join("");

  // Oculta secciones sin contenido (y su enlace en el menú)
  const ocultar = (id) => {
    $("#" + id).hidden = true;
    $$(`a[href="#${id}"]`).forEach((a) => (a.closest("li") || a).remove());
  };
  if (!PERSONAJES.length) ocultar("personajes");
  if (!NOVEDADES.length) ocultar("novedades");
  // Con un solo capítulo basta el destacado
  if (caps.length < 2) $("[data-lista]").hidden = true;

  // Personajes
  $("[data-personajes]").innerHTML = PERSONAJES.map(
    (p) => `
    <article class="personaje">
      <div class="personaje__img">${mini(p.imagen, p.nombre.charAt(0))}</div>
      <div class="personaje__cuerpo">
        <div class="personaje__rol">${esc(p.rol)}</div>
        <h3 class="personaje__nombre">${esc(p.nombre)}</h3>
        <p class="personaje__desc">${esc(p.descripcion)}</p>
      </div>
    </article>`
  ).join("");

  // Novedades
  $("[data-novedades]").innerHTML = NOVEDADES.slice(0, 3)
    .map(
      (n) => `
    <article class="novedad">
      <time datetime="${n.fecha}">${fecha(n.fecha)}</time>
      <h3>${esc(n.titulo)}</h3>
      <p>${esc(n.texto)}</p>
    </article>`
    )
    .join("");

  // Menú móvil
  const btn = $(".menu-btn");
  const nav = $("#nav");
  btn.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierta");
    btn.setAttribute("aria-expanded", abierto);
  });
  $$("a", nav).forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("abierta");
      btn.setAttribute("aria-expanded", "false");
    })
  );

  // Boletín (sin servicio conectado todavía)
  const form = $("[data-boletin]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    $("[data-boletin-aviso]").textContent =
      "¡Gracias! (El boletín aún no está conectado a un servicio de correo.)";
    form.reset();
  });
})();
