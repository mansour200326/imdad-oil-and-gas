'use client';

import { useI18n } from '@/lib/i18n';
import { products } from '@/content/site';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { ProductIcon } from '@/components/ProductIcon';

export function Products() {
  const { t } = useI18n();

  return (
    <section id="products" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={products.eyebrow} title={products.title} />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.items.map((item, i) => (
            <Reveal key={item.key} delay={(i % 3) * 100}>
              <article
                tabIndex={0}
                className="sheen group relative h-full overflow-hidden rounded-2xl border border-gold/12 bg-panel/50 p-7 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-gold/40 hover:bg-panel"
                data-cursor="hot"
              >
                <div className="mb-8 flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors duration-500 group-hover:border-gold/60 group-hover:text-gold-light">
                    <ProductIcon name={item.key} />
                  </span>
                  <span className="font-body text-xs uppercase tracking-widest text-gold/50">
                    {t(item.spec)}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-cream transition-colors duration-500 group-hover:text-gold-light">
                  {t(item.name)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/55">{t(item.desc)}</p>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
