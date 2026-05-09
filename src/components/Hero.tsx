"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="w-full bg-[var(--bg-surface)] pb-16">
      <div className="container mx-auto px-6 pt-12">
        <div className="grid lg:grid-cols-2 gap-0 border border-[var(--border-subtle)] bg-white shadow-sm overflow-hidden">
          
          {/* Text Block - Strict Profile Template Style */}
          <div className="p-10 lg:p-16 flex flex-col justify-center border-l border-[var(--border-subtle)]">
            <div className="mb-4 inline-flex px-4 py-1 bg-[var(--accent)] text-white text-sm font-bold w-max">
              تأسست عام 2009
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-black text-[var(--accent-dark)] leading-tight mb-6">
              حلول مقاولات <br />
              <span className="text-[var(--secondary)]">متكاملة ومستدامة.</span>
            </h1>
            
            <p className="text-[var(--text-main)] text-lg mb-10 leading-relaxed font-medium">
              نحن في سيف العمارة للمقاولات نقدم خدمات البناء والتشييد بمعايير هندسية صارمة وجودة عالية للمشاريع السكنية، التجارية، والحكومية في المملكة العربية السعودية.
            </p>
            
            <div className="flex gap-4">
              <button className="btn-primary">
                تواصل معنا
              </button>
              <button className="btn-outline">
                معرض الأعمال
              </button>
            </div>
          </div>

          {/* Image Block */}
          <div className="relative h-[400px] lg:h-auto min-h-[500px] w-full">
            <Image
              src="/corporate_hero.png"
              alt="مشاريع سيف العمارة"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Color Overlay Block */}
            <div className="absolute bottom-0 left-0 w-full p-6 bg-[var(--accent)]/90 backdrop-blur-sm text-white border-t-4 border-[var(--secondary)]">
              <div className="font-bold text-xl mb-1">الدرجة الرابعة</div>
              <div className="text-sm">في تصنيف المقاولين بالسعودية</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
