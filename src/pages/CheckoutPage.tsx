import { useState } from 'react';
import { CreditCard, Truck, CheckCircle, MessageCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCart } from '../hooks/useCart';

const WHATSAPP_NUMBER = '9647840040066';

type CheckoutPageProps = {
  onNavigate: (page: 'home' | 'cart') => void;
};

export default function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<'info' | 'confirm' | 'success'>('info');
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [form, setForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    address: '',
    city: '',
    notes: '',
  });

  const shipping = totalPrice >= 100000 ? 0 : 5000;
  const grandTotal = totalPrice + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitInfo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customer_name || !form.customer_phone || !form.address) return;
    setStep('confirm');
  };

  const sendWhatsAppNotification = (orderId: string) => {
    const productsList = items
      .map(item => `- ${item.product.name} x${item.quantity} = ${(item.product.price * item.quantity).toLocaleString('ar-IQ')} د.ع`)
      .join('\n');

    const message = `طلب جديد من سحاب\n\nرقم الطلب: ${orderId.slice(0, 8).toUpperCase()}\n\nالعميل: ${form.customer_name}\nرقم الجوال: ${form.customer_phone}\nالمدينة: ${form.city || '-'}\nالعنوان: ${form.address}${form.notes ? `\nملاحظات: ${form.notes}` : ''}\n\nالمنتجات:\n${productsList}\n\nالمجموع الفرعي: ${totalPrice.toLocaleString('ar-IQ')} د.ع\nالشحن: ${shipping === 0 ? 'مجاني' : `${shipping.toLocaleString('ar-IQ')} د.ع`}\nالإجمالي: ${grandTotal.toLocaleString('ar-IQ')} د.ع`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          customer_name: form.customer_name,
          customer_phone: form.customer_phone,
          customer_email: form.customer_email,
          address: form.address,
          city: form.city,
          notes: form.notes,
          total: grandTotal,
          status: 'pending',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.product.id,
        product_name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw itemsError;

      setOrderId(order.id);
      sendWhatsAppNotification(order.id);
      clearCart();
      setStep('success');
    } catch {
      alert('حدث خطأ أثناء تقديم الطلب. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && step !== 'success') {
    onNavigate('cart');
    return null;
  }

  if (step === 'success') {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">تم تأكيد طلبك!</h2>
        <p className="text-gray-500 mb-2">شكراً لك على طلبك. سنقوم بمعالجته في أقرب وقت.</p>
        <p className="text-sm text-gray-400 mb-4">رقم الطلب: {orderId.slice(0, 8).toUpperCase()}</p>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3 justify-center">
          <MessageCircle className="w-6 h-6 text-green-600 shrink-0" />
          <p className="text-sm text-green-700">تم فتح واتساب لإرسال تفاصيل الطلب. إذا لم يفتح تلقائياً، تواصل معنا مباشرة.</p>
        </div>
        <button
          onClick={() => onNavigate('home')}
          className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors"
        >
          العودة للرئيسية
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Steps */}
      <div className="flex items-center justify-center gap-4 mb-10">
        {[
          { key: 'info', label: 'معلومات الشحن', icon: Truck },
          { key: 'confirm', label: 'تأكيد الطلب', icon: CreditCard },
        ].map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
              step === s.key
                ? 'bg-emerald-600 text-white'
                : 'bg-gray-100 text-gray-400'
            }`}>
              {i + 1}
            </div>
            <span className={`text-sm font-medium ${
              step === s.key ? 'text-gray-900' : 'text-gray-400'
            }`}>
              {s.label}
            </span>
            {i < 1 && <div className="w-12 h-px bg-gray-200 mx-2" />}
          </div>
        ))}
      </div>

      {step === 'info' && (
        <form onSubmit={handleSubmitInfo} className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">معلومات الشحن</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">الاسم الكامل *</label>
                <input
                  name="customer_name"
                  value={form.customer_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="محمد أحمد"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">رقم الجوال *</label>
                <input
                  name="customer_phone"
                  value={form.customer_phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="07XXXXXXXX"
                  dir="ltr"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">البريد الإلكتروني</label>
              <input
                name="customer_email"
                type="email"
                value={form.customer_email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="email@example.com"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">العنوان *</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="الحي، الشارع، رقم المبنى"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">المدينة</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="بغداد"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">ملاحظات</label>
                <input
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="ملاحظات إضافية"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-lg shadow-emerald-200 mt-4"
            >
              متابعة لتأكيد الطلب
            </button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 rounded-2xl p-6 space-y-4 sticky top-24">
              <h3 className="font-bold text-gray-900">ملخص الطلب</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-lg overflow-hidden shrink-0">
                      <img src={item.product.image_url} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-500">الكمية: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{totalPrice.toFixed(2)} د.ع</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>الشحن</span>
                  <span>{shipping === 0 ? 'مجاني' : `${shipping.toFixed(2)} د.ع`}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-200">
                  <span>الإجمالي</span>
                  <span className="text-emerald-600">{grandTotal.toFixed(2)} د.ع</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}

      {step === 'confirm' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
            <h2 className="text-xl font-bold text-gray-900">تأكيد الطلب</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">الاسم:</span>
                <p className="font-medium text-gray-900">{form.customer_name}</p>
              </div>
              <div>
                <span className="text-gray-500">رقم الجوال:</span>
                <p className="font-medium text-gray-900" dir="ltr">{form.customer_phone}</p>
              </div>
              <div>
                <span className="text-gray-500">العنوان:</span>
                <p className="font-medium text-gray-900">{form.address}</p>
              </div>
              <div>
                <span className="text-gray-500">المدينة:</span>
                <p className="font-medium text-gray-900">{form.city || '-'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-3">
            <h3 className="font-bold text-gray-900">المنتجات</h3>
            {items.map(item => (
              <div key={item.product.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-lg overflow-hidden">
                    <img src={item.product.image_url} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.product.name}</p>
                    <p className="text-xs text-gray-500">x{item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-sm">{(item.product.price * item.quantity).toFixed(2)} د.ع</span>
              </div>
            ))}
            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900">
              <span>الإجمالي شامل الشحن</span>
              <span className="text-emerald-600">{grandTotal.toFixed(2)} د.ع</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep('info')}
              className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              رجوع
            </button>
            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="flex-1 py-3.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-lg shadow-emerald-200 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  تأكيد الطلب
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
