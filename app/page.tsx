// "use client";

// import { useState, ChangeEvent, FormEvent } from "react";


// export default function ControlledExample() {
//   const [name, setName] = useState<string>("");
//   const [password, setPassword] = useState<string>("");

//   const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setName(e.target.value);
//   };

//   const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setPassword(e.target.value);
//   };

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     console.log("Name:", name);
//     console.log("Password:", password);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-black p-6 rounded shadow-md w-96"
//       >
//         <input
//           type="text"
//           value={name}
//           onChange={handleNameChange}
//           placeholder="Enter your name"
//           className="bg-white w-full border p-2 rounded mb-4"
//         />

//         <input
//           type="password"
//           value={password}
//           onChange={handlePasswordChange}
//           placeholder="Enter your password"
//           className="bg-white w-full border p-2 rounded mb-4"
//         />

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

// "use client";

// import { useState, ChangeEvent, FormEvent } from "react";

// interface FormData {
//   email: string;
//   password: string;
// }

// interface FormErrors {
//   email?: string;
//   password?: string;
// }

// export default function LoginPage() {
//   const [formData, setFormData] = useState<FormData>({
//     email: "",
//     password: "",
//   });

//   const [errors, setErrors] = useState<FormErrors>({});

//   /* Handle input change */
//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   /* Validation logic */
//   const validate = (): FormErrors => {
//     const newErrors: FormErrors = {};

//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     }

//     if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }

//     return newErrors;
//   };

//   /* Form submit */
//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const validationErrors = validate();
    

//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }
//      console.log("Form submitted successfully:", formData);
//   };
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-gray-200 p-6 rounded shadow-md w-96"
//       >
//         <h2 className="text-2xl text-black mb-4">Login</h2>

//         <p className="text-sm text-gray-400 mb-6">
//           Please enter your email and password to login.
//         </p>

//         {/* Email */}
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="Enter your email"
//           className={`text-black bg-white w-full border p-2 rounded mb-1 ${errors.email ? "border-red-400" : "border-gray-300"}`}
//         />
//         {errors.email && (
//           <p className="text-red-400 text-sm mb-3">{errors.email}</p>
//         )}

//         {/* Password */}
//         <input
//           type="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           placeholder="Enter your password"
//           className="text-black bg-white w-full border p-2 rounded mb-1"
//         />
//         {errors.password && (
//           <p className="text-red-400 text-sm mb-4">{errors.password}</p>
//         )}

//         <p className="text-xs text-gray-400 mb-4">
//           By logging in, you agree to our{" "}
//           <span className="text-blue-500 cursor-pointer">Terms</span> and{" "}
//           <span className="text-blue-500 cursor-pointer">Privacy Policy</span>.
//         </p>

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }


// "use client";
// import {useForm} from "react-hook-form";

// interface LoginFormData {
//   email: string;
//   password: string;
// }
// export default function Home() {
//   const {register, handleSubmit,formState :{errors,isSubmitting},} = useForm<LoginFormData>();
//   const onSubmit = (data:LoginFormData) => {
//     console.log(data,"From onSubmit");
//   }


//   return (    
//   <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="bg-gray-300 p-6 rounded shadow-md w-96"
//       >
//         <h2 className="text-2xl text-black mb-4">Login</h2>
//         <input
//         type="email"
//         placeholder="enter email"
//         {...register("email",{required:"Email is required",pattern:{
//           value:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
//           message:"Invalid email address",
//         },
//       })}
//   />
//   <input
//         type="password"
//         placeholder="enter password "
//         {...register("password",{required:"Password is required",minLength:{
//           value:6,
//           message:"Password must be at least 6 characters",
//         },
//       })}
//   />
//   {errors.password && (
//     <p className="text-red-400 text-sm mb-4">{errors.password.message}</p>
//   )}
//   <button
//   type="submit"
//   disabled={isSubmitting}
//   className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
//   >
//     Submit
//   </button>
// </form>
// </div>
//   );
// }

// "use client";

// import { useState, ChangeEvent, FormEvent } from "react";

// interface FormData {
//   email: string;
//   password: string;
// }

// interface FormErrors {
//   email?: string;
//   password?: string;
// }

// export default function LoginPage() {
//   const [formData, setFormData] = useState<FormData>({
//     email: "",
//     password: "",
//   });

//   const [errors, setErrors] = useState<FormErrors>({});
//   const [loading, setLoading] = useState<boolean>(false);
//   const [apiError, setApiError] = useState<string | null>(null);
//   const [success, setSuccess] = useState<string | null>(null);

//   /* Handle input change */
//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   /* Validation logic */
//   const validate = (): FormErrors => {
//     const newErrors: FormErrors = {};

//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
//       newErrors.email = "Invalid email format";
//     }

//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     } else if (formData.password.length > 20) {
//       newErrors.password = "Password must be less than 20 characters";
//     }

//     return newErrors;
//   };

//   /* Form submit */
//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     setSuccess(null);
//     const validationErrors = validate();

//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     try {
//       setLoading(true);
//       setApiError(null);

//       const response = await fetch(
//         "https://jsonplaceholder.typicode.com/posts",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(formData),
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to submit form");
//       }

//       await response.json();
//       setSuccess("Form submitted successfully!");
//     } catch (error) {
//       if (error instanceof Error) {
//         setApiError(error.message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow-md w-96"
//       >
//         <h2 className="text-2xl text-black mb-4">Login</h2>

//         <p className="text-sm text-gray-400 mb-6">
//           Please enter your email and password to login.
//         </p>

//         {/* Email */}
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="Enter your email"
//           className={`text-black bg-white w-full border p-2 rounded mb-1 ${
//             errors.email ? "border-red-400" : "border-gray-300"
//           }`}
//         />
//         {errors.email && (
//           <p className="text-red-500 text-sm mb-2">{errors.email}</p>
//         )}

//         {/* Password */}
//         <input
//           type="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           placeholder="Enter your password"
//           className={`text-black bg-white w-full border p-2 rounded mb-1 ${
//             errors.password ? "border-red-400" : "border-gray-300"
//           }`}
//         />
//         {errors.password && (
//           <p className="text-red-500 text-sm mb-2">{errors.password}</p>
//         )}

//         {/* API Error */}
//         {apiError && (
//           <p className="text-red-600 text-sm mb-2">{apiError}</p>
//         )}

//         {/* Success */}
//         {success && (
//           <p className="text-green-600 text-sm mb-2">{success}</p>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
//         >
//           {loading ? "Submitting..." : "Submit"}
//         </button>
//       </form>
//     </div>
//   );
// }


// "use client";

// import { useEffect,useState } from "react";

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
// }

// export default function Home() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await fetch(
//           "https://jsonplaceholder.typicode.com/users"
//         );

//         if (!response.ok) {
//           throw new Error("Failed to fetch users");
//         }
        
//         const data: User[] = await response.json();
//         setUsers(data);
//       } catch (error) {
//         if (error instanceof Error) {
//           setError(error.message);
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   if(loading){
//     return(
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <p className="text-gray-500 text-lg">Loading users...</p>
//       </div>
//     );
//   }
  
//   if(error){
//     return(
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <p className="text-red-500 text-lg font-semibold">{error}</p>
//       </div>
//     );
//   }

//   if(users.length === 0){
//     return(
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <p className="text-gray-500 text-lg">No users found.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
//         <h2 className="text-2xl text-black mb-4">User List</h2>
//         <div className="grid gap-4 max-w-3xl mx-auto">
//           {users.map((user) => (
//             <div key={user.id}
//              className="bg-gray-10 p-4 rounded shadow-sm">
//               <p className="text-xs text-gray-400 mt-2">User ID: {user.id}</p>
//               <h3 className="text-lg font-semibold text-black ">{user.name}</h3>
//               <p className="text-gray-600">{user.email}</p>
//            <h1 className="text-sm text-gray-400 mt-2">{user.phone}</h1>

//             </div>
//           ))}
//         </div>
//         </div>
//   );
// }

// "use client"

// import { useState } from "react";
// import ProductList from "@/components/produxtList";
// import { products } from "@/features/products/data";
// import { product } from "@/types/product";

// export default function Home() {
//   const [cart, setCart] = useState<product[]>([]);

//   const addToCArt = (product: product) => {
//     setCart([...cart, product])
//   }

//   return (
//     <main className="min-h-screen p-6 bg-gray-100"> 
//     <h1 className="text-3xl font-bold">Zustand Cart Project</h1>
//     <p className="mt-4">Cart Items:{cart.length}</p>
//     <ProductList products={products} onAdd={addToCArt}/>  
//     </main>
//   )
// } 


// "use client";

// import Link from "next/link";
// import ProductList from "@/components/productList";
// import { useCartStore } from "@/store/cartStore";
// import { products } from "@/features/products/data";

// export default function Home() {
//   const cart = useCartStore((state) => state.cart);
//   const addToCart = useCartStore((state) => state.addToCart);

//   return (
//     <main className="min-h-screen bg-gray-100 p-10">
//       <h1 className="text-3xl font-bold text-black">Zustand Cart Project</h1>

//       <p className="mt-4 text-black">Cart Items: {cart.length}</p>

//       <ProductList products={products} onAdd={addToCart} />

//       <Link
//         href="/cart"
//         className="mt-6 inline-block bg-blue-600 text-white px-4 py-2 rounded"
//       >
//         Go to cart page
//       </Link>
//     </main>
//   );
// }

"use client";

import Link from "next/link";
import ProductList from "@/components/productList";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/features/products/data";

export default function Home() {
  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-black">Zustand Student Project</h1>

      <p className="mt-4 text-black">Student are: {cart.length}</p>

      <ProductList products={products} onAdd={addToCart} />

      <Link
        href="/cart"
        className="mt-6 inline-block bg-blue-600 text-white px-4 py-2 rounded"
      >
        Go to to clss room
      </Link>
    </main>
  );
}