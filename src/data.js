// Edit this file to update the site. No other file needs to change.
// Optional: drop a portrait at public/photo.jpg and it appears in the hero.

export const profile = {
  name: "Thairu Samuel Wanjuri",
  initials: "SW",
  photo: "/Photo.png",
  title: "Full Stack developer and IT student",
  status: "Open to internships and junior roles",
  headline: "I build systems that hold up in production.",
  intro:
    "I am a fourth-year Information Technology student at The Cooperative University of Kenya with a Django certificate. I build multi-tenant portals, background services and reporting tools, and I deploy them myself.",
  location: "Ongata Rongai, Kenya",
  email: "wanjurisamuel@gmail.com",
  phone: "+254793578719",
  phoneDisplay: "+254 793 578 719",
  github: "https://github.com/he-who-must-not-be-nam3d",
  githubHandle: "he-who-must-not-be-nam3d",
  cv: "#",
};

export const about = [
  "I study Information Technology at The Cooperative University of Kenya, and I have a certificate in Django Web development from eMobilis Institute. Most of my practical work is in Django and React, from data models and permissions to deployment on a Linux server.",
  "My strongest project is a device management portal for breathalyser hardware for the company Alcoblow Solutions Limited. It taught me to think about tenant isolation, ingestion pipelines that must not lose data, and the reporting that customers actually ask for.",
  "Before Django I built with PHP, Laravel, JavaScript and CSS, and I now use React for front ends.",
];

export const focus = [
  {
    title: "Multi-tenant web portals",
    text: "System applications where each organization only sees its own data, with roles, audit logs and branding.",
    points: ["Tenant-scoped querysets", "Role-based access", "Activity logging"],
  },
  {
    title: "Ingestion and background services",
    text: "Services that accept data from devices, validate it and store it reliably, separate from the web app.",
    points: ["asyncio receivers", "Validation and deduplication", "Review queues for exceptions"],
  },
  {
    title: "Reports and deployment",
    text: "Exports people can use, and releases that can be rolled back.",
    points: ["CSV reports", "Scripted deploys with backups", "Nginx, Gunicorn, systemd"],
  },
];

export const featured = {
  title: "Alcoblow Device Management Portal",
  tag: "Private project",
  summary:
    "A multi-tenant system for managing Z5 breathalyser devices. Organizations register devices, collect readings automatically, review exceptions and export reports, and each organization only sees its own data.",
  stack: ["Python", "Django 5.2", "asyncio", "MySQL / MariaDB", "Gunicorn", "Bootstrap 5", "Chart.js", "OpenLiteSpeed", "systemd"],
  parts: [
    {
      name: "Django web portal",
      text: "Super admins and customer accounts manage organizations, users, devices, employees, readings, reports, communications and branding.",
    },
    {
      name: "Independent device receiver",
      text: "A separate asyncio service that accepts device uploads, validates the serial number, authentication and account, normalizes and classifies each reading, links it to an employee and suppresses duplicates. It shares only the database with the portal.",
    },
  ],
  highlights: [
    "Customer views start from a tenant-scoped queryset, and readings belong to the account that owned the device at receipt.",
    "Review queue for unmatched, ambiguous and duplicate readings.",
    "Employee and reading reports with CSV export.",
    "SMTP notifications with Fernet-encrypted credentials at rest.",
    "Activity log for logins, terms acceptance and user actions.",
    "Deploy script: backup, migrate, collectstatic, restart, health check.",
  ],
};

export const projects = [
  {
    title: "Moviehub",
    text: "A movie recommendation system for browsing movies and watching trailers.",
    stack: ["PHP", "JavaScript", "CSS"],
    href: "https://github.com/he-who-must-not-be-nam3d/Moviehub",
  },
  {
    title: "Job Portal",
    text: "A job listing portal built with Laravel.",
    stack: ["Laravel", "PHP", "MySQL"],
    href: "https://github.com/he-who-must-not-be-nam3d/job-portal",
  },
];

export const skills = [
  { group: "Backend", items: ["Python", "Django", "asyncio", "PHP", "Laravel", "MySQL"] },
  { group: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "Bootstrap"] },
  { group: "Deployment", items: ["Linux VPS", "Nginx", "Gunicorn", "systemd", "Git"] },
];

export const education = [
  { title: "BSc Information Technology", place: "The Cooperative University of Kenya", when: "Fourth year" },
  { title: "Certificate in Django", place: "Django certification", when: "Completed" },
];
