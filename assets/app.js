/* Nexa — web version. No build step, no CDN. State lives in localStorage. */
(function () {
  "use strict";

  /* ---------------- icons ---------------- */
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    cards: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19"/><path d="M6.5 15h3"/>',
    payments: '<path d="M4 8h13l-3-3"/><path d="M20 16H7l3 3"/>',
    analytics: '<path d="M4 20V10M10 20V5M16 20v-7M22 20H2"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4S18.3 16.4 19.5 20"/>',
    shield: '<path d="M12 3l7 3v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6l7-3z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    send: '<path d="M21 3 3 10.6l7 2.7 2.7 7L21 3z"/><path d="m10 13.4 4.4-4.4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9.5 8h5M9.5 12h5"/>',
    phone: '<path d="M6.5 3h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5L16 12l4 1.5v3c0 1.4-1.1 2.5-2.5 2.5C10.6 19 5 13.4 5 6.5 5 5.1 6.1 4 7.5 4"/>',
    bell: '<path d="M18 8.5a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16s-2-1.5-2-6.5z"/><path d="M10.5 19a1.8 1.8 0 0 0 3 0"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    download: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
    fingerprint: '<path d="M12 3.5c-3 0-5.5 1.4-5.5 4.5v3"/><path d="M17.5 8c0-3.1-2.5-4.5-5.5-4.5"/><path d="M12 7c-1.7 0-2.5.9-2.5 2.4V15a5.5 5.5 0 0 0 1.2 3.5"/><path d="M14.5 9.4c0-1.5-.8-2.4-2.5-2.4"/><path d="M17 11.5V13a9 9 0 0 1-1.5 5.2"/><path d="M9 10.5V15a4 4 0 0 0 1 2.6"/>',
    lock: '<rect x="4.5" y="10" width="15" height="11" rx="3"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    wifi: '<path d="M4 9a13 13 0 0 1 16 0"/><path d="M7 12.5a9 9 0 0 1 10 0"/><path d="M10 16a5 5 0 0 1 4 0"/><circle cx="12" cy="19" r=".6"/>',
    bolt: '<path d="M13.5 3 6 13h5l-1 8 8-11h-5l.5-7z"/>',
    drop: '<path d="M12 3.5c3 4 6 6.5 6 9.5a6 6 0 0 1-12 0c0-3 3-5.5 6-9.5z"/>',
    share: '<path d="M12 15V4"/><path d="m8 8 4-4 4 4"/><path d="M5 14v5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-5"/>',
    snow: '<path d="M12 3v18M4 7.5l16 9M20 7.5l-16 9"/>',
    bars: '<path d="M6 20v-6M12 20V8M18 20v-9"/>',
    logout: '<path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5v13A1.5 1.5 0 0 1 18.5 20H15"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h9"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.3-3.5-8.5s1-6 3.5-8.5z"/>',
    arrowIn: '<path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
    arrowOut: '<path d="M12 20V8"/><path d="m7 13 5-5 5 5"/><path d="M4 4h16"/>',
    utensils: '<path d="M7 3v8a2 2 0 0 0 4 0V3"/><path d="M9 11v10"/><path d="M16 3c-1.5 1.5-2 3-2 5s.7 2.5 2 2.5V21"/>',
    cart: '<circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/><path d="M3 4h2l2.5 11h11L21 7H6"/>',
    play: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    music: '<circle cx="7" cy="17" r="2.6"/><circle cx="17.5" cy="15" r="2.6"/><path d="M9.6 17V7l10.5-2v10"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="8" r=".7"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    devices: '<rect x="2.5" y="5" width="13" height="10" rx="2"/><path d="M6 19h7"/><rect x="17" y="9" width="4.5" height="10" rx="1.4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    tag: '<path d="M4 4h7l9 9-7 7-9-9V4z"/><circle cx="8" cy="8" r="1.3"/>'
  };
  function icon(n, cls) {
    if (n === "mark") return '<img class="nx-mark" src="assets/img/mark.svg" alt="">';
    if (n === "markW") return '<img class="nx-mark" src="assets/img/mark-white.svg" alt="">';
    var d = P[n] || P.info;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' + (cls ? ' class="' + cls + '"' : '') + '>' + d + "</svg>";
  }

  /* ---------------- i18n ---------------- */
  var I18N = {
    ar: {
      "nav.home": "الرئيسية", "nav.cards": "البطاقات", "nav.payments": "المدفوعات", "nav.tx": "المعاملات",
      "nav.analytics": "التحليلات", "nav.profile": "الحساب", "nav.security": "الأمان",
      "app.search": "بحث فالمعاملات", "app.getTitle": "بغيتي التطبيق؟", "app.getText": "نفس الحساب على الأندرويد. تحميل مباشر، بلا Play Store.", "app.getBtn": "حمّل APK",
      "auth.head": "البنكة اللي فجيبك.", "auth.sub": "صيفط فلوس، خلّص الفواتير، اشحن التيليفون، وتابع بطاقاتك — من المتصفح، بنفس الحساب.",
      "auth.p1": "تحويل فوري", "auth.p2": "وصل لكل عملية", "auth.p3": "تحكم كامل فالبطاقة", "auth.foot": "نموذج تصميم — ماشي بنكة مرخصة، والبيانات ديمو.",
      "auth.title": "أدخل رمز الدخول", "auth.hint": "4 أرقام باش تفتح الحساب.", "auth.bio": "بصمة", "auth.del": "حذف",
      "auth.bioUse": "دخول بالبصمة / الوجه", "auth.demo": "رمز الديمو: <code>1234</code>", "auth.wrong": "الرمز ماشي صحيح. عاود جرب.",
      "install.title": "بغيتي تطبيق Nexa؟", "install.body": "حمّلو ديريكت من هنا — بلا Play Store، بلا حساب.",
      "install.cta": "تحميل APK", "install.later": "من بعد",
      "install.steps": "من بعد التحميل: افتح الملف ← Install ← إلا طلب منك، سمح بالتثبيت من هاد المصدر.",
      "install.toast": "بدا التحميل: nexa-1.8.apk",
      "home.hi": "مساء الخير،", "home.bal": "الرصيد المتوفر", "home.send": "صيفط فلوس", "home.add": "زيد فلوس",
      "home.bills": "خلّص فاتورة", "home.airtime": "شحن الهاتف", "home.spend": "نظرة على المصاريف", "home.thisMonth": "هاد الشهر",
      "home.totalSpend": "مجموع المصاريف", "home.ofLimit": "من الحد الشهري", "home.recent": "آخر المعاملات", "home.seeAll": "شوف كلشي",
      "home.empty": "ما كاينش معاملات.", "home.limit": "الحد الشهري",
      "send.title": "تحويل الأموال", "send.avail": "متوفر", "send.recent": "الأخيرون", "send.new": "زيد جديد",
      "send.to": "صيفط لـ / IBAN", "send.amount": "المبلغ", "send.note": "زيد ملاحظة (اختياري)", "send.cont": "كمل",
      "send.review": "راجع التحويل", "send.confirm": "أكد وصيفط", "send.from": "من", "send.fee": "الرسوم", "send.free": "بلا رسوم",
      "send.ok": "تصيفط المبلغ.", "send.needName": "كتب اسم ولا IBAN.", "send.needAmt": "كتب مبلغ صحيح.", "send.noFunds": "الرصيد ما كافيش.",
      "bills.title": "خلّص الفواتير", "bills.elec": "الكهرباء", "bills.water": "الماء", "bills.net": "الإنترنت", "bills.mobile": "الهاتف",
      "bills.recent": "فواتير قريبة", "bills.due": "آخر أجل", "bills.pay": "خلّص", "bills.paid": "مخلصة", "bills.ok": "تخلصت الفاتورة.",
      "air.time": "شحن الهاتف", "air.num": "رقم الهاتف", "air.op": "الشبكة", "air.amt": "المبلغ", "air.custom": "مبلغ آخر",
      "air.auto": "تعبئة أوتوماتيكية كل شهر", "air.autoSub": "كيتذكر هاد الشحن الشهر الجاي", "air.go": "اشحن دابا",
      "air.ok": "تشحن التيليفون.", "air.needNum": "كتب رقم التيليفون.", "air.needAmt": "ختار مبلغ.",
      "cards.title": "بطاقاتي", "cards.freeze": "تجميد", "cards.unfreeze": "تحرير", "cards.limits": "الحدود", "cards.details": "التفاصيل", "cards.topup": "تعبئة",
      "cards.month": "مصاريف الشهر", "cards.activity": "آخر عمليات البطاقة", "cards.features": "خصائص البطاقة", "cards.online": "الدفع أونلاين", "cards.contactless": "الدفع بلا لمس",
      "cards.atm": "سحب من ATM", "cards.intl": "الدفع الدولي", "cards.secure": "البطاقة محمية", "cards.secureSub": "التشفير مطبق على كل عملية.",
      "cards.frozen": "البطاقة مجمدة — العمليات موقوفة.", "cards.frozenOn": "تجلدت البطاقة.", "cards.frozenOff": "تحررت البطاقة.",
      "tx.title": "المعاملات", "tx.all": "الكل", "tx.in": "داخل", "tx.out": "خارج", "tx.none": "ما لقيتش معاملات.",
      "an.title": "التحليلات", "an.byMonth": "المصاريف على 6 شهور", "an.byCat": "فين مشاو الفلوس", "an.avg": "المعدل الشهري", "an.count": "عدد العمليات", "an.top": "أكبر المصاريف هاد الشهر",
      "rc.title": "الوصل", "rc.ok": "تم التحويل", "rc.to": "أُرسل إلى", "rc.bank": "البنكة", "rc.id": "رقم العملية",
      "rc.date": "التاريخ والساعة", "rc.status": "الحالة", "rc.done": "مكتملة · مؤمّنة", "rc.home": "رجع للرئيسية",
      "rc.dl": "تحميل الوصل", "rc.share": "شارك", "rc.shared": "تنسخ الوصل.", "rc.paid": "خلّص",
      "add.title": "زيد فلوس", "add.src": "من فين", "add.go": "زيد للرصيد", "add.ok": "تزادت الفلوس للرصيد.",
      "pf.title": "الحساب", "pf.info": "المعلومات الشخصية", "pf.name": "الاسم", "pf.email": "الإيميل", "pf.phone": "التيليفون",
      "pf.city": "المدينة", "pf.save": "حفظ", "pf.saved": "تحفظت المعلومات.", "pf.prefs": "الإعدادات", "pf.lang": "اللغة",
      "pf.logout": "خروج", "pf.member": "عضو منذ", "pf.plan": "خطة", "pf.planV": "ديمو",
      "sec.title": "الأمان", "sec.bio": "الدخول بالبصمة", "sec.bioSub": "WebAuthn إلا كان الجهاز كيدعمو",
      "sec.2fa": "التحقق بخطوتين", "sec.2faSub": "تحقق زايد فالأجهزة الجديدة", "sec.alerts": "تنبيهات", "sec.alertsSub": "قول ليا ملي كتمشي ولا كتجيك فلوس",
      "sec.pin": "بدل رمز الدخول", "sec.pinSub": "4 أرقام", "sec.dev": "الأجهزة", "sec.devSub": "هاد المتصفح", "sec.lock": "قفل أوتوماتيكي",
      "sec.lockSub": "ملي كتبقى بلا حركة", "sec.now": "دابا", "sec.bioNo": "هاد المتصفح ما كيدعمش البصمة.",
      "sec.bioOk": "تفعلت البصمة.", "sec.bioFail": "ما قدرناش نفعلو البصمة.", "sec.pinOk": "تبدل رمز الدخول.",
      "sec.pinLen": "الرمز خاصو 4 أرقام.", "day": "في اليوم", "num": "الرقم", "expiry": "الصلاحية", "status": "الحالة", "frozen": "مجمدة", "active": "نشيطة", "on": "مفعل", "off": "موقف", "sec.newPin": "الرمز الجديد", "sec.save": "حفظ",
      "common.cancel": "إلغاء", "common.confirm": "أكد", "common.close": "إغلاق", "common.back": "رجوع",
      "proto": "نموذج تصميم (prototype) — ماشي بنكة مرخصة، ما كاينش تأمين على الودائع. البيانات ديمو.",
      "cur": "دولار"
    },
    en: {
      "nav.home": "Home", "nav.cards": "Cards", "nav.payments": "Payments", "nav.tx": "Transactions",
      "nav.analytics": "Analytics", "nav.profile": "Profile", "nav.security": "Security",
      "app.search": "Search transactions", "app.getTitle": "Want the app?", "app.getText": "Same account on Android. Direct download, no Play Store.", "app.getBtn": "Get the APK",
      "auth.head": "The bank in your pocket.", "auth.sub": "Send money, pay bills, top up airtime, manage your cards — from the browser, same account.",
      "auth.p1": "Instant transfers", "auth.p2": "Receipt for every move", "auth.p3": "Full card control", "auth.foot": "Design prototype — not a licensed bank. Demo data.",
      "auth.title": "Enter your passcode", "auth.hint": "4 digits to open the account.", "auth.bio": "Bio", "auth.del": "Del",
      "auth.bioUse": "Use fingerprint / face", "auth.demo": "Demo passcode: <code>1234</code>", "auth.wrong": "Wrong passcode. Try again.",
      "install.title": "Want the Nexa app?", "install.body": "Install it straight from here — no Play Store, no account.",
      "install.cta": "Download APK", "install.later": "Not now",
      "install.steps": "After download: open the file → Install → allow installs from this source if asked.",
      "install.toast": "Download started: nexa-1.8.apk",
      "home.hi": "Good afternoon,", "home.bal": "Available Balance", "home.send": "Send Money", "home.add": "Add Money",
      "home.bills": "Pay Bills", "home.airtime": "Airtime", "home.spend": "Spending Overview", "home.thisMonth": "This Month",
      "home.totalSpend": "Total Spending", "home.ofLimit": "of your monthly limit", "home.recent": "Recent Transactions", "home.seeAll": "See All",
      "home.empty": "No transactions yet.", "home.limit": "Monthly limit",
      "send.title": "Send Money", "send.avail": "Available", "send.recent": "Recent", "send.new": "Add New",
      "send.to": "Send to / IBAN", "send.amount": "Amount", "send.note": "Add a note (optional)", "send.cont": "Continue",
      "send.review": "Review transfer", "send.confirm": "Confirm and send", "send.from": "From", "send.fee": "Fee", "send.free": "Free",
      "send.ok": "Money sent.", "send.needName": "Enter a name or IBAN.", "send.needAmt": "Enter a valid amount.", "send.noFunds": "Not enough balance.",
      "bills.title": "Pay Bills", "bills.elec": "Electricity", "bills.water": "Water", "bills.net": "Internet", "bills.mobile": "Mobile",
      "bills.recent": "Recent Bills", "bills.due": "Due", "bills.pay": "Pay", "bills.paid": "Paid", "bills.ok": "Bill paid.",
      "air.time": "Buy Airtime", "air.num": "Phone number", "air.op": "Operator", "air.amt": "Amount", "air.custom": "Enter Amount",
      "air.auto": "Auto-Recharge Monthly", "air.autoSub": "Remembers this top-up for next month", "air.go": "Recharge Now",
      "air.ok": "Airtime sent.", "air.needNum": "Enter a phone number.", "air.needAmt": "Pick an amount.",
      "cards.title": "My Cards", "cards.freeze": "Freeze", "cards.unfreeze": "Unfreeze", "cards.limits": "Limits", "cards.details": "Details", "cards.topup": "Top Up",
      "cards.month": "Monthly Spending", "cards.activity": "Recent card activity", "cards.features": "Card Features", "cards.online": "Online Payments", "cards.contactless": "Contactless Payments",
      "cards.atm": "ATM Withdrawals", "cards.intl": "International Payments", "cards.secure": "Your card is secure", "cards.secureSub": "Protected by advanced encryption.",
      "cards.frozen": "Card frozen — payments are blocked.", "cards.frozenOn": "Card frozen.", "cards.frozenOff": "Card unfrozen.",
      "tx.title": "Transactions", "tx.all": "All", "tx.in": "Money in", "tx.out": "Money out", "tx.none": "No transactions found.",
      "an.title": "Analytics", "an.byMonth": "Spending, last 6 months", "an.byCat": "Where the money went", "an.avg": "Monthly average", "an.count": "Transactions", "an.top": "Biggest spend this month",
      "rc.title": "Receipt", "rc.ok": "Transfer Successful", "rc.to": "Sent to", "rc.bank": "Bank", "rc.id": "Transaction ID",
      "rc.date": "Date & Time", "rc.status": "Status", "rc.done": "Completed · Secured", "rc.home": "Back to Home",
      "rc.dl": "Download Receipt", "rc.share": "Share", "rc.shared": "Receipt copied.", "rc.paid": "Paid",
      "add.title": "Add Money", "add.src": "From", "add.go": "Add to balance", "add.ok": "Money added.",
      "pf.title": "Profile", "pf.info": "Personal information", "pf.name": "Name", "pf.email": "Email", "pf.phone": "Phone",
      "pf.city": "City", "pf.save": "Save", "pf.saved": "Saved.", "pf.prefs": "Preferences", "pf.lang": "Language",
      "pf.logout": "Log out", "pf.member": "Member since", "pf.plan": "Plan", "pf.planV": "Demo",
      "sec.title": "Security", "sec.bio": "Fingerprint login", "sec.bioSub": "WebAuthn when the device supports it",
      "sec.2fa": "Two-Factor Authentication (2FA)", "sec.2faSub": "Extra check on new devices", "sec.alerts": "Alert notifications", "sec.alertsSub": "Tell me when money moves in or out",
      "sec.pin": "Change Passcode / PIN", "sec.pinSub": "4 digits", "sec.dev": "Device Management", "sec.devSub": "This browser", "sec.lock": "Auto-Lock Timer",
      "sec.lockSub": "After no activity", "sec.now": "Immediately", "sec.bioNo": "This browser does not support biometrics.",
      "sec.bioOk": "Fingerprint login enabled.", "sec.bioFail": "Could not enable biometrics.", "sec.pinOk": "Passcode changed.",
      "sec.pinLen": "Passcode must be 4 digits.", "day": "per day", "num": "Number", "expiry": "Expiry", "status": "Status", "frozen": "Frozen", "active": "Active", "on": "On", "off": "Off", "sec.newPin": "New passcode", "sec.save": "Save",
      "common.cancel": "Cancel", "common.confirm": "Confirm", "common.close": "Close", "common.back": "Back",
      "proto": "Design prototype — not a licensed bank, no deposit insurance. Demo data.",
      "cur": "USD"
    }
  };
  function t(k) { var d = I18N[state.lang] || I18N.ar; return d[k] || I18N.en[k] || k; }

  /* ---------------- helpers ---------------- */
  var KEY = "nexa.web.v1";
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(v, abs) {
    var n = Math.abs(Number(v) || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (abs || v >= 0 ? "" : "-") + "$" + n;
  }
  function moneyIn(v) { return money(v, true); }
  function ltr(s) { return '<span dir="ltr" style="display:inline-block">' + s + "</span>"; }
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(iso) {
    var d = new Date(iso), n = new Date();
    var same = d.toDateString() === n.toDateString();
    if (same) return state.lang === "ar" ? "اليوم" : "Today";
    var y = new Date(n.getTime() - 864e5);
    if (d.toDateString() === y.toDateString()) return state.lang === "ar" ? "البارح" : "Yesterday";
    return MON[d.getMonth()] + " " + d.getDate();
  }
  function fmtFull(iso) {
    var d = new Date(iso), h = d.getHours(), m = d.getMinutes();
    var ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
    return MON[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear() + " · " + (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }
  function txId() { return "NX" + String(Math.floor(Math.random() * 90000000) + 10000000); }
  var CAT = {
    subscription: { ar: "اشتراك", en: "Subscription" }, dining: { ar: "ماكلة", en: "Dining" },
    groceries: { ar: "السوق", en: "Groceries" }, bills: { ar: "فواتير", en: "Bills" },
    airtime: { ar: "شحن", en: "Airtime" }, housing: { ar: "السكن", en: "Housing" },
    income: { ar: "دخل", en: "Income" }, transfer: { ar: "تحويل", en: "Transfer" }
  };
  function cat(k) { var c = CAT[k] || CAT.transfer; return c[state.lang] || c.en; }

  /* ---------------- state ---------------- */
  function seed() {
    var now = new Date(), Y = now.getFullYear(), M = now.getMonth();
    function at(mb, day, h, m) { return new Date(Y, M - mb, day, h || 12, m || 0).toISOString(); }
    var today = new Date(); today.setHours(9, 20, 0, 0);
    return {
      lang: "ar", pin: "1234",
      profile: { name: "Alex Morgan", email: "alex.morgan@nexa.app", phone: "+212 6 42 69 53 29", city: "Casablanca", since: "2025" },
      balance: 15245.00,
      monthlyLimit: 7726.19,
      card: { last4: "2038", exp: "05/29", frozen: false, features: { online: true, contactless: true, atm: true, intl: false } },
      settings: { biometric: false, twofa: false, alerts: true, autoLock: "Immediately" },
      bills: [
        { id: "b1", type: "net", amount: 250, due: "Dec 17", paid: false },
        { id: "b2", type: "elec", amount: 85, due: "Dec 20", paid: false },
        { id: "b3", type: "water", amount: 45, due: "Dec 25", paid: false }
      ],
      airtime: { operator: "MTN", auto: false },
      recipients: [{ id: "r1", name: "Sarah Johnson", initials: "SJ" }],
      history: [2180, 2540, 2890, 3050, 2980, 0],
      tx: [
        { id: "NX00000012", name: "Netflix", cat: "subscription", amount: -15.99, date: today.toISOString(), icon: "play" },
        { id: "NX00000011", name: "Le Cabestan", cat: "dining", amount: -189.00, date: at(0, 13, 20, 40), icon: "utensils" },
        { id: "NX00000010", name: "Carrefour", cat: "groceries", amount: -84.20, date: at(0, 12, 18, 10), icon: "cart" },
        { id: "NX00000009", name: "Café Hicham", cat: "dining", amount: -12.31, date: at(0, 10, 10, 5), icon: "utensils" },
        { id: "NX00000008", name: "Spotify", cat: "subscription", amount: -11.00, date: at(0, 9, 8, 0), icon: "music" },
        { id: "NX00000007", name: "Marjane", cat: "groceries", amount: -132.50, date: at(0, 8, 17, 30), icon: "cart" },
        { id: "NX00000006", name: "Airtime · MTN", cat: "airtime", amount: -20.00, date: at(0, 5, 19, 0), icon: "phone" },
        { id: "NX00000005", name: "Water bill", cat: "bills", amount: -45.00, date: at(0, 3, 11, 0), icon: "receipt" },
        { id: "NX00000004", name: "Internet bill", cat: "bills", amount: -250.00, date: at(0, 2, 11, 0), icon: "receipt" },
        { id: "NX00000003", name: "Electricity bill", cat: "bills", amount: -85.00, date: at(0, 1, 11, 0), icon: "receipt" },
        { id: "NX00000002", name: "Rent", cat: "housing", amount: -2400.00, date: at(0, 1, 9, 0), icon: "building" },
        { id: "NX00000001", name: "Salary", cat: "income", amount: 4200.00, date: at(0, 1, 8, 30), icon: "arrowIn" },
        { id: "NX00000000", name: "Sarah Johnson", cat: "transfer", amount: 500.00, date: at(1, 20, 14, 0), icon: "arrowIn" }
      ]
    };
  }
  var state;
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return seed();
      var s = JSON.parse(raw), d = seed();
      for (var k in d) if (!(k in s)) s[k] = d[k];
      return s;
    } catch (e) { return seed(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function spendMonth() {
    var n = new Date();
    return state.tx.filter(function (x) {
      var d = new Date(x.date);
      return x.amount < 0 && d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
    }).reduce(function (a, x) { return a + Math.abs(x.amount); }, 0);
  }
  function pct() { return Math.min(100, Math.round(spendMonth() / state.monthlyLimit * 100)); }
  function byCat() {
    var n = new Date(), o = {};
    state.tx.forEach(function (x) {
      var d = new Date(x.date);
      if (x.amount < 0 && d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear()) o[x.cat] = (o[x.cat] || 0) + Math.abs(x.amount);
    });
    return Object.keys(o).map(function (k) { return { k: k, v: o[k] }; }).sort(function (a, b) { return b.v - a.v; });
  }
  function addTx(o) { state.tx.unshift(o); }

  /* ---------------- toast / sheet ---------------- */
  function toast(msg, err) {
    var w = $("#toasts"), d = document.createElement("div");
    d.className = "toast" + (err ? " err" : "");
    d.innerHTML = icon(err ? "info" : "check") + "<span>" + esc(msg) + "</span>";
    w.appendChild(d);
    setTimeout(function () { d.style.opacity = "0"; d.style.transition = "opacity .3s"; }, 2600);
    setTimeout(function () { d.remove(); }, 3000);
  }
  var sheetOpen = false;
  function sheet(html) {
    var s = $("#sheet");
    s.innerHTML = '<div class="handle"></div>' + html;
    s.classList.add("on"); $("#scrim").classList.add("on"); sheetOpen = true;
    bindSheet();
  }
  function closeSheet() {
    $("#sheet").classList.remove("on"); $("#scrim").classList.remove("on"); sheetOpen = false;
    $("#sheet").innerHTML = "";
  }
  function bindSheet() {
    $$("[data-close]", $("#sheet")).forEach(function (b) { b.onclick = closeSheet; });
  }

  /* ---------------- navigation ---------------- */
  var NAV = [
    { id: "home", icon: "home", key: "nav.home" },
    { id: "cards", icon: "cards", key: "nav.cards" },
    { id: "payments", icon: "payments", key: "nav.payments" },
    { id: "tx", icon: "receipt", key: "nav.tx" },
    { id: "analytics", icon: "analytics", key: "nav.analytics" },
    { id: "profile", icon: "user", key: "nav.profile" },
    { id: "security", icon: "shield", key: "nav.security" }
  ];
  var TABS = ["home", "cards", "payments", "analytics", "profile"];
  var TITLES = {
    home: "nav.home", cards: "cards.title", payments: "nav.payments", send: "send.title", bills: "bills.title",
    airtime: "air.title", tx: "tx.title", analytics: "an.title", profile: "pf.title", security: "sec.title",
    add: "add.title", receipt: "rc.title"
  };
  var route = "home", param = null;

  function go(r, p) { route = r; param = p || null; render(); window.scrollTo(0, 0); }
  function renderShell() {
    var html = "";
    NAV.forEach(function (n) {
      var on = route === n.id || (n.id === "payments" && ["send", "bills", "airtime", "add"].indexOf(route) >= 0);
      html += '<a href="#' + n.id + '" data-go="' + n.id + '" class="' + (on ? "on" : "") + '">' + icon(n.icon) + "<span>" + t(n.key) + "</span></a>";
    });
    $("#side-nav").innerHTML = html;
    var tb = "";
    TABS.forEach(function (id) {
      var n = NAV.filter(function (x) { return x.id === id; })[0];
      var on = route === id || (id === "payments" && ["send", "bills", "airtime", "add", "payments"].indexOf(route) >= 0);
      tb += '<a href="#' + id + '" data-go="' + id + '" class="' + (on ? "on" : "") + '">' + icon(n.icon) + "<span>" + t(n.key) + "</span></a>";
    });
    $("#tabbar").innerHTML = tb;
    $("#page-title").textContent = t(TITLES[route] || "nav.home");
    var ini = (state.profile.name || "Nexa").split(" ").map(function (s) { return s[0]; }).join("").slice(0, 2).toUpperCase();
    $("#top-av").textContent = ini;
    $("#who-av").textContent = ini;
    $("#who-nm").textContent = state.profile.name;
    $("#who-em").textContent = state.profile.email;
    $("#app-lang").textContent = state.lang === "ar" ? "EN" : "ع";
    $$("[data-i18n]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    bindGo();
  }
  function bindGo() {
    $$("[data-go]").forEach(function (el) {
      el.onclick = function (e) { e.preventDefault(); go(el.getAttribute("data-go")); };
    });
  }

  /* ---------------- shared bits ---------------- */
  function donut(p, size) {
    var r = 40, c = 2 * Math.PI * r, on = Math.max(2, Math.min(100, p)) / 100 * c;
    return '<div class="donut" style="width:' + (size || 92) + "px;height:" + (size || 92) + 'px">' +
      '<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="' + r + '" fill="none" stroke="#E9F4EE" stroke-width="11"/>' +
      '<circle cx="50" cy="50" r="' + r + '" fill="none" stroke="#14603F" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + on.toFixed(1) + " " + c.toFixed(1) + '"/></svg>' +
      '<span class="mid">' + icon("cards") + "</span></div>";
  }
  function txRow(x) {
    var av = x.initials ? '<span class="av dark">' + esc(x.initials) + "</span>" : '<span class="av">' + icon(x.icon || "transfer") + "</span>";
    return '<div class="row click" data-tx="' + esc(x.id) + '">' + av +
      '<span class="t"><b>' + esc(x.name) + "</b><span>" + esc(cat(x.cat)) + "</span></span>" +
      '<span class="amt ' + (x.amount < 0 ? "out" : "in") + '">' + ltr((x.amount < 0 ? "-" : "+") + moneyIn(x.amount)) +
      "<small>" + esc(fmtDate(x.date)) + "</small></span></div>";
  }
  function bindTxRows(root) {
    $$("[data-tx]", root || document).forEach(function (el) {
      el.onclick = function () { var id = el.getAttribute("data-tx"); var x = state.tx.filter(function (o) { return o.id === id; })[0]; if (x) openTx(x); };
    });
  }
  function openTx(x) {
    sheet("<h3>" + esc(x.name) + '</h3><p class="sub">' + esc(cat(x.cat)) + " · " + esc(fmtFull(x.date)) + "</p>" +
      '<div class="kv"><dt>' + t("rc.amount") + '</dt><dd class="num">' + ltr((x.amount < 0 ? "-" : "+") + moneyIn(x.amount)) + "</dd></div>" +
      '<div class="kv"><dt>' + t("rc.id") + '</dt><dd class="num">' + ltr(esc(x.id)) + "</dd></div>" +
      '<div class="kv"><dt>' + t("rc.status") + "</dt><dd><span class='badge'>" + t("rc.done") + "</span></dd></div>" +
      '<button class="btn btn-ghost btn-block" style="margin-top:16px" data-close>' + t("common.close") + "</button>");
  }

  /* ---------------- views ---------------- */
  function viewHome() {
    var spend = spendMonth(), p = pct(), rec = state.tx.slice(0, 5);
    var d = new Date();
    var greet = t("home.hi") + " " + esc(state.profile.name.split(" ")[0]);
    return '<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px;flex-wrap:wrap">' +
        '<div><div style="font-size:13px;color:var(--muted)">' + greet + "</div>" +
        '<div style="font-size:22px;font-weight:700;letter-spacing:-.4px">' + esc(money(state.balance)) + " <span style='font-size:12px;font-weight:600;color:var(--muted)'>" + t("cur") + "</span></div></div>" +
        '<div style="font-size:12px;color:var(--muted)">' + MON[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear() + "</div></div>" +
      '<div class="grid g-home"><div>' +
        '<div class="balance"><div class="row"><span class="bank">' + icon("markW") + "Nexa Bank</span><span class=\"wave\"><i></i><i></i><i></i></span></div>" +
          '<div class="label">' + t("home.bal") + "</div>" +
          '<div class="amt">' + money(state.balance).replace(/(\.\d{2})$/, "<small>$1</small>") + "</div>" +
          '<div class="foot"><span dir="ltr">•••• ' + esc(state.card.last4) + " · Exp. " + esc(state.card.exp) + '</span><span style="display:flex;align-items:center;gap:8px"><span class="chip"></span><span class="brandmark" style="font-size:11px">VISA</span></span></div>' +
        "</div>" +
        '<div class="quick">' +
          '<button data-go="send"><span class="ic">' + icon("send") + "</span><span>" + t("home.send") + "</span></button>" +
          '<button data-go="add"><span class="ic">' + icon("plus") + "</span><span>" + t("home.add") + "</span></button>" +
          '<button data-go="bills"><span class="ic">' + icon("receipt") + "</span><span>" + t("home.bills") + "</span></button>" +
          '<button data-go="airtime"><span class="ic">' + icon("phone") + "</span><span>" + t("home.airtime") + "</span></button>" +
        "</div>" +
        '<div class="card pad" style="margin-top:18px">' +
          '<div class="sec-title"><h2>' + t("home.recent") + '</h2><button data-go="tx">' + t("home.seeAll") + icon("chev") + "</button></div>" +
          '<div class="list">' + (rec.length ? rec.map(txRow).join("") : '<div class="empty">' + t("home.empty") + "</div>") + "</div>" +
        "</div>" +
      "</div><div>" +
        '<div class="card pad"><div class="sec-title"><h2>' + t("home.spend") + "</h2><span class='muted' style='font-size:12px'>" + t("home.thisMonth") + "</span></div>" +
          '<div class="spend">' + donut(p) + "<div><div class=\"big\">" + money(spend) + "</div>" +
          '<div class="cap">' + t("home.totalSpend") + '</div><div class="delta">' + icon("arrowOut") + "12%</div></div></div>" +
          '<div class="progress"><i style="width:' + p + '%"></i></div>' +
          '<div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--muted);margin-top:8px"><span>' + p + "% " + t("home.ofLimit") + "</span><span class='num'>" + money(state.monthlyLimit) + "</span></div>" +
        "</div>" +
        '<div class="card pad" style="margin-top:18px">' +
          '<div class="sec-title"><h2>' + t("app.getTitle") + "</h2></div>" +
          '<p style="font-size:13px;color:var(--ink-2);line-height:1.8">' + t("app.getText") + "</p>" +
          '<a class="btn btn-primary btn-block" style="margin-top:14px" href="assets/apk/nexa-1.8.apk" download="nexa-1.8.apk">' + icon("download") + t("install.cta") + "</a>" +
          '<p class="note-small">' + t("install.steps") + "</p>" +
        "</div>" +
        '<div class="notice" style="margin-top:18px">' + icon("info") + "<span>" + t("proto") + "</span></div>" +
      "</div></div>";
  }

  function viewSend() {
    var recips = state.recipients.map(function (r) {
      return '<button class="chip-btn" data-rec="' + esc(r.name) + '">' + esc(r.initials) + " " + esc(r.name) + "</button>";
    }).join("");
    return '<div style="max-width:560px">' +
      '<div class="card pad">' +
      '<div class="sec-title"><h2>' + t("send.title") + '</h2><span class="muted" style="font-size:12px">' + t("send.avail") + ": <b class='num'>" + money(state.balance) + "</b></span></div>" +
      '<div style="font-size:12px;font-weight:600;color:var(--ink-2);margin:6px 0 8px">' + t("send.recent") + "</div>" +
      '<div class="chips" style="margin-bottom:18px">' + recips + '<button class="chip-btn" data-rec="">' + icon("plus") + t("send.new") + "</button></div>" +
      '<div class="field"><label>' + t("send.to") + "</label><div class='inp'>" + icon("user") +
        '<input id="s-to" placeholder="' + esc(state.recipients[0] ? state.recipients[0].name : "Name / IBAN") + '" value="' + esc(state.recipients[0] ? state.recipients[0].name : "") + '"></div></div>' +
      '<div class="field"><label>' + t("send.amount") + "</label><div class='inp'>" + icon("tag") +
        '<input id="s-amt" type="number" min="0" step="0.01" inputmode="decimal" placeholder="0.00"><span class="suffix">USD</span></div></div>' +
      '<div class="field"><label>' + t("send.note") + "</label><div class='inp'>" + icon("receipt") +
        '<input id="s-note" placeholder="' + esc(t("send.note")) + '"></div></div>' +
      '<button class="btn btn-primary btn-block" id="s-go">' + t("send.cont") + "</button>" +
      '<p class="note-small">' + t("proto") + "</p>" +
      "</div></div>";
  }

  function viewBills() {
    var tiles = [["net", "wifi", "bills.net"], ["elec", "bolt", "bills.elec"], ["water", "drop", "bills.water"], ["mobile", "phone", "bills.mobile"]]
      .map(function (x) { return '<div class="tile' + (x[0] === "mobile" ? "" : "") + '" data-tile="' + x[0] + '">' + icon(x[1]) + "<span>" + t(x[2]) + "</span></div>"; }).join("");
    var rows = state.bills.map(function (b) {
      return '<div class="row"><span class="av">' + icon(b.type === "elec" ? "bolt" : b.type === "water" ? "drop" : "wifi") + "</span>" +
        '<span class="t"><b>' + t("bills." + b.type) + "</b><span>" + t("bills.due") + " " + esc(b.due) + "</span></span>" +
        (b.paid ? '<span class="badge">' + t("bills.paid") + "</span>" :
          '<button class="btn btn-primary btn-sm" data-pay="' + b.id + '">' + t("bills.pay") + "</button>") +
        '<span class="amt out" style="margin-inline-start:8px">' + ltr(moneyIn(b.amount)) + "</span></div>";
    }).join("");
    return '<div style="max-width:640px">' +
      '<div class="card pad"><div class="sec-title"><h2>' + t("bills.title") + '</h2><span class="muted" style="font-size:12px">' + t("send.avail") + ": <b class='num'>" + money(state.balance) + "</b></span></div>" +
      '<div class="tiles-4">' + tiles + "</div>" +
      '<div style="font-size:12px;font-weight:600;color:var(--ink-2);margin:22px 0 4px">' + t("bills.recent") + "</div>" +
      '<div class="list">' + rows + "</div></div></div>";
  }

  function viewAirtime() {
    var ops = [["MTN", "#F5C518"], ["Airtel", "#E23A2E"], ["Orange", "#F58220"]].map(function (o) {
      return '<button class="chip-btn' + (state.airtime.operator === o[0] ? " on" : "") + '" data-op="' + o[0] + '"><span class="op" style="background:' + o[1] + '"></span>' + o[0] + "</button>";
    }).join("");
    var amts = [5, 10, 20, 50, 100].map(function (a) {
      return '<button class="chip-btn' + (a === 20 ? " on" : "") + '" data-amt="' + a + '">$' + a + "</button>";
    }).join("");
    return '<div style="max-width:560px"><div class="card pad">' +
      '<div class="sec-title"><h2>' + t("air.time") + '</h2><span class="muted" style="font-size:12px">' + t("send.avail") + ": <b class='num'>" + money(state.balance) + "</b></span></div>" +
      '<div class="field"><label>' + t("air.num") + "</label><div class='inp'>" + icon("phone") +
        '<input id="a-num" type="tel" value="' + esc(state.profile.phone) + '" placeholder="+212 6 00 00 00 00"></div></div>' +
      '<div class="field"><label>' + t("air.op") + "</label><div class='chips'>" + ops + "</div></div>" +
      '<div class="field"><label>' + t("air.amt") + '</label><div class="chips" id="a-amts">' + amts +
        '<button class="chip-btn" data-amt="custom">' + t("air.custom") + "</button></div>" +
        '<div class="inp hidden" id="a-custom" style="margin-top:10px">' + icon("tag") + '<input id="a-cust" type="number" min="1" step="1" placeholder="0.00"><span class="suffix">USD</span></div></div>' +
      '<div class="switch-row"><span class="t"><b>' + t("air.auto") + "</b><span>" + t("air.autoSub") + '</span></span><button class="toggle' + (state.airtime.auto ? " on" : "") + '" id="a-auto"><i></i></button></div>' +
      '<button class="btn btn-primary btn-block" id="a-go" style="margin-top:18px">' + t("air.go") + "</button></div></div>";
  }

  function viewCards() {
    var c = state.card, f = c.features;
    var feats = [["online", "cards.online"], ["contactless", "cards.contactless"], ["atm", "cards.atm"], ["intl", "cards.intl"]].map(function (x) {
      return '<div class="switch-row"><span class="t"><b>' + t(x[1]) + '</b></span><button class="toggle' + (f[x[0]] ? " on" : "") + '" data-feat="' + x[0] + '"><i></i></button></div>';
    }).join("");
    return '<div class="grid grid-split">' +
      '<div><div class="cardvis' + (c.frozen ? " frozen" : "") + '">' +
        '<div class="top"><span class="bank">' + icon("markW") + 'Nexa Bank</span><span class="wave"><i></i><i></i><i></i></span></div>' +
        '<div class="num" dir="ltr">•••• •••• •••• ' + esc(c.last4) + "</div>" +
        '<div class="bot"><span class="nm">' + esc(state.profile.name) + '</span><span class="brandmark">VISA</span></div></div>' +
        (c.frozen ? '<div class="notice" style="margin-top:14px">' + icon("snow") + "<span>" + t("cards.frozen") + "</span></div>" : "") +
        '<div class="card-actions">' +
          '<button data-card="freeze">' + icon(c.frozen ? "check" : "snow") + "<span>" + t(c.frozen ? "cards.unfreeze" : "cards.freeze") + "</span></button>" +
          '<button data-card="limits">' + icon("bars") + "<span>" + t("cards.limits") + "</span></button>" +
          '<button data-card="details">' + icon("eye") + "<span>" + t("cards.details") + "</span></button>" +
          '<button data-card="topup" data-go="add">' + icon("plus") + "<span>" + t("cards.topup") + "</span></button>" +
        "</div>" +
        '<div class="card pad" style="margin-top:18px"><div class="sec-title"><h2>' + t("cards.month") + '</h2><span class="num" dir="ltr" style="font-size:12px">' + money(spendMonth()) + " / " + money(state.monthlyLimit) + "</span></div>" +
          '<div class="progress"><i style="width:' + pct() + '%"></i></div>' +
          '<div style="font-size:11.5px;color:var(--muted);margin-top:8px">' + pct() + "% " + t("home.ofLimit") + "</div></div>" +
      "</div>" +
      '<div><div class="card pad"><div class="sec-title"><h2>' + t("cards.features") + "</h2></div>" + feats + "</div>" +
        '<div class="notice" style="margin-top:18px">' + icon("shield") + "<div><b>" + t("cards.secure") + "</b><div style='font-size:12px'>" + t("cards.secureSub") + "</div></div></div>" +
        '<div class="card pad" style="margin-top:18px"><div class="sec-title"><h2>' + t("cards.activity") + '</h2><button data-go="tx">' + t("home.seeAll") + icon("chev") + "</button></div>" +
        '<div class="list">' + state.tx.slice(0, 4).map(txRow).join("") + "</div></div>" +
      "</div></div>";
  }

  function viewReceipt() {
    var x = state.tx.filter(function (o) { return o.id === param; })[0] || state.tx[0];
    if (!x) return '<div class="empty">' + t("home.empty") + "</div>";
    var isOut = x.amount < 0;
    return '<div class="receipt"><div class="card pad">' +
      '<div class="ok">' + icon("check") + "</div>" +
      "<h2>" + t(isOut ? "rc.ok" : "rc.paid") + "</h2>" +
      '<div class="amt" dir="ltr">' + (isOut ? "-" : "+") + moneyIn(x.amount) + "</div>" +
      '<div class="to">' + t("rc.to") + " " + esc(x.name) + "</div>" +
      '<div class="divider"></div>' +
      '<dl style="margin:0">' +
        '<div class="kv"><dt>' + t("rc.to") + "</dt><dd>" + esc(x.name) + "</dd></div>" +
        '<div class="kv"><dt>' + t("rc.bank") + "</dt><dd>Nexa Bank</dd></div>" +
        '<div class="kv"><dt>' + t("rc.id") + "</dt><dd class='num'>" + esc(x.id) + "</dd></div>" +
        '<div class="kv"><dt>' + t("rc.date") + '</dt><dd class="num">' + ltr(esc(fmtFull(x.date))) + "</dd></div>" +
        '<div class="kv"><dt>' + t("rc.status") + "</dt><dd><span class='badge'>" + t("rc.done") + "</span></dd></div>" +
      "</dl>" +
      '<button class="btn btn-primary btn-block" style="margin-top:18px" data-go="home">' + t("rc.home") + "</button>" +
      '<div class="two-col" style="margin-top:10px">' +
        '<button class="btn btn-ghost" id="rc-dl">' + icon("download") + t("rc.dl") + "</button>" +
        '<button class="btn btn-ghost" id="rc-sh">' + icon("share") + t("rc.share") + "</button>" +
      "</div>" +
      '<p class="note-small">' + t("proto") + "</p>" +
      "</div></div>";
  }

  function viewTx() {
    var q = ($("#global-search") && $("#global-search").value || "").toLowerCase();
    var f = viewTx.filter || "all";
    var list = state.tx.filter(function (x) {
      if (f === "in" && x.amount < 0) return false;
      if (f === "out" && x.amount > 0) return false;
      if (q && (x.name + " " + cat(x.cat) + " " + x.id).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    var chips = [["all", "tx.all"], ["in", "tx.in"], ["out", "tx.out"]].map(function (c) {
      return '<button class="chip-btn' + (f === c[0] ? " on" : "") + '" data-filter="' + c[0] + '">' + t(c[1]) + "</button>";
    }).join("");
    return '<div class="card pad"><div class="sec-title"><h2>' + t("tx.title") + '</h2><span class="muted" style="font-size:12px">' + list.length + " · " + t("an.count") + "</span></div>" +
      '<div class="chips" style="margin-bottom:10px">' + chips + "</div>" +
      '<div class="list">' + (list.length ? list.map(txRow).join("") : '<div class="empty">' + icon("receipt") + t("tx.none") + "</div>") + "</div></div>";
  }

  function viewAnalytics() {
    var spend = spendMonth();
    var hist = state.history.slice(0, 5).concat([spend]);
    var max = Math.max.apply(null, hist) || 1;
    var n = new Date();
    var bars = hist.map(function (v, i) {
      var m = (n.getMonth() - (5 - i) + 12) % 12;
      return '<div class="b' + (i === 5 ? "" : " lite") + '"><i style="height:' + Math.max(8, Math.round(v / max * 132)) + 'px"></i><span>' + MON[m] + "</span></div>";
    }).join("");
    var cats = byCat(), tot = cats.reduce(function (a, c) { return a + c.v; }, 0) || 1;
    var colors = ["#14603F", "#1E7B53", "#2E9469", "#57B187", "#8FCDAE", "#C3E4D3"];
    var catHtml = cats.map(function (c, i) {
      return '<div class="cat"><span class="d" style="background:' + colors[i % colors.length] + '"></span><span class="n">' + esc(cat(c.k)) +
        '</span><span class="v">' + money(c.v) + '</span><span class="muted" style="font-size:11px;width:36px;text-align:end">' + Math.round(c.v / tot * 100) + "%</span></div>";
    }).join("");
    var avg = Math.round(hist.slice(0, 5).reduce(function (a, b) { return a + b; }, 0) / 5);
    return '<div class="grid grid-split2">' +
      '<div class="card pad"><div class="sec-title"><h2>' + t("an.byMonth") + '</h2><span class="badge">' + t("home.thisMonth") + " " + money(spend) + "</span></div>" +
      '<div class="bars">' + bars + "</div>" +
      '<div class="divider"></div><div style="display:flex;gap:26px"><div><div class="muted" style="font-size:11.5px">' + t("an.avg") + '</div><div class="num" style="font-size:19px;font-weight:700">' + money(avg) + "</div></div>" +
      '<div><div class="muted" style="font-size:11.5px">' + t("an.count") + '</div><div class="num" style="font-size:19px;font-weight:700">' + state.tx.length + "</div></div></div></div>" +
      '<div class="card pad"><div class="sec-title"><h2>' + t("an.byCat") + "</h2></div>" + catHtml + "</div></div>" +
      '<div class="card pad" style="margin-top:18px"><div class="sec-title"><h2>' + t("an.top") + '</h2><button data-go="tx">' + t("home.seeAll") + icon("chev") + "</button></div>" +
      '<div class="list">' + state.tx.filter(function (x) { return x.amount < 0; }).sort(function (a, b) { return a.amount - b.amount; }).slice(0, 5).map(txRow).join("") + "</div></div>";
  }

  function viewProfile() {
    var p = state.profile, ini = p.name.split(" ").map(function (s) { return s[0]; }).join("").slice(0, 2).toUpperCase();
    return '<div class="grid grid-split2">' +
      '<div class="card pad" style="text-align:center"><div class="avatar-lg" style="margin:6px auto 12px">' + ini + "</div>" +
        '<div style="font-size:17px;font-weight:700">' + esc(p.name) + '</div><div class="muted" style="font-size:12.5px">' + esc(p.email) + "</div>" +
        '<div style="margin-top:12px"><span class="badge">' + t("pf.plan") + " · " + t("pf.planV") + "</span></div>" +
        '<div class="divider"></div>' +
        '<div class="kv"><dt>' + t("pf.member") + '</dt><dd class="num">' + esc(p.since) + "</dd></div>" +
        '<div class="kv"><dt>' + t("pf.phone") + '</dt><dd class="num" style="font-size:12px">' + esc(p.phone) + "</dd></div>" +
        '<div class="kv"><dt>' + t("pf.city") + "</dt><dd>" + esc(p.city) + "</dd></div>" +
        '<button class="btn btn-ghost btn-block" id="pf-logout" style="margin-top:16px">' + icon("logout") + t("pf.logout") + "</button>" +
      "</div>" +
      '<div><div class="card pad"><div class="sec-title"><h2>' + t("pf.info") + "</h2></div>" +
        '<div class="two-col">' +
          '<div class="field"><label>' + t("pf.name") + "</label><div class='inp'>" + icon("user") + '<input id="p-name" value="' + esc(p.name) + '"></div></div>' +
          '<div class="field"><label>' + t("pf.email") + "</label><div class='inp'>" + icon("info") + '<input id="p-email" type="email" value="' + esc(p.email) + '"></div></div>' +
          '<div class="field"><label>' + t("pf.phone") + "</label><div class='inp'>" + icon("phone") + '<input id="p-phone" value="' + esc(p.phone) + '"></div></div>' +
          '<div class="field"><label>' + t("pf.city") + "</label><div class='inp'>" + icon("building") + '<input id="p-city" value="' + esc(p.city) + '"></div></div>' +
        "</div>" +
        '<button class="btn btn-primary" id="p-save">' + t("pf.save") + "</button></div>" +
        '<div class="card pad" style="margin-top:18px"><div class="sec-title"><h2>' + t("pf.prefs") + "</h2></div>" +
          '<div class="str" id="pf-lang"><span class="t"><b>' + t("pf.lang") + '</b><span>' + (state.lang === "ar" ? "العربية" : "English") + '</span></span>' + icon("globe", "chev") + "</div>" +
          '<div class="str" data-go="security"><span class="t"><b>' + t("nav.security") + '</b><span>' + t("sec.bioSub") + "</span></span>" + icon("chev", "chev") + "</div>" +
          '<div class="str" data-go="tx"><span class="t"><b>' + t("nav.tx") + '</b><span>' + t("home.seeAll") + "</span></span>" + icon("chev", "chev") + "</div>" +
        "</div>" +
        '<div class="notice" style="margin-top:18px">' + icon("info") + "<span>" + t("proto") + "</span></div>" +
      "</div></div>";
  }

  function viewSecurity() {
    var s = state.settings;
    var rows = [["biometric", "sec.bio", "sec.bioSub"], ["twofa", "sec.2fa", "sec.2faSub"], ["alerts", "sec.alerts", "sec.alertsSub"]].map(function (r) {
      return '<div class="switch-row"><span class="t"><b>' + t(r[1]) + "</b><span>" + t(r[2]) + '</span></span><button class="toggle' + (s[r[0]] ? " on" : "") + '" data-set="' + r[0] + '"><i></i></button></div>';
    }).join("");
    return '<div class="grid grid-split2">' +
      '<div class="card pad"><div class="sec-title"><h2>' + t("sec.title") + "</h2></div>" + rows +
        '<div class="str" id="sec-pin"><span class="t"><b>' + t("sec.pin") + "</b><span>" + t("sec.pinSub") + "</span></span>" + icon("chev", "chev") + "</div>" +
        '<div class="str"><span class="t"><b>' + t("sec.dev") + "</b><span>" + t("sec.devSub") + " · Chrome</span></span>" + icon("devices") + "</div>" +
        '<div class="str"><span class="t"><b>' + t("sec.lock") + "</b><span>" + t("sec.lockSub") + '</span></span><span class="badge grey">' + t("sec.now") + "</span></div>" +
      "</div>" +
      '<div><div class="notice">' + icon("shield") + "<div><b>" + t("cards.secure") + "</b><div style='font-size:12px'>" + t("cards.secureSub") + "</div></div></div>" +
      '<div class="notice" style="margin-top:14px">' + icon("fingerprint") + "<span>" + t("sec.bioSub") + " · WebAuthn</span></div>" +
      '<div class="notice" style="margin-top:14px">' + icon("info") + "<span>" + t("proto") + "</span></div>" +
      "</div></div>";
  }

  function viewAdd() {
    return '<div style="max-width:520px"><div class="card pad">' +
      '<div class="sec-title"><h2>' + t("add.title") + '</h2><span class="muted" style="font-size:12px">' + t("send.avail") + ": <b class='num'>" + money(state.balance) + "</b></span></div>" +
      '<div class="field"><label>' + t("send.amount") + "</label><div class='inp'>" + icon("tag") +
        '<input id="ad-amt" type="number" min="1" step="0.01" placeholder="0.00"><span class="suffix">USD</span></div></div>' +
      '<div class="field"><label>' + t("add.src") + '</label><div class="chips">' +
        '<button class="chip-btn on" data-src="bank">Bank transfer</button><button class="chip-btn" data-src="card">VISA •••• 2038</button></div></div>' +
      '<button class="btn btn-primary btn-block" id="ad-go">' + t("add.go") + "</button>" +
      '<p class="note-small">' + t("proto") + "</p></div></div>";
  }

  /* ---------------- actions ---------------- */
  function doTransfer(name, amt, note) {
    if (!(amt > 0)) return toast(t("send.needAmt"), true);
    if (amt > state.balance) return toast(t("send.noFunds"), true);
    state.balance = Math.round((state.balance - amt) * 100) / 100;
    var x = { id: txId(), name: name, cat: "transfer", amount: -amt, date: new Date().toISOString(), icon: "send" };
    addTx(x); save(); closeSheet(); go("receipt", x.id); toast(t("send.ok"));
  }
  function reviewTransfer(name, amt, note) {
    sheet("<h3>" + t("send.review") + '</h3><p class="sub">' + esc(fmtFull(new Date().toISOString())) + "</p>" +
      '<div class="kv"><dt>' + t("send.to") + "</dt><dd>" + esc(name) + "</dd></div>" +
      '<div class="kv"><dt>' + t("send.from") + "</dt><dd>Nexa Bank •••• " + esc(state.card.last4) + "</dd></div>" +
      (note ? '<div class="kv"><dt>' + t("send.note") + "</dt><dd>" + esc(note) + "</dd></div>" : "") +
      '<div class="kv"><dt>' + t("send.fee") + "</dt><dd>" + t("send.free") + "</dd></div>" +
      '<div class="kv"><dt>' + t("send.amount") + '</dt><dd class="num" style="font-size:18px">' + ltr(money(amt)) + "</dd></div>" +
      '<button class="btn btn-primary btn-block" style="margin-top:16px" id="rv-ok">' + t("send.confirm") + "</button>" +
      '<button class="btn btn-ghost btn-block" style="margin-top:8px" data-close>' + t("common.cancel") + "</button>");
    $("#rv-ok").onclick = function () { doTransfer(name, amt, note); };
  }
  function askPay(b) {
    sheet("<h3>" + t("bills.title") + '</h3><p class="sub">' + esc(t("bills." + b.type)) + " · " + esc(b.due) + "</p>" +
      '<div class="kv"><dt>' + t("send.amount") + '</dt><dd class="num" style="font-size:18px">' + ltr(money(b.amount)) + "</dd></div>" +
      '<div class="kv"><dt>' + t("send.avail") + '</dt><dd class="num">' + ltr(money(state.balance)) + "</dd></div>" +
      '<button class="btn btn-primary btn-block" style="margin-top:16px" id="bp-ok">' + t("bills.pay") + "</button>" +
      '<button class="btn btn-ghost btn-block" style="margin-top:8px" data-close>' + t("common.cancel") + "</button>");
    $("#bp-ok").onclick = function () { doPay(b); };
  }
  function doPay(b) {
    if (b.amount > state.balance) return toast(t("send.noFunds"), true);
    state.balance = Math.round((state.balance - b.amount) * 100) / 100;
    b.paid = true;
    var x = { id: txId(), name: t("bills." + b.type), cat: "bills", amount: -b.amount, date: new Date().toISOString(), icon: "receipt" };
    addTx(x); save(); closeSheet(); go("receipt", x.id); toast(t("bills.ok"));
  }
  function doAirtime(num, amt) {
    if (!num) return toast(t("air.needNum"), true);
    if (!(amt > 0)) return toast(t("air.needAmt"), true);
    if (amt > state.balance) return toast(t("send.noFunds"), true);
    state.balance = Math.round((state.balance - amt) * 100) / 100;
    var x = { id: txId(), name: "Airtime · " + state.airtime.operator, cat: "airtime", amount: -amt, date: new Date().toISOString(), icon: "phone" };
    addTx(x); save(); go("receipt", x.id); toast(t("air.ok"));
  }
  function doAdd(amt, src) {
    if (!(amt > 0)) return toast(t("send.needAmt"), true);
    state.balance = Math.round((state.balance + amt) * 100) / 100;
    var x = { id: txId(), name: src === "card" ? "Card top-up" : "Bank transfer", cat: "income", amount: amt, date: new Date().toISOString(), icon: "arrowIn" };
    addTx(x); save(); go("home"); toast(t("add.ok"));
  }
  function receiptText(x) {
    return ["NEXA — " + t("rc.title"), "", t("rc.to") + ": " + x.name, t("send.amount") + ": " + (x.amount < 0 ? "-" : "+") + moneyIn(x.amount),
      t("rc.bank") + ": Nexa Bank", t("rc.id") + ": " + x.id, t("rc.date") + ": " + fmtFull(x.date), t("rc.status") + ": " + t("rc.done"),
      "", t("proto")].join("\n");
  }
  function downloadReceipt(x) {
    var blob = new Blob([receiptText(x)], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "nexa-receipt-" + x.id + ".txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  }

  /* ---------------- view binding ---------------- */
  function bindView() {
    var v = $("#view");
    bindTxRows(v);
    var sgo = $("#s-go");
    if (sgo) {
      sgo.onclick = function () {
        var name = ($("#s-to").value || "").trim(), amt = parseFloat($("#s-amt").value || "0");
        if (!name) return toast(t("send.needName"), true);
        if (!(amt > 0)) return toast(t("send.needAmt"), true);
        reviewTransfer(name, amt, ($("#s-note").value || "").trim());
      };
    }
    $$("[data-rec]", v).forEach(function (b) {
      b.onclick = function () { var n = b.getAttribute("data-rec"); $("#s-to").value = n || ""; $("#s-to").focus(); };
    });
    $$("[data-pay]", v).forEach(function (b) {
      b.onclick = function () { var id = b.getAttribute("data-pay"); var bill = state.bills.filter(function (x) { return x.id === id; })[0]; if (bill) askPay(bill); };
    });
    $$("[data-tile]", v).forEach(function (b) {
      b.onclick = function () {
        var ty = b.getAttribute("data-tile");
        if (ty === "mobile") return go("airtime");
        var bill = state.bills.filter(function (x) { return x.type === ty && !x.paid; })[0];
        if (bill) askPay(bill);
        else toast(t("bills.paid"));
      };
    });
    var airAmt = 20;
    $$("[data-op]", v).forEach(function (b) {
      b.onclick = function () { state.airtime.operator = b.getAttribute("data-op"); save(); render(); };
    });
    $$("[data-amt]", v).forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute("data-amt");
        $$("[data-amt]", v).forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        if (a === "custom") { $("#a-custom").classList.remove("hidden"); airAmt = 0; $("#a-cust").focus(); }
        else { $("#a-custom").classList.add("hidden"); airAmt = parseFloat(a); }
      };
    });
    var aauto = $("#a-auto");
    if (aauto) aauto.onclick = function () { state.airtime.auto = !state.airtime.auto; save(); aauto.classList.toggle("on", state.airtime.auto); };
    var ago = $("#a-go");
    if (ago) ago.onclick = function () {
      var amt = airAmt || parseFloat(($("#a-cust") && $("#a-cust").value) || "0");
      doAirtime(($("#a-num").value || "").trim(), amt);
    };
    $$("[data-feat]", v).forEach(function (b) {
      b.onclick = function () { var k = b.getAttribute("data-feat"); state.card.features[k] = !state.card.features[k]; save(); render(); };
    });
    $$("[data-card]", v).forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-card");
        if (k === "freeze") { state.card.frozen = !state.card.frozen; save(); render(); toast(t(state.card.frozen ? "cards.frozenOn" : "cards.frozenOff")); }
        else if (k === "limits") sheet("<h3>" + t("cards.limits") + '</h3><p class="sub">' + money(state.monthlyLimit) + " / " + t("home.limit") + "</p>" +
          '<div class="kv"><dt>ATM</dt><dd class="num">' + ltr(money(2000) + " / " + t("day")) + "</dd></div>" +
          '<div class="kv"><dt>' + t("cards.online") + '</dt><dd class="num">' + ltr(money(5000) + " / " + t("day")) + "</dd></div>" +
          '<div class="kv"><dt>' + t("cards.intl") + "</dt><dd>" + (state.card.features.intl ? t("on") : t("off")) + "</dd></div>" +
          '<button class="btn btn-ghost btn-block" style="margin-top:16px" data-close>' + t("common.close") + "</button>");
        else if (k === "details") sheet("<h3>" + t("cards.details") + '</h3><p class="sub">' + esc(state.profile.name) + "</p>" +
          '<div class="kv"><dt>' + t("num") + '</dt><dd class="num">' + ltr("•••• •••• •••• " + esc(state.card.last4)) + "</dd></div>" +
          '<div class="kv"><dt>' + t("expiry") + '</dt><dd class="num">' + ltr(esc(state.card.exp)) + "</dd></div>" +
          '<div class="kv"><dt>' + t("status") + "</dt><dd>" + (state.card.frozen ? t("frozen") : t("active")) + "</dd></div>" +
          '<button class="btn btn-ghost btn-block" style="margin-top:16px" data-close>' + t("common.close") + "</button>");
      };
    });
    $$("[data-filter]", v).forEach(function (b) {
      b.onclick = function () { viewTx.filter = b.getAttribute("data-filter"); render(); };
    });
    var dl = $("#rc-dl"), sh = $("#rc-sh");
    var cur = state.tx.filter(function (o) { return o.id === param; })[0] || state.tx[0];
    if (dl) dl.onclick = function () { downloadReceipt(cur); };
    if (sh) sh.onclick = function () {
      var txt = receiptText(cur);
      if (navigator.share) { navigator.share({ title: "Nexa receipt", text: txt }).catch(function () {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(function () { toast(t("rc.shared")); }); }
      else toast(t("rc.shared"));
    };
    var ps = $("#p-save");
    if (ps) ps.onclick = function () {
      state.profile.name = ($("#p-name").value || "").trim() || state.profile.name;
      state.profile.email = ($("#p-email").value || "").trim();
      state.profile.phone = ($("#p-phone").value || "").trim();
      state.profile.city = ($("#p-city").value || "").trim();
      save(); render(); toast(t("pf.saved"));
    };
    var pl = $("#pf-lang");
    if (pl) pl.onclick = function () { setLang(state.lang === "ar" ? "en" : "ar"); };
    var lo = $("#pf-logout");
    if (lo) lo.onclick = function () { lock(); };
    $$("[data-set]", v).forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-set");
        if (k === "biometric" && !state.settings.biometric) {
          bioRegister().then(function () { state.settings.biometric = true; save(); render(); toast(t("sec.bioOk")); })
            .catch(function () { toast(t("sec.bioFail"), true); });
          return;
        }
        state.settings[k] = !state.settings[k]; save(); render();
      };
    });
    var pin = $("#sec-pin");
    if (pin) pin.onclick = function () {
      sheet("<h3>" + t("sec.pin") + '</h3><p class="sub">' + t("sec.pinSub") + "</p>" +
        '<div class="field"><label>' + t("sec.newPin") + '</label><div class="inp">' + icon("lock") + '<input id="np" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div></div>' +
        '<button class="btn btn-primary btn-block" id="np-ok">' + t("sec.save") + "</button>");
      $("#np-ok").onclick = function () {
        var val = ($("#np").value || "").trim();
        if (!/^\d{4}$/.test(val)) return toast(t("sec.pinLen"), true);
        state.pin = val; save(); closeSheet(); toast(t("sec.pinOk"));
      };
    };
    $$("[data-src]", v).forEach(function (b) {
      b.onclick = function () { $$("[data-src]", v).forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); };
    });
    var ad = $("#ad-go");
    if (ad) ad.onclick = function () {
      var amt = parseFloat(($("#ad-amt").value || "0"));
      var src = ($("[data-src].on", v) || {}).getAttribute ? $("[data-src].on", v).getAttribute("data-src") : "bank";
      doAdd(amt, src);
    };
  }

  /* ---------------- render ---------------- */
  function render() {
    if (!unlocked) return;
    renderShell();
    var html = "";
    if (route === "home") html = viewHome();
    else if (route === "send") html = viewSend();
    else if (route === "bills") html = viewBills();
    else if (route === "airtime") html = viewAirtime();
    else if (route === "cards") html = viewCards();
    else if (route === "tx") html = viewTx();
    else if (route === "analytics") html = viewAnalytics();
    else if (route === "profile") html = viewProfile();
    else if (route === "security") html = viewSecurity();
    else if (route === "add") html = viewAdd();
    else if (route === "receipt") html = viewReceipt();
    else if (route === "payments") html = viewPayments();
    else html = viewHome();
    $("#view").innerHTML = html;
    bindView();
    bindGo();
  }
  function viewPayments() {
    var items = [["send", "send", "send.title", "home.send"], ["bills", "receipt", "bills.title", "home.bills"],
      ["airtime", "phone", "air.title", "home.airtime"], ["add", "plus", "add.title", "home.add"]];
    return '<div style="max-width:640px"><div class="card pad"><div class="sec-title"><h2>' + t("nav.payments") + "</h2></div>" +
      '<div class="list">' + items.map(function (x) {
        return '<div class="row click" data-go="' + x[0] + '"><span class="av">' + icon(x[1]) + '</span><span class="t"><b>' + t(x[2]) + "</b><span>" + t(x[3]) + '</span></span><span class="amt" style="color:var(--muted)">' + icon("chev") + "</span></div>";
      }).join("") + "</div></div>" +
      '<div class="card pad" style="margin-top:18px"><div class="sec-title"><h2>' + t("home.recent") + "</h2></div>" +
      '<div class="list">' + state.tx.slice(0, 6).map(txRow).join("") + "</div></div></div>";
  }

  /* ---------------- language ---------------- */
  function applyStatic() {
    $$("[data-i18n]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    var lab = state.lang === "ar" ? "EN" : "ع";
    var a = $("#auth-lang"), b = $("#app-lang");
    if (a) a.textContent = lab;
    if (b) b.textContent = lab;
  }
  function setLang(l) {
    state.lang = l; save();
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    applyStatic();
    if (unlocked) render();
  }

  /* ---------------- auth ---------------- */
  var unlocked = false, buf = "", bioSupported = false;
  function paint() { $$("#pin-dots i").forEach(function (el, i) { el.classList.toggle("on", i < buf.length); }); }
  function pinKey(k) {
    if (k === "del") { buf = buf.slice(0, -1); paint(); return; }
    if (k === "bio") { bioLogin(); return; }
    if (buf.length >= 4) return;
    buf += k; paint();
    if (buf.length === 4) setTimeout(checkPin, 140);
  }
  function checkPin() {
    if (buf === state.pin) { unlock(); }
    else { $("#pin-err").textContent = t("auth.wrong"); buf = ""; paint(); }
  }
  function unlock() {
    unlocked = true; buf = ""; $("#pin-err").textContent = ""; paint();
    $("#auth").classList.add("hidden");
    $("#app").classList.remove("hidden");
    applyStatic(); render(); maybeInstall();
  }
  function lock() {
    unlocked = false; buf = ""; paint();
    closeSheet();
    $("#app").classList.add("hidden");
    $("#auth").classList.remove("hidden");
    $("#pin-err").textContent = "";
  }
  function rand() { return crypto.getRandomValues(new Uint8Array(32)); }
  function bioAvailable() {
    try {
      if (!window.PublicKeyCredential) return Promise.resolve(false);
      if (!PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) return Promise.resolve(false);
      return PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }
  function bioRegister() {
    if (!window.PublicKeyCredential) return Promise.reject(new Error("no webauthn"));
    var id = crypto.getRandomValues(new Uint8Array(16));
    return navigator.credentials.create({
      publicKey: {
        challenge: rand(), rp: { name: "Nexa" },
        user: { id: id, name: state.profile.email, displayName: state.profile.name },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
        authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required", residentKey: "preferred" },
        timeout: 60000
      }
    });
  }
  function bioLogin() {
    if (!bioSupported) return toast(t("sec.bioNo"), true);
    navigator.credentials.get({ publicKey: { challenge: rand(), timeout: 60000, userVerification: "required" } })
      .then(function () { unlock(); })
      .catch(function () { toast(t("sec.bioFail"), true); });
  }

  /* ---------------- install prompt ---------------- */
  function showInstall() { $("#install").classList.add("on"); }
  function hideInstall() {
    $("#install").classList.remove("on");
    try { sessionStorage.setItem("nexa.install", "1"); } catch (e) {}
  }
  function maybeInstall() {
    var seen = false;
    try { seen = sessionStorage.getItem("nexa.install") === "1"; } catch (e) {}
    if (!seen) setTimeout(showInstall, 900);
  }

  /* ---------------- init ---------------- */
  state = load();
  save();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  $$("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon")); });
  applyStatic();
  $$("#pin-pad button").forEach(function (b) { b.onclick = function () { pinKey(b.getAttribute("data-k")); }; });
  $("#auth-lang").onclick = function () { setLang(state.lang === "ar" ? "en" : "ar"); };
  $("#app-lang").onclick = function () { setLang(state.lang === "ar" ? "en" : "ar"); };
  $("#bell").onclick = function () {
    sheet("<h3>" + t("sec.alerts") + '</h3><p class="sub">' + t("home.recent") + "</p>" +
      '<div class="list">' + state.tx.slice(0, 4).map(txRow).join("") + "</div>" +
      '<button class="btn btn-ghost btn-block" style="margin-top:14px" data-close>' + t("common.close") + "</button>");
    bindTxRows($("#sheet"));
  };
  $("#top-av").onclick = function () { go("profile"); };
  $("#global-search").oninput = function () { if (route !== "tx") { route = "tx"; } render(); };
  $("#scrim").onclick = closeSheet;
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });
  $("#install-x").onclick = hideInstall;
  $("#install-later").onclick = hideInstall;
  $("#side-getapp").onclick = showInstall;
  $("#install-dl").onclick = function () { toast(t("install.toast")); setTimeout(hideInstall, 1400); };
  bioAvailable().then(function (ok) { bioSupported = ok; });
  var h = (location.hash || "").replace("#", "");
  if (h && NAV.some(function (n) { return n.id === h; })) route = h;
  paint();
})();
