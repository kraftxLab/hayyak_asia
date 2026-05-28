# -*- coding: utf-8 -*-
"""
تحويل التقرير من Markdown إلى Word Document
Convert Markdown Report to Word Document
"""

from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import os

def set_rtl_paragraph(paragraph):
    """Set paragraph to RTL (Right-to-Left) for Arabic text"""
    pPr = paragraph._p.get_or_add_pPr()
    bidi = OxmlElement('w:bidi')
    bidi.set(qn('w:val'), '1')
    pPr.append(bidi)
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT

def add_heading_rtl(doc, text, level=1):
    """Add RTL heading"""
    heading = doc.add_heading(text, level=level)
    set_rtl_paragraph(heading)
    return heading

def add_paragraph_rtl(doc, text, bold=False):
    """Add RTL paragraph"""
    para = doc.add_paragraph()
    run = para.add_run(text)
    if bold:
        run.bold = True
    set_rtl_paragraph(para)
    return para

def create_table_rtl(doc, data, header=True):
    """Create RTL table"""
    if not data:
        return None

    table = doc.add_table(rows=len(data), cols=len(data[0]))
    table.style = 'Table Grid'

    for i, row_data in enumerate(data):
        row = table.rows[i]
        for j, cell_text in enumerate(row_data):
            cell = row.cells[j]
            cell.text = str(cell_text)
            # Set RTL for cell
            for para in cell.paragraphs:
                set_rtl_paragraph(para)
            # Bold header row
            if header and i == 0:
                for para in cell.paragraphs:
                    for run in para.runs:
                        run.bold = True

    return table

def create_report():
    """Create the Doha 2030 Project Report"""

    doc = Document()

    # Set document RTL
    section = doc.sections[0]
    sectPr = section._sectPr
    bidi = OxmlElement('w:bidi')
    bidi.set(qn('w:val'), '1')
    sectPr.append(bidi)

    # ===== TITLE PAGE =====
    title = doc.add_heading('منصة الدوحة 2030 للألعاب الآسيوية', 0)
    set_rtl_paragraph(title)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER

    subtitle = doc.add_paragraph()
    run = subtitle.add_run('تقرير تقني للمشروع')
    run.font.size = Pt(18)
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER

    doc.add_paragraph()  # Spacer

    # ===== SECTION 1: INTRODUCTION =====
    add_heading_rtl(doc, '1. مقدمة', 1)

    intro_text = """تُعد دورة الألعاب الآسيوية 2030 في الدوحة، قطر، واحدة من أكبر الأحداث الرياضية في القارة الآسيوية. تستضيف الدورة الحادية والعشرون أكثر من 10,000 رياضي من 46 دولة آسيوية يتنافسون في 45 رياضة مختلفة عبر 8 ملاعب ومنشآت رياضية حديثة."""
    add_paragraph_rtl(doc, intro_text)

    add_heading_rtl(doc, '1.1 الحاجة للمشروع', 2)

    needs_text = """مع الأعداد الكبيرة المتوقعة من الزوار المحليين والدوليين، برزت الحاجة لمنصة رقمية موحدة تُمكّن المستخدمين من:"""
    add_paragraph_rtl(doc, needs_text)

    needs_list = [
        'استعراض الفعاليات الرياضية وجداولها الزمنية',
        'حجز التذاكر بسهولة',
        'معرفة معلومات الأماكن والملاعب',
        'التخطيط للتنقل بوسائل نقل صديقة للبيئة',
        'الوصول لخدمات الطوارئ عند الحاجة',
        'استكشاف ثقافات الدول الآسيوية المشاركة'
    ]
    for item in needs_list:
        p = doc.add_paragraph(style='List Bullet')
        p.add_run(item)
        set_rtl_paragraph(p)

    add_heading_rtl(doc, '1.2 أهداف المشروع', 2)

    goals = [
        ('تقديم تجربة مستخدم متميزة', 'واجهة سهلة الاستخدام تدعم اللغتين العربية والإنجليزية'),
        ('دعم إمكانية الوصول', 'الالتزام بمعايير WCAG 2.1 AA لذوي الاحتياجات الخاصة'),
        ('الاستدامة', 'تشجيع استخدام وسائل النقل الصديقة للبيئة'),
        ('الأمان والموثوقية', 'نظام طوارئ متكامل وأداء عالٍ')
    ]
    for i, (title, desc) in enumerate(goals, 1):
        p = doc.add_paragraph()
        p.add_run(f'{i}. {title}: ').bold = True
        p.add_run(desc)
        set_rtl_paragraph(p)

    # ===== SECTION 2: TERMINOLOGY =====
    add_heading_rtl(doc, '2. مصطلحات البحث', 1)
    add_heading_rtl(doc, '2.1 المصطلحات التقنية', 2)

    terms = [
        ('Next.js', 'إطار عمل (Framework) مبني على مكتبة React لتطوير تطبيقات الويب الحديثة. يوفر ميزات متقدمة مثل التصيير من جانب الخادم (Server-Side Rendering) والتوليد الثابت (Static Generation).'),
        ('TypeScript', 'لغة برمجة مطورة من JavaScript تضيف نظام أنواع (Type System) صارم يساعد في اكتشاف الأخطاء مبكراً وتحسين جودة الكود.'),
        ('Tailwind CSS', 'إطار عمل CSS يعتمد على نظام الفئات المساعدة (Utility-First) لبناء واجهات مستخدم حديثة وقابلة للتخصيص.'),
        ('i18n (Internationalization)', 'عملية تهيئة التطبيق لدعم لغات وثقافات متعددة، تشمل الترجمة وتغيير اتجاه النص ودعم التواريخ والأرقام المحلية.'),
        ('RTL (Right-to-Left)', 'دعم اللغات التي تُكتب من اليمين إلى اليسار مثل العربية والفارسية والعبرية.'),
        ('Zustand', 'مكتبة خفيفة لإدارة حالة التطبيق (State Management) في React، تتميز بالبساطة وسهولة الاستخدام.'),
        ('React Query', 'مكتبة لإدارة البيانات من الخادم (Server State)، توفر التخزين المؤقت (Caching) والتحديث التلقائي.'),
        ('SSR (Server-Side Rendering)', 'تقنية تصيير صفحات الويب على الخادم قبل إرسالها للمتصفح، مما يحسن أداء التحميل الأولي وتحسين محركات البحث (SEO).'),
        ('WCAG', 'إرشادات إمكانية الوصول لمحتوى الويب، وهي معايير دولية لجعل الويب متاحاً لذوي الاحتياجات الخاصة.'),
    ]

    for term, definition in terms:
        p = doc.add_paragraph()
        p.add_run(f'{term}: ').bold = True
        p.add_run(definition)
        set_rtl_paragraph(p)

    # ===== SECTION 3: KNOWLEDGE STRUCTURE =====
    add_heading_rtl(doc, '3. البنية المعرفية ومتطلبات التصميم الهندسي', 1)

    add_heading_rtl(doc, '3.1 المستخدم المستهدف من التصميم', 2)
    add_paragraph_rtl(doc, 'تم تصميم المنصة لخدمة فئات متنوعة من المستخدمين:')

    users_data = [
        ['الفئة', 'الاحتياجات الرئيسية'],
        ['زوار الألعاب المحليين', 'معلومات الفعاليات والأماكن والتذاكر باللغة العربية'],
        ['الزوار الدوليين', 'واجهة إنجليزية، معلومات ثقافية عن قطر والمنطقة'],
        ['العائلات', 'فعاليات مناسبة، مرافق خدمية، سهولة التنقل'],
        ['ذوو الاحتياجات الخاصة', 'إمكانية الوصول، معلومات المرافق المجهزة'],
        ['الإعلاميون والصحفيون', 'معلومات شاملة وسريعة عن الأحداث'],
        ['المشجعون الرياضيون', 'متابعة فرقهم المفضلة، حجز التذاكر'],
    ]
    create_table_rtl(doc, users_data)
    doc.add_paragraph()

    add_heading_rtl(doc, '3.2 المنتجات المشابهة', 2)

    competitors = [
        ('موقع أولمبياد طوكيو 2020', 'واجهة متعددة اللغات، نظام حجز تذاكر متطور. السلبيات: لم يكن يدعم العربية.'),
        ('موقع كأس العالم قطر 2022', 'دعم كامل للعربية، تكامل مع تطبيق الجوال. السلبيات: بعض مشاكل الأداء.'),
        ('تطبيقات الألعاب الآسيوية السابقة', 'معلومات رياضية شاملة. السلبيات: دعم محدود للغات.'),
    ]

    for name, desc in competitors:
        p = doc.add_paragraph()
        p.add_run(f'{name}: ').bold = True
        p.add_run(desc)
        set_rtl_paragraph(p)

    add_paragraph_rtl(doc, '')
    add_paragraph_rtl(doc, 'المميزات التنافسية لمنصة الدوحة 2030:', bold=True)

    advantages = [
        'دعم كامل للعربية مع RTL: تصميم أصيل يدعم اتجاه اللغة العربية',
        'نظام طوارئ متكامل: زر طوارئ عائم وصفحة مخصصة',
        'التركيز على الاستدامة: تتبع البصمة الكربونية، تشجيع النقل الصديق للبيئة',
        'استكشاف ثقافي: معرفة ثقافات 10+ دول آسيوية',
        'إمكانية الوصول: التزام بمعايير WCAG 2.1 AA',
    ]
    for i, adv in enumerate(advantages, 1):
        p = doc.add_paragraph()
        p.add_run(f'{i}. {adv}')
        set_rtl_paragraph(p)

    add_heading_rtl(doc, '3.3 متطلبات التصميم', 2)

    add_paragraph_rtl(doc, 'المتطلبات الوظيفية (Functional Requirements):', bold=True)

    func_reqs = [
        ['الرقم', 'المتطلب', 'الأولوية'],
        ['F1', 'عرض قائمة الفعاليات الرياضية مع إمكانية التصفية', 'عالية'],
        ['F2', 'عرض تفاصيل كل فعالية (الوقت، المكان، الفرق)', 'عالية'],
        ['F3', 'عرض معلومات الأماكن والملاعب', 'عالية'],
        ['F4', 'نظام حجز التذاكر وإدارة السلة', 'عالية'],
        ['F5', 'دعم اللغتين العربية والإنجليزية', 'عالية'],
        ['F6', 'معلومات وخيارات النقل', 'متوسطة'],
        ['F7', 'استكشاف ثقافات الدول المشاركة', 'متوسطة'],
        ['F8', 'نظام الإشعارات', 'متوسطة'],
        ['F9', 'صفحة الطوارئ وأرقام التواصل', 'عالية'],
        ['F10', 'معلومات الاستدامة والمبادرات الخضراء', 'منخفضة'],
    ]
    create_table_rtl(doc, func_reqs)
    doc.add_paragraph()

    add_paragraph_rtl(doc, 'المتطلبات غير الوظيفية (Non-Functional Requirements):', bold=True)

    nonfunc_reqs = [
        ['الرقم', 'المتطلب', 'المعيار'],
        ['NF1', 'الأداء: سرعة التحميل', 'أقل من 3 ثوانٍ'],
        ['NF2', 'الاستجابة: التصميم المتجاوب', 'دعم جميع أحجام الشاشات'],
        ['NF3', 'إمكانية الوصول', 'WCAG 2.1 AA'],
        ['NF4', 'الأمان', 'HTTPS، حماية البيانات'],
        ['NF5', 'التوافق', 'المتصفحات الحديثة'],
    ]
    create_table_rtl(doc, nonfunc_reqs)
    doc.add_paragraph()

    add_heading_rtl(doc, '3.4 الأدوات والتقنيات', 2)

    add_paragraph_rtl(doc, 'تقنيات الواجهة الأمامية (Frontend):', bold=True)

    frontend_tools = [
        ['الأداة', 'الإصدار', 'الغرض'],
        ['Next.js', '15.5.11', 'إطار العمل الرئيسي مع App Router'],
        ['React', '19.0.0', 'مكتبة واجهة المستخدم'],
        ['TypeScript', '5.7.0', 'السلامة النوعية والتحقق من الأخطاء'],
        ['Tailwind CSS', '3.4.17', 'تصميم الواجهة'],
        ['next-intl', '3.25.0', 'دعم تعدد اللغات والتوجيه'],
    ]
    create_table_rtl(doc, frontend_tools)
    doc.add_paragraph()

    add_paragraph_rtl(doc, 'إدارة الحالة والبيانات:', bold=True)

    state_tools = [
        ['الأداة', 'الإصدار', 'الغرض'],
        ['Zustand', '5.0.10', 'إدارة حالة التطبيق (سلة التسوق)'],
        ['TanStack React Query', '5.62.0', 'إدارة البيانات من الخادم'],
    ]
    create_table_rtl(doc, state_tools)
    doc.add_paragraph()

    # ===== SECTION 4: IMPLEMENTATION =====
    add_heading_rtl(doc, '4. رحلة تصميم وتنفيذ المشروع', 1)

    add_heading_rtl(doc, '4.1 الطريقة العلمية المتبعة', 2)

    methods = [
        ('Agile Development (التطوير الرشيق)', 'تكرارات (Sprints) قصيرة مدتها أسبوعين، مراجعة مستمرة مع أصحاب المصلحة، تسليم تدريجي للميزات.'),
        ('Mobile-First Design (التصميم للجوال أولاً)', 'تصميم الواجهة للشاشات الصغيرة ثم التوسع للشاشات الكبيرة، ضمان تجربة مستخدم ممتازة على الجوالات.'),
        ('Component-Based Architecture (البنية القائمة على المكونات)', 'تقسيم الواجهة إلى مكونات قابلة لإعادة الاستخدام، فصل الاهتمامات، سهولة الصيانة والتطوير.'),
    ]

    for name, desc in methods:
        p = doc.add_paragraph()
        p.add_run(f'{name}: ').bold = True
        p.add_run(desc)
        set_rtl_paragraph(p)

    add_heading_rtl(doc, '4.2 التصميم', 2)

    add_paragraph_rtl(doc, 'هيكل المشروع (Project Structure):', bold=True)

    structure = """apps/web/
├── app/[locale]/              # صفحات التطبيق مع دعم اللغات
├── components/                 # المكونات (11 مكون)
│   ├── ui/                    # مكونات واجهة المستخدم
│   ├── layout/                # مكونات التخطيط
│   └── features/              # مكونات الميزات
├── lib/                       # المكتبات والمساعدات
├── messages/                  # ملفات الترجمة (en.json, ar.json)
└── public/                    # الأصول الثابتة والصور"""

    code_para = doc.add_paragraph()
    code_run = code_para.add_run(structure)
    code_run.font.name = 'Courier New'
    code_run.font.size = Pt(9)

    add_paragraph_rtl(doc, '')
    add_paragraph_rtl(doc, 'نظام الألوان (Color System):', bold=True)

    colors = [
        ['اللون', 'الكود', 'الاستخدام'],
        ['العنابي (Qatar Maroon)', '#8D1B3D', 'اللون الرئيسي، الأزرار'],
        ['الذهبي (Royal Gold)', '#D4AF37', 'اللون الثانوي، التمييز'],
        ['الأخضر الزيتوني', '#8B9A46', 'من شعار السحابة'],
        ['الكريمي', '#F9F6F1', 'الخلفيات الفاتحة'],
        ['الأحمر', '#C4321D', 'شعار الشمس'],
    ]
    create_table_rtl(doc, colors)
    doc.add_paragraph()

    add_heading_rtl(doc, '4.3 مرحلة التنفيذ', 2)

    phases = [
        ('التصميم الأولي (Initial Design)', 'إعداد بيئة المشروع باستخدام Next.js 15 مع TypeScript، تكوين Tailwind CSS مع نظام الألوان المخصص، إعداد بنية الملفات والمجلدات.'),
        ('تطوير التصميم (Developmental Design)', 'بناء المكونات والصفحات الأساسية، إنشاء مكونات UI قابلة لإعادة الاستخدام، تنفيذ نظام سلة التسوق، تنفيذ الترجمات للعربية والإنجليزية.'),
        ('التصميم النهائي (Final Design)', 'تطبيق هوية الدوحة 2030 البصرية الجديدة، إضافة شعار السحابة الملونة وشعار الشمس، استبدال "حيّاك" بـ "DOHA 2030"، النشر على منصة Vercel.'),
    ]

    for name, desc in phases:
        p = doc.add_paragraph()
        p.add_run(f'{name}: ').bold = True
        p.add_run(desc)
        set_rtl_paragraph(p)

    # ===== SECTION 5: DATA ANALYSIS =====
    add_heading_rtl(doc, '5. عرض وتحليل البيانات وتفسير النتائج', 1)

    add_heading_rtl(doc, '5.1 إحصائيات المشروع', 2)

    add_paragraph_rtl(doc, 'إحصائيات الملفات والكود:', bold=True)

    file_stats = [
        ['المعيار', 'القيمة'],
        ['إجمالي الملفات المصدرية', '42+ ملف'],
        ['عدد الصفحات', '14 صفحة'],
        ['عدد مكونات UI', '7 مكونات'],
        ['عدد مكونات التخطيط', '3 مكونات'],
        ['اللغات المدعومة', '2 (العربية، الإنجليزية)'],
    ]
    create_table_rtl(doc, file_stats)
    doc.add_paragraph()

    add_paragraph_rtl(doc, 'إحصائيات المحتوى:', bold=True)

    content_stats = [
        ['المعيار', 'القيمة'],
        ['الفعاليات الرياضية', '16+ فعالية'],
        ['الرياضات المختلفة', '10 رياضات'],
        ['الأماكن والملاعب', '8 أماكن'],
        ['الدول المميزة', '10+ دول'],
        ['السعة الإجمالية للملاعب', '150,000+ مقعد'],
    ]
    create_table_rtl(doc, content_stats)
    doc.add_paragraph()

    add_heading_rtl(doc, '5.2 الصفحات الرئيسية ووظائفها', 2)

    pages = [
        ['الصفحة', 'المسار', 'الوظيفة'],
        ['الرئيسية', '/', 'عرض هوية الدوحة 2030 والتنقل السريع'],
        ['الفعاليات', '/events', 'استعراض وتصفية الأحداث الرياضية'],
        ['الأماكن', '/venues', 'قائمة الملاعب والمنشآت'],
        ['الثقافة', '/culture', 'استكشاف ثقافات الدول الآسيوية'],
        ['التذاكر', '/tickets', 'إدارة التذاكر المحجوزة'],
        ['النقل', '/transport', 'خيارات التنقل الصديقة للبيئة'],
        ['الطوارئ', '/emergency', 'أرقام الطوارئ والمساعدة'],
    ]
    create_table_rtl(doc, pages)
    doc.add_paragraph()

    add_heading_rtl(doc, '5.3 تحليل النتائج', 2)

    add_paragraph_rtl(doc, 'نقاط القوة:', bold=True)
    strengths = [
        'دعم كامل للعربية: تصميم RTL أصيل مع ترجمة شاملة',
        'تجربة مستخدم متميزة: واجهة حديثة ومتجاوبة',
        'الأداء: استخدام SSR و Static Generation لسرعة التحميل',
        'إمكانية الوصول: التزام بمعايير WCAG 2.1 AA',
        'قابلية الصيانة: كود منظم ومكونات قابلة لإعادة الاستخدام',
    ]
    for i, s in enumerate(strengths, 1):
        p = doc.add_paragraph()
        p.add_run(f'{i}. {s}')
        set_rtl_paragraph(p)

    add_paragraph_rtl(doc, '')
    add_paragraph_rtl(doc, 'فرص التحسين:', bold=True)
    improvements = [
        'إضافة المزيد من اللغات الآسيوية (الصينية، اليابانية، الكورية)',
        'تكامل مع أنظمة الدفع الإلكتروني',
        'إضافة خرائط تفاعلية للملاعب',
        'تطوير تطبيق جوال أصلي (Native App)',
    ]
    for i, imp in enumerate(improvements, 1):
        p = doc.add_paragraph()
        p.add_run(f'{i}. {imp}')
        set_rtl_paragraph(p)

    # ===== SECTION 6: APPENDICES =====
    add_heading_rtl(doc, '6. الملاحق', 1)

    add_heading_rtl(doc, 'ملحق أ: لقطات شاشة للواجهات', 2)
    add_paragraph_rtl(doc, '[يرجى إضافة لقطات الشاشة من الموقع الحي: https://hayyak-asia-2030.vercel.app]')

    add_heading_rtl(doc, 'ملحق ب: روابط المشروع', 2)

    links = [
        ['الرابط', 'الوصف'],
        ['https://hayyak-asia-2030.vercel.app', 'الموقع الحي'],
        ['https://hayyak-asia-2030.vercel.app/ar', 'النسخة العربية'],
        ['https://hayyak-asia-2030.vercel.app/en', 'النسخة الإنجليزية'],
    ]
    create_table_rtl(doc, links)
    doc.add_paragraph()

    # ===== FOOTER =====
    doc.add_paragraph()
    footer = doc.add_paragraph()
    footer.add_run('تاريخ إعداد التقرير: ').bold = True
    footer.add_run('فبراير 2026')
    set_rtl_paragraph(footer)

    # Save document
    output_path = os.path.join(os.path.dirname(__file__), 'Doha_2030_Report.docx')
    doc.save(output_path)
    print('Report saved successfully!')
    return output_path

if __name__ == '__main__':
    create_report()
