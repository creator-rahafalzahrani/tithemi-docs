# حَدَقة (Hadaqa): ثيم زد لمتاجر النظارات الطبية والشمسية

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/hadaqa-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**حَدَقة** ثيم معماري بالأبيض والأسود: شبكة صارمة، خلايا بحدود سوداء عريضة، زوايا قائمة، ولون برتقالي واحد للإشارة، وخط Beiruti العريض بدون أي خط رفيع. أداتين: "اختر شكل وجهك" (خمس أشكال وجه مرسومة، وكل شكل يطلع نصيحة وصور الإطارات المناسبة مع روابط) و"عدسة على قد يومك" (الاستخدام ومقاس النظر يطلعون نوع العدسة ومعامل الانكسار مع رابط). مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `hadaqa-zid-theme.zip` من حساب شركاء زد (أو اختاري **حدقة** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: حدقة: الواجهة، حدقة: وش يناسب وجهي؟، المنتجات، حدقة: اختر عدستك، حدقة: الزيارة والفحص. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| حدقة: الواجهة | عنوان ضخم، شريط صورة عريض بالأبيض والأسود، وأربع أرقام في خلايا | العنوان، الوصف، الزرين، الصورة، الأرقام (الرقم | النص) |
| حدقة: وش يناسب وجهي؟ (الأداة) | خمس أشكال وجه مرسومة، وكل شكل يطلع نصيحة وإطارات مناسبة بصورها وروابط بحث. تتذكر اختيار العميل | أشكال الوجه والإطارات المناسبة لكل شكل، أسماء الإطارات، صورة لكل شكل إطار |
| حدقة: اختر عدستك (الأداة) | سؤالين (الاستخدام ومقاس النظر) ونتيجة سوداء فيها نوع العدسة وليش ومعامل الانكسار ورابط | الاستخدامات (الاستخدام | العدسة | ليش | كلمة البحث)، مقاسات النظر، الصورة |
| حدقة: الزيارة والفحص | صورة المحل، ثلاث خطوات مرقمة، العنوان والأوقات وزر الحجز | الخطوات، الصورة، العنوان، الأوقات، رابط الحجز |

- أشكال الوجه: كل سطر `المفتاح | الاسم | الإطارات بفاصلة | نصيحة`. المفاتيح ثابتة (round, oval, square, heart, long) لأنها ترسم شكل الوجه. مفاتيح الإطارات: round, rect, brow, cat, avi، ولكل وحدة صورة في الإعدادات.
- روابط الإطارات تفتح `/products?q=` باسم الشكل (مثلا "دائري")، فخلّي الشكل مكتوب في اسم المنتج.
- العدسات: كل استخدام له كلمة بحث، ومقاسات النظر لها معامل انكسار (1.50 إلى 1.67).
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام حدقة.

### الخط والألوان
- الخط **Beiruti** (Google Fonts، رخصة OFL): Black للعناوين و Regular للنص.
- الألوان: ورقي #F7F6F3، خرساني #E7E6E2، أسود #121212، رمادي #5F5F5F، برتقالي إشارة #FF4F1F.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد وخيارات) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Hadaqa** (1.0.0, the pupil) is an architectural mono Zid theme (Vitrin, growth-theme) for optical stores: strict grid, solid 2px black cells, square corners, one signal orange, Beiruti Black type with no hairlines. Sections: **Hero** (giant headline, wide greyscale photo band, four figures), **Face shape frame finder** (five drawn face outlines -> tip and matching frame shapes with photos and store search links; remembered on the device), **Lens picker** (main use + prescription range -> lens type, why, lens index and a store search link), **Visit and eye test** (store photo, three steps, address, hours, booking button). Merchant text is escaped.
Fonts: Beiruti (Google Fonts, OFL), Black for headings and Regular for text. Photos are from Unsplash, see IMAGE-CREDITS.md. Demo: https://creator-rahafalzahrani.github.io/tithemi-docs/hadaqa-zid-theme/store/
