import { motion } from "framer-motion";
import { ChevronDown, Zap, ShieldCheck, Headphones, MessageCircle } from "lucide-react";
import { BUSINESS_NAME, WHATSAPP_NUMBER, products } from "@/data/products";

const puntos = [
  { icon: Zap, texto: "Entrega\nen minutos" },
  { icon: ShieldCheck, texto: "100%\noriginales" },
  { icon: Headphones, texto: "Soporte\nWhatsApp" },
];

// Los logos redondos salen de las imágenes del catálogo (una por plataforma).
const logos = Array.from(new Set(products.map((p) => p.imageUrl).filter((u): u is string => !!u))).slice(0, 8);

const HeroSection = () => {
  const scrollToCatalog = () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden pt-24 pb-6 px-4 text-center">
      {/* Fondo: resplandor azul y líneas inclinadas */}
      <div className="absolute inset-0 bg-[radial-gradient(70%_45%_at_50%_22%,hsla(220,80%,32%,0.4),transparent_70%),radial-gradient(50%_30%_at_50%_100%,hsla(220,80%,25%,0.33),transparent)]" />
      <div className="absolute inset-0 opacity-70 [background:repeating-linear-gradient(115deg,transparent_0_38px,hsla(217,100%,56%,0.07)_38px_39px)]" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mx-auto w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden shadow-[0_0_60px_hsla(217,100%,56%,0.65),0_0_120px_hsla(217,100%,56%,0.28)]"
        >
          <img src={window.AppConfig.logoUrl} alt={BUSINESS_NAME} className="w-full h-full object-cover" />
        </motion.div>

        <motion.h1
          className="font-display text-5xl md:text-7xl font-bold italic uppercase leading-[0.95] mt-5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Streaming premium,
          <br />
          <span className="text-neon">al instante</span>
        </motion.h1>

        <motion.p
          className="text-[15px] md:text-lg text-muted-foreground mt-3 mb-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Netflix, Disney+, HBO y más.
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-3 flex-wrap"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <button
            onClick={scrollToCatalog}
            className="btn-cut bg-silver group inline-flex items-center gap-2 px-6 py-3 font-display text-base font-bold uppercase tracking-wider hover:scale-105 transition-transform"
          >
            Ver catálogo
            <ChevronDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cut inline-flex items-center gap-2 px-6 py-3 bg-secondary text-[hsl(214,100%,90%)] font-display text-base font-bold uppercase tracking-wider ring-1 ring-inset ring-primary hover:bg-primary/20 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
        </motion.div>

        <div className="grid grid-cols-3 mt-6 mx-auto max-w-md rounded-2xl border border-primary/25 bg-card overflow-hidden">
          {puntos.map(({ icon: Icon, texto }) => (
            <div key={texto} className="py-3 px-1 text-[11.5px] sm:text-xs font-semibold text-[hsl(214,40%,86%)] border-r border-primary/25 last:border-r-0 whitespace-pre-line leading-tight">
              <Icon className="w-[22px] h-[22px] mx-auto mb-1.5 text-primary drop-shadow-[0_0_6px_hsl(217,100%,56%)]" />
              {texto}
            </div>
          ))}
        </div>

        {logos.length > 0 && (
          <div className="flex gap-2.5 justify-center overflow-hidden mt-5">
            {logos.map((u) => (
              <img key={u} src={u} alt="" loading="lazy" className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-[1.5px] border-primary/40 shrink-0" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
