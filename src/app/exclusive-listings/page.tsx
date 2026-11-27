import type { Metadata } from "next";
import { properties } from "@/data/properties";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";

export const metadata: Metadata = {
  title: "Exclusive Listings",
  description:
    "Curated residential developments and luxury property opportunities represented by John Real Estate in Thane & MMR.",
};

export default function ExclusiveListingsPage() {
  return (
    <PropertiesExplorer
      initialProperties={properties}
      heading="Exclusive Listings."
      subheading="Discover carefully selected residential developments and property opportunities across Thane & MMR."
    />
  );
}
