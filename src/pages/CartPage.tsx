import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../hooks/useCart';

type CartPageProps = {
  onNavigate: (page: 'products' | 'checkout') => void;
};

export default function CartPage({ onNavigate }: CartPageProps) {
  const { items, removeItem, updateQuantity, totalPrice, totalItems, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">سلة التسوق فارغة</h2>
        <p className="text-gray-500 mb-6">لم تقم بإضافة أي منتجات بعد</p>
        <button
          onClick={() => onNavigate('products')}
          className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2 mx-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          تسوق الآن
        </button>
      </div>
    );
  }

  const shipping = totalPrice >= 100000 ? 0 : 5000;
  const grandTotal = totalPrice + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">سلة التسوق</h1>
          <p className="text-sm text-gray-500 mt-1">{totalItems} منتج</p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-red-500 font-medium hover:text-red-600 transition-colors"
        >
          إفراغ السلة
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div
              key={item.product.id}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 rounded-xl overflow-hidden shrink-0">
                <img
                  src={item.product.image_url}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{item.product.name}</h3>
                {item.product.categories && (
                  <span className="text-xs text-emerald-600">{item.product.categories.name}</span>
                )}
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.product.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-gray-50 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-gray-50 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-emerald-600">{(item.product.price * item.quantity).toFixed(2)} د.ع</span>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4 sticky top-24">
            <h2 className="font-bold text-gray-900 text-lg">ملخص الطلب</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي</span>
                <span>{totalPrice.toFixed(2)} د.ع</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>الشحن</span>
                <span className={shipping === 0 ? 'text-emerald-600 font-medium' : ''}>
                  {shipping === 0 ? 'مجاني' : `${shipping.toFixed(2)} د.ع`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-amber-600">أضف {(100000 - totalPrice).toLocaleString('ar-IQ')} د.ع للحصول على شحن مجاني</p>
              )}
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900 text-base">
                <span>الإجمالي</span>
                <span className="text-emerald-600">{grandTotal.toFixed(2)} د.ع</span>
              </div>
            </div>
            <button
              onClick={() => onNavigate('checkout')}
              className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-lg shadow-emerald-200"
            >
              إتمام الطلب
            </button>
            <button
              onClick={() => onNavigate('products')}
              className="w-full py-3 text-gray-600 text-sm font-medium hover:text-emerald-600 transition-colors flex items-center justify-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              متابعة التسوق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
