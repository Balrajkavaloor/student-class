// "use client"

// import { useCartStore } from "@/store/cartStore";
// export default function CartPage() {
//     const cart = useCartStore((state) => state.cart)
//     return (
//         <main className="min-h-screen bg-gray-200 p-6">
//             <h1 className="text-2xl font-bold mb-4 text-black"> 
//                 Cart page</h1>
//             <p className="text-black-600 mb-6 text-black">
//                 You have {cart.length}
//                  items in your cart.</p>
//             <div className="grid grid-cols-3 gap-6">
//                 {cart.map((item) => (
//                     <div key={item.id} 
//                     className="bg-gray-400 text-black p-4 rounded-lg shadow mb-3">
//                         {item.name}-${item.price}
//                     </div>
//                 ))}
//             </div>
//         </main>
//                         )
//                                         }
                                            

// "use client";

// import { useCartStore } from "@/store/cartStore";

// export default function CartPage() {
//   const cart = useCartStore((state) => state.cart);
//   const removeFromCart = useCartStore((state) => state.removeFromCart);

//   return (
//     <main className="min-h-screen bg-gray-200 p-6">
//       <h1 className="text-2xl font-bold mb-4 text-black">
//         Cart Page
//       </h1>

//       <p className="mb-6 text-black">
//         You have ({cart.length}) <br/>items in your cart.
//       </p>

//       {cart.length === 0 && (
//         <p className="text-gray-600">In your cart is empty add some items to cart</p>
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {cart.map((item) => (
//           <div
//             key={item.id}
//             className="bg-white text-black p-4 rounded-lg shadow"
//           >
//             <h3 className="font-semibold">{item.name}</h3>
//             <p>₹{item.price}</p>

//             <button
//               onClick={() => removeFromCart(item.id)}
//               className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
//             >
//               Remove
//             </button>
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// }


"use client";

import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  return (
    <main className="min-h-screen bg-gray-200 p-6">
      <h1 className="text-2xl font-bold mb-4 text-black">
        Student Page
      </h1>

      <p className="mb-6 text-black">
        You have ({cart.length}) <br/>Student in your Class.
      </p>

      {cart.length === 0 && (
        <p className="text-gray-600">Class is empty </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cart.map((item) => (
          <div
            key={item.rollNumber}
            className="bg-white text-black p-4 rounded-lg shadow"
          >
            <h3 className="font-semibold">{item.name}</h3>
            <p>class-  {item.class}</p>

            <button
              onClick={() => removeFromCart(item.rollNumber)}
              className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove student from class
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

