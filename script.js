/* ============================================
   Al-Masria International — Main Script
   ============================================ */

/* --- Company & contact config (single source of truth) --- */
const COMPANY = {
  email: 'info@almasria-int.com',
  fixedPricePerSqm: 200,
  phones: [
    { display: '01131507618', tel: '01131507618', whatsapp: '201131507618' },
    { display: '01038191125', tel: '01038191125', whatsapp: '201038191125' }
  ],
  factory: {
    ar: 'طنطا – طريق بسيون – كفر الشيخ',
    en: 'Tanta – Basyoun Road – Kafr El-Sheikh'
  },
  branches: {
    ar: [
      'القاهرة الجديدة',
      '6 أكتوبر',
      'الإسكندرية',
      'المنصورة',
      'الشرقية',
      'دمياط الجديدة',
      'السويس',
      'جميع أنحاء الجمهورية'
    ],
    en: [
      'New Cairo',
      '6th of October',
      'Alexandria',
      'Mansoura',
      'Sharqia',
      'New Damietta',
      'Suez',
      'Nationwide across Egypt'
    ]
  }
};

/* --- Product catalog data --- */
const PRODUCTS_DATA = [
  {
    id: 'grafitto',
    accent: 'orange',
    name: { ar: 'دهان جرافيتو أكريليك', en: 'GRAFITTO ACRYLIC' },
    category: { ar: 'دهانات', en: 'Paints' },
    description: {
      ar: 'دهان جرافيتو ذو جودة عالية للاستخدام الداخلي والخارجي، مصنع من راتنجات الأكريليك وحبيبات الكوارتز الكروية، ويعطي سطحًا زخرفيًا مميزًا وصلبًا.',
      en: 'High-quality Grafitto paint for interior and exterior use, made from acrylic resins and spherical quartz granules, providing a distinctive decorative and solid surface.'
    },
    features: {
      ar: [
        'قابل للغسيل',
        'معدل استخدام عالي',
        'مقاوم للصدمات',
        'صديق للبيئة',
        'مقاوم للعوامل الجوية',
        'مقاوم للقلويات والفطريات والعفن والبكتيريا',
        'تغطية عالية',
        'قوة التصاق ممتازة',
        'لا يتشقق مع التمدد والانكماش'
      ],
      en: [
        'Washable',
        'High coverage rate',
        'Impact resistant',
        'Eco-friendly',
        'Weather resistant',
        'Resistant to alkalis, fungi, mold, and bacteria',
        'High coverage',
        'Excellent adhesion',
        'Does not crack with expansion and contraction'
      ]
    },
    usage: {
      ar: 'يستخدم على الأسطح الخرسانية والأسمنتية والأسطح المدهونة سابقًا بالزيت أو البلاستيك والأسطح الخشبية والجبسية والمصيص بعد معالجته والأسقف الداخلية والخارجية والواجهات والأماكن القريبة من المياه مثل الحدائق.',
      en: 'Used on concrete and cement surfaces, previously oil- or plastic-painted surfaces, wood and gypsum surfaces, treated plaster, interior and exterior ceilings, facades, and water-adjacent areas such as gardens.'
    },
    specs: {
      ar: [
        'اللون واللمعة: أبيض وملون حسب كارتة الألوان',
        'الكثافة الجافة: 1.7 كجم / لتر',
        'نسبة المواد الصلبة: 78% بالوزن',
        'معدل اللزوجة: 100 – 110 وحدة',
        'معدل الفرد النظري: 2 كجم / م² بسمك 3 – 3.5 مم',
        'زمن الجفاف: سطحي ساعة – كلي 3 ساعات',
        'إعادة الدهان: بعد 3 ساعات',
        'التخفيف: 5% – 10% ماء نظيف حسب الحاجة'
      ],
      en: [
        'Color & sheen: White and colored per color chart',
        'Dry density: 1.7 kg / liter',
        'Solids content: 78% by weight',
        'Viscosity: 100 – 110 units',
        'Theoretical spread rate: 2 kg / m² at 3 – 3.5 mm thickness',
        'Drying time: Surface 1 hour – Full 3 hours',
        'Repainting: After 3 hours',
        'Dilution: 5% – 10% clean water as needed'
      ]
    },
    application: {
      ar: [
        'تنظيف السطح جيدًا من الأتربة والشوائب والزيوت.',
        'يفضل استخدام وجه من السيلر لغلق المسام.',
        'التأكد من نظافة السطح قبل التطبيق.'
      ],
      en: [
        'Clean the surface thoroughly from dust, debris, and oils.',
        'A coat of sealer is recommended to close pores.',
        'Ensure the surface is clean before application.'
      ]
    }
  },
  {
    id: 'plaster',
    accent: 'olive',
    name: { ar: 'محارة جاهزة ملونة', en: 'Colored Ready Plaster' },
    category: { ar: 'مواد أسمنتية', en: 'Cement-based materials' },
    description: {
      ar: 'مونة جاهزة بيضاء وملونة ذات أساس أسمنتي، مخلوطة ميكانيكيًا بمعايير ثابتة ومختبرة، وتحتوي على مواد أولية وإضافات كيميائية تجعلها سهلة التحضير وعالية الجودة.',
      en: 'Ready white and colored mortar with a cement base, mechanically mixed to fixed and tested standards, containing raw materials and chemical additives for easy preparation and high quality.'
    },
    features: {
      ar: [
        'سهولة التنفيذ',
        'سرعة الإنجاز',
        'لا يحدث هالك أثناء التشغيل',
        'مقاومة للعوامل الجوية',
        'لا تحتاج أدوات متخصصة',
        'لا تحتاج عمالة متخصصة',
        'توفر في الجهد والوقت والمال',
        'مونة أسمنتية جاهزة بالكامل'
      ],
      en: [
        'Easy application',
        'Fast completion',
        'No waste during operation',
        'Weather resistant',
        'No specialized tools required',
        'No specialized labor required',
        'Saves effort, time, and money',
        'Fully ready cement mortar'
      ]
    },
    usage: {
      ar: 'تستخدم لتسوية الحوائط فوق الطوب والأسطح الخرسانية والواجهات.',
      en: 'Used for leveling walls over brick, concrete surfaces, and facades.'
    },
    specs: {
      ar: [
        'اللون: أبيض ومجموعة من الألوان المميزة',
        'مادة الربط: الأسمنت والبوليمرات',
        'معدل الفرد: تقريبًا 1.8 كجم / م² لكل 1 مم',
        'العبوة: 25 كجم',
        'التخزين: سنة مع مراعاة شروط التخزين'
      ],
      en: [
        'Color: White and a range of distinctive colors',
        'Binder: Cement and polymers',
        'Spread rate: Approx. 1.8 kg / m² per 1 mm',
        'Packaging: 25 kg',
        'Storage: 1 year with proper storage conditions'
      ]
    },
    application: {
      ar: [
        'تنظيف السطح جيدًا من الأتربة والشوائب.',
        'إضافة الماء النظيف للوصول للقوام المناسب.',
        'التقليب جيدًا حتى تمام التجانس.',
        'فردها باستخدام المالك أو البروة.',
        'يمكن تنفيذها بنفس أدوات المحارة التقليدية.',
        'تنظيف الأدوات بالماء بعد الانتهاء.'
      ],
      en: [
        'Clean the surface thoroughly from dust and debris.',
        'Add clean water to reach the proper consistency.',
        'Stir well until fully homogeneous.',
        'Spread using a trowel or float.',
        'Can be applied with traditional plastering tools.',
        'Clean tools with water after completion.'
      ]
    }
  }
];

/* --- Brand identity placeholders (replace with logo images when available) --- */
const BRANDS_DATA = [
  {
    id: 'legacy',
    variant: 'brand-card--legacy',
    lines: {
      ar: ['دهانات المصرية الدولية', 'EL MASRYIA INTERNATIONAL'],
      en: ['دهانات المصرية الدولية', 'EL MASRYIA INTERNATIONAL']
    },
    palette: { ar: 'أزرق + برتقالي', en: 'Blue + Orange' }
  },
  {
    id: 'current',
    variant: 'brand-card--current',
    lines: {
      ar: ['المصرية الدولية', 'للكيماويات والدهانات الحديثة', 'تميز بلا حدود'],
      en: ['المصرية الدولية', 'للكيماويات والدهانات الحديثة', 'تميز بلا حدود']
    },
    palette: { ar: 'أزرق + أخضر', en: 'Blue + Green' }
  },
  {
    id: 'acb',
    variant: 'brand-card--acb',
    lines: {
      ar: ['A.C.B AL-MASRIA INTERNATIONAL'],
      en: ['A.C.B AL-MASRIA INTERNATIONAL']
    },
    palette: { ar: 'أزرق + برتقالي', en: 'Blue + Orange' }
  }
];

const colorCatalog = [
  { code: 'AM-101', hex: '#F5F0E8', name: { ar: 'أبيض عاجي', en: 'Ivory White' } },
  { code: 'AM-102', hex: '#E8DDD0', name: { ar: 'كريمي فاتح', en: 'Light Cream' } },
  { code: 'AM-103', hex: '#D4C4A8', name: { ar: 'بيج رملي', en: 'Sandy Beige' } },
  { code: 'AM-104', hex: '#C4A882', name: { ar: 'بيج دافئ', en: 'Warm Beige' } },
  { code: 'AM-105', hex: '#B8A088', name: { ar: 'رملي', en: 'Sand' } },
  { code: 'AM-106', hex: '#D4B87A', name: { ar: 'ذهبي رملي', en: 'Golden Sand' } },
  { code: 'AM-107', hex: '#A89880', name: { ar: 'رمادي ترابي', en: 'Taupe' } },
  { code: 'AM-108', hex: '#8B7355', name: { ar: 'بني دافئ', en: 'Warm Brown' } },
  { code: 'AM-109', hex: '#6B5344', name: { ar: 'بني غامق', en: 'Dark Brown' } },
  { code: 'AM-110', hex: '#B87A5A', name: { ar: 'تراكوتا', en: 'Terracotta' } },
  { code: 'AM-111', hex: '#A67C5B', name: { ar: 'طيني', en: 'Clay' } },
  { code: 'AM-112', hex: '#9C8B7A', name: { ar: 'رمادي دافئ', en: 'Warm Gray' } },
  { code: 'AM-113', hex: '#6B8E4E', name: { ar: 'زيتوني', en: 'Olive' } },
  { code: 'AM-114', hex: '#C9B59A', name: { ar: 'كابتشينو', en: 'Cappuccino' } },
  { code: 'AM-115', hex: '#E5D5C0', name: { ar: 'عاجي فاتح', en: 'Light Ivory' } },
  { code: 'AM-116', hex: '#D9C4A0', name: { ar: 'قمحي', en: 'Wheat' } }
];

/* --- UI translations --- */
const translations = {
  ar: {
    companyNameShort: 'المصرية الدولية',
    companyNameFull: 'المصرية الدولية للكيماويات والدهانات الحديثة',
    slogan: 'تميز بلا حدود',
    pageTitle: 'المصرية الدولية | دهانات ومحارة جاهزة وكيماويات',
    metaDescription: 'المصرية الدولية للكيماويات والدهانات الحديثة — دهانات جرافيتو أكريليك، محارة جاهزة ملونة، ومواد تشطيب أسمنتية. تميز بلا حدود.',
    nav: {
      about: 'من نحن',
      products: 'المنتجات',
      colors: 'الألوان',
      calculator: 'الحاسبة',
      brands: 'العلامات',
      booking: 'طلب عرض',
      faq: 'الأسئلة',
      contact: 'تواصل'
    },
    hero: {
      subtitle: 'رواد في مجال الكيماويات والدهانات الحديثة — دهانات جرافيتو أكريليك، محارة جاهزة ملونة، ومواد تشطيب أسمنتية بجودة عالية.',
      btnProducts: 'عرض المنتجات',
      btnContact: 'تواصل معنا',
      statProducts: 'منتج رئيسي',
      statBranches: 'مناطق بيع',
      statQuality: 'معيار مصري',
      whatsappMsg: 'مرحباً، أتواصل معكم من المصرية الدولية للكيماويات والدهانات الحديثة. أرغب في الاستفسار عن منتجاتكم.'
    },
    about: {
      tag: 'من نحن',
      title: 'المصرية الدولية للكيماويات والدهانات الحديثة',
      desc: 'شركة متخصصة في الكيماويات والدهانات الحديثة ومواد التشطيب الأسمنتية.',
      businessLabel: 'مجال العمل',
      business: 'الكيماويات، الدهانات، الدهانات الحديثة، المحارة الجاهزة الملونة، ومواد التشطيب الأسمنتية.',
      qualityLabel: 'الجودة والاعتماد',
      quality: 'المنتجات مطابقة للمواصفات القياسية المصرية للدهانات رقم 5135 لسنة 2006. الشركة عضو في غرفة الصناعات الكيماوية ومركز البحوث.',
      factoryLabel: 'المصنع والإدارة',
      branchesLabel: 'فروع ومناطق البيع'
    },
    products: {
      tag: 'منتجاتنا',
      title: 'دهانات ومواد تشطيب عالية الجودة',
      desc: 'اكتشف منتجاتنا الرئيسية مع المواصفات الفنية وطرق التطبيق.',
      features: 'المميزات',
      usage: 'الاستخدام',
      specs: 'المواصفات الفنية',
      application: 'طريقة التطبيق',
      expand: 'عرض التفاصيل',
      collapse: 'إخفاء التفاصيل'
    },
    brands: {
      tag: 'هويتنا التجارية',
      title: 'علاماتنا التجارية',
      desc: 'هويات العلامة التجارية المعتمدة — يمكن استبدال النصوص بملفات الشعار لاحقاً.',
      palette: 'الألوان'
    },
    colors: {
      tag: 'كتالوج الألوان',
      title: 'اختر لون واجهتك',
      desc: 'انقر على أي لون لتحديده. يمكنك مشاركة اختيارك عند طلب عرض السعر.',
      selected: 'اللون المحدد:'
    },
    calculator: {
      tag: 'تقدير التكلفة',
      title: 'حاسبة تكلفة المحارة الجاهزة',
      desc: 'أدخل أبعاد الواجهة وعدد الأدوار للحصول على تقدير تقريبي للمساحة والتكلفة.',
      width: 'العرض (متر)',
      height: 'الارتفاع (متر)',
      floors: 'عدد الأدوار',
      calculate: 'احسب التكلفة',
      totalArea: 'إجمالي المساحة',
      costResult: 'السعر التقديري: {cost} جنيه',
      sqm: 'م²',
      egp: 'جنيه',
      whatsapp: 'أرسل التقدير عبر واتساب',
      whatsappPrefix: 'مرحباً، أرغب في تقدير تكلفة المحارة من المصرية الدولية:\n',
      companyLabel: 'الشركة',
      areaLabel: 'إجمالي المساحة',
      priceLabel: 'سعر المتر المربع',
      costLabel: 'السعر التقديري'
    },
    booking: {
      tag: 'اطلب عرض سعر',
      title: 'طلب عرض سعر أو معاينة',
      desc: 'املأ النموذج وسنتواصل معك لتأكيد طلبك.',
      name: 'الاسم الكامل',
      phone: 'رقم الهاتف',
      city: 'المدينة',
      propertyType: 'نوع العقار / المشروع',
      selectProperty: 'اختر النوع',
      villa: 'فيلا',
      apartment: 'شقة',
      building: 'عمارة',
      commercial: 'تجاري',
      area: 'المساحة التقريبية (م²)',
      date: 'التاريخ المفضل',
      image: 'صورة الواجهة (اختياري)',
      imageHint: 'اسحب الصورة أو انقر للاختيار',
      notes: 'ملاحظات إضافية',
      submit: 'إرسال عبر واتساب',
      whatsappTitle: 'طلب عرض سعر — المصرية الدولية',
      selectedColor: 'اللون المختار'
    },
    faq: {
      tag: 'أسئلة شائعة',
      title: 'كل ما تريد معرفته',
      desc: 'إجابات على أكثر الأسئلة شيوعاً حول منتجاتنا.',
      items: [
        {
          q: 'ما هي المصرية الدولية؟',
          a: 'شركة متخصصة في الكيماويات والدهانات الحديثة ومواد التشطيب الأسمنتية، وتقدم دهانات جرافيتو أكريليك ومحارة جاهزة ملونة بجودة عالية.'
        },
        {
          q: 'هل المنتجات مطابقة للمواصفات المصرية؟',
          a: 'نعم، المنتجات مطابقة للمواصفات القياسية المصرية للدهانات رقم 5135 لسنة 2006، والشركة عضو في غرفة الصناعات الكيماوية ومركز البحوث.'
        },
        {
          q: 'ما الفرق بين دهان الجرافيتو والمحارة الجاهزة؟',
          a: 'دهان الجرافيتو أكريليك يُستخدم للأسطح الداخلية والخارجية ويعطي سطحًا زخرفيًا صلبًا، بينما المحارة الجاهزة الملونة مونة أسمنتية لتسوية الحوائط والواجهات.'
        },
        {
          q: 'أين تتوفر منتجاتكم؟',
          a: 'تتوفر في القاهرة الجديدة، 6 أكتوبر، الإسكندرية، المنصورة، الشرقية، دمياط الجديدة، السويس، وجميع أنحاء الجمهورية.'
        },
        {
          q: 'كيف أطلب عرض سعر؟',
          a: 'يمكنك ملء نموذج طلب العرض أو التواصل معنا عبر واتساب أو الهاتف، وسنرد عليك في أقرب وقت.'
        },
        {
          q: 'ما مدة تخزين المحارة الجاهزة؟',
          a: 'يمكن تخزينها لمدة سنة مع مراعاة شروط التخزين المناسبة.'
        }
      ]
    },
    contact: {
      tag: 'تواصل معنا',
      title: 'نحن هنا لمساعدتك',
      desc: 'تواصل معنا عبر أي من القنوات التالية.',
      callUs: 'اتصل بنا',
      whatsappUs: 'واتساب',
      phone: 'الهاتف',
      whatsapp: 'واتساب',
      email: 'البريد الإلكتروني',
      factoryLabel: 'المصنع والإدارة',
      branchesLabel: 'مناطق البيع والتوزيع',
      btnQuote: 'اطلب عرض سعر',
      btnContactNow: 'تواصل معنا الآن',
      map: 'طنطا – طريق بسيون – كفر الشيخ',
      contactWhatsappMsg: 'مرحباً، أرغب في التواصل مع المصرية الدولية للكيماويات والدهانات الحديثة.',
      fabCall: 'اتصل',
      fabWhatsapp: 'واتساب'
    },
    footer: {
      copy: '© 2026 المصرية الدولية للكيماويات والدهانات الحديثة. جميع الحقوق محفوظة.'
    }
  },
  en: {
    companyNameShort: 'Al-Masria International',
    companyNameFull: 'Al-Masria International for Chemicals and Modern Paints',
    slogan: 'Excellence Without Limits',
    pageTitle: 'Al-Masria International | Paints, Plaster & Chemicals',
    metaDescription: 'Al-Masria International for Chemicals and Modern Paints — Grafitto acrylic paint, colored ready plaster, and cement finishing materials. Excellence Without Limits.',
    nav: {
      about: 'About',
      products: 'Products',
      colors: 'Colors',
      calculator: 'Calculator',
      brands: 'Brands',
      booking: 'Get Quote',
      faq: 'FAQ',
      contact: 'Contact'
    },
    hero: {
      subtitle: 'Leaders in chemicals and modern paints — Grafitto acrylic paint, colored ready plaster, and high-quality cement finishing materials.',
      btnProducts: 'View Products',
      btnContact: 'Contact Us',
      statProducts: 'Main Products',
      statBranches: 'Sales Areas',
      statQuality: 'Egyptian Standard',
      whatsappMsg: 'Hello, I am contacting Al-Masria International for Chemicals and Modern Paints. I would like to inquire about your products.'
    },
    about: {
      tag: 'About Us',
      title: 'Al-Masria International for Chemicals and Modern Paints',
      desc: 'A company specialized in chemicals, modern paints, and cement finishing materials.',
      businessLabel: 'Business Field',
      business: 'Chemicals, paints, modern paints, colored ready plaster, and cement-based finishing materials.',
      qualityLabel: 'Quality & Certification',
      quality: 'Products comply with Egyptian Standard Specifications for Paints No. 5135 of 2006. The company is a member of the Chemical Industries Chamber and the Research Center.',
      factoryLabel: 'Factory & Administration',
      branchesLabel: 'Branches & Sales Areas'
    },
    products: {
      tag: 'Our Products',
      title: 'High-Quality Paints & Finishing Materials',
      desc: 'Explore our main products with technical specifications and application methods.',
      features: 'Features',
      usage: 'Usage',
      specs: 'Technical Specifications',
      application: 'Application Method',
      expand: 'View Details',
      collapse: 'Hide Details'
    },
    brands: {
      tag: 'Brand Identity',
      title: 'Our Brand Identities',
      desc: 'Approved brand identities — text placeholders until logo files are added.',
      palette: 'Colors'
    },
    colors: {
      tag: 'Color Catalog',
      title: 'Choose Your Facade Color',
      desc: 'Click any color to select it. Share your choice when requesting a quote.',
      selected: 'Selected color:'
    },
    calculator: {
      tag: 'Cost Estimate',
      title: 'Ready Plaster Cost Calculator',
      desc: 'Enter facade dimensions and number of floors to get an approximate area and cost estimate.',
      width: 'Width (meters)',
      height: 'Height (meters)',
      floors: 'Number of Floors',
      calculate: 'Calculate Cost',
      totalArea: 'Total Area',
      costResult: 'Estimated cost: {cost} EGP',
      sqm: 'm²',
      egp: 'EGP',
      whatsapp: 'Send Estimate via WhatsApp',
      whatsappPrefix: 'Hello, I would like a plaster cost estimate from Al-Masria International:\n',
      companyLabel: 'Company',
      areaLabel: 'Total Area',
      priceLabel: 'Price per m²',
      costLabel: 'Estimated Cost'
    },
    booking: {
      tag: 'Request a Quote',
      title: 'Request a Quote or Inspection',
      desc: 'Fill out the form and we will contact you to confirm your request.',
      name: 'Full Name',
      phone: 'Phone Number',
      city: 'City',
      propertyType: 'Property / Project Type',
      selectProperty: 'Select type',
      villa: 'Villa',
      apartment: 'Apartment',
      building: 'Building',
      commercial: 'Commercial',
      area: 'Approximate Area (m²)',
      date: 'Preferred Date',
      image: 'Facade Image (optional)',
      imageHint: 'Drag image or click to select',
      notes: 'Additional Notes',
      submit: 'Send via WhatsApp',
      whatsappTitle: 'Quote Request — Al-Masria International',
      selectedColor: 'Selected Color'
    },
    faq: {
      tag: 'FAQ',
      title: 'Everything You Need to Know',
      desc: 'Answers to the most common questions about our products.',
      items: [
        {
          q: 'What is Al-Masria International?',
          a: 'A company specialized in chemicals, modern paints, and cement finishing materials, offering Grafitto acrylic paint and colored ready plaster of high quality.'
        },
        {
          q: 'Do products comply with Egyptian standards?',
          a: 'Yes, products comply with Egyptian Standard Specifications for Paints No. 5135 of 2006. The company is a member of the Chemical Industries Chamber and the Research Center.'
        },
        {
          q: 'What is the difference between Grafitto paint and ready plaster?',
          a: 'Grafitto acrylic paint is used for interior and exterior surfaces with a decorative solid finish, while colored ready plaster is a cement mortar for leveling walls and facades.'
        },
        {
          q: 'Where are your products available?',
          a: 'Available in New Cairo, 6th of October, Alexandria, Mansoura, Sharqia, New Damietta, Suez, and nationwide across Egypt.'
        },
        {
          q: 'How do I request a quote?',
          a: 'Fill out the quote request form or contact us via WhatsApp or phone, and we will respond as soon as possible.'
        },
        {
          q: 'What is the storage life of ready plaster?',
          a: 'It can be stored for one year with proper storage conditions.'
        }
      ]
    },
    contact: {
      tag: 'Contact Us',
      title: 'We Are Here to Help',
      desc: 'Reach us through any of the following channels.',
      callUs: 'Call Us',
      whatsappUs: 'WhatsApp',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      email: 'Email',
      factoryLabel: 'Factory & Administration',
      branchesLabel: 'Sales & Distribution Areas',
      btnQuote: 'Request a Quote',
      btnContactNow: 'Contact Us Now',
      map: 'Tanta – Basyoun Road – Kafr El-Sheikh',
      contactWhatsappMsg: 'Hello, I would like to contact Al-Masria International for Chemicals and Modern Paints.',
      fabCall: 'Call',
      fabWhatsapp: 'WhatsApp'
    },
    footer: {
      copy: '© 2026 Al-Masria International for Chemicals and Modern Paints. All rights reserved.'
    }
  }
};

/* ============================================
   State
   ============================================ */
let currentLang = localStorage.getItem('lang') || 'ar';
let currentTheme = localStorage.getItem('theme') || 'light';
let selectedColor = null;
let calcData = null;

/* ============================================
   DOM Ready
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLanguage();
  initMobileMenu();
  initHeaderScroll();
  renderAbout();
  renderProducts();
  renderBrands();
  renderColors();
  renderContactInfo();
  renderContactChannels();
  renderHeaderPhones();
  renderNavContact();
  renderFooterContacts();
  renderFloatingContactMenu();
  renderFAQ();
  initCalculator();
  initBookingForm();
  initFileUpload();
  initContactWhatsapp();
  initFloatingContact();
  setMinDate();
});

/* ============================================
   Theme
   ============================================ */
function initTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
}

function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
}

/* ============================================
   Language
   ============================================ */
function initLanguage() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  setLanguage(currentLang, false);
}

function setLanguage(lang, save = true) {
  currentLang = lang;
  const isRTL = lang === 'ar';

  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = getNestedValue(translations[lang], key);
    if (text) el.textContent = text;
  });

  renderAbout();
  renderProducts();
  renderBrands();
  renderColors();
  renderContactInfo();
  renderContactChannels();
  renderHeaderPhones();
  renderNavContact();
  renderFooterContacts();
  renderFloatingContactMenu();
  renderFAQ();
  updateSelectedColorDisplay();
  updateCalculatorDisplay();

  document.title = translations[lang].pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', translations[lang].metaDescription);

  if (save) localStorage.setItem('lang', lang);
}

function getNestedValue(obj, path) {
  return path.split('.').reduce((o, k) => (o ? o[k] : undefined), obj);
}

function t(key) {
  return getNestedValue(translations[currentLang], key) || key;
}

function companyName() {
  return translations[currentLang].companyNameFull;
}

/* ============================================
   Mobile Menu
   ============================================ */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ============================================
   About section
   ============================================ */
function renderAbout() {
  const grid = document.getElementById('aboutGrid');
  const a = translations[currentLang].about;
  const branches = COMPANY.branches[currentLang];

  grid.innerHTML = `
    <article class="about-card">
      <h3 class="about-card__label">${a.businessLabel}</h3>
      <p class="about-card__text">${a.business}</p>
    </article>
    <article class="about-card about-card--highlight">
      <h3 class="about-card__label">${a.qualityLabel}</h3>
      <p class="about-card__text">${a.quality}</p>
    </article>
    <article class="about-card">
      <h3 class="about-card__label">${a.factoryLabel}</h3>
      <p class="about-card__text">${COMPANY.factory[currentLang]}</p>
    </article>
    <article class="about-card about-card--wide">
      <h3 class="about-card__label">${a.branchesLabel}</h3>
      <ul class="about-branches">
        ${branches.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </article>
  `;
}

/* ============================================
   Products section — expandable cards
   ============================================ */
function renderProducts() {
  const list = document.getElementById('productsList');
  const labels = translations[currentLang].products;

  list.innerHTML = PRODUCTS_DATA.map((product, i) => `
    <article class="product-card product-card--${product.accent}" data-index="${i}">
      <button type="button" class="product-card__header" aria-expanded="false">
        <div class="product-card__intro">
          <span class="product-card__category">${product.category[currentLang]}</span>
          <h3 class="product-card__name">${product.name[currentLang]}</h3>
          <p class="product-card__desc">${product.description[currentLang]}</p>
        </div>
        <span class="product-card__toggle">
          <span class="product-card__toggle-text">${labels.expand}</span>
          <svg class="product-card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </span>
      </button>
      <div class="product-card__body">
        <div class="product-card__details">
          <div class="product-detail">
            <h4>${labels.features}</h4>
            <ul>${product.features[currentLang].map(f => `<li>${f}</li>`).join('')}</ul>
          </div>
          <div class="product-detail">
            <h4>${labels.usage}</h4>
            <p>${product.usage[currentLang]}</p>
          </div>
          <div class="product-detail">
            <h4>${labels.specs}</h4>
            <ul class="product-specs">${product.specs[currentLang].map(s => `<li>${s}</li>`).join('')}</ul>
          </div>
          <div class="product-detail">
            <h4>${labels.application}</h4>
            <ol>${product.application[currentLang].map(s => `<li>${s}</li>`).join('')}</ol>
          </div>
        </div>
      </div>
    </article>
  `).join('');

  list.querySelectorAll('.product-card__header').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const isOpen = card.classList.contains('open');
      const labelsNow = translations[currentLang].products;

      list.querySelectorAll('.product-card').forEach(c => {
        c.classList.remove('open');
        c.querySelector('.product-card__header').setAttribute('aria-expanded', 'false');
        c.querySelector('.product-card__toggle-text').textContent = labelsNow.expand;
      });

      if (!isOpen) {
        card.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.product-card__toggle-text').textContent = labelsNow.collapse;
      }
    });
  });
}

/* ============================================
   Brands section — text-based logo placeholders
   ============================================ */
function renderBrands() {
  const grid = document.getElementById('brandsGrid');
  const b = translations[currentLang].brands;

  grid.innerHTML = BRANDS_DATA.map(brand => `
    <article class="brand-card ${brand.variant}">
      <div class="brand-card__logo">
        ${brand.lines[currentLang].map(line => `<span class="brand-card__line">${line}</span>`).join('')}
      </div>
      <span class="brand-card__palette">${b.palette}: ${brand.palette[currentLang]}</span>
    </article>
  `).join('');
}

/* ============================================
   Color Catalog
   ============================================ */
function renderColors() {
  const grid = document.getElementById('colorsGrid');

  grid.innerHTML = colorCatalog.map((color, i) => {
    const name = color.name[currentLang];
    const isSelected = selectedColor && selectedColor.code === color.code;
    return `
      <button type="button" class="color-swatch${isSelected ? ' selected' : ''}"
              data-index="${i}" aria-label="${name} — ${color.code}">
        <div class="color-swatch__preview" style="background-color: ${color.hex}"></div>
        <div class="color-swatch__info">
          <span class="color-swatch__name">${name}</span>
          <span class="color-swatch__code">${color.code}</span>
        </div>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => selectColor(parseInt(swatch.dataset.index, 10)));
  });
}

function selectColor(index) {
  selectedColor = colorCatalog[index];
  document.querySelectorAll('.color-swatch').forEach((s, i) => {
    s.classList.toggle('selected', i === index);
  });
  updateSelectedColorDisplay();
}

function updateSelectedColorDisplay() {
  const container = document.getElementById('colorSelected');
  const nameEl = document.getElementById('selectedColorName');
  const codeEl = document.getElementById('selectedColorCode');

  if (selectedColor) {
    container.hidden = false;
    nameEl.textContent = selectedColor.name[currentLang];
    codeEl.textContent = selectedColor.code;
  } else {
    container.hidden = true;
  }
}

/* ============================================
   Contact info block
   ============================================ */
function renderContactInfo() {
  const container = document.getElementById('contactInfo');
  const c = translations[currentLang].contact;
  const branches = COMPANY.branches[currentLang];

  container.innerHTML = `
    <div class="contact-block">
      <h3 class="contact-block__title">${c.factoryLabel}</h3>
      <p class="contact-block__text">${COMPANY.factory[currentLang]}</p>
    </div>
    <div class="contact-block">
      <h3 class="contact-block__title">${c.branchesLabel}</h3>
      <ul class="contact-branches">
        ${branches.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>
  `;

  const mapEl = document.getElementById('contactMap');
  if (mapEl) mapEl.textContent = c.map;
}

/* ============================================
   Contact phones — shared helpers & renderers
   ============================================ */
const CONTACT_ICONS = {
  phone: `<svg class="contact-icon contact-icon--phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  whatsapp: `<svg class="contact-icon contact-icon--whatsapp" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>`
};

function phoneTelLink(phone, extraClass = '') {
  return `<a href="tel:${phone.tel}" class="contact-link contact-link--phone ${extraClass}">${CONTACT_ICONS.phone}<span class="contact-link__number">${phone.display}</span></a>`;
}

function phoneWhatsAppLink(phone, extraClass = '', message = '') {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `<a href="https://wa.me/${phone.whatsapp}${text}" class="contact-link contact-link--whatsapp ${extraClass}" target="_blank" rel="noopener noreferrer">${CONTACT_ICONS.whatsapp}<span class="contact-link__number">${phone.display}</span></a>`;
}

function renderContactChannels() {
  const container = document.getElementById('contactChannels');
  if (!container) return;
  const c = translations[currentLang].contact;

  container.innerHTML = `
    <div class="contact-channel contact-channel--call">
      <h3 class="contact-channel__title">${CONTACT_ICONS.phone}<span>${c.callUs}</span></h3>
      <div class="contact-channel__links">
        ${COMPANY.phones.map(p => phoneTelLink(p)).join('')}
      </div>
    </div>
    <div class="contact-channel contact-channel--whatsapp">
      <h3 class="contact-channel__title">${CONTACT_ICONS.whatsapp}<span>${c.whatsappUs}</span></h3>
      <div class="contact-channel__links">
        ${COMPANY.phones.map(p => phoneWhatsAppLink(p, '', t('contact.contactWhatsappMsg'))).join('')}
      </div>
    </div>
  `;
}

function renderHeaderPhones() {
  const container = document.getElementById('headerPhones');
  if (!container) return;
  container.innerHTML = COMPANY.phones.map(p => phoneTelLink(p, 'contact-link--compact')).join('');
}

function renderNavContact() {
  const container = document.getElementById('navContact');
  if (!container) return;
  const c = translations[currentLang].contact;

  container.innerHTML = `
    <p class="nav-contact__label">${c.callUs}</p>
    <div class="nav-contact__group">
      ${COMPANY.phones.map(p => phoneTelLink(p, 'contact-link--nav')).join('')}
    </div>
    <p class="nav-contact__label">${c.whatsappUs}</p>
    <div class="nav-contact__group">
      ${COMPANY.phones.map(p => phoneWhatsAppLink(p, 'contact-link--nav', t('contact.contactWhatsappMsg'))).join('')}
    </div>
  `;
}

function renderFooterContacts() {
  const container = document.getElementById('footerContacts');
  if (!container) return;
  const c = translations[currentLang].contact;

  container.innerHTML = `
    <div class="footer__phones">
      <span class="footer__phones-label">${c.callUs}</span>
      ${COMPANY.phones.map(p => phoneTelLink(p, 'contact-link--footer')).join('')}
    </div>
    <div class="footer__phones">
      <span class="footer__phones-label">${c.whatsappUs}</span>
      ${COMPANY.phones.map(p => phoneWhatsAppLink(p, 'contact-link--footer', t('contact.contactWhatsappMsg'))).join('')}
    </div>
  `;
}

function renderFloatingContactMenu() {
  const container = document.getElementById('contactFabItems');
  if (!container) return;
  const c = translations[currentLang].contact;
  const msg = encodeURIComponent(t('contact.contactWhatsappMsg'));

  container.innerHTML = COMPANY.phones.map(phone => `
    <a href="tel:${phone.tel}" class="contact-fab__item contact-fab__item--call">
      ${CONTACT_ICONS.phone}
      <span>${c.fabCall} ${phone.display}</span>
    </a>
    <a href="https://wa.me/${phone.whatsapp}?text=${msg}" class="contact-fab__item contact-fab__item--whatsapp" target="_blank" rel="noopener noreferrer">
      ${CONTACT_ICONS.whatsapp}
      <span>${c.fabWhatsapp} ${phone.display}</span>
    </a>
  `).join('');
}

function initFloatingContact() {
  const fab = document.getElementById('contactFab');
  const toggle = document.getElementById('contactFabToggle');
  const menu = document.getElementById('contactFabMenu');
  if (!fab || !toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = fab.classList.toggle('open');
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', open);
  });

  document.addEventListener('click', e => {
    if (!fab.contains(e.target) && fab.classList.contains('open')) {
      fab.classList.remove('open');
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ============================================
   Calculator
   ============================================ */
function initCalculator() {
  const form = document.getElementById('calculatorForm');
  const whatsappBtn = document.getElementById('calcWhatsapp');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const width = parseFloat(document.getElementById('calcWidth').value);
    const height = parseFloat(document.getElementById('calcHeight').value);
    const floors = parseInt(document.getElementById('calcFloors').value, 10);

    const totalArea = width * height * floors;
    const cost = totalArea * COMPANY.fixedPricePerSqm;

    calcData = { totalArea, cost };

    document.getElementById('resultArea').textContent = formatNumber(totalArea);
    document.getElementById('resultCostLine').textContent = formatCostResult(cost);
    whatsappBtn.disabled = false;
  });

  whatsappBtn.addEventListener('click', () => {
    if (!calcData) return;
    const c = translations[currentLang].calculator;
    const msg = `${c.whatsappPrefix}` +
      `${c.companyLabel}: ${companyName()}\n` +
      `${c.areaLabel}: ${formatNumber(calcData.totalArea)} ${c.sqm}\n` +
      `${c.priceLabel}: ${formatNumber(COMPANY.fixedPricePerSqm)} ${c.egp}\n` +
      `${c.costLabel}: ${formatNumber(calcData.cost)} ${c.egp}`;
    openWhatsApp(msg);
  });
}

function formatCostResult(cost) {
  const template = translations[currentLang].calculator.costResult;
  return template.replace('{cost}', formatNumber(cost));
}

function updateCalculatorDisplay() {
  if (!calcData) return;
  document.getElementById('resultArea').textContent = formatNumber(calcData.totalArea);
  document.getElementById('resultCostLine').textContent = formatCostResult(calcData.cost);
}

function formatNumber(num) {
  return num.toLocaleString(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
    maximumFractionDigits: 1
  });
}

/* ============================================
   Booking Form
   ============================================ */
function initBookingForm() {
  document.getElementById('bookingForm').addEventListener('submit', e => {
    e.preventDefault();

    const b = translations[currentLang].booking;
    const propertySelect = document.getElementById('bookProperty');
    const propertyText = propertySelect.options[propertySelect.selectedIndex].textContent;

    let msg = `*${b.whatsappTitle}*\n`;
    msg += `${translations[currentLang].calculator.companyLabel}: ${companyName()}\n\n`;
    msg += `${b.name}: ${document.getElementById('bookName').value}\n`;
    msg += `${b.phone}: ${document.getElementById('bookPhone').value}\n`;
    msg += `${b.city}: ${document.getElementById('bookCity').value}\n`;
    msg += `${b.propertyType}: ${propertyText}\n`;
    msg += `${b.area}: ${document.getElementById('bookArea').value} m²\n`;
    msg += `${b.date}: ${document.getElementById('bookDate').value}\n`;

    if (selectedColor) {
      msg += `${b.selectedColor}: ${selectedColor.name[currentLang]} (${selectedColor.code})\n`;
    }

    const notes = document.getElementById('bookNotes').value.trim();
    if (notes) msg += `${b.notes}: ${notes}\n`;

    const fileInput = document.getElementById('bookImage');
    if (fileInput.files.length > 0) {
      msg += `\n📷 ${b.image}: ${fileInput.files[0].name}`;
    }

    openWhatsApp(msg);
  });
}

function initFileUpload() {
  const input = document.getElementById('bookImage');
  const nameEl = document.getElementById('fileName');

  input.addEventListener('change', () => {
    nameEl.textContent = input.files.length > 0 ? input.files[0].name : '';
  });
}

function setMinDate() {
  const dateInput = document.getElementById('bookDate');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

/* ============================================
   FAQ
   ============================================ */
function renderFAQ() {
  const list = document.getElementById('faqList');
  const items = translations[currentLang].faq.items;

  list.innerHTML = items.map((item, i) => `
    <div class="faq-item" data-index="${i}">
      <button type="button" class="faq-question" aria-expanded="false">
        <span>${item.q}</span>
        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div class="faq-answer" role="region">
        <div class="faq-answer__inner">${item.a}</div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');

      list.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ============================================
   WhatsApp Helpers
   ============================================ */
function openWhatsApp(message, whatsappNumber) {
  const number = whatsappNumber || COMPANY.phones[0].whatsapp;
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function initContactWhatsapp() {
  const btn = document.getElementById('contactWhatsapp');
  if (btn) {
    btn.addEventListener('click', e => {
      e.preventDefault();
      openWhatsApp(t('contact.contactWhatsappMsg'));
    });
  }
}
