import { useState } from 'react';
import { ShoppingCart, Menu, X, Search, Pen } from 'lucide-react';
import { useCart } from '../hooks/useCart';

type Page = 'home' | 'products' | 'cart' | 'checkout' | 'product-detail';

type HeaderProps = {
  currentPage: Page;
  onNavigate: (page: Page, data?: Record<string, string>) => void;
  onSearch: (query: string) => void;
  selectedCategory: string | null;
  onCategorySelect: (slug: string | null) => void;
};

export default function Header({ currentPage, onNavigate, onSearch, selectedCategory, onCategorySelect }: HeaderProps) {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'أقلام', slug: 'pens' },
    { name: 'دفاتر ومذكرات', slug: 'notebooks' },
    { name: 'أدوات مكتبية', slug: 'office-supplies' },
    { name: 'ألوان ورسم', slug: 'art-supplies' },
    { name: 'حقائب وشنط', slug: 'bags' },
    { name: 'أدوات هندسية', slug: 'geometry' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    onNavigate('products');
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      {/* Top bar */}
      <div className="bg-emerald-600 text-white text-center py-1.5 text-sm font-medium">
        توصيل مجاني للطلبات فوق 100,000 د.ع | خصومات تصل إلى 30%
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => { onNavigate('home'); onCategorySelect(null); }}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-700 transition-colors">
              <Pen className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 leading-tight">سحاب</span>
              <span className="text-[10px] text-emerald-600 font-medium -mt-0.5">للأدوات المدرسية والمكتبية</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => { onNavigate('home'); onCategorySelect(null); }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'home' && !selectedCategory
                  ? 'text-emerald-600 bg-emerald-50'
                  : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
              }`}
            >
              الرئيسية
            </button>
            <button
              onClick={() => { onNavigate('products'); onCategorySelect(null); }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'products' && !selectedCategory
                  ? 'text-emerald-600 bg-emerald-50'
                  : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
              }`}
            >
              جميع المنتجات
            </button>
            {categories.map(cat => (
              <button
                key={cat.slug}
                onClick={() => { onCategorySelect(cat.slug); onNavigate('products'); }}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === cat.slug
                    ? 'text-emerald-600 bg-emerald-50'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-gray-500 hover:text-emerald-600 hover:bg-gray-50 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => onNavigate('cart')}
              className="relative p-2 rounded-lg text-gray-500 hover:text-emerald-600 hover:bg-gray-50 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-emerald-600 hover:bg-gray-50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3 animate-in slide-in-from-top">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              autoFocus
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              بحث
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-1">
          <button
            onClick={() => { onNavigate('home'); onCategorySelect(null); setMobileMenuOpen(false); }}
            className="block w-full text-right px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
          >
            الرئيسية
          </button>
          <button
            onClick={() => { onNavigate('products'); onCategorySelect(null); setMobileMenuOpen(false); }}
            className="block w-full text-right px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
          >
            جميع المنتجات
          </button>
          {categories.map(cat => (
            <button
              key={cat.slug}
              onClick={() => { onCategorySelect(cat.slug); onNavigate('products'); setMobileMenuOpen(false); }}
              className="block w-full text-right px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
