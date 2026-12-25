import { Menu } from "lucide-react";
import Link from "next/link";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { situs } from "@/config/site";
import { Logo } from "./logo";

export function Header() {
  return (
    <header className="atas-navy sticky top-0 z-40 border-b border-white/15 bg-tinta text-white">
      <div className="wadah flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Menu utama" className="hidden items-center gap-1 lg:flex">
          {situs.menu.map((m) => (
            <Link key={m.href} href={m.href} className="rounded-md px-1.5 py-2 font-medium whitespace-nowrap xl:px-2.5 hover:bg-white/10">
              {m.label}
            </Link>
          ))}
          <TombolWhatsApp size="default" className="ml-3 h-11" />
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" className="-mr-3 h-11 text-base hover:bg-white/10 hover:text-white lg:hidden">
              <Menu aria-hidden className="size-5" /> Menu
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle className="font-judul text-xl">Menu</SheetTitle>
              <SheetDescription className="sr-only">Pilih halaman yang ingin dibuka</SheetDescription>
            </SheetHeader>
            <nav aria-label="Menu HP" className="flex flex-col px-4">
              {situs.menu.map((m) => (
                <SheetClose asChild key={m.href}>
                  <Link href={m.href} className="border-b py-4 text-lg font-medium">
                    {m.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
