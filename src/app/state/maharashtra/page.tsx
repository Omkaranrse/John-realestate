import type { Metadata } from "next";
import { properties } from "@/data/properties";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";

export const metadata: Metadata = {
  title: "Properties in Maharashtra",
  description:
    "Curated residential developments and luxury villas across Thane and Lonavala, Maharashtra.",
};

export default function MaharashtraPropertiesPage() {
  const maharashtraProperties = properties.filter(
    (p) => p.state === "Maharashtra"
  );
  return (
    <PropertiesExplorer
      initialProperties={maharashtraProperties}
      heading="Maharashtra Portfolio."
      subheading="Selected residential opportunities across Thane, the Mumbai Metropolitan Region, and Lonavala."
    />
  );
}
