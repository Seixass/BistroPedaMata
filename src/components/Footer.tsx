import { links, payments, site } from "@/data/site";
import { Wordmark } from "./Wordmark";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Footer() {
  return (
    <footer className="forest-night relative isolate overflow-hidden px-[var(--pad-x)] pb-32 pt-24 sm:pb-16">
      <p
        aria-hidden="true"
        className="display-xl stroke-text pointer-events-none select-none text-center text-[clamp(5rem,23vw,22rem)] leading-[0.8] [--stroke:rgb(251_246_234/0.2)]"
      >
        Ipê da Mata
      </p>

      <div className="relative mx-auto mt-16 grid max-w-[110rem] gap-12 border-t border-flor/15 pt-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Wordmark size="lg" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-flor/65">
            {site.motto} {site.subMotto}
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow text-lustre">Pedir e reservar</h3>
          <ul className="mt-5 space-y-3 text-flor/80">
            <li><a className="inline-flex items-center gap-2 hover:text-lustre" href={links.whatsapp} {...ext}><WhatsAppIcon className="h-4 w-4" /> WhatsApp (reservas)</a></li>
            <li><a className="hover:text-lustre" href={links.goomer} {...ext}>Goomer · cardápio e delivery</a></li>
            <li><a className="hover:text-lustre" href={links.ifood} {...ext}>iFood</a></li>
            <li><a className="hover:text-lustre" href={links.food99} {...ext}>99Food</a></li>
            <li><a className="inline-flex items-center gap-2 hover:text-lustre" href={links.instagram} {...ext}><InstagramIcon className="h-4 w-4" /> @ipedamatabistrooficial</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow text-lustre">Formas de pagamento</h3>
          <dl className="mt-5 space-y-3 text-sm text-flor/75">
            <div><dt className="text-flor/50">Débito</dt><dd>{payments.debit.join(", ")}</dd></div>
            <div><dt className="text-flor/50">Crédito</dt><dd>{payments.credit.join(", ")}</dd></div>
            <div><dt className="text-flor/50">Também</dt><dd>Dinheiro</dd></div>
          </dl>
        </div>

        <div className="md:col-span-2">
          <h3 className="eyebrow text-lustre">Endereço</h3>
          <p className="mt-5 text-sm leading-relaxed text-flor/75">
            {site.address.street}
            <br />
            {site.address.district}, {site.address.city}/{site.address.state}
            <br />
            {site.address.zip}
          </p>
        </div>
      </div>

      <p className="relative mx-auto mt-14 max-w-[110rem] border-t border-flor/10 pt-6 text-xs leading-relaxed text-flor/45">
        Horários, preços e disponibilidade podem mudar sem aviso e devem ser confirmados com o
        restaurante. Site em desenvolvimento: fotos e logo oficiais serão adicionados.
      </p>
    </footer>
  );
}
