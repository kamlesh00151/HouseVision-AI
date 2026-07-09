import { motion } from "framer-motion";
import { FaHome, FaMoneyBillWave, FaChartLine } from "react-icons/fa";

function ResultCard({ price }) {
  if (!price) return null;

  const formattedPrice = Number(price).toLocaleString("en-IN");
  const emi = Math.round(price / 120);

  let rating = "";
  let recommendation = "";

  if (price < 4000000) {
    rating = "★★★☆☆";
    recommendation = "Affordable Option";
  } else if (price < 8000000) {
    rating = "★★★★☆";
    recommendation = "Good Investment";
  } else {
    rating = "★★★★★";
    recommendation = "Premium Luxury Property";
  }

  let category = "";
  let color = "";

  if (price < 4000000) {
    category = "Budget Property";
    color = "text-green-600";
  } else if (price < 8000000) {
    category = "Mid-Range Property";
    color = "text-blue-600";
  } else {
    category = "Luxury Property";
    color = "text-purple-600";
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-12 bg-white rounded-3xl shadow-2xl p-10"
    >
      <div className="flex justify-center">
        <div className="bg-green-100 p-5 rounded-full">
          <FaHome className="text-4xl text-green-600" />
        </div>
      </div>

      <h2 className="text-center text-3xl font-bold mt-6">
        Estimated House Price
      </h2>

      <h1 className="text-center text-6xl font-black mt-8 text-blue-600">
        ₹ {formattedPrice}
      </h1>

      <p className={`text-center mt-5 text-2xl font-semibold ${color}`}>
        {category}
      </p>

      {/* First Grid */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">

        <div className="bg-slate-100 rounded-2xl p-6">
          <FaMoneyBillWave className="text-3xl text-green-600 mb-3" />

          <h3 className="font-bold text-xl">
            Estimated Market Value
          </h3>

          <p className="text-gray-500 mt-2">
            Based on your property features and our ML model.
          </p>
        </div>

        <div className="bg-slate-100 rounded-2xl p-6">
          <FaChartLine className="text-3xl text-blue-600 mb-3" />

          <h3 className="font-bold text-xl">
            AI Prediction
          </h3>

          <p className="text-gray-500 mt-2">
            Generated using your trained Linear Regression model.
          </p>
        </div>

      </div>

      {/* Second Grid */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <div className="bg-blue-50 rounded-2xl p-6">
          <h3 className="font-bold text-xl">
            💳 Estimated EMI
          </h3>

          <p className="text-3xl font-black text-blue-600 mt-4">
            ₹ {emi.toLocaleString("en-IN")} / month
          </p>
        </div>

        <div className="bg-yellow-50 rounded-2xl p-6">
          <h3 className="font-bold text-xl">
            ⭐ Investment Rating
          </h3>

          <p className="text-3xl mt-4">
            {rating}
          </p>
        </div>

        <div className="bg-green-50 rounded-2xl p-6">
          <h3 className="font-bold text-xl">
            📈 Recommendation
          </h3>

          <p className="text-xl mt-4 font-semibold text-green-700">
            {recommendation}
          </p>
        </div>

        <div className="bg-purple-50 rounded-2xl p-6">
          <h3 className="font-bold text-xl">
            🤖 Model Used
          </h3>

          <p className="text-xl mt-4 font-semibold text-purple-700">
            Linear Regression
          </p>
        </div>

      </div>

    </motion.div>
  );
}

export default ResultCard;