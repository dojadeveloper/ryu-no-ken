/* =========================================================
   CONTENIDO DEL SITIO — edita solo este archivo para
   publicar capítulos, personajes y novedades.
   ========================================================= */

const SERIE = {
  titulo: "Ryu No Ken",
  kanji: "龍",
  autor: "Nombre del autor",
  estado: "En publicación",
  generos: ["Acción", "Artes marciales", "Fantasía"],
  // Reemplázalo por la sinopsis real cuando la tengas.
  sinopsis:
    "Toda historia empieza con una leyenda. La de Ryu No Ken empieza con dos dragones.",
  portada: "", // ej: "assets/portada.jpg"
  redes: {
    instagram: "#",
    x: "#",
    tiktok: "#",
    kofi: "#",
  },
};

/*  Cada capítulo:
    - num:      número del capítulo
    - titulo:   subtítulo
    - fecha:    AAAA-MM-DD
    - portada:  imagen de miniatura (opcional)
    - paginas:  lista de imágenes en orden. Si está vacía se
                muestran páginas de ejemplo en el lector.        */
const CAPITULOS = [
  {
    num: 1,
    titulo: "La leyenda de los dragones gemelos",
    fecha: "2026-12-22",
    portada: "",
    paginas: [], // ej: ["assets/capitulos/01/01.jpg", "assets/capitulos/01/02.jpg"]
  },
];

/*  Si una lista está vacía, su sección no aparece en la página.
    Ejemplo de personaje:
    { nombre: "Nombre", rol: "Rol", descripcion: "Descripción breve.", imagen: "assets/personajes/nombre.png" } */
const PERSONAJES = [];

const NOVEDADES = [
  { fecha: "2026-12-22", titulo: "Comienza la leyenda", texto: "Ryu No Ken abre con su primer capítulo: «La leyenda de los dragones gemelos»." },
];
