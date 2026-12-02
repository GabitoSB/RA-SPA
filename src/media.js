const galeria = import.meta.glob(
  "./assets/galeria/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { eager: true, import: "default" },
);

const videos = import.meta.glob("./assets/videos/*.{mp4,webm,MP4,WEBM}", {
  eager: true,
  import: "default",
});

const materialFiles = import.meta.glob(
  "./assets/materiales/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { eager: true, import: "default" },
);

const serviceFiles = import.meta.glob(
  "./assets/servicios/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { eager: true, import: "default" },
);

const heroImages = import.meta.glob(
  "./assets/hero.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { eager: true, import: "default" },
);

const heroVideos = import.meta.glob("./assets/hero.{mp4,webm,MP4,WEBM}", {
  eager: true,
  import: "default",
});

const logos = import.meta.glob(
  "./assets/logo.{png,svg,webp,jpg,jpeg,avif,PNG,SVG,WEBP,JPG,JPEG,AVIF}",
  { eager: true, import: "default" },
);

const aliases = {
  "arena-de-planta": "arena",
  "base-estabilizada": "base",
  "tierra-vegetal": "tierra",
};

function fileName(path) {
  return path.split(/[/\\]/).pop();
}

function stem(path) {
  return fileName(path)
    .replace(/\.[^.]+$/, "")
    .toLowerCase();
}

function first(record) {
  const keys = Object.keys(record).sort();
  return keys.length ? record[keys[0]] : null;
}

function byKey(record) {
  const map = {};
  for (const [path, url] of Object.entries(record)) {
    const key = aliases[stem(path)] || stem(path);
    map[key] = url;
  }
  return map;
}

export function prettyName(filename) {
  const text = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  if (!text) return "Faena";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function listed(record) {
  return Object.entries(record)
    .map(([path, src]) => ({ src, name: fileName(path) }))
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
}

export const media = {
  galeria: listed(galeria),
  videos: listed(videos),
  materiales: byKey(materialFiles),
  servicios: byKey(serviceFiles),
  heroImage: first(heroImages),
  heroVideo: first(heroVideos),
  logo: first(logos),
};
