import { motion } from "framer-motion";
import { Zap, ShieldCheck, Headphones, Timer } from "lucide-react";

const benefits = [
  { icon: Zap, title: "Entrega al instante", desc: "En minutos." },
  { icon: ShieldCheck, title: "100% originales", desc: "Con garantía." },
  { icon: Headphones, title: "Soporte real", desc: "Por WhatsApp." },
  { icon: Timer, title: "Respuesta rápida", desc: "Menos de 30 min." },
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
              className="text-center px-3 py-5 rounded-2xl bg-gradient-to-b from-[hsl(222,45%,13%)] to-card border border-primary/25"
            >
              <div className="icon-neon w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 rounded-full flex items-center justify-center text-white">
                <b.icon className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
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
