// import {create} from "zustand";
// import {product} from "@/types/product";

// interface CartState {
//     cart: product[];
//     addToCart: (product: product) => void;
    
// }
// export const useCartStore = create<CartState>((set) => ({
//     cart: [],
//     addToCart: (product) =>
//          set((state) => (
//             {cart: [...state.cart, product]}
//         )),
    
// }));

// import { create } from "zustand";

// export interface Product {
//   id: number;
//   name: string;
//   price: number;
// }

// interface CartState {
//   cart: Product[];
//   addToCart: (product: Product) => void;
//   removeFromCart: (id: number) => void;
// }

// export const useCartStore = create<CartState>((set) => ({
//   cart: [],

//   addToCart: (product) =>
//     set((state) => ({
//       cart: [...state.cart, product],
//     })),

//   removeFromCart: (id) =>
//     set((state) => ({
//       cart: state.cart.filter((item) => item.id !== id),
//     })),
// }));


import { create } from "zustand";

export interface Product {
  rollNumber: number;
  name: string;
  class: string;
}

interface CartState {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (rollNumber: number) => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],

  addToCart: (product) =>
    set((state) => ({
      cart: [...state.cart, product],
    })),


    removeFromCart: (rollNumber) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.rollNumber !== rollNumber),
    })),
}));

  