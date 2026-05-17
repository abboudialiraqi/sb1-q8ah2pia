import { Pen, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Pen className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">سحاب</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              وجهتك الأولى للأدوات المدرسية والمكتبية. نوفر لك كل ما تحتاجه من أقلام ودفاتر وألوان وأدوات هندسية بأفضل الأسعار.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">الرئيسية</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">المنتجات</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">العروض</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">من نحن</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">سياسة الاسترجاع</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">الأقسام</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">أقلام</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">دفاتر ومذكرات</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">أدوات مكتبية</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">ألوان ورسم</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">حقائب وشنط</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span dir="ltr">+964 784 004 0066</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                info@suhab.iq
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5" />
                <span>بغداد، العراق</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} سحاب
        </div>
      </div>
    </footer>
  );
}
