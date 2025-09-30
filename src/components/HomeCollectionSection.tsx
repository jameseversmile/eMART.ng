import React, { memo, useId } from "react";
import { useNavigate } from "react-router-dom";
import productsData from "../data/db.json"; // adjust path

interface HomeCollectionSectionProps {
  title?: string;
  limit?: number;
}

function getUniqueBrands(limit?: number) {
  const seen = new Set<string>();
  const unique: any[] = [];

  for (const product of productsData.products) {
    if (!seen.has(product.brand)) {
      seen.add(product.brand);

      // 🔀 pick random product for brand showcase
      const brandProducts = productsData.products.filter(
        (p) => p.brand === product.brand
      );
      const randomPick =
        brandProducts[Math.floor(Math.random() * brandProducts.length)];

      unique.push(randomPick);
    }
  }

  return limit ? unique.slice(0, limit) : unique;
}

const HomeCollectionSection = ({
  title = "Our Collection",
  limit,
}: HomeCollectionSectionProps) => {
  const headingId = useId();
  const navigate = useNavigate();
  const brandShowcase = getUniqueBrands(limit);

  return (
    <section
      aria-labelledby={headingId}
      className="max-w-screen-2xl mx-auto mt-24 px-5 max-[400px]:px-3"
    >
      <div className="flex items-center justify-between mb-8">
        <h2
          id={headingId}
          className="text-black text-5xl font-normal tracking-[1.56px] max-sm:text-4xl"
        >
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {brandShowcase.map((product) => (
          <div
            key={product.brand}
            onClick={() => navigate(`/shop/${product.brand}`)}
            className="cursor-pointer border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
          >
            <img
              src={product.image}
              alt={product.brand}
              className="w-full h-64 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold">{product.brand}</h3>
              <p className="text-gray-600">Explore {product.brand} products</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default memo(HomeCollectionSection);
