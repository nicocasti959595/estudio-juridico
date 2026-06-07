import { contact, brand } from "@/lib/content";

export function waLink(message?: string) {
  const text =
    message ?? `Hola ${brand.short}, quisiera coordinar una consulta. ¿Me orientan?`;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
