import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";

export const metadata: Metadata = {
  title: "Adanex Elektrik | Ex-proof, EMT & cable glands",
  description:
    "Industrial electrical solutions: ex-proof equipment, EMT conduits, cable glands and hazardous-area products — Kocaeli, Türkiye.",
};

export default function EnglishHome() {
  return <HomeView locale="en" />;
}
