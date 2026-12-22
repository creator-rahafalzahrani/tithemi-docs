# وَبَر (Wabar): ثيم زد لمتاجر مستلزمات الحيوانات الأليفة

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/wabar-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**وَبَر** ثيم دافي بأسلوب دكان قديم: ورق كريمي، حبر بني، وألوان طماطمي وخردلي وأخضر مزرق، أقواس وملصقات دائرية بحدود سميكة، وخط Jomhuria للعناوين مثل لوحات المحلات. الأداة المميزة "كم ياكل في اليوم؟": العميل يختار كلب أو قطة، ووزنه وعمره ونشاطه، ويطلع له كمية الأكل الجاف بالجرام وعدد الوجبات وكم يوم يكفيه كل حجم كيس، مع روابط للأكياس. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `wabar-zid-theme.zip` من حساب شركاء زد (أو اختاري **وبر** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: وبر: الواجهة، وبر: كم ياكل؟، المنتجات، وبر: الأقسام، وبر: وعودنا. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| وبر: الواجهة | عنوان ضخم بخط لوحات المحلات، صورة الحيوان في قوس، ملصق دائري، وشريط متحرك بالأقسام | العنوان، الوصف، الزرين، الصورة، نص الملصق، عناصر الشريط |
| وبر: كم ياكل؟ (الأداة) | كلب أو قطة، الوزن، العمر، النشاط، ويطلع الأكل اليومي بالجرام والوجبات والأكواب، وكم يوم يكفي كل كيس مع رابط له. تتذكر بيانات الحيوان في الجهاز | سعرات كيلو الأكل، أحجام الأكياس، النصوص، الصورة |
| وبر: الأقسام | ست صور دائرية مثل الملصقات، وتحت كل وحدة اسم القسم | الأقسام (الاسم | الرابط)، صورة لكل قسم |
| وبر: وعودنا | صورة كبيرة في قوس على لوحة خردلية، وثلاث وعود بأرقام في دوائر | الوعود (العنوان | الوصف)، الصورة |

- الحاسبة تستخدم معادلة الطاقة المعروفة (70 × الوزن^0.75) مضروبة في معامل للعمر والنشاط، وتقسمها على سعرات كيلو الأكل. حطي سعرات أكثر أكل تبيعينه (مكتوبة على الكيس kcal/kg).
- أحجام الأكياس بالكيلو بينها `|`، وكل حجم يفتح `/products?q=أكل كلاب 7 كيلو` (أو قطط)، فخلّي الحجم مكتوب في اسم المنتج.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام وبر.

### الخط والألوان
- **Jomhuria** للعناوين و**Almarai** للنص (Google Fonts، رخصة OFL).
- الألوان: كريمي #F5E9D3، ورقي #FBF4E6، بني #3A2418، طماطمي #D9472B، خردلي #E9A93A، أخضر مزرق #2E6B66.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد وخيارات) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Wabar** (1.0.0, soft fur) is a warm retro corner-shop Zid theme (Vitrin, growth-theme) for pet supplies stores: cream paper, chocolate ink, tomato, mustard and teal, arches and round outlined stickers, Jomhuria signage type with Almarai text. Sections: **Hero** (huge headline, pet photo in an arch, round sticker, moving strip of aisles that stops for reduced motion), **Food portion calculator** (dog or cat, weight, age, activity -> daily dry food in grams from resting energy 70 x kg^0.75 and the bag's kcal/kg set by the merchant, meals, cups, calories, and days each bag size lasts with store search links; remembered on the device), **Aisles** (six round photo stickers), **Promises** (arched photo on mustard with three numbered badges). Merchant text is escaped.
Fonts: Jomhuria for headings and Almarai for text (Google Fonts, OFL). Photos are from Unsplash, see IMAGE-CREDITS.md. Demo: https://creator-rahafalzahrani.github.io/tithemi-docs/wabar-zid-theme/store/
