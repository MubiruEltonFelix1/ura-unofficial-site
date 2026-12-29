const services=[
  [
    "id-card",
    "Get a TIN",
    "Register for a Tax Identification Number",
    "https://ura.go.ug/en/domestic-taxes/tin-application/"
  ],
  [
    "file-check",
    "File a return",
    "Submit your tax returns online",
    "https://ura.go.ug/en/domestic-taxes/returns/"
  ],
  [
    "credit-card",
    "Make a payment",
    "Generate a payment reference number (PRN)",
    "https://ura.go.ug/en/domestic-taxes/make-a-payment/"
  ],
  [
    "badge-check",
    "Tax clearance",
    "Apply for a clearance certificate",
    "https://ura.go.ug/en/tax-clearance/"
  ],
  [
    "scan-search",
    "Track application",
    "Check the status of your application",
    "https://ura.go.ug/en/domestic-taxes/track-application-status/"
  ],
  [
    "receipt-text",
    "EFRIS",
    "Manage electronic invoices and receipts",
    "https://ura.go.ug/en/efris/"
  ],
  [
    "car-front",
    "Motor vehicles",
    "Access vehicle registration and search services",
    "https://ura.go.ug/en/domestic-taxes/motor-vehicle/"
  ],
  [
    "shield-check",
    "Verify a document",
    "Check the authenticity of a URA document",
    "https://ura.go.ug/en/document-authentication/"
  ],
  [
    "search",
    "Search TIN",
    "Look up a taxpayer identification number",
    "https://ura.go.ug/en/domestic-taxes/tin-application/search-tin/"
  ],
  [
    "wallet",
    "Get a refund",
    "Request a refund for overpaid taxes",
    "https://ura.go.ug/en/domestic-taxes/get-a-refund/"
  ],
  [
    "stamp",
    "Stamp duty",
    "Find stamp duty services for legal documents",
    "https://ura.go.ug/en/domestic-taxes/stamp-duty/"
  ],
  [
    "scale",
    "Objections and appeals",
    "Challenge a tax decision",
    "https://ura.go.ug/en/domestic-taxes/objection-appeals/"
  ],
  [
    "ship",
    "Export process",
    "Learn how to export goods from Uganda",
    "https://ura.go.ug/en/category/imports-exports/export-process/"
  ],
  [
    "package",
    "Customs valuation",
    "Understand how imported goods are valued",
    "https://ura.go.ug/en/category/imports-exports/customs-valuation/"
  ],
  [
    "truck",
    "Customs agents",
    "Find a licensed import or export agent",
    "https://ura.go.ug/en/choose-agents/licensed-import-export-tax-agents/"
  ],
  [
    "book-open",
    "Tax education",
    "Explore official taxpayer learning materials",
    "https://ura.go.ug/en/tax-education/"
  ],
  [
    "download",
    "Download forms",
    "Find online tax registration forms",
    "https://ura.go.ug/en/domestic-taxes/tin-application/download-online-forms/"
  ],
  [
    "landmark",
    "Tax laws",
    "Read laws, acts and regulations",
    "https://ura.go.ug/download-category/laws-and-acts/"
  ],
  [
    "users",
    "Tax agents",
    "Find an agent to help with your taxes",
    "https://ura.go.ug/en/choose-agents/"
  ],
  [
    "percent",
    "Tax incentives",
    "Explore exemptions and eligibility",
    "https://ura.go.ug/en/domestic-taxes/tax-exemption/"
  ]
];
const icons={"id-card": [["path", {"d": "M13 19a4 4 0 0 0-8 0"}], ["path", {"d": "M16 10h2"}], ["path", {"d": "M16 14h2"}], ["circle", {"cx": "9", "cy": "12", "r": "3"}], ["rect", {"x": "2", "y": "5", "width": "20", "height": "14", "rx": "2"}]], "file-check": [["path", {"d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}], ["path", {"d": "M14 2v5a1 1 0 0 0 1 1h5"}], ["path", {"d": "m9 15 2 2 4-4"}]], "credit-card": [["rect", {"width": "20", "height": "14", "x": "2", "y": "5", "rx": "2"}], ["line", {"x1": "2", "x2": "22", "y1": "10", "y2": "10"}], ["path", {"d": "M6 14h2"}]], "badge-check": [["path", {"d": "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"}], ["path", {"d": "m16 9-5.5 5.5L8 12"}]], "scan-search": [["path", {"d": "M3 7V5a2 2 0 0 1 2-2h2"}], ["path", {"d": "M17 3h2a2 2 0 0 1 2 2v2"}], ["path", {"d": "M21 17v2a2 2 0 0 1-2 2h-2"}], ["path", {"d": "M7 21H5a2 2 0 0 1-2-2v-2"}], ["circle", {"cx": "12", "cy": "12", "r": "3"}], ["path", {"d": "m16 16-1.9-1.9"}]], "receipt-text": [["path", {"d": "M13 16H8"}], ["path", {"d": "M14 8H8"}], ["path", {"d": "M16 12H8"}], ["path", {"d": "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]], "car-front": [["path", {"d": "m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}], ["path", {"d": "M7 14h.01"}], ["path", {"d": "M17 14h.01"}], ["rect", {"width": "18", "height": "8", "x": "3", "y": "10", "rx": "2"}], ["path", {"d": "M5 18v2"}], ["path", {"d": "M19 18v2"}]], "shield-check": [["path", {"d": "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}], ["path", {"d": "m9 12 2 2 4-4"}]], "search": [["path", {"d": "m21 21-4.34-4.34"}], ["circle", {"cx": "11", "cy": "11", "r": "8"}]], "wallet": [["path", {"d": "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}], ["path", {"d": "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]], "stamp": [["path", {"d": "M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"}], ["path", {"d": "M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"}], ["path", {"d": "M5 22h14"}]], "scale": [["path", {"d": "M12 3v18"}], ["path", {"d": "m19 8 3 8a5 5 0 0 1-6 0zV7"}], ["path", {"d": "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}], ["path", {"d": "m5 8 3 8a5 5 0 0 1-6 0zV7"}], ["path", {"d": "M7 21h10"}]], "ship": [["path", {"d": "M12 2v2"}], ["path", {"d": "M12 9.189V13"}], ["path", {"d": "M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}], ["path", {"d": "M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}], ["path", {"d": "M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]], "package": [["path", {"d": "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"}], ["path", {"d": "M12 22V12"}], ["polyline", {"points": "3.29 7 12 12 20.71 7"}], ["path", {"d": "m7.5 4.27 9 5.15"}]], "truck": [["path", {"d": "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}], ["path", {"d": "M15 18H9"}], ["path", {"d": "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}], ["circle", {"cx": "17", "cy": "18", "r": "2"}], ["circle", {"cx": "7", "cy": "18", "r": "2"}]], "book-open": [["path", {"d": "M12 5v16"}], ["path", {"d": "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]], "download": [["path", {"d": "M12 15V3"}], ["path", {"d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}], ["path", {"d": "m7 10 5 5 5-5"}]], "landmark": [["path", {"d": "M10 18v-7"}], ["path", {"d": "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}], ["path", {"d": "M14 18v-7"}], ["path", {"d": "M18 18v-7"}], ["path", {"d": "M3 22h18"}], ["path", {"d": "M6 18v-7"}]], "users": [["path", {"d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}], ["path", {"d": "M16 3.128a4 4 0 0 1 0 7.744"}], ["path", {"d": "M22 21v-2a4 4 0 0 0-3-3.87"}], ["circle", {"cx": "9", "cy": "7", "r": "4"}]], "percent": [["line", {"x1": "19", "x2": "5", "y1": "5", "y2": "19"}], ["circle", {"cx": "6.5", "cy": "6.5", "r": "2.5"}], ["circle", {"cx": "17.5", "cy": "17.5", "r": "2.5"}]], "arrow-up-right": [["path", {"d": "M7 7h10v10"}], ["path", {"d": "M7 17 17 7"}]], "arrow-right": [["path", {"d": "M5 12h14"}], ["path", {"d": "m12 5 7 7-7 7"}]], "phone": [["path", {"d": "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]], "mail": [["path", {"d": "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}], ["rect", {"x": "2", "y": "4", "width": "20", "height": "16", "rx": "2"}]], "chevron-down": [["path", {"d": "m6 9 6 6 6-6"}]], "menu": [["path", {"d": "M4 5h16"}], ["path", {"d": "M4 12h16"}], ["path", {"d": "M4 19h16"}]], "x": [["path", {"d": "M18 6 6 18"}], ["path", {"d": "m6 6 12 12"}]], "external-link": [["path", {"d": "M15 3h6v6"}], ["path", {"d": "M10 14 21 3"}], ["path", {"d": "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]], "headphones": [["path", {"d": "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]], "calculator":[["rect", {"width": "16", "height": "20", "x": "4", "y": "2", "rx": "2"}], ["line", {"x1": "8", "x2": "16", "y1": "6", "y2": "6"}], ["line", {"x1": "16", "x2": "16", "y1": "14", "y2": "18"}], ["path", {"d": "M16 10h.01"}], ["path", {"d": "M12 10h.01"}], ["path", {"d": "M8 10h.01"}], ["path", {"d": "M12 14h.01"}], ["path", {"d": "M8 14h.01"}], ["path", {"d": "M12 18h.01"}], ["path", {"d": "M8 18h.01"}]], "calendar-days":[["path", {"d": "M8 2v3"}], ["path", {"d": "M16 2v3"}], ["rect", {"x": "3", "y": "3", "width": "18", "height": "18", "rx": "2"}], ["path", {"d": "M3 9h18"}], ["path", {"d": "M8 13h.01"}], ["path", {"d": "M12 13h.01"}], ["path", {"d": "M16 13h.01"}], ["path", {"d": "M8 17h.01"}], ["path", {"d": "M12 17h.01"}], ["path", {"d": "M16 17h.01"}]], "layout-dashboard":[["rect", {"width": "7", "height": "9", "x": "3", "y": "3", "rx": "1"}], ["rect", {"width": "7", "height": "5", "x": "14", "y": "3", "rx": "1"}], ["rect", {"width": "7", "height": "9", "x": "14", "y": "12", "rx": "1"}], ["rect", {"width": "7", "height": "5", "x": "3", "y": "16", "rx": "1"}]], "chevron-right":[["path", {"d": "m9 18 6-6-6-6"}]], "chevron-left":[["path", {"d": "m15 18-6-6 6-6"}]], "check":[["path", {"d": "M20 6 9 17l-5-5"}]], "settings-2":[["path", {"d": "M14 17H5"}], ["path", {"d": "M19 7h-9"}], ["circle", {"cx": "17", "cy": "17", "r": "3"}], ["circle", {"cx": "7", "cy": "7", "r": "3"}]], "bookmark":[["path", {"d": "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]], "user-round":[["circle", {"cx": "12", "cy": "8", "r": "5"}], ["path", {"d": "M20 21a8 8 0 0 0-16 0"}]], "store":[["path", {"d": "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}], ["path", {"d": "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}], ["path", {"d": "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]], "building":[["path", {"d": "M12 10h.01"}], ["path", {"d": "M12 14h.01"}], ["path", {"d": "M12 6h.01"}], ["path", {"d": "M16 10h.01"}], ["path", {"d": "M16 14h.01"}], ["path", {"d": "M16 6h.01"}], ["path", {"d": "M8 10h.01"}], ["path", {"d": "M8 14h.01"}], ["path", {"d": "M8 6h.01"}], ["path", {"d": "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"}], ["rect", {"x": "4", "y": "2", "width": "16", "height": "20", "rx": "2"}]], "message-circle":[["path", {"d": "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]], "graduation-cap":[["path", {"d": "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}], ["path", {"d": "M22 10v6"}], ["path", {"d": "M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]], "folder-open":[["path", {"d": "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]], "library":[["path", {"d": "m16 6 4 14"}], ["path", {"d": "M12 6v14"}], ["path", {"d": "M8 8v12"}], ["path", {"d": "M4 4v16"}]], "moon":[["path", {"d": "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]]};