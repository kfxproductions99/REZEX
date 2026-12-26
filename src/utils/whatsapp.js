// WhatsApp Direct Ordering Utility
export const WHATSAPP_NUMBER = '923355707010';
export const WHATSAPP_DISPLAY_PHONE = '0335 5707010';

/**
 * Builds the exact pre-filled WhatsApp ordering message template.
 */
export function createWhatsAppOrderMessage({
  productName,
  price,
  size,
  color,
  quantity = 1,
  productLink,
}) {
  const formattedPrice =
    typeof price === 'number'
      ? `Rs. ${price.toLocaleString()}`
      : price?.toString().startsWith('Rs.')
      ? price
      : `Rs. ${price}`;

  const link =
    productLink ||
    (typeof window !== 'undefined' ? window.location.href : 'https://rexez.co');

  return `Hello! I want to order this product.

* Product Name: ${productName || 'Product'}
* Product Price: ${formattedPrice}
* Product Size: ${size || 'Standard'}
* Product Color: ${color || 'Standard'}
* Quantity: ${quantity || 1}
* Product Link: ${link}

Please confirm my order and availability.`;
}

/**
 * Opens WhatsApp direct order in a new tab or native app.
 */
export function openWhatsAppOrder(details) {
  const message = createWhatsAppOrderMessage(details);
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
  return url;
}

/**
 * Opens WhatsApp general support/chat.
 */
export function openWhatsAppChat(customMessage) {
  const message =
    customMessage || 'Hello! I have a question about your clothing products.';
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
  return url;
}
