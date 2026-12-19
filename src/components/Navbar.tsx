import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BUSINESS_NAME } from "@/data/products";
import { motion } from "framer-motion";

const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-xl border-b border-primary/15"
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src={window.AppConfig.logoUrl} alt={BUSINESS_NAME} className="w-11 h-11 rounded-full object-cover shadow-[0_0_18px_hsla(217,100%,56%,0.55)]" />
          <span className="hidden sm:block font-display text-xl font-bold italic uppercase tracking-wide text-neon">AEJ Streaming</span>
        </a>

        <div className="flex items-center gap-6">
          <a href="#catalogo" className="font-display text-base font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors hidden sm:block">
            Catálogo
          </a>
          <a href="#beneficios" className="font-display text-base font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors hidden md:block">
            Por qué AEJ
          </a>
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Abrir carrito"
            className="relative w-10 h-10 flex items-center justify-center rounded-[10px] border border-primary/40 text-primary hover:bg-primary/10 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-[18px] h-[18px] rounded-full bg-silver text-[11px] flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
