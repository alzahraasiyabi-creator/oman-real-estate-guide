// نموذج المحتوى: كل نوع محتوى له حقول توثيق إلزامية، ويفشل البناء إن نقص منها شيء.
// المرجع: التصور الاستراتيجي §05 (الملف الموحد) و§10 (المنهجية والسجلات) و§11 (الحوكمة).
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const date = z.coerce.date();

/** المصدر: لا يُقبل مصدر دون نوع وتاريخ وصول (التصور §10، سجل المصادر) */
const source = z.object({
  title: z.string().min(3),
  url: z.string().url().optional(),
  kind: z.enum(['official', 'market', 'secondary']), // رسمي · سوقي · ثانوي (يحتاج مطابقة)
  accessed: date,
});

/** حالة الاعتماد: لا يظهر «معتمد» إلا بقرار مسجل للمؤسس (التصور §09 و§11) */
const approval = z
  .object({
    status: z.enum(['draft', 'review', 'approved', 'withdrawn']),
    approvedBy: z.string().optional(),
    approvedOn: date.optional(),
    withdrawnReason: z.string().optional(),
  })
  .refine((a) => a.status !== 'approved' || (a.approvedBy && a.approvedOn), {
    message: 'الحالة «معتمد» تتطلب approvedBy وapprovedOn (اعتماد المؤسس)',
  })
  .refine((a) => a.status !== 'withdrawn' || a.withdrawnReason, {
    message: 'الصفحة المسحوبة تتطلب بيان سبب السحب (التصور §10)',
  });

const update = z.object({ date, note: z.string() });

/** تنبيه ظاهر أعلى الصفحة: تصحيح جوهري، أو تنبيه مؤقت، أو متابعة لائحة منتظرة */
const notice = z.object({
  kind: z.enum(['watch', 'correction', 'temporary']),
  text: z.string(),
  date: date.optional(),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    axis: z.number().int().min(1).max(9),
    summary: z.string().min(20), // «الجواب المختصر» في أول كل صفحة
    order: z.number().default(50),
    approval,
    lastReviewed: date,
    sources: z.array(source).min(1, 'كل صفحة دليل تحتاج مصدرًا واحدًا على الأقل'),
    updates: z.array(update).min(1),
    notices: z.array(notice).default([]),
    translation: z.enum(['machine', 'reviewed']).default('machine'),
    needsReview: z.array(z.enum(['legal', 'valuation', 'statistical', 'translation'])).default([]),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date, // محتوى المتابعة يظهر بتاريخ نشره ولا يُعدل إلا بتصحيح معلن (التصور §07)
    type: z.enum(['news', 'article', 'analysis', 'foreign-report', 'deep-file', 'monthly-report']),
    summary: z.string(),
    affects: z.array(z.string()).min(1, 'كل مادة متابعة ترتبط بصفحة مرجعية متأثرة (التصور §07)'),
    approval,
    sources: z.array(source).min(1),
  }),
});

const field = z.object({
  value: z.string(),
  sourceKind: z.string(),
  source: z.string(),
  updated: date,
});

const atlas = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/atlas' }),
  schema: z.object({
    level: z.enum(['governorate', 'wilayat', 'area', 'project']),
    nameAr: z.string(),
    nameEn: z.string(),
    parent: z.string().optional(),
    approval,
    lastReviewed: date,
    // حقول الملف الموحد (التصور §05) — الحقول نفسها لكل كيان
    fields: z.object({
      location: field,
      uses: field,
      services: field,
      infrastructure: field,
      indicators: field,
      developments: field,
    }),
    projects: z
      .array(
        z.object({
          name: z.string(),
          owner: z.string(),
          status: z.enum(['announced', 'under-construction', 'completed']),
          ownership: z.string().optional(),
          foreignEligible: z.boolean().optional(),
          source: z.string(),
          updated: date,
        }),
      )
      .default([]),
    missing: z.array(z.string()).default([]), // الحقول الناقصة تُعلن ولا تُخفى
    map: z.object({ x: z.number(), y: z.number(), w: z.number(), h: z.number() }).optional(),
  }),
});

const glossary = defineCollection({
  loader: file('./src/content/glossary.json'),
  schema: z.object({
    term: z.string(),
    en: z.string(),
    def: z.string(),
    axis: z.number().int().min(1).max(9),
    approval: z.enum(['draft', 'approved']).default('draft'),
  }),
});

const indicators = defineCollection({
  loader: file('./src/content/indicators.json'),
  schema: z.object({
    name: z.string(),
    unit: z.string(),
    base: z.string().optional(),
    source: z.string(),
    sourceUrl: z.string().url().optional(),
    points: z.array(
      z.object({
        period: z.string(),
        value: z.number().nullable(),
        yoy: z.number().nullable().optional(),
        status: z.enum(['verified', 'secondary', 'pending']), // مطابق للنشرة · منقول عن مصدر ثانوي · بانتظار الإدخال
        note: z.string().optional(),
      }),
    ),
  }),
});

const paths = defineCollection({
  loader: file('./src/content/paths.json'),
  schema: z.object({
    title: z.string(),
    audience: z.string(),
    summary: z.string(),
    icon: z.string(),
    steps: z.array(z.object({ title: z.string(), text: z.string(), link: z.string(), linkText: z.string() })).min(2),
  }),
});

const corrections = defineCollection({
  loader: file('./src/content/corrections.json'),
  schema: z.object({
    date,
    page: z.string(),
    severity: z.enum(['minor', 'material', 'withdrawal']),
    text: z.string(),
  }),
});

export const collections = { guides, news, atlas, glossary, indicators, paths, corrections };
