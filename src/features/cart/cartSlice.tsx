import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ProductInCart = {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  stock?: boolean;
  color?: string;
  size?: string;
};

type CartState = {
  productsInCart: ProductInCart[];
  subtotal: number;
};

// ✅ Load from localStorage if it exists
const savedCart = JSON.parse(localStorage.getItem("cart") || "null");

const initialState: CartState = savedCart || {
  productsInCart: [],
  subtotal: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addProductToTheCart: (state, action: PayloadAction<ProductInCart>) => {
      const product = state.productsInCart.find(
        (p) => p.id === action.payload.id
      );
      if (product) {
        state.productsInCart = state.productsInCart.map((p) =>
          p.id === action.payload.id
            ? { ...p, quantity: p.quantity + action.payload.quantity }
            : p
        );
      } else {
        state.productsInCart.push(action.payload);
      }
      cartSlice.caseReducers.calculateTotalPrice(state);
      localStorage.setItem("cart", JSON.stringify(state)); // ✅ Save
    },

    removeProductFromTheCart: (
      state,
      action: PayloadAction<{ id: string }>
    ) => {
      state.productsInCart = state.productsInCart.filter(
        (p) => p.id !== action.payload.id
      );
      cartSlice.caseReducers.calculateTotalPrice(state);
      localStorage.setItem("cart", JSON.stringify(state)); // ✅ Save
    },

    updateProductQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) => {
      state.productsInCart = state.productsInCart.map((p) =>
        p.id === action.payload.id
          ? { ...p, quantity: action.payload.quantity }
          : p
      );
      cartSlice.caseReducers.calculateTotalPrice(state);
      localStorage.setItem("cart", JSON.stringify(state)); // ✅ Save
    },

    calculateTotalPrice: (state) => {
      state.subtotal = state.productsInCart.reduce(
        (acc, product) => acc + product.price * product.quantity,
        0
      );
    },
  },
});

export const {
  addProductToTheCart,
  removeProductFromTheCart,
  updateProductQuantity,
  calculateTotalPrice,
} = cartSlice.actions;

export default cartSlice.reducer;
