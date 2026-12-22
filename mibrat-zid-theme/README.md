# مِبراة (Mibrat): ثيم زد لمتاجر الأدوات المدرسية والقرطاسية

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/mibrat-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**مِبراة** ثيم بخط عملاق وقصاصات ورق: ورق مربعات، أسود، أزرق كوبالت، أحمر طماطم، وأصفر باص المدرسة، وخط Badeen Display للكلمات الكبيرة مع Noto Sans Arabic للنص والأرقام. الصور مقصوصة على شكل كبسولة ودائرة وبطاقة مايلة بحافة ورق بيضاء وظل صلب. أداة "قائمة الصف": العميل يختار الصف ويطلع له قائمة الأدوات بالصور والأسعار والكميات، يشيل اللي عنده ويعدل الكمية، ويشوف المجموع، وبعدها يضيف القائمة كاملة للسلة بضغطة وحدة. والتاجر يختار المنتجات من لوحة التحكم ويكتب قائمة كل صف بأرقامها. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `mibrat-zid-theme.zip` من حساب شركاء زد (أو اختاري **مبراة** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: مبراة: الواجهة، مبراة: قائمة الصف، المنتجات، مبراة: الأقسام، مبراة: العد التنازلي. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| مبراة: الواجهة | ثلاث كلمات عملاقة، كل وحدة معها صورة مقصوصة (كبسولة، دائرة، بطاقة مايلة)، وملصق أصفر، ووصف وزر | الأسطر الثلاثة، الوصف، الزر، الملصق، الصور الثلاث |
| مبراة: قائمة الصف (الأداة) | أزرار الصفوف، وورقة القائمة: صورة واسم وسعر وكمية لكل أداة، والمجموع، وزر يضيف القائمة كاملة للسلة | منتجات القوائم، القوائم (سطر لكل صف)، نص الزر، نص بعد الإضافة |
| مبراة: الأقسام | أربع مربعات ملونة بكلمة كبيرة وصورة دائرية مقصوصة | العنوان، الأقسام (كلمة | سطر | رابط)، أربع صور |
| مبراة: العد التنازلي | رقم عملاق للأيام الباقية على أول يوم دراسة، وصورة مقصوصة، وزر | التاريخ، النص قبل وبعد الرقم، نص بعد بداية الدراسة، الوصف، الزر، الصورة |

- قائمة الصف: اختاري كل منتجات القوائم في "منتجات القوائم"، وترتيبها هو رقمها. كل سطر في القوائم: `اسم الصف | رقم:كمية، رقم:كمية`. مثال `أول ابتدائي | 12:2، 3:4` يعني المنتج 12 حبتين والمنتج 3 أربع حبات.
- المنتجات اللي لها خيارات (مقاس، لون) تنضاف بخيارها الأول، فالأفضل تكون منتجات القوائم بدون خيارات.
- العد التنازلي: اكتبي التاريخ بالأرقام الإنجليزية `2027-08-29`، وبعد ما يمر يطلع نص "الدراسة بدأت".
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام مبراة.

### الخط والألوان
- **Badeen Display** للكلمات الكبيرة و**Noto Sans Arabic** للنص والأرقام (Google Fonts، رخصة OFL).
- الألوان: ورق مربعات #FAF8F3، أسود #111111، أزرق كوبالت #2D4BF0، أحمر طماطم #F2492B، أصفر #FFC928.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد وخيارات) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Mibrat** (1.0.0, the pencil sharpener) is a giant-type, paper cut-out Zid theme (Vitrin, growth-theme) for school stationery stores: graph-paper white, black, cobalt, tomato and school-bus yellow, Badeen Display for the giant words with Noto Sans Arabic. Sections: **Hero** (three giant lines with photos cut into a capsule, a circle and a tilted card, a sticker), **Grade supply list** (grade chips → the supplies with photos, prices and quantity steppers, untick what you have, total, add the whole list to the cart with window.zid.cart.addProduct; products come from a products picker), **Aisles** (four colour blocks with giant words and round cut-outs) and **Countdown** (giant number of days to the merchant's first school day).
Fonts: Badeen Display for the giant words and Noto Sans Arabic for text and numbers (Google Fonts, OFL). Photos are from Unsplash, see IMAGE-CREDITS.md. Demo: https://creator-rahafalzahrani.github.io/tithemi-docs/mibrat-zid-theme/store/
