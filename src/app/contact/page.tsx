import type { Metadata } from "next";
import { KontaktBereich } from "@/components/seite/KontaktBereich";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a UGC video from Luca Toriello: contact form, WhatsApp or e-mail. Reply within a day.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return <KontaktBereich alsSeitentitel />;
}
