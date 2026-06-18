const DEFAULT_PHONE = "+918866326162"; // Gym Contact Number

/**
 * Generates a WhatsApp CTA link with a custom pre-filled message.
 * @param {string} type - The type of inquiry ('trial', 'join', or 'plan')
 * @param {string} [planName] - The name of the membership plan (required if type is 'plan' or 'join')
 * @param {string} [price] - The price of the membership plan (required if type is 'join')
 * @returns {string} - The encoded WhatsApp URL
 */
export function getWhatsAppLink(type, planName = "", price = "") {
  let message = "";

  if (type === "join") {
    message = `Hi,\n\nI want to join IRON GRIT Gym! 🏋️‍♂️\n\nSelected Plan: *${planName}*\nPrice: ₹${price}/month\n\nPlease share the registration details and payment methods so I can get started.\n\nThank you!`;
  } else if (type === "trial") {
    message = `Hi,\n\nI would like to book a free trial session.\n\nName:\nGoal: Weight Loss / Muscle Gain\nPreferred Time:\n\nPlease share details.`;
  } else if (type === "plan") {
    message = `Hi,\n\nI'm interested in your *${planName || "Pro"}* Membership Plan.\n\nPlease share details and any ongoing offers.`;
  } else {
    // Fallback message
    message = `Hi, I would like to know more about the membership plans and facilities at IRON GRIT.`;
  }

  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${DEFAULT_PHONE.replace(/[^\d+]/g, "")}?text=${encodedText}`;
}
