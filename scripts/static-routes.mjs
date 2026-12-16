import { mkdir, readFile, writeFile } from "node:fs/promises";
import { NOT_FOUND_HEAD, pageHead } from "../src/lib/seo.ts";

const template = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const variants = JSON.parse(
  await readFile(new URL("../src/lib/image-variants.json", import.meta.url), "utf8"),
);
const escapeAttribute = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
const htmlAttributes = (attributes) =>
  Object.entries(attributes)
    .map(([key, value]) => `${key}="${escapeAttribute(value)}"`)
    .join(" ");

function withHead({ meta, links, scripts }, preloads = "") {
  const tags = [
    ...meta.map(({ title, ...attributes }) =>
      title
        ? `<title data-static-seo>${escapeAttribute(title).replaceAll("<", "&lt;")}</title>`
        : `<meta data-static-seo ${htmlAttributes(attributes)} />`,
    ),
    ...links.map((attributes) => `<link data-static-seo ${htmlAttributes(attributes)} />`),
    ...scripts.map(
      ({ children, ...attributes }) =>
        `<script data-static-seo ${htmlAttributes(attributes)}>${children}</script>`,
    ),
  ];
  const html = template.replace("<!-- route-seo -->", () => tags.join("\n    "));
  return preloads ? html.replace("</head>", `${preloads}\n  </head>`) : html;
}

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
  return `<link ${htmlAttributes(attributes)} />`;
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

// Entradas físicas para abrir as páginas diretamente, sem um servidor de aplicação.
for (const route of ["acomodacoes", "contato", "privacidade"]) {
  await mkdir(new URL(`../dist/${route}/`, import.meta.url), { recursive: true });
  const preloads =
    route === "acomodacoes" ? preload("/images/quarto-janela-completo.jpeg", "100vw") : "";
  await writeFile(
    new URL(`../dist/${route}/index.html`, import.meta.url),
    withHead(pageHead(`/${route}`), preloads),
  );
}

await writeFile(new URL("../dist/404.html", import.meta.url), withHead(NOT_FOUND_HEAD));

await writeFile(
  new URL("../dist/index.html", import.meta.url),
  withHead(pageHead("/"), homePreloads),
);
