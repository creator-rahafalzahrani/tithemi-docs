# ناصية (Nasiya): ثيم زد لعناية شعر الرجال

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/nasiya-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**ناصية** (مقدمة الراس، وزاوية الشارع) ثيم على شكل خريطة. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. فعّلي الثيم من متجر الثيمات في زد.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: خريطة الراس، شوارعنا، المنتجات، خط الأسبوع، المنعطف.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| ناصية: خريطة الراس (الأداة) | العميل يلمس الحي ويختار طريقه، وينرسم الطريق بخطواته ووقته | نص كل حي، أسماء الطرق، المدة، رابط لكل طريق |
| ناصية: شوارعنا | صور من ورا، وعلى كل صورة لوحة شارع | اللوحات (الاسم والسطر)، ٤ صور |
| ناصية: خط الأسبوع | ثلاث خطوط مترو على سبع محطات، ومحطة اليوم معلّمة | محطات كل خط من السبت إلى الجمعة |
| ناصية: المنعطف | لوحة طريق تقول متى يروح للطبيب | الحالات، المعلومة، المصدر |

- في نص الحي: أول سطر `الاسم | وين هو`، وبعده ثلاث أسطر بالترتيب (أعتني، أغطي، أحلق)، والخطوات بينها `|`.
- حي القفا يودي للطبيب دايم، لأن الصلع الوراثي غالباً ما يوصل له.
- "قارن يوم" موعد مقارنة صور، مو وعد بنتيجة. **النصوص ما توعد بعلاج**، خليها كذا.
- الأداة تشتغل بالماوس واللمس والكيبورد (الأسهم). على الجوال الخريطة تلف ويصير الوجه لفوق.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام ناصية.

### الخط والألوان
- النص كله **AQ Normal Sans** (مرفق مع الثيم، رخصة OFL في `assets/fonts/AQNormalSans-OFL.txt`).
- الألوان: بحر #9FD6E6، أرض #EFF2EA، حديقة #BCE0B0، شارع #FFD257، حبر #1D2B3A. الطرق: أخضر #17784A، أزرق #2A55D6، أحمر #D6392B.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد) وصورها. المصادر في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Nasiya** (1.0.0, "the forelock", and "the street corner") is a map-led Zid theme (Vitrin, growth-theme) for men's hair care.
Sections: **Map of the head** (tap a district, pick care, cover or shave, and get a drawn route with steps and time; the back of the head leads to a doctor), **Streets** (photos from behind under street signs), **The week line** (three metro lines over seven days, today marked), **The turn** (when to see a doctor).
The care date is a day to compare photos, not a promised result, and the texts make no medical claims. Merchant text is escaped; the tool works with mouse, touch and arrow keys. Font: AQ Normal Sans (bundled, OFL). Photo sources are in IMAGE-CREDITS.md.
