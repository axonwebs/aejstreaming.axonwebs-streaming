import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { products, COMBO_DISCOUNT_PER_ITEM, formatPrice } from "@/data/products";
import ProductCard from "./ProductCard";

const TODO = "Todo";

const ProductGrid = () => {
  const [categoria, setCategoria] = useState(TODO);
  const categorias = useMemo(() => [TODO, ...Array.from(new Set(products.map((p) => p.category).filter(Boolean)))], []);
  const visibles = categoria === TODO ? products : products.filter((p) => p.category === categoria);

  return (
    <section id="catalogo" className="pt-10 pb-6 px-4 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold italic uppercase flex items-center gap-4">
            Catálogo
            <span className="flex-1 h-0.5 bg-gradient-to-r from-primary to-transparent" />
          </h2>

          <div className="flex gap-2 flex-wrap my-4">
            {categorias.map((c) => (
              <button
                key={c}
                onClick={() => setCategoria(c)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors ${
                  categoria === c ? "bg-silver" : "bg-card text-muted-foreground border border-primary/20 hover:border-primary/60"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {COMBO_DISCOUNT_PER_ITEM > 0 && (
            <div className="flex items-center gap-3 px-4 py-2.5 mb-5 rounded-xl bg-gradient-to-r from-primary/25 to-card border border-primary/40 text-[13px] sm:text-sm font-semibold">
              <Layers className="w-5 h-5 text-primary shrink-0" />
              <span>
                Arma tu combo: <span className="text-primary">−{formatPrice(COMBO_DISCOUNT_PER_ITEM)} por cada extra</span>
              </span>
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {visibles.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
