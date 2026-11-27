import type { Metadata } from "next";
import { properties } from "@/data/properties";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";

export const metadata: Metadata = {
  title: "Luxury Properties",
  description:
    "Luxury residences and gated villa estates in Thane and Lonavala curated by John Real Estate.",
};

export default function LuxuryPropertiesPage() {
  return (
    <PropertiesExplorer
      initialProperties={properties}
      presetCategory="Luxury"
      heading="Luxury Properties."
      subheading="Spacious residences and gated villa communities selected for discerning homeowners and long-term investors."
    />
  );
}
