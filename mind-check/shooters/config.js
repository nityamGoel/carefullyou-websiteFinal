// Carefully You · Shooter Mind Check settings. This is the only file you edit.
window.CY_CONFIG = {
  // Your Google Apps Script Web app URL (ends in /exec). The SAME one as the Resolution Test.
  sheetUrl: "https://script.google.com/macros/s/AKfycbwD0xHdL9PuEb0X8Wd8bmsFQSQiVHvvahYLuyo075mfRs_8jhiRA0rULR0CYeEG1alf/exec",

  // Prices by country. Must match PRICES in google-sheet-script.gs.
  // India → Razorpay (Indian account). Any other country → Stripe.
  prices: {
    india: { currency: "INR", report: 99, consult: 499 },
    uae:   { currency: "AED", report: 11, consult: 75 },
    other: { currency: "USD", report: 9,  consult: 25 }
  },

  // true  = India pays ₹ via Razorpay; UAE pays AED and other countries US$ via Stripe.
  // false = everyone pays in ₹ through Razorpay.
  pricingByCountry: true,

  // Your WhatsApp number with country code, digits only
  whatsappNumber: "919258691515",

  // Same Calendly link as the Resolution Test (your "First consultation" event)
  calendlyUrl: "https://calendly.com/pakhi-carefullyou/day-one-at-cu",

  // Must stay false on the live site. true unlocks everything without paying (preview only).
  demoUnlock: false
};
