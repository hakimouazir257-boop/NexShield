// Edit this file to change site content. Empty fields (gh, email...) are hidden or shown as placeholders.
module.exports = {
  principles: [
    ["RESPONSIBILITY", "Security testing must be authorized, controlled, and ethical."],
    ["PRECISION", "Identify weaknesses, understand their impact, and provide meaningful recommendations."],
    ["CONTINUOUS DEVELOPMENT", "Improve security knowledge, technical capabilities, and defensive practices continuously."]
  ],
  caps: [
    { c: "blue", icon: "◈", t: "WEBSITE SECURITY", d: "Assessing website security and identifying common weaknesses that could expose digital assets to risk.",
      i: ["Website Vulnerability Assessment", "Website Security Auditing", "SQL Injection Detection", "Cross-Site Scripting (XSS) Detection", "Website Security Analysis"] },
    { c: "purple", icon: "⬡", t: "WEB APPLICATION SECURITY", d: "Evaluating web application security, access controls, and common application-level vulnerabilities.",
      i: ["Web Application Security Testing", "OWASP Top 10 Assessment", "Authentication & Access Control Testing", "Input Validation Assessment", "Path Traversal Detection"] },
    { c: "amber", icon: "◎", t: "SECURITY ASSESSMENT & ANALYSIS", d: "Analyzing technical security risks, assessing exposed weaknesses, and delivering structured findings.",
      i: ["Network Security Assessment", "Vulnerability Scanning", "Security Testing & Analysis", "Technical Security Reporting", "Security Recommendations"] }
  ],
  // status: shown on each card. Change to "AVAILABLE" only when the service can really be delivered.
  services: [
    { c: "blue", t: "WEBSITE SECURITY ASSESSMENT", d: "Review website security and identify potential weaknesses through authorized assessment.", status: "AREA OF FOCUS" },
    { c: "purple", t: "WEB APPLICATION SECURITY TESTING", d: "Evaluate web application components against common security risks and vulnerabilities.", status: "AREA OF FOCUS" },
    { c: "amber", t: "VULNERABILITY ASSESSMENT", d: "Identify, analyze, and prioritize potential security weaknesses.", status: "AREA OF FOCUS" },
    { c: "blue", t: "SECURITY REPORTING", d: "Provide clear technical findings, explain their potential impact, and recommend appropriate remediation steps.", status: "AREA OF FOCUS" },
    { c: "purple", t: "SECURE DEVELOPMENT", d: "Promote secure coding practices and help improve application security during development.", status: "AREA OF FOCUS" }
  ],
  lab: [
    ["Network Security Research", "Nmap"], ["Web Vulnerability Research", "Burp Suite"], ["OWASP Security Testing", "OWASP ZAP"],
    ["Linux Security Environment", "Controlled lab"], ["Security Tools Exploration", "Nmap · Burp Suite · OWASP ZAP"]
  ].map(([t, tool]) => ({ t, tool, status: "IN PROGRESS" })),
  projects: [
    { t: "Project title", d: "Placeholder. Replace with a real project description.", tech: ["Tech"], cat: "Category", status: "PROJECT IN DEVELOPMENT", gh: "" },
    { t: "Project title", d: "Placeholder. Replace with a real project description.", tech: ["Tech"], cat: "Category", status: "PROJECT IN DEVELOPMENT", gh: "" }
  ],
  insights: [
    ["Why Small Businesses Need Website Security", "Awareness"], ["Understanding the OWASP Top 10", "Web Applications"],
    ["Common Website Security Mistakes", "Website Security"], ["SQL Injection Explained", "Vulnerabilities"],
    ["Authentication vs Authorization", "Access Control"], ["Why HTTPS Alone Is Not Enough", "Website Security"]
  ].map(([t, cat]) => ({ t, cat, d: "Article in preparation.", date: "Date to be announced", url: "" })),
  steps: [
    ["UNDERSTAND", "Understand the client’s website, environment, objectives, and security requirements."],
    ["ASSESS", "Conduct authorized and controlled security assessments within an agreed scope."],
    ["REPORT", "Document findings, explain risks, and provide clear recommendations."],
    ["IMPROVE", "Support remediation where agreed and verify improvements through appropriate retesting."]
  ],
  contact: { email: "", linkedin: "", github: "" }
};
