# جِراب (Jirab): ثيم زد لمتاجر إكسسوارات الجوال

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/jirab-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**جِراب** ثيم بأسلوب مربعات البنتو الملونة: كل محتوى في مربع بزوايا دائرية، أزرق كهربائي وأخضر ليموني وأسود وأبيض، وخط Zain العريض. الأداة المميزة "وش جوالك؟": العميل يختار الشركة ثم الموديل، ويطلع له المنفذ وأعلى شحن بالواط والشحن اللاسلكي ومقاس الشاشة، مع روابط تفتح الكفرات والشواحن والكيابل اللي تركب على جواله. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `jirab-zid-theme.zip` من حساب شركاء زد (أو اختاري **جراب** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: جراب: الواجهة، جراب: جوالي، المنتجات، جراب: مربعات الأقسام، جراب: قبل لا تشتري. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| جراب: الواجهة | مربع أزرق كبير فيه العنوان والأزرار، صورة طويلة، صورة صغيرة عليها نص، ومربع أخضر فيه رقم كبير | العنوان، الوصف، الزرين، الصورتين، نص ورابط الصورة الصغيرة، الرقم ونصه |
| جراب: جوالي (الأداة) | أزرار للشركة ثم للموديل، وبطاقة فيها المنفذ وأعلى شحن والشحن اللاسلكي والشاشة، وأربع روابط تسوق مبنية على الجوال. تتذكر جوال العميل في جهازه | قائمة الجوالات (سطر لكل جوال)، أسماء المربعات، روابط التسوق بكلمات البحث |
| جراب: مربعات الأقسام | ست مربعات بأحجام مختلفة، صورة ولافتة ملونة فيها الاسم وسطر | الأقسام (الاسم | الوصف | الرابط)، صورة لكل قسم |
| جراب: قبل لا تشتري | أربع بطاقات ملونة: صورة وسؤال وجواب قصير | البطاقات (السؤال | الجواب)، صورة لكل بطاقة |

- قائمة الجوالات: كل سطر `الشركة | الموديل | المنفذ | الشحن اللاسلكي | أعلى شحن بالواط | الشاشة بالإنش`. اكتبي `لا` إذا الجوال ما يدعم الشحن اللاسلكي. الأرقام الجاهزة أمثلة من مواصفات الشركات: راجعيها قبل النشر.
- روابط التسوق: كل سطر `الاسم | كلمة البحث`، و`{model}` يتبدل باسم الموديل، `{port}` بالمنفذ، `{watt}` بالواط. الروابط تفتح `/products?q=`، فخلّي اسم الموديل مكتوب في اسم المنتج أو وصفه.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام جراب.

### الخط والألوان
- الخط **Zain** (Google Fonts، رخصة OFL): ExtraBlack للعناوين و Regular للنص.
- الألوان: خلفية #F3F1EC، حبر #141414، أزرق كهربائي #3049FF، أخضر ليموني #D4F53C، أبيض #FFFFFF.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد وخيارات) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Jirab** (1.0.0, pouch) is a bento colour-block Zid theme (Vitrin, growth-theme) for phone accessories stores: rounded tiles in electric blue, lime, ink and white, set in Zain. Sections: **Hero** (bento headline tile, big photo, labelled photo, lime number tile), **My phone** (brand chips -> model chips from the merchant's own list -> port, max charging watts, wireless charging and screen size, plus shop tiles that search the store for cases, screen protectors, chargers and cables for that phone; remembered on the device), **Category tiles** (six bento tiles of different sizes), **Before you buy** (four short answers on coloured cards). Merchant text is escaped. Phone data are examples for the merchant to check.
Fonts: Zain (Google Fonts, OFL), Black for headings and Regular for text. Photos are from Unsplash, see IMAGE-CREDITS.md. Demo: https://creator-rahafalzahrani.github.io/tithemi-docs/jirab-zid-theme/store/
