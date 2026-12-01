const words = {
  en: {skip:"Skip to content",brand:"Family Archive",tree:"Family tree",people:"People",review:"Review",join:"Join a family",share:"Share tree",local:"My imported tree",chartHint:"Select a person to explore their story.",find:"Find a person",selected:"Selected person",directory:"People in this tree",searchHint:"Search in English or Persian.",reviewTitle:"Review changes",reviewHint:"A second family member reviews each proposal.",acting:"Demo role",history:"Activity history",prototype:"Interactive prototype · Changes stay in this browser",reset:"Reset demo activity",sample:"Sample family",private:"Local family tree",demoFamily:"The Darvishi family",localFamily:"My family tree",count:"people",familyCount:"family records",parents:"Parents",generation:"Selected generation",children:"Children",profile:"Person profile",birth:"Born",place:"Place",unknown:"Unrecorded",suggest:"Suggest an edit",focus:"Center in tree",allResults:"No matching people.",noReview:"No proposals waiting for review.",noHistory:"Decisions will appear here.",approve:"Approve",reject:"Reject",approved:"Approved",rejected:"Rejected",pending:"Pending",requestedBy:"Proposed by",decidedBy:"Reviewed by",before:"Current",after:"Proposed",joinTitle:"Join a family",joinHint:"Use a code to request membership. Try DA-1948 in this demo.",code:"Family code",request:"Request access",invalid:"That family code wasn’t recognized.",joinPending:"Your access request is waiting for a reviewer.",joinApproved:"Membership approved.",shareTitle:"Share this example tree",shareHint:"Send this read-only link to someone. They can explore the sample tree and suggest a change.",guest:"Shared sample tree",copy:"Copy link",copied:"Link copied.",copyFailed:"Select the link to copy it.",proposal:"Propose a change",nameField:"Name",placeField:"Place",storyField:"Story",submit:"Send for approval",submitted:"Proposal sent for approval.",requiresOther:"A different member must review this.",requestItem:"Membership request",requester:"Guest",reviewerMina:"Mina",reviewerNavid:"Navid",localOnly:"Your tree is available only on this computer.",conflict:"This field changed after the proposal was submitted. Reject it and submit a new proposal.",zoomIn:"Zoom in",zoomOut:"Zoom out",resetZoom:"Reset zoom",close:"Close",confirmReset:"Reset this tree’s local demo activity?",resetDone:"Demo activity reset.",localFailed:"The imported tree is unavailable. Open the local preview to see it.",backToSample:"Sample tree"},
  fa: {skip:"رفتن به محتوا",brand:"آرشیو خانواده",tree:"درخت خانوادگی",people:"افراد",review:"بررسی",join:"پیوستن به خانواده",share:"اشتراک‌گذاری درخت",local:"درخت واردشدهٔ من",chartHint:"برای دیدن داستان هر فرد، او را انتخاب کنید.",find:"یافتن یک نفر",selected:"فرد انتخاب‌شده",directory:"افراد این درخت",searchHint:"به فارسی یا انگلیسی جست‌وجو کنید.",reviewTitle:"بررسی تغییرات",reviewHint:"هر پیشنهاد را یکی دیگر از اعضای خانواده بررسی می‌کند.",acting:"نقش آزمایشی",history:"تاریخچهٔ فعالیت",prototype:"نمونهٔ تعاملی · تغییرات فقط در این مرورگر ذخیره می‌شوند",reset:"بازنشانی فعالیت آزمایشی",sample:"خانوادهٔ نمونه",private:"درخت خانوادگی محلی",demoFamily:"خانوادهٔ درویشی",localFamily:"درخت خانوادهٔ من",count:"نفر",familyCount:"رکورد خانوادگی",parents:"والدین",generation:"نسل انتخاب‌شده",children:"فرزندان",profile:"نمایهٔ فرد",birth:"تولد",place:"مکان",unknown:"ثبت نشده",suggest:"پیشنهاد ویرایش",focus:"تمرکز روی فرد",allResults:"کسی با این مشخصات یافت نشد.",noReview:"پیشنهادی در انتظار بررسی نیست.",noHistory:"تصمیم‌ها در این بخش نمایش داده می‌شوند.",approve:"تأیید",reject:"رد",approved:"تأیید شد",rejected:"رد شد",pending:"در انتظار",requestedBy:"پیشنهاد از",decidedBy:"بررسی از",before:"فعلی",after:"پیشنهادی",joinTitle:"پیوستن به خانواده",joinHint:"با کد خانواده درخواست عضویت بدهید. در این نمونه کد DA-1948 را امتحان کنید.",code:"کد خانواده",request:"درخواست دسترسی",invalid:"این کد خانواده معتبر نیست.",joinPending:"درخواست دسترسی شما در انتظار بررسی است.",joinApproved:"عضویت تأیید شد.",shareTitle:"اشتراک‌گذاری درخت نمونه",shareHint:"این پیوند فقط‌خواندنی را ارسال کنید تا دیگران درخت نمونه را ببینند و تغییر پیشنهاد کنند.",guest:"درخت نمونهٔ به‌اشتراک‌گذاشته‌شده",copy:"کپی پیوند",copied:"پیوند کپی شد.",copyFailed:"برای کپی، پیوند را انتخاب کنید.",proposal:"پیشنهاد تغییر",nameField:"نام",placeField:"مکان",storyField:"داستان",submit:"ارسال برای تأیید",submitted:"پیشنهاد برای تأیید ارسال شد.",requiresOther:"عضو دیگری باید این پیشنهاد را بررسی کند.",requestItem:"درخواست عضویت",requester:"مهمان",reviewerMina:"مینا",reviewerNavid:"نوید",before:"فعلی",after:"پیشنهادی",localOnly:"درخت شما فقط در این رایانه در دسترس است.",conflict:"این بخش پس از ارسال پیشنهاد تغییر کرده است. پیشنهاد را رد کنید و پیشنهاد تازه‌ای بفرستید.",zoomIn:"بزرگ‌نمایی",zoomOut:"کوچک‌نمایی",resetZoom:"بازنشانی بزرگ‌نمایی",close:"بستن",confirmReset:"فعالیت آزمایشی این درخت بازنشانی شود؟",resetDone:"فعالیت آزمایشی بازنشانی شد.",localFailed:"درخت واردشده در دسترس نیست. پیش‌نمایش محلی را باز کنید.",backToSample:"درخت نمونه"}
};

Object.assign(words.en,{branch:"Branch",whole:"Whole tree",wholeHint:"Select a person to highlight their family lines. Gaps mark crossings.",fitTree:"Fit tree",fullscreen:"Fullscreen",exitFullscreen:"Exit fullscreen"});
Object.assign(words.fa,{branch:"شاخه",whole:"همهٔ درخت",wholeHint:"فردی را انتخاب کنید تا خط‌های خانواده‌اش پررنگ شوند. فاصله‌ها محل تقاطع خط‌ها را نشان می‌دهند.",fitTree:"جا دادن درخت",fullscreen:"تمام‌صفحه",exitFullscreen:"خروج از تمام‌صفحه"});

const iconPaths = {
  fullscreen:'<path d="M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5"/>',
  exitFullscreen:'<path d="M3 8h5V3m13 5h-5V3M3 16h5v5m13-5h-5v5"/>',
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
let treeMode = params.get("view") === "whole" || isLocal ? "whole" : "branch";
let expanded = false;
let chartResizeFrame = 0;
let wholeLayout;
let wholeFit = true;
let wholeFitScale = 1;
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
  for (const [id,key] of [["zoom-out","zoomOut"],["zoom-in","zoomIn"],["zoom-reset","fitTree"],["close-dialog","close"]]) $(id).setAttribute("aria-label",t(key));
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
  updateChartControls();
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
function updateChartControls() {
  const whole = treeMode === "whole";
  $("branch-mode").setAttribute("aria-pressed",String(!whole));
  $("whole-mode").setAttribute("aria-pressed",String(whole));
  document.querySelector("[data-t=chartHint]").textContent = t(whole ? "wholeHint" : "chartHint");
  $("fullscreen").setAttribute("aria-label",t(expanded ? "exitFullscreen" : "fullscreen"));
  $("fullscreen").title = t(expanded ? "exitFullscreen" : "fullscreen");
  $("fullscreen-label").textContent = $("fullscreen").title;
  $("zoom-reset").title = t("fitTree");
  $("chart").classList.toggle("chart-whole",whole);
}
function setTreeMode(mode) {
  treeMode = mode;
  zoom = 1;
  wholeFit = true;
  refresh();
  requestAnimationFrame(fitTree);
}
function toggleFullscreen() {
  if (expanded) return exitChartFullscreen();
  const screen = $("chart-screen");
  screen.append($("chart"));
  screen.showModal();
  setExpanded(true);
  $("fullscreen").focus({preventScroll:true});
}
function exitChartFullscreen() {
  $("chart-screen").close();
  $("tree-view").prepend($("chart"));
  setExpanded(false);
  $("fullscreen").focus({preventScroll:true});
}
function setExpanded(value) {
  if (expanded === value) return;
  expanded = value;
  $("chart").classList.toggle("chart-expanded",value);
  document.body.classList.toggle("is-chart-expanded",value);
  $("fullscreen").firstElementChild.innerHTML = svg(value ? "exitFullscreen" : "fullscreen");
  updateChartControls();
  scheduleChartResize();
}
function scheduleChartResize() {
  if (chartResizeFrame) return;
  chartResizeFrame = requestAnimationFrame(()=>{
    chartResizeFrame = 0;
    if (view==="tree") {
      drawTree();
      fitTree();
    }
  });
}
function fitTree() {
  if (treeMode === "whole" && wholeFit) {
    $("diagram").scrollTo(0,0);
    return;
  }
  const selected = $("scene").querySelector(".node.is-selected");
  if (!selected) return;
  $("diagram").scrollLeft = selected.offsetLeft + selected.offsetWidth/2 - $("diagram").clientWidth/2;
}
function enableMousePan(diagram) {
  let pan;
  let suppressClick = false;
  diagram.addEventListener("pointerdown",event=>{
    suppressClick = false;
    if (event.pointerType!=="mouse" || event.button!==0) return;
    const bounds = diagram.getBoundingClientRect();
    if (event.clientX-bounds.left-diagram.clientLeft>=diagram.clientWidth ||
        event.clientY-bounds.top-diagram.clientTop>=diagram.clientHeight) return;
    pan = {
      id:event.pointerId,
      x:event.clientX,
      y:event.clientY,
      left:diagram.scrollLeft,
      top:diagram.scrollTop,
      moved:false
    };
  });
  window.addEventListener("pointermove",event=>{
    if (pan?.id!==event.pointerId) return;
    if (!(event.buttons & 1)) return endPan(event);
    const dx = event.clientX-pan.x;
    const dy = event.clientY-pan.y;
    if (!pan.moved) {
      if (Math.hypot(dx,dy)<5) return;
      pan.moved = true;
      diagram.setPointerCapture(event.pointerId);
      diagram.classList.add("is-panning");
    }
    diagram.scrollTo(pan.left-dx,pan.top-dy);
  });
  function endPan(event) {
    if (pan?.id!==event.pointerId) return;
    suppressClick = pan.moved;
    pan = undefined;
    diagram.classList.remove("is-panning");
  }
  window.addEventListener("pointerup",endPan);
  window.addEventListener("pointercancel",endPan);
  diagram.addEventListener("lostpointercapture",endPan);
  diagram.addEventListener("dragstart",event=>event.preventDefault());
  diagram.addEventListener("click",event=>{
    if (suppressClick && event.detail) {
      suppressClick = false;
      event.stopPropagation();
    }
  },true);
}

const wholeCardWidth = 134;
const wholePairStep = 149;
const wholeRowHeight = 164;

function buildWholeLayout() {
  const ids = data.people.map(person=>person.id);
  const groups = new Map(ids.map(id=>[id,id]));
  function representative(id) {
    let root = id;
    while (groups.get(root) !== root) root = groups.get(root);
    while (id !== root) { const next=groups.get(id); groups.set(id,root); id=next; }
    return root;
  }
  for (const family of data.families) {
    const parents = family.parents.filter(id=>groups.has(id));
    if (parents.length) for (const id of parents.slice(1)) groups.set(representative(id),representative(parents[0]));
  }
  const members = new Map();
  for (const id of ids) {
    const group = representative(id);
    if (!members.has(group)) members.set(group,[]);
    members.get(group).push(id);
  }
  const outgoing = new Map([...members.keys()].map(id=>[id,new Set()]));
  const incoming = new Map([...members.keys()].map(id=>[id,new Set()]));
  const familyLinks = [];
  for (const family of data.families) {
    const parents = [...new Set(family.parents.filter(id=>groups.has(id)))];
    const children = [...new Set(family.children.filter(id=>groups.has(id)))];
    familyLinks.push({parents,children});
    for (const parent of parents) for (const child of children) {
      const from=representative(parent);
      const to=representative(child);
      if (from===to) continue;
      outgoing.get(from).add(to);
      incoming.get(to).add(from);
    }
  }
  const degrees = new Map([...incoming].map(([id, parents])=>[id,parents.size]));
  const pending = new Set(members.keys());
  const ready = [...pending].filter(id=>!degrees.get(id));
  const generation = new Map([...pending].map(id=>[id,0]));
  while (pending.size) {
    // If the data contains a generational loop, break it for layout only.
    const id = ready.shift() ?? pending.values().next().value;
    if (!pending.delete(id)) continue;
    for (const child of outgoing.get(id)) if (pending.has(child)) {
      generation.set(child,Math.max(generation.get(child),generation.get(id)+1));
      degrees.set(child,degrees.get(child)-1);
      if (!degrees.get(child)) ready.push(child);
    }
  }
  const origins = new Map();
  for (const family of familyLinks) for (const id of family.children) {
    const group = representative(id);
    if (!family.parents.length) continue;
    if (!origins.has(group)) origins.set(group,[]);
    origins.get(group).push(family);
  }
  const groupedRows = [];
  for (const [group,depth] of generation) {
    const clusterMap = groupedRows[depth] ??= new Map();
    // Keep couples intact. Use the origin with the most siblings in this generation.
    const sameRowChildren = family=>family.children.filter(id=>generation.get(representative(id))===depth).length;
    const origin = origins.get(group)?.reduce((best,family)=>sameRowChildren(family)>sameRowChildren(best)?family:best);
    const key = origin ?? group;
    if (!clusterMap.has(key)) clusterMap.set(key,[]);
    clusterMap.get(key).push(group);
  }
  const rows = groupedRows.map(row=>[...row.values()]);
  const centers = new Map();
  function updateCenters(row) {
    const groups = row.flat();
    groups.forEach((group,index)=>centers.set(group,(index+.5)/groups.length));
  }
  rows.forEach(updateCenters);
  function orderRow(row,neighbors) {
    const groupOrder = group=>{
      const positions = [...neighbors.get(group)].map(id=>centers.get(id)).filter(Number.isFinite);
      return positions.length ? positions.reduce((sum,x)=>sum+x,0)/positions.length : centers.get(group);
    };
    for (const cluster of row) cluster.sort((a,b)=>groupOrder(a)-groupOrder(b));
    const clusterOrder = cluster=>cluster.reduce((sum,group)=>sum+groupOrder(group),0)/cluster.length;
    row.sort((a,b)=>clusterOrder(a)-clusterOrder(b));
    updateCenters(row);
  }
  // Order the same sibling groups by their children and parents to reduce long crossovers.
  for (let pass=0;pass<2;pass++) {
    [...rows].reverse().forEach(row=>orderRow(row,outgoing));
    rows.forEach(row=>orderRow(row,incoming));
  }
  const personRows = rows.map(row=>{
    let width = 0;
    const positions = row.flatMap((cluster,clusterIndex)=>{
      if (clusterIndex) width += 102;
      return cluster.flatMap((group,groupIndex)=>{
        if (groupIndex) width += 44;
        return members.get(group).map((id,index)=>{
          if (index) width += wholePairStep-wholeCardWidth;
          const x = width+wholeCardWidth/2;
          width += wholeCardWidth;
          return {id,x};
        });
      });
    });
    return {width,positions};
  });
  return {rows:personRows,familyLinks};
}
const relationshipColors = ["#28634f","#785093","#14658a","#a45323","#9a4361","#56662b","#4c5598","#8e5a20"];

function reserveLane(lanes,start,end) {
  const available = lanes.findIndex(ranges=>ranges.every(range=>range.end<start || range.start>end));
  const lane = available === -1 ? lanes.length : available;
  (lanes[lane] ??= []).push({start,end});
  return lane;
}

function wholeTreeRoutes(familyLinks,positions,scale,cell,nodeWidth,nodeHeight,rowHeight) {
  const byRow = new Map();
  const byColumn = new Map();
  const horizontals = [];
  const routes = familyLinks.map((family,index)=>{
    const parents = family.parents.map(id=>positions.get(id));
    const children = family.children.map(id=>positions.get(id));
    const color = relationshipColors[index % relationshipColors.length];
    const route = {color,people:[...family.parents,...family.children],horizontal:[],vertical:[]};
    if (!parents.length) return route;

    if (parents.length===2 && parents[0].index===parents[1].index && Math.abs(parents[0].x-parents[1].x)<cell*scale*1.1) {
      const [left,right] = parents.map(parent=>parent.x).sort((a,b)=>a-b);
      route.horizontal.push({left:left+nodeWidth/2,right:right-nodeWidth/2,y:parents[0].y+nodeHeight/2});
    }
    if (!children.length) return route;

    const firstChild = children.reduce((first,child)=>child.y<first.y?child:first);
    if (!byRow.has(firstChild.index)) byRow.set(firstChild.index,[]);
    const lanes = byRow.get(firstChild.index);
    const ports = [
      ...parents.map(parent=>({x:parent.x,y:parent.y+nodeHeight})),
      ...children.map(child=>({x:child.x,y:child.y}))
    ];
    const columns = ports.map(port=>port.x);
    // Include room for offset ports when checking whether two runs share a lane.
    const lane = reserveLane(lanes,Math.min(...columns)-20*scale,Math.max(...columns)+20*scale);
    route.run = {ports,lanes,lane,firstChild};
    return route;
  });
  for (const route of routes) {
    const run = route.run;
    if (run) {
      const gap = rowHeight*scale-nodeHeight;
      const y = run.firstChild.y-gap+(run.lane+1)*gap/(run.lanes.length+1);
      const ports = new Map();
      for (const port of run.ports) {
        if (!ports.has(port.x)) ports.set(port.x,[]);
        ports.get(port.x).push(port.y);
      }
      const columns = [];
      for (const [center,ends] of ports) {
        if (!byColumn.has(center)) byColumn.set(center,[]);
        const top = Math.min(y,...ends), bottom = Math.max(y,...ends);
        const lane = reserveLane(byColumn.get(center),top,bottom);
        const offset = lane % 2 ? (lane+1)/2 : -lane/2;
        const x = center+offset*5*scale;
        columns.push(x);
        route.vertical.push({x,top,bottom});
      }
      route.horizontal.push({left:Math.min(...columns),right:Math.max(...columns),y});
    }
    for (const segment of route.horizontal) horizontals.push({...segment,route});
  }
  const crossingGap = Math.max(1.3,2.8*scale);
  for (const route of routes) for (const vertical of route.vertical) {
    vertical.crossings = horizontals.filter(line=>line.route!==route &&
      line.left<vertical.x && vertical.x<line.right &&
      vertical.top+crossingGap<line.y && line.y<vertical.bottom-crossingGap
    ).map(line=>line.y).sort((a,b)=>a-b);
  }
  return {routes,crossingGap};
}

function paintWholeConnections(ctx,layout,width,height,scale) {
  ctx.clearRect(0,0,width,height);
  const {routes,crossingGap} = layout;
  for (const route of routes) {
    const selected = route.people.includes(selectedId);
    ctx.strokeStyle = route.color;
    ctx.globalAlpha = selected ? 1 : .7;
    ctx.lineWidth = selected ? Math.max(1.15,2.4*scale) : Math.max(.65,1.45*scale);
    ctx.beginPath();
    for (const {left,right,y} of route.horizontal) {
      ctx.moveTo(left,y);
      ctx.lineTo(right,y);
    }
    for (const {x,top,bottom,crossings} of route.vertical) {
      let start = top;
      // Break the vertical stroke at unrelated crossings. Family junctions stay connected.
      for (const y of crossings) {
        if (start<y-crossingGap) {
          ctx.moveTo(x,start);
          ctx.lineTo(x,y-crossingGap);
        }
        start = y+crossingGap;
      }
      ctx.moveTo(x,start);
      ctx.lineTo(x,bottom);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawWholeTree() {
  wholeLayout ??= buildWholeLayout();
  const {rows,familyLinks} = wholeLayout;
  const scene = $("scene");
  const diagram = $("diagram");
  const margin = 20;
  const naturalWidth = Math.max(...rows.map(row=>row.width))+margin*2;
  const naturalHeight = (rows.length-1)*wholeRowHeight+53+margin*2;
  wholeFitScale = Math.min(1,(diagram.clientWidth-6)/naturalWidth,(diagram.clientHeight-6)/naturalHeight);
  const scale = wholeFit ? wholeFitScale : zoom;
  const width = Math.max(diagram.clientWidth,Math.ceil(naturalWidth*scale));
  const height = Math.max(diagram.clientHeight,Math.ceil(naturalHeight*scale));
  scene.style.width = width+"px";
  scene.style.height = height+"px";
  const fragment = document.createDocumentFragment();
  const dpr = Math.min(devicePixelRatio || 1,2);
  const canvas = create("canvas");
  const bitmapScale = Math.min(dpr,7000/width,7000/height);
  canvas.width = Math.ceil(width*bitmapScale);
  canvas.height = Math.ceil(height*bitmapScale);
  canvas.style.width = width+"px";
  canvas.style.height = height+"px";
  fragment.append(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(bitmapScale,bitmapScale);
  const nodeWidth=wholeCardWidth*scale, nodeHeight=53*scale;
  const positions=new Map();
  rows.forEach((row,index)=>{
    const ordered=language==="fa" ? [...row.positions].reverse() : row.positions;
    ordered.forEach(({id,x:column})=>{
      const offset = (column-row.width/2)*scale;
      const x = width/2+(language==="fa"?-offset:offset);
      const y=(height-naturalHeight*scale)/2+(margin+index*wholeRowHeight)*scale;
      positions.set(id,{x,y,index});
      const person=personById(id);
      const name=localized(person.n);
      const node=button("","node whole-node"+(id===selectedId?" is-selected":""),()=>{
        selectedId=id;
        scene.querySelectorAll(".node").forEach(item=>{
          const selected=item.dataset.person===selectedId;
          item.classList.toggle("is-selected",selected);
          item.setAttribute("aria-pressed",String(selected));
        });
        paintWholeConnections(ctx,connections,width,height,scale);
        renderProfile();
        if (!expanded && matchMedia("(max-width: 800px)").matches) $("profile").scrollIntoView({block:"nearest"});
      });
      node.dataset.person=id;
      node.dir=language==="fa"?"rtl":"ltr";
      node.setAttribute("aria-label",name);
      node.setAttribute("aria-pressed",String(id===selectedId));
      node.title=name;
      node.style.cssText="left:"+(x-nodeWidth/2)+"px;top:"+y+"px;width:"+nodeWidth+"px;height:"+nodeHeight+"px;font-size:"+Math.max(3.9,14*scale)+"px;--node-zoom:"+scale;
      const content=create("span","node-content");
      content.append(create("span","node-name",name));
      if(scale>=.53 && person.born)content.append(create("span","node-date",year(person.born)));
      if(scale>=.63)node.append(avatar(person));
      node.append(content);
      fragment.append(node);
    });
  });
  const connections = wholeTreeRoutes(familyLinks,positions,scale,wholePairStep,nodeWidth,nodeHeight,wholeRowHeight);
  paintWholeConnections(ctx,connections,width,height,scale);
  scene.replaceChildren(fragment);
  $("zoom-value").textContent=formatNumber(Math.round(scale*100))+"%";
}
function drawTree() {
  if (treeMode==="whole") return drawWholeTree();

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
  const fragment = document.createDocumentFragment();
  const canvas = create("canvas");
  const pixelRatio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width*pixelRatio;
  canvas.height = height*pixelRatio;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  fragment.append(canvas);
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
    fragment.append(label);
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
      fragment.append(node);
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
  scene.replaceChildren(fragment);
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
  if (treeMode==="whole" || focusId !== selectedId) body.append(button(t("focus"),"quiet",()=>focusPerson(selectedId,true),"fit"));
  target.replaceChildren(hero,body);
}
function normalize(value) { return value.normalize("NFKC").toLowerCase().replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064b-\u065f\u200c]/g,"").trim(); }
function focusPerson(id,branch=false) {
  if(branch && treeMode==="whole") {
    treeMode="branch";
    zoom=1;
    wholeFit=true;
  }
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
  $("find-person").onclick=()=>{
    if (expanded) exitChartFullscreen();
    showView("people");
    $("search").focus();
  };
  $("search").oninput=renderPeople;
  $("actor").onchange=()=>{actor=$("actor").value;renderReview();};
  $("reset").hidden=isGuest;
  $("reset").onclick=()=>{if(confirm(t("confirmReset"))){changes=pendingSeed();persist();toast(t("resetDone"));}};
  const diagram = $("diagram");
  const scene = $("scene");
  enableMousePan(diagram);
  function adjustZoom(multiplier,point) {
    const whole = treeMode==="whole";
    const base = whole && wholeFit ? wholeFitScale : zoom;
    const minimum = whole ? Math.min(.06,wholeFitScale) : .58;
    const next = Math.max(minimum,Math.min(2,base*multiplier));
    if (next === base) return;
    const x = point && diagram.scrollLeft + point.x - scene.offsetWidth / 2;
    const y = point && diagram.scrollTop + point.y - scene.offsetHeight / 2;
    wholeFit=false;
    zoom=next;
    drawTree();
    if (point) {
      diagram.scrollTo(scene.offsetWidth/2+x*zoom/base-point.x,scene.offsetHeight/2+y*zoom/base-point.y);
    } else {
      fitTree();
    }
  }
  let wheelFrame = 0;
  let wheelDelta = 0;
  let wheelPoint;
  diagram.addEventListener("wheel",event=>{
    if (event.ctrlKey || event.metaKey || Math.abs(event.deltaY)<=Math.abs(event.deltaX)) return;
    event.preventDefault();
    const bounds = diagram.getBoundingClientRect();
    const units = event.deltaMode===1 ? 16 : event.deltaMode===2 ? diagram.clientHeight : 1;
    wheelDelta += event.deltaY * units;
    wheelPoint = {x:event.clientX-bounds.left,y:event.clientY-bounds.top};
    if (wheelFrame) return;
    wheelFrame = requestAnimationFrame(()=>{
      const multiplier = Math.exp(-Math.max(-250,Math.min(250,wheelDelta))/350);
      wheelFrame = wheelDelta = 0;
      if (view==="tree") adjustZoom(multiplier,wheelPoint);
    });
  },{passive:false});
  $("zoom-out").onclick=()=>adjustZoom(1/1.30);
  $("zoom-in").onclick=()=>adjustZoom(1.30);
  $("zoom-reset").onclick=()=>{zoom=1;wholeFit=true;drawTree();fitTree();};
  $("branch-mode").onclick=()=>setTreeMode("branch");
  $("whole-mode").onclick=()=>setTreeMode("whole");
  $("fullscreen").onclick=toggleFullscreen;
  $("chart-screen").addEventListener("cancel",event=>{
    event.preventDefault();
    exitChartFullscreen();
  });
  window.addEventListener("resize",scheduleChartResize);
  translate();
  showView("tree");
  requestAnimationFrame(fitTree);
  if(failed)toast(t("localFailed"));
}
init();

