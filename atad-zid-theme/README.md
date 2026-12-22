# عَتاد (Atad): ثيم زد لمتاجر قطع غيار وإكسسوارات السيارات

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/atad-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**عَتاد** (العدة والقطع) ثيم داكن بأسلوب مجلة جريئة: صفحات شبه سوداء، عناوين ضخمة بخط Alexandria Black، ولون أصفر واحد للأرقام والأزرار. الأداة المميزة "وش سيارتك؟": العميل يختار الشركة والموديل والسنة، ويطلع له مقاس الكفر والمساحات والبطارية ونوع الزيت وكميته، وكل سطر يفتح بحث المتجر بنفس المقاس. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `atad-zid-theme.zip` من حساب شركاء زد (أو اختاري **عتاد** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: عتاد: الواجهة، عتاد: يركب على سيارتي؟، المنتجات، عتاد: الأقسام، عتاد: رقم الهيكل. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| عتاد: الواجهة | عنوان ضخم بسطرين (الثاني أصفر)، صورة قطعة ورقم كبير عليها، وشريط وعود تحت | السطرين، الوصف، الزرين، الصورة، الرقم ونصه، الشريط |
| عتاد: يركب على سيارتي؟ (الأداة) | الشركة ثم الموديل ثم السنة، وبطاقة فيها مقاس الكفر والمساحات والبطارية والزيت، وكل سطر يفتح بحث المتجر بنفس المقاس. يتذكر سيارة العميل في جهازه | قائمة السيارات (سطر لكل سيارة)، أسماء الصفوف، النصوص |
| عتاد: الأقسام | أربع صور طولية بأرقام مفرغة، واسم وسطر ورابط لكل قسم | الأقسام (الاسم | الوصف | الرابط)، صورة لكل قسم |
| عتاد: رقم الهيكل | للسيارات اللي مو في القائمة: ثلاث خطوات وين تلقى رقم الهيكل، وزر واتساب | الخطوات، الصورة، رابط الواتساب |

- قائمة السيارات: كل سطر `الشركة | الموديل | السنوات | الكفر | المساحات | البطارية | الزيت | كمية الزيت`. السنوات مثل `2018-2024`، والأداة تطلع كل سنة لحالها. الأرقام الجاهزة أمثلة من دليل المالك الشائع: راجعيها مع المورد قبل النشر.
- روابط "تسوّق" تفتح `/products?q=` بنفس المقاس (مثلا `215/55R17`)، فخلّي المقاس مكتوب في اسم المنتج أو وصفه.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام عتاد.

### الخط والألوان
- الخط **Alexandria** (Google Fonts، رخصة OFL): Black للعناوين و Regular للنص.
- الألوان: حبر #0C0C0E، فحمي #17181B، ورقي #F0EEE9، أصفر إشارة #FFC21A، رمادي #9A9DA3.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد وخيارات) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Atad** (1.0.0, gear) is a dark editorial Zid theme (Vitrin, growth-theme) for car parts and accessories stores: near-black pages, huge Alexandria Black headlines, one signal yellow. Sections: **Hero** (two-line headline, part photo, big number, promise strip), **Fits my car** (make -> model -> year from the merchant's own list -> tyre size, wipers, battery, oil grade and quantity, each row linking to a store search for that size; remembered on the device), **Departments** (four photos with outlined numbers), **VIN check** (where to find the 17-digit VIN + WhatsApp button). Merchant text is escaped. Car data are examples for the merchant to check.
Fonts: Alexandria (Google Fonts, OFL), Black for headings and Regular for text. Photos are from Unsplash, see IMAGE-CREDITS.md. Demo: https://creator-rahafalzahrani.github.io/tithemi-docs/atad-zid-theme/store/
