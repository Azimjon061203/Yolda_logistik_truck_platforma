/* ============ TRANSLATIONS ============ */
const T = {
  uz_latin: {
    appShort:"LT", appName:"Logistics Expence Trucker", appTag:"Logistika xarajatlari nazorati",
    chooseLang:"Tilni tanlang", chooseLangSub:"Ilova tilini tanlab davom eting",
    langCards:{uz_latin:{t:"O'zbekcha",s:"Lotin"},uz_cyrillic:{t:"Ўзбекча",s:"Кирилл"},ru:{t:"Русский",s:"Россия"},en:{t:"English",s:"United States"}},
    roleDriver:"Haydovchi", roleAdmin:"Admin",
    loginTitle:"Tizimga kirish", loginSub:"Ma'lumotlaringizni kiriting",
    fullName:"Ism familiya", fullNamePh:"Aliyev Vali",
    phone:"Telefon raqam", phonePh:"+998 90 123 45 67",
    username: "Username",
    usernamePh: "Username kiriting",
    password: "Parol",
    passwordPh: "Parolni kiriting",
    loginBtn:"Kirish",
    err_required:"Barcha maydonlarni to'ldiring",
    err_mismatch:"Kiritilgan telefon yoki parol mos kelmadi, qayta tekshiring",
    assignedNote:"Kabina va pritsep raqamlari admin tomonidan biriktiriladi",
    cabin:"Kabina", trailer:"Pritsep",
    home:"Bosh sahifa", expenses:"Harajatlar", route:"Yo'nalish", contact:"Aloqa", profile:"Profil",
    routeFrom:"Qayerdan", routeTo:"Qayerga", noRoute:"Yo'nalish hali belgilanmagan",
    cargoPrice:"Yuk narxi", editRoute:"Yo'nalishni belgilash", saveRoute:"Saqlash",
    cargoPricePh:"Masalan: 8 500 000",
    categories:{
      food:{t:"Oziq-ovqat / Rastamoshka",s:"Yo'l xarajatlari va bojxona"},
      fuel:{t:"Yoqilg'i",s:"Litr narxi va umumiy hajm"},
      oils:{t:"Yog'lar",s:"Antifriz va motor moyi"},
      phone:{t:"Telefon",s:"Aloqa xarajatlari"},
      tires:{t:"Balon",s:"G'ildirak almashtirish"},
      motor:{t:"Motor",s:"Ta'mirlash xarajatlari"}
    },
    recentExpenses:"So'nggi harajatlar", noExpenses:"Hali harajat kiritilmagan",
    noExpensesSub:"Yuqoridagi bo'limlardan birini tanlab boshlang",
    totalSpent:"Jami sarflangan",
    back:"Orqaga", send:"Yuborish", sending:"Yuborilmoqda...",
    sentToast:"Yuborildi — admin qabul qildi",
    location:"Joriy joylashuv", shareLocation:"Joylashuvni yuborish", locationSharing:"Jonli uzatilmoqda",
    locShareLabel:"Joylashuvni jonli uzatish", locShareSub:"Yoqilganda joylashuvingiz admin va haydovchilarga uzatib turiladi",
    locOn:"Yoqilgan", locOff:"O'chirilgan",
    locationDenied:"Ruxsat berilmadi, joylashuvni qo'lda kiriting",
    updated:"Yangilandi",
    currency:"Valyutani tanlang",
    som:"So'm", rub:"Rubl", usd:"Dollar",
    amount:"Summa", amountPh:"0",
    pricePerLiter:"1 litr narxi", totalLiters:"Umumiy hajm (litr)",
    totalAmount:"Jami summa",
    antifreeze:"Antifriz", engineOil:"Motor moyi",
    price:"Narxi", liters:"Litr",
    place:"Manzil / shahar", placePh:"Masalan: Toshkent",
    quantity:"Soni (dona)", pricePerUnit:"1 donasi narxi",
    receipt:"Chek rasmi", uploadReceipt:"Chekni yuklash", takePhoto:"Kamera yoki galereyadan tanlang",
    changePhoto:"Rasmni almashtirish",
    err_amount:"Summani kiriting", err_receipt:"Chek rasmini yuklang", err_place:"Manzilni kiriting",
    profileTitle:"Haydovchi profili",
    passport:"Pasport", license:"Haydovchilik guvohnomasi",
    cargoInfo:"Yuk ma'lumotlari", cargoType:"Yuk turi", cargoWeight:"Vazni (tonna)",
    documents:"Hujjatlar", uploaded:"Yuklangan", notUploaded:"Yuklanmagan",
    logout:"Chiqish",
    contactAdmin:"Admin bilan aloqa", typeMessage:"Xabar yozing...",
    adminAutoReply:"Qabul qilindi, ko'rib chiqamiz.",
    tabAdmin:"Admin", tabDrivers:"Haydovchilar",
    driversTitle:"Haydovchilar", driversSub:"Boshqa haydovchilar bilan bog'laning",
    typeMessageDriver:"Xabar yozing...", driverAutoReply:"Tushunarli, aloqadaman.",
    micDenied:"Mikrofonga ruxsat berilmadi", camDenied:"Kameraga ruxsat berilmadi",
    recordingVoiceMsg:"Ovozli xabar yozilmoqda", recordingVideoMsg:"Video xabar yozilmoqda",
    stopRecordingHint:"To'xtatish uchun bosing", voiceMsg:"Ovozli xabar", videoMsg:"Video xabar",
    switchToAdmin:"Admin panelga o'tish", switchToDriver:"Haydovchi rejimiga qaytish",
    adminTitle:"Admin panel", adminSub:"Barcha haydovchilardan kelgan harajatlar",
    adminAssignTab:"Biriktirish", adminLogTab:"Kirimlar",
    assignTitle:"Haydovchini biriktirish", assignSub:"Kabina va pritsep raqamini kiriting",
    assignSave:"Biriktirish", assignedToast:"Biriktirildi",
    noEntriesYet:"Hali xarajat kelmagan", noEntriesSub:"Haydovchi harajat yuborganda shu yerda ko'rinadi",
    viewReceipt:"Chekni ko'rish",
    save:"Saqlash", savedToast:"Saqlandi"
  },
  uz_cyrillic: {
    appShort:"ЙД", appName:"ЙЎЛДА", appTag:"Логистика харажатлари назорати",
    chooseLang:"Тилни танланг", chooseLangSub:"Илова тилини танлаб давом этинг",
    langCards:{uz_latin:{t:"Ўзбекча",s:"Лотин"},uz_cyrillic:{t:"Ўзбекча",s:"Кирилл"},ru:{t:"Русский",s:"Россия"},en:{t:"English",s:"United States"}},
    roleDriver:"Ҳайдовчи", roleAdmin:"Админ",
    loginTitle:"Тизимга кириш", loginSub:"Маълумотларингизни киритинг",
    fullName:"Исм фамилия", fullNamePh:"Алиев Вали",
    phone:"Телефон рақам", phonePh:"+998 90 123 45 67",
    username: "Фойдаланувчи номи",
    usernamePh: "Фойдаланувчи номини киритинг",
    password: "Пароль",
    passwordPh: "Паролни киритинг",
    loginBtn:"Кириш",
    err_required:"Барча майдонларни тўлдиринг",
    err_mismatch:"Киритилган телефон ёки парол мос келмади, қайта текширинг",
    assignedNote:"Кабина ва прицеп рақамлари админ томонидан бириктирилади",
    cabin:"Кабина", trailer:"Прицеп",
    home:"Бош саҳифа", expenses:"Харажатлар", route:"Йўналиш", contact:"Алоқа", profile:"Профил",
    routeFrom:"Қаердан", routeTo:"Қаерга", noRoute:"Йўналиш ҳали белгиланмаган",
    cargoPrice:"Юк нархи", editRoute:"Йўналишни белгилаш", saveRoute:"Сақлаш",
    cargoPricePh:"Масалан: 8 500 000",
    categories:{
      food:{t:"Озиқ-овқат / Растамошка",s:"Йўл харажатлари ва божхона"},
      fuel:{t:"Ёқилғи",s:"Литр нархи ва умумий ҳажм"},
      oils:{t:"Ёғлар",s:"Антифриз ва мотор мойи"},
      phone:{t:"Телефон",s:"Алоқа харажатлари"},
      tires:{t:"Балон",s:"Ғилдирак алмаштириш"},
      motor:{t:"Мотор",s:"Таъмирлаш харажатлари"}
    },
    recentExpenses:"Сўнгги харажатлар", noExpenses:"Ҳали харажат киритилмаган",
    noExpensesSub:"Юқоридаги бўлимлардан бирини танлаб бошланг",
    totalSpent:"Жами сарфланган",
    back:"Орқага", send:"Юбориш", sending:"Юборилмоқда...",
    sentToast:"Юборилди — админ қабул қилди",
    location:"Жорий жойлашув", shareLocation:"Жойлашувни юбориш", locationSharing:"Жонли узатилмоқда",
    locShareLabel:"Жойлашувни жонли узатиш", locShareSub:"Ёқилганда жойлашувингиз админ ва ҳайдовчиларга узатиб турилади",
    locOn:"Ёқилган", locOff:"Ўчирилган",
    locationDenied:"Рухсат берилмади, жойлашувни қўлда киритинг",
    updated:"Янгиланди",
    currency:"Валютани танланг",
    som:"Сўм", rub:"Рубл", usd:"Доллар",
    amount:"Сумма", amountPh:"0",
    pricePerLiter:"1 литр нархи", totalLiters:"Умумий ҳажм (литр)",
    totalAmount:"Жами сумма",
    antifreeze:"Антифриз", engineOil:"Мотор мойи",
    price:"Нархи", liters:"Литр",
    place:"Манзил / шаҳар", placePh:"Масалан: Тошкент",
    quantity:"Сони (дона)", pricePerUnit:"1 донаси нархи",
    receipt:"Чек расми", uploadReceipt:"Чекни юклаш", takePhoto:"Камера ёки галереядан танланг",
    changePhoto:"Расмни алмаштириш",
    err_amount:"Суммани киритинг", err_receipt:"Чек расмини юкланг", err_place:"Манзилни киритинг",
    profileTitle:"Ҳайдовчи профили",
    passport:"Паспорт", license:"Ҳайдовчилик гувоҳномаси",
    cargoInfo:"Юк маълумотлари", cargoType:"Юк тури", cargoWeight:"Вазни (тонна)",
    documents:"Ҳужжатлар", uploaded:"Юкланган", notUploaded:"Юкланмаган",
    logout:"Чиқиш",
    contactAdmin:"Админ билан алоқа", typeMessage:"Хабар ёзинг...",
    adminAutoReply:"Қабул қилинди, кўриб чиқамиз.",
    tabAdmin:"Админ", tabDrivers:"Ҳайдовчилар",
    driversTitle:"Ҳайдовчилар", driversSub:"Бошқа ҳайдовчилар билан боғланинг",
    typeMessageDriver:"Хабар ёзинг...", driverAutoReply:"Тушунарли, алоқадаман.",
    micDenied:"Микрофонга рухсат берилмади", camDenied:"Камерага рухсат берилмади",
    recordingVoiceMsg:"Овозли хабар ёзилмоқда", recordingVideoMsg:"Видео хабар ёзилмоқда",
    stopRecordingHint:"Тўхтатиш учун босинг", voiceMsg:"Овозли хабар", videoMsg:"Видео хабар",
    switchToAdmin:"Админ панелга ўтиш", switchToDriver:"Ҳайдовчи режимига қайтиш",
    adminTitle:"Админ панел", adminSub:"Барча ҳайдовчилардан келган харажатлар",
    adminAssignTab:"Бириктириш", adminLogTab:"Киримлар",
    assignTitle:"Ҳайдовчини бириктириш", assignSub:"Кабина ва прицеп рақамини киритинг",
    assignSave:"Бириктириш", assignedToast:"Бириктирилди",
    noEntriesYet:"Ҳали харажат келмаган", noEntriesSub:"Ҳайдовчи харажат юборганда шу ерда кўринади",
    viewReceipt:"Чекни кўриш",
    save:"Сақлаш", savedToast:"Сақланди"
  },
  ru: {
    appShort:"ВП", appName:"В ПУТИ", appTag:"Контроль логистических расходов",
    chooseLang:"Выберите язык", chooseLangSub:"Выберите язык приложения, чтобы продолжить",
    langCards:{uz_latin:{t:"O'zbekcha",s:"Латиница"},uz_cyrillic:{t:"Ўзбекча",s:"Кириллица"},ru:{t:"Русский",s:"Россия"},en:{t:"English",s:"United States"}},
    roleDriver:"Водитель", roleAdmin:"Админ",
    loginTitle:"Вход в систему", loginSub:"Введите свои данные",
    fullName:"Имя и фамилия", fullNamePh:"Алиев Вали",
    phone:"Номер телефона", phonePh:"+998 90 123 45 67",
    username: "Имя пользователя",
    usernamePh: "Введите имя пользователя",
    password: "Пароль",
    passwordPh: "Введите пароль",
    loginBtn:"Войти",
    err_required:"Заполните все поля",
    err_mismatch:"Телефон или пароль не совпадают, проверьте ещё раз",
    assignedNote:"Номера кабины и прицепа назначает администратор",
    cabin:"Кабина", trailer:"Прицеп",
    home:"Главная", expenses:"Расходы", route:"Маршрут", contact:"Связь", profile:"Профиль",
    routeFrom:"Откуда", routeTo:"Куда", noRoute:"Маршрут ещё не задан",
    cargoPrice:"Стоимость груза", editRoute:"Указать маршрут", saveRoute:"Сохранить",
    cargoPricePh:"Например: 8 500 000",
    categories:{
      food:{t:"Питание / Растаможка",s:"Дорожные расходы и таможня"},
      fuel:{t:"Топливо",s:"Цена за литр и общий объём"},
      oils:{t:"Масла",s:"Антифриз и моторное масло"},
      phone:{t:"Телефон",s:"Расходы на связь"},
      tires:{t:"Шины",s:"Замена колёс"},
      motor:{t:"Двигатель",s:"Расходы на ремонт"}
    },
    recentExpenses:"Последние расходы", noExpenses:"Расходы ещё не добавлены",
    noExpensesSub:"Выберите один из разделов выше, чтобы начать",
    totalSpent:"Всего потрачено",
    back:"Назад", send:"Отправить", sending:"Отправка...",
    sentToast:"Отправлено — админ получил",
    location:"Текущее местоположение", shareLocation:"Отправить местоположение", locationSharing:"Трансляция активна",
    locShareLabel:"Трансляция местоположения", locShareSub:"Когда включено, ваше местоположение передаётся админу и водителям в реальном времени",
    locOn:"Включено", locOff:"Выключено",
    locationDenied:"Доступ не разрешён, введите вручную",
    updated:"Обновлено",
    currency:"Выберите валюту",
    som:"Сум", rub:"Рубль", usd:"Доллар",
    amount:"Сумма", amountPh:"0",
    pricePerLiter:"Цена за 1 литр", totalLiters:"Общий объём (литр)",
    totalAmount:"Итоговая сумма",
    antifreeze:"Антифриз", engineOil:"Моторное масло",
    price:"Цена", liters:"Литр",
    place:"Адрес / город", placePh:"Например: Ташкент",
    quantity:"Количество (шт)", pricePerUnit:"Цена за 1 шт",
    receipt:"Фото чека", uploadReceipt:"Загрузить чек", takePhoto:"Выберите камеру или галерею",
    changePhoto:"Заменить фото",
    err_amount:"Введите сумму", err_receipt:"Загрузите фото чека", err_place:"Введите адрес",
    profileTitle:"Профиль водителя",
    passport:"Паспорт", license:"Водительское удостоверение",
    cargoInfo:"Информация о грузе", cargoType:"Тип груза", cargoWeight:"Вес (тонн)",
    documents:"Документы", uploaded:"Загружено", notUploaded:"Не загружено",
    logout:"Выйти",
    contactAdmin:"Связь с админом", typeMessage:"Введите сообщение...",
    adminAutoReply:"Принято, рассматриваем.",
    tabAdmin:"Админ", tabDrivers:"Водители",
    driversTitle:"Водители", driversSub:"Свяжитесь с другими водителями",
    typeMessageDriver:"Введите сообщение...", driverAutoReply:"Понял, на связи.",
    micDenied:"Доступ к микрофону запрещён", camDenied:"Доступ к камере запрещён",
    recordingVoiceMsg:"Запись голосового сообщения", recordingVideoMsg:"Запись видеосообщения",
    stopRecordingHint:"Нажмите, чтобы остановить", voiceMsg:"Голосовое сообщение", videoMsg:"Видеосообщение",
    switchToAdmin:"Перейти в панель админа", switchToDriver:"Вернуться в режим водителя",
    adminTitle:"Панель админа", adminSub:"Расходы от всех водителей",
    adminAssignTab:"Назначение", adminLogTab:"Поступления",
    assignTitle:"Назначить водителя", assignSub:"Введите номер кабины и прицепа",
    assignSave:"Назначить", assignedToast:"Назначено",
    noEntriesYet:"Расходов пока нет", noEntriesSub:"Появятся здесь, когда водитель отправит расход",
    viewReceipt:"Посмотреть чек",
    save:"Сохранить", savedToast:"Сохранено"
  },
  en: {
    appShort:"OTR", appName:"ON THE ROAD", appTag:"Logistics expense tracking",
    chooseLang:"Choose language", chooseLangSub:"Select the app language to continue",
    langCards:{uz_latin:{t:"O'zbekcha",s:"Latin"},uz_cyrillic:{t:"Ўзбекча",s:"Cyrillic"},ru:{t:"Русский",s:"Russia"},en:{t:"English",s:"United States"}},
    roleDriver:"Driver", roleAdmin:"Admin",
    loginTitle:"Sign in", loginSub:"Enter your details",
    fullName:"Full name", fullNamePh:"John Smith",
    phone:"Phone number", phonePh:"+998 90 123 45 67",
    username: "Username",
    usernamePh: "Enter username",
    password: "Password",
    passwordPh: "Enter password",
    loginBtn:"Sign in",
    err_required:"Fill in all fields",
    err_mismatch:"Phone or password don't match, check again",
    assignedNote:"Cabin and trailer numbers are assigned by the admin",
    cabin:"Cabin", trailer:"Trailer",
    home:"Home", expenses:"Expenses", route:"Route", contact:"Contact", profile:"Profile",
    routeFrom:"From", routeTo:"To", noRoute:"No route set yet",
    cargoPrice:"Cargo price", editRoute:"Set route", saveRoute:"Save",
    cargoPricePh:"e.g. 8,500,000",
    categories:{
      food:{t:"Food / Customs",s:"Road expenses and customs"},
      fuel:{t:"Fuel",s:"Price per liter and total volume"},
      oils:{t:"Oils",s:"Antifreeze and engine oil"},
      phone:{t:"Phone",s:"Communication costs"},
      tires:{t:"Tires",s:"Tire replacement"},
      motor:{t:"Engine",s:"Repair costs"}
    },
    recentExpenses:"Recent expenses", noExpenses:"No expenses logged yet",
    noExpensesSub:"Pick a category above to get started",
    totalSpent:"Total spent",
    back:"Back", send:"Send", sending:"Sending...",
    sentToast:"Sent — received by admin",
    location:"Current location", shareLocation:"Share location", locationSharing:"Live sharing on",
    locShareLabel:"Live location sharing", locShareSub:"When on, your location is sent to the admin and other drivers in real time",
    locOn:"On", locOff:"Off",
    locationDenied:"Permission denied, enter manually",
    updated:"Updated",
    currency:"Choose currency",
    som:"Som", rub:"Ruble", usd:"Dollar",
    amount:"Amount", amountPh:"0",
    pricePerLiter:"Price per liter", totalLiters:"Total volume (liters)",
    totalAmount:"Total amount",
    antifreeze:"Antifreeze", engineOil:"Engine oil",
    price:"Price", liters:"Liters",
    place:"Location / city", placePh:"e.g. Tashkent",
    quantity:"Quantity (units)", pricePerUnit:"Price per unit",
    receipt:"Receipt photo", uploadReceipt:"Upload receipt", takePhoto:"Choose camera or gallery",
    changePhoto:"Replace photo",
    err_amount:"Enter an amount", err_receipt:"Upload a receipt photo", err_place:"Enter a location",
    profileTitle:"Driver profile",
    passport:"Passport", license:"Driving license",
    cargoInfo:"Cargo details", cargoType:"Cargo type", cargoWeight:"Weight (tons)",
    documents:"Documents", uploaded:"Uploaded", notUploaded:"Not uploaded",
    logout:"Log out",
    contactAdmin:"Contact admin", typeMessage:"Type a message...",
    adminAutoReply:"Received, we're reviewing it.",
    tabAdmin:"Admin", tabDrivers:"Drivers",
    driversTitle:"Drivers", driversSub:"Get in touch with other drivers",
    typeMessageDriver:"Type a message...", driverAutoReply:"Got it, I'm on it.",
    micDenied:"Microphone access denied", camDenied:"Camera access denied",
    recordingVoiceMsg:"Recording voice message", recordingVideoMsg:"Recording video message",
    stopRecordingHint:"Tap to stop", voiceMsg:"Voice message", videoMsg:"Video message",
    switchToAdmin:"Switch to admin panel", switchToDriver:"Back to driver mode",
    adminTitle:"Admin panel", adminSub:"Expenses submitted by all drivers",
    adminAssignTab:"Assign", adminLogTab:"Submissions",
    assignTitle:"Assign driver", assignSub:"Enter cabin and trailer number",
    assignSave:"Assign", assignedToast:"Assigned",
    noEntriesYet:"No expenses yet", noEntriesSub:"They'll show up here once a driver sends one",
    viewReceipt:"View receipt",
    save:"Save", savedToast:"Saved"
  }
};

const CAT_ICON = {food:'\u{1F35C}',fuel:'\u26FD',oils:'\u{1FAA3}',phone:'\u{1F4F1}',tires:'\u2B55',motor:'\u2699\uFE0F'};
const CUR_SYMBOL = {UZS:"so'm",RUB:'\u20BD',USD:'$'};


/* =========================================================
   DOM-FIRST FRONTEND
   ---------------------------------------------------------
   HTML contains the page structure. JS is only responsible
   for state, navigation, calculations, validation and API
   communication.

   Backend integration points are marked with API_* constants.
   ========================================================= */

const API = {
  login: "/api/auth/login/",
  logout: "/api/auth/logout/",
  expenses: "/api/expenses/",
  route: "/api/route/",
  profile: "/api/profile/",
  location: "/api/location/",
  messages: "/api/messages/",
  assignment: "/api/assignment/"
};

let S = {
  lang: null,
  view: "lang",
  role: "driver",
  loggedIn: false,
  driver: {
    name:"", phone:"", cabin:"", trailer:"",
    passportImg:null, licenseImg:null, cargoType:"", cargoWeight:""
  },
  route: {from:"",to:"",cargoPrice:"",cargoCurrency:"UZS"},
  expenses: [],
  messages: [],
  location: null,
  locSharing:false,
  currentCat:null,
  form:{},
  toast:null,
  assignForm:{cabin:"",trailer:""},
  contactTab:"admin",
  currentDriverId:null,
  driversDemo:[
    {id:"d1",name:"Shuhrat Yusupov",cabin:"01 A 210 CD"},
    {id:"d2",name:"Botir Rahimov",cabin:"01 B 774 EF"},
    {id:"d3",name:"Jasur Toshmatov",cabin:"30 A 118 GH"}
  ],
  driverChats:{},
  recState:{active:false,type:null,seconds:0}
};

let locWatchId = null;
let mediaRecorder = null;
let mediaChunks = [];
let mediaStream = null;
let recTimerId = null;


function t(){ return T[S.lang] || T.uz_latin; }
function qs(s, root=document){ return root.querySelector(s); }
function qsa(s, root=document){ return [...root.querySelectorAll(s)]; }
function esc(v){
  const d=document.createElement("div");
  d.textContent=v ?? "";
  return d.innerHTML;
}
function fmtNum(n){
  return (Number(n)||0).toLocaleString("en-US").replace(/,/g," ");
}
function fmtTime(ts){
  const d=new Date(ts);
  return d.getHours().toString().padStart(2,"0")+":"+d.getMinutes().toString().padStart(2,"0");
}
function showToast(msg){
  const holder=qs("#toast-holder");
  if(!holder) return;
  holder.innerHTML=`<div class="toast">${esc(msg)}</div>`;
  clearTimeout(window.__toastTimer);
  window.__toastTimer=setTimeout(()=>holder.innerHTML="",2200);
}
function setView(view, extra={}){
  Object.assign(S,extra);
  S.view=view;
  render();
  window.scrollTo(0,0);
}
function page(id){
  qsa(".page").forEach(x=>x.classList.remove("is-active"));
  const el=qs("#"+id);
  if(el) el.classList.add("is-active");
}
function setText(id,value){
  const el=qs("#"+id);
  if(el) el.textContent=value;
}
function setValue(id,value){
  const el=qs("#"+id);
  if(el) el.value=value ?? "";
}

/* ---------- i18n: HTML owns the markup ---------- */
function applyI18n(){
  const x=t();
  qsa("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    const parts=key.split(".");
    let value=x;
    for(const p of parts) value=value?.[p];
    if(typeof value==="string") el.textContent=value;
  });
  qsa("[data-i18n-placeholder]").forEach(el=>{
    const key=el.dataset.i18nPlaceholder;
    const parts=key.split(".");
    let value=x;
    for(const p of parts) value=value?.[p];
    if(typeof value==="string") el.placeholder=value;
  });
}

/* ---------- language ---------- */
function renderLang(){
  page("page-lang");
  const d=T.uz_latin;
  qsa("[data-lang-label]").forEach(el=>{
    const l=el.dataset.langLabel;
    el.querySelector(".lc-title").textContent=d.langCards[l].t;
    el.querySelector(".lc-sub").textContent=d.langCards[l].s;
  });
}

/* ---------- login ---------- */
function renderLogin(){
  page("page-login");
  applyI18n();
  qsa("[data-role]").forEach(el=>{
    el.classList.toggle("active",el.dataset.role===S.role);
  });
  qs("#driver-note").style.display=S.role==="driver"?"block":"none";
  setValue("in-name",S.driver.name);
  setValue("in-phone",S.driver.phone);
}

/* ---------- common topbar ---------- */
function renderTopbars(){
  qsa("[data-app-short]").forEach(el=>el.textContent=t().appShort);
  qsa("[data-app-name]").forEach(el=>el.textContent=t().appName);
  qsa("[data-lang-current]").forEach(el=>el.textContent=(S.lang||"uz_latin").replace("_"," ").toUpperCase());
}

/* ---------- driver home ---------- */
function renderHome(){
  page("page-home");
  applyI18n();
  setText("home-cabin",S.driver.cabin||"—");
  setText("home-trailer",S.driver.trailer||"—");

  const hasRoute=!!(S.route.from && S.route.to);
  qs("#home-route-empty").hidden=hasRoute;
  qs("#home-route-content").hidden=!hasRoute;
  if(hasRoute){
    setText("route-from-value",S.route.from);
    setText("route-to-value",S.route.to);
    const cargo=qs("#home-cargo");
    cargo.hidden=!S.route.cargoPrice;
    setText("home-cargo-price",fmtNum(S.route.cargoPrice)+" "+CUR_SYMBOL[S.route.cargoCurrency]);
  }

  qsa("[data-cat-title]").forEach(el=>{
    const cat=el.dataset.catTitle;
    el.textContent=t().categories[cat].t;
  });
  qsa("[data-cat-sub]").forEach(el=>{
    const cat=el.dataset.catSub;
    el.textContent=t().categories[cat].s;
  });

  const totals={};
  S.expenses.forEach(e=>totals[e.currency]=(totals[e.currency]||0)+Number(e.amount||0));
  const totalBox=qs("#home-totals");
  totalBox.innerHTML="";
  Object.entries(totals).forEach(([cur,amt])=>{
    totalBox.insertAdjacentHTML("beforeend",
      `<div class="total-chip"><div class="cur">${CUR_SYMBOL[cur]}</div><div class="amt">${fmtNum(amt)}</div></div>`);
  });
  qs("#home-total-section").hidden=!Object.keys(totals).length;

  const list=qs("#recent-expenses");
  list.innerHTML="";
  if(!S.expenses.length){
    list.innerHTML=`<div class="empty-state">
      <div class="es-ic">📄</div>
      <div class="es-t">${esc(t().noExpenses)}</div>
      <div class="es-s">${esc(t().noExpensesSub)}</div>
    </div>`;
  }else{
    S.expenses.slice().reverse().forEach(e=>{
      const title=t().categories[e.category]?.t || e.category;
      list.insertAdjacentHTML("beforeend",`
        <div class="entry-row">
          ${e.receipt?`<img class="entry-thumb" src="${e.receipt}">`:`<div class="entry-thumb placeholder">${CAT_ICON[e.category]||"•"}</div>`}
          <div class="ledger-body">
            <div class="entry-cat">${esc(title)}</div>
            <div class="entry-time">${fmtTime(e.time)}</div>
          </div>
          <div class="entry-amt">${fmtNum(e.amount)} ${CUR_SYMBOL[e.currency]}</div>
        </div>`);
    });
  }
  updateBottomNav("driver");
}

/* ---------- expense category ---------- */
function openCategory(cat){
  S.currentCat=cat;
  S.form={currency:"UZS"};
  renderCategory();
}
function calcAmount(){
  const f=S.form, cat=S.currentCat;
  if(cat==="fuel") return (Number(f.pricePerLiter)||0)*(Number(f.totalLiters)||0);
  if(cat==="oils") return (Number(f.afPrice)||0)*(Number(f.afLiters)||0)+(Number(f.oilPrice)||0)*(Number(f.oilLiters)||0);
  if(cat==="tires") return (Number(f.qty)||0)*(Number(f.unitPrice)||0);
  return Number(f.amount)||0;
}
function renderCategory(){
  page("page-category");
  applyI18n();
  const x=t(), cat=S.currentCat;
  setText("category-title",x.categories[cat].t);
  setText("category-sub",x.categories[cat].s);
  qsa("[data-cur]").forEach(el=>el.classList.toggle("active",el.dataset.cur===(S.form.currency||"UZS")));

  qsa("[data-category-fields]").forEach(el=>el.hidden=el.dataset.categoryFields!==cat);
  qsa("[data-category-fields] input").forEach(el=>{
    const key=el.dataset.form;
    if(key) el.value=S.form[key]||"";
  });
  qs("#category-preview").hidden=!S.form.receipt;
  if(S.form.receipt){
    qs("#category-preview img").src=S.form.receipt;
  }
  setText("category-calc",fmtNum(calcAmount()));
  qs("#form-err").style.display="none";
}

/* ---------- route ---------- */
function renderRoute(){
  page("page-route");
  applyI18n();
  setValue("r-from",S.route.from);
  setValue("r-to",S.route.to);
  setValue("r-price",S.route.cargoPrice);
  qsa("[data-rcur]").forEach(el=>el.classList.toggle("active",el.dataset.rcur===(S.route.cargoCurrency||"UZS")));
  const loc=qs("#location-card");
  if(S.location){
    setText("location-coords",S.location.lat.toFixed(5)+", "+S.location.lng.toFixed(5));
    setText("location-updated",t().updated+": "+fmtTime(S.location.time)+" · "+(S.locSharing?t().locOn:t().locOff));
  }else{
    setText("location-coords","");
    setText("location-updated",S.locSharing?t().locationSharing:t().location);
  }
  qs("#loc-toggle").checked=S.locSharing;
}

/* ---------- contact ---------- */
function renderContact(){
  page("page-contact");
  applyI18n();
  qsa("[data-contact-tab]").forEach(el=>el.classList.toggle("active",el.dataset.contactTab===S.contactTab));
  qs("#contact-admin").hidden=S.contactTab!=="admin";
  qs("#contact-drivers").hidden=S.contactTab!=="drivers";
  if(S.contactTab==="admin") renderAdminChat();
  else renderDrivers();
}
function renderAdminChat(){
  const box=qs("#admin-messages");
  box.innerHTML="";
  if(!S.messages.length){
    box.innerHTML=`<div class="empty-state" style="padding:30px 10px"><div class="es-ic">💬</div><div class="es-s">${esc(t().typeMessage)}</div></div>`;
    return;
  }
  S.messages.forEach(m=>{
    box.insertAdjacentHTML("beforeend",`<div class="msg ${m.from}">${esc(m.text)}<div class="msg-time">${fmtTime(m.time)}</div></div>`);
  });
}
function renderDrivers(){
  const box=qs("#drivers-list");
  box.innerHTML="";
  S.driversDemo.forEach(d=>{
    const chat=S.driverChats[d.id]||[];
    const last=chat[chat.length-1];
    let lastText="";
    if(last) lastText=last.type==="text"?last.content:(last.type==="voice"?"🎤 "+t().voiceMsg:"🎥 "+t().videoMsg);
    box.insertAdjacentHTML("beforeend",`
      <div class="driver-list-row" data-open-driver="${d.id}">
        <div class="avatar">${d.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase()}</div>
        <div class="driver-list-body">
          <div class="driver-list-name">${esc(d.name)}</div>
          <div class="driver-list-sub">${esc(d.cabin)}</div>
          ${lastText?`<div class="driver-list-last">${esc(lastText)}</div>`:""}
        </div>
        <div class="ledger-chev">›</div>
      </div>`);
  });
}
function renderDriverChat(){
  page("page-driver-chat");
  applyI18n();
  const d=S.driversDemo.find(x=>x.id===S.currentDriverId);
  if(!d) return setView("contact");
  setText("driver-chat-name",d.name);
  setText("driver-chat-cabin",d.cabin);
  const list=qs("#driver-chat-messages");
  list.innerHTML="";
  (S.driverChats[d.id]||[]).forEach(m=>{
    if(m.type==="text") list.insertAdjacentHTML("beforeend",`<div class="msg ${m.from==="me"?"driver":"admin"}">${esc(m.content)}<div class="msg-time">${fmtTime(m.time)}</div></div>`);
    if(m.type==="voice") list.insertAdjacentHTML("beforeend",`<div class="msg ${m.from==="me"?"driver":"admin"}"><div class="msg-cap">🎤 ${t().voiceMsg}</div><audio controls src="${m.content}"></audio><div class="msg-time">${fmtTime(m.time)}</div></div>`);
    if(m.type==="video") list.insertAdjacentHTML("beforeend",`<div class="msg ${m.from==="me"?"driver":"admin"}"><div class="msg-cap">🎥 ${t().videoMsg}</div><video controls src="${m.content}"></video><div class="msg-time">${fmtTime(m.time)}</div></div>`);
  });
}

/* ---------- profile ---------- */
function renderProfile(){
  page("page-profile");
  applyI18n();
  const initials=(S.driver.name||"?").split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  setText("profile-avatar",initials);
  setText("profile-name",S.driver.name||"—");
  setText("profile-phone",S.driver.phone||"—");
  setText("profile-cabin",S.driver.cabin||"—");
  setText("profile-trailer",S.driver.trailer||"—");
  setValue("p-cargoType",S.driver.cargoType);
  setValue("p-cargoWeight",S.driver.cargoWeight);
  const p=qs("#passport-status"), l=qs("#license-status");
  p.textContent=S.driver.passportImg?t().uploaded:t().notUploaded;
  p.className="doc-status "+(S.driver.passportImg?"ok":"missing");
  l.textContent=S.driver.licenseImg?t().uploaded:t().notUploaded;
  l.className="doc-status "+(S.driver.licenseImg?"ok":"missing");
}

/* ---------- admin ---------- */
function renderAdmin(){
  page(S.view==="adminassign"?"page-admin-assign":"page-admin-log");
  applyI18n();
  if(S.view==="adminassign"){
    setValue("a-name",S.driver.name||"—");
    setValue("a-cabin",S.assignForm.cabin||S.driver.cabin);
    setValue("a-trailer",S.assignForm.trailer||S.driver.trailer);
  }else{
    const box=qs("#admin-expense-list");
    box.innerHTML="";
    if(!S.expenses.length){
      box.innerHTML=`<div class="empty-state"><div class="es-ic">📥</div><div class="es-t">${esc(t().noEntriesYet)}</div><div class="es-s">${esc(t().noEntriesSub)}</div></div>`;
    }else{
      S.expenses.slice().reverse().forEach(e=>{
        box.insertAdjacentHTML("beforeend",`
          <div class="admin-row">
            <div class="admin-row-top">
              <div><div class="admin-row-driver">${esc(S.driver.name||"—")}</div><div class="admin-row-phone">${esc(S.driver.phone||"—")}</div></div>
              <div class="admin-row-amt">${fmtNum(e.amount)} ${CUR_SYMBOL[e.currency]}</div>
            </div>
            <div class="admin-row-meta">
              <span class="tag">${CAT_ICON[e.category]} ${esc(t().categories[e.category].t)}</span>
              <span class="tag">${esc(S.driver.cabin||"—")} / ${esc(S.driver.trailer||"—")}</span>
              <span class="tag">${fmtTime(e.time)}</span>
            </div>
          </div>`);
      });
    }
  }
}

/* ---------- render ---------- */
function render(){
  renderTopbars();
  if(S.view==="lang") return renderLang();
  if(S.view==="login") return renderLogin();
  if(S.role==="admin") return renderAdmin();
  if(S.view==="home") return renderHome();
  if(S.view==="category") return renderCategory();
  if(S.view==="route") return renderRoute();
  if(S.view==="contact") return renderContact();
  if(S.view==="driverchat") return renderDriverChat();
  if(S.view==="profile") return renderProfile();
}

/* ---------- login ---------- */
function login(){
  const x=t();
  const name=qs("#in-name").value.trim();
  const phone=qs("#in-phone").value.trim();
  const username = qs("#in-username").value.trim();
  const pass=qs("#in-pass").value.trim();
  const pass2=qs("#in-pass2").value.trim();
  const err=qs("#login-err");
  if(!name||!phone||!username||!pass||!pass2){
    err.textContent=x.err_required; err.classList.add("show"); return;
  }
  if(pass !== pass2){
    err.textContent = x.err_mismatch;
    err.classList.add("show");
    return;
}
  err.classList.remove("show");
  S.driver.name=name; S.driver.phone=phone;
  S.loggedIn=true;
  if(S.role==="driver"&&!S.driver.cabin){
    S.driver.cabin="01 A 482 BC"; S.driver.trailer="01 AB 7734";
  }
  setView(S.role==="admin"?"adminlog":"home");
}

/* ---------- location ---------- */
function toggleLocationSharing(on){
  const x=t();
  if(!navigator.geolocation) return;
  if(on){
    locWatchId=navigator.geolocation.watchPosition(pos=>{
      S.location={lat:pos.coords.latitude,lng:pos.coords.longitude,time:Date.now()};
      S.locSharing=true; renderRoute();
    },()=>{
      S.locSharing=false;
      showToast(x.locationDenied);
      renderRoute();
    },{enableHighAccuracy:true,maximumAge:5000});
  }else{
    if(locWatchId!==null) navigator.geolocation.clearWatch(locWatchId);
    locWatchId=null; S.locSharing=false; renderRoute();
  }
}

/* ---------- expense form ---------- */
function bindFormFields(){
  qsa("[data-form]").forEach(el=>{
    el.oninput=()=>{
      S.form[el.dataset.form]=el.value;
      setText("category-calc",fmtNum(calcAmount()));
    };
  });
}
function handleReceipt(e){
  const file=e.target.files?.[0];
  if(!file) return;
  const reader=new FileReader();
  reader.onload=()=>{
    S.form.receipt=reader.result;
    renderCategory();
  };
  reader.readAsDataURL(file);
}
function submitExpense(){
  const x=t(), cat=S.currentCat, f=S.form, err=qs("#form-err");
  let amount=calcAmount();
  if(cat==="food"&&!f.place){err.textContent=x.err_place;err.style.display="block";return;}
  if(!amount||amount<=0){err.textContent=x.err_amount;err.style.display="block";return;}
  if(!f.receipt){err.textContent=x.err_receipt;err.style.display="block";return;}
  S.expenses.push({category:cat,amount,currency:f.currency||"UZS",receipt:f.receipt,time:Date.now(),meta:{...f}});
  S.form={}; S.currentCat=null;
  showToast(x.sentToast);
  setView("home");
}

/* ---------- chats ---------- */
function sendChat(){
  const input=qs("#chat-input"), text=input.value.trim();
  if(!text) return;
  S.messages.push({from:"driver",text,time:Date.now()});
  input.value=""; renderContact();
  setTimeout(()=>{S.messages.push({from:"admin",text:t().adminAutoReply,time:Date.now()});renderContact();},900);
}
function sendDriverChat(){
  const input=qs("#dchat-input"), text=input?.value.trim();
  if(!text||!S.currentDriverId)return;
  const list=S.driverChats[S.currentDriverId]||(S.driverChats[S.currentDriverId]=[]);
  list.push({from:"me",type:"text",content:text,time:Date.now()});
  input.value=""; renderDriverChat();
  setTimeout(()=>{list.push({from:"them",type:"text",content:t().driverAutoReply,time:Date.now()});renderDriverChat();},900);
}

/* ---------- recording ---------- */
async function startRecording(type){
  const x=t();
  try{
    mediaStream=await navigator.mediaDevices.getUserMedia(type==="video"?{audio:true,video:{facingMode:"user"}}:{audio:true});
    mediaRecorder=new MediaRecorder(mediaStream);
  }catch(e){
    showToast(type==="video"?x.camDenied:x.micDenied); return;
  }
  mediaChunks=[];
  mediaRecorder.ondataavailable=e=>{if(e.data?.size)mediaChunks.push(e.data)};
  mediaRecorder.onstop=()=>{
    const blob=new Blob(mediaChunks,{type:mediaRecorder.mimeType||"audio/webm"});
    mediaChunks=[];
    mediaStream?.getTracks().forEach(t=>t.stop());
    mediaStream=null;
    const reader=new FileReader();
    reader.onload=()=>pushDriverMedia(type,reader.result);
    reader.readAsDataURL(blob);
  };
  mediaRecorder.start();
  S.recState={active:true,type,seconds:0};
  renderDriverChat();
  recTimerId=setInterval(()=>{S.recState.seconds++;setText("record-seconds",S.recState.seconds+"s")},1000);
}
function stopRecording(discard=false){
  if(recTimerId){clearInterval(recTimerId);recTimerId=null}
  if(mediaRecorder&&mediaRecorder.state!=="inactive"){
    if(discard) mediaRecorder.onstop=()=>{mediaStream?.getTracks().forEach(t=>t.stop());mediaStream=null;mediaChunks=[]};
    mediaRecorder.stop();
  }
  S.recState={active:false,type:null,seconds:0};
  if(!discard) renderDriverChat();
}
function pushDriverMedia(type,dataUrl){
  const list=S.driverChats[S.currentDriverId]||(S.driverChats[S.currentDriverId]=[]);
  list.push({from:"me",type,content:dataUrl,time:Date.now()});
  renderDriverChat();
}

/* ---------- profile ---------- */
function handleDocUpload(e,key){
  const file=e.target.files?.[0]; if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{S.driver[key]=reader.result;renderProfile()};
  reader.readAsDataURL(file);
}
function saveProfile(){
  S.driver.cargoType=qs("#p-cargoType").value.trim();
  S.driver.cargoWeight=qs("#p-cargoWeight").value.trim();
  showToast(t().savedToast);
}

/* ---------- events ---------- */
function bindGlobalEvents(){
  qsa("[data-lang]").forEach(el=>el.onclick=()=>{S.lang=el.dataset.lang;S.role="driver";setView("login")});
  qsa("[data-relang]").forEach(el=>el.onclick=()=>{S.lang=el.dataset.relang;render()});
  qsa("[data-role]").forEach(el=>el.onclick=()=>{S.role=el.dataset.role;renderLogin()});

  qs("#btn-login")?.addEventListener("click",login);

  qsa("[data-nav]").forEach(el=>el.onclick=()=>setView(el.dataset.nav));
  qsa("[data-open-cat]").forEach(el=>el.onclick=()=>openCategory(el.dataset.openCat));

  qsa("[data-cur]").forEach(el=>el.onclick=()=>{S.form.currency=el.dataset.cur;renderCategory()});
  qsa("[data-rcur]").forEach(el=>el.onclick=()=>{S.route.cargoCurrency=el.dataset.rcur;renderRoute()});

  qs("#f-receipt")?.addEventListener("change",handleReceipt);
  qs("#btn-send-expense")?.addEventListener("click",submitExpense);

  qs("#btn-save-route")?.addEventListener("click",()=>{
    S.route.from=qs("#r-from").value.trim();
    S.route.to=qs("#r-to").value.trim();
    S.route.cargoPrice=qs("#r-price").value.trim();
    showToast(t().savedToast); setView("home");
  });
  qs("#loc-toggle")?.addEventListener("change",e=>toggleLocationSharing(e.target.checked));

  qs("#btn-chat-send")?.addEventListener("click",sendChat);
  qs("#chat-input")?.addEventListener("keydown",e=>{if(e.key==="Enter")sendChat()});
  qsa("[data-contact-tab]").forEach(el=>el.onclick=()=>{S.contactTab=el.dataset.contactTab;renderContact()});
  qsa("[data-open-driver]").forEach(el=>el.onclick=()=>{S.currentDriverId=el.dataset.openDriver;S.driverChats[S.currentDriverId]??=[];setView("driverchat")});
  qs("#contact-back")?.addEventListener("click",()=>setView("contact"));
  qs("#dchat-input")?.addEventListener("keydown",e=>{if(e.key==="Enter")sendDriverChat()});
  qs("#btn-dchat-send")?.addEventListener("click",sendDriverChat);

  qs("#btn-rec-voice")?.addEventListener("click",()=>S.recState.active?stopRecording(false):startRecording("voice"));
  qs("#btn-rec-video")?.addEventListener("click",()=>S.recState.active?stopRecording(false):startRecording("video"));

  qs("#btn-save-profile")?.addEventListener("click",saveProfile);
  qs("#doc-passport")?.addEventListener("click",()=>qs("#up-passport").click());
  qs("#doc-license")?.addEventListener("click",()=>qs("#up-license").click());
  qs("#up-passport")?.addEventListener("change",e=>handleDocUpload(e,"passportImg"));
  qs("#up-license")?.addEventListener("change",e=>handleDocUpload(e,"licenseImg"));

  qs("#btn-logout")?.addEventListener("click",()=>{
    S.loggedIn=false; S.driver={name:"",phone:"",cabin:"",trailer:"",passportImg:null,licenseImg:null,cargoType:"",cargoWeight:""};
    S.expenses=[];S.messages=[];S.route={from:"",to:"",cargoPrice:"",cargoCurrency:"UZS"};
    S.location=null;S.locSharing=false;setView("login");
  });
  qs("#btn-goto-driver")?.addEventListener("click",()=>{S.role="driver";setView("home")});
  qs("#btn-assign-save")?.addEventListener("click",()=>{
    S.driver.cabin=qs("#a-cabin").value.trim();
    S.driver.trailer=qs("#a-trailer").value.trim();
    showToast(t().assignedToast);
  });
}

/* We deliberately bind after the static HTML exists. */
document.addEventListener("DOMContentLoaded",()=>{
  bindGlobalEvents();
  bindFormFields();
  render();
});
document.getElementById("btn-login").addEventListener("click", async function () {

    const username = document.getElementById("in-username").value;
    const password = document.getElementById("in-pass").value;

    const error = document.getElementById("login-err");

    if (!username || !password) {
        error.textContent = "Username va parolni kiriting";
        error.style.display = "block";
        return;
    }

    try {
        const response = await fetch("/api/auth/login/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            error.textContent = data.message || "Username yoki parol noto'g'ri";
            error.style.display = "block";
            return;
        }

        // Foydalanuvchini saqlash
        localStorage.setItem("user", JSON.stringify(data.user));

        // Home sahifaga o'tish
        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("is-active");
        });

        document.getElementById("page-home").classList.add("is-active");

    } catch (error) {
        console.error(error);

        document.getElementById("login-err").textContent =
            "Server bilan bog'lanib bo'lmadi";

        document.getElementById("login-err").style.display = "block";
    }
});
fetch("/api/auth/register/", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: document.getElementById("in-name").value,
        phone: document.getElementById("in-phone").value,
        username: document.getElementById("in-username").value,
        password1: document.getElementById("in-pass").value,
        password2: document.getElementById("in-pass2").value
    })
})