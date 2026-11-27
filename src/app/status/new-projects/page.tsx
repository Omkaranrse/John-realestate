import type { Metadata } from "next";
import { properties } from "@/data/properties";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";

export const metadata: Metadata = {
  title: "New Projects",
  description:
    "MahaRERA-registered new residential developments in Thane and Lonavala curated by John Real Estate.",
};

export default function NewProjectsPage() {
  return (
    <PropertiesExplorer
      initialProperties={properties}
      presetCategory="New Projects"
      heading="New Projects."
      subheading="MahaRERA-registered developer launches selected for architectural merit, livability, and long-term value."
    />
  );
}
