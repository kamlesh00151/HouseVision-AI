import {
  FaKeyboard,
  FaBrain,
  FaRobot,
  FaHome,
} from "react-icons/fa";

function HowItWorks() {

  const steps = [
    {
      icon: <FaKeyboard className="text-5xl text-blue-600" />,
      title: "Enter Property Details",
      desc: "Fill in area, bedrooms, bathrooms and other house features.",
    },
    {
      icon: <FaBrain className="text-5xl text-purple-600" />,
      title: "AI Processes Data",
      desc: "Your input is cleaned and prepared before prediction.",
    },
    {
      icon: <FaRobot className="text-5xl text-green-600" />,
      title: "ML Model Predicts",
      desc: "Our trained Linear Regression model estimates the house price.",
    },
    {
      icon: <FaHome className="text-5xl text-orange-500" />,
      title: "View Estimated Price",
      desc: "Get the predicted market value instantly.",
    },
  ];

  return (
    <section className="py-24 bg-slate-100">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-black text-center">
          How It Works
        </h2>

        <p className="text-center text-gray-500 mt-4">
          Just four simple steps
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-16">

          {steps.map((step, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg text-center hover:-translate-y-2 transition duration-300"
            >
              <div className="flex justify-center">
                {step.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {step.title}
              </h3>

              <p className="mt-4 text-gray-500">
                {step.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;