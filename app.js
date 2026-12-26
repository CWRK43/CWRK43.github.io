'use strict';
/* CWRK43 Tools — official site. All content lives here in EN + FA. */
const UI = {
  en: {
    skip:'Skip to content', navTools:'Tools', navStart:'Where do I start?', navGuides:'Guides', navPrivacy:'Privacy',
    heroEyebrow:'Free · Private · No account · Works offline',
    heroTitle:'Useful tools for everyday life, right on your device.',
    heroSub:'Eleven small tools that solve real problems: hiding private parts of a photo, remembering prices, never missing an expiry date or a medicine dose, fixing Persian text, investigating public sources, finding leaked keys, checking suspicious links, locking a file with a password, and playing chess against your own engine. Almost everything runs on your phone or computer; where a tool must ask a public source, its guide says so plainly.',
    heroBrowse:'Browse the tools', heroStart:"I don't know where to start",
    point1:'No sign-up, no ads, no tracking', point2:'Installable on phone and desktop', point3:'English and Persian, fully bilingual',
    statToolsNum:'11', statTools:'free tools, open source', statLangNum:'EN · FA', statLang:'fully bilingual, real RTL',
    statZero:'accounts, ads or trackers', statOfflineNum:'Offline', statOffline:'installable, runs on your device',
    startTitle:'Where do I start?', startSub:'Pick the sentence that sounds like you. We will take you to the right tool and its simple guide.',
    toolsTitle:'The eleven tools', toolsSub:'Tap “Open tool” to use it immediately, or “Read the guide” for step-by-step help written for everyone — no technical knowledge needed.',
    guidesTitle:'Complete guides', guidesSub:'Each guide explains what the tool is, what it is good for, the exact steps, a real-life example, safety notes, and common questions.',
    privacyTitle:'Privacy and trust',
    privacy1Title:'Your data stays with you', privacy1:'The web tools run entirely in your browser. Photos, prices, medicine schedules and notes are stored only on your own device. There is no account and no server of ours collecting your information; like any website, the host (GitHub Pages) sees the request itself.',
    privacy2Title:'No tracking, no ads', privacy2:'This site and the tools contain no analytics, no advertising and no third-party trackers. The code is open source, so anyone can check.',
    privacy3Title:'Honest limits', privacy3:'Data kept in a browser can be cleared by the browser, so tools that keep records offer export for backup. SecretScan and SecretScan Studio are local programs; they never send your files anywhere. LinkLens checks a link’s shape offline and never opens it. FileVault encrypts on your device and never sends your file or password anywhere — and if you lose that password, nobody can recover the file. Chess Engine plays entirely offline. No tool here replaces professional medical, legal or security advice.',
    footerText:'Built by CWRK43. Free and open source under the MIT license.',
    openTool:'Open tool', download:'Download', readGuide:'Read the guide', webApp:'Web app · phone & desktop', desktopApp:'Desktop program · Windows, Mac, Linux',
    whatTitle:'What is it?', stepsTitle:'How to use it, step by step', exampleTitle:'A real-life example', safetyTitle:'Safety and privacy', faqTitle:'Common questions',
    title:'CWRK43 Tools — Free private tools for everyday life'
  },
  fa: {
    skip:'پرش به محتوا', navTools:'ابزارها', navStart:'از کجا شروع کنم؟', navGuides:'آموزش‌ها', navPrivacy:'حریم خصوصی',
    heroEyebrow:'رایگان · خصوصی · بدون حساب · آفلاین هم کار می‌کند',
    heroTitle:'ابزارهای مفید برای زندگی روزمره، روی دستگاه خودتان.',
    heroSub:'یازده ابزار کوچک برای مسئله‌های واقعی: پوشاندن بخش خصوصی عکس، به‌یاد سپردن قیمت‌ها، جا نماندن از تاریخ انقضا و دوز دارو، اصلاح متن فارسی، تحقیق از منابع عمومی، پیدا کردن کلید لو رفته، بررسی لینک مشکوک، قفل کردن فایل با رمز و بازی شطرنج با موتور خودتان. تقریباً همه‌چیز روی گوشی یا رایانه‌ی شما اجرا می‌شود؛ هرجا ابزاری ناچار از منبع عمومی بپرسد، آموزشش روشن می‌گوید.',
    heroBrowse:'دیدن ابزارها', heroStart:'نمی‌دانم از کجا شروع کنم',
    point1:'بدون ثبت‌نام، بدون تبلیغ، بدون ردیابی', point2:'قابل نصب روی گوشی و رایانه', point3:'کاملاً دوزبانه: فارسی و انگلیسی',
    statToolsNum:'۱۱', statTools:'ابزار رایگان و متن‌باز', statLangNum:'EN · FA', statLang:'کاملاً دوزبانه، راست‌چین واقعی',
    statZero:'حساب، تبلیغ یا ردیاب', statOfflineNum:'آفلاین', statOffline:'قابل نصب، روی دستگاه خودتان',
    startTitle:'از کجا شروع کنم؟', startSub:'جمله‌ای را انتخاب کنید که شبیه شماست؛ شما را به ابزار درست و آموزش ساده‌اش می‌بریم.',
    toolsTitle:'یازده ابزار', toolsSub:'برای استفاده‌ی فوری «باز کردن ابزار» را بزنید؛ برای راهنمای قدم‌به‌قدمِ نوشته‌شده برای همه، بدون نیاز به دانش فنی، «خواندن آموزش» را بزنید.',
    guidesTitle:'آموزش کامل', guidesSub:'هر آموزش توضیح می‌دهد ابزار چیست، به چه دردی می‌خورد، قدم‌های دقیق استفاده، یک مثال واقعی، نکته‌های ایمنی و پرسش‌های رایج.',
    privacyTitle:'حریم خصوصی و اعتماد',
    privacy1Title:'داده‌تان پیش خودتان می‌ماند', privacy1:'ابزارهای وب کاملاً داخل مرورگر شما اجرا می‌شوند. عکس‌ها، قیمت‌ها، برنامه‌ی دارو و یادداشت‌ها فقط روی دستگاه خودتان ذخیره می‌شوند؛ نه حسابی هست و نه سروری از ما که اطلاعاتتان را جمع کند؛ مثل هر وب‌سایتی، میزبان (GitHub Pages) خود درخواست را می‌بیند.',
    privacy2Title:'بدون ردیابی، بدون تبلیغ', privacy2:'این سایت و ابزارها هیچ آمارگیر، تبلیغ یا ردیاب شخص ثالثی ندارند. کدشان متن‌باز است تا هرکس بتواند بررسی کند.',
    privacy3Title:'محدودیت صادقانه', privacy3:'داده‌ای که در مرورگر نگه داشته می‌شود ممکن است توسط مرورگر پاک شود، پس ابزارهایی که رکورد نگه می‌دارند خروجی پشتیبان دارند. SecretScan و SecretScan Studio برنامه‌های محلی‌اند و فایل‌هایتان را هیچ‌جا نمی‌فرستند. LinkLens شکل لینک را آفلاین بررسی می‌کند و هرگز بازش نمی‌کند. FileVault روی دستگاه خودتان رمزگذاری می‌کند و فایل یا رمزتان را هیچ‌جا نمی‌فرستد؛ و اگر آن رمز را گم کنید، هیچ‌کس نمی‌تواند فایل را برگرداند. Chess Engine کاملاً آفلاین بازی می‌کند. هیچ‌کدام از این ابزارها جای مشاوره‌ی تخصصی پزشکی، حقوقی یا امنیتی را نمی‌گیرد.',
    footerText:'ساخته‌ی CWRK43. رایگان و متن‌باز با مجوز MIT.',
    openTool:'باز کردن ابزار', download:'دانلود', readGuide:'خواندن آموزش', webApp:'ابزار وب · گوشی و رایانه', desktopApp:'برنامه‌ی رایانه · ویندوز، مک، لینوکس',
    whatTitle:'این ابزار چیست؟', stepsTitle:'چطور استفاده کنم؟ قدم‌به‌قدم', exampleTitle:'یک مثال واقعی', safetyTitle:'ایمنی و حریم خصوصی', faqTitle:'پرسش‌های رایج',
    title:'ابزارهای CWRK43 — ابزارهای رایگان و خصوصی برای زندگی روزمره'
  }
};

const NEEDS = [
  {tool:'docshield', icon:'🛡️', en:['I need to send a photo of a document','Hide ID numbers or faces before sharing.'], fa:['باید عکس یک مدرک را بفرستم','شماره‌ها یا چهره‌ها را پیش از ارسال بپوشانید.']},
  {tool:'pricememory', icon:'🧾', en:['Prices keep changing and I forget','Remember what you paid and spot shrinkflation.'], fa:['قیمت‌ها عوض می‌شوند و یادم می‌رود','یادتان بماند چقدر پرداختید و کوچک‌شدن بسته را ببینید.']},
  {tool:'expiryguard', icon:'📅', en:['Things expire before I use them','See what to use or sell first.'], fa:['چیزها پیش از مصرف منقضی می‌شوند','ببینید اول چه چیزی را مصرف یا بفروشید.']},
  {tool:'dosemate', icon:'💊', en:['Medicine times get mixed up','A clear schedule for you or a loved one.'], fa:['ساعت داروها قاطی می‌شود','برنامه‌ای روشن برای خودتان یا عزیزتان.']},
  {tool:'textmend', icon:'✍️', en:['Persian text comes out broken','Fix spacing, letters and reversed lines.'], fa:['متن فارسی خراب بیرون می‌آید','نیم‌فاصله، حروف و خطوط برعکس را اصلاح کنید.']},
  {tool:'osint', icon:'🔎', en:['I want to check something online','Investigate public sources with evidence.'], fa:['می‌خواهم چیزی را آنلاین بررسی کنم','از منابع عمومی، با مدرک و سطح اطمینان تحقیق کنید.']},
  {tool:'secretscan', icon:'🦀', en:['A key or password may have leaked','Scan files on your computer, fully offline.'], fa:['شاید کلید یا رمزی لو رفته باشد','فایل‌های رایانه‌تان را کاملاً آفلاین اسکن کنید.']},
  {tool:'secretscan-studio', icon:'🖥️', en:['I want the secret scanner with buttons, not commands','Drag a folder in and see masked findings.'], fa:['اسکنر راز را با دکمه می‌خواهم، نه فرمان','پوشه را بکشید داخل و یافته‌های ماسک‌شده را ببینید.']},
  {tool:'linklens', icon:'🔗', en:['Someone sent me a suspicious link','Check it safely without opening it.'], fa:['کسی برایم لینک مشکوک فرستاده','بدون باز کردن، با خیال راحت بررسی‌اش کنید.']},
  {tool:'filevault', icon:'🔒', en:['I need to lock a file with a password','Encrypt it on your device; only your password opens it.'], fa:['باید فایلی را با رمز قفل کنم','روی دستگاه خودتان رمزگذاری‌اش کنید؛ فقط رمز شما بازش می‌کند.']},
  {tool:'chess-engine', icon:'♟️', en:['I want to play chess, offline','Face your own engine, from Beginner to Master.'], fa:['می‌خواهم آفلاین شطرنج بازی کنم','با موتور خودتان بازی کنید، از مبتدی تا استاد.']}
];

const TOOLS = [
{id:'docshield', icon:'🛡️', tint:'#23357a', url:'https://cwrk43.github.io/docshield/', kind:'web',
 en:{name:'DocShield', tag:'Hide private parts of a photo before you share it.',
  what:'DocShield lets you cover sensitive parts of an image — an ID number, an address, a face, a signature — with solid black boxes that cannot be removed. It also strips hidden photo data (like location) and can shrink the file to a size you choose, for example under 200 KB for an upload form.',
  steps:['Open DocShield and tap the upload area, or drag your photo onto it.','Draw a box over each private part with your finger or mouse. Made a mistake? Tap undo.','Choose a size limit if the website you are sending to has one, or keep the original size.','Tap download. You get a new, safe copy — your original photo is untouched.','Send the new copy, not the original.'],
  example:'A school asks for a photo of your ID card but you do not want your national number shared. Cover the number and your address, download the copy, and send that. The covered parts are gone for good — nobody can uncover them.',
  safety:'The photo never leaves your device; all work happens in your browser and nothing is uploaded or stored. Covering is permanent in the downloaded copy, so keep your original somewhere safe. DocShield works on images, not PDF files.',
  faq:[['Can someone remove the black boxes?','No. The covered pixels are replaced in the new file; there is nothing underneath to recover.'],['Does it remove my photo location?','Yes. The downloaded copy is rebuilt without hidden metadata such as GPS location and camera details.'],['The upload form says my file is too big. What now?','Pick a size limit such as 200 KB before downloading; DocShield compresses to fit and tells you honestly if it could not.']]},
 fa:{name:'DocShield', tag:'بخش خصوصی عکس را پیش از ارسال بپوشانید.',
  what:'با DocShield می‌توانید بخش‌های حساس یک عکس را — شماره‌ی ملی، نشانی، چهره یا امضا — با جعبه‌های سیاه یکدست بپوشانید؛ پوششی که قابل برداشتن نیست. داده‌های پنهان عکس مثل مکان را هم حذف می‌کند و اگر بخواهید حجم فایل را تا اندازه‌ای که انتخاب می‌کنید کم می‌کند، مثلاً زیر ۲۰۰ کیلوبایت برای فرم‌های آپلود.',
  steps:['DocShield را باز کنید و روی بخش آپلود بزنید یا عکس را روی آن بکشید.','با انگشت یا موس روی هر بخش خصوصی یک جعبه بکشید. اشتباه شد؟ دکمه‌ی برگشت را بزنید.','اگر سایتی که می‌فرستید سقف حجم دارد، آن را انتخاب کنید؛ وگرنه اندازه‌ی اصلی را نگه دارید.','دکمه‌ی دانلود را بزنید. یک نسخه‌ی امن تازه می‌گیرید و عکس اصلی‌تان دست‌نخورده می‌ماند.','نسخه‌ی تازه را بفرستید، نه اصل عکس را.'],
  example:'مدرسه عکس کارت شناسایی می‌خواهد اما نمی‌خواهید شماره‌ی ملی‌تان پخش شود. شماره و نشانی را بپوشانید، نسخه را دانلود کنید و همان را بفرستید. بخش‌های پوشیده برای همیشه رفته‌اند و هیچ‌کس نمی‌تواند برشان دارد.',
  safety:'عکس هرگز از دستگاه شما بیرون نمی‌رود؛ همه‌ی کار داخل مرورگر انجام می‌شود و چیزی آپلود یا ذخیره نمی‌شود. پوشش در نسخه‌ی دانلودی دائمی است، پس اصل عکس را جای امنی نگه دارید. DocShield روی عکس کار می‌کند، نه فایل PDF.',
  faq:[['کسی می‌تواند جعبه‌های سیاه را بردارد؟','نه. پیکسل‌های پوشیده در فایل تازه جایگزین شده‌اند و زیرشان چیزی برای بازیابی نیست.'],['مکان عکسم حذف می‌شود؟','بله. نسخه‌ی دانلودی بدون داده‌های پنهان مثل مکان GPS و مشخصات دوربین ساخته می‌شود.'],['فرم آپلود می‌گوید فایلم بزرگ است. چه کنم؟','پیش از دانلود یک سقف حجم مثل ۲۰۰ کیلوبایت انتخاب کنید؛ DocShield فشرده می‌کند تا جا شود و اگر نتوانست، صادقانه می‌گوید.']]}},

{id:'pricememory', icon:'🧾', tint:'#3a2a12', url:'https://cwrk43.github.io/pricememory/', kind:'web',
 en:{name:'PriceMemory', tag:'Remember what you paid — and notice when packs quietly shrink.',
  what:'PriceMemory is your personal price notebook. Each time you buy something, note the price and pack size. Next time, it shows whether the price went up, and warns you if the pack got smaller while the price stayed the same — the trick called shrinkflation. It also shows how your own shopping basket inflates over time.',
  steps:['Open PriceMemory and add a purchase: product name, price, and pack size (for example 900 g).','Next time you buy the same product, add it again with the new price and size.','Look at the change shown next to the product: up, down, or same.','If the pack shrank, you will see a clear warning with the percentage.','Use search to find a product quickly, and export a backup file now and then.'],
  example:'Your usual cheese was 450 g for the same price last month; today it is 400 g. PriceMemory flags the 11% shrink, so you know the real price per gram went up even though the sticker did not.',
  safety:'Your shopping notes stay in your browser on your device; there is no account and nothing is sent anywhere. Export a backup file occasionally, because clearing browser data can erase the notebook.',
  faq:[['Do I need to add every purchase?','No. Even adding your ten most common products gives you a useful picture.'],['What is price per unit?','It is the price divided by size — for example per 100 g — so different pack sizes can be compared fairly.'],['Can I move my data to a new phone?','Yes. Export the backup file on the old phone and import it on the new one.']]},
 fa:{name:'PriceMemory', tag:'یادتان بماند چقدر پرداختید و کوچک‌شدن بی‌صدای بسته‌ها را ببینید.',
  what:'PriceMemory دفترچه‌ی قیمت شخصی شماست. هر بار چیزی می‌خرید، قیمت و اندازه‌ی بسته را ثبت کنید. دفعه‌ی بعد نشان می‌دهد قیمت بالا رفته یا نه و اگر بسته کوچک‌تر شده ولی قیمت همان مانده، هشدار می‌دهد؛ همان ترفند «کوچک‌سازی بسته». تورم سبد خرید خودتان را هم در طول زمان نشان می‌دهد.',
  steps:['PriceMemory را باز کنید و یک خرید ثبت کنید: نام کالا، قیمت و اندازه‌ی بسته، مثلاً ۹۰۰ گرم.','دفعه‌ی بعد که همان کالا را خریدید، با قیمت و اندازه‌ی تازه دوباره ثبتش کنید.','تغییر کنار کالا را ببینید: بالا رفته، پایین آمده یا همان است.','اگر بسته کوچک شده باشد، هشدار روشن با درصد می‌بینید.','برای پیدا کردن سریع کالا جستجو کنید و گاهی یک فایل پشتیبان خروجی بگیرید.'],
  example:'پنیر همیشگی‌تان ماه پیش ۴۵۰ گرم بود و امروز با همان قیمت ۴۰۰ گرم شده است. PriceMemory کوچک‌شدن ۱۱ درصدی را نشان می‌دهد تا بدانید قیمت واقعی هر گرم بالا رفته، هرچند برچسب قیمت عوض نشده است.',
  safety:'یادداشت‌های خریدتان در مرورگر و روی دستگاه خودتان می‌ماند؛ حسابی در کار نیست و چیزی جایی فرستاده نمی‌شود. گاهی فایل پشتیبان بگیرید، چون پاک‌کردن داده‌ی مرورگر می‌تواند دفترچه را پاک کند.',
  faq:[['باید همه‌ی خریدها را ثبت کنم؟','نه. حتی ثبت ده کالای پرمصرف‌تان تصویر مفیدی می‌دهد.'],['قیمت واحد چیست؟','قیمت تقسیم بر اندازه است، مثلاً هر ۱۰۰ گرم، تا بسته‌های با اندازه‌ی متفاوت منصفانه مقایسه شوند.'],['می‌توانم داده‌ام را به گوشی تازه ببرم؟','بله. روی گوشی قبلی فایل پشتیبان خروجی بگیرید و روی گوشی تازه واردش کنید.']]}},

{id:'expiryguard', icon:'📅', tint:'#123a2a', url:'https://cwrk43.github.io/expiryguard/', kind:'web',
 en:{name:'ExpiryGuard', tag:'Use or sell what expires first — waste less, lose less.',
  what:'ExpiryGuard keeps track of batches of food, medicine or shop stock with their expiry dates. It lines them up in “use first” order, shows how much money is at risk of being wasted, and can print labels and a daily checklist. It suits a home pantry and a small shop alike.',
  steps:['Add a batch: product name, quantity, and expiry date.','Check the list — the soonest expiry is always on top.','When you use or sell some, record how much; partial amounts are fine.','If something spoils, log it as waste so you see the real loss each month.','Print labels for shelves, or the checklist for the day, if you like paper.'],
  example:'A small shop has three batches of yogurt expiring on different days. ExpiryGuard puts the earliest batch first, suggests a discount before it is too late, and shows exactly how much money would be lost if it expires unsold.',
  safety:'Stock data stays on your device; no account, no upload. Dates are only as good as what you enter, so double-check the printed date on the pack. Expired items are clearly marked “do not sell”.',
  faq:[['Is it only for shops?','No. A home fridge and pantry work just as well; you simply add fewer batches.'],['What does FEFO mean?','First Expired, First Out: always use the batch that expires soonest. The list is sorted that way for you.'],['Can I back up my stock list?','Yes, export to a file and import it later or on another device.']]},
 fa:{name:'ExpiryGuard', tag:'آنچه زودتر منقضی می‌شود اول مصرف یا فروخته شود؛ ضایعات و ضرر کمتر.',
  what:'ExpiryGuard بچ‌های خوراکی، دارو یا موجودی مغازه را با تاریخ انقضایشان نگه می‌دارد. آن‌ها را به ترتیب «اول این را مصرف کن» می‌چیند، نشان می‌دهد چقدر پول در خطر ضایعات است و می‌تواند برچسب و چک‌لیست روزانه چاپ کند. هم برای انبار خانه مناسب است هم مغازه‌ی کوچک.',
  steps:['یک بچ ثبت کنید: نام کالا، تعداد و تاریخ انقضا.','فهرست را ببینید؛ نزدیک‌ترین انقضا همیشه بالاست.','وقتی مقداری مصرف یا فروخته شد ثبت کنید؛ مقدار جزئی هم اشکالی ندارد.','اگر چیزی خراب شد، به‌عنوان ضایعات ثبتش کنید تا ضرر واقعی هر ماه را ببینید.','اگر کاغذ دوست دارید، برچسب قفسه یا چک‌لیست روز را چاپ کنید.'],
  example:'مغازه‌ای کوچک سه بچ ماست با تاریخ‌های متفاوت دارد. ExpiryGuard بچ زودتر را اول می‌گذارد، پیش از دیر شدن تخفیف پیشنهاد می‌دهد و دقیق نشان می‌دهد اگر منقضی و فروخته‌نشده بماند چقدر ضرر می‌شود.',
  safety:'داده‌ی موجودی روی دستگاه خودتان می‌ماند؛ بدون حساب و بدون آپلود. تاریخ‌ها به اندازه‌ی دقت ورود شما درست‌اند، پس تاریخ چاپ‌شده روی بسته را دوباره چک کنید. کالای منقضی روشن با «نفروشید» مشخص می‌شود.',
  faq:[['فقط برای مغازه‌هاست؟','نه. یخچال و انبار خانه هم به همان خوبی کار می‌کند؛ فقط بچ‌های کمتری ثبت می‌کنید.'],['FEFO یعنی چه؟','یعنی «اول منقضی‌شونده، اول بیرون»؛ همیشه بچی را مصرف کنید که زودتر منقضی می‌شود و فهرست برایتان همین‌طور چیده شده است.'],['می‌توانم از فهرست موجودی پشتیبان بگیرم؟','بله، به فایل خروجی بگیرید و بعداً یا روی دستگاه دیگری واردش کنید.']]}},

{id:'dosemate', icon:'💊', tint:'#3a1230', url:'https://cwrk43.github.io/dosemate/', kind:'web',
 en:{name:'DoseMate', tag:'Medicine times made clear, for you or someone you care for.',
  what:'DoseMate keeps a simple medicine schedule for one person or several family members. It shows what to take and when, tracks how many pills are left so you reorder in time, and has a large-print patient mode with one big “Taken” button. A printable report helps at doctor visits.',
  steps:['Add the person, then each medicine with its times and how many doses you have.','At dose time, open DoseMate; the due medicine is shown clearly.','After taking it, tap the big “Taken” button.','Watch the remaining count; DoseMate warns before you run out.','Before a doctor visit, print the report of the last weeks.'],
  example:'Your father takes three medicines at different hours. You set them up once; he opens DoseMate, sees the large-print dose, takes it, and taps “Taken”. You can see adherence over the week and refill before the box is empty.',
  safety:'DoseMate only reminds and records; it gives no medical advice and does not check drug interactions. Always follow your doctor and pharmacist. Schedules stay on your device. Notifications depend on the browser, so do not rely on them as your only reminder for critical medicine.',
  faq:[['Can I manage medicines for my whole family?','Yes, caregiver mode keeps a separate schedule per person.'],['What if a dose is missed?','It stays visible as overdue instead of disappearing, so you can decide with your doctor’s guidance.'],['Does it work offline?','Yes, after the first load it works without internet, like the other tools.']]},
 fa:{name:'DoseMate', tag:'ساعت داروها روشن و ساده، برای خودتان یا کسی که مراقبش هستید.',
  what:'DoseMate برنامه‌ی ساده‌ی دارویی یک نفر یا چند عضو خانواده را نگه می‌دارد. نشان می‌دهد چه چیزی را کی بخورید، تعداد قرص باقی‌مانده را دنبال می‌کند تا به‌موقع تهیه کنید و حالت بیمار درشت‌خط با یک دکمه‌ی بزرگ «خوردم» دارد. گزارش قابل چاپش هم در ویزیت پزشک کمک می‌کند.',
  steps:['شخص را اضافه کنید، بعد هر دارو را با ساعت‌هایش و تعداد دوزی که دارید ثبت کنید.','وقت دوز، DoseMate را باز کنید؛ داروی سررسیدشده روشن نمایش داده می‌شود.','بعد از خوردن، دکمه‌ی بزرگ «خوردم» را بزنید.','تعداد باقی‌مانده را زیر نظر بگیرید؛ پیش از تمام‌شدن هشدار می‌دهد.','پیش از ویزیت پزشک، گزارش هفته‌های گذشته را چاپ کنید.'],
  example:'پدرتان سه دارو در ساعت‌های متفاوت می‌خورد. یک بار تنظیمشان می‌کنید؛ او DoseMate را باز می‌کند، دوز درشت‌خط را می‌بیند، می‌خورد و «خوردم» را می‌زند. شما پایبندی هفته را می‌بینید و پیش از خالی‌شدن جعبه تهیه می‌کنید.',
  safety:'DoseMate فقط یادآوری و ثبت می‌کند؛ توصیه‌ی پزشکی نمی‌دهد و تداخل دارویی را بررسی نمی‌کند. همیشه طبق نظر پزشک و داروساز عمل کنید. برنامه‌ها روی دستگاه خودتان می‌مانند. اعلان‌ها به مرورگر بستگی دارند، پس برای داروی حیاتی تنها یادآوری‌تان نباشند.',
  faq:[['می‌توانم داروی همه‌ی خانواده را مدیریت کنم؟','بله، حالت مراقب برای هر شخص برنامه‌ی جدا نگه می‌دارد.'],['اگر دوزی جا بیفتد چه می‌شود؟','به‌صورت عقب‌افتاده دیده می‌شود و پنهان نمی‌شود تا با راهنمایی پزشک تصمیم بگیرید.'],['آفلاین کار می‌کند؟','بله، بعد از بارگذاری اول مثل بقیه‌ی ابزارها بدون اینترنت کار می‌کند.']]}}
];

TOOLS.push(
{id:'textmend', icon:'✍️', tint:'#2a2a12', url:'https://cwrk43.github.io/textmend/', kind:'web',
 en:{name:'TextMend', tag:'Fix broken Persian text in one tap.',
  what:'TextMend repairs common Persian and Arabic text problems: wrong letters, missing half-spaces, mixed digits, lines that come out reversed, and text typed with the wrong keyboard layout. It can also turn Finglish (Persian written in English letters) into Persian script, approximately.',
  steps:['Paste your text into TextMend.','Choose the fix you need, or let it apply the standard clean-up.','Compare before and after; changed words are highlighted.','Copy the fixed text, or download it as a file.','Teach it your own words in the personal dictionary if a name keeps changing.'],
  example:'You copy a paragraph from a PDF and every line reads backwards with Arabic ي and ك. Paste it into TextMend, apply the repair, and get clean Persian with correct ی and ک and proper half-spaces, ready to paste into your document.',
  safety:'Text is processed in your browser and never uploaded. Fixes are rule-based, so always read the result before sending — especially names and numbers. Finglish conversion is approximate by nature.',
  faq:[['Will it change my meaning?','It only fixes letters, spacing and direction; still, the highlighted diff lets you check every change.'],['What is a half-space?','The invisible joiner in words like «می‌شود» that keeps parts connected but separate. TextMend restores it where it belongs.'],['Can it fix text typed in the wrong language?','Yes, both ways: English letters meant as Persian and Persian letters meant as English.']]},
 fa:{name:'TextMend', tag:'متن فارسی خراب را با یک لمس اصلاح کنید.',
  what:'TextMend مشکل‌های رایج متن فارسی و عربی را تعمیر می‌کند: حروف اشتباه، نیم‌فاصله‌ی گمشده، ارقام قاطی، خط‌هایی که برعکس بیرون می‌آیند و متنی که با صفحه‌کلید اشتباه تایپ شده است. فینگلیش، یعنی فارسی با حروف انگلیسی، را هم به‌صورت تقریبی به خط فارسی برمی‌گرداند.',
  steps:['متنتان را در TextMend بچسبانید.','اصلاح لازم را انتخاب کنید یا بگذارید پاک‌سازی استاندارد را اعمال کند.','قبل و بعد را مقایسه کنید؛ واژه‌های تغییریافته مشخص شده‌اند.','متن اصلاح‌شده را کپی کنید یا به‌صورت فایل دانلود کنید.','اگر نامی مدام عوض می‌شود، در واژه‌نامه‌ی شخصی یادش بدهید.'],
  example:'پاراگرافی را از PDF کپی می‌کنید و هر خط برعکس خوانده می‌شود و ي و ك عربی دارد. در TextMend بچسبانید، تعمیر را اعمال کنید و فارسی تمیز با ی و ک درست و نیم‌فاصله‌ی به‌جا بگیرید، آماده‌ی چسباندن در سندتان.',
  safety:'متن داخل مرورگر شما پردازش می‌شود و هرگز آپلود نمی‌شود. اصلاح‌ها قاعده‌محورند، پس پیش از ارسال همیشه نتیجه را بخوانید، مخصوصاً نام‌ها و عددها را. تبدیل فینگلیش ذاتاً تقریبی است.',
  faq:[['معنای متنم را عوض می‌کند؟','فقط حروف، فاصله و جهت را اصلاح می‌کند؛ با این حال تفاوت مشخص‌شده اجازه می‌دهد هر تغییر را چک کنید.'],['نیم‌فاصله چیست؟','همان پیوند نامرئی در واژه‌هایی مثل «می‌شود» که بخش‌ها را پیوسته اما جدا نگه می‌دارد. TextMend آن را سر جایش برمی‌گرداند.'],['متن تایپ‌شده با زبان اشتباه را درست می‌کند؟','بله، هر دو جهت: حروف انگلیسیِ منظور فارسی و حروف فارسیِ منظور انگلیسی.']]}},

{id:'osint', icon:'🔎', tint:'#122a3a', url:'https://cwrk43.github.io/osint-workbench/', kind:'web',
 en:{name:'OSINT Workbench', tag:'Investigate public sources with evidence, not guesses.',
  what:'OSINT Workbench is a research desk for checking things on the public internet: a username, a domain, an email, or a photo. Findings become a link graph; every piece of evidence is saved with its source, time and a fingerprint hash; and each connection gets a transparent confidence score with its reasons. It never claims certainty it does not have.',
  steps:['Create a case and write your exact question, for example “Is this account really the shop?”.','Add what you know as entities: a username, domain, email or photo.','Run a public-source pivot, or add findings by hand with their source link.','Read the confidence score and its reasons; weak links stay weak.','Export or print a report that shows evidence and limits for every claim.'],
  example:'A seller asks you to pay outside the marketplace. You check the username across public sites, look at the domain registration, and save each finding as evidence. The report shows which links are strong, which are mere name matches, and what remains unproven — before you send money.',
  safety:'Only public sources and lawful purposes: no breaking into accounts, no private leaked data, no face recognition. A matching username alone is weak evidence and the tool says so. Case data stays on your device; pivots need internet and some results honestly come back “unknown”.',
  faq:[['What does OSINT mean?','Open-Source Intelligence: information from public sources anyone can access.'],['Can it tell me who a person really is?','No tool can prove that from public scraps. It shows evidence and confidence so you can judge carefully.'],['Is my research uploaded anywhere?','No. Cases live in your browser; export a backup file to keep them safe.']]},
 fa:{name:'OSINT Workbench', tag:'از منابع عمومی تحقیق کنید، با مدرک نه حدس.',
  what:'OSINT Workbench میزکار تحقیق برای بررسی چیزها در اینترنت عمومی است: یک نام کاربری، دامنه، ایمیل یا عکس. یافته‌ها گراف پیوند می‌شوند؛ هر مدرک با منبع، زمان و هش اثر انگشت ذخیره می‌شود و هر ارتباط امتیاز اطمینان شفاف با دلیل‌هایش می‌گیرد. هرگز قطعیتی را که ندارد ادعا نمی‌کند.',
  steps:['یک پرونده بسازید و سؤال دقیق‌تان را بنویسید، مثلاً «آیا این حساب واقعاً همان مغازه است؟».','آنچه می‌دانید را به‌صورت موجودیت اضافه کنید: نام کاربری، دامنه، ایمیل یا عکس.','یک pivot منابع عمومی اجرا کنید یا یافته‌ها را با لینک منبعشان دستی اضافه کنید.','امتیاز اطمینان و دلیل‌هایش را بخوانید؛ پیوند ضعیف، ضعیف می‌ماند.','گزارشی خروجی بگیرید یا چاپ کنید که برای هر ادعا مدرک و محدودیتش را نشان می‌دهد.'],
  example:'فروشنده‌ای می‌خواهد بیرون از بازارگاه پول بفرستید. نام کاربری را در سایت‌های عمومی بررسی می‌کنید، ثبت دامنه را می‌بینید و هر یافته را به‌عنوان مدرک ذخیره می‌کنید. گزارش نشان می‌دهد کدام پیوندها قوی‌اند، کدام فقط هم‌نامی‌اند و چه چیزی اثبات‌نشده مانده است؛ پیش از فرستادن پول.',
  safety:'فقط منابع عمومی و هدف قانونی: بدون نفوذ به حساب، بدون داده‌ی نشت‌کرده‌ی خصوصی و بدون شناسایی چهره. نام کاربری یکسانِ تنها مدرک ضعیفی است و ابزار همین را می‌گوید. داده‌ی پرونده روی دستگاه شما می‌ماند؛ pivotها اینترنت می‌خواهند و بعضی نتیجه‌ها صادقانه «نامشخص» برمی‌گردند.',
  faq:[['OSINT یعنی چه؟','اطلاعات از منابع باز: اطلاعاتی از منابع عمومی که هرکس می‌تواند به آن‌ها دسترسی داشته باشد.'],['می‌تواند بگوید یک نفر واقعاً کیست؟','هیچ ابزاری از تکه‌های عمومی این را ثابت نمی‌کند. مدرک و اطمینان را نشان می‌دهد تا با دقت قضاوت کنید.'],['تحقیقم جایی آپلود می‌شود؟','نه. پرونده‌ها در مرورگر شما زندگی می‌کنند؛ برای نگه‌داری امن فایل پشتیبان خروجی بگیرید.']]}},

{id:'secretscan', icon:'🦀', tint:'#3a1a12', url:'https://github.com/CWRK43/secretscan/releases/latest', kind:'desktop',
 en:{name:'SecretScan', tag:'Find leaked keys and passwords in your files — fully offline.',
  what:'SecretScan is a small program for Windows, Mac and Linux, written in Rust. It scans files and folders on your own computer for things that should never be shared: API keys, access tokens, private keys and passwords. Findings are masked, so the secret itself is never printed in full. Nothing is uploaded, ever.',
  steps:['Download the file for your system from the releases page: Windows = secretscan-windows-x86_64.exe, Mac = secretscan-macos-x86_64, Linux = secretscan-linux-x86_64. It lands in your Downloads folder.',
'Open a terminal. Windows: press the Windows key, type PowerShell, press Enter. Mac: Command+Space, type Terminal, Enter. Linux: Ctrl+Alt+T.',
'Go to Downloads: type cd Downloads and press Enter. On Mac/Linux first make it runnable: chmod +x secretscan-macos-x86_64 (or the Linux name), then Enter.',
'Run it on a folder. Windows: .\\secretscan-windows-x86_64.exe followed by a space, then drag the folder you want to check into the window (its path appears), then Enter. Mac/Linux: ./secretscan-macos-x86_64 then space, drag the folder in, Enter.',
'If Windows SmartScreen or Mac Gatekeeper warns about an unknown developer, that is expected for an unsigned free program: choose More info / Run anyway on Windows, or right-click the file and choose Open on Mac — only if you downloaded it from the official CWRK43 releases page.',
'Read the result. A clean scan prints that no secrets were found. Findings list the file, line number and a masked preview. If a real key is found, treat it as leaked: create a new one at the provider and delete the old one; deleting the file alone is not enough.'],
  example:'Before sharing a project folder with a colleague, you scan it and SecretScan finds an old cloud key inside a notes file. You rotate that key at the provider, remove it from the file, scan again, and share the folder with a clean result.',
  safety:'SecretScan runs completely offline and sends nothing anywhere. A clean scan is reassuring but not proof that nothing leaked; patterns cannot catch every format. Never paste a found secret into a chat or website to “check” it — rotate it at the provider instead.',
  faq:[['I have never used a terminal. Is it hard?','It is one line: program name, space, folder path, Enter. The steps above open the terminal for you on each system.'],['Which file do I download?','Windows: the .exe file. Mac: use macos-x86_64; on Apple-silicon Macs it runs through Rosetta (the arm64 build is not published yet). Linux: linux-x86_64.'],['It flagged a sample in documentation. Is that real?','Possibly a fake example. Check the file and line it points to; list known harmless samples in a .secretscanignore file next to what you scan.']]},
 fa:{name:'SecretScan', tag:'کلید و رمز لو رفته را در فایل‌هایتان پیدا کنید؛ کاملاً آفلاین.',
  what:'SecretScan برنامه‌ای کوچک برای ویندوز، مک و لینوکس است که با Rust نوشته شده. فایل‌ها و پوشه‌های رایانه‌ی خودتان را برای چیزهایی اسکن می‌کند که هرگز نباید به اشتراک گذاشته شوند: کلید API، توکن دسترسی، کلید خصوصی و رمز. یافته‌ها ماسک می‌شوند تا خود راز هرگز کامل چاپ نشود. هیچ‌چیز آپلود نمی‌شود، هرگز.',
  steps:['فایل سیستم‌تان را از صفحه‌ی ریلیزها دانلود کنید: ویندوز secretscan-windows-x86_64.exe، مک secretscan-macos-x86_64 و لینوکس secretscan-linux-x86_64. فایل در پوشه‌ی Downloads می‌نشیند.',
'ترمینال را باز کنید. ویندوز: کلید ویندوز، تایپ PowerShell و Enter. مک: Command+Space، تایپ Terminal و Enter. لینوکس: Ctrl+Alt+T.',
'به Downloads بروید: cd Downloads تایپ کنید و Enter بزنید. در مک و لینوکس اول اجراپذیرش کنید: chmod +x secretscan-macos-x86_64 (یا نام لینوکسی) و Enter.',
'روی یک پوشه اجراش کنید. ویندوز: .\\secretscan-windows-x86_64.exe و بعد یک فاصله، سپس پوشه‌ای را که می‌خواهید بررسی کنید داخل پنجره بکشید تا مسیرش بیاید و Enter بزنید. مک و لینوکس: ./secretscan-macos-x86_64 و فاصله، پوشه را بکشید داخل و Enter.',
'اگر SmartScreen ویندوز یا Gatekeeper مک درباره‌ی توسعه‌دهنده‌ی ناشناخته هشدار داد، برای برنامه‌ی رایگان امضانشده طبیعی است: در ویندوز More info و Run anyway و در مک راست‌کلیک و Open — فقط اگر از صفحه‌ی رسمی ریلیزهای CWRK43 دانلود کرده‌اید.',
'نتیجه را بخوانید. اسکن پاک می‌نویسد رازی پیدا نشد. یافته‌ها فایل، شماره‌ی خط و پیش‌نمایش ماسک‌شده را نشان می‌دهند. اگر کلید واقعی پیدا شد، لو رفته حسابش کنید: نزد ارائه‌دهنده تازه بسازید و قبلی را حذف کنید؛ فقط پاک‌کردن فایل کافی نیست.'],
  example:'پیش از به‌اشتراک‌گذاشتن پوشه‌ی پروژه با همکار، اسکنش می‌کنید و SecretScan کلید ابری قدیمی‌ای را داخل فایل یادداشت پیدا می‌کند. کلید را نزد ارائه‌دهنده عوض می‌کنید، از فایل حذفش می‌کنید، دوباره اسکن می‌کنید و پوشه را با نتیجه‌ی پاک به اشتراک می‌گذارید.',
  safety:'SecretScan کاملاً آفلاین اجرا می‌شود و چیزی هیچ‌جا نمی‌فرستد. اسکن پاک خیال‌راحت‌کننده است اما اثبات نبود نشت نیست؛ الگوها همه‌ی قالب‌ها را نمی‌گیرند. راز پیدا شده را هرگز برای «بررسی» در چت یا سایتی نچسبانید؛ به‌جایش نزد ارائه‌دهنده عوضش کنید.',
  faq:[['هرگز از ترمینال استفاده نکرده‌ام. سخت است؟','یک خط است: نام برنامه، فاصله، مسیر پوشه، Enter. قدم‌های بالا ترمینال را روی هر سیستم برایتان باز می‌کند.'],['کدام فایل را دانلود کنم؟','ویندوز: فایل .exe. مک: macos-x86_64 را بگیرید؛ روی مک‌های تراشه‌ی اپل با Rosetta اجرا می‌شود و نسخه‌ی arm64 هنوز منتشر نشده است. لینوکس: linux-x86_64.'],['نمونه‌ای در مستندات را علامت زد. واقعی است؟','شاید مثال جعلی باشد. فایل و خطی را که نشان می‌دهد بررسی کنید و نمونه‌های بی‌ضرر شناخته‌شده را در فایل .secretscanignore کنار محل اسکن فهرست کنید.']]}}
);

TOOLS.push(
{id:'secretscan-studio', icon:'🖥️', tint:'#3a1a12', url:'https://github.com/CWRK43/secretscan-studio/releases/latest', kind:'desktop',
 en:{name:'SecretScan Studio', tag:'The secret scanner with a friendly window — drag, scan, clean.',
  what:'SecretScan Studio is the graphical edition of SecretScan, built in Rust with Tauri for Windows, Mac and Linux. Drag a folder or files into the window and it scans them on your own computer for API keys, tokens, private keys and passwords. Findings are grouped by severity with masked previews, so the secret itself is never shown in full. No terminal, no account, no upload.',
  steps:['Download the installer for your system from the releases page: Windows setup or msi, Mac dmg (Apple silicon or Intel), Linux AppImage, deb or rpm.','Install and open SecretScan Studio. If Windows SmartScreen or Mac Gatekeeper warns about an unknown developer, that is expected for an unsigned free program — continue only if you downloaded it from the official CWRK43 releases page.','Drag the folder or files you want to check into the window, or pick them with the button.','Press scan and read the result: findings are sorted from critical, each with file, line and a masked preview. Filter or search if there are many.','To clean a file, use the clean action and confirm; a backup copy is kept, and the app warns you that the backup still contains the original secrets.','Export or print the report if you need a record. If a real key was found, rotate it at the provider — cleaning the file alone is not enough.'],
  example:'Before sending a project folder to a new teammate, you drag it into SecretScan Studio. It finds an old cloud key in a notes file, shown masked. You rotate the key, clean the file, scan again to a clean result, and share the folder.',
  safety:'Everything runs locally and offline; files never leave your computer and there is no telemetry. A clean scan is reassuring, not proof nothing leaked — patterns cannot catch every format. Backups made during cleaning contain the original secrets, so delete them once you no longer need them. Installers are unsigned, so first-run warnings are possible.',
  faq:[['How is it different from SecretScan?','Same scanning engine, friendly window instead of commands. SecretScan suits automation and CI; Studio suits people.'],['Which file do I download?','Windows: setup.exe or msi. Mac: the dmg matching your chip, aarch64 for Apple silicon, x64 for Intel. Linux: AppImage, deb or rpm.'],['It flagged a sample in documentation. Is that real?','Possibly a fake example. Open the file and line it points to and judge; real keys must be rotated at the provider.']]},
 fa:{name:'SecretScan Studio', tag:'اسکنر راز با پنجره‌ی دوستانه؛ بکشید، اسکن کنید، پاک کنید.',
  what:'SecretScan Studio نسخه‌ی گرافیکی SecretScan است که با Rust و Tauri برای ویندوز، مک و لینوکس ساخته شده. پوشه یا فایل‌ها را داخل پنجره بکشید تا روی رایانه‌ی خودتان برای کلید API، توکن، کلید خصوصی و رمز اسکن شوند. یافته‌ها بر اساس شدت گروه‌بندی و با پیش‌نمایش ماسک‌شده نشان داده می‌شوند تا خود راز هرگز کامل دیده نشود. بدون ترمینال، بدون حساب و بدون آپلود.',
  steps:['نصب‌کننده‌ی سیستم‌تان را از صفحه‌ی ریلیزها دانلود کنید: setup یا msi ویندوز، dmg مک (تراشه‌ی اپل یا اینتل) و AppImage یا deb یا rpm لینوکس.','نصب و بازش کنید. اگر SmartScreen ویندوز یا Gatekeeper مک درباره‌ی توسعه‌دهنده‌ی ناشناخته هشدار داد، برای برنامه‌ی رایگان امضانشده طبیعی است؛ فقط اگر از صفحه‌ی رسمی ریلیزهای CWRK43 دانلود کرده‌اید ادامه دهید.','پوشه یا فایل‌هایی را که می‌خواهید بررسی کنید داخل پنجره بکشید یا با دکمه انتخابشان کنید.','اسکن را بزنید و نتیجه را بخوانید: یافته‌ها از بحرانی مرتب شده‌اند و هرکدام فایل، خط و پیش‌نمایش ماسک‌شده دارند. اگر زیاد بودند فیلتر یا جستجو کنید.','برای پاک‌سازی فایل، اقدام پاک‌سازی را بزنید و تأیید کنید؛ نسخه‌ی پشتیبان نگه داشته می‌شود و برنامه هشدار می‌دهد که پشتیبان هنوز رازهای اصلی را دارد.','اگر سند لازم دارید گزارش را خروجی بگیرید یا چاپ کنید. اگر کلید واقعی پیدا شد، نزد ارائه‌دهنده عوضش کنید؛ فقط پاک‌کردن فایل کافی نیست.'],
  example:'پیش از فرستادن پوشه‌ی پروژه برای هم‌تیمی تازه، آن را داخل SecretScan Studio می‌کشید. کلید ابری قدیمی‌ای در فایل یادداشت پیدا می‌شود، ماسک‌شده. کلید را عوض می‌کنید، فایل را پاک می‌کنید، دوباره تا نتیجه‌ی پاک اسکن می‌کنید و پوشه را به اشتراک می‌گذارید.',
  safety:'همه‌چیز محلی و آفلاین اجرا می‌شود؛ فایل‌ها از رایانه‌تان بیرون نمی‌روند و تله‌متری در کار نیست. اسکن پاک خیال‌راحت‌کننده است، نه اثبات نبود نشت؛ الگوها همه‌ی قالب‌ها را نمی‌گیرند. پشتیبان‌های هنگام پاک‌سازی رازهای اصلی را دارند، پس وقتی دیگر لازمشان ندارید حذفشان کنید. نصب‌کننده‌ها امضا نشده‌اند و هشدار اجرای اول ممکن است.',
  faq:[['با SecretScan چه فرقی دارد؟','همان موتور اسکن، با پنجره‌ی دوستانه به‌جای فرمان. SecretScan برای خودکارسازی و CI و Studio برای انسان مناسب است.'],['کدام فایل را دانلود کنم؟','ویندوز: setup.exe یا msi. مک: dmg متناسب با تراشه‌تان، aarch64 برای تراشه‌ی اپل و x64 برای اینتل. لینوکس: AppImage یا deb یا rpm.'],['نمونه‌ای در مستندات را علامت زد. واقعی است؟','شاید مثال جعلی باشد. فایل و خطی را که نشان می‌دهد باز کنید و قضاوت کنید؛ کلید واقعی باید نزد ارائه‌دهنده عوض شود.']]}},

{id:'linklens', icon:'🔗', tint:'#12303a', url:'https://cwrk43.github.io/linklens/', kind:'web',
 en:{name:'LinkLens', tag:'Check a suspicious link safely — without opening it.',
  what:'LinkLens examines the shape of a link and gives it a phishing risk score from 0 to 100, with a plain reason for every point: look-alike letters and punycode, a brand name hiding in a subdomain, typosquatted domains, IP addresses instead of names, shorteners, deceptive @ signs, risky endings and more. It works offline as a web app on phone and desktop, and also as a graphical Rust/Tauri program. The link is never opened or fetched.',
  steps:['Open LinkLens on the web, or install the desktop edition from its releases page.','Paste the suspicious link — or the whole message; LinkLens finds the links inside.','Read the score and the reasons, and see the real site highlighted in the breakdown.','If it looks dangerous, do not open it: go to the service through its official app or by typing the address yourself.','Export or copy the report if you want to warn the person who sent it.'],
  example:'A message says your bank account is locked and links to a site whose address contains the bank name in a subdomain of something else. LinkLens scores it high, shows the real domain, and you open your banking app directly instead — where nothing is locked.',
  safety:'LinkLens only reads the link text; it never visits the address, so checking is safe. A low score is not proof a link is safe: it judges the shape, not the destination, and a shortener hides where it really goes. When in doubt, reach the service through official channels.',
  faq:[['Is it safe to paste a bad link here?','Yes. Nothing is opened or sent anywhere; analysis happens on your device.'],['The score is low. Can I open it?','Low means no warning signs in the shape, not a guarantee. For banking or passwords, still go through the official app or typed address.'],['Where do I get the desktop edition?','From the LinkLens releases on GitHub: Windows, Mac and Linux installers. The web edition needs no install and works offline after first load.']]} ,
 fa:{name:'LinkLens', tag:'لینک مشکوک را با خیال راحت بررسی کنید، بدون باز کردنش.',
  what:'LinkLens شکل یک لینک را بررسی می‌کند و امتیاز خطر فیشینگ از ۰ تا ۱۰۰ می‌دهد، با دلیل روشن برای هر امتیاز: حروف هم‌شکل و پانی‌کد، نام برند پنهان‌شده در زیر دامنه، دامنه‌ی تایپ‌اسکوات، آی‌پی به‌جای نام، کوتاه‌کننده، علامت @ فریبنده، پسوند پرخطر و بیشتر. به‌صورت ابزار وب روی گوشی و رایانه آفلاین کار می‌کند و نسخه‌ی گرافیکی Rust/Tauri هم دارد. لینک هرگز باز یا واکشی نمی‌شود.',
  steps:['LinkLens را روی وب باز کنید یا نسخه‌ی رایانه‌اش را از صفحه‌ی ریلیزها نصب کنید.','لینک مشکوک را بچسبانید، یا کل پیام را؛ LinkLens لینک‌های داخلش را پیدا می‌کند.','امتیاز و دلیل‌ها را بخوانید و سایت واقعی را در تجزیه‌ی لینک برجسته ببینید.','اگر خطرناک به نظر رسید بازش نکنید: از اپ رسمی سرویس یا با تایپ‌کردن نشانی توسط خودتان وارد شوید.','اگر می‌خواهید به فرستنده هشدار بدهید، گزارش را خروجی بگیرید یا کپی کنید.'],
  example:'پیامی می‌گوید حسابتان قفل شده و به سایتی لینک می‌دهد که نشانی‌اش نام بانک را در زیر دامنه‌ی چیز دیگری دارد. LinkLens امتیاز بالا می‌دهد و دامنه‌ی واقعی را نشان می‌دهد؛ شما مستقیم اپ بانک را باز می‌کنید و می‌بینید هیچ‌چیز قفل نیست.',
  safety:'LinkLens فقط متن لینک را می‌خواند و هرگز به نشانی سر نمی‌زند، پس بررسی امن است. امتیاز کم اثبات امن بودن لینک نیست: شکل را قضاوت می‌کند نه مقصد را و کوتاه‌کننده مقصد واقعی را پنهان می‌کند. هنگام تردید، از کانال رسمی سرویس وارد شوید.',
  faq:[['چسباندن لینک بد این‌جا امن است؟','بله. هیچ‌چیز باز یا جایی فرستاده نمی‌شود؛ تحلیل روی دستگاه خودتان انجام می‌شود.'],['امتیاز کم است. بازش کنم؟','کم یعنی در شکل لینک نشانه‌ی هشداری نیست، نه تضمین. برای بانک و رمز، باز هم از اپ رسمی یا نشانی تایپ‌شده وارد شوید.'],['نسخه‌ی رایانه را از کجا بگیرم؟','از ریلیزهای LinkLens در گیت‌هاب: نصب‌کننده‌ی ویندوز، مک و لینوکس. نسخه‌ی وب نصب نمی‌خواهد و بعد از بارگذاری اول آفلاین کار می‌کند.']]}}
);

TOOLS.push(
{id:'filevault', icon:'🔒', tint:'#1a2a3a', url:'https://cwrk43.github.io/filevault/', kind:'web',
 en:{name:'FileVault', tag:'Lock a file with a password only you know.',
  what:'FileVault is a local file vault: drop in a file, set a password, and get a .fvlt file that only that password can open. It works as a web app on phone and computer and as a graphical Rust/Tauri desktop program for Windows, Mac and Linux. There is no account, no cloud and no network: encryption happens entirely on your own device, and your original file is never changed or deleted.',
  steps:['Open the web version, or download and install the desktop edition from the FileVault releases page on GitHub (Windows, Mac and Linux installers).','Drop the file you want to lock onto FileVault, or choose it with the button. One file at a time.','Type a long passphrase — at least 8 characters, and four or five random words are ideal — then repeat it. Length beats complexity.','Press “Lock file” and choose where to save. You get a file named like yourfile.ext.fvlt.','Before deleting any original, drop the .fvlt file back in and unlock it once to prove the password works. Dropping a .fvlt file switches to unlock mode automatically.','To unlock later: drop the .fvlt file, type the same password, press “Unlock file”, and the original file returns with its original name.','If the file must also open on a phone or in a browser, tick “Compatible mode” in the desktop app before locking; the web version always uses compatible mode, so its files open everywhere.'],
  example:'You keep a scan of your passport and bank letters on a shared computer. You lock each one with a long passphrase, test that the .fvlt file unlocks, store the passphrase in your password manager, and only then delete the plain originals. Anyone who copies the .fvlt files gets ciphertext, not your documents.',
  safety:'⚠ If you lose the password, the file is gone forever. There is no recovery, no reset and no back door — that is the point. Keep the password somewhere safe, separate from the encrypted file, and never reuse a password from another site: anyone who obtains a .fvlt file can guess passwords offline for as long as they like, so the strength of your passphrase is the whole defence. The file name and contents are encrypted; the approximate size and the fact that it is a FileVault file stay visible. FileVault does not delete or securely wipe your original. A wrong password or a tampered file is rejected and leaves no partial output. Desktop installers are unsigned, so Windows or Mac may warn on first launch — continue only if you downloaded from the official CWRK43 releases page. The web version refuses files over 512 MB; use the desktop app for larger files.',
  faq:[['I forgot the password. Can you recover my file?','No — nobody can, including the author. There is no master key and no recovery service. That is exactly what makes the vault trustworthy.'],['Web version or desktop app — which should I use?','The web version needs no install and its files open everywhere. The desktop app handles very large files and offers a stronger default mode; tick “Compatible mode” there when the file also needs to open on a phone or in a browser. A strong-mode file dropped into the web version gets a clear explanation, not a vague error.'],['Is my file uploaded anywhere?','No. Locking and unlocking happen on your device; the password is never stored, logged or sent anywhere.'],['What happens if the output file already exists?','FileVault asks before replacing it — it never overwrites silently.']]},
 fa:{name:'FileVault', tag:'فایل را با رمزی قفل کنید که فقط خودتان می‌دانید.',
  what:'FileVault گاوصندوق محلی فایل است: فایل را بیندازید داخل، رمز بگذارید و یک فایل .fvlt بگیرید که فقط همان رمز بازش می‌کند. هم به‌صورت ابزار وب روی گوشی و رایانه کار می‌کند و هم برنامه‌ی گرافیکی Rust/Tauri برای ویندوز، مک و لینوکس دارد. نه حسابی هست، نه ابری و نه شبکه‌ای: رمزگذاری کاملاً روی دستگاه خودتان انجام می‌شود و فایل اصلی‌تان هرگز تغییر یا حذف نمی‌شود.',
  steps:['نسخه‌ی وب را باز کنید یا نسخه‌ی رایانه را از صفحه‌ی ریلیزهای FileVault در گیت‌هاب دانلود و نصب کنید (نصب‌کننده‌ی ویندوز، مک و لینوکس).','فایلی را که می‌خواهید قفل کنید روی FileVault بکشید یا با دکمه انتخابش کنید. هر بار یک فایل.','یک عبارت عبور بلند تایپ کنید؛ دست‌کم ۸ نویسه و چهار یا پنج واژه‌ی تصادفی ایده‌آل است؛ بعد تکرارش کنید. بلندی از پیچیدگی مهم‌تر است.','دکمه‌ی «قفل کردن فایل» را بزنید و محل ذخیره را انتخاب کنید. فایلی با نامی شبیه yourfile.ext.fvlt می‌گیرید.','پیش از حذف هر اصل، فایل .fvlt را دوباره بیندازید داخل و یک بار بازش کنید تا مطمئن شوید رمز کار می‌کند. انداختن فایل .fvlt خودش حالت باز کردن را فعال می‌کند.','برای باز کردن در آینده: فایل .fvlt را بیندازید، همان رمز را تایپ کنید و «باز کردن فایل» را بزنید؛ فایل اصلی با نام اصلی‌اش برمی‌گردد.','اگر فایل باید روی گوشی یا در مرورگر هم باز شود، پیش از قفل کردن در برنامه‌ی رایانه گزینه‌ی «حالت سازگار» را بزنید؛ نسخه‌ی وب همیشه حالت سازگار است و فایل‌هایش همه‌جا باز می‌شوند.'],
  example:'اسکن گذرنامه و نامه‌های بانکی‌تان روی رایانه‌ای مشترک است. هرکدام را با عبارت عبور بلند قفل می‌کنید، باز شدن فایل .fvlt را آزمایش می‌کنید، عبارت عبور را در مدیر رمزتان نگه می‌دارید و فقط آن‌وقت اصل‌های ساده را حذف می‌کنید. هرکس فایل‌های .fvlt را کپی کند متن رمز‌شده می‌گیرد، نه سندهایتان را.',
  safety:'⚠ اگر رمز را گم کنید، فایل برای همیشه رفته است. نه بازیابی هست، نه بازنشانی و نه درِ پشتی؛ اصل ماجرا همین است. رمز را جای امنی، جدا از فایل رمز‌شده نگه دارید و هرگز رمز سایت دیگری را دوباره استفاده نکنید: هرکس به فایل .fvlt برسد می‌تواند هرقدر بخواهد آفلاین رمز حدس بزند، پس قدرت عبارت عبورتان همه‌ی دفاع شماست. نام و محتوای فایل رمز‌شده‌اند؛ اندازه‌ی تقریبی و FileVault بودن فایل دیده می‌شود. FileVault اصل فایلتان را حذف یا پاک‌سازی امن نمی‌کند. رمز اشتباه یا فایل دست‌کاری‌شده رد می‌شود و خروجی نصفه‌ای باقی نمی‌گذارد. نصب‌کننده‌های رایانه امضا نشده‌اند و ویندوز یا مک ممکن است در اجرای اول هشدار بدهند؛ فقط اگر از صفحه‌ی رسمی ریلیزهای CWRK43 دانلود کرده‌اید ادامه دهید. نسخه‌ی وب فایل بزرگ‌تر از ۵۱۲ مگابایت را نمی‌پذیرد؛ برای فایل بزرگ‌تر از برنامه‌ی رایانه استفاده کنید.',
  faq:[['رمز را فراموش کرده‌ام. فایلم را برمی‌گردانید؟','نه؛ هیچ‌کس نمی‌تواند، حتی سازنده‌اش. نه کلید اصلی هست و نه خدمت بازیابی. دقیقاً همین گاوصندوق را قابل اعتماد می‌کند.'],['نسخه‌ی وب یا برنامه‌ی رایانه؛ کدام؟','نسخه‌ی وب نصب نمی‌خواهد و فایل‌هایش همه‌جا باز می‌شوند. برنامه‌ی رایانه فایل‌های خیلی بزرگ را هم می‌گیرد و حالت پیش‌فرض قوی‌تری دارد؛ وقتی فایل باید روی گوشی یا در مرورگر هم باز شود، آن‌جا «حالت سازگار» را بزنید. فایل حالت قوی در نسخه‌ی وب توضیح روشن می‌گیرد، نه خطای مبهم.'],['فایلم جایی آپلود می‌شود؟','نه. قفل و باز کردن روی دستگاه خودتان انجام می‌شود و رمز هرگز ذخیره، ثبت یا جایی فرستاده نمی‌شود.'],['اگر فایل خروجی از قبل باشد چه می‌شود؟','FileVault پیش از جایگزینی می‌پرسد و هرگز بی‌صدا روی فایل موجود نمی‌نویسد.']]}},

{id:'chess-engine', icon:'♟️', tint:'#2a1a2e', url:'https://cwrk43.github.io/chess-engine/', kind:'web',
 en:{name:'Chess Engine', tag:'Play chess against your own engine — offline, no account.',
  what:'Chess Engine is a graphical chess board with its own engine written in Rust. Play on the web on phone or computer, install it like an app, or download the desktop edition for Windows, Mac and Linux. Choose your colour and one of five levels — Beginner, Easy, Medium, Hard and Master — or play two-player on one device. An evaluation bar shows who is better, and you can undo, offer a draw, play with a clock, and export or import games as PGN. Everything runs offline on your device; nothing is uploaded.',
  steps:['Open the web version (you can install it like an app), or download the desktop edition from the chess-engine releases page on GitHub.','Choose your colour and the engine level, from 1 · Beginner to 5 · Master, then press “New game”. Start low and move up as you win.','Tap a piece and then a highlighted square, or drag the piece. When a pawn reaches the last rank, you choose what it promotes to.','Watch the bar next to the board: white filling up means White is better, and the number is the advantage in pawns.','Made a blunder? “Undo” takes back your last move and the engine reply. “Offer draw” asks the engine; it accepts when it is not clearly better. You can also flip the board, resign, or set a clock of 1, 3, 5 or 10 minutes.','“Export PGN” writes your game in the standard chess format to copy or download and study or share later. Paste a PGN from anywhere and press “Import PGN” to replay it, or load any position from a FEN.'],
  example:'On a trip with no internet, you play three games against the Medium level, undo one blunder to see the better defence, then export the last game as PGN and send it to a friend to analyse together later.',
  safety:'Everything runs on your device and offline; no account, no ads, no tracking, and your games are never uploaded. Honest limits: this is a solid club-level engine, not Stockfish — no opening book, no endgame tablebases and no neural network, so Master level is strong but not superhuman. Desktop installers are unsigned, so Windows or Mac may warn on first launch; continue only if you downloaded from the official CWRK43 releases page. Draws by threefold repetition are declared automatically.',
  faq:[['Which level should I pick?','Beginner if you are learning the moves, Easy or Medium for a casual game, Hard and Master when you want a real fight. If you win comfortably twice, move one level up.'],['What is PGN?','Portable Game Notation: the standard text format for a chess game. Export it to share or study your game in any chess app, and import a PGN from anywhere to replay that game here.'],['Can I play a friend on the same device?','Yes — two-player mode on one phone or computer, with the same board, move list and clock.'],['Can I use the engine in other chess programs?','Yes. The Rust engine speaks UCI, the standard engine protocol, so the chess-engine binary from the releases page also works inside chess GUIs such as Arena, Cute Chess or BanksiaGUI.']]},
 fa:{name:'Chess Engine', tag:'با موتور شطرنج خودتان بازی کنید؛ آفلاین و بدون حساب.',
  what:'Chess Engine صفحه‌ی گرافیکی شطرنج با موتور خودش است که با Rust نوشته شده. روی وب با گوشی یا رایانه بازی کنید، مثل اپ نصبش کنید یا نسخه‌ی رایانه‌اش را برای ویندوز، مک و لینوکس دانلود کنید. رنگتان و یکی از پنج سطح را انتخاب کنید: مبتدی، آسان، متوسط، سخت و استاد؛ یا دونفره روی یک دستگاه بازی کنید. نوار ارزیابی نشان می‌دهد چه کسی بهتر است و می‌توانید حرکت را برگردانید، پیشنهاد تساوی بدهید، با ساعت بازی کنید و بازی را به‌صورت PGN خروجی بگیرید یا وارد کنید. همه‌چیز آفلاین روی دستگاه خودتان اجرا می‌شود و چیزی آپلود نمی‌شود.',
  steps:['نسخه‌ی وب را باز کنید (می‌توانید مثل اپ نصبش کنید) یا نسخه‌ی رایانه را از صفحه‌ی ریلیزهای chess-engine در گیت‌هاب دانلود کنید.','رنگتان و سطح موتور را انتخاب کنید، از ۱ · مبتدی تا ۵ · استاد، و «بازی جدید» را بزنید. از پایین شروع کنید و با بردن بالا بروید.','روی مهره و بعد خانه‌ی مشخص‌شده بزنید یا مهره را بکشید. وقتی پیاده به ردیف آخر می‌رسد، خودتان انتخاب می‌کنید به چه مهره‌ای ترفیع یابد.','نوار کنار صفحه را ببینید: پر شدن سفید یعنی سفید بهتر است و عدد، برتری بر حسب پیاده است.','اشتباه فاحش کردید؟ «برگشت» حرکت آخر شما و پاسخ موتور را پس می‌گیرد. «پیشنهاد تساوی» از موتور می‌پرسد و وقتی آشکارا بهتر نیست می‌پذیرد. صفحه را هم می‌توانید بچرخانید، تسلیم شوید یا ساعت ۱، ۳، ۵ یا ۱۰ دقیقه‌ای بگذارید.','«خروجی PGN» بازی‌تان را در قالب استاندارد شطرنج می‌نویسد تا کپی یا دانلود کنید و بعداً مطالعه یا به اشتراک بگذارید. PGN هرجا را بچسبانید و «ورود PGN» را بزنید تا بازپخش شود، یا هر وضعیتی را از FEN بارگذاری کنید.'],
  example:'در سفری بدون اینترنت، سه بازی با سطح متوسط انجام می‌دهید، یک اشتباه فاحش را برمی‌گردانید تا دفاع بهتر را ببینید و بعد بازی آخر را به‌صورت PGN خروجی می‌گیرید تا برای دوستتان بفرستید و با هم تحلیلش کنید.',
  safety:'همه‌چیز روی دستگاه شما و آفلاین اجرا می‌شود؛ بدون حساب، بدون تبلیغ و بدون ردیابی و بازی‌هایتان هرگز آپلود نمی‌شوند. محدودیت صادقانه: این موتور سطح باشگاهیِ محکمی است، نه Stockfish؛ نه کتاب گشایش دارد، نه جدول پایان‌بازی و نه شبکه‌ی عصبی، پس سطح استاد قوی است اما فوق‌انسانی نیست. نصب‌کننده‌های رایانه امضا نشده‌اند و ویندوز یا مک ممکن است در اجرای اول هشدار بدهند؛ فقط اگر از صفحه‌ی رسمی ریلیزهای CWRK43 دانلود کرده‌اید ادامه دهید. تساوی با تکرار سه‌باره‌ی وضعیت خودکار اعلام می‌شود.',
  faq:[['کدام سطح را انتخاب کنم؟','اگر حرکت‌ها را یاد می‌گیرید مبتدی، برای بازی معمولی آسان یا متوسط و وقتی نبرد واقعی می‌خواهید سخت و استاد. اگر دو بار راحت بردید، یک سطح بالا بروید.'],['PGN چیست؟','قالب متن استاندارد بازی شطرنج است. خروجی بگیرید تا بازی‌تان را در هر اپ شطرنجی به اشتراک بگذارید یا مطالعه کنید و PGN هرجا را وارد کنید تا همان بازی این‌جا بازپخش شود.'],['می‌توانم با دوستم روی یک دستگاه بازی کنم؟','بله؛ حالت دونفره روی یک گوشی یا رایانه، با همان صفحه، فهرست حرکت و ساعت.'],['موتور را در برنامه‌های شطرنج دیگر هم می‌شود استفاده کرد؟','بله. موتور Rust پروتکل UCI، پروتکل استاندارد موتورها، را می‌فهمد و فایل chess-engine از صفحه‌ی ریلیزها داخل رابط‌های شطرنجی مثل Arena و Cute Chess و BanksiaGUI هم کار می‌کند.']]}}
);

function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let savedLang=null; try{savedLang=localStorage.getItem('cwrk43-site-lang');}catch(e){}
let lang = savedLang || ((navigator.language||'en').toLowerCase().startsWith('fa') ? 'fa' : 'en');
if(lang!=='fa') lang='en';

function render(){
  const t = UI[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang==='fa' ? 'rtl' : 'ltr';
  document.title = t.title;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); if(t[k]) el.textContent=t[k]; });
  document.getElementById('lang-en').setAttribute('aria-pressed', String(lang==='en'));
  document.getElementById('lang-fa').setAttribute('aria-pressed', String(lang==='fa'));

  document.getElementById('need-grid').innerHTML = NEEDS.map(n=>{
    const c=n[lang];
    return `<a class="need" href="#guide-${n.tool}"><span class="need-icon" aria-hidden="true">${n.icon}</span><span><strong>${esc(c[0])}</strong><span>${esc(c[1])}</span></span></a>`;
  }).join('');

  document.getElementById('tool-grid').innerHTML = TOOLS.map(tool=>{
    const c=tool[lang];
    return `<article class="tool">
      <div class="tool-head"><span class="tool-icon tint-${tool.id}" aria-hidden="true">${tool.icon}</span>
      <div><h3>${esc(c.name)}</h3><span class="kind">${esc(tool.kind==='web'?t.webApp:t.desktopApp)}</span></div></div>
      <p>${esc(c.tag)}</p>
      <div class="tool-actions">
        <a class="btn btn-primary" href="${tool.url}" rel="noopener" aria-label="${esc((tool.kind==='web'?t.openTool:t.download)+' — '+c.name)}">${esc(tool.kind==='web'?t.openTool:t.download)}</a>
        <a class="btn btn-ghost" href="#guide-${tool.id}" aria-label="${esc(t.readGuide+' — '+c.name)}">${esc(t.readGuide)}</a>
      </div></article>`;
  }).join('');

  document.getElementById('guide-list').innerHTML = TOOLS.map(tool=>{
    const c=tool[lang];
    return `<details class="guide" id="guide-${tool.id}">
      <summary><span class="g-icon" aria-hidden="true">${tool.icon}</span><h3 class="g-title">${esc(c.name)} <span class="g-tag">— ${esc(c.tag)}</span></h3><span class="g-chevron" aria-hidden="true">▾</span></summary>
      <div class="guide-body">
        <h4>${esc(t.whatTitle)}</h4><p>${esc(c.what)}</p>
        <h4>${esc(t.stepsTitle)}</h4><ol>${c.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
        <h4>${esc(t.exampleTitle)}</h4><div class="example"><p>${esc(c.example)}</p></div>
        <h4>${esc(t.safetyTitle)}</h4><div class="safety"><p>${esc(c.safety)}</p></div>
        <h4>${esc(t.faqTitle)}</h4><div class="faq">${c.faq.map((f,i)=>`<details id="faq-${tool.id}-${i}"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div>
        <p class="guide-cta"><a class="btn btn-primary" href="${tool.url}" rel="noopener">${esc(tool.kind==='web'?t.openTool:t.download)} — ${esc(c.name)}</a></p>
      </div></details>`;
  }).join('');
}

function setLang(l){
  const open=[...document.querySelectorAll('details[open]')].map(d=>d.id);
  lang=l; try{localStorage.setItem('cwrk43-site-lang',l);}catch(e){}
  render();
  open.forEach(id=>{const el=document.getElementById(id); if(el) el.open=true;});
}
document.getElementById('lang-en').addEventListener('click',()=>setLang('en'));
document.getElementById('lang-fa').addEventListener('click',()=>setLang('fa'));

/* Open the guide when arriving via an anchor link. */
function openFromHash(){
  const id = location.hash.replace('#','');
  if(id.startsWith('guide-')){
    const el=document.getElementById(id);
    if(el && el.tagName==='DETAILS'){ el.open=true; const rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches; el.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'}); const s=el.querySelector('summary'); if(s) s.focus({preventScroll:true}); }
  }
}
window.addEventListener('hashchange',openFromHash);
render(); openFromHash();

if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); });
}
