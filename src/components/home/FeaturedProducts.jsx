import { useProducts } from "../../context/ProductsContext";
import ProductGrid from "../product/ProductGrid";
import SectionTitle from "../ui/SectionTitle";

export default function FeaturedProducts() {
  const { products } = useProducts();
  return (
    <>
      <SectionTitle to="/catalog" linkText="Barchasini ko'rish">
        TANLANGAN MAHSULOTLAR
      </SectionTitle>
      <ProductGrid products={products.slice(0, 8)} />
    </>
  );
}
