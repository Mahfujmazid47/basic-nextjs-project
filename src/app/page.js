import Hero from "@/Components/Hero";
import Image from "next/image";
import ProductsSection from "./Components/ProductsSection";

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero section */}
      <section>
        <Hero></Hero>
      </section>

      <section>
        <ProductsSection></ProductsSection>
      </section>
    </div>
  );
}
