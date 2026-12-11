// إعدادات عامة للموقع. كل ما فيه قابل للتعديل من مكان واحد.
export const SITE = {
  name: 'الدليل العقاري العُماني',
  nameEn: 'Omani Real Estate Guide',
  tagline: 'مرجع معرفي مستقل · لا نعرض إعلانات عقارية',
  description:
    'مرجع معرفي مستقل للقطاع العقاري في سلطنة عُمان: إجراءات وقوانين ورسوم وبيانات وتحليلات، موثقة بمصدرها وتاريخها.',
  funder: 'المؤسسة الداعمة (يُستكمل اسمها)',
  contactEmail: 'corrections@example.om', // يُستبدل بعد حجز النطاق
  // ما دام الموقع قبل الإطلاق يظهر شريط «نسخة تجريبية» أعلى كل صفحة
  prelaunch: true,
  languages: [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'ur', label: 'اردو' },
  ],
};

// المحاور التسعة (التصور §03)
export const AXES = [
  { n: 1, slug: 'market', title: 'السوق والمؤشرات', desc: 'العرض والطلب، التداول، الأسعار، قراءة النشرات الإحصائية، المقارنة بين المحافظات.' },
  { n: 2, slug: 'ownership', title: 'التملك والتسجيل ونقل الملكية', desc: 'قانون السجل العقاري، إجراءات البيع والشراء، تملك غير العُمانيين والأماكن المحظورة، المجمعات السياحية المتكاملة، العقارات المشتركة.' },
  { n: 3, slug: 'leasing', title: 'التأجير', desc: 'عقود الإيجار وتوثيقها، حقوق المؤجر والمستأجر والتزاماتهما، التجديد والزيادة والإخلاء، النزاعات الإيجارية.' },
  { n: 4, slug: 'usufruct', title: 'الانتفاع والأراضي الحكومية', desc: 'حق الانتفاع وأنواعه، الأراضي الحكومية وفرص توفرها، طرق الحصول عليها، الاشتراطات والجهات المختصة.' },
  { n: 5, slug: 'finance', title: 'التمويل والتكاليف', desc: 'التمويل السكني والاستثماري، الرهن، الرسوم الرسمية، التكلفة الكاملة للصفقة، برامج الإسكان الحكومية.' },
  { n: 6, slug: 'investment', title: 'الاستثمار والصناديق العقارية', desc: 'أنواع الاستثمار، العوائد والمخاطر، صناديق الاستثمار والتطوير العقاري، الاستثمار الأجنبي.' },
  { n: 7, slug: 'development', title: 'التطوير والبناء والتخطيط', desc: 'مراحل التطوير، البيع على الخارطة وحسابات الضمان، استخدامات الأراضي، اشتراطات البناء، الاستدامة.' },
  { n: 8, slug: 'professions', title: 'المهن والخدمات والتقنية', desc: 'الوساطة والتراخيص، إدارة الأملاك والمرافق، التسويق العقاري وضوابط الإعلان عن المشاريع، التقنيات العقارية.' },
  { n: 9, slug: 'valuation', title: 'التقييم العقاري', desc: 'الفرق بين السعر والقيمة، طرق التقييم، العوامل المؤثرة في القيمة، دور المثمن، قراءة تقرير التقييم.' },
] as const;

// التصنيف الخماسي (التصور §10)
export const CATEGORIES = [
  { key: 'official', label: 'بيانات رسمية', def: 'صادرة عن جهة حكومية أو نص تشريعي، تُنقل كما هي مع المصدر والفترة، دون تعديل.', fmt: '«المصدر: … الفترة: …»' },
  { key: 'market', label: 'بيانات المنصة', def: 'تنتجها المنصة من مصادر سوقية، وتُرفق بالمنهجية وحجم العينة ودرجة الثقة.', fmt: '«بيانات المنصة: عينة … ثقة …»' },
  { key: 'analysis', label: 'تحليل', def: 'قراءة مبنية على بيانات من الفئتين 1 أو 2، يُذكر أساسها صراحة، ولا تُعرض على أنها حقيقة مؤكدة.', fmt: '«تحليل»' },
  { key: 'forecast', label: 'توقع', def: 'تقدير لما سيحدث، يُذكر افتراضه وأفقه الزمني، ولا يُصاغ بصيغة الجزم.', fmt: '«توقع: يفترض … حتى …»' },
  { key: 'opinion', label: 'رأي', def: 'وجهة نظر منسوبة إلى صاحبها بالاسم، ولا تمثل موقف المنصة.', fmt: '«رأي: …»' },
] as const;

export const STATUS = {
  draft: { label: 'مسودة · بانتظار اعتماد المؤسس', cls: 'st-draft' },
  review: { label: 'قيد المراجعة', cls: 'st-review' },
  approved: { label: 'معتمدة', cls: 'st-ok' },
  withdrawn: { label: 'مسحوبة', cls: 'st-out' },
} as const;

export const NEWS_TYPES = {
  news: 'خبر ومستجد',
  article: 'مقال توعوي',
  analysis: 'تحليل',
  'foreign-report': 'تقرير أجنبي: عرض ونقد',
  'deep-file': 'ملف معمق',
  'monthly-report': 'التقرير التحليلي الشهري',
} as const;

export const SOURCE_KIND = { official: 'رسمي', market: 'سوقي', secondary: 'ثانوي · يحتاج مطابقة' } as const;

export const REVIEW = { legal: 'مراجعة قانونية', valuation: 'مراجعة مثمن مرخص', statistical: 'مراجعة إحصائية', translation: 'مراجعة ترجمة' } as const;

export const PROJECT_STATUS = { announced: 'معلن', 'under-construction': 'قيد التنفيذ', completed: 'منجز' } as const;

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('ar-OM', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn', timeZone: 'Asia/Muscat' });

export const axisBySlug = (s: string) => AXES.find((a) => a.slug === s);
export const axisByN = (n: number) => AXES.find((a) => a.n === n)!;
