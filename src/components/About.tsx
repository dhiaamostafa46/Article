"use client";

import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-white relative">
      <div className="container mx-auto px-6">
        
        <div className="profile-title-block">
          <h2>لمحة عن الشركة</h2>
          <p>شريكك الموثوق في عالم البناء والتشييد</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-0 border border-[var(--border-subtle)] shadow-sm overflow-hidden bg-[var(--bg-surface)]">
          
          <div className="lg:col-span-5 relative min-h-[400px]">
            <Image
              src="/corporate_about.png"
              alt="مقر الشركة"
              fill
              className="object-cover"
            />
            {/* Rigid tag */}
            <div className="absolute top-6 right-6 bg-[var(--secondary)] text-white px-4 py-2 font-bold text-sm">
              خبرة منذ 2009
            </div>
          </div>

          <div className="lg:col-span-7 p-10 lg:p-16 bg-white">
            <h3 className="text-3xl font-black text-[var(--accent)] mb-6">
              سيف العمارة للمقاولات
            </h3>
            
            <p className="text-[var(--text-main)] leading-relaxed text-lg mb-8 font-medium">
              نحن كيان وطني سعودي متخصص في قطاع المقاولات الإنشائية والتشطيبات الفاخرة. نعتمد على الكفاءات الهندسية وأحدث تقنيات البناء لتقديم مشاريع تتوافق مع أرقى المعايير العالمية وتساهم في تحقيق تطلعات رؤية المملكة 2030.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 pt-6 border-t border-[var(--border-subtle)]">
              <div>
                <h4 className="font-bold text-[var(--accent-dark)] text-xl mb-2 flex items-center gap-2">
                  <span className="w-3 h-3 bg-[var(--secondary)] block"></span>
                  الموثوقية التامة
                </h4>
                <p className="text-[var(--text-muted)] font-medium">
                  التزام صارم بالجدول الزمني والميزانية المحددة لكل مشروع.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-[var(--accent-dark)] text-xl mb-2 flex items-center gap-2">
                  <span className="w-3 h-3 bg-[var(--secondary)] block"></span>
                  جودة التنفيذ
                </h4>
                <p className="text-[var(--text-muted)] font-medium">
                  دقة هندسية ومتابعة يومية لأدق تفاصيل العمل في الموقع.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
