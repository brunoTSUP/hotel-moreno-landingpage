import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { HOTEL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="reference-page bg-graphite text-graphite-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl tracking-[0.18em]">HOTEL MORENO</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-75">
            Conforto, praticidade e hospitalidade para sua estadia em Itajobi.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <p className="eyebrow mb-4">Navegação</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="opacity-80 hover:opacity-100">Início</Link></li>
            <li><Link to="/acomodacoes" className="opacity-80 hover:opacity-100">Acomodações</Link></li>
            <li><Link to="/contato" className="opacity-80 hover:opacity-100">Contato</Link></li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Contato</p>
          <ul className="space-y-3 text-sm opacity-85">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={HOTEL.mapsHref} target="_blank" rel="noopener noreferrer">
                {HOTEL.street}
                <br />
                {HOTEL.cityLine}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={HOTEL.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp: {HOTEL.whatsappDisplay}</a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={HOTEL.phoneHref}>Telefone: {HOTEL.phoneDisplay}</a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={`mailto:${HOTEL.email}`} className="break-all">{HOTEL.email}</a>
            </li>
            <li className="flex gap-3">
              <Instagram className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={HOTEL.instagramHref} target="_blank" rel="noopener noreferrer">
                Instagram: {HOTEL.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-graphite-foreground/10">
        <div className="container-site flex flex-col items-start gap-4 py-6 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p className="opacity-60">© 2026 Hotel Moreno. Todos os direitos reservados.</p>
          <Link to="/privacidade" className="opacity-60 hover:opacity-100">Política de Privacidade</Link>
          <div className="flex items-center gap-2">
            <span className="opacity-80">Desenvolvido por</span>
            <a
              href="https://ggt.digital"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 opacity-80 hover:opacity-100"
            >
              <span className="inline-flex items-center gap-2 whitespace-nowrap font-[Arial,sans-serif]">
                <span className="text-[30px] leading-none font-bold tracking-tight">GGT</span>
                <span className="border-l border-current/30 py-1 pl-2 text-[6px] leading-tight uppercase">
                  Transformação
                  <br />
                  Empresarial
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
