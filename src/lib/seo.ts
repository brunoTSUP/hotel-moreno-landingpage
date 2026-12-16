import { HOTEL, PHOTOS } from "./site.ts";

const SITE_URL = "https://hotelmoreno.com.br/";
const IMAGE_URL = new URL(PHOTOS.hero.src, SITE_URL).href;
const IMAGE_ALT = "Fachada do Hotel Moreno em Itajobi, SP";

const PAGES = {
  "/": {
    title: "Hotel Moreno | Itajobi - SP",
    description:
      "Conheça o Hotel Moreno em Itajobi - SP. Quartos climatizados, Wi-Fi, estacionamento, café da manhã e ambientes confortáveis. Entre em contato!",
  },
  "/acomodacoes": {
    title: "Quartos e Acomodações | Hotel Moreno",
    description:
      "Conheça as acomodações do Hotel Moreno. Quartos confortáveis com ar-condicionado, TV, frigobar, Wi-Fi e fechaduras eletrônicas.",
  },
  "/contato": {
    title: "Contato e Localização | Hotel Moreno",
    description:
      "Entre em contato com o Hotel Moreno. Consulte disponibilidade pelo WhatsApp (17) 99715-1608 ou telefone (17) 3546-1608.",
  },
  "/privacidade": {
    title: "Política de Privacidade | Hotel Moreno",
    description:
      "Saiba como o site do Hotel Moreno trata as informações enviadas pelos visitantes.",
  },
};

const HOTEL_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "@id": `${SITE_URL}#hotel`,
  name: HOTEL.name,
  url: SITE_URL,
  description: PAGES["/"].description,
  image: IMAGE_URL,
  telephone: `+55 ${HOTEL.phoneDisplay.replace(/^\((\d+)\)/, "$1")}`,
  email: HOTEL.email,
  numberOfRooms: 31,
  address: {
    "@type": "PostalAddress",
    streetAddress: HOTEL.street,
    addressLocality: "Itajobi",
    addressRegion: "SP",
    postalCode: "15841-110",
    addressCountry: "BR",
  },
  amenityFeature: [
    "Café da manhã",
    "Wi-Fi",
    "Estacionamento",
    "Fechaduras eletrônicas",
    "Ar-condicionado",
    "Televisão",
    "Frigobar",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  sameAs: [HOTEL.instagramHref],
};

export const NOT_FOUND_HEAD = {
  meta: [{ title: "Página não encontrada | Hotel Moreno" }, { name: "robots", content: "noindex" }],
  links: [],
  scripts: [],
};

export function pageHead(path: keyof typeof PAGES) {
  const { title, description } = PAGES[path];
  // As páginas secundárias são servidas a partir de diretórios com index.html.
  const url = path === "/" ? SITE_URL : new URL(`${path}/`, SITE_URL).href;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: HOTEL.name },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: IMAGE_URL },
      { property: "og:image:alt", content: IMAGE_ALT },
      {
        name: "twitter:card",
        content: path === "/privacidade" ? "summary" : "summary_large_image",
      },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE_URL },
      { name: "twitter:image:alt", content: IMAGE_ALT },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(HOTEL_SCHEMA).replaceAll("<", "\\u003c"),
      },
    ],
  };
}
