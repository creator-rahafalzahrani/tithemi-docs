# مَطلع (Matla): ثيم زد لمتاجر الأجهزة المجددة

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/matla-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**مَطلع** (مكان طلوع الشمس) ثيم سريالي هادي: جوال واقف في الماي بالليل والشمس تطلع من داخله. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. فعّلي الثيم من متجر الثيمات في زد.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: الواجهة، المنتجات، يوم البطارية، داخل الجهاز، وعود المتجر.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| مطلع: الواجهة | مشهد كامل وعنوان كبير وزرين | العنوان، الوصف، الزرين، الصورة |
| مطلع: يوم البطارية (الأداة) | العميل يختار صحة البطارية واستخدامه ويسحب الشمس، ويطلع له كم باقي ومتى تطفى | خيارات الصحة، وكم ساعة تكفي البطارية الجديدة لكل استخدام، الزر، الملاحظة |
| مطلع: داخل الجهاز | صورة جهاز مفتوح وعلى كل قطعة اسمها، وتحتها وش سوّيتوا فيها | الصورة، والقطع: مكانها على الصورة، الاسم، وش سوّينا، الشرح |
| مطلع: وعود المتجر | ثلاث شموس تطلع من أفق واحد، في كل وحدة رقم اليوم | الوعود: الرقم، العنوان، الشرح |

- الحساب: ساعات البطارية = ساعات البطارية الجديدة لنفس الاستخدام × صحة البطارية. اليوم يبدأ ٦ الصبح والبطارية ١٠٠٪، والنزول بالتساوي.
- هذا **تقدير** مو قياس. الثيم يجي بـ٢٨ و٢٠ و١٣ ساعة كأمثلة، فعدّليها حسب أجهزتك.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام مطلع.

### الخط والألوان
- العناوين **Gandom** (مرفق مع الثيم، رخصة OFL في `assets/fonts/Gandom-LICENSE.txt`) والنص **Readex Pro**.
- الألوان: كحلي #0E1A33، سماوي #DCEAF6، خوخي #FFD2B5، مرجاني #FF6A3D، شمسي #FFD166.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Matla** (1.0.0, "where the sun rises") is a surreal still-life Zid theme (Vitrin, growth-theme) for refurbished electronics. The hero is an original 3D render.
Sections: **Hero** (one full scene), **Battery day** (battery health, use and a sun to pull across the day -> level at that hour and the hour it runs out), **Inside the device** (an opened phone with a pin on each part and what was done), **Promises** (three rising suns with day numbers). Merchant text is escaped.
Battery hours are an even-drain estimate from editable settings, not a measurement. Fonts: Gandom (bundled, OFL) and Readex Pro. Photos are from Unsplash, see IMAGE-CREDITS.md.
