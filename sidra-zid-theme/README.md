# سِدرة (Sidra): ثيم زد لمتاجر عسل السدر ومنتجات النحل

[المتجر التجريبي](https://creator-rahafalzahrani.github.io/tithemi-docs/sidra-zid-theme/store/) | ![QR](qr.png) | الإصدار 1.0.0

## بالعربي

**سِدرة** ثيم بأسلوب دليل ميداني بالخرائط: ورق رملي وخريطة تضاريس أصلية مرسومة، بني ترابي، لون العسل، وأخضر ورق السدر، وخط Mirza للعناوين مع Readex Pro للنص. أداتين: "خريطة الأودية" (نقاط مرقمة على الخريطة لكل وادي، وكل وادي له بطاقة فيها المنطقة والارتفاع وموسم القطف والطعم ورابط لعسله) و"بطاقة المختبر" (العميل يكتب رقم الدفعة اللي على الغطا ويطلع له الوادي وتاريخ القطف ونتيجة الفحص: الرطوبة وHMF والدياستيز وحبوب لقاح السدر، مقارنة بحدود المواصفة الخليجية). مبني على **Vitrin** (growth-theme) من زد.

### التثبيت
1. ارفعي ملف `sidra-zid-theme.zip` من حساب شركاء زد (أو اختاري **سدرة** من متجر الثيمات) وفعّليه.
2. من **تخصيص المتجر > الصفحة الرئيسية** أضيفي الأقسام بالترتيب: سدرة: الواجهة، سدرة: خريطة الأودية، المنتجات، سدرة: بطاقة المختبر، سدرة: النحال. ارفعي صورك في كل خانة صورة.

### الأقسام
| القسم | وش يسوي | أهم الإعدادات |
|---|---|---|
| سدرة: الواجهة | عنوان كبير، صورة شجرة عليها سطر إحداثيات، وصورة برطمان دائرية فوقها، والخريطة في الخلفية | العنوان، الوصف، الزرين، الصورتين، سطر الإحداثيات |
| سدرة: خريطة الأودية (الأداة) | خريطة تضاريس فيها نقطة لكل وادي، وقائمة الأودية، وبطاقة الوادي (المنطقة، الارتفاع، القطف، الطعم، رابط) | الأودية (الاسم | المنطقة | الأفقي | الرأسي | الارتفاع | القطف | الطعم | كلمة البحث)، صورة لكل وادي |
| سدرة: بطاقة المختبر (الأداة) | خانة لرقم الدفعة، وبطاقة فيها الوادي والقطف ونتائج الفحص بأشرطة مقابل حدود المواصفة، وختم مطابق | الدفعات (الرقم | الوادي | القطف | الرطوبة | HMF | الدياستيز | حبوب اللقاح)، النصوص، الصورة |
| سدرة: النحال | صورة، كلمة النحال، اسمه، وثلاث أرقام | الكلمة، الاسم، الأرقام، الصورة |

- الأودية: مكان النقطة بالنسبة المئوية (الأفقي 0 يسار و100 يمين، الرأسي 0 فوق و100 تحت). كلمة البحث تفتح `/products?q=` فخلي اسم الوادي في اسم المنتج.
- الدفعات: انقلي أرقام تقرير المختبر لكل دفعة كما هي، واطبعي رقم الدفعة على الغطا. الحدود المعروضة من المواصفة الخليجية للعسل (الرطوبة 20% كحد أعلى، HMF 40، الدياستيز 8 كحد أدنى).
- النصوص اللي يكتبها التاجر محمية (escaped) في كل أقسام سدرة.

### الخط والألوان
- **Mirza** للعناوين و**Readex Pro** للنص (Google Fonts، رخصة OFL).
- الألوان: رملي #F3EBDD، ورقي #FBF7EF، بني ترابي #2B1D12، عسلي #D98E04، أخضر سدر #4F6B3A.

### منتجات تجريبية
ملف `products.csv` فيه ١٢ منتج (منها تخفيض ونافد وخيارات) وصورها. مصادر الصور في [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### الدعم
واتساب TITHEMI (الرابط في صفحة الثيم على زد).

## English

**Sidra** (1.0.0, the Sidr tree) is a map-led field-guide Zid theme (Vitrin, growth-theme) for Sidr honey stores: sand paper with an original contour map, earth brown, honey amber and Sidr leaf green, Mirza headings with Readex Pro. Sections: **Hero** (headline, tree photo with a coordinates tag, round jar photo), **Valley origin map** (numbered pins placed by the merchant's percentages; each valley card shows region, altitude, harvest months, taste and a store search link), **Batch lab card** (the customer types the batch code on the lid and sees valley, harvest and lab results: moisture, HMF, diastase and Sidr pollen as bars against GSO honey limits, with a pass stamp), **Beekeeper** (photo, quote, three figures). Merchant text is escaped.
Fonts: Mirza for headings and Readex Pro for text (Google Fonts, OFL). Photos are from Unsplash, see IMAGE-CREDITS.md. Demo: https://creator-rahafalzahrani.github.io/tithemi-docs/sidra-zid-theme/store/
