"use client";

import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "م. خالد العتيبي",
    role: "إدارة المشاريع — شركة التطوير العمراني",
    text: "التزام سيف العمارة بالمعايير الفنية والجدول الزمني كان حاسماً في نجاح مشروعنا المشترك. نعتبرهم شريكاً استراتيجياً موثوقاً.",
  },
  {
    name: "أ. عبدالله المطيري",
    role: "مستثمر عقاري",
    text: "من حيث الجودة في التنفيذ والشفافية في التعامل المالي والإداري، كانت تجربتنا مع الشركة من أفضل التجارب في السوق السعودي.",
  },
  {
    name: "م. سعد الدوسري",
    role: "المدير التنفيذي",
    text: "فريق هندسي محترف وتجاوب سريع مع المتغيرات في الموقع. تسليم المشروع تم وفق أعلى المواصفات وبدون أي تجاوز للميزانية.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-[var(--bg-surface)]">
      <div className="container mx-auto px-6">
        
        <div className="profile-title-block">
          <h2>شهادات العملاء</h2>
          <p>شراكات بنيت على الثقة والإنجاز الملموس</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, i) => (
            <div key={i} className="bg-white border border-[var(--border-subtle)] p-8 relative">
              <Quote className="text-[var(--border-subtle)] rotate-180 mb-6" size={40} />
              
              <p className="text-[var(--text-main)] font-medium leading-relaxed mb-8 min-h-[100px]">
                "{item.text}"
              </p>
              
              <div className="border-t-2 border-[var(--secondary)] pt-4 mt-auto">
                <div className="font-bold text-[var(--accent)] text-lg">{item.name}</div>
                <div className="text-sm text-[var(--text-muted)] font-bold">{item.role}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
