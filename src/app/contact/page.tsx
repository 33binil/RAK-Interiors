import React from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactExperience from "@/components/contact/ContactExperience";
import "../about/about.css";
import "../services/services.css";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact | Dubai Interior Design Studio | RAK Interiors",
  description:
    "Tell us about your space. Request a consultation, book a site visit or message the RAK Interiors design team in Dubai on WhatsApp.",
};

export default function ContactPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <ContactExperience />
      </main>
      <SiteFooter />
    </div>
  );
}
