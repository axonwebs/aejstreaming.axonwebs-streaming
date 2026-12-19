import { motion } from "framer-motion";

const benefits = [
  { title: "Entrega al instante", desc: "En minutos." },
  { title: "100% originales", desc: "Con garantía." },
  { title: "Soporte real", desc: "Por WhatsApp." },
  { title: "Respuesta rápida", desc: "Menos de 30 min." },
];

const BenefitsSection = () => {
  return (
    <section id="beneficios" className="pt-12 pb-4 px-4 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl font-bold italic uppercase flex items-center gap-4 mb-5">
          Por qué AEJ
          <span className="flex-1 h-0.5 bg-gradient-to-r from-primary to-transparent" />
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-left px-4 py-4 rounded-none [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] bg-gradient-to-b from-[hsl(222,45%,13%)] to-card border border-primary/25"
            >
              <span className="font-display italic font-bold text-5xl sm:text-6xl leading-none text-neon block mb-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold uppercase leading-none">{b.title}</h3>
              <p className="text-[13px] text-muted-foreground mt-1.5">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
