/* بيانات المتجر — كل حاجة هنا بتتغير من مكان واحد (اسم، أرقام، منتجات، أسعار) */
window.STORE = {
  name: "كرم جروب",
  nameFull: "كرم جروب للأجهزة الكهربائية",
  tagline: "تجارة الأجهزة الكهربائية والتكييف • موزع معتمد",
  phones: ["01155556824", "01556457000", "01007356665"],
  whatsapp: "201155556824",
  address: "أسيوط – أبنوب – شارع بورسعيد أمام المحكمة",
  hours: "مفتوحين طول الوقت",
  facebook: "https://www.facebook.com/share/1ARFFDK5hR/",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("أبنوب شارع بورسعيد أمام المحكمة أسيوط"),
  delivery: [
    { id: "abnoub", label: "أبنوب (داخل المدينة)", fee: 0 },
    { id: "abnoub-villages", label: "قرى مركز أبنوب", fee: 75 },
    { id: "asyut", label: "مدينة أسيوط", fee: 120 },
    { id: "other", label: "باقي مراكز محافظة أسيوط", fee: 175 }
  ]
};

window.CATEGORIES = [
  { id: "washers", name: "غسالات", img: "assets/img/sh-sharp-frontload.webp" },
  { id: "fridges", name: "ثلاجات", img: "assets/img/sh-toshiba-fridge.webp" },
  { id: "tvs", name: "شاشات", img: "assets/img/sh-grouhy-43.webp" },
  { id: "cookers", name: "بوتاجازات", img: "assets/img/sh-lagermania-cooker.webp" },
  { id: "microwaves", name: "ميكروويف", img: "assets/img/sh-sharp-micro.webp" },
  { id: "kitchen", name: "أجهزة مطبخ صغيرة", img: "assets/img/sh-tornado-chopper.webp" },
  { id: "vacuums", name: "مكانس كهربائية", img: "assets/img/sh-tornado-vacuum.webp" },
  { id: "heaters", name: "سخانات", img: "assets/img/fb-atlantic-50.webp" }
];

window.BRANDS = ["Sharp", "Tornado", "Toshiba", "La Germania", "Fresh", "Hitachi", "Beko", "LG", "Hoover", "Haier", "Midea", "Royal", "Atlantic", "Grouhy", "Caixun", "Black & White", "Candy", "Sony"];

/* الأسعار نموذجية للعرض فقط */
window.PRODUCTS = [
  { id: "sharp-fl-9", cat: "washers", brand: "Sharp", name: "غسالة شارب فول أوتوماتيك 9 كيلو انفرتر – أسود", price: 32999, old: 35999, imgs: ["sh-sharp-frontload", "fb-sharp-washer"], badge: "الأكثر مبيعًا", rating: 4.8, specs: { "السعة": "9 كيلو", "المحرك": "J-Tech Inverter", "السرعة": "1400 لفة", "كفاءة الطاقة": "A+++", "الضمان": "سنتين من الوكيل" } },
  { id: "haier-fl-10", cat: "washers", brand: "Haier", name: "غسالة هاير فول أوتوماتيك 10 كيلو – تحكم من الموبايل", price: 34999, old: 37499, imgs: ["fb-haier-washer"], rating: 4.7, specs: { "السعة": "10 كيلو", "التحكم": "واي فاي من الموبايل", "المحرك": "Direct Motion Inverter", "الضمان": "سنتين" } },
  { id: "hitachi-fl-9", cat: "washers", brand: "Hitachi", name: "غسالة هيتاشي فول أوتوماتيك 9 كيلو – فضي", price: 31499, imgs: ["sh-hitachi-frontload"], rating: 4.6, specs: { "السعة": "9 كيلو", "السرعة": "1400 لفة", "شاشة": "ديجيتال", "الضمان": "سنتين" } },
  { id: "lg-fl-8", cat: "washers", brand: "LG", name: "غسالة إل جي فول أوتوماتيك 8 كيلو – سيلفر", price: 27999, old: 29499, imgs: ["sh-lg-frontload"], rating: 4.7, specs: { "السعة": "8 كيلو", "المحرك": "Direct Drive", "برامج": "14 برنامج", "الضمان": "سنتين" } },
  { id: "hoover-fl-8", cat: "washers", brand: "Hoover", name: "غسالة هوفر فول أوتوماتيك 8 كيلو – KG Mode", price: 22999, old: 24999, imgs: ["sh-hoover-frontload", "fb-hoover-washer"], rating: 4.5, specs: { "السعة": "8 كيلو", "ميزة": "KG Mode بيحدد المية والوقت حسب الوزن", "السرعة": "1200 لفة", "الضمان": "سنتين" } },
  { id: "toshiba-tt-12", cat: "washers", brand: "Toshiba", name: "غسالة توشيبا نصف أوتوماتيك 12 كيلو – Air Dry", price: 14999, imgs: ["sh-toshiba-twintub"], rating: 4.6, specs: { "السعة": "12 كيلو", "النوع": "حوضين", "ميزة": "تجفيف بالهواء Air Dry", "الضمان": "سنتين" } },
  { id: "tornado-tt-10", cat: "washers", brand: "Tornado", name: "غسالة تورنيدو نصف أوتوماتيك 10 كيلو – غطاء زجاج", price: 12499, old: 13299, imgs: ["sh-tornado-twintub"], rating: 4.5, specs: { "السعة": "10 كيلو", "النوع": "حوضين", "الغطاء": "زجاج مقسى", "الضمان": "5 سنين على الموتور" } },
  { id: "fresh-tt-10", cat: "washers", brand: "Fresh", name: "غسالة فريش نصف أوتوماتيك 10 كيلو – أبيض", price: 11299, imgs: ["sh-fresh-twintub"], rating: 4.4, specs: { "السعة": "10 كيلو", "النوع": "حوضين", "الضمان": "سنتين" } },

  { id: "toshiba-4d-450", cat: "fridges", brand: "Toshiba", name: "ثلاجة توشيبا 4 باب 450 لتر انفرتر – زجاج أسود", price: 60999, old: 68249, imgs: ["fb-toshiba-fridge"], badge: "عرض", rating: 4.9, specs: { "السعة": "450 لتر", "الأبواب": "4 أبواب", "الموتور": "انفرتر", "فلتر": "PureBio", "الموديل": "GR-RF611WI-PGN" } },
  { id: "toshiba-nf-355", cat: "fridges", brand: "Toshiba", name: "ثلاجة توشيبا نوفروست 355 لتر – سيلفر", price: 29999, old: 31999, imgs: ["sh-toshiba-fridge"], rating: 4.7, specs: { "السعة": "355 لتر", "النظام": "نوفروست", "الأبواب": "بابين", "الضمان": "10 سنين على الكومبريسور" } },
  { id: "beko-nf-520", cat: "fridges", brand: "Beko", name: "ثلاجة بيكو نوفروست 520 لتر – ستانلس", price: 33499, imgs: ["sh-beko-fridge"], rating: 4.6, specs: { "السعة": "520 لتر", "النظام": "نوفروست", "الأبواب": "بابين", "الضمان": "سنتين" } },

  { id: "grouhy-43", cat: "tvs", brand: "Grouhy", name: "شاشة جروهي 43 بوصة سمارت LED – Full HD", price: 9999, old: 10999, imgs: ["sh-grouhy-43", "sh-tv-wall"], badge: "سعر مميز", rating: 4.4, specs: { "المقاس": "43 بوصة", "الجودة": "Full HD", "النظام": "سمارت", "الضمان": "سنتين" } },
  { id: "haier-50", cat: "tvs", brand: "Haier", name: "شاشة هاير 50 بوصة 4K سمارت جوجل تي في", price: 18999, old: 22999, imgs: ["fb-haier-tv"], rating: 4.6, specs: { "المقاس": "50 بوصة", "الجودة": "4K UHD", "النظام": "Google TV", "الضمان": "سنتين" } },
  { id: "caixun-55", cat: "tvs", brand: "Caixun", name: "شاشة كايشن 55 بوصة 4K سمارت", price: 16999, imgs: ["fb-caixun-tv"], rating: 4.3, specs: { "المقاس": "55 بوصة", "الجودة": "4K UHD", "النظام": "سمارت", "الضمان": "سنتين" } },

  { id: "lagermania-90", cat: "cookers", brand: "La Germania", name: "بوتاجاز لاجيرمانيا 90 سم 5 شعلة – ستانلس إيطالي", price: 27999, old: 29999, imgs: ["sh-lagermania-cooker"], badge: "إيطالي", rating: 4.8, specs: { "المقاس": "90 × 60 سم", "الشعلات": "5 شعلة", "الأمان": "أمان كامل", "الفرن": "غاز + شواية" } },
  { id: "lagermania-5b", cat: "cookers", brand: "La Germania", name: "بوتاجاز لاجيرمانيا 5 شعلة – موديل جديد", price: 7999, imgs: ["fb-lagermania-cooker"], badge: "جديد", rating: 4.5, specs: { "الشعلات": "5 شعلة", "الإشعال": "ذاتي", "الضمان": "سنتين" } },
  { id: "royal-xxl", cat: "cookers", brand: "Royal", name: "بوتاجاز رويال 90 سم – فرن XXL", price: 24999, imgs: ["fb-royal-xxl", "fb-royal-cooker"], rating: 4.7, specs: { "المقاس": "90 سم", "الفرن": "أكبر مساحة داخلية XXL", "تايمر": "ديجيتال", "الضمان": "سنتين" } },
  { id: "royal-masterchef", cat: "cookers", brand: "Royal", name: "بوتاجاز رويال ماستر شيف برو – جودة إيطالية", price: 29999, imgs: ["fb-royal-masterchef", "fb-royal-cooker2"], rating: 4.8, specs: { "المقاس": "90 سم", "الشعلات": "5 شعلة", "الأمان": "أمان كامل", "الضمان": "سنتين" } },

  { id: "tornado-mw-25", cat: "microwaves", brand: "Tornado", name: "ميكروويف تورنيدو 25 لتر شواية ديجيتال – أسود", price: 7559, old: 7999, imgs: ["fb-tornado-micro", "sh-tornado-micro"], rating: 4.6, specs: { "السعة": "25 لتر", "شواية": "أيوه", "قوائم طهي": "10", "الموديل": "MOM-C25BBE-BK" } },
  { id: "midea-mw-25", cat: "microwaves", brand: "Midea", name: "ميكروويف ميديا 25 لتر انفرتر بالشواية", price: 6999, imgs: ["fb-midea-micro"], rating: 4.5, specs: { "السعة": "25 لتر", "التقنية": "انفرتر كواترو", "برامج": "6 برامج تلقائية", "شواية": "مدمجة" } },
  { id: "sharp-mw-25", cat: "microwaves", brand: "Sharp", name: "ميكروويف شارب 25 لتر ديجيتال – أسود", price: 6499, imgs: ["sh-sharp-micro"], rating: 4.6, specs: { "السعة": "25 لتر", "التحكم": "ديجيتال", "الضمان": "سنتين" } },

  { id: "tornado-airfryer", cat: "kitchen", brand: "Tornado", name: "قلاية هوائية تورنيدو بدون زيت 1550 وات – كريمي", price: 4329, old: 4699, imgs: ["fb-tornado-airfryer"], badge: "عرض", rating: 4.7, specs: { "القدرة": "1550 وات", "اللون": "كريمي × سيلفر", "الموديل": "THF-1554M-XL-CS" } },
  { id: "tornado-chopper", cat: "kitchen", brand: "Tornado", name: "كبة وفرامة تورنيدو 2 لتر", price: 1899, imgs: ["sh-tornado-chopper"], rating: 4.5, specs: { "السعة": "2 لتر", "السكاكين": "ستانلس 4 ريشة" } },
  { id: "bw-chopper", cat: "kitchen", brand: "Black & White", name: "كبة بلاك آند وايت 1.5 لتر", price: 1650, imgs: ["sh-bw-chopper"], rating: 4.3, specs: { "السعة": "1.5 لتر", "القدرة": "500 وات" } },
  { id: "bw-iron", cat: "kitchen", brand: "Black & White", name: "مكواة بخار بلاك آند وايت 2400 وات", price: 1399, imgs: ["sh-bw-iron"], rating: 4.4, specs: { "القدرة": "2400 وات", "القاعدة": "سيراميك" } },
  { id: "tornado-iron", cat: "kitchen", brand: "Tornado", name: "مكواة بخار تورنيدو 2200 وات – أحمر", price: 1199, imgs: ["sh-tornado-iron"], rating: 4.3, specs: { "القدرة": "2200 وات", "بخار": "مستمر + دفعة بخار" } },

  { id: "hitachi-vac", cat: "vacuums", brand: "Hitachi", name: "مكنسة هيتاشي 1800 وات – 18 لتر برميل", price: 6999, imgs: ["sh-hitachi-vacuum"], rating: 4.6, specs: { "القدرة": "1800 وات", "السعة": "18 لتر" } },
  { id: "tornado-vac", cat: "vacuums", brand: "Tornado", name: "مكنسة تورنيدو 1800 وات – 18 لتر", price: 4999, old: 5399, imgs: ["sh-tornado-vacuum"], rating: 4.5, specs: { "القدرة": "1800 وات", "السعة": "18 لتر", "فلتر": "HEPA" } },

  { id: "atlantic-50", cat: "heaters", brand: "Atlantic", name: "سخان أتلانتيك كهرباء 50 لتر – Concept", price: 6499, imgs: ["fb-atlantic-50"], badge: "فرنسي", rating: 4.7, specs: { "السعة": "50 لتر", "المنشأ": "تكنولوجيا فرنسية", "الضمان": "5 سنين على الخزان" } },
  { id: "atlantic-digital", cat: "heaters", brand: "Atlantic", name: "سخان أتلانتيك ديجيتال 50 لتر", price: 8999, imgs: ["fb-atlantic-range"], rating: 4.6, specs: { "السعة": "50 لتر", "التحكم": "ديجيتال", "الضمان": "5 سنين" } }
];

window.OFFERS = [
  { img: "fb-cashback", title: "كاش باك أكتر مع العربي", text: "هدايا بقيمة لحد 8000 جنيه على مشترياتك" },
  { img: "fb-cashback-2500", title: "اشتري من 40,000 لـ 69,999", text: "واحصل على منتج هدية بقيمة 2500 جنيه" },
  { img: "fb-cashback-5000", title: "اشتري من 70,000 لـ 99,999", text: "واحصل على منتج هدية بقيمة 5000 جنيه" },
  { img: "fb-cashback-8000", title: "اشتري من 100,000 فأكثر", text: "واحصل على منتج هدية بقيمة 8000 جنيه" },
  { img: "fb-fresh-range", title: "عروض فريش", text: "قسيمة شراء لحد 1000 جنيه" }
];
