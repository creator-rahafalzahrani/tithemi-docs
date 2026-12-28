// Writes shop/index.html (English) and shop/ar/index.html (Arabic) from products.js.
const fs = require('fs');
const path = require('path');
const { notion, kits, arabic } = require('./products.js');

const OUT = path.join(__dirname, '..');
const SITE = 'https://tithemi.pages.dev/';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const page = (code) => `https://rahaf2.gumroad.com/l/${code}`;
const checkout = (code) => `${page(code)}?wanted=true`;
const live = notion.filter((p) => p.code);

const T = {
  en: {
    lang: 'en', dir: 'ltr', root: '', other: 'ar/', otherName: 'العربية', otherLang: 'ar',
    title: 'TITHEMI | Notion and Canva templates',
    desc: 'Ready-made Notion templates, Instagram kits for small shops and Arabic Canva templates. Pay once on Gumroad and get your link straight away.',
    h1: 'Notion and Canva templates, ready to use',
    lead: 'Pick one, pay on Gumroad, and it opens in your own account.',
    cta: 'See the templates',
    nav: [['notion', 'Notion'], ['kits', 'Instagram kits'], ['arabic', 'Arabic'], ['how', 'How it works']],
    buy: 'Buy', details: 'Details', opens: 'opens Gumroad',
    notion: ['Notion templates', 'Planners and trackers that each work like something else: a receipt, a deck of cards, a detective’s wall. They work on Notion’s free plan.'],
    kits: ['Instagram kits for small shops', 'Matching posts, stories, highlight covers and a web banner. You change the words, colours and photos in free Canva.'],
    kitLine: '11 pages in every kit', kitSub: 'Each language is its own kit, so the layout reads properly in both.',
    langs: { en: 'English', ar: 'Arabic' },
    arabic: ['More in Arabic', 'Written right to left from the start, and editable in free Canva.'],
    how: ['How it works', [
      ['Pay on Gumroad', 'Buy buttons go to Gumroad’s checkout. Gumroad handles the payment, and this site never sees your card.'],
      ['Open your link', 'It is on the page right after you pay, and in the email Gumroad sends you.'],
      ['Make it yours', 'Press Duplicate in Notion, or open the template in Canva. The copy is in your account and you can change anything.'],
    ]],
    faqTitle: 'Before you buy', faq: [
      ['Do I need a paid plan?', 'No. The Notion templates work on Notion’s free plan, and the Canva ones can be edited in free Canva.'],
      ['Which currency will I pay in?', 'Prices here are in US dollars. Gumroad may show them in your own currency at checkout.'],
      ['Is it a file?', 'It is a link to a template you copy into your own Notion or Canva account.'],
      ['Something is not working.', 'Reply to your Gumroad receipt email and tell us what happened.'],
    ],
    foot: 'Payments by Gumroad', all: 'All products on Gumroad', skip: 'Skip to the templates',
  },
  ar: {
    lang: 'ar', dir: 'rtl', root: '../', other: '../', otherName: 'English', otherLang: 'en',
    title: 'TITHEMI | قوالب نوشن وكانفا',
    desc: 'قوالب نوشن جاهزة، وباقات إنستقرام للمتاجر الصغيرة، وقوالب كانفا بالعربي. ادفع مرة واحدة عبر Gumroad ويصلك الرابط مباشرة.',
    h1: 'قوالب نوشن وكانفا جاهزة للاستخدام',
    lead: 'اختر القالب، وادفع عبر Gumroad، ثم افتحه في حسابك.',
    cta: 'شاهد القوالب',
    nav: [['kits', 'باقات إنستقرام'], ['arabic', 'قوالب عربية'], ['notion', 'نوشن'], ['how', 'طريقة الشراء']],
    buy: 'اشترِ', details: 'التفاصيل', opens: 'يفتح Gumroad',
    notion: ['قوالب نوشن', 'مخططات وقوائم متابعة، كل واحد منها على شكل شيء تعرفه: فاتورة، أو أوراق لعب، أو لوحة محقق. القوالب نفسها باللغة الإنجليزية، وتعمل على خطة نوشن المجانية.'],
    kits: ['باقات إنستقرام للمتاجر الصغيرة', 'منشورات وستوري وأغلفة هايلايت وبانر للموقع بتصميم واحد. غيّر النصوص والألوان والصور في كانفا المجاني.'],
    kitLine: '١١ صفحة في كل باقة', kitSub: 'لكل لغة باقة مستقلة، حتى يكون التصميم صحيحًا في اللغتين.',
    langs: { en: 'إنجليزي', ar: 'عربي' },
    arabic: ['قوالب عربية', 'مكتوبة من اليمين إلى اليسار من البداية، وتعدّلها في كانفا المجاني.'],
    how: ['طريقة الشراء', [
      ['ادفع عبر Gumroad', 'أزرار الشراء تنقلك إلى صفحة الدفع في Gumroad. الدفع يتم هناك، وهذا الموقع لا يرى بيانات بطاقتك.'],
      ['افتح الرابط', 'تجده في الصفحة مباشرة بعد الدفع، وفي الرسالة التي يرسلها لك Gumroad.'],
      ['عدّل عليه', 'اضغط Duplicate في نوشن، أو افتح القالب في كانفا. النسخة في حسابك وتقدر تغيّر أي شيء فيها.'],
    ]],
    faqTitle: 'قبل الشراء', faq: [
      ['هل أحتاج اشتراكًا مدفوعًا؟', 'لا. قوالب نوشن تعمل على الخطة المجانية، وقوالب كانفا تُعدَّل في كانفا المجاني.'],
      ['بأي عملة أدفع؟', 'الأسعار هنا بالدولار الأمريكي. قد يعرضها Gumroad بعملتك عند الدفع.'],
      ['هل هو ملف؟', 'هو رابط لقالب تنسخه إلى حسابك في نوشن أو كانفا.'],
      ['واجهت مشكلة؟', 'ردّ على رسالة الإيصال من Gumroad واكتب لنا ما حدث.'],
    ],
    foot: 'الدفع عبر Gumroad', all: 'كل المنتجات على Gumroad', skip: 'انتقل إلى القوالب',
  },
};

const flutes = [69, 77.5, 86, 94.5, 103, 111.5, 120, 128.5, 137, 145.5, 154, 162.5, 171];
const ends = [161.7, 177.6, 187.8, 194.9, 199.5, 202.1, 203, 202.1, 199.5, 194.9, 187.8, 177.6, 161.7];
const mark = (sun) => `<svg viewBox="30 14 180 212" aria-hidden="true"><g fill="none" stroke="currentColor"><ellipse cx="120" cy="120" rx="76" ry="100" stroke-width="5"/><ellipse cx="120" cy="120" rx="67" ry="91" stroke-width="1.6"/><path stroke-width="5" d="M34 128h172M34 121v14M206 121v14"/><path stroke-width="3.4" stroke-linecap="round" d="${flutes.map((x, i) => `M${x} 139V${ends[i]}`).join('')}"/></g><g fill="none" stroke="${sun}" stroke-width="1.8"><path d="M82 125.7a38 38 0 0 1 76 0M72 125.7a48 48 0 0 1 96 0"/></g><path fill="${sun}" d="M92 125.7a28 28 0 0 1 56 0ZM120 33l1 8.6 2.5-1.1-1.1 2.5 8.6 1-8.6 1 1.1 2.5-2.5-1.1-1 8.6-1-8.6-2.5 1.1 1.1-2.5-8.6-1 8.6-1-1.1-2.5 2.5 1.1Z"/></svg>`;

const css = `
@font-face{font-family:Cinzel;src:url(ROOTfonts/cinzel-latin-wght-normal.woff2)format("woff2");font-weight:400 900;font-display:swap}
@font-face{font-family:Inter;src:url(ROOTfonts/inter-latin-wght-normal.woff2)format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"GFS Didot";src:url(ROOTfonts/gfs-didot-greek-400-normal.woff2)format("woff2");font-display:swap;unicode-range:U+370-3FF}
@font-face{font-family:"Reem Kufi";src:url(ROOTfonts/reem-kufi-arabic-wght-normal.woff2)format("woff2");font-weight:400 700;font-display:swap;unicode-range:U+600-6FF,U+FB50-FEFF}
@font-face{font-family:Plex;src:url(ROOTfonts/ibm-plex-sans-arabic-arabic-400-normal.woff2)format("woff2");font-weight:400;font-display:swap;unicode-range:U+600-6FF,U+FB50-FEFF}
@font-face{font-family:Plex;src:url(ROOTfonts/ibm-plex-sans-arabic-arabic-600-normal.woff2)format("woff2");font-weight:600;font-display:swap;unicode-range:U+600-6FF,U+FB50-FEFF}
:root{color-scheme:light;--sun:#E2581F;--paper:#F7F2EA;--white:#fff;--ink:#1b1b1b;--soft:#555250;--line:#1b1b1b;--head:Cinzel,"Reem Kufi",Georgia,serif;--body:Inter,Plex,system-ui,sans-serif}
[lang=ar]{--head:"Reem Kufi",Cinzel,Tahoma,sans-serif;--body:Plex,Inter,Tahoma,sans-serif}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:76px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 var(--body);overflow-x:clip}
[lang=ar] body,body[lang=ar]{line-height:1.75}
img{display:block;max-width:100%}
a{color:inherit}
h1,h2,h3,p{margin:0}
h1,h2{font-family:var(--head);font-weight:700;line-height:1.08;text-wrap:balance}
[lang=ar] h1,[lang=ar] h2{line-height:1.35}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.wrap{max-width:1240px;margin-inline:auto;padding-inline:max(5vw,16px)}
.skip{position:absolute;inset-inline-start:-999px}.skip:focus{inset-inline-start:16px;top:12px;z-index:9;background:var(--white);padding:10px 16px}

header{position:sticky;top:0;z-index:5;background:var(--sun)}
header .wrap{display:flex;align-items:center;gap:8px 26px;min-height:64px}
.logo{display:flex;align-items:center;gap:10px;font:700 22px/1 Cinzel,serif;letter-spacing:.08em;text-decoration:none;margin-inline-end:auto;min-height:44px}
.logo svg{height:42px;width:36px}
nav{display:flex;gap:4px 24px}
nav a,.tongue{font-weight:600;font-size:15px;text-decoration:none;display:inline-flex;align-items:center;min-height:44px}
nav a:hover,.tongue:hover{text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px}

.hero{background:var(--sun);overflow:hidden}
.hero .wrap{padding-top:clamp(28px,4.4vw,60px);display:grid;justify-items:center;text-align:center;gap:16px;position:relative;z-index:1}
.hero h1{font-size:clamp(32px,4.9vw,58px);max-width:19ch}
.hero p{font-size:clamp(17px,1.5vw,20px);font-weight:500}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5em;min-height:46px;padding:8px 20px;background:var(--ink);color:var(--white);font-weight:600;font-size:16px;text-decoration:none;border-radius:4px;transition:background .15s}
.btn:hover{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.stage{position:relative;margin-top:clamp(26px,3vw,44px);direction:ltr}
.stage::before{content:"";position:absolute;left:50%;bottom:0;width:clamp(520px,72vw,1120px);aspect-ratio:2;border-radius:999vw 999vw 0 0;background:var(--paper);transform:translateX(-50%);box-shadow:0 0 0 clamp(22px,3vw,46px) #f7f2ea38,0 0 0 clamp(48px,6.6vw,100px) #f7f2ea24}
.cols{position:relative;display:flex;justify-content:center;align-items:flex-end;gap:clamp(10px,1.35vw,22px);padding-inline:clamp(10px,1.4vw,22px)}
.cols a{flex:0 0 clamp(128px,12.6vw,214px);transition:transform .2s}
.cols a:hover{transform:translateY(-10px)}
.cols img{width:100%;height:auto;aspect-ratio:2/3;object-fit:cover;box-shadow:7px 0 0 #1b1b1b2e}
.cols a:nth-child(4){flex-basis:clamp(150px,15.4vw,262px)}
.cols a:nth-child(3),.cols a:nth-child(5){flex-basis:clamp(138px,13.8vw,236px)}
.key{position:relative;height:34px;background:var(--ink) url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="38" height="34"><path d="M0 28H5V7H32V21H17V14H25M5 28H38" fill="none" stroke="#E2581F" stroke-width="2.4"/></svg>')}") repeat-x center}

section{padding-block:clamp(48px,6vw,92px)}
.top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 48px;align-items:end;margin-bottom:clamp(24px,3vw,42px)}
h2{font-size:clamp(28px,3.4vw,44px)}
.top p{font-size:17px;max-width:60ch}
.wall{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(28px,3vw,44px) clamp(16px,2vw,28px)}
.item{display:flex;flex-direction:column;gap:6px;grid-column:span 2}
.item.big{grid-column:span 3}
.pic{display:block;overflow:hidden;margin-bottom:8px}
.pic img{width:100%;height:auto;transition:transform .35s}
.item:hover .pic img{transform:scale(1.03)}
h3{font:700 20px/1.25 var(--body)}
.big h3{font-size:24px}
.item .kind{font-size:15px;color:var(--soft)}
.item .txt{max-width:56ch}
.acts{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;margin-top:auto;padding-top:8px}
.more{font-weight:600;font-size:15px;min-height:44px;display:inline-flex;align-items:center;text-underline-offset:5px}
.more:hover{text-decoration-thickness:2px}

#kits{background:var(--ink);color:var(--white)}
#kits .kind{color:#c9c5bf}
#kits .btn{background:var(--sun);color:var(--ink)}#kits .btn:hover{background:var(--white);box-shadow:none}
#kits :focus-visible{outline-color:var(--sun)}
.kits{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(28px,3vw,42px) clamp(14px,1.8vw,24px)}
.kits .item{grid-column:auto}
.kits .acts{gap:8px;margin-top:0}.kits .more{flex-basis:100%;min-height:40px}
.kits .btn{padding-inline:14px;font-size:15px;min-height:44px}
.note{background:var(--sun);color:var(--ink);padding:clamp(18px,2vw,28px);display:flex;flex-direction:column;justify-content:space-between;gap:24px;aspect-ratio:1;align-self:start}
.note b{font:700 clamp(22px,2.3vw,32px)/1.15 var(--head)}
[lang=ar] .note b{line-height:1.4}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}.two .item{grid-column:auto}

#how{background:var(--sun)}
.steps{list-style:none;margin:0 0 clamp(40px,5vw,72px);padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px 40px}
.steps li{border-top:4px solid var(--ink);padding-top:16px}
.steps h3{font-size:22px;margin-bottom:6px}
.faq{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:20px 40px}
.faq h2{font-size:clamp(24px,2.4vw,32px)}
.faq dl{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 40px}
dt{font-weight:700;font-size:17px}dd{margin:4px 0 0}

footer{background:var(--ink);color:var(--white);padding-block:44px}
footer .wrap{display:flex;flex-wrap:wrap;align-items:center;gap:18px 32px}
footer .logo svg{height:64px;width:54px}
footer .logo span{display:grid;gap:7px}
footer small{font:400 13px/1 "GFS Didot","Reem Kufi",serif;letter-spacing:0;color:#ff9a6b;display:flex;gap:10px;direction:ltr}
footer a:not(.logo){min-height:44px;display:inline-flex;align-items:center;text-underline-offset:5px}
footer :focus-visible{outline-color:var(--sun)}

@media(max-width:900px){.kits{grid-template-columns:repeat(3,minmax(0,1fr))}.item,.item.big{grid-column:span 3}.top{grid-template-columns:minmax(0,1fr)}.faq{grid-template-columns:minmax(0,1fr)}}
@media(max-width:720px){header .wrap{flex-wrap:wrap;padding-top:6px}nav{order:3;flex-basis:100%;overflow-x:auto;gap:20px;scrollbar-width:none}nav a{flex:none;min-height:40px}html{scroll-padding-top:120px}.kits{grid-template-columns:repeat(2,minmax(0,1fr))}.steps,.two{grid-template-columns:minmax(0,1fr)}.cols a:nth-child(1),.cols a:nth-child(7){display:none}}
@media(max-width:560px){.wall{grid-template-columns:minmax(0,1fr)}.item,.item.big{grid-column:auto}.faq dl{grid-template-columns:minmax(0,1fr)}.kits .btn{width:100%}.kits h3{font-size:18px}.note{padding:14px}.note span{font-size:14px;line-height:1.4}.note{gap:8px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
`;

function build(t) {
  const ar = t.lang === 'ar';
  const img = (n) => `${t.root}img/${n}.webp`;
  const money = (p) => `<bdi>$${p}</bdi>`;
  const buy = (code, price, name) => `<a class="btn" href="${checkout(code)}" aria-label="${esc(`${t.buy} ${name}, $${price} (${t.opens})`)}">${t.buy} ${money(price)}</a>`;
  const more = (code, name) => `<a class="more" href="${page(code)}" aria-label="${esc(`${t.details}: ${name}`)}">${t.details}</a>`;

  // Two wide, three narrow, repeated. A short last row is widened so there is never a gap.
  const span = (i, n) => {
    const at = i % 5; const start = i - at; const left = n - start;
    if (at < 2) return left === 1 ? ' big' : ' big';
    return left < 5 && left === 4 ? ' big' : '';
  };
  const wall = live.map((p, i) => `<article class="item${span(i, live.length)}"><a class="pic" href="${page(p.code)}" tabindex="-1" aria-hidden="true"><img src="${img(p.img)}" width="1100" height="619" alt="" loading="lazy"></a><h3 lang="en" dir="ltr" style="text-align:start">${esc(p.name)}</h3><p class="kind">${esc(ar ? p.kindAr : p.kind)}</p><p class="txt">${esc(ar ? p.textAr : p.text)}</p><div class="acts">${buy(p.code, p.price, p.name)}${more(p.code, p.name)}</div></article>`).join('\n');

  const kitCards = kits.map((k) => {
    const name = ar ? k.nameAr : k.name;
    const pic = ar && k.ar ? `${k.slug}-ar` : `${k.slug}-en`;
    const order = ar ? ['ar', 'en'] : ['en', 'ar'];
    const main = ar && k.ar ? k.ar : k.en;
    return `<article class="item"><a class="pic" href="${page(main)}" tabindex="-1" aria-hidden="true"><img src="${img(`kit-${pic}`)}" width="600" height="600" alt="" loading="lazy"></a><h3>${esc(name)}</h3><p class="kind">${esc(ar ? k.whoAr : k.who)}</p><div class="acts">${order.filter((l) => k[l]).map((l) => `<a class="btn" href="${checkout(k[l])}" aria-label="${esc(`${t.buy} ${name}, ${t.langs[l]}, $${k.price} (${t.opens})`)}">${t.langs[l]} ${money(k.price)}</a>`).join('')}${more(main, name)}</div></article>`;
  }).join('\n');

  const arabicCards = arabic.map((p) => {
    const name = ar ? p.nameAr : p.name;
    return `<article class="item big"><a class="pic" href="${page(p.code)}" tabindex="-1" aria-hidden="true"><img src="${img(p.img)}" width="1100" height="619" alt="" loading="lazy"></a><h3>${esc(name)}</h3><p class="kind">${esc(ar ? p.kindAr : p.kind)}</p><p class="txt">${esc(ar ? p.textAr : p.text)}</p><div class="acts">${buy(p.code, p.price, name)}${more(p.code, name)}</div></article>`;
  }).join('\n');

  const front = ['07-twelve-dares', '12-stamped', '03-no-buy-2027', '01-year-end-receipt', '10-payday-quest', '05-low-tide', '02-fifty-two-postcards'];
  const cols = front.map((s) => live.find((p) => p.img === s)).filter(Boolean)
    .map((p) => `<a href="${page(p.code)}"><img src="${img(`${p.img}-pin`)}" width="460" height="690" alt="${esc(p.name)}, $${p.price}"></a>`).join('');

  const head = ([h, p]) => `<div class="top"><h2>${esc(h)}</h2><p>${esc(p)}</p></div>`;
  const sections = {
    notion: `<section id="notion"><div class="wrap">${head(t.notion)}<div class="wall">\n${wall}\n</div></div></section>`,
    kits: `<section id="kits"><div class="wrap">${head(t.kits)}<div class="kits">\n${kitCards}\n<div class="note"><b>${esc(t.kitLine)}</b><span>${esc(t.kitSub)}</span></div></div></div></section>`,
    arabic: `<section id="arabic"><div class="wrap">${head(t.arabic)}<div class="two">\n${arabicCards}\n</div></div></section>`,
  };
  const order = ar ? ['arabic', 'kits', 'notion'] : ['notion', 'kits', 'arabic'];
  const url = SITE + (ar ? 'ar/' : '');
  const items = [
    ...live.map((p) => [p.name, p.price, p.code]),
    ...kits.flatMap((k) => ['en', 'ar'].filter((l) => k[l]).map((l) => [`${k.name} Instagram kit (${T.en.langs[l]})`, k.price, k[l]])),
    ...arabic.map((p) => [p.name, p.price, p.code]),
  ];
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: items.map(([name, , code], i) => ({ '@type': 'ListItem', position: i + 1, name, url: page(code) })) });

  return { items, html: `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<script>if (location.hostname.endsWith('.github.io')) location.replace('${url}' + location.hash);</script>
<link rel="alternate" hreflang="en" href="${SITE}"><link rel="alternate" hreflang="ar" href="${SITE}ar/">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:image" content="${SITE}img/share.jpg"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#E2581F">
<link rel="icon" href="${t.root}img/icon.svg" type="image/svg+xml">
<style>${css.replace(/ROOT/g, t.root)}</style>
<script type="application/ld+json">${ld.replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#${order[0]}">${esc(t.skip)}</a>
<header><div class="wrap"><a class="logo" href="#top" aria-label="TITHEMI">${mark('#F7F2EA')}<span dir="ltr">TITHEMI</span></a><nav>${t.nav.map(([id, n]) => `<a href="#${id}">${esc(n)}</a>`).join('')}</nav><a class="tongue" lang="${t.otherLang}" hreflang="${t.otherLang}" href="${t.other}index.html">${t.otherName}</a></div></header>
<main id="top">
<div class="hero"><div class="wrap"><h1>${esc(t.h1)}</h1><p>${esc(t.lead)}</p><a class="btn" href="#${order[0]}">${esc(t.cta)}</a></div><div class="stage"><div class="cols">${cols}</div></div><div class="key"></div></div>
${order.map((s) => sections[s]).join('\n')}
<section id="how"><div class="wrap"><div class="top"><h2>${esc(t.how[0])}</h2></div><ol class="steps">${t.how[1].map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
<div class="faq"><h2>${esc(t.faqTitle)}</h2><dl>${t.faq.map(([q, a]) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join('')}</dl></div></div></section>
</main>
<footer><div class="wrap"><a class="logo" href="#top" aria-label="TITHEMI">${mark('#E2581F')}<span><span dir="ltr">TITHEMI</span><small><span>ΤΙΘΗΜΙ</span><span lang="ar" dir="rtl">تاي ثي مي</span></small></span></a><a href="https://www.instagram.com/tithemi.studio/">Instagram</a><a href="https://www.pinterest.com/rahafalzhrani001/">Pinterest</a><a href="https://rahaf2.gumroad.com/">${esc(t.all)}</a><span>${esc(t.foot)}</span></div></footer>
</body>
</html>
` };
}

const en = build(T.en); const arPage = build(T.ar);
fs.writeFileSync(path.join(OUT, 'index.html'), en.html);
fs.writeFileSync(path.join(OUT, 'ar', 'index.html'), arPage.html);
fs.writeFileSync(path.join(OUT, 'img', 'icon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#E2581F"/><path d="M14 40a18 18 0 0 1 36 0Z" fill="#F7F2EA"/><path d="M8 44h48" stroke="#1b1b1b" stroke-width="5"/><path d="M20 49v7M28 49v9M36 49v9M44 49v7" stroke="#1b1b1b" stroke-width="4" stroke-linecap="round"/></svg>`);
console.log(`${en.items.length} products on sale, ${notion.length - live.length} waiting for a Gumroad code`);
