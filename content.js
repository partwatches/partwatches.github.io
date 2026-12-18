/* ==========================================================================
   PART  —  الملف اللي بتعدّل فيه  /  THIS IS THE ONLY FILE YOU EDIT
   ==========================================================================

   عربي:
   • كل بلوك تحت، من { لحد }, هو ساعة واحدة في الموقع.
   • عشان تغيّر أي حاجة: غيّر الكلام اللي بين علامتين التنصيص "..." بس.
   • سيب علامات التنصيص " والفواصل , والأقواس { } [ ] زي ما هي.
   • بعد ما تخلص، اضغط الزر الأخضر "Commit changes" تحت خالص، والموقع
     بيتحدّث لوحده في خلال دقيقة تقريبًا.
   • الأسماء اللي بتظهر في الموقع إنجليزي، زي ما هي. عدّل الأرقام والكلام
     اللي جوه "..." براحتك.

   English:
   • Each block below, from { to }, is one watch on the site.
   • To change something, change only the text between the "quotes".
   • Leave the quotes " , the commas and the brackets { } [ ] where they are.
   • When you are done press the green "Commit changes" button at the bottom.
     The site updates itself in about a minute.

   مثال سريع / quick example:
       price: "1,250 ج.م",     ← غيّر 1,250 بس، وسيب ج.م
   ========================================================================== */

window.PART = {

  /* ==========================================================================
     الساعات  /  THE WATCHES
     كل ساعة جوه { } لوحدها. أول صورة هي صورة الكارت، والباقي صور زيادة
     بتظهر في صفحة الساعة. الموقع بيعرض ٨ ساعات.
     ========================================================================== */
  watches: [

    /* ------------------------- 1 - Rolex Land Dweller ------------------------- */
    {
      // الاسم اللي بيظهر تحت الصورة / the name under the photo
      name: "Rolex Land Dweller",

      // السعر — غيّر الرقم بس وسيب "ج.م" / price — change the number only
      price: "405 ج.م",

      // السعر قبل الخصم (بيظهر مشطوب) / the price before the discount (shown struck through)
      was: "540 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Stainless steel • clear dial details • an everyday design",

      // الفقرة اللي في صفحة الساعة / the paragraph in the detail view
      description: "A balanced piece with quiet details and a metal bracelet that wears comfortably from morning to evening.",

      // المواصفات الأربعة — غيّر اللي بعد النقطتين : بس
      // the four spec lines — change only the text after the colon
      specs: {
        Strap: "Silver stainless steel with a comfortable clasp",
        Dial: "Silver dial with applied details and a balanced bezel",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور — اكتب أسماء الصور زي ما هي في الريبو بالظبط
      // photos — exact filenames as they are in the repo
      images: [
        "watch-01.webp",
        "watch-01b.webp",
        "watch-01c.webp",
        "watch-01d.webp",
        "watch-01e.webp"
      ]
    },

    /* ------------------------- 2 - OMEGA Worldtimer ------------------------- */
    {
      // الاسم اللي بيظهر تحت الصورة / the name under the photo
      name: "OMEGA Worldtimer",

      // السعر — غيّر الرقم بس وسيب "ج.م" / price — change the number only
      price: "638 ج.م",

      // السعر قبل الخصم (بيظهر مشطوب) / the price before the discount (shown struck through)
      was: "850 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Dark dial • quiet gold accents • clear hands",

      // الفقرة اللي في صفحة الساعة / the paragraph in the detail view
      description: "An elegant contrast between a dark dial and light gold accents that brings the details out clearly.",

      // المواصفات الأربعة — غيّر اللي بعد النقطتين : بس
      specs: {
        Strap: "Solid metal with a secure clasp",
        Dial: "Dark dial with clear markers and hands",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-02.webp",
        "watch-02b.webp",
        "watch-02c.webp",
        "watch-02d.webp"
      ]
    },

    /* ------------------------- 3 - Rolex Milgauss ------------------------- */
    {
      // الاسم / name
      name: "Rolex Milgauss",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "495 ج.م",

      // السعر قبل الخصم (بيظهر مشطوب) / the price before the discount (shown struck through)
      was: "660 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Modern and quiet • clear glass • steady presence",

      // الفقرة / the paragraph in the detail view
      description: "A modern design without complication, simple and legible, at home with casual and lightly formal looks.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Comfortable everyday bracelet",
        Dial: "Balanced details and clean glass",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-03.webp",
        "watch-03b.webp"
      ]
    },

    /* ------------------------- 4 - Dweller Carbon ------------------------- */
    {
      // الاسم / name
      name: "Dweller Carbon",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "225 ج.م",

      // السعر قبل الخصم (بيظهر مشطوب) / the price before the discount (shown struck through)
      was: "300 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Classic and balanced • easy to read • made for occasions",

      // الفقرة / the paragraph in the detail view
      description: "A simple classic presence that adds a neat, elegant note to any look.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Refined bracelet with an adjustable fit",
        Dial: "Clear dial with a quiet finish",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-04.webp",
        "watch-04b.webp",
        "watch-04c.webp"
      ],

      // سيبها true للصور اللي متصوّرة على خلفية سادة / true softens the
      // edges of a photo shot on a plain background
      fade: false
    },

    /* ------------------------- 5 - Rolex Datejust ------------------------- */
    {
      // الاسم / name
      name: "Rolex Datejust",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "270 ج.م",

      // السعر قبل الخصم (بيظهر مشطوب) / the price before the discount (shown struck through)
      was: "360 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Fine details • balanced case • comfortable every day",

      // الفقرة / the paragraph in the detail view
      description: "A piece that pairs clean lines with a solid case for comfort through the day.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Sturdy bracelet, comfortable on the wrist",
        Dial: "Clear dial details and a balanced bezel",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-05.webp",
        "watch-05b.webp"
      ]
    },

    /* ------------------------- 6 - Rolex Blue Ocean ------------------------- */
    {
      // الاسم / name
      name: "Rolex Blue Ocean",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "495 ج.م",

      // السعر قبل الخصم (بيظهر مشطوب) / the price before the discount (shown struck through)
      was: "660 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Elegant dark look • bold hands • clear presence",

      // الفقرة / the paragraph in the detail view
      description: "A considered balance of colour and detail that gives the watch an elegant look for evenings out.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Refined bracelet with a comfortable clasp",
        Dial: "Dark dial with comfortable contrast",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-06.webp",
        "watch-06b.webp",
        "watch-06c.webp",
        "watch-06d.webp"
      ]
    },

    /* ------------------------- 7 - Patek Philippe ------------------------- */
    {
      // الاسم / name
      name: "Patek Philippe",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "398 ج.م",

      // السعر قبل الخصم (بيظهر مشطوب) / the price before the discount (shown struck through)
      was: "530 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Simple modern design • light on the wrist • practical",

      // الفقرة / the paragraph in the detail view
      description: "A good choice for anyone who prefers practical simplicity, with clear details that are easy to style.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Practical bracelet with balanced weight",
        Dial: "Clean dial with clear hands",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: [
        "watch-07.webp",
        "watch-07b.webp",
        "watch-07c.webp"
      ]
    },

    /* ------------------------- 8 - PART Model 08 ------------------------- */
    {
      // الاسم / name
      name: "PART Model 08",

      // السعر — غيّر الرقم بس / price — change the number only
      price: "1,600 ج.م",

      // سطر صغير تحت السعر / one short line under the price
      short: "Quiet luxury • precise finish • a special choice",

      // الفقرة / the paragraph in the detail view
      description: "A distinctive piece from the PART selection, with balanced details that suit gifts and special occasions.",

      // المواصفات / the four spec lines
      specs: {
        Strap: "Carefully finished bracelet, comfortable fit",
        Dial: "Balanced details and an elegant bezel",
        Movement: "Precise quartz",
        "Water resistance": "Resistant to everyday splashes"
      },

      // الصور / photos
      images: []
    }

  ],

  /* ==========================================================================
     إعدادات الموقع  /  SITE SETTINGS
     مش لازم تلمسها إلا لو عايز تغيّر اللينكات.
     You do not need to touch this unless you want to change the links.
     ========================================================================== */
  site: {

    // نسبة الخصم اللي بتظهر في البادج على كل ساعة.
    // عايز تقفل السيل؟ خلّي الرقم 0 — البادج والسعر المشطوب هيختفوا، والسعر الحالي يفضل زي ما هو.
    // the sale percentage shown in the badge on every watch.
    // set it to 0 to switch the sale off: no badge and no struck-through price, current prices stay.
    salePercent: 25,

    // السطر اللي بيظهر تحت السعر في كل كارت: إيه اللي بييجي مع الأوردر.
    // عايز تغيّره؟ غيّر الكلام اللي بين علامتين التنصيص بس. سيبها فاضية "" وهيختفي السطر.
    // the line under the price on every card: what comes with the order.
    // change only the text between the quotes; leave it empty "" to hide the line.
    orderIncludes: "كل أوردر بييجي: الساعة + البوكس + الشنطة + بطارية زيادة",

    // سطر الضمان اللي بيظهر تحت سطر الأوردر في صفحة الساعة.
    // عايز تغيّره؟ غيّر الكلام اللي بين علامتين التنصيص بس. سيبها فاضية "" وهيختفي السطر.
    // the warranty line under the order line in the watch detail view.
    // change only the text between the quotes; leave it empty "" to hide the line.
    orderWarranty: "ضمان ضد عيوب الصناعة",

    // الشحن — التوصيل للمنزل بس، لحد 2 كيلو. غيّر الرقم اللي جنب المحافظة وبس.
    // shipping — home delivery only, up to 2 kg. Change the number next to a governorate to update it.
    shipping: {
      note: "توصيل للمنزل — لحد 2 كيلو",
      areas: [
        { name: "القاهرة", price: 80 },
        { name: "الجيزة", price: 80 },
        { name: "مدن جديدة / أطراف القاهرة والجيزة (أكتوبر، التجمع، الرحاب، مدينتي، الشروق، العبور، الشيخ زايد)", price: 100 },
        { name: "الإسكندرية", price: 90 },
        { name: "القليوبية", price: 90 },
        // الشرقية — سعرها لوحدها، غيّر الرقم هنا وبس لو اتغيّر.
        { name: "الشرقية", price: 80 },
        { name: "الدقهلية", price: 90 },
        { name: "البحيرة", price: 90 },
        { name: "الغربية", price: 90 },
        { name: "المنوفية", price: 90 },
        { name: "كفر الشيخ", price: 90 },
        { name: "دمياط", price: 90 },
        { name: "بورسعيد", price: 100 },
        { name: "السويس", price: 100 },
        { name: "الإسماعيلية", price: 100 },
        { name: "الفيوم", price: 125 },
        { name: "بني سويف", price: 125 },
        { name: "المنيا", price: 125 },
        { name: "أسيوط", price: 125 },
        { name: "سوهاج", price: 125 },
        { name: "قنا", price: 140 },
        { name: "الأقصر", price: 140 },
        { name: "أسوان", price: 140 },
        { name: "شمال سيناء", price: 205 },
        { name: "جنوب سيناء", price: 205 },
        { name: "البحر الأحمر", price: 205 },
        { name: "مطروح", price: 205 },
        { name: "الوادي الجديد", price: 205 }
      ]
    },

    // لينك الانستجرام / Instagram link
    instagram: "https://instagram.com/part.watches",

    // لينك الواتساب / WhatsApp link
    whatsapp: "https://wa.me/201092102116",

    // الرسالة اللي بتتكتب لوحدها لما حد يضغط واتساب
    // the message that is filled in when someone taps WhatsApp
    whatsappMessage: "السلام عليكم PART، محتاج استفسار بخصوص الساعات المتاحة",

    // إيميل — سيبه فاضي لو مش عايزه يظهر / email — leave empty to hide it
    email: "",

    // اللوجو وصور/فيديو الهيدر — سيبهم زي ما هم
    // logo and header video — leave these as they are
    logo: "logo-1x.webp",
    logo2x: "logo-2x.webp",
    logo3x: "logo-3x.webp",
    heroVideo: {
      wide:     { mp4: "hero-wide.mp4",     webm: "hero-wide.webm",     poster: "hero-wide-poster.webp" },
      portrait: { mp4: "hero-portrait.mp4", webm: "hero-portrait.webm", poster: "hero-portrait-poster.webp" }
    }
  }
};

/* ==========================================================================
   الخصم  /  THE SALE
   الخصم شغّال لحد التاريخ اللي تحت. بعد كده الموقع بيرجّع سعر قبل الخصم
   لوحده، والبادج والسعر المشطوب بيختفوا — من غير ما تلمس حاجة.
   The sale runs until the time below. After it, the site puts the pre-discount
   price back by itself and the badge and the struck-through price disappear.

   التاريخ بتوقيت جرينتش (UTC). 18:00 UTC = 8:00 مساءً بتوقيت القاهرة.
   The time is UTC. 18:00 UTC = 8:00 PM in Cairo.
   ========================================================================== */
window.PART_SALE = {
  percent: 25,
  endsAt: "2026-12-20T18:00:00Z"
};

(function () {
  var S = window.PART_SALE, P = window.PART;
  if (!S || !P || !P.site) return;
  var end = Date.parse(S.endsAt);
  if (isNaN(end) || Date.now() >= end) {
    /* الخصم خلص: السعر القديم يرجع، والبادج يتقفل / sale over: base price back, badge off */
    (P.watches || []).forEach(function (w) {
      if (w && w.was) { w.price = w.was; delete w.was; }
    });
    P.site.salePercent = 0;
  }
})();
