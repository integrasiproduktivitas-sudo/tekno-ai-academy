import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { tautanWhatsApp, type IsiPesan } from "@/lib/whatsapp";

type Props = Omit<React.ComponentProps<typeof Button>, "asChild"> & IsiPesan;

export function TombolWhatsApp({
  program,
  profesi,
  tim,
  gratis,
  tanya,
  pesan,
  children = "Konsultasi gratis",
  variant = "cta",
  size = "xl",
  ...props
}: Props) {
  return (
    <Button asChild variant={variant} size={size} {...props}>
      <a href={tautanWhatsApp({ program, profesi, tim, gratis, tanya, pesan })} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden />
        {children}
        <span className="sr-only"> lewat WhatsApp, buka di tab baru</span>
      </a>
    </Button>
  );
}
