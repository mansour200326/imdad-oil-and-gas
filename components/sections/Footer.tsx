'use client';

import { useI18n } from '@/lib/i18n';
import { footer, brand, nav } from '@/content/site';
import { DropMark } from '@/components/DropMark';
import { LangToggle } from '@/components/LangToggle';
import { scrollToId } from '@/components/Providers';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="relative border-t border-gold/12 bg-ink py-16">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          {/* brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <DropMark size={22} />
              <span className="latin-lock text-xl font-semibold tracking-wide text-cream">
                {brand.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/50">{t(footer.blurb)}</p>
            <div className="mt-6">
              <LangToggle />
            </div>
          </div>

          {/* nav column */}
          {footer.columns.map((col) => (
            <div key={col.title.en}>
              <h4 className="eyebrow mb-5">{t(col.title)}</h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToId(link.id)}
                      className="text-sm text-cream/60 transition-colors hover:text-gold-light"
                    >
                      {t(link.label)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* contact + AR lockup */}
          <div className="md:hidden lg:block">
            <h4 className="eyebrow mb-5">{t(nav[6].label)}</h4>
            <ul className="flex flex-col gap-3 text-sm text-cream/60">
              <li>
                <a href={`tel:${brand.phoneHref}`} className="transition-colors hover:text-gold-light">
                  {brand.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="transition-colors hover:text-gold-light">
                  {brand.email}
                </a>
              </li>
              <li>{t(brand.location)}</li>
            </ul>
          </div>
        </div>

        {/* bilingual lockup band */}
        <div className="mt-14 flex flex-col items-center gap-3 border-t border-gold/10 pt-8 text-center">
          <div className="flex items-end gap-4">
            <span className="latin-lock text-2xl font-semibold tracking-[0.25em] text-gold/70">
              IMDAD
            </span>
            <span className="text-gold/30">·</span>
            <span className="font-display-ar text-3xl text-gold/70" lang="ar" dir="rtl">
              إمداد
            </span>
          </div>
          <span className="font-body-ar text-xs tracking-wide text-cream/40" lang="ar" dir="rtl">
            {brand.tagline.ar}
          </span>
        </div>

        <div className="mt-8 text-center text-xs text-cream/35">{t(footer.rights)}</div>
      </div>
    </footer>
  );
}
