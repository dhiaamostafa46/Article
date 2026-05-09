"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactForm() {
  return (
    <section id="contact" className="section-padding bg-[var(--bg-surface)] relative border-t border-[var(--border-subtle)]">
      <div className="container mx-auto px-6">
        
        <div className="profile-title-block">
          <h2>اتصل بنا</h2>
          <p>نحن هنا لاستقبال استفساراتك وطلبات المشاريع</p>
        </div>

        {/* Changed from overlapping grid to a strictly separated flex/grid layout */}
        <div className="flex flex-col lg:flex-row border border-[var(--border-subtle)] shadow-sm bg-white">
          
          {/* Info Side (Right side in RTL) */}
          <div className="lg:w-5/12 p-10 bg-[var(--accent)] text-white border-l border-[var(--border-subtle)] relative shrink-0">
            <div className="absolute top-0 right-0 w-full h-2 bg-[var(--secondary)]" />
            
            <h3 className="text-2xl font-bold mb-8 mt-4">بيانات التواصل الرسمية</h3>
            
            <div className="flex flex-col gap-8">
              {[
                { icon: MapPin, title: "العنوان الوطني", text: "المملكة العربية السعودية، الرياض، الدائري الشمالي" },
                { icon: Phone, title: "الهاتف", text: "050 520 1122" },
                { icon: Mail, title: "البريد الإلكتروني", text: "info@saifalamarah.com" },
                { icon: Clock, title: "ساعات العمل", text: "الأحد إلى الخميس | 08:00 ص - 05:00 م" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                    <item.icon size={20} className="text-[var(--secondary)]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-white/80 text-sm font-medium" dir="ltr">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Side (Left side in RTL) */}
          <div className="lg:w-7/12 p-10 lg:p-14 bg-white w-full">
            <h3 className="text-2xl font-bold text-[var(--accent)] mb-8 border-b border-[var(--border-subtle)] pb-4">
              نموذج طلب تسعير / استفسار
            </h3>
            
            <form className="flex flex-col gap-6" dir="rtl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <div className="flex flex-col gap-2 w-full">
                  <label className="text-sm font-bold text-[var(--text-main)]">الاسم بالكامل</label>
                  <input
                    type="text"
                    className="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-[var(--accent)]"
                    placeholder="الاسم الثلاثي"
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label className="text-sm font-bold text-[var(--text-main)]">رقم الهاتف</label>
                  <input
                    type="tel"
                    dir="ltr"
                    className="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-[var(--accent)] text-right"
                    placeholder="05X XXX XXXX"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 w-full">
                <label className="text-sm font-bold text-[var(--text-main)]">البريد الإلكتروني (اختياري)</label>
                <input
                  type="email"
                  dir="ltr"
                  className="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-[var(--accent)] text-right"
                  placeholder="name@company.com"
                />
              </div>

              <div className="flex flex-col gap-2 w-full">
                <label className="text-sm font-bold text-[var(--text-main)]">تصنيف الخدمة المطلوبة</label>
                <select className="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-[var(--accent)] cursor-pointer">
                  <option value="">-- يرجى الاختيار --</option>
                  <option>مشاريع الإعمار (عظم ومفتاح)</option>
                  <option>أعمال التشطيبات والديكور</option>
                  <option>الأعمال الكهروميكانيكية</option>
                  <option>غير ذلك</option>
                </select>
              </div>

              <div className="flex flex-col gap-2 w-full">
                <label className="text-sm font-bold text-[var(--text-main)]">تفاصيل الطلب</label>
                <textarea
                  rows={4}
                  className="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-[var(--accent)] resize-none"
                  placeholder="الرجاء كتابة وصف موجز عن المشروع..."
                />
              </div>

              <button type="submit" className="w-auto self-start btn-primary mt-4">
                إرسال الطلب الرسمي
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
