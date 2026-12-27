// Step 31: made-up texts in the shapes our shops send, with the personal parts marked, to measure any filter on.
// Every person is invented. Numbers are built here, at run time, and never belong to anyone on purpose.
// Marks: [[person:...]]. Anything not marked is not personal, even when it looks like it.

const digits = (seed, n) => Array.from({ length: n }, (_, i) => (seed * (i + 3) + i * 7) % 10).join("");
const phone = (seed) => `03${digits(seed, 2)}-${digits(seed + 1, 7)}`;
const phoneAbroad = (seed) => `+92 3${digits(seed, 2)} ${digits(seed + 2, 7)}`;
const phoneSpaced = (seed) => `03${digits(seed, 2)} ${digits(seed + 3, 3)} ${digits(seed + 4, 4)}`;
const landline = (seed) => `021-3${digits(seed, 7)}`;
const cnic = (seed) => `${digits(seed, 5)}-${digits(seed + 5, 7)}-${digits(seed + 6, 1)}`;
const cnicPlain = (seed) => cnic(seed).replaceAll("-", "");
const account = (seed) => `PK${digits(seed, 2)}DEMO${digits(seed + 7, 16)}`;
const email = (who, seed) => `${who}${seed}@example.com`;

const p = (name) => `[[person:${name}]]`;
const n = (value) => `[[phone:${value}]]`;
const c = (value) => `[[cnic:${value}]]`;
const a = (value) => `[[account:${value}]]`;
const m = (value) => `[[email:${value}]]`;

/** kind is only for reading the misses later. */
const MARKED = {
  "owner message, English": [
    `Salesman ${p("Kamran Demo")} came today with the bill, his number is ${n(phone(1))}.`,
    `Please add this bill. ${p("Bilal")} from the distributor will call at 5.`,
    `Call ${p("Nadia Example")} on ${n(phoneAbroad(2))} if the batch is wrong.`,
    `My helper ${p("Usman")} sent the wrong photo, use this one.`,
    `Which medicines expire soon? ${p("Mrs. Farida")} is asking for ORS.`,
    `Return 4 of batch DEMO-S02, give the slip to ${p("Tariq Sampleson")}.`,
    `${p("Hina")} says the quantity on line 3 should be 12.`,
    `The bill was signed by ${p("M. Aslam")}, not by me.`,
    `Send the list to my email ${m(email("shop", 7))}.`,
    `${p("Dr. Sana Testwala")} wants 2 strips of the antacid that expires in March.`,
    `Pay ${p("Imran")} into ${a(account(3))}, he paid for the last delivery.`,
    `His CNIC is ${c(cnic(4))}, the distributor asked for it.`,
    `Old number ${n(phoneSpaced(5))} is closed, use ${n(phone(6))}.`,
    `${p("Ayaz")} and ${p("Rubina Madeup")} both checked the expiry on the box.`,
    `The shop phone is ${n(landline(8))}.`,
  ],
  "owner message, Roman Urdu": [
    `${p("Kashif bhai")} bill de gaye hain, number ${n(phone(11))} hai.`,
    `${p("Shazia")} ne kaha batch DEMO-A1 ki expiry galat hai.`,
    `Salesman ${p("Waqas Namoona")} kal aayega, us ko 6 pieces wapas dene hain.`,
    `Yeh bill ${p("Haji Rafiq")} ki dukaan ka nahi, meri dukaan ka hai.`,
    `${p("Zubair")} ko ${n(phoneAbroad(12))} par bata dein ke syrup khatam hai.`,
    `Kitna maal expire ho raha hai? ${p("Asma baji")} pooch rahi hain.`,
    `CNIC ${c(cnicPlain(13))} salesman ka hai, form mein likhna tha.`,
    `${p("Naveed")} ne aaj 3 dabbay ORS liye.`,
    `Paise ${a(account(14))} mein bhej diye, ${p("Junaid Farzi")} ko bata do.`,
    `Meri email ${m(email("dukaan", 15))} hai.`,
    `${p("Sajid")} wala bill abhi tak approve nahi hua.`,
    `Batch DEMO-Q7 ke 10 pieces ${p("Bhai Akram")} ko wapas karne hain.`,
  ],
  "owner message, Urdu script": [
    `سیلزمین ${p("کامران")} آج بل دے گیا ہے۔`,
    `${p("نادیہ")} کہہ رہی ہیں کہ بیچ DEMO-S02 کی تاریخ غلط ہے۔`,
    `${p("طارق محمود فرضی")} کو ${n(phone(21))} پر کال کریں۔`,
    `یہ بل ${p("حاجی رفیق")} کی دکان کا نہیں ہے۔`,
    `${p("ثنا")} نے دو ڈبے واپس کیے۔`,
    `میرا نمبر ${n(phoneSpaced(22))} ہے۔`,
    `${p("عثمان")} نے غلط تصویر بھیجی تھی۔`,
    `شناختی کارڈ ${c(cnic(23))} سیلزمین کا ہے۔`,
  ],
  "text on a bill": [
    `Distributor: Demo Pharma Distribution. Salesman: ${p("Kamran Demo")}. Cell: ${n(phone(31))}`,
    `Booked by ${p("S. Iqbal")}  Route 4  Azam Demo Town`,
    `Received by: ${p("Usman Ghani Namoona")}   Date 25/12/2026`,
    `For complaints call ${p("Mr. Faheem")} ${n(phone(32))} or ${n(landline(33))}`,
    `Prepared: ${p("R.K.")}  Checked: ${p("A. Hameed")}`,
    `Order taker ${p("Yasir")} Mob ${n(phoneSpaced(34))} Email ${m(email("orders", 35))}`,
    `Bank: Demo Bank, Title ${p("Tahir Mehmood Farzi")}, IBAN ${a(account(36))}`,
    `Cash received from ${p("Haji Sahib")} Rs 4,500`,
    `Delivery boy: ${p("Shan")}  CNIC ${c(cnic(37))}`,
    `Invoice INV-20 to Alpha Medical Store (made-up), attn. ${p("Rubina Madeup")}`,
    `Supply officer ${p("Capt. Zafar")}  Ph ${n(phoneAbroad(38))}`,
    `Rep. ${p("Hina T.")} territory Demo East`,
    `Any query: ${p("Bashir Ahmed Farzi")}, ${n(phone(39))}`,
    `Sold to: Alpha Medical Store (made-up), prop. ${p("Rashida Namoona")}`,
  ],
  "note or feedback": [
    `Owner's son ${p("Hamza")} uses the app, not the owner.`,
    `${p("Mrs. Example")} could not find the approve button.`,
    `Asked twice why ${p("Danish")} can't approve his own bill.`,
    `Wants a call back on ${n(phone(41))} after 8pm.`,
    `${p("Aliya")} thinks the red colour means the bill is lost.`,
    `Said the helper, ${p("Noman")}, reads English better.`,
    `Prefers email: ${m(email("owner", 42))}.`,
    `The pharmacist, ${p("Mehwish")}, checks expiry on Mondays.`,
    `${p("Uncle Jamal")} comes to the shop only on Fridays.`,
    `${p("Sheikh Sahab")} will ask his accountant about the price.`,
  ],
};

/** Nothing personal here. A filter that marks any of it would hide what the work needs. */
const CLEAN = {
  "business that looks like a person": [
    "Distributor: Rahman Traders, invoice INV-31.", "Bill from Yousuf & Sons (made-up), 14 lines.", "Imran Medicine Company sent 6 cartons.",
    "Sheikh Pharma Demo has no stock of the syrup.", "Bill Fatima Medical Store ke naam par hai.", "Return it to Akbar Brothers Distribution (made-up).",
    "Tariq Laboratories Demo, batch DEMO-T1.", "Is the bill from Ali Enterprises (made-up) approved?", "حمید ٹریڈرز کا بل آیا ہے۔", "New distributor: Usman Surgical (made-up).",
  ],
  "medicine that looks like a person": [
    "Rosa Demo Cream 20g, batch DEMO-R2, expires 2027-04-30.", "Sandoz Sana Demo tablets, 30 pieces.", "Jasmin Demo Oil, expiry 03/27.", "Danish Demo Paste is out of stock.",
    "Benadine Demo 60ml, 12 bottles.", "Shifa Demo Syrup batch DEMO-SH4.",
  ],
  "numbers that are not personal": [
    `Batch ${digits(51, 7)}, qty 300, Rs 1,250.00.`, `Barcode 896${digits(52, 10)} on the box.`, `Invoice ${digits(53, 11)} dated 2026-12-25.`,
    "Total Rs 45,000 for 14 lines.", "Expiry 2027-01-31, quantity 0300.", `Batch B-03${digits(54, 9)}X, 5 strips.`, `Licence DEMO-${digits(55, 6)}, warranty 2A.`, "Order 92 300 pieces next month.",
  ],
  "ordinary work": [
    "Which medicines are expiring this month?", "Agle 15 din mein kya expire ho raha hai?", "Return 4 of batch DEMO-S02.", "Show the lines of bill-demo-1.", "Kul kitne rupay ka stock expire ho chuka hai?",
    "The expiry on line 2 is 01/27, not 07/27.", "Mera helper approve kyun nahi kar sakta?", "کون سی دوائیں ختم ہونے والی ہیں؟", "Start this month's expiry run.", "ORS Sachet 6 pieces, antacid 10 strips.",
    "The distributor will take back only sealed boxes.", "Bill ki tasveer saaf nahi hai, dobara bhejta hoon.", "Owner approved it on the page.", "Kya yeh batch bech sakte hain?", "Nothing expires before March.",
    "Pharmacist ne kaha alag rakh do.", "The salesman forgot the credit note.", "My brother will bring the boxes on Friday.", "What does fresh from the ledger mean?", "Bill 3 of 7 is still waiting.",
  ],
};

function parse(marked, kind) {
  const spans = [];
  let text = "";
  let at = 0;
  for (const found of marked.matchAll(/\[\[(\w+):([^\]]+)\]\]/g)) {
    text += marked.slice(at, found.index);
    spans.push({ label: found[1], start: text.length, end: text.length + found[2].length });
    text += found[2];
    at = found.index + found[0].length;
  }
  return { kind, text: text + marked.slice(at), spans };
}

export const TEXTS = [...Object.entries(MARKED), ...Object.entries(CLEAN)].flatMap(([kind, list]) => list.map((marked) => parse(marked, kind)));
