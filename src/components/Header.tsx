import { HiBars3, HiOutlineUser, HiOutlineMagnifyingGlass, HiOutlineShoppingCart } from "react-icons/hi2";
import { Link } from "react-router-dom";
import SidebarMenu from "./SidebarMenu";
import { useState } from "react";
import { useAppSelector } from "../hooks"; // ✅ get cart state

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ✅ Access productsInCart from Redux
  const { productsInCart } = useAppSelector((state) => state.cart);

  // ✅ Calculate total quantity
  const cartCount = productsInCart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="max-w-screen-2xl flex text-center justify-between items-center py-4 px-5 text-black mx-auto max-sm:px-5 max-[400px]:px-3">
        <HiBars3
          className="text-2xl max-sm:text-xl mr-20 max-lg:mr-0 cursor-pointer"
          onClick={() => setIsSidebarOpen(true)}
        />
        <Link
          to="/"
          className="text-4xl font-light tracking-[1.08px] max-sm:text-3xl max-[400px]:text-2xl"
        >
          EVERSMILE.ng
        </Link>
        <div className="flex gap-4 items-center max-sm:gap-2">
          <Link to="/search">
            <HiOutlineMagnifyingGlass className="text-2xl max-sm:text-xl" />
          </Link>
          <Link to="/login">
            <HiOutlineUser className="text-2xl max-sm:text-xl" />
          </Link>
          <Link to="/cart" className="relative">
            <HiOutlineShoppingCart className="text-2xl max-sm:text-xl" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </header>
      <SidebarMenu isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
    </>
  );
};

export default Header;
