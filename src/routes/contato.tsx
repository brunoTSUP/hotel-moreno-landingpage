import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { referenceBtn as btn } from "@/components/ui/btn";
import { Reveal } from "@/components/layout/Reveal";
import { HOTEL } from "@/lib/site";

const TITLE = "Contato e Localização | Itajobi SP";
const DESC =
  "Entre em contato com o Hotel Moreno. Consulte disponibilidade pelo WhatsApp (17) 99715-1608 ou telefone (17) 3546-1608.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
  }),
  component: Contato,
});

const CONTACTS = [
  { icon: MapPin, label: "Endereço", value: `${HOTEL.street}\n${HOTEL.cityLine}`, href: HOTEL.mapsHref, ext: true },
  { icon: MessageCircle, label: "WhatsApp", value: HOTEL.whatsappDisplay, href: HOTEL.whatsappHref, ext: true },
  { icon: Phone, label: "Telefone", value: HOTEL.phoneDisplay, href: HOTEL.phoneHref },
  { icon: Mail, label: "E-mail", value: HOTEL.email, href: `mailto:${HOTEL.email}` },
  { icon: Instagram, label: "Instagram", value: HOTEL.instagram, href: HOTEL.instagramHref, ext: true },
];

function Contato() {
  return (
    <div className="reference-page">
      <section className="bg-surface pb-16 pt-36 md:pt-44">
        <div className="container-site">
          <p className="eyebrow">Fale conosco</p>
          <h1 className="mt-4 text-5xl md:text-6xl">Entre em contato</h1>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Estamos à disposição para esclarecer suas dúvidas e ajudar você a planejar sua estadia.
          </p>
        </div>
      </section>

      <section className="py-6">
        <div className="container-site">
          <Reveal className="min-w-0">
            <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2 md:gap-y-10 lg:grid-cols-3">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex gap-4 py-3"
                  >
                    <c.icon className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.label}</span>
                      <span className="mt-1 block whitespace-pre-line break-words text-lg group-hover:text-accent">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <MapSection />
    </div>
  );
}

function MapSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setShow(true), io.disconnect()), {
      rootMargin: "200px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="bg-surface py-6">
      <div className="container-site">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Localização</p>
            <h2 className="mt-4 text-4xl">Como chegar</h2>
            <p className="mt-3 text-muted-foreground">{HOTEL.fullAddress}</p>
          </div>
          <a href={HOTEL.mapsHref} target="_blank" rel="noopener noreferrer" className={btn({ variant: "outline" })}>
            Abrir no Google Maps <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div ref={ref} className="aspect-[4/3] overflow-hidden rounded-lg bg-muted md:aspect-[21/9]">
          {show && (
            <iframe
              title="Mapa com a localização do Hotel Moreno"
              src={HOTEL.mapsEmbed}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
      </div>
    </section>
  );
}
