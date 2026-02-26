"use client";
import {useRef,FormEvent} from "react";

export default function UncontrolledExample() {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (e: FormEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (inputRef.current) {
      console.log(inputRef.current.value);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit}
       className="bg-white p-6 rounded shadow-md w-96">
        
        <input
        type="text"
        ref={inputRef}
        placeholder="Enter your name"
        className="w-full border p-2 rounded mb-4"
        />
        <button
        type="submit"
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
        >
          Submit
        </button>
      </form>
    </div>
  );
}