const words = {
  en: {skip:"Skip to content",brand:"Family Archive",tree:"Family tree",people:"People",review:"Review",join:"Join a family",share:"Share tree",local:"My imported tree",chartHint:"Select a person to explore their story.",find:"Find a person",selected:"Selected person",directory:"People in this tree",searchHint:"Search in English or Persian.",reviewTitle:"Review changes",reviewHint:"A second family member reviews each proposal.",acting:"Demo role",history:"Activity history",prototype:"Interactive prototype · Changes stay in this browser",reset:"Reset demo activity",sample:"Sample family",private:"Local family tree",demoFamily:"The Darvishi family",localFamily:"My family tree",count:"people",familyCount:"family records",parents:"Parents",generation:"Selected generation",children:"Children",profile:"Person profile",birth:"Born",place:"Place",unknown:"Unrecorded",suggest:"Suggest an edit",focus:"Center in tree",allResults:"No matching people.",noReview:"No proposals waiting for review.",noHistory:"Decisions will appear here.",approve:"Approve",reject:"Reject",approved:"Approved",rejected:"Rejected",pending:"Pending",requestedBy:"Proposed by",decidedBy:"Reviewed by",before:"Current",after:"Proposed",joinTitle:"Join a family",joinHint:"Use a code to request membership. Try DA-1948 in this demo.",code:"Family code",request:"Request access",invalid:"That family code wasn’t recognized.",joinPending:"Your access request is waiting for a reviewer.",joinApproved:"Membership approved.",shareTitle:"Share this example tree",shareHint:"Send this read-only link to someone. They can explore the sample tree and suggest a change.",guest:"Shared sample tree",copy:"Copy link",copied:"Link copied.",copyFailed:"Select the link to copy it.",proposal:"Propose a change",nameField:"Name",placeField:"Place",storyField:"Story",submit:"Send for approval",submitted:"Proposal sent for approval.",requiresOther:"A different member must review this.",requestItem:"Membership request",requester:"Guest",reviewerMina:"Mina",reviewerNavid:"Navid",localOnly:"Your tree is available only on this computer.",conflict:"This field changed after the proposal was submitted. Reject it and submit a new proposal.",zoomIn:"Zoom in",zoomOut:"Zoom out",resetZoom:"Reset zoom",close:"Close",confirmReset:"Reset this tree’s local demo activity?",resetDone:"Demo activity reset.",localFailed:"The imported tree is unavailable. Open the local preview to see it.",backToSample:"Sample tree"},
  fa: {skip:"رفتن به محتوا",brand:"آرشیو خانواده",tree:"درخت خانوادگی",people:"افراد",review:"بررسی",join:"پیوستن به خانواده",share:"اشتراک‌گذاری درخت",local:"درخت واردشدهٔ من",chartHint:"برای دیدن داستان هر فرد، او را انتخاب کنید.",find:"یافتن یک نفر",selected:"فرد انتخاب‌شده",directory:"افراد این درخت",searchHint:"به فارسی یا انگلیسی جست‌وجو کنید.",reviewTitle:"بررسی تغییرات",reviewHint:"هر پیشنهاد را یکی دیگر از اعضای خانواده بررسی می‌کند.",acting:"نقش آزمایشی",history:"تاریخچهٔ فعالیت",prototype:"نمونهٔ تعاملی · تغییرات فقط در این مرورگر ذخیره می‌شوند",reset:"بازنشانی فعالیت آزمایشی",sample:"خانوادهٔ نمونه",private:"درخت خانوادگی محلی",demoFamily:"خانوادهٔ درویشی",localFamily:"درخت خانوادهٔ من",count:"نفر",familyCount:"رکورد خانوادگی",parents:"والدین",generation:"نسل انتخاب‌شده",children:"فرزندان",profile:"نمایهٔ فرد",birth:"تولد",place:"مکان",unknown:"ثبت نشده",suggest:"پیشنهاد ویرایش",focus:"تمرکز روی فرد",allResults:"کسی با این مشخصات یافت نشد.",noReview:"پیشنهادی در انتظار بررسی نیست.",noHistory:"تصمیم‌ها در این بخش نمایش داده می‌شوند.",approve:"تأیید",reject:"رد",approved:"تأیید شد",rejected:"رد شد",pending:"در انتظار",requestedBy:"پیشنهاد از",decidedBy:"بررسی از",before:"فعلی",after:"پیشنهادی",joinTitle:"پیوستن به خانواده",joinHint:"با کد خانواده درخواست عضویت بدهید. در این نمونه کد DA-1948 را امتحان کنید.",code:"کد خانواده",request:"درخواست دسترسی",invalid:"این کد خانواده معتبر نیست.",joinPending:"درخواست دسترسی شما در انتظار بررسی است.",joinApproved:"عضویت تأیید شد.",shareTitle:"اشتراک‌گذاری درخت نمونه",shareHint:"این پیوند فقط‌خواندنی را ارسال کنید تا دیگران درخت نمونه را ببینند و تغییر پیشنهاد کنند.",guest:"درخت نمونهٔ به‌اشتراک‌گذاشته‌شده",copy:"کپی پیوند",copied:"پیوند کپی شد.",copyFailed:"برای کپی، پیوند را انتخاب کنید.",proposal:"پیشنهاد تغییر",nameField:"نام",placeField:"مکان",storyField:"داستان",submit:"ارسال برای تأیید",submitted:"پیشنهاد برای تأیید ارسال شد.",requiresOther:"عضو دیگری باید این پیشنهاد را بررسی کند.",requestItem:"درخواست عضویت",requester:"مهمان",reviewerMina:"مینا",reviewerNavid:"نوید",before:"فعلی",after:"پیشنهادی",localOnly:"درخت شما فقط در این رایانه در دسترس است.",conflict:"این بخش پس از ارسال پیشنهاد تغییر کرده است. پیشنهاد را رد کنید و پیشنهاد تازه‌ای بفرستید.",zoomIn:"بزرگ‌نمایی",zoomOut:"کوچک‌نمایی",resetZoom:"بازنشانی بزرگ‌نمایی",close:"بستن",confirmReset:"فعالیت آزمایشی این درخت بازنشانی شود؟",resetDone:"فعالیت آزمایشی بازنشانی شد.",localFailed:"درخت واردشده در دسترس نیست. پیش‌نمایش محلی را باز کنید.",backToSample:"درخت نمونه"}
};

const iconPaths = {
  tree:'<rect x="9" y="2.5" width="6" height="5" rx="1"/><rect x="2" y="16.5" width="6" height="5" rx="1"/><rect x="16" y="16.5" width="6" height="5" rx="1"/><path d="M12 7.5v5M5 16.5v-4h14v4"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2M17 5a3 3 0 0 1 0 6m1 3a4 4 0 0 1 3 4v2"/>',
  check:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
  key:'<circle cx="8" cy="9" r="4"/><path d="m11 12 7 7m-2-2 2-2m0 4 2-2"/>',
  link:'<path d="M9 15 15 9m-6 3-2 2a3.5 3.5 0 0 0 5 5l3-3m0-4 2-2a3.5 3.5 0 0 0-5-5l-3 3"/>',
  search:'<circle cx="10" cy="10" r="5.5"/><path d="m14 14 5 5"/>',
  fit:'<path d="M8 4H4v4M16 4h4v4m0 8v4h-4m-8 0H4v-4"/>',
  date:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  pin:'<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  edit:'<path d="m4 16 11-11 4 4L8 20H4Zm9-9 4 4"/>',
  archive:'<rect x="4" y="8" width="16" height="13" rx="2"/><path d="M3 4h18v4H3zm6 8h6"/>'
};
const sample = {
  root:"leila",
  people:[
    {id:"reza",n:{en:"Reza Darvishi",fa:"رضا درویشی"},born:"1948",place:{en:"Shiraz, Iran",fa:"شیراز، ایران"},image:"arthur",story:{en:"Reza tended a garden where the family gathered on spring afternoons.",fa:"رضا باغچه‌ای داشت که خانواده عصرهای بهاری در آن دور هم جمع می‌شدند."}},
    {id:"mahin",n:{en:"Mahin Rastegar",fa:"مهین رستگار"},born:"1951",place:{en:"Isfahan, Iran",fa:"اصفهان، ایران"},image:"margaret"},
    {id:"daniel",n:{en:"Daniel Rahimi",fa:"دانیال رحیمی"},born:"1974",place:{en:"Tehran, Iran",fa:"تهران، ایران"},image:"daniel"},
    {id:"leila",n:{en:"Leila Darvishi",fa:"لیلا درویشی"},born:"1976",place:{en:"Shiraz, Iran",fa:"شیراز، ایران"},image:"leila",story:{en:"Leila keeps the family’s stories and photographs. Her favorite tradition is gathering everyone around the table for Nowruz.",fa:"لیلا داستان‌ها و عکس‌های خانواده را نگه می‌دارد. سنت مورد علاقه‌اش جمع شدن همه دور سفرهٔ نوروز است."}},
    {id:"sara",n:{en:"Sara Darvishi",fa:"سارا درویشی"},born:"1980",place:{en:"Shiraz, Iran",fa:"شیراز، ایران"},image:"sara"},
    {id:"navid",n:{en:"Navid Rahimi",fa:"نوید رحیمی"},born:"2001",place:{en:"Tehran, Iran",fa:"تهران، ایران"},image:"navid"},
    {id:"mina",n:{en:"Mina Rahimi",fa:"مینا رحیمی"},born:"2005",place:{en:"Tehran, Iran",fa:"تهران، ایران"},image:"mina"}
  ],
  families:[{parents:["reza","mahin"],children:["leila","sara"]},{parents:["daniel","leila"],children:["navid","mina"]}]
};

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const loopback = ["127.0.0.1","localhost","[::1]"].includes(location.hostname);
let isLocal = loopback && params.get("tree") === "local";
const isGuest = !isLocal && params.get("share") === "darvishi";
let data = sample;
let language = load("archive-language", "en") === "fa" ? "fa" : "en";
let view = "tree";
let focusId;
let selectedId;
let zoom = 1;
let actor = "mina";
let toastTimeout;
let changes;

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* The current session still works. */ }
}
function t(key) { return words[language][key] ?? words.en[key]; }
function localized(value) {
  return typeof value === "string" ? value : value?.[language] || value?.en || value?.fa || "";
}
function svg(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconPaths[name] + '</svg>';
}
function create(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text != null) element.textContent = text;
  return element;
}
function button(label, className, action, icon) {
  const element = create("button", className);
  element.type = "button";
  if (icon) {
    const mark = create("span");
    mark.innerHTML = svg(icon);
    element.append(mark);
  }
  element.append(document.createTextNode(label));
  element.addEventListener("click", action);
  return element;
}
function formatNumber(value) { return new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en").format(value); }
function year(value) { return language === "fa" ? String(value).replace(/\d/g, n => "۰۱۲۳۴۵۶۷۸۹"[n]) : String(value); }
function storageKey() { return isLocal ? "archive-local-changes-v1" : "archive-sample-changes-v1"; }
function originalPerson(id) { return data.people.find(person => person.id === id); }
function personById(id) {
  const original = originalPerson(id);
  if (!original) return;
  const person = structuredClone(original);
  for (const change of changes) {
    if (change.personId === id && change.status === "approved") {
      person[change.field] = { ...(typeof person[change.field] === "string" ? {en:person[change.field], fa:person[change.field]} : person[change.field]), [change.language]: change.value };
    }
  }
  return person;
}
function pendingSeed() {
  return isLocal ? [] : [{id:"sample-change",kind:"edit",personId:"mahin",field:"story",language:"en",before:"",value:"Mahin taught the younger cousins to bake saffron cookies for Nowruz.",by:"navid",status:"pending"}];
}
function avatar(person) {
  const name = localized(person.n);
  const initials = name.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join("");
  const element = create("span","avatar",initials);
  if (person.image) {
    const img = create("img");
    img.src = "./assets/" + person.image + ".jpg";
    img.alt = "";
    img.addEventListener("error", () => img.remove(), {once:true});
    element.replaceChildren(img);
    img.addEventListener("error", () => { element.textContent = initials; }, {once:true});
  }
  return element;
}
function translate() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  document.title = t("brand");
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll("[data-placeholder]").forEach(el => { el.placeholder = t(el.dataset.placeholder); el.setAttribute("aria-label",t(el.dataset.placeholder)); });
  $("language").textContent = language === "fa" ? "English" : "فارسی";
  $("language").lang = language === "fa" ? "en" : "fa";
  $("language").setAttribute("aria-label",$("language").textContent);
  for (const [id,key] of [["zoom-out","zoomOut"],["zoom-in","zoomIn"],["zoom-reset","resetZoom"],["close-dialog","close"]]) $(id).setAttribute("aria-label",t(key));
  $("workspace-status").textContent = t(isLocal ? "private" : isGuest ? "guest" : "sample");
  $("family-name").textContent = t(isLocal ? "localFamily" : "demoFamily");
  $("family-meta").textContent = formatNumber(data.people.length) + " " + t("count") + "  ·  " + formatNumber(data.families.length) + " " + t("familyCount");
  $("local").hidden = !loopback;
  $("local").querySelector("[data-t]").textContent = t(isLocal ? "backToSample" : "local");
  $("local").onclick = () => { location.href = isLocal ? "./" : "?tree=local"; };
  $("share").hidden = isLocal;
  $("join").hidden = isLocal;
  $("review-count").closest("button").hidden = isGuest;
  $("actor").options[0].textContent = t("reviewerMina");
  $("actor").options[1].textContent = t("reviewerNavid");
}
function showView(next) {
  view = next;
  for (const name of ["tree","people","review"]) {
    $(name + "-view").hidden = name !== view;
    const nav = document.querySelector('[data-view="' + name + '"]');
    nav.classList.toggle("active", name === view);
    if (name === view) nav.setAttribute("aria-current","page"); else nav.removeAttribute("aria-current");
  }
  refresh();
}
function refresh() {
  const pending = changes.filter(change => change.status === "pending").length;
  $("review-count").textContent = formatNumber(pending);
  $("review-count").hidden = pending === 0;
  if (view === "tree") { drawTree(); renderProfile(); }
  if (view === "people") renderPeople();
  if (view === "review") renderReview();
}
function neighborhood(id) {
  const origin = data.families.filter(family => family.children.includes(id));
  const branches = data.families.filter(family => family.parents.includes(id));
  const unique = ids => [...new Set(ids.filter(value => value && originalPerson(value)))];
  const parents = unique(origin.flatMap(family => family.parents)).filter(value => value !== id);
  const partners = unique(branches.flatMap(family => family.parents)).filter(value => value !== id && !parents.includes(value));
  const siblings = unique(origin.flatMap(family => family.children)).filter(value => value !== id && !partners.includes(value) && !parents.includes(value));
  const children = unique(branches.flatMap(family => family.children)).filter(value => ![id,...parents,...partners,...siblings].includes(value));
  return {rows:[parents,[...partners,id,...siblings],children],origin,branches};
}
function fitTree() {
  const selected = $("scene").querySelector(".node.is-selected");
  if (!selected) return;
  $("diagram").scrollLeft = selected.offsetLeft + selected.offsetWidth/2 - $("diagram").clientWidth/2;
}
function drawTree() {
  const scene = $("scene");
  const diagram = $("diagram");
  const {rows,origin,branches} = neighborhood(focusId);
  const compact = diagram.clientWidth < 470;
  const nodeWidth = Math.round((compact ? 102 : 162)*zoom);
  const nodeHeight = Math.round(58*zoom);
  const gap = Math.round((compact ? 13 : 28)*zoom);
  const naturalWidth = Math.max(...rows.map(row => row.length))* (nodeWidth+gap) - gap + (compact ? 20 : 64);
  const width = Math.max(diagram.clientWidth, naturalWidth);
  const height = Math.max(487,Math.ceil(460*zoom));
  scene.style.width = width + "px";
  scene.style.height = height + "px";
  scene.replaceChildren();
  const canvas = create("canvas");
  const pixelRatio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width*pixelRatio;
  canvas.height = height*pixelRatio;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  scene.append(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(pixelRatio,pixelRatio);
  ctx.lineWidth = Math.max(1.3,zoom*1.65);
  ctx.strokeStyle = "#819788";
  ctx.lineJoin = "round";
  const positions = new Map();
  rows.forEach((ids,row) => {
    if (ids.length === 0) return;
    const ordered = language === "fa" ? [...ids].reverse() : ids;
    const rowTop = Math.round((height-3*nodeHeight)/4*(row+1) + row*nodeHeight);
    const rowLeft = (width - (ordered.length*nodeWidth+(ordered.length-1)*gap))/2;
    const label = create("span","gen-label",t(["parents","generation","children"][row]));
    label.style.top = (rowTop-22) + "px";
    label.style.left = (rowLeft + 2) + "px";
    scene.append(label);
    ordered.forEach((id,i) => {
      const person = personById(id);
      const x = Math.round(rowLeft + i*(nodeWidth+gap));
      positions.set(id,{x:x+nodeWidth/2,y:rowTop,row});
      const node = button("","node" + (id === selectedId ? " is-selected" : ""),() => {
        selectedId = id;
        scene.querySelectorAll(".node").forEach(item => {
          const selected = item.dataset.person === selectedId;
          item.classList.toggle("is-selected",selected);
          item.setAttribute("aria-pressed",selected);
        });
        renderProfile();
        if (matchMedia("(max-width: 800px)").matches) $("profile").scrollIntoView({block:"nearest"});
      });
      node.dataset.person = id;
      node.setAttribute("aria-pressed",id === selectedId);
      node.dir = language === "fa" ? "rtl" : "ltr";
      node.style.cssText = "left:"+x+"px;top:"+rowTop+"px;width:"+nodeWidth+"px;height:"+nodeHeight+"px;font-size:"+Math.max(12,15*zoom)+"px";
      const block = create("span","node-content");
      block.append(create("span","node-name",localized(person.n)));
      if (person.born) block.append(create("span","node-date",year(person.born)));
      node.append(avatar(person),block);
      scene.append(node);
    });
  });
  function segment(x1,y1,x2,y2) { ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); }
  ctx.beginPath();
  for (const family of [...new Set([...origin,...branches])]) {
    const ps = family.parents.map(id => positions.get(id)).filter(Boolean);
    const cs = family.children.map(id => positions.get(id)).filter(position => position && ps.some(parent => parent.row + 1 === position.row));
    if (!ps.length) continue;
    if (ps.length === 2 && ps[0].row === ps[1].row && Math.abs(ps[0].x - ps[1].x) < (nodeWidth+gap)*1.1) {
      const [left,right] = ps.map(p => p.x).sort((a,b)=>a-b);
      segment(left+nodeWidth/2,ps[0].y+nodeHeight/2,right-nodeWidth/2,ps[0].y+nodeHeight/2);
    }
    if (!cs.length) continue;
    const vertical = ps[0].y+nodeHeight;
    const joinY = (vertical+cs[0].y)/2;
    const columns = [...ps,...cs].map(p=>p.x);
    for (const parent of ps) segment(parent.x,parent.y+nodeHeight,parent.x,joinY);
    segment(Math.min(...columns),joinY,Math.max(...columns),joinY);
    for (const child of cs) segment(child.x,joinY,child.x,child.y);
  }
  ctx.stroke();
  $("zoom-value").textContent = formatNumber(Math.round(zoom*100)) + "%";
}
function renderProfile() {
  const person = personById(selectedId);
  const target = $("profile");
  const hero = create("div","profile-photo");
  if (person.image) {
    const image = create("img");
    image.src = "./assets/" + person.image + ".jpg";
    image.alt = "";
    image.addEventListener("error",()=>hero.replaceChildren(avatar({...person,image:null})),{once:true});
    hero.append(image);
  } else hero.append(avatar(person));
  const body = create("div","profile-body");
  const name = create("h2",null,localized(person.n));
  name.dir = "auto";
  body.append(create("div","profile-tag",t("profile")),name);
  const alt = typeof person.n === "object" ? person.n[language === "fa" ? "en" : "fa"] : "";
  if (alt) {
    const alternate = create("p","alt-name",alt);
    alternate.dir = "auto";
    body.append(alternate);
  }
  const details = create("dl");
  for (const [key,value,icon] of [["birth",person.born && year(person.born),"date"],["place",localized(person.place),"pin"]]) {
    const row = create("div");
    const mark = create("span");
    mark.innerHTML = svg(icon);
    const detail = create("div");
    const shown = create("dd",null,value || t("unknown"));
    shown.dir = "auto";
    detail.append(create("dt",null,t(key)),shown);
    row.append(mark,detail);
    details.append(row);
  }
  body.append(details);
  const story = localized(person.story);
  if (story) {
    const paragraph = create("p","story",story);
    paragraph.dir = "auto";
    body.append(paragraph);
  }
  body.append(button(t("suggest"),"primary",()=>openProposal(person),"edit"));
  if (focusId !== selectedId) body.append(button(t("focus"),"quiet",()=>focusPerson(selectedId),"fit"));
  target.replaceChildren(hero,body);
}
function normalize(value) { return value.normalize("NFKC").toLowerCase().replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064b-\u065f\u200c]/g,"").trim(); }
function focusPerson(id) {
  selectedId=id;
  focusId=id;
  showView("tree");
  requestAnimationFrame(fitTree);
}
function renderPeople() {
  const list = $("people-list");
  const query = normalize($("search").value);
  const matches = data.people.map(person=>personById(person.id)).filter(person=>normalize(typeof person.n === "string" ? person.n : Object.values(person.n).join(" ")).includes(query));
  list.replaceChildren();
  if (!matches.length) list.append(create("p","empty",t("allResults")));
  for (const person of matches) {
    const row = button("","person-row",()=>focusPerson(person.id));
    const info = create("span");
    const name = create("strong",null,localized(person.n));
    name.dir = "auto";
    info.append(name);
    if (person.born) info.append(create("small",null,year(person.born)));
    row.append(avatar(person),info);
    list.append(row);
  }
}
function who(id) { return t({mina:"reviewerMina",navid:"reviewerNavid",guest:"requester"}[id] || "requester"); }
function fieldLabel(field) { return t({n:"nameField",place:"placeField",story:"storyField"}[field]); }
function valueInLanguage(person,field,lang) {
  const value = person?.[field];
  return typeof value === "string" ? value : value?.[lang] || "";
}
function changeRow(change) {
  const row = create("article","change");
  const info = create("div");
  if (change.kind === "edit") {
    info.append(create("strong",null,localized(personById(change.personId).n) + " · " + fieldLabel(change.field)));
    info.append(create("p",null,t("before")+" "+(change.before || "—")));
    info.append(create("p",null,t("after")+" "+change.value));
  } else info.append(create("strong",null,t("requestItem")));
  info.append(create("small",null,t("requestedBy")+" "+who(change.by) + (change.status !== "pending" ? " · " + t(change.status) + " · " + t("decidedBy") + " " + who(change.reviewer) : "")));
  row.append(info);
  if (change.status === "pending") {
    const controls = create("div","buttons");
    const accept = button(t("approve"),"primary",()=>decide(change.id,"approved"));
    const reject = button(t("reject"),"outline",()=>decide(change.id,"rejected"));
    accept.disabled = reject.disabled = change.by === actor;
    if (change.by === actor) info.append(create("small",null,t("requiresOther")));
    controls.append(accept,reject);
    row.append(controls);
  }
  return row;
}
function renderReview() {
  for (const [id,predicate,fallback] of [["review-list",c=>c.status==="pending","noReview"],["history-list",c=>c.status!=="pending","noHistory"]]) {
    const entries = changes.filter(predicate).reverse();
    $(id).replaceChildren(...(entries.length ? entries.map(changeRow) : [create("p","empty",t(fallback))]));
  }
}
function decide(id,status) {
  const change = changes.find(item=>item.id===id);
  if (isGuest || !change || change.by===actor || change.status!=="pending") return;
  if (status === "approved" && change.kind === "edit" && valueInLanguage(personById(change.personId),change.field,change.language) !== change.before) return toast(t("conflict"));
  Object.assign(change,{status,reviewer:actor,decidedAt:new Date().toISOString()});
  persist();
  toast(t(status));
}
function persist() { save(storageKey(),changes); refresh(); }
function toast(message) {
  clearTimeout(toastTimeout);
  $("toast").textContent=message;
  $("toast").hidden=false;
  toastTimeout=setTimeout(()=>$("toast").hidden=true,3700);
}
function dialog(title,body) {
  $("dialog-title").textContent=title;
  $("dialog-body").replaceChildren(...body);
  $("dialog").showModal();
}
function label(text,input) {
  const element=create("label",null,text);
  element.append(input);
  return element;
}
function actionForm(submit, action) {
  const form=create("form","modal-form");
  const send=create("button","primary",submit);
  send.type="submit";
  form.addEventListener("submit",event=>{event.preventDefault();action(form);});
  return {form,send};
}
function openProposal(person) {
  const fields = ["n","place","story"];
  const select=create("select");
  for (const field of fields) { const option=create("option",null,fieldLabel(field)); option.value=field; select.append(option); }
  const input=create("textarea");
  input.required=true;
  input.maxLength=1200;
  input.dir="auto";
  const sync=()=>{input.value=valueInLanguage(person,select.value,language);};
  select.addEventListener("change",sync); sync();
  const by=isGuest ? "guest" : actor;
  const {form,send}=actionForm(t("submit"),()=>{
    const field=select.value;
    const before=valueInLanguage(person,field,language);
    const value=input.value.trim();
    if (!value || value===before) return;
    changes.push({id:crypto.randomUUID(),kind:"edit",personId:person.id,field,language,before,value,by,status:"pending",createdAt:new Date().toISOString()});
    persist();
    $("dialog").close();
    toast(t("submitted"));
  });
  form.append(select,label(t("after"),input),create("small",null,t("requestedBy")+" "+who(by)),send);
  select.setAttribute("aria-label", t("proposal"));
  dialog(t("proposal"),[create("p","dialog-hint",localized(person.n)),form]);
}
function openJoin() {
  const field=create("input");
  field.required=true;
  field.maxLength=23;
  field.dir="ltr";
  field.placeholder="DA-1948";
  const error=create("p","form-error");
  error.setAttribute("role","alert");
  const {form,send}=actionForm(t("request"),()=>{
    if (field.value.trim().toUpperCase()!=="DA-1948") {error.textContent=t("invalid");return;}
    const last=changes.find(change=>change.kind==="join" && change.status!=="rejected");
    if (!last) {
      changes.push({id:crypto.randomUUID(),kind:"join",by:"guest",status:"pending",createdAt:new Date().toISOString()});
      persist();
    }
    $("dialog").close();
    toast(t(last?.status==="approved"?"joinApproved":"joinPending"));
  });
  form.append(label(t("code"),field),error,send);
  dialog(t("joinTitle"),[create("p","dialog-hint",t("joinHint")),form]);
}
function openShare() {
  const link = new URL("./",location.href);
  link.searchParams.set("share","darvishi");
  const input=create("input"); input.value=link.href;input.readOnly=true;input.dir="ltr";input.setAttribute("aria-label",t("shareTitle"));
  const controls=create("div","modal-form");
  controls.append(input,button(t("copy"),"primary",async()=>{
    try { await navigator.clipboard.writeText(input.value); toast(t("copied")); } catch { input.select(); toast(t("copyFailed")); }
  },"link"));
  dialog(t("shareTitle"),[create("p","dialog-hint",t("shareHint")),controls]);
}
async function init() {
  let failed=false;
  if (isLocal) {
    try {
      const response=await fetch("./local-tree.json",{cache:"no-store"});
      if (!response.ok) throw Error("Local tree unavailable");
      data=await response.json();
      if (!data.people.length) throw Error("No local records");
    } catch {data=sample;isLocal=false;failed=true;}
  }
  focusId=data.root;
  selectedId=focusId;
  changes=load(storageKey(),pendingSeed());
  document.querySelectorAll("[data-icon]").forEach(mark=>mark.innerHTML=svg(mark.dataset.icon));
  document.querySelectorAll("[data-view]").forEach(nav=>nav.onclick=()=>showView(nav.dataset.view));
  $("language").onclick=()=>{language=language==="en"?"fa":"en";save("archive-language",language);translate();refresh();requestAnimationFrame(fitTree);};
  $("join").onclick=openJoin;
  $("share").onclick=openShare;
  $("close-dialog").onclick=()=>$("dialog").close();
  $("find-person").onclick=()=>{showView("people");$("search").focus();};
  $("search").oninput=renderPeople;
  $("actor").onchange=()=>{actor=$("actor").value;renderReview();};
  $("reset").hidden=isGuest;
  $("reset").onclick=()=>{if(confirm(t("confirmReset"))){changes=pendingSeed();persist();toast(t("resetDone"));}};
  function setZoom(value){zoom=Math.max(.58,Math.min(1.65,value));drawTree();fitTree();}
  $("zoom-out").onclick=()=>setZoom(zoom-.13);
  $("zoom-in").onclick=()=>setZoom(zoom+.13);
  $("zoom-reset").onclick=()=>setZoom(1);
  let lastWidth;
  new ResizeObserver(entries=>{
    const width=entries[0].contentRect.width;
    if(view==="tree" && width && width!==lastWidth){lastWidth=width;drawTree();fitTree();}
  }).observe($("diagram"));
  translate();
  showView("tree");
  requestAnimationFrame(fitTree);
  if(failed)toast(t("localFailed"));
}
init();

