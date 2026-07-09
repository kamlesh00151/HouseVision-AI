import {
  FaRulerCombined,
  FaBed,
  FaBath,
  FaBuilding,
  FaCar,
  FaSnowflake,
} from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import ResultCard from "./ResultCard";
import toast from "react-hot-toast";

function PredictionForm() {
  const [formData, setFormData] = useState({
    area: "",
    bedrooms: "",
    bathrooms: "",
    stories: "",
    mainroad: 1,
    guestroom: 0,
    basement: 0,
    hotwaterheating: 0,
    airconditioning: 0,
    parking: "",
    prefarea: 0,
    "furnishingstatus_semi-furnished": 0,
    "furnishingstatus_unfurnished": 0,
  });

  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    
  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: isNaN(value) ? value : Number(value),
  });
};
const validateForm = () => {

    let newErrors = {};

    if (!formData.area || formData.area <= 0)
        newErrors.area = "Enter valid area";

    if (!formData.bedrooms || formData.bedrooms <= 0)
        newErrors.bedrooms = "Enter valid bedrooms";

    if (!formData.bathrooms || formData.bathrooms <= 0)
        newErrors.bathrooms = "Enter valid bathrooms";

    if (!formData.stories || formData.stories <= 0)
        newErrors.stories = "Enter valid stories";

    if (formData.parking === "" || formData.parking < 0)
        newErrors.parking = "Enter valid parking";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
};



  const predictPrice = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData
      );

      setPrice(res.data.predicted_price);
      toast.success("Prediction Successful 🎉");
    } catch (err) {
      console.log(err);
      toast.error("Prediction Failed");
    }

    setLoading(false);
  };

  return (
    <section className="max-w-6xl mx-auto py-20 px-6">

      <div className="bg-white rounded-3xl shadow-xl p-10">

        <div className="text-center mb-12">

  <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-semibold">
      AI Prediction
  </span>

  <h2 className="text-5xl font-black mt-6 text-slate-800">
      Predict Your Dream Home Price
  </h2>

  <p className="text-gray-500 mt-4">
      Enter the property details below and let AI estimate its market value.
  </p>

</div>

        <form
          onSubmit={predictPrice}
          className="grid md:grid-cols-2 gap-6"
        >

        <div>

  <div className="relative">

    <FaRulerCombined
      className="absolute left-4 top-5 text-blue-600"
    />

    <input
      type="number"
      name="area"
      placeholder="Area (sq.ft)"
      onChange={handleChange}
      className={`w-full border-2 rounded-xl py-4 pl-12 pr-4 outline-none transition ${
        errors.area
          ? "border-red-500"
          : "focus:border-blue-600"
      }`}
    />

  </div>

  {errors.area && (
    <p className="text-red-500 text-sm mt-2">
      {errors.area}
    </p>
  )}

</div>

        <div className="relative">

    <FaBed
        className="absolute left-4 top-5 text-blue-600"
    />

    <input
        type="number"
        name="bedrooms"
        placeholder="Bedrooms"
        className="w-full border-2 rounded-xl py-4 pl-12 pr-4
        focus:border-blue-600 outline-none transition"
        onChange={handleChange}
    />

</div>

       <div className="relative">

    <FaBath
        className="absolute left-4 top-5 text-blue-600"
    />

    <input
        type="number"
        name="bathrooms"
        placeholder="Bathrooms"
        className="w-full border-2 rounded-xl py-4 pl-12 pr-4
        focus:border-blue-600 outline-none transition"
        onChange={handleChange}
    />

</div>

          <div className="relative">

    <FaBuilding
        className="absolute left-4 top-5 text-blue-600"
    />

    <input
        type="number"
        name="stories"
        placeholder="Stories"
        className="w-full border-2 rounded-xl py-4 pl-12 pr-4
        focus:border-blue-600 outline-none transition"
        onChange={handleChange}
    />

</div>

         <div className="relative">

    <FaCar
        className="absolute left-4 top-5 text-blue-600"
    />

    <input
        type="number"
        name="parking"
        placeholder="Parking"
        className="w-full border-2 rounded-xl py-4 pl-12 pr-4
        focus:border-blue-600 outline-none transition"
        onChange={handleChange}
    />

  </div>

          <select
            name="mainroad"
            className="border rounded-xl p-4"
            onChange={handleChange}
          >
            <option value={1}>Main Road - Yes</option>
            <option value={0}>Main Road - No</option>
          </select>

          <select
            name="guestroom"
            className="border rounded-xl p-4"
            onChange={handleChange}
          >
            <option value={0}>Guest Room - No</option>
            <option value={1}>Guest Room - Yes</option>
          </select>

          <select
            name="basement"
            className="border rounded-xl p-4"
            onChange={handleChange}
          >
            <option value={0}>Basement - No</option>
            <option value={1}>Basement - Yes</option>
          </select>

          <select
            name="airconditioning"
            className="border rounded-xl p-4"
            onChange={handleChange}
          >
            <option value={0}>Air Conditioning - No</option>
            <option value={1}>Air Conditioning - Yes</option>
          </select>

          <select
            name="prefarea"
            className="border rounded-xl p-4"
            onChange={handleChange}
          >
            <option value={0}>Preferred Area - No</option>
            <option value={1}>Preferred Area - Yes</option>
          </select>

          <select
            name="furnishingstatus_semi-furnished"
            className="border rounded-xl p-4"
            onChange={handleChange}
          >
            <option value={0}>Not Semi-Furnished</option>
            <option value={1}>Semi-Furnished</option>
          </select>

          <select
            name="furnishingstatus_unfurnished"
            className="border rounded-xl p-4"
            onChange={handleChange}
          >
            <option value={0}>Furnished</option>
            <option value={1}>Unfurnished</option>
          </select>

          <button
  type="submit"
  className="
    col-span-2
    bg-linear-to-r
    from-blue-600
    to-purple-600
    text-white
    text-xl
    font-bold
    rounded-2xl
    py-5
    shadow-xl
    hover:scale-105
    transition
    duration-300
  "
>
  {loading ? "🤖 AI is Predicting..." : "🚀 Predict Price"}
</button>

        </form>

        <ResultCard price={price} />

      </div>

    </section>
  );
}

export default PredictionForm;