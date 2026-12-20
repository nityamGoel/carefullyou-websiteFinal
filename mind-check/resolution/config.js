// Carefully You · Resolution Test settings
// This is the only file you need to edit.
window.CY_CONFIG = {
  // Your Google Apps Script "Web app URL" (see SETUP-GUIDE.md). Ends in /exec
  sheetUrl: "https://script.google.com/macros/s/AKfycbwD0xHdL9PuEb0X8Wd8bmsFQSQiVHvvahYLuyo075mfRs_8jhiRA0rULR0CYeEG1alf/exec",

  // Business WhatsApp: country code + number, digits only. Example: "919876543210"
  whatsappNumber: "919258691515",

  instagramUrl: "https://www.instagram.com/carefully_u/",

  // Prices by country. Must match PRICES in google-sheet-script.gs.
  // India → Razorpay (Indian account). Any other country → Stripe (Stripe India account, foreign cards).
  prices: {
    india: { currency: "INR", report: 99, consult: 499 },   // India → Razorpay (Indian account)
    uae:   { currency: "AED", report: 11, consult: 75 },    // United Arab Emirates → Stripe
    other: { currency: "USD", report: 9,  consult: 25 }     // United States and every other country → Stripe
  },

  // true  = India pays ₹ via Razorpay; UAE pays AED and other countries US$ via Stripe.
  // false = everyone pays in ₹ through Razorpay (a quick switch-off if Stripe has a problem).
  pricingByCountry: true,

  // Payment company for people outside India: "stripe" (now) or "ziina" (later, Dubai account).
  outsideIndiaGateway: "stripe",

  // Your Calendly event link for the first consultation, e.g. "https://calendly.com/carefullyou/first-consultation"
  calendlyUrl: "https://calendly.com/pakhi-carefullyou/day-one-at-cu",

  // Keep false on the website. true unlocks everything without payment (previews only).
  demoUnlock: false,

  // false = details just before the result (recommended). true = details before the first question.
  askDetailsFirst: false,

  programName: "4-week Mind Gym"
};
