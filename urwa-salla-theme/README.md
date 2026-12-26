# عُروة (Urwa): ثيم سلة لمتاجر حقائب الدوام

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/urwa-salla-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**عُروة** ثيم لمتاجر حقائب اللابتوب النسائية. الشنط معلقة على شماعة وتتمايل، وميزان يقول للعميلة كم بتشيل وأي شنطة يدخلها لابتوبها. مبني على ثيم سلة الجديد (React).

### التثبيت
1. من متجر ثيمات سلة اختاري **عُروة لحقائب اللابتوب** وفعّليه.
2. من **تخصيص الثيم > الصفحة الرئيسية** بتلقين العناصر جاهزة بالترتيب: الشماعة، الميزان، المنتجات، السحّاب، كيف تشيلينها؟

### العناصر
| العنصر | وش يسوي | أهم الإعدادات |
|---|---|---|
| عُروة: الشماعة | لين ٥ شنط تتمايل وتصدم بعض. الضغطة تنزل الشنطة ببطاقتها | الاسم، اللابتوب اللي يدخلها، الوزن، الصورة، الرابط |
| عُروة: الميزان (الأداة) | العميلة تختار لابتوبها وأغراضها. الميزان يجمع الوزن، وكل شنطة ترسم اللابتوب داخلها بمقاسه | مقاسات اللابتوبات، أوزان الأغراض، مقاس شنطك **من داخل** ووزنها |
| عُروة: السحّاب | شنطة مسكّرة بعرض الصفحة، تنسحب وتبان الجيوب | لين ٦ جيوب |
| عُروة: كيف تشيلينها؟ | ثلاث طرق للشيل، وطول كل يد مرسوم بنفس المقياس | طول اليد بالسنتيمتر، الصورة، الرابط |

- **صور الشماعة:** PNG أو WebP بخلفية شفافة، ويد الشنطة فوق. صورة بخلفية بيضا بتطلع مربع معلق.
- **كيف يحسب الميزان إن اللابتوب يدخل؟** يقارن مقاسه بمقاس الشنطة من داخل ويترك سنتيمتر زيادة، ويجرّبه بالعرض وبالطول. ما يحسب السماكة، فلو الشنطة ضيقة اكتبي مقاس أصغر.
- أوزان ومقاسات ماك بوك من صفحات Apple (إير ١٣ و١٥ بشريحة M5، وبرو ١٤ و١٦ بشاشة PROLED XDR، وكلها النسخة الأخف). وزن ومقاس الويندوز وباقي الأغراض تقريبي، وغيّريها مثل ما تبين.
- اللي عندها ماك بوك برو أقدم لابتوبها أثقل شوي. أضيفي سطر له لو يهمك.

### الخط والألوان
- **Alyamama** للعناوين والقراءة (مرفق، رخصة OFL). وتقدرين ترجعين لخط المتجر من إعدادات الثيم.
- الألوان: عنابي #5E0F28، أزرق فاتح #CFDDEB، حبر #15161A.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج. الأسعار والمقاسات للعرض. المصادر في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على سلة).

## English

**Urwa** (1.0.0, "the loop a bag hangs by") is a Salla theme for shops that sell women's work and laptop bags.
Blocks: **The rail** (up to five bags that swing into each other and come down with their label), **The scale** (the shopper picks a laptop and the day's things; the dial adds up the weight and each of your bags draws that laptop inside it to size), **The zip** (a closed bag as wide as the page that opens on its pockets), **Ways to carry** (strap lengths next to each other at one scale).
Install it from the Salla theme store, then open the home page editor: the blocks are already in order. Rail photos need a transparent background. Type the **inside** size of your bags: the scale compares width and height, leaves one centimetre of ease and tries the laptop both ways, but it does not check thickness. MacBook weights and sizes are from Apple's pages (Air 13 and 15 with M5, Pro 14 and 16 with PROLED XDR); the Windows laptop and the other things are estimates you can change. Font: Alyamama (bundled, OFL). Photo sources are in IMAGE-CREDITS.md. Support: WhatsApp link on the theme page.
