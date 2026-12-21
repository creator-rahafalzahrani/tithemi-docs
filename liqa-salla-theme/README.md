# ليقة (Liqa): ثيم سلة لمتاجر أدوات الخط العربي

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/liqa-salla-theme/store/) · ![QR](qr.png) · الإصدار 1.0.0

## بالعربي

**ليقة** (خيوط الحرير اللي توضع في الدواة عشان يتشرب الحبر) ثيم زخرفي مرسوم: ورق كريمي، حبر أسود، لازوردي، أحمر زنجفري وذهبي، نقش هندسي متكرر خلف الواجهة، وصور في إطارات مذهّبة مثل لوحات الخط. مبني على **Raed React** من سلة، ومخصص لمتاجر أقلام القصب والأحبار والورق المقهّر وعِدد الخطاطين.

### التثبيت
1. من متجر ثيمات سلة اختاري **ليقة لأدوات الخط العربي** وفعّليه.
2. من **تخصيص الثيم > الصفحة الرئيسية** بتلقين عناصر ليقة جاهزة بالترتيب: الواجهة، قلمك على قد حرفك، المنتجات، عِدد جاهزة، عدة الخطاط. ارفعي صورك في كل خانة صورة.

### العناصر
| العنصر | وش يسوي | أهم الإعدادات |
|---|---|---|
| ليقة: الواجهة | نقش لازوردي، ورقة نسخ بإطار فيها العنوان والوصف والزرين، حقائق سريعة، وصورة بإطار مذهّب مع تعليق | السطر الصغير، العنوان (سطر لكل سطر)، الوصف، الصورة، التعليق، الحقائق، الزرين، إظهار الحروف المرسومة |
| ليقة: قلمك على قد حرفك (الأداة) | العميل يختار الخط (النسخ، الثلث، الرقعة، الديواني، الفارسي، الإجازة) وارتفاع الحرف اللي يبيه بالملم. نرسم له الألف بالنقاط، ونحسب عرض السن المناسب (الارتفاع ÷ عدد النقاط)، ونرشح أقرب قلم من القائمة مع سعره ورابطه | لكل خط: الاسم وعدد نقاط الألف. لكل قلم: الاسم، عرض السن، السعر، الرابط. الارتفاع الافتراضي، الكلمات، الصورة |
| ليقة: عِدد جاهزة | ثلاث عِدد بإطارات (مبتدئ، متوسط، محترف) مع شريط، محتويات، سعر وزر | لكل عدة: الاسم، الشريط، المحتويات (سطر لكل قطعة)، السعر، الرابط، الصورة |
| ليقة: عدة الخطاط | بلاطات مرقمة (القصبة، الحبر، الورق المقهّر، الدواة والليقة، كراسة المشق) بصورة وشرح وختم ملاحظة | لكل أداة: الاسم، الشرح، الصورة، الرابط. الملاحظة |

- الحساب: عرض السن = ارتفاع الألف ÷ عدد نقاطه في الخط المختار. القلم المقترح أقرب قلم في القائمة (ولو تساووا الأرفع)، ويعتبر مناسب إذا الفرق ٢٥٪ أو أقل. تقريبي، والمقاييس تختلف بين المدارس.
- من **إعدادات الثيم**: خط المتجر للعناوين بدل خط ليقة، وإيقاف النقش في الخلفية.

### الخط والألوان
- العناوين بخط **Markazi Text** (700) والنص **Almarai**، واسم ليقة مرسوم بخط **Ruwudu**.
- الألوان: ورق #F4EEDF، حبر #1C1C1C، لازوردي #1F3A93، زنجفري #C8452C، ذهبي #C9A54A.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد) مع عرض السن وصورها. الصور حقيقية من Unsplash، شوفي [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على سلة).

## English

**Liqa** (1.0.0, the silk threads placed in a calligrapher's inkwell) is a maximal illustrated Salla theme (Raed React) for Arabic calligraphy supply stores: reed pens, inks, sized paper and starter kits. Cream paper, ink, lapis, vermilion and gold, a repeating geometric pattern and gilt-framed photos.
Blocks: **Pattern hero** (framed copy sheet, title, two buttons, quick facts, gilt-framed photo with caption), **Nib finder** (script + wanted letter height -> the alif drawn in dots, the nib width you need = height / dots, and the nearest pen from your list with price and link), **Starter kits** (three framed kits with ribbon, contents and price), **Calligrapher tools** (numbered tiles with a seal note).
Fonts: Markazi Text (headings), Almarai (text), Ruwudu lettering for the name. Settings: store font for headings, pattern on/off. Demo images are real Unsplash photos (Unsplash License), see IMAGE-CREDITS.md.
