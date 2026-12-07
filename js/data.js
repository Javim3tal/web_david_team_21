/* =========================================================
   DATOS DE EJEMPLO DE LA MAQUETA
   Todo lo que hay en este fichero es ficticio y debe
   sustituirse por los datos reales (en producción vendrán
   del CMS / base de datos, gestionados desde el panel).
   ========================================================= */
window.D21 = {
  piloto: {
    nombre: "David",
    apellidos: "[Apellidos]",
    dorsal: 21,
    edad: "[edad]",
    ciudad: "Jerez de la Frontera",
    moto: "[Modelo de moto]",
    equipo: "[Nombre del equipo]",
    categoria: "[Campeonato / categoría 2027]"
  },

  campana: {
    objetivo: 21000,
    meta_nombres: 1000,
    base_participantes: 347,
    base_recaudado: 8862,
    fin: "2027-02-28T23:59:59"
  },

  recompensas: [
    { id: "nombre", precio: 21, titulo: "Tu nombre en la moto", desc: "Tu nombre impreso en el carenado de la moto #21 durante toda la temporada 2027.", incluye: ["Nombre en la moto", "Certificado digital", "Muro de nombres"], destacado: true },
    { id: "box", precio: 50, titulo: "Pack Box", desc: "Nombre en la moto en tamaño destacado y certificado firmado por David.", incluye: ["Nombre destacado", "Certificado firmado", "Póster firmado"] },
    { id: "paddock", precio: 121, titulo: "Pack Paddock", desc: "Todo lo anterior + camiseta oficial #21 y videollamada con el equipo.", incluye: ["Todo lo del Pack Box", "Camiseta oficial", "Videollamada con el equipo"] },
    { id: "pole", precio: 210, titulo: "Pack Pole Position", desc: "Visita al box en una carrera en España y foto con David y la moto.", incluye: ["Todo lo del Pack Paddock", "Visita al box", "Foto con David"] }
  ],

  nombres: [
    "María G.", "Peña Motera Jerez", "Antonio R.", "Lucía & Pablo", "Familia Ortega", "Juanma", "Carmen L.", "Bar El Piston",
    "Rocío M.", "Abuelo Paco", "Sergio V.", "Moto Club Sur", "Alba", "Nacho 46", "Pili y Mari", "José Luis D.",
    "Irene", "Kike Racing", "Manolo", "Laura S.", "Taller Hnos. Ruiz", "Diego", "Elena C.", "Los del 21",
    "Fran", "Inma", "Rafa P.", "Colegio San Juan", "Marta", "Curro", "Paqui", "Álvaro B.", "Sofía", "Hugo",
    "Natalia", "Jaime", "Noelia", "Andrés", "Lola", "Javi", "Belén", "Tomás", "Nuria", "Íker", "Chari", "Rubén",
    "Esther", "Mario", "Ana Belén", "Gonzalo", "Cristina", "Adrián", "Raquel", "Víctor", "Ainhoa", "Pepe"
  ],

  proxima: { circuito: "Circuito de Jerez – Ángel Nieto", pais: "España", ronda: "Ronda 1", fecha: "2027-03-21T13:00:00", img: "img/curva.jpg" },

  calendario: [
    { r: 1, fecha: "19-21 MAR 2027", circuito: "Jerez – Ángel Nieto", pais: "ES", estado: "proxima" },
    { r: 2, fecha: "16-18 ABR 2027", circuito: "Portimão", pais: "PT", estado: "pendiente" },
    { r: 3, fecha: "14-16 MAY 2027", circuito: "Le Mans", pais: "FR", estado: "pendiente" },
    { r: 4, fecha: "04-06 JUN 2027", circuito: "Mugello", pais: "IT", estado: "pendiente" },
    { r: 5, fecha: "25-27 JUN 2027", circuito: "Assen", pais: "NL", estado: "pendiente" },
    { r: 6, fecha: "16-18 JUL 2027", circuito: "Sachsenring", pais: "DE", estado: "pendiente" },
    { r: 7, fecha: "03-05 SEP 2027", circuito: "Misano", pais: "IT", estado: "pendiente" },
    { r: 8, fecha: "08-10 OCT 2027", circuito: "MotorLand Aragón", pais: "ES", estado: "pendiente" },
    { r: 9, fecha: "05-07 NOV 2027", circuito: "Valencia – Ricardo Tormo", pais: "ES", estado: "pendiente" }
  ],

  resultados: [
    { carrera: "Valencia · Carrera 2", fecha: "NOV 2026", pos: 4, pts: 13, vr: "1:42.318" },
    { carrera: "Valencia · Carrera 1", fecha: "NOV 2026", pos: 6, pts: 10, vr: "1:42.501" },
    { carrera: "Aragón · Carrera 2", fecha: "OCT 2026", pos: 3, pts: 16, vr: "1:58.044" },
    { carrera: "Aragón · Carrera 1", fecha: "OCT 2026", pos: 7, pts: 9, vr: "1:58.390" },
    { carrera: "Misano · Carrera 2", fecha: "SEP 2026", pos: 5, pts: 11, vr: "1:39.877" },
    { carrera: "Misano · Carrera 1", fecha: "SEP 2026", pos: "DNF", pts: 0, vr: "1:40.120" }
  ],

  clasificacion: [
    { pos: 1, piloto: "Piloto A", pais: "IT", pts: 212 },
    { pos: 2, piloto: "Piloto B", pais: "ES", pts: 198 },
    { pos: 3, piloto: "Piloto C", pais: "NL", pts: 176 },
    { pos: 4, piloto: "Piloto D", pais: "JP", pts: 150 },
    { pos: 5, piloto: "David #21", pais: "ES", pts: 141, yo: true },
    { pos: 6, piloto: "Piloto E", pais: "FR", pts: 133 },
    { pos: 7, piloto: "Piloto F", pais: "AR", pts: 120 },
    { pos: 8, piloto: "Piloto G", pais: "DE", pts: 98 }
  ],

  trayectoria: [
    { anio: "2016", t: "Primeros pasos", d: "Empieza a rodar en minimotos en Jerez. [Texto real pendiente]" },
    { anio: "2019", t: "Campeonato de Andalucía", d: "Primeras victorias regionales. [Texto real pendiente]" },
    { anio: "2022", t: "Salto al nacional", d: "Debut en el campeonato de España. [Texto real pendiente]" },
    { anio: "2025", t: "Escenario internacional", d: "Primeras carreras fuera de España. [Texto real pendiente]" },
    { anio: "2026", t: "Rookies", d: "Temporada en la categoría internacional de promoción. [Texto real pendiente]" },
    { anio: "2027", t: "Road to MotoGP", d: "El gran reto, y lo vamos a correr juntos." }
  ],

  palmares: [
    { n: "3", t: "Podios internacionales" },
    { n: "12", t: "Victorias nacionales" },
    { n: "2", t: "Títulos regionales" },
    { n: "5", t: "Poles position" }
  ],

  noticias: [
    { id: 1, cat: "Noticias", fecha: "02 DIC 2026", img: "img/misano.jpg", t: "David cierra 2026 con un podio y la vista puesta en 2027", e: "Gran fin de temporada para el #21, que suma su tercer podio internacional y confirma su progresión." },
    { id: 2, cat: "Entrevistas", fecha: "24 NOV 2026", img: "img/retrato.jpg", t: "“Quiero que mi moto lleve el nombre de toda la gente que cree en mí”", e: "Hablamos con David sobre la campaña Corre con David #21 y sus objetivos." },
    { id: 3, cat: "Noticias", fecha: "10 OCT 2026", img: "img/rookies.jpg", t: "Fin de semana intenso en MotorLand: P3 en la segunda carrera", e: "Remontada desde la séptima posición de parrilla hasta el podio." },
    { id: 4, cat: "Fotografías", fecha: "08 SEP 2026", img: "img/casco.jpg", t: "Galería: el nuevo casco del león", e: "Así es el diseño del casco que David llevará en 2027." },
    { id: 5, cat: "Vídeos", fecha: "15 AGO 2026", img: "img/curva.jpg", t: "Onboard: una vuelta a Jerez con David", e: "Súbete a la moto #21 y vive una vuelta completa al circuito de casa." },
    { id: 6, cat: "Noticias", fecha: "01 AGO 2026", img: "img/parrilla.jpg", t: "El Ayuntamiento de Jerez apoya el proyecto social de educación vial", e: "David visitará colegios de la ciudad durante 2027." }
  ],

  videos: [
    { t: "Presentación campaña #21", d: "1:21", img: "img/parrilla.jpg", tipo: "YouTube" },
    { t: "Onboard Jerez", d: "2:05", img: "img/curva.jpg", tipo: "YouTube" },
    { t: "Un día con David", d: "0:45", img: "img/perfil.jpg", tipo: "Reel" },
    { t: "Misano: lo mejor del finde", d: "0:59", img: "img/misano.jpg", tipo: "Reel" }
  ],

  galeria: ["img/curva.jpg", "img/casco.jpg", "img/misano.jpg", "img/parrilla.jpg", "img/retrato.jpg", "img/perfil.jpg", "img/rookies.jpg"],

  patrocinadores: {
    oficial: ["Patrocinador principal"],
    oro: ["Patrocinador Oro 1", "Patrocinador Oro 2", "Patrocinador Oro 3"],
    tecnico: ["Técnico 1", "Técnico 2", "Técnico 3", "Técnico 4"],
    comercios: [
      { n: "Comercio colaborador 1", c: "Restauración", l: "Jerez" },
      { n: "Comercio colaborador 2", c: "Taller", l: "Jerez" },
      { n: "Comercio colaborador 3", c: "Moda", l: "El Puerto" },
      { n: "Comercio colaborador 4", c: "Gimnasio", l: "Jerez" },
      { n: "Comercio colaborador 5", c: "Concesionario", l: "Cádiz" },
      { n: "Comercio colaborador 6", c: "Hostelería", l: "Sanlúcar" }
    ]
  },

  productos: [
    { id: "cam", t: "Camiseta oficial #21", p: 25, img: "img/retrato.jpg", cat: "Ropa" },
    { id: "gor", t: "Gorra Team 21", p: 18, img: "img/perfil.jpg", cat: "Ropa" },
    { id: "pos", t: "Póster firmado", p: 12, img: "img/misano.jpg", cat: "Regalos" },
    { id: "sud", t: "Sudadera Road to MotoGP", p: 45, img: "img/parrilla.jpg", cat: "Ropa" },
    { id: "min", t: "Minicasco del león 1:2", p: 59, img: "img/casco.jpg", cat: "Productos oficiales" },
    { id: "taz", t: "Taza #21", p: 10, img: "img/curva.jpg", cat: "Regalos" }
  ],

  eventos: [
    { f: "21 MAR", t: "Quedada Team 21 en Jerez", d: "Grada de fans en la ronda 1. Plazas limitadas a socios." },
    { f: "15 ABR", t: "Charla en colegio", d: "Proyecto social de educación vial." },
    { f: "MAY", t: "Sorteo: visita al box", d: "Solo para socios Team 21." }
  ]
};
