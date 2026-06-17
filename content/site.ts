/**
 * IMDAD — single source of truth for all editable copy & data.
 * Everything bilingual lives here. To re-word the site, edit only this file.
 *
 * `Bi` = a bilingual string: { en, ar }.
 */

export type Bi = { en: string; ar: string };

export const brand = {
  name: 'IMDAD',
  nameAr: 'إمداد',
  tagline: { en: 'Petroleum Derivatives', ar: 'للمشتقات النفطية' } as Bi,
  email: 'info@imdad.ae',
  phone: '+971 4 000 0000',
  phoneHref: '+97140000000',
  location: { en: 'Dubai, United Arab Emirates', ar: 'دبي، الإمارات العربية المتحدة' } as Bi,
};

export const nav: { id: string; label: Bi }[] = [
  { id: 'hero', label: { en: 'Home', ar: 'الرئيسية' } },
  { id: 'flow', label: { en: 'The Flow', ar: 'المسار' } },
  { id: 'products', label: { en: 'Products', ar: 'المنتجات' } },
  { id: 'capabilities', label: { en: 'Capabilities', ar: 'القدرات' } },
  { id: 'reach', label: { en: 'Reach', ar: 'التغطية' } },
  { id: 'about', label: { en: 'About', ar: 'من نحن' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
];

export const hero = {
  eyebrow: { en: 'Petroleum derivatives — supplied with precision', ar: 'مشتقات نفطية — تُورَّد بدقة' } as Bi,
  // wordmark resolves out of the gold pool; kept here for the reveal + alt text
  headline: { en: 'Liquid gold,', ar: 'ذهبٌ سائل،' } as Bi,
  headline2: { en: 'delivered on time.', ar: 'يُسلَّم في موعده.' } as Bi,
  sub: {
    en: 'From the Gulf to the world, IMDAD sources, stores and moves refined petroleum products with the discipline of a house that trades in trust.',
    ar: 'من الخليج إلى العالم، تقوم إمداد بتوريد وتخزين ونقل المنتجات النفطية المكررة بانضباطٍ يليق ببيتٍ تجارته الثقة.',
  } as Bi,
  ctaPrimary: { en: 'Request a quote', ar: 'اطلب عرض سعر' } as Bi,
  ctaSecondary: { en: 'Explore the flow', ar: 'اكتشف المسار' } as Bi,
  scroll: { en: 'Scroll', ar: 'مرّر' } as Bi,
};

export const flow = {
  eyebrow: { en: 'Crude → refined → delivered', ar: 'خام ← مكرر ← مُسلَّم' } as Bi,
  title: { en: 'One continuous flow', ar: 'مسارٌ واحد متصل' } as Bi,
  intro: {
    en: 'Every barrel we handle travels the same disciplined path — sourced responsibly, stored to spec, moved by a fleet that never sleeps.',
    ar: 'كل برميل نتعامل معه يسلك المسار المنضبط ذاته — يُورَّد بمسؤولية، ويُخزَّن وفق المواصفات، ويُنقل بأسطولٍ لا ينام.',
  } as Bi,
  stages: [
    {
      n: '01',
      title: { en: 'Sourcing', ar: 'التوريد' } as Bi,
      body: { en: 'Competitive contracts with vetted refineries and traders across the Gulf.', ar: 'عقود تنافسية مع مصافٍ وتجار موثوقين في أنحاء الخليج.' } as Bi,
    },
    {
      n: '02',
      title: { en: 'Storage', ar: 'التخزين' } as Bi,
      body: { en: 'Secure, compliant terminal capacity with full quality custody.', ar: 'سعات تخزينية آمنة ومطابقة مع عهدة جودة كاملة.' } as Bi,
    },
    {
      n: '03',
      title: { en: 'Logistics', ar: 'الخدمات اللوجستية' } as Bi,
      body: { en: 'Road, marine and cross-border movement, dispatched around the clock.', ar: 'نقل برّي وبحري وعابر للحدود، يُرسَل على مدار الساعة.' } as Bi,
    },
    {
      n: '04',
      title: { en: 'Delivery', ar: 'التسليم' } as Bi,
      body: { en: 'On-spec product at the agreed time — every single time.', ar: 'منتج مطابق للمواصفات في الوقت المتفق عليه — في كل مرة.' } as Bi,
    },
  ],
};

export const products = {
  eyebrow: { en: 'Our products', ar: 'منتجاتنا' } as Bi,
  title: { en: 'A full slate of refined derivatives', ar: 'سلسلة متكاملة من المشتقات المكررة' } as Bi,
  items: [
    {
      key: 'gasoil',
      name: { en: 'Automotive Gasoil', ar: 'زيت الغاز (الديزل)' } as Bi,
      desc: { en: 'High-grade diesel for transport and industry.', ar: 'ديزل عالي الجودة للنقل والصناعة.' } as Bi,
      spec: { en: '10–500 ppm sulphur', ar: 'كبريت ١٠–٥٠٠ جزء بالمليون' } as Bi,
    },
    {
      key: 'gasoline',
      name: { en: 'Gasoline', ar: 'البنزين' } as Bi,
      desc: { en: 'Refined mogas blends to specification.', ar: 'خلطات بنزين مكررة وفق المواصفات.' } as Bi,
      spec: { en: 'RON 91 / 95 / 98', ar: 'أوكتان ٩١ / ٩٥ / ٩٨' } as Bi,
    },
    {
      key: 'fueloil',
      name: { en: 'Fuel Oil', ar: 'زيت الوقود' } as Bi,
      desc: { en: 'HFO and marine fuels for heavy use.', ar: 'زيت وقود ثقيل ووقود بحري للاستخدامات الثقيلة.' } as Bi,
      spec: { en: '180 / 380 CST', ar: '١٨٠ / ٣٨٠ سنتيستوك' } as Bi,
    },
    {
      key: 'baseoils',
      name: { en: 'Base Oils', ar: 'الزيوت الأساسية' } as Bi,
      desc: { en: 'Group I–III base stocks for blending.', ar: 'زيوت أساسية من الفئات I–III لأغراض المزج.' } as Bi,
      spec: { en: 'SN 150 – SN 500', ar: 'SN ١٥٠ – SN ٥٠٠' } as Bi,
    },
    {
      key: 'lubricants',
      name: { en: 'Lubricants', ar: 'زيوت التشحيم' } as Bi,
      desc: { en: 'Engine and industrial lubricant range.', ar: 'مجموعة من زيوت تشحيم المحركات والصناعة.' } as Bi,
      spec: { en: 'API SP / ACEA', ar: 'API SP / ACEA' } as Bi,
    },
    {
      key: 'bitumen',
      name: { en: 'Bitumen', ar: 'البيتومين' } as Bi,
      desc: { en: 'Penetration-grade bitumen for paving.', ar: 'بيتومين بدرجة اختراق لأعمال الرصف.' } as Bi,
      spec: { en: '60/70 · 80/100', ar: '٦٠/٧٠ · ٨٠/١٠٠' } as Bi,
    },
  ],
};

export const capabilities = {
  eyebrow: { en: 'By the numbers', ar: 'بالأرقام' } as Bi,
  title: { en: 'Scale you can plan around', ar: 'حجمٌ يمكنك التخطيط بالاعتماد عليه' } as Bi,
  stats: [
    {
      // value is parsed for the count-up; prefix/suffix wrap it
      prefix: '',
      value: 1.2,
      decimals: 1,
      suffix: 'M',
      unit: { en: 'MT supplied / year', ar: 'طن متري سنوياً' } as Bi,
    },
    {
      prefix: '',
      value: 24,
      decimals: 0,
      suffix: '/7',
      unit: { en: 'Dispatch & logistics', ar: 'إرسال وخدمات لوجستية' } as Bi,
    },
    {
      prefix: '',
      value: 15,
      decimals: 0,
      suffix: '+',
      unit: { en: 'Regional partners', ar: 'شريكاً إقليمياً' } as Bi,
    },
    {
      prefix: 'ISO ',
      value: 9001,
      decimals: 0,
      suffix: '',
      grouping: false,
      unit: { en: 'Quality certified', ar: 'معتمدة الجودة' } as Bi,
    },
  ],
};

export const reach = {
  eyebrow: { en: 'Regional reach', ar: 'التغطية الإقليمية' } as Bi,
  title: { en: 'Rooted in Dubai, moving the Gulf', ar: 'انطلاقاً من دبي، نُحرّك الخليج' } as Bi,
  intro: {
    en: 'A Dubai base with cross-border distribution lanes radiating across the region and beyond.',
    ar: 'قاعدة في دبي مع مسارات توزيع عابرة للحدود تمتد عبر المنطقة وخارجها.',
  } as Bi,
  hub: { en: 'Dubai', ar: 'دبي' } as Bi,
  // destinations as relative coords (0–100) on the map canvas, with a label
  nodes: [
    { x: 36, y: 30, label: { en: 'Iraq', ar: 'العراق' } as Bi },
    { x: 30, y: 46, label: { en: 'Saudi Arabia', ar: 'السعودية' } as Bi },
    { x: 60, y: 26, label: { en: 'Iran', ar: 'إيران' } as Bi },
    { x: 70, y: 40, label: { en: 'Oman', ar: 'عُمان' } as Bi },
    { x: 24, y: 22, label: { en: 'Jordan', ar: 'الأردن' } as Bi },
    { x: 18, y: 58, label: { en: 'East Africa', ar: 'شرق أفريقيا' } as Bi },
  ],
};

export const about = {
  eyebrow: { en: 'Why IMDAD', ar: 'لماذا إمداد' } as Bi,
  title: { en: 'A supply partner you can plan around', ar: 'شريك إمداد يمكنك التخطيط بالاعتماد عليه' } as Bi,
  body: {
    en: 'From sourcing to the final delivery, we hold a single standard: products that meet spec, delivered when we say they will. That reliability is what lets our partners run without ever second-guessing their supply.',
    ar: 'من التوريد حتى التسليم النهائي، نلتزم بمعيار واحد: منتجات مطابقة للمواصفات، تُسلَّم في موعدها. هذه الموثوقية هي ما يتيح لشركائنا العمل دون أدنى قلقٍ بشأن إمداداتهم.',
  } as Bi,
  points: [
    {
      title: { en: 'On-time, every time', ar: 'التزام دائم بالمواعيد' } as Bi,
      body: { en: 'Dispatch and tracking around the clock.', ar: 'إرسال وتتبع على مدار الساعة.' } as Bi,
    },
    {
      title: { en: 'Certified quality', ar: 'جودة معتمدة' } as Bi,
      body: { en: 'Every batch lab-tested before it ships.', ar: 'كل دفعة تُختبر مخبرياً قبل الشحن.' } as Bi,
    },
    {
      title: { en: 'Regional reach', ar: 'حضور إقليمي' } as Bi,
      body: { en: 'A UAE base with cross-border distribution.', ar: 'قاعدة في الإمارات وتوزيع عابر للحدود.' } as Bi,
    },
  ],
};

export const cta = {
  eyebrow: { en: 'Let’s talk volumes', ar: 'لنتحدث عن الكميات' } as Bi,
  title: { en: 'Request a quote', ar: 'اطلب عرض سعر' } as Bi,
  body: {
    en: 'Tell us your product, grade and volume — we’ll come back with a tailored quote, fast.',
    ar: 'أخبرنا بالمنتج والدرجة والكمية — وسنوافيك بعرض سعر مخصص، وبسرعة.',
  } as Bi,
  button: { en: 'Get in touch', ar: 'تواصل معنا' } as Bi,
};

export const footer = {
  blurb: {
    en: 'Petroleum derivatives supply, storage and distribution. Dubai, United Arab Emirates.',
    ar: 'توريد وتخزين وتوزيع المشتقات النفطية. دبي، الإمارات العربية المتحدة.',
  } as Bi,
  columns: [
    {
      title: { en: 'Company', ar: 'الشركة' } as Bi,
      links: [
        { id: 'about', label: { en: 'About', ar: 'من نحن' } as Bi },
        { id: 'products', label: { en: 'Products', ar: 'المنتجات' } as Bi },
        { id: 'flow', label: { en: 'The Flow', ar: 'المسار' } as Bi },
        { id: 'reach', label: { en: 'Reach', ar: 'التغطية' } as Bi },
      ],
    },
  ],
  rights: { en: '© 2026 IMDAD. All rights reserved.', ar: 'جميع الحقوق محفوظة © 2026 إمداد.' } as Bi,
};

export const meta = {
  title: 'IMDAD — Petroleum Derivatives Supply | Dubai',
  description:
    'IMDAD (إمداد) sources, stores and distributes refined petroleum products across the Gulf and beyond — built on integrity, on-time delivery and uncompromising quality.',
  url: 'https://imdad.ae',
  ogAlt: 'A single drop of molten gold — the IMDAD mark.',
};
