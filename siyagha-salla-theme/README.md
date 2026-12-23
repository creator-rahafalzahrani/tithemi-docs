# صياغة (Siyagha): ثيم سلة لمجوهرات الخط العربي

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/siyagha-salla-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**صياغة** (صياغة الذهب، وصياغة الكلام) ثيم تحريري. نقطة الحرف العربي هي إطار الصور الصغيرة. مبني على **Raed React** من سلة.

### التثبيت
1. من متجر ثيمات سلة اختاري **صياغة لمجوهرات الخط العربي** وفعّليه.
2. من **تخصيص الثيم > الصفحة الرئيسية** بتلقين العناصر جاهزة بالترتيب: الواجهة، اكتب كلمتك، المنتجات، أربعة خطوط، من الورق للذهب.

### العناصر
| العنصر | وش يسوي | أهم الإعدادات |
|---|---|---|
| صياغة: الواجهة | جملة كبيرة، وكل `[ ]` فيها يصير صورة على شكل نقطة الحرف | الجملة، صورتين صغار، الصورة العريضة، الزر |
| صياغة: اكتب كلمتك (الأداة) | العميل يكتب كلمة ويختار الخط والمقاس والعيار، ويشوفها بالذهب مع الوزن والقطع واللحامات | الكلمة الأولى، السماكة، سعر الجرام، المصنعية، الملاحظة |
| صياغة: أربعة خطوط | نفس الاسم بالرقعة والنسخ والنستعليق والكوفي | الاسم، صورة ونص لكل خط |
| صياغة: من الورق للذهب | صورة طولية و٣ خطوات من الورشة | الصور، الخطوات |

- الوزن **تقديري**: مساحة الكلمة × السماكة × كثافة الذهب (١٥٫٥ لعيار ١٨، و١٦٫٨ لعيار ٢١)، بدون السلسال.
- السعر **مخفي** لين يكتب المتجر سعر الجرام. حدّثه مع السوق.
- الكلمة **معاينة** وما تنرسل مع الطلب لحالها. العميل ينسخ سطر الطلب ويلصقه في ملاحظات الطلب أو خانة النص في المنتج.
- الكلمة لين ١٢ حرف، عربي بس.

### الخط والألوان
- العناوين **Behdad** (مرفق، رخصة OFL) والنص **Vazirmatn**. خطوط الكلمات: Aref Ruqaa وNoto Nastaliq Urdu وReem Kufi ونسخة من Scheherazade New (كلها OFL ومرفقة).
- الألوان: مرجاني #EC9174، برقوقي #3B1A33، طباشيري #F7F0E6، ميرمية #BFCDAA، ذهبي #F0C875.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد) وصورها. **صور القطع مرسومة ثلاثي الأبعاد للعرض**، بدّليها بصور قطعك. المصادر في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على سلة).

## English

**Siyagha** (1.0.0, "goldsmithing", and also "phrasing") is an editorial Salla theme (Raed React) for Arabic calligraphy jewelry.
Blocks: **Opening sentence** (each `[ ]` opens a photo cut like the dot of a letter), **Your word in gold** (word, script, size, karat -> live preview, approximate weight, loose pieces, welds, optional price), **One name, four scripts**, **From paper to gold**.
Weight = inked area x thickness x density, without the chain: an estimate. The price stays hidden until the store enters its gram rate. The word is a preview and is not sent with the order; shoppers copy the order line. Fonts: Behdad and four script fonts (bundled, OFL), Vazirmatn. The gold pieces in the demo are original 3D renders, see IMAGE-CREDITS.md.
