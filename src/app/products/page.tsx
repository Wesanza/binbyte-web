import { buildMetadata } from "@/lib/metadata";
import ProductsSection from "@/components/home/ProductsSection";

export const metadata = buildMetadata({
  title: "Products",
  description: "Explore the SaaS platforms built and operated by BinByte Engineering for African businesses.",
  path: "/products",
});

export default function ProductsPage() {
  return <ProductsSection />;
}
