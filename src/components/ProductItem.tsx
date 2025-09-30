import { Link } from "react-router-dom";
import { formatCategoryName } from "../utils/formatCategoryName";

const ProductItem = ({
  id,
  image,
  title,
  category,
  price,
  popularity: _popularity,
  stock,
}: {
  id: string;
  image: string;
  title: string;
  category: string;
  price: number;
  popularity: number;
  stock: number;
}) => {
  return (
    <div className="w-[400px] flex flex-col gap-2 justify-center max-md:w-[300px] border p-4 rounded-lg hover:border-blue-500 transition-all duration-300">
      {/* Image */}
      <Link
        to={`/products/${id}`} // ✅ plural path
        className="w-full h-[300px] max-md:h-[200px] overflow-hidden"
      >
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </Link>

      {/* Product Name */}
      <Link
        to={`/products/${id}`} // ✅ plural path
        className="text-black text-center text-2xl tracking-[1.02px] font-semibold max-md:text-xl"
      >
        <h2>{title}</h2>
      </Link>

      {/* Category */}
      <p className="text-secondaryBrown text-sm tracking-wide text-center">
        {formatCategoryName(category)}
      </p>

      {/* Price */}
      <p className="text-black text-lg text-center font-bold">${price}</p>

      {/* Stock status */}
      <p
        className={`text-sm text-center font-medium ${
          stock > 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {stock > 0 ? "In Stock" : "Out of Stock"}
      </p>

      {/* Buttons */}
      <div className="w-full flex flex-col gap-2 mt-2">
        <Link
          to={`/products/${id}`} // ✅ plural path
          className="text-white bg-secondaryBrown text-center text-base font-medium w-full h-10 flex items-center justify-center"
        >
          View product
        </Link>
        <Link
          to={`/products/${id}`} // ✅ plural path
          className="bg-white text-black text-center text-base border border-gray-400 font-medium w-full h-10 flex items-center justify-center"
        >
          Learn more
        </Link>
      </div>
    </div>
  );
};

export default ProductItem;
