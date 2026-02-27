// "use client"

// import {product}from "@/types/product";

// interface props{
//     products: product[]
//     onAdd: (product: product) => void
// }

// export default function ProductList({products, onAdd}: props){
//     return(
//         <div className="grid grid-cols-3 gap-6 mt-6">
//             {products.map((product) => (
//                 <div 
//                 key={product.id} 
//                 className="bg-white p-4 rounded-lg shadow-md">
//                     <h2 className="text-black font-semibold">{product.name}</h2>
//                     <p className="text-gray-600">${product.price}</p>
//                     <button 
//                     onClick={() => onAdd(product)}
//                     className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
//                         Add to Cart
//                     </button>
//                 </div>
//             ))} 

//         </div>
//     )
// }


"use client"

import {product}from "@/types/product";

interface props{
    products: product[]
    onAdd: (product: product) => void
}

export default function ProductList({products, onAdd}: props){
    return(
        <div className="grid grid-cols-3 gap-6 mt-6">
            {products.map((product) => (
                <div 
                key={product.rollNumber} 
                className="bg-white p-4 rounded-lg shadow-md">
                    <h2 className="text-black font-semibold">{product.name}</h2>
                    <p className="text-gray-600">{product.class}</p>
                    <button 
                    onClick={() => onAdd(product)}
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                        Add this student to class
                    </button>
                </div>
            ))} 

        </div>
    )
}