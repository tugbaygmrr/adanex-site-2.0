import type { Metadata } from "next";
import { ProductsOverview } from "@/components/products/products-overview";

export const metadata: Metadata = {
  title: "Ürünler",
  description:
    "Adanex endüstriyel elektrik ürünleri: exproof ekipmanlar, kablo rakorları, EMT ve spiral borular, gemi malzemeleri, hareketli kablo kanalları ve exproof fanlar.",
};

export default function ProductsPage() {
  return <ProductsOverview locale="tr" />;
}
