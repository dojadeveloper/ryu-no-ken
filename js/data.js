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
  // Texto provisional: reemplázalo por la sinopsis real.
  sinopsis:
    "En una tierra donde los antiguos dragones dejaron su fuerza encerrada en técnicas de combate olvidadas, un joven sin escuela ni maestro descubre que su puño despierta algo que debería seguir dormido.",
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
    titulo: "El puño sin escuela",
    fecha: "2026-11-01",
    portada: "",
    paginas: [], // ej: ["assets/capitulos/01/01.jpg", "assets/capitulos/01/02.jpg"]
  },
  {
    num: 2,
    titulo: "Escamas bajo la piel",
    fecha: "2026-11-22",
    portada: "",
    paginas: [],
  },
  {
    num: 3,
    titulo: "El dojo en ruinas",
    fecha: "2026-12-13",
    portada: "",
    paginas: [],
  },
];

const PERSONAJES = [
  { nombre: "Protagonista", rol: "Heredero del puño", descripcion: "Descripción breve del personaje.", imagen: "" },
  { nombre: "Rival", rol: "Discípulo de la escuela Tora", descripcion: "Descripción breve del personaje.", imagen: "" },
  { nombre: "Maestra", rol: "Guardiana del templo", descripcion: "Descripción breve del personaje.", imagen: "" },
  { nombre: "Antagonista", rol: "El que busca al dragón", descripcion: "Descripción breve del personaje.", imagen: "" },
];

const NOVEDADES = [
  { fecha: "2026-12-13", titulo: "Capítulo 3 disponible", texto: "El tercer capítulo ya se puede leer gratis en el lector." },
  { fecha: "2026-12-01", titulo: "Bocetos del diseño de personajes", texto: "Comparto el proceso detrás del protagonista y su rival." },
  { fecha: "2026-11-01", titulo: "Arranca Ryu No Ken", texto: "Bienvenidos. Nuevo capítulo cada tres semanas." },
];
