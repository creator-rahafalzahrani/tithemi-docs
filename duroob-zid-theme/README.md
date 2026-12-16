# دُروب (Duroob): ثيم زد لمتاجر زينة رمضان والعيد

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/duroob-zid-theme/store/) · ![QR](qr.png) · الإصدار 1.0.0

## بالعربي

**دروب** ثيم يحكي المتجر كخريطة: صورة أفق كبيرة بحافة حبر ممزقة، خريطة المملكة بنقاط منقّطة، ولون بحري هادئ مع خط ذهبي رملي. الفكرة اللي تحل مشكلة المشتري: **"توصلني الزينة قبل رمضان؟"** العميل يضغط على منطقته في الخريطة ويشوف كيف تتزيّن بيوتها، ومدة التوصيل، وآخر يوم يطلب فيه. مبني على قالب **Vitrin** الرسمي من زد (growth-theme).

### التثبيت
1. ارفعي ملف `duroob-zid-theme.zip` من لوحة شركاء زد (أو `vitrin push`)، وفعّلي الثيم.
2. من **تخصيص الثيم > الصفحة الرئيسية** أضيفي أقسام دروب بالترتيب: صورة الأفق، خريطة المناطق والتوصيل، محطات الأقسام، المنتجات، قصة المتجر.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| دُروب: صورة الأفق | صورة أفقية بعرض الشاشة، العنوان فوقها، وحافة حبر ممزقة تدخل على الصفحة | الصورة (2400×1400)، السطر الصغير، العنوان، الوصف، زرين، سطر وصف الصورة |
| دُروب: خريطة المناطق والتوصيل | خريطة المملكة فيها ٥ أماكن ثابتة (الحجاز، نجد، الجنوب، الشمال، الشرقية). كل منطقة تكتبين اسمها تظهر لها نقطة؛ الضغط يفتح بطاقتها: صورة، قصة الزينة، مدة التوصيل، آخر يوم للطلب | لكل منطقة: الاسم (فاضي = مخفية)، القصة، مدة التوصيل، آخر يوم للطلب، الرابط، الصورة (1200×1500) |
| دُروب: محطات الأقسام | ٤ أقسام كمحطات على درب منقّط، لكل محطة صورة مقوّسة واسم وسطر | لكل محطة: الاسم، السطر، الرابط، الصورة (1200×1500) |
| دُروب: قصة المتجر | صورة طولية وقصة المتجر و٣ أرقام | الصورة، النص، الأرقام الثلاثة، الرابط |

- حدّثي "آخر يوم للطلب" كل موسم حسب شركة الشحن. رمضان ١٤٤٨ متوقع ٨ فبراير ٢٠٢٧، والعيد ١٠ مارس.
- الخريطة رسمة منقّطة من حدود Natural Earth (ملكية عامة)، والمناطق أماكن تقريبية للعرض فقط.

### الخط والألوان
- العناوين بخط **المسيري El Messiri** والنص **Mada**.
- الألوان: ورق #F4F1EA، بحري #0E4F4C، فيروزي #3FA7A0، رملي ذهبي #D4A656، حبر #1C1C1C (مضبوطة في layout.json وتقدرين تغيّرينها من إعدادات الثيم).

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض، نافد، وخيارات) مع صورها. الصور حقيقية من Unsplash، شوف [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Duroob** (1.0.0) is a Zid Vitrin theme for Ramadan and Eid decor stores, told as a map (map-led storytelling). It answers the buyer's real question, "will it arrive before Ramadan?": shoppers tap their region on a stippled map of the Kingdom and see how homes there decorate, the delivery time and the last day to order.
Sections: **Landscape hero** (full-bleed photo with a torn ink-wash edge), **Regions and delivery map** (five fixed region slots, each with photo, story, delivery time and order-by date), **Collection stops** (four collections on one dotted route), **Our story** (tall photo, story, three numbers).
Fonts: El Messiri (display), Mada (text). Map outline: Natural Earth (public domain). Demo images: real Unsplash photos (Unsplash License), see IMAGE-CREDITS.md.
