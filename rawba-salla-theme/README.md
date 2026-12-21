# رَوبة (Rawba): ثيم سلة لمتاجر أدوات التخمير

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/rawba-salla-theme/store/) · ![QR](qr.png) · الإصدار 1.0.0

## بالعربي

**رَوبة** (الخميرة اللي تروّب اللبن في العربي القديم) ثيم بمشهد سريالي هادئ: قمر يكبر داخل جرّة شاي على كثبان رمادية، وعناوين ثقيلة مثل بوسترات الأفلام، ولمسة واحدة من أحمر الشاي. مبني على **Raed React** من سلة، ومخصص لمتاجر عِدد الكومبوتشا والكفير والجرار والقوارير.

### التثبيت
1. من متجر ثيمات سلة اختاري **رَوبة لأدوات التخمير** وفعّليه.
2. من **تخصيص الثيم > الصفحة الرئيسية** بتلقين العناصر جاهزة بالترتيب: الواجهة، دفعتك على القمر، المنتجات، عِدد البداية، طبيعي ولا خربان. ارفعي صورك في كل خانة صورة.

### العناصر
| العنصر | وش يسوي | أهم الإعدادات |
|---|---|---|
| رَوبة: الواجهة | مشهد بعرض الصفحة، عنوان كبير، زر، وحقائق سريعة | السطر الصغير، العنوان (سطر لكل سطر)، الوصف، الزرين، الحقائق، صورة بدل المشهد |
| رَوبة: دفعتك على القمر (الأداة) | العميل يختار المشروب وعدد اللترات وحرارة المكان، ويطلع له المقادير ومدة التخمير بأقمار تكتمل وتاريخ أول ذوقة | لكل مشروب: الاسم، الوحدة (يوم أو ساعة)، المدة في الجو البارد والمعتدل والدافي، أفضل حرارة، المقادير لكل لتر، ملاحظة، رابط |
| رَوبة: عِدد البداية | العِدد قدام قرص أحمر مع المدة والمحتويات والسعر | لكل عدة: الاسم، المدة، المحتويات، السعر، الصورة، الرابط |
| رَوبة: طبيعي ولا خربان | صورة قريبة لقرص حي، وقائمة علامات لكل وحدة حكم: طبيعي، راقبه، ارمه | لكل علامة: الاسم، الشرح، الحكم. الصورة والتعليق |

- الحساب: المدة تنتقل بين ثلاث نقاط (٢٠° و٢٥° و٢٩°) من إعدادات كل مشروب، والمقادير = الكمية لكل لتر × عدد اللترات. الأرقام الافتراضية تقريبية ومبنية على مراجع تخمير منزلي معروفة، والذوق هو الحكم.
- تنبيه: التخمير يطلّع أثر كحول بسيط يزيد مع الوقت والحرارة. خلّي ملاحظة السلامة ظاهرة في المتجر.
- من **إعدادات الثيم**: خط المتجر للعناوين بدل خط رَوبة.

### الخط والألوان
- العناوين **Sahel Black** (مرفق مع الثيم، رخصة OFL) والنص **IBM Plex Sans Arabic**.
- الألوان: عظمي #EFEBE4، كثيب #CFCBC4، حبر #1C1C1C، أحمر شاي #C2350F، كريمي #F5E6C8.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على سلة).

## English

**Rawba** (1.0.0, an old Arabic word for the starter that turns milk) is a surreal still-life Salla theme (Raed React) for home fermentation stores: a moon growing in a jar of tea on grey dunes, film-poster headlines and one tea-red accent.
Blocks: **Scene hero**, **Batch calculator** (drink + litres + room temperature -> recipe, tasting window shown as moons that fill, date of the first tasting), **Starter kits** (contents, first-batch time, price), **Normal or spoiled?** (jar signs with a verdict: normal, watch it, throw it out).
Times are approximate defaults the merchant can edit per drink. Fermented drinks hold a little alcohol that grows with time and heat, so keep the safety note visible.
Fonts: Sahel Black (bundled, OFL) and IBM Plex Sans Arabic. The hero scene is an original 3D render; product photos are from Unsplash, see IMAGE-CREDITS.md.
