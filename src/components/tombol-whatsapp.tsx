import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { tautanWhatsApp } from "@/lib/whatsapp";

type Props = Omit<React.ComponentProps<typeof Button>, "asChild"> & {
  program?: string;
  profesi?: string;
  tim?: boolean;
  gratis?: boolean;
};

export function TombolWhatsApp({
  program,
  profesi,
  tim,
  gratis,
  children = "Konsultasi gratis",
  variant = "cta",
  size = "xl",
  ...props
}: Props) {
  return (
    <Button asChild variant={variant} size={size} {...props}>
      <a href={tautanWhatsApp({ program, profesi, tim, gratis })} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden />
        {children}
        <span className="sr-only"> lewat WhatsApp, buka di tab baru</span>
      </a>
    </Button>
  );
}
