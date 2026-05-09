"use client";

import Image from "next/image";

const PROJECTS = [
  {
    title: "مجمع الثغر",
    category: "مشروع تجاري / مكتبي",
    location: "الرياض، طريق الملك سلمان",
    image: "/project-1.png",
  },
  {
    title: "ميدان الثغر",
    category: "مشروع تجاري",
    location: "الرياض، الطريق الدائري الشمالي",
    image: "/project-2.png",
  },
  {
    title: "فلل سكنية خاصة",
    category: "مشروع سكني فاخر",
    location: "الرياض",
    image: "/project-3.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-white relative">
      <div className="container mx-auto px-6">
        
        <div className="profile-title-block flex flex-col md:flex-row md:items-end justify-between border-none">
          <div className="border-right-custom pl-4 border-r-[6px] border-[var(--secondary)] pr-6">
            <h2>سجل الأعمال</h2>
            <p>مشاريع أنجزت بمعايير استثنائية</p>
          </div>
          <button className="btn-outline mt-6 md:mt-0">
            تحميل ملف المشاريع (PDF)
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {PROJECTS.map((project, index) => (
            <div key={index} className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--accent)] transition-colors">
              <div className="relative h-[250px] w-full overflow-hidden mb-4 border border-[var(--border-subtle)]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              
              <div className="bg-white p-4 border border-[var(--border-subtle)]">
                <div className="text-[var(--secondary)] text-sm font-bold mb-2">
                  {project.category}
                </div>
                <h3 className="text-xl font-bold text-[var(--accent)] mb-2">
                  {project.title}
                </h3>
                <p className="text-[var(--text-main)] font-medium text-sm">
                  الموقع: {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
