import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/logo-tekno-ai.png";
import { situs } from "@/config/site";

/** Logo dibuat untuk latar navy (bg-tinta). */
export function Logo() {
  return (
    <Link href="/" className="inline-flex min-h-12 items-center">
      <Image src={logo} alt={`${situs.nama}, beranda`} sizes="132px" className="h-12 w-auto" />
    </Link>
  );
}
