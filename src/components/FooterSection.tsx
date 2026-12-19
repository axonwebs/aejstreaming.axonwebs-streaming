import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, WHATSAPP_NUMBER } from "@/data/products";

// +57 313 821 5119 a partir del número de config.js (código de país + 10 dígitos).
const numeroBonito = (n: string) =>
  /^\d{12}$/.test(n) ? `+${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}` : n ? `+${n}` : "";

const FooterSection = () => {
  return (
    <footer className="px-4 pt-10 pb-28 lg:pb-12">
      <div className="max-w-3xl mx-auto text-center px-5 py-7 rounded-2xl border border-primary/40 bg-[radial-gradient(90%_120%_at_50%_0%,hsl(220,78%,36%),hsl(222,45%,8%)_70%)]">
        <h2 className="font-display text-3xl sm:text-4xl font-bold italic uppercase leading-none">¿Qué quieres ver hoy?</h2>
        <p className="text-[hsl(214,40%,80%)] mt-2 mb-5 text-sm">Escríbenos y te lo activamos.</p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cut inline-flex items-center gap-2 px-7 py-3 bg-[#1fb455] hover:bg-[#19a04b] text-white font-display text-base font-bold uppercase tracking-wider transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Pedir por WhatsApp
        </a>
        {numeroBonito(WHATSAPP_NUMBER) && <p className="text-xs text-muted-foreground mt-3">{numeroBonito(WHATSAPP_NUMBER)}</p>}
      </div>

      <div className="max-w-6xl mx-auto mt-8 flex items-center justify-center gap-3 text-xs text-muted-foreground/70">
        <img src={window.AppConfig.logoUrl} alt={BUSINESS_NAME} className="w-8 h-8 rounded-full" />
        © {new Date().getFullYear()} {BUSINESS_NAME}
      </div>
    </footer>
  );
};

export default FooterSection;
