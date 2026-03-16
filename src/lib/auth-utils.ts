/**
 * Normalizes a phone number to Pakistani format (923...)
 */
export function normalizePhone(phone: string): string {
  let normalized = phone.replace(/\D/g, "");
  
  // Handle 0308... -> 92308...
  if (normalized.startsWith("0") && normalized.length === 11) {
    normalized = "92" + normalized.substring(1);
  }
  // Handle 308... -> 92308...
  else if (normalized.length === 10) {
    normalized = "92" + normalized;
  }
  
  return normalized;
}

/**
 * Converts a phone number to a dummy email for Supabase auth
 */
export function phoneToDummyEmail(phone: string): string {
  const normalized = normalizePhone(phone);
  return `phone-${normalized}@rentnow.local`;
}
