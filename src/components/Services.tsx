"use client";

const SERVICES_DATA = [
  {
    id: "01",
    title: "المخططات والتصاميم",
    desc: "إعداد المخططات التنفيذية الدقيقة ومخططات ما بعد التنفيذ (As-Built) بأعلى المعايير الهندسية والاعتمادات الرسمية.",
  },
  {
    id: "02",
    title: "الإنشاء والإعمار",
    desc: "تنفيذ متكامل للمجمعات السكنية والتجارية والمرافق الكبرى من أعمال العظم وحتى تسليم المشروع تسليماً ابتدائياً.",
  },
  {
    id: "03",
    title: "الأعمال الكهروميكانيكية",
    desc: "تنفيذ أنظمة السباكة، الكهرباء، التكييف المركزي، أنظمة الحريق، والأنظمة الأمنية باحترافية وتصنيف درجة خامسة.",
  },
  {
    id: "04",
    title: "التشطيبات والديكور",
    desc: "أعمال التشطيبات المعمارية الفاخرة والديكورات الداخلية والخارجية المعتمدة على أرقى المواد وأفضل الكوادر الفنية.",
  },
  {
    id: "05",
    title: "الصيانة والتشغيل",
    desc: "إدارة المرافق وعقود التشغيل والصيانة الدورية لضمان استدامة المشاريع وطول عمرها الافتراضي.",
  },
  {
    id: "06",
    title: "إدارة المشاريع",
    desc: "خدمات الإشراف الهندسي الشامل والرقابة الصارمة على الجودة لضمان سير المشروع وفق المخطط الزمني والمالي.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
      <div className="container mx-auto px-6">
        
        <div className="profile-title-block">
          <h2>الخدمات الهندسية</h2>
          <p>باقة متكاملة من حلول المقاولات العامة</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => (
            <div key={index} className="profile-card flex flex-col">
              <div className="text-[var(--secondary)] font-black text-4xl mb-4 opacity-50">
                {service.id}
              </div>
              <h3 className="text-xl font-bold text-[var(--accent)] mb-4 pb-4 border-b border-[var(--border-subtle)]">
                {service.title}
              </h3>
              <p className="text-[var(--text-main)] leading-relaxed font-medium">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
