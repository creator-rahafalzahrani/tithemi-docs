# صَهوة (Sahwa): ثيم زد لمتاجر شنط الدراجات النارية وعدة السفر

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/sahwa-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**صَهوة** (ظهر الفرس، مكان الفارس) ثيم معماري أبيض وأسود: صور عريضة، زوايا حادة، وأرقام بحجم العناوين. مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `sahwa-zid-theme.zip` من حساب شركاء زد (أو اختاري **صهوة** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: الواجهة، حاسبة الرحلة، المنتجات، أنواع الشنط، الطرق. ارفعي صورك في كل خانة صورة (الثيم يحوّلها أبيض وأسود لحاله).

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| صهوة: الواجهة | صورة عريضة، عنوان كبير، وأربع أرقام | العنوان، الوصف، الزرين، الصورة، الأرقام |
| صهوة: حاسبة الرحلة (الأداة) | العميل يختار المشوار والخزان والصرفية والليالي ومين معه، ويطلع له وقفات البنزين والساعات والشنط اللي تكفيه | المشاوير، شنط متجرك وسعتها، متوسط السرعة، أقصى مسافة في اليوم |
| صهوة: أنواع الشنط | قائمة بالأنواع وسعتها باللتر، وصورة طولية | الاسم، اللترات، الشرح، الرابط، الصورة |
| صهوة: الطرق | ثلاث طرق بصور ومسافات كبيرة | الاسم، الكيلومترات، الشرح، صورة لكل طريق |

- الحساب: الوقفة تنحسب وباقي في الخزان ثلثه، يعني المدى = الخزان ÷ الصرفية × ١٠٠ × ⅔. الساعات = المسافة ÷ متوسط السرعة، وراحة كل ساعتين. حجم الأغراض = ٥ لتر عدة + لكل راكب ١٢ لتر و٦ لتر لكل ليلة (لين ٥ ليالي). الحاسبة تختار أقل عدد شنط من قائمتك يكفي.
- المسافات تقريبية، وحجم الأغراض تقدير. كلها تتعدل من الإعدادات أو تتغير بالمؤشر.
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام صهوة.

### الخط والألوان
- العناوين **Nahid** (مرفق مع الثيم، الرخصة في `assets/fonts/Nahid-LICENSE.txt`) والنص **IBM Plex Sans Arabic**.
- الألوان: أسود #0D0D0D، أبيض، خرساني #E6E6E4.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Sahwa** (1.0.0, the back of the steed where the rider sits) is an architectural monochrome Zid theme (Vitrin, growth-theme) for motorcycle bags and touring gear: wide black and white photos, square corners and very large numbers.
Sections: **Hero** (wide photo, headline, four numbers), **Trip planner** (route or distance, tank, fuel use, nights, riders -> fuel stops, range, hours, rests, luggage volume and which of the merchant's bags are enough), **Bag types** (by litres), **Roads** (three trips). Merchant text is escaped.
Distances and luggage volumes are estimates and editable. Fonts: Nahid (bundled) and IBM Plex Sans Arabic. Photos are from Unsplash, see IMAGE-CREDITS.md.
