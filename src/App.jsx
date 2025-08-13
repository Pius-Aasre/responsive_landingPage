import React from "react";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div>
      <Navbar />
      <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <h1 className="text-5xl font-bold">Welcome to My Landing Page</h1>
        <p className="mt-4 text-lg">Scroll down to see the navbar effect</p>
      </section>

      <section className="h-screen bg-gray-100 flex justify-center items-center">
        <p className="text-2xl">This is another section</p>
      </section>
    </div>
  );
}
