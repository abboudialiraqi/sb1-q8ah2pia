import { ShoppingCart, Eye } from 'lucide-react';
import type { Product } from '../lib/supabase';
import { useCart } from '../hooks/useCart';

type ProductCardProps = {
  product: Product;
  onViewDetail: (product: Product) => void;
};

export default function ProductCard({ product, onViewDetail }: ProductCardProps) {
  const { addItem } = useCart();
  const hasDiscount = product.compare_price && product.compare_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compare_price! - product.price) / product.compare_price!) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:shadow-emerald-100/50 transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {hasDiscount && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            خصم {discountPercent}%
          </span>
        )}
        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            آخر {product.stock} قطع
          </span>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-900 font-bold px-4 py-2 rounded-xl text-sm">نفذت الكمية</span>
          </div>
        )}
        {/* Hover actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button
            onClick={() => onViewDetail(product)}
            className="p-3 bg-white rounded-xl shadow-lg hover:bg-emerald-50 transition-colors transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            <Eye className="w-5 h-5 text-emerald-600" />
          </button>
          {product.stock > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); addItem(product); }}
              className="p-3 bg-emerald-600 rounded-xl shadow-lg hover:bg-emerald-700 transition-colors transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75"
            >
              <ShoppingCart className="w-5 h-5 text-white" />
            </button>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 space-y-2">
        {product.categories && (
          <span className="text-xs text-emerald-600 font-medium">{product.categories.name}</span>
        )}
        <h3
          onClick={() => onViewDetail(product)}
          className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 cursor-pointer hover:text-emerald-600 transition-colors"
        >
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>
        <div className="flex items-center gap-2 pt-1">
          <span className="text-lg font-bold text-emerald-600">{product.price.toFixed(2)} د.ع</span>
          {hasDiscount && (
            <span className="text-sm text-gray-400 line-through">{product.compare_price!.toFixed(2)} د.ع</span>
          )}
        </div>
        {product.stock > 0 && (
          <button
            onClick={() => addItem(product)}
            className="w-full mt-2 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            أضف للسلة
          </button>
        )}
      </div>
    </div>
  );
}
