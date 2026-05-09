"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--accent-dark)] pt-16 pb-6 border-t-8 border-[var(--secondary)]">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 border-b border-white/10 pb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white flex items-center justify-center text-[var(--accent)] font-black text-2xl border-b-4 border-[var(--secondary)]">
                س
              </div>
              <div className="flex flex-col">
                <span className="text-white font-black text-2xl leading-none mb-1">
                  سيف العمارة
                </span>
                <span className="text-white/60 text-xs font-bold tracking-widest uppercase">
                  للمقاولات العامة
                </span>
              </div>
            </Link>
            <p className="text-white/80 leading-relaxed mb-8 max-w-sm font-medium">
              نعمل بشغف والتزام لتقديم أفضل الحلول الإنشائية والهندسية التي تساهم في النهضة العمرانية للمملكة العربية السعودية وفق رؤية 2030.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/80 hover:bg-[var(--secondary)] hover:text-white transition-colors font-bold text-xs">
                X
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/80 hover:bg-[var(--secondary)] hover:text-white transition-colors font-bold text-xs">
                In
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-7">
            <h4 className="text-white font-bold mb-6 text-lg">روابط سريعة</h4>
            <ul className="space-y-3">
              {['الرئيسية', 'نبذة عنا', 'خدماتنا', 'مشاريعنا', 'المركز الإعلامي', 'اتصل بنا'].map((link, i) => (
                <li key={i}>
                  <Link href="#" className="text-white/70 hover:text-[var(--secondary)] transition-colors text-sm font-medium flex items-center gap-2 before:content-['■'] before:text-[8px] before:text-[var(--secondary)]">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-6 text-lg">نطاق الأعمال</h4>
            <ul className="space-y-3">
              {[
                'المخططات الهندسية',
                'مقاولات الإنشاء',
                'الأعمال الكهروميكانيكية',
                'التشطيبات المعمارية',
                'صيانة المرافق'
              ].map((service, i) => (
                <li key={i}>
                  <Link href="#" className="text-white/70 hover:text-[var(--secondary)] transition-colors text-sm font-medium flex items-center gap-2 before:content-['■'] before:text-[8px] before:text-[var(--secondary)]">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm font-medium">
            &copy; {currentYear} شركة سيف العمارة للمقاولات العامة. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-6 text-sm font-medium">
            <Link href="#" className="text-white/50 hover:text-white transition-colors">سياسة الخصوصية</Link>
            <Link href="#" className="text-white/50 hover:text-white transition-colors">شروط الاستخدام</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
