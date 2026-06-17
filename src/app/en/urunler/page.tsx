import type { Metadata } from "next";
import { ProductsOverview } from "@/components/products/products-overview";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Adanex industrial electrical products: ex-proof equipment, cable glands, EMT and flexible conduit, marine equipment, cable drag chains and ex-proof fans.",
};

export default function ProductsPageEn() {
  return <ProductsOverview locale="en" />;
}
