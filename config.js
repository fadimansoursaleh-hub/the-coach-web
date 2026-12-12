/* ============================================================
   THE / COACH — EASY CONFIG  ✏️  Edit THIS file only.
   To change the WhatsApp number, Snapchat, offer or lead email
   later, just change the value below and re-upload this one file.
   No other file needs to change. Never put API keys here —
   secrets belong in hosting secret settings, not in website code.
   ============================================================ */
window.COACH_CONFIG = {
  // WhatsApp number that receives visitor questions.
  // Digits only, WITH country code, no + or spaces.
  // Example (US): "15551234567".  Leave "" until the real number is ready:
  // while empty, MOTI copies the message and opens Snapchat instead.
  whatsappNumber: "",

  // Snapchat username (without @) shown across the site and used by MOTI.
  snapchatUsername: "pricilladegrant",

  // Welcome-offer countdown length, in hours, from a visitor's first visit.
  offerHours: 8,

  // Optional offer wording, e.g. "20% off your first month".
  // Leave "" to use the built-in translated welcome-offer text.
  discountLabel: "",

  // Optional email for lead questions (reserved for a future email route;
  // MOTI currently sends via WhatsApp, or Snapchat while no number is set).
  leadEmail: ""
};
