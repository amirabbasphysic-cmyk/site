export type Language = 'en' | 'fa';

export type MenuCategoryKey = 'specialty' | 'espresso' | 'signature' | 'cold' | 'pastries';

export interface LocalizedText {
  en: string;
  fa: string;
}

export interface BrewSpecs {
  dose: LocalizedText;
  yield: LocalizedText;
  temperature: LocalizedText;
  time: LocalizedText;
  method: LocalizedText;
}

export interface MenuItem {
  id: string;
  en: {
    name: string;
    notes: string;
    origin: string;
    price: string;
  };
  fa: {
    name: string;
    notes: string;
    origin: string;
    price: string;
  };
  story: LocalizedText;
  specs: BrewSpecs;
}

export interface GalleryItem {
  id: string;
  index: string;
  image: string;
  alt: LocalizedText;
  caption: LocalizedText;
  detail: LocalizedText;
  span: 'wide' | 'narrow';
  aspectClass: string;
}

export interface JournalEntry {
  id: string;
  date: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText;
  readingTime: LocalizedText;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_pourover_1797964688954.jpg',
  story: '/src/assets/images/story_interior_1797964688303.jpg',
  basaltBar: '/src/assets/images/gallery_basalt_bar_1797964689747.jpg',
  dripper: '/src/assets/images/gallery_dripper_1797964690270.jpg',
  cardamomTonic: '/src/assets/images/gallery_cardamom_tonic_1797964689235.jpg',
  listeningLounge: '/src/assets/images/gallery_listening_lounge_1797964690139.jpg',
} as const;

export const translations = {
  en: {
    brand: 'SĀYA',
    nav_home: 'Home',
    nav_story: 'Our Story',
    nav_menu: 'Menu',
    nav_experience: 'Experience',
    nav_gallery: 'Gallery',
    nav_contact: 'Contact',
    hero_eyebrow: 'Specialty Coffee House — Est. 2025',
    hero_title: 'SĀYA',
    hero_subtitle: 'The Architecture of Quiet Ritual',
    hero_cta_menu: 'Explore Menu',
    hero_cta_story: 'Our Story',
    story_eyebrow: 'Our Philosophy',
    story_title: 'Shadow, Light, and the Unhurried Pour',
    story_p1:
      'Named after the Persian word for shadow, SĀYA is conceived as a quiet architectural sanctuary away from the velocity of the city. Here, honed black basalt, charred timber, and muted bronze light frame the sensory ritual of specialty coffee.',
    story_p2:
      'We partner directly with high-altitude micro-lots across Ethiopia, Colombia, and Panama, roasting in small batches to preserve delicate floral aromatics and terroir clarity. Every cup is measured to the tenth of a gram and extracted with calm precision.',
    story_stat_1: 'SCA Cupping Score',
    story_stat_2: 'Average Elevation',
    story_stat_3: 'Small-Batch Drum',
    menu_eyebrow: 'Curated Offerings',
    menu_title: 'The Menu',
    menu_subtitle:
      'Seasonal single-origin harvests, precision espresso extractions, and house-made botanical infusions.',
    menu_hint: 'Select any offering to inspect its extraction notes.',
    tab_specialty: 'Specialty Coffee',
    tab_espresso: 'Espresso-Based',
    tab_signature: 'Signature',
    tab_cold: 'Cold Drinks',
    tab_pastries: 'Pastries',
    exp_eyebrow: 'The Craft',
    exp_title: 'Three Pillars of Extraction',
    exp_1_title: 'Single-Origin Terroir',
    exp_1_desc:
      'Traceable micro-lots harvested at peak ripeness from volcanic soils, celebrating the distinct mineral and floral character of each region.',
    exp_2_title: 'Precision Roasting',
    exp_2_desc:
      'Light-to-medium Nordic-inspired roast profiles monitored via real-time thermodynamics to unlock natural sweetness without bitterness.',
    exp_3_title: 'Ritual Extraction',
    exp_3_desc:
      'Remineralized water, hand-calibrated grinders, and unhurried pour-over choreography designed to honor every gram of coffee.',
    gal_eyebrow: 'Atmosphere',
    gal_title: 'Quiet Architecture',
    gal_hint: 'Select a photograph to view closer.',
    contact_eyebrow: 'Visit Us',
    contact_title: 'Flagship Sanctuary',
    contact_addr_label: 'Address',
    contact_addr_val: 'No. 14, Fereshteh St., Elahieh, Tehran',
    contact_hours_label: 'Opening Hours',
    contact_hours_val: 'Daily — 08:00 to 23:00',
    contact_concierge_label: 'Concierge',
    contact_email: 'hello@sayacoffee.com',
    contact_phone: '+98 21 2265 0014',
    contact_instagram: 'Instagram',
    contact_journal: 'Journal',
    map_caption: '35.7921° N, 51.4256° E — Elahieh Flagship',
    map_street_primary: 'Fereshteh St.',
    map_street_cross: 'Valiasr Ave.',
    map_district: 'Elahieh',
    footer_copy: '© 2025 SĀYA Specialty Coffee House. All rights reserved.',
    modal_dose: 'Dose',
    modal_yield: 'Yield',
    modal_temp: 'Temperature',
    modal_time: 'Duration',
    modal_method: 'Vessel',
    modal_close: 'Close',
    modal_save: 'Save to Tasting List',
    modal_saved: 'Saved to Tasting List',
    modal_prev: 'Previous',
    modal_next: 'Next',
    journal_title: 'Seasonal Dispatches',
    journal_subtitle: 'Notes on architecture, roasting curves, and harvest provenance from our Elahieh sanctuary.',
    saved_label: 'Saved',
    copied_email: 'Email copied to clipboard',
    copied_phone: 'Phone number copied',
    copied_coords: 'Coordinates copied',
    copied_instagram: 'Handle @sayacoffee copied',
  },
  fa: {
    brand: 'سایه',
    nav_home: 'خانه',
    nav_story: 'داستان ما',
    nav_menu: 'منو',
    nav_experience: 'تجربه',
    nav_gallery: 'گالری',
    nav_contact: 'تماس',
    hero_eyebrow: 'خانه قهوه تخصصی — تأسیس ۲۰۲۵',
    hero_title: 'سایه',
    hero_subtitle: 'معماریِ آیینِ آرامش',
    hero_cta_menu: 'مشاهده منو',
    hero_cta_story: 'داستان ما',
    story_eyebrow: 'فلسفه ما',
    story_title: 'سایه، نور و عصاره‌گیریِ بی‌شتاب',
    story_p1:
      'سایه پناهگاهی معماری‌شده به دور از هیاهوی شهر است؛ فضایی که در آن سنگ بازالت سیاه، چوب سوخته و نور برنزِ ملایم، آیین حسیِ قهوه تخصصی را قاب می‌گیرند.',
    story_p2:
      'ما مستقیماً با مزارع مرتفع اتیوپی، کلمبیا و پاناما همکاری می‌کنیم و دانه‌ها را در دسته‌های کوچک برشته می‌سازیم تا عطرهای گلی و اصالت خاستگاه حفظ شود. هر فنجان با دقت دهم گرم وزن‌کشی و عصاره‌گیری می‌شود.',
    story_stat_1: 'امتیاز کیفی SCA',
    story_stat_2: 'میانگین ارتفاع',
    story_stat_3: 'رستری دسته‌ای کوچک',
    menu_eyebrow: 'انتخاب‌های ویژه',
    menu_title: 'منو',
    menu_subtitle:
      'محصولات فصلی تک‌خاستگاه، عصاره‌گیری دقیق اسپرسو و نوشیدنی‌های گیاهی دست‌ساز.',
    menu_hint: 'برای مشاهده جزئیات عصاره‌گیری هر آیتم، آن را انتخاب کنید.',
    tab_specialty: 'قهوه تخصصی',
    tab_espresso: 'بر پایه اسپرسو',
    tab_signature: 'امضای سایه',
    tab_cold: 'نوشیدنی سرد',
    tab_pastries: 'شیرینی‌ها',
    exp_eyebrow: 'هنر ساخت',
    exp_title: 'سه ستون عصاره‌گیری',
    exp_1_title: 'اصالت خاستگاه',
    exp_1_desc:
      'دانه‌های قابل ردیابی برداشت‌شده در اوج رسیدگی از خاک‌های آتشفشانی، با طعمی متمایز از هر منطقه.',
    exp_2_title: 'برشته‌کاری دقیق',
    exp_2_desc:
      'پروفیل‌های برشته‌کاری روشن تا متوسط با کنترل ترمودینامیکی برای آزادسازی شیرینی طبیعی بدون تلخی.',
    exp_3_title: 'آیین دم‌آوری',
    exp_3_desc:
      'آب معدنی‌شده، آسیاب‌های کالیبره‌شده دستی و دم‌آوری آرام برای احترام به هر گرم قهوه.',
    gal_eyebrow: 'فضا و اتمسفر',
    gal_title: 'معماریِ خاموش',
    gal_hint: 'برای مشاهده بزرگ‌تر روی هر تصویر کلیک کنید.',
    contact_eyebrow: 'ملاقات با ما',
    contact_title: 'شعبه مرکزی',
    contact_addr_label: 'نشانی',
    contact_addr_val: 'تهران، الهیه، خیابان فرشته، پلاک ۱۴',
    contact_hours_label: 'ساعات کاری',
    contact_hours_val: 'همه‌روزه — ۰۸:۰۰ تا ۲۳:۰۰',
    contact_concierge_label: 'ارتباط',
    contact_email: 'hello@sayacoffee.com',
    contact_phone: '+98 21 2265 0014',
    contact_instagram: 'اینستاگرام',
    contact_journal: 'ژورنال',
    map_caption: '۳۵.۷۹۲۱° شمالی، ۵۱.۴۲۵۶° شرقی — شعبه الهیه',
    map_street_primary: 'خیابان فرشته',
    map_street_cross: 'خیابان ولیعصر',
    map_district: 'الهیه',
    footer_copy: '© ۲۰۲۵ خانه قهوه تخصصی سایه. تمامی حقوق محفوظ است.',
    modal_dose: 'میزان دانه',
    modal_yield: 'خروجی',
    modal_temp: 'دمای آب',
    modal_time: 'زمان',
    modal_method: 'ابزار دم‌آوری',
    modal_close: 'بستن',
    modal_save: 'افزودن به فهرست طعم',
    modal_saved: 'در فهرست طعم ذخیره شد',
    modal_prev: 'قبلی',
    modal_next: 'بعدی',
    journal_title: 'یادداشت‌های فصلی',
    journal_subtitle: 'تأملاتی درباره معماری، منحنی‌های برشته‌کاری و خاستگاه برداشت در پناهگاه الهیه.',
    saved_label: 'ذخیره‌شده',
    copied_email: 'نشانی ایمیل کپی شد',
    copied_phone: 'شماره تماس کپی شد',
    copied_coords: 'مختصات جغرافیایی کپی شد',
    copied_instagram: 'نشانی @sayacoffee کپی شد',
  },
} as const;

export const menuData: Record<MenuCategoryKey, MenuItem[]> = {
  specialty: [
    {
      id: 'ethiopia-guji',
      en: {
        name: 'Ethiopia Guji Hambela',
        notes: 'Jasmine blossom, bergamot, white peach',
        origin: 'Washed · 2,100m · V60',
        price: '$8.50',
      },
      fa: {
        name: 'اتیوپی گوجی هامبلا',
        notes: 'شکوفه یاس، برگاموت، هلوی سفید',
        origin: 'شسته · ۲۱۰۰ متر · V60',
        price: '۸.۵۰ دلار',
      },
      story: {
        en: 'Grown beneath native shade trees in southern Guji and slowly dried on raised African beds for 14 days to preserve luminous citrus clarity.',
        fa: 'در سایه درختان بومی جنوب گوجی پرورش یافته و طی ۱۴ روز روی تخت‌های مرتفع خشک شده تا شفافیت مرکباتی و رایحه گلی آن حفظ شود.',
      },
      specs: {
        dose: { en: '16.0 g', fa: '۱۶.۰ گرم' },
        yield: { en: '255 g', fa: '۲۵۵ گرم' },
        temperature: { en: '93°C', fa: '۹۳ درجه' },
        time: { en: '2:45', fa: '۲:۴۵' },
        method: { en: 'Ceramic V60', fa: 'دریپر سرامیکی V60' },
      },
    },
    {
      id: 'panama-geisha',
      en: {
        name: 'Panama Boquete Geisha',
        notes: 'Mandarin zest, honeysuckle, silky tea body',
        origin: 'Natural · 1,850m · Kalita',
        price: '$14.00',
      },
      fa: {
        name: 'پاناما بوکته گیشا',
        notes: 'پوست نارنگی، پیچ امین‌الدوله، بافت ابریشمی',
        origin: 'طبیعی · ۱۸۵۰ متر · کالیتا',
        price: '۱۴.۰۰ دلار',
      },
      story: {
        en: 'A micro-lot harvested from the misty volcanic ridges of Volcán Barú. Lightly roasted to showcase delicate white tea texture and stone-fruit aromatics.',
        fa: 'میکرولاتی از دامنه‌های مه‌آلود آتشفشان بارو که با برشته‌کاری روشن، بافت ظریف چای سفید و عطر میوه‌های هسته‌دار را آشکار می‌سازد.',
      },
      specs: {
        dose: { en: '15.0 g', fa: '۱۵.۰ گرم' },
        yield: { en: '240 g', fa: '۲۴۰ گرم' },
        temperature: { en: '92°C', fa: '۹۲ درجه' },
        time: { en: '2:55', fa: '۲:۵۵' },
        method: { en: 'Kalita Wave', fa: 'کالیتا ویو' },
      },
    },
    {
      id: 'colombia-huila',
      en: {
        name: 'Colombia Huila Pink Bourbon',
        notes: 'Blood orange, hibiscus, cane sugar',
        origin: 'Honey · 1,900m · Origami',
        price: '$9.50',
      },
      fa: {
        name: 'کلمبیا هویلا پینک بوربون',
        notes: 'پرتقال خونی، چای ترش، نیشکر',
        origin: 'عسلی · ۱۹۰۰ متر · اوریگامی',
        price: '۹.۵۰ دلار',
      },
      story: {
        en: 'Rare Pink Bourbon cherries pulped with intact mucilage for a syrupy honey finish balanced by sparkling blood-orange acidity.',
        fa: 'گیلاس‌های کمیاب پینک بوربون که با فرآوری عسلی، شیرینی شربتی و اسیدیته درخشان پرتقال خونی را در کنار هم قرار می‌دهند.',
      },
      specs: {
        dose: { en: '16.5 g', fa: '۱۶.۵ گرم' },
        yield: { en: '260 g', fa: '۲۶۰ گرم' },
        temperature: { en: '94°C', fa: '۹۴ درجه' },
        time: { en: '2:35', fa: '۲:۳۵' },
        method: { en: 'Origami Porcelain', fa: 'اوریگامی چینی' },
      },
    },
    {
      id: 'kenya-nyeri',
      en: {
        name: 'Kenya Nyeri SL28',
        notes: 'Blackcurrant, rhubarb, vibrant acidity',
        origin: 'Washed · 1,950m · Chemex',
        price: '$9.00',
      },
      fa: {
        name: 'کنیا نیری SL28',
        notes: 'انگورفرنگی سیاه، ریواس، اسیدیته شفاف',
        origin: 'شسته · ۱۹۵۰ متر · کمکس',
        price: '۹.۰۰ دلار',
      },
      story: {
        en: 'Double-fermented Kenyan SL28 from deep red volcanic soil. Filtered through thick paper for an unmistakably clean berry finish.',
        fa: 'دانه SL28 کنیا از خاک سرخ آتشفشانی با تخمیر دوگانه؛ فیلترشده با کاغذ ضخیم کمکس برای پایانی شفاف و میوه‌ای.',
      },
      specs: {
        dose: { en: '20.0 g', fa: '۲۰.۰ گرم' },
        yield: { en: '320 g', fa: '۳۲۰ گرم' },
        temperature: { en: '94°C', fa: '۹۴ درجه' },
        time: { en: '3:30', fa: '۳:۳۰' },
        method: { en: 'Glass Chemex', fa: 'کمکس شیشه‌ای' },
      },
    },
  ],
  espresso: [
    {
      id: 'saya-house-espresso',
      en: {
        name: 'SĀYA House Espresso',
        notes: 'Dark cacao, roasted hazelnut, dried fig',
        origin: 'Double Shot · 18g in / 36g out',
        price: '$5.00',
      },
      fa: {
        name: 'اسپرسو اختصاصی سایه',
        notes: 'کاکائوی تلخ، فندق برشته، انجیر خشک',
        origin: 'دبل شات · ۱۸ گرم',
        price: '۵.۰۰ دلار',
      },
      story: {
        en: 'Our signature seasonal blend pairing washed Colombian sweetness with dense Ethiopian body, calibrated every morning before doors open.',
        fa: 'ترکیب فصلی اختصاصی سایه با تعادل شیرینی کلمبیا و غلظت اتیوپی که هر صبح پیش از گشودن درها کالیبره می‌شود.',
      },
      specs: {
        dose: { en: '18.0 g', fa: '۱۸.۰ گرم' },
        yield: { en: '36.0 g', fa: '۳۶.۰ گرم' },
        temperature: { en: '93°C', fa: '۹۳ درجه' },
        time: { en: '0:28', fa: '۰:۲۸' },
        method: { en: 'Dual-Boiler Espresso', fa: 'اسپرسوساز دوبویلر' },
      },
    },
    {
      id: 'cortado',
      en: {
        name: 'Cortado',
        notes: 'Equal parts velvety micro-foam and espresso',
        origin: '4.5 oz · Whole or Oat',
        price: '$5.50',
      },
      fa: {
        name: 'کورتادو',
        notes: 'ترکیب برابر اسپرسو و فوم شیر مخملی',
        origin: '۱۳۰ میلی‌لیتر · شیر تازه یا جو',
        price: '۵.۵۰ دلار',
      },
      story: {
        en: 'Steamed to a restrained 58°C to preserve natural lactose sweetness without masking the roasted cacao structure of the double shot.',
        fa: 'شیر با دمای کنترل‌شده ۵۸ درجه بخاردهی می‌شود تا شیرینی طبیعی آن ساختار کاکائویی دبل شات را تکمیل کند.',
      },
      specs: {
        dose: { en: '18.0 g', fa: '۱۸.۰ گرم' },
        yield: { en: '130 ml', fa: '۱۳۰ میلی‌لیتر' },
        temperature: { en: '58°C Milk', fa: 'شیر ۵۸ درجه' },
        time: { en: '0:27', fa: '۰:۲۷' },
        method: { en: 'Gibraltar Glass', fa: 'لیوان جبل‌الطارق' },
      },
    },
    {
      id: 'flat-white',
      en: {
        name: 'Flat White',
        notes: 'Silky texture with balanced caramel sweetness',
        origin: '6 oz · Single-Origin',
        price: '$6.00',
      },
      fa: {
        name: 'فلت وایت',
        notes: 'بافت ابریشمی با شیرینی متعادل کارامل',
        origin: '۱۸۰ میلی‌لیتر · تک‌خاستگاه',
        price: '۶.۰۰ دلار',
      },
      story: {
        en: 'Pulled with our rotating single-origin espresso and poured with fine wet micro-foam into a pre-warmed matte stoneware cup.',
        fa: 'عصاره‌گیری‌شده با اسپرسوی تک‌خاستگاه فصلی و سرو در فنجان سرامیکی گرم‌شده با فوم ابریشمی یکدست.',
      },
      specs: {
        dose: { en: '18.5 g', fa: '۱۸.۵ گرم' },
        yield: { en: '180 ml', fa: '۱۸۰ میلی‌لیتر' },
        temperature: { en: '60°C Milk', fa: 'شیر ۶۰ درجه' },
        time: { en: '0:28', fa: '۰:۲۸' },
        method: { en: 'Stoneware Cup', fa: 'فنجان سنگی مات' },
      },
    },
    {
      id: 'cappuccino',
      en: {
        name: 'Cappuccino',
        notes: 'Rich espresso crowned with dense warm foam',
        origin: '6 oz · Traditional',
        price: '$6.00',
      },
      fa: {
        name: 'کاپوچینو',
        notes: 'اسپرسوی غنی با فوم گرم و متراکم',
        origin: '۱۸۰ میلی‌لیتر · کلاسیک',
        price: '۶.۰۰ دلار',
      },
      story: {
        en: 'Prepared in classic architectural proportion: one-third intense espresso, one-third steamed milk, one-third glossy crown.',
        fa: 'آماده‌شده بر اساس تناسب کلاسیک: یک‌سوم اسپرسوی غنی، یک‌سوم شیر گرم و یک‌سوم فوم لطیف و متراکم.',
      },
      specs: {
        dose: { en: '18.0 g', fa: '۱۸.۰ گرم' },
        yield: { en: '180 ml', fa: '۱۸۰ میلی‌لیتر' },
        temperature: { en: '62°C Milk', fa: 'شیر ۶۲ درجه' },
        time: { en: '0:28', fa: '۰:۲۸' },
        method: { en: 'Stoneware Cup', fa: 'فنجان سنگی مات' },
      },
    },
  ],
  signature: [
    {
      id: 'saffron-cortado',
      en: {
        name: 'Saffron & Cardamom Cortado',
        notes: 'Infused with Khorasan saffron and crushed green cardamom',
        origin: 'Warm · House Botanical',
        price: '$7.50',
      },
      fa: {
        name: 'کورتادو زعفران و هل',
        notes: 'دم‌کرده با زعفران خراسان و هل سبز تازه',
        origin: 'گرم · عصاره گیاهی سایه',
        price: '۷.۵۰ دلار',
      },
      story: {
        en: 'First-grade Sargol saffron threads steeped slowly with mortar-crushed green cardamom pods, folded gently into velvet milk and double espresso.',
        fa: 'رشته‌های زعفران سرگل خراسان به آرامی با هل سبز تازه‌کوبیده دم می‌کشند و با شیر مخملی و دبل اسپرسو درمی‌آمیزند.',
      },
      specs: {
        dose: { en: '18.0 g', fa: '۱۸.۰ گرم' },
        yield: { en: '140 ml', fa: '۱۴۰ میلی‌لیتر' },
        temperature: { en: '60°C', fa: '۶۰ درجه' },
        time: { en: '1:10', fa: '۱:۱۰' },
        method: { en: 'Botanical Infusion', fa: 'دم‌آوری گیاهی' },
      },
    },
    {
      id: 'black-sesame-latte',
      en: {
        name: 'Black Sesame Velvet Latte',
        notes: 'Toasted black sesame paste, oat milk, espresso',
        origin: 'Warm or Iced',
        price: '$7.50',
      },
      fa: {
        name: 'لاته مخملی کنجد سیاه',
        notes: 'خمیر کنجد سیاه برشته، شیر جو و اسپرسو',
        origin: 'گرم یا سرد',
        price: '۷.۵۰ دلار',
      },
      story: {
        en: 'Stone-ground roasted black sesame emulsified to a glossy dark cream, delivering nutty depth beside silky barista oat milk.',
        fa: 'کنجد سیاه برشته و آسیاب‌شده روی سنگ، در ترکیب با شیر جو دوسر عمقی آجیلی و بافتی کاملاً مخملی می‌آفریند.',
      },
      specs: {
        dose: { en: '18.0 g', fa: '۱۸.۰ گرم' },
        yield: { en: '240 ml', fa: '۲۴۰ میلی‌لیتر' },
        temperature: { en: '58°C / 4°C', fa: '۵۸ / ۴ درجه' },
        time: { en: '1:30', fa: '۱:۳۰' },
        method: { en: 'Stone-Ground Emulsion', fa: 'امولسیون کنجد سنگی' },
      },
    },
    {
      id: 'smoked-rose-tonic',
      en: {
        name: 'Smoked Damask Rose Tonic',
        notes: 'Double espresso over rosewater botanical tonic',
        origin: 'Chilled · Hand-carved Ice',
        price: '$8.00',
      },
      fa: {
        name: 'تونیک گلاب دودی',
        notes: 'دبل اسپرسو روی تونیک گیاهی و گلاب کاشان',
        origin: 'سرد · یخ دست‌تراش',
        price: '۸.۰۰ دلار',
      },
      story: {
        en: 'A chilled architectural pour layering Kashan Damask rose distillate, quinine botanical tonic, and bright single-origin espresso over a single clear ice sphere.',
        fa: 'لایه شفاف گلاب دوآتیشه کاشان و تونیک گیاهی در کنار اسپرسوی روشن روی یک گوی یخ دست‌تراش کاملاً شفاف.',
      },
      specs: {
        dose: { en: '18.5 g', fa: '۱۸.۵ گرم' },
        yield: { en: '220 ml', fa: '۲۲۰ میلی‌لیتر' },
        temperature: { en: '4°C', fa: '۴ درجه' },
        time: { en: '1:15', fa: '۱:۱۵' },
        method: { en: 'Crystal Sphere Glass', fa: 'لیوان کریستال' },
      },
    },
  ],
  cold: [
    {
      id: 'kyoto-slow-drip',
      en: {
        name: '18-Hour Kyoto Slow Drip',
        notes: 'Crisp, liqueur-like body with cacao nib finish',
        origin: 'Single-Origin · 200ml',
        price: '$8.00',
      },
      fa: {
        name: 'کلد برو ۱۸ ساعته کیوتو',
        notes: 'بافت شفاف و غلیظ با طعم کاکائو',
        origin: 'تک‌خاستگاه · ۲۰۰ میلی‌لیتر',
        price: '۸.۰۰ دلار',
      },
      story: {
        en: 'Ice-chilled water falls drop by drop through dark-roasted single-origin grounds over eighteen hours, captured in smoked glass.',
        fa: 'آب سرد قطره به قطره طی هجده ساعت از بستر قهوه عبور می‌کند و عصاره‌ای شفاف و عمیق در شیشه دودی به‌جا می‌گذارد.',
      },
      specs: {
        dose: { en: '55.0 g', fa: '۵۵.۰ گرم' },
        yield: { en: '600 ml', fa: '۶۰۰ میلی‌لیتر' },
        temperature: { en: '3°C', fa: '۳ درجه' },
        time: { en: '18 hrs', fa: '۱۸ ساعت' },
        method: { en: 'Cold-Drip Tower', fa: 'برج کلد دریپ' },
      },
    },
    {
      id: 'iced-matcha-uji',
      en: {
        name: 'Iced Matcha Uji',
        notes: 'Ceremonial first-harvest Uji matcha over ice',
        origin: 'Oat or Almond Milk',
        price: '$7.50',
      },
      fa: {
        name: 'آیس ماچای اوجی',
        notes: 'ماچای تشریفاتی برداشت اول ژاپن',
        origin: 'شیر جو یا بادام',
        price: '۷.۵۰ دلار',
      },
      story: {
        en: 'Shade-grown tencha leaves stone-milled in Uji and whisked to order with a bamboo chasen for pure umami balance.',
        fa: 'برگ‌های تنچای پرورش‌یافته در سایه شهر اوجی ژاپن که به سفارش با چاسن بامبو زده شده و روی یخ ریخته می‌شوند.',
      },
      specs: {
        dose: { en: '4.0 g', fa: '۴.۰ گرم' },
        yield: { en: '230 ml', fa: '۲۳۰ میلی‌لیتر' },
        temperature: { en: '75°C Whisk', fa: '۷۵ درجه' },
        time: { en: '1:20', fa: '۱:۲۰' },
        method: { en: 'Bamboo Chasen', fa: 'چاسن بامبو' },
      },
    },
    {
      id: 'cascara-sparkling',
      en: {
        name: 'Cascara Sparkling Infusion',
        notes: 'Sun-dried coffee cherry tea with sparkling water',
        origin: 'Lightly Caffeinated',
        price: '$6.50',
      },
      fa: {
        name: 'دمنوش گازدار کاسکارا',
        notes: 'چای پوست گیلاس قهوه با آب گازدار',
        origin: 'کافئین ملایم',
        price: '۶.۵۰ دلار',
      },
      story: {
        en: 'Dried coffee cherry husks steeped for rosehip and tamarind notes, gently carbonated and garnished with dehydrated orange peel.',
        fa: 'پوست خشک‌شده گیلاس قهوه با طعم نسترن و تمر هندی، گازدارشده به نرمی و تزئین‌شده با پوست پرتقال خشک.',
      },
      specs: {
        dose: { en: '12.0 g', fa: '۱۲.۰ گرم' },
        yield: { en: '250 ml', fa: '۲۵۰ میلی‌لیتر' },
        temperature: { en: '5°C', fa: '۵ درجه' },
        time: { en: '6:00 Steep', fa: '۶ دقیقه' },
        method: { en: 'Sparkling Carafe', fa: 'کاراف گازدار' },
      },
    },
  ],
  pastries: [
    {
      id: 'croissant-beurre',
      en: {
        name: 'Croissant au Beurre',
        notes: '72-hour fermented French butter laminated pastry',
        origin: 'Baked Fresh at 07:30',
        price: '$5.00',
      },
      fa: {
        name: 'کروسان کره فرانسوی',
        notes: 'خمیر هزارلا با تخمیر ۷۲ ساعته و کره',
        origin: 'پخت تازه ساعت ۰۷:۳۰',
        price: '۵.۰۰ دلار',
      },
      story: {
        en: 'Hand-laminated over three days with cultured 84% butterfat butter to achieve gossamer honeycomb layers and a deeply caramelized crust.',
        fa: 'لایه‌گذاری دستی طی سه روز با کره کشت‌شده فرانسوی برای بافت لانه زنبوری لطیف و پوسته طلایی و کاراملی.',
      },
      specs: {
        dose: { en: '85 g', fa: '۸۵ گرم' },
        yield: { en: 'Single Piece', fa: 'یک عدد' },
        temperature: { en: 'Served Warm', fa: 'سرو گرم' },
        time: { en: '72h Ferment', fa: '۷۲ ساعت تخمیر' },
        method: { en: 'Deck Oven', fa: 'فر سنگی' },
      },
    },
    {
      id: 'pistachio-financier',
      en: {
        name: 'Pistachio & Rose Financier',
        notes: 'Brown butter almond cake with Damghan pistachio',
        origin: 'Gluten-Light',
        price: '$5.50',
      },
      fa: {
        name: 'فینانسیه پسته و گلاب',
        notes: 'کیک بادام و کره قهوه‌ای با پسته دامغان',
        origin: 'تازه و معطر',
        price: '۵.۵۰ دلار',
      },
      story: {
        en: 'Toasted noisette butter folded with roasted Damghan pistachios and a quiet whisper of rosewater.',
        fa: 'کره قهوه‌ای‌شده با عطر فندقی همراه با پسته برشته دامغان و عطری ملایم از گلاب ناب.',
      },
      specs: {
        dose: { en: '70 g', fa: '۷۰ گرم' },
        yield: { en: 'Single Piece', fa: 'یک عدد' },
        temperature: { en: 'Ambient', fa: 'دمای محیط' },
        time: { en: 'Baked Daily', fa: 'پخت روزانه' },
        method: { en: 'Cast Mold', fa: 'قالب چدنی' },
      },
    },
    {
      id: 'dark-chocolate-tart',
      en: {
        name: 'Dark Chocolate Tart',
        notes: '70% single-origin ganache, flaky cacao crust',
        origin: 'Sea Salt Finish',
        price: '$6.50',
      },
      fa: {
        name: 'تارت شکلات تلخ',
        notes: 'گاناش ۷۰ درصد تک‌خاستگاه و نمک دریا',
        origin: 'کراست کاکائویی',
        price: '۶.۵۰ دلار',
      },
      story: {
        en: 'Satin-smooth single-origin dark chocolate ganache poured into a crisp cacao sablé shell and finished with flaky Persian sea salt.',
        fa: 'گاناش ابریشمی شکلات تلخ تک‌خاستگاه درون پوسته ترد کاکائویی با لمسی از نمک دریایی پولکی.',
      },
      specs: {
        dose: { en: '95 g', fa: '۹۵ گرم' },
        yield: { en: 'Single Slice', fa: 'یک برش' },
        temperature: { en: '16°C', fa: '۱۶ درجه' },
        time: { en: '12h Set', fa: '۱۲ ساعت استراحت' },
        method: { en: 'Cacao Sablé', fa: 'سابله کاکائو' },
      },
    },
  ],
};

export const galleryItems: GalleryItem[] = [
  {
    id: 'basalt-bar',
    index: '01',
    image: IMAGES.basaltBar,
    alt: {
      en: 'Minimalist luxury specialty coffee bar crafted from honed black basalt stone and charred cedar wood',
      fa: 'بار قهوه تخصصی مینیمال ساخته‌شده از سنگ بازالت سیاه و چوب سدر سوخته',
    },
    caption: {
      en: 'Honed Basalt Tasting Bar',
      fa: 'بار مزه سنگ بازالت',
    },
    detail: {
      en: 'Carved from a single quarry run of dark Iranian basalt, illuminated by suspended brushed-bronze linear pendants to frame every pour without glare.',
      fa: 'تراش‌خورده از سنگ بازالت تیره ایران زیر نور خطی برنزی مات تا هر عصاره‌گیری بی‌هیاهو و دقیق دیده شود.',
    },
    span: 'wide',
    aspectClass: 'h-80 md:h-[420px]',
  },
  {
    id: 'pour-over',
    index: '02',
    image: IMAGES.dripper,
    alt: {
      en: 'Matte black ceramic pour-over dripper resting on a dark slate tray beside a glass carafe of luminous amber coffee',
      fa: 'دریپر سرامیکی مشکی مات روی سینی سنگ اسلیت در کنار کاراف شیشه‌ای قهوه کهربایی',
    },
    caption: {
      en: 'Single-Origin Pour-Over',
      fa: 'دم‌آوری دستی تک‌خاستگاه',
    },
    detail: {
      en: 'Matte stoneware drippers hold heat evenly across each pulse pour, drawing delicate floral and orchard notes into hand-blown borosilicate glass.',
      fa: 'دریپرهای سرامیکی مات دما را یکنواخت نگه می‌دارند تا نت‌های گلی و میوه‌ای با شفافیت در کاراف شیشه‌ای آزاد شوند.',
    },
    span: 'narrow',
    aspectClass: 'h-80 md:h-[420px]',
  },
  {
    id: 'cardamom-tonic',
    index: '03',
    image: IMAGES.cardamomTonic,
    alt: {
      en: 'Smoked cardamom espresso tonic served in a thin crystal glass with a hand-carved clear ice sphere',
      fa: 'تونیک اسپرسوی هل دودی در لیوان کریستال نازک با یک گوی یخ دست‌تراش شفاف',
    },
    caption: {
      en: 'Smoked Cardamom Tonic',
      fa: 'تونیک هل دودی',
    },
    detail: {
      en: 'Crystal-clear block ice melts slowly enough to keep botanical tonic brisk while espresso cascades downward in amber ribbons.',
      fa: 'یخ دست‌تراش شفاف دمای تونیک گیاهی را خنک نگه می‌دارد در حالی که اسپرسو به آرامی با رنگ کهربایی در آن ته‌نشین می‌شود.',
    },
    span: 'narrow',
    aspectClass: 'h-80',
  },
  {
    id: 'listening-lounge',
    index: '04',
    image: IMAGES.listeningLounge,
    alt: {
      en: 'Serene minimalist coffee listening lounge with low-profile dark oak benches and textured charcoal limewash plaster walls',
      fa: 'سالن آرامش و شنیدن با نیمکت‌های بلوط تیره و دیوارهای گچ‌کاری ذغالی بافت‌دار',
    },
    caption: {
      en: 'The Listening Lounge',
      fa: 'سالن آرامش و شنیدن',
    },
    detail: {
      en: 'Charred oak seating and acoustic limewash walls soften ambient sound around a curated vinyl shelf for unhurried conversation.',
      fa: 'نشیمن چوب بلوط سوخته و دیوارهای آکوستیک ذغالی، صدا را نرم می‌کنند تا گفتگو و شنیدن موسیقی در آرامش جریان یابد.',
    },
    span: 'wide',
    aspectClass: 'h-80',
  },
];

export const journalEntries: JournalEntry[] = [
  {
    id: 'material-silence',
    date: { en: 'Autumn 2025', fa: 'پاییز ۱۴۰۴' },
    title: {
      en: 'On Material Silence: Basalt, Ash, and Bronze',
      fa: 'درباره سکوت مواد: بازالت، خاکستر و برنز',
    },
    excerpt: {
      en: 'Why we stripped the coffee bar back to three quiet natural surfaces.',
      fa: 'چرا فضای بار قهوه را به سه متریال طبیعی و آرام محدود کردیم.',
    },
    body: {
      en: 'Specialty coffee already carries extraordinary sensory complexity. By choosing honed black basalt, charred cedar, and unlacquered bronze that ages gracefully over time, the room withdraws into shadow so the aroma inside your cup takes center stage.',
      fa: 'قهوه تخصصی خود سرشار از پیچیدگی حسی است. با انتخاب بازالت سیاه، چوب سدر سوخته و برنز خام که با گذر زمان اصالت می‌یابد، فضا در سایه فرو می‌رود تا عطر فنجان در مرکز توجه قرار گیرد.',
    },
    readingTime: { en: '3 min read', fa: '۳ دقیقه مطالعه' },
  },
  {
    id: 'water-chemistry',
    date: { en: 'Summer 2025', fa: 'تابستان ۱۴۰۴' },
    title: {
      en: 'The Invisible 98%: Remineralized Water',
      fa: '۹۸ درصدِ نادیدنی: آب معدنی‌شده دقیق',
    },
    excerpt: {
      en: 'Calibrating magnesium and bicarbonate levels for delicate Ethiopian florals.',
      fa: 'تنظیم دقیق منیزیم و بی‌کربنات برای شکوفایی عطرهای گلی اتیوپی.',
    },
    body: {
      en: 'A filter brew is almost entirely water. Our Elahieh bar runs reverse-osmosis filtration paired with custom mineral dosing tailored separately for high-elevation washed florals and chocolate-forward espresso blends.',
      fa: 'یک قهوه دمی تقریباً تماماً از آب تشکیل شده است. در بار الهیه، آب اسمز معکوس با افزودنی‌های معدنی دقیق به‌صورت مجزا برای قهوه‌های گلی تک‌خاستگاه و اسپرسو تنظیم می‌شود.',
    },
    readingTime: { en: '4 min read', fa: '۴ دقیقه مطالعه' },
  },
  {
    id: 'harvest-guji',
    date: { en: 'Spring 2025', fa: 'بهار ۱۴۰۴' },
    title: {
      en: 'Field Notes from Guji Hambela',
      fa: 'یادداشت‌های سفر به گوجی هامبلا',
    },
    excerpt: {
      en: 'High-altitude drying beds and selective hand-picking at 2,100 meters.',
      fa: 'تخت‌های خشک‌کردن مرتفع و برداشت دستی گزینشی در ارتفاع ۲۱۰۰ متری.',
    },
    body: {
      en: 'Every lot on our seasonal pour-over menu begins with patient sorting at the washing station. Dense, deep-crimson cherries yield clean jasmine aromatics that linger softly long after the final sip.',
      fa: 'هر محصول در منوی فصلی ما با جداسازی صبورانه در ایستگاه شستشو آغاز می‌شود. گیلاس‌های رسیده و متراکم عطری شفاف از یاس می‌آفرینند که تا مدت‌ها پس از آخرین جرعه باقی می‌ماند.',
    },
    readingTime: { en: '5 min read', fa: '۵ دقیقه مطالعه' },
  },
];
