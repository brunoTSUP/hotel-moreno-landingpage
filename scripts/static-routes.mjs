import { mkdir, readFile, writeFile } from "node:fs/promises";

const template = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const variants = JSON.parse(
  await readFile(new URL("../src/lib/image-variants.json", import.meta.url), "utf8"),
);
const escapeAttribute = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

function preload(source, sizes, media) {
  const photo = variants[source];
  const attributes = {
    rel: "preload",
    as: "image",
    href: photo.src,
    imagesrcset: photo.srcSet,
    imagesizes: sizes,
    fetchpriority: "high",
    ...(media ? { media } : {}),
  };
  return `<link ${Object.entries(attributes)
    .map(([key, value]) => `${key}="${escapeAttribute(value)}"`)
    .join(" ")} />`;
}

const homePreloads = [
  preload(
    "/images/fachada-completa-hero.webp",
    "(max-width: 470px) calc(100vw - 40px), 430px",
    "(max-width: 767.98px)",
  ),
  preload(
    "/images/Fachada moderna do Hotel Moreno (1).png",
    "(max-width: 1360px) calc((100vw - 80px - 4vw) / 2), 608px",
    "(min-width: 768px)",
  ),
].join("\n    ");

const withPreloads = (links) => template.replace("</head>", `${links}\n  </head>`);

// Entradas físicas para abrir as páginas diretamente, sem um servidor de aplicação.
for (const route of ["acomodacoes", "contato", "privacidade"]) {
  await mkdir(new URL(`../dist/${route}/`, import.meta.url), { recursive: true });
  const links =
    route === "acomodacoes" ? preload("/images/quarto-janela-completo.jpeg", "100vw") : "";
  await writeFile(
    new URL(`../dist/${route}/index.html`, import.meta.url),
    links ? withPreloads(links) : template,
  );
}

await writeFile(new URL("../dist/404.html", import.meta.url), template);

await writeFile(new URL("../dist/index.html", import.meta.url), withPreloads(homePreloads));
