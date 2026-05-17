import { useEffect, useState } from 'react';
import { ArrowLeft, Sparkles, Truck, Shield, Headphones, Star } from 'lucide-react';
import { supabase, type Product, type Category } from '../lib/supabase';
import ProductCard from '../components/ProductCard';

type HomePageProps = {
  onNavigate: (page: 'products' | 'product-detail', data?: Record<string, string>) => void;
  onCategorySelect: (slug: string) => void;
  onViewDetail: (product: Product) => void;
};

export default function HomePage({ onNavigate, onCategorySelect, onViewDetail }: HomePageProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [productsRes, categoriesRes] = await Promise.all([
        supabase
          .from('products')
          .select('*, categories(*)')
          .eq('is_featured', true)
          .eq('is_active', true)
          .order('created_at', { ascending: false })
          .limit(8),
        supabase
          .from('categories')
          .select('*')
          .order('sort_order'),
      ]);
      setFeaturedProducts(productsRes.data || []);
      setCategories(categoriesRes.data || []);
      setLoading(false);
    }
    fetchData();
  }, []);

  const categoryIcons: Record<string, string> = {
    pens: 'https://images.pexels.com/photos/6197983/pexels-photo-6197983.jpeg',
    notebooks: 'https://images.pexels.com/photos/6927041/pexels-photo-6927041.jpeg',
    'office-supplies': 'https://images.pexels.com/photos/6197983/pexels-photo-6197983.jpeg',
    'art-supplies': 'https://images.pexels.com/photos/6927041/pexels-photo-6927041.jpeg',
    bags: 'https://images.pexels.com/photos/6197983/pexels-photo-6197983.jpeg',
    geometry: 'https://images.pexels.com/photos/6927041/pexels-photo-6927041.jpeg',
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-bl from-emerald-50 via-white to-teal-50 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-emerald-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                عروض حصرية تصل إلى 30%
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                كل ما تحتاجه
                <br />
                <span className="text-emerald-600">للإبداع والتعلم</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                اكتشف مجموعتنا الواسعة من الأدوات المدرسية والمكتبية. أقلام، دفاتر، ألوان، وأكثر بأفضل الأسعار مع توصيل سريع.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('products')}
                  className="px-8 py-3.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-lg shadow-emerald-200 flex items-center gap-2"
                >
                  تسوق الآن
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('products')}
                  className="px-8 py-3.5 bg-white text-gray-700 rounded-xl font-medium hover:bg-gray-50 active:scale-[0.98] transition-all border border-gray-200"
                >
                  تصفح العروض
                </button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-200 to-teal-200 rounded-3xl rotate-6 opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-100 to-teal-100 rounded-3xl -rotate-3" />
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 flex items-center justify-center h-full">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto">
                      <Star className="w-12 h-12 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">أدوات إبداعية</h3>
                    <p className="text-gray-500">أكثر من 500 منتج متوفر</p>
                    <div className="flex justify-center gap-1">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'توصيل سريع', desc: 'خلال 24 ساعة' },
              { icon: Shield, title: 'ضمان الجودة', desc: 'منتجات أصلية 100%' },
              { icon: Headphones, title: 'دعم متواصل', desc: 'خدمة عملاء 24/7' },
              { icon: Sparkles, title: 'عروض يومية', desc: 'خصومات حصرية' },
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 group">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors shrink-0">
                  <feature.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{feature.title}</h3>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">تسوق حسب القسم</h2>
            <p className="text-gray-500 mt-1">اختر القسم المناسب لك</p>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="text-sm text-emerald-600 font-medium hover:text-emerald-700 flex items-center gap-1"
          >
            عرض الكل
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { onCategorySelect(cat.slug); onNavigate('products'); }}
              className="group relative overflow-hidden rounded-2xl aspect-square bg-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <img
                src={categoryIcons[cat.slug] || cat.image_url}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-sm">{cat.name}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">منتجات مميزة</h2>
              <p className="text-gray-500 mt-1">أفضل المنتجات المختارة لكم</p>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="text-sm text-emerald-600 font-medium hover:text-emerald-700 flex items-center gap-1"
            >
              عرض الكل
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                  <div className="aspect-square bg-gray-200" />
                  <div className="p-4 space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                    <div className="h-5 bg-gray-200 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} onViewDetail={onViewDetail} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gradient-to-l from-emerald-600 to-teal-600 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />
          <div className="relative max-w-lg">
            <h2 className="text-3xl font-bold mb-3">اشترك في نشرتنا البريدية</h2>
            <p className="text-emerald-100 mb-6">احصل على أحدث العروض والخصومات مباشرة في بريدك الإلكتروني</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-emerald-200 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <button className="px-6 py-3 bg-white text-emerald-700 rounded-xl font-medium hover:bg-emerald-50 transition-colors shrink-0">
                اشترك
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
