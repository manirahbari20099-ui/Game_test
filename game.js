

/* ===== Original script block sequence ===== */

    // ============================================================
// بخش ۱: راه‌اندازی Canvas
// ============================================================

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", { alpha:false, desynchronized:true });

let W = 0;
let H = 0;
let scale = 1;
let cachedGround = 0;
let lastH = 0;

function resize() {
    const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    W = vw;
    H = vh;
    scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(W * scale);
    canvas.height = Math.floor(H * scale);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    lastH = 0;
}

function ground() {
    if (H !== lastH) {
        cachedGround = Math.max(H * 0.72, 200);
        lastH = H;
    }
    return cachedGround;
}

resize();
window.addEventListener("resize", resize);
window.addEventListener("orientationchange", function() { setTimeout(resize, 150); });
if (window.visualViewport) window.visualViewport.addEventListener("resize", resize);

// ============================================================
// بخش ۲: عناصر DOM
// ============================================================

const scoreText = document.getElementById("score");
const bestText = document.getElementById("best");
const comboBox = document.getElementById("combo");
const comboValue = document.getElementById("comboValue");
const startScreen = document.getElementById("startScreen");
const gameOver = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");
const recordText = document.getElementById("record");
const startButton = document.getElementById("start");
const restartButton = document.getElementById("restart");
const menuButton = document.getElementById("menuButton");
const nftButton = document.getElementById("nftButton");
const nftButtonText = document.getElementById("nftButtonText");
const menuPanel = document.getElementById("menuPanel");
const gamesValue = document.getElementById("gamesValue");
const walletBest = document.getElementById("walletBest");
const walletEggs = document.getElementById("walletEggs");
const walletScore = document.getElementById("walletScore");
const finalGames = document.getElementById("finalGames");
const finalEggs = document.getElementById("finalEggs");
const changeThemeBtn = document.getElementById("changeThemeBtn");
const openThemeStartBtn = document.getElementById("openThemeStartBtn");
const openThemeFromMenu = document.getElementById("openThemeFromMenu");
const themeSelectorOverlay = document.getElementById("themeSelectorOverlay");
const closeThemeSelector = document.getElementById("closeThemeSelector");
const currentThemeDisplay = document.getElementById("currentThemeDisplay");
const startThemeLabel = document.getElementById("startThemeLabel");
const myReferralCode = document.getElementById("myReferralCode");
const referralCount = document.getElementById("referralCount");
const copyBtn = document.getElementById("copyReferralCode");
const powerupTimer = document.getElementById('powerupTimer');
const shieldTimeDisplay = document.getElementById('shieldTimeDisplay');
const speedTimeDisplay = document.getElementById('speedTimeDisplay');
const shieldTimerItem = document.getElementById('shieldTimer');
const speedTimerItem = document.getElementById('speedTimer');
const noInternetOverlay = document.getElementById('noInternetOverlay');
const retryBtn = document.getElementById('retryBtn');
const nftModal = document.getElementById('nftModal');
const closeNftModal = document.getElementById('closeNftModal');
const nftTitle = document.getElementById('nftTitle');
const nftContent = document.getElementById('nftContent');
const nftChannelText = document.getElementById('nftChannelText');

const WEBHOOK_URL = "https://benula-webhook-production.up.railway.app";

const TELEGRAM_CHANNELS = {
    fa: 'https://t.me/foxeggs_farsi',
    en: 'https://t.me/foxeggs_farsi'
};

function getChannelUrl() {
    return language === 'fa' ? TELEGRAM_CHANNELS.fa : TELEGRAM_CHANNELS.en;
}

// ============================================================
// بخش ۳: سیستم فصل‌ها
// ============================================================

const SEASONS = {
    spring: {
        id:'spring', nameFa:'بهار', nameEn:'Spring', icon:'🌸',
        logo:'🌸🦊🌷', editionFa:'🌸 فصل شکوفه‌ها 🌸',
        editionEn:'🌸 SEASON OF BLOOMS 🌸', badgeColor:'#ff6fa8'
    },
    summer: {
        id:'summer', nameFa:'تابستان', nameEn:'Summer', icon:'☀️',
        logo:'☀️🦊🌊', editionFa:'☀️ فصل آفتاب ☀️',
        editionEn:'☀️ SUNNY DAYS ☀️', badgeColor:'#ffb030'
    },
    autumn: {
        id:'autumn', nameFa:'پاییز', nameEn:'Autumn', icon:'🍂',
        logo:'🍂🦊🍁', editionFa:'🍁 فصل برگ‌های طلایی 🍁',
        editionEn:'🍁 GOLDEN LEAVES 🍁', badgeColor:'#ffd700'
    },
    winter: {
        id:'winter', nameFa:'زمستان', nameEn:'Winter', icon:'❄️',
        logo:'❄️🦊⛄', editionFa:'❄️ فصل برف و سرما ❄️',
        editionEn:'❄️ FROSTY DAYS ❄️', badgeColor:'#a8d8ff'
    },
    christmas: {
        id:'christmas', nameFa:'کریسمس', nameEn:'Christmas', icon:'🎄',
        logo:'🎄🦊🎁', editionFa:'🎄 جشن کریسمس 🎄',
        editionEn:'🎄 MERRY CHRISTMAS 🎄', badgeColor:'#ff4444'
    },
    nowruz: {
        id:'nowruz', nameFa:'نوروز', nameEn:'Nowruz', icon:'🌷',
        logo:'🌷🦊🐟', editionFa:'🌷 عید نوروز مبارک 🌷',
        editionEn:'🌷 HAPPY NOWRUZ 🌷', badgeColor:'#00d96a'
    },
    birthday: {
        id:'birthday', nameFa:'تولد سازنده', nameEn:"Developer's Birthday", icon:'🎂',
        logo:'🎂🦊🎈', editionFa:'🎂 تولد سازنده Fox Eggs 🎂',
        editionEn:"🎂 FOX EGGS DEVELOPER'S BIRTHDAY 🎂", badgeColor:'#ff69b4'
    },
    anniversary: {
        id:'anniversary', nameFa:'سالگرد', nameEn:'Anniversary', icon:'🎉',
        logo:'🎉🦊🎊', editionFa:'🎉 سالگرد Fox Eggs 🎉',
        editionEn:'🎉 FOX EGGS ANNIVERSARY 🎉', badgeColor:'#ffd700'
    },
    eidFitr: {
        id: 'eidFitr', nameFa: 'عید فطر', nameEn: 'Eid al-Fitr', icon: '🌙',
        logo: '🌙🦊✨', editionFa: '🌙 عید سعید فطر مبارک 🌙',
        editionEn: '🌙 HAPPY EID AL-FITR 🌙', badgeColor: '#00d96a'
    },
    eidAdha: {
        id: 'eidAdha', nameFa: 'عید قربان', nameEn: 'Eid al-Adha', icon: '🐑',
        logo: '🐑🦊🌙', editionFa: '🐑 عید سعید قربان مبارک 🐑',
        editionEn: '🐑 HAPPY EID AL-ADHA 🐑', badgeColor: '#ffd700'
    },
    yalda: {
        id:'yalda', nameFa:'یلدا', nameEn:'Yalda Night', icon:'🍉',
        logo:'🍉🦊🕯️', editionFa:'🍉 شب یلدا مبارک 🍉',
        editionEn:'🍉 HAPPY YALDA NIGHT 🍉', badgeColor:'#b91c1c'
    },
    valentine: {
        id:'valentine', nameFa:'ولنتاین', nameEn:"Valentine's Day", icon:'💕',
        logo:'💕🦊💝', editionFa:'💕 روز عشق مبارک 💕',
        editionEn:"💕 HAPPY VALENTINE'S 💕", badgeColor:'#ec4899'
    },

    chineseNewYear: { id:'chineseNewYear', nameFa:'سال نوی چینی', nameEn:'Chinese New Year', icon:'🧧', logo:'🧧🦊🏮', editionFa:'🧧 جشن فانوس‌های سرخ 🧧', editionEn:'🧧 LANTERN FESTIVAL EDITION 🧧', badgeColor:'#ef4444' },
    veniceCarnival: { id:'veniceCarnival', nameFa:'کارناوال ونیز', nameEn:'Venice Carnival', icon:'🎭', logo:'🎭🦊🎨', editionFa:'🎭 نقاب‌های باشکوه ونیز 🎭', editionEn:'🎭 VENETIAN MASQUERADE EDITION 🎭', badgeColor:'#c084fc' },
    timkat: { id:'timkat', nameFa:'تیمکت', nameEn:'Timkat', icon:'💧', logo:'💧🦊✨', editionFa:'💧 جشن آب و روشنایی 💧', editionEn:'💧 FESTIVAL OF EPIPHANY EDITION 💧', badgeColor:'#38bdf8' },
    intiRaymi: { id:'intiRaymi', nameFa:'اینتی رایمی', nameEn:'Inti Raymi', icon:'☀️', logo:'☀️🦊🏔️', editionFa:'☀️ جشن خورشید اینکا ☀️', editionEn:'☀️ INCA SUN FESTIVAL EDITION ☀️', badgeColor:'#f59e0b' },
    dry: {
        id:'dry', nameFa:'فصل خشک', nameEn:'Dry Season', icon:'☀️',
        logo:'☀️🦊🌵', editionFa:'☀️ فصل خشک و آفتابی ☀️',
        editionEn:'☀️ DRY & SUNNY SEASON ☀️', badgeColor:'#f59e0b'
    },
    wet: {
        id:'wet', nameFa:'فصل بارانی', nameEn:'Wet Season', icon:'🌧️',
        logo:'🌧️🦊🌴', editionFa:'🌧️ فصل باران و سرسبزی 🌧️',
        editionEn:'🌧️ WET & LUSH SEASON 🌧️', badgeColor:'#0ea5e9'
    },
    hot: {
        id:'hot', nameFa:'فصل گرم', nameEn:'Hot Season', icon:'🔥',
        logo:'🔥🦊☀️', editionFa:'🔥 فصل گرم و سوزان 🔥',
        editionEn:'🔥 HOT & SCORCHING SEASON 🔥', badgeColor:'#ef4444'
    },
    rainy: {
        id:'rainy', nameFa:'فصل موسمی', nameEn:'Monsoon Season', icon:'🌧️',
        logo:'🌧️🦊🌿', editionFa:'🌧️ فصل موسمی و بارانی 🌧️',
        editionEn:'🌧️ MONSOON SEASON 🌧️', badgeColor:'#0ea5e9'
    },
    cool: {
        id:'cool', nameFa:'فصل خنک', nameEn:'Cool Season', icon:'🍃',
        logo:'🍃🦊🌬️', editionFa:'🍃 فصل خنک و ملایم 🍃',
        editionEn:'🍃 COOL & MILD SEASON 🍃', badgeColor:'#22c55e'
    },
    roseFestival: {
        id:'roseFestival', nameFa:'جشنواره گل رز', nameEn:'Rose Festival', icon:'🌹',
        logo:'🌹🦊🏔️', editionFa:'🌹 جشنواره گل رز بلغارستان 🌹',
        editionEn:'🌹 BULGARIA ROSE FESTIVAL 🌹', badgeColor:'#fb7185'
    },
    maslenitsa: {
        id:'maslenitsa', nameFa:'ماسلنیتسا', nameEn:'Maslenitsa', icon:'🥞',
        logo:'🥞🦊☀️', editionFa:'🥞 جشن پایان زمستان 🥞',
        editionEn:'🥞 MASLENITSA · END OF WINTER 🥞', badgeColor:'#f59e0b'
    },
    diaDeLosMuertos: {
        id:'diaDeLosMuertos', nameFa:'روز مردگان', nameEn:'Día de los Muertos', icon:'💀',
        logo:'💀🦊🌼', editionFa:'💀 روز مردگان مکزیک 💀',
        editionEn:'💀 DÍA DE LOS MUERTOS 💀', badgeColor:'#f97316'
    },
    hanami: {
        id:'hanami', nameFa:'هانامی', nameEn:'Hanami', icon:'🌸',
        logo:'🌸🦊🏮', editionFa:'🌸 جشن شکوفه‌های گیلاس 🌸',
        editionEn:'🌸 HANAMI · CHERRY BLOSSOMS 🌸', badgeColor:'#f9a8d4'
    }
};


// ============================================================
// سیستم کشور و اقلیم (Country & Climate System)
// ============================================================

const COUNTRIES = [
  {c:"AF",en:"Afghanistan",fa:"افغانستان",cl:"4n"},
  {c:"AL",en:"Albania",fa:"آلبانی",cl:"4n"},
  {c:"DZ",en:"Algeria",fa:"الجزایر",cl:"2"},
  {c:"AD",en:"Andorra",fa:"آندورا",cl:"4n"},
  {c:"AO",en:"Angola",fa:"آنگولا",cl:"2"},
  {c:"AG",en:"Antigua and Barbuda",fa:"آنتیگوا و باربودا",cl:"2"},
  {c:"AR",en:"Argentina",fa:"آرژانتین",cl:"4s"},
  {c:"AM",en:"Armenia",fa:"ارمنستان",cl:"4n"},
  {c:"AU",en:"Australia",fa:"استرالیا",cl:"4s"},
  {c:"AT",en:"Austria",fa:"اتریش",cl:"4n"},
  {c:"AZ",en:"Azerbaijan",fa:"آذربایجان",cl:"4n"},
  {c:"BS",en:"Bahamas",fa:"باهاما",cl:"2"},
  {c:"BH",en:"Bahrain",fa:"بحرین",cl:"2"},
  {c:"BD",en:"Bangladesh",fa:"بنگلادش",cl:"3"},
  {c:"BB",en:"Barbados",fa:"باربادوس",cl:"2"},
  {c:"BY",en:"Belarus",fa:"بلاروس",cl:"4n"},
  {c:"BE",en:"Belgium",fa:"بلژیک",cl:"4n"},
  {c:"BZ",en:"Belize",fa:"بلیز",cl:"2"},
  {c:"BJ",en:"Benin",fa:"بنین",cl:"2"},
  {c:"BT",en:"Bhutan",fa:"بوتان",cl:"3"},
  {c:"BO",en:"Bolivia",fa:"بولیوی",cl:"2"},
  {c:"BA",en:"Bosnia and Herzegovina",fa:"بوسنی و هرزگوین",cl:"4n"},
  {c:"BW",en:"Botswana",fa:"بوتسوانا",cl:"2"},
  {c:"BR",en:"Brazil",fa:"برزیل",cl:"2"},
  {c:"BN",en:"Brunei",fa:"برونئی",cl:"2"},
  {c:"BG",en:"Bulgaria",fa:"بلغارستان",cl:"4n"},
  {c:"BF",en:"Burkina Faso",fa:"بورکینافاسو",cl:"2"},
  {c:"BI",en:"Burundi",fa:"بوروندی",cl:"2"},
  {c:"CV",en:"Cabo Verde",fa:"کیپ ورد",cl:"2"},
  {c:"KH",en:"Cambodia",fa:"کامبوج",cl:"3"},
  {c:"CM",en:"Cameroon",fa:"کامرون",cl:"2"},
  {c:"CA",en:"Canada",fa:"کانادا",cl:"4n"},
  {c:"CF",en:"Central African Republic",fa:"جمهوری آفریقای مرکزی",cl:"2"},
  {c:"TD",en:"Chad",fa:"چاد",cl:"2"},
  {c:"CL",en:"Chile",fa:"شیلی",cl:"4s"},
  {c:"CN",en:"China",fa:"چین",cl:"4n"},
  {c:"CO",en:"Colombia",fa:"کلمبیا",cl:"2"},
  {c:"KM",en:"Comoros",fa:"کومور",cl:"2"},
  {c:"CG",en:"Congo",fa:"کنگو",cl:"2"},
  {c:"CD",en:"DR Congo",fa:"جمهوری دموکراتیک کنگو",cl:"2"},
  {c:"CR",en:"Costa Rica",fa:"کاستاریکا",cl:"2"},
  {c:"HR",en:"Croatia",fa:"کرواسی",cl:"4n"},
  {c:"CU",en:"Cuba",fa:"کوبا",cl:"2"},
  {c:"CY",en:"Cyprus",fa:"قبرس",cl:"4n"},
  {c:"CZ",en:"Czechia",fa:"چک",cl:"4n"},
  {c:"DK",en:"Denmark",fa:"دانمارک",cl:"4n"},
  {c:"DJ",en:"Djibouti",fa:"جیبوتی",cl:"2"},
  {c:"DM",en:"Dominica",fa:"دومینیکا",cl:"2"},
  {c:"DO",en:"Dominican Republic",fa:"جمهوری دومینیکن",cl:"2"},
  {c:"EC",en:"Ecuador",fa:"اکوادور",cl:"2"},
  {c:"EG",en:"Egypt",fa:"مصر",cl:"2"},
  {c:"SV",en:"El Salvador",fa:"السالوادور",cl:"2"},
  {c:"GQ",en:"Equatorial Guinea",fa:"گینه استوایی",cl:"2"},
  {c:"ER",en:"Eritrea",fa:"اریتره",cl:"2"},
  {c:"EE",en:"Estonia",fa:"استونی",cl:"4n"},
  {c:"SZ",en:"Eswatini",fa:"اسواتینی",cl:"2"},
  {c:"ET",en:"Ethiopia",fa:"اتیوپی",cl:"2"},
  {c:"FJ",en:"Fiji",fa:"فیجی",cl:"2"},
  {c:"FI",en:"Finland",fa:"فنلاند",cl:"4n"},
  {c:"FR",en:"France",fa:"فرانسه",cl:"4n"},
  {c:"GA",en:"Gabon",fa:"گابن",cl:"2"},
  {c:"GM",en:"Gambia",fa:"گامبیا",cl:"2"},
  {c:"GE",en:"Georgia",fa:"گرجستان",cl:"4n"},
  {c:"DE",en:"Germany",fa:"آلمان",cl:"4n"},
  {c:"GH",en:"Ghana",fa:"غنا",cl:"2"},
  {c:"GR",en:"Greece",fa:"یونان",cl:"4n"},
  {c:"GD",en:"Grenada",fa:"گرنادا",cl:"2"},
  {c:"GT",en:"Guatemala",fa:"گواتمالا",cl:"2"},
  {c:"GN",en:"Guinea",fa:"گینه",cl:"2"},
  {c:"GW",en:"Guinea-Bissau",fa:"گینه بیسائو",cl:"2"},
  {c:"GY",en:"Guyana",fa:"گویان",cl:"2"},
  {c:"HT",en:"Haiti",fa:"هائیتی",cl:"2"},
  {c:"HN",en:"Honduras",fa:"هندوراس",cl:"2"},
  {c:"HU",en:"Hungary",fa:"مجارستان",cl:"4n"},
  {c:"IS",en:"Iceland",fa:"ایسلند",cl:"4n"},
  {c:"IN",en:"India",fa:"هند",cl:"3"},
  {c:"ID",en:"Indonesia",fa:"اندونزی",cl:"2"},
  {c:"IR",en:"Iran",fa:"ایران",cl:"4n"},
  {c:"IQ",en:"Iraq",fa:"عراق",cl:"2"},
  {c:"IE",en:"Ireland",fa:"ایرلند",cl:"4n"},
  {c:"IL",en:"Israel",fa:"اسرائیل",cl:"4n"},
  {c:"IT",en:"Italy",fa:"ایتالیا",cl:"4n"},
  {c:"JM",en:"Jamaica",fa:"جامائیکا",cl:"2"},
  {c:"JP",en:"Japan",fa:"ژاپن",cl:"4n"},
  {c:"JO",en:"Jordan",fa:"اردن",cl:"2"},
  {c:"KZ",en:"Kazakhstan",fa:"قزاقستان",cl:"4n"},
  {c:"KE",en:"Kenya",fa:"کنیا",cl:"2"},
  {c:"KI",en:"Kiribati",fa:"کیریباتی",cl:"2"},
  {c:"KP",en:"North Korea",fa:"کره شمالی",cl:"4n"},
  {c:"KR",en:"South Korea",fa:"کره جنوبی",cl:"4n"},
  {c:"KW",en:"Kuwait",fa:"کویت",cl:"2"},
  {c:"KG",en:"Kyrgyzstan",fa:"قرقیزستان",cl:"4n"},
  {c:"LA",en:"Laos",fa:"لائوس",cl:"3"},
  {c:"LV",en:"Latvia",fa:"لتونی",cl:"4n"},
  {c:"LB",en:"Lebanon",fa:"لبنان",cl:"2"},
  {c:"LS",en:"Lesotho",fa:"لسوتو",cl:"4s"},
  {c:"LR",en:"Liberia",fa:"لیبریا",cl:"2"},
  {c:"LY",en:"Libya",fa:"لیبی",cl:"2"},
  {c:"LI",en:"Liechtenstein",fa:"لیختن‌اشتاین",cl:"4n"},
  {c:"LT",en:"Lithuania",fa:"لیتوانی",cl:"4n"},
  {c:"LU",en:"Luxembourg",fa:"لوکزامبورگ",cl:"4n"},
  {c:"MG",en:"Madagascar",fa:"ماداگاسکار",cl:"2"},
  {c:"MW",en:"Malawi",fa:"مالاوی",cl:"2"},
  {c:"MY",en:"Malaysia",fa:"مالزی",cl:"2"},
  {c:"MV",en:"Maldives",fa:"مالدیو",cl:"2"},
  {c:"ML",en:"Mali",fa:"مالی",cl:"2"},
  {c:"MT",en:"Malta",fa:"مالت",cl:"2"},
  {c:"MH",en:"Marshall Islands",fa:"جزایر مارشال",cl:"2"},
  {c:"MR",en:"Mauritania",fa:"موریتانی",cl:"2"},
  {c:"MU",en:"Mauritius",fa:"موریس",cl:"2"},
  {c:"MX",en:"Mexico",fa:"مکزیک",cl:"2"},
  {c:"FM",en:"Micronesia",fa:"میکرونزی",cl:"2"},
  {c:"MD",en:"Moldova",fa:"مولداوی",cl:"4n"},
  {c:"MC",en:"Monaco",fa:"موناکو",cl:"4n"},
  {c:"MN",en:"Mongolia",fa:"مغولستان",cl:"4n"},
  {c:"ME",en:"Montenegro",fa:"مونته‌نگرو",cl:"4n"},
  {c:"MA",en:"Morocco",fa:"مراکش",cl:"2"},
  {c:"MZ",en:"Mozambique",fa:"موزامبیک",cl:"2"},
  {c:"MM",en:"Myanmar",fa:"میانمار",cl:"3"},
  {c:"NA",en:"Namibia",fa:"نامیبیا",cl:"2"},
  {c:"NR",en:"Nauru",fa:"نائورو",cl:"2"},
  {c:"NP",en:"Nepal",fa:"نپال",cl:"3"},
  {c:"NL",en:"Netherlands",fa:"هلند",cl:"4n"},
  {c:"NZ",en:"New Zealand",fa:"نیوزیلند",cl:"4s"},
  {c:"NI",en:"Nicaragua",fa:"نیکاراگوئه",cl:"2"},
  {c:"NE",en:"Niger",fa:"نیجر",cl:"2"},
  {c:"NG",en:"Nigeria",fa:"نیجریه",cl:"2"},
  {c:"MK",en:"North Macedonia",fa:"مقدونیه شمالی",cl:"4n"},
  {c:"NO",en:"Norway",fa:"نروژ",cl:"4n"},
  {c:"OM",en:"Oman",fa:"عمان",cl:"2"},
  {c:"PK",en:"Pakistan",fa:"پاکستان",cl:"3"},
  {c:"PW",en:"Palau",fa:"پالائو",cl:"2"},
  {c:"PA",en:"Panama",fa:"پاناما",cl:"2"},
  {c:"PG",en:"Papua New Guinea",fa:"پاپوآ گینه نو",cl:"2"},
  {c:"PY",en:"Paraguay",fa:"پاراگوئه",cl:"2"},
  {c:"PE",en:"Peru",fa:"پرو",cl:"2"},
  {c:"PH",en:"Philippines",fa:"فیلیپین",cl:"2"},
  {c:"PL",en:"Poland",fa:"لهستان",cl:"4n"},
  {c:"PT",en:"Portugal",fa:"پرتغال",cl:"4n"},
  {c:"QA",en:"Qatar",fa:"قطر",cl:"2"},
  {c:"RO",en:"Romania",fa:"رومانی",cl:"4n"},
  {c:"RU",en:"Russia",fa:"روسیه",cl:"4n"},
  {c:"RW",en:"Rwanda",fa:"رواندا",cl:"2"},
  {c:"KN",en:"Saint Kitts and Nevis",fa:"سنت کیتس و نویس",cl:"2"},
  {c:"LC",en:"Saint Lucia",fa:"سنت لوسیا",cl:"2"},
  {c:"VC",en:"Saint Vincent",fa:"سنت وینسنت",cl:"2"},
  {c:"WS",en:"Samoa",fa:"ساموآ",cl:"2"},
  {c:"SM",en:"San Marino",fa:"سان مارینو",cl:"4n"},
  {c:"ST",en:"Sao Tome and Principe",fa:"سائوتومه و پرنسیپ",cl:"2"},
  {c:"SA",en:"Saudi Arabia",fa:"عربستان سعودی",cl:"2"},
  {c:"SN",en:"Senegal",fa:"سنگال",cl:"2"},
  {c:"RS",en:"Serbia",fa:"صربستان",cl:"4n"},
  {c:"SC",en:"Seychelles",fa:"سیشل",cl:"2"},
  {c:"SL",en:"Sierra Leone",fa:"سیرالئون",cl:"2"},
  {c:"SG",en:"Singapore",fa:"سنگاپور",cl:"2"},
  {c:"SK",en:"Slovakia",fa:"اسلواکی",cl:"4n"},
  {c:"SI",en:"Slovenia",fa:"اسلوونی",cl:"4n"},
  {c:"SB",en:"Solomon Islands",fa:"جزایر سلیمان",cl:"2"},
  {c:"SO",en:"Somalia",fa:"سومالی",cl:"2"},
  {c:"ZA",en:"South Africa",fa:"آفریقای جنوبی",cl:"4s"},
  {c:"SS",en:"South Sudan",fa:"سودان جنوبی",cl:"2"},
  {c:"ES",en:"Spain",fa:"اسپانیا",cl:"4n"},
  {c:"LK",en:"Sri Lanka",fa:"سریلانکا",cl:"3"},
  {c:"SD",en:"Sudan",fa:"سودان",cl:"2"},
  {c:"SR",en:"Suriname",fa:"سورینام",cl:"2"},
  {c:"SE",en:"Sweden",fa:"سوئد",cl:"4n"},
  {c:"CH",en:"Switzerland",fa:"سوئیس",cl:"4n"},
  {c:"SY",en:"Syria",fa:"سوریه",cl:"2"},
  {c:"TW",en:"Taiwan",fa:"تایوان",cl:"4n"},
  {c:"TJ",en:"Tajikistan",fa:"تاجیکستان",cl:"4n"},
  {c:"TZ",en:"Tanzania",fa:"تانزانیا",cl:"2"},
  {c:"TH",en:"Thailand",fa:"تایلند",cl:"3"},
  {c:"TL",en:"Timor-Leste",fa:"تیمور شرقی",cl:"2"},
  {c:"TG",en:"Togo",fa:"توگو",cl:"2"},
  {c:"TO",en:"Tonga",fa:"تونگا",cl:"2"},
  {c:"TT",en:"Trinidad and Tobago",fa:"ترینیداد و توباگو",cl:"2"},
  {c:"TN",en:"Tunisia",fa:"تونس",cl:"2"},
  {c:"TR",en:"Turkey",fa:"ترکیه",cl:"4n"},
  {c:"TM",en:"Turkmenistan",fa:"ترکمنستان",cl:"4n"},
  {c:"TV",en:"Tuvalu",fa:"تووالو",cl:"2"},
  {c:"UG",en:"Uganda",fa:"اوگاندا",cl:"2"},
  {c:"UA",en:"Ukraine",fa:"اوکراین",cl:"4n"},
  {c:"AE",en:"United Arab Emirates",fa:"امارات",cl:"2"},
  {c:"GB",en:"United Kingdom",fa:"بریتانیا",cl:"4n"},
  {c:"US",en:"United States",fa:"ایالات متحده",cl:"4n"},
  {c:"UY",en:"Uruguay",fa:"اروگوئه",cl:"4s"},
  {c:"UZ",en:"Uzbekistan",fa:"ازبکستان",cl:"4n"},
  {c:"VU",en:"Vanuatu",fa:"وانواتو",cl:"2"},
  {c:"VA",en:"Vatican City",fa:"واتیکان",cl:"4n"},
  {c:"VE",en:"Venezuela",fa:"ونزوئلا",cl:"2"},
  {c:"VN",en:"Vietnam",fa:"ویتنام",cl:"3"},
  {c:"YE",en:"Yemen",fa:"یمن",cl:"2"},
  {c:"ZM",en:"Zambia",fa:"زامبیا",cl:"2"},
  {c:"ZW",en:"Zimbabwe",fa:"زیمبابوه",cl:"2"}
];

function getFlagEmoji(code) {
  if (!code || code.length !== 2) return "🌍";
  const a = 0x1F1E6 - 65;
  return String.fromCodePoint(...[...code.toUpperCase()].map(c => a + c.charCodeAt(0)));
}

function getSelectedCountry() {
  return localStorage.getItem("foxCountry") || null;
}

function setSelectedCountry(code) {
  const previousSeason = currentSeason;
  localStorage.setItem("foxCountry", code);
  _cachedSeason = null;
  _cachedSeasonDate = null;
  _cachedEffect = null;
  currentSeason = getCurrentSeason();
  rememberSeasonAnnouncementState(currentSeason);
  // Full immediate refresh. A country change can also change the active season/event.
  seasonalParticles.length = 0;
  const fxNew = getSeasonalEffect();
  for (let g = 0; g < fxNew.length; g++) {
    const fx = fxNew[g];
    if (fx.enabled) {
      for (let i = 0; i < fx.maxCount; i++) spawnSeasonalParticle(true, g);
    }
  }
  bgCacheKey = '';
  bgGradientCache = null;
  applySeasonToUI();
  if (typeof updateThemeUI === 'function') updateThemeUI();
  if (typeof renderSkinShop === 'function') renderSkinShop();
  updateUI();
  if (typeof drawBackground === 'function') {
    try { drawBackground(); } catch(e) {}
  }
  if (previousSeason !== currentSeason && typeof showSeasonAnnouncement === 'function') {
    showSeasonAnnouncement(currentSeason, true);
  }
}

function getCountryClimate(code) {
  const c = COUNTRIES.find(x => x.c === code);
  if (!c) return "2"; // safer default for unknown = tropical
  return c.cl || "2";
}

function getCountryName(code) {
  const c = COUNTRIES.find(x => x.c === code);
  if (!c) return code;
  return language === "fa" ? c.fa : c.en;
}


const EID_DATES = {
    eidFitr: ['2027-03-09','2028-02-27','2029-02-15','2030-02-04','2031-01-24','2032-01-13'],
    eidAdha: ['2027-05-16','2028-05-05','2029-04-24','2030-04-13','2031-04-02','2032-03-22']
};

function checkEidEvent() {
    // All event boundaries are evaluated on UTC calendar days, independent of device timezone.
    const now = new Date();
    const todayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    const checkRange = (datesArray, eventName) => {
        for (const dateStr of datesArray) {
            const parts = dateStr.split('-').map(Number);
            const eidUTC = Date.UTC(parts[0], parts[1] - 1, parts[2]);
            const diffDays = Math.round((todayUTC - eidUTC) / 86400000);
            if (diffDays >= -1 && diffDays <= 1) return eventName;
        }
        return null;
    };
    return checkRange(EID_DATES.eidFitr, 'eidFitr') || checkRange(EID_DATES.eidAdha, 'eidAdha');
}

let _cachedSeason = null;
let _cachedSeasonDate = null;


// Fallback for new seasons in themes
function getThemeNameForSeason(themeId, seasonId) {
  if (THEME_NAMES[themeId] && THEME_NAMES[themeId][seasonId]) {
    return language === 'fa' ? THEME_NAMES[themeId][seasonId].fa : THEME_NAMES[themeId][seasonId].en;
  }
  // Fallbacks for dry / wet
  const fallbacks = {
    dry: {fa: 'خشک و آفتابی', en: 'Dry & Sunny'},
    wet: {fa: 'بارانی و سرسبز', en: 'Wet & Lush'}
  };
  if (fallbacks[seasonId]) return fallbacks[seasonId][language === 'fa' ? 'fa' : 'en'];
  return themeId;
}


// ISO-3166-1 alpha-2 scopes used by cultural calendar events.
const EVENT_COUNTRY_SCOPES = {
  nowruz: new Set(['AF','AL','AZ','GE','IQ','IR','KZ','KG','TJ','TM','TR','UZ']),
  yalda: new Set(['IR','AF','AZ','TJ','TM','UZ','IQ','TR']),
  europe: new Set(['AD','AL','AT','BA','BE','BG','BY','CH','CY','CZ','DE','DK','EE','ES','FI','FR','GB','GR','HR','HU','IE','IS','IT','LI','LT','LU','LV','MC','MD','ME','MK','MT','NL','NO','PL','PT','RO','RS','RU','SE','SI','SK','SM','TR','GE','AM','AZ','UA','VA']),
  africa: new Set(['AO','BF','BI','BJ','BW','CD','CF','CG','CI','CM','CV','DJ','DZ','EG','ER','ET','GA','GH','GM','GN','GQ','GW','KE','KM','LR','LS','LY','MA','MG','ML','MR','MU','MW','MZ','NA','NE','NG','RW','SC','SD','SL','SN','SO','SS','ST','SZ','TD','TG','TN','TZ','UG','ZA','ZM','ZW']),
  southAmerica: new Set(['AR','BO','BR','CL','CO','EC','GY','PE','PY','SR','UY','VE']),
  eastAsiaLunarNewYear: new Set(['BN','CN','ID','KH','KR','LA','MO','MM','MN','MY','PH','SG','TH','TW','VN','HK','TL']),
  // Country-locked cultural festivals (exactly 2 UTC days each)
  roseFestival: new Set(['BG']),
  maslenitsa: new Set(['RU','BY','UA']),
  diaDeLosMuertos: new Set(['MX']),
  hanami: new Set(['JP'])
};
const CHINESE_NEW_YEAR_STARTS = {
  2026:'2026-02-17',2027:'2027-02-06',2028:'2028-01-26',2029:'2029-02-13',2030:'2030-02-03',
  2031:'2031-01-23',2032:'2032-02-11',2033:'2033-01-31',2034:'2034-02-19',2035:'2035-02-08'
};
function utcDayDiff(a,b){return Math.round((Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate())-Date.UTC(b.getUTCFullYear(),b.getUTCMonth(),b.getUTCDate()))/86400000);}
function easterSundayUTC(year){
  const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3);
  const h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
  const month=Math.floor((h+l-7*m+114)/31),day=((h+l-7*m+114)%31)+1;
  return new Date(Date.UTC(year,month-1,day));
}
function getOneDayFestival(country, year, month, day, scope){
  if(!country || !scope.has(country)) return false;
  return month === (arguments[2]) && day === arguments[3];
}
function orthodoxEasterUTC(year){
  // Julian Paschal full moon → Gregorian (1900-2099: +13 days)
  const a=year%4, b=year%7, c=year%19;
  const d=(19*c+15)%30, e=(2*a+4*b-d+34)%7;
  const month=Math.floor((d+e+114)/31), day=((d+e+114)%31)+1;
  return new Date(Date.UTC(year, month-1, day) + 13*86400000);
}
function getSpecialEventForDate(now, countryCode){
  const y=now.getUTCFullYear(), m=now.getUTCMonth()+1, d=now.getUTCDate();
  const start=CHINESE_NEW_YEAR_STARTS[y];
  // Chinese New Year is global in Fox Eggs and lasts seven UTC calendar days.
  if(start){
    const s=new Date(start+'T00:00:00Z'), diff=utcDayDiff(now,s);
    if(diff>=0 && diff<7) return 'chineseNewYear';
  }
  // Venice Carnival: Shrove Tuesday (one calendar day), European countries only.
  if(EVENT_COUNTRY_SCOPES.europe.has(countryCode)){
    const easter=easterSundayUTC(y), shrove=new Date(easter.getTime()-47*86400000);
    if(m===shrove.getUTCMonth()+1 && d===shrove.getUTCDate()) return 'veniceCarnival';
  }
  // Timkat is celebrated on Jan 19; in Gregorian leap-year cycle it falls Jan 20.
  if(EVENT_COUNTRY_SCOPES.africa.has(countryCode) && m===1 && d===((y%4===0 && (y%100!==0 || y%400===0))?20:19)) return 'timkat';
  if(EVENT_COUNTRY_SCOPES.southAmerica.has(countryCode) && m===6 && d===24) return 'intiRaymi';
  if(m===12 && d===21 && EVENT_COUNTRY_SCOPES.yalda.has(countryCode)) return 'yalda';
  if((m===3 && d>=20 && d<=26) || (EVENT_COUNTRY_SCOPES.nowruz.has(countryCode) && ((m===3 && d>=20) || (m===4 && d<=1)))) return 'nowruz';

  // ---- Country-locked 2-day cultural festivals ----
  // 🌹 Rose Festival (Bulgaria): peak of Kazanlak festival — June 1–2 UTC
  if(EVENT_COUNTRY_SCOPES.roseFestival.has(countryCode) && m===6 && (d===1 || d===2)) return 'roseFestival';
  // 🥞 Maslenitsa (Russia+): final Saturday–Sunday of Butter Week (Orthodox Easter −50 / −49 days)
  if(EVENT_COUNTRY_SCOPES.maslenitsa.has(countryCode)){
    const oe=orthodoxEasterUTC(y);
    const sat=new Date(oe.getTime()-50*86400000), sun=new Date(oe.getTime()-49*86400000);
    if((m===sat.getUTCMonth()+1 && d===sat.getUTCDate()) || (m===sun.getUTCMonth()+1 && d===sun.getUTCDate())) return 'maslenitsa';
  }
  // 💀 Día de los Muertos (Mexico): November 1–2 UTC
  if(EVENT_COUNTRY_SCOPES.diaDeLosMuertos.has(countryCode) && m===11 && (d===1 || d===2)) return 'diaDeLosMuertos';
  // 🌸 Hanami (Japan): Tokyo-area peak window — April 5–6 UTC
  if(EVENT_COUNTRY_SCOPES.hanami.has(countryCode) && m===4 && (d===5 || d===6)) return 'hanami';

  return null;
}

function getCurrentSeason() {
    const now = new Date();
    // Use UTC for consistency across the world
    const utcYear = now.getUTCFullYear();
    const utcMonth = now.getUTCMonth() + 1; // 1-12
    const utcDay = now.getUTCDate();
    const dateKey = utcYear + '-' + utcMonth + '-' + utcDay + '-' + (getSelectedCountry() || 'none');
    if (_cachedSeasonDate === dateKey && _cachedSeason) return _cachedSeason;

    // ========== 1. CULTURAL EVENTS (UTC calendar, country-aware) ==========
    const selectedForEvent = getSelectedCountry();
    const specialEvent = getSpecialEventForDate(now, selectedForEvent);
    if (specialEvent) { _cachedSeason = specialEvent; _cachedSeasonDate = dateKey; return specialEvent; }
    // Christmas: Dec 24-26
    if (utcMonth === 12 && utcDay >= 24 && utcDay <= 26) {
        _cachedSeason = 'christmas'; _cachedSeasonDate = dateKey; return 'christmas';
    }
    // Valentine: Feb 14
    if (utcMonth === 2 && utcDay === 14) {
        _cachedSeason = 'valentine'; _cachedSeasonDate = dateKey; return 'valentine';
    }
    // Birthday: Dec 9
    if (utcMonth === 12 && utcDay === 9) {
        _cachedSeason = 'birthday'; _cachedSeasonDate = dateKey; return 'birthday';
    }
    // Anniversary: Aug 15-21
    if (utcMonth === 8 && utcDay >= 15 && utcDay <= 21) {
        _cachedSeason = 'anniversary'; _cachedSeasonDate = dateKey; return 'anniversary';
    }
    // Global Nowruz window is handled above (7 days); country celebrations extend it to 13 days.
    // Eid events
    const eid = checkEidEvent();
    if (eid) {
        _cachedSeason = eid; _cachedSeasonDate = dateKey; return eid;
    }

    // ========== 2. COUNTRY-BASED SEASONS ==========
    const countryCode = getSelectedCountry();
    const climate = getCountryClimate(countryCode);

    let result = 'spring'; // fallback

    if (climate === '2') {
        // Tropical / 2-season countries → Dry / Wet
        if (utcMonth >= 5 && utcMonth <= 10) {
            result = 'wet';
        } else {
            result = 'dry';
        }
    } else if (climate === '3') {
        // 3-season countries (e.g. South Asia monsoon pattern)
        // Hot: Mar-May , Rainy/Monsoon: Jun-Sep , Cool: Oct-Feb
        if (utcMonth >= 3 && utcMonth <= 5) {
            result = 'hot';
        } else if (utcMonth >= 6 && utcMonth <= 9) {
            result = 'rainy';
        } else {
            result = 'cool';
        }
    } else if (climate === '4s') {
        // Southern Hemisphere 4 seasons (reversed)
        if ((utcMonth === 9 && utcDay >= 23) || utcMonth === 10 || utcMonth === 11 || (utcMonth === 12 && utcDay <= 20)) {
            result = 'spring';
        } else if ((utcMonth === 12 && utcDay >= 21) || utcMonth === 1 || utcMonth === 2 || (utcMonth === 3 && utcDay <= 20)) {
            result = 'summer';
        } else if ((utcMonth === 3 && utcDay >= 21) || utcMonth === 4 || utcMonth === 5 || (utcMonth === 6 && utcDay <= 20)) {
            result = 'autumn';
        } else {
            result = 'winter';
        }
    } else {
        // Northern Hemisphere 4 seasons (default)
        if ((utcMonth === 3 && utcDay >= 21) || utcMonth === 4 || utcMonth === 5 || (utcMonth === 6 && utcDay <= 20)) {
            result = 'spring';
        } else if ((utcMonth === 6 && utcDay >= 21) || utcMonth === 7 || utcMonth === 8 || (utcMonth === 9 && utcDay <= 22)) {
            result = 'summer';
        } else if ((utcMonth === 9 && utcDay >= 23) || utcMonth === 10 || utcMonth === 11 || (utcMonth === 12 && utcDay <= 20)) {
            result = 'autumn';
        } else {
            result = 'winter';
        }
    }

    _cachedSeason = result;
    _cachedSeasonDate = dateKey;
    return result;
}

let currentSeason = getCurrentSeason();
function getSeasonConfig() { return SEASONS[currentSeason]; }
function isEventActive() {
    return ['christmas','nowruz','birthday','anniversary','eidFitr','eidAdha','yalda','valentine','chineseNewYear','veniceCarnival','timkat','intiRaymi','roseFestival','maslenitsa','diaDeLosMuertos','hanami'].includes(currentSeason);
}

// ============================================================
// بخش ۴: تم‌ها - ادامه در بخش ۲
// ============================================================
const THEME_NAMES = {
    classic: {
        spring:{fa:'بهار کلاسیک',en:'Classic Spring',icon:'🌸'}, 
        summer:{fa:'تابستان کلاسیک',en:'Classic Summer',icon:'☀️'},
        autumn:{fa:'پاییز کلاسیک',en:'Classic Autumn',icon:'🍂'}, 
        winter:{fa:'زمستان کلاسیک',en:'Classic Winter',icon:'❄️'},
        christmas:{fa:'کریسمس کلاسیک',en:'Classic Christmas',icon:'🎄'}, 
        nowruz:{fa:'نوروز کلاسیک',en:'Classic Nowruz',icon:'🌷'},
        birthday:{fa:'تولد کلاسیک',en:'Classic Birthday',icon:'🎂'}, 
        anniversary:{fa:'سالگرد کلاسیک',en:'Classic Anniversary',icon:'🎉'},
        eidFitr:{fa:'عید فطر کلاسیک',en:'Classic Eid',icon:'🌙'}, 
        eidAdha:{fa:'عید قربان کلاسیک',en:'Classic Adha',icon:'🐑'},
        yalda:{fa:'یلدای کلاسیک',en:'Classic Yalda',icon:'🍉'}, 
        valentine:{fa:'ولنتاین کلاسیک',en:'Classic Valentine',icon:'💕'},
        dry: { skyDay:['#fef3c7','#fde68a','#fcd34d'], skyNight:['#1c1917','#292524','#44403c'], groundDay:['#d97706','#b45309','#92400e'], groundNight:['#44403c','#292524','#1c1917'], sun:'rgba(251,191,36,0.85)', tree:{trunk:'#78350f',main:'#f59e0b',light:'#fcd34d',dark:'#b45309'}, rock:'#ea580c', cactus:'#65a30d', skyStars:'rgba(255,255,255,0.25)' },
        wet: { skyDay:['#bae6fd','#7dd3fc','#38bdf8'], skyNight:['#0c4a6e','#075985','#0369a1'], groundDay:['#166534','#15803d','#14532d'], groundNight:['#052e16','#064e3b','#022c22'], sun:'rgba(125,211,252,0.55)', tree:{trunk:'#3f6212',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#0ea5e9', cactus:'#14b8a6', skyStars:'rgba(186,230,253,0.45)' }},
    city: {
        spring:{fa:'شهر بهاری',en:'Urban Spring',icon:'🏡'}, 
        summer:{fa:'شهر تابستانی',en:'Urban Summer',icon:'🏙️'},
        autumn:{fa:'پاییز شهری',en:'Urban Autumn',icon:'🏢'}, 
        winter:{fa:'شهر زمستانی',en:'Urban Winter',icon:'🌃'},
        christmas:{fa:'شهر کریسمس',en:'Christmas City',icon:'🏘️'}, 
        nowruz:{fa:'شهر نوروز',en:'Nowruz City',icon:'🏛️'},
        birthday:{fa:'تولد شهری',en:'City Birthday',icon:'🎁'}, 
        anniversary:{fa:'سالگرد شهری',en:'City Anniversary',icon:'🎊'},
        eidFitr:{fa:'شهر عید فطر',en:'Eid City',icon:'🕌'}, 
        eidAdha:{fa:'شهر عید قربان',en:'Adha City',icon:'🏗️'},
        yalda:{fa:'یلدای شهری',en:'Urban Yalda',icon:'🌉'}, 
        valentine:{fa:'ولنتاین شهری',en:'Urban Valentine',icon:'🏩'},
        dry: { skyDay:['#f5f5f4','#e7e5e4','#d6d3d1'], skyNight:['#1c1917','#292524','#44403c'], groundDay:['#a8a29e','#78716c','#57534e'], groundNight:['#292524','#1c1917','#0c0a09'], sun:'rgba(245,158,11,0.7)', tree:{trunk:'#57534e',main:'#a8a29e',light:'#d6d3d1',dark:'#78716c'}, rock:'#f97316', cactus:'#84cc16', skyStars:'rgba(255,255,255,0.2)' },
        wet: { skyDay:['#e0f2fe','#bae6fd','#7dd3fc'], skyNight:['#0f172a','#1e293b','#334155'], groundDay:['#334155','#1e293b','#0f172a'], groundNight:['#020617','#0f172a','#1e293b'], sun:'rgba(56,189,248,0.5)', tree:{trunk:'#1e293b',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(186,230,253,0.4)' }},
    beach: {
        spring:{fa:'ساحل بهاری',en:'Spring Shore',icon:'⛵'}, 
        summer:{fa:'ساحل تابستانی',en:'Summer Shore',icon:'🏖️'},
        autumn:{fa:'ساحل پاییزی',en:'Autumn Shore',icon:'🌅'}, 
        winter:{fa:'ساحل زمستانی',en:'Winter Shore',icon:'🏝️'},
        christmas:{fa:'ساحل کریسمس',en:'Christmas Shore',icon:'🎅'}, 
        nowruz:{fa:'ساحل نوروز',en:'Nowruz Shore',icon:'🌊'},
        birthday:{fa:'تولد ساحلی',en:'Shore Birthday',icon:'🎈'}, 
        anniversary:{fa:'سالگرد ساحلی',en:'Shore Anniversary',icon:'🥂'},
        eidFitr:{fa:'ساحل عید فطر',en:'Eid Shore',icon:'🌒'}, 
        eidAdha:{fa:'ساحل عید قربان',en:'Adha Shore',icon:'🐚'},
        yalda:{fa:'یلدای ساحلی',en:'Shore Yalda',icon:'🍇'}, 
        valentine:{fa:'ولنتاین ساحلی',en:'Shore Valentine',icon:'💘'},
        dry: { skyDay:['#fef9c3','#fef08a','#fde047'], skyNight:['#1c1917','#292524','#44403c'], groundDay:['#fbbf24','#f59e0b','#d97706'], groundNight:['#44403c','#292524','#1c1917'], sun:'rgba(253,224,71,0.9)', tree:{trunk:'#92400e',main:'#fbbf24',light:'#fde047',dark:'#b45309'}, rock:'#f97316', cactus:'#84cc16', skyStars:'rgba(255,255,255,0.3)' },
        wet: { skyDay:['#cffafe','#a5f3fc','#67e8f9'], skyNight:['#083344','#164e63','#155e75'], groundDay:['#0e7490','#155e75','#164e63'], groundNight:['#042f2e','#083344','#134e4a'], sun:'rgba(103,232,249,0.6)', tree:{trunk:'#134e4a',main:'#22d3ee',light:'#67e8f9',dark:'#0e7490'}, rock:'#06b6d4', cactus:'#2dd4bf', skyStars:'rgba(165,243,252,0.5)' }},
    forest: {
        spring:{fa:'جنگل شکوفا',en:'Blooming Forest',icon:'🌱'}, 
        summer:{fa:'جنگل سبز',en:'Green Forest',icon:'🌳'},
        autumn:{fa:'جنگل خزان',en:'Falling Forest',icon:'🍁'}, 
        winter:{fa:'جنگل برفی',en:'Snowy Forest',icon:'🌲'},
        christmas:{fa:'جنگل کریسمس',en:'Christmas Forest',icon:'🦌'}, 
        nowruz:{fa:'جنگل نوروز',en:'Nowruz Forest',icon:'🌿'},
        birthday:{fa:'تولد جنگلی',en:'Forest Birthday',icon:'🍄'}, 
        anniversary:{fa:'سالگرد جنگلی',en:'Forest Anniversary',icon:'🌺'},
        eidFitr:{fa:'جنگل عید فطر',en:'Eid Forest',icon:'🌘'}, 
        eidAdha:{fa:'جنگل عید قربان',en:'Adha Forest',icon:'🍃'},
        yalda:{fa:'یلدای جنگلی',en:'Forest Yalda',icon:'🫐'}, 
        valentine:{fa:'ولنتاین جنگلی',en:'Forest Valentine',icon:'🌹'},
        dry: { skyDay:['#fef3c7','#fde68a','#fcd34d'], skyNight:['#1a2e05','#365314','#3f6212'], groundDay:['#a16207','#854d0e','#713f12'], groundNight:['#1a2e05','#14532d','#052e16'], sun:'rgba(250,204,21,0.8)', tree:{trunk:'#422006',main:'#ca8a04',light:'#eab308',dark:'#a16207'}, rock:'#b45309', cactus:'#65a30d', skyStars:'rgba(255,255,255,0.25)' },
        wet: { skyDay:['#dcfce7','#bbf7d0','#86efac'], skyNight:['#052e16','#14532d','#166534'], groundDay:['#15803d','#166534','#14532d'], groundNight:['#022c22','#052e16','#064e3b'], sun:'rgba(134,239,172,0.6)', tree:{trunk:'#14532d',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#16a34a', cactus:'#4ade80', skyStars:'rgba(187,247,208,0.4)' }},
    space: {
        spring:{fa:'بهار کیهانی',en:'Cosmic Spring',icon:'🪐'}, 
        summer:{fa:'تابستان کیهانی',en:'Cosmic Summer',icon:'🌌'},
        autumn:{fa:'پاییز کیهانی',en:'Cosmic Fall',icon:'☄️'}, 
        winter:{fa:'زمستان کیهانی',en:'Cosmic Winter',icon:'🌠'},
        christmas:{fa:'کریسمس کیهانی',en:'Cosmic Christmas',icon:'🛷'}, 
        nowruz:{fa:'نوروز کیهانی',en:'Cosmic Nowruz',icon:'🚀'},
        birthday:{fa:'تولد کیهانی',en:'Cosmic Birthday',icon:'🛸'}, 
        anniversary:{fa:'سالگرد کیهانی',en:'Cosmic Anniversary',icon:'🌍'},
        eidFitr:{fa:'کهکشان عید فطر',en:'Eid Galaxy',icon:'🌗'}, 
        eidAdha:{fa:'کهکشان عید قربان',en:'Adha Galaxy',icon:'⭐'},
        yalda:{fa:'یلدای کیهانی',en:'Cosmic Yalda',icon:'🔭'}, 
        valentine:{fa:'ولنتاین کیهانی',en:'Cosmic Valentine',icon:'💫'},
        dry: { skyDay:['#1e1b4b','#312e81','#3730a3'], skyNight:['#0f0a1e','#1e1b4b','#312e81'], groundDay:['#4c1d95','#5b21b6','#6d28d9'], groundNight:['#1e1b4b','#0f0a1e','#05030a'], sun:'rgba(167,139,250,0.7)', tree:{trunk:'#4c1d95',main:'#a78bfa',light:'#c4b5fd',dark:'#7c3aed'}, rock:'#8b5cf6', cactus:'#c084fc', skyStars:'rgba(196,181,253,0.7)' },
        wet: { skyDay:['#0c4a6e','#075985','#0369a1'], skyNight:['#082f49','#0c4a6e','#075985'], groundDay:['#0e7490','#155e75','#164e63'], groundNight:['#042f2e','#083344','#0c4a6e'], sun:'rgba(56,189,248,0.6)', tree:{trunk:'#0e7490',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(125,211,252,0.6)' }},
    night: {
        spring:{fa:'شب بهاری',en:'Spring Night',icon:'🌙'}, 
        summer:{fa:'شب تابستانی',en:'Summer Night',icon:'🌆'},
        autumn:{fa:'شب پاییزی',en:'Autumn Night',icon:'🌃'}, 
        winter:{fa:'شب زمستانی',en:'Winter Night',icon:'🌨️'},
        christmas:{fa:'شب کریسمس',en:'Christmas Night',icon:'🌛'}, 
        nowruz:{fa:'شب نوروز',en:'Nowruz Night',icon:'🌜'},
        birthday:{fa:'شب تولد',en:'Birthday Night',icon:'🎆'}, 
        anniversary:{fa:'شب سالگرد',en:'Anniversary Night',icon:'🍾'},
        eidFitr:{fa:'شب عید فطر',en:'Eid Night',icon:'🌚'}, 
        eidAdha:{fa:'شب عید قربان',en:'Adha Night',icon:'🌑'},
        yalda:{fa:'شب یلدا',en:'Yalda Night',icon:'🕯️'}, 
        valentine:{fa:'شب ولنتاین',en:'Valentine Night',icon:'🕊️'},
        dry: { skyDay:['#1c1917','#292524','#44403c'], skyNight:['#0c0a09','#1c1917','#292524'], groundDay:['#57534e','#44403c','#292524'], groundNight:['#1c1917','#0c0a09','#050403'], sun:'rgba(251,191,36,0.5)', tree:{trunk:'#292524',main:'#a8a29e',light:'#d6d3d1',dark:'#57534e'}, rock:'#f59e0b', cactus:'#84cc16', skyStars:'rgba(255,255,255,0.5)' },
        wet: { skyDay:['#0f172a','#1e293b','#334155'], skyNight:['#020617','#0f172a','#1e293b'], groundDay:['#1e293b','#334155','#475569'], groundNight:['#020617','#0f172a','#1e293b'], sun:'rgba(56,189,248,0.4)', tree:{trunk:'#1e293b',main:'#64748b',light:'#94a3b8',dark:'#334155'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(186,230,253,0.5)' }},
    volcano: {
        spring:{fa:'بهار آتشفشانی',en:'Ember Spring',icon:'♨️'}, 
        summer:{fa:'تابستان آتشفشانی',en:'Ember Summer',icon:'🌋'},
        autumn:{fa:'پاییز آتشفشانی',en:'Ember Fall',icon:'🔥'}, 
        winter:{fa:'زمستان آتشفشانی',en:'Ember Winter',icon:'🗻'},
        christmas:{fa:'کریسمس آتشفشانی',en:'Ember Christmas',icon:'🧦'}, 
        nowruz:{fa:'نوروز آتشفشانی',en:'Ember Nowruz',icon:'🪔'},
        birthday:{fa:'تولد آتشین',en:'Ember Birthday',icon:'💥'}, 
        anniversary:{fa:'سالگرد آتشین',en:'Ember Anniversary',icon:'🎇'},
        eidFitr:{fa:'آتشفشان عید فطر',en:'Eid Volcano',icon:'🌋'}, 
        eidAdha:{fa:'آتشفشان عید قربان',en:'Adha Volcano',icon:'🐏'},
        yalda:{fa:'یلدای آتشین',en:'Ember Yalda',icon:'🍎'}, 
        valentine:{fa:'ولنتاین آتشین',en:'Ember Valentine',icon:'❤️‍🔥'},
        dry: { skyDay:['#450a0a','#7f1d1d','#991b1b'], skyNight:['#1c0505','#450a0a','#7f1d1d'], groundDay:['#b91c1c','#991b1b','#7f1d1d'], groundNight:['#450a0a','#1c0505','#0a0202'], sun:'rgba(239,68,68,0.7)', tree:{trunk:'#7f1d1d',main:'#ef4444',light:'#f87171',dark:'#b91c1c'}, rock:'#f97316', cactus:'#fbbf24', skyStars:'rgba(254,202,202,0.4)' },
        wet: { skyDay:['#1e1b4b','#312e81','#3730a3'], skyNight:['#0f0a1e','#1e1b4b','#312e81'], groundDay:['#4c1d95','#5b21b6','#6d28d9'], groundNight:['#1e1b4b','#0f0a1e','#05030a'], sun:'rgba(167,139,250,0.5)', tree:{trunk:'#4c1d95',main:'#a78bfa',light:'#c4b5fd',dark:'#7c3aed'}, rock:'#8b5cf6', cactus:'#c084fc', skyStars:'rgba(196,181,253,0.5)' }},
    ocean: {
        spring:{fa:'موج بهاری',en:'Spring Tide',icon:'🐚'}, 
        summer:{fa:'موج تابستانی',en:'Summer Tide',icon:'🌊'},
        autumn:{fa:'موج پاییزی',en:'Autumn Tide',icon:'⚓'}, 
        winter:{fa:'موج زمستانی',en:'Winter Tide',icon:'🧊'},
        christmas:{fa:'موج کریسمس',en:'Christmas Tide',icon:'🐧'}, 
        nowruz:{fa:'موج نوروز',en:'Nowruz Tide',icon:'🐠'},
        birthday:{fa:'تولد اقیانوسی',en:'Ocean Birthday',icon:'🐬'}, 
        anniversary:{fa:'سالگرد اقیانوسی',en:'Ocean Anniversary',icon:'🦞'},
        eidFitr:{fa:'موج عید فطر',en:'Eid Tide',icon:'🌖'}, 
        eidAdha:{fa:'موج عید قربان',en:'Adha Tide',icon:'🦭'},
        yalda:{fa:'یلدای اقیانوسی',en:'Ocean Yalda',icon:'🍒'}, 
        valentine:{fa:'ولنتاین اقیانوسی',en:'Ocean Valentine',icon:'🐙'},
        dry: { skyDay:['#ecfeff','#cffafe','#a5f3fc'], skyNight:['#083344','#164e63','#155e75'], groundDay:['#67e8f9','#22d3ee','#06b6d4'], groundNight:['#083344','#042f2e','#022c22'], sun:'rgba(103,232,249,0.8)', tree:{trunk:'#0e7490',main:'#22d3ee',light:'#67e8f9',dark:'#0891b2'}, rock:'#06b6d4', cactus:'#2dd4bf', skyStars:'rgba(165,243,252,0.4)' },
        wet: { skyDay:['#0c4a6e','#075985','#0369a1'], skyNight:['#082f49','#0c4a6e','#075985'], groundDay:['#0e7490','#155e75','#164e63'], groundNight:['#042f2e','#083344','#0c4a6e'], sun:'rgba(14,165,233,0.5)', tree:{trunk:'#0e7490',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(125,211,252,0.5)' }},
    desert: {
        spring:{fa:'صحرای شکوفا',en:'Blooming Desert',icon:'🌵'}, 
        summer:{fa:'صحرای طلایی',en:'Golden Desert',icon:'🏜️'},
        autumn:{fa:'خزان صحرا',en:'Golden Fall',icon:'🐪'}, 
        winter:{fa:'صحرای یخی',en:'Frozen Desert',icon:'🏔️'},
        christmas:{fa:'صحرای کریسمس',en:'Christmas Desert',icon:'🦃'}, 
        nowruz:{fa:'صحرای نوروز',en:'Nowruz Desert',icon:'🪻'},
        birthday:{fa:'تولد کویری',en:'Desert Birthday',icon:'🦂'}, 
        anniversary:{fa:'سالگرد کویری',en:'Desert Anniversary',icon:'🏺'},
        eidFitr:{fa:'صحرای عید فطر',en:'Eid Desert',icon:'🌕'}, 
        eidAdha:{fa:'صحرای عید قربان',en:'Adha Desert',icon:'🐫'},
        yalda:{fa:'یلدای کویری',en:'Desert Yalda',icon:'🍊'}, 
        valentine:{fa:'ولنتاین کویری',en:'Desert Valentine',icon:'🌵'},
        dry: { skyDay:['#fef3c7','#fde68a','#fcd34d'], skyNight:['#1c1917','#292524','#44403c'], groundDay:['#f59e0b','#d97706','#b45309'], groundNight:['#44403c','#292524','#1c1917'], sun:'rgba(251,191,36,0.9)', tree:{trunk:'#78350f',main:'#fbbf24',light:'#fde047',dark:'#b45309'}, rock:'#ea580c', cactus:'#65a30d', skyStars:'rgba(255,255,255,0.3)' },
        wet: { skyDay:['#d1fae5','#a7f3d0','#6ee7b7'], skyNight:['#064e3b','#065f46','#047857'], groundDay:['#059669','#047857','#065f46'], groundNight:['#022c22','#064e3b','#065f46'], sun:'rgba(110,231,183,0.6)', tree:{trunk:'#065f46',main:'#10b981',light:'#34d399',dark:'#047857'}, rock:'#14b8a6', cactus:'#2dd4bf', skyStars:'rgba(167,243,208,0.4)' }},
    magic: {
        spring:{fa:'بهار جادویی',en:'Enchanted Spring',icon:'🦋'}, 
        summer:{fa:'تابستان جادویی',en:'Enchanted Summer',icon:'🪄'},
        autumn:{fa:'خزان جادویی',en:'Enchanted Fall',icon:'🔮'}, 
        winter:{fa:'زمستان جادویی',en:'Enchanted Winter',icon:'🧙'},
        christmas:{fa:'کریسمس جادویی',en:'Enchanted Christmas',icon:'🧝'}, 
        nowruz:{fa:'نوروز جادویی',en:'Enchanted Nowruz',icon:'🧚'},
        birthday:{fa:'تولد جادویی',en:'Magic Birthday',icon:'🌟'}, 
        anniversary:{fa:'سالگرد جادویی',en:'Enchanted Anniversary',icon:'🪅'},
        eidFitr:{fa:'جادوی عید فطر',en:'Eid Magic',icon:'✨'}, 
        eidAdha:{fa:'جادوی عید قربان',en:'Adha Magic',icon:'🪬'},
        yalda:{fa:'یلدای جادویی',en:'Enchanted Yalda',icon:'🧿'}, 
        valentine:{fa:'ولنتاین جادویی',en:'Enchanted Valentine',icon:'💖'},
        dry: { skyDay:['#faf5ff','#f3e8ff','#e9d5ff'], skyNight:['#2e1065','#4c1d95','#5b21b6'], groundDay:['#a855f7','#9333ea','#7e22ce'], groundNight:['#2e1065','#1e0a3c','#0f051f'], sun:'rgba(216,180,254,0.8)', tree:{trunk:'#5b21b6',main:'#c084fc',light:'#e9d5ff',dark:'#7c3aed'}, rock:'#a855f7', cactus:'#d8b4fe', skyStars:'rgba(233,213,255,0.6)' },
        wet: { skyDay:['#ede9fe','#ddd6fe','#c4b5fd'], skyNight:['#1e1b4b','#312e81','#3730a3'], groundDay:['#8b5cf6','#7c3aed','#6d28d9'], groundNight:['#1e1b4b','#0f0a1e','#05030a'], sun:'rgba(196,181,253,0.6)', tree:{trunk:'#4c1d95',main:'#a78bfa',light:'#c4b5fd',dark:'#7c3aed'}, rock:'#8b5cf6', cactus:'#c084fc', skyStars:'rgba(196,181,253,0.5)' }},
    toon: {
        spring:{fa:'بهار کارتونی',en:'Toon Spring',icon:'🎈'}, 
        summer:{fa:'تابستان کارتونی',en:'Toon Summer',icon:'🎨'},
        autumn:{fa:'خزان کارتونی',en:'Toon Fall',icon:'🎭'}, 
        winter:{fa:'زمستان کارتونی',en:'Toon Winter',icon:'🎪'},
        christmas:{fa:'کریسمس کارتونی',en:'Toon Christmas',icon:'🤡'}, 
        nowruz:{fa:'نوروز کارتونی',en:'Toon Nowruz',icon:'🎠'},
        birthday:{fa:'تولد کارتونی',en:'Toon Birthday',icon:'🧁'}, 
        anniversary:{fa:'سالگرد کارتونی',en:'Toon Anniversary',icon:'🎁'},
        eidFitr:{fa:'کارتونی عید فطر',en:'Eid Toon',icon:'🎊'}, 
        eidAdha:{fa:'کارتونی عید قربان',en:'Adha Toon',icon:'🎉'},
        yalda:{fa:'یلدای کارتونی',en:'Toon Yalda',icon:'🍭'}, 
        valentine:{fa:'ولنتاین کارتونی',en:'Toon Valentine',icon:'🍫'},
        dry: { skyDay:['#fef9c3','#fef08a','#fde047'], skyNight:['#422006','#713f12','#854d0e'], groundDay:['#facc15','#eab308','#ca8a04'], groundNight:['#422006','#713f12','#854d0e'], sun:'rgba(253,224,71,0.9)', tree:{trunk:'#854d0e',main:'#facc15',light:'#fef08a',dark:'#ca8a04'}, rock:'#f97316', cactus:'#84cc16', skyStars:'rgba(254,240,138,0.5)' },
        wet: { skyDay:['#ccfbf1','#99f6e4','#5eead4'], skyNight:['#042f2e','#134e4a','#115e59'], groundDay:['#14b8a6','#0d9488','#0f766e'], groundNight:['#042f2e','#134e4a','#115e59'], sun:'rgba(94,234,212,0.7)', tree:{trunk:'#115e59',main:'#2dd4bf',light:'#5eead4',dark:'#0d9488'}, rock:'#14b8a6', cactus:'#2dd4bf', skyStars:'rgba(153,246,228,0.5)' }},
    cyberpunk: {
        spring:{fa:'بهار نئونی',en:'Neon Spring',icon:'💚'}, 
        summer:{fa:'تابستان نئونی',en:'Neon Summer',icon:'💜'},
        autumn:{fa:'خزان سایبری',en:'Neon Fall',icon:'🟣'}, 
        winter:{fa:'زمستان نئونی',en:'Neon Winter',icon:'💙'},
        christmas:{fa:'کریسمس نئونی',en:'Neon Christmas',icon:'🤖'}, 
        nowruz:{fa:'نوروز نئونی',en:'Neon Nowruz',icon:'👾'},
        birthday:{fa:'تولد نئونی',en:'Neon Birthday',icon:'⚡'}, 
        anniversary:{fa:'سالگرد نئونی',en:'Neon Anniversary',icon:'🔌'},
        eidFitr:{fa:'نئون عید فطر',en:'Eid Neon',icon:'🛰️'}, 
        eidAdha:{fa:'نئون عید قربان',en:'Adha Neon',icon:'💛'},
        yalda:{fa:'یلدای نئونی',en:'Neon Yalda',icon:'🧬'}, 
        valentine:{fa:'ولنتاین نئونی',en:'Neon Valentine',icon:'💔'},
        dry: { skyDay:['#1a0a1a','#2a0a2a','#3a0a3a'], skyNight:['#0a0010','#1a0a1a','#2a0a2a'], groundDay:['#4a0a4a','#3a0a3a','#2a0a2a'], groundNight:['#0a0010','#1a0a1a','#050005'], sun:'rgba(236,72,153,0.6)', tree:{trunk:'#2a0a2a',main:'#ec4899',light:'#f472b6',dark:'#be185d'}, rock:'#d946ef', cactus:'#e879f9', skyStars:'rgba(244,114,182,0.6)' },
        wet: { skyDay:['#0a1628','#0f2744','#163a5f'], skyNight:['#020617','#0a1628','#0f2744'], groundDay:['#0e4d64','#0c3a4d','#0a2a3a'], groundNight:['#020617','#0a1628','#050d18'], sun:'rgba(56,189,248,0.5)', tree:{trunk:'#0c3a4d',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(125,211,252,0.5)' }},
    mono: {
        spring:{fa:'تک‌رنگ بهاری',en:'Mono Spring',icon:'⚪'}, 
        summer:{fa:'تک‌رنگ تابستانی',en:'Mono Summer',icon:'⚫'},
        autumn:{fa:'تک‌رنگ پاییزی',en:'Mono Autumn',icon:'🔘'}, 
        winter:{fa:'تک‌رنگ زمستانی',en:'Mono Winter',icon:'🔲'},
        christmas:{fa:'تک‌رنگ کریسمس',en:'Mono Christmas',icon:'⬛'}, 
        nowruz:{fa:'تک‌رنگ نوروز',en:'Mono Nowruz',icon:'⬜'},
        birthday:{fa:'تک‌رنگ تولد',en:'Mono Birthday',icon:'🔳'}, 
        anniversary:{fa:'تک‌رنگ سالگرد',en:'Mono Anniversary',icon:'▪️'},
        eidFitr:{fa:'تک‌رنگ عید فطر',en:'Mono Eid',icon:'▫️'}, 
        eidAdha:{fa:'تک‌رنگ عید قربان',en:'Mono Adha',icon:'◾'},
        yalda:{fa:'تک‌رنگ یلدا',en:'Mono Yalda',icon:'◽'}, 
        valentine:{fa:'تک‌رنگ ولنتاین',en:'Mono Valentine',icon:'◼️'},
        dry: { skyDay:['#f5f5f5','#e5e5e5','#d4d4d4'], skyNight:['#171717','#262626','#404040'], groundDay:['#a3a3a3','#737373','#525252'], groundNight:['#262626','#171717','#0a0a0a'], sun:'rgba(212,212,212,0.7)', tree:{trunk:'#404040',main:'#a3a3a3',light:'#d4d4d4',dark:'#525252'}, rock:'#737373', cactus:'#a3a3a3', skyStars:'rgba(255,255,255,0.4)' },
        wet: { skyDay:['#e5e5e5','#d4d4d4','#a3a3a3'], skyNight:['#0a0a0a','#171717','#262626'], groundDay:['#525252','#404040','#262626'], groundNight:['#0a0a0a','#171717','#050505'], sun:'rgba(163,163,163,0.5)', tree:{trunk:'#262626',main:'#737373',light:'#a3a3a3',dark:'#404040'}, rock:'#525252', cactus:'#737373', skyStars:'rgba(212,212,212,0.4)' }},
    sepia: {
        spring:{fa:'کاغذی بهاری',en:'Sepia Spring',icon:'📜'}, 
        summer:{fa:'کاغذی تابستانی',en:'Sepia Summer',icon:'📃'},
        autumn:{fa:'کاغذی پاییزی',en:'Sepia Autumn',icon:'📄'}, 
        winter:{fa:'کاغذی زمستانی',en:'Sepia Winter',icon:'📑'},
        christmas:{fa:'کاغذی کریسمس',en:'Sepia Christmas',icon:'📰'}, 
        nowruz:{fa:'کاغذی نوروز',en:'Sepia Nowruz',icon:'🗞️'},
        birthday:{fa:'کاغذی تولد',en:'Sepia Birthday',icon:'📋'}, 
        anniversary:{fa:'کاغذی سالگرد',en:'Sepia Anniversary',icon:'📝'},
        eidFitr:{fa:'کاغذی عید فطر',en:'Sepia Eid',icon:'📔'}, 
        eidAdha:{fa:'کاغذی عید قربان',en:'Sepia Adha',icon:'📕'},
        yalda:{fa:'کاغذی یلدا',en:'Sepia Yalda',icon:'📗'}, 
        valentine:{fa:'کاغذی ولنتاین',en:'Sepia Valentine',icon:'📘'},
        dry: { skyDay:['#fef3c7','#fde68a','#fcd34d'], skyNight:['#292524','#44403c','#57534e'], groundDay:['#d97706','#b45309','#92400e'], groundNight:['#44403c','#292524','#1c1917'], sun:'rgba(251,191,36,0.75)', tree:{trunk:'#78350f',main:'#d97706',light:'#fbbf24',dark:'#b45309'}, rock:'#a16207', cactus:'#ca8a04', skyStars:'rgba(253,230,138,0.4)' },
        wet: { skyDay:['#ecfccb','#d9f99d','#bef264'], skyNight:['#1a2e05','#365314','#3f6212'], groundDay:['#65a30d','#4d7c0f','#3f6212'], groundNight:['#1a2e05','#14532d','#052e16'], sun:'rgba(190,242,100,0.6)', tree:{trunk:'#3f6212',main:'#84cc16',light:'#a3e635',dark:'#65a30d'}, rock:'#65a30d', cactus:'#a3e635', skyStars:'rgba(217,249,157,0.4)' }},
    aurora: {
        spring:{fa:'شفق بهاری',en:'Aurora Spring',icon:'🌌'}, 
        summer:{fa:'شفق تابستانی',en:'Aurora Summer',icon:'🌠'},
        autumn:{fa:'شفق پاییزی',en:'Aurora Autumn',icon:'🌃'}, 
        winter:{fa:'شفق زمستانی',en:'Aurora Winter',icon:'☔️'},
        christmas:{fa:'شفق کریسمس',en:'Aurora Christmas',icon:'🎆'}, 
        nowruz:{fa:'شفق نوروز',en:'Aurora Nowruz',icon:'🌈'},
        birthday:{fa:'شفق تولد',en:'Aurora Birthday',icon:'🎇'}, 
        anniversary:{fa:'شفق سالگرد',en:'Aurora Anniversary',icon:'💫'},
        eidFitr:{fa:'شفق عید فطر',en:'Eid Aurora',icon:'🪐'}, 
        eidAdha:{fa:'شفق عید قربان',en:'Adha Aurora',icon:'🐐'},
        yalda:{fa:'شفق یلدا',en:'Aurora Yalda',icon:'🍓'}, 
        valentine:{fa:'شفق ولنتاین',en:'Aurora Valentine',icon:'💝'},
        dry: { skyDay:['#1e1b4b','#312e81','#3730a3'], skyNight:['#0f0a1e','#1e1b4b','#312e81'], groundDay:['#4c1d95','#5b21b6','#6d28d9'], groundNight:['#1e1b4b','#0f0a1e','#05030a'], sun:'rgba(167,139,250,0.7)', tree:{trunk:'#4c1d95',main:'#a78bfa',light:'#c4b5fd',dark:'#7c3aed'}, rock:'#8b5cf6', cactus:'#c084fc', skyStars:'rgba(196,181,253,0.7)' },
        wet: { skyDay:['#0c4a6e','#075985','#0369a1'], skyNight:['#082f49','#0c4a6e','#075985'], groundDay:['#0e7490','#155e75','#164e63'], groundNight:['#042f2e','#083344','#0c4a6e'], sun:'rgba(56,189,248,0.6)', tree:{trunk:'#0e7490',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(125,211,252,0.6)' }},
    synthwave: {
        spring:{fa:'سینت‌ویو بهاری',en:'Synthwave Spring',icon:'🌆'}, 
        summer:{fa:'سینت‌ویو تابستانی',en:'Synthwave Summer',icon:'🌇'},
        autumn:{fa:'سینت‌ویو پاییزی',en:'Synthwave Autumn',icon:'🏙️'}, 
        winter:{fa:'سینت‌ویو زمستانی',en:'Synthwave Winter',icon:'🌉'},
        christmas:{fa:'سینت‌ویو کریسمس',en:'Synthwave Christmas',icon:'🎸'}, 
        nowruz:{fa:'سینت‌ویو نوروز',en:'Synthwave Nowruz',icon:'🎹'},
        birthday:{fa:'سینت‌ویو تولد',en:'Synthwave Birthday',icon:'🎧'}, 
        anniversary:{fa:'سینت‌ویو سالگرد',en:'Synthwave Anniversary',icon:'📻'},
        eidFitr:{fa:'سینت‌ویو عید فطر',en:'Eid Synthwave',icon:'🎵'}, 
        eidAdha:{fa:'سینت‌ویو عید قربان',en:'Adha Synthwave',icon:'🎶'},
        yalda:{fa:'سینت‌ویو یلدا',en:'Synthwave Yalda',icon:'💿'}, 
        valentine:{fa:'سینت‌ویو ولنتاین',en:'Synthwave Valentine',icon:'📀'},
        dry: { skyDay:['#2a0a1a','#3a0a2a','#1a0010'], skyNight:['#15000a','#250015','#350020'], groundDay:['#4a0a2a','#3a0a1a','#2a0010'], groundNight:['#15000a','#250015','#050000'], sun:'rgba(255,0,150,0.6)', tree:{trunk:'#2a0a1a',main:'#ff0080',light:'#ff66b3',dark:'#cc0066'}, rock:'#00d4ff', cactus:'#ff0080', skyStars:'rgba(255,100,180,0.6)' },
        wet: { skyDay:['#0a1628','#0f2744','#163a5f'], skyNight:['#020617','#0a1628','#0f2744'], groundDay:['#0e4d64','#0c3a4d','#0a2a3a'], groundNight:['#020617','#0a1628','#050d18'], sun:'rgba(0,212,255,0.5)', tree:{trunk:'#0c3a4d',main:'#00d4ff',light:'#67e8f9',dark:'#0891b2'}, rock:'#00d4ff', cactus:'#22d3ee', skyStars:'rgba(103,232,249,0.5)' }}
};


// Event-specific theme labels: each event owns 16 distinct bilingual identities.
const EVENT_THEME_LABELS = {};
EVENT_THEME_LABELS.chineseNewYear = {classic:{fa:"سرخِ امپراتوری",en:"Chinese New Year \u00b7 Crimson",icon:"\ud83e\udde7"},city:{fa:"فانوس‌های شانگهای",en:"Chinese New Year \u00b7 Canal",icon:"\ud83e\udde7"},beach:{fa:"شکوفه هلو",en:"Chinese New Year \u00b7 Blossom",icon:"\ud83e\udde7"},forest:{fa:"جنگل بامبو",en:"Chinese New Year \u00b7 Bamboo",icon:"\ud83e\udde7"},space:{fa:"اژدهای آسمانی",en:"Chinese New Year \u00b7 Celestial",icon:"\ud83e\udde7"},night:{fa:"شب فانوس‌ها",en:"Chinese New Year \u00b7 Lantern",icon:"\ud83e\udde7"},volcano:{fa:"آتش‌بازی سرخ",en:"Chinese New Year \u00b7 Firework",icon:"\ud83e\udde7"},ocean:{fa:"رودخانه زرین",en:"Chinese New Year \u00b7 Golden River",icon:"\ud83e\udde7"},desert:{fa:"کوهستان ابریشم",en:"Chinese New Year \u00b7 Silk Mountain",icon:"\ud83e\udde7"},magic:{fa:"جادوی خوش‌یمنی",en:"Chinese New Year \u00b7 Fortune",icon:"\ud83e\udde7"},toon:{fa:"قصه‌های کاغذی",en:"Chinese New Year \u00b7 Paper Tale",icon:"\ud83e\udde7"},cyberpunk:{fa:"نئون هنگ‌کنگ",en:"Chinese New Year \u00b7 Neon",icon:"\ud83e\udde7"},mono:{fa:"جوهر سرخ",en:"Chinese New Year \u00b7 Ink",icon:"\ud83e\udde7"},sepia:{fa:"طومار کهن",en:"Chinese New Year \u00b7 Scroll",icon:"\ud83e\udde7"},aurora:{fa:"سپیده اژدها",en:"Chinese New Year \u00b7 Dawn",icon:"\ud83e\udde7"},synthwave:{fa:"ریتم فانوس",en:"Chinese New Year \u00b7 Festival Beat",icon:"\ud83e\udde7"}};
EVENT_THEME_LABELS.veniceCarnival = {classic:{fa:"نقاب مخملی",en:"Venice Carnival \u00b7 Crimson",icon:"\ud83c\udfad"},city:{fa:"کانال‌های ونیز",en:"Venice Carnival \u00b7 Canal",icon:"\ud83c\udfad"},beach:{fa:"ماسک طلایی",en:"Venice Carnival \u00b7 Blossom",icon:"\ud83c\udfad"},forest:{fa:"باغ بالماسکه",en:"Venice Carnival \u00b7 Bamboo",icon:"\ud83c\udfad"},space:{fa:"ماه کارناوال",en:"Venice Carnival \u00b7 Celestial",icon:"\ud83c\udfad"},night:{fa:"نیمه‌شب نقاب‌ها",en:"Venice Carnival \u00b7 Lantern",icon:"\ud83c\udfad"},volcano:{fa:"آتلیه آتشین",en:"Venice Carnival \u00b7 Firework",icon:"\ud83c\udfad"},ocean:{fa:"لاجورد ونیزی",en:"Venice Carnival \u00b7 Golden River",icon:"\ud83c\udfad"},desert:{fa:"قصر مرمرین",en:"Venice Carnival \u00b7 Silk Mountain",icon:"\ud83c\udfad"},magic:{fa:"جادوی بالماسکه",en:"Venice Carnival \u00b7 Fortune",icon:"\ud83c\udfad"},toon:{fa:"نمایش عروسکی",en:"Venice Carnival \u00b7 Paper Tale",icon:"\ud83c\udfad"},cyberpunk:{fa:"نئون میدان سن‌مارکو",en:"Venice Carnival \u00b7 Neon",icon:"\ud83c\udfad"},mono:{fa:"نقش تک‌رنگ",en:"Venice Carnival \u00b7 Ink",icon:"\ud83c\udfad"},sepia:{fa:"کاغذ مرمری",en:"Venice Carnival \u00b7 Scroll",icon:"\ud83c\udfad"},aurora:{fa:"شفق کانال‌ها",en:"Venice Carnival \u00b7 Dawn",icon:"\ud83c\udfad"},synthwave:{fa:"رقص مخفی",en:"Venice Carnival \u00b7 Festival Beat",icon:"\ud83c\udfad"}};
EVENT_THEME_LABELS.timkat = {classic:{fa:"آبی مقدس",en:"Timkat \u00b7 Crimson",icon:"\ud83d\udca7"},city:{fa:"خیابان‌های جشن",en:"Timkat \u00b7 Canal",icon:"\ud83d\udca7"},beach:{fa:"گل‌های سپیده",en:"Timkat \u00b7 Blossom",icon:"\ud83d\udca7"},forest:{fa:"درختان زیتون",en:"Timkat \u00b7 Bamboo",icon:"\ud83d\udca7"},space:{fa:"ستاره‌های اتیوپی",en:"Timkat \u00b7 Celestial",icon:"\ud83d\udca7"},night:{fa:"شب شمع‌ها",en:"Timkat \u00b7 Lantern",icon:"\ud83d\udca7"},volcano:{fa:"طلوع آتشین",en:"Timkat \u00b7 Firework",icon:"\ud83d\udca7"},ocean:{fa:"آب‌های نیل",en:"Timkat \u00b7 Golden River",icon:"\ud83d\udca7"},desert:{fa:"طلای آکسوم",en:"Timkat \u00b7 Silk Mountain",icon:"\ud83d\udca7"},magic:{fa:"برکت روشن",en:"Timkat \u00b7 Fortune",icon:"\ud83d\udca7"},toon:{fa:"نقاشی جشن",en:"Timkat \u00b7 Paper Tale",icon:"\ud83d\udca7"},cyberpunk:{fa:"درخشش آبی",en:"Timkat \u00b7 Neon",icon:"\ud83d\udca7"},mono:{fa:"سنگ‌نگاره",en:"Timkat \u00b7 Ink",icon:"\ud83d\udca7"},sepia:{fa:"پارچه سپید",en:"Timkat \u00b7 Scroll",icon:"\ud83d\udca7"},aurora:{fa:"سپیده ارتفاعات",en:"Timkat \u00b7 Dawn",icon:"\ud83d\udca7"},synthwave:{fa:"ریتم طبل‌ها",en:"Timkat \u00b7 Festival Beat",icon:"\ud83d\udca7"}};
EVENT_THEME_LABELS.intiRaymi = {classic:{fa:"خورشید اینکا",en:"Inti Raymi \u00b7 Crimson",icon:"\u2600\ufe0f"},city:{fa:"شهر طلایی",en:"Inti Raymi \u00b7 Canal",icon:"\u2600\ufe0f"},beach:{fa:"ساحل آفتاب",en:"Inti Raymi \u00b7 Blossom",icon:"\u2600\ufe0f"},forest:{fa:"باغ آند",en:"Inti Raymi \u00b7 Bamboo",icon:"\u2600\ufe0f"},space:{fa:"کهکشان اینتی",en:"Inti Raymi \u00b7 Celestial",icon:"\u2600\ufe0f"},night:{fa:"غروب امپراتوری",en:"Inti Raymi \u00b7 Lantern",icon:"\u2600\ufe0f"},volcano:{fa:"آتش خورشید",en:"Inti Raymi \u00b7 Firework",icon:"\u2600\ufe0f"},ocean:{fa:"دریاچه مقدس",en:"Inti Raymi \u00b7 Golden River",icon:"\u2600\ufe0f"},desert:{fa:"طلای کوسکو",en:"Inti Raymi \u00b7 Silk Mountain",icon:"\u2600\ufe0f"},magic:{fa:"جادوی آند",en:"Inti Raymi \u00b7 Fortune",icon:"\u2600\ufe0f"},toon:{fa:"اسطوره‌های رنگی",en:"Inti Raymi \u00b7 Paper Tale",icon:"\u2600\ufe0f"},cyberpunk:{fa:"نئون خورشیدی",en:"Inti Raymi \u00b7 Neon",icon:"\u2600\ufe0f"},mono:{fa:"سنگ آفتاب",en:"Inti Raymi \u00b7 Ink",icon:"\u2600\ufe0f"},sepia:{fa:"پارچه آلپاکا",en:"Inti Raymi \u00b7 Scroll",icon:"\u2600\ufe0f"},aurora:{fa:"سپیده کوهستان",en:"Inti Raymi \u00b7 Dawn",icon:"\u2600\ufe0f"},synthwave:{fa:"رقص خورشید",en:"Inti Raymi \u00b7 Festival Beat",icon:"\u2600\ufe0f"}};


// Full per-theme names, unique sticker icons and descriptions for every seasonal event.
EVENT_THEME_LABELS.nowruz = {classic:{fa:"بهار هفت‌سین",en:"Nowruz · بهار هفت‌سین",icon:"🌷"},city:{fa:"شهر بهاری",en:"Nowruz · شهر بهاری",icon:"🏛️"},beach:{fa:"ساحل بهاری",en:"Nowruz · ساحل بهاری",icon:"🌊"},forest:{fa:"باغ سبز",en:"Nowruz · باغ سبز",icon:"🌿"},space:{fa:"آسمان نوروز",en:"Nowruz · آسمان نوروز",icon:"🪁"},night:{fa:"شب عید",en:"Nowruz · شب عید",icon:"🌙"},volcano:{fa:"شکوفه‌های آتشین",en:"Nowruz · شکوفه‌های آتشین",icon:"🌺"},ocean:{fa:"آب‌های بهاری",en:"Nowruz · آب‌های بهاری",icon:"🐟"},desert:{fa:"دشت سبز",en:"Nowruz · دشت سبز",icon:"🌱"},magic:{fa:"جادوی هفت‌سین",en:"Nowruz · جادوی هفت‌سین",icon:"✨"},toon:{fa:"قصه نوروز",en:"Nowruz · قصه نوروز",icon:"🎨"},cyberpunk:{fa:"نوروز نئونی",en:"Nowruz · نوروز نئونی",icon:"💚"},mono:{fa:"سبز مینیمال",en:"Nowruz · سبز مینیمال",icon:"🟢"},sepia:{fa:"دفتر نوروز",en:"Nowruz · دفتر نوروز",icon:"📜"},aurora:{fa:"رنگین‌کمان بهار",en:"Nowruz · رنگین‌کمان بهار",icon:"🌈"},synthwave:{fa:"جشن بهاری",en:"Nowruz · جشن بهاری",icon:"🎆"}};
const EVENT_THEME_DESC_nowruz = {classic:{fa:"فضای بهار هفت‌سین با جزئیات و افکت اختصاصی نوروز",en:"A بهار هفت‌سین atmosphere with dedicated Nowruz details"},city:{fa:"فضای شهر بهاری با جزئیات و افکت اختصاصی نوروز",en:"A شهر بهاری atmosphere with dedicated Nowruz details"},beach:{fa:"فضای ساحل بهاری با جزئیات و افکت اختصاصی نوروز",en:"A ساحل بهاری atmosphere with dedicated Nowruz details"},forest:{fa:"فضای باغ سبز با جزئیات و افکت اختصاصی نوروز",en:"A باغ سبز atmosphere with dedicated Nowruz details"},space:{fa:"فضای آسمان نوروز با جزئیات و افکت اختصاصی نوروز",en:"A آسمان نوروز atmosphere with dedicated Nowruz details"},night:{fa:"فضای شب عید با جزئیات و افکت اختصاصی نوروز",en:"A شب عید atmosphere with dedicated Nowruz details"},volcano:{fa:"فضای شکوفه‌های آتشین با جزئیات و افکت اختصاصی نوروز",en:"A شکوفه‌های آتشین atmosphere with dedicated Nowruz details"},ocean:{fa:"فضای آب‌های بهاری با جزئیات و افکت اختصاصی نوروز",en:"A آب‌های بهاری atmosphere with dedicated Nowruz details"},desert:{fa:"فضای دشت سبز با جزئیات و افکت اختصاصی نوروز",en:"A دشت سبز atmosphere with dedicated Nowruz details"},magic:{fa:"فضای جادوی هفت‌سین با جزئیات و افکت اختصاصی نوروز",en:"A جادوی هفت‌سین atmosphere with dedicated Nowruz details"},toon:{fa:"فضای قصه نوروز با جزئیات و افکت اختصاصی نوروز",en:"A قصه نوروز atmosphere with dedicated Nowruz details"},cyberpunk:{fa:"فضای نوروز نئونی با جزئیات و افکت اختصاصی نوروز",en:"A نوروز نئونی atmosphere with dedicated Nowruz details"},mono:{fa:"فضای سبز مینیمال با جزئیات و افکت اختصاصی نوروز",en:"A سبز مینیمال atmosphere with dedicated Nowruz details"},sepia:{fa:"فضای دفتر نوروز با جزئیات و افکت اختصاصی نوروز",en:"A دفتر نوروز atmosphere with dedicated Nowruz details"},aurora:{fa:"فضای رنگین‌کمان بهار با جزئیات و افکت اختصاصی نوروز",en:"A رنگین‌کمان بهار atmosphere with dedicated Nowruz details"},synthwave:{fa:"فضای جشن بهاری با جزئیات و افکت اختصاصی نوروز",en:"A جشن بهاری atmosphere with dedicated Nowruz details"}};
EVENT_THEME_LABELS.yalda = {classic:{fa:"انار و هندوانه",en:"Yalda · انار و هندوانه",icon:"🍉"},city:{fa:"شب شهر",en:"Yalda · شب شهر",icon:"🏙️"},beach:{fa:"میوه‌های یلدا",en:"Yalda · میوه‌های یلدا",icon:"🍇"},forest:{fa:"قصه جنگل",en:"Yalda · قصه جنگل",icon:"🌲"},space:{fa:"شب بلند",en:"Yalda · شب بلند",icon:"🌌"},night:{fa:"نور شمع",en:"Yalda · نور شمع",icon:"🕯️"},volcano:{fa:"کرسی گرم",en:"Yalda · کرسی گرم",icon:"🔥"},ocean:{fa:"انار سرخ",en:"Yalda · انار سرخ",icon:"🍎"},desert:{fa:"آجیل شب چله",en:"Yalda · آجیل شب چله",icon:"🥜"},magic:{fa:"فال حافظ",en:"Yalda · فال حافظ",icon:"🔮"},toon:{fa:"قصه‌خوانی",en:"Yalda · قصه‌خوانی",icon:"🎭"},cyberpunk:{fa:"نئون یلدایی",en:"Yalda · نئون یلدایی",icon:"💜"},mono:{fa:"شب تک‌رنگ",en:"Yalda · شب تک‌رنگ",icon:"⚫"},sepia:{fa:"دفتر شعر",en:"Yalda · دفتر شعر",icon:"📜"},aurora:{fa:"ستاره‌های چله",en:"Yalda · ستاره‌های چله",icon:"🌠"},synthwave:{fa:"جشن نیمه‌شب",en:"Yalda · جشن نیمه‌شب",icon:"🎇"}};
const EVENT_THEME_DESC_yalda = {classic:{fa:"فضای انار و هندوانه با جزئیات و افکت اختصاصی یلدا",en:"A انار و هندوانه atmosphere with dedicated Yalda details"},city:{fa:"فضای شب شهر با جزئیات و افکت اختصاصی یلدا",en:"A شب شهر atmosphere with dedicated Yalda details"},beach:{fa:"فضای میوه‌های یلدا با جزئیات و افکت اختصاصی یلدا",en:"A میوه‌های یلدا atmosphere with dedicated Yalda details"},forest:{fa:"فضای قصه جنگل با جزئیات و افکت اختصاصی یلدا",en:"A قصه جنگل atmosphere with dedicated Yalda details"},space:{fa:"فضای شب بلند با جزئیات و افکت اختصاصی یلدا",en:"A شب بلند atmosphere with dedicated Yalda details"},night:{fa:"فضای نور شمع با جزئیات و افکت اختصاصی یلدا",en:"A نور شمع atmosphere with dedicated Yalda details"},volcano:{fa:"فضای کرسی گرم با جزئیات و افکت اختصاصی یلدا",en:"A کرسی گرم atmosphere with dedicated Yalda details"},ocean:{fa:"فضای انار سرخ با جزئیات و افکت اختصاصی یلدا",en:"A انار سرخ atmosphere with dedicated Yalda details"},desert:{fa:"فضای آجیل شب چله با جزئیات و افکت اختصاصی یلدا",en:"A آجیل شب چله atmosphere with dedicated Yalda details"},magic:{fa:"فضای فال حافظ با جزئیات و افکت اختصاصی یلدا",en:"A فال حافظ atmosphere with dedicated Yalda details"},toon:{fa:"فضای قصه‌خوانی با جزئیات و افکت اختصاصی یلدا",en:"A قصه‌خوانی atmosphere with dedicated Yalda details"},cyberpunk:{fa:"فضای نئون یلدایی با جزئیات و افکت اختصاصی یلدا",en:"A نئون یلدایی atmosphere with dedicated Yalda details"},mono:{fa:"فضای شب تک‌رنگ با جزئیات و افکت اختصاصی یلدا",en:"A شب تک‌رنگ atmosphere with dedicated Yalda details"},sepia:{fa:"فضای دفتر شعر با جزئیات و افکت اختصاصی یلدا",en:"A دفتر شعر atmosphere with dedicated Yalda details"},aurora:{fa:"فضای ستاره‌های چله با جزئیات و افکت اختصاصی یلدا",en:"A ستاره‌های چله atmosphere with dedicated Yalda details"},synthwave:{fa:"فضای جشن نیمه‌شب با جزئیات و افکت اختصاصی یلدا",en:"A جشن نیمه‌شب atmosphere with dedicated Yalda details"}};
EVENT_THEME_LABELS.christmas = {classic:{fa:"درخت کریسمس",en:"Christmas · درخت کریسمس",icon:"🎄"},city:{fa:"خیابان جشن",en:"Christmas · خیابان جشن",icon:"🏙️"},beach:{fa:"تعطیلات ساحلی",en:"Christmas · تعطیلات ساحلی",icon:"🏖️"},forest:{fa:"جنگل کاج",en:"Christmas · جنگل کاج",icon:"🌲"},space:{fa:"ستاره بیت‌لحم",en:"Christmas · ستاره بیت‌لحم",icon:"⭐"},night:{fa:"شب کریسمس",en:"Christmas · شب کریسمس",icon:"🌙"},volcano:{fa:"شومینه گرم",en:"Christmas · شومینه گرم",icon:"🔥"},ocean:{fa:"برف زمستانی",en:"Christmas · برف زمستانی",icon:"❄️"},desert:{fa:"گوزن شمالی",en:"Christmas · گوزن شمالی",icon:"🦌"},magic:{fa:"جادوی هدیه",en:"Christmas · جادوی هدیه",icon:"✨"},toon:{fa:"قصه بابانوئل",en:"Christmas · قصه بابانوئل",icon:"🎅"},cyberpunk:{fa:"چراغ‌های نئونی",en:"Christmas · چراغ‌های نئونی",icon:"💡"},mono:{fa:"سفید برفی",en:"Christmas · سفید برفی",icon:"⚪"},sepia:{fa:"کاغذ هدیه",en:"Christmas · کاغذ هدیه",icon:"🎁"},aurora:{fa:"شفق زمستانی",en:"Christmas · شفق زمستانی",icon:"🌌"},synthwave:{fa:"جشن سال نو",en:"Christmas · جشن سال نو",icon:"🎆"}};
const EVENT_THEME_DESC_christmas = {classic:{fa:"فضای درخت کریسمس با جزئیات و افکت اختصاصی کریسمس",en:"A درخت کریسمس atmosphere with dedicated Christmas details"},city:{fa:"فضای خیابان جشن با جزئیات و افکت اختصاصی کریسمس",en:"A خیابان جشن atmosphere with dedicated Christmas details"},beach:{fa:"فضای تعطیلات ساحلی با جزئیات و افکت اختصاصی کریسمس",en:"A تعطیلات ساحلی atmosphere with dedicated Christmas details"},forest:{fa:"فضای جنگل کاج با جزئیات و افکت اختصاصی کریسمس",en:"A جنگل کاج atmosphere with dedicated Christmas details"},space:{fa:"فضای ستاره بیت‌لحم با جزئیات و افکت اختصاصی کریسمس",en:"A ستاره بیت‌لحم atmosphere with dedicated Christmas details"},night:{fa:"فضای شب کریسمس با جزئیات و افکت اختصاصی کریسمس",en:"A شب کریسمس atmosphere with dedicated Christmas details"},volcano:{fa:"فضای شومینه گرم با جزئیات و افکت اختصاصی کریسمس",en:"A شومینه گرم atmosphere with dedicated Christmas details"},ocean:{fa:"فضای برف زمستانی با جزئیات و افکت اختصاصی کریسمس",en:"A برف زمستانی atmosphere with dedicated Christmas details"},desert:{fa:"فضای گوزن شمالی با جزئیات و افکت اختصاصی کریسمس",en:"A گوزن شمالی atmosphere with dedicated Christmas details"},magic:{fa:"فضای جادوی هدیه با جزئیات و افکت اختصاصی کریسمس",en:"A جادوی هدیه atmosphere with dedicated Christmas details"},toon:{fa:"فضای قصه بابانوئل با جزئیات و افکت اختصاصی کریسمس",en:"A قصه بابانوئل atmosphere with dedicated Christmas details"},cyberpunk:{fa:"فضای چراغ‌های نئونی با جزئیات و افکت اختصاصی کریسمس",en:"A چراغ‌های نئونی atmosphere with dedicated Christmas details"},mono:{fa:"فضای سفید برفی با جزئیات و افکت اختصاصی کریسمس",en:"A سفید برفی atmosphere with dedicated Christmas details"},sepia:{fa:"فضای کاغذ هدیه با جزئیات و افکت اختصاصی کریسمس",en:"A کاغذ هدیه atmosphere with dedicated Christmas details"},aurora:{fa:"فضای شفق زمستانی با جزئیات و افکت اختصاصی کریسمس",en:"A شفق زمستانی atmosphere with dedicated Christmas details"},synthwave:{fa:"فضای جشن سال نو با جزئیات و افکت اختصاصی کریسمس",en:"A جشن سال نو atmosphere with dedicated Christmas details"}};
EVENT_THEME_LABELS.birthday = {classic:{fa:"کیک تولد",en:"Birthday · کیک تولد",icon:"🎂"},city:{fa:"بادکنک‌ها",en:"Birthday · بادکنک‌ها",icon:"🎈"},beach:{fa:"جعبه هدیه",en:"Birthday · جعبه هدیه",icon:"🎁"},forest:{fa:"مهمانی",en:"Birthday · مهمانی",icon:"🎉"},space:{fa:"ستاره جشن",en:"Birthday · ستاره جشن",icon:"🌟"},night:{fa:"شب تولد",en:"Birthday · شب تولد",icon:"🌙"},volcano:{fa:"آتش‌بازی",en:"Birthday · آتش‌بازی",icon:"🎆"},ocean:{fa:"کاغذ رنگی",en:"Birthday · کاغذ رنگی",icon:"🎊"},desert:{fa:"کاپ‌کیک",en:"Birthday · کاپ‌کیک",icon:"🧁"},magic:{fa:"جادوی تولد",en:"Birthday · جادوی تولد",icon:"✨"},toon:{fa:"نقاشی جشن",en:"Birthday · نقاشی جشن",icon:"🎨"},cyberpunk:{fa:"نورهای صورتی",en:"Birthday · نورهای صورتی",icon:"💖"},mono:{fa:"سفید جشن",en:"Birthday · سفید جشن",icon:"⚪"},sepia:{fa:"روبان هدیه",en:"Birthday · روبان هدیه",icon:"🎀"},aurora:{fa:"رنگین‌کمان",en:"Birthday · رنگین‌کمان",icon:"🌈"},synthwave:{fa:"جشن بزرگ",en:"Birthday · جشن بزرگ",icon:"🥳"}};
const EVENT_THEME_DESC_birthday = {classic:{fa:"فضای کیک تولد با جزئیات و افکت اختصاصی تولد",en:"A کیک تولد atmosphere with dedicated Birthday details"},city:{fa:"فضای بادکنک‌ها با جزئیات و افکت اختصاصی تولد",en:"A بادکنک‌ها atmosphere with dedicated Birthday details"},beach:{fa:"فضای جعبه هدیه با جزئیات و افکت اختصاصی تولد",en:"A جعبه هدیه atmosphere with dedicated Birthday details"},forest:{fa:"فضای مهمانی با جزئیات و افکت اختصاصی تولد",en:"A مهمانی atmosphere with dedicated Birthday details"},space:{fa:"فضای ستاره جشن با جزئیات و افکت اختصاصی تولد",en:"A ستاره جشن atmosphere with dedicated Birthday details"},night:{fa:"فضای شب تولد با جزئیات و افکت اختصاصی تولد",en:"A شب تولد atmosphere with dedicated Birthday details"},volcano:{fa:"فضای آتش‌بازی با جزئیات و افکت اختصاصی تولد",en:"A آتش‌بازی atmosphere with dedicated Birthday details"},ocean:{fa:"فضای کاغذ رنگی با جزئیات و افکت اختصاصی تولد",en:"A کاغذ رنگی atmosphere with dedicated Birthday details"},desert:{fa:"فضای کاپ‌کیک با جزئیات و افکت اختصاصی تولد",en:"A کاپ‌کیک atmosphere with dedicated Birthday details"},magic:{fa:"فضای جادوی تولد با جزئیات و افکت اختصاصی تولد",en:"A جادوی تولد atmosphere with dedicated Birthday details"},toon:{fa:"فضای نقاشی جشن با جزئیات و افکت اختصاصی تولد",en:"A نقاشی جشن atmosphere with dedicated Birthday details"},cyberpunk:{fa:"فضای نورهای صورتی با جزئیات و افکت اختصاصی تولد",en:"A نورهای صورتی atmosphere with dedicated Birthday details"},mono:{fa:"فضای سفید جشن با جزئیات و افکت اختصاصی تولد",en:"A سفید جشن atmosphere with dedicated Birthday details"},sepia:{fa:"فضای روبان هدیه با جزئیات و افکت اختصاصی تولد",en:"A روبان هدیه atmosphere with dedicated Birthday details"},aurora:{fa:"فضای رنگین‌کمان با جزئیات و افکت اختصاصی تولد",en:"A رنگین‌کمان atmosphere with dedicated Birthday details"},synthwave:{fa:"فضای جشن بزرگ با جزئیات و افکت اختصاصی تولد",en:"A جشن بزرگ atmosphere with dedicated Birthday details"}};
EVENT_THEME_LABELS.anniversary = {classic:{fa:"جام طلایی",en:"Anniversary · جام طلایی",icon:"🏆"},city:{fa:"شهر جشن",en:"Anniversary · شهر جشن",icon:"🏙️"},beach:{fa:"موج شادی",en:"Anniversary · موج شادی",icon:"🎊"},forest:{fa:"ستاره سالگرد",en:"Anniversary · ستاره سالگرد",icon:"🌟"},space:{fa:"درخشش خاطره",en:"Anniversary · درخشش خاطره",icon:"✨"},night:{fa:"شب خاطره",en:"Anniversary · شب خاطره",icon:"🌙"},volcano:{fa:"آتش‌بازی",en:"Anniversary · آتش‌بازی",icon:"🎆"},ocean:{fa:"طلای ماندگار",en:"Anniversary · طلای ماندگار",icon:"💛"},desert:{fa:"نشان افتخار",en:"Anniversary · نشان افتخار",icon:"🎖️"},magic:{fa:"جادوی خاطره",en:"Anniversary · جادوی خاطره",icon:"💫"},toon:{fa:"نمایش سالگرد",en:"Anniversary · نمایش سالگرد",icon:"🎭"},cyberpunk:{fa:"نورهای جشن",en:"Anniversary · نورهای جشن",icon:"💡"},mono:{fa:"مینیمال طلایی",en:"Anniversary · مینیمال طلایی",icon:"⚪"},sepia:{fa:"دفتر خاطرات",en:"Anniversary · دفتر خاطرات",icon:"📜"},aurora:{fa:"شفق جشن",en:"Anniversary · شفق جشن",icon:"🌌"},synthwave:{fa:"شب ویژه",en:"Anniversary · شب ویژه",icon:"🥂"}};
const EVENT_THEME_DESC_anniversary = {classic:{fa:"فضای جام طلایی با جزئیات و افکت اختصاصی سالگرد",en:"A جام طلایی atmosphere with dedicated Anniversary details"},city:{fa:"فضای شهر جشن با جزئیات و افکت اختصاصی سالگرد",en:"A شهر جشن atmosphere with dedicated Anniversary details"},beach:{fa:"فضای موج شادی با جزئیات و افکت اختصاصی سالگرد",en:"A موج شادی atmosphere with dedicated Anniversary details"},forest:{fa:"فضای ستاره سالگرد با جزئیات و افکت اختصاصی سالگرد",en:"A ستاره سالگرد atmosphere with dedicated Anniversary details"},space:{fa:"فضای درخشش خاطره با جزئیات و افکت اختصاصی سالگرد",en:"A درخشش خاطره atmosphere with dedicated Anniversary details"},night:{fa:"فضای شب خاطره با جزئیات و افکت اختصاصی سالگرد",en:"A شب خاطره atmosphere with dedicated Anniversary details"},volcano:{fa:"فضای آتش‌بازی با جزئیات و افکت اختصاصی سالگرد",en:"A آتش‌بازی atmosphere with dedicated Anniversary details"},ocean:{fa:"فضای طلای ماندگار با جزئیات و افکت اختصاصی سالگرد",en:"A طلای ماندگار atmosphere with dedicated Anniversary details"},desert:{fa:"فضای نشان افتخار با جزئیات و افکت اختصاصی سالگرد",en:"A نشان افتخار atmosphere with dedicated Anniversary details"},magic:{fa:"فضای جادوی خاطره با جزئیات و افکت اختصاصی سالگرد",en:"A جادوی خاطره atmosphere with dedicated Anniversary details"},toon:{fa:"فضای نمایش سالگرد با جزئیات و افکت اختصاصی سالگرد",en:"A نمایش سالگرد atmosphere with dedicated Anniversary details"},cyberpunk:{fa:"فضای نورهای جشن با جزئیات و افکت اختصاصی سالگرد",en:"A نورهای جشن atmosphere with dedicated Anniversary details"},mono:{fa:"فضای مینیمال طلایی با جزئیات و افکت اختصاصی سالگرد",en:"A مینیمال طلایی atmosphere with dedicated Anniversary details"},sepia:{fa:"فضای دفتر خاطرات با جزئیات و افکت اختصاصی سالگرد",en:"A دفتر خاطرات atmosphere with dedicated Anniversary details"},aurora:{fa:"فضای شفق جشن با جزئیات و افکت اختصاصی سالگرد",en:"A شفق جشن atmosphere with dedicated Anniversary details"},synthwave:{fa:"فضای شب ویژه با جزئیات و افکت اختصاصی سالگرد",en:"A شب ویژه atmosphere with dedicated Anniversary details"}};
EVENT_THEME_LABELS.eidFitr = {classic:{fa:"هلال عید",en:"Eid al-Fitr · هلال عید",icon:"🌙"},city:{fa:"مسجد روشن",en:"Eid al-Fitr · مسجد روشن",icon:"🕌"},beach:{fa:"ستاره عید",en:"Eid al-Fitr · ستاره عید",icon:"⭐"},forest:{fa:"نخلستان",en:"Eid al-Fitr · نخلستان",icon:"🌴"},space:{fa:"نور مبارک",en:"Eid al-Fitr · نور مبارک",icon:"✨"},night:{fa:"فانوس عید",en:"Eid al-Fitr · فانوس عید",icon:"🕯️"},volcano:{fa:"چراغانی",en:"Eid al-Fitr · چراغانی",icon:"🏮"},ocean:{fa:"چشمه رحمت",en:"Eid al-Fitr · چشمه رحمت",icon:"💧"},desert:{fa:"صبح عید",en:"Eid al-Fitr · صبح عید",icon:"🌾"},magic:{fa:"دعای روشن",en:"Eid al-Fitr · دعای روشن",icon:"🔮"},toon:{fa:"دید و بازدید",en:"Eid al-Fitr · دید و بازدید",icon:"🎉"},cyberpunk:{fa:"سبز عید",en:"Eid al-Fitr · سبز عید",icon:"💚"},mono:{fa:"سپید عید",en:"Eid al-Fitr · سپید عید",icon:"⚪"},sepia:{fa:"نقش اسلامی",en:"Eid al-Fitr · نقش اسلامی",icon:"📜"},aurora:{fa:"آسمان عید",en:"Eid al-Fitr · آسمان عید",icon:"🌌"},synthwave:{fa:"جشن فطر",en:"Eid al-Fitr · جشن فطر",icon:"🎆"}};
const EVENT_THEME_DESC_eidFitr = {classic:{fa:"فضای هلال عید با جزئیات و افکت اختصاصی عید فطر",en:"A هلال عید atmosphere with dedicated Eid al-Fitr details"},city:{fa:"فضای مسجد روشن با جزئیات و افکت اختصاصی عید فطر",en:"A مسجد روشن atmosphere with dedicated Eid al-Fitr details"},beach:{fa:"فضای ستاره عید با جزئیات و افکت اختصاصی عید فطر",en:"A ستاره عید atmosphere with dedicated Eid al-Fitr details"},forest:{fa:"فضای نخلستان با جزئیات و افکت اختصاصی عید فطر",en:"A نخلستان atmosphere with dedicated Eid al-Fitr details"},space:{fa:"فضای نور مبارک با جزئیات و افکت اختصاصی عید فطر",en:"A نور مبارک atmosphere with dedicated Eid al-Fitr details"},night:{fa:"فضای فانوس عید با جزئیات و افکت اختصاصی عید فطر",en:"A فانوس عید atmosphere with dedicated Eid al-Fitr details"},volcano:{fa:"فضای چراغانی با جزئیات و افکت اختصاصی عید فطر",en:"A چراغانی atmosphere with dedicated Eid al-Fitr details"},ocean:{fa:"فضای چشمه رحمت با جزئیات و افکت اختصاصی عید فطر",en:"A چشمه رحمت atmosphere with dedicated Eid al-Fitr details"},desert:{fa:"فضای صبح عید با جزئیات و افکت اختصاصی عید فطر",en:"A صبح عید atmosphere with dedicated Eid al-Fitr details"},magic:{fa:"فضای دعای روشن با جزئیات و افکت اختصاصی عید فطر",en:"A دعای روشن atmosphere with dedicated Eid al-Fitr details"},toon:{fa:"فضای دید و بازدید با جزئیات و افکت اختصاصی عید فطر",en:"A دید و بازدید atmosphere with dedicated Eid al-Fitr details"},cyberpunk:{fa:"فضای سبز عید با جزئیات و افکت اختصاصی عید فطر",en:"A سبز عید atmosphere with dedicated Eid al-Fitr details"},mono:{fa:"فضای سپید عید با جزئیات و افکت اختصاصی عید فطر",en:"A سپید عید atmosphere with dedicated Eid al-Fitr details"},sepia:{fa:"فضای نقش اسلامی با جزئیات و افکت اختصاصی عید فطر",en:"A نقش اسلامی atmosphere with dedicated Eid al-Fitr details"},aurora:{fa:"فضای آسمان عید با جزئیات و افکت اختصاصی عید فطر",en:"A آسمان عید atmosphere with dedicated Eid al-Fitr details"},synthwave:{fa:"فضای جشن فطر با جزئیات و افکت اختصاصی عید فطر",en:"A جشن فطر atmosphere with dedicated Eid al-Fitr details"}};
EVENT_THEME_LABELS.eidAdha = {classic:{fa:"گوسفند عید",en:"Eid al-Adha · گوسفند عید",icon:"🐑"},city:{fa:"خانه کعبه",en:"Eid al-Adha · خانه کعبه",icon:"🕋"},beach:{fa:"هلال ذی‌حجه",en:"Eid al-Adha · هلال ذی‌حجه",icon:"🌙"},forest:{fa:"صحرای منا",en:"Eid al-Adha · صحرای منا",icon:"🏜️"},space:{fa:"ستاره ایمان",en:"Eid al-Adha · ستاره ایمان",icon:"⭐"},night:{fa:"مسجد عید",en:"Eid al-Adha · مسجد عید",icon:"🕌"},volcano:{fa:"طلوع قربان",en:"Eid al-Adha · طلوع قربان",icon:"☀️"},ocean:{fa:"کاروان حج",en:"Eid al-Adha · کاروان حج",icon:"🐪"},desert:{fa:"برکت قربانی",en:"Eid al-Adha · برکت قربانی",icon:"🌾"},magic:{fa:"نور ایمان",en:"Eid al-Adha · نور ایمان",icon:"✨"},toon:{fa:"جشن همدلی",en:"Eid al-Adha · جشن همدلی",icon:"🎉"},cyberpunk:{fa:"سبز عید",en:"Eid al-Adha · سبز عید",icon:"💚"},mono:{fa:"سفید احرام",en:"Eid al-Adha · سفید احرام",icon:"⚪"},sepia:{fa:"نقش سنت",en:"Eid al-Adha · نقش سنت",icon:"📜"},aurora:{fa:"آسمان مکه",en:"Eid al-Adha · آسمان مکه",icon:"🌌"},synthwave:{fa:"جشن قربان",en:"Eid al-Adha · جشن قربان",icon:"🎆"}};
const EVENT_THEME_DESC_eidAdha = {classic:{fa:"فضای گوسفند عید با جزئیات و افکت اختصاصی عید قربان",en:"A گوسفند عید atmosphere with dedicated Eid al-Adha details"},city:{fa:"فضای خانه کعبه با جزئیات و افکت اختصاصی عید قربان",en:"A خانه کعبه atmosphere with dedicated Eid al-Adha details"},beach:{fa:"فضای هلال ذی‌حجه با جزئیات و افکت اختصاصی عید قربان",en:"A هلال ذی‌حجه atmosphere with dedicated Eid al-Adha details"},forest:{fa:"فضای صحرای منا با جزئیات و افکت اختصاصی عید قربان",en:"A صحرای منا atmosphere with dedicated Eid al-Adha details"},space:{fa:"فضای ستاره ایمان با جزئیات و افکت اختصاصی عید قربان",en:"A ستاره ایمان atmosphere with dedicated Eid al-Adha details"},night:{fa:"فضای مسجد عید با جزئیات و افکت اختصاصی عید قربان",en:"A مسجد عید atmosphere with dedicated Eid al-Adha details"},volcano:{fa:"فضای طلوع قربان با جزئیات و افکت اختصاصی عید قربان",en:"A طلوع قربان atmosphere with dedicated Eid al-Adha details"},ocean:{fa:"فضای کاروان حج با جزئیات و افکت اختصاصی عید قربان",en:"A کاروان حج atmosphere with dedicated Eid al-Adha details"},desert:{fa:"فضای برکت قربانی با جزئیات و افکت اختصاصی عید قربان",en:"A برکت قربانی atmosphere with dedicated Eid al-Adha details"},magic:{fa:"فضای نور ایمان با جزئیات و افکت اختصاصی عید قربان",en:"A نور ایمان atmosphere with dedicated Eid al-Adha details"},toon:{fa:"فضای جشن همدلی با جزئیات و افکت اختصاصی عید قربان",en:"A جشن همدلی atmosphere with dedicated Eid al-Adha details"},cyberpunk:{fa:"فضای سبز عید با جزئیات و افکت اختصاصی عید قربان",en:"A سبز عید atmosphere with dedicated Eid al-Adha details"},mono:{fa:"فضای سفید احرام با جزئیات و افکت اختصاصی عید قربان",en:"A سفید احرام atmosphere with dedicated Eid al-Adha details"},sepia:{fa:"فضای نقش سنت با جزئیات و افکت اختصاصی عید قربان",en:"A نقش سنت atmosphere with dedicated Eid al-Adha details"},aurora:{fa:"فضای آسمان مکه با جزئیات و افکت اختصاصی عید قربان",en:"A آسمان مکه atmosphere with dedicated Eid al-Adha details"},synthwave:{fa:"فضای جشن قربان با جزئیات و افکت اختصاصی عید قربان",en:"A جشن قربان atmosphere with dedicated Eid al-Adha details"}};
EVENT_THEME_LABELS.valentine = {classic:{fa:"قلب‌های عاشق",en:"Valentine · قلب‌های عاشق",icon:"💕"},city:{fa:"شهر عشق",en:"Valentine · شهر عشق",icon:"🏙️"},beach:{fa:"رز سرخ",en:"Valentine · رز سرخ",icon:"🌹"},forest:{fa:"باغ رز",en:"Valentine · باغ رز",icon:"🌿"},space:{fa:"ستاره عشق",en:"Valentine · ستاره عشق",icon:"💫"},night:{fa:"شب رمانتیک",en:"Valentine · شب رمانتیک",icon:"🌙"},volcano:{fa:"شعله قلب",en:"Valentine · شعله قلب",icon:"❤️"},ocean:{fa:"موج احساس",en:"Valentine · موج احساس",icon:"🌊"},desert:{fa:"نامه عاشقانه",en:"Valentine · نامه عاشقانه",icon:"💌"},magic:{fa:"جادوی عشق",en:"Valentine · جادوی عشق",icon:"💖"},toon:{fa:"ماسک عشق",en:"Valentine · ماسک عشق",icon:"🎭"},cyberpunk:{fa:"نئون صورتی",en:"Valentine · نئون صورتی",icon:"💗"},mono:{fa:"قلب مینیمال",en:"Valentine · قلب مینیمال",icon:"⚪"},sepia:{fa:"روبان عشق",en:"Valentine · روبان عشق",icon:"🎀"},aurora:{fa:"شفق صورتی",en:"Valentine · شفق صورتی",icon:"🌌"},synthwave:{fa:"جشن عشق",en:"Valentine · جشن عشق",icon:"💘"}};
const EVENT_THEME_DESC_valentine = {classic:{fa:"فضای قلب‌های عاشق با جزئیات و افکت اختصاصی ولنتاین",en:"A قلب‌های عاشق atmosphere with dedicated Valentine details"},city:{fa:"فضای شهر عشق با جزئیات و افکت اختصاصی ولنتاین",en:"A شهر عشق atmosphere with dedicated Valentine details"},beach:{fa:"فضای رز سرخ با جزئیات و افکت اختصاصی ولنتاین",en:"A رز سرخ atmosphere with dedicated Valentine details"},forest:{fa:"فضای باغ رز با جزئیات و افکت اختصاصی ولنتاین",en:"A باغ رز atmosphere with dedicated Valentine details"},space:{fa:"فضای ستاره عشق با جزئیات و افکت اختصاصی ولنتاین",en:"A ستاره عشق atmosphere with dedicated Valentine details"},night:{fa:"فضای شب رمانتیک با جزئیات و افکت اختصاصی ولنتاین",en:"A شب رمانتیک atmosphere with dedicated Valentine details"},volcano:{fa:"فضای شعله قلب با جزئیات و افکت اختصاصی ولنتاین",en:"A شعله قلب atmosphere with dedicated Valentine details"},ocean:{fa:"فضای موج احساس با جزئیات و افکت اختصاصی ولنتاین",en:"A موج احساس atmosphere with dedicated Valentine details"},desert:{fa:"فضای نامه عاشقانه با جزئیات و افکت اختصاصی ولنتاین",en:"A نامه عاشقانه atmosphere with dedicated Valentine details"},magic:{fa:"فضای جادوی عشق با جزئیات و افکت اختصاصی ولنتاین",en:"A جادوی عشق atmosphere with dedicated Valentine details"},toon:{fa:"فضای ماسک عشق با جزئیات و افکت اختصاصی ولنتاین",en:"A ماسک عشق atmosphere with dedicated Valentine details"},cyberpunk:{fa:"فضای نئون صورتی با جزئیات و افکت اختصاصی ولنتاین",en:"A نئون صورتی atmosphere with dedicated Valentine details"},mono:{fa:"فضای قلب مینیمال با جزئیات و افکت اختصاصی ولنتاین",en:"A قلب مینیمال atmosphere with dedicated Valentine details"},sepia:{fa:"فضای روبان عشق با جزئیات و افکت اختصاصی ولنتاین",en:"A روبان عشق atmosphere with dedicated Valentine details"},aurora:{fa:"فضای شفق صورتی با جزئیات و افکت اختصاصی ولنتاین",en:"A شفق صورتی atmosphere with dedicated Valentine details"},synthwave:{fa:"فضای جشن عشق با جزئیات و افکت اختصاصی ولنتاین",en:"A جشن عشق atmosphere with dedicated Valentine details"}};
EVENT_THEME_LABELS.chineseNewYear = {classic:{fa:"پاکت سرخ",en:"Chinese New Year · پاکت سرخ",icon:"🧧"},city:{fa:"فانوس‌های شانگهای",en:"Chinese New Year · فانوس‌های شانگهای",icon:"🏮"},beach:{fa:"شکوفه هلو",en:"Chinese New Year · شکوفه هلو",icon:"🌸"},forest:{fa:"جنگل بامبو",en:"Chinese New Year · جنگل بامبو",icon:"🎋"},space:{fa:"اژدهای آسمانی",en:"Chinese New Year · اژدهای آسمانی",icon:"🐉"},night:{fa:"شب فانوس‌ها",en:"Chinese New Year · شب فانوس‌ها",icon:"🌙"},volcano:{fa:"آتش‌بازی سرخ",en:"Chinese New Year · آتش‌بازی سرخ",icon:"🎆"},ocean:{fa:"رودخانه زرین",en:"Chinese New Year · رودخانه زرین",icon:"🐟"},desert:{fa:"کاخ امپراتوری",en:"Chinese New Year · کاخ امپراتوری",icon:"🏯"},magic:{fa:"جادوی خوش‌یمنی",en:"Chinese New Year · جادوی خوش‌یمنی",icon:"✨"},toon:{fa:"بادبزن جشن",en:"Chinese New Year · بادبزن جشن",icon:"🪭"},cyberpunk:{fa:"نئون سرخ",en:"Chinese New Year · نئون سرخ",icon:"🔴"},mono:{fa:"جوهر شرقی",en:"Chinese New Year · جوهر شرقی",icon:"⚫"},sepia:{fa:"طومار کهن",en:"Chinese New Year · طومار کهن",icon:"📜"},aurora:{fa:"سپیده اژدها",en:"Chinese New Year · سپیده اژدها",icon:"🌅"},synthwave:{fa:"ریتم طبل‌ها",en:"Chinese New Year · ریتم طبل‌ها",icon:"🥁"}};
const EVENT_THEME_DESC_chineseNewYear = {classic:{fa:"فضای پاکت سرخ با جزئیات و افکت اختصاصی سال نوی چینی",en:"A پاکت سرخ atmosphere with dedicated Chinese New Year details"},city:{fa:"فضای فانوس‌های شانگهای با جزئیات و افکت اختصاصی سال نوی چینی",en:"A فانوس‌های شانگهای atmosphere with dedicated Chinese New Year details"},beach:{fa:"فضای شکوفه هلو با جزئیات و افکت اختصاصی سال نوی چینی",en:"A شکوفه هلو atmosphere with dedicated Chinese New Year details"},forest:{fa:"فضای جنگل بامبو با جزئیات و افکت اختصاصی سال نوی چینی",en:"A جنگل بامبو atmosphere with dedicated Chinese New Year details"},space:{fa:"فضای اژدهای آسمانی با جزئیات و افکت اختصاصی سال نوی چینی",en:"A اژدهای آسمانی atmosphere with dedicated Chinese New Year details"},night:{fa:"فضای شب فانوس‌ها با جزئیات و افکت اختصاصی سال نوی چینی",en:"A شب فانوس‌ها atmosphere with dedicated Chinese New Year details"},volcano:{fa:"فضای آتش‌بازی سرخ با جزئیات و افکت اختصاصی سال نوی چینی",en:"A آتش‌بازی سرخ atmosphere with dedicated Chinese New Year details"},ocean:{fa:"فضای رودخانه زرین با جزئیات و افکت اختصاصی سال نوی چینی",en:"A رودخانه زرین atmosphere with dedicated Chinese New Year details"},desert:{fa:"فضای کاخ امپراتوری با جزئیات و افکت اختصاصی سال نوی چینی",en:"A کاخ امپراتوری atmosphere with dedicated Chinese New Year details"},magic:{fa:"فضای جادوی خوش‌یمنی با جزئیات و افکت اختصاصی سال نوی چینی",en:"A جادوی خوش‌یمنی atmosphere with dedicated Chinese New Year details"},toon:{fa:"فضای بادبزن جشن با جزئیات و افکت اختصاصی سال نوی چینی",en:"A بادبزن جشن atmosphere with dedicated Chinese New Year details"},cyberpunk:{fa:"فضای نئون سرخ با جزئیات و افکت اختصاصی سال نوی چینی",en:"A نئون سرخ atmosphere with dedicated Chinese New Year details"},mono:{fa:"فضای جوهر شرقی با جزئیات و افکت اختصاصی سال نوی چینی",en:"A جوهر شرقی atmosphere with dedicated Chinese New Year details"},sepia:{fa:"فضای طومار کهن با جزئیات و افکت اختصاصی سال نوی چینی",en:"A طومار کهن atmosphere with dedicated Chinese New Year details"},aurora:{fa:"فضای سپیده اژدها با جزئیات و افکت اختصاصی سال نوی چینی",en:"A سپیده اژدها atmosphere with dedicated Chinese New Year details"},synthwave:{fa:"فضای ریتم طبل‌ها با جزئیات و افکت اختصاصی سال نوی چینی",en:"A ریتم طبل‌ها atmosphere with dedicated Chinese New Year details"}};
EVENT_THEME_LABELS.veniceCarnival = {classic:{fa:"نقاب مخملی",en:"Venice Carnival · نقاب مخملی",icon:"🎭"},city:{fa:"کانال‌های ونیز",en:"Venice Carnival · کانال‌های ونیز",icon:"🚤"},beach:{fa:"ماسک طلایی",en:"Venice Carnival · ماسک طلایی",icon:"🪶"},forest:{fa:"باغ بالماسکه",en:"Venice Carnival · باغ بالماسکه",icon:"🌹"},space:{fa:"ماه کارناوال",en:"Venice Carnival · ماه کارناوال",icon:"🌙"},night:{fa:"نیمه‌شب نقاب‌ها",en:"Venice Carnival · نیمه‌شب نقاب‌ها",icon:"🕯️"},volcano:{fa:"آتلیه آتشین",en:"Venice Carnival · آتلیه آتشین",icon:"🎆"},ocean:{fa:"لاجورد ونیزی",en:"Venice Carnival · لاجورد ونیزی",icon:"🦢"},desert:{fa:"قصر مرمرین",en:"Venice Carnival · قصر مرمرین",icon:"🏛️"},magic:{fa:"جادوی بالماسکه",en:"Venice Carnival · جادوی بالماسکه",icon:"✨"},toon:{fa:"نمایش عروسکی",en:"Venice Carnival · نمایش عروسکی",icon:"🎨"},cyberpunk:{fa:"نئون سن‌مارکو",en:"Venice Carnival · نئون سن‌مارکو",icon:"💜"},mono:{fa:"نقش تک‌رنگ",en:"Venice Carnival · نقش تک‌رنگ",icon:"⚫"},sepia:{fa:"کاغذ مرمری",en:"Venice Carnival · کاغذ مرمری",icon:"📜"},aurora:{fa:"شفق کانال‌ها",en:"Venice Carnival · شفق کانال‌ها",icon:"🌌"},synthwave:{fa:"رقص مخفی",en:"Venice Carnival · رقص مخفی",icon:"🎻"}};
const EVENT_THEME_DESC_veniceCarnival = {classic:{fa:"فضای نقاب مخملی با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A نقاب مخملی atmosphere with dedicated Venice Carnival details"},city:{fa:"فضای کانال‌های ونیز با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A کانال‌های ونیز atmosphere with dedicated Venice Carnival details"},beach:{fa:"فضای ماسک طلایی با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A ماسک طلایی atmosphere with dedicated Venice Carnival details"},forest:{fa:"فضای باغ بالماسکه با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A باغ بالماسکه atmosphere with dedicated Venice Carnival details"},space:{fa:"فضای ماه کارناوال با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A ماه کارناوال atmosphere with dedicated Venice Carnival details"},night:{fa:"فضای نیمه‌شب نقاب‌ها با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A نیمه‌شب نقاب‌ها atmosphere with dedicated Venice Carnival details"},volcano:{fa:"فضای آتلیه آتشین با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A آتلیه آتشین atmosphere with dedicated Venice Carnival details"},ocean:{fa:"فضای لاجورد ونیزی با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A لاجورد ونیزی atmosphere with dedicated Venice Carnival details"},desert:{fa:"فضای قصر مرمرین با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A قصر مرمرین atmosphere with dedicated Venice Carnival details"},magic:{fa:"فضای جادوی بالماسکه با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A جادوی بالماسکه atmosphere with dedicated Venice Carnival details"},toon:{fa:"فضای نمایش عروسکی با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A نمایش عروسکی atmosphere with dedicated Venice Carnival details"},cyberpunk:{fa:"فضای نئون سن‌مارکو با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A نئون سن‌مارکو atmosphere with dedicated Venice Carnival details"},mono:{fa:"فضای نقش تک‌رنگ با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A نقش تک‌رنگ atmosphere with dedicated Venice Carnival details"},sepia:{fa:"فضای کاغذ مرمری با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A کاغذ مرمری atmosphere with dedicated Venice Carnival details"},aurora:{fa:"فضای شفق کانال‌ها با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A شفق کانال‌ها atmosphere with dedicated Venice Carnival details"},synthwave:{fa:"فضای رقص مخفی با جزئیات و افکت اختصاصی کارناوال ونیز",en:"A رقص مخفی atmosphere with dedicated Venice Carnival details"}};
EVENT_THEME_LABELS.timkat = {classic:{fa:"آب مقدس",en:"Timkat · آب مقدس",icon:"💧"},city:{fa:"کلیسای جشن",en:"Timkat · کلیسای جشن",icon:"⛪"},beach:{fa:"کبوتر سپید",en:"Timkat · کبوتر سپید",icon:"🕊️"},forest:{fa:"شاخه زیتون",en:"Timkat · شاخه زیتون",icon:"🌿"},space:{fa:"ستاره اتیوپی",en:"Timkat · ستاره اتیوپی",icon:"⭐"},night:{fa:"شب شمع‌ها",en:"Timkat · شب شمع‌ها",icon:"🕯️"},volcano:{fa:"طلوع آتشین",en:"Timkat · طلوع آتشین",icon:"☀️"},ocean:{fa:"آب‌های نیل",en:"Timkat · آب‌های نیل",icon:"🌊"},desert:{fa:"ظرف آیینی",en:"Timkat · ظرف آیینی",icon:"🏺"},magic:{fa:"برکت روشن",en:"Timkat · برکت روشن",icon:"✨"},toon:{fa:"نقاشی جشن",en:"Timkat · نقاشی جشن",icon:"🎉"},cyberpunk:{fa:"درخشش آبی",en:"Timkat · درخشش آبی",icon:"💙"},mono:{fa:"سنگ‌نگاره",en:"Timkat · سنگ‌نگاره",icon:"⚪"},sepia:{fa:"پارچه سپید",en:"Timkat · پارچه سپید",icon:"📜"},aurora:{fa:"سپیده ارتفاعات",en:"Timkat · سپیده ارتفاعات",icon:"🌅"},synthwave:{fa:"ریتم طبل‌ها",en:"Timkat · ریتم طبل‌ها",icon:"🥁"}};
const EVENT_THEME_DESC_timkat = {classic:{fa:"فضای آب مقدس با جزئیات و افکت اختصاصی تیمکت",en:"A آب مقدس atmosphere with dedicated Timkat details"},city:{fa:"فضای کلیسای جشن با جزئیات و افکت اختصاصی تیمکت",en:"A کلیسای جشن atmosphere with dedicated Timkat details"},beach:{fa:"فضای کبوتر سپید با جزئیات و افکت اختصاصی تیمکت",en:"A کبوتر سپید atmosphere with dedicated Timkat details"},forest:{fa:"فضای شاخه زیتون با جزئیات و افکت اختصاصی تیمکت",en:"A شاخه زیتون atmosphere with dedicated Timkat details"},space:{fa:"فضای ستاره اتیوپی با جزئیات و افکت اختصاصی تیمکت",en:"A ستاره اتیوپی atmosphere with dedicated Timkat details"},night:{fa:"فضای شب شمع‌ها با جزئیات و افکت اختصاصی تیمکت",en:"A شب شمع‌ها atmosphere with dedicated Timkat details"},volcano:{fa:"فضای طلوع آتشین با جزئیات و افکت اختصاصی تیمکت",en:"A طلوع آتشین atmosphere with dedicated Timkat details"},ocean:{fa:"فضای آب‌های نیل با جزئیات و افکت اختصاصی تیمکت",en:"A آب‌های نیل atmosphere with dedicated Timkat details"},desert:{fa:"فضای ظرف آیینی با جزئیات و افکت اختصاصی تیمکت",en:"A ظرف آیینی atmosphere with dedicated Timkat details"},magic:{fa:"فضای برکت روشن با جزئیات و افکت اختصاصی تیمکت",en:"A برکت روشن atmosphere with dedicated Timkat details"},toon:{fa:"فضای نقاشی جشن با جزئیات و افکت اختصاصی تیمکت",en:"A نقاشی جشن atmosphere with dedicated Timkat details"},cyberpunk:{fa:"فضای درخشش آبی با جزئیات و افکت اختصاصی تیمکت",en:"A درخشش آبی atmosphere with dedicated Timkat details"},mono:{fa:"فضای سنگ‌نگاره با جزئیات و افکت اختصاصی تیمکت",en:"A سنگ‌نگاره atmosphere with dedicated Timkat details"},sepia:{fa:"فضای پارچه سپید با جزئیات و افکت اختصاصی تیمکت",en:"A پارچه سپید atmosphere with dedicated Timkat details"},aurora:{fa:"فضای سپیده ارتفاعات با جزئیات و افکت اختصاصی تیمکت",en:"A سپیده ارتفاعات atmosphere with dedicated Timkat details"},synthwave:{fa:"فضای ریتم طبل‌ها با جزئیات و افکت اختصاصی تیمکت",en:"A ریتم طبل‌ها atmosphere with dedicated Timkat details"}};
EVENT_THEME_LABELS.intiRaymi = {classic:{fa:"خورشید اینکا",en:"Inti Raymi · خورشید اینکا",icon:"☀️"},city:{fa:"شهر طلایی",en:"Inti Raymi · شهر طلایی",icon:"🏛️"},beach:{fa:"ساحل آفتاب",en:"Inti Raymi · ساحل آفتاب",icon:"🌻"},forest:{fa:"باغ آند",en:"Inti Raymi · باغ آند",icon:"🌿"},space:{fa:"کهکشان اینتی",en:"Inti Raymi · کهکشان اینتی",icon:"🌌"},night:{fa:"غروب امپراتوری",en:"Inti Raymi · غروب امپراتوری",icon:"🌄"},volcano:{fa:"آتش خورشید",en:"Inti Raymi · آتش خورشید",icon:"🔥"},ocean:{fa:"دریاچه مقدس",en:"Inti Raymi · دریاچه مقدس",icon:"🏞️"},desert:{fa:"طلای کوسکو",en:"Inti Raymi · طلای کوسکو",icon:"🦙"},magic:{fa:"جادوی آند",en:"Inti Raymi · جادوی آند",icon:"✨"},toon:{fa:"اسطوره‌های رنگی",en:"Inti Raymi · اسطوره‌های رنگی",icon:"🎭"},cyberpunk:{fa:"نئون خورشیدی",en:"Inti Raymi · نئون خورشیدی",icon:"💛"},mono:{fa:"سنگ آفتاب",en:"Inti Raymi · سنگ آفتاب",icon:"⚫"},sepia:{fa:"پارچه آلپاکا",en:"Inti Raymi · پارچه آلپاکا",icon:"🧶"},aurora:{fa:"سپیده کوهستان",en:"Inti Raymi · سپیده کوهستان",icon:"🌈"},synthwave:{fa:"رقص خورشید",en:"Inti Raymi · رقص خورشید",icon:"🥁"}};
const EVENT_THEME_DESC_intiRaymi = {classic:{fa:"فضای خورشید اینکا با جزئیات و افکت اختصاصی اینتی رایمی",en:"A خورشید اینکا atmosphere with dedicated Inti Raymi details"},city:{fa:"فضای شهر طلایی با جزئیات و افکت اختصاصی اینتی رایمی",en:"A شهر طلایی atmosphere with dedicated Inti Raymi details"},beach:{fa:"فضای ساحل آفتاب با جزئیات و افکت اختصاصی اینتی رایمی",en:"A ساحل آفتاب atmosphere with dedicated Inti Raymi details"},forest:{fa:"فضای باغ آند با جزئیات و افکت اختصاصی اینتی رایمی",en:"A باغ آند atmosphere with dedicated Inti Raymi details"},space:{fa:"فضای کهکشان اینتی با جزئیات و افکت اختصاصی اینتی رایمی",en:"A کهکشان اینتی atmosphere with dedicated Inti Raymi details"},night:{fa:"فضای غروب امپراتوری با جزئیات و افکت اختصاصی اینتی رایمی",en:"A غروب امپراتوری atmosphere with dedicated Inti Raymi details"},volcano:{fa:"فضای آتش خورشید با جزئیات و افکت اختصاصی اینتی رایمی",en:"A آتش خورشید atmosphere with dedicated Inti Raymi details"},ocean:{fa:"فضای دریاچه مقدس با جزئیات و افکت اختصاصی اینتی رایمی",en:"A دریاچه مقدس atmosphere with dedicated Inti Raymi details"},desert:{fa:"فضای طلای کوسکو با جزئیات و افکت اختصاصی اینتی رایمی",en:"A طلای کوسکو atmosphere with dedicated Inti Raymi details"},magic:{fa:"فضای جادوی آند با جزئیات و افکت اختصاصی اینتی رایمی",en:"A جادوی آند atmosphere with dedicated Inti Raymi details"},toon:{fa:"فضای اسطوره‌های رنگی با جزئیات و افکت اختصاصی اینتی رایمی",en:"A اسطوره‌های رنگی atmosphere with dedicated Inti Raymi details"},cyberpunk:{fa:"فضای نئون خورشیدی با جزئیات و افکت اختصاصی اینتی رایمی",en:"A نئون خورشیدی atmosphere with dedicated Inti Raymi details"},mono:{fa:"فضای سنگ آفتاب با جزئیات و افکت اختصاصی اینتی رایمی",en:"A سنگ آفتاب atmosphere with dedicated Inti Raymi details"},sepia:{fa:"فضای پارچه آلپاکا با جزئیات و افکت اختصاصی اینتی رایمی",en:"A پارچه آلپاکا atmosphere with dedicated Inti Raymi details"},aurora:{fa:"فضای سپیده کوهستان با جزئیات و افکت اختصاصی اینتی رایمی",en:"A سپیده کوهستان atmosphere with dedicated Inti Raymi details"},synthwave:{fa:"فضای رقص خورشید با جزئیات و افکت اختصاصی اینتی رایمی",en:"A رقص خورشید atmosphere with dedicated Inti Raymi details"}};
const EVENT_THEME_DESCRIPTIONS = {
nowruz:EVENT_THEME_DESC_nowruz,yalda:EVENT_THEME_DESC_yalda,christmas:EVENT_THEME_DESC_christmas,birthday:EVENT_THEME_DESC_birthday,anniversary:EVENT_THEME_DESC_anniversary,eidFitr:EVENT_THEME_DESC_eidFitr,eidAdha:EVENT_THEME_DESC_eidAdha,valentine:EVENT_THEME_DESC_valentine,chineseNewYear:EVENT_THEME_DESC_chineseNewYear,veniceCarnival:EVENT_THEME_DESC_veniceCarnival,timkat:EVENT_THEME_DESC_timkat,intiRaymi:EVENT_THEME_DESC_intiRaymi
};


// Curated bilingual identities and concise subtitles for all 16 themes in each new festival.
const FESTIVAL_THEME_COPY = {"chineseNewYear":{"names":[["پاکت سرخ","Red Envelope","🧧"],["فانوس شانگهای","Shanghai Lanterns","🏮"],["شکوفه هلو","Peach Blossoms","🌸"],["بیشه بامبو","Bamboo Grove","🎋"],["کوی زرین","Golden Koi","🐟"],["ابریشم امپراتوری","Imperial Silk","👑"],["آسمان ترقه‌ها","Firecracker Sky","🎆"],["رود اژدها","Dragon River","🐉"],["دروازه یشم","Jade Gateway","🏯"],["ماه چینی","Porcelain Moon","🌕"],["گردش دوازده جانور","Zodiac Parade","🐲"],["کاخ سرخ","Vermilion Palace","🏮"],["هنر کاغذبری","Paper Cut Art","✂️"],["سپیده ابریشم","Silk Dawn","🌅"],["ابرهای فرخنده","Auspicious Clouds","☁️"],["طبل بهار","Spring Drums","🥁"]],"desc":[["شادی پاکت‌های سرخ","Lucky red envelopes"],["درخشش فانوس‌ها","Glowing lanterns"],["عطر شکوفه‌های هلو","Fragrant peach blooms"],["سایه‌سار بامبو","Shaded bamboo grove"],["ماهی‌های خوش‌یمن","Fortunate golden koi"],["درخشش ابریشم سلطنتی","Imperial silk shimmer"],["آتش‌بازی سرخ و طلایی","Red and gold fireworks"],["افسانه اژدهای زرین","Golden dragon legend"],["دروازه‌های یشمی","Jade palace gates"],["نور ماه چینی","Porcelain moonlight"],["رژه نمادهای زودیاک","Lunar zodiac parade"],["شکوه کاخ سرخ","Vermilion palace glow"],["نقش‌های کاغذی ظریف","Delicate paper cutouts"],["طلوعی به رنگ ابریشم","Silken sunrise"],["ابرهای خوش‌یمنی","Auspicious cloud patterns"],["ضرب‌آهنگ جشن بهار","Spring festival rhythms"]]},"veniceCarnival":{"names":[["نقاب مخملی","Velvet Masquerade","🎭"],["کانال لاجوردی","Azure Canals","🚤"],["بالماسکه زرین","Gilded Bauta","🎭"],["باغ نیمه‌شب","Midnight Garden","🌹"],["اپرای ماه","Moonlit Opera","🌙"],["میدان شمع‌ها","Candlelit Piazza","🕯️"],["آتلیه آتشین","Gilded Atelier","🎨"],["قایق قوها","Swan Gondolas","🦢"],["قصر مرمر","Marble Palazzo","🏛️"],["جادوی بالماسکه","Masquerade Magic","✨"],["نمایش عروسکی","Puppet Theatre","🎪"],["نئون سن‌مارکو","San Marco Neon","💜"],["نقش سیاه‌وسفید","Monochrome Lace","⚫"],["کاغذ مرمری","Marbled Paper","📜"],["شفق کانال‌ها","Canal Aurora","🌌"],["رقص نقاب‌ها","Masked Waltz","💃"]],"desc":[["مخمل و پرهای فاخر","Velvet and fine feathers"],["بازتاب قصرها در آب","Palaces reflected on water"],["طلایی و بنفش اشرافی","Regal gold and violet"],["رزهای باغ بالماسکه","Masquerade garden roses"],["اپرای زیر نور ماه","Opera beneath moonlight"],["شمع‌های میدان سن‌مارکو","San Marco candlelight"],["رنگ‌های آتلیه هنرمند","Artist atelier colors"],["گوندولاهای سپید","Ivory swan gondolas"],["مرمر و معماری باشکوه","Grand marble architecture"],["افسون جشن نقاب‌ها","Enchanted masquerade"],["عروسک‌های کارناوالی","Carnival puppet stage"],["درخشش نئونی ونیز","Venetian neon glow"],["تور و سایه‌های تیره","Lace and dark shadows"],["بافت کاغذهای کهن","Antique marbled textures"],["نورهای رنگین کانال","Color over the canals"],["چرخش رقص بالماسکه","Masquerade dance"]]},"timkat":{"names":[["تابوت مقدس","Tabot Procession","⛪"],["چشمه برکت","Blessed Waters","💧"],["شَمّای سپید","White Shamma","🕊️"],["شاخه زیتون","Olive Branches","🌿"],["ستاره اتیوپی","Ethiopian Star","⭐"],["شب مشعل‌ها","Torchlit Night","🕯️"],["طلوع آبی","Blue Dawn","🌅"],["رود نیل آبی","Blue Nile","🌊"],["ظرف آیینی","Ceremonial Vessel","🏺"],["هاله برکت","Halo of Blessing","✨"],["سرودهای جشن","Festival Hymns","🎶"],["فیروزه مقدس","Sacred Turquoise","💠"],["سنگ‌نگاره اکسوم","Aksumite Stone","🪨"],["پارچه سپید","White Cotton","🧵"],["سپیده ارتفاعات","Highland Sunrise","⛰️"],["طبل‌های تیمکت","Timkat Drums","🥁"]],"desc":[["شکوه آیین تابوت","Sacred tabot procession"],["آب‌پاشی آیینی","Ritual water blessings"],["پارچه‌های سپید سنتی","Traditional white robes"],["شاخه‌های زیتون سبز","Fresh olive branches"],["ستاره‌های اتیوپی","Ethiopian star motifs"],["نور مشعل در شب","Torches in the night"],["سپیده آبی و روشن","Bright blue sunrise"],["درخشش آب رودخانه","Shimmering river water"],["ظروف آیینی باستانی","Ancient ceremonial vessels"],["هاله‌ای از نور","A radiant sacred halo"],["آوازهای نیایشی","Reverent festival hymns"],["سنگ‌های فیروزه‌ای","Sacred turquoise stones"],["نقش سنگی اکسوم","Aksumite stonework"],["بافت پنبه سپید","Soft white cotton"],["هوای پاک کوهستان","Clear highland air"],["ضرب طبل‌های آیینی","Ceremonial drumbeats"]]},"intiRaymi":{"names":[["قرص خورشید","Solar Disk","☀️"],["تختگاه ساپا","Sapa Inca Court","👑"],["طلای قوری‌کانچا","Qorikancha Gold","🏛️"],["پلکان آند","Andean Terraces","⛰️"],["آسمان آلپاکا","Andean Constellation","🦙"],["غروب امپراتوری","Inca Twilight","🌄"],["آتش خورشید","Sunfire Ritual","🔥"],["دریاچه مقدس","Sacred Lake","🏞️"],["بافت طلایی","Golden Weave","🧶"],["رازهای آند","Andean Mystique","✨"],["ماسک اینکا","Inca Sun Mask","🎭"],["نئون خورشیدی","Solar Neon","💛"],["سنگ آفتاب","Sunstone Relief","🪨"],["پارچه آلپاکا","Alpaca Textile","🧵"],["سپیده کوهستان","Mountain Dawn","🌈"],["رقص خورشید","Sun Dance","🥁"]],"desc":[["درخشش خورشید اینکا","Inca sun brilliance"],["شکوه دربار سلطنتی","Royal Inca court"],["طلای معبد خورشید","Temple gold glow"],["مزارع پلکانی آند","Andean mountain terraces"],["آسمان افسانه‌ای آند","Andean star legends"],["غروب سرخ کوهستان","Crimson mountain twilight"],["آیین آتش خورشید","Sacred sunfire ritual"],["آب‌های آرام مقدس","Still sacred waters"],["بافت‌های زرین سنتی","Traditional golden weaving"],["افسانه‌های کوهستان","Highland ancient legends"],["نقاب‌های خورشیدی","Radiant sun masks"],["درخشش زرد نئونی","Electric solar yellow"],["نقش سنگی خورشید","Carved sunstone patterns"],["پارچه‌های دست‌باف","Handwoven alpaca cloth"],["طلوع بر فراز آند","Sunrise above the Andes"],["رقص آیینی خورشید","Ritual dance of the sun"]]},
"roseFestival":{"names":[["دره رز","Valley of Roses","🌹"],["بازار گل","Rose Market","💐"],["کوهستان بهاری","Spring Mountains","🏔️"],["باغ رز صورتی","Pink Rose Garden","🌸"],["آسمان گلبرگ","Petal Sky","☁️"],["فانوس رز","Rose Lanterns","🏮"],["آتش رز سرخ","Crimson Rose Fire","🔥"],["دریاچه گل","Blossom Lake","💧"],["تپه‌های بلغار","Bulgarian Hills","🌄"],["جادوی عطر","Perfume Magic","✨"],["قصه گلبرگ","Petal Tale","📖"],["نئون رز","Neon Rose","💜"],["رز مینیمال","Minimal Rose","⚪"],["کاغذ رز","Rose Paper","📜"],["شفق گلدار","Bloom Aurora","🌌"],["ریتم جشنواره","Festival Beat","🥁"]],"desc":[["عطر دره رزهای کازانلاک","Scent of Kazanlak rose valleys"],["بازار شلوغ گل‌فروشان","Bustling rose market lanes"],["کوه‌های سبز بهاری بلغارستان","Green Balkan spring mountains"],["باغ‌های صورتی و قرمز","Pink and red rose gardens"],["آسمان پوشیده از گلبرگ","Sky drifting with petals"],["فانوس‌های گل‌دار شبانه","Flower lanterns at dusk"],["شعله‌های سرخ جشن","Crimson festival flames"],["انعکاس رز روی آب","Roses mirrored on water"],["تپه‌های معطر بلغار","Fragrant Bulgarian hills"],["جادوی عطر گل رز","Rose perfume magic"],["قصه‌های رنگارنگ گلبرگ","Colorful petal stories"],["درخشش نئونی رز","Neon rose glow"],["سادگی مینیمال رز","Minimal rose calm"],["نقش کاغذی گل رز","Rose paper patterns"],["شفق صورتی کوهستان","Pink mountain aurora"],["ضرب‌آهنگ جشن گل","Rose festival rhythm"]]},
"maslenitsa":{"names":[["پنکیک طلایی","Golden Blini","🥞"],["بازار زمستانی","Winter Fair","🏘️"],["آفتاب پایان زمستان","Winter-End Sun","☀️"],["جنگل برفی گرم","Warm Snow Forest","🌲"],["آسمان خورشیدی","Solar Sky","🌤️"],["شب شمع و پنکیک","Candle Blini Night","🕯️"],["آتش جشن","Festival Fire","🔥"],["رود یخ‌زده","Frozen River","🧊"],["دشت طلایی","Golden Steppe","🌾"],["جادوی خورشید","Sun Magic","✨"],["قصه زمستانی","Winter Tale","📖"],["نئون ماسلنیتسا","Maslenitsa Neon","🧡"],["برف مینیمال","Minimal Snow","⚪"],["کاغذ کهنه","Old Paper","📜"],["شفق زمستانی","Winter Aurora","🌌"],["ریتم دایره","Circle Dance","🥁"]],"desc":[["پنکیک‌های طلایی گرم","Warm golden blini stacks"],["بازار زمستانی پرشور","Lively winter fair streets"],["آفتاب گرم پایان سرما","Warm sun at winter's end"],["جنگل برفی با گرمای جشن","Snow forest with festival warmth"],["آسمان درخشان خورشیدی","Bright solar winter sky"],["شب شمع و پذیرایی","Candlelit blini night"],["آتش جشن پایان زمستان","End-of-winter bonfire"],["رودخانه یخ‌زده درخشان","Gleaming frozen river"],["دشت‌های طلایی روسی","Golden Russian steppes"],["جادوی خورشید زمستان","Winter sun magic"],["قصه‌های گرم زمستانی","Cozy winter folk tales"],["درخشش نئون جشن","Festival neon glow"],["برف مینیمال و آرام","Calm minimal snow"],["نقش‌های کهنه کاغذی","Aged paper patterns"],["شفق سرد شمالی","Cold northern aurora"],["رقص دایره‌ای سنتی","Traditional circle dance"]]},
"diaDeLosMuertos":{"names":[["کالاورا درخشان","Radiant Calavera","💀"],["خیابان محراب","Altar Street","🕯️"],["ماری‌گولد طلایی","Golden Marigold","🌼"],["باغ یادبود","Memorial Garden","🌺"],["آسمان ارواح","Spirit Sky","🌌"],["شب شمع‌ها","Candle Night","🕯️"],["آتش بنفش","Violet Flame","🔥"],["رود گل‌ها","River of Flowers","🌊"],["معبد رنگارنگ","Colorful Temple","🏛️"],["جادوی اجداد","Ancestor Magic","✨"],["قصه کالاورا","Calavera Tale","📖"],["نئون مردگان","Muertos Neon","💜"],["استخوان مینیمال","Minimal Bone","⚪"],["کاغذ پیکادو","Papel Picado","📜"],["شفق نارنجی","Orange Aurora","🧡"],["ریتم ماریاچی","Mariachi Rhythm","🎸"]],"desc":[["جمجمه‌های تزئینی درخشان","Glowing decorative skulls"],["خیابان‌های پر از محراب","Streets lined with ofrendas"],["گل‌های ماری‌گولد طلایی","Golden marigold carpets"],["باغ یادبود اجداد","Ancestor memorial gardens"],["آسمان پرستاره ارواح","Starry spirit sky"],["شب شمع‌های یادبود","Memorial candle night"],["شعله بنفش و نارنجی","Violet and orange flame"],["رود جاری گل‌ها","River flowing with flowers"],["معابد رنگارنگ مکزیکی","Colorful Mexican temples"],["جادوی پیوند با اجداد","Ancestor-bond magic"],["قصه‌های رنگارنگ کالاورا","Colorful calavera stories"],["درخشش نئون جشن مردگان","Muertos neon glow"],["سادگی استخوانی مینیمال","Minimal bone calm"],["پرچم‌های کاغذ پیکادو","Papel picado banners"],["شفق نارنجی و بنفش","Orange-violet aurora"],["ریتم گرم ماریاچی","Warm mariachi rhythm"]]},
"hanami":{"names":[["شکوفه گیلاس","Cherry Blossom","🌸"],["پارک توکیو","Tokyo Park","🏞️"],["فانوس کاغذی","Paper Lantern","🏮"],["بیشه ساکورا","Sakura Grove","🌳"],["آسمان صورتی","Pink Sky","☁️"],["شب هانامی","Hanami Night","🌙"],["آتشک‌های نرم","Soft Sparks","✨"],["رودخانه ساکورا","Sakura River","🌊"],["کوه فوجی دور","Distant Fuji","🗻"],["جادوی بهار","Spring Magic","🪄"],["قصه کاغذی","Paper Tale","📜"],["نئون ساکورا","Sakura Neon","💗"],["صورتی مینیمال","Minimal Pink","⚪"],["طومار کهن","Ancient Scroll","📜"],["شفق صورتی","Pink Aurora","🌅"],["ریتم ماتسوری","Matsuri Beat","🥁"]],"desc":[["باران نرم شکوفه‌های گیلاس","Soft rain of cherry petals"],["پارک‌های صورتی توکیو","Pink parks of Tokyo"],["فانوس‌های کاغذی گرم","Warm paper lanterns"],["بیشه‌های انبوه ساکورا","Dense sakura groves"],["آسمان ملایم صورتی","Soft pink spring sky"],["شب نشینی زیر شکوفه‌ها","Night picnic under blossoms"],["جرقه‌های نرم بهاری","Soft spring sparks"],["رودخانه پوشیده از گلبرگ","Petal-covered river"],["نمای دور کوه فوجی","Distant Mount Fuji view"],["جادوی کوتاه بهار ژاپن","Brief Japanese spring magic"],["قصه‌های کاغذی بهاری","Spring paper stories"],["درخشش نئون ساکورا","Sakura neon glow"],["صورتی مینیمال و آرام","Calm minimal pink"],["طومارهای کهن بهاری","Ancient spring scrolls"],["شفق صورتی سپیده‌دم","Pink dawn aurora"],["ضرب‌آهنگ جشن ماتسوری","Matsuri festival beat"]]}
};
const FESTIVAL_THEME_IDS = ["classic", "city", "beach", "forest", "space", "night", "volcano", "ocean", "desert", "magic", "toon", "cyberpunk", "mono", "sepia", "aurora", "synthwave"];
for (const [eventId, config] of Object.entries(FESTIVAL_THEME_COPY)) {
 const labels = {}, descriptions = {};
 config.names.forEach((entry, index) => {
  const themeId = FESTIVAL_THEME_IDS[index];
  labels[themeId] = {fa:entry[0], en:entry[1], icon:entry[2]};
  descriptions[themeId] = {fa:config.desc[index][0], en:config.desc[index][1]};
 });
 EVENT_THEME_LABELS[eventId] = labels;
 EVENT_THEME_DESCRIPTIONS[eventId] = descriptions;
}

const THEME_DESCS = {
    classic: {
        spring:{fa:'شکوفه‌های بهاری',en:'Spring blossoms'}, summer:{fa:'آفتاب گرم',en:'Warm sunshine'},
        autumn:{fa:'برگ‌های خزانی',en:'Falling leaves'}, winter:{fa:'دانه‌های برف',en:'Snowflakes'},
        christmas:{fa:'روح کریسمس',en:'Christmas spirit'}, nowruz:{fa:'بهار نوروزی',en:'Nowruz spring'},
        birthday:{fa:'جشن سازنده',en:"Developer's party"}, anniversary:{fa:'جشن سالگرد',en:'Anniversary joy'},
        eidFitr:{fa:'عیدانه سبز',en:'Eid green'}, eidAdha:{fa:'عیدانه طلایی',en:'Eid gold'},
        yalda:{fa:'انار و هندوانه',en:'Pomegranate & melon'}, valentine:{fa:'قلب‌های عاشق',en:'Loving hearts'}, dry:{fa:'آسمان صاف و خشک',en:'Clear dry sky'}, wet:{fa:'باران و سبزی',en:'Rain and greenery'},
        dry:{fa:'خشک کلاسیک',en:'Classic Dry',icon:'🌵'},
        wet:{fa:'بارانی کلاسیک',en:'Classic Wet',icon:'🌴'}
    },
    city: {
        spring:{fa:'خیابان‌های شکوفا',en:'Blooming streets'}, summer:{fa:'شهر آفتابی',en:'Sunny city'},
        autumn:{fa:'پاییز شهری',en:'Urban autumn'}, winter:{fa:'شهر برفی',en:'Snowy city'},
        christmas:{fa:'شهر کریسمس',en:'Christmas city'}, nowruz:{fa:'شهر عیدانه',en:'Nowruz city'},
        birthday:{fa:'جشن شهری سازنده',en:"Developer's city party"}, anniversary:{fa:'شهر سالگرد',en:'Anniversary city'},
        eidFitr:{fa:'شهر عیدانه',en:'Festive city'}, eidAdha:{fa:'شهر قربان',en:'Adha city'},
        yalda:{fa:'شهر اناری',en:'Pomegranate city'}, valentine:{fa:'شهر عاشقان',en:'City of love'}, dry:{fa:'خیابان‌های خشک شهری',en:'Dry urban streets'}, wet:{fa:'شهر بارانی و خیس',en:'Rainy wet city'},
        dry:{fa:'شهر خشک',en:'Dry City',icon:'🏜️'},
        wet:{fa:'شهر بارانی',en:'Rainy City',icon:'🌃'}
    },
    beach: {
        spring:{fa:'ساحل آرام',en:'Calm shore'}, summer:{fa:'ساحل آفتابی',en:'Sunny beach'},
        autumn:{fa:'ساحل غروب',en:'Sunset shore'}, winter:{fa:'ساحل یخی',en:'Icy shore'},
        christmas:{fa:'ساحل کریسمس',en:'Christmas shore'}, nowruz:{fa:'ساحل بهاری',en:'Spring shore'},
        birthday:{fa:'جشن ساحلی سازنده',en:"Developer's shore party"}, anniversary:{fa:'ساحل سالگرد',en:'Anniversary shore'},
        eidFitr:{fa:'ساحل عیدانه',en:'Festive shore'}, eidAdha:{fa:'ساحل قربان',en:'Adha shore'},
        yalda:{fa:'ساحل اناری',en:'Pomegranate shore'}, valentine:{fa:'ساحل عاشقان',en:'Lovers shore'}, dry:{fa:'ساحل آفتابی و خشک',en:'Sunny dry beach'}, wet:{fa:'ساحل طوفانی',en:'Stormy beach'},
        dry:{fa:'ساحل خشک',en:'Dry Shore',icon:'🏖️'},
        wet:{fa:'ساحل طوفانی',en:'Stormy Shore',icon:'🌊'}
    },
    forest: {
        spring:{fa:'جنگل شکوفا',en:'Blooming forest'}, summer:{fa:'جنگل سبز',en:'Green forest'},
        autumn:{fa:'جنگل خزانی',en:'Autumn forest'}, winter:{fa:'جنگل برفی',en:'Snowy forest'},
        christmas:{fa:'جنگل کریسمس',en:'Christmas forest'}, nowruz:{fa:'جنگل بهاری',en:'Spring forest'},
        birthday:{fa:'جشن جنگلی سازنده',en:"Developer's forest party"}, anniversary:{fa:'جنگل سالگرد',en:'Anniversary forest'},
        eidFitr:{fa:'جنگل عیدانه',en:'Festive forest'}, eidAdha:{fa:'جنگل قربان',en:'Adha forest'},
        yalda:{fa:'جنگل اناری',en:'Pomegranate forest'}, valentine:{fa:'جنگل عاشقان',en:'Lovers forest'}, dry:{fa:'جنگل خشک و خزان‌زده',en:'Dry autumn forest'}, wet:{fa:'جنگل بارانی سرسبز',en:'Lush rainforest'},
        dry:{fa:'جنگل خشک',en:'Dry Forest',icon:'🍂'},
        wet:{fa:'جنگل بارانی',en:'Rainforest',icon:'🌳'}
    },
    space: {
        spring:{fa:'کهکشان شکوفا',en:'Blooming galaxy'}, summer:{fa:'کهکشان درخشان',en:'Bright galaxy'},
        autumn:{fa:'کهکشان خزانی',en:'Autumn galaxy'}, winter:{fa:'کهکشان یخی',en:'Frozen galaxy'},
        christmas:{fa:'کهکشان کریسمس',en:'Christmas galaxy'}, nowruz:{fa:'کهکشان نوروزی',en:'Nowruz galaxy'},
        birthday:{fa:'جشن کیهانی سازنده',en:"Developer's cosmic party"}, anniversary:{fa:'کهکشان سالگرد',en:'Anniversary galaxy'},
        eidFitr:{fa:'کهکشان عیدانه',en:'Festive galaxy'}, eidAdha:{fa:'کهکشان قربان',en:'Adha galaxy'},
        yalda:{fa:'کهکشان اناری',en:'Pomegranate galaxy'}, valentine:{fa:'کهکشان عاشقان',en:'Lovers galaxy'}, dry:{fa:'کهکشان خشک و غباری',en:'Dusty arid galaxy'}, wet:{fa:'کهکشان ابری و مرطوب',en:'Cloudy wet galaxy'},
        dry:{fa:'کهکشان خشک',en:'Arid Galaxy',icon:'☄️'},
        wet:{fa:'کهکشان ابری',en:'Cloudy Galaxy',icon:'🌌'}
    },
    night: {
        spring:{fa:'شب شکوفا',en:'Blooming night'}, summer:{fa:'شب گرم',en:'Warm night'},
        autumn:{fa:'شب خزانی',en:'Autumn night'}, winter:{fa:'شب برفی',en:'Snowy night'},
        christmas:{fa:'شب کریسمس',en:'Christmas night'}, nowruz:{fa:'شب نوروزی',en:'Nowruz night'},
        birthday:{fa:'شب جشن سازنده',en:"Developer's party night"}, anniversary:{fa:'شب سالگرد',en:'Anniversary night'},
        eidFitr:{fa:'شب عیدانه',en:'Festive night'}, eidAdha:{fa:'شب قربان',en:'Adha night'},
        yalda:{fa:'شب انار',en:'Pomegranate night'}, valentine:{fa:'شب عاشقان',en:'Lovers night'}, dry:{fa:'شب خشک و پرستاره',en:'Dry starry night'}, wet:{fa:'شب بارانی و مرطوب',en:'Rainy wet night'},
        dry:{fa:'شب خشک',en:'Dry Night',icon:'🌙'},
        wet:{fa:'شب بارانی',en:'Rainy Night',icon:'🌧️'}
    },
    volcano: {
        spring:{fa:'آتشفشان شکوفا',en:'Blooming volcano'}, summer:{fa:'آتشفشان سوزان',en:'Burning volcano'},
        autumn:{fa:'آتشفشان خزانی',en:'Autumn volcano'}, winter:{fa:'آتشفشان یخی',en:'Frozen volcano'},
        christmas:{fa:'آتشفشان کریسمس',en:'Christmas volcano'}, nowruz:{fa:'آتشفشان نوروزی',en:'Nowruz volcano'},
        birthday:{fa:'جشن آتشین سازنده',en:"Developer's ember party"}, anniversary:{fa:'آتشفشان سالگرد',en:'Anniversary volcano'},
        eidFitr:{fa:'آتشفشان عیدانه',en:'Festive volcano'}, eidAdha:{fa:'آتشفشان قربان',en:'Adha volcano'},
        yalda:{fa:'آتشفشان اناری',en:'Pomegranate volcano'}, valentine:{fa:'آتشفشان عاشقان',en:'Lovers volcano'}, dry:{fa:'آتشفشان خشک و داغ',en:'Hot dry volcano'}, wet:{fa:'آتشفشان پس از باران',en:'Post-rain volcano'},
        dry:{fa:'آتشفشان خشک',en:'Dry Volcano',icon:'🌋'},
        wet:{fa:'آتشفشان بارانی',en:'Wet Volcano',icon:'♨️'}
    },
    ocean: {
        spring:{fa:'موج بهاری',en:'Spring waves'}, summer:{fa:'موج تابستانی',en:'Summer waves'},
        autumn:{fa:'موج خزانی',en:'Autumn waves'}, winter:{fa:'موج یخی',en:'Icy waves'},
        christmas:{fa:'موج کریسمس',en:'Christmas waves'}, nowruz:{fa:'موج نوروزی',en:'Nowruz waves'},
        birthday:{fa:'جشن اقیانوسی سازنده',en:"Developer's ocean party"}, anniversary:{fa:'موج سالگرد',en:'Anniversary waves'},
        eidFitr:{fa:'موج عیدانه',en:'Festive waves'}, eidAdha:{fa:'موج قربان',en:'Adha waves'},
        yalda:{fa:'موج اناری',en:'Pomegranate waves'}, valentine:{fa:'موج عاشقان',en:'Lovers waves'}, dry:{fa:'اقیانوس آرام و خشک',en:'Calm dry ocean'}, wet:{fa:'اقیانوس طوفانی',en:'Stormy ocean'},
        dry:{fa:'اقیانوس آرام',en:'Calm Ocean',icon:'🐚'},
        wet:{fa:'اقیانوس طوفانی',en:'Storm Ocean',icon:'🌊'}
    },
    desert: {
        spring:{fa:'صحرای شکوفا',en:'Blooming desert'}, summer:{fa:'صحرای سوزان',en:'Burning desert'},
        autumn:{fa:'صحرای خزانی',en:'Autumn desert'}, winter:{fa:'صحرای یخی',en:'Frozen desert'},
        christmas:{fa:'صحرای کریسمس',en:'Christmas desert'}, nowruz:{fa:'صحرای نوروزی',en:'Nowruz desert'},
        birthday:{fa:'جشن کویری سازنده',en:"Developer's desert party"}, anniversary:{fa:'صحرای سالگرد',en:'Anniversary desert'},
        eidFitr:{fa:'صحرای عیدانه',en:'Festive desert'}, eidAdha:{fa:'صحرای قربان',en:'Adha desert'},
        yalda:{fa:'صحرای اناری',en:'Pomegranate desert'}, valentine:{fa:'صحرای عاشقان',en:'Lovers desert'}, dry:{fa:'صحرای طلایی و داغ',en:'Golden hot desert'}, wet:{fa:'صحرا بعد از باران',en:'Desert after rain'},
        dry:{fa:'صحرای طلایی',en:'Golden Desert',icon:'🏜️'},
        wet:{fa:'صحرای پس از باران',en:'After-Rain Desert',icon:'🌵'}
    },
    magic: {
        spring:{fa:'جادوی شکوفا',en:'Blooming magic'}, summer:{fa:'جادوی درخشان',en:'Bright magic'},
        autumn:{fa:'جادوی خزانی',en:'Autumn magic'}, winter:{fa:'جادوی یخی',en:'Frozen magic'},
        christmas:{fa:'جادوی کریسمس',en:'Christmas magic'}, nowruz:{fa:'جادوی نوروزی',en:'Nowruz magic'},
        birthday:{fa:'جشن جادویی سازنده',en:"Developer's magic party"}, anniversary:{fa:'جادوی سالگرد',en:'Anniversary magic'},
        eidFitr:{fa:'جادوی عیدانه',en:'Festive magic'}, eidAdha:{fa:'جادوی قربان',en:'Adha magic'},
        yalda:{fa:'جادوی انار',en:'Pomegranate magic'}, valentine:{fa:'جادوی عشق',en:'Love magic'}, dry:{fa:'جادوی خشک و طلایی',en:'Golden dry magic'}, wet:{fa:'جادوی بارانی و مرموز',en:'Mysterious rain magic'},
        dry:{fa:'جادوی خشک',en:'Dry Magic',icon:'✨'},
        wet:{fa:'جادوی بارانی',en:'Rain Magic',icon:'🔮'}
    },
    toon: {
        spring:{fa:'بهار کارتونی',en:'Toon spring'}, summer:{fa:'تابستان کارتونی',en:'Toon summer'},
        autumn:{fa:'پاییز کارتونی',en:'Toon autumn'}, winter:{fa:'زمستان کارتونی',en:'Toon winter'},
        christmas:{fa:'کریسمس کارتونی',en:'Toon Christmas'}, nowruz:{fa:'نوروز کارتونی',en:'Toon Nowruz'},
        birthday:{fa:'جشن کارتونی سازنده',en:"Developer's toon party"}, anniversary:{fa:'سالگرد کارتونی',en:'Toon anniversary'},
        eidFitr:{fa:'کارتونی عیدانه',en:'Festive toon'}, eidAdha:{fa:'کارتونی قربان',en:'Adha toon'},
        yalda:{fa:'انار کارتونی',en:'Toon pomegranate'}, valentine:{fa:'عشق کارتونی',en:'Toon love'}, dry:{fa:'دنیای کارتونی خشک',en:'Toon dry world'}, wet:{fa:'دنیای کارتونی بارانی',en:'Toon rainy world'},
        dry:{fa:'کارتونی خشک',en:'Toon Dry',icon:'🎨'},
        wet:{fa:'کارتونی بارانی',en:'Toon Wet',icon:'🎪'}
    },
    cyberpunk: {
        spring:{fa:'نئون بهاری',en:'Neon spring'}, summer:{fa:'نئون تابستانی',en:'Neon summer'},
        autumn:{fa:'نئون خزانی',en:'Neon autumn'}, winter:{fa:'نئون یخی',en:'Neon winter'},
        christmas:{fa:'نئون کریسمس',en:'Neon Christmas'}, nowruz:{fa:'نئون نوروزی',en:'Neon Nowruz'},
        birthday:{fa:'جشن نئونی سازنده',en:"Developer's neon party"}, anniversary:{fa:'نئون سالگرد',en:'Neon anniversary'},
        eidFitr:{fa:'نئون عیدانه',en:'Festive neon'}, eidAdha:{fa:'نئون قربان',en:'Adha neon'},
        yalda:{fa:'انار نئونی',en:'Neon pomegranate'}, valentine:{fa:'عشق نئونی',en:'Neon love'}, dry:{fa:'نئون خشک و داغ',en:'Hot dry neon'}, wet:{fa:'نئون بارانی و خیس',en:'Wet neon rain'},
        dry:{fa:'سایبر خشک',en:'Cyber Dry',icon:'💜'},
        wet:{fa:'سایبر بارانی',en:'Cyber Rain',icon:'💙'}
    },
    mono: {
        spring:{fa:'سیاه و سفید',en:'Black & White'}, summer:{fa:'سیاه و سفید',en:'Black & White'},
        autumn:{fa:'سیاه و سفید',en:'Black & White'}, winter:{fa:'سیاه و سفید',en:'Black & White'},
        christmas:{fa:'سیاه و سفید',en:'Black & White'}, nowruz:{fa:'سیاه و سفید',en:'Black & White'},
        birthday:{fa:'سیاه و سفید',en:'Black & White'}, anniversary:{fa:'سیاه و سفید',en:'Black & White'},
        eidFitr:{fa:'سیاه و سفید',en:'Black & White'}, eidAdha:{fa:'سیاه و سفید',en:'Black & White'},
        yalda:{fa:'سیاه و سفید',en:'Black & White'}, valentine:{fa:'سیاه و سفید',en:'Black & White'}, dry:{fa:'سیاه‌وسفید خشک',en:'Dry black & white'}, wet:{fa:'سیاه‌وسفید بارانی',en:'Wet black & white'},
        dry:{fa:'تک‌رنگ خشک',en:'Mono Dry',icon:'⚫'},
        wet:{fa:'تک‌رنگ بارانی',en:'Mono Wet',icon:'⚪'}
    },
    sepia: {
        spring:{fa:'ملایم برای چشم',en:'Soft for eyes'}, summer:{fa:'ملایم برای چشم',en:'Soft for eyes'},
        autumn:{fa:'ملایم برای چشم',en:'Soft for eyes'}, winter:{fa:'ملایم برای چشم',en:'Soft for eyes'},
        christmas:{fa:'ملایم برای چشم',en:'Soft for eyes'}, nowruz:{fa:'ملایم برای چشم',en:'Soft for eyes'},
        birthday:{fa:'ملایم برای چشم',en:'Soft for eyes'}, anniversary:{fa:'ملایم برای چشم',en:'Soft for eyes'},
        eidFitr:{fa:'ملایم برای چشم',en:'Soft for eyes'}, eidAdha:{fa:'ملایم برای چشم',en:'Soft for eyes'},
        yalda:{fa:'ملایم برای چشم',en:'Soft for eyes'}, valentine:{fa:'ملایم برای چشم',en:'Soft for eyes'}, dry:{fa:'کاغذی خشک و ملایم',en:'Soft dry paper'}, wet:{fa:'کاغذی بارانی',en:'Rainy paper tone'},
        dry:{fa:'کاغذی خشک',en:'Sepia Dry',icon:'📜'},
        wet:{fa:'کاغذی بارانی',en:'Sepia Wet',icon:'📰'}
    },
    aurora: {
        spring:{fa:'شفق روی شکوفه‌ها',en:'Aurora over blossoms'}, summer:{fa:'شفق تابستانی',en:'Summer aurora'},
        autumn:{fa:'شفق پاییزی',en:'Autumn aurora'}, winter:{fa:'شفق زمستانی',en:'Winter aurora'},
        christmas:{fa:'شفق کریسمس',en:'Christmas aurora'}, nowruz:{fa:'شفق نوروزی',en:'Nowruz aurora'},
        birthday:{fa:'شفق جشن سازنده',en:"Developer's aurora party"}, anniversary:{fa:'شفق سالگرد',en:'Anniversary aurora'},
        eidFitr:{fa:'شفق عیدانه',en:'Festive aurora'}, eidAdha:{fa:'شفق قربان',en:'Adha aurora'},
        yalda:{fa:'شفق شب یلدا',en:'Yalda aurora'}, valentine:{fa:'شفق عشق',en:'Aurora of love'}, dry:{fa:'شفق خشک شمالی',en:'Dry northern lights'}, wet:{fa:'شفق بارانی',en:'Rainy aurora'},
        dry:{fa:'شفق خشک',en:'Dry Aurora',icon:'🌌'},
        wet:{fa:'شفق بارانی',en:'Wet Aurora',icon:'🌠'}
    },
    synthwave: {
        spring:{fa:'نئون بهاری ۸۰s',en:'80s neon spring'}, summer:{fa:'تابستان نئونی',en:'Neon summer'},
        autumn:{fa:'پاییز سینتی',en:'Synth autumn'}, winter:{fa:'زمستان سینتی',en:'Synth winter'},
        christmas:{fa:'کریسمس رترو',en:'Retro Christmas'}, nowruz:{fa:'نوروز نئونی',en:'Neon Nowruz'},
        birthday:{fa:'جشن رترو سازنده',en:"Developer's retro party"}, anniversary:{fa:'سالگرد رترو',en:'Retro anniversary'},
        eidFitr:{fa:'عید نئونی',en:'Neon Eid'}, eidAdha:{fa:'قربان رترو',en:'Retro Adha'},
        yalda:{fa:'یلدای نئونی',en:'Neon Yalda'}, valentine:{fa:'ولنتاین رترو',en:'Retro Valentine'}, dry:{fa:'رترو خشک ۸۰s',en:'Dry 80s retro'}, wet:{fa:'رترو بارانی',en:'Rainy synthwave'},
        dry:{fa:'سینت خشک',en:'Synth Dry',icon:'🌆'},
        wet:{fa:'سینت بارانی',en:'Synth Rain',icon:'🌇'}
    }
};

const FOX_SKINS = [
    { id:'classic',  name:'Classic Fox',  nameFa:'روباه کلاسیک',     color:'#f97316', price:0,          rarity:'common',    trailColor:'rgba(249,115,22,0.3)',  glowColor:'#f97316', eyeColor:'#1a1a2a', desc:'🔥 Orange trail' },
    { id:'ember',    name:'Ember Fox',    nameFa:'روباه آتشین',      color:'#ff5722', price:100000,     rarity:'uncommon',  trailColor:'rgba(255,87,34,0.3)',   glowColor:'#ff8a50', eyeColor:'#ffe0b2', desc:'💥 Fire sparks' },
    { id:'lava',     name:'Lava Fox',     nameFa:'روباه گدازه',      color:'#b91c1c', price:150000,     rarity:'uncommon',  trailColor:'rgba(185,28,28,0.3)',   glowColor:'#dc2626', eyeColor:'#fbbf24', desc:'🌋 Lava flow' },
    { id:'frost',    name:'Frost Fox',    nameFa:'روباه یخی',        color:'#3b82f6', price:200000,     rarity:'uncommon',  trailColor:'rgba(59,130,246,0.3)',  glowColor:'#93c5fd', eyeColor:'#ffffff', desc:'❄️ Ice trail' },
    { id:'mint',     name:'Mint Fox',     nameFa:'روباه نعنایی',     color:'#2dd4bf', price:300000,     rarity:'uncommon',  trailColor:'rgba(45,212,191,0.3)',  glowColor:'#5eead4', eyeColor:'#134e4a', desc:'🌿 Mint fresh' },
    { id:'shadow',   name:'Shadow Fox',   nameFa:'روباه شب',         color:'#7c3aed', price:400000,     rarity:'rare',      trailColor:'rgba(124,58,237,0.3)',  glowColor:'#4ade80', eyeColor:'#4ade80', desc:'🌑 Purple shadow' },
    { id:'vampire',  name:'Vampire Fox',  nameFa:'روباه خون‌آشام',   color:'#7f1d1d', price:600000,     rarity:'rare',      trailColor:'rgba(127,29,29,0.3)',   glowColor:'#dc2626', eyeColor:'#ef4444', desc:'🧛 Blood moon' },
    { id:'golden',   name:'Golden Fox',   nameFa:'روباه طلایی',      color:'#fbbf24', price:700000,     rarity:'rare',      trailColor:'rgba(251,191,36,0.3)',  glowColor:'#fcd34d', eyeColor:'#78350f', desc:'✨ Gold trail' },
    { id:'eid',      name:'Eid Fox',      nameFa:'روباه عید',        color:'#16a34a', price:900000,     rarity:'rare',      trailColor:'rgba(22,163,74,0.3)',   glowColor:'#4ade80', eyeColor:'#ffd700', desc:'🌙 Eid special' },
    { id:'neon',     name:'Neon Fox',     nameFa:'روباه نئونی',      color:'#ec4899', price:1000000,    rarity:'epic',      trailColor:'rgba(236,72,153,0.3)',  glowColor:'#f472b6', eyeColor:'#3b82f6', desc:'💜 Neon trail' },
    { id:'ice',      name:'Ice Fox',      nameFa:'روباه یخی',        color:'#0891b2', price:1400000,    rarity:'epic',      trailColor:'rgba(8,145,178,0.3)',   glowColor:'#22d3ee', eyeColor:'#cffafe', desc:'🧊 Frozen ice' },
    { id:'crystal',  name:'Crystal Fox',  nameFa:'روباه کریستالی',   color:'#a855f7', price:1600000,    rarity:'epic',      trailColor:'rgba(168,85,247,0.3)',  glowColor:'#c084fc', eyeColor:'#e9d5ff', desc:'💎 Crystal trail' },
    { id:'sakura',   name:'Sakura Fox',   nameFa:'روباه ساکورا',     color:'#f472b6', price:2200000,    rarity:'epic',      trailColor:'rgba(244,114,182,0.3)', glowColor:'#fbcfe8', eyeColor:'#831843', desc:'🌸 Cherry blossom' },
    { id:'galaxy',   name:'Galaxy Fox',   nameFa:'روباه کهکشانی',    color:'#312e81', price:3000000,    rarity:'legendary', trailColor:'rgba(49,46,129,0.3)',   glowColor:'#818cf8', eyeColor:'#c7d2fe', desc:'🌌 Galaxy trail' },
    { id:'dragon',   name:'Dragon Fox',   nameFa:'روباه اژدها',      color:'#065f46', price:4000000,    rarity:'legendary', trailColor:'rgba(6,95,70,0.3)',     glowColor:'#10b981', eyeColor:'#fbbf24', desc:'🐉 Dragon fire' },
    { id:'rainbow',  name:'Rainbow Fox',  nameFa:'روباه رنگین‌کمان', color:'rainbow', price:5000000,    rarity:'legendary', trailColor:'rgba(255,255,255,0.2)', glowColor:null,      eyeColor:'#ffffff', desc:'🌈 Rainbow trail' },
    { id:'phantom',  name:'Phantom Fox',  nameFa:'روباه فانتوم',     color:'#6d28d9', price:6500000,    rarity:'legendary', trailColor:'rgba(109,40,217,0.3)',  glowColor:'#a78bfa', eyeColor:'#c4b5fd', desc:'👻 Ghost trail' },
    { id:'phoenix',  name:'Phoenix Fox',  nameFa:'روباه ققنوس',      color:'#ea580c', price:10000000,   rarity:'mythic',    trailColor:'rgba(234,88,12,0.3)',   glowColor:'#fb923c', eyeColor:'#fcd34d', desc:'🔥 Phoenix trail' },
    { id:'inferno',  name:'Inferno Fox',  nameFa:'روباه جهنمی',      color:'#450a0a', price:12000000,   rarity:'mythic',    trailColor:'rgba(69,10,10,0.3)',    glowColor:'#ef4444', eyeColor:'#fbbf24', desc:'🔥 Hell fire' },
    { id:'celestial',name:'Celestial Fox',nameFa:'روباه آسمانی',     color:'#fde68a', price:25000000,   rarity:'mythic',    trailColor:'rgba(253,230,138,0.3)', glowColor:'#fef3c7', eyeColor:'#92400e', desc:'⭐ Holy light' }
];

let seasonalParticles = [];
let _nowSeconds = 0;

const SEASONAL_EFFECTS = {
    spring: [
        { enabled:true, maxCount:14, color:'#ffb8d8', colorDark:'#ff8ab8', size:3.5, speedY:25, speedXRange:[-15,-30], rotation:true, shape:'petal', swayAmount:0.8 },
        { enabled:true, maxCount:14, color:'#ffe4f0', colorDark:'#ffd0e0', size:3, speedY:12, speedXRange:[-10,-20], rotation:true, shape:'sparkle', swayAmount:1.2, sparkle:true }
    ],
    summer: [
        { enabled:true, maxCount:14, color:'#ffe066', colorDark:'#ffcc33', size:3, speedY:15, speedXRange:[-8,-15], rotation:true, shape:'sparkle', swayAmount:0.6, sparkle:true },
        { enabled:true, maxCount:0, color:'#ffd700', colorDark:'#ffb030', size:10, speedY:2, speedXRange:[-50,-80], rotation:false, shape:'butterfly', swayAmount:1.5, flyHorizontal:true }
    ],
    autumn: [
        { enabled:true, maxCount:14, color:'#ffb347', colorDark:'#e08a20', size:4, speedY:20, speedXRange:[-20,-40], rotation:true, shape:'leaf', swayAmount:1.0 },
        { enabled:true, maxCount:14, color:'#ffed4e', colorDark:'#f59e0b', size:3, speedY:10, speedXRange:[-8,-18], rotation:true, shape:'sparkle', swayAmount:1.0, sparkle:true }
    ],
    winter: [
        { enabled:true, maxCount:14, color:'#ffffff', colorDark:'#e0e8f0', size:2.5, speedY:30, speedXRange:[-10,-20], rotation:false, shape:'snow', swayAmount:0.6 },
        { enabled:true, maxCount:14, color:'#a8d8ff', colorDark:'#ffffff', size:4, speedY:8, speedXRange:[-6,-15], rotation:true, shape:'sparkle', swayAmount:0.8, sparkle:true }
    ],
    christmas: [
        { enabled:true, maxCount:14, color:'#ffffff', colorDark:'#e0e8f0', size:3, speedY:35, speedXRange:[-12,-25], rotation:false, shape:'snow', swayAmount:0.7 },
        { enabled:true, maxCount:14, color:'#dc2626', colorDark:'#16a34a', size:3.5, speedY:22, speedXRange:[-15,-30], rotation:true, shape:'confetti', swayAmount:1.1 }
    ],
    nowruz: [
        { enabled:true, maxCount:14, color:'#ffd700', colorDark:'#ff69b4', size:3.5, speedY:22, speedXRange:[-18,-35], rotation:true, shape:'petal', swayAmount:0.9 },
        { enabled:true, maxCount:14, color:'#4ade80', colorDark:'#22c55e', size:4, speedY:15, speedXRange:[-10,-20], rotation:true, shape:'sprout', swayAmount:1.2 }
    ],
    birthday: [
        { enabled:true, maxCount:14, color:'#ff69b4', colorDark:'#ffd700', size:3, speedY:28, speedXRange:[-15,-30], rotation:true, shape:'confetti', swayAmount:1.2 },
        { enabled:true, maxCount:14, color:'#ff6b9d', colorDark:'#ffd700', size:6, speedY:-25, speedXRange:[-5,-15], rotation:false, shape:'balloon', swayAmount:0.8, rise:true }
    ],
    anniversary: [
        { enabled:true, maxCount:14, color:'#ffd700', colorDark:'#ffed4e', size:3, speedY:28, speedXRange:[-15,-30], rotation:true, shape:'confetti', swayAmount:1.2 },
        { enabled:true, maxCount:14, color:'#fbbf24', colorDark:'#f59e0b', size:4, speedY:12, speedXRange:[-10,-20], rotation:true, shape:'sparkle', swayAmount:0.7, sparkle:true }
    ],
    eidFitr: [
        { enabled:true, maxCount:14, color:'#00d96a', colorDark:'#00a050', size:3, speedY:20, speedXRange:[-12,-25], rotation:true, shape:'star', swayAmount:0.9 },
        { enabled:true, maxCount:14, color:'#ffd700', colorDark:'#ffed4e', size:6, speedY:10, speedXRange:[-6,-15], rotation:false, shape:'crescent', swayAmount:0.6, sparkle:true }
    ],
    eidAdha: [
        { enabled:true, maxCount:14, color:'#ffd700', colorDark:'#ffed4e', size:3.2, speedY:22, speedXRange:[-14,-28], rotation:true, shape:'confetti', swayAmount:1.1 },
        { enabled:true, maxCount:14, color:'#fbbf24', colorDark:'#f59e0b', size:3.5, speedY:12, speedXRange:[-10,-20], rotation:true, shape:'sparkle', swayAmount:0.9, sparkle:true }
    ],
    yalda: [
        { enabled:true, maxCount:14, color:'#ff2d55', colorDark:'#b91c1c', size:4, speedY:22, speedXRange:[-15,-30], rotation:true, shape:'confetti', swayAmount:1.0 },
        { enabled:true, maxCount:14, color:'#b91c1c', colorDark:'#7f1d1d', size:5, speedY:15, speedXRange:[-10,-20], rotation:true, shape:'pomegranate', swayAmount:1.0 }
    ],
    valentine: [
        { enabled:true, maxCount:14, color:'#ec4899', colorDark:'#f472b6', size:5, speedY:25, speedXRange:[-12,-25], rotation:true, shape:'heart', swayAmount:1.1 },
        { enabled:true, maxCount:14, color:'#fbcfe8', colorDark:'#f9a8d4', size:5, speedY:12, speedXRange:[-8,-15], rotation:true, shape:'sparkle', swayAmount:1.3, sparkle:true }
    ],
    chineseNewYear: [
        { enabled:true, maxCount:14, color:'#ef4444', colorDark:'#fbbf24', size:4, speedY:20, speedXRange:[-16,-30], rotation:true, shape:'confetti', swayAmount:1.1 },
        { enabled:true, maxCount:14, color:'#fde68a', colorDark:'#fff7ed', size:3.2, speedY:13, speedXRange:[-8,-18], rotation:true, shape:'sparkle', swayAmount:0.8, sparkle:true }
    ],
    veniceCarnival: [
        { enabled:true, maxCount:14, color:'#c084fc', colorDark:'#fbbf24', size:4, speedY:19, speedXRange:[-14,-28], rotation:true, shape:'confetti', swayAmount:1.2 },
        { enabled:true, maxCount:14, color:'#f5d0fe', colorDark:'#fef3c7', size:3.2, speedY:12, speedXRange:[-8,-17], rotation:true, shape:'sparkle', swayAmount:0.9, sparkle:true }
    ],
    timkat: [
        { enabled:true, maxCount:14, color:'#38bdf8', colorDark:'#f8fafc', size:3.5, speedY:24, speedXRange:[-10,-22], rotation:true, shape:'rain', swayAmount:0.3 },
        { enabled:true, maxCount:14, color:'#fde68a', colorDark:'#bae6fd', size:3.2, speedY:12, speedXRange:[-8,-16], rotation:true, shape:'sparkle', swayAmount:0.8, sparkle:true }
    ],
    intiRaymi: [
        { enabled:true, maxCount:14, color:'#f59e0b', colorDark:'#fef08a', size:4, speedY:18, speedXRange:[-14,-26], rotation:true, shape:'star', swayAmount:1.0 },
        { enabled:true, maxCount:14, color:'#fb923c', colorDark:'#fde68a', size:3.2, speedY:11, speedXRange:[-8,-18], rotation:true, shape:'sparkle', swayAmount:0.8, sparkle:true }
    ],
    dry: [
        // فقط جرقه طلایی و گرم — بدون برگ
        { enabled:true, maxCount:14, color:'#fbbf24', colorDark:'#f59e0b', size:3.2, speedY:14, speedXRange:[-12,-25], rotation:true, shape:'sparkle', swayAmount:0.9, sparkle:true },
        { enabled:true, maxCount:14, color:'#fde68a', colorDark:'#fcd34d', size:2.6, speedY:10, speedXRange:[-8,-18], rotation:true, shape:'sparkle', swayAmount:0.7, sparkle:true }
    ],
    wet: [
        // فقط باران + جرقه آبی ملایم
        { enabled:true, maxCount:14, color:'#7dd3fc', colorDark:'#38bdf8', size:2.4, speedY:42, speedXRange:[-4,-10], rotation:false, shape:'rain', swayAmount:0.25 },
        { enabled:true, maxCount:14, color:'#bae6fd', colorDark:'#e0f2fe', size:2.8, speedY:12, speedXRange:[-6,-12], rotation:true, shape:'sparkle', swayAmount:0.6, sparkle:true }
    ],
    hot: [
        // جرقه قرمز و طلایی (حس گرما و سوزش)
        { enabled:true, maxCount:14, color:'#f87171', colorDark:'#ef4444', size:3.0, speedY:11, speedXRange:[-12,-24], rotation:true, shape:'sparkle', swayAmount:0.8, sparkle:true },
        { enabled:true, maxCount:14, color:'#fbbf24', colorDark:'#f59e0b', size:3.5, speedY:8, speedXRange:[-8,-16], rotation:true, shape:'sparkle', swayAmount:0.9, sparkle:true }
    ],
    rainy: [
        // فقط باران شدید موسمی + جرقه آبی
        { enabled:true, maxCount:14, color:'#38bdf8', colorDark:'#0ea5e9', size:2.6, speedY:48, speedXRange:[-5,-12], rotation:false, shape:'rain', swayAmount:0.2 },
        { enabled:true, maxCount:14, color:'#7dd3fc', colorDark:'#bae6fd', size:2.8, speedY:14, speedXRange:[-6,-14], rotation:true, shape:'sparkle', swayAmount:0.6, sparkle:true }
    ],
    cool: [
        // جرقه سبز ملایم + ذرات نرم (بدون برگ زرد)
        { enabled:true, maxCount:14, color:'#86efac', colorDark:'#4ade80', size:3.0, speedY:12, speedXRange:[-10,-20], rotation:true, shape:'sparkle', swayAmount:0.8, sparkle:true },
        { enabled:true, maxCount:14, color:'#bbf7d0', colorDark:'#86efac', size:2.6, speedY:9, speedXRange:[-7,-14], rotation:true, shape:'sparkle', swayAmount:0.7, sparkle:true }
    ],
    // 🌹 Rose Festival — pink/red rose petals + soft sparkle over spring mountains
    roseFestival: [
        { enabled:true, maxCount:16, color:'#fb7185', colorDark:'#e11d48', size:4.2, speedY:18, speedXRange:[-14,-28], rotation:true, shape:'petal', swayAmount:1.15 },
        { enabled:true, maxCount:12, color:'#fda4af', colorDark:'#fecdd3', size:3.0, speedY:11, speedXRange:[-8,-16], rotation:true, shape:'sparkle', swayAmount:0.9, sparkle:true }
    ],
    // 🥞 Maslenitsa — warm confetti + soft snow (end of winter sun)
    maslenitsa: [
        { enabled:true, maxCount:12, color:'#fbbf24', colorDark:'#f59e0b', size:3.6, speedY:20, speedXRange:[-12,-24], rotation:true, shape:'confetti', swayAmount:1.0 },
        { enabled:true, maxCount:14, color:'#ffffff', colorDark:'#e0f2fe', size:2.8, speedY:28, speedXRange:[-10,-18], rotation:false, shape:'snow', swayAmount:0.55 }
    ],
    // 💀 Día de los Muertos — marigold confetti + candle sparkle
    diaDeLosMuertos: [
        { enabled:true, maxCount:16, color:'#f97316', colorDark:'#a855f7', size:3.8, speedY:22, speedXRange:[-14,-28], rotation:true, shape:'confetti', swayAmount:1.2 },
        { enabled:true, maxCount:12, color:'#fde68a', colorDark:'#fbbf24', size:3.2, speedY:10, speedXRange:[-8,-15], rotation:true, shape:'sparkle', swayAmount:0.85, sparkle:true }
    ],
    // 🌸 Hanami — soft sakura petals + lantern sparkle
    hanami: [
        { enabled:true, maxCount:18, color:'#f9a8d4', colorDark:'#ec4899', size:3.8, speedY:16, speedXRange:[-12,-26], rotation:true, shape:'petal', swayAmount:1.25 },
        { enabled:true, maxCount:10, color:'#fef3c7', colorDark:'#fde68a', size:2.8, speedY:9, speedXRange:[-6,-14], rotation:true, shape:'sparkle', swayAmount:0.75, sparkle:true }
    ]
};

let _cachedEffect = null;
function getSeasonalEffect() {
    if (_cachedEffect) return _cachedEffect;
    _cachedEffect = SEASONAL_EFFECTS[currentSeason] || [{ enabled:false, maxCount:0 }];
    return _cachedEffect;
}

function spawnSeasonalParticle(isInitial, groupIndex) {
    const effects = getSeasonalEffect();
    const fx = effects[groupIndex];
    if (!fx || !fx.enabled) return;
    const speedX = (Math.random() - 0.5) * 20;
    let startX, startY;
    if (isInitial) {
        startX = Math.random() * W;
        startY = Math.random() * H;
    } else {
        startX = Math.random() * W;
        startY = fx.rise ? (H + 20 + Math.random() * 50) : (-20 - Math.random() * 50);
    }
    seasonalParticles.push({
        x: startX, y: startY, vx: speedX,
        vy: fx.speedY * (0.8 + Math.random() * 0.4),
        size: fx.size * (0.7 + Math.random() * 0.6),
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 2,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: 1 + Math.random() * 1.5,
        color: Math.random() > 0.5 ? fx.color : fx.colorDark,
        shape: fx.shape, group: groupIndex,
        sparkle: fx.sparkle || false,
        rise: fx.rise || false,
        flyHorizontal: fx.flyHorizontal || false,
        edgeOpacity: 1
    });
}

function updateSeasonalParticles(dt) {
    const effects = getSeasonalEffect();
    if (!effects.some(e => e.enabled)) {
        if (seasonalParticles.length > 0) seasonalParticles.length = 0;
        return;
    }
    const t = _nowSeconds;
    for (let i = seasonalParticles.length - 1; i >= 0; i--) {
        const p = seasonalParticles[i];
        const fx = effects[p.group] || effects[0];
        if (!fx || !fx.enabled) { seasonalParticles.splice(i, 1); continue; }
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        if (fx.swayAmount > 0) {
            const sway = Math.sin(t * p.swaySpeed + p.swayOffset) * fx.swayAmount * dt * 15;
            p.x += sway;
        }
        if (fx.rotation) p.rotation += p.rotationSpeed * dt;
        if (fx.flyHorizontal) {
            p.vx += Math.sin(t * 2 + p.swayOffset) * 10 * dt;
            if (p.vx < -30) p.vx = -30;
            if (p.vx > 30) p.vx = 30;
        }
        const margin = 50;
        let out = false;
        if (fx.rise) { if (p.y < -margin) out = true; }
        else { if (p.y > H + margin) out = true; }
        if (p.x < -200 || p.x > W + 200) out = true;
        if (out) {
            seasonalParticles.splice(i, 1);
            spawnSeasonalParticle(false, p.group);
            continue;
        }
        let edgeOpacity = 1;
        const fadeDist = 80;
        if (fx.rise) { if (p.y < fadeDist) edgeOpacity = Math.min(edgeOpacity, p.y / fadeDist); }
        else { if (p.y > H - fadeDist) edgeOpacity = Math.min(edgeOpacity, (H - p.y) / fadeDist); }
        p.edgeOpacity = Math.max(0, Math.min(1, edgeOpacity));
    }
    for (let g = 0; g < effects.length; g++) {
        const fx = effects[g];
        if (!fx.enabled) continue;
        let count = 0;
        for (let i = 0; i < seasonalParticles.length; i++) {
            if (seasonalParticles[i].group === g) count++;
        }
        const needed = fx.maxCount - count;
        for (let i = 0; i < needed; i++) spawnSeasonalParticle(false, g);
    }
}

function drawStarShape(context, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = Math.PI / 2 * 3;
    const step = Math.PI / spikes;
    context.beginPath();
    context.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
        context.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
        rot += step;
        context.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
        rot += step;
    }
    context.lineTo(cx, cy - outerRadius);
    context.closePath();
}

function drawButterfly(x, y, size, color, rotation, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const flap = Math.sin(t * 8) * 0.5 + 0.5;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(-size * 0.7, 0, size * 0.7, size * flap, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(size * 0.7, 0, size * 0.7, size * flap, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.15, size * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawBalloon(x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, size, size * 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 2, y + size * 1.2);
    ctx.lineTo(x, y + size * 1.5);
    ctx.lineTo(x + 2, y + size * 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y + size * 1.5);
    ctx.lineTo(x, y + size * 2.5);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.ellipse(x - size * 0.3, y - size * 0.3, size * 0.25, size * 0.35, -0.5, 0, Math.PI * 2);
    ctx.fill();
}

function drawSparkle(x, y, size, color, rotation, t) {
    const pulse = 0.6 + Math.sin(t * 5) * 0.4;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = color;
    for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, -size * pulse);
        ctx.lineTo(size * 0.2, 0);
        ctx.lineTo(0, size * pulse * 0.3);
        ctx.lineTo(-size * 0.2, 0);
        ctx.closePath();
        ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.3 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawCrescent(x, y, size, color, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const outerR = size;
    const innerR = size * 0.85;
    const offset = size * 0.4;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, Math.PI * 0.5, Math.PI * 1.5, false);
    ctx.arc(offset, 0, innerR, Math.PI * 1.5, Math.PI * 0.5, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function drawSprout(x, y, size, color, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = color;
    ctx.fillRect(-1, 0, 2, size * 1.2);
    ctx.beginPath();
    ctx.ellipse(-size * 0.6, size * 0.2, size * 0.7, size * 0.4, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(size * 0.6, size * 0.2, size * 0.7, size * 0.4, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawPomegranate(x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y - size * 0.9);
    ctx.lineTo(x - size * 0.15, y - size * 1.3);
    ctx.lineTo(x, y - size * 1);
    ctx.lineTo(x + size * 0.15, y - size * 1.3);
    ctx.lineTo(x + size * 0.3, y - size * 0.9);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.ellipse(x - size * 0.3, y - size * 0.3, size * 0.3, size * 0.4, -0.5, 0, Math.PI * 2);
    ctx.fill();
}

function drawSeasonalParticles() {
    const effects = getSeasonalEffect();
    if (!effects.some(e => e.enabled) || seasonalParticles.length === 0) return;
    const t = _nowSeconds;
    for (let i = 0; i < seasonalParticles.length; i++) {
        const p = seasonalParticles[i];
        if (p.sparkle) {
            const pulse = 0.5 + Math.sin(t * 6 + p.swayOffset) * 0.5;
            ctx.globalAlpha = 0.5 + pulse * 0.4;
        } else {
            ctx.globalAlpha = p.edgeOpacity !== undefined ? p.edgeOpacity : 1.0;
        }
        ctx.fillStyle = p.color;
        switch (p.shape) {
            case 'snow':
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                break;
            case 'confetti':
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillRect(-p.size, -p.size * 0.4, p.size * 2, p.size * 0.8);
                ctx.restore();
                break;
            case 'star':
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                drawStarShape(ctx, 0, 0, 5, p.size, p.size * 0.45);
                ctx.fill();
                ctx.restore();
                break;
            case 'heart':
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                const s = p.size;
                ctx.beginPath();
                ctx.moveTo(0, s * 0.3);
                ctx.bezierCurveTo(-s, -s * 0.5, -s * 0.5, -s * 1.2, 0, -s * 0.5);
                ctx.bezierCurveTo(s * 0.5, -s * 1.2, s, -s * 0.5, 0, s * 0.3);
                ctx.fill();
                ctx.restore();
                break;
            case 'butterfly':
                drawButterfly(p.x, p.y, p.size, p.color, p.rotation, t + p.swayOffset);
                break;
            case 'balloon':
                drawBalloon(p.x, p.y, p.size, p.color);
                break;
            case 'sparkle':
                drawSparkle(p.x, p.y, p.size, p.color, p.rotation, t + p.swayOffset);
                break;
            case 'crescent':
                drawCrescent(p.x, p.y, p.size, p.color, p.rotation);
                break;
            case 'sprout':
                drawSprout(p.x, p.y, p.size, p.color, p.rotation);
                break;
            case 'pomegranate':
                drawPomegranate(p.x, p.y, p.size, p.color);
                break;
            default:
                ctx.beginPath();
                ctx.ellipse(p.x, p.y, p.size * 1.2, p.size * 0.5, p.rotation, 0, Math.PI * 2);
                ctx.fill();
        }
    }
    ctx.globalAlpha = 1;
}

// ============================================================
// بخش ۱۳: پالت تم‌ها (THEME_PALETTES) - ادامه در بخش ۳
// ============================================================
const THEME_PALETTES = {
    classic: {
        spring: { skyDay:['#ffd6e8','#ffe0ec','#ffeaf2'], skyNight:['#2a1a2e','#3a1a3e','#4a2a4e'], groundDay:['#a8d8a0','#98c890','#88b880'], groundNight:['#2a3a2a','#1a2a1a','#0a1a0a'], sun:'rgba(255,220,235,0.75)', tree:{trunk:'#6a4a2a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        summer: { skyDay:['#87CEEB','#a8d8f0','#c8e8f5'], skyNight:['#0a1525','#152535','#1a2a40'], groundDay:['#7dbb4b','#6aaa3a','#55963b'], groundNight:['#2a3a2a','#1a2a1a','#0a1a0a'], sun:'rgba(255,240,150,0.8)', tree:{trunk:'#5a3a1a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        autumn: { skyDay:['#ffb060','#ffc080','#ffd0a0'], skyNight:['#2a1a0a','#3a2a1a','#4a3a2a'], groundDay:['#c8a060','#b89050','#a88040'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,230,180,0.7)', tree:{trunk:'#6a4a2a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        winter: { skyDay:['#c8e0f0','#d8e8f5','#e8f0fa'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#e0e8f0','#d0d8e0','#c0c8d0'], groundNight:['#3a4a5a','#2a3a4a','#1a2a3a'], sun:'rgba(220,235,255,0.6)', tree:{trunk:'#5a4a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.4)' },
        christmas: { skyDay:['#1a2a3a','#2a3a4a','#3a4a5a'], skyNight:['#0a1a2a','#1a2a3a','#2a3a4a'], groundDay:['#f0f5fa','#e8f0f8','#dce8f0'], groundNight:['#3a4a5a','#2a3a4a','#1a2a3a'], sun:'rgba(255,220,180,0.5)', tree:{trunk:'#3a2a1a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,255,255,0.6)' },
        nowruz: { skyDay:['#a8d8f0','#c0e0f5','#d8e8fa'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#8ad870','#7ac860','#6ab850'], groundNight:['#2a3a2a','#1a2a1a','#0a1a0a'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#6a4a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,255,255,0.3)' },
        birthday: { skyDay:['#ffd6e8','#ffc0d8','#ffa8c8'], skyNight:['#3a1a3a','#4a2a4a','#5a3a5a'], groundDay:['#ffb8d8','#ffa8c8','#ff98b8'], groundNight:['#3a1a2a','#2a0a1a','#1a000a'], sun:'rgba(255,180,220,0.8)', tree:{trunk:'#a855f7',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,220,0.5)' },
        anniversary: { skyDay:['#ffed4e','#fff59d','#fff9c4'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#ffd700','#ffed4e','#fff59d'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,215,0,0.9)', tree:{trunk:'#a855f7',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.5)' },
        eidFitr: { skyDay:['#a8e8c0','#c8f0d8','#e0f8e8'], skyNight:['#0a2a1a','#0a3a20','#0a4a28'], groundDay:['#5ad878','#4ac868','#3ab858'], groundNight:['#0a3a20','#052a15','#021a0a'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#4a6a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        eidAdha: { skyDay:['#ffe8b0','#fff0c8','#fff8e0'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#e8c878','#d8b868','#c8a858'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,215,0,0.9)', tree:{trunk:'#6a4a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        yalda: { skyDay:['#2a0a0a','#3a1a1a','#4a2a2a'], skyNight:['#1a0505','#2a0a0a','#3a1515'], groundDay:['#8a1a1a','#7a1010','#6a0808'], groundNight:['#3a0808','#2a0505','#1a0202'], sun:'rgba(255,100,100,0.6)', tree:{trunk:'#3a0a0a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.5)' },
        valentine: { skyDay:['#ffd0e8','#ffdcef','#ffe8f5'], skyNight:['#3a1a2a','#4a2a3a','#5a3a4a'], groundDay:['#ffb0d0','#ffa0c0','#ff90b0'], groundNight:['#3a1a2a','#2a0a1a','#1a000a'], sun:'rgba(255,180,220,0.85)', tree:{trunk:'#8a3a5a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.6)' }
    },
    city: {
        spring: { skyDay:['#d8d0d8','#e0d8e0','#e8e0e8'], skyNight:['#1a1a2e','#2a2a3e','#3a3a4e'], groundDay:['#a8a898','#989888','#888878'], groundNight:['#3a3a4a','#2a2a3a','#1a1a2a'], sun:'rgba(255,220,235,0.7)', tree:{trunk:'#5a4a3a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#22c55e', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.15)' },
        summer: { skyDay:['#b8c8d8','#d0dce8','#e0e8f0'], skyNight:['#0a1520','#15202a','#1a2a3a'], groundDay:['#8a9aa8','#7a8a98','#6a7a88'], groundNight:['#3a4a5a','#2a3a4a','#1a2a3a'], sun:'rgba(255,240,150,0.7)', tree:{trunk:'#5a4a3a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.15)' },
        autumn: { skyDay:['#c8b0a0','#d0b8a8','#d8c0b0'], skyNight:['#2a1a1a','#3a2a2a','#4a3a3a'], groundDay:['#8a8a78','#7a7a68','#6a6a58'], groundNight:['#3a3a2a','#2a2a1a','#1a1a0a'], sun:'rgba(255,230,180,0.6)', tree:{trunk:'#5a4a3a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.15)' },
        winter: { skyDay:['#d8e0e8','#e0e8f0','#e8f0f8'], skyNight:['#2a3a4a','#3a4a5a','#4a5a6a'], groundDay:['#b8c0c8','#a8b0b8','#98a0a8'], groundNight:['#4a5a6a','#3a4a5a','#2a3a4a'], sun:'rgba(220,235,255,0.55)', tree:{trunk:'#5a4a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.3)' },
        christmas: { skyDay:['#2a3a4a','#3a4a5a','#4a5a6a'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#e8f0f8','#dce8f0','#d0dce8'], groundNight:['#4a5a6a','#3a4a5a','#2a3a4a'], sun:'rgba(255,220,180,0.5)', tree:{trunk:'#3a2a1a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,255,255,0.5)' },
        nowruz: { skyDay:['#c8e0d8','#d8e8e0','#e8f0e8'], skyNight:['#1a2a2a','#2a3a3a','#3a4a4a'], groundDay:['#a8b898','#98a888','#889878'], groundNight:['#3a3a2a','#2a2a1a','#1a1a0a'], sun:'rgba(255,240,180,0.75)', tree:{trunk:'#5a4a3a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,255,255,0.2)' },
        birthday: { skyDay:['#d8c0d8','#e0c8e0','#e8d0e8'], skyNight:['#2a1a2a','#3a2a3a','#4a3a4a'], groundDay:['#d8b8d8','#d8a8d8','#d898d8'], groundNight:['#3a1a2a','#2a0a1a','#1a000a'], sun:'rgba(255,180,220,0.7)', tree:{trunk:'#a855f7',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,220,0.4)' },
        anniversary: { skyDay:['#ffd700','#ffed4e','#fff59d'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#c8a850','#b89840','#a88830'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,215,0,0.85)', tree:{trunk:'#a855f7',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.4)' },
        eidFitr: { skyDay:['#c8e8d8','#d8f0e0','#e8f8e8'], skyNight:['#0a2a20','#0a3a2a','#0a4a30'], groundDay:['#98c8a8','#88b898','#78a888'], groundNight:['#0a3a2a','#052a1a','#021a0a'], sun:'rgba(255,240,180,0.75)', tree:{trunk:'#5a5a4a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.4)' },
        eidAdha: { skyDay:['#e8d8b0','#f0e0c0','#f8e8d0'], skyNight:['#3a2a1a','#4a3a2a','#5a4a3a'], groundDay:['#c8b898','#b8a888','#a89878'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,215,0,0.8)', tree:{trunk:'#5a4a3a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.5)' },
        yalda: { skyDay:['#3a1a1a','#4a2a2a','#5a3a3a'], skyNight:['#1a0505','#2a0a0a','#3a1515'], groundDay:['#5a3a3a','#4a2a2a','#3a1a1a'], groundNight:['#2a0a0a','#1a0505','#0a0202'], sun:'rgba(255,100,100,0.5)', tree:{trunk:'#3a1a1a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.4)' },
        valentine: { skyDay:['#e8c0d8','#f0d0e0','#f8e0e8'], skyNight:['#2a1a2a','#3a2a3a','#4a3a4a'], groundDay:['#c8a0b8','#b890a8','#a88098'], groundNight:['#3a2a3a','#2a1a2a','#1a0a1a'], sun:'rgba(255,180,220,0.7)', tree:{trunk:'#8a5a6a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.5)' }
    },
    beach: {
        spring: { skyDay:['#a8d8f0','#c0e0f5','#d8e8fa'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#f5e0b0','#f0d8a0','#e8d090'], groundNight:['#5a4a2a','#4a3a1a','#3a2a10'], sun:'rgba(255,220,200,0.75)', tree:{trunk:'#6a4a2a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        summer: { skyDay:['#87CEEB','#b0d8f0','#d0e8f5'], skyNight:['#0a1a2a','#152535','#1a2a40'], groundDay:['#f0d8a0','#e8c888','#d4b070'], groundNight:['#5a4a2a','#4a3a1a','#3a2a10'], sun:'rgba(255,245,180,0.85)', tree:{trunk:'#6a4a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        autumn: { skyDay:['#f0b090','#f5c0a0','#fad0b0'], skyNight:['#2a1a1a','#3a2a1a','#4a3a2a'], groundDay:['#e8c880','#d8b870','#c8a860'], groundNight:['#5a4a2a','#4a3a1a','#3a2a10'], sun:'rgba(255,220,180,0.7)', tree:{trunk:'#6a4a2a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        winter: { skyDay:['#b0d8f0','#c8e0f5','#e0e8fa'], skyNight:['#2a3a4a','#3a4a5a','#4a5a6a'], groundDay:['#f0f0f0','#e8e8e8','#dcdcdc'], groundNight:['#4a5a6a','#3a4a5a','#2a3a4a'], sun:'rgba(220,235,255,0.6)', tree:{trunk:'#5a4a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.35)' },
        christmas: { skyDay:['#2a3a4a','#3a4a5a','#4a5a6a'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#f5f5f5','#ebebeb','#e0e0e0'], groundNight:['#4a5a6a','#3a4a5a','#2a3a4a'], sun:'rgba(255,220,180,0.5)', tree:{trunk:'#3a2a1a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,255,255,0.55)' },
        nowruz: { skyDay:['#b8e0f0','#c8e8f5','#d8f0fa'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#a8e070','#98d060','#88c050'], groundNight:['#2a3a2a','#1a2a1a','#0a1a0a'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#6a4a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,255,255,0.3)' },
        birthday: { skyDay:['#ffd6e8','#ffc8dc','#ffb8d0'], skyNight:['#3a1a2a','#4a2a3a','#5a3a4a'], groundDay:['#f5d0c0','#f5c0b0','#f5b0a0'], groundNight:['#3a2a2a','#2a1a1a','#1a0a0a'], sun:'rgba(255,180,220,0.8)', tree:{trunk:'#a855f7',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,220,0.5)' },
        anniversary: { skyDay:['#ffed4e','#fff59d','#fff9c4'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#ffd700','#ffed4e','#fff59d'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,215,0,0.9)', tree:{trunk:'#a855f7',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.5)' },
        eidFitr: { skyDay:['#a8e0f0','#c0e8f5','#d8f0fa'], skyNight:['#0a2a3a','#0a3a4a','#0a4a5a'], groundDay:['#f5e8c0','#f0d8a8','#e8c890'], groundNight:['#3a4a2a','#2a3a1a','#1a2a0a'], sun:'rgba(255,250,200,0.85)', tree:{trunk:'#6a4a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        eidAdha: { skyDay:['#f0e0b0','#f5e8c8','#faf0e0'], skyNight:['#3a2a1a','#4a3a2a','#5a4a3a'], groundDay:['#f5e0a8','#e8d090','#d8c078'], groundNight:['#4a3a2a','#3a2a1a','#2a1a0a'], sun:'rgba(255,250,200,0.9)', tree:{trunk:'#6a4a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        yalda: { skyDay:['#4a1a1a','#5a2a2a','#6a3a3a'], skyNight:['#1a0505','#2a0a0a','#3a1515'], groundDay:['#d8a0a0','#c89090','#b88080'], groundNight:['#3a1a1a','#2a0a0a','#1a0505'], sun:'rgba(255,150,150,0.7)', tree:{trunk:'#5a2a2a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.5)' },
        valentine: { skyDay:['#ffc8e0','#ffd8e8','#ffe8f0'], skyNight:['#3a1a2a','#4a2a3a','#5a3a4a'], groundDay:['#f5d0a0','#f5c090','#f5b080'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,220,200,0.85)', tree:{trunk:'#8a5a3a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.5)' }
    },
    forest: {
        spring: { skyDay:['#c8e0c8','#d8e8d8','#e8f0e8'], skyNight:['#1a2a1a','#2a3a2a','#3a4a3a'], groundDay:['#5a7a3a','#4a6a2a','#3a5a1a'], groundNight:['#1a2a0a','#0a1a0a','#050a00'], sun:'rgba(240,220,240,0.7)', tree:{trunk:'#5a3a1a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        summer: { skyDay:['#6a9a6a','#7aaa7a','#8aba8a'], skyNight:['#0a1a0a','#152a15','#1a3a1a'], groundDay:['#3a5a2a','#2a4a1a','#1a3a0a'], groundNight:['#1a2a0a','#0a1a0a','#050a00'], sun:'rgba(255,240,150,0.75)', tree:{trunk:'#5a3a1a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        autumn: { skyDay:['#d8a070','#e0b080','#e8c090'], skyNight:['#2a1a0a','#3a2a1a','#4a3a2a'], groundDay:['#8a6a3a','#7a5a2a','#6a4a1a'], groundNight:['#2a1a0a','#1a0a00','#0a0000'], sun:'rgba(255,220,160,0.7)', tree:{trunk:'#5a3a1a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        winter: { skyDay:['#c8d8e0','#d8e0e8','#e8f0f5'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#b0c0c8','#a0b0b8','#90a0a8'], groundNight:['#3a4a5a','#2a3a4a','#1a2a3a'], sun:'rgba(220,235,255,0.55)', tree:{trunk:'#5a4a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.4)' },
        christmas: { skyDay:['#1a2a2a','#2a3a3a','#3a4a4a'], skyNight:['#0a1a1a','#1a2a2a','#2a3a3a'], groundDay:['#e8f0e8','#dce8dc','#d0e0d0'], groundNight:['#3a4a3a','#2a3a2a','#1a2a1a'], sun:'rgba(255,220,180,0.5)', tree:{trunk:'#3a2a1a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,255,255,0.6)' },
        nowruz: { skyDay:['#b8e0c0','#c8e8d0','#d8f0e0'], skyNight:['#1a2a1a','#2a3a2a','#3a4a3a'], groundDay:['#5aa040','#4a9030','#3a8020'], groundNight:['#1a2a0a','#0a1a0a','#050a00'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#5a3a1a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,255,255,0.3)' },
        birthday: { skyDay:['#d8c0d0','#e0c8d8','#e8d0e0'], skyNight:['#2a1a2a','#3a2a3a','#4a3a4a'], groundDay:['#6a8a5a','#5a7a4a','#4a6a3a'], groundNight:['#1a2a1a','#0a1a0a','#050a00'], sun:'rgba(255,180,220,0.7)', tree:{trunk:'#a855f7',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,220,0.4)' },
        anniversary: { skyDay:['#ffd700','#ffed4e','#fff59d'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#8a7a3a','#7a6a2a','#6a5a1a'], groundNight:['#2a1a0a','#1a0a00','#0a0000'], sun:'rgba(255,215,0,0.85)', tree:{trunk:'#a855f7',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.4)' },
        eidFitr: { skyDay:['#b8e8c8','#c8f0d8','#d8f8e8'], skyNight:['#0a2a1a','#0a3a2a','#0a4a3a'], groundDay:['#4aa858','#3a9848','#2a8838'], groundNight:['#0a2a0a','#051a05','#020a02'], sun:'rgba(255,240,180,0.8)', tree:{trunk:'#4a3a1a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        eidAdha: { skyDay:['#d8e8b0','#e8f0c8','#f0f8e0'], skyNight:['#2a2a1a','#3a3a2a','#4a4a3a'], groundDay:['#8a9a48','#7a8a38','#6a7a28'], groundNight:['#1a2a0a','#0a1a05','#050a02'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#4a3a1a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        yalda: { skyDay:['#2a1a0a','#3a2a1a','#4a3a2a'], skyNight:['#1a0a05','#2a0a0a','#3a1515'], groundDay:['#5a3a2a','#4a2a1a','#3a1a0a'], groundNight:['#1a0a05','#0a0502','#050200'], sun:'rgba(255,150,100,0.6)', tree:{trunk:'#3a1a0a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.5)' },
        valentine: { skyDay:['#d8c8d8','#e8d8e8','#f8e8f0'], skyNight:['#2a1a2a','#3a2a3a','#4a3a4a'], groundDay:['#8a6a7a','#7a5a6a','#6a4a5a'], groundNight:['#2a1a2a','#1a0a1a','#0a000a'], sun:'rgba(255,180,220,0.75)', tree:{trunk:'#6a4a3a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.5)' }
    },
    space: {
        spring: { skyDay:['#3a1a5a','#4a2a6a','#5a3a7a'], skyNight:['#0a0a1a','#1a0a2a','#2a0a3a'], groundDay:['#4a2a6a','#5a3a7a','#6a4a8a'], groundNight:['#1a0a2a','#0a0a1a','#05000a'], sun:'rgba(255,180,220,0.4)', tree:{trunk:'#3a2a4a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#00e5ff', cactus:'#ff9ec7', skyStars:'rgba(200,180,255,0.4)' },
        summer: { skyDay:['#1a0a3a','#2a1a4a','#3a2a5a'], skyNight:['#0a0a1a','#0a0a2a','#1a0a2a'], groundDay:['#3a2a4a','#4a3a5a','#5a4a6a'], groundNight:['#1a0a2a','#0a0a1a','#05000a'], sun:'rgba(200,180,255,0.35)', tree:{trunk:'#3a2a4a',main:'#818cf8',light:'#a5b4fc',dark:'#6366f1'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.5)' },
        autumn: { skyDay:['#4a1a2a','#5a2a3a','#6a3a4a'], skyNight:['#1a0a0a','#2a0a0a','#3a0a0a'], groundDay:['#4a2a3a','#5a3a4a','#6a4a5a'], groundNight:['#1a0a1a','#0a0a1a','#05000a'], sun:'rgba(255,200,180,0.4)', tree:{trunk:'#3a2a4a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#00e5ff', cactus:'#00e5ff', skyStars:'rgba(255,220,180,0.4)' },
        winter: { skyDay:['#1a2a4a','#2a3a5a','#3a4a6a'], skyNight:['#0a0a1a','#1a1a2a','#2a2a3a'], groundDay:['#2a3a5a','#3a4a6a','#4a5a7a'], groundNight:['#1a1a2a','#0a0a1a','#05000a'], sun:'rgba(200,220,255,0.4)', tree:{trunk:'#3a2a4a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(200,220,255,0.5)' },
        christmas: { skyDay:['#1a0a3a','#2a1a4a','#3a2a5a'], skyNight:['#0a0a1a','#0a0a2a','#1a0a2a'], groundDay:['#2a1a4a','#3a2a5a','#4a3a6a'], groundNight:['#1a0a2a','#0a0a1a','#05000a'], sun:'rgba(255,220,180,0.4)', tree:{trunk:'#1a1a3a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,220,255,0.6)' },
        nowruz: { skyDay:['#4a3a6a','#5a4a7a','#6a5a8a'], skyNight:['#1a0a2a','#2a0a3a','#3a0a4a'], groundDay:['#4a3a6a','#5a4a7a','#6a5a8a'], groundNight:['#1a0a2a','#0a0a1a','#05000a'], sun:'rgba(255,240,180,0.6)', tree:{trunk:'#3a2a4a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(220,255,220,0.5)' },
        birthday: { skyDay:['#4a1a4a','#5a2a5a','#6a3a6a'], skyNight:['#1a0a1a','#2a0a2a','#3a0a3a'], groundDay:['#5a2a5a','#6a3a6a','#7a4a7a'], groundNight:['#2a0a2a','#1a001a','#0a000a'], sun:'rgba(255,180,255,0.5)', tree:{trunk:'#3a2a4a',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,255,0.6)' },
        anniversary: { skyDay:['#4a3a0a','#5a4a1a','#6a5a2a'], skyNight:['#1a0a0a','#2a1a0a','#3a2a0a'], groundDay:['#5a4a1a','#6a5a2a','#7a6a3a'], groundNight:['#2a1a0a','#1a0a00','#0a0000'], sun:'rgba(255,215,0,0.6)', tree:{trunk:'#3a2a4a',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.6)' },
        eidFitr: { skyDay:['#1a3a2a','#2a4a3a','#3a5a4a'], skyNight:['#0a1a10','#0a2a18','#0a3a20'], groundDay:['#2a4a3a','#3a5a4a','#4a6a5a'], groundNight:['#0a1a10','#051a0a','#020a05'], sun:'rgba(180,255,200,0.5)', tree:{trunk:'#2a3a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.6)' },
        eidAdha: { skyDay:['#3a2a0a','#4a3a1a','#5a4a2a'], skyNight:['#1a0a00','#2a1a00','#3a2a0a'], groundDay:['#4a3a1a','#5a4a2a','#6a5a3a'], groundNight:['#1a0a00','#0a0500','#050000'], sun:'rgba(255,215,0,0.6)', tree:{trunk:'#2a1a0a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.7)' },
        yalda: { skyDay:['#2a0a1a','#3a1a2a','#4a2a3a'], skyNight:['#0a0205','#1a050a','#2a0a15'], groundDay:['#3a1a2a','#4a2a3a','#5a3a4a'], groundNight:['#1a050a','#0a0205','#050002'], sun:'rgba(255,100,150,0.4)', tree:{trunk:'#2a0a1a',main:'#ff2d55',light:'#ff6b8a',dark:'#b91c1c'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,180,0.6)' },
        valentine: { skyDay:['#4a1a3a','#5a2a4a','#6a3a5a'], skyNight:['#1a0215','#2a0520','#3a0a2a'], groundDay:['#3a1a2a','#4a2a3a','#5a3a4a'], groundNight:['#1a0215','#0a010a','#050005'], sun:'rgba(255,150,200,0.5)', tree:{trunk:'#2a0a1a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,180,220,0.6)' }
    },
    night: {
        spring: { skyDay:['#3a2a4e','#4a3a5e','#5a4a6e'], skyNight:['#0a0a1a','#1a0a2a','#2a1a3a'], groundDay:['#3a2a4a','#2a1a3a','#1a0a2a'], groundNight:['#1a0a2a','#0a0a1a','#05000a'], sun:'rgba(255,180,220,0.3)', tree:{trunk:'#3a2a3a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#00e5ff', cactus:'#ff9ec7', skyStars:'rgba(255,255,255,0.4)' },
        summer: { skyDay:['#1a1a2e','#16213e','#0f3460'], skyNight:['#0a0a1a','#0a0a2a','#1a0a2a'], groundDay:['#2a2a3a','#1a1a2a','#0a0a1a'], groundNight:['#1a0a2a','#0a0a1a','#05000a'], sun:'rgba(200,180,255,0.25)', tree:{trunk:'#3a2a3a',main:'#818cf8',light:'#a5b4fc',dark:'#6366f1'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.5)' },
        autumn: { skyDay:['#3a1a1a','#4a2a2a','#5a3a3a'], skyNight:['#1a0a0a','#2a0a0a','#3a0a0a'], groundDay:['#3a2a2a','#2a1a1a','#1a0a0a'], groundNight:['#1a0a0a','#0a0000','#050000'], sun:'rgba(255,200,180,0.3)', tree:{trunk:'#3a2a3a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,220,180,0.4)' },
        winter: { skyDay:['#1a2a3a','#2a3a4a','#3a4a5a'], skyNight:['#0a1a2a','#1a2a3a','#2a3a4a'], groundDay:['#2a3a4a','#1a2a3a','#0a1a2a'], groundNight:['#1a2a3a','#0a1a2a','#050a1a'], sun:'rgba(220,235,255,0.3)', tree:{trunk:'#3a2a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(220,235,255,0.5)' },
        christmas: { skyDay:['#0a1a2a','#1a2a3a','#2a3a4a'], skyNight:['#050a1a','#0a1a2a','#1a2a3a'], groundDay:['#2a3a4a','#1a2a3a','#0a1a2a'], groundNight:['#1a2a3a','#0a1a2a','#050a1a'], sun:'rgba(220,235,255,0.3)', tree:{trunk:'#0a1a0a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,220,255,0.7)' },
        nowruz: { skyDay:['#2a3a2a','#3a4a3a','#4a5a4a'], skyNight:['#0a1a0a','#1a2a1a','#2a3a2a'], groundDay:['#2a3a2a','#1a2a1a','#0a1a0a'], groundNight:['#1a2a1a','#0a1a0a','#050a05'], sun:'rgba(255,240,180,0.4)', tree:{trunk:'#2a3a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,240,200,0.5)' },
        birthday: { skyDay:['#3a1a3a','#4a2a4a','#5a3a5a'], skyNight:['#1a0a1a','#2a0a2a','#3a0a3a'], groundDay:['#3a1a3a','#2a0a2a','#1a001a'], groundNight:['#2a0a2a','#1a001a','#0a000a'], sun:'rgba(255,180,255,0.4)', tree:{trunk:'#3a2a4a',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,255,0.6)' },
        anniversary: { skyDay:['#2a2a0a','#3a3a1a','#4a4a2a'], skyNight:['#1a1a0a','#2a2a1a','#3a3a2a'], groundDay:['#2a2a0a','#1a1a00','#0a0a00'], groundNight:['#1a1a0a','#0a0a00','#050500'], sun:'rgba(255,215,0,0.4)', tree:{trunk:'#2a2a0a',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.6)' },
        eidFitr: { skyDay:['#2a3a2a','#3a4a3a','#4a5a4a'], skyNight:['#0a1a0a','#0a2a10','#0a3a18'], groundDay:['#2a3a2a','#1a2a1a','#0a1a0a'], groundNight:['#0a1a0a','#051005','#020502'], sun:'rgba(180,255,200,0.35)', tree:{trunk:'#2a3a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.6)' },
        eidAdha: { skyDay:['#3a2a1a','#4a3a2a','#5a4a3a'], skyNight:['#1a0a00','#2a1500','#3a2000'], groundDay:['#2a1a0a','#1a0a00','#0a0500'], groundNight:['#1a0a00','#0a0500','#050000'], sun:'rgba(255,215,0,0.4)', tree:{trunk:'#2a1a0a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.7)' },
        yalda: { skyDay:['#1a0505','#2a0a0a','#3a1515'], skyNight:['#0a0202','#1a0505','#2a0a0a'], groundDay:['#2a0a0a','#1a0505','#0a0202'], groundNight:['#0a0202','#050101','#000000'], sun:'rgba(255,100,100,0.3)', tree:{trunk:'#1a0505',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.7)' },
        valentine: { skyDay:['#3a2a3a','#4a3a4a','#5a4a5a'], skyNight:['#1a0a1a','#2a0a2a','#3a1a3a'], groundDay:['#2a1a2a','#1a0a1a','#0a000a'], groundNight:['#1a0a1a','#0a000a','#050005'], sun:'rgba(255,150,200,0.4)', tree:{trunk:'#2a1a2a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.7)' }
    },
    volcano: {
        spring: { skyDay:['#6a3a2a','#7a4a3a','#8a5a4a'], skyNight:['#2a0a0a','#3a0a0a','#4a0a0a'], groundDay:['#3a1a0a','#2a0a0a','#1a0a0a'], groundNight:['#1a0a0a','#0a0a0a','#050000'], sun:'rgba(255,180,200,0.5)', tree:{trunk:'#3a1a0a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#00e5ff', cactus:'#ff9ec7', skyStars:'rgba(255,220,180,0.3)' },
        summer: { skyDay:['#4a1a0a','#6a2a0a','#8a3a0a'], skyNight:['#2a0a0a','#3a0a0a','#4a0a0a'], groundDay:['#2a1a0a','#1a0a0a','#0a0a0a'], groundNight:['#1a0a0a','#0a0a0a','#050000'], sun:'rgba(255,150,100,0.6)', tree:{trunk:'#3a1a0a',main:'#dc2626',light:'#ef4444',dark:'#991b1b'}, rock:'#00e5ff', cactus:'#00e5ff', skyStars:'rgba(255,200,150,0.3)' },
        autumn: { skyDay:['#3a1a0a','#4a2a0a','#5a3a1a'], skyNight:['#1a0a0a','#2a0a0a','#3a0a0a'], groundDay:['#2a1a0a','#1a0a0a','#0a0a0a'], groundNight:['#1a0a0a','#0a0a0a','#050000'], sun:'rgba(255,160,100,0.5)', tree:{trunk:'#3a1a0a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#00e5ff', cactus:'#00e5ff', skyStars:'rgba(255,220,180,0.3)' },
        winter: { skyDay:['#4a4a5a','#5a5a6a','#6a6a7a'], skyNight:['#1a1a2a','#2a2a3a','#3a3a4a'], groundDay:['#3a3a4a','#2a2a3a','#1a1a2a'], groundNight:['#1a1a2a','#0a0a1a','#05000a'], sun:'rgba(220,235,255,0.4)', tree:{trunk:'#3a2a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(220,235,255,0.4)' },
        christmas: { skyDay:['#2a1a1a','#3a2a2a','#4a3a3a'], skyNight:['#1a0a0a','#2a0a0a','#3a0a0a'], groundDay:['#3a2a2a','#2a1a1a','#1a0a0a'], groundNight:['#2a0a0a','#1a0000','#0a0000'], sun:'rgba(255,220,180,0.4)', tree:{trunk:'#1a0a0a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,220,180,0.5)' },
        nowruz: { skyDay:['#5a4a2a','#6a5a3a','#7a6a4a'], skyNight:['#2a1a0a','#3a2a1a','#4a3a2a'], groundDay:['#4a3a1a','#3a2a0a','#2a1a00'], groundNight:['#2a1a0a','#1a0a00','#0a0000'], sun:'rgba(255,240,180,0.6)', tree:{trunk:'#3a1a0a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,240,180,0.4)' },
        birthday: { skyDay:['#4a1a2a','#5a2a3a','#6a3a4a'], skyNight:['#2a0a1a','#3a0a2a','#4a0a3a'], groundDay:['#3a1a2a','#2a0a1a','#1a000a'], groundNight:['#2a0a1a','#1a000a','#0a0000'], sun:'rgba(255,180,220,0.5)', tree:{trunk:'#3a1a2a',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,220,0.5)' },
        anniversary: { skyDay:['#4a2a0a','#5a3a1a','#6a4a2a'], skyNight:['#2a1a00','#3a2a0a','#4a3a1a'], groundDay:['#3a2a0a','#2a1a00','#1a0a00'], groundNight:['#2a1a00','#1a0a00','#0a0000'], sun:'rgba(255,215,0,0.5)', tree:{trunk:'#3a1a0a',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.5)' },
        eidFitr: { skyDay:['#5a4a2a','#6a5a3a','#7a6a4a'], skyNight:['#2a1a0a','#3a2a1a','#4a3a2a'], groundDay:['#3a2a0a','#2a1a00','#1a0a00'], groundNight:['#1a0a00','#0a0500','#050000'], sun:'rgba(255,240,180,0.6)', tree:{trunk:'#3a1a0a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        eidAdha: { skyDay:['#6a3a0a','#7a4a1a','#8a5a2a'], skyNight:['#2a0a00','#3a1a00','#4a2a0a'], groundDay:['#3a1a00','#2a0a00','#1a0500'], groundNight:['#1a0500','#0a0000','#050000'], sun:'rgba(255,200,100,0.7)', tree:{trunk:'#3a1a00',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        yalda: { skyDay:['#4a1a0a','#5a2a0a','#6a3a1a'], skyNight:['#2a0a05','#3a0a0a','#4a1a1a'], groundDay:['#3a0a05','#2a0505','#1a0202'], groundNight:['#1a0202','#0a0101','#050000'], sun:'rgba(255,100,50,0.7)', tree:{trunk:'#2a0a05',main:'#dc2626',light:'#ef4444',dark:'#991b1b'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,100,0.5)' },
        valentine: { skyDay:['#5a1a1a','#6a2a1a','#7a3a2a'], skyNight:['#2a0505','#3a0a0a','#4a1515'], groundDay:['#3a0a0a','#2a0505','#1a0202'], groundNight:['#1a0202','#0a0101','#050000'], sun:'rgba(255,100,100,0.6)', tree:{trunk:'#2a0505',main:'#ec4899',light:'#f472b6',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,150,150,0.5)' }
    },
    ocean: {
        spring: { skyDay:['#6ac8d8','#8ad0e0','#aad8e8'], skyNight:['#0a2a3a','#1a3a4a','#2a4a5a'], groundDay:['#f5e0a0','#f0d090','#e8c880'], groundNight:['#2a3a2a','#1a2a1a','#0a1a0a'], sun:'rgba(255,220,220,0.7)', tree:{trunk:'#4a3a2a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        summer: { skyDay:['#4aa8c8','#6ab8d8','#8ac8e8'], skyNight:['#0a1a30','#0a2a40','#0a3a50'], groundDay:['#f4d090','#e8c880','#dcc070'], groundNight:['#2a3a2a','#1a2a1a','#0a1a0a'], sun:'rgba(255,250,200,0.85)', tree:{trunk:'#4a3a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        autumn: { skyDay:['#d8a888','#e0b898','#e8c8a8'], skyNight:['#2a1a1a','#3a2a2a','#4a3a3a'], groundDay:['#e8c880','#d8b870','#c8a860'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,200,160,0.7)', tree:{trunk:'#4a3a2a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,220,180,0.3)' },
        winter: { skyDay:['#a8d8f0','#c0e0f5','#d8e8fa'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#e8f0f5','#d8e0e8','#c8d0d8'], groundNight:['#3a4a5a','#2a3a4a','#1a2a3a'], sun:'rgba(220,240,255,0.6)', tree:{trunk:'#5a4a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(220,235,255,0.4)' },
        christmas: { skyDay:['#1a2a3a','#2a3a4a','#3a4a5a'], skyNight:['#0a1a2a','#1a2a3a','#2a3a4a'], groundDay:['#e8f0f5','#dce8f0','#d0dce8'], groundNight:['#3a4a5a','#2a3a4a','#1a2a3a'], sun:'rgba(255,220,180,0.5)', tree:{trunk:'#1a2a1a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,255,255,0.6)' },
        nowruz: { skyDay:['#6ae0e0','#8ae8e8','#aaf0f0'], skyNight:['#0a2a2a','#1a3a3a','#2a4a4a'], groundDay:['#a8e070','#98d060','#88c050'], groundNight:['#2a3a2a','#1a2a1a','#0a1a0a'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#4a3a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,255,255,0.3)' },
        birthday: { skyDay:['#ffc8e0','#ffd0e8','#ffd8f0'], skyNight:['#3a1a2a','#4a2a3a','#5a3a4a'], groundDay:['#ffd0e0','#ffc0d0','#ffb0c0'], groundNight:['#3a1a2a','#2a0a1a','#1a000a'], sun:'rgba(255,180,220,0.8)', tree:{trunk:'#a855f7',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,220,0.5)' },
        anniversary: { skyDay:['#ffed4e','#fff59d','#fff9c4'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#ffd700','#ffed4e','#fff59d'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,215,0,0.9)', tree:{trunk:'#4a3a2a',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.5)' },
        eidFitr: { skyDay:['#6ae0d8','#8ae8e0','#aaf0e8'], skyNight:['#0a2a2a','#0a3a3a','#0a4a4a'], groundDay:['#a8e8c0','#98d8b0','#88c8a0'], groundNight:['#0a2a1a','#051a0a','#020a05'], sun:'rgba(255,250,200,0.85)', tree:{trunk:'#4a3a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,220,0.5)' },
        eidAdha: { skyDay:['#c8e0e0','#d8e8e8','#e8f0f0'], skyNight:['#1a2a2a','#2a3a3a','#3a4a4a'], groundDay:['#f0e0a8','#e0d090','#d0c078'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,250,200,0.9)', tree:{trunk:'#4a3a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        yalda: { skyDay:['#3a1a2a','#4a2a3a','#5a3a4a'], skyNight:['#1a050a','#2a0a15','#3a1520'], groundDay:['#8a4a5a','#7a3a4a','#6a2a3a'], groundNight:['#2a0a15','#1a050a','#0a0205'], sun:'rgba(255,150,180,0.6)', tree:{trunk:'#3a1a2a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,180,0.5)' },
        valentine: { skyDay:['#c8d8e8','#d8e0f0','#e8e8f8'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#f5d8c0','#f5c8b0','#f5b8a0'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,220,220,0.85)', tree:{trunk:'#4a3a2a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.5)' }
    },
    desert: {
        spring: { skyDay:['#f5c090','#f8d0a8','#fbe0c0'], skyNight:['#2a1a0a','#3a2a0a','#4a3a0a'], groundDay:['#e0c080','#d0b070','#c0a060'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,230,200,0.75)', tree:{trunk:'#6a4a2a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,220,180,0.2)' },
        summer: { skyDay:['#e8a050','#f0b060','#f8c070'], skyNight:['#2a1a0a','#3a2a0a','#4a3a0a'], groundDay:['#d8b060','#c8a050','#b89040'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,245,180,0.85)', tree:{trunk:'#6a4a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,200,150,0.2)' },
        autumn: { skyDay:['#e88850','#f09860','#f8a870'], skyNight:['#2a1a0a','#3a2a1a','#4a3a2a'], groundDay:['#c8a050','#b89040','#a88030'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,200,160,0.75)', tree:{trunk:'#6a4a2a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,220,180,0.3)' },
        winter: { skyDay:['#d8d8e0','#e0e0e8','#e8e8f0'], skyNight:['#2a2a3a','#3a3a4a','#4a4a5a'], groundDay:['#e8e8f0','#d8d8e0','#c8c8d0'], groundNight:['#4a4a5a','#3a3a4a','#2a2a3a'], sun:'rgba(230,240,255,0.6)', tree:{trunk:'#5a4a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(220,235,255,0.45)' },
        christmas: { skyDay:['#2a1a0a','#3a2a0a','#4a3a0a'], skyNight:['#1a0a00','#2a1a00','#3a2a0a'], groundDay:['#f5f5f5','#ebebeb','#e0e0e0'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,220,180,0.4)', tree:{trunk:'#3a2a1a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,255,255,0.5)' },
        nowruz: { skyDay:['#f8e8b0','#faf0c0','#fcf5d0'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#c8d870','#b8c860','#a8b850'], groundNight:['#2a2a0a','#1a1a00','#0a0a00'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#6a4a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,240,200,0.3)' },
        birthday: { skyDay:['#ffd0e0','#ffd8e8','#ffe0f0'], skyNight:['#3a2a0a','#4a3a0a','#5a4a1a'], groundDay:['#f5c8d0','#f5b8c0','#f5a8b0'], groundNight:['#3a1a1a','#2a0a0a','#1a0000'], sun:'rgba(255,180,220,0.75)', tree:{trunk:'#a855f7',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,220,0.5)' },
        anniversary: { skyDay:['#ffed4e','#fff59d','#fff9c4'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#ffd700','#ffed4e','#fff59d'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,215,0,0.9)', tree:{trunk:'#a855f7',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.4)' },
        eidFitr: { skyDay:['#f5e8b0','#f8f0c0','#fbf5d0'], skyNight:['#2a2a1a','#3a3a2a','#4a4a3a'], groundDay:['#d8d080','#c8c070','#b8b060'], groundNight:['#2a2a0a','#1a1a00','#0a0a00'], sun:'rgba(255,250,180,0.85)', tree:{trunk:'#6a5a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(220,255,200,0.5)' },
        eidAdha: { skyDay:['#ffd870','#ffe090','#ffe8b0'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#e8b850','#d8a840','#c89830'], groundNight:['#3a2a00','#2a1a00','#1a0a00'], sun:'rgba(255,240,100,0.95)', tree:{trunk:'#6a4a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        yalda: { skyDay:['#5a2a0a','#6a3a1a','#7a4a2a'], skyNight:['#2a0a05','#3a1a0a','#4a2a1a'], groundDay:['#8a4a2a','#7a3a1a','#6a2a0a'], groundNight:['#2a0a05','#1a0502','#0a0200'], sun:'rgba(255,150,100,0.7)', tree:{trunk:'#4a1a0a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,100,0.5)' },
        valentine: { skyDay:['#ffd8b0','#ffe0c0','#ffe8d0'], skyNight:['#3a2a1a','#4a3a2a','#5a4a3a'], groundDay:['#e8b898','#d8a888','#c89878'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,220,180,0.85)', tree:{trunk:'#8a5a3a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,180,0.5)' }
    },
    magic: {
        spring: { skyDay:['#d8a8c8','#e0b8d8','#e8c8e8'], skyNight:['#2a1a3a','#3a2a4a','#4a3a5a'], groundDay:['#5a3a5a','#4a2a4a','#3a1a3a'], groundNight:['#1a0a1a','#0a000a','#050005'], sun:'rgba(255,200,240,0.7)', tree:{trunk:'#4a2a4a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#00e5ff', cactus:'#ffd700', skyStars:'rgba(255,220,255,0.4)' },
        summer: { skyDay:['#b888d8','#c898e0','#d8a8e8'], skyNight:['#1a0a2a','#2a0a3a','#3a0a4a'], groundDay:['#4a2a5a','#3a1a4a','#2a0a3a'], groundNight:['#1a0a1a','#0a000a','#050005'], sun:'rgba(220,180,255,0.75)', tree:{trunk:'#4a2a4a',main:'#818cf8',light:'#a5b4fc',dark:'#6366f1'}, rock:'#ffd700', cactus:'#00e5ff', skyStars:'rgba(220,180,255,0.5)' },
        autumn: { skyDay:['#c888a8','#d898b8','#e8a8c8'], skyNight:['#2a0a1a','#3a0a2a','#4a0a3a'], groundDay:['#4a2a4a','#3a1a3a','#2a0a2a'], groundNight:['#1a0a1a','#0a000a','#050005'], sun:'rgba(255,180,220,0.7)', tree:{trunk:'#4a2a4a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#00e5ff', cactus:'#ffd700', skyStars:'rgba(255,200,220,0.4)' },
        winter: { skyDay:['#b8c8e8','#c8d8f0','#d8e8f8'], skyNight:['#1a1a3a','#2a2a4a','#3a3a5a'], groundDay:['#4a4a6a','#3a3a5a','#2a2a4a'], groundNight:['#1a1a2a','#0a0a1a','#050005'], sun:'rgba(220,230,255,0.65)', tree:{trunk:'#4a3a5a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ffd700', cactus:'#00e5ff', skyStars:'rgba(220,230,255,0.5)' },
        christmas: { skyDay:['#1a1a3a','#2a2a4a','#3a3a5a'], skyNight:['#0a0a2a','#1a1a3a','#2a2a4a'], groundDay:['#3a3a5a','#2a2a4a','#1a1a3a'], groundNight:['#1a1a2a','#0a0a1a','#050005'], sun:'rgba(220,230,255,0.5)', tree:{trunk:'#2a1a3a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,220,255,0.6)' },
        nowruz: { skyDay:['#d8e8c8','#e0f0d0','#e8f8d8'], skyNight:['#2a3a2a','#3a4a3a','#4a5a4a'], groundDay:['#6a5a6a','#5a4a5a','#4a3a4a'], groundNight:['#1a2a1a','#0a1a0a','#050005'], sun:'rgba(255,240,180,0.8)', tree:{trunk:'#4a2a4a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(220,255,220,0.5)' },
        birthday: { skyDay:['#e8a8d8','#f0b8e0','#f8c8e8'], skyNight:['#3a1a3a','#4a2a4a','#5a3a5a'], groundDay:['#6a4a6a','#5a3a5a','#4a2a4a'], groundNight:['#2a0a2a','#1a001a','#0a000a'], sun:'rgba(255,180,255,0.75)', tree:{trunk:'#4a2a4a',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,255,0.6)' },
        anniversary: { skyDay:['#ffed4e','#fff59d','#fff9c4'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#6a5a3a','#5a4a2a','#4a3a1a'], groundNight:['#2a1a0a','#1a0a00','#0a0000'], sun:'rgba(255,215,0,0.85)', tree:{trunk:'#4a2a4a',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.6)' },
        eidFitr: { skyDay:['#c8e8c8','#d8f0d8','#e8f8e8'], skyNight:['#0a2a1a','#1a3a2a','#2a4a3a'], groundDay:['#3a5a3a','#2a4a2a','#1a3a1a'], groundNight:['#0a1a0a','#051005','#020502'], sun:'rgba(200,255,220,0.8)', tree:{trunk:'#3a4a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(200,255,220,0.6)' },
        eidAdha: { skyDay:['#f0d8a8','#f8e0b8','#ffe8c8'], skyNight:['#3a2a1a','#4a3a2a','#5a4a3a'], groundDay:['#5a4a3a','#4a3a2a','#3a2a1a'], groundNight:['#2a1a0a','#1a0a00','#0a0500'], sun:'rgba(255,215,150,0.85)', tree:{trunk:'#4a3a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,150,0.7)' },
        yalda: { skyDay:['#3a0a2a','#4a1a3a','#5a2a4a'], skyNight:['#1a020a','#2a0515','#3a0a20'], groundDay:['#4a1a3a','#3a0a2a','#2a051a'], groundNight:['#1a020a','#0a0105','#050002'], sun:'rgba(255,100,180,0.5)', tree:{trunk:'#2a0a1a',main:'#ec4899',light:'#f472b6',dark:'#be185d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,200,0.6)' },
        valentine: { skyDay:['#e8c8e0','#f0d8e8','#f8e8f0'], skyNight:['#2a1a2a','#3a2a3a','#4a3a4a'], groundDay:['#5a3a5a','#4a2a4a','#3a1a3a'], groundNight:['#1a0a1a','#0a000a','#050005'], sun:'rgba(255,180,230,0.8)', tree:{trunk:'#4a2a4a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,230,0.6)' }
    },
    toon: {
        spring: { skyDay:['#ffd6e8','#ffe0ec','#ffeaf2'], skyNight:['#3a2a4a','#4a3a5a','#5a4a6a'], groundDay:['#8ad870','#7ac860','#6ab850'], groundNight:['#2a1a3a','#1a0a2a','#0a001a'], sun:'rgba(255,240,200,0.9)', tree:{trunk:'#6a4a2a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        summer: { skyDay:['#87CEEB','#a0d8f0','#b8e0f5'], skyNight:['#1a1a3a','#2a2a4a','#3a3a5a'], groundDay:['#4ade80','#3ab870','#2aa060'], groundNight:['#1a2a1a','#0a1a0a','#050a05'], sun:'rgba(255,240,120,0.9)', tree:{trunk:'#5a3a1a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(255,255,255,0.2)' },
        autumn: { skyDay:['#ffa860','#ffb870','#ffc880'], skyNight:['#3a1a0a','#4a2a1a','#5a3a2a'], groundDay:['#d8a850','#c89840','#b88830'], groundNight:['#2a1a0a','#1a0a00','#0a0000'], sun:'rgba(255,230,160,0.85)', tree:{trunk:'#6a4a2a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#8b5cf6', cactus:'#00e5ff', skyStars:'rgba(255,220,180,0.3)' },
        winter: { skyDay:['#d8e8f5','#e0e8fa','#e8f0ff'], skyNight:['#2a3a4a','#3a4a5a','#4a5a6a'], groundDay:['#e8f0f5','#d8e0e8','#c8d0d8'], groundNight:['#4a5a6a','#3a4a5a','#2a3a4a'], sun:'rgba(230,240,255,0.75)', tree:{trunk:'#5a4a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#ff5722', cactus:'#00e5ff', skyStars:'rgba(220,235,255,0.5)' },
        christmas: { skyDay:['#3a4a5a','#4a5a6a','#5a6a7a'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#f0f5fa','#e8f0f8','#dce8f0'], groundNight:['#3a4a5a','#2a3a4a','#1a2a3a'], sun:'rgba(255,220,180,0.5)', tree:{trunk:'#3a2a1a',main:'#1a5a1a',light:'#2a7a2a',dark:'#0a3a0a'}, rock:'#dc2626', cactus:'#22c55e', skyStars:'rgba(255,255,255,0.55)' },
        nowruz: { skyDay:['#c8f0d0','#d8f8e0','#e8fff0'], skyNight:['#2a3a2a','#3a4a3a','#4a5a4a'], groundDay:['#8ad870','#7ac860','#6ab850'], groundNight:['#1a2a1a','#0a1a0a','#050a05'], sun:'rgba(255,240,180,0.9)', tree:{trunk:'#6a4a2a',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,255,255,0.3)' },
        birthday: { skyDay:['#ffb8d8','#ffc8e0','#ffd8e8'], skyNight:['#4a2a4a','#5a3a5a','#6a4a6a'], groundDay:['#ffd0e0','#ffc0d0','#ffb0c0'], groundNight:['#3a1a3a','#2a0a2a','#1a001a'], sun:'rgba(255,180,220,0.9)', tree:{trunk:'#a855f7',main:'#ff69b4',light:'#ffd700',dark:'#ec4899'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,200,220,0.5)' },
        anniversary: { skyDay:['#ffed4e','#fff59d','#fff9c4'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#ffd700','#ffed4e','#fff59d'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,215,0,0.95)', tree:{trunk:'#a855f7',main:'#ffd700',light:'#fff59d',dark:'#f59e0b'}, rock:'#ffd700', cactus:'#ff69b4', skyStars:'rgba(255,215,0,0.5)' },
        eidFitr: { skyDay:['#b8f0c8','#d0f8d8','#e8ffe8'], skyNight:['#1a3a2a','#2a4a3a','#3a5a4a'], groundDay:['#5ae878','#4ad868','#3ac858'], groundNight:['#0a2a1a','#051a0a','#020a05'], sun:'rgba(255,240,180,0.9)', tree:{trunk:'#4a3a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        eidAdha: { skyDay:['#fff0a8','#fff5c8','#fffae0'], skyNight:['#4a3a1a','#5a4a2a','#6a5a3a'], groundDay:['#f0c850','#e0b840','#d0a830'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,240,100,0.95)', tree:{trunk:'#6a4a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        yalda: { skyDay:['#4a1a2a','#5a2a3a','#6a3a4a'], skyNight:['#2a0515','#3a0a20','#4a152a'], groundDay:['#7a2a3a','#6a1a2a','#5a0a1a'], groundNight:['#2a0a15','#1a050a','#0a0205'], sun:'rgba(255,150,180,0.8)', tree:{trunk:'#3a1a2a',main:'#ec4899',light:'#f472b6',dark:'#be185d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,180,0.5)' },
        valentine: { skyDay:['#ffb8d8','#ffc8e0','#ffd8e8'], skyNight:['#4a2a3a','#5a3a4a','#6a4a5a'], groundDay:['#f5a8c0','#f598b0','#f588a0'], groundNight:['#3a1a2a','#2a0a1a','#1a000a'], sun:'rgba(255,180,220,0.9)', tree:{trunk:'#8a3a5a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.6)' }
    },
    cyberpunk: {
        spring: { skyDay:['#4a1a4a','#5a2a5a','#6a3a6a'], skyNight:['#1a0a2a','#2a0a3a','#3a0a4a'], groundDay:['#2a1a3a','#1a0a2a','#0a001a'], groundNight:['#0a001a','#05000a','#000000'], sun:'rgba(255,100,200,0.4)', tree:{trunk:'#2a1a3a',main:'#ff9ec7',light:'#ffc4dd',dark:'#e87aa8'}, rock:'#00ff88', cactus:'#00ffff', skyStars:'rgba(255,100,200,0.5)' },
        summer: { skyDay:['#2a1a4a','#3a2a5a','#4a3a6a'], skyNight:['#0a001a','#1a0a2a','#2a0a3a'], groundDay:['#1a1a2a','#2a2a3a','#3a3a4a'], groundNight:['#0a0a1a','#1a0a2a','#2a0a3a'], sun:'rgba(255,0,200,0.4)', tree:{trunk:'#2a1a3a',main:'#ff00ff',light:'#ff66ff',dark:'#cc00cc'}, rock:'#00ff88', cactus:'#ffff00', skyStars:'rgba(255,0,255,0.6)' },
        autumn: { skyDay:['#4a1a2a','#5a2a3a','#6a3a4a'], skyNight:['#1a0a0a','#2a0a1a','#3a0a2a'], groundDay:['#2a1a2a','#1a0a1a','#0a000a'], groundNight:['#0a000a','#050005','#000000'], sun:'rgba(255,100,100,0.4)', tree:{trunk:'#2a1a3a',main:'#f97316',light:'#fb923c',dark:'#c2410c'}, rock:'#00ff88', cactus:'#ffff00', skyStars:'rgba(255,100,150,0.5)' },
        winter: { skyDay:['#2a3a4a','#3a4a5a','#4a5a6a'], skyNight:['#0a0a1a','#1a0a2a','#2a0a3a'], groundDay:['#2a2a3a','#1a1a2a','#0a0a1a'], groundNight:['#0a0a1a','#05000a','#000000'], sun:'rgba(100,200,255,0.4)', tree:{trunk:'#2a1a3a',main:'#e0f2fe',light:'#ffffff',dark:'#bae6fd'}, rock:'#00ff88', cactus:'#00ffff', skyStars:'rgba(100,200,255,0.6)' },
        christmas: { skyDay:['#1a0a2a','#2a0a3a','#3a0a4a'], skyNight:['#0a001a','#1a0a2a','#2a0a3a'], groundDay:['#0a0a1a','#1a0a2a','#2a0a3a'], groundNight:['#0a001a','#05000a','#000000'], sun:'rgba(255,100,150,0.4)', tree:{trunk:'#0a001a',main:'#00ff88',light:'#66ffaa',dark:'#00cc66'}, rock:'#ff0044', cactus:'#00ffff', skyStars:'rgba(255,0,100,0.7)' },
        nowruz: { skyDay:['#1a3a2a','#2a4a3a','#3a5a4a'], skyNight:['#0a1a0a','#1a2a1a','#2a3a2a'], groundDay:['#0a1a0a','#1a2a1a','#2a3a2a'], groundNight:['#0a0a0a','#050505','#000000'], sun:'rgba(100,255,150,0.5)', tree:{trunk:'#0a1a0a',main:'#00ff88',light:'#66ffaa',dark:'#00cc66'}, rock:'#ffd700', cactus:'#ff00ff', skyStars:'rgba(100,255,150,0.6)' },
        birthday: { skyDay:['#4a0a4a','#5a1a5a','#6a2a6a'], skyNight:['#2a002a','#3a0a3a','#4a1a4a'], groundDay:['#2a0a2a','#1a001a','#0a000a'], groundNight:['#1a001a','#0a000a','#000000'], sun:'rgba(255,0,255,0.5)', tree:{trunk:'#2a0a2a',main:'#ff00ff',light:'#ff66ff',dark:'#cc00cc'}, rock:'#ff00aa', cactus:'#00ffff', skyStars:'rgba(255,0,255,0.7)' },
        anniversary: { skyDay:['#4a4a0a','#5a5a1a','#6a6a2a'], skyNight:['#2a2a00','#3a3a0a','#4a4a1a'], groundDay:['#1a1a00','#2a2a0a','#3a3a1a'], groundNight:['#0a0a00','#050500','#000000'], sun:'rgba(255,255,0,0.5)', tree:{trunk:'#2a2a0a',main:'#ffff00',light:'#ffff66',dark:'#cccc00'}, rock:'#ffff00', cactus:'#ff00ff', skyStars:'rgba(255,255,0,0.7)' },
        eidFitr: { skyDay:['#0a3a2a','#1a4a3a','#2a5a4a'], skyNight:['#0a1a10','#0a2a18','#0a3a20'], groundDay:['#0a2a1a','#0a1a10','#050a05'], groundNight:['#050a05','#020a02','#000000'], sun:'rgba(100,255,180,0.5)', tree:{trunk:'#0a1a10',main:'#00ff88',light:'#66ffaa',dark:'#00cc66'}, rock:'#00ff88', cactus:'#ffd700', skyStars:'rgba(100,255,180,0.7)' },
        eidAdha: { skyDay:['#4a3a0a','#5a4a1a','#6a5a2a'], skyNight:['#2a1a00','#3a2a00','#4a3a0a'], groundDay:['#2a1a00','#1a0a00','#0a0500'], groundNight:['#0a0500','#050200','#000000'], sun:'rgba(255,200,0,0.6)', tree:{trunk:'#1a0a00',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#ff0044', cactus:'#ffff00', skyStars:'rgba(255,200,0,0.8)' },
        yalda: { skyDay:['#2a0a1a','#3a0a2a','#4a0a3a'], skyNight:['#0a0205','#1a050a','#2a0a15'], groundDay:['#1a0205','#0a0102','#050001'], groundNight:['#050001','#020000','#000000'], sun:'rgba(255,0,100,0.4)', tree:{trunk:'#1a0205',main:'#ff2d55',light:'#ff6b8a',dark:'#b91c1c'}, rock:'#ff2d55', cactus:'#ff00ff', skyStars:'rgba(255,0,100,0.7)' },
        valentine: { skyDay:['#3a0a2a','#4a1a3a','#5a2a4a'], skyNight:['#1a0215','#2a0520','#3a0a2a'], groundDay:['#1a020a','#0a0105','#050002'], groundNight:['#050002','#020001','#000000'], sun:'rgba(255,0,150,0.5)', tree:{trunk:'#1a020a',main:'#ff2d8a',light:'#ff6ba8',dark:'#be185d'}, rock:'#f472b6', cactus:'#ff00ff', skyStars:'rgba(255,0,150,0.7)' }
    },
    aurora: {
        spring: { skyDay:['#1a2a3a','#2a3a4a','#0a1a2a'], skyNight:['#050a15','#0a1525','#0f1f35'], groundDay:['#1a3a2a','#2a4a3a','#0a2a1a'], groundNight:['#0a1a0a','#0f2a1a','#051505'], sun:'rgba(0,255,157,0.5)', tree:{trunk:'#1a3a2a',main:'#00ff9d',light:'#66ffcc',dark:'#00cc7a'}, rock:'#00e5ff', cactus:'#00ff9d', skyStars:'rgba(0,255,200,0.6)' },
        summer: { skyDay:['#1a2a4a','#2a3a5a','#0a1a3a'], skyNight:['#050a1a','#0a1530','#0f1f45'], groundDay:['#1a2a4a','#2a3a5a','#0a1a3a'], groundNight:['#0a0a1a','#0f152a','#050510'], sun:'rgba(0,229,255,0.5)', tree:{trunk:'#1a2a4a',main:'#00e5ff',light:'#66f0ff',dark:'#00b8cc'}, rock:'#a855f7', cactus:'#00e5ff', skyStars:'rgba(100,200,255,0.6)' },
        autumn: { skyDay:['#2a1a3a','#3a2a4a','#1a0a2a'], skyNight:['#1a0a1a','#2a1a2a','#3a1a3a'], groundDay:['#2a1a2a','#3a2a3a','#1a0a1a'], groundNight:['#1a0a0a','#2a1a1a','#0a0505'], sun:'rgba(255,107,157,0.5)', tree:{trunk:'#2a1a2a',main:'#ff6b9d',light:'#ff99bb',dark:'#cc4a7a'}, rock:'#a855f7', cactus:'#ff6b9d', skyStars:'rgba(255,150,200,0.6)' },
        winter: { skyDay:['#1a2a4a','#2a3a5a','#0a1a3a'], skyNight:['#050a20','#0a1535','#0f2045'], groundDay:['#2a3a5a','#3a4a6a','#1a2a4a'], groundNight:['#0a1020','#0f1a30','#050815'], sun:'rgba(200,230,255,0.6)', tree:{trunk:'#1a2a4a',main:'#a8e0ff',light:'#d0f0ff',dark:'#7ac0e0'}, rock:'#00e5ff', cactus:'#a8e0ff', skyStars:'rgba(200,230,255,0.7)' },
        christmas: { skyDay:['#1a0a0a','#2a1a1a','#0a0505'], skyNight:['#0a0505','#150a0a','#200f0f'], groundDay:['#1a2a1a','#2a3a2a','#0a1a0a'], groundNight:['#0a1a0a','#152a15','#051005'], sun:'rgba(255,50,50,0.5)', tree:{trunk:'#1a0a0a',main:'#00ff9d',light:'#66ffcc',dark:'#00cc7a'}, rock:'#ff3232', cactus:'#00ff9d', skyStars:'rgba(255,100,100,0.7)' },
        nowruz: { skyDay:['#1a2a1a','#2a3a2a','#0a1a0a'], skyNight:['#050a05','#0a150a','#0f200f'], groundDay:['#1a3a1a','#2a4a2a','#0a2a0a'], groundNight:['#0a1a0a','#152a15','#051005'], sun:'rgba(255,215,0,0.5)', tree:{trunk:'#1a3a1a',main:'#00ff9d',light:'#aaffcc',dark:'#00cc7a'}, rock:'#ffd700', cactus:'#00ff9d', skyStars:'rgba(200,255,150,0.6)' },
        birthday: { skyDay:['#2a1a3a','#3a2a4a','#1a0a2a'], skyNight:['#1a0a1a','#2a0a2a','#3a1a3a'], groundDay:['#2a1a3a','#3a2a4a','#1a0a2a'], groundNight:['#1a0a1a','#2a0a2a','#0a0510'], sun:'rgba(255,105,180,0.6)', tree:{trunk:'#2a1a3a',main:'#ff69b4',light:'#ff99cc',dark:'#cc4a8a'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,150,220,0.7)' },
        anniversary: { skyDay:['#2a1a0a','#3a2a1a','#1a0a05'], skyNight:['#1a0a00','#2a1a0a','#3a2a1a'], groundDay:['#2a1a0a','#3a2a1a','#1a0a05'], groundNight:['#1a0a00','#2a1a0a','#0a0500'], sun:'rgba(255,215,0,0.6)', tree:{trunk:'#2a1a0a',main:'#ffd700',light:'#ffee66',dark:'#cca800'}, rock:'#00ff9d', cactus:'#ffd700', skyStars:'rgba(255,220,100,0.7)' },
        eidFitr: { skyDay:['#0a2a1a','#1a3a2a','#052a15'], skyNight:['#020a05','#051a0a','#0a2a15'], groundDay:['#1a3a2a','#2a4a3a','#0a2a1a'], groundNight:['#0a1a0a','#152a15','#051005'], sun:'rgba(0,255,157,0.6)', tree:{trunk:'#0a2a1a',main:'#00ff9d',light:'#aaffdd',dark:'#00cc7a'}, rock:'#00e5ff', cactus:'#00ff9d', skyStars:'rgba(0,255,200,0.8)' },
        eidAdha: { skyDay:['#1a2a3a','#2a3a4a','#0a1a2a'], skyNight:['#050a10','#0a1520','#0f1f30'], groundDay:['#2a2a1a','#3a3a2a','#1a1a0a'], groundNight:['#1a1a00','#2a2a10','#0a0a00'], sun:'rgba(255,215,0,0.6)', tree:{trunk:'#2a2a1a',main:'#ffd700',light:'#ffee66',dark:'#cca800'}, rock:'#00e5ff', cactus:'#ffd700', skyStars:'rgba(255,220,100,0.7)' },
        yalda: { skyDay:['#2a0a1a','#3a0a2a','#1a0510'], skyNight:['#150005','#250010','#350520'], groundDay:['#2a0a1a','#3a1a2a','#1a0510'], groundNight:['#150005','#250010','#050000'], sun:'rgba(255,80,120,0.6)', tree:{trunk:'#2a0a1a',main:'#ff3232',light:'#ff6666',dark:'#cc0000'}, rock:'#a855f7', cactus:'#ff3232', skyStars:'rgba(255,100,150,0.8)' },
        valentine: { skyDay:['#2a1a2a','#3a2a3a','#1a0a1a'], skyNight:['#15051a','#250a2a','#350f3a'], groundDay:['#2a1a2a','#3a2a3a','#1a0a1a'], groundNight:['#150510','#250a1a','#050000'], sun:'rgba(255,105,180,0.7)', tree:{trunk:'#2a1a2a',main:'#ff69b4',light:'#ff99cc',dark:'#cc4a8a'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,150,220,0.8)' }
    },
    synthwave: {
        spring: { skyDay:['#2a1a3a','#3a2a4a','#1a0a2a'], skyNight:['#0a0515','#150a20','#200f2a'], groundDay:['#1a0a2a','#2a1a3a','#0a0515'], groundNight:['#0a0510','#150a1a','#05000a'], sun:'rgba(255,0,255,0.6)', tree:{trunk:'#1a0a2a',main:'#ff00ff',light:'#ff66ff',dark:'#cc00cc'}, rock:'#00d4ff', cactus:'#ff00ff', skyStars:'rgba(255,100,255,0.7)' },
        summer: { skyDay:['#2a1a0a','#3a2a1a','#1a0500'], skyNight:['#150500','#250a00','#350f0a'], groundDay:['#2a0a1a','#3a1a2a','#1a0510'], groundNight:['#150005','#25000a','#050000'], sun:'rgba(255,107,0,0.7)', tree:{trunk:'#2a0a1a',main:'#ff6b00',light:'#ff9933',dark:'#cc5500'}, rock:'#ff00ff', cactus:'#ff6b00', skyStars:'rgba(255,150,100,0.7)' },
        autumn: { skyDay:['#2a0a2a','#3a1a3a','#1a0515'], skyNight:['#150015','#250a20','#350f2a'], groundDay:['#2a0a1a','#3a1a2a','#1a0510'], groundNight:['#150005','#25000a','#050000'], sun:'rgba(255,107,0,0.6)', tree:{trunk:'#2a0a1a',main:'#ff6b00',light:'#ff9933',dark:'#cc5500'}, rock:'#ff00ff', cactus:'#ff6b00', skyStars:'rgba(255,100,200,0.7)' },
        winter: { skyDay:['#0a1a2a','#1a2a3a','#051520'], skyNight:['#020a15','#051020','#0a152a'], groundDay:['#0a1a2a','#1a2a3a','#051015'], groundNight:['#020a10','#050f1a','#00050a'], sun:'rgba(0,212,255,0.7)', tree:{trunk:'#0a1a2a',main:'#00d4ff',light:'#66e5ff',dark:'#00a8cc'}, rock:'#ff00ff', cactus:'#00d4ff', skyStars:'rgba(100,200,255,0.8)' },
        christmas: { skyDay:['#2a0a0a','#3a1a1a','#1a0505'], skyNight:['#150000','#250505','#350a0a'], groundDay:['#0a1a0a','#1a2a1a','#051005'], groundNight:['#000a00','#051505','#000500'], sun:'rgba(255,0,0,0.6)', tree:{trunk:'#0a1a0a',main:'#00ff00',light:'#66ff66',dark:'#00cc00'}, rock:'#ff00ff', cactus:'#00ff00', skyStars:'rgba(255,100,100,0.8)' },
        nowruz: { skyDay:['#0a1a0a','#1a2a1a','#051005'], skyNight:['#000a00','#051505','#0a200a'], groundDay:['#0a1a0a','#1a2a1a','#051005'], groundNight:['#000500','#051005','#000500'], sun:'rgba(255,215,0,0.7)', tree:{trunk:'#0a1a0a',main:'#00ff9d',light:'#66ffcc',dark:'#00cc7a'}, rock:'#ff00ff', cactus:'#00ff9d', skyStars:'rgba(100,255,150,0.8)' },
        birthday: { skyDay:['#2a0a2a','#3a0a3a','#1a0015'], skyNight:['#150015','#25001a','#35001f'], groundDay:['#2a0a2a','#3a0a3a','#1a0015'], groundNight:['#15000a','#250015','#050000'], sun:'rgba(255,0,255,0.7)', tree:{trunk:'#2a0a2a',main:'#ff00ff',light:'#ff66ff',dark:'#cc00cc'}, rock:'#00d4ff', cactus:'#ff00ff', skyStars:'rgba(255,100,255,0.8)' },
        anniversary: { skyDay:['#1a1a0a','#2a2a1a','#0a0a00'], skyNight:['#0a0a00','#1a1a05','#2a2a0a'], groundDay:['#1a1a0a','#2a2a1a','#0a0a00'], groundNight:['#0a0a00','#1a1a05','#050500'], sun:'rgba(255,255,0,0.7)', tree:{trunk:'#1a1a0a',main:'#ffff00',light:'#ffff66',dark:'#cccc00'}, rock:'#ff00ff', cactus:'#ffff00', skyStars:'rgba(255,255,100,0.8)' },
        eidFitr: { skyDay:['#0a1a1a','#1a2a2a','#051010'], skyNight:['#000a0a','#051515','#0a2020'], groundDay:['#0a1a1a','#1a2a2a','#051010'], groundNight:['#000505','#051010','#000500'], sun:'rgba(0,255,157,0.7)', tree:{trunk:'#0a1a1a',main:'#00ff9d',light:'#66ffcc',dark:'#00cc7a'}, rock:'#00d4ff', cactus:'#00ff9d', skyStars:'rgba(100,255,200,0.8)' },
        eidAdha: { skyDay:['#2a1a0a','#3a2a1a','#1a0500'], skyNight:['#150500','#250a00','#350f05'], groundDay:['#1a1a0a','#2a2a1a','#0a0a00'], groundNight:['#0a0500','#150a00','#050000'], sun:'rgba(255,215,0,0.7)', tree:{trunk:'#1a1a0a',main:'#ffd700',light:'#ffee66',dark:'#cca800'}, rock:'#ff00ff', cactus:'#ffd700', skyStars:'rgba(255,220,100,0.8)' },
        yalda: { skyDay:['#2a0a1a','#3a0a2a','#1a0010'], skyNight:['#150005','#25000f','#35001a'], groundDay:['#2a0a1a','#3a0a2a','#1a0010'], groundNight:['#150005','#25000a','#050000'], sun:'rgba(255,50,80,0.7)', tree:{trunk:'#2a0a1a',main:'#ff3232',light:'#ff6666',dark:'#cc0000'}, rock:'#ff00ff', cactus:'#ff3232', skyStars:'rgba(255,100,150,0.8)' },
        valentine: { skyDay:['#2a0a1a','#3a0a2a','#1a0010'], skyNight:['#15000a','#250015','#350020'], groundDay:['#2a0a1a','#3a0a2a','#1a0010'], groundNight:['#15000a','#250015','#050000'], sun:'rgba(255,0,150,0.7)', tree:{trunk:'#2a0a1a',main:'#ff0080',light:'#ff66b3',dark:'#cc0066'}, rock:'#00d4ff', cactus:'#ff0080', skyStars:'rgba(255,100,180,0.8)' }
    },
    mono: {
        spring:    { skyDay:['#fafafa','#f2f2f2','#eaeaea'], skyNight:['#1a1a1a','#222222','#2a2a2a'], groundDay:['#d8d8d8','#cdcdcd','#c2c2c2'], groundNight:['#2a2a2a','#222222','#1a1a1a'], sun:'rgba(230,230,230,0.55)', tree:{trunk:'#444444',main:'#aaaaaa',light:'#dddddd',dark:'#777777'}, rock:'#888888', cactus:'#bbbbbb', skyStars:'rgba(0,0,0,0.08)' },
        summer:    { skyDay:['#f0f0f0','#e8e8e8','#e0e0e0'], skyNight:['#151515','#1d1d1d','#252525'], groundDay:['#cccccc','#c0c0c0','#b4b4b4'], groundNight:['#252525','#1d1d1d','#151515'], sun:'rgba(210,210,210,0.65)', tree:{trunk:'#3a3a3a',main:'#999999',light:'#cccccc',dark:'#666666'}, rock:'#777777', cactus:'#aaaaaa', skyStars:'rgba(0,0,0,0.1)' },
        autumn:    { skyDay:['#e8e4e0','#dedad5','#d4cfc8'], skyNight:['#1e1c1a','#262320','#2e2a26'], groundDay:['#c0b8b0','#b4aca2','#a89f94'], groundNight:['#2e2a26','#262320','#1e1c1a'], sun:'rgba(220,210,200,0.6)', tree:{trunk:'#3a322a',main:'#8a8070',light:'#b8ae9e',dark:'#6a6050'}, rock:'#7a7060', cactus:'#a89e8e', skyStars:'rgba(0,0,0,0.1)' },
        winter:    { skyDay:['#ffffff','#f8f8f8','#f0f0f0'], skyNight:['#2a2a2a','#333333','#3c3c3c'], groundDay:['#f0f0f0','#e8e8e8','#e0e0e0'], groundNight:['#3c3c3c','#333333','#2a2a2a'], sun:'rgba(255,255,255,0.65)', tree:{trunk:'#555555',main:'#e0e0e0',light:'#ffffff',dark:'#b0b0b0'}, rock:'#999999', cactus:'#cccccc', skyStars:'rgba(255,255,255,0.3)' },
        christmas: { skyDay:['#1a1a1a','#222222','#2a2a2a'], skyNight:['#0a0a0a','#121212','#1a1a1a'], groundDay:['#e8e8e8','#dcdcdc','#d0d0d0'], groundNight:['#2a2a2a','#222222','#1a1a1a'], sun:'rgba(200,200,200,0.45)', tree:{trunk:'#2a2a2a',main:'#505050',light:'#808080',dark:'#303030'}, rock:'#666666', cactus:'#888888', skyStars:'rgba(255,255,255,0.6)' },
        nowruz:    { skyDay:['#f5f5f5','#eeeeee','#e6e6e6'], skyNight:['#1a1a1a','#222222','#2a2a2a'], groundDay:['#c8c8c8','#bcbcbc','#b0b0b0'], groundNight:['#2a2a2a','#222222','#1a1a1a'], sun:'rgba(240,240,240,0.7)', tree:{trunk:'#3a3a3a',main:'#a0a0a0',light:'#cccccc',dark:'#707070'}, rock:'#888888', cactus:'#b0b0b0', skyStars:'rgba(0,0,0,0.08)' },
        birthday:  { skyDay:['#f0eef2','#e8e6ec','#e0dee4'], skyNight:['#22202a','#2a2832','#322f3a'], groundDay:['#d0ccd4','#c4c0c8','#b8b4bc'], groundNight:['#322f3a','#2a2832','#22202a'], sun:'rgba(230,225,235,0.65)', tree:{trunk:'#4a4450',main:'#a8a2b0',light:'#d4cedc',dark:'#7a7480'}, rock:'#8a8490', cactus:'#b0aab8', skyStars:'rgba(255,255,255,0.4)' },
        anniversary:{ skyDay:['#f5f0e0','#ece8d5','#e3deca'], skyNight:['#2a2620','#322e26','#3a352c'], groundDay:['#d5ccb0','#c9c0a4','#bdb498'], groundNight:['#3a352c','#322e26','#2a2620'], sun:'rgba(240,230,200,0.65)', tree:{trunk:'#4a4230',main:'#b0a680',light:'#d8ccaa',dark:'#807660'}, rock:'#9a9070', cactus:'#c0b696', skyStars:'rgba(255,240,200,0.4)' },
        eidFitr:   { skyDay:['#e8f0e8','#dee8de','#d4e0d4'], skyNight:['#1a2a1a','#1e2e1e','#223222'], groundDay:['#b8c8b8','#acbcac','#a0b0a0'], groundNight:['#223222','#1e2e1e','#1a2a1a'], sun:'rgba(230,240,230,0.7)', tree:{trunk:'#304030',main:'#809880',light:'#b0c8b0',dark:'#608060'}, rock:'#709070', cactus:'#98b898', skyStars:'rgba(200,255,200,0.3)' },
        eidAdha:   { skyDay:['#f0ead5','#e8e2c8','#e0dabb'], skyNight:['#2a2416','#322c1e','#3a3426'], groundDay:['#c8c0a0','#bcb494','#b0a888'], groundNight:['#3a3426','#322c1e','#2a2416'], sun:'rgba(245,235,190,0.7)', tree:{trunk:'#3e3626',main:'#a89870',light:'#d0c49c',dark:'#786a4c'}, rock:'#8e8060', cactus:'#b6a888', skyStars:'rgba(255,240,180,0.5)' },
        yalda:     { skyDay:['#1a0a0a','#221010','#2a1616'], skyNight:['#0a0202','#120505','#1a0a0a'], groundDay:['#4a2828','#422222','#3a1c1c'], groundNight:['#1a0a0a','#120505','#0a0202'], sun:'rgba(200,120,120,0.4)', tree:{trunk:'#2a0a0a',main:'#6a3a3a',light:'#9a6060',dark:'#4a2020'}, rock:'#7a4040', cactus:'#a06060', skyStars:'rgba(255,150,150,0.5)' },
        valentine: { skyDay:['#f5eef2','#ede6ec','#e5dee4'], skyNight:['#2a202a','#322832','#3a2f3a'], groundDay:['#d4c8d0','#c8bcc4','#bcb0b8'], groundNight:['#3a2f3a','#322832','#2a202a'], sun:'rgba(240,220,230,0.65)', tree:{trunk:'#4a3e48',main:'#b0a0b0',light:'#d8c8d8',dark:'#807080'}, rock:'#9a8a9a', cactus:'#c0b0c0', skyStars:'rgba(255,200,220,0.4)' }
    },
    sepia: {
        spring:    { skyDay:['#f4ecd8','#ece2cc','#e4d8c0'], skyNight:['#2a221b','#322a21','#3a3227'], groundDay:['#d4c4a8','#c8b89c','#bca890'], groundNight:['#3a3227','#322a21','#2a221b'], sun:'rgba(230,215,180,0.6)', tree:{trunk:'#6a5a3a',main:'#a89870',light:'#c8bc98',dark:'#807050'}, rock:'#8a7a5a', cactus:'#b0a080', skyStars:'rgba(255,255,255,0.12)' },
        summer:    { skyDay:['#f0e4c8','#e8dcc0','#e0d4b8'], skyNight:['#2e2418','#362c20','#3e3428'], groundDay:['#d0bc98','#c4b08c','#b8a480'], groundNight:['#3e3428','#362c20','#2e2418'], sun:'rgba(240,215,170,0.65)', tree:{trunk:'#6a5432',main:'#a8906a',light:'#d0bc94',dark:'#806a4a'}, rock:'#8a7656', cactus:'#b09e78', skyStars:'rgba(255,255,255,0.12)' },
        autumn:    { skyDay:['#e8d8b8','#e0d0b0','#d8c8a8'], skyNight:['#2a2014','#32281c','#3a3024'], groundDay:['#c4ac80','#b8a074','#ac9468'], groundNight:['#3a3024','#32281c','#2a2014'], sun:'rgba(230,200,150,0.65)', tree:{trunk:'#5a4428',main:'#987a4a',light:'#c0a478',dark:'#786032'}, rock:'#7e6a42', cactus:'#a8906a', skyStars:'rgba(255,220,180,0.15)' },
        winter:    { skyDay:['#f8f4e8','#f0ecdc','#e8e4d0'], skyNight:['#322c24','#3a342c','#423c34'], groundDay:['#e8dcc8','#dcd0bc','#d0c4b0'], groundNight:['#423c34','#3a342c','#322c24'], sun:'rgba(250,240,220,0.6)', tree:{trunk:'#6a5e48',main:'#c0b090',light:'#ddd0b4',dark:'#a09070'}, rock:'#a89878', cactus:'#c8b898', skyStars:'rgba(255,255,255,0.2)' },
        christmas: { skyDay:['#2a2218','#322a20','#3a3228'], skyNight:['#1a1408','#221c10','#2a2418'], groundDay:['#e8dcc8','#dcd0bc','#d0c4b0'], groundNight:['#3a3228','#322a20','#2a2218'], sun:'rgba(220,200,160,0.45)', tree:{trunk:'#2a2014',main:'#60503a',light:'#907a5c',dark:'#40341c'}, rock:'#7a6a50', cactus:'#9a8a70', skyStars:'rgba(255,240,200,0.5)' },
        nowruz:    { skyDay:['#f5eed8','#ede6cc','#e5dec0'], skyNight:['#2a2418','#322c20','#3a3428'], groundDay:['#d0c0a0','#c4b494','#b8a888'], groundNight:['#3a3428','#322c20','#2a2418'], sun:'rgba(240,225,190,0.65)', tree:{trunk:'#6a5a3a',main:'#a09060',light:'#c8bc90',dark:'#807040'}, rock:'#8a7a5a', cactus:'#b0a080', skyStars:'rgba(255,240,200,0.12)' },
        birthday:  { skyDay:['#f0e0d0','#e8d8c8','#e0d0c0'], skyNight:['#2e2218','#362a20','#3e3228'], groundDay:['#d4bca0','#c8b094','#bca488'], groundNight:['#3e3228','#362a20','#2e2218'], sun:'rgba(240,215,185,0.65)', tree:{trunk:'#5a4430',main:'#a08060',light:'#c8ac88',dark:'#806044'}, rock:'#8a7050', cactus:'#b09878', skyStars:'rgba(255,220,180,0.18)' },
        anniversary:{ skyDay:['#f5e8c8','#ede0c0','#e5d8b8'], skyNight:['#302418','#382c20','#403428'], groundDay:['#d8c498','#ccb88c','#c0ac80'], groundNight:['#403428','#382c20','#302418'], sun:'rgba(245,225,170,0.7)', tree:{trunk:'#6a5432',main:'#b0986a',light:'#d8c494',dark:'#887848'}, rock:'#9a8458', cactus:'#c0ac80', skyStars:'rgba(255,220,160,0.2)' },
        eidFitr:   { skyDay:['#ece8d8','#e4e0cc','#dcd8c0'], skyNight:['#242a20','#2c3228','#343a30'], groundDay:['#c4c0a0','#b8b494','#aca888'], groundNight:['#343a30','#2c3228','#242a20'], sun:'rgba(235,240,210,0.65)', tree:{trunk:'#4a5030',main:'#88906a',light:'#b0b890',dark:'#687048'}, rock:'#788060', cactus:'#a0a880', skyStars:'rgba(220,255,200,0.15)' },
        eidAdha:   { skyDay:['#f5ead0','#ede2c4','#e5dab8'], skyNight:['#322818','#3a3020','#423828'], groundDay:['#d4c498','#c8b88c','#bcac80'], groundNight:['#423828','#3a3020','#322818'], sun:'rgba(250,235,180,0.7)', tree:{trunk:'#5e4a2a',main:'#a89058',light:'#d0bc8c',dark:'#806c3c'}, rock:'#8a7650', cactus:'#b0a078', skyStars:'rgba(255,230,160,0.2)' },
        yalda:     { skyDay:['#2a1a14','#322218','#3a2a20'], skyNight:['#140a05','#1c120a','#241a10'], groundDay:['#6a4a38','#5e4030','#523828'], groundNight:['#241a10','#1c120a','#140a05'], sun:'rgba(200,140,100,0.45)', tree:{trunk:'#2a1408',main:'#6a4a38',light:'#9a7058',dark:'#4a3020'}, rock:'#7a5a40', cactus:'#9a7a60', skyStars:'rgba(255,180,140,0.4)' },
        valentine: { skyDay:['#f5e8e0','#ede0d8','#e5d8d0'], skyNight:['#302420','#382c28','#403430'], groundDay:['#d8c0b0','#ccb4a4','#c0a898'], groundNight:['#403430','#382c28','#302420'], sun:'rgba(245,215,200,0.65)', tree:{trunk:'#5a3e30',main:'#a88870',light:'#d0b098',dark:'#806850'}, rock:'#8a7060', cactus:'#b09888', skyStars:'rgba(255,210,200,0.18)' }
    }
};
// ============================================================
// EID_PALETTES — کامل با هر ۴ رویداد (عید فطر، عید قربان، یلدا، ولنتاین)
// ============================================================

const EID_PALETTES = {
    eidFitr: {
        classic: { skyDay:['#a8e8c0','#c8f0d8','#e0f8e8'], skyNight:['#0a2a1a','#0a3a20','#0a4a28'], groundDay:['#5ad878','#4ac868','#3ab858'], groundNight:['#0a3a20','#052a15','#021a0a'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#4a6a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        city: { skyDay:['#c8e8d8','#d8f0e0','#e8f8e8'], skyNight:['#0a2a20','#0a3a2a','#0a4a30'], groundDay:['#98c8a8','#88b898','#78a888'], groundNight:['#0a3a2a','#052a1a','#021a0a'], sun:'rgba(255,240,180,0.75)', tree:{trunk:'#5a5a4a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.4)' },
        beach: { skyDay:['#a8e0f0','#c0e8f5','#d8f0fa'], skyNight:['#0a2a3a','#0a3a4a','#0a4a5a'], groundDay:['#f5e8c0','#f0d8a8','#e8c890'], groundNight:['#3a4a2a','#2a3a1a','#1a2a0a'], sun:'rgba(255,250,200,0.85)', tree:{trunk:'#6a4a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        forest: { skyDay:['#b8e8c8','#c8f0d8','#d8f8e8'], skyNight:['#0a2a1a','#0a3a2a','#0a4a3a'], groundDay:['#4aa858','#3a9848','#2a8838'], groundNight:['#0a2a0a','#051a05','#020a02'], sun:'rgba(255,240,180,0.8)', tree:{trunk:'#4a3a1a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        space: { skyDay:['#1a3a2a','#2a4a3a','#3a5a4a'], skyNight:['#0a1a10','#0a2a18','#0a3a20'], groundDay:['#2a4a3a','#3a5a4a','#4a6a5a'], groundNight:['#0a1a10','#051a0a','#020a05'], sun:'rgba(180,255,200,0.5)', tree:{trunk:'#2a3a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.6)' },
        night: { skyDay:['#2a3a2a','#3a4a3a','#4a5a4a'], skyNight:['#0a1a0a','#0a2a10','#0a3a18'], groundDay:['#2a3a2a','#1a2a1a','#0a1a0a'], groundNight:['#0a1a0a','#051005','#020502'], sun:'rgba(180,255,200,0.35)', tree:{trunk:'#2a3a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.6)' },
        volcano: { skyDay:['#5a4a2a','#6a5a3a','#7a6a4a'], skyNight:['#2a1a0a','#3a2a1a','#4a3a2a'], groundDay:['#3a2a0a','#2a1a00','#1a0a00'], groundNight:['#1a0a00','#0a0500','#050000'], sun:'rgba(255,240,180,0.6)', tree:{trunk:'#3a1a0a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        ocean: { skyDay:['#6ae0d8','#8ae8e0','#aaf0e8'], skyNight:['#0a2a2a','#0a3a3a','#0a4a4a'], groundDay:['#a8e8c0','#98d8b0','#88c8a0'], groundNight:['#0a2a1a','#051a0a','#020a05'], sun:'rgba(255,250,200,0.85)', tree:{trunk:'#4a3a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,220,0.5)' },
        desert: { skyDay:['#f5e8b0','#f8f0c0','#fbf5d0'], skyNight:['#2a2a1a','#3a3a2a','#4a4a3a'], groundDay:['#d8d080','#c8c070','#b8b060'], groundNight:['#2a2a0a','#1a1a00','#0a0a00'], sun:'rgba(255,250,180,0.85)', tree:{trunk:'#6a5a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(220,255,200,0.5)' },
        magic: { skyDay:['#c8e8c8','#d8f0d8','#e8f8e8'], skyNight:['#0a2a1a','#1a3a2a','#2a4a3a'], groundDay:['#3a5a3a','#2a4a2a','#1a3a1a'], groundNight:['#0a1a0a','#051005','#020502'], sun:'rgba(200,255,220,0.8)', tree:{trunk:'#3a4a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(200,255,220,0.6)' },
        toon: { skyDay:['#b8f0c8','#d0f8d8','#e8ffe8'], skyNight:['#1a3a2a','#2a4a3a','#3a5a4a'], groundDay:['#5ae878','#4ad868','#3ac858'], groundNight:['#0a2a1a','#051a0a','#020a05'], sun:'rgba(255,240,180,0.9)', tree:{trunk:'#4a3a2a',main:'#00d96a',light:'#4aff8a',dark:'#00a050'}, rock:'#00d96a', cactus:'#ffd700', skyStars:'rgba(180,255,200,0.5)' },
        cyberpunk: { skyDay:['#0a3a2a','#1a4a3a','#2a5a4a'], skyNight:['#0a1a10','#0a2a18','#0a3a20'], groundDay:['#0a2a1a','#0a1a10','#050a05'], groundNight:['#050a05','#020a02','#000000'], sun:'rgba(100,255,180,0.5)', tree:{trunk:'#0a1a10',main:'#00ff88',light:'#66ffaa',dark:'#00cc66'}, rock:'#00ff88', cactus:'#ffd700', skyStars:'rgba(100,255,180,0.7)' },
        aurora: { skyDay:['#1a2a3a','#2a3a4a','#0a1a2a'], skyNight:['#050a15','#0a1525','#0f1f35'], groundDay:['#1a3a2a','#2a4a3a','#0a2a1a'], groundNight:['#0a1a0a','#0f2a1a','#051505'], sun:'rgba(0,255,157,0.5)', tree:{trunk:'#1a3a2a',main:'#00ff9d',light:'#66ffcc',dark:'#00cc7a'}, rock:'#00e5ff', cactus:'#00ff9d', skyStars:'rgba(0,255,200,0.6)' },
        synthwave: { skyDay:['#2a1a3a','#3a2a4a','#1a0a2a'], skyNight:['#0a0515','#150a20','#200f2a'], groundDay:['#1a0a2a','#2a1a3a','#0a0515'], groundNight:['#0a0510','#150a1a','#05000a'], sun:'rgba(255,0,255,0.6)', tree:{trunk:'#1a0a2a',main:'#ff00ff',light:'#ff66ff',dark:'#cc00cc'}, rock:'#00d4ff', cactus:'#ff00ff', skyStars:'rgba(255,100,255,0.7)' }
    },
    eidAdha: {
        classic: { skyDay:['#ffe8b0','#fff0c8','#fff8e0'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#e8c878','#d8b868','#c8a858'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,215,0,0.9)', tree:{trunk:'#6a4a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        city: { skyDay:['#e8d8b0','#f0e0c0','#f8e8d0'], skyNight:['#3a2a1a','#4a3a2a','#5a4a3a'], groundDay:['#c8b898','#b8a888','#a89878'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,215,0,0.8)', tree:{trunk:'#5a4a3a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.5)' },
        beach: { skyDay:['#f0e0b0','#f5e8c8','#faf0e0'], skyNight:['#3a2a1a','#4a3a2a','#5a4a3a'], groundDay:['#f5e0a8','#e8d090','#d8c078'], groundNight:['#4a3a2a','#3a2a1a','#2a1a0a'], sun:'rgba(255,250,200,0.9)', tree:{trunk:'#6a4a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        forest: { skyDay:['#d8e8b0','#e8f0c8','#f0f8e0'], skyNight:['#2a2a1a','#3a3a2a','#4a4a3a'], groundDay:['#8a9a48','#7a8a38','#6a7a28'], groundNight:['#1a2a0a','#0a1a05','#050a02'], sun:'rgba(255,240,180,0.85)', tree:{trunk:'#4a3a1a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        space: { skyDay:['#3a2a0a','#4a3a1a','#5a4a2a'], skyNight:['#1a0a00','#2a1a00','#3a2a0a'], groundDay:['#4a3a1a','#5a4a2a','#6a5a3a'], groundNight:['#1a0a00','#0a0500','#050000'], sun:'rgba(255,215,0,0.6)', tree:{trunk:'#2a1a0a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.7)' },
        night: { skyDay:['#3a2a1a','#4a3a2a','#5a4a3a'], skyNight:['#1a0a00','#2a1500','#3a2000'], groundDay:['#2a1a0a','#1a0a00','#0a0500'], groundNight:['#1a0a00','#0a0500','#050000'], sun:'rgba(255,215,0,0.4)', tree:{trunk:'#2a1a0a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.7)' },
        volcano: { skyDay:['#6a3a0a','#7a4a1a','#8a5a2a'], skyNight:['#2a0a00','#3a1a00','#4a2a0a'], groundDay:['#3a1a00','#2a0a00','#1a0500'], groundNight:['#1a0500','#0a0000','#050000'], sun:'rgba(255,200,100,0.7)', tree:{trunk:'#3a1a00',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        ocean: { skyDay:['#c8e0e0','#d8e8e8','#e8f0f0'], skyNight:['#1a2a2a','#2a3a3a','#3a4a4a'], groundDay:['#f0e0a8','#e0d090','#d0c078'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,250,200,0.9)', tree:{trunk:'#4a3a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        desert: { skyDay:['#ffd870','#ffe090','#ffe8b0'], skyNight:['#3a2a0a','#4a3a1a','#5a4a2a'], groundDay:['#e8b850','#d8a840','#c89830'], groundNight:['#3a2a00','#2a1a00','#1a0a00'], sun:'rgba(255,240,100,0.95)', tree:{trunk:'#6a4a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        magic: { skyDay:['#f0d8a8','#f8e0b8','#ffe8c8'], skyNight:['#3a2a1a','#4a3a2a','#5a4a3a'], groundDay:['#5a4a3a','#4a3a2a','#3a2a1a'], groundNight:['#2a1a0a','#1a0a00','#0a0500'], sun:'rgba(255,215,150,0.85)', tree:{trunk:'#4a3a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,150,0.7)' },
        toon: { skyDay:['#fff0a8','#fff5c8','#fffae0'], skyNight:['#4a3a1a','#5a4a2a','#6a5a3a'], groundDay:['#f0c850','#e0b840','#d0a830'], groundNight:['#3a2a0a','#2a1a00','#1a0a00'], sun:'rgba(255,240,100,0.95)', tree:{trunk:'#6a4a2a',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#dc2626', cactus:'#ffd700', skyStars:'rgba(255,215,0,0.6)' },
        cyberpunk: { skyDay:['#4a3a0a','#5a4a1a','#6a5a2a'], skyNight:['#2a1a00','#3a2a00','#4a3a0a'], groundDay:['#2a1a00','#1a0a00','#0a0500'], groundNight:['#0a0500','#050200','#000000'], sun:'rgba(255,200,0,0.6)', tree:{trunk:'#1a0a00',main:'#ffd700',light:'#ffed4e',dark:'#cc9900'}, rock:'#ff0044', cactus:'#ffff00', skyStars:'rgba(255,200,0,0.8)' },
        aurora: { skyDay:['#1a2a3a','#2a3a4a','#0a1a2a'], skyNight:['#050a15','#0a1525','#0f1f35'], groundDay:['#1a3a2a','#2a4a3a','#0a2a1a'], groundNight:['#0a1a0a','#0f2a1a','#051505'], sun:'rgba(0,255,157,0.5)', tree:{trunk:'#1a3a2a',main:'#00ff9d',light:'#66ffcc',dark:'#00cc7a'}, rock:'#00e5ff', cactus:'#00ff9d', skyStars:'rgba(0,255,200,0.6)' },
        synthwave: { skyDay:['#2a1a3a','#3a2a4a','#1a0a2a'], skyNight:['#0a0515','#150a20','#200f2a'], groundDay:['#1a0a2a','#2a1a3a','#0a0515'], groundNight:['#0a0510','#150a1a','#05000a'], sun:'rgba(255,0,255,0.6)', tree:{trunk:'#1a0a2a',main:'#ff00ff',light:'#ff66ff',dark:'#cc00cc'}, rock:'#00d4ff', cactus:'#ff00ff', skyStars:'rgba(255,100,255,0.7)' }
    },
    yalda: {
        classic: { skyDay:['#2a0a0a','#3a1a1a','#4a2a2a'], skyNight:['#1a0505','#2a0a0a','#3a1515'], groundDay:['#8a1a1a','#7a1010','#6a0808'], groundNight:['#3a0808','#2a0505','#1a0202'], sun:'rgba(255,100,100,0.6)', tree:{trunk:'#3a0a0a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.5)' },
        city: { skyDay:['#3a1a1a','#4a2a2a','#5a3a3a'], skyNight:['#1a0505','#2a0a0a','#3a1515'], groundDay:['#5a3a3a','#4a2a2a','#3a1a1a'], groundNight:['#2a0a0a','#1a0505','#0a0202'], sun:'rgba(255,100,100,0.5)', tree:{trunk:'#3a1a1a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.4)' },
        beach: { skyDay:['#4a1a1a','#5a2a2a','#6a3a3a'], skyNight:['#1a0505','#2a0a0a','#3a1515'], groundDay:['#d8a0a0','#c89090','#b88080'], groundNight:['#3a1a1a','#2a0a0a','#1a0505'], sun:'rgba(255,150,150,0.7)', tree:{trunk:'#5a2a2a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.5)' },
        forest: { skyDay:['#2a1a0a','#3a2a1a','#4a3a2a'], skyNight:['#1a0a05','#2a0a0a','#3a1515'], groundDay:['#5a3a2a','#4a2a1a','#3a1a0a'], groundNight:['#1a0a05','#0a0502','#050200'], sun:'rgba(255,150,100,0.6)', tree:{trunk:'#3a1a0a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.5)' },
        space: { skyDay:['#2a0a1a','#3a1a2a','#4a2a3a'], skyNight:['#0a0205','#1a050a','#2a0a15'], groundDay:['#3a1a2a','#4a2a3a','#5a3a4a'], groundNight:['#1a050a','#0a0205','#050002'], sun:'rgba(255,100,150,0.4)', tree:{trunk:'#2a0a1a',main:'#ff2d55',light:'#ff6b8a',dark:'#b91c1c'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,180,0.6)' },
        night: { skyDay:['#1a0505','#2a0a0a','#3a1515'], skyNight:['#0a0202','#1a0505','#2a0a0a'], groundDay:['#2a0a0a','#1a0505','#0a0202'], groundNight:['#0a0202','#050101','#000000'], sun:'rgba(255,100,100,0.3)', tree:{trunk:'#1a0505',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,150,0.7)' },
        volcano: { skyDay:['#4a1a0a','#5a2a0a','#6a3a1a'], skyNight:['#2a0a05','#3a0a0a','#4a1a1a'], groundDay:['#3a0a05','#2a0505','#1a0202'], groundNight:['#1a0202','#0a0101','#050000'], sun:'rgba(255,100,50,0.7)', tree:{trunk:'#2a0a05',main:'#dc2626',light:'#ef4444',dark:'#991b1b'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,100,0.5)' },
        ocean: { skyDay:['#3a1a2a','#4a2a3a','#5a3a4a'], skyNight:['#1a050a','#2a0a15','#3a1520'], groundDay:['#8a4a5a','#7a3a4a','#6a2a3a'], groundNight:['#2a0a15','#1a050a','#0a0205'], sun:'rgba(255,150,180,0.6)', tree:{trunk:'#3a1a2a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,180,0.5)' },
        desert: { skyDay:['#5a2a0a','#6a3a1a','#7a4a2a'], skyNight:['#2a0a05','#3a1a0a','#4a2a1a'], groundDay:['#8a4a2a','#7a3a1a','#6a2a0a'], groundNight:['#2a0a05','#1a0502','#0a0200'], sun:'rgba(255,150,100,0.7)', tree:{trunk:'#4a1a0a',main:'#b91c1c',light:'#ef4444',dark:'#7f1d1d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,100,0.5)' },
        magic: { skyDay:['#3a0a2a','#4a1a3a','#5a2a4a'], skyNight:['#1a020a','#2a0515','#3a0a20'], groundDay:['#4a1a3a','#3a0a2a','#2a051a'], groundNight:['#1a020a','#0a0105','#050002'], sun:'rgba(255,100,180,0.5)', tree:{trunk:'#2a0a1a',main:'#ec4899',light:'#f472b6',dark:'#be185d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,200,0.6)' },
        toon: { skyDay:['#4a1a2a','#5a2a3a','#6a3a4a'], skyNight:['#2a0515','#3a0a20','#4a152a'], groundDay:['#7a2a3a','#6a1a2a','#5a0a1a'], groundNight:['#2a0a15','#1a050a','#0a0205'], sun:'rgba(255,150,180,0.8)', tree:{trunk:'#3a1a2a',main:'#ec4899',light:'#f472b6',dark:'#be185d'}, rock:'#ff2d55', cactus:'#ff6b6b', skyStars:'rgba(255,150,180,0.5)' },
        cyberpunk: { skyDay:['#2a0a1a','#3a0a2a','#4a0a3a'], skyNight:['#0a0205','#1a050a','#2a0a15'], groundDay:['#1a0205','#0a0102','#050001'], groundNight:['#050001','#020000','#000000'], sun:'rgba(255,0,100,0.4)', tree:{trunk:'#1a0205',main:'#ff2d55',light:'#ff6b8a',dark:'#b91c1c'}, rock:'#ff2d55', cactus:'#ff00ff', skyStars:'rgba(255,0,100,0.7)' },
        aurora: { skyDay:['#2a0a1a','#3a0a2a','#1a0510'], skyNight:['#150005','#250010','#350520'], groundDay:['#2a0a1a','#3a1a2a','#1a0510'], groundNight:['#150005','#250010','#050000'], sun:'rgba(255,80,120,0.6)', tree:{trunk:'#2a0a1a',main:'#ff3232',light:'#ff6666',dark:'#cc0000'}, rock:'#a855f7', cactus:'#ff3232', skyStars:'rgba(255,100,150,0.8)' },
        synthwave: { skyDay:['#2a0a1a','#3a0a2a','#1a0010'], skyNight:['#150005','#25000f','#35001a'], groundDay:['#2a0a1a','#3a0a2a','#1a0010'], groundNight:['#150005','#25000a','#050000'], sun:'rgba(255,50,80,0.7)', tree:{trunk:'#2a0a1a',main:'#ff3232',light:'#ff6666',dark:'#cc0000'}, rock:'#ff00ff', cactus:'#ff3232', skyStars:'rgba(255,100,150,0.8)' }
    },
    valentine: {
        classic: { skyDay:['#ffd0e8','#ffdcef','#ffe8f5'], skyNight:['#3a1a2a','#4a2a3a','#5a3a4a'], groundDay:['#ffb0d0','#ffa0c0','#ff90b0'], groundNight:['#3a1a2a','#2a0a1a','#1a000a'], sun:'rgba(255,180,220,0.85)', tree:{trunk:'#8a3a5a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.6)' },
        city: { skyDay:['#e8c0d8','#f0d0e0','#f8e0e8'], skyNight:['#2a1a2a','#3a2a3a','#4a3a4a'], groundDay:['#c8a0b8','#b890a8','#a88098'], groundNight:['#3a2a3a','#2a1a2a','#1a0a1a'], sun:'rgba(255,180,220,0.7)', tree:{trunk:'#8a5a6a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.5)' },
        beach: { skyDay:['#ffc8e0','#ffd8e8','#ffe8f0'], skyNight:['#3a1a2a','#4a2a3a','#5a3a4a'], groundDay:['#f5d0a0','#f5c090','#f5b080'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,220,200,0.85)', tree:{trunk:'#8a5a3a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.5)' },
        forest: { skyDay:['#d8c8d8','#e8d8e8','#f8e8f0'], skyNight:['#2a1a2a','#3a2a3a','#4a3a4a'], groundDay:['#8a6a7a','#7a5a6a','#6a4a5a'], groundNight:['#2a1a2a','#1a0a1a','#0a000a'], sun:'rgba(255,180,220,0.75)', tree:{trunk:'#6a4a3a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.5)' },
        space: { skyDay:['#4a1a3a','#5a2a4a','#6a3a5a'], skyNight:['#1a0215','#2a0520','#3a0a2a'], groundDay:['#3a1a2a','#4a2a3a','#5a3a4a'], groundNight:['#1a0215','#0a010a','#050005'], sun:'rgba(255,150,200,0.5)', tree:{trunk:'#2a0a1a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,180,220,0.6)' },
        night: { skyDay:['#3a2a3a','#4a3a4a','#5a4a5a'], skyNight:['#1a0a1a','#2a0a2a','#3a1a3a'], groundDay:['#2a1a2a','#1a0a1a','#0a000a'], groundNight:['#1a0a1a','#0a000a','#050005'], sun:'rgba(255,150,200,0.4)', tree:{trunk:'#2a1a2a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.7)' },
        volcano: { skyDay:['#5a1a1a','#6a2a1a','#7a3a2a'], skyNight:['#2a0505','#3a0a0a','#4a1515'], groundDay:['#3a0a0a','#2a0505','#1a0202'], groundNight:['#1a0202','#0a0101','#050000'], sun:'rgba(255,100,100,0.6)', tree:{trunk:'#2a0505',main:'#ec4899',light:'#f472b6',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,150,150,0.5)' },
        ocean: { skyDay:['#c8d8e8','#d8e0f0','#e8e8f8'], skyNight:['#1a2a3a','#2a3a4a','#3a4a5a'], groundDay:['#f5d8c0','#f5c8b0','#f5b8a0'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,220,220,0.85)', tree:{trunk:'#4a3a2a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.5)' },
        desert: { skyDay:['#ffd8b0','#ffe0c0','#ffe8d0'], skyNight:['#3a2a1a','#4a3a2a','#5a4a3a'], groundDay:['#e8b898','#d8a888','#c89878'], groundNight:['#3a2a1a','#2a1a0a','#1a0a00'], sun:'rgba(255,220,180,0.85)', tree:{trunk:'#8a5a3a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,180,0.5)' },
        magic: { skyDay:['#e8c8e0','#f0d8e8','#f8e8f0'], skyNight:['#2a1a2a','#3a2a3a','#4a3a4a'], groundDay:['#5a3a5a','#4a2a4a','#3a1a3a'], groundNight:['#1a0a1a','#0a000a','#050005'], sun:'rgba(255,180,230,0.8)', tree:{trunk:'#4a2a4a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,230,0.6)' },
        toon: { skyDay:['#ffb8d8','#ffc8e0','#ffd8e8'], skyNight:['#4a2a3a','#5a3a4a','#6a4a5a'], groundDay:['#f5a8c0','#f598b0','#f588a0'], groundNight:['#3a1a2a','#2a0a1a','#1a000a'], sun:'rgba(255,180,220,0.9)', tree:{trunk:'#8a3a5a',main:'#ec4899',light:'#f9a8d4',dark:'#be185d'}, rock:'#f472b6', cactus:'#fb7185', skyStars:'rgba(255,200,220,0.6)' },
        cyberpunk: { skyDay:['#3a0a2a','#4a1a3a','#5a2a4a'], skyNight:['#1a0215','#2a0520','#3a0a2a'], groundDay:['#1a020a','#0a0105','#050002'], groundNight:['#050002','#020001','#000000'], sun:'rgba(255,0,150,0.5)', tree:{trunk:'#1a020a',main:'#ff2d8a',light:'#ff6ba8',dark:'#be185d'}, rock:'#f472b6', cactus:'#ff00ff', skyStars:'rgba(255,0,150,0.7)' },
        aurora: { skyDay:['#2a1a2a','#3a2a3a','#1a0a1a'], skyNight:['#15051a','#250a2a','#350f3a'], groundDay:['#2a1a2a','#3a2a3a','#1a0a1a'], groundNight:['#150510','#250a1a','#050000'], sun:'rgba(255,105,180,0.7)', tree:{trunk:'#2a1a2a',main:'#ff69b4',light:'#ff99cc',dark:'#cc4a8a'}, rock:'#a855f7', cactus:'#ff69b4', skyStars:'rgba(255,150,220,0.8)' },
        synthwave: { skyDay:['#2a0a1a','#3a0a2a','#1a0010'], skyNight:['#15000a','#250015','#350020'], groundDay:['#2a0a1a','#3a0a2a','#1a0010'], groundNight:['#15000a','#250015','#050000'], sun:'rgba(255,0,150,0.7)', tree:{trunk:'#2a0a1a',main:'#ff0080',light:'#ff66b3',dark:'#cc0066'}, rock:'#00d4ff', cactus:'#ff0080', skyStars:'rgba(255,100,180,0.8)' }
    }
};


const EVENT_THEME_IDS = ['classic','city','beach','forest','space','night','volcano','ocean','desert','magic','toon','cyberpunk','mono','sepia','aurora','synthwave'];
/* ============================================================
   EVENT THEME PALETTES — curated per event × 16 themes
   Each theme keeps its identity (city=urban, synthwave=neon pink/cyan,
   mono=grayscale, sepia=brown, forest=green only when it fits, etc.)
   No random hue-spin greens on unrelated themes.
   ============================================================ */
const EVENT_PALETTE_BASES = {
  nowruz:1, yalda:1, christmas:1, birthday:1, anniversary:1,
  eidFitr:1, eidAdha:1, valentine:1, chineseNewYear:1,
  veniceCarnival:1, timkat:1, intiRaymi:1,
  roseFestival:1, maslenitsa:1, diaDeLosMuertos:1, hanami:1
};

// Theme role: locks the *character* of each of the 16 themes
const EVENT_THEME_ROLES = {
  classic:    {skySat:62, skyL:72, gndSat:48, gndL:38, accent:0},
  city:       {skySat:28, skyL:70, gndSat:18, gndL:42, accent:10},
  beach:      {skySat:55, skyL:78, gndSat:50, gndL:55, accent:25},
  forest:     {skySat:40, skyL:68, gndSat:42, gndL:32, accent:120},
  space:      {skySat:55, skyL:22, gndSat:45, gndL:18, accent:260},
  night:      {skySat:35, skyL:18, gndSat:25, gndL:14, accent:230},
  volcano:    {skySat:70, skyL:28, gndSat:65, gndL:28, accent:10},
  ocean:      {skySat:60, skyL:62, gndSat:45, gndL:40, accent:200},
  desert:     {skySat:50, skyL:75, gndSat:55, gndL:50, accent:35},
  magic:      {skySat:65, skyL:55, gndSat:50, gndL:35, accent:280},
  toon:       {skySat:80, skyL:78, gndSat:70, gndL:48, accent:40},
  cyberpunk:  {skySat:70, skyL:30, gndSat:55, gndL:20, accent:300},
  mono:       {skySat:6,  skyL:72, gndSat:4,  gndL:40, accent:0},
  sepia:      {skySat:35, skyL:70, gndSat:40, gndL:42, accent:30},
  aurora:     {skySat:55, skyL:35, gndSat:40, gndL:25, accent:170},
  synthwave:  {skySat:75, skyL:28, gndSat:60, gndL:22, accent:320}
};

// Signature color family per event (hue anchors) — never applied blindly to every theme
const EVENT_SIGNATURE = {
  christmas:       {primary:0,   secondary:145, tertiary:45,  mood:'festive-red-green'},
  nowruz:          {primary:145, secondary:50,  tertiary:330, mood:'spring-green-gold'},
  yalda:           {primary:350, secondary:10,  tertiary:45,  mood:'pomegranate-night'},
  birthday:        {primary:320, secondary:45,  tertiary:200, mood:'party-pink-gold'},
  anniversary:     {primary:42,  secondary:320, tertiary:200, mood:'gold-celebration'},
  eidFitr:         {primary:150, secondary:45,  tertiary:200, mood:'green-gold-crescent'},
  eidAdha:         {primary:42,  secondary:30,  tertiary:150, mood:'golden-feast'},
  valentine:       {primary:340, secondary:320, tertiary:10,  mood:'romantic-pink'},
  chineseNewYear:  {primary:5,   secondary:45,  tertiary:0,   mood:'crimson-gold'},
  veniceCarnival:  {primary:280, secondary:45,  tertiary:200, mood:'masquerade-purple'},
  timkat:          {primary:200, secondary:45,  tertiary:220, mood:'holy-blue-white'},
  intiRaymi:       {primary:38,  secondary:20,  tertiary:45,  mood:'inca-sun-gold'},
  roseFestival:    {primary:340, secondary:350, tertiary:130, mood:'rose-pink-spring'},
  maslenitsa:      {primary:38,  secondary:45,  tertiary:200, mood:'blini-sun-snow'},
  diaDeLosMuertos: {primary:28,  secondary:280, tertiary:45,  mood:'marigold-purple'},
  hanami:          {primary:330, secondary:340, tertiary:45,  mood:'sakura-pink-lantern'}
};

// Per-theme hue override inside an event — keeps theme identity intact
function eventThemeHue(eventId, themeId) {
  const sig = EVENT_SIGNATURE[eventId] || {primary:30, secondary:200, tertiary:45};
  const map = {
    classic:   sig.primary,
    city:      (sig.primary + 8) % 360,
    beach:     sig.tertiary,
    // forest stays green-leaning only when the event itself is green-friendly; otherwise tinted
    forest:    (eventId === 'nowruz' || eventId === 'eidFitr' || eventId === 'christmas' || eventId === 'roseFestival')
                 ? ((sig.secondary === 145 || sig.primary === 145 || eventId === 'christmas') ? 140 : 130)
                 : ((sig.primary + 90) % 360),
    space:     (sig.secondary + 180) % 360,
    night:     (sig.primary + 200) % 360,
    volcano:   (sig.primary < 60 || sig.primary > 330) ? 12 : 8,
    ocean:     200,
    desert:    (sig.tertiary + 5) % 360,
    magic:     (sig.secondary === 280 ? 280 : (sig.primary + 260) % 360),
    toon:      sig.primary,
    // cyberpunk & synthwave: neon magenta / cyan / hot pink — never leafy green
    cyberpunk: (eventId === 'chineseNewYear') ? 5 : (eventId === 'christmas') ? 350 : 300,
    mono:      sig.primary,
    sepia:     30,
    aurora:    (eventId === 'hanami' || eventId === 'valentine' || eventId === 'roseFestival') ? 320 : 170,
    // synthwave: pink→violet→cyan only
    synthwave: (eventId === 'christmas') ? 350 : (eventId === 'chineseNewYear') ? 5 : 320
  };
  return map[themeId] !== undefined ? map[themeId] : sig.primary;
}

function buildEventThemePalette(eventId, themeId) {
  const role = EVENT_THEME_ROLES[themeId] || EVENT_THEME_ROLES.classic;
  const sig = EVENT_SIGNATURE[eventId] || {primary:30, secondary:200, tertiary:45};
  const hue = eventThemeHue(eventId, themeId);
  const isMono = themeId === 'mono';
  const isSepia = themeId === 'sepia';
  const isSynth = themeId === 'synthwave' || themeId === 'cyberpunk';
  const isSpacey = themeId === 'space' || themeId === 'night';
  const isForest = themeId === 'forest';

  let sat = role.skySat;
  let light = role.skyL;
  if (isMono) { sat = 5; }
  if (isSepia) { sat = Math.min(sat, 40); }

  const hsl = (h, s, l) => `hsl(${((h%360)+360)%360},${Math.max(0,Math.min(100,s))}%,${Math.max(0,Math.min(100,l))}%)`;
  const hsla = (h, s, l, a) => `hsla(${((h%360)+360)%360},${Math.max(0,Math.min(100,s))}%,${Math.max(0,Math.min(100,l))}%,${a})`;

  // Sky
  const skyDay = isSpacey
    ? [hsl(hue, sat, light), hsl(hue+20, sat-5, light-6), hsl(hue+35, sat-8, light-12)]
    : [hsl(hue, sat, light+6), hsl(hue+8, sat-4, light), hsl(hue+16, sat-8, light-8)];

  const nightBase = isSynth ? hue : (hue + 200) % 360;
  const skyNight = [
    hsl(nightBase, isMono ? 8 : 42, 12),
    hsl(nightBase+12, isMono ? 10 : 48, 18),
    hsl(nightBase+24, isMono ? 12 : 50, 24)
  ];

  // Ground — forest keeps green earth; desert sand; ocean wet; synthwave dark neon
  let gHue = hue;
  let gSat = role.gndSat;
  let gL = role.gndL;
  if (isForest && (eventId === 'nowruz' || eventId === 'eidFitr' || eventId === 'christmas' || eventId === 'roseFestival' || eventId === 'hanami')) {
    gHue = 130; gSat = 40; gL = 30;
  } else if (themeId === 'desert') {
    gHue = sig.tertiary; gSat = 50; gL = 48;
  } else if (themeId === 'ocean') {
    gHue = 200; gSat = 40; gL = 36;
  } else if (isSynth) {
    gHue = hue; gSat = 45; gL = 16;
  } else if (isMono) {
    gSat = 4; gL = 38;
  } else if (isSepia) {
    gHue = 28; gSat = 35; gL = 38;
  }

  const groundDay = [hsl(gHue, gSat, gL+6), hsl(gHue+5, gSat-4, gL), hsl(gHue+10, gSat-8, gL-8)];
  const groundNight = [
    hsl(gHue, Math.max(8,gSat-15), 12),
    hsl(gHue, Math.max(6,gSat-20), 9),
    hsl(gHue, Math.max(4,gSat-25), 6)
  ];

  // Tree colors — christmas/forest green canopy when appropriate; otherwise event-tinted
  let trunkH = 25, trunkS = 40, trunkL = 28;
  let leafH = hue, leafS = 55, leafL = 42;
  if (eventId === 'christmas') {
    leafH = 145; leafS = 55; leafL = 38;
    trunkH = 25; trunkS = 45; trunkL = 28;
  } else if (eventId === 'hanami' || eventId === 'roseFestival' || eventId === 'valentine') {
    leafH = (eventId === 'hanami') ? 330 : 340;
    leafS = 55; leafL = 68;
    trunkH = 20; trunkS = 35; trunkL = 32;
  } else if (eventId === 'nowruz' || eventId === 'eidFitr') {
    leafH = 140; leafS = 55; leafL = 42;
  } else if (eventId === 'maslenitsa') {
    leafH = 140; leafS = 25; leafL = 55; // frosted pale green
  } else if (eventId === 'diaDeLosMuertos') {
    leafH = 28; leafS = 70; leafL = 48; // marigold foliage accent
  } else if (isForest) {
    leafH = 135; leafS = 45; leafL = 38;
  } else if (isSynth) {
    leafH = hue; leafS = 70; leafL = 50;
  } else if (isMono) {
    leafS = 5; leafL = 45; trunkS = 5;
  } else if (isSepia) {
    leafH = 30; leafS = 35; leafL = 40; trunkH = 25;
  }

  const tree = {
    trunk: hsl(trunkH, trunkS, trunkL),
    main:  hsl(leafH, leafS, leafL),
    light: hsl(leafH, Math.min(90, leafS+10), Math.min(85, leafL+16)),
    dark:  hsl(leafH, leafS, Math.max(15, leafL-14))
  };

  // Rock / cactus accents
  let rockH = (hue + 40) % 360, rockS = 35, rockL = 45;
  let cacH = (hue + 100) % 360, cacS = 40, cacL = 40;
  if (eventId === 'christmas') { rockH = 0; rockS = 10; rockL = 50; cacH = 145; cacS = 40; cacL = 35; }
  if (eventId === 'diaDeLosMuertos') { rockH = 280; rockS = 30; rockL = 40; cacH = 28; cacS = 70; cacL = 48; }
  if (eventId === 'hanami') { rockH = 330; rockS = 15; rockL = 55; cacH = 140; cacS = 35; cacL = 40; }
  if (eventId === 'maslenitsa') { rockH = 210; rockS = 15; rockL = 60; cacH = 38; cacS = 50; cacL = 50; }
  if (eventId === 'roseFestival') { rockH = 340; rockS = 20; rockL = 50; cacH = 340; cacS = 55; cacL = 55; }
  if (isMono) { rockS = 4; cacS = 4; }
  if (isSepia) { rockH = 28; cacH = 30; rockS = 25; cacS = 30; }
  if (isSynth) { rockH = hue; rockS = 50; rockL = 35; cacH = (hue+40)%360; cacS = 65; cacL = 45; }

  const sunHue = (eventId === 'christmas') ? 45
    : (eventId === 'maslenitsa' || eventId === 'intiRaymi' || eventId === 'eidAdha') ? 42
    : (eventId === 'hanami' || eventId === 'roseFestival' || eventId === 'valentine') ? 350
    : (hue + 25) % 360;

  return {
    skyDay, skyNight, groundDay, groundNight,
    sun: hsla(sunHue, 92, 68, 0.82),
    tree,
    rock: hsl(rockH, rockS, rockL),
    cactus: hsl(cacH, cacS, cacL),
    skyStars: hsla((hue + 40) % 360, isMono ? 10 : 85, 85, 0.55)
  };
}


function getThemePalette(themeId, season) {
    if (EVENT_PALETTE_BASES[season]) return buildEventThemePalette(season, themeId);
    if (THEME_PALETTES[themeId] && THEME_PALETTES[themeId][season]) {
        return THEME_PALETTES[themeId][season];
    }
    if (typeof EID_PALETTES !== 'undefined' && EID_PALETTES[season] && EID_PALETTES[season][themeId]) {
        return EID_PALETTES[season][themeId];
    }

    // ========== UNIQUE atmospheres for NEW seasons (per theme) ==========
    if (season === 'dry') {
        const dryMap = {
            classic:   { skyDay:['#fef3c7','#fde68a','#fcd34d'], skyNight:['#1c1917','#292524','#44403c'], groundDay:['#d97706','#b45309','#92400e'], groundNight:['#44403c','#292524','#1c1917'], sun:'rgba(251,191,36,0.85)', tree:{trunk:'#78350f',main:'#f59e0b',light:'#fcd34d',dark:'#b45309'}, rock:'#ea580c', cactus:'#65a30d', skyStars:'rgba(255,255,255,0.25)' },
            city:      { skyDay:['#f5f5f4','#e7e5e4','#d6d3d1'], skyNight:['#1c1917','#292524','#44403c'], groundDay:['#a8a29e','#78716c','#57534e'], groundNight:['#292524','#1c1917','#0c0a09'], sun:'rgba(245,158,11,0.7)', tree:{trunk:'#57534e',main:'#a8a29e',light:'#d6d3d1',dark:'#78716c'}, rock:'#f97316', cactus:'#84cc16', skyStars:'rgba(255,255,255,0.2)' },
            beach:     { skyDay:['#fef9c3','#fef08a','#fde047'], skyNight:['#1c1917','#292524','#44403c'], groundDay:['#fbbf24','#f59e0b','#d97706'], groundNight:['#44403c','#292524','#1c1917'], sun:'rgba(253,224,71,0.9)', tree:{trunk:'#92400e',main:'#fbbf24',light:'#fde047',dark:'#b45309'}, rock:'#f97316', cactus:'#84cc16', skyStars:'rgba(255,255,255,0.3)' },
            forest:    { skyDay:['#fef3c7','#fde68a','#fcd34d'], skyNight:['#1a2e05','#365314','#3f6212'], groundDay:['#a16207','#854d0e','#713f12'], groundNight:['#1a2e05','#14532d','#052e16'], sun:'rgba(250,204,21,0.8)', tree:{trunk:'#422006',main:'#ca8a04',light:'#eab308',dark:'#a16207'}, rock:'#b45309', cactus:'#65a30d', skyStars:'rgba(255,255,255,0.25)' },
            space:     { skyDay:['#1e1b4b','#312e81','#3730a3'], skyNight:['#0f0a1e','#1e1b4b','#312e81'], groundDay:['#4c1d95','#5b21b6','#6d28d9'], groundNight:['#1e1b4b','#0f0a1e','#05030a'], sun:'rgba(167,139,250,0.7)', tree:{trunk:'#4c1d95',main:'#a78bfa',light:'#c4b5fd',dark:'#7c3aed'}, rock:'#8b5cf6', cactus:'#c084fc', skyStars:'rgba(196,181,253,0.7)' },
            night:     { skyDay:['#1c1917','#292524','#44403c'], skyNight:['#0c0a09','#1c1917','#292524'], groundDay:['#57534e','#44403c','#292524'], groundNight:['#1c1917','#0c0a09','#050403'], sun:'rgba(251,191,36,0.5)', tree:{trunk:'#292524',main:'#a8a29e',light:'#d6d3d1',dark:'#57534e'}, rock:'#f59e0b', cactus:'#84cc16', skyStars:'rgba(255,255,255,0.5)' },
            volcano:   { skyDay:['#450a0a','#7f1d1d','#991b1b'], skyNight:['#1c0505','#450a0a','#7f1d1d'], groundDay:['#b91c1c','#991b1b','#7f1d1d'], groundNight:['#450a0a','#1c0505','#0a0202'], sun:'rgba(239,68,68,0.7)', tree:{trunk:'#7f1d1d',main:'#ef4444',light:'#f87171',dark:'#b91c1c'}, rock:'#f97316', cactus:'#fbbf24', skyStars:'rgba(254,202,202,0.4)' },
            ocean:     { skyDay:['#ecfeff','#cffafe','#a5f3fc'], skyNight:['#083344','#164e63','#155e75'], groundDay:['#67e8f9','#22d3ee','#06b6d4'], groundNight:['#083344','#042f2e','#022c22'], sun:'rgba(103,232,249,0.8)', tree:{trunk:'#0e7490',main:'#22d3ee',light:'#67e8f9',dark:'#0891b2'}, rock:'#06b6d4', cactus:'#2dd4bf', skyStars:'rgba(165,243,252,0.4)' },
            desert:    { skyDay:['#fef3c7','#fde68a','#fcd34d'], skyNight:['#1c1917','#292524','#44403c'], groundDay:['#f59e0b','#d97706','#b45309'], groundNight:['#44403c','#292524','#1c1917'], sun:'rgba(251,191,36,0.9)', tree:{trunk:'#78350f',main:'#fbbf24',light:'#fde047',dark:'#b45309'}, rock:'#ea580c', cactus:'#65a30d', skyStars:'rgba(255,255,255,0.3)' },
            magic:     { skyDay:['#faf5ff','#f3e8ff','#e9d5ff'], skyNight:['#2e1065','#4c1d95','#5b21b6'], groundDay:['#a855f7','#9333ea','#7e22ce'], groundNight:['#2e1065','#1e0a3c','#0f051f'], sun:'rgba(216,180,254,0.8)', tree:{trunk:'#5b21b6',main:'#c084fc',light:'#e9d5ff',dark:'#7c3aed'}, rock:'#a855f7', cactus:'#d8b4fe', skyStars:'rgba(233,213,255,0.6)' },
            toon:      { skyDay:['#fef9c3','#fef08a','#fde047'], skyNight:['#422006','#713f12','#854d0e'], groundDay:['#facc15','#eab308','#ca8a04'], groundNight:['#422006','#713f12','#854d0e'], sun:'rgba(253,224,71,0.9)', tree:{trunk:'#854d0e',main:'#facc15',light:'#fef08a',dark:'#ca8a04'}, rock:'#f97316', cactus:'#84cc16', skyStars:'rgba(254,240,138,0.5)' },
            cyberpunk: { skyDay:['#1a0a1a','#2a0a2a','#3a0a3a'], skyNight:['#0a0010','#1a0a1a','#2a0a2a'], groundDay:['#4a0a4a','#3a0a3a','#2a0a2a'], groundNight:['#0a0010','#1a0a1a','#050005'], sun:'rgba(236,72,153,0.6)', tree:{trunk:'#2a0a2a',main:'#ec4899',light:'#f472b6',dark:'#be185d'}, rock:'#d946ef', cactus:'#e879f9', skyStars:'rgba(244,114,182,0.6)' },
            mono:      { skyDay:['#f5f5f5','#e5e5e5','#d4d4d4'], skyNight:['#171717','#262626','#404040'], groundDay:['#a3a3a3','#737373','#525252'], groundNight:['#262626','#171717','#0a0a0a'], sun:'rgba(212,212,212,0.7)', tree:{trunk:'#404040',main:'#a3a3a3',light:'#d4d4d4',dark:'#525252'}, rock:'#737373', cactus:'#a3a3a3', skyStars:'rgba(255,255,255,0.4)' },
            sepia:     { skyDay:['#fef3c7','#fde68a','#fcd34d'], skyNight:['#292524','#44403c','#57534e'], groundDay:['#d97706','#b45309','#92400e'], groundNight:['#44403c','#292524','#1c1917'], sun:'rgba(251,191,36,0.75)', tree:{trunk:'#78350f',main:'#d97706',light:'#fbbf24',dark:'#b45309'}, rock:'#a16207', cactus:'#ca8a04', skyStars:'rgba(253,230,138,0.4)' },
            aurora:    { skyDay:['#1e1b4b','#312e81','#3730a3'], skyNight:['#0f0a1e','#1e1b4b','#312e81'], groundDay:['#4c1d95','#5b21b6','#6d28d9'], groundNight:['#1e1b4b','#0f0a1e','#05030a'], sun:'rgba(167,139,250,0.7)', tree:{trunk:'#4c1d95',main:'#a78bfa',light:'#c4b5fd',dark:'#7c3aed'}, rock:'#8b5cf6', cactus:'#c084fc', skyStars:'rgba(196,181,253,0.7)' },
            synthwave: { skyDay:['#2a0a1a','#3a0a2a','#1a0010'], skyNight:['#15000a','#250015','#350020'], groundDay:['#4a0a2a','#3a0a1a','#2a0010'], groundNight:['#15000a','#250015','#050000'], sun:'rgba(255,0,150,0.6)', tree:{trunk:'#2a0a1a',main:'#ff0080',light:'#ff66b3',dark:'#cc0066'}, rock:'#00d4ff', cactus:'#ff0080', skyStars:'rgba(255,100,180,0.6)' }
        };
        return dryMap[themeId] || dryMap.classic;
    }

    if (season === 'wet') {
        const wetMap = {
            classic:   { skyDay:['#bae6fd','#7dd3fc','#38bdf8'], skyNight:['#0c4a6e','#075985','#0369a1'], groundDay:['#166534','#15803d','#14532d'], groundNight:['#052e16','#064e3b','#022c22'], sun:'rgba(125,211,252,0.55)', tree:{trunk:'#3f6212',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#0ea5e9', cactus:'#14b8a6', skyStars:'rgba(186,230,253,0.45)' },
            city:      { skyDay:['#e0f2fe','#bae6fd','#7dd3fc'], skyNight:['#0f172a','#1e293b','#334155'], groundDay:['#334155','#1e293b','#0f172a'], groundNight:['#020617','#0f172a','#1e293b'], sun:'rgba(56,189,248,0.5)', tree:{trunk:'#1e293b',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(186,230,253,0.4)' },
            beach:     { skyDay:['#cffafe','#a5f3fc','#67e8f9'], skyNight:['#083344','#164e63','#155e75'], groundDay:['#0e7490','#155e75','#164e63'], groundNight:['#042f2e','#083344','#134e4a'], sun:'rgba(103,232,249,0.6)', tree:{trunk:'#134e4a',main:'#22d3ee',light:'#67e8f9',dark:'#0e7490'}, rock:'#06b6d4', cactus:'#2dd4bf', skyStars:'rgba(165,243,252,0.5)' },
            forest:    { skyDay:['#dcfce7','#bbf7d0','#86efac'], skyNight:['#052e16','#14532d','#166534'], groundDay:['#15803d','#166534','#14532d'], groundNight:['#022c22','#052e16','#064e3b'], sun:'rgba(134,239,172,0.6)', tree:{trunk:'#14532d',main:'#22c55e',light:'#4ade80',dark:'#15803d'}, rock:'#16a34a', cactus:'#4ade80', skyStars:'rgba(187,247,208,0.4)' },
            space:     { skyDay:['#0c4a6e','#075985','#0369a1'], skyNight:['#082f49','#0c4a6e','#075985'], groundDay:['#0e7490','#155e75','#164e63'], groundNight:['#042f2e','#083344','#0c4a6e'], sun:'rgba(56,189,248,0.6)', tree:{trunk:'#0e7490',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(125,211,252,0.6)' },
            night:     { skyDay:['#0f172a','#1e293b','#334155'], skyNight:['#020617','#0f172a','#1e293b'], groundDay:['#1e293b','#334155','#475569'], groundNight:['#020617','#0f172a','#1e293b'], sun:'rgba(56,189,248,0.4)', tree:{trunk:'#1e293b',main:'#64748b',light:'#94a3b8',dark:'#334155'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(186,230,253,0.5)' },
            volcano:   { skyDay:['#1e1b4b','#312e81','#3730a3'], skyNight:['#0f0a1e','#1e1b4b','#312e81'], groundDay:['#4c1d95','#5b21b6','#6d28d9'], groundNight:['#1e1b4b','#0f0a1e','#05030a'], sun:'rgba(167,139,250,0.5)', tree:{trunk:'#4c1d95',main:'#a78bfa',light:'#c4b5fd',dark:'#7c3aed'}, rock:'#8b5cf6', cactus:'#c084fc', skyStars:'rgba(196,181,253,0.5)' },
            ocean:     { skyDay:['#0c4a6e','#075985','#0369a1'], skyNight:['#082f49','#0c4a6e','#075985'], groundDay:['#0e7490','#155e75','#164e63'], groundNight:['#042f2e','#083344','#0c4a6e'], sun:'rgba(14,165,233,0.5)', tree:{trunk:'#0e7490',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(125,211,252,0.5)' },
            desert:    { skyDay:['#d1fae5','#a7f3d0','#6ee7b7'], skyNight:['#064e3b','#065f46','#047857'], groundDay:['#059669','#047857','#065f46'], groundNight:['#022c22','#064e3b','#065f46'], sun:'rgba(110,231,183,0.6)', tree:{trunk:'#065f46',main:'#10b981',light:'#34d399',dark:'#047857'}, rock:'#14b8a6', cactus:'#2dd4bf', skyStars:'rgba(167,243,208,0.4)' },
            magic:     { skyDay:['#ede9fe','#ddd6fe','#c4b5fd'], skyNight:['#1e1b4b','#312e81','#3730a3'], groundDay:['#8b5cf6','#7c3aed','#6d28d9'], groundNight:['#1e1b4b','#0f0a1e','#05030a'], sun:'rgba(196,181,253,0.6)', tree:{trunk:'#4c1d95',main:'#a78bfa',light:'#c4b5fd',dark:'#7c3aed'}, rock:'#8b5cf6', cactus:'#c084fc', skyStars:'rgba(196,181,253,0.5)' },
            toon:      { skyDay:['#ccfbf1','#99f6e4','#5eead4'], skyNight:['#042f2e','#134e4a','#115e59'], groundDay:['#14b8a6','#0d9488','#0f766e'], groundNight:['#042f2e','#134e4a','#115e59'], sun:'rgba(94,234,212,0.7)', tree:{trunk:'#115e59',main:'#2dd4bf',light:'#5eead4',dark:'#0d9488'}, rock:'#14b8a6', cactus:'#2dd4bf', skyStars:'rgba(153,246,228,0.5)' },
            cyberpunk: { skyDay:['#0a1628','#0f2744','#163a5f'], skyNight:['#020617','#0a1628','#0f2744'], groundDay:['#0e4d64','#0c3a4d','#0a2a3a'], groundNight:['#020617','#0a1628','#050d18'], sun:'rgba(56,189,248,0.5)', tree:{trunk:'#0c3a4d',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(125,211,252,0.5)' },
            mono:      { skyDay:['#e5e5e5','#d4d4d4','#a3a3a3'], skyNight:['#0a0a0a','#171717','#262626'], groundDay:['#525252','#404040','#262626'], groundNight:['#0a0a0a','#171717','#050505'], sun:'rgba(163,163,163,0.5)', tree:{trunk:'#262626',main:'#737373',light:'#a3a3a3',dark:'#404040'}, rock:'#525252', cactus:'#737373', skyStars:'rgba(212,212,212,0.4)' },
            sepia:     { skyDay:['#ecfccb','#d9f99d','#bef264'], skyNight:['#1a2e05','#365314','#3f6212'], groundDay:['#65a30d','#4d7c0f','#3f6212'], groundNight:['#1a2e05','#14532d','#052e16'], sun:'rgba(190,242,100,0.6)', tree:{trunk:'#3f6212',main:'#84cc16',light:'#a3e635',dark:'#65a30d'}, rock:'#65a30d', cactus:'#a3e635', skyStars:'rgba(217,249,157,0.4)' },
            aurora:    { skyDay:['#0c4a6e','#075985','#0369a1'], skyNight:['#082f49','#0c4a6e','#075985'], groundDay:['#0e7490','#155e75','#164e63'], groundNight:['#042f2e','#083344','#0c4a6e'], sun:'rgba(56,189,248,0.6)', tree:{trunk:'#0e7490',main:'#38bdf8',light:'#7dd3fc',dark:'#0284c7'}, rock:'#0ea5e9', cactus:'#22d3ee', skyStars:'rgba(125,211,252,0.6)' },
            synthwave: { skyDay:['#0a1628','#0f2744','#163a5f'], skyNight:['#020617','#0a1628','#0f2744'], groundDay:['#0e4d64','#0c3a4d','#0a2a3a'], groundNight:['#020617','#0a1628','#050d18'], sun:'rgba(0,212,255,0.5)', tree:{trunk:'#0c3a4d',main:'#00d4ff',light:'#67e8f9',dark:'#0891b2'}, rock:'#00d4ff', cactus:'#22d3ee', skyStars:'rgba(103,232,249,0.5)' }
        };
        return wetMap[themeId] || wetMap.classic;
    }

    if (season === 'hot') {
        const base = getThemePalette(themeId, 'dry');
        return Object.assign({}, base, { sun: 'rgba(248,113,113,0.85)' });
    }
    if (season === 'rainy') {
        return getThemePalette(themeId, 'wet');
    }
    if (season === 'cool') {
        const base = getThemePalette(themeId, 'wet');
        return Object.assign({}, base, { sun: 'rgba(134,239,172,0.7)' });
    }

    const theme = THEME_PALETTES[themeId] || THEME_PALETTES.classic;
    return theme[season] || theme.autumn || THEME_PALETTES.classic.autumn;
}

function getTheme() { return getThemePalette(currentTheme, currentSeason); }
function getSkyColors(isNight) { const p = getTheme(); return isNight ? p.skyNight : p.skyDay; }
function getGroundColors(isNight) { const p = getTheme(); return isNight ? p.groundNight : p.groundDay; }
function getTreeColors() { return getTheme().tree; }
function getRockColor() { return getTheme().rock; }
function getCactusColor() { return getTheme().cactus; }
function getSunColor() { return getTheme().sun; }
function getSkyStarsColor() { return getTheme().skyStars || 'rgba(255,255,255,0.2)'; }

// ============================================================
// بخش ۱۰: متغیرهای اصلی
// ============================================================

let isOnline = true;
let audioContext = null;
let musicMaster = null;
let musicTimer = null;
let musicStep = 0;

let soundEnabled = localStorage.getItem("foxSound") !== "off";
let currentTheme = localStorage.getItem("foxTheme") || "classic";
let language = localStorage.getItem("foxLanguage") || "en";
let currentSkinId = localStorage.getItem('foxSkin') || 'classic';

let walletDataWritable = true;
let purchasedSkins;
try {
    const purchasedSkinsRaw = localStorage.getItem('purchasedSkins');
    purchasedSkins = JSON.parse(purchasedSkinsRaw === null ? '["classic"]' : purchasedSkinsRaw);
    if (!Array.isArray(purchasedSkins) || purchasedSkins.some(id => typeof id !== 'string')) {
        walletDataWritable = false;
        purchasedSkins = ['classic'];
    }
} catch(e) {
    // Keep the original value untouched; do not overwrite damaged legacy data.
    walletDataWritable = false;
    purchasedSkins = ['classic'];
}

let best = loadNumber("foxBest");
let gamesPlayed = loadNumber("foxGames");
let totalEggs = loadNumber("foxEggs");
let totalScore = loadNumber("foxTotalScore");

let playing = false;
let score = 0;
let speed = 500;
let lastTime = 0;
let eggTimer = 0;
let obstacleTimer = 1.35;
let combo = 0;
let comboTimer = 0;

let eggs = [];
let obstacles = [];
let powerups = [];
let particles = [];

let shieldActive = false;
let shieldHits = 0;
let shieldTimer = 0;
let speedBoostActive = false;
let speedBoostTimer = 0;
let powerupTimerValue = 0;

let gameTime = 0;
let isNight = false;
let lastDayCycle = -1;
let MAX_PARTICLES = 40;

let peer = null;
let conn = null;
let isHost = false;
let remoteData = { active: false, score: 0, dead: false, alive: false };
let lastNetworkSend = 0;

let isReady = false;
let isOpponentReady = false;
let isStartingCountdown = false;
let gameStarted = false;
let wasMultiplayer = false;
let lastEnemyScore = 0;

let myDead = false;
let enemyDead = false;
let enemyAlive = false;

const POWERUP_CONFIG = {
    shield: { duration:15, color:'#4fc3f7', icon:'🛡️', startTime:10, maxHits:1 },
    speed: { duration:15, color:'#ffd54f', icon:'⚡', startTime:10, speedMultiplier:1.2 }
};

const fox = {
    x:100, y:0, w:62, h:48,
    vy:0, gravity:2100, jump:-780,
    grounded:true, animation:0
};

// ============================================================
// بخش ۱۱: توابع کمکی
// ============================================================

// Local anti-cheat: lightweight, event-driven checks. This raises the cost of
// casual edits, but an offline HTML client cannot provide server-grade security.
const FOX_AC = (() => {
    const VALID_EGG_VALUES = new Set([1, 2, 5, 10, 25]);
    const consumedEggs = new WeakSet();
    let runScore = 0;
    let windowStart = 0;
    let windowPoints = 0;
    let flagged = false;

    function mark(reason) {
        if (flagged) return;
        flagged = true;
        try { localStorage.setItem('_foxAcFlag', String(reason || 'integrity')); } catch (_) {}
        console.warn('[Fox Eggs] Anti-cheat check flagged this session:', reason);
    }

    function resetRun() {
        runScore = 0;
        windowStart = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        windowPoints = 0;
        // A stored integrity flag survives a new run; do not clear evidence by restarting.
        try { flagged = !!localStorage.getItem('_foxAcFlag'); } catch (_) { flagged = false; }
    }

    function acceptEgg(egg, multiplier, currentScore) {
        // A detected current-session violation permanently blocks further rewards.
        if (flagged) return 0;
        if (!egg || typeof egg !== 'object' || !eggs.includes(egg) || consumedEggs.has(egg)) {
            mark('invalid-egg-event');
            return 0;
        }
        if (!VALID_EGG_VALUES.has(egg.value) || !Number.isInteger(multiplier) || multiplier < 1 || multiplier > 3) {
            mark('invalid-egg-value');
            return 0;
        }
        const earned = egg.value * multiplier;
        if (!Number.isSafeInteger(earned) || earned < 1 || earned > 75) {
            mark('invalid-earned-points');
            return 0;
        }
        const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        if (now - windowStart > 1000) {
            windowStart = now;
            windowPoints = 0;
        }
        if (windowPoints + earned > 250) {
            mark('score-rate-limit');
            return 0;
        }
        if (!Number.isSafeInteger(currentScore) || currentScore !== runScore) {
            mark('score-was-modified');
            return 0;
        }
        consumedEggs.add(egg);
        windowPoints += earned;
        runScore += earned;
        // Record only accepted gameplay events; hashing is batched outside the frame loop.
        if (typeof FOX_INTEGRITY !== 'undefined') {
            FOX_INTEGRITY.recordEgg(egg.value, multiplier, earned);
        }
        return earned;
    }

    function verifyScore(currentScore) {
        if (flagged) {
            score = runScore;
            return false;
        }
        if (currentScore !== runScore) {
            mark('runtime-score-mismatch');
            score = runScore;
            return false;
        }
        return true;
    }

    function verifyRemoteScore(nextScore, previousScore, elapsedMs) {
        if (!Number.isSafeInteger(nextScore) || nextScore < 0 || nextScore > 10000000) return false;
        if (nextScore < previousScore) return false;
        const elapsed = Math.max(100, Math.min(5000, elapsedMs || 100));
        const allowedIncrease = Math.ceil((elapsed / 1000) * 400) + 100;
        return (nextScore - previousScore) <= allowedIncrease;
    }

    return { mark, resetRun, acceptEgg, verifyScore, verifyRemoteScore, isFlagged: () => flagged };
})();

// Cryptographic wallet/run integrity. The HMAC key is non-extractable and stored
// as a CryptoKey in IndexedDB. This raises the cost of casual LocalStorage edits;
// it is not a server-grade trust boundary in an offline client.
const FOX_INTEGRITY = (() => {
    const DB_NAME = 'fox-eggs-integrity-v1';
    const STORE_NAME = 'crypto';
    const KEY_ID = 'wallet-hmac-key';
    const encoder = new TextEncoder();
    const GENESIS = 'FOX-EGGS-RUN-v1';
    let keyPromise = null;
    let sealTimer = null;
    let chainTimer = null;
    let sealQueue = Promise.resolve();
    let flushingChain = false;
    let chainHash = GENESIS;
    let chainCount = 0;
    let pendingEvents = [];
    let compromised = false;
    let operational = false;
    let ready = Promise.resolve(false);
    let initializationFinished = false;
    let initializationInFlight = false;

    function walletRaw() {
        // Include owned skins and selected skin: they are player assets, not display-only preferences.
        return ['foxBest', 'foxGames', 'foxEggs', 'foxTotalScore', 'purchasedSkins', 'foxSkin']
            .map(key => {
                const value = localStorage.getItem(key);
                return value === null ? '<missing>' : value;
            }).join('|');
    }

    function legacyFingerprint() {
        const raw = walletRaw();
        let hash = 2166136261;
        for (let i = 0; i < raw.length; i++) {
            hash ^= raw.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return (hash >>> 0).toString(16);
    }

    function integrityPayload() {
        return [walletRaw(), chainHash, String(chainCount)].join('|');
    }

    function openDb() {
        return new Promise((resolve, reject) => {
            if (!('indexedDB' in window)) return reject(new Error('indexeddb-unavailable'));
            const request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error || new Error('indexeddb-open-failed'));
            request.onblocked = () => reject(new Error('indexeddb-blocked'));
        });
    }

    async function loadOrCreateKey() {
        if (keyPromise) return keyPromise;
        keyPromise = (async () => {
            if (!window.crypto || !crypto.subtle) throw new Error('webcrypto-unavailable');
            const db = await openDb();
            try {
                const existing = await new Promise((resolve, reject) => {
                    const tx = db.transaction(STORE_NAME, 'readonly');
                    const req = tx.objectStore(STORE_NAME).get(KEY_ID);
                    req.onsuccess = () => resolve(req.result || null);
                    req.onerror = () => reject(req.error || new Error('key-read-failed'));
                });
                if (existing) return { key: existing, created: false };
                const generated = await crypto.subtle.generateKey(
                    { name: 'HMAC', hash: 'SHA-256', length: 256 }, false, ['sign', 'verify']
                );
                await new Promise((resolve, reject) => {
                    const tx = db.transaction(STORE_NAME, 'readwrite');
                    tx.objectStore(STORE_NAME).put(generated, KEY_ID);
                    tx.oncomplete = resolve;
                    tx.onerror = () => reject(tx.error || new Error('key-write-failed'));
                    tx.onabort = () => reject(tx.error || new Error('key-write-aborted'));
                });
                return { key: generated, created: true };
            } finally { db.close(); }
        })().catch(error => { keyPromise = null; throw error; });
        return keyPromise;
    }

    function toHex(buffer) {
        return Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, '0')).join('');
    }

    async function signPayload(payload, key) {
        const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
        return toHex(signature);
    }

    async function verifyAndSealInitialState() {
        try {
            const migrationV2 = localStorage.getItem('_foxIntegrityMigrationV2') === '1';
            const migrationV3 = localStorage.getItem('_foxIntegrityMigrationV3') === '1';
            const savedSeal = localStorage.getItem('_foxWalletHmac');
            const savedChain = localStorage.getItem('_foxRunChain');
            const savedCount = localStorage.getItem('_foxRunChainCount');

            // Import the existing run-history snapshot as legacy data, not proof of cheating.
            if (savedChain) {
                if (!/^[a-f0-9]{64}$/i.test(savedChain)) throw new Error('invalid-run-chain-head');
                chainHash = savedChain;
            }
            if (savedCount !== null) {
                if (!/^\d+$/.test(savedCount) || !Number.isSafeInteger(Number(savedCount))) throw new Error('invalid-run-chain-count');
                chainCount = Number(savedCount);
            }

            const result = await loadOrCreateKey();

            if (!migrationV3) {
                // Files already migrated by the V2 build must first pass their old HMAC.
                // Only after that check do we extend the authenticated payload to cosmetics.
                if (migrationV2) {
                    if (localStorage.getItem('_foxAcFlag')) {
                        FOX_AC.mark('previous-tamper-flag');
                        compromised = true;
                        return false;
                    }
                    if (result.created || !savedSeal) {
                        compromised = true;
                        FOX_AC.mark(result.created ? 'integrity-key-was-lost' : 'wallet-hmac-missing');
                        return false;
                    }
                    const legacyRaw = ['foxBest', 'foxGames', 'foxEggs', 'foxTotalScore']
                        .map(key => localStorage.getItem(key) || '0').join('|');
                    const legacyPayload = [legacyRaw, chainHash, String(chainCount)].join('|');
                    const legacyExpected = await signPayload(legacyPayload, result.key);
                    if (legacyExpected !== savedSeal) {
                        compromised = true;
                        FOX_AC.mark('wallet-hmac-mismatch-during-v2-upgrade');
                        return false;
                    }
                } else {
                    // One-time migration: accept the current legacy wallet as the baseline.
                    // Historical flags/checksums cannot prove tampering before this boundary.
                    compromised = false;
                    try { localStorage.removeItem('_foxAcFlag'); } catch (_) {}
                }

                // Stage the expanded-payload migration so an interrupted write can be
                // distinguished from a completed V3 baseline on the next launch.
                localStorage.setItem('_foxIntegrityMigrationV3Pending', '1');
                const sealed = await writeSeal(result.key);
                if (!sealed) throw new Error('legacy-baseline-seal-failed');
                localStorage.setItem('_foxIntegrityMigrationV2', '1');
                localStorage.setItem('_foxIntegrityMigrationV3', '1');
                localStorage.removeItem('_foxIntegrityMigrationV3Pending');
                operational = true;
                console.info('[Fox Eggs] Player data migrated/upgraded; new HMAC baseline created.');
                return true;
            }

            // A flag recorded after migration remains active across launches.
            if (localStorage.getItem('_foxAcFlag')) {
                FOX_AC.mark('previous-tamper-flag');
            }

            if (result.created) {
                compromised = true;
                FOX_AC.mark('integrity-key-was-lost');
            } else if (!savedSeal) {
                compromised = true;
                FOX_AC.mark('wallet-hmac-missing');
            } else {
                const expected = await signPayload(integrityPayload(), result.key);
                if (expected !== savedSeal) {
                    compromised = true;
                    FOX_AC.mark('wallet-hmac-mismatch');
                }
            }
            operational = !compromised;
            if (operational) console.info('[Fox Eggs] Integrity verification passed.', { chainEventCount: chainCount, authenticatedFields: 6 });
            return operational;
        } catch (error) {
            // Storage/crypto outages are operational failures, not proof of cheating.
            operational = false;
            console.warn('[Fox Eggs] Cryptographic integrity initialization failed:', error);
            return false;
        }
    }

    function writeSeal(existingKey) {
        if (compromised) return Promise.resolve(false);
        const job = sealQueue.then(async () => {
            if (compromised) return false;
            try {
                const result = existingKey ? { key: existingKey } : await loadOrCreateKey();
                let payload = '';
                let signature = '';
                // Retry a few times if the wallet/run snapshot changes during WebCrypto.
                for (let attempt = 0; attempt < 3; attempt++) {
                    payload = integrityPayload();
                    signature = await signPayload(payload, result.key);
                    if (payload === integrityPayload()) break;
                }
                if (payload !== integrityPayload()) return false;
                // Write the compatibility checksum first; the HMAC is the commit marker.
                localStorage.setItem('_foxWalletCheck', legacyFingerprint());
                localStorage.setItem('_foxWalletHmac', signature);
                return true;
            } catch (error) {
                console.warn('[Fox Eggs] Could not seal wallet state:', error);
                return false;
            }
        });
        sealQueue = job.catch(() => false);
        return job;
    }

    function queueSeal() {
        if (compromised || !operational) return;
        if (sealTimer) clearTimeout(sealTimer);
        sealTimer = setTimeout(() => {
            sealTimer = null;
            ready.then(() => writeSeal()).catch(() => {});
        }, 900);
    }

    async function flushChain() {
        if (flushingChain) return;
        if (!pendingEvents.length || !window.crypto || !crypto.subtle) {
            chainTimer = null;
            return;
        }
        flushingChain = true;
        chainTimer = null;
        const batch = pendingEvents.splice(0, 64);
        const previousHash = chainHash;
        const previousCount = chainCount;
        try {
            for (const eventText of batch) {
                const bytes = encoder.encode(chainHash + '|' + eventText);
                chainHash = toHex(await crypto.subtle.digest('SHA-256', bytes));
                chainCount++;
            }
            localStorage.setItem('_foxRunChain', chainHash);
            localStorage.setItem('_foxRunChainCount', String(chainCount));
            const sealed = await writeSeal();
            if (!sealed) throw new Error('run-chain-seal-failed');
        } catch (error) {
            // Roll back both memory and persisted head so a temporary storage failure
            // cannot leave a chain head that disagrees with the authenticated snapshot.
            chainHash = previousHash;
            chainCount = previousCount;
            try {
                localStorage.setItem('_foxRunChain', previousHash);
                localStorage.setItem('_foxRunChainCount', String(previousCount));
            } catch (_) {}
            pendingEvents = batch.concat(pendingEvents);
            console.warn('[Fox Eggs] Run history hashing failed:', error);
        } finally {
            flushingChain = false;
            if (pendingEvents.length) chainTimer = setTimeout(flushChain, 1000);
        }
    }

    function recordEgg(value, multiplier, earned) {
        if (!Number.isSafeInteger(value) || !Number.isSafeInteger(multiplier) || !Number.isSafeInteger(earned)) return;
        pendingEvents.push([chainCount + pendingEvents.length + 1, value, multiplier, earned].join(':'));
        if (pendingEvents.length >= 8) {
            if (chainTimer) clearTimeout(chainTimer);
            chainTimer = setTimeout(flushChain, 0);
        } else if (!chainTimer) {
            chainTimer = setTimeout(flushChain, 1200);
        }
    }

    function resetRun() {
        // Keep the append-only run chain across rounds; a round reset must not erase evidence.
        recordEvent('run-start');
    }

    function recordEvent(eventText) {
        pendingEvents.push([chainCount + pendingEvents.length + 1, String(eventText)].join(':'));
        if (pendingEvents.length >= 8) {
            if (chainTimer) clearTimeout(chainTimer);
            chainTimer = setTimeout(flushChain, 0);
        } else if (!chainTimer) {
            chainTimer = setTimeout(flushChain, 1200);
        }
    }

    async function rebaseAfterTrustedRestore() {
        const previousCompromised = compromised;
        try {
            const result = await loadOrCreateKey();
            compromised = false;
            pendingEvents = [];
            if (chainTimer) clearTimeout(chainTimer);
            chainTimer = null;
            chainHash = GENESIS;
            chainCount = 0;
            localStorage.setItem('_foxRunChain', chainHash);
            localStorage.setItem('_foxRunChainCount', '0');
            const sealed = await writeSeal(result.key);
            if (!sealed) throw new Error('restored-wallet-seal-failed');
            localStorage.setItem('_foxIntegrityMigrationV2', '1');
            localStorage.setItem('_foxIntegrityMigrationV3', '1');
            localStorage.removeItem('_foxAcFlag');
            operational = true;
            initializationFinished = true;
            ready = Promise.resolve(true);
            return true;
        } catch (error) {
            compromised = previousCompromised;
            operational = false;
            throw error;
        }
    }

    function initialize() {
        if (initializationInFlight) return ready;
        initializationFinished = false;
        initializationInFlight = true;
        operational = false;
        ready = verifyAndSealInitialState().finally(() => {
            initializationFinished = true;
            initializationInFlight = false;
        });
        return ready;
    }

    return {
        initialize,
        recordEgg,
        resetRun,
        recordEvent,
        rebaseAfterTrustedRestore,
        queueSeal,
        flush: flushChain,
        getReady: () => (operational || compromised ? ready : initialize()),
        isReady: () => initializationFinished && operational,
        isCompromised: () => compromised,
        diagnose: async () => {
            try {
                if (!initializationFinished) await ready;
                if (!operational || compromised) return {
                    ok: false, hmacMatchesCurrentData: false,
                    status: compromised ? 'compromised' : 'not-operational',
                    initialized: initializationFinished
                };

                // A normal wallet save is intentionally debounced. Wait for that already-
                // scheduled trusted save to finish; never create a new seal from this diagnostic.
                if (sealTimer) await new Promise(resolve => setTimeout(resolve, 1000));
                await sealQueue;
                const waitUntilChainIdle = Date.now() + 5000;
                while ((flushingChain || pendingEvents.length) && Date.now() < waitUntilChainIdle) {
                    if (!flushingChain && pendingEvents.length) await flushChain();
                    else await new Promise(resolve => setTimeout(resolve, 25));
                }
                if (flushingChain || pendingEvents.length) return {
                    ok: false, hmacMatchesCurrentData: false, status: 'pending-run-events',
                    pendingEvents: pendingEvents.length, initialized: true
                };

                const result = await loadOrCreateKey();
                const saved = localStorage.getItem('_foxWalletHmac');
                const storedChain = localStorage.getItem('_foxRunChain') || GENESIS;
                const storedCountRaw = localStorage.getItem('_foxRunChainCount');
                const storedCount = storedCountRaw === null ? 0 : Number(storedCountRaw);
                const chainMatches = storedChain === chainHash && storedCount === chainCount;
                if (!saved) return { ok: false, hmacMatchesCurrentData: false, status: 'missing-signature', initialized: true, chainMatches };
                if (!chainMatches) return { ok: false, hmacMatchesCurrentData: false, status: 'chain-state-mismatch', initialized: true, chainMatches, storedCount, memoryCount: chainCount };
                const expected = await signPayload(integrityPayload(), result.key);
                const matches = expected === saved;
                return {
                    ok: matches, hmacMatchesCurrentData: matches,
                    status: matches ? 'verified' : 'signature-mismatch', initialized: true,
                    chainMatches, chainEventCount: chainCount,
                    authenticatedFields: ['foxBest','foxGames','foxEggs','foxTotalScore','purchasedSkins','foxSkin'],
                    pendingSeal: !!sealTimer, tamperFlagged: !!localStorage.getItem('_foxAcFlag')
                };
            } catch (error) {
                return { ok: false, hmacMatchesCurrentData: false, status: 'verification-error', message: String(error && error.message || error) };
            }
        }
    };
})();

function walletFingerprint() {
    // Compatibility helper for older code; this is a non-cryptographic checksum.
    return FOX_INTEGRITY ? (function(){
        const raw = ['foxBest', 'foxGames', 'foxEggs', 'foxTotalScore']
            .map(key => localStorage.getItem(key) || '0').join('|');
        let hash = 2166136261;
        for (let i = 0; i < raw.length; i++) { hash ^= raw.charCodeAt(i); hash = Math.imul(hash, 16777619); }
        return (hash >>> 0).toString(16);
    })() : '0';
}

function initializeWalletIntegrity() {
    // Defer all legacy flag decisions until the one-time migration boundary is known.
    // Pre-migration flags are cleared; post-migration flags remain enforceable.
    FOX_INTEGRITY.initialize();
}

initializeWalletIntegrity();
// Run `await foxEggsIntegrityCheck()` in DevTools for a current, non-mutating report.
window.foxEggsIntegrityCheck = () => FOX_INTEGRITY.diagnose();

function loadNumber(key, defaultValue = 0) {
    try {
        const value = localStorage.getItem(key);
        if (value === null) {
            localStorage.setItem(key, String(defaultValue));
            return defaultValue;
        }
        const number = Number(value);
        if (Number.isSafeInteger(number) && number >= 0) return number;
        // Preserve the raw legacy value and make player-data writes read-only until reviewed.
        walletDataWritable = false;
        console.warn('[Fox Eggs] Invalid legacy wallet value preserved; writes are paused:', key);
        return defaultValue;
    } catch(error) {
        walletDataWritable = false;
        return defaultValue;
    }
}

let _walletBackupTimer = null;
function scheduleRestoreCodeRegeneration() {
    if (!getStoredRestorePassword()) return;
    if (_walletBackupTimer) clearTimeout(_walletBackupTimer);
    // PBKDF2/AES-GCM is intentionally not run for every egg collected.
    _walletBackupTimer = setTimeout(() => {
        _walletBackupTimer = null;
        if (getStoredRestorePassword()) regenerateRestoreCode();
    }, 1800);
}

function saveWallet() {
    const walletNumbers = [best, gamesPlayed, totalEggs, totalScore];
    if (walletNumbers.some(value => !Number.isSafeInteger(value) || value < 0) ||
        !Array.isArray(purchasedSkins) || purchasedSkins.some(id => typeof id !== 'string' || !id || id.length > 80) ||
        typeof currentSkinId !== 'string' || !currentSkinId || currentSkinId.length > 80) {
        FOX_AC.mark('invalid-wallet-state');
        console.error('[Fox Eggs] Wallet write blocked: invalid player-state values.');
        return false;
    }
    if (!walletDataWritable || FOX_AC.isFlagged() || FOX_INTEGRITY.isCompromised() || !FOX_INTEGRITY.isReady()) {
        console.warn('[Fox Eggs] Wallet write blocked: data is not writable or integrity is unavailable.');
        return false;
    }
    const keys = ['foxBest', 'foxGames', 'foxEggs', 'foxTotalScore', 'purchasedSkins', 'foxSkin'];
    const before = Object.create(null);
    try {
        keys.forEach(key => { before[key] = localStorage.getItem(key); });
    } catch(snapshotError) {
        console.warn('[Fox Eggs] Wallet snapshot failed; no writes were attempted:', snapshotError);
        return false;
    }
    try {
        const next = {
            foxBest: String(best),
            foxGames: String(gamesPlayed),
            foxEggs: String(totalEggs),
            foxTotalScore: String(totalScore),
            purchasedSkins: JSON.stringify(purchasedSkins),
            foxSkin: String(currentSkinId)
        };
        keys.forEach(key => localStorage.setItem(key, next[key]));
        localStorage.setItem('_foxWalletCheck', walletFingerprint());
    } catch(error) {
        // localStorage has no multi-key transaction; restore the previous snapshot on failure.
        for (const key of keys) {
            try {
                if (before[key] === null || before[key] === undefined) localStorage.removeItem(key);
                else localStorage.setItem(key, before[key]);
            } catch (_) {}
        }
        console.warn('[Fox Eggs] Wallet save rolled back after a storage failure:', error);
        return false;
    }
    // HMAC is debounced and never runs inside the animation-frame loop.
    FOX_INTEGRITY.queueSeal();
    scheduleRestoreCodeRegeneration();
    return true;
}

function getThemeName(themeId) {
    // Keep theme titles short and consistent across every season and event.
    const names = {
        classic:{fa:'کلاسیک',en:'Classic'}, city:{fa:'شهر',en:'City'},
        beach:{fa:'ساحل',en:'Shore'}, forest:{fa:'جنگل',en:'Forest'},
        space:{fa:'فضا',en:'Space'}, night:{fa:'شب',en:'Night'},
        volcano:{fa:'آتشفشان',en:'Volcano'}, ocean:{fa:'اقیانوس',en:'Ocean'},
        desert:{fa:'کویر',en:'Desert'}, magic:{fa:'جادو',en:'Magic'},
        toon:{fa:'کارتون',en:'Toon'}, cyberpunk:{fa:'سایبر',en:'Cyber'},
        mono:{fa:'تک‌رنگ',en:'Mono'}, sepia:{fa:'سپیا',en:'Sepia'},
        aurora:{fa:'شفق',en:'Aurora'}, synthwave:{fa:'سینث‌ویو',en:'Synthwave'}
    };
    const item = names[themeId];
    return item ? item[language === 'fa' ? 'fa' : 'en'] : themeId;
}

function getThemeIcon(themeId) {
    const eventNames = EVENT_THEME_LABELS[currentSeason];
    if (eventNames && eventNames[themeId]) return eventNames[themeId].icon;
    const names = THEME_NAMES[themeId];
    if (names && names[currentSeason] && names[currentSeason].icon) {
        return names[currentSeason].icon;
    }
    // unique fallbacks per theme for dry/wet
    const dryIcons = {classic:'🌵',city:'🏜️',beach:'🏖️',forest:'🍂',space:'☄️',night:'🌙',volcano:'🌋',ocean:'🐚',desert:'🏜️',magic:'✨',toon:'🎨',cyberpunk:'💜',mono:'⚫',sepia:'📜',aurora:'🌌',synthwave:'🌆'};
    const wetIcons = {classic:'🌴',city:'🌃',beach:'🌊',forest:'🌳',space:'🌌',night:'🌧️',volcano:'♨️',ocean:'🌊',desert:'🌵',magic:'🔮',toon:'🎪',cyberpunk:'💙',mono:'⚪',sepia:'📰',aurora:'🌠',synthwave:'🌇'};
    const hotIcons = {classic:'🔥',city:'🏙️',beach:'☀️',forest:'🌴',space:'☄️',night:'🌕',volcano:'🌋',ocean:'🌅',desert:'🏜️',magic:'✨',toon:'🎨',cyberpunk:'💜',mono:'⚫',sepia:'📜',aurora:'🌌',synthwave:'🌆'};
    const rainyIcons = {classic:'🌧️',city:'🌃',beach:'🌊',forest:'🌳',space:'🌌',night:'🌧️',volcano:'♨️',ocean:'🌊',desert:'🌵',magic:'🔮',toon:'🎪',cyberpunk:'💙',mono:'⚪',sepia:'📰',aurora:'🌠',synthwave:'🌇'};
    const coolIcons = {classic:'🍃',city:'🏡',beach:'🍃',forest:'🌲',space:'🌌',night:'🌙',volcano:'🗻',ocean:'🐚',desert:'🌵',magic:'✨',toon:'🎨',cyberpunk:'💙',mono:'⚪',sepia:'📜',aurora:'🌌',synthwave:'🌆'};
    if (currentSeason === 'dry' && dryIcons[themeId]) return dryIcons[themeId];
    if (currentSeason === 'wet' && wetIcons[themeId]) return wetIcons[themeId];
    if (currentSeason === 'hot' && hotIcons[themeId]) return hotIcons[themeId];
    if (currentSeason === 'rainy' && rainyIcons[themeId]) return rainyIcons[themeId];
    if (currentSeason === 'cool' && coolIcons[themeId]) return coolIcons[themeId];
    return '🎨';
}

function getThemeDesc(themeId) {
    // Compact subtitles: short phrases, regardless of the active season/event.
    const descriptions = {
        classic:{fa:'حال‌وهوای اصلی',en:'Original style'},
        city:{fa:'خیابان‌های روشن',en:'City lights'},
        beach:{fa:'خورشید و شن',en:'Sun & sand'},
        forest:{fa:'جنگل سرسبز',en:'Deep woods'},
        space:{fa:'کهکشان دوردست',en:'Far galaxy'},
        night:{fa:'آسمان شب',en:'Starry night'},
        volcano:{fa:'گدازه و آتش',en:'Lava & fire'},
        ocean:{fa:'موج‌های آبی',en:'Blue waves'},
        desert:{fa:'شن‌های طلایی',en:'Golden sands'},
        magic:{fa:'دنیای جادو',en:'Magic world'},
        toon:{fa:'دنیای کارتونی',en:'Toon world'},
        cyberpunk:{fa:'نورهای نئونی',en:'Neon lights'},
        mono:{fa:'سیاه و سفید',en:'Black & white'},
        sepia:{fa:'رنگ‌های قدیمی',en:'Vintage tones'},
        aurora:{fa:'شفق قطبی',en:'Northern lights'},
        synthwave:{fa:'رترو نئونی',en:'Retro neon'}
    };
    const item = descriptions[themeId];
    return item ? item[language === 'fa' ? 'fa' : 'en'] : (language === 'fa' ? 'تم ویژه' : 'Special theme');
}

function getSkin(id) { return FOX_SKINS.find(s => s.id === id) || FOX_SKINS[0]; }
function isSkinOwned(id) { return purchasedSkins.includes(id); }
function isSkinActive(id) { return currentSkinId === id; }

function getRarityLabel(rarity) {
    const labels = {
        common:{fa:'معمولی',en:'Common'}, uncommon:{fa:'نادر',en:'Uncommon'},
        rare:{fa:'کمیاب',en:'Rare'}, epic:{fa:'حماسی',en:'Epic'},
        legendary:{fa:'افسانه‌ای',en:'Legendary'}, mythic:{fa:'اسطوره‌ای',en:'Mythic'}
    };
    return labels[rarity] ? (language === 'fa' ? labels[rarity].fa : labels[rarity].en) : rarity;
}

const NEON_EGG_COLORS = [["#ffffff", 1], ["#00ff88", 2], ["#00aaff", 5], ["#ff00ff", 10], ["#ffff00", 25]];
const MONO_EGG_COLORS_DAY = [["#2a2a2a", 1], ["#4a4a4a", 2], ["#666666", 5], ["#888888", 10], ["#aaaaaa", 25]];
const MONO_EGG_COLORS_NIGHT = [["#f5f5f5", 1], ["#cccccc", 2], ["#aaaaaa", 5], ["#888888", 10], ["#666666", 25]];
const MONO_EGG_COLORS_DARK_BG = [["#ffffff", 1], ["#e8e8e8", 2], ["#d0d0d0", 5], ["#b8b8b8", 10], ["#a0a0a0", 25]];
const SEPIA_EGG_COLORS_DAY = [["#5a4a3a", 1], ["#7a6a4a", 2], ["#9a8a6a", 5], ["#baa88a", 10], ["#d8ccb0", 25]];
const SEPIA_EGG_COLORS_NIGHT = [["#e8dcc0", 1], ["#c8b898", 2], ["#a89878", 5], ["#8a7a5a", 10], ["#6a5a3a", 25]];

function getEggColors() {
    // A vivid, theme-independent palette keeps eggs distinct from every scene.
    // The outline in drawEgg() supplies an additional contrast boundary.
    return [
        ["#ffffff", 1],
        ["#ffd700", 2],
        ["#ff69b4", 5],
        ["#45d7ff", 10],
        ["#ff8c00", 25]
    ];
}

function updateSpeed() {
    // Uncapped difficulty curve: at 2,000 points the normal game speed is 2,200.
    // Every additional point keeps increasing speed; there is no upper speed limit.
    const safeScore = Math.max(0, score);
    const baseSpeed = 500
        + Math.min(safeScore, 1000) * 0.7
        + Math.max(0, safeScore - 1000);

    // Preserve the existing 10% speed-boost effect, with no upper speed limit.
    speed = speedBoostActive ? baseSpeed * 1.10 : baseSpeed;

    // Keep the original jump launch and upward arc. Increase descent gravity with speed
    // without a hard cap, so late-game landings become progressively faster.
    fox.jump = -780;
    fox.gravity = 2100 + Math.max(0, speed - 900) * 3.6;
}

function updateDayNight() {
    const cycle = Math.floor(score / 100);
    isNight = cycle % 2 === 1;
    if (cycle !== lastDayCycle) lastDayCycle = cycle;
}

function resetFox() {
    fox.x = Math.max(70, W * .14);
    fox.y = ground() - fox.h;
    fox.vy = 0;
    fox.grounded = true;
    fox.animation = 0;
}

function collision(a, b, padA, padB) {
    if (padA === undefined) padA = 8;
    if (padB === undefined) padB = padA;
    return a.x + padA < b.x + b.w - padB &&
           a.x + a.w - padA > b.x + padB &&
           a.y + padA < b.y + b.h - padB &&
           a.y + a.h - padA > b.y + padB;
}

function jump() {
    if (!playing) return;
    if (fox.grounded) {
        fox.vy = fox.jump;
        fox.grounded = false;
    }
}

function showToast(msg, duration = 3200) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.style.whiteSpace = 'pre-line';
    toast.style.display = 'block';
    void toast.offsetWidth;
    toast.style.animation = 'fadeInUp 0.3s ease';
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.style.animation = 'fadeOutDown 0.3s ease';
        setTimeout(() => { toast.style.display = 'none'; }, 300);
    }, duration);
}

// ============================================================
// بخش ۱۲: سیستم صدا
// ============================================================

function initAudio() {
    if (audioContext) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioContext = new AudioCtx();
    musicMaster = audioContext.createGain();
    musicMaster.gain.value = soundEnabled ? 0.075 : 0;
    musicMaster.connect(audioContext.destination);
}

function playTone(frequency, duration, type="square", volume=.08, delay=0) {
    if (!audioContext || !soundEnabled) return;
    const now = audioContext.currentTime + delay;
    const o = audioContext.createOscillator();
    const g = audioContext.createGain();
    o.type = type;
    o.frequency.setValueAtTime(frequency, now);
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(volume, now + .008);
    g.gain.exponentialRampToValueAtTime(.001, now + duration);
    o.connect(g);
    g.connect(musicMaster);
    o.start(now);
    o.stop(now + duration + .03);
}

function playKick() {
    if (!audioContext || !soundEnabled) return;
    const now = audioContext.currentTime;
    const o = audioContext.createOscillator();
    const g = audioContext.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(120, now);
    o.frequency.exponentialRampToValueAtTime(45, now + .12);
    g.gain.setValueAtTime(.12, now);
    g.gain.exponentialRampToValueAtTime(.001, now + .14);
    o.connect(g);
    g.connect(musicMaster);
    o.start(now);
    o.stop(now + .15);
}

function playHat() {
    if (!audioContext || !soundEnabled) return;
    const buffer = audioContext.createBuffer(1, audioContext.sampleRate * .035, audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const s = audioContext.createBufferSource();
    const g = audioContext.createGain();
    g.gain.value = .025;
    s.buffer = buffer;
    s.connect(g);
    g.connect(musicMaster);
    s.start();
}

const MELODIES = {
    spring: { notes:[523.25,659.25,783.99,659.25,587.33,698.46,880.00,698.46,523.25,659.25,783.99,987.77,880.00,783.99,659.25,587.33], tempo:190 },
    summer: { notes:[523.25,587.33,659.25,783.99,880.00,783.99,659.25,587.33,523.25,659.25,783.99,880.00,987.77,880.00,783.99,659.25], tempo:200 },
    autumn: { notes:[440.00,493.88,523.25,587.33,659.25,587.33,523.25,493.88,440.00,523.25,587.33,659.25,698.46,659.25,587.33,523.25], tempo:210 },
    winter: { notes:[659.25,783.99,880.00,987.77,880.00,783.99,659.25,587.33,659.25,783.99,987.77,1046.50,987.77,880.00,783.99,659.25], tempo:220 },
    christmas: { notes:[659.25,659.25,659.25,659.25,659.25,659.25,659.25,523.25,659.25,659.25,659.25,659.25,659.25,659.25,659.25,523.25], tempo:180 },
    nowruz: { notes:[587.33,659.25,698.46,783.99,880.00,987.77,880.00,783.99,698.46,783.99,880.00,987.77,1046.50,987.77,880.00,783.99], tempo:175 },
    birthday: { notes:[523.25,523.25,587.33,523.25,698.46,659.25,523.25,523.25,587.33,523.25,783.99,698.46,523.25,523.25,1046.50,880.00], tempo:185 },
    anniversary: { notes:[523.25,659.25,783.99,1046.50,783.99,659.25,523.25,659.25,587.33,698.46,880.00,1046.50,880.00,698.46,587.33,698.46], tempo:170 },
    eidFitr: { notes:[523.25,659.25,783.99,1046.50,987.77,783.99,659.25,523.25,587.33,698.46,880.00,1046.50,987.77,880.00,698.46,587.33], tempo:180 },
    eidAdha: { notes:[587.33,698.46,880.00,1046.50,1174.66,1046.50,880.00,698.46,659.25,783.99,987.77,1174.66,1046.50,987.77,783.99,659.25], tempo:175 },
    yalda: { notes:[440.00,523.25,659.25,783.99,880.00,783.99,659.25,523.25,493.88,587.33,698.46,783.99,880.00,783.99,698.46,587.33], tempo:195 },
    valentine: { notes:[587.33,698.46,880.00,987.77,880.00,698.46,587.33,523.25,659.25,783.99,987.77,1046.50,987.77,783.99,659.25,523.25], tempo:185 }
};

function getCurrentMelody() { return MELODIES[currentSeason] || MELODIES.spring; }

function musicTick() {
    if (!playing || !soundEnabled) return;
    const melody = getCurrentMelody();
    const note = melody.notes[musicStep % melody.notes.length];
    playTone(note, .17, "square", .055);
    if (musicStep % 2 === 0) playHat();
    if (musicStep % 4 === 0) playKick();
    if (musicStep % 8 === 7) playTone(note / 2, .28, "triangle", .035, .02);
    musicStep++;
}

function startMusic() {
    initAudio();
    if (!audioContext || !musicMaster) return;
    if (audioContext.state === "suspended") audioContext.resume();
    musicMaster.gain.cancelScheduledValues(audioContext.currentTime);
    musicMaster.gain.setTargetAtTime(soundEnabled ? 0.075 : 0, audioContext.currentTime, 0.03);
    stopMusicTimer();
    musicStep = 0;
    if (soundEnabled) musicTick();
    const melody = getCurrentMelody();
    musicTimer = setInterval(musicTick, melody.tempo);
}

function stopMusicTimer() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}

function stopMusic() {
    stopMusicTimer();
    if (musicMaster && audioContext) {
        musicMaster.gain.cancelScheduledValues(audioContext.currentTime);
        musicMaster.gain.setTargetAtTime(0, audioContext.currentTime, 0.03);
    }
}

function enableSound() {
    soundEnabled = true;
    localStorage.setItem("foxSound", "on");
    initAudio();
    if (musicMaster && audioContext) {
        musicMaster.gain.cancelScheduledValues(audioContext.currentTime);
        musicMaster.gain.setTargetAtTime(.075, audioContext.currentTime, .04);
    }
    if (playing) startMusic();
    updateSoundButtons();
}

function disableSound() {
    soundEnabled = false;
    localStorage.setItem("foxSound", "off");
    stopMusic();
    updateSoundButtons();
}

function updateSoundButtons() {
    const onB = document.getElementById("soundOnButton");
    const offB = document.getElementById("soundOffButton");
    if (language === "fa") {
        onB.textContent = soundEnabled ? "🔊 روشن ✓" : "🔊 روشن";
        offB.textContent = !soundEnabled ? "🔇 خاموش ✓" : "🔇 خاموش";
    } else {
        onB.textContent = soundEnabled ? "🔊 On ✓" : "🔊 On";
        offB.textContent = !soundEnabled ? "🔇 Off ✓" : "🔇 Off";
    }
}

// ============================================================
// بخش ۱۴: رسم پس‌زمینه و صحنه
// ============================================================

let bgGradientCache = null;
let bgCacheKey = '';

function drawBackground() {
    const gy = ground();
    const skyColors = getSkyColors(isNight);
    const isSpace = currentTheme === 'space';
    const key = skyColors[0] + skyColors[2] + gy + currentTheme + currentSeason + isNight;
    if (bgCacheKey !== key || !bgGradientCache) {
        const gradient = ctx.createLinearGradient(0, 0, 0, gy);
        gradient.addColorStop(0, skyColors[0]);
        gradient.addColorStop(0.5, skyColors[1]);
        gradient.addColorStop(1, skyColors[2]);
        bgGradientCache = gradient;
        bgCacheKey = key;
    }
    ctx.fillStyle = bgGradientCache;
    ctx.fillRect(0, 0, W, gy);
    if (isSpace) {
        ctx.fillStyle = "rgba(150,100,200,0.05)";
        ctx.beginPath();
        ctx.ellipse(W * 0.2, gy * 0.3, 150, 80, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(100,150,255,0.04)";
        ctx.beginPath();
        ctx.ellipse(W * 0.7, gy * 0.2, 180, 60, -0.3, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 15; i++) {
            const x = (i * 137 + 53) % W;
            const y = (i * 97 + 31) % (gy * 0.7);
            const size = 1 + (i % 3);
            ctx.fillStyle = `rgba(200,180,255,${0.03 + (i % 3) * 0.02})`;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    const sunColor = getSunColor();
    if (isNight) {
        ctx.fillStyle = isSpace ? "rgba(255,240,220,0.1)" : "rgba(255,240,220,0.15)";
        ctx.beginPath();
        ctx.arc(W - 90, 90, 28, 0, Math.PI * 2);
        ctx.fill();
        const starColor = getSkyStarsColor();
        ctx.fillStyle = starColor;
        const starCount = isSpace ? 20 : 10;
        for (let i = 0; i < starCount; i++) {
            const x = (i * 47 + 13) % W;
            const y = 20 + (i * 37) % (gy * 0.5);
            const size = isSpace ? 1 + (i % 3) : 1 + (i % 2);
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
        if (isSpace) {
            const t = _nowSeconds;
            for (let i = 0; i < 5; i++) {
                const x = (i * 73 + 17 + t * 5) % W;
                const y = 30 + (i * 53 + 11 + t * 3) % (gy * 0.4);
                const brightness = 0.3 + Math.sin(t * 2 + i) * 0.2;
                ctx.fillStyle = `rgba(255,255,255,${brightness})`;
                ctx.beginPath();
                ctx.arc(x, y, 1 + (i % 2), 0, Math.PI * 2);
                ctx.fill();
            }
        }
    } else {
        ctx.fillStyle = sunColor;
        ctx.beginPath();
        ctx.arc(W - 90, 90, isSpace ? 30 : 35, 0, Math.PI * 2);
        ctx.fill();
        if (!isSpace) {
            ctx.fillStyle = "rgba(255,255,255,0.25)";
            drawCloud(120, 100, 1);
            drawCloud(W * 0.55, 145, 0.7);
            drawCloud(W * 0.85, 80, 0.8);
        }
    }
    const groundColors = getGroundColors(isNight);
    const groundGrad = ctx.createLinearGradient(0, gy, 0, H);
    groundGrad.addColorStop(0, groundColors[0]);
    groundGrad.addColorStop(0.5, groundColors[1]);
    groundGrad.addColorStop(1, groundColors[2]);
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, gy, W, H - gy);
    ctx.fillStyle = isNight ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";
    ctx.fillRect(0, gy, W, 3);
}

function drawCloud(x, y, s) {
    ctx.beginPath();
    ctx.arc(x, y, 20 * s, 0, Math.PI * 2);
    ctx.arc(x + 25 * s, y - 8 * s, 27 * s, 0, Math.PI * 2);
    ctx.arc(x + 52 * s, y, 20 * s, 0, Math.PI * 2);
    ctx.fill();
}

function drawPowerup(p) {
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h / 2;
    p.pulse += 0.05;
    const scaleVal = 1 + Math.sin(p.pulse) * 0.08;
    ctx.beginPath();
    ctx.arc(cx, cy, 18 * scaleVal, 0, Math.PI * 2);
    ctx.fillStyle = p.color + '30';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 14 * scaleVal, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    ctx.font = '18px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'white';
    ctx.fillText(p.icon, cx, cy + 1);
}

function drawFox(x, y, w, h, vy, grounded, animation, skinId, isRemote) {
    const running = grounded ? Math.sin(animation) * 4 : 0;
    const isSpace = currentTheme === 'space';
    const skin = getSkin(skinId || currentSkinId);

    ctx.fillStyle = isSpace ? "rgba(100,80,150,0.15)" : "rgba(0,0,0,.12)";
    ctx.beginPath();
    ctx.ellipse(x + 30, ground() + 3, 28, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    let foxColor = skin.color;
    let trailColor = skin.trailColor || 'rgba(249,115,22,0.25)';
    if (skin.id === 'rainbow') {
        const hue = (_nowSeconds * 20) % 360;
        foxColor = `hsl(${hue}, 80%, 60%)`;
        trailColor = `hsla(${hue}, 80%, 60%, 0.2)`;
    }

    if (!isRemote && playing && grounded && particles.length < MAX_PARTICLES) {
        createTrailParticle(x - 2, y + 22, trailColor);
        createTrailParticle(x - 6, y + 28, trailColor);
    }

    ctx.fillStyle = foxColor;
    ctx.beginPath();
    ctx.moveTo(x + 15, y + 28);
    ctx.quadraticCurveTo(x - 22, y + 5 + running, x - 10, y - 10 + running);
    ctx.quadraticCurveTo(x + 5, y + 5, x + 20, y + 23);
    ctx.fill();

    ctx.fillStyle = isSpace ? "#d8c8f0" : "#f5e6d0";
    ctx.beginPath();
    ctx.moveTo(x - 10, y - 10 + running);
    ctx.quadraticCurveTo(x - 25, y, x - 14, y + 12);
    ctx.quadraticCurveTo(x - 5, y + 5, x + 1, y + 7);
    ctx.fill();

    ctx.fillStyle = foxColor;
    ctx.beginPath();
    ctx.ellipse(x + 29, y + 29, 27, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isSpace ? "#d8c8f0" : "#f5e6d0";
    ctx.beginPath();
    ctx.ellipse(x + 34, y + 31, 14, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isSpace ? "#9a7aba" : "#b86b3a";
    ctx.fillRect(x + 14, y + 39 + running, 10, 11);
    ctx.fillRect(x + 39, y + 39 - running, 10, 11);

    ctx.fillStyle = foxColor;
    ctx.beginPath();
    ctx.ellipse(x + 43, y + 18, 16, 17, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isSpace ? "#9a7aba" : "#c47a3a";
    ctx.beginPath();
    ctx.ellipse(x + 52, y + 8, 21, 17, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = foxColor;
    ctx.beginPath();
    ctx.moveTo(x + 38, y - 3);
    ctx.lineTo(x + 39, y - 20);
    ctx.lineTo(x + 50, y - 6);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 53, y - 4);
    ctx.lineTo(x + 62, y - 19);
    ctx.lineTo(x + 68, y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isSpace ? "#c8b8e0" : "#f5cba0";
    ctx.beginPath();
    ctx.moveTo(x + 41, y - 6);
    ctx.lineTo(x + 41, y - 14);
    ctx.lineTo(x + 47, y - 7);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isSpace ? "#d8c8f0" : "#f5e6d0";
    ctx.beginPath();
    ctx.ellipse(x + 67, y + 13, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Natural, time-based blinking. This only changes the eye drawing;
    // movement, collision boxes, physics and all game systems stay untouched.
    const blinkPhase = (_nowSeconds + 0.73) % 4.15;
    const blinkAmount = blinkPhase < 0.19
        ? Math.sin((blinkPhase / 0.19) * Math.PI)
        : 0;
    const eyeOpenY = Math.max(0.08, 1 - blinkAmount * 0.94);
    const eyeColor = skin.eyeColor || "#1a1a2a";

    ctx.fillStyle = eyeColor;
    ctx.beginPath();
    ctx.ellipse(x + 75, y + 10, 3.5, 3.5 * eyeOpenY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + 58, y + 5, 3.5, 3.5 * eyeOpenY, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tiny highlights follow the eye opening so they disappear naturally
    // during the blink instead of floating over a closed eyelid.
    if (eyeOpenY > 0.28) {
        ctx.fillStyle = isSpace ? "#ccffdd" : "#fff";
        ctx.globalAlpha = Math.min(1, (eyeOpenY - 0.28) / 0.45);
        ctx.beginPath();
        ctx.arc(x + 59, y + 4, 1.2 * eyeOpenY, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    // Soft eyelid strokes at the brief fully-closed moment.
    if (blinkAmount > 0.78) {
        ctx.save();
        ctx.strokeStyle = isSpace ? "#6f568e" : "#874a29";
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x + 72, y + 10);
        ctx.quadraticCurveTo(x + 75, y + 12.2, x + 78, y + 10);
        ctx.moveTo(x + 55, y + 5);
        ctx.quadraticCurveTo(x + 58, y + 7.2, x + 61, y + 5);
        ctx.stroke();
        ctx.restore();
    }
}

function drawEgg(e) {
    const cx = e.x + e.w / 2;
    const isSpace = currentTheme === 'space';
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.moveTo(cx, e.y);
    ctx.bezierCurveTo(e.x + e.w, e.y + 5, e.x + e.w, e.y + 23, cx, e.y + e.h);
    ctx.bezierCurveTo(e.x, e.y + 23, e.x, e.y + 5, cx, e.y);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.ellipse(cx - e.w * 0.15, e.y + e.h * 0.28, e.w * 0.16, e.h * 0.18, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isSpace ? "rgba(200,180,255,0.25)" : "rgba(255,255,255,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(e.x + 6, e.y + 18);
    ctx.quadraticCurveTo(cx, e.y + 12, e.x + e.w - 6, e.y + 18);
    ctx.stroke();
}

function drawObstacle(o) {
    const isSpace = currentTheme === 'space';
    const treeColors = getTreeColors();
    const rockColor = getRockColor();
    const cactusColor = getCactusColor();

    if (o.type === "tree") {
        ctx.fillStyle = treeColors.trunk;
        ctx.fillRect(o.x + 16, o.y + 27, 14, o.h - 27);
        ctx.fillStyle = treeColors.dark;
        ctx.beginPath();
        ctx.arc(o.x + 7, o.y + 32, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(o.x + 40, o.y + 32, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = treeColors.main;
        ctx.beginPath();
        ctx.arc(o.x + 23, o.y + 20, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = treeColors.light;
        ctx.beginPath();
        ctx.arc(o.x + 18, o.y + 14, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath();
        ctx.arc(o.x + 20, o.y + 12, 5, 0, Math.PI * 2);
        ctx.fill();
        if (currentSeason === 'winter' || currentSeason === 'christmas') {
            ctx.fillStyle = isNight ? 'rgba(200,220,240,0.85)' : 'rgba(255,255,255,0.95)';
            ctx.beginPath();
            ctx.arc(o.x + 23, o.y + 5, 22, Math.PI, 0);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(o.x + 7, o.y + 22, 14, Math.PI, 0);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(o.x + 40, o.y + 22, 14, Math.PI, 0);
            ctx.fill();
            ctx.fillStyle = isNight ? 'rgba(200,220,240,0.7)' : 'rgba(255,255,255,0.8)';
            ctx.beginPath();
            ctx.ellipse(o.x + 23, o.y + 28, 12, 4, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        if (currentSeason === 'spring' || currentSeason === 'nowruz') {
            ctx.fillStyle = '#ffeb3b';
            ctx.beginPath();
            ctx.arc(o.x + 15, o.y + 18, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(o.x + 30, o.y + 26, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(o.x + 12, o.y + 28, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    else if (o.type === "rock") {
        ctx.fillStyle = rockColor;
        ctx.beginPath();
        ctx.moveTo(o.x, o.y + o.h);
        ctx.lineTo(o.x + 10, o.y + 10);
        ctx.lineTo(o.x + 28, o.y);
        ctx.lineTo(o.x + o.w, o.y + 15);
        ctx.lineTo(o.x + o.w - 8, o.y + o.h);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.beginPath();
        ctx.moveTo(o.x + 12, o.y + 12);
        ctx.lineTo(o.x + 26, o.y + 4);
        ctx.lineTo(o.x + 22, o.y + 20);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath();
        ctx.moveTo(o.x + o.w - 8, o.y + o.h);
        ctx.lineTo(o.x + o.w, o.y + 15);
        ctx.lineTo(o.x + o.w - 15, o.y + o.h);
        ctx.closePath();
        ctx.fill();
    }
    else if (o.type === "cactus") {
        ctx.fillStyle = cactusColor;
        ctx.fillRect(o.x + 9, o.y, 14, o.h);
        ctx.fillRect(o.x, o.y + 20, 13, 11);
        ctx.fillRect(o.x + 20, o.y + 38, 13, 11);
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.fillRect(o.x + 10, o.y + 2, 4, o.h - 4);
        ctx.fillRect(o.x + 2, o.y + 22, 3, 7);
        ctx.fillRect(o.x + 22, o.y + 40, 3, 7);
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.fillRect(o.x + 19, o.y, 4, o.h);
        ctx.fillRect(o.x + 10, o.y + 20, 3, 11);
        ctx.fillRect(o.x + 30, o.y + 38, 3, 11);
        if (currentSeason === 'spring' || currentSeason === 'nowruz') {
            ctx.fillStyle = '#ff6fa8';
            ctx.beginPath();
            ctx.arc(o.x + 16, o.y - 2, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffeb3b';
            ctx.beginPath();
            ctx.arc(o.x + 16, o.y - 2, 1.8, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    else if (o.type === "doubleCactus") {
        const leftH = o.h;
        const rightH = o.h * 0.88;
        const rightY = o.y + (o.h - rightH);
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath();
        ctx.ellipse(o.x + o.w / 2, o.y + o.h + 2, o.w * 0.5, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = cactusColor;
        ctx.fillRect(o.x + 8, o.y, 14, leftH);
        ctx.fillRect(o.x, o.y + 18, 12, 11);
        ctx.fillRect(o.x + 18, o.y + 32, 12, 10);
        ctx.fillRect(o.x + 38, rightY, 14, rightH);
        ctx.fillRect(o.x + 30, rightY + 22, 12, 11);
        ctx.fillRect(o.x + 48, rightY + 36, 12, 10);
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.fillRect(o.x + 22, o.y + 5, 2, leftH - 10);
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.fillRect(o.x + 9, o.y + 2, 4, leftH - 4);
        ctx.fillRect(o.x + 2, o.y + 20, 3, 7);
        ctx.fillRect(o.x + 20, o.y + 34, 3, 6);
        ctx.fillRect(o.x + 39, rightY + 2, 4, rightH - 4);
        ctx.fillRect(o.x + 32, rightY + 24, 3, 7);
        ctx.fillRect(o.x + 50, rightY + 38, 3, 6);
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.fillRect(o.x + 18, o.y, 4, leftH);
        ctx.fillRect(o.x + 48, rightY, 4, rightH);
        ctx.fillRect(o.x + 9, o.y + 18, 3, 11);
        ctx.fillRect(o.x + 39, rightY + 22, 3, 11);
        if (currentSeason === 'spring' || currentSeason === 'nowruz') {
            ctx.fillStyle = '#ff6fa8';
            ctx.beginPath();
            ctx.arc(o.x + 15, o.y - 2, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffeb3b';
            ctx.beginPath();
            ctx.arc(o.x + 15, o.y - 2, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ff6fa8';
            ctx.beginPath();
            ctx.arc(o.x + 45, rightY - 2, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffeb3b';
            ctx.beginPath();
            ctx.arc(o.x + 45, rightY - 2, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    else if (o.type === "stump") {
        const cx = o.x + o.w / 2;
        const topY = o.y;
        const bottomY = o.y + o.h;
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath();
        ctx.ellipse(cx, bottomY + 2, o.w * 0.55, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        const stumpGrad = ctx.createLinearGradient(o.x, 0, o.x + o.w, 0);
        stumpGrad.addColorStop(0, '#5a3a1a');
        stumpGrad.addColorStop(0.5, '#7a5230');
        stumpGrad.addColorStop(1, '#4a2e14');
        ctx.fillStyle = stumpGrad;
        ctx.fillRect(o.x + 4, topY + 4, o.w - 8, o.h - 4);
        ctx.strokeStyle = 'rgba(0,0,0,0.25)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 4; i++) {
            const lx = o.x + 9 + i * 9;
            ctx.beginPath();
            ctx.moveTo(lx, topY + 8);
            ctx.lineTo(lx + (Math.random() - 0.5) * 2, bottomY - 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#8a6040';
        ctx.beginPath();
        ctx.ellipse(cx, topY + 4, (o.w - 8) / 2, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(60,35,15,0.7)';
        ctx.lineWidth = 1.2;
        for (let r = 3; r < (o.w - 8) / 2 - 2; r += 3) {
            ctx.beginPath();
            ctx.ellipse(cx, topY + 4, r, r * 0.4, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255,220,180,0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, topY + 4, (o.w - 8) / 2, 5, 0, Math.PI * 1.2, Math.PI * 1.9);
        ctx.stroke();
        if (o.h > 42) {
            ctx.strokeStyle = 'rgba(30,15,5,0.6)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(cx - 3, topY + 8);
            ctx.lineTo(cx - 1, topY + 16);
            ctx.lineTo(cx - 4, topY + 24);
            ctx.stroke();
        }
        ctx.fillStyle = currentSeason === 'winter' || currentSeason === 'christmas'
            ? 'rgba(240,248,255,0.7)'
            : 'rgba(60,130,50,0.7)';
        ctx.beginPath();
        ctx.ellipse(o.x + 2, bottomY - 2, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(o.x + o.w - 2, bottomY - 2, 4, 3, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    else if (o.type === "pumpkin") {
        const cx = o.x + o.w / 2;
        const cy = o.y + o.h / 2 + 2;
        const rx = o.w / 2 - 2;
        const ry = o.h / 2 - 2;
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath();
        ctx.ellipse(cx, o.y + o.h + 2, o.w * 0.45, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4a6a2a';
        ctx.beginPath();
        ctx.moveTo(cx - 4, o.y + 2);
        ctx.lineTo(cx - 2, o.y - 8);
        ctx.lineTo(cx + 3, o.y - 8);
        ctx.lineTo(cx + 5, o.y + 2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#5a8a3a';
        ctx.beginPath();
        ctx.ellipse(cx + 8, o.y - 4, 6, 3, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(180,60,10,0.6)';
        ctx.lineWidth = 1.5;
        for (let i = -2; i <= 2; i++) {
            const offsetX = (i / 2) * rx * 0.85;
            ctx.beginPath();
            ctx.moveTo(cx + offsetX, o.y + 4);
            ctx.quadraticCurveTo(cx + offsetX * 1.1, cy, cx + offsetX, o.y + o.h - 2);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(194,65,12,0.5)';
        ctx.beginPath();
        ctx.ellipse(cx - rx * 0.55, cy, rx * 0.28, ry * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx + rx * 0.55, cy, rx * 0.28, ry * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,220,180,0.35)';
        ctx.beginPath();
        ctx.ellipse(cx - rx * 0.4, cy - ry * 0.45, rx * 0.25, ry * 0.18, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1a0a00';
        ctx.beginPath();
        ctx.moveTo(cx - 12, cy - 4);
        ctx.lineTo(cx - 6, cy - 4);
        ctx.lineTo(cx - 9, cy + 3);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + 6, cy - 4);
        ctx.lineTo(cx + 12, cy - 4);
        ctx.lineTo(cx + 9, cy + 3);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1a0a00';
        ctx.beginPath();
        ctx.moveTo(cx - 10, cy + 8);
        ctx.lineTo(cx + 10, cy + 8);
        ctx.lineTo(cx + 8, cy + 14);
        ctx.lineTo(cx + 4, cy + 10);
        ctx.lineTo(cx, cy + 15);
        ctx.lineTo(cx - 4, cy + 10);
        ctx.lineTo(cx - 8, cy + 14);
        ctx.closePath();
        ctx.fill();
        if (isNight) {
            ctx.fillStyle = 'rgba(255,200,50,0.7)';
            ctx.beginPath();
            ctx.arc(cx - 9, cy - 1, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + 9, cy - 1, 1.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    else if (o.type === "xmasTree") {
        // 🎄 Christmas tree obstacle — evergreen layers + ornaments + star
        const cx = o.x + o.w / 2;
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.ellipse(cx, o.y + o.h + 2, o.w * 0.42, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#5a3a1a';
        ctx.fillRect(cx - 5, o.y + o.h - 14, 10, 14);
        const layers = [
            {y: o.y + 14, w: o.w * 0.28, color: '#166534'},
            {y: o.y + 28, w: o.w * 0.40, color: '#15803d'},
            {y: o.y + 44, w: o.w * 0.52, color: '#16a34a'}
        ];
        layers.forEach(L => {
            ctx.fillStyle = L.color;
            ctx.beginPath();
            ctx.moveTo(cx, L.y - 16);
            ctx.lineTo(cx + L.w, L.y + 10);
            ctx.lineTo(cx - L.w, L.y + 10);
            ctx.closePath();
            ctx.fill();
        });
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(cx, o.y + 2, 5, 0, Math.PI * 2); ctx.fill();
        const orbs = ['#ef4444','#3b82f6','#fbbf24','#ef4444','#f472b6'];
        [[-10,22],[12,30],[-8,40],[10,48],[-12,54],[8,58]].forEach((p,i)=>{
            ctx.fillStyle = orbs[i % orbs.length];
            ctx.beginPath(); ctx.arc(cx + p[0], o.y + p[1], 3.2, 0, Math.PI * 2); ctx.fill();
        });
    }
    else if (o.type === "sakuraTree") {
        const cx = o.x + o.w / 2;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(cx, o.y + o.h + 2, o.w * 0.4, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#7c4a2a';
        ctx.fillRect(cx - 5, o.y + 30, 10, o.h - 30);
        const pinks = ['#f9a8d4','#fbcfe8','#ec4899','#fda4af'];
        [[0,18,20],[-14,26,14],[14,24,14],[-8,12,11],[10,14,11],[0,8,10]].forEach((p,i)=>{
            ctx.fillStyle = pinks[i % pinks.length];
            ctx.beginPath(); ctx.arc(cx + p[0], o.y + p[1], p[2], 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath(); ctx.arc(cx - 6, o.y + 14, 6, 0, Math.PI * 2); ctx.fill();
    }
    else if (o.type === "roseBush") {
        const cx = o.x + o.w / 2;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(cx, o.y + o.h + 2, o.w * 0.42, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3f6212';
        ctx.fillRect(cx - 4, o.y + 28, 8, o.h - 28);
        ctx.fillStyle = '#4d7c0f';
        ctx.beginPath(); ctx.arc(cx, o.y + 28, 18, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx - 12, o.y + 34, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 12, o.y + 34, 12, 0, Math.PI * 2); ctx.fill();
        [['#e11d48',-6,22],['#fb7185',8,20],['#be123c',0,14],['#f43f5e',-12,28],['#fda4af',12,28]].forEach(r=>{
            ctx.fillStyle = r[0];
            ctx.beginPath(); ctx.arc(cx + r[1], o.y + r[2], 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.35)';
            ctx.beginPath(); ctx.arc(cx + r[1] - 1.5, o.y + r[2] - 1.5, 1.8, 0, Math.PI * 2); ctx.fill();
        });
    }
    else if (o.type === "calavera") {
        const cx = o.x + o.w / 2, cy = o.y + o.h * 0.42;
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.ellipse(cx, o.y + o.h + 2, o.w * 0.4, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fafafa';
        ctx.beginPath(); ctx.ellipse(cx, cy, 18, 20, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath(); ctx.arc(cx - 7, cy - 2, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 7, cy - 2, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#a855f7';
        ctx.beginPath(); ctx.arc(cx - 7, cy - 2, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 7, cy - 2, 2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy + 8, 5, 0.1, Math.PI - 0.1); ctx.stroke();
        ['#f97316','#fbbf24','#ea580c','#fde68a'].forEach((c,i)=>{
            ctx.fillStyle = c;
            const a = -0.9 + i * 0.55;
            ctx.beginPath(); ctx.arc(cx + Math.cos(a)*14, cy - 16 + Math.sin(a)*4, 4, 0, Math.PI * 2); ctx.fill();
        });
    }
    else if (o.type === "snowman") {
        const cx = o.x + o.w / 2;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(cx, o.y + o.h + 2, o.w * 0.4, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(cx, o.y + o.h - 14, 14, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx, o.y + o.h - 36, 11, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx, o.y + o.h - 54, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.arc(cx - 3, o.y + o.h - 56, 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 3, o.y + o.h - 56, 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f97316';
        ctx.beginPath(); ctx.moveTo(cx, o.y + o.h - 54); ctx.lineTo(cx + 10, o.y + o.h - 52); ctx.lineTo(cx, o.y + o.h - 50); ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(cx - 10, o.y + o.h - 46, 20, 5);
        ctx.fillRect(cx + 6, o.y + o.h - 46, 5, 14);
    }
    else if (o.type === "heartBlock") {
        const cx = o.x + o.w / 2, cy = o.y + o.h * 0.45;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(cx, o.y + o.h + 2, o.w * 0.38, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        const s = 1.05;
        ctx.moveTo(cx, cy + 14 * s);
        ctx.bezierCurveTo(cx - 22 * s, cy + 2 * s, cx - 18 * s, cy - 14 * s, cx, cy - 6 * s);
        ctx.bezierCurveTo(cx + 18 * s, cy - 14 * s, cx + 22 * s, cy + 2 * s, cx, cy + 14 * s);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath(); ctx.ellipse(cx - 6, cy - 4, 5, 3, -0.5, 0, Math.PI * 2); ctx.fill();
    }
    else if (o.type === "lanternPole") {
        const cx = o.x + o.w / 2;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(cx, o.y + o.h + 2, 10, 3, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#5a3a1a';
        ctx.fillRect(cx - 3, o.y + 20, 6, o.h - 20);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.ellipse(cx, o.y + 22, 14, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(cx - 14, o.y + 18, 28, 4);
        ctx.fillRect(cx - 14, o.y + 28, 28, 3);
        ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.arc(cx, o.y + 22, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, o.y + 38); ctx.lineTo(cx, o.y + 48); ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(cx, o.y + 50, 3, 0, Math.PI * 2); ctx.fill();
    }
    else if (o.type === "haftsin") {
        const cx = o.x + o.w / 2, cy = o.y + o.h * 0.55;
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.beginPath(); ctx.ellipse(cx, o.y + o.h + 2, o.w * 0.4, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath(); ctx.ellipse(cx, cy + 6, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath(); ctx.ellipse(cx, cy, 18, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 2;
        [[-8,0],[-2,-4],[4,-2],[10,1]].forEach(p=>{
            ctx.beginPath(); ctx.moveTo(cx + p[0], cy); ctx.lineTo(cx + p[0], cy + p[1] - 12); ctx.stroke();
        });
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(cx, cy - 2, 4, 0, Math.PI * 2); ctx.fill();
    }

}

// ============================================================
// بخش ۲۱: پارتیکل‌ها
// ============================================================

function createTrailParticle(x, y, color) {
    if (particles.length >= MAX_PARTICLES) return;
    if (Math.random() > 0.06) return;
    particles.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        life: 1,
        maxLife: 0.2 + Math.random() * 0.2,
        size: 2 + Math.random() * 2,
        color: color
    });
}

function createBurstParticles(x, y, color, count = 6) {
    const maxBurst = Math.min(count, 8);
    for (let i = 0; i < maxBurst; i++) {
        if (particles.length >= MAX_PARTICLES) break;
        const angle = Math.random() * Math.PI * 2;
        const speedVal = 30 + Math.random() * 50;
        particles.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y + (Math.random() - 0.5) * 8,
            vx: Math.cos(angle) * speedVal,
            vy: Math.sin(angle) * speedVal - 15,
            life: 1,
            maxLife: 0.25 + Math.random() * 0.25,
            size: 2 + Math.random() * 2,
            color: color
        });
    }
}

function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 20 * dt;
        p.life -= dt / p.maxLife;
        if (p.life <= 0) particles.splice(i, 1);
    }
}

function drawParticles() {
    for (const p of particles) {
        ctx.globalAlpha = p.life * 0.7;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}

function draw() {
    drawBackground();
    drawSeasonalParticles();
    for (const e of eggs) drawEgg(e);
    for (const o of obstacles) drawObstacle(o);
    for (const p of powerups) drawPowerup(p);
    drawParticles();
    drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false);
}

// ============================================================
// بخش ۲۳: منطق بازی
// ============================================================

function createEgg() {
    const eggColors = getEggColors();
    let r = Math.random();
    let type = 0;
    if (r > .55) type = 1;
    if (r > .78) type = 2;
    if (r > .91) type = 3;
    if (r > .98) type = 4;
    const data = eggColors[type];
    eggs.push({
        x: W + 30,
        y: ground() - 50 - Math.random() * 130,
        w: 25,
        h: 34,
        color: data[0],
        value: data[1]
    });
}

function createObstacle() {
    const r = Math.random();
    let type;
    if (r < 0.28) type = "tree";
    else if (r < 0.48) type = "rock";
    else if (r < 0.65) type = "cactus";
    else if (r < 0.78) type = "doubleCactus";
    else if (r < 0.89) type = "stump";
    else type = "pumpkin";

    // Event-specific obstacle swaps (only 1–2 types; the rest stay default)
    if (currentSeason === 'christmas' && type === 'tree') type = 'xmasTree';
    else if (currentSeason === 'hanami' && type === 'tree') type = 'sakuraTree';
    else if (currentSeason === 'roseFestival' && type === 'tree') type = 'roseBush';
    else if (currentSeason === 'diaDeLosMuertos' && (type === 'rock' || type === 'pumpkin')) type = 'calavera';
    else if (currentSeason === 'maslenitsa' && type === 'pumpkin') type = 'snowman';
    else if (currentSeason === 'valentine' && type === 'pumpkin') type = 'heartBlock';
    else if (currentSeason === 'chineseNewYear' && type === 'pumpkin') type = 'lanternPole';
    else if (currentSeason === 'nowruz' && type === 'pumpkin') type = 'haftsin';

    let w = 45, h = 65;
    if (type === "rock") { w = 55; h = 40; }
    else if (type === "cactus") { w = 32; h = 62; }
    else if (type === "doubleCactus") { w = 58; h = 60 + Math.random() * 12; }
    else if (type === "stump") { w = 46; h = 38 + Math.random() * 8; }
    else if (type === "pumpkin") { w = 50; h = 44 + Math.random() * 6; }
    else if (type === "xmasTree") { w = 48; h = 70 + Math.random() * 8; }
    else if (type === "sakuraTree") { w = 50; h = 68; }
    else if (type === "roseBush") { w = 48; h = 58; }
    else if (type === "calavera") { w = 48; h = 46; }
    else if (type === "snowman") { w = 44; h = 62; }
    else if (type === "heartBlock") { w = 46; h = 44; }
    else if (type === "lanternPole") { w = 36; h = 68; }
    else if (type === "haftsin") { w = 50; h = 42; }
    obstacles.push({
        x: W + 40,
        y: ground() - h,
        w: w,
        h: h,
        type: type,
        combo: false
    });
}

function createPowerup(type) {
    const config = POWERUP_CONFIG[type];
    if (!config) return;
    powerups.push({
        x: W + 30,
        y: ground() - 80 - Math.random() * 100,
        w: 30,
        h: 30,
        type: type,
        color: config.color,
        icon: config.icon,
        pulse: Math.random() * Math.PI * 2
    });
}

function trySpawnPowerup() {
    if (gameTime < 10) return;
    const activeTypes = [];
    if (shieldActive) activeTypes.push('shield');
    if (speedBoostActive) activeTypes.push('speed');
    if (activeTypes.length >= 2) return;
    const available = ['shield', 'speed'].filter(t => !activeTypes.includes(t));
    if (available.length === 0) return;
    const chance = Math.random() * 100;
    if (chance < 90) {
        const type = available[Math.floor(Math.random() * available.length)];
        createPowerup(type);
    }
}

function collectEgg(e) {
    const nextCombo = combo + 1;
    let multiplier = 1;
    if (nextCombo >= 10) multiplier = 3;
    else if (nextCombo >= 5) multiplier = 2;
    const earned = FOX_AC.acceptEgg(e, multiplier, score);
    if (!earned) return;
    combo = nextCombo;
    comboTimer = 2;
    score += earned;
    totalEggs += 1;
    totalScore += earned;
    saveWallet();
    updateSpeed();
    updateDayNight();
    updateUI();
    if (combo >= 2) {
        comboBox.classList.add("show");
        comboValue.textContent = combo;
    }
    const skin = getSkin(currentSkinId);
    let burstColor = skin.color;
    if (skin.id === 'rainbow') {
        const hue = (_nowSeconds * 12) % 360;
        burstColor = `hsl(${hue}, 80%, 60%)`;
    }
    createBurstParticles(e.x + e.w / 2, e.y + e.h / 2, burstColor, 6);
}

function applyPowerup(type) {
    switch(type) {
        case 'shield':
            shieldActive = true;
            shieldHits = 1;
            shieldTimer = 15;
            createBurstParticles(fox.x + fox.w / 2, fox.y + fox.h / 2, '#4fc3f7', 5);
            break;
        case 'speed':
            speedBoostActive = true;
            speedBoostTimer = 15;
            createBurstParticles(fox.x + fox.w / 2, fox.y + fox.h / 2, '#ffd54f', 5);
            break;
    }
    updatePowerupTimers();
}

// Power-up HUD: update DOM only when visible state changes, not on every game frame.
let _powerupHudCache = { shield: null, speed: null, visible: null };
function updatePowerupTimers(force = false) {
    if (!powerupTimer || !shieldTimerItem || !speedTimerItem) return;
    const shieldOn = !!shieldActive && shieldTimer > 0;
    const speedOn = !!speedBoostActive && speedBoostTimer > 0;
    const anyActive = shieldOn || speedOn;
    shieldTimerItem.classList.toggle('hidden-timer', !shieldOn);
    speedTimerItem.classList.toggle('hidden-timer', !speedOn);
    if (force || _powerupHudCache.visible !== anyActive) {
        powerupTimer.classList.toggle('hidden', !anyActive);
        _powerupHudCache.visible = anyActive;
    }
    const updateOne = (key, item, display, active, remaining, tone) => {
        const seconds = active ? Math.max(0, Math.ceil(remaining)) : 0;
        const cached = _powerupHudCache[key];
        if (force || !cached || cached.active !== active) {
            item.classList.toggle('hidden-timer', !active);
            item.dataset.tone = tone;
        }
        // Text/ARIA writes happen only when the displayed second changes.
        if (force || !cached || cached.seconds !== seconds) {
            display.textContent = String(seconds);
            item.setAttribute('aria-label', (language === 'fa' ? 'زمان باقی‌مانده ' : 'Time remaining ') + seconds + 's');
        }
        // Progress is refreshed at 10Hz, avoiding repeated style recalculation at 60fps.
        const now = performance.now();
        if (force || !cached || cached.active !== active || now - cached.progressAt >= 100) {
            item.style.setProperty('--power-progress', (active ? Math.max(0, Math.min(100, remaining / 15 * 100)) : 0) + '%');
        }
        _powerupHudCache[key] = { active, seconds, progressAt: (force || !cached || cached.active !== active || now - cached.progressAt >= 100) ? now : cached.progressAt };
    };
    updateOne('shield', shieldTimerItem, shieldTimeDisplay, shieldOn, shieldTimer, 'shield');
    updateOne('speed', speedTimerItem, speedTimeDisplay, speedOn, speedBoostTimer, 'speed');
}
// ============================================================
// بخش ۲۴: اتصال دو نفره (PeerJS)
// ============================================================

function updateMpModalLanguage() {
    const fa = language === 'fa';
    const title = document.getElementById('mpModalTitle');
    const onlineLabel = document.getElementById('mpOnlineLabel');
    const hostBtn = document.getElementById('mpHostBtn');
    const joinBtn = document.getElementById('mpJoinBtn');
    if (title) title.textContent = fa ? 'بازی دو نفره 🦊🦊' : 'Two Player 🦊🦊';
    if (onlineLabel) onlineLabel.textContent = fa ? '🌐 آنلاین (نیاز به اینترنت)' : '🌐 Online (Internet required)';
    if (hostBtn) hostBtn.textContent = fa ? 'ساخت اتاق' : 'Create Room';
    if (joinBtn) joinBtn.textContent = fa ? 'اتصال' : 'Join';
}

function showInputModal(title, placeholder, callback) {
    const modal = document.createElement('div');
    modal.className = 'fx-dialog-backdrop';
    const fa = language === 'fa';
    modal.innerHTML = `
      <section class="fx-dialog fx-join-dialog" role="dialog" aria-modal="true">
        <button class="fx-dialog-close" id="modalCancelBtn" aria-label="Close">×</button>
        <div class="fx-dialog-orb fx-blue-orb">⌁</div>
        <div class="fx-eyebrow">${fa ? 'اتصال امن بازیکنان' : 'PLAYER CONNECTION'}</div>
        <h3>${title}</h3>
        <p class="fx-dialog-copy">${fa ? 'کد اتاقی را که میزبان برایت فرستاده وارد کن تا به مسابقه بپیوندی.' : 'Enter the room code shared by the host to join the match.'}</p>
        <label class="fx-input-label" for="customInputModal">${fa ? 'کد دعوت اتاق' : 'ROOM INVITE CODE'}</label>
        <input type="text" id="customInputModal" placeholder="${placeholder}" maxlength="80" autocomplete="off" spellcheck="false">
        <button class="fx-primary-action" id="modalSubmitBtn">${fa ? 'اتصال به اتاق' : 'JOIN ROOM'} <span>↗</span></button>
        <div class="fx-secure-note">● ${fa ? 'اتصال آنلاین · نیازمند اینترنت' : 'ONLINE CONNECTION · INTERNET REQUIRED'}</div>
      </section>`;
    document.body.appendChild(modal);
    const input = modal.querySelector('#customInputModal');
    setTimeout(() => input.focus(), 120);
    const close = () => modal.remove();
    modal.querySelector('#modalCancelBtn').onclick = close;
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    modal.querySelector('#modalSubmitBtn').onclick = () => {
        const value = input.value.trim();
        if (!value) { input.focus(); input.classList.add('fx-input-error'); return; }
        close(); callback(value);
    };
    input.addEventListener('input', () => input.classList.remove('fx-input-error'));
    input.addEventListener('keydown', e => { if (e.key === 'Enter') modal.querySelector('#modalSubmitBtn').click(); });
}
function hostOnline() {
    if (peer) return;
    try {
        peer = new Peer();
        peer.on('open', id => {
            isHost = true;
            showRoomCode(id);
        });
        peer.on('connection', c => {
            conn = c;
            setupConnection();
            showToast(language === 'fa' ? 'حریف وصل شد!' : 'Opponent connected!');
        });
        peer.on('error', (err) => {
            console.error("PeerJS Error:", err);
            showToast(language === 'fa' ? 'خطا: ' + err.type : 'Error: ' + err.type);
        });
    } catch(e) {
        console.error("Catch Error:", e);
        showToast(language === 'fa' ? 'خطای جاوااسکریپت' : 'JS Error');
    }
}

function joinOnline() {
    if (peer) return;
    showInputModal(
        language === 'fa' ? 'کد اتاق حریف را وارد کنید' : 'Enter opponent room code',
        'ABC123',
        (id) => {
            try {
                peer = new Peer();
                peer.on('open', () => {
                    conn = peer.connect(id);
                    conn.on('open', () => {
                        isHost = false;
                        setupConnection();
                        showToast(language === 'fa' ? 'وصل شدی!' : 'Connected!');
                    });
                });
                peer.on('error', (err) => {
                    console.error("PeerJS Error:", err);
                    showToast(language === 'fa' ? 'خطا در اتصال: ' + err.type : 'Connection error: ' + err.type);
                });
            } catch(e) {
                showToast(language === 'fa' ? 'خطای جاوااسکریپت' : 'JS Error');
            }
        }
    );
}

function setupConnection() {
    if (!conn) return;
    conn.on('data', handleNetworkData);
    conn.on('close', () => {
        handleOpponentLeft();
    });
    conn.on('error', () => {
        handleOpponentLeft();
    });
}

function handleOpponentLeft() {
    if (remoteData.active) {
        lastEnemyScore = remoteData.score;
    }
    remoteData.active = false;
    isReady = false;
    isOpponentReady = false;
    gameStarted = false;
    wasMultiplayer = false;
    enemyDead = false;
    enemyAlive = false;
    conn = null;

    const vs = document.getElementById('vsScores');
    if (vs) vs.style.display = 'none';
    const leaveBtnHide = document.getElementById('leaveMpBtn');
    if (leaveBtnHide) leaveBtnHide.style.display = 'none';

    if (playing) {
        showToast(language === 'fa' ? 'حریف بازی را ترک کرد! ادامه به‌صورت تک‌نفره 🦊' : 'Opponent left! Continuing solo 🦊');
        updateUI();
    }
}

let _lastRemoteScoreAt = 0;
function handleNetworkData(data) {
    if (!data || typeof data !== 'object') return;
    if (data.type === 'state') {
        const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        const elapsed = _lastRemoteScoreAt ? now - _lastRemoteScoreAt : 5000;
        const incomingScore = data.score;
        if (!FOX_AC.verifyRemoteScore(incomingScore, lastEnemyScore, elapsed)) {
            console.warn('[Fox Eggs] Ignored invalid opponent score update.');
            return;
        }
        _lastRemoteScoreAt = now;
        remoteData.active = true;
        remoteData.score = incomingScore;
        remoteData.dead = !!data.dead;
        remoteData.alive = !!data.alive;

        if (data.score > lastEnemyScore) lastEnemyScore = data.score;

        enemyDead = remoteData.dead;
        enemyAlive = remoteData.alive;

        if (document.getElementById('enemyScoreVs')) {
            document.getElementById('enemyScoreVs').textContent = remoteData.score;
        }
        
        if (document.getElementById('enemyStatusVs')) {
            document.getElementById('enemyStatusVs').textContent = enemyDead ? '💀' : '💚';
        }

        if (!playing && document.getElementById('mpFinalScoreEnemy')) {
            document.getElementById('mpFinalScoreEnemy').textContent = remoteData.score;
        }

        updateUI(); 
    }

    if (data.type === 'ready') {
        isOpponentReady = true;
        showToast(language === 'fa' ? 'حریف آماده‌ست! ✅' : 'Opponent ready! ✅');
        if (isReady && !playing && !isStartingCountdown) startCountdown();
    }

    if (data.type === 'countdownStart') {
        if (!playing && !isStartingCountdown) startCountdown();
    }

    if (data.type === 'left') {
        handleOpponentLeft();
    }
}

function showRoomCode(text) {
    const fa = language === 'fa';
    const box = document.createElement('div');
    box.className = 'fx-dialog-backdrop';
    box.innerHTML = `
      <section class="fx-dialog fx-room-dialog" role="dialog" aria-modal="true">
        <button class="fx-dialog-close" id="closeRoomCodeBtn" aria-label="Close">×</button>
        <div class="fx-room-emblem"><span>🦊</span><i></i></div>
        <div class="fx-eyebrow">${fa ? 'میزبانی مسابقه آنلاین' : 'ONLINE MATCH HOST'}</div>
        <h3>${fa ? 'اتاق تو آماده‌ست!' : 'Your room is ready!'}</h3>
        <p class="fx-dialog-copy">${fa ? 'این کد را برای دوستت بفرست تا وارد مسابقه شود.' : 'Share this private room code with a friend to start the match.'}</p>
        <div class="fx-room-code-wrap"><span>${fa ? 'کد اختصاصی اتاق' : 'YOUR ROOM CODE'}</span><strong id="roomCodeText" dir="ltr">${text}</strong></div>
        <button class="fx-primary-action" id="copyRoomCodeBtn">▣ ${fa ? 'کپی کد دعوت' : 'COPY INVITE CODE'}</button>
        <div class="fx-waiting-line"><span class="fx-pulse-dot"></span>${fa ? 'منتظر ورود بازیکن دوم...' : 'Waiting for the second player...'}</div>
      </section>`;
    document.body.appendChild(box);
    const copyBtn = box.querySelector('#copyRoomCodeBtn');
    const original = fa ? '▣ کپی کد دعوت' : '▣ COPY INVITE CODE';
    const copied = fa ? '✓ کد کپی شد' : '✓ CODE COPIED';
    copyBtn.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
            else { const t=document.createElement('textarea'); t.value=text; t.style.position='fixed'; t.style.opacity='0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
            copyBtn.textContent = copied;
            setTimeout(() => { if (copyBtn.isConnected) copyBtn.textContent = original; }, 1800);
        } catch (_) { showToast(fa ? 'کپی انجام نشد؛ کد را انتخاب کن' : 'Copy failed; select the code manually'); }
    });
    box.querySelector('#closeRoomCodeBtn').addEventListener('click', () => box.remove());
    box.addEventListener('click', e => { if (e.target === box) box.remove(); });
}
function leaveMultiplayer() {
    const fa = language === 'fa';
    const msg = fa
        ? 'آیا از بازی دو نفره خارج می‌شوی؟'
        : 'Leave two-player game?';
    if (!confirm(msg)) return;

    if (conn && conn.open) {
        try { conn.send({ type: 'left' }); } catch(e) {}
        try { conn.close(); } catch(e) {}
    }
    if (peer) {
        try { peer.destroy(); } catch(e) {}
        peer = null;
    }
    conn = null;

    remoteData = { active: false, score: 0, dead: false, alive: false };
    isHost = false;
    isReady = false;
    isOpponentReady = false;
    isStartingCountdown = false;
    gameStarted = false;
    wasMultiplayer = false;
    myDead = false;
    enemyDead = false;
    enemyAlive = false;

    document.getElementById('vsScores').style.display = 'none';
    const leaveBtnReset = document.getElementById('leaveMpBtn');
    if (leaveBtnReset) leaveBtnReset.style.display = 'none';

    if (playing) {
        playing = false;
        if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }
        stopMusic();
        eggs.length = 0;
        obstacles.length = 0;
        powerups.length = 0;
        particles.length = 0;
        startScreen.style.display = 'flex';
        newsButton.style.display = 'block';
        gameOver.style.display = 'none';
        menuButton.style.display = 'block';
        nftButton.style.display = 'flex';
        resetFox();
        drawBackground();
        drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false);
    }

    showToast(fa ? '🚪 از بازی دو نفره خارج شدی' : '🚪 Left two-player game');
    updateUI();
}

function startCountdown() {
    if (isStartingCountdown || playing) return;
    isStartingCountdown = true;
    startScreen.style.display = "none";

    if (conn && conn.open && !isHost) {
        conn.send({ type: 'countdownStart' });
    }

    let cdDisplay = document.getElementById('countdownDisplay');
    if (!cdDisplay) {
        cdDisplay = document.createElement('div');
        cdDisplay.id = 'countdownDisplay';
        document.body.appendChild(cdDisplay);
    }

    cdDisplay.style.display = 'flex';
    let count = 3;
    cdDisplay.textContent = count;
    if (soundEnabled && audioContext) playTone(440, 0.1, 'square', 0.1);

    const interval = setInterval(() => {
        count--;
        if (count > 0) {
            cdDisplay.textContent = count;
            if (soundEnabled && audioContext) playTone(440, 0.1, 'square', 0.1);
        } else if (count === 0) {
            cdDisplay.textContent = "GO!";
            cdDisplay.style.color = "#4ade80";
            if (soundEnabled && audioContext) playTone(880, 0.2, 'square', 0.15);
        } else {
            clearInterval(interval);
            cdDisplay.style.display = 'none';
            cdDisplay.style.color = "#fff";
            executeGameStart();
        }
    }, 1000);
}

// ============================================================
// بخش ۲۶: حلقه اصلی بازی
// ============================================================

function update(dt) {
    // O(1) runtime integrity check; no hashing, crypto, or storage access per frame.
    FOX_AC.verifyScore(score);
    gameTime += dt;
    updateSpeed();
    _nowSeconds = performance.now() * 0.001;

    // Keep the original upward jump arc; apply extra gravity only while descending.
    fox.vy += (fox.vy < 0 ? 2100 : fox.gravity) * dt;
    fox.y += fox.vy * dt;
    if (fox.y + fox.h >= ground()) {
        fox.y = ground() - fox.h;
        fox.vy = 0;
        fox.grounded = true;
    }
    fox.animation += dt * 15;

    updateDayNight();

    eggTimer -= dt;
    if (eggTimer <= 0) {
        createEgg();
        eggTimer = .55 + Math.random() * .4;
    }

    for (let i = eggs.length - 1; i >= 0; i--) {
        const e = eggs[i];
        e.x -= speed * dt;
        if (collision(fox, e, 6, 3)) {
            collectEgg(e);
            eggs.splice(i, 1);
            continue;
        }
        if (e.x < -60) eggs.splice(i, 1);
    }

    obstacleTimer -= dt;
    if (obstacleTimer <= 0) {
        createObstacle();
        // Keep obstacle gaps fair but not overly generous as the game gets faster.
        obstacleTimer = Math.max(0.72, 680 / Math.max(500, speed)) + Math.random() * .16;
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.x -= speed * dt;
        if (collision(fox, o, 10, 8)) {
            if (shieldActive && shieldHits > 0) {
                shieldHits--;
                if (shieldHits === 0) shieldActive = false;
                obstacles.splice(i, 1);
                createBurstParticles(o.x + o.w / 2, o.y + o.h / 2, '#4fc3f7', 5);
                continue;
            }
            endGame();
            return;
        }
        if (o.x < -80) obstacles.splice(i, 1);
    }

    powerupTimerValue -= dt;
    if (powerupTimerValue <= 0) {
        trySpawnPowerup();
        powerupTimerValue = 2 + Math.random() * 3;
    }

    for (let i = powerups.length - 1; i >= 0; i--) {
        const p = powerups[i];
        p.x -= speed * dt;
        if (collision(fox, p, 6, 4)) {
            applyPowerup(p.type);
            powerups.splice(i, 1);
            continue;
        }
        if (p.x < -60) powerups.splice(i, 1);
    }

    if (shieldActive) {
        shieldTimer -= dt;
        if (shieldTimer <= 0) {
            shieldActive = false;
            shieldTimer = 0;
        }
    }
    if (speedBoostActive) {
        speedBoostTimer -= dt;
        if (speedBoostTimer <= 0) {
            speedBoostActive = false;
            speedBoostTimer = 0;
        }
    }

    updatePowerupTimers();

    const shieldInd = document.getElementById('shieldIndicator');
    const speedInd = document.getElementById('speedIndicator');
    if (shieldActive) shieldInd.classList.remove('hidden-indicator');
    else shieldInd.classList.add('hidden-indicator');
    if (speedBoostActive) speedInd.classList.remove('hidden-indicator');
    else speedInd.classList.add('hidden-indicator');

    if (combo > 0) {
        comboTimer -= dt;
        if (comboTimer <= 0) {
            combo = 0;
            comboBox.classList.remove("show");
        }
    }

    updateParticles(dt);
    updateSeasonalParticles(dt);

    const now = performance.now();
    if (now - lastNetworkSend > 40 && conn && conn.open) {
        conn.send({
            type: 'state',
            score: score,
            dead: myDead,
            alive: playing && !myDead
        });
        lastNetworkSend = now;
    }
}

let _rafId = null;

function loop(time) {
    if (!playing) { _rafId = null; return; }
    let dt = (time - lastTime) / 1000;
    lastTime = time;
    if (dt > 0.033) dt = 0.033;
    if (dt < 0) dt = 0.016;
    update(dt);
    draw();
    if (playing) _rafId = requestAnimationFrame(loop);
    else _rafId = null;
}

// ============================================================
// بخش ۲۷: شروع و پایان بازی
// ============================================================

function startGame() {
    if (playing || isStartingCountdown) return;

    if (conn && conn.open) {
        if (!isReady) {
            isReady = true;
            myDead = false;
            enemyDead = false;

            conn.send({ type: 'ready' });
            showToast(language === 'fa'
                ? '✅ آماده شدی! در انتظار حریف... ⏳'
                : '✅ You are ready! Waiting for opponent... ⏳');

            if (isOpponentReady) {
                startCountdown();
            }
            return;
        }
        return;
    }

    executeGameStart();
}

let _foxIntegrityStartPending = false;
function executeGameStart() {
    if (playing) return;
    if (!FOX_INTEGRITY.isReady()) {
        if (!_foxIntegrityStartPending) {
            _foxIntegrityStartPending = true;
            FOX_INTEGRITY.getReady().then(ok => {
                _foxIntegrityStartPending = false;
                if (ok && FOX_INTEGRITY.isReady() && !FOX_INTEGRITY.isCompromised()) executeGameStart();
                else if (FOX_INTEGRITY.isCompromised() || FOX_AC.isFlagged()) showToast(language === 'fa'
                    ? 'اعتبار اطلاعات بازی تأیید نشد؛ پاداش‌ها غیرفعال شدند.'
                    : 'Game integrity could not be verified; rewards are disabled.');
                else showToast(language === 'fa'
                    ? 'ذخیره‌سازی امن موقتاً در دسترس نیست؛ دوباره تلاش کن.'
                    : 'Secure storage is temporarily unavailable; please try again.');
            }).catch(() => {
                _foxIntegrityStartPending = false;
                showToast(language === 'fa'
                    ? 'ذخیره‌سازی امن موقتاً در دسترس نیست؛ دوباره تلاش کن.'
                    : 'Secure storage is temporarily unavailable; please try again.');
            });
        }
        return;
    }
    if (!walletDataWritable) {
        showToast(language === 'fa'
            ? 'اطلاعات قدیمی قابل‌خواندن نیست؛ برای جلوگیری از حذف داده، پاداش‌ها متوقف شدند.'
            : 'Legacy player data needs review; rewards are paused to protect it.');
        return;
    }
    if (FOX_INTEGRITY.isCompromised() || FOX_AC.isFlagged()) {
        showToast(language === 'fa'
            ? 'به‌دلیل شناسایی تغییر غیرمجاز، شروع بازی و دریافت پاداش متوقف شد.'
            : 'An integrity violation was detected. Starting and rewards are blocked.');
        return;
    }

    isReady = false;
    isOpponentReady = false;
    isStartingCountdown = false;
    gameStarted = true;
    newsButton.style.display = "none";
    closeNewsPanel();
    wasMultiplayer = !!conn;
    lastEnemyScore = 0;

    stopMusicTimer();

    score = 0;
    FOX_AC.resetRun();
    FOX_INTEGRITY.resetRun();
    _lastRemoteScoreAt = 0;
    speed = 330;
    eggTimer = .3;
    obstacleTimer = 1;
    combo = 0;
    comboTimer = 0;

    eggs.length = 0;
    obstacles.length = 0;
    powerups.length = 0;
    particles.length = 0;
    seasonalParticles.length = 0;

    const effects = getSeasonalEffect();
    for (let g = 0; g < effects.length; g++) {
        const fx = effects[g];
        if (fx.enabled) {
            for (let i = 0; i < fx.maxCount; i++) spawnSeasonalParticle(true, g);
        }
    }

    lastDayCycle = -1;
    isNight = false;
    gameTime = 0;
    shieldActive = false;
    shieldHits = 0;
    shieldTimer = 0;
    speedBoostActive = false;
    speedBoostTimer = 0;
    powerupTimerValue = 2;

    myDead = false;
    enemyDead = false;
    enemyAlive = false;
    remoteData.dead = false;
    remoteData.alive = false;

    gamesPlayed++;
    saveWallet();
    updateUI();

    comboBox.classList.remove("show");
    document.getElementById('shieldIndicator').classList.add('hidden-indicator');
    document.getElementById('speedIndicator').classList.add('hidden-indicator');
    powerupTimer.classList.add('hidden');
    _powerupHudCache = { shield: null, speed: null, visible: null };
    shieldTimerItem.classList.add('hidden-timer');
    speedTimerItem.classList.add('hidden-timer');

    resetFox();

    playing = true;
    if (bottomDock) { bottomDock.style.opacity = '0'; bottomDock.style.pointerEvents = 'none'; }
    menuButton.style.display = "none";
    nftButton.style.display = "none";
    menuPanel.style.display = "none";
    startScreen.style.display = "none";
    gameOver.style.display = "none";
    themeSelectorOverlay.style.display = "none";
    closeChannelPopup();

    startMusic();
    lastTime = performance.now();
    _rafId = requestAnimationFrame(loop);
}

function endGame() {
    FOX_INTEGRITY.recordEvent('run-end:' + String(Number.isSafeInteger(score) && score >= 0 ? score : 0) + ':' + String(Math.max(0, Math.floor(gameTime * 1000))));
    FOX_INTEGRITY.flush();
    playing = false;
    if (bottomDock) { bottomDock.style.opacity = '1'; bottomDock.style.pointerEvents = 'auto'; }
    // News stays in its fixed home/menu position on Game Over and other screens.
    // It is hidden only while an actual match is running.
    newsButton.style.display = "block";
    closeNewsPanel();
    gameStarted = false;
    stopMusic();

    if (_rafId) { cancelAnimationFrame(_rafId); _rafId = null; }

    myDead = true;
    
    if (conn && conn.open) {
        try {
            conn.send({ type: 'state', score: score, dead: true, alive: false });
        } catch(e) {}
    }

    finalScore.textContent = score;

    if (score > best) {
        best = score;
        recordText.style.display = "block";
        saveWallet();
    } else {
        recordText.style.display = "none";
    }

    shieldActive = false;
    speedBoostActive = false;
    shieldTimer = 0;
    speedBoostTimer = 0;
    shieldHits = 0;
    combo = 0;
    comboTimer = 0;

    document.getElementById('shieldIndicator').classList.add('hidden-indicator');
    document.getElementById('speedIndicator').classList.add('hidden-indicator');
    powerupTimer.classList.add('hidden');
    _powerupHudCache = { shield: null, speed: null, visible: null };
    shieldTimerItem.classList.add('hidden-timer');
    speedTimerItem.classList.add('hidden-timer');
    comboBox.classList.remove("show");

    particles.length = 0;
    seasonalParticles.length = 0;
    eggs.length = 0;
    obstacles.length = 0;
    powerups.length = 0;

    const mpFinal = document.getElementById('mpFinalScores');
    if (mpFinal) {
        if (wasMultiplayer) {
            const fa = language === 'fa';
            document.getElementById('mpFinalLabelYou').textContent = fa ? 'شما' : 'You';
            document.getElementById('mpFinalLabelEnemy').textContent = fa ? 'حریف' : 'Opponent';
            document.getElementById('mpFinalScoreYou').textContent = score;
            document.getElementById('mpFinalScoreEnemy').textContent = lastEnemyScore;
            mpFinal.style.display = 'block';
        } else {
            mpFinal.style.display = 'none';
        }
    }

    updateUI();
    menuButton.style.display = "block";
    menuButton.style.zIndex = "99999";
    menuButton.style.position = "fixed";
    nftButton.style.display = "flex";
    gameOver.style.display = "flex";

    drawBackground();
}

function handleInput() {
    if (!playing) {
        if (!isStartingCountdown && startScreen.style.display !== "none") startGame();
    } else {
        jump();
    }
}

// ============================================================
// بخش ۲۸: UI و زبان
// ============================================================

function closeMenuPanel() {
    menuPanel.style.display = "none";
    nftButton.style.display = "flex";
}

function formatCompactNumber(value) {
    const number = Number(value) || 0;
    const abs = Math.abs(number);
    if (abs >= 1000000) {
        return (number / 1000000).toFixed(abs >= 10000000 ? 0 : 1).replace(/\\.0$/, '') + 'M';
    }
    if (abs >= 1000) {
        return (number / 1000).toFixed(abs >= 100000 ? 0 : 1).replace(/\\.0$/, '') + 'K';
    }
    return Math.round(number).toLocaleString();
}

function updateUI() {
    const fa = language === "fa";
    scoreText.textContent = (fa ? "امتیاز: " : "Score: ") + score;
    bestText.textContent = (fa ? "رکورد: " : "Best: ") + best;
    gamesValue.textContent = gamesPlayed;
    walletBest.textContent = best;
    walletEggs.textContent = formatCompactNumber(totalEggs);
    walletScore.textContent = formatCompactNumber(totalScore);
    finalGames.textContent = gamesPlayed;
    finalEggs.textContent = formatCompactNumber(totalEggs);

    const vs = document.getElementById('vsScores');
    const showVs = gameStarted && conn && remoteData.active;

    if (showVs) {
        vs.style.display = 'flex';

        document.getElementById('myScoreVs').textContent = score;
        document.getElementById('enemyScoreVs').textContent = remoteData.score;

        const myStatus = document.getElementById('myStatusVs');
        if (myStatus) myStatus.textContent = myDead ? '💀' : '💚';

        const enemyStatus = document.getElementById('enemyStatusVs');
        if (enemyStatus) enemyStatus.textContent = enemyDead ? '💀' : '💚';

        const myBox = document.getElementById('vsYouBox');
        const enemyBox = document.getElementById('vsEnemyBox');
        if (myBox) myBox.style.opacity = myDead ? '0.45' : '1';
        if (enemyBox) enemyBox.style.opacity = enemyDead ? '0.45' : '1';

        const vsYou = document.getElementById('vsYouLabel');
        const vsEnemy = document.getElementById('vsEnemyLabel');
        if (vsYou) vsYou.textContent = fa ? 'شما' : 'You';
        if (vsEnemy) vsEnemy.textContent = fa ? 'حریف' : 'Opponent';

        const leaveBtn = document.getElementById('leaveMpBtn');
        const leaveText = document.getElementById('leaveMpText');
        if (leaveBtn) {
            leaveBtn.style.display = myDead ? 'inline-block' : 'none';
        }
        if (leaveText) leaveText.textContent = fa ? 'خروج' : 'Exit';
    } else {
        vs.style.display = 'none';
    }

    if (powerupTimer) {
        powerupTimer.style.left = '50%';
        powerupTimer.style.right = 'auto';
        powerupTimer.classList.toggle('multiplayer-position', !!showVs);
        if (showVs) {
            const scoreRect = vs.getBoundingClientRect();
            powerupTimer.style.top = (scoreRect.bottom + 8) + 'px';
        } else {
            // Keep the active-powerup pill directly beneath the top HUD in solo play.
            powerupTimer.style.top = 'clamp(72px, 9vh, 94px)';
        }
        if (!powerupTimer.classList.contains('hidden')) {
            powerupTimer.style.transform = 'translateX(-50%) translateY(0)';
        }
    }
}

function setTheme(themeId) {
    if (!THEME_PALETTES[themeId]) return;
    currentTheme = themeId;
    localStorage.setItem("foxTheme", themeId);
    bgCacheKey = '';
    bgGradientCache = null;
    updateThemeUI();
    if (!playing) {
        drawBackground();
        drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false);
    }
}

function updateThemeUI() {
    currentThemeDisplay.textContent = getThemeIcon(currentTheme) + ' ' + getThemeName(currentTheme);
    startThemeLabel.textContent = language === 'fa' ? 'تغییر تم' : 'Change Theme';
    document.querySelectorAll('.theme-option').forEach(opt => {
        const tid = opt.dataset.theme;
        if (!THEME_PALETTES[tid]) return;
        opt.classList.toggle('active', tid === currentTheme);
        opt.querySelector('.name').textContent = getThemeName(tid);
        opt.querySelector('.desc').textContent = getThemeDesc(tid);
        opt.querySelector('.icon').textContent = getThemeIcon(tid);
    });
    const season = getSeasonConfig();
    document.getElementById('themeSelectorTitle').textContent = language === 'fa'
        ? season.icon + ' انتخاب تم ' + season.nameFa
        : season.icon + ' Select ' + season.nameEn + ' Theme';
    document.getElementById('themeSelectorSub').textContent = language === 'fa'
        ? 'سبک ماجراجویی خود را انتخاب کنید'
        : 'Choose your adventure style';
    document.getElementById('applyThemeText').textContent = language === 'fa' ? 'اعمال تم' : 'Apply Theme';
    document.getElementById('changeThemeLabel').textContent = language === 'fa' ? 'تغییر تم' : 'Change Theme';
}

function renderSkinShop() {
    const grid = document.getElementById('skinShopGrid');
    if (!grid) return;
    const fa = language === 'fa';
    document.getElementById('skinCount').textContent = purchasedSkins.length + '/' + FOX_SKINS.length;
    document.getElementById('totalScoreDisplay').textContent = formatCompactNumber(totalScore);

    const rarityOrder = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
    const rarityLabels = {
        common: { fa: '⚪ معمولی', en: '⚪ Common', color: '#6b7280' },
        uncommon: { fa: '🟢 نادر', en: '🟢 Uncommon', color: '#22c55e' },
        rare: { fa: '🔵 کمیاب', en: '🔵 Rare', color: '#3b82f6' },
        epic: { fa: '🟣 حماسی', en: '🟣 Epic', color: '#8b5cf6' },
        legendary: { fa: '🟠 افسانه‌ای', en: '🟠 Legendary', color: '#f59e0b' },
        mythic: { fa: '🔴 اسطوره‌ای', en: '🔴 Mythic', color: '#ef4444' }
    };

    let html = '';
    rarityOrder.forEach(rarity => {
        const skinsInRarity = FOX_SKINS.filter(s => s.rarity === rarity);
        if (skinsInRarity.length === 0) return;
        const label = fa ? rarityLabels[rarity].fa : rarityLabels[rarity].en;
        const color = rarityLabels[rarity].color;
        html += `<div style="margin-top:12px;margin-bottom:6px;">`;
        html += `<div style="font-size:11px;font-weight:bold;color:${color};border-bottom:1px solid rgba(255,255,255,0.05);padding-bottom:4px;">${label}</div>`;
        html += `<div style="display:grid;grid-template-columns:repeat(${skinsInRarity.length === 1 ? 1 : 2},1fr);gap:6px;margin-top:6px;">`;

        skinsInRarity.forEach(skin => {
            const owned = isSkinOwned(skin.id);
            const active = isSkinActive(skin.id);
            const canBuy = totalScore >= skin.price && !owned && skin.price > 0;
            const isFree = skin.price === 0;
            const colorStyle = skin.id === 'rainbow'
                ? 'linear-gradient(45deg,red,orange,yellow,green,blue,indigo,violet)'
                : skin.color;
            let statusText = '', statusColor = '';
            let bgColor = 'rgba(255,255,255,0.03)';
            let borderColor = 'rgba(255,255,255,0.06)';
            let cursorStyle = 'pointer';
            if (active) {
                statusText = fa ? '✓ فعال' : '✓ Active';
                statusColor = '#4ade80';
                bgColor = 'rgba(74,222,128,0.1)';
                borderColor = '#4ade80';
            } else if (owned) {
                statusText = fa ? '✅ خریداری شده' : '✅ Owned';
                statusColor = '#60a5fa';
                bgColor = 'rgba(96,165,250,0.08)';
                borderColor = 'rgba(96,165,250,0.3)';
            } else if (isFree) {
                statusText = fa ? 'رایگان' : 'Free';
                statusColor = '#fbbf24';
            } else if (canBuy) {
                statusText = '💰 ' + skin.price.toLocaleString();
                statusColor = '#fbbf24';
            } else {
                statusText = '🔒 ' + skin.price.toLocaleString();
                statusColor = '#ef4444';
                bgColor = 'rgba(239,68,68,0.05)';
                cursorStyle = 'not-allowed';
            }
            const rarityLabel = getRarityLabel(skin.rarity);
            const isLocked = !owned && !canBuy && !isFree;
            html += `<div class="skin-option ${active ? 'active' : ''} ${owned ? 'owned' : ''} ${isLocked ? 'locked' : ''}"
                data-skin="${skin.id}"
                style="background:${bgColor};border:2px solid ${borderColor};border-radius:10px;padding:8px;text-align:center;cursor:${cursorStyle};position:relative;${isLocked ? 'opacity:0.5;' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                    <span style="font-size:10px;color:${statusColor};">${statusText}</span>
                    <span style="font-size:8px;color:rgba(255,255,255,0.2);">${rarityLabel}</span>
                </div>
                <div style="width:36px;height:36px;border-radius:50%;margin:0 auto 4px;background:${colorStyle};border:2px solid rgba(255,255,255,0.1);box-shadow:${active ? '0 0 15px ' + (skin.glowColor || 'rgba(249,115,22,0.3)') : 'none'};"></div>
                <div style="font-size:11px;font-weight:bold;color:white;">${fa ? skin.nameFa : skin.name}</div>
                <div style="font-size:8px;color:rgba(255,255,255,0.4);">${skin.desc}</div>
                ${active ? '<div style="position:absolute;top:-4px;right:-4px;font-size:12px;">⭐</div>' : ''}
            </div>`;
        });
        html += `</div></div>`;
    });
    grid.innerHTML = html;

    document.querySelectorAll('.skin-option').forEach(el => {
        el.addEventListener('click', function() {
            const skinId = this.dataset.skin;
            if (!this.classList.contains('locked')) handleSkinClick(skinId);
            else showToast(language === 'fa' ? '❌ امتیاز کافی نیست!' : '❌ Not enough points!');
        });
    });
}

function handleSkinClick(skinId) {
    const skin = getSkin(skinId);
    if (!skin) return;
    if (!walletDataWritable || !FOX_INTEGRITY.isReady() || FOX_AC.isFlagged() || FOX_INTEGRITY.isCompromised()) {
        showToast(language === 'fa' ? 'تغییر کیف پول و خریدها موقتاً متوقف شده است.' : 'Wallet changes and purchases are currently blocked.');
        return;
    }
    const owned = isSkinOwned(skinId);
    const fa = language === 'fa';

    if (owned) {
        currentSkinId = skinId;
        localStorage.setItem('foxSkin', skinId);
        saveWallet();
        renderSkinShop();
        updateUI();
        if (!playing) { drawBackground(); drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false); }
        showToast((fa ? '✅ رنگ ' : '✅ Skin ') + (fa ? skin.nameFa : skin.name) + (fa ? ' انتخاب شد!' : ' selected!'));
        return;
    }

    if (skin.price === 0) {
        purchasedSkins.push(skinId);
        localStorage.setItem('purchasedSkins', JSON.stringify(purchasedSkins));
        currentSkinId = skinId;
        localStorage.setItem('foxSkin', skinId);
        saveWallet();
        renderSkinShop();
        updateUI();
        if (!playing) { drawBackground(); drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false); }
        showToast((fa ? '✅ رنگ ' : '✅ Skin ') + (fa ? skin.nameFa : skin.name) + (fa ? ' فعال شد!' : ' activated!'));
        return;
    }

    if (totalScore >= skin.price) {
        if (confirm((fa ? 'آیا مطمئنی می‌خوای رنگ "' : 'Buy skin "') + (fa ? skin.nameFa : skin.name) + '" ' + (fa ? 'را به قیمت ' : 'for ') + skin.price.toLocaleString() + (fa ? ' امتیاز بخری؟' : ' points?'))) {
            totalScore -= skin.price;
            purchasedSkins.push(skinId);
            localStorage.setItem('purchasedSkins', JSON.stringify(purchasedSkins));
            currentSkinId = skinId;
            localStorage.setItem('foxSkin', skinId);
            saveWallet();
            renderSkinShop();
            updateUI();
            if (!playing) { drawBackground(); drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false); }
            showToast((fa ? '✅ رنگ "' : '✅ Skin "') + (fa ? skin.nameFa : skin.name) + '" ' + (fa ? 'خریداری شد!' : 'purchased!'));
        }
    } else {
        showToast((fa ? '❌ امتیاز کافی نیست! نیاز به ' : '❌ Not enough points! Need ') + skin.price.toLocaleString() + (fa ? ' امتیاز' : ' points'));
    }
}

function openThemeSelector() {
    if (gameOver.style.display === 'flex') {
        gameOver.style.display = 'none';
        gameOver.dataset.wasVisible = 'true';
    }
    menuButton.style.display = "none";
    nftButton.style.display = "none";
    themeSelectorOverlay.style.display = 'flex';
    updateThemeUI();
}

function closeThemeSelectorFn() {
    themeSelectorOverlay.style.display = 'none';
    menuButton.style.display = "block";
    nftButton.style.display = "flex";
    if (gameOver.dataset.wasVisible === 'true') {
        gameOver.style.display = 'flex';
        gameOver.dataset.wasVisible = 'false';
    }
}

function applySeasonToUI() {
    const season = getSeasonConfig();
    const fa = language === 'fa';
    const startLogo = document.getElementById('startLogo');
    if (startLogo) startLogo.textContent = season.logo;
    const gameOverLogo = document.getElementById('gameOverLogo');
    if (gameOverLogo) gameOverLogo.textContent = season.logo;
    const channelIcon = document.getElementById('channelIcon');
    if (channelIcon) channelIcon.textContent = season.logo;
    const editionBadge = document.getElementById('editionBadge');
    if (editionBadge) {
        editionBadge.textContent = fa ? season.editionFa : season.editionEn;
        editionBadge.style.color = season.badgeColor;
        editionBadge.style.textShadow = `0 2px 8px ${season.badgeColor}80`;
    }
}

function refreshSeason() {
    _cachedSeasonDate = null;
    _cachedEffect = null;
    const newSeason = getCurrentSeason();
    if (newSeason === currentSeason) return;

    currentSeason = newSeason;
    rememberSeasonAnnouncementState(newSeason);
    seasonalParticles.length = 0;
    _cachedEffect = null;
    const fxNew = getSeasonalEffect();
    for (let g = 0; g < fxNew.length; g++) {
        const fx = fxNew[g];
        if (fx.enabled) {
            for (let i = 0; i < fx.maxCount; i++) spawnSeasonalParticle(true, g);
        }
    }
    bgCacheKey = '';
    bgGradientCache = null;

    applySeasonToUI();
    updateThemeUI();
    renderSkinShop();
    updateUI();
    updateChannelPopup();
    updateNftUI();

    if (!playing) {
        drawBackground();
        drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false);
    }
    if (playing && soundEnabled) startMusic();
    if (typeof showSeasonAnnouncement === 'function') {
        showSeasonAnnouncement(newSeason);
    }
}

function applyLanguage() {
    const fa = language === "fa";
    document.documentElement.lang = fa ? "fa" : "en";
    document.documentElement.dir = fa ? "rtl" : "ltr";
    
    if (fa) {
        document.body.classList.add('lang-fa');
        document.body.classList.remove('lang-en');
    } else {
        document.body.classList.add('lang-en');
        document.body.classList.remove('lang-fa');
    }

    const season = getSeasonConfig();

    document.getElementById("gameTitle").textContent = "Fox Eggs";
    document.getElementById("editionBadge").textContent = fa ? season.editionFa : season.editionEn;
    document.getElementById("startLogo").textContent = season.logo;
    document.getElementById("gameOverLogo").textContent = season.logo;
    document.getElementById("channelIcon").textContent = season.logo;

    document.getElementById("menuTitle").innerHTML = (fa ? "منو" : "Menu") + ' <button id="closeMenuPanelBtn" onclick="closeMenuPanel()" style="background:none;border:none;color:rgba(255,255,255,0.5);font-size:20px;cursor:pointer;padding:0 5px;">✕</button>';
    document.getElementById("languageTitle").textContent = fa ? "زبان" : "Language";
    document.getElementById("soundTitle").textContent = fa ? "صدا" : "Sound";
    document.getElementById("themeMenuTitle").textContent = fa ? "🎨 تم" : "🎨 Theme";
    document.getElementById("gamesLabel").textContent = fa ? "تعداد بازی‌ها" : "Games Played";
    document.getElementById("bestLabel").textContent = fa ? "رکورد" : "Best Score";
    document.getElementById("eggsLabel").textContent = fa ? "کل تخم‌های جمع‌شده" : "Total Eggs";
    document.getElementById("walletScoreLabel").textContent = fa ? "امتیاز کل" : "Total Score";
    document.getElementById("referralCodeLabel").textContent = fa ? "کد دعوت من" : "My Invite Code";
    document.getElementById("referralCountLabel").textContent = fa ? "زیرمجموعه‌ها" : "Referrals";
    document.getElementById("skinShopTitle").textContent = fa ? "🎨 پوست روباه" : "🎨 Fox Skins";

    document.getElementById("startText").textContent = fa
        ? "تخم‌ها را جمع کن و رکورد بزن!"
        : "Collect eggs and beat your record!";
    startButton.textContent = fa ? "شروع بازی" : "Start Game";
    document.getElementById("multiplayerBtn").textContent = fa ? "🌐 بازی دو نفره" : "🌐 Two Player";
    document.getElementById("controlText").textContent = fa
        ? "لمس صفحه یا Space برای پرش"
        : "Tap screen or Space to jump";
    document.getElementById("gameOverTitle").textContent = fa ? "باختی!" : "Game Over!";
    document.getElementById("finalScoreLabel").textContent = fa ? "امتیاز:" : "Score:";
    document.getElementById("gameCountLabel").textContent = fa ? "تعداد بازی‌ها:" : "Games:";
    document.getElementById("totalEggLabel").textContent = fa ? "کل تخم‌ها:" : "Total Eggs:";
    restartButton.textContent = fa ? "دوباره بازی کن" : "Play Again";
    recordText.textContent = fa ? "🏆 رکورد جدید!" : "🏆 New Record!";
    document.getElementById("startThemeLabel").textContent = fa ? "تغییر تم" : "Change Theme";
    document.getElementById("changeThemeLabel").textContent = fa ? "تغییر تم" : "Change Theme";

    const leaveText = document.getElementById('leaveMpText');
    if (leaveText) leaveText.textContent = fa ? 'خروج' : 'Exit';

    updateSoundButtons();
    updateUI();
    updateThemeUI();
    renderSkinShop();
    updateChannelPopup();
    updateNftUI();
    updateMpModalLanguage();

    // Refresh country menu item on language change
    const oldCountrySec = document.getElementById('countryMenuSection');
    if (oldCountrySec) oldCountrySec.remove();
    if (typeof injectCountryMenuItem === 'function') injectCountryMenuItem();
}

function setLanguage(lang) {
    language = lang;
    localStorage.setItem("foxLanguage", lang);
    applyLanguage();
    menuPanel.style.display = "none";
    nftButton.style.display = "flex";

    if (typeof renderNews === 'function') renderNews();
}

// Offline-first gameplay: internet is not required to play or access local progress.
// Network checks remain local to optional features such as referrals, news and multiplayer.
function checkInternet() {
    isOnline = navigator.onLine !== false;
    if (noInternetOverlay) noInternetOverlay.style.display = 'none';
    return isOnline;
}

function showNoInternet() {
    isOnline = false;
    // Intentionally do not block gameplay with a full-screen connectivity overlay.
    if (noInternetOverlay) noInternetOverlay.style.display = 'none';
}

function getUserId() {
    try {
        if (window.Telegram && window.Telegram.WebApp) {
            const tg = window.Telegram.WebApp;
            if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
                return String(tg.initDataUnsafe.user.id);
            }
        }
        let userId = localStorage.getItem("foxUserId");
        if (!userId) {
            userId = "user_" + Date.now() + "_" + Math.random().toString(36).substr(2, 6);
            localStorage.setItem("foxUserId", userId);
        }
        return userId;
    } catch(e) {
        return "user_" + Date.now();
    }
}

// شناسه مالک کد دعوت را برای هر حساب جداگانه نگه می‌داریم.
// این شناسه همراه بکاپ منتقل می‌شود تا بازیابی روی دستگاه/حساب دیگر
// کد دعوت قبلی را عوض نکند.
function getReferralOwnerId() {
    const currentUserId = String(getUserId());
    let ownersByUser = {};

    try {
        ownersByUser = JSON.parse(
            localStorage.getItem('foxReferralOwnerIdByUser') || '{}'
        ) || {};
    } catch (e) {
        ownersByUser = {};
    }

    if (ownersByUser[currentUserId]) {
        const ownerId = String(ownersByUser[currentUserId]);
        localStorage.setItem('foxReferralOwnerId', ownerId);
        localStorage.setItem('foxReferralOwnerAccountId', currentUserId);
        return ownerId;
    }

    const savedOwnerId = localStorage.getItem('foxReferralOwnerId');
    const savedOwnerAccountId = localStorage.getItem('foxReferralOwnerAccountId');

    // فقط وقتی شناسه ذخیره‌شده متعلق به همین حساب است از آن استفاده کن.
    const ownerId = (savedOwnerId && savedOwnerAccountId === currentUserId)
        ? String(savedOwnerId)
        : currentUserId;

    ownersByUser[currentUserId] = ownerId;
    localStorage.setItem('foxReferralOwnerIdByUser', JSON.stringify(ownersByUser));
    localStorage.setItem('foxReferralOwnerId', ownerId);
    localStorage.setItem('foxReferralOwnerAccountId', currentUserId);
    return ownerId;
}

function generateReferralCode(userId) {
    let code = userId.toString().slice(-6).toUpperCase();
    while (code.length < 6) {
        code += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
    }
    return code;
}

function getReferralsFromLocalStorage(refCode) {
    try {
        const stored = JSON.parse(localStorage.getItem('fox_referrals')) || {};
        return stored[refCode] || [];
    } catch(e) {
        return [];
    }
}

async function syncReferralsWithServer() {
    if (!navigator.onLine) {
        return getReferralsFromLocalStorage(generateReferralCode(getReferralOwnerId()));
    }
    const userId = getUserId();
    const code = generateReferralCode(getReferralOwnerId());
    const local = getReferralsFromLocalStorage(code);
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        const response = await fetch(`${WEBHOOK_URL}/api/referrals/${code}`, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (response.ok) {
            const data = await response.json();
            if (data.success && data.referrals) {
                const all = [...new Set([...local, ...data.referrals])];
                const stored = JSON.parse(localStorage.getItem('fox_referrals')) || {};
                stored[code] = all;
                localStorage.setItem('fox_referrals', JSON.stringify(stored));
                return all;
            }
        }
    } catch(e) {
        console.warn('Sync failed:', e);
    }
    return local;
}

function showReferralDataFromCache() {
    const userId = getUserId();
    const code = generateReferralCode(getReferralOwnerId());
    myReferralCode.textContent = code;
    const referrals = getReferralsFromLocalStorage(code);
    referralCount.textContent = referrals.length;
    return referrals;
}

async function registerReferralWithRetry(referralCodeInput, overlayElement, inputElement, errorElement, submitBtn) {
    if (!navigator.onLine) {
        const fa = language === 'fa';
        errorElement.textContent = fa ? '❌ اتصال اینترنت برقرار نیست!' : '❌ No internet connection!';
        errorElement.style.color = '#f87171';
        inputElement.classList.add('error');
        setTimeout(() => inputElement.classList.remove('error'), 500);
        return false;
    }

    const userId = getUserId();
    if (!referralCodeInput || referralCodeInput.trim() === '') {
        const fa = language === 'fa';
        errorElement.textContent = fa ? '⚠️ لطفاً کد دعوت را وارد کنید.' : '⚠️ Please enter an invite code.';
        errorElement.style.color = '#fbbf24';
        inputElement.classList.add('error');
        setTimeout(() => inputElement.classList.remove('error'), 500);
        return false;
    }

    const code = referralCodeInput.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,10}$/.test(code)) {
        const fa = language === 'fa';
        errorElement.textContent = fa ? '⚠️ فرمت کد نامعتبر!' : '⚠️ Invalid code format!';
        errorElement.style.color = '#fbbf24';
        inputElement.classList.add('error');
        setTimeout(() => inputElement.classList.remove('error'), 500);
        return false;
    }

    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    const fa = language === 'fa';
    submitBtn.textContent = fa ? '⏳ در حال ارسال...' : '⏳ Sending...';
    errorElement.textContent = '';

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        const response = await fetch(`${WEBHOOK_URL}/api/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: userId, refCode: code, timestamp: Date.now() }),
            signal: controller.signal
        });
        clearTimeout(timeoutId);
        const data = await response.json();

        if (data.success) {
            errorElement.textContent = fa ? '✅ کد تایید شد!' : '✅ Code verified!';
            errorElement.style.color = '#34d399';
            inputElement.style.borderColor = '#34d399';
            localStorage.setItem("foxRegistered", "true");
            localStorage.setItem("foxReferralCode", code);

            setTimeout(() => {
                if (overlayElement && overlayElement.parentNode) overlayElement.remove();
                showReferralDataFromCache();
                syncReferralsWithServer().then(() => {
                    showReferralDataFromCache();
                });
                setTimeout(() => {
                    if (!playing) showChannelPopup();
                }, 1200);
            }, 1000);
            return true;
        } else {
            errorElement.textContent = fa ? '❌ کد اشتباه!' : '❌ Wrong code!';
            errorElement.style.color = '#f87171';
            inputElement.classList.add('error');
            setTimeout(() => inputElement.classList.remove('error'), 500);
            inputElement.value = '';
            inputElement.focus();
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            submitBtn.textContent = fa ? '✅ تایید کد' : '✅ Verify Code';
            return false;
        }
    } catch(e) {
        const fa = language === 'fa';
        errorElement.textContent = fa ? '❌ خطا در ارتباط با سرور!' : '❌ Server connection error!';
        errorElement.style.color = '#f87171';
        inputElement.classList.add('error');
        setTimeout(() => inputElement.classList.remove('error'), 500);
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.textContent = fa ? '✅ تایید کد' : '✅ Verify Code';
        return false;
    }
}

function showReferralPrompt() {
    if (localStorage.getItem("foxRegistered") === "true") {
        setTimeout(() => {
            if (!playing) showChannelPopup();
        }, 300);
        return;
    }
    const existing = document.getElementById('referralPrompt');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'referralPrompt';
    const fa = language === 'fa';

    const title = fa ? 'خوش اومدی!' : 'Welcome!';
    const subtitle = fa ? 'اگر کد دعوت داری، اینجا وارد کن' : 'If you have an invite code, enter it here';
    const placeholder = fa ? 'مثلاً: FOX123' : 'e.g. FOX123';
    const submitText = fa ? '✅ تایید کد' : '✅ Verify Code';
    const skipText = fa ? '⏭ رد کردن' : '⏭ Skip';
    const hint = fa ? 'می‌تونی بعداً از منو کد دعوت رو ببینی' : 'You can see your invite code in the menu later';

    overlay.innerHTML = `<div class="box">
        <div style="font-size:60px;margin-bottom:10px;">🦊</div>
        <h2 style="margin-bottom:5px;">${title}</h2>
        <p style="color:#aaa;margin-bottom:15px;font-size:14px;">${subtitle}</p>
        <span class="error-msg" id="refErrorMsg"></span>
        <input type="text" id="refCodeInput" placeholder="${placeholder}" maxlength="10" autofocus>
        <button class="btn-submit" id="refSubmitBtn">${submitText}</button>
        <button class="btn-skip" id="refSkipBtn">${skipText}</button>
        <p class="hint">${hint}</p>
    </div>`;

    document.body.appendChild(overlay);

    const input = document.getElementById('refCodeInput');
    const submitBtn = document.getElementById('refSubmitBtn');
    const skipBtn = document.getElementById('refSkipBtn');
    const errorMsg = document.getElementById('refErrorMsg');

    async function handleSubmit() {
        await registerReferralWithRetry(input.value, overlay, input, errorMsg, submitBtn);
    }

    function handleSkip() {
        localStorage.setItem("foxRegistered", "true");
        overlay.remove();
        showReferralDataFromCache();
        setTimeout(() => {
            if (!playing) showChannelPopup();
        }, 300);
    }

    submitBtn.addEventListener('click', handleSubmit);
    skipBtn.addEventListener('click', handleSkip);
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            submitBtn.click();
        }
    });
    input.addEventListener('input', function() {
        errorMsg.textContent = '';
        errorMsg.style.color = '';
        this.classList.remove('error');
        this.style.borderColor = '#f97316';
    });
    setTimeout(() => input.focus(), 200);
}

function copyReferralCode() {
    const code = myReferralCode.textContent;
    if (code === "---" || !code) {
        alert(language === 'fa' ? 'کدی برای کپی وجود ندارد!' : 'No code to copy!');
        return;
    }
    if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = language === 'fa' ? '✅ کپی شد!' : '✅ Copied!';
            setTimeout(() => { copyBtn.textContent = originalText; }, 2000);
        }).catch(() => fallbackCopy(code));
    } else {
        fallbackCopy(code);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        alert(language === 'fa' ? 'کد کپی شد!' : 'Code copied!');
    } catch(e) {
        alert((language === 'fa' ? 'لطفاً کد را دستی کپی کنید: ' : 'Please copy manually: ') + text);
    }
    document.body.removeChild(textarea);
}

let channelPopupShown = false;

function getChannelTexts() {
    const fa = language === 'fa';
    return {
        title: fa ? '🦊 به کانال تلگرام بپیوندید!' : '🦊 Join our Telegram Channel!',
        subtitle: fa
            ? 'برای دریافت جوایز ویژه، اطلاع از بروزرسانی‌ها و ارتباط با سایر بازیکنان'
            : 'Get special rewards, updates, and connect with other players!',
        feature1: fa ? '🎁 جوایز' : '🎁 Rewards',
        feature2: fa ? '🔄 بروزرسانی' : '🔄 Updates',
        feature3: fa ? '👥 جامعه' : '👥 Community',
        btnText: fa ? '✈️ عضویت در کانال' : '✈️ Join Channel',
        closeText: '✕'
    };
}

function showChannelPopup() {
    if (playing) return;
    const popup = document.getElementById('channelPopup');
    if (!popup) return;
    const texts = getChannelTexts();
    const season = getSeasonConfig();
    document.getElementById('channelTitle').textContent = texts.title;
    document.getElementById('channelSub').textContent = texts.subtitle;
    document.getElementById('feature1').textContent = texts.feature1;
    document.getElementById('feature2').textContent = texts.feature2;
    document.getElementById('feature3').textContent = texts.feature3;
    document.getElementById('channelBtnText').textContent = texts.btnText;
    document.getElementById('closeChannelBtn').textContent = texts.closeText;
    document.getElementById('channelIcon').textContent = season.logo;
    const channelLink = document.getElementById('channelLink');
    if (channelLink) channelLink.href = getChannelUrl();
    const box = document.querySelector('#channelPopup .box');
    box.style.direction = language === 'fa' ? 'rtl' : 'ltr';
    box.style.textAlign = 'center';
    popup.style.display = 'flex';
    channelPopupShown = true;
}

function closeChannelPopup() {
    const popup = document.getElementById('channelPopup');
    if (popup) popup.style.display = 'none';
}

function updateChannelPopup() {
    const popup = document.getElementById('channelPopup');
    if (!popup || popup.style.display !== 'flex') return;
    const texts = getChannelTexts();
    const season = getSeasonConfig();
    document.getElementById('channelTitle').textContent = texts.title;
    document.getElementById('channelSub').textContent = texts.subtitle;
    document.getElementById('feature1').textContent = texts.feature1;
    document.getElementById('feature2').textContent = texts.feature2;
    document.getElementById('feature3').textContent = texts.feature3;
    document.getElementById('channelBtnText').textContent = texts.btnText;
    document.getElementById('closeChannelBtn').textContent = texts.closeText;
    document.getElementById('channelIcon').textContent = season.logo;
    const channelLink = document.getElementById('channelLink');
    if (channelLink) channelLink.href = getChannelUrl();
    const box = document.querySelector('#channelPopup .box');
    box.style.direction = language === 'fa' ? 'rtl' : 'ltr';
}

const NFT_CONTENT = {
    fa: {
        title: '🎁 درباره NFTهای Fox Eggs',
        channelText: '✈️ عضویت در کانال تلگرام',
        content: `
            <p style="margin-bottom:16px;">توی Fox Eggs، به کاربرانی که به دستاوردهای مشخصی می‌رسند، یک NFT یادبود به عنوان نشان افتخار اهدا می‌شود.</p>
            <p style="margin-bottom:6px;font-weight:bold;color:#ec4899;">💎 NFT چیه؟</p>
            <p style="margin-bottom:16px;">NFT یه نوع دارایی دیجیتال منحصربه‌فرده که نشون می‌ده شما به یه دستاورد خاص توی بازی رسیدید.</p>
            <p style="margin-bottom:6px;font-weight:bold;color:#ec4899;">🎯 چطور دریافتش کنم؟</p>
            <p style="margin-bottom:16px;">شرایط دریافت NFT به‌صورت دوره‌ای و بر اساس رویدادهای فصلی اعلام می‌شود. برای اطلاع از شرایط فعلی، به کانال تلگرام Fox Eggs مراجعه کنید.</p>
            <p style="margin-bottom:6px;font-weight:bold;color:#ec4899;">💰 آیا هزینه‌ای داره؟</p>
            <p style="margin-bottom:16px;">خیر — کاملاً رایگانه و هیچ پرداخت مالی درون بازی وجود نداره.</p>
            <p style="margin-bottom:6px;font-weight:bold;color:#ec4899;">📊 آیا ارزش مالی داره؟</p>
            <p style="margin-bottom:0;">هر NFT بخشی از داستان موفقیت شما در Fox Eggs را به تصویر می‌کشد؛ کلکسیونی دیجیتال از لحظات و دستاوردهایی که در مسیر بازی به دست آورده‌اید.</p>
        `
    },
    en: {
        title: '🎁 About Fox Eggs NFTs',
        channelText: '✈️ Join Telegram Channel',
        content: `
            <p style="margin-bottom:16px;">In Fox Eggs, users who reach certain achievements are awarded a commemorative NFT as a badge of honor.</p>
            <p style="margin-bottom:6px;font-weight:bold;color:#ec4899;">💎 What is an NFT?</p>
            <p style="margin-bottom:16px;">An NFT is a unique digital asset that proves you reached a specific achievement in the game.</p>
            <p style="margin-bottom:6px;font-weight:bold;color:#ec4899;">🎯 How do I get one?</p>
            <p style="margin-bottom:16px;">NFT distribution conditions are announced periodically based on seasonal events. To learn about current conditions, visit the Fox Eggs Telegram channel.</p>
            <p style="margin-bottom:6px;font-weight:bold;color:#ec4899;">💰 Does it cost anything?</p>
            <p style="margin-bottom:16px;">No — it's completely free and there are no in-game payments.</p>
            <p style="margin-bottom:6px;font-weight:bold;color:#ec4899;">📊 Does it have monetary value?</p>
            <p style="margin-bottom:0;">Each NFT captures a part of your success story in Fox Eggs — a digital collection of the moments and achievements you earn along your journey.</p>
        `
    }
};

function updateNftUI() {
    const fa = language === 'fa';
    const data = fa ? NFT_CONTENT.fa : NFT_CONTENT.en;
    if (nftTitle) nftTitle.textContent = data.title;
    if (nftContent) nftContent.innerHTML = data.content;
    if (nftChannelText) nftChannelText.textContent = data.channelText;
    if (nftButtonText) nftButtonText.textContent = 'NFT';
    const nftLink = document.getElementById('nftChannelLink');
    if (nftLink) nftLink.href = getChannelUrl();
    if (nftContent) {
        nftContent.style.direction = fa ? 'rtl' : 'ltr';
        nftContent.style.textAlign = fa ? 'right' : 'left';
    }
    const modalBox = document.querySelector('#nftModal > div');
    if (modalBox) modalBox.style.direction = fa ? 'rtl' : 'ltr';
}

function openNftModal() {
    if (!nftModal) return;
    updateNftUI();
    nftModal.style.display = 'flex';
}

function closeNftModalFn() {
    if (nftModal) nftModal.style.display = 'none';
}

function initNftEvents() {
    if (nftButton) {
        nftButton.addEventListener('click', function(e) {
            e.stopPropagation();
            openNftModal();
        });
    }
    if (closeNftModal) {
        closeNftModal.addEventListener('click', closeNftModalFn);
    }
    if (nftModal) {
        nftModal.addEventListener('click', function(e) {
            if (e.target === nftModal) closeNftModalFn();
        });
    }
    updateNftUI();
}

let skinShopOpen = false;

function initSkinShopToggle() {
    const header = document.getElementById('skinShopHeader');
    const body = document.getElementById('skinShopBody');
    const arrow = document.getElementById('skinShopArrow');
    if (!header || !body || !arrow) return;
    header.addEventListener('click', function(e) {
        e.stopPropagation();
        skinShopOpen = !skinShopOpen;
        if (skinShopOpen) {
            body.style.display = 'block';
            arrow.classList.add('open');
            renderSkinShop();
        } else {
            body.style.display = 'none';
            arrow.classList.remove('open');
        }
    });
}

const SEASON_ANNOUNCEMENTS = {
    spring: { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'🌸 بهار آمد!', nameEn:'🌸 Spring is here!', color:'#ff6fa8', glow:'rgba(255,111,168,0.4)' },
    summer: { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'☀️ تابستان آمد!', nameEn:'☀️ Summer is here!', color:'#ffb030', glow:'rgba(255,176,48,0.4)' },
    autumn: { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'🍂 پاییز آمد!', nameEn:'🍂 Autumn is here!', color:'#f97316', glow:'rgba(249,115,22,0.4)' },
    winter: { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'❄️ زمستان آمد!', nameEn:'❄️ Winter is here!', color:'#a8d8ff', glow:'rgba(168,216,255,0.4)' },
    christmas: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🎄 کریسمس آمد!', nameEn:'🎄 Christmas is here!', color:'#ff4444', glow:'rgba(255,68,68,0.4)' },
    nowruz: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🌷 نوروز آمد!', nameEn:'🌷 Nowruz is here!', color:'#00d96a', glow:'rgba(0,217,106,0.4)' },
    birthday: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🎂 تولد سازنده Fox Eggs!', nameEn:"🎂 Fox Eggs Developer's Birthday!", color:'#ff69b4', glow:'rgba(255,105,180,0.4)' },
    anniversary: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🎉 سالگرد Fox Eggs!', nameEn:'🎉 Fox Eggs Anniversary!', color:'#ffd700', glow:'rgba(255,215,0,0.4)' },
    eidFitr: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🌙 عید فطر مبارک!', nameEn:'🌙 Happy Eid al-Fitr!', color:'#00d96a', glow:'rgba(0,217,106,0.4)' },
    eidAdha: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🐑 عید قربان مبارک!', nameEn:'🐑 Happy Eid al-Adha!', color:'#ffd700', glow:'rgba(255,215,0,0.4)' },
    yalda: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🍉 شب یلدا مبارک!', nameEn:'🍉 Happy Yalda Night!', color:'#b91c1c', glow:'rgba(185,28,28,0.4)' },
    valentine: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'💕 روز عشق مبارک!', nameEn:"💕 Happy Valentine's!", color:'#ec4899', glow:'rgba(236,72,153,0.4)' },
    chineseNewYear: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🧧 سال نوی چینی!', nameEn:'🧧 Chinese New Year!', color:'#ef4444', glow:'rgba(239,68,68,0.4)' },
    veniceCarnival: { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🎭 کارناوال ونیز!', nameEn:'🎭 Venice Carnival!', color:'#c084fc', glow:'rgba(192,132,252,0.4)' },
    timkat:         { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'💧 جشن تیمکت!', nameEn:'💧 Timkat Festival!', color:'#38bdf8', glow:'rgba(56,189,248,0.4)' },
    intiRaymi:      { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'☀️ اینتی رایمی!', nameEn:'☀️ Inti Raymi!', color:'#f59e0b', glow:'rgba(245,158,11,0.4)' },
    dry:            { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'☀️ فصل خشک!', nameEn:'☀️ Dry Season!', color:'#f59e0b', glow:'rgba(245,158,11,0.4)' },
    wet:            { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'🌧️ فصل بارانی!', nameEn:'🌧️ Wet Season!', color:'#0ea5e9', glow:'rgba(14,165,233,0.4)' },
    hot:            { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'🔥 فصل گرم!', nameEn:'🔥 Hot Season!', color:'#ef4444', glow:'rgba(239,68,68,0.4)' },
    rainy:          { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'🌧️ فصل موسمی!', nameEn:'🌧️ Monsoon Season!', color:'#0ea5e9', glow:'rgba(14,165,233,0.4)' },
    cool:           { labelFa:'فصل جدید', labelEn:'NEW SEASON', nameFa:'🍃 فصل خنک!', nameEn:'🍃 Cool Season!', color:'#94a3b8', glow:'rgba(148,163,184,0.4)' },
    roseFestival:   { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🌹 جشنواره گل رز!', nameEn:'🌹 Rose Festival!', color:'#fb7185', glow:'rgba(251,113,133,0.45)' },
    maslenitsa:     { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🥞 ماسلنیتسا!', nameEn:'🥞 Maslenitsa!', color:'#f59e0b', glow:'rgba(245,158,11,0.45)' },
    diaDeLosMuertos:{ labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'💀 روز مردگان!', nameEn:'💀 Día de los Muertos!', color:'#f97316', glow:'rgba(249,115,22,0.45)' },
    hanami:         { labelFa:'رویداد ویژه', labelEn:'SPECIAL EVENT', nameFa:'🌸 هانامی!', nameEn:'🌸 Hanami!', color:'#f9a8d4', glow:'rgba(249,168,212,0.45)' }
};

function getAnnouncedSeasonsThisYear() {
    try {
        const year = new Date().getFullYear();
        const raw = localStorage.getItem('foxAnnouncedSeasons');
        if (!raw) return { year: year, seasons: [] };
        const data = JSON.parse(raw);
        if (data.year !== year) return { year: year, seasons: [] };
        return data;
    } catch(e) {
        return { year: new Date().getFullYear(), seasons: [] };
    }
}

function markSeasonAsAnnounced(seasonId) {
    const year = new Date().getFullYear();
    const data = getAnnouncedSeasonsThisYear();
    if (!data.seasons.includes(seasonId)) {
        data.seasons.push(seasonId);
        data.year = year;
        localStorage.setItem('foxAnnouncedSeasons', JSON.stringify(data));
    }
}

function isSeasonAnnouncedThisYear(seasonId) {
    const data = getAnnouncedSeasonsThisYear();
    return data.seasons.includes(seasonId);
}

let seasonToastTimeout = null;

function rememberSeasonAnnouncementState(seasonId) {
    try {
        if (seasonId) localStorage.setItem('foxLastObservedSeason', seasonId);
    } catch (e) {}
}

function showSeasonAnnouncement(seasonId, force = false) {
    // Once per calendar year per season/event id.
    // Never show while the welcome splash (progress bar) is still on screen.
    if (!seasonId) return;
    if (!window.__foxWelcomeDone) {
        // Queue for right after the splash finishes and the home screen appears.
        window.__foxPendingSeasonAnnounce = seasonId;
        return;
    }
    if (!force && isSeasonAnnouncedThisYear(seasonId)) return;
    if (force && isSeasonAnnouncedThisYear(seasonId)) return;

    const config = SEASON_ANNOUNCEMENTS[seasonId];
    if (!config) return;
    const popup = document.getElementById('seasonAnnouncement');
    if (!popup) return;
    const fa = language === 'fa';
    const season = SEASONS[seasonId];
    if (season) {
        const iconEl = document.getElementById('seasonAnnounceIcon');
        if (iconEl) iconEl.textContent = season.icon;
    }
    const labelEl = document.getElementById('seasonAnnounceLabel');
    const nameEl = document.getElementById('seasonAnnounceName');
    if (labelEl) labelEl.textContent = fa ? config.labelFa : config.labelEn;
    if (nameEl) nameEl.textContent = fa ? config.nameFa : config.nameEn;
    popup.style.setProperty('--season-color', config.color);
    popup.style.setProperty('--season-glow', config.glow);
    popup.classList.remove('hide');
    void popup.offsetWidth;
    popup.classList.add('show');
    markSeasonAsAnnounced(seasonId);
    rememberSeasonAnnouncementState(seasonId);
    try { playSeasonSound(seasonId); } catch (e) {}
    if (seasonToastTimeout) clearTimeout(seasonToastTimeout);
    seasonToastTimeout = setTimeout(() => {
        hideSeasonToast();
    }, 4200);
}

function flushPendingSeasonAnnouncement() {
    // Called exactly when the welcome progress finishes and the main UI is revealed.
    window.__foxWelcomeDone = true;
    const pending = window.__foxPendingSeasonAnnounce;
    window.__foxPendingSeasonAnnounce = null;
    const seasonId = pending || (typeof getCurrentSeason === 'function' ? getCurrentSeason() : currentSeason);
    if (!seasonId) return;
    // Only announce if this season/event has not been shown yet this year.
    if (!isSeasonAnnouncedThisYear(seasonId)) {
        showSeasonAnnouncement(seasonId, false);
    } else {
        rememberSeasonAnnouncementState(seasonId);
    }
}

function hideSeasonToast() {
    const popup = document.getElementById('seasonAnnouncement');
    if (!popup) return;
    popup.classList.remove('show');
    popup.classList.add('hide');
    setTimeout(() => {
        popup.classList.remove('hide');
    }, 600);
}

function playSeasonSound(seasonId) {
    if (!soundEnabled) return;
    initAudio();
    if (!audioContext) return;
    const notes = {
        spring: [523.25, 659.25, 783.99],
        summer: [587.33, 739.99, 880.00],
        autumn: [493.88, 622.25, 739.99],
        winter: [659.25, 830.61, 987.77],
        christmas: [659.25, 659.25, 523.25],
        nowruz: [587.33, 698.46, 880.00],
        birthday: [523.25, 587.33, 698.46],
        anniversary: [523.25, 659.25, 783.99],
        eidFitr: [523.25, 659.25, 783.99],
        eidAdha: [587.33, 698.46, 880.00],
        yalda: [523.25, 659.25, 783.99],
        valentine: [659.25, 830.61, 987.77]
    };
    const melody = notes[seasonId] || notes.spring;
    melody.forEach((note, i) => {
        playTone(note, 0.22, 'triangle', 0.08, i * 0.1);
    });
}

function checkAndAnnounceSeason() {
    // Re-evaluate the date-based season/event immediately when this check runs.
    // refreshSeason() announces only when the active season/event ID actually changes.
    _cachedSeasonDate = null;
    _cachedSeason = null;

    const detectedSeason = getCurrentSeason();
    if (!detectedSeason) return;

    if (detectedSeason !== currentSeason) {
        refreshSeason();
        return;
    }

    // If the season/event changed while the app was closed, queue a once-per-year
    // announcement. Actual display waits until the welcome splash is gone.
    let lastObserved = null;
    try { lastObserved = localStorage.getItem('foxLastObservedSeason'); } catch (e) {}
    if (lastObserved && lastObserved !== detectedSeason) {
        if (!isSeasonAnnouncedThisYear(detectedSeason)) {
            if (window.__foxWelcomeDone) showSeasonAnnouncement(detectedSeason, false);
            else window.__foxPendingSeasonAnnounce = detectedSeason;
        }
    }
    rememberSeasonAnnouncementState(detectedSeason);
}

// All season and event boundaries in this game are based on UTC calendar dates.
// Schedule the check for the exact next UTC midnight instead of polling every
// few seconds, so the announcement appears as soon as the new date becomes active.
let seasonBoundaryTimer = null;
function scheduleNextSeasonBoundaryCheck() {
    if (seasonBoundaryTimer !== null) clearTimeout(seasonBoundaryTimer);

    const now = new Date();
    const nextUtcMidnight = Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate() + 1,
        0, 0, 0, 30
    );
    const delay = Math.max(30, nextUtcMidnight - Date.now());

    seasonBoundaryTimer = setTimeout(() => {
        checkAndAnnounceSeason();
        scheduleNextSeasonBoundaryCheck();
    }, delay);
}


// ============================================================
// NEWS: live JSON feed, IndexedDB offline cache, read tracking
// ============================================================
const NEWS_DB_NAME='FoxEggsNewsDB', NEWS_DB_VERSION=1, NEWS_STORE='feed';
// آدرس مستقیم فایل JSON در مخزن عمومی GitHub
const NEWS_SOURCE_URL='https://raw.githubusercontent.com/Manirahbari/News/refs/heads/main/News.json';
let newsItems=[], newsReadIds=new Set();
const newsButton=document.getElementById('newsButton');
const newsPanel=document.getElementById('newsPanel');
const newsList=document.getElementById('newsList');
const newsUnread=document.getElementById('newsUnread');
const newsMeta=document.getElementById('newsMeta');
function openNewsDB(){
 return new Promise((resolve,reject)=>{
  if(!('indexedDB' in window)){reject(new Error('IndexedDB unavailable'));return;}
  const req=indexedDB.open(NEWS_DB_NAME,NEWS_DB_VERSION);
  req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(NEWS_STORE))db.createObjectStore(NEWS_STORE,{keyPath:'key'});};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
}
async function newsDbGet(key){
 const db=await openNewsDB();
 return new Promise((resolve,reject)=>{const tx=db.transaction(NEWS_STORE,'readonly'),r=tx.objectStore(NEWS_STORE).get(key);r.onsuccess=()=>resolve(r.result?.value??null);r.onerror=()=>reject(r.error);tx.oncomplete=()=>db.close();});
}
async function newsDbSet(key,value){
 const db=await openNewsDB();
 return new Promise((resolve,reject)=>{const tx=db.transaction(NEWS_STORE,'readwrite');tx.objectStore(NEWS_STORE).put({key,value,updatedAt:Date.now()});tx.oncomplete=()=>{db.close();resolve(true)};tx.onerror=()=>{db.close();reject(tx.error)};});
}
function normalizeNews(data){
 const list=Array.isArray(data)?data:(Array.isArray(data?.news)?data.news:[]);
 return list.filter(x=>x&&x.id!=null).map(x=>({
  id:String(x.id),date:x.date||'',title:{fa:x.title?.fa||x.title||'',en:x.title?.en||x.title||''},
  content:{fa:x.content?.fa||x.content||'',en:x.content?.en||x.content||''},important:!!x.important
 })).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
async function loadNews(){
 // ابتدا آخرین نسخه ذخیره‌شده را نشان بده تا پنل در حالت آفلاین هم خالی نماند.
 const cached=await newsDbGet('latest').catch(()=>null);
 if(cached){
  newsItems=normalizeNews(cached);
  renderNews();
 }

 // سپس نسخه آنلاین را از GitHub دریافت کن.
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const url=NEWS_SOURCE_URL+(NEWS_SOURCE_URL.includes('?')?'&':'?')+'_='+Date.now();
  const response=await fetch(url,{
   method:'GET',
   cache:'no-store',
   headers:{'Accept':'application/json'},
   signal:controller.signal
  });
  if(!response.ok)throw new Error('HTTP '+response.status);
  const data=await response.json();

  // ساختار فایل باید شامل آرایه news باشد؛ پاسخ نامعتبر جایگزین کش نشود.
  if(!data || !Array.isArray(data.news))throw new Error('Invalid news JSON format');
  const fresh=normalizeNews(data);
  newsItems=fresh;

  // فقط پس از دریافت و اعتبارسنجی موفق، کش قبلی با نسخه جدید جایگزین می‌شود.
  await newsDbSet('latest',fresh).catch(()=>{});
  renderNews();
 }catch(error){
  console.warn('[Fox Eggs News] Online feed unavailable; using cached news.',error);
  if(!cached && !newsItems.length){
   newsList.innerHTML=`<div id="newsEmpty">${language==='fa'?'هنوز خبری در دسترس نیست. برای دریافت خبرهای جدید به اینترنت متصل شوید.':'No news available yet. Connect to the internet to load updates.'}</div>`;
  }
 }finally{
  clearTimeout(timeout);
 }
}
async function loadNewsReadState(){
 const ids=await newsDbGet('readIds').catch(()=>[]);
 newsReadIds=new Set(Array.isArray(ids)?ids.map(String):[]);
 updateNewsUnread();
}
function updateNewsUnread(){
 const count=newsItems.filter(n=>!newsReadIds.has(n.id)).length;
 const label=count>99?'99+':String(count);
 if(newsUnread){newsUnread.textContent=label;newsUnread.style.display=count?'block':'none';}
 const dockBadge=document.getElementById('dockNewsUnread');
 if(dockBadge){
  dockBadge.textContent=label;
  dockBadge.style.display=count?'flex':'none';
  const spoken=count ? (language==='fa' ? `${count} خبر خوانده‌نشده` : `${count} unread news items`) : (language==='fa' ? 'بدون خبر خوانده‌نشده' : 'No unread news');
  dockBadge.setAttribute('aria-label',spoken);
 }
}
async function markNewsRead(id){
 newsReadIds.add(String(id));updateNewsUnread();
 await newsDbSet('readIds',[...newsReadIds]).catch(()=>{});
}
function renderNews(){
 const fa=language==='fa';
 newsPanel.dir=fa?'rtl':'ltr';
 newsMeta.textContent=fa?'آخرین اطلاعیه‌ها و به‌روزرسانی‌های Fox Eggs':'Latest Fox Eggs announcements and updates';
 if(!newsItems.length){newsList.innerHTML=`<div id="newsEmpty">${fa?'خبری برای نمایش وجود ندارد.':'There are no news items to display.'}</div>`;updateNewsUnread();return;}
 newsList.innerHTML=newsItems.map(n=>{
  const title=fa?n.title.fa:n.title.en, content=fa?n.content.fa:n.content.en;
  const date=n.date?new Date(n.date+'T00:00:00').toLocaleDateString(fa?'fa-IR':'en-US',{year:'numeric',month:'short',day:'numeric'}):'';
  return `<article class="news-card ${newsReadIds.has(n.id)?'':'unread'}" data-news-id="${escapeNewsHtml(n.id)}"><div class="news-date">${escapeNewsHtml(date)}${n.important?`<span class="news-important">${fa?'مهم':'IMPORTANT'}</span>`:''}</div><h3>${escapeNewsHtml(title)}</h3><p>${escapeNewsHtml(content)}</p></article>`;
 }).join('');
 newsList.querySelectorAll('.news-card').forEach(card=>{card.addEventListener('click',()=>{card.classList.remove('unread');markNewsRead(card.dataset.newsId);});});
 updateNewsUnread();
}
function escapeNewsHtml(value){
 return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function openNewsPanel(){newsPanel.classList.add('open');newsPanel.setAttribute('aria-hidden','false');loadNews();}
function closeNewsPanel(){newsPanel.classList.remove('open');newsPanel.setAttribute('aria-hidden','true');}
newsButton.addEventListener('click',openNewsPanel);
document.getElementById('newsClose').addEventListener('click',closeNewsPanel);
newsPanel.addEventListener('click',e=>{if(e.target===newsPanel)closeNewsPanel();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNewsPanel();});
loadNewsReadState().then(loadNews);
window.addEventListener('online',loadNews);

// ============================================================
// بخش ۳۳: رویدادها
// ============================================================

window.addEventListener("online", () => { isOnline = true; });
window.addEventListener("offline", () => { isOnline = false; });
if (noInternetOverlay) noInternetOverlay.style.display = 'none';
if (retryBtn) retryBtn.onclick = null;

window.addEventListener("keydown", function(e) {
    if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        handleInput();
    }
    if (e.code === "Escape") {
        if (themeSelectorOverlay.style.display === 'flex') closeThemeSelectorFn();
        if (nftModal && nftModal.style.display === 'flex') closeNftModalFn();
        hideSeasonToast();
    }
});

canvas.addEventListener("pointerdown", function(e) {
    e.preventDefault();
    handleInput();
}, { passive:false });

startButton.addEventListener("click", function(e) {
    e.stopPropagation();
    startGame();
});

restartButton.addEventListener("click", function(e) {
    e.stopPropagation();
    startGame();
});

document.getElementById('multiplayerBtn').addEventListener('click', function(e) {
    e.stopPropagation();
    updateMpModalLanguage();
    document.getElementById('mpModal').style.display = 'flex';
});

document.getElementById('closeMpModal').addEventListener('click', function(e) {
    e.stopPropagation();
    document.getElementById('mpModal').style.display = 'none';
});

function closeMpModalFn() {
    document.getElementById('mpModal').style.display = 'none';
}

document.getElementById('mpModal').addEventListener('click', function(e) {
    if (e.target === this) closeMpModalFn();
});

document.getElementById("soundOnButton").addEventListener("click", function(e) {
    e.stopPropagation();
    enableSound();
});

document.getElementById("soundOffButton").addEventListener("click", function(e) {
    e.stopPropagation();
    disableSound();
});

menuButton.addEventListener("click", function(e) {
    e.stopPropagation();
    if (playing) return;
    if (menuPanel.style.display === "block") {
        menuPanel.style.display = "none";
        nftButton.style.display = "flex";
    } else {
        menuPanel.style.display = "block";
        nftButton.style.display = "none";
        updateUI();
        syncReferralsWithServer().then(() => {
            showReferralDataFromCache();
        });
    }
});

menuPanel.addEventListener("click", function(e) { e.stopPropagation(); });

document.getElementById("faButton").addEventListener("click", function(e) {
    e.stopPropagation();
    setLanguage("fa");
});

document.getElementById("enButton").addEventListener("click", function(e) {
    e.stopPropagation();
    setLanguage("en");
});

copyBtn.addEventListener("click", copyReferralCode);
closeThemeSelector.addEventListener("click", closeThemeSelectorFn);

themeSelectorOverlay.addEventListener("click", function(e) {
    if (e.target === this) closeThemeSelectorFn();
});

changeThemeBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    openThemeSelector();
});

openThemeStartBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    openThemeSelector();
});

openThemeFromMenu.addEventListener("click", function(e) {
    e.stopPropagation();
    menuPanel.style.display = "none";
    nftButton.style.display = "flex";
    openThemeSelector();
});

document.querySelectorAll('.theme-option').forEach(opt => {
    opt.addEventListener('click', function() {
        const themeId = this.dataset.theme;
        setTheme(themeId);
        drawBackground();
        drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false);
    });
});

// Premium icon dock actions. Existing feature handlers remain the source of truth.
const bottomDock = document.getElementById('bottomDock');
if (bottomDock) {
  bottomDock.addEventListener('click', function(e) {
    const action = e.target.closest('.dock-action');
    if (!action) return;
    e.preventDefault(); e.stopPropagation();
    const key = action.dataset.action;
    bottomDock.querySelectorAll('.dock-action').forEach(x => x.classList.toggle('active', x === action));
    if (key === 'menu') menuButton.click();
    if (key === 'nft') nftButton.click();
    if (key === 'news') newsButton.click();
    if (key === 'duo') document.getElementById('multiplayerBtn').click();
  });
}
// Start with a tap anywhere on the home screen; no visible Start button is needed.
startScreen.addEventListener('click', function(e) {
  if (e.target.closest('button,a,input,select,textarea,.theme-selector-panel')) return;
  if (!playing && !isStartingCountdown && startScreen.style.display !== 'none') handleInput();
});
// Game-over screen uses the same tap-anywhere restart interaction.
gameOver.addEventListener('click', function(e) {
  if (e.target.closest('button,a,input,select,textarea')) return;
  if (!playing && !isStartingCountdown && gameOver.style.display !== 'none') startGame();
});
if (gameOver) gameOver.dataset.tapLabel = (language === 'fa' ? 'برای بازی دوباره صفحه را لمس کن' : 'Tap anywhere to play again');
// Keep the dock visible on home/game-over screens and hide it during active gameplay.
const dockObserver = new MutationObserver(() => {
  if (!bottomDock) return;
  const active = playing || startScreen.style.display === 'none' && gameOver.style.display === 'none';
  bottomDock.style.opacity = active ? '0' : '1';
  bottomDock.style.pointerEvents = active ? 'none' : 'auto';
  if (active) bottomDock.querySelectorAll('.dock-action').forEach(x => x.classList.remove('active'));
});
dockObserver.observe(startScreen, {attributes:true, attributeFilter:['style']});
dockObserver.observe(gameOver, {attributes:true, attributeFilter:['style']});

document.getElementById('closeChannelBtn').addEventListener('click', function(e) {
    e.stopPropagation();
    closeChannelPopup();
});

document.getElementById('channelPopup').addEventListener('click', function(e) {
    if (e.target === this) closeChannelPopup();
});

document.getElementById('leaveMpBtn').addEventListener('click', function(e) {
    e.stopPropagation();
    leaveMultiplayer();
});

document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        lastTime = performance.now();
        checkAndAnnounceSeason();
        scheduleNextSeasonBoundaryCheck();
        updatePowerupTimers(true);
    }
});
window.addEventListener('focus', function() {
    checkAndAnnounceSeason();
    scheduleNextSeasonBoundaryCheck();
});
window.addEventListener('pageshow', function() {
    checkAndAnnounceSeason();
    scheduleNextSeasonBoundaryCheck();
});

// ============================================================
// بخش ۳۴: راه‌اندازی اولیه
// ============================================================

language = localStorage.getItem("foxLanguage") || "en";
currentSeason = getCurrentSeason();
applyLanguage();
applySeasonToUI();
updateUI();
resetFox();

menuButton.style.zIndex = "99999";
menuButton.style.position = "fixed";
nftButton.style.zIndex = "99999";
nftButton.style.position = "fixed";

const savedTheme = localStorage.getItem("foxTheme") || "classic";
setTheme(savedTheme);

ctx.fillStyle = "#87CEEB";
ctx.fillRect(0, 0, W, H);
drawBackground();
drawFox(fox.x, fox.y, fox.w, fox.h, fox.vy, fox.grounded, fox.animation, currentSkinId, false);

showReferralDataFromCache();
renderSkinShop();
powerupTimer.classList.add('hidden');
    _powerupHudCache = { shield: null, speed: null, visible: null };

initNftEvents();
initSkinShopToggle();

// ============================================================
// بخش ۳۵: تایمرها
// ============================================================

setTimeout(() => {
    if (playing) return;
    if (localStorage.getItem("foxRegistered") === "true") {
        if (!playing) showChannelPopup();
        return;
    }
    showReferralPrompt();
}, 300);

setTimeout(() => {
    if (navigator.onLine) {
        syncReferralsWithServer().then(() => {
            showReferralDataFromCache();
        });
    }
}, 1000);

// No periodic connectivity gate: offline play remains fully available.
checkInternet();

// Detect an already-active change shortly after startup (including a change
// that happened while the page was closed), then schedule exact UTC boundaries.
setTimeout(() => {
    checkAndAnnounceSeason();
    scheduleNextSeasonBoundaryCheck();
}, 50);

window.addEventListener('beforeunload', function() {
    if (conn && conn.open) {
        try { conn.send({ type: 'left' }); } catch(e) {}
    }
    if (_rafId) cancelAnimationFrame(_rafId);
    stopMusicTimer();
});

// ============================================================
// بخش ۳۶: سیستم بازیابی (AES-256-GCM + PBKDF2)
// ============================================================

const PBKDF2_ITER = 600000;

const BACKUP_KEYS = [
    'foxBest', 'foxGames', 'foxEggs', 'foxTotalScore',
    'purchasedSkins', 'foxSkin', 'foxLanguage', 'foxTheme',
    'foxRegistered', 'foxReferralCode', 'fox_referrals',
    'foxAnnouncedSeasons', 'foxUserId', 'foxReferralOwnerId', 'foxSound'
];

const PLAYER_DATA_KEYS = [
    'foxBest', 'foxGames', 'foxEggs', 'foxTotalScore',
    'purchasedSkins', 'foxSkin'
];

function bufToB64(buf) {
    const bytes = new Uint8Array(buf);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
}

function b64ToBuf(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes.buffer;
}

async function deriveRestoreKey(password, salt, iterations) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
        'raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']
    );
    return crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
        keyMaterial, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
    );
}

async function encryptBackup(dataObj, password) {
    const jsonStr = JSON.stringify(dataObj);
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveRestoreKey(password, salt, PBKDF2_ITER);
    const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        key,
        new TextEncoder().encode(jsonStr)
    );
    const payload = {
        v: 1,
        iter: PBKDF2_ITER,
        salt: bufToB64(salt.buffer),
        iv: bufToB64(iv.buffer),
        data: bufToB64(encrypted)
    };
    return 'FOXEGGS-RESTORE-' + btoa(JSON.stringify(payload));
}
let _regenerating = false;

async function regenerateRestoreCode() {
    const pwd = getStoredRestorePassword();
    if (!pwd) return;
    if (_regenerating) return;
    _regenerating = true;

    try {
        // شناسه ثابت کد دعوت باید داخل بکاپ ذخیره شود.
        getReferralOwnerId();
        const backupData = {};
        BACKUP_KEYS.forEach(key => {
            backupData[key] = localStorage.getItem(key);
        });
        backupData._exportedAt = Date.now();
        backupData._appVersion = '1.0';

        const code = await encryptBackup(backupData, pwd);

        localStorage.setItem('foxRestoreCodeCached', code);
        localStorage.setItem('foxRestoreCodeDate', String(Date.now()));
    } catch (err) {
        console.warn('regenerateRestoreCode failed:', err);
    } finally {
        _regenerating = false;
    }
}

function getStoredRestorePassword() {
    return localStorage.getItem('foxRestorePwd') || null;
}

function setStoredRestorePassword(pwd) {
    localStorage.setItem('foxRestorePwd', pwd);
}
async function decryptBackup(code, password) {
    if (!code.startsWith('FOXEGGS-RESTORE-')) throw new Error('invalid-format');
    const b64 = code.slice('FOXEGGS-RESTORE-'.length);
    const payload = JSON.parse(atob(b64));
    if (!payload.salt || !payload.iv || !payload.data) throw new Error('invalid-payload');
    const salt = new Uint8Array(b64ToBuf(payload.salt));
    const iv = new Uint8Array(b64ToBuf(payload.iv));
    const encrypted = b64ToBuf(payload.data);
    const key = await deriveRestoreKey(password, salt, payload.iter || PBKDF2_ITER);
    const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv },
        key,
        encrypted
    );
    return JSON.parse(new TextDecoder().decode(decrypted));
}

function hasExistingPlayerData() {
    for (const key of PLAYER_DATA_KEYS) {
        const val = localStorage.getItem(key);
        if (val !== null && val !== '' && val !== '0' && val !== '[]') {
            return true;
        }
    }
    if (localStorage.getItem('foxGames') && Number(localStorage.getItem('foxGames')) > 0) {
        return true;
    }
    if (localStorage.getItem('foxRegistered') === 'true') {
        return true;
    }
    if (localStorage.getItem('foxRestoreShown') === 'true') {
        return true;
    }
    return false;
}

function getStoredRestorePassword() {
    return localStorage.getItem('foxRestorePwd') || null;
}

function setStoredRestorePassword(pwd) {
    localStorage.setItem('foxRestorePwd', pwd);
}

async function createRestoreCode() {
    const fa = language === 'fa';

    // اگه قبلاً ساخته شده → فقط کد جدید بساز و نشون بده
    if (getStoredRestorePassword()) {
        try {
            showToast(fa ? '⏳ در حال ساخت کد جدید...' : '⏳ Generating fresh code...');
            await regenerateRestoreCode();
            showRestoreCodePopup(localStorage.getItem('foxRestoreCodeCached'), fa);
        } catch (e) {
            alert(fa ? '❌ خطا در ساخت کد' : '❌ Error creating code');
        }
        return;
    }

    showRestoreWarningPopup(fa);
}

function showRestoreCodePopup(code, fa) {
    const old = document.getElementById('restoreCodeResultPopup');
    if (old) old.remove();

    // تعیین جهت و فونت بر اساس زبان
    const dir = fa ? 'rtl' : 'ltr';
    const align = fa ? 'right' : 'left';
    const textAlignCenter = 'center';
    const fontFamily = fa 
        ? "'Vazirmatn', 'Tahoma', Arial, sans-serif" 
        : "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

    const popup = document.createElement('div');
    popup.id = 'restoreCodeResultPopup';
    popup.style.cssText = `
        position: fixed; inset: 0; z-index: 100013;
        display: flex; justify-content: center; align-items: center;
        background: rgba(0,0,0,0.92);
        backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        padding: 20px;
        animation: fadeInUp 0.3s ease;
        font-family: ${fontFamily};
    `;
    
    popup.innerHTML = `
        <div dir="${dir}" style="
            background: linear-gradient(135deg, #0a1a14 0%, #1a2e1a 100%);
            padding: 28px 24px 22px;
            border-radius: 28px;
            max-width: 460px; width: 100%;
            border: 2px solid rgba(16,185,129,0.5);
            box-shadow: 0 24px 80px rgba(16,185,129,0.3), 0 0 60px rgba(16,185,129,0.15);
            text-align: center;
            position: relative; overflow: hidden;
            max-height: 92vh; overflow-y: auto;
        ">
            <div style="
                position: absolute; top: -60px; ${fa ? 'right' : 'left'}: -60px;
                width: 200px; height: 200px;
                background: radial-gradient(circle, rgba(16,185,129,0.25) 0%, transparent 70%);
                border-radius: 50%; pointer-events: none;
            "></div>

            <div style="
                display: inline-flex; align-items: center; justify-content: center;
                width: 84px; height: 84px;
                background: linear-gradient(135deg, rgba(16,185,129,0.3), rgba(5,150,105,0.2));
                border: 2px solid rgba(16,185,129,0.5);
                border-radius: 50%; font-size: 42px;
                margin-bottom: 14px;
                position: relative; z-index: 1;
                box-shadow: 0 0 40px rgba(16,185,129,0.4);
                animation: pulse 2s ease infinite;
            ">🔐</div>

            <h2 style="
                color: white; font-size: 21px; font-weight: bold;
                margin-bottom: 6px; position: relative; z-index: 1;
            ">${fa ? 'کد بازیابی شما' : 'Your Restore Code'}</h2>

            <p style="
                color: #10b981; font-size: 13px;
                margin-bottom: 16px; position: relative; z-index: 1;
                line-height: 1.6; font-weight: bold;
            ">${fa ? '⚠️ همین الان کپی کن — قبل از بستن!' : '⚠️ Copy NOW — before closing!'}</p>

            <!-- باکس هشدار درباره‌ی اسنپ‌شات بودن اطلاعات -->
            <div style="
                background: rgba(249,115,22,0.12);
                border: 1px solid rgba(249,115,22,0.4);
                border-radius: 12px;
                padding: 12px;
                margin-bottom: 14px;
                position: relative; z-index: 1;
                display: flex; gap: 10px; align-items: flex-start;
                text-align: ${align};
            ">
                <span style="font-size: 20px; flex-shrink: 0; margin-top: 2px;">⏳</span>
                <div style="color: #fdba74; font-size: 12px; line-height: 1.6; flex: 1;">
                    ${fa
                        ? '<b>توجه مهم:</b> این کد فقط شامل اطلاعاتی است که <b>تا همین لحظه</b> داشته‌ای. اگر بعداً بازی کنی و امتیاز جدیدی بگیری، این کد <b>به‌روزرسانی نمی‌شود</b>. پس هر زمان که خواستی اطلاعاتت را منتقل کنی، باید مجدداً کد جدید بسازی.'
                        : '<b>Important:</b> This code only includes your data <b>up to this moment</b>. If you play later and earn more, this code <b>will not update</b>. So whenever you need to transfer your data, you must generate a fresh code.'}
                </div>
            </div>

            <div style="
                background: rgba(239,68,68,0.1);
                border: 1px solid rgba(239,68,68,0.3);
                border-radius: 12px;
                padding: 10px 12px;
                margin-bottom: 12px;
                position: relative; z-index: 1;
                display: flex; gap: 8px; align-items: center;
                text-align: ${align};
            ">
                <span style="font-size: 18px; flex-shrink: 0;">🚨</span>
                <div style="color: #fca5a5; font-size: 11px; line-height: 1.5; flex: 1;">
                    ${fa
                        ? 'این کد فقط یک بار نمایش داده می‌شود. اگر آن را گم کنی یا دستکاری کنی، دیگر نمی‌توانی اطلاعاتت را بازیابی کنی!'
                        : "This code is shown only once. If you lose or modify it, you won't be able to recover your data!"}
                </div>
            </div>

            <div style="position: relative; z-index: 1; margin-bottom: 12px;">
                <textarea readonly id="restoreCodeTextarea" style="
                    width: 100%; height: 120px;
                    background: #051510;
                    color: #10b981;
                    border: 2px solid rgba(16,185,129,0.5);
                    border-radius: 12px;
                    padding: 12px;
                    font-family: 'Courier New', monospace;
                    font-size: 11px; line-height: 1.5;
                    direction: ltr; resize: none;
                    box-sizing: border-box;
                    word-break: break-all;
                    text-align: left;
                ">${code}</textarea>
            </div>

            <button id="copyRestoreCodeBtn" style="
                width: 100%; padding: 15px;
                background: linear-gradient(135deg, #3b82f6, #2563eb);
                color: white; border: none; border-radius: 14px;
                font-size: 15px; font-weight: bold; cursor: pointer;
                margin-bottom: 10px; position: relative; z-index: 1;
                box-shadow: 0 6px 20px rgba(59,130,246,0.4);
                transition: all 0.15s ease;
                display: flex; align-items: center; justify-content: center; gap: 8px;
                font-family: ${fontFamily};
            ">📋 ${fa ? 'کپی کد بازیابی' : 'Copy Restore Code'}</button>

            <button id="closeRestoreCodeBtn" type="button" aria-label="Close" title="Close" style="
                position: absolute; top: 12px; ${fa ? 'left' : 'right'}: 12px;
                width: 40px; height: 40px; padding: 0;
                display: grid; place-items: center;
                background: linear-gradient(145deg, rgba(255,255,255,.13), rgba(255,255,255,.045));
                color: #eafff6; border: 1px solid rgba(167,243,208,.28);
                border-radius: 14px; font-size: 25px; font-weight: 300;
                line-height: 1; cursor: pointer; z-index: 5;
                box-shadow: 0 6px 18px rgba(0,0,0,.22), inset 0 1px rgba(255,255,255,.12);
                transition: transform .18s ease, background .18s ease, border-color .18s ease;
                -webkit-tap-highlight-color: transparent;
            ">×</button>
        </div>
    `;
    document.body.appendChild(popup);

    const copyBtn = document.getElementById('copyRestoreCodeBtn');
    const closeBtn = document.getElementById('closeRestoreCodeBtn');
    const textarea = document.getElementById('restoreCodeTextarea');

    copyBtn.addEventListener('click', function() {
        const latest = localStorage.getItem('foxRestoreCodeCached') || code;
        textarea.value = latest;
        textarea.select();
        textarea.setSelectionRange(0, latest.length);
        const doCopy = () => {
            copyBtn.innerHTML = fa ? '✅ کپی شد!' : '✅ Copied!';
            copyBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            copyBtn.style.boxShadow = '0 6px 20px rgba(16,185,129,0.4)';
            setTimeout(() => {
                copyBtn.innerHTML = fa ? '📋 کپی کد بازیابی' : '📋 Copy Restore Code';
                copyBtn.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
                copyBtn.style.boxShadow = '0 6px 20px rgba(59,130,246,0.4)';
            }, 2000);
        };
        if (navigator.clipboard) {
            navigator.clipboard.writeText(latest).then(doCopy).catch(() => {
                document.execCommand('copy');
                doCopy();
            });
        } else {
            document.execCommand('copy');
            doCopy();
        }
    });

    closeBtn.addEventListener('click', () => popup.remove());
}

async function copyCachedRestoreCode() {
    const fa = language === 'fa';
    if (!getStoredRestorePassword()) {
        showToast(fa ? '❌ اول یه کد بازیابی بساز' : '❌ Create a restore code first');
        return;
    }
    await regenerateRestoreCode();
    showRestoreCodePopup(localStorage.getItem('foxRestoreCodeCached'), fa);
}
function showRestoreWarningPopup(fa) {
    const old = document.getElementById('restoreWarningPopup');
    if (old) old.remove();

    const popup = document.createElement('div');
    popup.id = 'restoreWarningPopup';
    popup.style.cssText = `
        position: fixed; inset: 0; z-index: 100011;
        display: flex; justify-content: center; align-items: center;
        background: rgba(0,0,0,0.92);
        backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        padding: 20px;
        animation: fadeInUp 0.3s ease;
    `;
    popup.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #1a1a2e 0%, #2a1a3e 100%);
            padding: 32px 26px 24px;
            border-radius: 28px;
            max-width: 440px; width: 100%;
            border: 2px solid rgba(251,191,36,0.4);
            box-shadow: 0 24px 80px rgba(251,191,36,0.25), 0 0 60px rgba(139,92,246,0.15);
            text-align: center;
            position: relative;
            overflow: hidden;
            max-height: 92vh; overflow-y: auto;
        ">
            <div style="
                position: absolute; top: -50px; right: -50px;
                width: 200px; height: 200px;
                background: radial-gradient(circle, rgba(251,191,36,0.2) 0%, transparent 70%);
                border-radius: 50%; pointer-events: none;
            "></div>
            <div style="
                position: absolute; bottom: -80px; left: -60px;
                width: 220px; height: 220px;
                background: radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%);
                border-radius: 50%; pointer-events: none;
            "></div>

            <div style="
                display: inline-flex; align-items: center; justify-content: center;
                width: 88px; height: 88px;
                background: linear-gradient(135deg, rgba(251,191,36,0.2), rgba(245,158,11,0.1));
                border: 2px solid rgba(251,191,36,0.4);
                border-radius: 50%;
                font-size: 44px; margin-bottom: 16px;
                position: relative; z-index: 1;
                box-shadow: 0 0 40px rgba(251,191,36,0.3);
                animation: pulse 2s ease infinite;
            ">⚠️</div>

            <h2 style="
                color: white; font-size: 22px; font-weight: bold;
                margin-bottom: 8px; position: relative; z-index: 1;
                letter-spacing: -0.3px;
            ">${fa ? 'قبل از شروع، خوب بخون!' : 'Read Before You Start!'}</h2>

            <p style="
                color: #fbbf24; font-size: 13px;
                margin-bottom: 20px; position: relative; z-index: 1;
                line-height: 1.6;
            ">${fa ? 'این رمز، کلید انتقال اطلاعاتته 🔑' : 'This password is your data transfer key 🔑'}</p>

            <div style="
                background: rgba(255,255,255,0.04);
                border: 1px solid rgba(255,255,255,0.08);
                border-radius: 16px;
                padding: 16px 14px;
                margin-bottom: 12px;
                text-align: ${fa ? 'right' : 'left'};
                position: relative; z-index: 1;
            ">
                <div style="display: flex; gap: 10px; margin-bottom: 12px; align-items: flex-start;">
                    <span style="font-size: 20px; flex-shrink: 0;">📱</span>
                    <div>
                        <div style="color: white; font-size: 13px; font-weight: bold; margin-bottom: 3px;">
                            ${fa ? 'برای گوشی جدید' : 'For a new phone'}
                        </div>
                        <div style="color: #aaa; font-size: 12px; line-height: 1.5;">
                            ${fa ? 'باید دقیقاً همین رمز رو اونجا هم وارد کنی.' : 'You must enter this exact password there.'}
                        </div>
                    </div>
                </div>
                <div style="display: flex; gap: 10px; align-items: flex-start;">
                    <span style="font-size: 20px; flex-shrink: 0;">🚫</span>
                    <div>
                        <div style="color: #f87171; font-size: 13px; font-weight: bold; margin-bottom: 3px;">
                            ${fa ? 'اگر رمز فراموش بشه...' : 'If you forget the password...'}
                        </div>
                        <div style="color: #aaa; font-size: 12px; line-height: 1.5;">
                            ${fa ? 'هیچ‌کس (حتی خودت) نمی‌تونه اطلاعات رو برگردونه.' : 'NO ONE (even you) can recover the data.'}
                        </div>
                    </div>
                </div>
            </div>

            <button id="restoreWarnContinue" style="
                width: 100%; padding: 15px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white; border: none; border-radius: 14px;
                font-size: 15px; font-weight: bold; cursor: pointer;
                margin-bottom: 10px; position: relative; z-index: 1;
                box-shadow: 0 6px 20px rgba(16,185,129,0.4);
                transition: transform 0.15s ease;
            ">${fa ? '✅ فهمیدم، ادامه بده' : '✅ I Understand, Continue'}</button>

            <button id="restoreWarnCancel" style="
                width: 100%; padding: 13px;
                background: rgba(255,255,255,0.06);
                color: #aaa; border: 1px solid rgba(255,255,255,0.1);
                border-radius: 14px; font-size: 14px; cursor: pointer;
                position: relative; z-index: 1;
            ">${fa ? 'لغو' : 'Cancel'}</button>
        </div>
    `;
    document.body.appendChild(popup);

    document.getElementById('restoreWarnContinue').addEventListener('click', () => {
        popup.remove();
        showRestorePasswordPopup(fa);
    });

    document.getElementById('restoreWarnCancel').addEventListener('click', () => {
        popup.remove();
    });
}
function showRestorePasswordPopup(fa) {
    const old = document.getElementById('restorePasswordPopup');
    if (old) old.remove();

    const popup = document.createElement('div');
    popup.id = 'restorePasswordPopup';
    popup.style.cssText = `
        position: fixed; inset: 0; z-index: 100012;
        display: flex; justify-content: center; align-items: center;
        background: rgba(0,0,0,0.92);
        backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        padding: 20px;
        animation: fadeInUp 0.3s ease;
    `;
    popup.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #1a1a2e 0%, #2a1a3e 100%);
            padding: 28px 24px 22px;
            border-radius: 28px;
            max-width: 440px; width: 100%;
            border: 2px solid rgba(59,130,246,0.4);
            box-shadow: 0 24px 80px rgba(59,130,246,0.25);
            text-align: center;
            position: relative; overflow: hidden;
            max-height: 92vh; overflow-y: auto;
        ">
            <div style="
                position: absolute; top: -60px; left: -60px;
                width: 200px; height: 200px;
                background: radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%);
                border-radius: 50%; pointer-events: none;
            "></div>

            <div style="
                display: inline-flex; align-items: center; justify-content: center;
                width: 76px; height: 76px;
                background: linear-gradient(135deg, rgba(59,130,246,0.25), rgba(139,92,246,0.15));
                border: 2px solid rgba(59,130,246,0.4);
                border-radius: 50%; font-size: 38px;
                margin-bottom: 14px;
                position: relative; z-index: 1;
                box-shadow: 0 0 30px rgba(59,130,246,0.3);
            ">🔐</div>

            <h2 style="
                color: white; font-size: 20px; font-weight: bold;
                margin-bottom: 6px; position: relative; z-index: 1;
            ">${fa ? 'یک رمز قوی بساز' : 'Create a Strong Password'}</h2>

            <p style="
                color: #aaa; font-size: 12px;
                margin-bottom: 18px; position: relative; z-index: 1;
                line-height: 1.6;
            ">${fa ? 'حداقل ۸ کاراکتر — حروف و عدد قاطی کن' : 'Min 8 characters — mix letters & numbers'}</p>

            <div style="position: relative; z-index: 1; margin-bottom: 12px;">
                <input type="password" id="restorePwd1" placeholder="${fa ? 'رمز عبور...' : 'Password...'}" maxlength="64" style="
                    width: 100%; padding: 14px 16px;
                    background: #0f0f1a;
                    border: 2px solid rgba(59,130,246,0.4);
                    border-radius: 12px; color: white;
                    font-size: 15px; text-align: center;
                    outline: none; transition: border-color 0.2s;
                    box-sizing: border-box;
                    letter-spacing: 2px;
                ">
                <div style="
                    height: 4px; background: rgba(255,255,255,0.1);
                    border-radius: 2px; margin-top: 8px;
                    overflow: hidden;
                "><div id="restorePwdStrengthBar" style="
                    height: 100%; width: 0%;
                    background: #ef4444;
                    transition: all 0.3s ease;
                "></div></div>
                <div id="restorePwdStrengthText" style="
                    font-size: 11px; color: #888;
                    margin-top: 4px; min-height: 14px;
                "></div>
            </div>

            <div id="restorePwd2Container" style="display: none; position: relative; z-index: 1; margin-bottom: 14px;">
                <input type="password" id="restorePwd2" placeholder="${fa ? 'دوباره رمز...' : 'Confirm password...'}" maxlength="64" style="
                    width: 100%; padding: 14px 16px;
                    background: #0f0f1a;
                    border: 2px solid rgba(139,92,246,0.4);
                    border-radius: 12px; color: white;
                    font-size: 15px; text-align: center;
                    outline: none; transition: border-color 0.2s;
                    box-sizing: border-box;
                    letter-spacing: 2px;
                ">
                <div id="restorePwdMatchText" style="
                    font-size: 11px; margin-top: 4px; min-height: 14px;
                "></div>
            </div>

            <div id="restorePwdError" style="
                color: #f87171; font-size: 12px;
                min-height: 18px; margin-bottom: 10px;
                position: relative; z-index: 1;
            "></div>

            <button id="restorePwdSubmit" style="
                width: 100%; padding: 15px;
                background: linear-gradient(135deg, #3b82f6, #8b5cf6);
                color: white; border: none; border-radius: 14px;
                font-size: 15px; font-weight: bold; cursor: pointer;
                margin-bottom: 10px; position: relative; z-index: 1;
                box-shadow: 0 6px 20px rgba(59,130,246,0.4);
                transition: all 0.15s ease;
            ">${fa ? '🔐 مرحله بعد' : '🔐 Next Step'}</button>

            <button id="restorePwdCancel" style="
                width: 100%; padding: 13px;
                background: rgba(255,255,255,0.06);
                color: #aaa; border: 1px solid rgba(255,255,255,0.1);
                border-radius: 14px; font-size: 14px; cursor: pointer;
                position: relative; z-index: 1;
            ">${fa ? 'لغو' : 'Cancel'}</button>
        </div>
    `;
    document.body.appendChild(popup);

    const pwd1 = document.getElementById('restorePwd1');
    const pwd2 = document.getElementById('restorePwd2');
    const pwd2Container = document.getElementById('restorePwd2Container');
    const strengthBar = document.getElementById('restorePwdStrengthBar');
    const strengthText = document.getElementById('restorePwdStrengthText');
    const matchText = document.getElementById('restorePwdMatchText');
    const errorEl = document.getElementById('restorePwdError');
    const submitBtn = document.getElementById('restorePwdSubmit');

    let step = 1;

    function checkStrength(pwd) {
        let score = 0;
        if (pwd.length >= 8) score++;
        if (pwd.length >= 12) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;
        return score;
    }

    pwd1.addEventListener('input', () => {
        const val = pwd1.value;
        const score = checkStrength(val);

        if (val.length === 0) {
            strengthBar.style.width = '0%';
            strengthText.textContent = '';
        } else if (val.length < 8) {
            strengthBar.style.width = Math.min(100, (val.length / 8) * 100) + '%';
            strengthBar.style.background = '#ef4444';
            strengthText.textContent = fa ? `حداقل ۸ کاراکتر (${val.length}/8)` : `Min 8 chars (${val.length}/8)`;
            strengthText.style.color = '#f87171';
        } else {
            const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#10b981'];
            const labels = fa
                ? ['خیلی ضعیف', 'ضعیف', 'متوسط', 'قوی', 'خیلی قوی']
                : ['Very weak', 'Weak', 'Medium', 'Strong', 'Very strong'];
            strengthBar.style.width = Math.min(100, (score / 5) * 100) + '%';
            strengthBar.style.background = colors[score - 1] || '#eab308';
            strengthText.textContent = labels[score - 1] || labels[2];
            strengthText.style.color = colors[score - 1] || '#eab308';
        }
    });

    pwd2.addEventListener('input', () => {
        if (pwd2.value === '') {
            matchText.textContent = '';
        } else if (pwd2.value === pwd1.value) {
            matchText.textContent = fa ? '✅ یکسانه' : '✅ Matches';
            matchText.style.color = '#10b981';
        } else {
            matchText.textContent = fa ? '❌ یکسان نیست' : '❌ Mismatch';
            matchText.style.color = '#f87171';
        }
    });

    pwd1.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); submitBtn.click(); }
    });
    pwd2.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); submitBtn.click(); }
    });

    submitBtn.addEventListener('click', async () => {
        errorEl.textContent = '';

        if (step === 1) {
            const p1 = pwd1.value;
            if (!p1 || p1.length < 8) {
                errorEl.textContent = fa ? '❌ رمز باید حداقل ۸ کاراکتر باشه!' : '❌ Password must be at least 8 characters!';
                pwd1.focus();
                return;
            }
            step = 2;
            pwd2Container.style.display = 'block';
            submitBtn.textContent = fa ? '🔐 ساخت کد بازیابی' : '🔐 Create Restore Code';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            submitBtn.style.boxShadow = '0 6px 20px rgba(16,185,129,0.4)';
            pwd2.focus();
            pwd1.disabled = true;
            pwd1.style.opacity = '0.6';
            return;
        }

        const p1 = pwd1.value;
        const p2 = pwd2.value;
        if (p1 !== p2) {
            errorEl.textContent = fa ? '❌ رمزها یکسان نیستن!' : '❌ Passwords do not match!';
            pwd2.focus();
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = fa ? '⏳ در حال ساخت...' : '⏳ Generating...';

        try {
            setStoredRestorePassword(p1);
            await regenerateRestoreCode();
            popup.remove();

            const section = document.getElementById('restoreMenuSection');
            if (section) section.remove();
            injectRestoreMenuButton();

            showRestoreCodePopup(localStorage.getItem('foxRestoreCodeCached'), fa);
        } catch (err) {
            console.error(err);
            errorEl.textContent = fa ? '❌ خطا در ساخت کد!' : '❌ Error creating code!';
            submitBtn.disabled = false;
            submitBtn.textContent = fa ? '🔐 ساخت کد بازیابی' : '🔐 Create Restore Code';
        }
    });

    document.getElementById('restorePwdCancel').addEventListener('click', () => popup.remove());
    setTimeout(() => pwd1.focus(), 200);
}

function showRestoreEntryPopup() {
    const fa = language === 'fa';
    const old = document.getElementById('restorePopup');
    if (old) old.remove();

    const popup = document.createElement('div');
    popup.id = 'restorePopup';
    popup.style.display = 'flex';
    
    popup.innerHTML = `
        <div class="box">
            <div style="font-size:52px;margin-bottom:10px;">🔄</div>
            <h2>${fa ? 'کد بازیابی داری؟' : 'Do you have a restore code?'}</h2>
            <p class="sub">${fa ? 'اگه قبلاً بازی کرده بودی و کد بازیابی گرفتی، الان می‌تونی اطلاعاتت رو برگردونی.' : 'If you played before and saved a restore code, you can recover your data now.'}</p>
            <span class="err" id="restoreErrMsg"></span>
            <textarea id="restoreCodeInput" placeholder="${fa ? 'کد بازیابی رو اینجا پیست کن...' : 'Paste restore code here...'}"></textarea>
            <input type="password" id="restorePwdInput" placeholder="${fa ? 'رمز عبور...' : 'Password...'}">
            <button class="btn-confirm" id="restoreConfirmBtn">✅ ${fa ? 'بازیابی اطلاعات' : 'Restore Data'}</button>
            <button class="btn-no" id="restoreNoBtn">${fa ? 'گزینه بعدی ←' : 'Next option →'}</button>
        </div>
    `;
    document.body.appendChild(popup);

    const codeInput = document.getElementById('restoreCodeInput');
    const pwdInput = document.getElementById('restorePwdInput');
    const confirmBtn = document.getElementById('restoreConfirmBtn');
    const noBtn = document.getElementById('restoreNoBtn');
    const errMsg = document.getElementById('restoreErrMsg');

    confirmBtn.addEventListener('click', async () => {
        const code = codeInput.value.trim();
        const pwd = pwdInput.value;
        if (!code) { errMsg.textContent = fa ? '⚠️ کد بازیابی رو وارد کن!' : '⚠️ Enter restore code!'; return; }
        if (!pwd) { errMsg.textContent = fa ? '⚠️ رمز رو وارد کن!' : '⚠️ Enter password!'; return; }
        confirmBtn.textContent = fa ? '⏳ در حال بازیابی...' : '⏳ Restoring...';
        confirmBtn.disabled = true;
        errMsg.textContent = '';
        try {
            const data = await decryptBackup(code, pwd);
            if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('invalid-backup-data');
            for (const key of ['foxBest', 'foxGames', 'foxEggs', 'foxTotalScore']) {
                if (data[key] !== null && data[key] !== undefined) {
                    const n = Number(data[key]);
                    if (!Number.isSafeInteger(n) || n < 0) throw new Error('invalid-wallet-field:' + key);
                }
            }
            if (data.purchasedSkins !== null && data.purchasedSkins !== undefined) {
                const skins = JSON.parse(data.purchasedSkins);
                if (!Array.isArray(skins) || skins.some(id => typeof id !== 'string')) throw new Error('invalid-skin-list');
            }
            const restoreTargetUserId = String(getUserId());
            // بکاپ‌های جدید این مقدار را دارند. در بکاپ‌های قدیمی،
            // فقط می‌توان از شناسه ذخیره‌شده یا حساب فعلی استفاده کرد.
            const restoredReferralOwnerId = String(
                data.foxReferralOwnerId || data.foxUserId || restoreTargetUserId
            );

            const restoreKeys = Object.keys(data).filter(k => !k.startsWith('_') && BACKUP_KEYS.includes(k));
            const integrityRollbackKeys = ['_foxWalletHmac', '_foxWalletCheck', '_foxRunChain',
                '_foxRunChainCount', '_foxIntegrityMigrationV2', '_foxIntegrityMigrationV3', '_foxIntegrityMigrationV3Pending', '_foxAcFlag'];
            const restoreBefore = Object.create(null);
            restoreKeys.concat(integrityRollbackKeys).forEach(k => {
                if (!Object.prototype.hasOwnProperty.call(restoreBefore, k)) restoreBefore[k] = localStorage.getItem(k);
            });
            try {
                restoreKeys.forEach(k => {
                    // A missing/null legacy wallet field must never erase the current value.
                    if (data[k] === null || data[k] === undefined) {
                        if (!['foxBest', 'foxGames', 'foxEggs', 'foxTotalScore', 'purchasedSkins', 'foxSkin'].includes(k)) {
                            localStorage.removeItem(k);
                        }
                    } else {
                        localStorage.setItem(k, data[k]);
                    }
                });
                await FOX_INTEGRITY.rebaseAfterTrustedRestore();
            } catch (restoreWriteError) {
                for (const k of Object.keys(restoreBefore)) {
                    try {
                        if (restoreBefore[k] === null || restoreBefore[k] === undefined) localStorage.removeItem(k);
                        else localStorage.setItem(k, restoreBefore[k]);
                    } catch (_) {}
                }
                throw restoreWriteError;
            }

            // کد دعوت قبلی را به حسابی که اکنون بکاپ را بازیابی کرده متصل کن.
            let ownersByUser = {};
            try {
                ownersByUser = JSON.parse(
                    localStorage.getItem('foxReferralOwnerIdByUser') || '{}'
                ) || {};
            } catch (e) {
                ownersByUser = {};
            }
            ownersByUser[restoreTargetUserId] = restoredReferralOwnerId;
            localStorage.setItem('foxReferralOwnerIdByUser', JSON.stringify(ownersByUser));
            localStorage.setItem('foxReferralOwnerId', restoredReferralOwnerId);
            localStorage.setItem('foxReferralOwnerAccountId', restoreTargetUserId);

            localStorage.setItem('foxRegistered', 'true');
            localStorage.setItem('foxRestoreDone', 'true');
            localStorage.setItem('foxRestoreFlowCompleted', 'true');
            localStorage.setItem('foxRestoreShown', 'true');
            errMsg.style.color = '#10b981';
            errMsg.textContent = fa ? '✅ بازیابی موفق! در حال بارگذاری...' : '✅ Restored! Reloading...';
            setTimeout(() => { location.reload(); }, 1200);
        } catch (e) {
            errMsg.style.color = '#f87171';
            errMsg.textContent = fa ? '❌ کد یا رمز اشتباهه!' : '❌ Wrong code or password!';
            confirmBtn.textContent = fa ? '✅ بازیابی اطلاعات' : '✅ Restore Data';
            confirmBtn.disabled = false;
        }
    });

    noBtn.addEventListener('click', () => {
        localStorage.setItem('foxRestoreSkipped', 'true');
        localStorage.setItem('foxRestoreFlowCompleted', 'true');
        localStorage.setItem('foxRestoreShown', 'true');
        popup.remove();
        setTimeout(() => {
            if (localStorage.getItem('foxRegistered') === 'true') {
                if (!playing) showChannelPopup();
            } else {
                showReferralPrompt();
            }
        }, 300);
    });
}

function injectRestoreMenuButton() {
    const panel = document.getElementById('menuPanel');
    if (!panel) return;
    if (document.getElementById('restoreMenuSection')) return;

    const fa = language === 'fa';
    const hasCode = !!getStoredRestorePassword();

    const section = document.createElement('div');
    section.className = 'menuItem';
    section.id = 'restoreMenuSection';
    section.style.cssText = 'background:rgba(59,130,246,0.08);border:1px solid rgba(59,130,246,0.25);border-radius:12px;padding:12px;margin:8px 0;';

    if (!hasCode) {
        section.innerHTML = `
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                <span style="font-size:20px;">🔐</span>
                <div style="flex:1;text-align:${fa ? 'right' : 'left'};">
                    <div style="font-size:13px;font-weight:bold;color:#fff;">${fa ? 'بکاپ و بازیابی' : 'Backup & Restore'}</div>
                    <div style="font-size:10px;color:#888;margin-top:2px;">${fa ? 'برای انتقال به گوشی جدید' : 'For new phone transfer'}</div>
                </div>
            </div>
            <button id="createRestoreBtn" style="width:100%;padding:10px;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:white;border:none;border-radius:8px;font-size:13px;font-weight:bold;cursor:pointer;">
                ✨ ${fa ? 'ساخت کد بازیابی' : 'Create Restore Code'}
            </button>
        `;
    } else {
        section.innerHTML = `
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                <span style="font-size:20px;">✅</span>
                <div style="flex:1;text-align:${fa ? 'right' : 'left'};">
                    <div style="font-size:13px;font-weight:bold;color:#10b981;">${fa ? 'بازیابی فعال است' : 'Restore Active'}</div>
                    <div style="font-size:10px;color:#888;margin-top:2px;">${fa ? 'کد تازه بساز و کپی کن' : 'Generate fresh & copy'}</div>
                </div>
            </div>
            <button id="copyRestoreBtn" style="width:100%;padding:10px;background:linear-gradient(135deg,#10b981,#059669);color:white;border:none;border-radius:8px;font-size:13px;font-weight:bold;cursor:pointer;">
                📋 ${fa ? 'ساخت کد تازه و کپی' : 'Generate Fresh & Copy'}
            </button>
        `;
    }

    const badge = panel.querySelector('.global-badge');
    if (badge) panel.insertBefore(section, badge);
    else panel.appendChild(section);

    if (!hasCode) {
        document.getElementById('createRestoreBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            createRestoreCode();
        });
    } else {
        document.getElementById('copyRestoreBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            copyCachedRestoreCode();
        });
    }
}

// ---- override برای جلوگیری از نمایش referral وقتی کاربر جدید است ----
(function() {
    setTimeout(() => {
        const restoreFlowFinished = localStorage.getItem('foxRestoreFlowCompleted') === 'true' ||
                                    localStorage.getItem('foxRestoreDone') === 'true' ||
                                    localStorage.getItem('foxRestoreSkipped') === 'true';
        const isNewUser = !hasExistingPlayerData() && !restoreFlowFinished;
        
        if (isNewUser) {
            setTimeout(() => {
                const refPrompt = document.getElementById('referralPrompt');
                if (refPrompt) refPrompt.remove();
                
                if (!document.getElementById('restorePopup')) {
                    showRestoreEntryPopup();
                }
            }, 200);
        }
    }, 250);
})();

// ---- هوک روی applyLanguage ----
const _originalApplyLanguageRestore = applyLanguage;
applyLanguage = function() {
    _originalApplyLanguageRestore.apply(this, arguments);
    const section = document.getElementById('restoreMenuSection');
    if (section) {
        section.remove();
        injectRestoreMenuButton();
    }
};

setTimeout(injectRestoreMenuButton, 500);
window.addEventListener('load', () => setTimeout(injectRestoreMenuButton, 300));


// ============================================================
// Country Selection Logic
// ============================================================

function showIsraelNotice() {
  // Remove previous notice if exists
  const old = document.getElementById('israelNoticeOverlay');
  if (old) old.remove();

  const fa = language === 'fa';

  const overlay = document.createElement('div');
  overlay.id = 'israelNoticeOverlay';
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 100020;
    display: flex; justify-content: center; align-items: center;
    background: rgba(0,0,0,0.92);
    backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
    padding: 20px;
    animation: fadeInUp 0.3s ease;
  `;

  overlay.innerHTML = `
    <div style="
      background: linear-gradient(135deg, #1a1a2e 0%, #2a1a3e 100%);
      padding: 36px 28px 28px;
      border-radius: 28px;
      max-width: 420px; width: 100%;
      border: 1px solid rgba(255,255,255,0.1);
      box-shadow: 0 24px 80px rgba(0,0,0,0.5);
      text-align: center;
      position: relative;
    ">
      <div style="font-size: 56px; margin-bottom: 16px; line-height: 1;">🌍</div>

      <h2 style="
        color: white; font-size: 20px; font-weight: bold;
        margin-bottom: 16px; line-height: 1.4;
      ">
        ${fa
          ? 'با احترام اطلاع‌رسانی می‌شود'
          : 'Respectful Notice'}
      </h2>

      <p style="
        color: #ddd; font-size: 15px; line-height: 1.8;
        margin-bottom: 10px;
      ">
        ${fa
          ? 'این بازی خدماتی به کشور اسرائیل ارائه نمی‌دهد.'
          : 'This game does not provide services to the State of Israel.'}
      </p>

      <p style="
        color: #aaa; font-size: 14px; line-height: 1.7;
        margin-bottom: 28px;
      ">
        ${fa
          ? 'از درک و همراهی شما سپاسگزاریم.'
          : 'Thank you for your understanding.'}
      </p>

      <button id="israelNoticeBackBtn" style="
        width: 100%; padding: 15px;
        background: linear-gradient(135deg, #f97316, #ea580c);
        color: white; border: none; border-radius: 14px;
        font-size: 16px; font-weight: bold; cursor: pointer;
        box-shadow: 0 6px 20px rgba(249,115,22,0.35);
        transition: transform 0.15s ease;
      ">
        ${fa ? 'بازگشت به انتخاب کشور' : 'Back to Country Selection'}
      </button>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById('israelNoticeBackBtn').addEventListener('click', () => {
    overlay.remove();
    // Ensure country selector is visible again
    showCountrySelector(true);
  });
}

function renderCountryGrid(filter = '') {
  const grid = document.getElementById('countryGrid');
  if (!grid) return;
  const fa = language === 'fa';
  const q = filter.trim().toLowerCase();
  grid.innerHTML = '';
  const list = COUNTRIES.filter(c => {
    if (!q) return true;
    return c.en.toLowerCase().includes(q) || c.fa.includes(q) || c.c.toLowerCase().includes(q);
  });
  list.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dir = fa ? 'rtl' : 'ltr';
    btn.setAttribute('aria-label', `${fa ? c.fa : c.en}`);
    btn.style.cssText = `display:flex;align-items:center;gap:10px;min-width:0;padding:11px 12px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);border-radius:12px;color:white;cursor:pointer;text-align:${fa ? 'right' : 'left'};font-size:13px;transition:background .15s,border-color .15s,transform .15s;`;
    btn.innerHTML = `<span aria-hidden="true" style="font-size:22px;flex:0 0 auto;">${getFlagEmoji(c.c)}</span><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${fa ? c.fa : c.en}</span>`;
    btn.onclick = () => {
      // Block Israel – show dedicated notice page
      if (c.c === "IL") {
        showIsraelNotice();
        return;
      }

      setSelectedCountry(c.c);
      closeCountrySelector();
      // continue normal flow
      if (localStorage.getItem("foxRegistered") === "true") {
        if (!playing) showChannelPopup();
      } else {
        showReferralPrompt();
      }
    };
    btn.onmouseover = () => btn.style.background = 'rgba(249,115,22,0.25)';
    btn.onmouseout = () => btn.style.background = 'rgba(255,255,255,0.07)';
    grid.appendChild(btn);
  });
}

function showCountrySelector(force = false) {
  if (!force && getSelectedCountry()) return;
  const overlay = document.getElementById('countrySelectOverlay');
  if (!overlay) return;
  const fa = language === 'fa';
  document.getElementById('countrySelectTitle').textContent = fa ? 'کشور خود را انتخاب کنید' : 'Select Your Country';
  document.getElementById('countrySelectSub').textContent = fa ? 'فصل‌ها بر اساس کشور شما تنظیم می‌شوند' : 'Seasons will be set according to your country';
  document.getElementById('countrySearch').placeholder = fa ? 'جستجوی کشور...' : 'Search country...';
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  overlay.style.direction = fa ? 'rtl' : 'ltr';
  const panel = overlay.firstElementChild;
  if (panel) { panel.style.width = 'min(100%, 680px)'; panel.style.maxHeight = 'calc(100dvh - 40px)'; panel.style.display = 'flex'; panel.style.flexDirection = 'column'; }
  renderCountryGrid();
  const search = document.getElementById('countrySearch');
  search.value = '';
  search.oninput = () => renderCountryGrid(search.value);
  setTimeout(() => search.focus(), 300);
}

function closeCountrySelector() {
  const overlay = document.getElementById('countrySelectOverlay');
  if (overlay) overlay.style.display = 'none';
}

function injectCountryMenuItem() {
  const panel = document.getElementById('menuPanel');
  if (!panel || document.getElementById('countryMenuSection')) return;
  const heading = document.getElementById('settingsHeading');
  if (heading) heading.textContent = language === 'fa' ? '⚙️ تنظیمات' : '⚙️ Settings';
  const fa = language === 'fa';
  const code = getSelectedCountry();
  const name = code ? getCountryName(code) : (fa ? 'انتخاب نشده' : 'Not set');
  const flag = code ? getFlagEmoji(code) : '🌍';
  const section = document.createElement('div');
  section.className = 'menuItem';
  section.id = 'countryMenuSection';
  section.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div style="font-size:13px;color:#aaa;margin-bottom:2px;">${fa ? 'کشور' : 'Country'}</div>
        <div style="font-size:15px;font-weight:bold;">${flag} ${name}</div>
      </div>
      <button id="changeCountryBtn" style="padding:8px 12px;font-size:13px;background:rgba(255,255,255,0.1);box-shadow:none;border-radius:8px;">${fa ? 'تغییر' : 'Change'}</button>
    </div>
  `;
  const firstItem = panel.querySelector('.menuItem');
  if (firstItem) panel.insertBefore(section, firstItem);
  else panel.appendChild(section);
  document.getElementById('changeCountryBtn').onclick = (e) => {
    e.stopPropagation();
    menuPanel.style.display = 'none';
    nftButton.style.display = 'flex';
    showCountrySelector(true);
  };
}

// Override initial flow to force country first
(function forceCountryFirst() {
  setTimeout(() => {
    if (!getSelectedCountry()) {
      // hide other overlays so country selection is the only thing
      const ref = document.getElementById('referralPrompt');
      if (ref) ref.remove();
      const ch = document.getElementById('channelPopup');
      if (ch) ch.style.display = 'none';
      const noNet = document.getElementById('noInternetOverlay');
      if (noNet) noNet.style.display = 'none';
      showCountrySelector(true);
    } else {
      injectCountryMenuItem();
    }
  }, 450);
})();

// Hook applyLanguage to update country menu
const _origApplyLang = applyLanguage;
applyLanguage = function() {
  _origApplyLang.apply(this, arguments);
  const heading = document.getElementById('settingsHeading');
  if (heading) heading.textContent = language === 'fa' ? '⚙️ تنظیمات' : '⚙️ Settings';
  if (gameOver) gameOver.dataset.tapLabel = language === 'fa' ? 'برای بازی دوباره صفحه را لمس کن' : 'Tap anywhere to play again';
  const sec = document.getElementById('countryMenuSection');
  if (sec) { sec.remove(); injectCountryMenuItem(); }
};

console.log('✅ Restore system loaded with proper Salt handling');


(function(){
  const fa = () => (window.language || localStorage.getItem('foxLanguage') || 'en') === 'fa';
  // Rebuild NFT information as a compact editorial guide, preserving the existing facts and channel destination.
  const originalUpdateNftUI = window.updateNftUI;
  window.updateNftUI = function(){
    if (typeof originalUpdateNftUI === 'function') originalUpdateNftUI();
    const title = document.getElementById('nftTitle');
    const content = document.getElementById('nftContent');
    const channelText = document.getElementById('nftChannelText');
    const link = document.getElementById('nftChannelLink');
    if (!content) return;
    const isFa = fa();
    if (title) title.textContent = isFa ? 'کلکسیون افتخارات Fox Eggs' : 'Fox Eggs Achievement Collection';
    if (channelText) channelText.textContent = isFa ? 'مشاهده اطلاعیه‌ها و شرایط دریافت' : 'View announcements & eligibility';
    content.innerHTML = isFa ? `
      <p class="nft-intro">🎖️ در Fox Eggs، بازیکنان واجد شرایط می‌توانند NFT یادبودِ دستاوردهای خود را دریافت کنند؛ یادگاری دیجیتال از مسیر بازی شما.</p>
      <p class="nft-question">💎 NFT چیست؟</p><p>یک دارایی دیجیتال یکتا که می‌تواند نشان‌دهنده یک دستاورد مشخص در بازی باشد.</p>
      <p class="nft-question">🏆 چطور دریافت می‌شود و چه زمانی؟</p><p>شرایط، افراد واجد شرایط و تاریخ/زمان شروع دریافت NFT در اطلاعیه‌های رسمی بازی اعلام می‌شود. برای فهمیدن اینکه زمان دریافت رسیده یا نه، مرتباً بخش «اخبار» داخل بازی را بررسی کنید؛ اطلاعیه‌های تکمیلی و یادآوری‌ها در کانال تلگرام Fox Eggs هم منتشر می‌شوند. تا پیش از اعلام رسمی، تاریخ مشخصی را قطعی در نظر نگیرید.</p>
      <p class="nft-question">🎁 دریافت آن هزینه دارد؟</p><p>خیر. طبق توضیحات فعلی بازی، دریافت NFT رایگان است و خرید درون‌بازی برای آن لازم نیست.</p>
      <p class="nft-question">👑 ارزش و جایگاه این NFTها چیست؟</p><p>هر NFT بخشی از داستان موفقیت شما در Fox Eggs را به تصویر می‌کشد؛ کلکسیونی دیجیتال از لحظات و دستاوردهایی که در مسیر بازی به دست آورده‌اید.</p>
    ` : `
      <p class="nft-intro">🎖️ Eligible Fox Eggs players may receive commemorative NFTs for their achievements — a digital keepsake of their journey.</p>
      <p class="nft-question">💎 What is an NFT?</p><p>A unique digital asset that can represent a specific in-game achievement.</p>
      <p class="nft-question">🏆 How and when can I receive one?</p><p>Eligibility, requirements, and the exact start date/time are announced in official game updates. Check the in-game News section regularly to see whether NFT distribution has started; additional announcements and reminders are also posted on the Fox Eggs Telegram channel. Do not treat any date as confirmed until it is officially announced.</p>
      <p class="nft-question">🎁 Is there a fee?</p><p>No. According to the current game information, NFT distribution is free and does not require an in-game purchase.</p>
      <p class="nft-question">👑 What makes these NFTs special?</p><p>Each NFT captures a part of your success story in Fox Eggs — a digital collection of the moments and achievements you earn along your journey.</p>
    `;
    if (link) link.href = (typeof getChannelUrl === 'function') ? getChannelUrl() : 'https://t.me/foxeggs_farsi';
    content.style.direction = isFa ? 'rtl' : 'ltr';
    content.style.textAlign = isFa ? 'right' : 'left';
    const box = document.querySelector('#nftModal>div');
    if (box) box.style.direction = isFa ? 'rtl' : 'ltr';
  };
  // Make sure updated content is present even when the language is changed after startup.
  if (typeof window.updateNftUI === 'function') window.updateNftUI();
})();


// Welcome splash: keep it visible for exactly five seconds, then reveal the game.
(function(){
  window.__foxWelcomeDone = false;
  window.__foxPendingSeasonAnnounce = null;
  const splash=document.getElementById('welcomeScreen');
  if(!splash) {
    document.body.classList.remove('welcome-active');
    window.__foxWelcomeDone = true;
    // No splash — announce on next tick once game systems are ready.
    window.setTimeout(function(){
      if (typeof flushPendingSeasonAnnouncement === 'function') flushPendingSeasonAnnouncement();
    }, 80);
    return;
  }
  // Keep every game layer hidden during the full five-second welcome period.
  const finishWelcome=()=>{
    splash.classList.add('is-leaving');
    window.setTimeout(()=>{
      try { splash.remove(); } catch(e) {}
      document.body.classList.remove('welcome-active');
      // Exact moment the progress bar ends and the main home screen appears:
      // show the season/event banner once per year (if not already shown).
      if (typeof flushPendingSeasonAnnouncement === 'function') {
        flushPendingSeasonAnnouncement();
      } else {
        window.__foxWelcomeDone = true;
      }
    },560);
  };
  // Start the five-second clock immediately; fixed image dimensions prevent logo layout flash.
  window.setTimeout(finishWelcome,5000);
})();

// Telegram channel power-up/popup removed from the game flow.
window.showChannelPopup=function(){
  const popup=document.getElementById('channelPopup');
  if(popup) popup.style.display='none';
};
window.addEventListener('DOMContentLoaded',()=>{
  const popup=document.getElementById('channelPopup');
  if(popup) popup.remove();
});


(function(){
  let syncTimer=0;
  function syncOrientation(){
    if(typeof resize==='function') resize();
    if(typeof W!=='undefined' && typeof H!=='undefined'){
      document.documentElement.style.setProperty('--fox-viewport-width',W+'px');
      document.documentElement.style.setProperty('--fox-viewport-height',H+'px');
    }
    // When the game is on a menu, re-seat the fox on the newly-sized ground.
    if(typeof playing!=='undefined' && !playing &&
       typeof resetFox==='function' && typeof drawBackground==='function' &&
       typeof drawFox==='function' && typeof fox!=='undefined'){
      resetFox();
      drawBackground();
      drawFox(fox.x,fox.y,fox.w,fox.h,fox.vy,fox.grounded,fox.animation,currentSkinId,false);
    }
  }
  function scheduleSync(){
    clearTimeout(syncTimer);
    syncTimer=setTimeout(syncOrientation,180);
  }
  window.addEventListener('orientationchange',scheduleSync,{passive:true});
  window.addEventListener('resize',scheduleSync,{passive:true});
  if(window.visualViewport) window.visualViewport.addEventListener('resize',scheduleSync,{passive:true});
  window.addEventListener('pageshow',scheduleSync,{passive:true});
  scheduleSync();
})();


(function () {
  const gameOver = document.getElementById('gameOver');
  const hud = document.getElementById('ui');
  if (!gameOver || !hud) return;

  function syncGameOverHud() {
    const isGameOver = getComputedStyle(gameOver).display !== 'none';
    hud.style.display = isGameOver ? 'none' : 'flex';
  }

  new MutationObserver(syncGameOverHud).observe(gameOver, {
    attributes: true,
    attributeFilter: ['style', 'class']
  });
  syncGameOverHud();

  // Recalculate the game surface after browser/window orientation changes.
  let resizeFrame = 0;
  function syncViewport() {
    if (resizeFrame) cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(function () {
      if (typeof resize === 'function') resize();
    });
  }
  window.addEventListener('resize', syncViewport, { passive: true });
  window.addEventListener('orientationchange', syncViewport, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewport, { passive: true });
  }
})();


(function () {
  if (window.__foxLanguageHotfixV3) return;
  window.__foxLanguageHotfixV3 = true;

  function safe(fn) { try { if (typeof fn === 'function') fn(); } catch (e) { console.warn('Fox Eggs language refresh:', e); } }
  function setText(id, fa, en) { const el = document.getElementById(id); if (el) el.textContent = language === 'fa' ? fa : en; }
  function setPlaceholder(id, fa, en) { const el = document.getElementById(id); if (el) el.placeholder = language === 'fa' ? fa : en; }

  function refreshAll() {
    const fa = language === 'fa';
    document.documentElement.lang = fa ? 'fa' : 'en';
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-fa', fa);
    document.body.classList.toggle('lang-en', !fa);

    // Run the game's own translations, but never let one failing panel block the others.
    safe(() => applyLanguage());
    [updateSoundButtons, updateUI, updateThemeUI, renderSkinShop, updateChannelPopup,
     updateNftUI, updateMpModalLanguage, renderNews, updateNewsUnread,
     injectCountryMenuItem].forEach(safe);

    // Explicitly refresh core labels as a fallback if a legacy translation routine fails midway.
    setText('gameTitle', 'Fox Eggs', 'Fox Eggs');
    setText('languageTitle', 'زبان', 'Language');
    setText('soundTitle', 'صدا', 'Sound');
    setText('themeMenuTitle', '🎨 تم', '🎨 Theme');
    setText('gamesLabel', 'تعداد بازی‌ها', 'Games Played');
    setText('bestLabel', 'رکورد', 'Best Score');
    setText('eggsLabel', 'کل تخم‌های جمع‌شده', 'Total Eggs');
    setText('walletScoreLabel', 'امتیاز کل', 'Total Score');
    setText('referralCodeLabel', 'کد دعوت من', 'My Invite Code');
    setText('referralCountLabel', 'زیرمجموعه‌ها', 'Referrals');
    setText('skinShopTitle', '🎨 پوست روباه', '🎨 Fox Skins');
    setText('startText', 'تخم‌ها را جمع کن و رکورد بزن!', 'Collect eggs and beat your record!');
    setText('multiplayerBtn', '🌐 بازی دو نفره', '🌐 Two Player');
    setText('controlText', 'لمس صفحه یا Space برای پرش', 'Tap screen or Space to jump');
    setText('gameOverTitle', 'باختی!', 'Game Over!');
    setText('finalScoreLabel', 'امتیاز:', 'Score:');
    setText('gameCountLabel', 'تعداد بازی‌ها:', 'Games:');
    setText('totalEggLabel', 'کل تخم‌ها:', 'Total Eggs:');
    setText('startThemeLabel', 'تغییر تم', 'Change Theme');
    setText('changeThemeLabel', 'تغییر تم', 'Change Theme');
    setText('themeSelectorSub', 'سبک ماجراجویی خود را انتخاب کنید', 'Choose your adventure style');
    setText('applyThemeText', 'اعمال تم', 'Apply Theme');
    setText('mpModalTitle', 'بازی دو نفره 🦊🦊', 'Two Player 🦊🦊');
    setText('mpOnlineLabel', '🌐 آنلاین (نیاز به اینترنت)', '🌐 Online (Internet required)');
    setText('mpHostBtn', 'ساخت اتاق', 'Create Room');
    setText('mpJoinBtn', 'اتصال', 'Join');
    setText('newsMeta', 'آخرین اطلاعیه‌ها و به‌روزرسانی‌های Fox Eggs', 'Latest Fox Eggs announcements and updates');
    setPlaceholder('countrySearch', 'جستجوی کشور...', 'Search country...');

    // Rebuild language-generated lists and settings while preserving search text.
    const countrySearch = document.getElementById('countrySearch');
    if (typeof renderCountryGrid === 'function') safe(() => renderCountryGrid(countrySearch ? countrySearch.value : ''));
    const countryOverlay = document.getElementById('countrySelectOverlay');
    if (countryOverlay && countryOverlay.style.display === 'flex') {
      setText('countrySelectTitle', 'کشور خود را انتخاب کنید', 'Select Your Country');
      setText('countrySelectSub', 'فصل‌ها بر اساس کشور شما تنظیم می‌شوند', 'Seasons will be set according to your country');
    }

    // Rebuild custom notices/dialogs that were already open when language changed.
    const israelNotice = document.getElementById('israelNoticeOverlay');
    if (israelNotice && typeof showIsraelNotice === 'function') safe(() => showIsraelNotice());
    const restoreSection = document.getElementById('restoreMenuSection');
    if (restoreSection) { restoreSection.remove(); safe(() => injectRestoreMenuButton()); }
    const countrySection = document.getElementById('countryMenuSection');
    if (countrySection) { countrySection.remove(); safe(() => injectCountryMenuItem()); }

    // Correct direction on every visible game surface, including dynamically-created dialogs.
    document.querySelectorAll('body *').forEach(el => {
      if (el.id === 'gameCanvas') return;
      if (el.matches('.modal,.modal-overlay,.popup,.popup-overlay,[role="dialog"],#themeSelectorOverlay,#newsPanel,#nftModal,#mpModal,#channelPopup,#countrySelectOverlay,#referralPrompt,#noInternetOverlay,.fx-dialog-backdrop')) {
        el.setAttribute('dir', fa ? 'rtl' : 'ltr');
        el.classList.toggle('lang-fa', fa);
        el.classList.toggle('lang-en', !fa);
      }
    });
    document.dispatchEvent(new CustomEvent('foxeggs:languagechange', { detail: { language: fa ? 'fa' : 'en' } }));
  }

  // Replace the actual global binding used by the language buttons (not only a wrapper on window).
  const setLanguageNow = function (lang) {
    language = lang === 'fa' ? 'fa' : 'en';
    try { localStorage.setItem('foxLanguage', language); } catch (e) {}
    refreshAll();
    if (typeof menuPanel !== 'undefined' && menuPanel) menuPanel.style.display = 'none';
    if (typeof nftButton !== 'undefined' && nftButton) nftButton.style.display = 'flex';
  };
  window.setLanguage = setLanguageNow;
  try { setLanguage = setLanguageNow; } catch (e) {}
  window.refreshFoxEggsLanguage = refreshAll;
})();


(function () {
  if (window.__foxEggsSmartBackInstalled) return;
  window.__foxEggsSmartBackInstalled = true;

  const BACK_STATE_KEY = '__foxEggsBackGuard';
  let handling = false;

  // Only actual dismissible surfaces are registered here. Do not infer a
  // modal from arbitrary fixed/full-screen game elements (Game Over, welcome,
  // canvas and HUD can all occupy most or all of the viewport).
  const LAYER_SELECTOR = [
    '#themeSelectorOverlay', '#nftModal', '#mpModal', '#newsPanel',
    '#countrySelectOverlay', '#referralPrompt', '#restorePopup',
    '#restorePasswordPopup', '#restoreWarningPopup', '#restoreCodeResultPopup',
    '#noInternetOverlay', '#channelPopup', '#menuPanel', '#israelNoticeOverlay',
    '.fx-dialog-backdrop', '.modal-overlay', '.popup-overlay',
    '[data-back-layer]', '[role="dialog"][aria-modal="true"]'
  ].join(',');

  function armBackGuard() {
    try {
      history.pushState({ [BACK_STATE_KEY]: true }, '', location.href);
    } catch (e) {}
  }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.display === 'none' || s.visibility === 'hidden' ||
          s.visibility === 'collapse' || Number(s.opacity || 1) <= 0.01) return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && r.bottom > 0 && r.right > 0 &&
      r.top < innerHeight && r.left < innerWidth;
  }

  function zIndexOf(el) {
    const z = parseInt(getComputedStyle(el).zIndex, 10);
    return Number.isFinite(z) ? z : 0;
  }

  function depthOf(el) {
    let d = 0;
    for (let n = el; n; n = n.parentElement) d++;
    return d;
  }

  function getOpenLayers() {
    const candidates = Array.from(document.querySelectorAll(LAYER_SELECTOR))
      .filter(isVisible);

    // Prefer the highest visible layer. When two candidates are nested, keep
    // the outer registered backdrop so the whole dialog closes in one press.
    candidates.sort((a, b) => zIndexOf(b) - zIndexOf(a) || depthOf(b) - depthOf(a));
    return candidates.filter((el, i) =>
      !candidates.some((other, j) => j !== i && el.contains(other) &&
        zIndexOf(other) >= zIndexOf(el))
    );
  }

  function hideLayer(el) {
    if (!el) return;
    el.style.setProperty('display', 'none', 'important');
    el.setAttribute('aria-hidden', 'true');
    el.classList.remove('open', 'active', 'show', 'visible');
  }

  function closeKnownLayer(el) {
    const id = el && el.id;
    const handlers = {
      themeSelectorOverlay: () => typeof closeThemeSelectorFn === 'function' ? closeThemeSelectorFn() : hideLayer(el),
      nftModal: () => typeof closeNftModalFn === 'function' ? closeNftModalFn() : hideLayer(el),
      mpModal: () => typeof closeMpModalFn === 'function' ? closeMpModalFn() : hideLayer(el),
      newsPanel: () => typeof closeNewsPanel === 'function' ? closeNewsPanel() : hideLayer(el),
      countrySelectOverlay: () => typeof closeCountrySelector === 'function' ? closeCountrySelector() : hideLayer(el),
      menuPanel: () => typeof closeMenuPanel === 'function' ? closeMenuPanel() : hideLayer(el),
      channelPopup: () => typeof closeChannelPopup === 'function' ? closeChannelPopup() : hideLayer(el),
      noInternetOverlay: () => hideLayer(el),
      referralPrompt: () => hideLayer(el),
      restorePopup: () => hideLayer(el),
      restorePasswordPopup: () => hideLayer(el),
      restoreWarningPopup: () => hideLayer(el),
      restoreCodeResultPopup: () => hideLayer(el),
      israelNoticeOverlay: () => hideLayer(el)
    };

    if (handlers[id]) {
      handlers[id]();
      return;
    }

    // Dynamic multiplayer/input dialogs are wrapped in this backdrop.
    const backdrop = el.matches('.fx-dialog-backdrop,.modal-overlay,.popup-overlay,[data-back-layer]')
      ? el
      : el.closest('.fx-dialog-backdrop,.modal-overlay,.popup-overlay,[data-back-layer]');
    const closeButton = (backdrop || el).querySelector(
      'button[id*="close" i], button[aria-label*="close" i], button[aria-label*="بستن" i], button[title*="close" i], .close, .btn-close, .fx-dialog-close'
    );
    if (closeButton) closeButton.click();
    if (isVisible(backdrop || el)) hideLayer(backdrop || el);
  }

  function closeOneLayer() {
    if (handling) return true;
    handling = true;
    try {
      const layers = getOpenLayers();
      if (!layers.length) return false;
      closeKnownLayer(layers[0]);
      return true;
    } catch (e) {
      return false;
    } finally {
      handling = false;
    }
  }

  // Native Android calls this function. true means exactly one layer consumed
  // Back; false means no dismissible layer exists and Android may exit.
  window.foxEggsHandleBack = function () {
    return closeOneLayer();
  };

  function handleBrowserBack() {
    if (closeOneLayer()) {
      armBackGuard();
      return;
    }
    // In a normal browser there is no application-exit action. Keep the game
    // page in place; importantly, never navigate Game Over to the start screen.
    armBackGuard();
  }

  window.addEventListener('popstate', handleBrowserBack);
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'BrowserBack' ||
        (e.altKey && e.key === 'ArrowLeft')) {
      if (closeOneLayer()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        armBackGuard();
      }
    }
  }, true);

  try {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.BackButton) tg.BackButton.onClick(handleBrowserBack);
  } catch (e) {}

  armBackGuard();
})();


(function(){
  function syncDockLabels(){
    const fa = (window.language || localStorage.getItem('foxLanguage') || 'en') === 'fa';
    document.querySelectorAll('#bottomDock .dock-label').forEach(el=>{
      el.textContent = fa ? (el.dataset.fa || el.textContent) : (el.dataset.en || el.textContent);
    });
  }
  document.addEventListener('foxeggs:languagechange', syncDockLabels);
  window.addEventListener('DOMContentLoaded', syncDockLabels);
  setTimeout(syncDockLabels, 400);
  // Hook language switch if available
  const prev = window.setLanguage;
  if (typeof prev === 'function') {
    window.setLanguage = function(lang){
      prev(lang);
      setTimeout(syncDockLabels, 30);
    };
  }
})();


/* ===== Automatic country language + seasonal events ===== */
(()=>{
 'use strict';
 const countryLanguage={IR:'fa',AF:'fa',DE:'de',AT:'de',CH:'de',CN:'zh',TW:'zh',HK:'zh',IN:'hi',FR:'fr',BE:'fr',MA:'ar',SA:'ar',AE:'ar',EG:'ar',IQ:'ar',JO:'ar',LB:'ar',DZ:'ar',TN:'ar',QA:'ar',KW:'ar',OM:'ar',BH:'ar',YE:'ar',PS:'ar'};
 const langNames={fa:'فارسی',en:'English',de:'Deutsch',zh:'中文',hi:'हिन्दी',fr:'Français',ar:'العربية'};
 const dict={
  fa:{settings:'تنظیمات',rewards:'جوایز',news:'اخبار',duo:'دو نفره',events:'رویدادهای کشور',choose:'سه رویداد ویژه کشور شما',close:'بستن',themes:'۱۶ تم ویژه'},
  en:{settings:'Settings',rewards:'Rewards',news:'News',duo:'Duo',events:'Country Events',choose:'Three special events for your country',close:'Close',themes:'16 themed worlds'},
  de:{settings:'Einstellungen',rewards:'Belohnungen',news:'Nachrichten',duo:'Duo',events:'Landes-Events',choose:'Drei besondere Events für dein Land',close:'Schließen',themes:'16 Themenwelten'},
  zh:{settings:'设置',rewards:'奖励',news:'新闻',duo:'双人',events:'国家活动',choose:'为你的国家准备的三个特别活动',close:'关闭',themes:'16种主题世界'},
  hi:{settings:'सेटिंग्स',rewards:'इनाम',news:'समाचार',duo:'दो खिलाड़ी',events:'देश के इवेंट',choose:'आपके देश के लिए तीन विशेष इवेंट',close:'बंद करें',themes:'16 थीम वाली दुनिया'},
  fr:{settings:'Paramètres',rewards:'Récompenses',news:'Actualités',duo:'Duo',events:'Événements du pays',choose:'Trois événements spéciaux pour votre pays',close:'Fermer',themes:'16 univers thématiques'},
  ar:{settings:'الإعدادات',rewards:'المكافآت',news:'الأخبار',duo:'لاعبان',events:'فعاليات الدولة',choose:'ثلاث فعاليات مميزة لبلدك',close:'إغلاق',themes:'١٦ عالماً بطابع مختلف'}
 };
 const themeNames=['Classic','City','Beach','Forest','Space','Night','Volcano','Ocean','Desert','Magic','Toon','Cyberpunk','Mono','Sepia','Aurora','Synthwave'];
 const themeEmojis=['🌷','🏙️','🏖️','🌲','🚀','🌙','🌋','🌊','🏜️','✨','🎨','💜','⚫','📜','🌌','🌆'];
 const eventBases=[
  {id:'heritage',emoji:'🏛️',en:'Heritage Festival',fa:'جشن میراث',de:'Kulturfest',zh:'文化庆典',hi:'विरासत उत्सव',fr:'Fête du patrimoine',ar:'مهرجان التراث',desc:'Landmarks, folklore and local stories',colors:['#9b5b2e','#e7a84c'],glow:'#ffd08a'},
  {id:'wild',emoji:'🌿',en:'Wild Nature Expedition',fa:'ماجراجویی طبیعت',de:'Natur-Expedition',zh:'自然探险',hi:'प्रकृति अभियान',fr:'Expédition nature',ar:'مغامرة الطبيعة',desc:'Rare habitats, forests and wildlife',colors:['#145b4a','#65b56a'],glow:'#a8ffad'},
  {id:'future',emoji:'🌠',en:'Future Lights Carnival',fa:'کارناوال نورهای آینده',de:'Lichter der Zukunft',zh:'未来灯光嘉年华',hi:'भविष्य रोशनी कार्निवल',fr:'Carnaval des lumières',ar:'كرنفال أضواء المستقبل',desc:'Neon skies, inventions and celebration',colors:['#30206e','#d63c9b'],glow:'#ff91e8'}
 ];
 const themeDescriptions=[
  'A bright, welcoming world with playful seasonal details','A dense city skyline with moving light trails','A sunlit coast with shimmering water and shells','A layered woodland with fireflies and deep foliage','A starfield journey with distant planets and satellites','A quiet midnight scene with glowing constellations','A dramatic volcanic landscape with ember-like accents','A deep marine world with currents and coral silhouettes','Warm dunes, sandstone forms and drifting golden dust','An enchanted realm with runes and floating sparkles','A bold illustrated world with graphic shapes','A futuristic neon district with luminous geometry','A minimal high-contrast world with clean silhouettes','A nostalgic paper-toned world with soft grain','A polar sky with flowing aurora ribbons','A retro-futuristic sunset with grid horizons'
 ];
 const palettes=[['#6d4aff','#ff8eb8'],['#126b8a','#55d6be'],['#e06b38','#f5c45e'],['#155e75','#a7f3d0'],['#3b2b85','#4cc9f0'],['#182848','#4b6cb7'],['#7f1d1d','#fb923c'],['#075985','#22d3ee'],['#92400e','#facc15'],['#5b21b6','#c084fc'],['#be185d','#fb7185'],['#312e81','#22d3ee'],['#30343b','#9ca3af'],['#704214','#d6b98c'],['#164e63','#a5f3fc'],['#581c87','#fb7185']];
 const local=(obj,lang)=>obj[lang]||obj.en;
 const getCountry=()=>{try{return localStorage.getItem('foxCountry')||'US'}catch(_){return'US'}};
 const getLang=code=>countryLanguage[code]||'en';
 function applyCountryLanguage(code){const lang=getLang(code);try{localStorage.setItem('foxLanguage',lang)}catch(_){};window.language=lang;try{language=lang}catch(_){};document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'||lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('#bottomDock .dock-label').forEach(el=>{const key=el.dataset.key;if(key&&dict[lang][key])el.textContent=dict[lang][key]});
  const labels=[['menu','settings'],['nft','rewards'],['news','news'],['duo','duo']];labels.forEach(([action,key])=>{const el=document.querySelector(`#bottomDock [data-action="${action}"] .dock-label`);if(el)el.textContent=dict[lang][key]});
  document.querySelectorAll('#bottomDock .dock-action').forEach(el=>{const key=el.dataset.action==='menu'?'settings':el.dataset.action==='nft'?'rewards':el.dataset.action;el.setAttribute('aria-label',dict[lang][key]||key)});
  document.dispatchEvent(new CustomEvent('foxeggs:languagechange',{detail:{language:lang}}));
 }
 // Make all supported countries use the language assigned to their country; unsupported countries fall back to English.
 const originalSetCountry=window.setSelectedCountry;
 if(typeof originalSetCountry==='function')window.setSelectedCountry=function(code){const result=originalSetCountry.apply(this,arguments);applyCountryLanguage(code);return result};
 const selected=getCountry();applyCountryLanguage(selected);
 // Three distinct country editions. Country-specific seed changes each event's palette/atmosphere while retaining its own identity.
 function makeEvents(code){let seed=0;for(const ch of code)seed=(seed*31+ch.charCodeAt(0))>>>0;return eventBases.map((base,index)=>{const shift=(seed+index*5)%16;return {...base,code,edition:`${code}-${base.id}`,accent:palettes[shift],themes:themeNames.map((name,i)=>({id:name.toLowerCase(),name,emoji:themeEmojis[i],description:themeDescriptions[(i+shift)%16],palette:palettes[(i+shift)%16]}))}})}
 window.FoxEggsCountryEvents={get country(){return getCountry()},get language(){return getLang(getCountry())},get events(){return makeEvents(getCountry())},getThemes(eventId){return (makeEvents(getCountry()).find(e=>e.id===eventId)||makeEvents(getCountry())[0]).themes}};
 function mountEventsUI(){if(document.getElementById('seasonEventsLauncher'))return;
  const lang=getLang(getCountry()),t=dict[lang];const launcher=document.createElement('button');launcher.id='seasonEventsLauncher';launcher.type='button';launcher.textContent=`🌍 ${t.events}`;launcher.addEventListener('click',openEvents);document.body.appendChild(launcher);
  const overlay=document.createElement('div');overlay.id='seasonEventsOverlay';overlay.innerHTML=`<section id="seasonEventsPanel" role="dialog" aria-modal="true" aria-labelledby="seasonEventsTitle"><button class="event-close" type="button">${t.close} ✕</button><h2 id="seasonEventsTitle">${t.events}</h2><p class="event-sub">${t.choose} · ${getCountry()}</p><div class="event-cards"></div><p class="event-sub" style="margin:16px 0 0">${t.themes}</p><div class="event-theme-list"></div></section>`;document.body.appendChild(overlay);
  overlay.querySelector('.event-close').addEventListener('click',()=>overlay.style.display='none');overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.style.display='none'});
  function openEvents(){const events=makeEvents(getCountry());overlay.querySelector('.event-cards').innerHTML='';overlay.querySelector('.event-theme-list').innerHTML='';events.forEach(ev=>{const card=document.createElement('button');card.className='event-card';card.style.setProperty('--event-a',ev.accent[0]);card.style.setProperty('--event-b',ev.accent[1]);card.style.setProperty('--event-glow',ev.glow);card.innerHTML=`<span class="event-emoji">${ev.emoji}</span><strong>${local(ev, getLang(getCountry()))}</strong><small>${ev.desc}</small>`;card.addEventListener('click',()=>{overlay.querySelectorAll('.event-card').forEach(x=>x.style.outline='none');card.style.outline='2px solid white';const list=overlay.querySelector('.event-theme-list');list.innerHTML='';ev.themes.forEach(theme=>{const chip=document.createElement('button');chip.className='event-theme-chip';chip.type='button';chip.textContent=`${theme.emoji} ${theme.name}`;chip.title=theme.description;chip.addEventListener('click',()=>{try{localStorage.setItem('foxTheme',theme.id)}catch(_){};if(typeof window.setTheme==='function')window.setTheme(theme.id);else document.documentElement.dataset.eventTheme=theme.id;list.querySelectorAll('.event-theme-chip').forEach(x=>x.style.background='');chip.style.background='linear-gradient(90deg,#6848bd,#168a9a)'});list.appendChild(chip)})});overlay.querySelector('.event-cards').appendChild(card)});overlay.style.display='flex'}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountEventsUI,{once:true});else mountEventsUI();
 // Keep country language and event content synchronized if country changes from another UI entry point.
 window.addEventListener('storage',e=>{if(e.key==='foxCountry'){applyCountryLanguage(e.newValue||'US');const b=document.getElementById('seasonEventsLauncher');if(b)b.textContent=`🌍 ${dict[getLang(e.newValue||'US')].events}`}});
})();
