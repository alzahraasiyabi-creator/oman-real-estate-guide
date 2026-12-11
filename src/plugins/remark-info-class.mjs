// يطبّق «التصنيف الخماسي للمحتوى» (التصور §10) تقنيًا:
// كل فقرة معلومة تُكتب داخل كتلة من الأنواع الخمسة، ويفشل بناء الموقع إذا نقصت حقولها الإلزامية.
//
// :::official{source="..." period="..." url="..."}      بيانات ومعلومات رسمية
// :::market{sample="..." confidence="مرتفع|متوسط|منخفض" period="..."}   بيانات مجمعة من السوق
// :::analysis{basis="..."}                              تحليل واستنتاج
// :::forecast{assumption="..." horizon="..."}           توقع
// :::opinion{author="..."}                              رأي
import { visit } from 'unist-util-visit';

export const CATS = {
  official: { label: 'بيانات رسمية', required: ['source', 'period'] },
  market: { label: 'بيانات المنصة', required: ['sample', 'confidence', 'period'] },
  analysis: { label: 'تحليل', required: ['basis'] },
  forecast: { label: 'توقع', required: ['assumption', 'horizon'] },
  opinion: { label: 'رأي', required: ['author'] },
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export default function remarkInfoClass() {
  return (tree, file) => {
    visit(tree, (node) => {
      if (node.type !== 'containerDirective' && node.type !== 'leafDirective' && node.type !== 'textDirective') return;
      const cat = CATS[node.name];
      if (!cat) {
        if (node.type === 'containerDirective') throw new Error(`[التوثيق] نوع معلومة غير معروف «${node.name}» في ${file.path}`);
        return; // نص عادي فيه نقطتان
      }
      const a = node.attributes || {};
      const missing = cat.required.filter((k) => !a[k] || !String(a[k]).trim());
      if (missing.length) {
        throw new Error(`[التوثيق] كتلة «${cat.label}» في ${file.path} ينقصها: ${missing.join('، ')}. لا تُقبل معلومة دون حقولها الإلزامية (التصور §10).`);
      }
      let meta = '';
      if (node.name === 'official') meta = `المصدر: ${a.url ? `<a href="${esc(a.url)}" rel="noopener">${esc(a.source)}</a>` : esc(a.source)} · الفترة: ${esc(a.period)}`;
      if (node.name === 'market') meta = `بيانات المنصة: عينة ${esc(a.sample)} · ثقة ${esc(a.confidence)} · الفترة: ${esc(a.period)} · <a href="/about/#methodology">المنهجية</a>`;
      if (node.name === 'analysis') meta = `أساس التحليل: ${esc(a.basis)}`;
      if (node.name === 'forecast') meta = `توقع: يفترض ${esc(a.assumption)} · حتى ${esc(a.horizon)}`;
      if (node.name === 'opinion') meta = `رأي: ${esc(a.author)} · لا يمثل موقف الدليل`;
      const data = node.data || (node.data = {});
      data.hName = 'div';
      data.hProperties = { className: ['para', `c-${node.name}`], 'data-cat': node.name };
      node.children = [
        { type: 'html', value: `<span class="tag ${node.name}">${cat.label}</span>` },
        ...node.children,
        { type: 'html', value: `<p class="src">${meta}</p>` },
      ];
    });
  };
}
