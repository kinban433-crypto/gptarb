import { site } from "@/config/site";

/** Zero-backend conversion: every CTA resolves to a pre-filled WhatsApp conversation. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
