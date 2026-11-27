import type { Metadata } from "next";
import { properties } from "@/data/properties";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";

export const metadata: Metadata = {
  title: "Explore Properties",
  description:
    "Discover carefully selected residential developments and property opportunities in Thane, Mumbai Metropolitan Region, and Lonavala.",
};

export default function PropertiesPage() {
  return <PropertiesExplorer initialProperties={properties} />;
}
