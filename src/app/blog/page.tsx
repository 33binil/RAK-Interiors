import React from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BlogExperience from "@/components/blog/BlogExperience";
import "../about/about.css";
import "./blog.css";

export const metadata: Metadata = {
  title: "Blog | Interior Design Insights UAE | RAK Interiors",
  description:
    "Insights from the RAK Interiors studio on residential design, turnkey fit-out, lighting and materials across the UAE.",
};

export default function BlogPage() {
  return (
    <div className="rak-app-wrapper">
      <SiteHeader />
      <main>
        <BlogExperience />
      </main>
      <SiteFooter />
    </div>
  );
}
