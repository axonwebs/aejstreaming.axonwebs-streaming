import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Product, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const { addItem, removeOneItem, items } = useCart();
  const cartItem = items.find((i) => i.product.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.05 }}
      className="h-full"
    >
      <div className="card-neon h-full">
        <div className="card-neon-in h-full flex flex-col">
          {/* Imagen */}
          <div className={`relative aspect-[1/0.82] overflow-hidden ${product.imageUrl ? "bg-black" : `bg-gradient-to-br ${product.color}`}`}>
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl drop-shadow-lg">{product.icon}</span>
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-50% to-[hsl(222,40%,8%)]" />

            {product.tag && (
              <span className="tag-skew absolute top-2 left-2 z-10 bg-silver px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-widest">
                {product.tag}
              </span>
            )}
          </div>

          {/* Contenido */}
          <div className="px-3 sm:px-4 pb-3 sm:pb-4 flex flex-col flex-1">
            <h3 className="font-body text-[15px] sm:text-lg font-bold text-foreground leading-tight line-clamp-2">
              {product.name}
            </h3>
            {product.duration && (
              <p className="text-[11.5px] sm:text-xs text-muted-foreground mt-0.5">{product.duration}</p>
            )}

            <div className="mt-auto pt-2.5">
              <p className="font-display text-[26px] sm:text-3xl font-bold italic leading-none text-neon pr-1 mb-2.5">
                {formatPrice(product.price)}
              </p>

              {quantity === 0 ? (
                <button
                  onClick={() => addItem(product)}
                  className="btn-cut-sm bg-silver w-full flex items-center justify-center gap-1.5 h-10 font-display text-base font-bold uppercase tracking-wider transition-transform duration-200 hover:scale-[1.03] active:scale-95"
                >
                  <Plus className="w-4 h-4" strokeWidth={3} />
                  Añadir
                </button>
              ) : (
                <div className="flex items-center justify-between gap-2 h-10">
                  <button
                    onClick={() => removeOneItem(product.id)}
                    aria-label="Quitar uno"
                    className="btn-cut-sm flex-1 h-10 flex items-center justify-center bg-secondary text-foreground border border-primary/30 hover:border-primary transition-colors"
                  >
                    <Minus className="w-4 h-4" strokeWidth={3} />
                  </button>
                  <span className="font-display text-xl font-bold text-foreground w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => addItem(product)}
                    aria-label="Agregar uno más"
                    className="btn-cut-sm bg-silver flex-1 h-10 flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95"
                  >
                    <Plus className="w-4 h-4" strokeWidth={3} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
