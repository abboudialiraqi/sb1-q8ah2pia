import { useEffect, useState } from 'react';
import { ShoppingCart, Minus, Plus, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { supabase, type Product } from '../lib/supabase';
import { useCart } from '../hooks/useCart';
import ProductCard from '../components/ProductCard';

type ProductDetailPageProps = {
  productId: string;
  onBack: () => void;
  onViewDetail: (product: Product) => void;
};

export default function ProductDetailPage({ productId, onBack, onViewDetail }: ProductDetailPageProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      const { data } = await supabase
        .from('products')
        .select('*, categories(*)')
        .eq('id', productId)
        .maybeSingle();

      setProduct(data);

      if (data?.category_id) {
        const { data: related } = await supabase
          .from('products')
          .select('*, categories(*)')
          .eq('category_id', data.category_id)
          .eq('is_active', true)
          .neq('id', data.id)
          .limit(4);
        setRelatedProducts(related || []);
      }
      setLoading(false);
    }
    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-square bg-gray-200 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4" />
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-2/3" />
            <div className="h-10 bg-gray-200 rounded w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h2 className="text-xl font-bold text-gray-900">المنتج غير موجود</h2>
        <button onClick={onBack} className="mt-4 text-emerald-600 font-medium">العودة للتسوق</button>
      </div>
    );
  }

  const hasDiscount = product.compare_price && product.compare_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compare_price! - product.price) / product.compare_price!) * 100)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <button onClick={onBack} className="hover:text-emerald-600 transition-colors">المنتجات</button>
        <span>/</span>
        {product.categories && (
          <>
            <span className="hover:text-emerald-600 transition-colors">{product.categories.name}</span>
            <span>/</span>
          </>
        )}
        <span className="text-gray-900 font-medium">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {hasDiscount && (
              <span className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full">
                خصم {discountPercent}%
              </span>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          {product.categories && (
            <span className="inline-block text-sm text-emerald-600 font-medium bg-emerald-50 px-3 py-1 rounded-full">
              {product.categories.name}
            </span>
          )}

          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(i => (
              <Star key={i} className={`w-5 h-5 ${i <= 4 ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
            ))}
            <span className="text-sm text-gray-500 mr-2">(4.0)</span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-emerald-600">{product.price.toFixed(2)} د.ع</span>
            {hasDiscount && (
              <span className="text-lg text-gray-400 line-through">{product.compare_price!.toFixed(2)} د.ع</span>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* Stock */}
          <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
            <span className={`text-sm font-medium ${product.stock > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {product.stock > 0 ? `متوفر (${product.stock} قطعة)` : 'نفذت الكمية'}
            </span>
          </div>

          {/* Quantity & Add to Cart */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-gray-50 transition-colors"
                >
                  <Minus className="w-4 h-4 text-gray-600" />
                </button>
                <span className="w-12 text-center font-semibold text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-3 hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                  addedToCart
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {addedToCart ? 'تمت الإضافة!' : 'أضف للسلة'}
              </button>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
            <div className="text-center space-y-1.5">
              <Truck className="w-5 h-5 text-emerald-600 mx-auto" />
              <span className="text-xs text-gray-600 font-medium">توصيل سريع</span>
            </div>
            <div className="text-center space-y-1.5">
              <Shield className="w-5 h-5 text-emerald-600 mx-auto" />
              <span className="text-xs text-gray-600 font-medium">ضمان الجودة</span>
            </div>
            <div className="text-center space-y-1.5">
              <RotateCcw className="w-5 h-5 text-emerald-600 mx-auto" />
              <span className="text-xs text-gray-600 font-medium">إرجاع سهل</span>
            </div>
          </div>

          {/* SKU */}
          {product.sku && (
            <p className="text-xs text-gray-400">رمز المنتج: {product.sku}</p>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">منتجات مشابهة</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} onViewDetail={onViewDetail} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
