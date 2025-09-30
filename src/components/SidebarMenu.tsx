import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  memo,
  KeyboardEvent,
} from "react";
import toast from "react-hot-toast";
import { HiXMark } from "react-icons/hi2";
import { Link, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../hooks";
import { setLoginStatus } from "../features/auth/authSlice";

/**
 * SidebarMenu props
 */
type SidebarMenuProps = {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
};

const SidebarMenu: React.FC<SidebarMenuProps> = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const { loginStatus } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const sidebarRef = useRef<HTMLDivElement | null>(null);

  /**
   * Logout handler
   */
  const logout = useCallback(() => {
    toast.success("Logged out successfully");
    localStorage.removeItem("user");
    dispatch(setLoginStatus(false));
    setIsSidebarOpen(false); // close after logout
    navigate("/login");
  }, [dispatch, navigate, setIsSidebarOpen]);

  /**
   * Close handler (memoized)
   */
  const handleClose = useCallback(() => {
    setIsSidebarOpen(false);
  }, [setIsSidebarOpen]);

  /**
   * Prevent body scroll while sidebar is open.
   * Restore original overflow when closed/unmounted.
   */
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  /**
   * Simple enter/exit animation state so we don't unmount mid-transition.
   * Matches the 300ms transition class below.
   */
  useEffect(() => {
    if (isSidebarOpen) {
      setIsAnimating(true);
    } else {
      const t = window.setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(t);
    }
    return;
  }, [isSidebarOpen]);

  /**
   * Keyboard handling: Escape closes, Tab cycles inside sidebar (basic focus trap).
   */
  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleKey = (e: KeyboardEvent | KeyboardEventInit) => {
      // Close on Escape
      if ((e as KeyboardEvent).key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };

    const onKeyDown = (ev: KeyboardEvent) => handleKey(ev);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSidebarOpen, handleClose]);

  /**
   * Basic focus trap: keep focus inside the sidebar while open.
   * This implementation is intentionally small and dependency-free:
   * - finds focusable elements inside the sidebar and cycles Tab / Shift+Tab.
   */
  useEffect(() => {
    if (!isSidebarOpen || !sidebarRef.current) return;

    const node = sidebarRef.current;
    const focusableSelectors =
      'a[href], button:not([disabled]), textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select, [tabindex]:not([tabindex="-1"])';
    const focusables = Array.from(node.querySelectorAll<HTMLElement>(focusableSelectors));
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    // Focus first focusable for keyboard users
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (!first || !last) return;

      if (e.shiftKey) {
        // shift + tab
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        // tab
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    node.addEventListener("keydown", onKeyDown as any);
    return () => node.removeEventListener("keydown", onKeyDown as any);
  }, [isSidebarOpen]);

  // don't render unless open or animating (for exit transition)
  if (!isSidebarOpen && !isAnimating) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden={!isSidebarOpen}
        onClick={handleClose}
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          isSidebarOpen ? "opacity-50 pointer-events-auto" : "opacity-0 pointer-events-none"
        } bg-black`}
      />

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sidebar-title"
        className={`fixed top-0 left-0 z-50 h-full w-64 max-w-[80vw] transform bg-white shadow-lg border-r border-black transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center justify-end p-2">
          <button
            aria-label="Close sidebar"
            onClick={handleClose}
            className="p-1 rounded-md hover:bg-slate-100 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-slate-300"
          >
            <HiXMark className="text-3xl" />
          </button>
        </div>

        <div className="flex justify-center mt-2">
          <Link
            to="/"
            id="sidebar-title"
            className="text-4xl font-light tracking-[1.08px] max-sm:text-3xl max-[400px]:text-2xl focus:outline-none focus-visible:underline"
            onClick={() => setIsSidebarOpen(false)}
          >
            FASHION
          </Link>
        </div>

        <nav className="flex flex-col items-center gap-1 mt-7" aria-label="Main navigation">
          <Link
            to="/"
            onClick={() => setIsSidebarOpen(false)}
            className="w-full block py-2 border-y border-secondaryBrown text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-slate-300"
          >
            Home
          </Link>

          <Link
            to="/shop"
            onClick={() => setIsSidebarOpen(false)}
            className="w-full block py-2 border-y border-secondaryBrown text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-slate-300"
          >
            Shop
          </Link>

          <Link
            to="/search"
            onClick={() => setIsSidebarOpen(false)}
            className="w-full block py-2 border-y border-secondaryBrown text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-slate-300"
          >
            Search
          </Link>

          {loginStatus ? (
            <button
              onClick={logout}
              className="w-full block py-2 border-y border-secondaryBrown text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-slate-300"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsSidebarOpen(false)}
                className="w-full block py-2 border-y border-secondaryBrown text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-slate-300"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                onClick={() => setIsSidebarOpen(false)}
                className="w-full block py-2 border-y border-secondaryBrown text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-slate-300"
              >
                Sign up
              </Link>
            </>
          )}

          <Link
            to="/cart"
            onClick={() => setIsSidebarOpen(false)}
            className="w-full block py-2 border-y border-secondaryBrown text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-slate-300"
          >
            Cart
          </Link>
        </nav>
      </aside>
    </>
  );
};

export default memo(SidebarMenu);
