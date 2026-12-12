// Edit this file to update the site. No other file needs to change.
// Avatar: put an image in /public and set `photo` below. Use "" to show initials.

export const profile = {
  name: "Thairu Samuel Wanjuri",
  first: "Samuel",
  initials: "SW",
  photo: "/Photo.png",
  title: "Full Stack developer and IT student",
  status: "Open to internships and junior roles",
  headline: "I build systems that hold up in production.",
  intro:
    "I am a fourth-year Information Technology student at The Cooperative University of Kenya with a Django certificate. I build full stack systems with Django, Flask, React and Next.js, and WordPress websites for clients.",
  location: "Ongata Rongai, Kenya",
  email: "wanjurisamuel@gmail.com",
  phone: "+254793578719",
  phoneDisplay: "+254 793 578 719",
  github: "https://github.com/he-who-must-not-be-nam3d",
  githubHandle: "he-who-must-not-be-nam3d",
  cv: "#",
};

// Hero map: the kinds of work I do. Hover or tap a step.
export const buildMap = [
  { label: "WordPress websites", text: "Websites for tour operators and other businesses, designed and built in WordPress." },
  { label: "Django systems", text: "Back ends and admin portals, including a school management system and a device management portal." },
  { label: "Flask and React", text: "A school management system with a Flask back end and a React front end." },
  { label: "Django and Next.js", text: "A travel booking system for a safari transport company, currently in development." },
  { label: "Deployment", text: "I deploy on Linux servers with Nginx, Gunicorn and systemd." },
];

// Each card opens a dialog. Add `link` to show a "Visit" button.
export const projects = [
  {
    area: "School management",
    title: "TPS School Management System",
    client: "The Pinacle School",
    status: "",
    visual: "users · assessments · attendance · grades · visitors",
    blurb: "A school management system covering users, assessments, attendance, grades and visitors.",
    summary: "A school management system built in Django and HTML for The Pinacle School.",
    details: [
      "Modules: users, assessments, attendance, grades (classes) and visitors.",
      "Attendance covers staff and students. Staff attendance is connected to a biometric device.",
    ],
    stack: ["Django", "HTML", "Python"],
    link: "",
  },
  {
    area: "School management",
    title: "Nipashe School Management System",
    client: "Nipashe Solutions",
    status: "",
    visual: "Flask + React",
    blurb: "A school management system with a Flask back end and a React front end.",
    summary: "A school management system built for Nipashe Solutions.",
    details: ["Flask back end with a React front end."],
    stack: ["Flask", "React", "Python"],
    link: "",
  },
  {
    area: "Travel booking",
    title: "Vanvic Safari Booking System",
    client: "Vanvic Safari Transport",
    status: "In progress",
    visual: "Django + Next.js",
    blurb: "A travel booking system for a safari transport company. I also built their website.",
    summary: "A travel booking system for Vanvic Safari Transport, currently being built.",
    details: [
      "Built with Django and Next.js.",
      "I also designed and built the company's WordPress website.",
    ],
    stack: ["Django", "Next.js", "WordPress"],
    link: "",
  },
  {
    area: "Device management",
    title: "Alcoblow Device Management Portal",
    client: "Alcoblow Solutions Limited",
    status: "",
    visual: "Django + asyncio",
    blurb: "A multi-tenant portal for managing breathalyser devices and their readings.",
    summary: "A multi-tenant system for managing Z5 breathalyser devices. Each organization only sees its own data.",
    details: [
      "A Django portal for organizations, users, devices, employees, readings and reports.",
      "A separate asyncio receiver that accepts device uploads, normalizes readings and suppresses duplicates.",
      "A review queue for unmatched or duplicate readings, CSV reports and scripted deployment.",
    ],
    stack: ["Django", "asyncio", "MySQL / MariaDB", "Gunicorn", "systemd"],
    link: "",
  },
];

// Put each client's website address in `href` to show a "Visit site" link.
// Put each client's website address in `href` to show a "Visit site" link.
export const clients = [
  {
    name: "Vanvic Safari Transport",
    kind: "WordPress website",
    text: "Website for a 4x4 safari vehicle hire company in Nairobi, with a fleet section, Nairobi activities, safari routes, a blog and a booking form. I am also building their booking system.",
    href: "https://vanvicsafaritransport.com/",
  },
  {
    name: "Woodley Wild Adventures",
    kind: "WordPress website",
    text: "Website for a safari operator covering Kenya, Tanzania, Uganda and Rwanda, with tours by destination, quote requests and an online payment link.",
    href: "https://woodleywildadventures.com/",
  },
  {
    name: "Four Brothers Adventures",
    kind: "WordPress website",
    text: "Website for a Kenyan safari and tours operator, with tour packages, a safari-planning form, a blog and customer reviews.",
    href: "https://fourbrothersadventures.com/",
  },
  {
    name: "Shantec Systems Enterprise",
    kind: "WordPress online shop",
    text: "TecShop, Shantec's online marketplace, with a large product catalogue by category, a cart and a wishlist.",
    href: "https://shantec.co.ke/",
  },
  {
    name: "Jaramogi Honey",
    kind: "WordPress online shop",
    text: "Website and online shop for a beekeeping business, selling honey, hives and beekeeping equipment, and offering hive construction, preparation, inspection and honey harvesting.",
    href: "https://jaramogi.com/",
  },
];

export const earlier = [
  { title: "Moviehub", text: "A movie recommendation system with browsing and trailers.", stack: "PHP, JavaScript, CSS", href: "https://github.com/he-who-must-not-be-nam3d/Moviehub" },
  { title: "Job Portal", text: "A job listing portal built with Laravel.", stack: "Laravel, PHP, MySQL", href: "https://github.com/he-who-must-not-be-nam3d/job-portal" },
];

export const experience = [
  { when: "Now", title: "BSc Information Technology", place: "The Cooperative University of Kenya", note: "Fourth year." },
  { when: "Completed", title: "Certificate in Django web development", place: "eMobilis Institute", note: "Django and React systems for schools and companies." },
  { when: "Earlier", title: "PHP, Laravel and JavaScript projects", place: "Personal and coursework", note: "Moviehub and a Laravel job portal." },
];

export const toolbox = [
  "Python", "Django", "Flask", "asyncio", "React", "Next.js", "JavaScript", "HTML", "CSS", "Bootstrap",
  "WordPress", "PHP", "Laravel", "MySQL / MariaDB", "Gunicorn", "Nginx", "systemd", "Linux VPS", "Git",
];
