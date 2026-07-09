import { motion } from "framer-motion";
import house1 from "../assets/house1.jpg";
import house2 from "../assets/house2.jpeg";
import house3 from "../assets/house3.jpg";
import house4 from "../assets/house4.jpg";
import house5 from "../assets/house5.jpg";

import { useState, useEffect } from "react";

import {
  FaChartLine,
  FaRobot,
  FaHome
} from "react-icons/fa";

function Hero() {
  const images = [
  house1,
  house2,
  house3,
  house4,
  house5,
];

const [currentImage, setCurrentImage] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentImage((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  }, 3000);

  return () => clearInterval(interval);
}, []);

  return (
    <section className="bg-gradient-to-r from-slate-100 via-blue-50 to-purple-100">

      <div className="max-w-7xl mx-auto px-8 py-24 grid md:grid-cols-2 items-center gap-10">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
            AI Powered Prediction
          </span>

          <h1 className="text-6xl font-black text-slate-800 mt-8 leading-tight">

  Predict{" "}

          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
          House Prices
          </span>
  {" "}Instantly

</h1>

          <p className="text-xl text-gray-600 mt-6 leading-9">

            Enter your property details and let our Machine Learning model
            estimate the market value with high accuracy.

          </p>

          <div className="mt-10 flex gap-5">

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl shadow-xl font-semibold">

              Predict Price

            </button>

            <button className="border-2 border-blue-600 px-8 py-4 rounded-xl font-semibold">

              Learn More

            </button>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-3 mt-14 gap-6">

            <div className="bg-white rounded-xl p-5 shadow-lg">

              <FaChartLine className="text-blue-600 text-3xl mb-3" />

              <h2 className="font-bold text-2xl">
                95%
              </h2>

              <p className="text-gray-500">
                Accuracy
              </p>

            </div>

            <div className="bg-white rounded-xl p-5 shadow-lg">

              <FaRobot className="text-purple-600 text-3xl mb-3" />

              <h2 className="font-bold text-2xl">

                AI

              </h2>

              <p className="text-gray-500">

                Powered

              </p>

            </div>

            <div className="bg-white rounded-xl p-5 shadow-lg">

              <FaHome className="text-green-600 text-3xl mb-3" />

              <h2 className="font-bold text-2xl">

                50K+

              </h2>

              <p className="text-gray-500">

                Houses

              </p>

            </div>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>

  <div className="bg-white rounded-3xl shadow-2xl p-4">

    <div className="relative overflow-hidden rounded-3xl">

      <motion.img
        key={currentImage}
        src={images[currentImage]}
        alt="House"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full h-[420px] object-cover rounded-3xl hover:scale-105 transition duration-500"
      />

      {/* Image Overlay */}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">

        <h3 className="text-white text-2xl font-bold">
          Luxury Dream Home
        </h3>

        <p className="text-gray-200 mt-2">
          AI Powered Property Valuation
        </p>

      </div>

    </div>

    {/* Navigation Dots */}

    <div className="flex justify-center gap-3 mt-6">

      {images.map((_, index) => (

        <button
          key={index}
          onClick={() => setCurrentImage(index)}
          className={`transition-all duration-300 ${
            currentImage === index
              ? "w-8 h-3 bg-blue-600 rounded-full"
              : "w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-500"
          }`}
        />

      ))}

    </div>

  </div>

</motion.div>


      </div>

    </section>
  );
}

export default Hero;