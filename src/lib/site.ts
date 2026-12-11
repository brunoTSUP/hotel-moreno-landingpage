export const HOTEL = {
  name: "Hotel Moreno",
  fullAddress: "Av. Catanduva, 223 - Itajobi, SP, 15841-110",
  street: "Av. Catanduva, 223",
  cityLine: "Itajobi, SP, 15841-110",
  whatsappDisplay: "(17) 99715-1608",
  phoneDisplay: "(17) 3546-1608",
  phoneHref: "tel:+551735461608",
  email: "hotelmorenoitajobi@gmail.com",
  instagram: "@hotel_moreno.itajobi",
  instagramHref: "https://www.instagram.com/hotel_moreno.itajobi/",
  whatsappHref: "https://wa.me/5517997151608",
  whatsappMessageHref:
    "https://wa.me/5517997151608?text=Ol%C3%A1%21%20Gostaria%20de%20consultar%20a%20disponibilidade%20de%20quartos%20no%20Hotel%20Moreno.",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Av.+Catanduva%2C+223+-+Itajobi%2C+SP%2C+15841-110",
  mapsEmbed:
    "https://maps.google.com/maps?q=Av.%20Catanduva%2C%20223%20-%20Itajobi%2C%20SP%2C%2015841-110&z=17&output=embed",
};

export type Photo = { src: string; alt: string; w: number; h: number };

export const PHOTOS = {
  hero: {
    src: "/images/Fachada moderna do Hotel Moreno (1).png",
    alt: "Fachada do Hotel Moreno com entrada envidraçada e varanda",
    w: 971,
    h: 1619,
  },
  heroMobile: {
    src: "/images/fachada-completa-hero.webp",
    alt: "Fachada completa do Hotel Moreno com identificação, entrada envidraçada e varanda",
    w: 1024,
    h: 1536,
  },
  fachada: {
    src: "/images/fachada.jpeg",
    alt: "Fachada moderna do Hotel Moreno em Itajobi",
    w: 375,
    h: 625,
  },
  quartoCasalSolteiro: {
    src: "/images/quarto-casal-solteiro.png",
    alt: "Quarto com cama de casal e cama de solteiro, manta vermelha e painel amadeirado",
    w: 1600,
    h: 1200,
  },
  quartoJanela: {
    src: "/images/quarto-janela.jpeg",
    alt: "Quarto iluminado com cama de casal, cama de solteiro e janela para a varanda",
    w: 1600,
    h: 1200,
  },
  quartoBranco: {
    src: "/images/quarto-branco.jpeg",
    alt: "Quarto com roupas de cama brancas e quadro decorativo de cavalos",
    w: 1600,
    h: 1200,
  },
  quartoTv: {
    src: "/images/quarto-tv-frigobar.jpeg",
    alt: "Quarto com televisão, bancada de trabalho, frigobar e ar-condicionado",
    w: 1448,
    h: 1086,
  },
  banheiro: {
    src: "/images/banheiro.jpeg",
    alt: "Banheiro privativo com box de vidro e revestimento em cinza",
    w: 1086,
    h: 1448,
  },
  quartoBanheiro: {
    src: "/images/quarto-banheiro.png",
    alt: "Quarto com acesso ao banheiro e revestimentos em marrom",
    w: 1086,
    h: 1448,
  },
  varanda: {
    src: "/images/varanda.jpeg",
    alt: "Varanda com guarda-corpo de vidro e vista para a rua",
    w: 1086,
    h: 1448,
  },
  pia: {
    src: "/images/pia-espelho.jpeg",
    alt: "Pias com bancada em granito e espelho iluminado",
    w: 1600,
    h: 1200,
  },
  quartoCompleto: {
    src: "/images/quarto-completo.jpeg",
    alt: "Quarto com cama de casal, ar-condicionado, televisão e bancada de trabalho",
    w: 1200,
    h: 1600,
  },
  quartoCabeceiraCinza: {
    src: "/images/quarto-casal-solteiro-cabeceira-cinza.jpeg",
    alt: "Quarto com cama de casal, cama de solteiro e cabeceira cinza",
    w: 1280,
    h: 960,
  },
  banheiroBancadaBox: {
    src: "/images/banheiro-bancada-granito-box-vidro.jpeg",
    alt: "Banheiro com bancada de granito preto, espelho redondo e box de vidro",
    w: 1280,
    h: 960,
  },
  quartoArCondicionado: {
    src: "/images/quarto-casal-solteiro-ar-condicionado.jpeg",
    alt: "Quarto com cama de casal, cama de solteiro e ar-condicionado acima da janela",
    w: 1280,
    h: 960,
  },
  quartoCasalBancada: {
    src: "/images/quarto-casal-bancada-televisao.jpeg",
    alt: "Quarto com cama de casal, bancada de trabalho, cadeira e televisão",
    w: 1280,
    h: 960,
  },
} satisfies Record<string, Photo>;

export const GALLERY: Photo[] = [
  PHOTOS.quartoJanela,
  PHOTOS.quartoBranco,
  PHOTOS.quartoCasalSolteiro,
  PHOTOS.quartoTv,
  PHOTOS.quartoBanheiro,
  PHOTOS.pia,
  PHOTOS.varanda,
  PHOTOS.quartoCompleto,
  PHOTOS.quartoCabeceiraCinza,
  PHOTOS.banheiroBancadaBox,
  PHOTOS.quartoArCondicionado,
  PHOTOS.quartoCasalBancada,
];
