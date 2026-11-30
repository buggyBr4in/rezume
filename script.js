const $ = (s, r = document) => r.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const blank = () => ({
  first: "",
  last: "",
  middle: "",
  phone: "",
  email: "",
  address: "",
  summary: "",
  edu: [{}],
  exp: [{}],
  skills: [],
  certs: [{}],
  proj: [{}],
  refs: [{}],
  tpl: "classic",
});
let D;
try {
  D = { ...blank(), ...JSON.parse(localStorage.getItem("rezume") || "{}") };
} catch (e) {
  D = blank();
}
const save = () => {
  try {
    localStorage.setItem("rezume", JSON.stringify(D));
  } catch (e) {}
};
const wipe = () => {
  if (!confirm("This will erase all your resume details from this device. Continue?"))
    return false;
  try {
    localStorage.removeItem("rezume");
  } catch (e) {}
  D = blank();
  return true;
};
const here = location.pathname.split("/").pop() || "index.html";
if ($("#nav")) {
  $("#nav").outerHTML =
    `<nav class="top"><div class="wrap bar"><a class="rz" href="index.html">RE.ZUME</a><button class="menu" aria-label="Menu" aria-expanded="false">☰</button><div class="links" id="links"><a href="index.html" class="${here === "index.html" ? "on" : ""}">Home</a><a href="templates.html" class="${here === "templates.html" ? "on" : ""}">Templates</a><a href="about.html" class="${here === "about.html" ? "on" : ""}">About Us</a><a class="btn" href="create.html">Create a Resume now &nbsp;→</a></div></div></nav>`;
  $(".menu").onclick = (e) => {
    const o = $("#links").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", o);
  };
}
if ($("#foot"))
  $("#foot").outerHTML =
    `<footer><div class="wrap"><div><a class="rz" href="index.html">RE.ZUME</a><p>Copyright © 2026 BSCS 1-5 PUPCOM TEAM RYZZA.</p><p>All rights reserved</p></div><div><h4>Company</h4><a href="about.html">About us</a><a href="about.html#contact">Contact us</a></div></div></footer>`;

const STEPS = [
  {
    t: "Personal Information",
    d: "Full name, contact number, email address, and location.",
    f: [
      ["first", "Please enter your first name:"],
      ["last", "Please enter your last name:"],
      ["middle", "Please enter your middle name:"],
      ["phone", "Please enter your contact number:", "tel"],
      ["email", "Please enter your email address", "email"],
      ["address", "Please enter your current address"],
    ],
  },
  {
    t: "Professional Summary",
    d: "A brief introduction about yourself, your career goals, and qualifications.",
    f: [
      [
        "summary",
        "Write 2–4 sentences about yourself, your goals and qualifications:",
        "area",
      ],
    ],
  },
  {
    t: "Educational Background",
    d: "Schools attended, degrees or courses, and graduation dates.",
    l: "edu",
    lf: [
      ["school", "Please enter the school attended"],
      ["degree", "Please enter your degree or course"],
      ["year", "Please enter your graduation date"],
    ],
    add: "Add another school",
  },
  {
    t: "Work Experience",
    d: "Previous positions, company names, employment dates, and responsibilities. No experience yet? Click NEXT PAGE.",
    l: "exp",
    lf: [
      ["role", "Please enter your position"],
      ["company", "Please enter the company name"],
      ["dates", "Please enter your employment dates"],
      ["desc", "Please describe your responsibilities", "area"],
    ],
    add: "Add another job",
  },
  {
    t: "Skills",
    d: "Relevant technical skills, soft skills, and other abilities.",
    k: 1,
  },
  {
    t: "Certifications and Achievements",
    d: "Certificates, awards, seminars, and other accomplishments.",
    l: "certs",
    lf: [
      ["name", "Please enter the certificate or award"],
      ["detail", "Please enter the issuer and date"],
    ],
    add: "Add another achievement",
  },
  {
    t: "Projects and Activities",
    d: "Academic projects, volunteer work, internships, or personal projects.",
    l: "proj",
    lf: [
      ["name", "Please enter the project or activity"],
      ["desc", "Please describe what you did", "area"],
    ],
    add: "Add another project",
  },
  {
    t: "References (Optional)",
    d: "Professional references, if available and requested.",
    l: "refs",
    lf: [
      ["name", "Please enter the reference name and position"],
      ["contact", "Please enter their contact details"],
    ],
    add: "Add another reference",
  },
];
const inp = (id, v, t) =>
  t === "area"
    ? `<textarea class="pill" id="${id}" placeholder="Type here">${esc(v)}</textarea>`
    : `<input class="pill" id="${id}" type="${t || "text"}" value="${esc(v)}" placeholder="Type here">`;
const fb = (lbl, id, v, t, e) =>
  `<div class="band fb"><div class="wrap"><label for="${id}">${lbl}</label>${inp(id, v, t)}${e ? `<div class="err" id="e_${e}"></div>` : ""}</div></div><div class="gap"></div>`;

function builder() {
  const n = Math.min(
      8,
      Math.max(1, +new URLSearchParams(location.search).get("s") || 1),
    ),
    s = STEPS[n - 1];
  let h = "";
  if (n === 1)
    h += `<div class="band"><div class="wrap hero"><div><h1 class="rz-h">RE.ZUME</h1><p>Create professional resumes that highlight your skills, experience, and potential. Simple, customizable, and ready for your next opportunity.</p></div><img src="img/mascot.png" alt="Resume mascot"></div></div><div class="gap"></div>
 <div class="band bd"><div class="wrap"><h2>To create your resume we’ll need :</h2><ol><li>Personal Information – Full name, contact number, email address, and location.</li><li>Professional Summary – A brief introduction about yourself, your career goals, and qualifications.</li><li>Educational Background – Schools attended, degrees or courses, and graduation dates.</li><li>Work Experience – Previous positions, company names, employment dates, and responsibilities.</li><li>Skills – Relevant technical skills, soft skills, and other abilities.</li><li>Certifications and Achievements – Certificates, awards, seminars, and other accomplishments.</li><li>Projects and Activities – Academic projects, volunteer work, internships, or personal projects.</li><li>References (Optional) – Professional references, if available and requested.</li></ol><p class="note">Don’t worry if you don’t have work experience yet! You can still create a professional resume using your education, skills, academic projects, and other relevant experiences.</p></div></div><div class="gap"></div>`;
  h += `<div class="band bd ttl"><h2>${n}. ${s.t} – ${s.d}</h2></div><div class="gap"></div>`;
  if (s.f)
    h += s.f
      .map(([k, l, t]) => fb(l, "f_" + k, D[k], t, n === 1 ? k : ""))
      .join("");
  if (s.l)
    h +=
      D[s.l]
        .map(
          (e, i) =>
            s.lf
              .map(([k, l, t]) => fb(l, `${s.l}_${i}_${k}`, e[k], t))
              .join("") +
            `<div class="wrap np" style="padding-bottom:20px"><button class="btn" data-del="${i}">Remove this entry</button></div>`,
        )
        .join("") +
      `<div class="wrap np" style="padding-top:10px;padding-bottom:30px"><button class="btn" data-add="1">+ ${s.add}</button></div>`;
  if (s.k)
    h += `<div class="band fb"><div class="wrap"><label for="sk">Type a skill and press Enter:</label>${inp("sk", "")}<div style="margin-top:12px"><button class="btn" data-sk="1">Add skill</button></div><div>${D.skills.map((x, i) => `<span class="chip">${esc(x)}<button data-rs="${i}" aria-label="Remove">×</button></span>`).join("")}</div></div></div><div class="gap"></div>`;
      h += `<div class="band next"><div class="wrap">${n > 1 ? `<a class="bk" href="create.html?s=${n - 1}">← Back</a>` : ""}<button data-next="1">${n < 8 ? "NEXT PAGE" : "BUILD MY RESUME"}</button><button class="btn alt wipe" data-wipe="1">Clear my data</button></div></div>`;
  $("#bd").innerHTML = h;
}
function valid() {
  let ok = true;
  const set = (k, m) => {
    $("#e_" + k).textContent = m;
    if (m) ok = false;
  };
  set("first", D.first.trim() ? "" : "Please enter your first name.");
  set("last", D.last.trim() ? "" : "Please enter your last name.");
  set(
    "phone",
    /^[+()\d\s-]{7,}$/.test(D.phone.trim())
      ? ""
      : "Please enter a valid contact number.",
  );
  set(
    "email",
    /^\S+@\S+\.\S+$/.test(D.email.trim())
      ? ""
      : "Please enter a valid email, like name@mail.com.",
  );
  set("address", D.address.trim() ? "" : "Please enter your current address.");
  return ok;
}
function initBuilder() {
  const n = Math.min(
      8,
      Math.max(1, +new URLSearchParams(location.search).get("s") || 1),
    ),
    s = STEPS[n - 1],
    bd = $("#bd");
  builder();
  const addSk = () => {
    const v = $("#sk").value.trim();
    if (v) {
      D.skills.push(v);
      save();
      builder();
      $("#sk").focus();
    }
  };
  bd.oninput = (e) => {
    const id = e.target.id || "";
    if (id.startsWith("f_")) D[id.slice(2)] = e.target.value;
    else {
      const m = id.match(/^(\w+)_(\d+)_(\w+)$/);
      if (m) D[m[1]][+m[2]][m[3]] = e.target.value;
    }
    save();
  };
  bd.onkeydown = (e) => {
    if (e.target.id === "sk" && e.key === "Enter") {
      e.preventDefault();
      addSk();
    }
  };
  bd.onclick = (e) => {
    const b = e.target.closest("button"),
      d = b && b.dataset;
    if (!b) return;
    if (d.add) {
      D[s.l].push({});
      save();
      builder();
    } else if (d.del !== undefined) {
      D[s.l].splice(+d.del, 1);
      if (!D[s.l].length) D[s.l].push({});
      save();
      builder();
    } else if (d.rs !== undefined) {
      D.skills.splice(+d.rs, 1);
      save();
      builder();
    } else if (d.wipe) {
        if (wipe()) location.href = "create.html";
    } else if (d.sk) addSk();
    else if (d.next) {
      if (n === 1 && !valid()) {
        $(".err:not(:empty)").scrollIntoView({ block: "center" });
        return;
      }
      location.href = n < 8 ? `create.html?s=${n + 1}` : "preview.html";
    }
  };
}
const has = (a) => a.filter((x) => Object.values(x).some((v) => v && v.trim()));
function resume(d, tpl) {
  const name =
      [d.first, d.middle, d.last].filter(Boolean).map(esc).join(" ") ||
      "Your Name",
    ct = [d.phone, d.email, d.address].filter(Boolean).map(esc);
  const S = (t, b) => (b ? `<h2>${t}</h2>${b}` : "");
  const exp = has(d.exp)
    .map(
      (e) =>
        `<div class="it">${esc(e.role)}${e.company ? ", " + esc(e.company) : ""}<span>${esc(e.dates)}</span></div><p>${esc(e.desc)}</p>`,
    )
    .join("");
  const edu = has(d.edu)
    .map(
      (e) =>
        `<div class="it">${esc(e.school)}<span>${esc(e.year)}</span></div><p>${esc(e.degree)}</p>`,
    )
    .join("");
  const cer = has(d.certs)
    .map(
      (e) =>
        `<p><b>${esc(e.name)}</b>${e.detail ? " – " + esc(e.detail) : ""}</p>`,
    )
    .join("");
  const pr = has(d.proj)
    .map((e) => `<div class="it">${esc(e.name)}</div><p>${esc(e.desc)}</p>`)
    .join("");
  const rf = has(d.refs)
    .map(
      (e) =>
        `<p><b>${esc(e.name)}</b>${e.contact ? " – " + esc(e.contact) : ""}</p>`,
    )
    .join("");
  const main =
    S("Summary", d.summary.trim() ? `<p>${esc(d.summary)}</p>` : "") +
    S("Experience", exp) +
    S("Education", edu) +
    S("Projects &amp; Activities", pr) +
    S("Certifications &amp; Achievements", cer) +
    S("References", rf);
  if (tpl === "modern")
    return `<div class="paper t-modern"><aside><h2>Contact</h2>${ct.map((c) => `<p>${c}</p>`).join("")}${d.skills.length ? "<h2>Skills</h2>" + d.skills.map((x) => `<p>${esc(x)}</p>`).join("") : ""}</aside><main><h1>${name}</h1>${main}</main></div>`;
  return `<div class="paper t-${tpl}"><header><h1>${name}</h1><div class="sub">${ct.join(" &nbsp;|&nbsp; ")}</div></header>${main}${S("Skills", d.skills.length ? `<p>${d.skills.map(esc).join(", ")}</p>` : "")}</div>`;
}
const TPL = [
  ["classic", "Classic", "Centered header with serif type."],
  ["modern", "Modern", "Pink sidebar for contact and skills."],
  ["minimal", "Minimal", "Light, airy and clean."],
];
const sample = {
  first: "Maria",
  last: "Santos",
  middle: "",
  phone: "0917 123 4567",
  email: "maria@email.com",
  address: "San Mateo, Rizal",
  summary: "Detail-oriented graduate who builds clean, responsive websites.",
  edu: [
    {
      school: "University of Rizal",
      degree: "BS Information Technology",
      year: "2022–2026",
    },
  ],
  exp: [
    {
      role: "Intern",
      company: "Bright Studio",
      dates: "2025",
      desc: "Built landing pages.",
    },
  ],
  skills: ["HTML", "CSS", "JavaScript"],
  certs: [{ name: "Responsive Web Design", detail: "freeCodeCamp" }],
  proj: [],
  refs: [],
};
function initTemplates() {
  $("#tp").innerHTML = TPL.map(
    ([k, n, t]) =>
      `<div class="cd"><div class="th">${resume(sample, k)}</div><h3>${n}</h3><p>${t}</p><br><button class="btn" data-use="${k}">Use ${n}</button></div>`,
  ).join("");
  $("#tp").onclick = (e) => {
    const b = e.target.closest("[data-use]");
    if (b) {
      D.tpl = b.dataset.use;
      save();
      location.href = "create.html";
    }
  };
}
function initPreview() {
  const r = () => {
    $("#tb").innerHTML =
      TPL.map(
        ([k, n]) =>
          `<button class="btn ${D.tpl === k ? "on" : ""}" data-use="${k}">${n}</button>`,
      ).join("") +
      '<span style="flex:1"></span><a class="btn" href="create.html">Edit details</a><button class="btn" data-pdf="1">Download PDF</button><button class="btn alt" data-wipe="1">Clear my data</button>';
    $("#rs").innerHTML = resume(D, D.tpl);
  };
  r();
  $("#tb").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.use) {
      D.tpl = b.dataset.use;
      save();
      r();
    }
    if (b.dataset.pdf) window.print();
        if (b.dataset.wipe && wipe()) location.href = "create.html";
  };
}
if ($("#bd")) initBuilder();
if ($("#tp")) initTemplates();
if ($("#rs")) initPreview();
