interface Vehicle {
  title: string
  city: {
    name: string
  }
  town?: {
    name: string
  } | null
  vehicleModel?: {
    name: string
    vehicleBrand: {
      name: string
    }
  } | null
}

interface GenerateWhatsAppLinkOptions {
  vehicle: Vehicle
  userName?: string
  userPhone?: string
}

/**
 * Generates a WhatsApp link with a pre-filled message for booking a vehicle
 * @param vehicle - Vehicle object with title, city, town, and model information
 * @param options - Optional user information
 * @returns WhatsApp URL (wa.me format)
 */
export function generateWhatsAppLink(
  vehicle: Vehicle,
  options?: GenerateWhatsAppLinkOptions
): string {
  const location = vehicle.town
    ? `${vehicle.town.name}, ${vehicle.city.name}`
    : vehicle.city.name

  const vehicleName = vehicle.vehicleModel
    ? `${vehicle.vehicleModel.vehicleBrand.name} ${vehicle.vehicleModel.name}`
    : vehicle.title

  let message = `Hi, I'm interested in booking ${vehicleName} in ${location}. Please confirm availability.`

  if (options?.userName) {
    message += `\n\nName: ${options.userName}`
  }

  if (options?.userPhone) {
    message += `\nPhone: ${options.userPhone}`
  }

  // Encode the message for URL
  const encodedMessage = encodeURIComponent(message)

  // Use a default WhatsApp number or get from environment
  // For now, using a placeholder - this should be configured per vendor or use admin number
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923001234567'

  // Remove any non-numeric characters from phone number
  const cleanNumber = whatsappNumber.replace(/\D/g, '')

  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`
}

const DEFAULT_COUNTRY_CODE =
  process.env.NEXT_PUBLIC_DEFAULT_COUNTRY_CODE || '92'

/**
 * Builds a wa.me chat link for admin→vendor (or any phone). Use for one-click
 * "Send WhatsApp" in the admin dashboard. Normalizes phone to digits; optionally
 * prepends default country code if the number is too short.
 */
export function buildWhatsAppChatLink(
  phone: string,
  prefillText?: string
): string {
  const digits = phone.replace(/\D/g, '')
  const withCountry =
    digits.length >= 10
      ? digits
      : `${DEFAULT_COUNTRY_CODE}${digits}`
  const base = `https://wa.me/${withCountry}`
  if (prefillText != null && prefillText.trim() !== '') {
    return `${base}?text=${encodeURIComponent(prefillText.trim())}`
  }
  return base
}

/**
 * Sends a WhatsApp template message via 360Dialog API.
 * 
 * Required ENV:
 * - WHATSAPP_API_KEY
 * - WHATSAPP_PHONE_ID
 */
export async function sendWhatsAppTemplate(
  to: string,
  templateName: string,
  components: Record<string, unknown>[]
) {
  const apiKey = process.env.WHATSAPP_API_KEY;
  const phoneId = process.env.WHATSAPP_PHONE_ID;

  if (!apiKey || !phoneId) {
    console.warn('WhatsApp API not configured. Skipping message.');
    return null;
  }

  // Normalize phone number (ensure country code, remove symbols)
  let cleanPhone = to.replace(/\D/g, '');
  if (cleanPhone.startsWith('0')) cleanPhone = '92' + cleanPhone.substring(1);
  if (!cleanPhone.startsWith('92')) cleanPhone = '92' + cleanPhone;

  try {
    const response = await fetch(
      `https://waba.360dialog.io/v1/messages`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'D360-Api-Key': apiKey,
        },
        body: JSON.stringify({
          to: cleanPhone,
          type: 'template',
          template: {
            namespace: process.env.WHATSAPP_TEMPLATE_NAMESPACE,
            name: templateName,
            language: { code: 'en' },
            components,
          },
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'WhatsApp API Error');
    return data;
  } catch (error) {
    console.error('WhatsApp 360Dialog Error:', error);
    return null;
  }
}

/**
 * High-level helper for booking notifications
 */
export async function sendBookingNotification(payload: {
  phone: string;
  customerName: string;
  vehicleName: string;
  refNumber: string;
}) {
  return sendWhatsAppTemplate(payload.phone, 'booking_confirmed_v1', [
    {
      type: 'body',
      parameters: [
        { type: 'text', text: payload.customerName },
        { type: 'text', text: payload.vehicleName },
        { type: 'text', text: payload.refNumber },
      ],
    },
  ]);
}

