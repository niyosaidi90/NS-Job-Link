// Vercel Serverless Function
// Serves findjobs.html with dynamic per-job Open Graph meta tags
// so WhatsApp, Twitter, LinkedIn, and Facebook show job-specific previews.

const https = require("https");
const fs    = require("fs");
const path  = require("path");

// ── Job data (lightweight — no base64 images) ────────────────────────────────
const JOBS = [
  { id:1,  title:"RISE Learning Facilitator (637 Places)", company:"Ministry of Education / UNICEF / Mastercard Foundation", location:"All 30 Districts, Rwanda", type:"Internship", workplace:"On-site", salary:"Monthly stipend", applyUrl:"https://rise.elearning.reb.rw/apply/learning-facilitators-2026", description:"The RISE programme is recruiting 637 Learning Facilitators across all 30 districts of Rwanda. Deadline: 14 December 2026.", image:"" },
  { id:2,  title:"ICT Teacher (A0)", company:"Rwanda TVET Board (RTB)", location:"Rwanda (Assigned TVET School)", type:"Full-time", workplace:"On-site", salary:"Government salary scale Level 6.II", applyUrl:"https://recruitment.mifotra.gov.rw/", description:"Deliver quality ICT training in a TVET school. Deadline: 8 December 2026.", image:"" },
  { id:3,  title:"IT Technician", company:"Rwanda TVET Board (RTB)", location:"Rwanda (Assigned TVET School)", type:"Full-time", workplace:"On-site", salary:"Government salary scale Level 8.II", applyUrl:"https://recruitment.mifotra.gov.rw/", description:"Support and maintain school computer systems and digital learning infrastructure. Deadline: 8 December 2026.", image:"" },
  { id:4,  title:"Communication and Mass Education Specialist", company:"National Child Development Agency (NCD)", location:"Kigali, Rwanda", type:"Contract", workplace:"On-site", salary:"Contract Level 3.II", applyUrl:"https://recruitment.mifotra.gov.rw/", description:"Lead communications for the National Child Development Agency. Deadline: 11 December 2026.", image:"" },
  { id:5,  title:"Director of Administration and Financial Unit", company:"Special Guarantee Fund (SGF)", location:"Kigali, Rwanda", type:"Contract", workplace:"On-site", salary:"Contract Level 3.II", applyUrl:"https://recruitment.mifotra.gov.rw/", description:"Lead the Administration and Financial Unit of the Special Guarantee Fund. Deadline: 11 December 2026.", image:"" },
  { id:6,  title:"Marketing Director", company:"micro1", location:"Remote · Worldwide", type:"Contract", workplace:"Remote", salary:"$30–$60/hr", applyUrl:"https://jobs.micro1.ai/post/f1270ccc-62d3-44eb-ad12-9a346a7fb83b", description:"Contribute strategic marketing expertise to an AI training project at micro1.", image:"" },
  { id:7,  title:"Rubrics Expert – Generalist", company:"Mercor", location:"Remote · Worldwide", type:"Contract", workplace:"Remote", salary:"$85–$110/hr", applyUrl:"https://mercor.com/", description:"Build evaluation tasks testing how well AI models handle professional work. $85–$110/hr.", image:"" },
  { id:8,  title:"Rubrics Expert – Technology & Software", company:"Mercor", location:"Remote · Worldwide", type:"Contract", workplace:"Remote", salary:"$80–$120/hr", applyUrl:"https://mercor.com/", description:"Build evaluation tasks for the technology and software track at Mercor. $80–$120/hr.", image:"" },
  { id:9,  title:"Marketing Analytics Lead", company:"micro1", location:"Remote · Worldwide", type:"Contract", workplace:"Remote", salary:"$20–$50/hr", applyUrl:"https://micro1.ai/", description:"Develop marketing analytics tasks and evaluate AI marketing performance outputs.", image:"" },
  { id:10, title:"Growth Marketing Manager", company:"micro1", location:"Remote · Worldwide", type:"Contract", workplace:"Remote", salary:"$20–$40/hr", applyUrl:"https://micro1.ai/", description:"Develop growth marketing tasks and evaluate AI acquisition and retention strategies.", image:"" },
  { id:11, title:"Social and Community Lead", company:"micro1", location:"Remote · Worldwide", type:"Contract", workplace:"Remote", salary:"$20–$35/hr", applyUrl:"https://micro1.ai/", description:"Apply social media and community management expertise to an AI training project.", image:"" },
  { id:12, title:"Remote Data Entry Specialist", company:"Appen", location:"Remote · Africa Eligible", type:"Freelance", workplace:"Remote", salary:"$14–$25/hr", applyUrl:"https://appen.com/", description:"Complete data entry, categorisation, and AI training tasks from anywhere in the world.", image:"" },
  { id:13, title:"Virtual Assistant", company:"Time Etc", location:"Remote · Worldwide", type:"Part-time", workplace:"Remote", salary:"$18–$30/hr", applyUrl:"https://web.timeetc.com/", description:"Provide remote administrative support to executives and entrepreneurs.", image:"" },
  { id:14, title:"AI Content Reviewer & Annotator", company:"Scale AI", location:"Remote · Global", type:"Freelance", workplace:"Remote", salary:"$20–$45/hr", applyUrl:"https://scale.com/jobs", description:"Review and rank AI-generated responses to improve large language models at Scale AI.", image:"" }
];

const BASE_URL = "https://ns-job-link.vercel.app";
const LOGO_URL = `${BASE_URL}/logo.png`;

// ── Helpers ───────────────────────────────────────────────────────────────────
function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isSocialCrawler(ua) {
  if (!ua) return false;
  const crawlers = [
    "whatsapp", "facebookexternalhit", "twitterbot", "linkedinbot",
    "telegrambot", "slackbot", "discordbot", "googlebot", "bingbot",
    "applebot", "pinterest", "vkshare", "w3c_validator"
  ];
  const lower = ua.toLowerCase();
  return crawlers.some(c => lower.includes(c));
}

// ── Main handler ──────────────────────────────────────────────────────────────
module.exports = async function handler(req, res) {
  const url     = new URL(req.url, BASE_URL);
  const jobId   = Number(url.searchParams.get("job"));
  const ua      = req.headers["user-agent"] || "";
  const isCrawler = isSocialCrawler(ua);

  // Find the job
  const job = JOBS.find(j => j.id === jobId);

  // If not a crawler, or no job ID — just serve the static findjobs.html
  if (!isCrawler || !job) {
    const htmlPath = path.join(process.cwd(), "findjobs.html");
    try {
      let html = fs.readFileSync(htmlPath, "utf8");
      // If a job ID is in URL and job exists, update the static OG tags for crawlers
      if (job) {
        const jobUrl  = `${BASE_URL}/findjobs.html?job=${job.id}`;
        const imgUrl  = job.image || LOGO_URL;
        const title   = `${esc(job.title)} at ${esc(job.company)} — NS Job Link`;
        const desc    = `📍 ${esc(job.location)} · ${esc(job.type)} · ${esc(job.salary)}\n\n${esc(job.description)}\n\n✅ Apply: ${esc(job.applyUrl)}`;
        html = html
          .replace(/<meta property="og:title"[^>]*>/,  `<meta property="og:title" content="${title}" id="ogTitle">`)
          .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(desc)}" id="ogDesc">`)
          .replace(/<meta property="og:url"[^>]*>/,    `<meta property="og:url" content="${esc(jobUrl)}" id="ogUrl">`)
          .replace(/<meta property="og:image"[^>]*>/,  `<meta property="og:image" content="${esc(imgUrl)}" id="ogImage">`)
          .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" id="twTitle">`)
          .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(desc)}" id="twDesc">`)
          .replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${esc(imgUrl)}" id="twImage">`);
      }
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=300");
      res.status(200).send(html);
    } catch (err) {
      res.status(500).send("Error loading page: " + err.message);
    }
    return;
  }

  // ── Social crawler + valid job → return minimal HTML with correct OG tags ──
  const jobUrl = `${BASE_URL}/findjobs.html?job=${job.id}`;
  const imgUrl = job.image || LOGO_URL;
  const title  = `${job.title} at ${job.company} — NS Job Link`;
  const desc   = `📍 ${job.location} · ${job.type} · ${job.salary}\n\n${job.description}\n\n✅ Apply now: ${job.applyUrl}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">

<!-- Open Graph — read by WhatsApp, Facebook, LinkedIn -->
<meta property="og:type"        content="article">
<meta property="og:site_name"   content="NS Job Link">
<meta property="og:url"         content="${esc(jobUrl)}">
<meta property="og:title"       content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image"       content="${esc(imgUrl)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">

<!-- Twitter Card -->
<meta name="twitter:card"        content="summary_large_image">
<meta name="twitter:title"       content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image"       content="${esc(imgUrl)}">

<!-- Redirect browser users to the real page -->
<meta http-equiv="refresh" content="0;url=${esc(jobUrl)}">
<link rel="canonical" href="${esc(jobUrl)}">
</head>
<body>
<p>Loading job listing... <a href="${esc(jobUrl)}">Click here if not redirected</a></p>
</body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=60");
  res.status(200).send(html);
};
