import {
  Button,
  Dropdown,
  ProductItem,
  QuantityInput,
  StandardSelectInput,
} from "../components";
import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { addProductToTheCart } from "../features/cart/cartSlice";
import { useAppDispatch } from "../hooks";
import WithSelectInputWrapper from "../utils/withSelectInputWrapper";
import WithNumberInputWrapper from "../utils/withNumberInputWrapper";
import { formatCategoryName } from "../utils/formatCategoryName";
import toast from "react-hot-toast";

// ✅ import db.json directly
import db from "../data/db.json";

type Product = {
  id: string;
  title: string;
  image: string;
  category: string;
  price: number;
  popularity: number;
  stock: number;
  brand?: string;
  availability?: string;
  availableSizes?: string[];
  availableColors?: string[];
  description?: string;
  dimensions?: { length: string; width: string; height: string };
  material?: string;
  careInstructions?: string;
  reviews?: { user: string; rating: number; comment: string }[];
};

const SingleProduct = () => {
  const [singleProduct, setSingleProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [size, setSize] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const SelectInputUpgrade = WithSelectInputWrapper(StandardSelectInput);
  const QuantityInputUpgrade = WithNumberInputWrapper(QuantityInput);

  useEffect(() => {
    setLoading(true);

    // ✅ load directly from local db.json
    const product = db.products.find((p) => p.id === id) || null;
    setSingleProduct(product);

    if (product) {
      setSize(product.availableSizes?.[0] || "");
      setColor(product.availableColors?.[0] || "");

      setSimilarProducts(
        db.products
          .filter((p) => p.category === product.category && p.id !== product.id)
          .slice(0, 3)
      );
    }

    setLoading(false);
  }, [id]);

  const handleAddToCart = () => {
    if (!singleProduct) return;
    if (!size || !color) {
      toast.error("Please select size and color");
      return;
    }

    dispatch(
      addProductToTheCart({
        id: `${singleProduct.id}-${size}-${color}`, // unique per variant
        image: singleProduct.image,
        title: singleProduct.title,
        category: singleProduct.category,
        price: singleProduct.price,
        quantity,
        size,
        color,
        popularity: singleProduct.popularity,
        stock: singleProduct.stock,
      })
    );

    toast.success("Product added to the cart");
  };

  if (loading) {
    return (
      <div className="max-w-screen-2xl mx-auto px-5 py-20 text-center text-gray-500">
        Loading product details...
      </div>
    );
  }

  if (!singleProduct) {
    return (
      <div className="max-w-screen-2xl mx-auto px-5 py-20 text-center text-red-500">
        Product not found.
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-5 max-[400px]:px-3">
      <div className="grid grid-cols-3 gap-x-8 max-lg:grid-cols-1">
        {/* Image */}
        <div className="lg:col-span-2">
          <img
            src={singleProduct.image}
            alt={singleProduct.title}
            className="w-full h-auto rounded-lg object-contain"
          />
        </div>

        {/* Details */}
        <div className="w-full flex flex-col gap-5 mt-9">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl">{singleProduct.title}</h1>
            <div className="flex justify-between items-center">
              <p className="text-base text-secondaryBrown">
                {formatCategoryName(singleProduct.category)}
              </p>
              <p className="text-base font-bold">${singleProduct.price}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {singleProduct.availableSizes && (
              <SelectInputUpgrade
                selectList={singleProduct.availableSizes.map((s) => ({
                  id: s.toLowerCase(),
                  value: s,
                }))}
                value={size}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setSize(e.target.value)
                }
              />
            )}

            {singleProduct.availableColors && (
              <SelectInputUpgrade
                selectList={singleProduct.availableColors.map((c) => ({
                  id: c.toLowerCase(),
                  value: c,
                }))}
                value={color}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setColor(e.target.value)
                }
              />
            )}

            <QuantityInputUpgrade
              value={quantity}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setQuantity(Math.max(1, Number(e.target.value) || 1))
              }
            />
          </div>

          <div className="flex flex-col gap-3">
            <Button mode="brown" text="Add to cart" onClick={handleAddToCart} />
            <p className="text-secondaryBrown text-sm text-right">
              Delivery estimated on Friday, July 26
            </p>
          </div>

          <div>
            <Dropdown dropdownTitle="Description">
              {singleProduct.description || "No description provided."}
            </Dropdown>
            <Dropdown dropdownTitle="Product Details">
              <ul className="space-y-2">
                <li>Brand: {singleProduct.brand || "N/A"}</li>
                <li>Material: {singleProduct.material || "N/A"}</li>
                <li>
                  Dimensions:{" "}
                  {singleProduct.dimensions
                    ? `${singleProduct.dimensions.length} x ${singleProduct.dimensions.width} x ${singleProduct.dimensions.height}`
                    : "N/A"}
                </li>
                <li>Care: {singleProduct.careInstructions || "N/A"}</li>
              </ul>
            </Dropdown>
            <Dropdown dropdownTitle="Reviews">
              {singleProduct.reviews && singleProduct.reviews.length > 0 ? (
                singleProduct.reviews.map((r, i) => (
                  <div key={i} className="border-b py-2">
                    <p className="font-bold">{r.user}</p>
                    <p className="text-yellow-500">⭐ {r.rating}</p>
                    <p>{r.comment}</p>
                  </div>
                ))
              ) : (
                <p>No reviews yet.</p>
              )}
            </Dropdown>
          </div>
        </div>
      </div>

      {/* Similar products */}
      {similarProducts.length > 0 && (
        <div>
          <h2 className="text-black/90 text-5xl mt-24 mb-12 text-center max-lg:text-4xl">
            Similar Products
          </h2>
          <div className="flex flex-wrap justify-between items-center gap-y-8 mt-12 max-xl:justify-start max-xl:gap-5">
            {similarProducts.map((product) => (
              <ProductItem
                key={product.id}
                id={product.id}
                image={product.image}
                title={product.title}
                category={product.category}
                price={product.price}
                popularity={product.popularity}
                stock={product.stock}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleProduct;
