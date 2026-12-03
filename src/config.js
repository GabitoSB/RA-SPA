// Datos editables del sitio. El número de WhatsApp es lo más importante:
// escríbelo con código de país, sin + ni espacios. Ejemplo: "56912345678"
// Si pones solo el celular chileno de 9 dígitos (912345678), también sirve.

export const site = {
  name: "Retroaridos",
  legalName: "Retroaridos SpA",
  tagline: "Arriendo de retroexcavadora y venta de áridos",
  comuna: "San Bernardo",
  region: "Región Metropolitana",
  country: "Chile",
  whatsapp: "56987512694",
  email: "",
  address: "",
  hours: "Horario a coordinar",
  url: "",
};

export const services = [
  {
    id: "retroexcavadora",
    title: "Arriendo de retroexcavadora",
    text: "Excavación, zanjas, carga y movimiento de tierra. Consulta disponibilidad y condiciones del arriendo.",
  },
  {
    id: "aridos",
    title: "Venta de áridos",
    text: "Gravilla, ripio, bolones, arena de planta, base estabilizada, maicillo, tierra vegetal e integral.",
  },
  {
    id: "escombro",
    title: "Retiro de escombro",
    text: "Retiro de escombros de obra y demolición. Coordinamos acceso y punto de carga.",
    badge: "Desde 14 m³",
  },
  {
    id: "nivelacion",
    title: "Nivelación de terreno",
    text: "Emparejado y preparación de paños para obras, radieres, cierres y estacionamientos.",
  },
  {
    id: "limpieza",
    title: "Limpieza de terreno",
    text: "Despeje de sitios, retiro de material suelto y tierra sobrante.",
  },
  {
    id: "demolicion",
    title: "Demolición",
    text: "Apoyo con maquinaria para demoliciones y desarme. Cada faena se evalúa según el trabajo.",
  },
];

export const materials = [
  {
    id: "gravilla",
    title: "Gravilla",
    text: "Árido chancado fino para hormigones, radieres y rellenos.",
    swatch: "#b7b1a8",
  },
  {
    id: "ripio",
    title: "Ripio",
    text: "Material grueso para rellenos, drenajes y bases de terreno.",
    swatch: "#8d8478",
  },
  {
    id: "bolones",
    title: "Bolones",
    text: "Piedras de mayor tamaño para contención, drenaje y obras de terreno.",
    swatch: "#6e665c",
  },
  {
    id: "arena",
    title: "Arena de planta",
    text: "Arena procesada para hormigón, estucos y morteros.",
    swatch: "#d9c7a1",
  },
  {
    id: "base",
    title: "Base estabilizada",
    text: "Mezcla compactable para caminos, estacionamientos y radieres.",
    swatch: "#a89878",
  },
  {
    id: "maicillo",
    title: "Maicillo",
    text: "Material granular para caminos, senderos, jardines y rellenos.",
    swatch: "#c4a574",
  },
  {
    id: "tierra",
    title: "Tierra vegetal",
    text: "Suelo para jardines, áreas verdes y terminaciones.",
    swatch: "#6b4a32",
  },
  {
    id: "integral",
    title: "Integral",
    text: "Mezcla de áridos para relleno y estabilización.",
    swatch: "#9a8f78",
  },
];
