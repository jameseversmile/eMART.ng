import { useLoaderData, useNavigate } from "react-router-dom";
import db from "../data/db.json";
import ProductItem from "../components/ProductItem";

// Loader: handles /shop, /shop/:categoryOrBrand, /shop/:category/:brand
export async function shopCategoryLoader({ params }: any) {
  const { category, brand } = params;
  let products = db.products;

  // If brand param exists, then category is truly a category
  if (category && brand) {
    products = products.filter(
      (p: any) =>
        p.category.toLowerCase() === category.toLowerCase() &&
        p.brand.toLowerCase() === brand.toLowerCase()
    );
    return { category, brand, products };
  }

  // If only one slug → could be a category OR a brand
  if (category) {
    let filtered = products.filter(
      (p: any) => p.category.toLowerCase() === category.toLowerCase()
    );

    if (filtered.length === 0) {
      filtered = products.filter(
        (p: any) => p.brand.toLowerCase() === category.toLowerCase()
      );
      return { category: null, brand: category, products: filtered };
    }

    return { category, brand: null, products: filtered };
  }

  // Default → all products
  return { category: null, brand: null, products };
}

const Shop = () => {
  const data = useLoaderData() as {
    category: string | null;
    brand: string | null;
    products: any[];
  };

  const { category, brand, products } = data;
  const navigate = useNavigate();

  const filters = [
    category ? { type: "category", value: category } : null,
    brand ? { type: "brand", value: brand } : null,
  ].filter(Boolean) as { type: string; value: string }[];

  const removeFilter = (type: string) => {
    if (type === "category" && brand) {
      navigate(`/shop/${brand}`);
    } else if (type === "brand" && category) {
      navigate(`/shop/${category}`);
    } else {
      navigate("/shop");
    }
  };

  const clearAll = () => navigate("/shop");

  return (
    <div className="p-6">
      {/* Active filters */}
      <div className="flex items-center flex-wrap gap-2 mb-6">
        {filters.length > 0 ? (
          <>
            {filters.map((f) => (
              <span
                key={f.type}
                className="flex items-center gap-1 bg-gray-100 border border-gray-300 px-3 py-1 rounded-full text-sm"
              >
                {f.value}
                <button
                  onClick={() => removeFilter(f.type)}
                  className="ml-1 text-gray-600 hover:text-red-500"
                >
                  ×
                </button>
              </span>
            ))}
            {filters.length > 1 && (
              <button
                onClick={clearAll}
                className="ml-2 text-sm text-red-600 hover:underline"
              >
                Clear All
              </button>
            )}
          </>
        ) : (
          <h1 className="text-3xl font-bold">All Products</h1>
        )}
      </div>

      {/* Products grid */}
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((p) => (
            <ProductItem
              key={p.id}
              id={p.id}
              image={p.image}
              title={p.title}
              category={p.category}
              price={p.price}
              popularity={p.popularity}
              stock={p.stock}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
